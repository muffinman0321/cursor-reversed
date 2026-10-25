function hgu({
  children: e,
  trigger: t = "hover",
  placement: n,
  anchorRef: i,
  offset: r,
  keepHoverSubmenuInset: s = !1,
  closeOnSelect: o,
  open: a,
  defaultOpen: c = !1,
  onOpenChange: l,
  hoverOpenDelay: u,
  keepOpenOnHoverOut: h = !1,
  dismissOnReferenceScroll: p = !1,
  suppressSiblingPointerGuard: g = !1,
  virtualFocus: f = !1,
  focusItemOnOpen: v
}) {
  const b = dws(),
    y = IM(),
    [w, E] = iq(a, c, l, "LegacyMenu.SubMenu"),
    x = a !== void 0,
    A = t === "hover" && (!x || i == null),
    [M, D] = q5s(null),
    {
      focusItemOnHoverEnabled: L,
      markKeyboardNavigation: O,
      markPointerNavigation: F,
      resetFocusItemOnHover: H
    } = Smu(),
    [B, G] = q5s(""),
    [j, q] = q5s(!1),
    z = X7t([]),
    Y = X7t([]),
    Z = X7t(null),
    X = t_v(),
    K = X7t(null),
    Q = X7t(new Set());
  Bhf(b, w);
  const te = Gfv();
  z5s(() => {
    te && te.setSubMenuOpen(w);
  }, [w, te]);
  const ee = X7t(w);
  z5s(() => {
    const Tt = ee.current;
    ee.current = w, Tt !== w && (G(""), w || D(null), H());
  }, [w, H]);
  const ne = RJe(Tt => {
    E(Tt);
  }, [E]);
  z5s(() => {
    if (te) return te.registerSubMenuOpener(() => ne(!0)), () => {
      te.registerSubMenuOpener(null);
    };
  }, [te, ne]);
  const oe = RJe((Tt, Wt, Ht) => {
      const Pt = Z.current;
      !Tt && t === "hover" && (Ht === "hover" || Ht === "safe-polygon") && (h || Pt?.value && Pt.ownerDocument.activeElement === Pt) || ne(Tt);
    }, [h, ne, t]),
    ce = RJe(() => {
      ne(!1);
    }, [ne]),
    ue = n ?? (t === "hover" ? y === "rtl" ? "left-start" : "right-start" : "bottom-start"),
    de = {
      mainAxis: -2,
      alignmentAxis: -2
    },
    me = r ?? (s ? de : t === "hover" ? de : 4),
    {
      refs: Ce,
      floatingStyles: ye,
      context: ke
    } = xMi({
      nodeId: b,
      open: w,
      onOpenChange: oe,
      placement: ue,
      middleware: [iRi(me), sRi(), rRi({
        crossAxis: ue.startsWith("left") || ue.startsWith("right")
      }), oRi({
        padding: 8,
        apply({
          availableWidth: Tt,
          availableHeight: Wt,
          elements: Ht
        }) {
          Ht.floating.style.setProperty(B5s, `${Math.max(0, Math.floor(Tt))}px`), Ht.floating.style.setProperty(Z5i, `${Math.max(0, Math.floor(Wt))}px`);
        }
      })],
      whileElementsMounted: L0n,
      transform: !1
    });
  n_v(() => {
    const Tt = i?.current;
    Tt && Ce.setReference(Tt);
  }), bvv(A && w && !g, Ce.domReference);
  const {
      activeId: Re
    } = cvv(b, w),
    Ne = Re != null ? 0 : u ?? 75,
    Ke = d1l(ke, {
      enabled: A,
      delay: {
        open: Ne
      },
      handleClose: I1l({
        blockPointerEvents: !1,
        requireIntent: !1
      })
    }),
    qe = vws(ke, {
      enabled: t === "click" && !x
    }),
    je = J5i(),
    it = _ws(ke, {
      ancestorScroll: p,
      bubbles: !0,
      outsidePressEvent: "click",
      outsidePress: je
    }),
    Ge = kws(ke, {
      role: "menu"
    }),
    Xe = S1l(ke, {
      listRef: z,
      activeIndex: M,
      onNavigate: D,
      nested: !0,
      rtl: y === "rtl",
      loop: !0,
      focusItemOnOpen: f ? !1 : v ?? !0,
      virtual: j || f,
      focusItemOnHover: L && !f
    }),
    Be = C1l(ke, {
      listRef: Y,
      activeIndex: M,
      onMatch: j ? void 0 : D,
      enabled: !j && !f
    }),
    {
      getReferenceProps: dt,
      getFloatingProps: et,
      getItemProps: Qe
    } = yws([Ke, qe, it, Ge, Xe, Be]),
    lt = ymu(Qe, w),
    xe = RJe(Tt => {
      const {
        role: Wt,
        ...Ht
      } = vmu(dt(Tt));
      return Ht;
    }, [dt]),
    rt = RJe(Tt => {
      const Wt = Q.current;
      return Wt.add(Tt), () => {
        Wt.delete(Tt);
      };
    }, []),
    Ue = RJe(() => K.current !== null, []),
    mt = RJe(Tt => {
      K.current = Tt;
      for (const Wt of Q.current) Wt();
      i || Ce.setReference(Tt);
    }, [i, Ce.setReference]),
    at = RJe(() => ({
      ...xe(),
      id: X,
      ref: mt,
      "aria-haspopup": "menu",
      "aria-expanded": w
    }), [xe, mt, X, w]),
    {
      isMounted: Je,
      styles: ht
    } = w1l(ke, {
      duration: {
        open: 0,
        close: Qmu
      },
      initial: {
        opacity: 0,
        transform: "scale(1)"
      }
    }),
    Ot = i_v(() => ({
      isOpen: w,
      isMounted: Je,
      setIsOpen: ne,
      closeFromKeyboard: ce,
      activeIndex: M,
      setActiveIndex: D,
      markKeyboardNavigation: O,
      markPointerNavigation: F,
      trigger: t,
      closeOnSelect: o,
      nodeId: b,
      activeDescendantIdPrefix: j ? b : void 0,
      listRef: z,
      labelsRef: Y,
      searchInputRef: Z,
      searchValue: B,
      setSearchValue: G,
      hasSearchInput: j,
      setHasSearchInput: q,
      triggerId: X,
      subscribeTriggerElement: rt,
      hasTriggerElement: Ue,
      refs: Ce,
      floatingStyles: ye,
      transitionStyles: ht,
      context: ke,
      getReferenceProps: xe,
      getFloatingProps: et,
      getItemProps: lt,
      getTriggerProps: at,
      virtualFocus: f
    }), [w, Je, ne, ce, M, t, O, F, o, b, B, j, X, rt, Ue, f, Ce, ye, ht, ke, xe, et, lt, at]);
  return EA(hws, {
    id: b,
    children: EA(xJe.Provider, {
      value: Ot,
      children: e
    })
  });
}
function s_v(e) {
  const t = dgu(45),
    {
      children: n,
      disabled: i,
      label: r,
      leading: s,
      leadingStyle: o,
      trailing: a,
      contentStyle: c,
      trailingStyle: l
    } = e,
    u = i === void 0 ? !1 : i,
    {
      activeIndexStore: h,
      getItemProps: p,
      activeDescendantIdPrefix: g,
      shouldAllowPointerInteraction: f
    } = ZAn("LegacyMenu.SubMenuTrigger"),
    v = i9i("LegacyMenu.SubMenuTrigger"),
    b = QAn(),
    y = IM(),
    w = b === "body",
    x = (r ?? (typeof n == "string" ? n : "")) || null;
  let A;
  t[0] !== x ? (A = {
    label: x
  }, t[0] = x, t[1] = A) : A = t[1];
  const {
      ref: M,
      index: D
    } = EMi(A),
    L = z5i(h, D);
  let O;
  t[2] !== M || t[3] !== v.refs.setReference ? (O = [M, v.refs.setReference], t[2] = M, t[3] = v.refs.setReference, t[4] = O) : O = t[4];
  const F = sq(O);
  let H;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (H = EA(ki, {
    name: "chevron-right",
    color: "tertiary"
  }), t[5] = H) : H = t[5];
  const B = H;
  let G;
  t[6] !== u || t[7] !== L || t[8] !== v.isOpen ? (G = Udf({
    disabled: u,
    expanded: v.isOpen,
    focused: L
  }), t[6] = u, t[7] = L, t[8] = v.isOpen, t[9] = G) : G = t[9];
  const j = G,
    q = v.isOpen,
    z = v.isOpen || void 0,
    Y = L ? 0 : -1,
    Z = u || void 0,
    X = u || void 0,
    K = L || void 0,
    Q = j.className,
    te = j.style;
  let ee;
  t[10] !== g || t[11] !== y || t[12] !== u || t[13] !== p || t[14] !== D || t[15] !== f || t[16] !== v ? (ee = v.getReferenceProps(p({
    ...JAn(g, D),
    onMouseDown(me) {
      f(me.nativeEvent) || (me.preventDefault(), me.stopPropagation());
    },
    onClick(me) {
      if (!f(me.nativeEvent)) {
        me.preventDefault(), me.stopPropagation();
        return;
      }
      !u && v.trigger === "hover" && v.setIsOpen(!0);
    },
    onKeyDown(me) {
      (GQe(me.key, y) === "end" || me.key === "Enter" || me.key === " ") && !u && (me.preventDefault(), me.stopPropagation(), v.setIsOpen(!0));
    }
  })), t[10] = g, t[11] = y, t[12] = u, t[13] = p, t[14] = D, t[15] = f, t[16] = v, t[17] = ee) : ee = t[17];
  let ne;
  t[18] !== b || t[19] !== j.className || t[20] !== j.style || t[21] !== v.isOpen || t[22] !== Z || t[23] !== X || t[24] !== K || t[25] !== ee || t[26] !== z || t[27] !== Y ? (ne = {
    role: "menuitem",
    "aria-haspopup": "menu",
    "aria-expanded": q,
    "data-component": "menu-submenu-trigger",
    "data-expanded": z,
    tabIndex: Y,
    "aria-disabled": Z,
    "data-disabled": X,
    "data-focused": K,
    [ASt]: b,
    className: Q,
    style: te,
    ...ee
  }, t[18] = b, t[19] = j.className, t[20] = j.style, t[21] = v.isOpen, t[22] = Z, t[23] = X, t[24] = K, t[25] = ee, t[26] = z, t[27] = Y, t[28] = ne) : ne = t[28];
  const oe = ne;
  let ce;
  t[29] === Symbol.for("react.memo_cache_sentinel") ? (ce = V1l(), t[29] = ce) : ce = t[29];
  const le = ce;
  let ue;
  t[30] !== a ? (ue = a != null ? EA("div", {
    className: le.className,
    style: le.style,
    "data-component": "menu-submenu-right-section",
    children: a
  }) : void 0, t[30] = a, t[31] = ue) : ue = t[31];
  let de;
  t[32] !== n || t[33] !== c || t[34] !== u || t[35] !== s || t[36] !== o || t[37] !== ue || t[38] !== l ? (de = EA(RSt, {
    disabled: u,
    leading: s,
    leadingStyle: o,
    contentStyle: c,
    trailing: ue,
    rightFallback: B,
    trailingStyle: l,
    children: n
  }), t[32] = n, t[33] = c, t[34] = u, t[35] = s, t[36] = o, t[37] = ue, t[38] = l, t[39] = de) : de = t[39];
  const pe = de;
  let fe;
  return t[40] !== w || t[41] !== F || t[42] !== pe || t[43] !== oe ? (fe = w ? EA("li", {
    ref: F,
    ...oe,
    children: pe
  }) : EA("div", {
    ref: F,
    ...oe,
    children: pe
  }), t[40] = w, t[41] = F, t[42] = pe, t[43] = oe, t[44] = fe) : fe = t[44], fe;
}
function o_v(e) {
  const t = dgu(24);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    children: n,
    label: s,
    showChevron: a,
    onKeyDown: o,
    closeOnSelect: i,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const c = a === void 0 ? !0 : a,
    l = i9i("LegacyMenu.SubMenuItem"),
    u = IM(),
    h = s ?? (typeof n == "string" ? n : "");
  let p;
  t[7] !== u || t[8] !== r.disabled || t[9] !== o || t[10] !== l ? (p = w => {
    r.disabled || (o?.(w), !w.defaultPrevented && GQe(w.key, u) === "end" && (w.preventDefault(), w.stopPropagation(), l.setIsOpen(!0)));
  }, t[7] = u, t[8] = r.disabled, t[9] = o, t[10] = l, t[11] = p) : p = t[11];
  const g = p;
  let f;
  t[12] !== c ? (f = c ? EA(ki, {
    name: "chevron-right",
    color: "tertiary"
  }) : void 0, t[12] = c, t[13] = f) : f = t[13];
  const v = f,
    b = i ?? l.closeOnSelect;
  let y;
  return t[14] !== v || t[15] !== n || t[16] !== g || t[17] !== h || t[18] !== r || t[19] !== l.getReferenceProps || t[20] !== l.isOpen || t[21] !== l.refs.setReference || t[22] !== b ? (y = EA(Imu, {
    ...r,
    contextPart: "LegacyMenu.SubMenuItem",
    itemLabel: h,
    closeOnSelect: b,
    "aria-haspopup": "menu",
    "aria-expanded": l.isOpen,
    referenceRef: l.refs.setReference,
    itemPropsTransform: l.getReferenceProps,
    onKeyDown: g,
    trailingAccessory: v,
    children: n
  }), t[14] = v, t[15] = n, t[16] = g, t[17] = h, t[18] = r, t[19] = l.getReferenceProps, t[20] = l.isOpen, t[21] = l.refs.setReference, t[22] = b, t[23] = y) : y = t[23], y;
}
function pgu({
  children: e,
  header: t,
  footer: n,
  "aria-label": i,
  "data-testid": r,
  onPointerEnter: s,
  keepSearchFocus: o = !1,
  className: a,
  surfaceStyle: c,
  contentStyle: l,
  listStyle: u,
  width: h,
  minWidth: p,
  maxWidth: g,
  maxHeight: f,
  size: v,
  contentPadding: b
}) {
  const y = uDe(),
    w = i9i("LegacyMenu.SubMenuContent"),
    {
      shouldAllowPointerInteraction: E
    } = MSt("LegacyMenu.SubMenuContent"),
    x = igu(),
    A = IM(),
    M = U6(),
    {
      portalLayerStyles: D
    } = Uee("popover", w.isMounted),
    L = v ?? y?.menuSize ?? "sm",
    {
      virtualFocus: O
    } = w,
    F = r_v(w.subscribeTriggerElement, w.hasTriggerElement, () => !1);
  if (!w.isMounted) return null;
  const H = {
      ...w.floatingStyles,
      ...w.transitionStyles,
      ...D,
      ...F5s({
        width: h,
        minWidth: p,
        maxWidth: g,
        clampToAvailableWidth: !0
      }),
      ...U5s({
        isOpen: w.isOpen,
        isPositioned: w.context.isPositioned
      })
    },
    B = $ws({
      className: a,
      size: L,
      surfaceStyle: c,
      style: H
    }),
    G = Wws(l),
    j = Hws(!1, u),
    q = zmu(f),
    z = t != null || n != null,
    Y = Gws(z ? {
      maxHeight: q
    } : void 0),
    Z = jws(),
    X = Vws(),
    K = b === void 0 ? G.style : {
      ...G.style,
      padding: b,
      scrollPaddingBlock: b
    },
    Q = ne => {
      ne.stopPropagation();
    },
    te = F ? w.triggerId : void 0,
    ee = ne => {
      w.markPointerNavigation();
      const oe = bmu(ne, w.listRef);
      if (oe != null && oe !== w.activeIndex && w.setActiveIndex(oe), !o || oe == null) return;
      const ce = w.searchInputRef.current;
      if (ce == null) return;
      const le = ce.ownerDocument.activeElement;
      le !== ce && (le instanceof HTMLInputElement || le instanceof HTMLTextAreaElement || ce.focus({
        preventScroll: !0
      }));
    };
  return EA(B1n, {
    ...(M ? {
      root: M
    } : {}),
    children: EA(IMi, {
      context: w.context,
      disabled: O,
      initialFocus: w.hasSearchInput ? w.searchInputRef : -1,
      returnFocus: !1,
      modal: !1,
      closeOnFocusOut: w.trigger === "click",
      children: EA("div", {
        ref: w.refs.setFloating,
        className: B.className,
        style: B.style,
        "data-component": "menu-popup",
        "data-submenu": "",
        "data-size": L,
        ...(r ? {
          "data-testid": r
        } : {}),
        ...w.getFloatingProps({
          ...(te === void 0 ? {} : {
            "aria-labelledby": te
          }),
          onClick: Q,
          onPointerEnter: s,
          onMouseMove(ne) {
            ee(ne.target);
          },
          onPointerMove(ne) {
            ee(ne.target);
          },
          onKeyDown(ne) {
            if (gmu(ne) && w.markKeyboardNavigation(), GQe(ne.key, A) === "start" || ne.key === "Escape") {
              ne.preventDefault(), ne.stopPropagation(), w.closeFromKeyboard();
              const oe = w.refs.domReference.current;
              oe instanceof HTMLElement && oe.focus();
            }
          }
        }),
        children: EA(S5s.Provider, {
          value: !0,
          children: EA(LI, {
            menuSize: L,
            children: EA(cCs, {
              layerNodeId: w.nodeId,
              children: EA(pmu, {
                activeIndex: w.activeIndex,
                setIsOpen: w.setIsOpen,
                getItemProps: w.getItemProps,
                searchValue: w.searchValue,
                closeOnSelect: w.closeOnSelect,
                virtualFocus: O,
                activeDescendantIdPrefix: w.activeDescendantIdPrefix,
                shouldAllowPointerInteraction: E,
                closeMenuLayersOnSelect: x,
                children: EA(c1l, {
                  elementsRef: w.listRef,
                  labelsRef: w.labelsRef,
                  children: z ? e_v("div", {
                    className: Y.className,
                    style: Y.style,
                    role: "menu",
                    "aria-label": i ?? "Submenu",
                    "data-component": "menu-layout",
                    children: [t != null ? EA("div", {
                      className: Z.className,
                      style: Z.style,
                      "data-component": "menu-header",
                      children: EA(fUe, {
                        value: "header",
                        children: t
                      })
                    }) : null, EA(n0, {
                      className: Yws,
                      rootStyle: y0l(),
                      maxHeight: "none",
                      "data-component": "menu-body-scroll",
                      children: EA("div", {
                        className: G.className,
                        style: K,
                        "data-component": "menu-content",
                        children: EA("ul", {
                          role: "presentation",
                          className: j.className,
                          style: j.style,
                          "data-component": "menu-list",
                          children: EA(fUe, {
                            value: "body",
                            children: EA(K5i, {
                              children: e
                            })
                          })
                        })
                      })
                    }), n != null ? EA("div", {
                      className: X.className,
                      style: X.style,
                      "data-component": "menu-footer",
                      children: EA(fUe, {
                        value: "footer",
                        children: n
                      })
                    }) : null]
                  }) : EA(n0, {
                    maxHeight: q,
                    children: EA("div", {
                      className: G.className,
                      style: K,
                      "data-component": "menu-content",
                      children: EA("ul", {
                        role: "menu",
                        "aria-label": i ?? "Submenu",
                        className: j.className,
                        style: j.style,
                        "data-component": "menu-list",
                        children: EA(fUe, {
                          value: "body",
                          children: EA(K5i, {
                            children: e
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
var K5s = W({
  "menu-sub-menu.js"() {
    "use strict";

    I(), G5(), Tyt(), rde(), J_t(), M5s(), bUe(), E5s(), j7t(), L4t(), vUe(), EJe(), V7t(), cX(), q7t(), nRn(), Q5i(), e9i(), rgu(), JU(), MZe(), O0n(), ip(), xM(), $6(), $ee(), RM();
  }
});
import { jsx as Z7t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mgu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as a_v } from "./react-runtime/react/esm-index-production.js";
function c_v(e) {
  const t = mgu(9);
  let n, i, r, s;
  t[0] !== e ? ({
    children: n,
    label: r,
    ignoreSearch: i,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = r ?? (typeof n == "string" ? n : "");
  if (!k5s(o, i, "LegacyMenu.SwitchItem")) return null;
  let c;
  return t[5] !== n || t[6] !== o || t[7] !== s ? (c = Z7t(l_v, {
    ...s,
    itemLabel: o,
    children: n
  }), t[5] = n, t[6] = o, t[7] = s, t[8] = c) : c = t[8], c;
}
function l_v(e) {
  const t = mgu(62),
    {
      children: n,
      "data-testid": i,
      checked: r,
      defaultChecked: s,
      onChange: o,
      disabled: a,
      switchVariant: c,
      leading: l,
      leadingStyle: u,
      trailing: h,
      contentStyle: p,
      trailingStyle: g,
      rootStyle: f,
      tooltip: v,
      closeOnSelect: b,
      itemLabel: y
    } = e,
    w = s === void 0 ? !1 : s,
    E = a === void 0 ? !1 : a,
    {
      activeIndexStore: x,
      shouldAllowPointerInteraction: A,
      closeMenuLayersOnSelect: M,
      getItemProps: D,
      setIsOpen: L,
      closeOnSelect: O,
      activeDescendantIdPrefix: F
    } = ZAn("LegacyMenu.SwitchItem"),
    H = eRn(),
    B = QAn(),
    G = B === "body",
    j = b ?? O ?? !1,
    [q, z] = a_v(w),
    Y = r !== void 0,
    Z = Y ? r : q,
    X = y || null;
  let K;
  t[0] !== X ? (K = {
    label: X
  }, t[0] = X, t[1] = K) : K = t[1];
  const {
      ref: Q,
      index: te
    } = EMi(K),
    ee = z5i(x, te);
  let ne;
  t[2] !== M || t[3] !== j || t[4] !== E || t[5] !== Z || t[6] !== Y || t[7] !== o || t[8] !== L ? (ne = () => {
    if (E) return;
    const Qe = !Z;
    Y || z(Qe);
    const lt = {
      defaultPrevented: !1,
      preventDefault: () => {
        lt.defaultPrevented = !0;
      }
    };
    o?.(Qe, lt), j && !lt.defaultPrevented && M(L);
  }, t[2] = M, t[3] = j, t[4] = E, t[5] = Z, t[6] = Y, t[7] = o, t[8] = L, t[9] = ne) : ne = t[9];
  const oe = ne;
  let ce;
  t[10] !== oe || t[11] !== A ? (ce = Qe => {
    if (!A(Qe.nativeEvent)) {
      Qe.preventDefault(), Qe.stopPropagation();
      return;
    }
    Qe.preventDefault(), Qe.stopPropagation(), oe();
  }, t[10] = oe, t[11] = A, t[12] = ce) : ce = t[12];
  const le = ce;
  let ue;
  t[13] !== E || t[14] !== oe ? (ue = Qe => {
    E || (Qe.key === "Enter" || Qe.key === " ") && (Qe.preventDefault(), Qe.stopPropagation(), oe());
  }, t[13] = E, t[14] = oe, t[15] = ue) : ue = t[15];
  const de = ue;
  let pe;
  t[16] !== F || t[17] !== D || t[18] !== le || t[19] !== de || t[20] !== te ? (pe = D({
    ...JAn(F, te),
    onClick: le,
    onKeyDown: de
  }), t[16] = F, t[17] = D, t[18] = le, t[19] = de, t[20] = te, t[21] = pe) : pe = t[21];
  const fe = pe;
  let me;
  t[22] !== E || t[23] !== ee || t[24] !== H || t[25] !== f ? (me = Bdf({
    disabled: E,
    focused: ee,
    inSubmenu: H
  }, f), t[22] = E, t[23] = ee, t[24] = H, t[25] = f, t[26] = me) : me = t[26];
  const Ce = me,
    ye = ee ? 0 : -1,
    ke = E || void 0,
    Re = Z || void 0,
    Ne = E || void 0,
    Ke = ee || void 0;
  let qe;
  t[27] !== i ? (qe = i ? {
    "data-testid": i
  } : {}, t[27] = i, t[28] = qe) : qe = t[28];
  let je;
  t[29] !== Z || t[30] !== B || t[31] !== Ce.className || t[32] !== Ce.style || t[33] !== fe || t[34] !== ye || t[35] !== ke || t[36] !== Re || t[37] !== Ne || t[38] !== Ke || t[39] !== qe ? (je = {
    role: "menuitemcheckbox",
    "aria-checked": Z,
    tabIndex: ye,
    "aria-disabled": ke,
    "data-checked": Re,
    "data-component": "menu-toggle-row",
    "data-disabled": Ne,
    "data-focused": Ke,
    ...qe,
    [ASt]: B,
    className: Ce.className,
    style: Ce.style,
    ...fe
  }, t[29] = Z, t[30] = B, t[31] = Ce.className, t[32] = Ce.style, t[33] = fe, t[34] = ye, t[35] = ke, t[36] = Re, t[37] = Ne, t[38] = Ke, t[39] = qe, t[40] = je) : je = t[40];
  const it = je;
  let Ge;
  t[41] !== E || t[42] !== Z || t[43] !== c ? (Ge = Z7t(tFi, {
    checked: Z,
    disabled: E,
    size: "sm",
    variant: c
  }), t[41] = E, t[42] = Z, t[43] = c, t[44] = Ge) : Ge = t[44];
  let Xe;
  t[45] !== n || t[46] !== p || t[47] !== E || t[48] !== l || t[49] !== u || t[50] !== Ge || t[51] !== h || t[52] !== g ? (Xe = Z7t(RSt, {
    disabled: E,
    leading: l,
    leadingStyle: u,
    contentStyle: p,
    trailing: h,
    trailingStyle: g,
    trailingAccessory: Ge,
    children: n
  }), t[45] = n, t[46] = p, t[47] = E, t[48] = l, t[49] = u, t[50] = Ge, t[51] = h, t[52] = g, t[53] = Xe) : Xe = t[53];
  const Be = Xe;
  let dt;
  t[54] !== G || t[55] !== Q || t[56] !== Be || t[57] !== it ? (dt = G ? Z7t("li", {
    ref: Q,
    ...it,
    children: Be
  }) : Z7t("div", {
    ref: Q,
    ...it,
    children: Be
  }), t[54] = G, t[55] = Q, t[56] = Be, t[57] = it, t[58] = dt) : dt = t[58];
  const et = dt;
  if (v != null) {
    let Qe;
    return t[59] !== et || t[60] !== v ? (Qe = Z7t(U4t, {
      content: v,
      openDelay: 0,
      closeDelay: 0,
      children: et
    }), t[59] = et, t[60] = v, t[61] = Qe) : Qe = t[61], Qe;
  }
  return et;
}
var u_v = W({
  "menu-switch-item.js"() {
    "use strict";

    I(), G5(), j7t(), $4t(), vUe(), EJe(), V7t(), cX(), q7t(), w5s(), dxn();
  }
});
import { jsx as ggu, jsxs as d_v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as h_v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function p_v(e) {
  const t = h_v(21),
    {
      title: n,
      subtitle: i,
      inline: r,
      wrapSubtitle: s
    } = e,
    o = r === void 0 ? !1 : r,
    a = s === void 0 ? !1 : s;
  let c;
  t[0] !== o ? (c = Gdf(o), t[0] = o, t[1] = c) : c = t[1];
  const l = c;
  let u;
  t[2] !== o ? (u = jdf(o), t[2] = o, t[3] = u) : u = t[3];
  const h = u;
  let p;
  t[4] !== o || t[5] !== a ? (p = Vdf({
    inline: o,
    wrap: a
  }), t[4] = o, t[5] = a, t[6] = p) : p = t[6];
  const g = p,
    f = o || void 0;
  let v;
  t[7] !== n || t[8] !== h.className || t[9] !== h.style ? (v = ggu($s, {
    size: "md",
    weight: "regular",
    color: "primary",
    className: h.className,
    style: h.style,
    children: n
  }), t[7] = n, t[8] = h.className, t[9] = h.style, t[10] = v) : v = t[10];
  let b;
  t[11] !== i || t[12] !== g || t[13] !== a ? (b = i != null ? ggu($s, {
    size: "sm",
    weight: "regular",
    color: "tertiary",
    className: g.className,
    style: g.style,
    "data-wrap": a || void 0,
    children: i
  }) : null, t[11] = i, t[12] = g, t[13] = a, t[14] = b) : b = t[14];
  let y;
  return t[15] !== f || t[16] !== v || t[17] !== b || t[18] !== l.className || t[19] !== l.style ? (y = d_v("div", {
    className: l.className,
    style: l.style,
    "data-inline": f,
    children: [v, b]
  }), t[15] = f, t[16] = v, t[17] = b, t[18] = l.className, t[19] = l.style, t[20] = y) : y = t[20], y;
}
var m_v = W({
  "menu-text-item.js"() {
    "use strict";

    I(), mw(), cX();
  }
});
import { jsx as Y5s, jsxs as g_v, Fragment as f_v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as v_v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function __v(e) {
  const t = v_v(9),
    {
      title: n,
      divider: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = j1l(!1, vgu.title), t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = Ydf(), t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] !== i ? (c = i ? Y5s("div", {
    role: "presentation",
    "aria-hidden": "true",
    className: a.className,
    style: a.style
  }) : null, t[2] = i, t[3] = c) : c = t[3];
  let l;
  t[4] !== n ? (l = n !== void 0 ? Y5s("div", {
    role: "presentation",
    className: s.className,
    "data-component": "menu-section-title",
    style: s.style,
    children: Y5s("span", {
      children: n
    })
  }) : null, t[4] = n, t[5] = l) : l = t[5];
  let u;
  return t[6] !== c || t[7] !== l ? (u = g_v(f_v, {
    children: [c, l]
  }), t[6] = c, t[7] = l, t[8] = u) : u = t[8], u;
}
var fgu,
  vgu,
  _gu = W({
    "menu-virtualized-section-header.js"() {
      "use strict";

      I(), cX(), fgu = 24, vgu = {
        title: {
          kZKoxP: "ui-xk0z11",
          kB7OPa: "ui-9f619",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        }
      };
    }
  });
import { jsx as b_v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as y_v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as S_v, useContext as k_v } from "./react-runtime/react/esm-index-production.js";
function bgu(e) {
  return String(e);
}
function w_v(e) {
  const t = k_v(X5s);
  if (!t) throw new Error(`${e} must be used within LegacyMenu.VirtualizedContent`);
  return t;
}
function C_v(e) {
  const t = y_v(10),
    {
      children: n,
      activeIndex: i,
      setIsOpen: r,
      getItemProps: s,
      listRef: o,
      closeOnSelect: a,
      onRowElementChange: c
    } = e;
  let l;
  t[0] !== i || t[1] !== a || t[2] !== s || t[3] !== o || t[4] !== c || t[5] !== r ? (l = {
    activeIndex: i,
    setIsOpen: r,
    getItemProps: s,
    listRef: o,
    closeOnSelect: a,
    onRowElementChange: c
  }, t[0] = i, t[1] = a, t[2] = s, t[3] = o, t[4] = c, t[5] = r, t[6] = l) : l = t[6];
  const u = l;
  let h;
  return t[7] !== n || t[8] !== u ? (h = b_v(X5s.Provider, {
    value: u,
    children: n
  }), t[7] = n, t[8] = u, t[9] = h) : h = t[9], h;
}
var X5s,
  ygu = W({
    "virtualized-menu-item-context.js"() {
      "use strict";

      I(), X5s = S_v(null);
    }
  });
import { jsx as yq, jsxs as Sgu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as T_v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Hde, useState as kgu, useEffect as wgu, useLayoutEffect as Z5s, useCallback as Q7t } from "./react-runtime/react/esm-index-production.js";
function E_v(e) {
  const t = T_v(15),
    {
      index: n,
      style: i,
      items: r,
      activeIndex: s,
      renderItem: o,
      onMouseMove: a
    } = e,
    c = r[n],
    l = s === n;
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = Qdf(), t[0] = u) : u = t[0];
  const h = u,
    p = h.className;
  let g;
  t[1] !== i ? (g = {
    ...i,
    ...h.style
  }, t[1] = i, t[2] = g) : g = t[2];
  let f;
  t[3] !== n || t[4] !== a ? (f = y => a(n, y), t[3] = n, t[4] = a, t[5] = f) : f = t[5];
  let v;
  t[6] !== n || t[7] !== l || t[8] !== c || t[9] !== o ? (v = o(c, n, l), t[6] = n, t[7] = l, t[8] = c, t[9] = o, t[10] = v) : v = t[10];
  let b;
  return t[11] !== g || t[12] !== f || t[13] !== v ? (b = yq("div", {
    className: p,
    style: g,
    onMouseMove: f,
    children: v
  }), t[11] = g, t[12] = f, t[13] = v, t[14] = b) : b = t[14], b;
}