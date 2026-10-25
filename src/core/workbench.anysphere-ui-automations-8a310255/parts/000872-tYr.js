function tYr(r) {
  const e = ywi(8),
    {
      children: a,
      indent: s,
      rootStyle: l
    } = r,
    u = s === void 0 ? !1 : s;
  let p;
  e[0] !== u || e[1] !== l ? (p = PXr(u, l), e[0] = u, e[1] = l, e[2] = p) : p = e[2];
  const m = p,
    b = u || void 0;
  let g;
  return e[3] !== m.className || e[4] !== m.style || e[5] !== a || e[6] !== b ? (g = wwi("div", {
    className: m.className,
    style: m.style,
    "data-component": "menu-empty",
    "data-indent": b,
    children: a
  }), e[3] = m.className, e[4] = m.style, e[5] = a, e[6] = b, e[7] = g) : g = e[7], g;
}
i(tYr, "MenuEmptyState");
function Ben(r) {
  const e = iYn(Kq),
    a = iYn(ken),
    s = e ?? a;
  if (!s) throw new Error(`${r} must be used within LegacyMenu or LegacyMenu.SubMenu`);
  return s;
}
i(Ben, "useMenuLayerPartContext");
function Z$() {
  return Ben("LegacyMenu.useLayerContext");
}
i(Z$, "useMenuLayerContext"), Aa();
function nYr(r) {
  const e = _wi(4),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = jXr(), e[0] = s) : s = e[0];
  const l = s;
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = aYn(Mn, {
    name: "loading",
    size: "base",
    modifier: "spin",
    className: $Pi
  }), e[1] = u) : u = e[1];
  const p = a ?? "Loading...";
  let m;
  return e[2] !== p ? (m = vwi("div", {
    className: l.className,
    style: l.style,
    role: "status",
    "aria-live": "polite",
    "aria-busy": "true",
    children: [u, aYn("span", {
      children: p
    })]
  }), e[2] = p, e[3] = m) : m = e[3], m;
}
i(nYr, "MenuLoadingState"), e3();
function rYr(r) {
  const e = kwi(41),
    {
      placeholder: a,
      "aria-label": s,
      className: l,
      rootStyle: u,
      inputGroupRootStyle: p,
      value: m,
      onValueChange: b,
      autoFocus: g
    } = r,
    _ = a === void 0 ? "Search..." : a,
    k = g === void 0 ? !1 : g,
    C = kee() === "body",
    E = Eee(),
    A = Bd(),
    {
      searchValue: $,
      setSearchValue: I,
      searchInputRef: R,
      activeIndex: M,
      setActiveIndex: P,
      listRef: j,
      setHasSearchInput: L,
      activeDescendantIdPrefix: z
    } = Ben("LegacyMenu.SearchInput"),
    B = Swi(null),
    F = m !== void 0 && b !== void 0,
    H = !F || k || E ? R : B,
    Z = F ? m : $;
  let V, K;
  e[0] !== F || e[1] !== L ? (V = i(() => {
    if (!F) return L(!0), () => L(!1);
  }, "t3"), K = [F, L], e[0] = F, e[1] = L, e[2] = V, e[3] = K) : (V = e[2], K = e[3]), xwi(V, K);
  let X, J;
  e[4] !== k || e[5] !== F || e[6] !== R ? (X = i(() => {
    if (F && !k) return;
    const ue = R.current;
    if (!ue) return;
    ue.focus({
      preventScroll: !0
    });
    const ge = requestAnimationFrame(() => {
      document.activeElement !== ue && ue.focus({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(ge);
  }, "t5"), J = [F, k, R], e[4] = k, e[5] = F, e[6] = R, e[7] = X, e[8] = J) : (X = e[7], J = e[8]), Cwi(X, J);
  let te;
  e[9] !== F || e[10] !== j || e[11] !== b || e[12] !== P || e[13] !== I ? (te = i(ue => {
    F ? b(ue.target.value) : (I(ue.target.value), gen(j, "body", P), b?.(ue.target.value));
  }, "t7"), e[9] = F, e[10] = j, e[11] = b, e[12] = P, e[13] = I, e[14] = te) : te = e[14];
  const ne = te;
  let ie;
  e[15] !== M || e[16] !== A || e[17] !== F || e[18] !== j || e[19] !== R ? (ie = i(ue => {
    if (r1e(ue)) return;
    if (ue.ctrlKey && !ue.metaKey) {
      const Se = ue.key.toLowerCase();
      if (Se === "n" || Se === "p" || Se === "j" || Se === "k") {
        ue.preventDefault();
        return;
      }
    }
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab", "Escape"].includes(ue.key) && !ue.metaKey && !ue.ctrlKey && !ue.altKey && ue.stopPropagation(), F && ue.key === "Enter") {
      ue.preventDefault(), ue.stopPropagation();
      return;
    }
    if (!F && ue.key === "Enter" && M != null) {
      ue.preventDefault();
      const Se = j.current[M];
      Se && (Se.click(), R.current?.focus());
    }
    if (ue.key !== "ArrowLeft" && ue.key !== "ArrowRight") return;
    const we = ue.currentTarget,
      Ce = V$(ue.key, A) === "end" ? we.value.length : 0;
    if (!(we.selectionStart === Ce && we.selectionEnd === Ce)) {
      ue.stopPropagation();
      return;
    }
    TKr({
      event: ue,
      direction: ue.key,
      activeIndex: M,
      listRef: j,
      restoreFocus: i(() => R.current?.focus(), "restoreFocus")
    });
  }, "t8"), e[15] = M, e[16] = A, e[17] = F, e[18] = j, e[19] = R, e[20] = ie) : ie = e[20];
  const W = ie;
  let oe;
  e[21] !== l || e[22] !== u ? (oe = IXr(l, u), e[21] = l, e[22] = u, e[23] = oe) : oe = e[23];
  const le = oe,
    Q = s ?? "Search menu items";
  let ce;
  e[24] !== z || e[25] !== M ? (ce = fen(z, M), e[24] = z, e[25] = M, e[26] = ce) : ce = e[26];
  let de;
  e[27] !== ne || e[28] !== W || e[29] !== p || e[30] !== H || e[31] !== Z || e[32] !== _ || e[33] !== Q || e[34] !== ce ? (de = dAt(B$, {
    ref: H,
    type: "text",
    variant: "unfilled",
    size: "md",
    inputGroupRootStyle: p,
    value: Z,
    onChange: ne,
    onKeyDown: W,
    placeholder: _,
    "aria-label": Q,
    "aria-activedescendant": ce
  }), e[27] = ne, e[28] = W, e[29] = p, e[30] = H, e[31] = Z, e[32] = _, e[33] = Q, e[34] = ce, e[35] = de) : de = e[35];
  const pe = de;
  let ye;
  return e[36] !== pe || e[37] !== C || e[38] !== le.className || e[39] !== le.style ? (ye = C ? dAt("li", {
    className: le.className,
    style: le.style,
    "data-component": "menu-search-row",
    role: "none",
    children: pe
  }) : dAt("div", {
    className: le.className,
    style: le.style,
    "data-component": "menu-search-row",
    role: "none",
    children: pe
  }), e[36] = pe, e[37] = C, e[38] = le.className, e[39] = le.style, e[40] = ye) : ye = e[40], ye;
}
i(rYr, "MenuSearchInput");
function iYr(r) {
  const e = oYn(3),
    [a, s] = Twi(!1);
  let l, u;
  return e[0] !== r ? (l = i(() => {
    const p = r.current;
    if (p === null || p.parentElement === null) return;
    const m = i(() => {
      s(p.nextElementSibling?.hasAttribute("data-menu-section") ?? !1);
    }, "read");
    m();
    const b = new MutationObserver(m);
    return b.observe(p.parentElement, {
      childList: !0
    }), () => b.disconnect();
  }, "t0"), u = [r], e[0] = r, e[1] = l, e[2] = u) : (l = e[1], u = e[2]), Ewi(l, u), a;
}
i(iYr, "useNextSiblingIsSection");
function aYr(r) {
  const e = oYn(25),
    {
      children: a,
      title: s,
      dividerVisibility: l,
      trailingDividerVisibility: u,
      textAction: p,
      titleTrailing: m,
      tooltip: b,
      noDivider: g,
      rootStyle: _,
      titleStyle: k
    } = r,
    x = l === void 0 ? "default" : l,
    C = u === void 0 ? "default" : u,
    E = Awi(null),
    A = iYr(E);
  let $;
  e[0] !== _ ? ($ = NXr(_), e[0] = _, e[1] = $) : $ = e[1];
  const I = $,
    R = p != null || m != null;
  let M;
  e[2] !== R || e[3] !== k ? (M = Men(R, k), e[2] = R, e[3] = k, e[4] = M) : M = e[4];
  const P = M;
  let j;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (j = RXr(), e[5] = j) : j = e[5];
  const L = j;
  let z;
  e[6] !== R || e[7] !== p || e[8] !== s || e[9] !== P || e[10] !== m ? (z = s != null && s !== !1 ? sYn("div", {
    role: "presentation",
    className: P.className,
    style: P.style,
    "data-component": "menu-section-title",
    "data-has-action": R || void 0,
    children: [pAt("span", {
      children: s
    }), m, p != null ? pAt("button", {
      type: "button",
      className: L.className,
      style: L.style,
      onClick: p.onClick,
      children: p.label
    }) : null]
  }) : null, e[6] = R, e[7] = p, e[8] = s, e[9] = P, e[10] = m, e[11] = z) : z = e[11];
  const B = z;
  let F;
  e[12] !== B || e[13] !== b ? (F = B != null && b != null ? pAt(See, {
    content: b,
    openDelay: 0,
    closeDelay: 0,
    children: B
  }) : B, e[12] = B, e[13] = b, e[14] = F) : F = e[14];
  const q = F,
    H = typeof s == "string" ? s : void 0,
    Z = A || void 0,
    V = x !== "default" ? x : void 0,
    K = C !== "default" ? C : void 0,
    X = g || void 0;
  let J;
  return e[15] !== a || e[16] !== q || e[17] !== I.className || e[18] !== I.style || e[19] !== V || e[20] !== K || e[21] !== X || e[22] !== H || e[23] !== Z ? (J = sYn("div", {
    ref: E,
    role: "group",
    "aria-label": H,
    className: I.className,
    style: I.style,
    "data-menu-section": !0,
    "data-next-is-section": Z,
    "data-divider-visibility": V,
    "data-trailing-divider-visibility": K,
    "data-no-divider": X,
    children: [q, a]
  }), e[15] = a, e[16] = q, e[17] = I.className, e[18] = I.style, e[19] = V, e[20] = K, e[21] = X, e[22] = H, e[23] = Z, e[24] = J) : J = e[24], J;
}
i(aYr, "MenuSection"), e3(), w1(), Aa(), s3(), BT(), K_();
function qen({
  children: r,
  trigger: e = "hover",
  placement: a,
  anchorRef: s,
  offset: l,
  keepHoverSubmenuInset: u = !1,
  closeOnSelect: p,
  open: m,
  defaultOpen: b = !1,
  onOpenChange: g,
  hoverOpenDelay: _,
  keepOpenOnHoverOut: k = !1,
  dismissOnReferenceScroll: x = !1,
  suppressSiblingPointerGuard: C = !1,
  virtualFocus: E = !1,
  focusItemOnOpen: A
}) {
  const $ = nNe(),
    I = Bd(),
    [R, M] = k3(m, b, g, "LegacyMenu.SubMenu"),
    P = m !== void 0,
    j = e === "hover" && (!P || s == null),
    [L, z] = fAt(null),
    {
      focusItemOnHoverEnabled: B,
      markKeyboardNavigation: F,
      markPointerNavigation: q,
      resetFocusItemOnHover: H
    } = wen(),
    [Z, V] = fAt(""),
    [K, X] = fAt(!1),
    J = sY([]),
    te = sY([]),
    ne = sY(null),
    ie = $wi(),
    W = sY(null),
    oe = sY(new Set());
  OXr($, R);
  const le = qXr();
  mAt(() => {
    le && le.setSubMenuOpen(R);
  }, [R, le]);
  const Q = sY(R);
  mAt(() => {
    const ht = Q.current;
    Q.current = R, ht !== R && (V(""), R || z(null), H());
  }, [R, H]);
  const ce = ZM(ht => {
    M(ht);
  }, [M]);
  mAt(() => {
    if (le) return le.registerSubMenuOpener(() => ce(!0)), () => {
      le.registerSubMenuOpener(null);
    };
  }, [le, ce]);
  const de = ZM((ht, wt, dn) => {
      const Vt = ne.current;
      !ht && e === "hover" && (dn === "hover" || dn === "safe-polygon") && (k || Vt?.value && Vt.ownerDocument.activeElement === Vt) || ce(ht);
    }, [k, ce, e]),
    pe = ZM(() => {
      ce(!1);
    }, [ce]),
    ue = a ?? (e === "hover" ? I === "rtl" ? "left-start" : "right-start" : "bottom-start"),
    ge = {
      mainAxis: -2,
      alignmentAxis: -2
    },
    Ae = l ?? (u ? ge : e === "hover" ? ge : 4),
    {
      refs: Se,
      floatingStyles: je,
      context: He
    } = pfe({
      nodeId: $,
      open: R,
      onOpenChange: de,
      placement: ue,
      middleware: [TIe(Ae), IIe(), $Ie({
        crossAxis: ue.startsWith("left") || ue.startsWith("right")
      }), NIe({
        padding: 8,
        apply({
          availableWidth: ht,
          availableHeight: wt,
          elements: dn
        }) {
          dn.floating.style.setProperty($Kr, `${Math.max(0, Math.floor(ht))}px`), dn.floating.style.setProperty(_en, `${Math.max(0, Math.floor(wt))}px`);
        }
      })],
      whileElementsMounted: zme,
      transform: !1
    });
  Iwi(() => {
    const ht = s?.current;
    ht && Se.setReference(ht);
  }), NKr(j && R && !C, Se.domReference);
  const {
      activeId: Ue
    } = JXr($, R),
    et = Ue != null ? 0 : _ ?? 75,
    ut = uIt(He, {
      enabled: j,
      delay: {
        open: et
      },
      handleClose: EIt({
        blockPointerEvents: !1,
        requireIntent: !1
      })
    }),
    nt = cNe(He, {
      enabled: e === "click" && !P
    }),
    Ve = a0e(),
    Ie = lNe(He, {
      ancestorScroll: x,
      bubbles: !0,
      outsidePressEvent: "click",
      outsidePress: Ve
    }),
    De = mNe(He, {
      role: "menu"
    }),
    Ze = _It(He, {
      listRef: J,
      activeIndex: L,
      onNavigate: z,
      nested: !0,
      rtl: I === "rtl",
      loop: !0,
      focusItemOnOpen: E ? !1 : A ?? !0,
      virtual: K || E,
      focusItemOnHover: B && !E
    }),
    Ge = xIt(He, {
      listRef: te,
      activeIndex: L,
      onMatch: K ? void 0 : z,
      enabled: !K && !E
    }),
    {
      getReferenceProps: at,
      getFloatingProps: Me,
      getItemProps: We
    } = dNe([ut, nt, Ie, De, Ze, Ge]),
    re = yen(We, R),
    Je = ZM(ht => {
      const {
        role: wt,
        ...dn
      } = hen(at(ht));
      return dn;
    }, [at]),
    rt = ZM(ht => {
      const wt = oe.current;
      return wt.add(ht), () => {
        wt.delete(ht);
      };
    }, []),
    lt = ZM(() => W.current !== null, []),
    Fe = ZM(ht => {
      W.current = ht;
      for (const wt of oe.current) wt();
      s || Se.setReference(ht);
    }, [s, Se.setReference]),
    ze = ZM(() => ({
      ...Je(),
      id: ie,
      ref: Fe,
      "aria-haspopup": "menu",
      "aria-expanded": R
    }), [Je, Fe, ie, R]),
    {
      isMounted: Re,
      styles: vt
    } = kIt(He, {
      duration: {
        open: 0,
        close: FMi
      },
      initial: {
        opacity: 0,
        transform: "scale(1)"
      }
    }),
    Rt = Nwi(() => ({
      isOpen: R,
      isMounted: Re,
      setIsOpen: ce,
      closeFromKeyboard: pe,
      activeIndex: L,
      setActiveIndex: z,
      markKeyboardNavigation: F,
      markPointerNavigation: q,
      trigger: e,
      closeOnSelect: p,
      nodeId: $,
      activeDescendantIdPrefix: K ? $ : void 0,
      listRef: J,
      labelsRef: te,
      searchInputRef: ne,
      searchValue: Z,
      setSearchValue: V,
      hasSearchInput: K,
      setHasSearchInput: X,
      triggerId: ie,
      subscribeTriggerElement: rt,
      hasTriggerElement: lt,
      refs: Se,
      floatingStyles: je,
      transitionStyles: vt,
      context: He,
      getReferenceProps: Je,
      getFloatingProps: Me,
      getItemProps: re,
      getTriggerProps: ze,
      virtualFocus: E
    }), [R, Re, ce, pe, L, e, F, q, p, $, Z, K, ie, rt, lt, E, Se, je, vt, He, Je, Me, re, ze]);
  return Ju(rNe, {
    id: $,
    children: Ju(Kq.Provider, {
      value: Rt,
      children: r
    })
  });
}
i(qen, "SubMenu");
function oYr(r) {
  const e = cYn(45),
    {
      children: a,
      disabled: s,
      label: l,
      leading: u,
      leadingStyle: p,
      trailing: m,
      contentStyle: b,
      trailingStyle: g
    } = r,
    _ = s === void 0 ? !1 : s,
    {
      activeIndexStore: k,
      getItemProps: x,
      activeDescendantIdPrefix: C,
      shouldAllowPointerInteraction: E
    } = Cee("LegacyMenu.SubMenuTrigger"),
    A = u0e("LegacyMenu.SubMenuTrigger"),
    $ = kee(),
    I = Bd(),
    R = $ === "body",
    P = (l ?? (typeof a == "string" ? a : "")) || null;
  let j;
  e[0] !== P ? (j = {
    label: P
  }, e[0] = P, e[1] = j) : j = e[1];
  const {
      ref: L,
      index: z
    } = ufe(j),
    B = s0e(k, z);
  let F;
  e[2] !== L || e[3] !== A.refs.setReference ? (F = [L, A.refs.setReference], e[2] = L, e[3] = A.refs.setReference, e[4] = F) : F = e[4];
  const q = ev(F);
  let H;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (H = Ju(Mn, {
    name: "chevron-right",
    color: "tertiary"
  }), e[5] = H) : H = e[5];
  const Z = H;
  let V;
  e[6] !== _ || e[7] !== B || e[8] !== A.isOpen ? (V = xXr({
    disabled: _,
    expanded: A.isOpen,
    focused: B
  }), e[6] = _, e[7] = B, e[8] = A.isOpen, e[9] = V) : V = e[9];
  const K = V,
    X = A.isOpen,
    J = A.isOpen || void 0,
    te = B ? 0 : -1,
    ne = _ || void 0,
    ie = _ || void 0,
    W = B || void 0,
    oe = K.className,
    le = K.style;
  let Q;
  e[10] !== C || e[11] !== I || e[12] !== _ || e[13] !== x || e[14] !== z || e[15] !== E || e[16] !== A ? (Q = A.getReferenceProps(x({
    ...xee(C, z),
    onMouseDown(Ae) {
      E(Ae.nativeEvent) || (Ae.preventDefault(), Ae.stopPropagation());
    },
    onClick(Ae) {
      if (!E(Ae.nativeEvent)) {
        Ae.preventDefault(), Ae.stopPropagation();
        return;
      }
      !_ && A.trigger === "hover" && A.setIsOpen(!0);
    },
    onKeyDown(Ae) {
      (V$(Ae.key, I) === "end" || Ae.key === "Enter" || Ae.key === " ") && !_ && (Ae.preventDefault(), Ae.stopPropagation(), A.setIsOpen(!0));
    }
  })), e[10] = C, e[11] = I, e[12] = _, e[13] = x, e[14] = z, e[15] = E, e[16] = A, e[17] = Q) : Q = e[17];
  let ce;
  e[18] !== $ || e[19] !== K.className || e[20] !== K.style || e[21] !== A.isOpen || e[22] !== ne || e[23] !== ie || e[24] !== W || e[25] !== Q || e[26] !== J || e[27] !== te ? (ce = {
    role: "menuitem",
    "aria-haspopup": "menu",
    "aria-expanded": X,
    "data-component": "menu-submenu-trigger",
    "data-expanded": J,
    tabIndex: te,
    "aria-disabled": ne,
    "data-disabled": ie,
    "data-focused": W,
    [vee]: $,
    className: oe,
    style: le,
    ...Q
  }, e[18] = $, e[19] = K.className, e[20] = K.style, e[21] = A.isOpen, e[22] = ne, e[23] = ie, e[24] = W, e[25] = Q, e[26] = J, e[27] = te, e[28] = ce) : ce = e[28];
  const de = ce;
  let pe;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (pe = Pen(), e[29] = pe) : pe = e[29];
  const ye = pe;
  let ue;
  e[30] !== m ? (ue = m != null ? Ju("div", {
    className: ye.className,
    style: ye.style,
    "data-component": "menu-submenu-right-section",
    children: m
  }) : void 0, e[30] = m, e[31] = ue) : ue = e[31];
  let ge;
  e[32] !== a || e[33] !== b || e[34] !== _ || e[35] !== u || e[36] !== p || e[37] !== ue || e[38] !== g ? (ge = Ju(pj, {
    disabled: _,
    leading: u,
    leadingStyle: p,
    contentStyle: b,
    trailing: ue,
    rightFallback: Z,
    trailingStyle: g,
    children: a
  }), e[32] = a, e[33] = b, e[34] = _, e[35] = u, e[36] = p, e[37] = ue, e[38] = g, e[39] = ge) : ge = e[39];
  const we = ge;
  let Ce;
  return e[40] !== R || e[41] !== q || e[42] !== we || e[43] !== de ? (Ce = R ? Ju("li", {
    ref: q,
    ...de,
    children: we
  }) : Ju("div", {
    ref: q,
    ...de,
    children: we
  }), e[40] = R, e[41] = q, e[42] = we, e[43] = de, e[44] = Ce) : Ce = e[44], Ce;
}
i(oYr, "SubMenuTrigger");
function sYr(r) {
  const e = cYn(24);
  let a, s, l, u, p, m;
  e[0] !== r ? ({
    children: a,
    label: u,
    showChevron: m,
    onKeyDown: p,
    closeOnSelect: s,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6]);
  const b = m === void 0 ? !0 : m,
    g = u0e("LegacyMenu.SubMenuItem"),
    _ = Bd(),
    k = u ?? (typeof a == "string" ? a : "");
  let x;
  e[7] !== _ || e[8] !== l.disabled || e[9] !== p || e[10] !== g ? (x = i(R => {
    l.disabled || (p?.(R), !R.defaultPrevented && V$(R.key, _) === "end" && (R.preventDefault(), R.stopPropagation(), g.setIsOpen(!0)));
  }, "t2"), e[7] = _, e[8] = l.disabled, e[9] = p, e[10] = g, e[11] = x) : x = e[11];
  const C = x;
  let E;
  e[12] !== b ? (E = b ? Ju(Mn, {
    name: "chevron-right",
    color: "tertiary"
  }) : void 0, e[12] = b, e[13] = E) : E = e[13];
  const A = E,
    $ = s ?? g.closeOnSelect;
  let I;
  return e[14] !== A || e[15] !== a || e[16] !== C || e[17] !== k || e[18] !== l || e[19] !== g.getReferenceProps || e[20] !== g.isOpen || e[21] !== g.refs.setReference || e[22] !== $ ? (I = Ju(Fen, {
    ...l,
    contextPart: "LegacyMenu.SubMenuItem",
    itemLabel: k,
    closeOnSelect: $,
    "aria-haspopup": "menu",
    "aria-expanded": g.isOpen,
    referenceRef: g.refs.setReference,
    itemPropsTransform: g.getReferenceProps,
    onKeyDown: C,
    trailingAccessory: A,
    children: a
  }), e[14] = A, e[15] = a, e[16] = C, e[17] = k, e[18] = l, e[19] = g.getReferenceProps, e[20] = g.isOpen, e[21] = g.refs.setReference, e[22] = $, e[23] = I) : I = e[23], I;
}
i(sYr, "SubMenuItem");
function cYr({
  children: r,
  header: e,
  footer: a,
  "aria-label": s,
  "data-testid": l,
  onPointerEnter: u,
  keepSearchFocus: p = !1,
  className: m,
  surfaceStyle: b,
  contentStyle: g,
  listStyle: _,
  width: k,
  minWidth: x,
  maxWidth: C,
  maxHeight: E,
  size: A,
  contentPadding: $
}) {
  const I = rP(),
    R = u0e("LegacyMenu.SubMenuContent"),
    {
      shouldAllowPointerInteraction: M
    } = dj("LegacyMenu.SubMenuContent"),
    P = zen(),
    j = Bd(),
    L = a3(),
    {
      portalLayerStyles: z
    } = o3("popover", R.isMounted),
    B = A ?? I?.menuSize ?? "sm",
    {
      virtualFocus: F
    } = R,
    q = Rwi(R.subscribeTriggerElement, R.hasTriggerElement, () => !1);
  if (!R.isMounted) return null;
  const H = {
      ...R.floatingStyles,
      ...R.transitionStyles,
      ...z,
      ...$Oe({
        width: k,
        minWidth: x,
        maxWidth: C,
        clampToAvailableWidth: !0
      }),
      ...IOe({
        isOpen: R.isOpen,
        isPositioned: R.context.isPositioned
      })
    },
    Z = DOe({
      className: m,
      size: B,
      surfaceStyle: b,
      style: H
    }),
    V = OOe(g),
    K = FOe(!1, _),
    X = ven(E),
    J = e != null || a != null,
    te = zOe(J ? {
      maxHeight: X
    } : void 0),
    ne = BOe(),
    ie = qOe(),
    W = $ === void 0 ? V.style : {
      ...V.style,
      padding: $,
      scrollPaddingBlock: $
    },
    oe = i(ce => {
      ce.stopPropagation();
    }, "handleClick"),
    le = q ? R.triggerId : void 0,
    Q = i(ce => {
      R.markPointerNavigation();
      const de = ben(ce, R.listRef);
      if (de != null && de !== R.activeIndex && R.setActiveIndex(de), !p || de == null) return;
      const pe = R.searchInputRef.current;
      if (pe == null) return;
      const ye = pe.ownerDocument.activeElement;
      ye !== pe && (ye instanceof HTMLInputElement || ye instanceof HTMLTextAreaElement || pe.focus({
        preventScroll: !0
      }));
    }, "handleHoverMove");
  return Ju(KY, {
    ...(L ? {
      root: L
    } : {}),
    children: Ju(dfe, {
      context: R.context,
      disabled: F,
      initialFocus: R.hasSearchInput ? R.searchInputRef : -1,
      returnFocus: !1,
      modal: !1,
      closeOnFocusOut: R.trigger === "click",
      children: Ju("div", {
        ref: R.refs.setFloating,
        className: Z.className,
        style: Z.style,
        "data-component": "menu-popup",
        "data-submenu": "",
        "data-size": B,
        ...(l ? {
          "data-testid": l
        } : {}),
        ...R.getFloatingProps({
          ...(le === void 0 ? {} : {
            "aria-labelledby": le
          }),
          onClick: oe,
          onPointerEnter: u,
          onMouseMove(ce) {
            Q(ce.target);
          },
          onPointerMove(ce) {
            Q(ce.target);
          },
          onKeyDown(ce) {
            if (men(ce) && R.markKeyboardNavigation(), V$(ce.key, j) === "start" || ce.key === "Escape") {
              ce.preventDefault(), ce.stopPropagation(), R.closeFromKeyboard();
              const de = R.refs.domReference.current;
              de instanceof HTMLElement && de.focus();
            }
          }
        }),
        children: Ju(zXr.Provider, {
          value: !0,
          children: Ju(t3, {
            menuSize: B,
            children: Ju(KOe, {
              layerNodeId: R.nodeId,
              children: Ju(Ien, {
                activeIndex: R.activeIndex,
                setIsOpen: R.setIsOpen,
                getItemProps: R.getItemProps,
                searchValue: R.searchValue,
                closeOnSelect: R.closeOnSelect,
                virtualFocus: F,
                activeDescendantIdPrefix: R.activeDescendantIdPrefix,
                shouldAllowPointerInteraction: M,
                closeMenuLayersOnSelect: P,
                children: Ju(cIt, {
                  elementsRef: R.listRef,
                  labelsRef: R.labelsRef,
                  children: J ? Mwi("div", {
                    className: te.className,
                    style: te.style,
                    role: "menu",
                    "aria-label": s ?? "Submenu",
                    "data-component": "menu-layout",
                    children: [e != null ? Ju("div", {
                      className: ne.className,
                      style: ne.style,
                      "data-component": "menu-header",
                      children: Ju(A8, {
                        value: "header",
                        children: e
                      })
                    }) : null, Ju(z4, {
                      className: wXr,
                      rootStyle: Ten(),
                      maxHeight: "none",
                      "data-component": "menu-body-scroll",
                      children: Ju("div", {
                        className: V.className,
                        style: W,
                        "data-component": "menu-content",
                        children: Ju("ul", {
                          role: "presentation",
                          className: K.className,
                          style: K.style,
                          "data-component": "menu-list",
                          children: Ju(A8, {
                            value: "body",
                            children: Ju(l0e, {
                              children: r
                            })
                          })
                        })
                      })
                    }), a != null ? Ju("div", {
                      className: ie.className,
                      style: ie.style,
                      "data-component": "menu-footer",
                      children: Ju(A8, {
                        value: "footer",
                        children: a
                      })
                    }) : null]
                  }) : Ju(z4, {
                    maxHeight: X,
                    children: Ju("div", {
                      className: V.className,
                      style: W,
                      "data-component": "menu-content",
                      children: Ju("ul", {
                        role: "menu",
                        "aria-label": s ?? "Submenu",
                        className: K.className,
                        style: K.style,
                        "data-component": "menu-list",
                        children: Ju(A8, {
                          value: "body",
                          children: Ju(l0e, {
                            children: r
                          })
                        })
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
}
i(cYr, "SubMenuContent"), w1();
function lYr(r) {
  const e = lYn(9);
  let a, s, l, u;
  e[0] !== r ? ({
    children: a,
    label: l,
    ignoreSearch: s,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const p = l ?? (typeof a == "string" ? a : "");
  if (!XOe(p, s, "LegacyMenu.SwitchItem")) return null;
  let b;
  return e[5] !== a || e[6] !== p || e[7] !== u ? (b = cY(uYr, {
    ...u,
    itemLabel: p,
    children: a
  }), e[5] = a, e[6] = p, e[7] = u, e[8] = b) : b = e[8], b;
}
i(lYr, "MenuSwitchItem");
function uYr(r) {
  const e = lYn(62),
    {
      children: a,
      "data-testid": s,
      checked: l,
      defaultChecked: u,
      onChange: p,
      disabled: m,
      switchVariant: b,
      leading: g,
      leadingStyle: _,
      trailing: k,
      contentStyle: x,
      trailingStyle: C,
      rootStyle: E,
      tooltip: A,
      closeOnSelect: $,
      itemLabel: I
    } = r,
    R = u === void 0 ? !1 : u,
    M = m === void 0 ? !1 : m,
    {
      activeIndexStore: P,
      shouldAllowPointerInteraction: j,
      closeMenuLayersOnSelect: L,
      getItemProps: z,
      setIsOpen: B,
      closeOnSelect: F,
      activeDescendantIdPrefix: q
    } = Cee("LegacyMenu.SwitchItem"),
    H = Eee(),
    Z = kee(),
    V = Z === "body",
    K = $ ?? F ?? !1,
    [X, J] = Pwi(R),
    te = l !== void 0,
    ne = te ? l : X,
    ie = I || null;
  let W;
  e[0] !== ie ? (W = {
    label: ie
  }, e[0] = ie, e[1] = W) : W = e[1];
  const {
      ref: oe,
      index: le
    } = ufe(W),
    Q = s0e(P, le);
  let ce;
  e[2] !== L || e[3] !== K || e[4] !== M || e[5] !== ne || e[6] !== te || e[7] !== p || e[8] !== B ? (ce = i(() => {
    if (M) return;
    const We = !ne;
    te || J(We);
    const re = {
      defaultPrevented: !1,
      preventDefault: i(() => {
        re.defaultPrevented = !0;
      }, "preventDefault")
    };
    p?.(We, re), K && !re.defaultPrevented && L(B);
  }, "t5"), e[2] = L, e[3] = K, e[4] = M, e[5] = ne, e[6] = te, e[7] = p, e[8] = B, e[9] = ce) : ce = e[9];
  const de = ce;
  let pe;
  e[10] !== de || e[11] !== j ? (pe = i(We => {
    if (!j(We.nativeEvent)) {
      We.preventDefault(), We.stopPropagation();
      return;
    }
    We.preventDefault(), We.stopPropagation(), de();
  }, "t6"), e[10] = de, e[11] = j, e[12] = pe) : pe = e[12];
  const ye = pe;
  let ue;
  e[13] !== M || e[14] !== de ? (ue = i(We => {
    M || (We.key === "Enter" || We.key === " ") && (We.preventDefault(), We.stopPropagation(), de());
  }, "t7"), e[13] = M, e[14] = de, e[15] = ue) : ue = e[15];
  const ge = ue;
  let we;
  e[16] !== q || e[17] !== z || e[18] !== ye || e[19] !== ge || e[20] !== le ? (we = z({
    ...xee(q, le),
    onClick: ye,
    onKeyDown: ge
  }), e[16] = q, e[17] = z, e[18] = ye, e[19] = ge, e[20] = le, e[21] = we) : we = e[21];
  const Ce = we;
  let Ae;
  e[22] !== M || e[23] !== Q || e[24] !== H || e[25] !== E ? (Ae = kXr({
    disabled: M,
    focused: Q,
    inSubmenu: H
  }, E), e[22] = M, e[23] = Q, e[24] = H, e[25] = E, e[26] = Ae) : Ae = e[26];
  const Se = Ae,
    je = Q ? 0 : -1,
    He = M || void 0,
    Ue = ne || void 0,
    et = M || void 0,
    ut = Q || void 0;
  let nt;
  e[27] !== s ? (nt = s ? {
    "data-testid": s
  } : {}, e[27] = s, e[28] = nt) : nt = e[28];
  let Ve;
  e[29] !== ne || e[30] !== Z || e[31] !== Se.className || e[32] !== Se.style || e[33] !== Ce || e[34] !== je || e[35] !== He || e[36] !== Ue || e[37] !== et || e[38] !== ut || e[39] !== nt ? (Ve = {
    role: "menuitemcheckbox",
    "aria-checked": ne,
    tabIndex: je,
    "aria-disabled": He,
    "data-checked": Ue,
    "data-component": "menu-toggle-row",
    "data-disabled": et,
    "data-focused": ut,
    ...nt,
    [vee]: Z,
    className: Se.className,
    style: Se.style,
    ...Ce
  }, e[29] = ne, e[30] = Z, e[31] = Se.className, e[32] = Se.style, e[33] = Ce, e[34] = je, e[35] = He, e[36] = Ue, e[37] = et, e[38] = ut, e[39] = nt, e[40] = Ve) : Ve = e[40];
  const Ie = Ve;
  let De;
  e[41] !== M || e[42] !== ne || e[43] !== b ? (De = cY(HDe, {
    checked: ne,
    disabled: M,
    size: "sm",
    variant: b
  }), e[41] = M, e[42] = ne, e[43] = b, e[44] = De) : De = e[44];
  let Ze;
  e[45] !== a || e[46] !== x || e[47] !== M || e[48] !== g || e[49] !== _ || e[50] !== De || e[51] !== k || e[52] !== C ? (Ze = cY(pj, {
    disabled: M,
    leading: g,
    leadingStyle: _,
    contentStyle: x,
    trailing: k,
    trailingStyle: C,
    trailingAccessory: De,
    children: a
  }), e[45] = a, e[46] = x, e[47] = M, e[48] = g, e[49] = _, e[50] = De, e[51] = k, e[52] = C, e[53] = Ze) : Ze = e[53];
  const Ge = Ze;
  let at;
  e[54] !== V || e[55] !== oe || e[56] !== Ge || e[57] !== Ie ? (at = V ? cY("li", {
    ref: oe,
    ...Ie,
    children: Ge
  }) : cY("div", {
    ref: oe,
    ...Ie,
    children: Ge
  }), e[54] = V, e[55] = oe, e[56] = Ge, e[57] = Ie, e[58] = at) : at = e[58];
  const Me = at;
  if (A != null) {
    let We;
    return e[59] !== Me || e[60] !== A ? (We = cY(See, {
      content: A,
      openDelay: 0,
      closeDelay: 0,
      children: Me
    }), e[59] = Me, e[60] = A, e[61] = We) : We = e[61], We;
  }
  return Me;
}
i(uYr, "MenuSwitchItemInner"), DY();
function dYr(r) {
  const e = jwi(21),
    {
      title: a,
      subtitle: s,
      inline: l,
      wrapSubtitle: u
    } = r,
    p = l === void 0 ? !1 : l,
    m = u === void 0 ? !1 : u;
  let b;
  e[0] !== p ? (b = AXr(p), e[0] = p, e[1] = b) : b = e[1];
  const g = b;
  let _;
  e[2] !== p ? (_ = TXr(p), e[2] = p, e[3] = _) : _ = e[3];
  const k = _;
  let x;
  e[4] !== p || e[5] !== m ? (x = $Xr({
    inline: p,
    wrap: m
  }), e[4] = p, e[5] = m, e[6] = x) : x = e[6];
  const C = x,
    E = p || void 0;
  let A;
  e[7] !== a || e[8] !== k.className || e[9] !== k.style ? (A = uYn(xo, {
    size: "md",
    weight: "regular",
    color: "primary",
    className: k.className,
    style: k.style,
    children: a
  }), e[7] = a, e[8] = k.className, e[9] = k.style, e[10] = A) : A = e[10];
  let $;
  e[11] !== s || e[12] !== C || e[13] !== m ? ($ = s != null ? uYn(xo, {
    size: "sm",
    weight: "regular",
    color: "tertiary",
    className: C.className,
    style: C.style,
    "data-wrap": m || void 0,
    children: s
  }) : null, e[11] = s, e[12] = C, e[13] = m, e[14] = $) : $ = e[14];
  let I;
  return e[15] !== E || e[16] !== A || e[17] !== $ || e[18] !== g.className || e[19] !== g.style ? (I = Lwi("div", {
    className: g.className,
    style: g.style,
    "data-inline": E,
    children: [A, $]
  }), e[15] = E, e[16] = A, e[17] = $, e[18] = g.className, e[19] = g.style, e[20] = I) : I = e[20], I;
}
i(dYr, "MenuTextItem");
var PPi = {
  title: {
    kZKoxP: "ui-xk0z11",
    kB7OPa: "ui-9f619",
    kVQacm: "ui-b3r6kr",
    $$css: !0
  }
};
function pYr(r) {
  const e = Dwi(9),
    {
      title: a,
      divider: s
    } = r;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Men(!1, PPi.title), e[0] = l) : l = e[0];
  const u = l;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = MXr(), e[1] = p) : p = e[1];
  const m = p;
  let b;
  e[2] !== s ? (b = s ? hAt("div", {
    role: "presentation",
    "aria-hidden": "true",
    className: m.className,
    style: m.style
  }) : null, e[2] = s, e[3] = b) : b = e[3];
  let g;
  e[4] !== a ? (g = a !== void 0 ? hAt("div", {
    role: "presentation",
    className: u.className,
    "data-component": "menu-section-title",
    style: u.style,
    children: hAt("span", {
      children: a
    })
  }) : null, e[4] = a, e[5] = g) : g = e[5];
  let _;
  return e[6] !== b || e[7] !== g ? (_ = Owi(Fwi, {
    children: [b, g]
  }), e[6] = b, e[7] = g, e[8] = _) : _ = e[8], _;
}
i(pYr, "MenuVirtualizedSectionHeader"), w1();
var d0e = typeof window < "u" ? mYn : fYn;
function Uen(r) {
  if (r !== void 0) switch (typeof r) {
    case "number":
      return r;
    case "string":
      {
        if (r.endsWith("px")) return parseFloat(r);
        break;
      }
  }
}
i(Uen, "oe");
function mYr({
  box: r,
  defaultHeight: e,
  defaultWidth: a,
  disabled: s,
  element: l,
  mode: u,
  style: p
}) {
  const {
      styleHeight: m,
      styleWidth: b
    } = tB(() => ({
      styleHeight: Uen(p?.height),
      styleWidth: Uen(p?.width)
    }), [p?.height, p?.width]),
    [g, _] = bAt({
      height: e,
      width: a
    }),
    k = s || u === "only-height" && m !== void 0 || u === "only-width" && b !== void 0 || m !== void 0 && b !== void 0;
  return d0e(() => {
    if (l === null || k) return;
    const x = new ResizeObserver(C => {
      for (const E of C) {
        const {
          contentRect: A,
          target: $
        } = E;
        l === $ && _(I => I.height === A.height && I.width === A.width ? I : {
          height: A.height,
          width: A.width
        });
      }
    });
    return x.observe(l, {
      box: r
    }), () => {
      x?.unobserve(l);
    };
  }, [r, k, l, m, b]), tB(() => ({
    height: m ?? g.height,
    width: b ?? g.width
  }), [g, m, b]);
}
i(mYr, "Ie");
function fYr(r) {
  const e = hYn(() => {
    throw new Error("Cannot call during render.");
  });
  return d0e(() => {
    e.current = r;
  }, [r]), g$e(a => e.current?.(a), [e]);
}
i(fYr, "ae");
var Aee = null;
function hYr(r = !1) {
  if (Aee === null || r) {
    const e = document.createElement("div"),
      a = e.style;
    a.width = "50px", a.height = "50px", a.overflow = "scroll", a.direction = "rtl";
    const s = document.createElement("div"),
      l = s.style;
    return l.width = "100px", l.height = "100px", e.appendChild(s), document.body.appendChild(e), e.scrollLeft > 0 ? Aee = "positive-descending" : (e.scrollLeft = 1, e.scrollLeft === 0 ? Aee = "negative" : Aee = "positive-ascending"), document.body.removeChild(e), Aee;
  }
  return Aee;
}
i(hYr, "be");