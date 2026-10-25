var Pre = {
  id: a(e => e.id, "id"),
  labelId: a(e => e.labelId, "labelId"),
  modal: a(e => e.modal, "modal"),
  items: a(e => e.items, "items"),
  itemToStringLabel: a(e => e.itemToStringLabel, "itemToStringLabel"),
  isItemEqualToValue: a(e => e.isItemEqualToValue, "isItemEqualToValue"),
  value: a(e => e.value, "value"),
  hasSelectedValue: a(e => {
    const {
      value: t,
      multiple: r,
      itemToStringValue: o
    } = e;
    return t == null ? !1 : r && Array.isArray(t) ? t.length > 0 : Ko(t, o) !== "";
  }, "hasSelectedValue"),
  hasNullItemLabel: a((e, t) => t ? Fb(e.items) : !1, "hasNullItemLabel"),
  open: a(e => e.open, "open"),
  mounted: a(e => e.mounted, "mounted"),
  forceMount: a(e => e.forceMount, "forceMount"),
  transitionStatus: a(e => e.transitionStatus, "transitionStatus"),
  openMethod: a(e => e.openMethod, "openMethod"),
  activeIndex: a(e => e.activeIndex, "activeIndex"),
  selectedIndex: a(e => e.selectedIndex, "selectedIndex"),
  isActive: a((e, t) => e.activeIndex === t, "isActive"),
  isSelected: a((e, t) => {
    const r = e.isItemEqualToValue,
      o = e.value;
    return e.multiple ? Array.isArray(o) && o.some(n => Ro(t, n, r)) : Ro(t, o, r);
  }, "isSelected"),
  isSelectedByFocus: a((e, t) => e.selectedIndex === t, "isSelectedByFocus"),
  popupProps: a(e => e.popupProps, "popupProps"),
  triggerProps: a(e => e.triggerProps, "triggerProps"),
  triggerElement: a(e => e.triggerElement, "triggerElement"),
  positionerElement: a(e => e.positionerElement, "positionerElement"),
  listElement: a(e => e.listElement, "listElement"),
  popupSide: a(e => e.popupSide, "popupSide"),
  scrollUpArrowVisible: a(e => e.scrollUpArrowVisible, "scrollUpArrowVisible"),
  scrollDownArrowVisible: a(e => e.scrollDownArrowVisible, "scrollDownArrowVisible"),
  hasScrollArrows: a(e => e.hasScrollArrows, "hasScrollArrows")
};
Xt(), Yt(), gn(), Bb(), Ta(), Ia(), Sp(), ob();
function zs(e, t = Number.MIN_SAFE_INTEGER, r = Number.MAX_SAFE_INTEGER) {
  return Math.max(t, Math.min(e, r));
}
a(zs, "clamp");
var kn = 1;
function uh(e, t) {
  return Math.max(0, e - t);
}
a(uh, "getMaxScrollOffset");
function ru(e, t) {
  if (t <= 0) return 0;
  const r = zs(e, 0, t),
    o = r,
    n = t - r,
    i = o <= kn,
    c = n <= kn;
  return i && c ? o <= n ? 0 : t : i ? 0 : c ? t : r;
}
a(ru, "normalizeScrollOffset"), oi(), Wc(), ls();
function d8(e) {
  const {
      id: t,
      value: r,
      defaultValue: o = null,
      onValueChange: n,
      open: i,
      defaultOpen: c = !1,
      onOpenChange: s,
      name: m,
      form: l,
      autoComplete: u,
      disabled: d = !1,
      readOnly: p = !1,
      required: h = !1,
      modal: f = !0,
      actionsRef: g,
      inputRef: x,
      onOpenChangeComplete: v,
      items: w,
      multiple: y = !1,
      itemToStringLabel: b,
      itemToStringValue: C,
      isItemEqualToValue: I = wl,
      highlightItemOnHover: E = !0,
      children: S
    } = e,
    {
      clearErrors: T
    } = Pp(),
    {
      setDirty: k,
      setTouched: A,
      setFocused: M,
      validityData: R,
      setFilled: _,
      name: B,
      disabled: G,
      validation: j,
      validationMode: L
    } = Go(),
    K = ps({
      id: t
    }),
    V = G || d,
    W = B ?? m,
    [ee, Z] = ji({
      controlled: r,
      default: y ? o ?? zn : o,
      name: "Select",
      state: "value"
    }),
    [z, ne] = ji({
      controlled: i,
      default: c,
      name: "Select",
      state: "open"
    }),
    pe = hr.useRef([]),
    me = hr.useRef([]),
    X = hr.useRef(null),
    Le = hr.useRef(null),
    we = hr.useRef(0),
    Pe = hr.useRef(null),
    Q = hr.useRef([]),
    he = hr.useRef(!1),
    Te = hr.useRef(null),
    Ce = hr.useRef(null),
    ge = hr.useRef({
      allowSelectedMouseUp: !1,
      allowUnselectedMouseUp: !1,
      dragY: 0
    }),
    le = hr.useRef(!1),
    re = hr.useRef(ee),
    {
      mounted: oe,
      setMounted: be,
      transitionStatus: Re
    } = ka(z),
    {
      openMethod: Se,
      triggerProps: ue
    } = rb(z),
    Y = Dr(() => new as({
      id: K,
      labelId: void 0,
      modal: f,
      multiple: y,
      itemToStringLabel: b,
      itemToStringValue: C,
      isItemEqualToValue: I,
      value: ee,
      open: z,
      mounted: oe,
      transitionStatus: Re,
      items: w,
      forceMount: !1,
      openMethod: null,
      activeIndex: null,
      selectedIndex: null,
      popupProps: Wt,
      triggerProps: Wt,
      triggerElement: null,
      positionerElement: null,
      listElement: null,
      popupSide: null,
      scrollUpArrowVisible: !1,
      scrollDownArrowVisible: !1,
      hasScrollArrows: !1
    }, {
      setValue: At,
      setOpen: At,
      handleScrollArrowVisibility: At,
      onOpenChangeComplete: At,
      listRef: pe,
      popupRef: X,
      scrollHandlerRef: Le,
      scrollArrowsMountedCountRef: we,
      valueRef: Pe,
      valuesRef: Q,
      labelsRef: me,
      typingRef: he,
      selectionRef: ge,
      firstItemTextRef: Te,
      selectedItemTextRef: Ce,
      alignItemWithTriggerActiveRef: le,
      initialValueRef: re
    }, Pre)).current,
    ce = Y.useState("activeIndex"),
    J = Y.useState("selectedIndex"),
    $ = Y.useState("triggerElement"),
    fe = Y.useState("positionerElement"),
    P = c8(Se),
    O = Se ?? P,
    H = hr.useMemo(() => y ? "" : Ko(ee, C), [y, ee, C]),
    te = hr.useMemo(() => y && Array.isArray(ee) ? ee.map(Ye => Ko(Ye, C)) : Ko(ee, C), [y, ee, C]),
    F = Vr($),
    ae = Fe(() => te);
  Ip(F, K, ee, ae, !V, m);
  const ke = y ? Array.isArray(ee) && ee.length > 0 : ee != null && H !== "";
  Oe(() => {
    _(ke);
  }, [ke, _]), Oe(a(function () {
    const Ze = fs(Q.current, ee, I, y);
    Ze === null && (Ce.current = null), !z && Y.set("selectedIndex", Ze);
  }, "syncSelectedIndex"), [y, z, ee, I, Y]), qn(ee, () => {
    T(W), k(Ob(ee, R.initialValue, I)), j.change(ee);
  });
  const Ge = Fe((Ye, Ze) => {
      s?.(Ye, Ze), !Ze.isCanceled && (ne(Ye), !Ye && (Ze.reason === Ee.focusOut || Ze.reason === Ee.outsidePress) && (A(!0), M(!1), L === "onBlur" && j.commit(ee)));
    }),
    Ue = Fe(() => {
      be(!1), Y.update({
        activeIndex: null,
        openMethod: null,
        scrollUpArrowVisible: !1,
        scrollDownArrowVisible: !1
      }), v?.(!1);
    });
  Ho({
    enabled: !g,
    open: z,
    ref: X,
    onComplete() {
      z || Ue();
    }
  }), hr.useImperativeHandle(g, () => ({
    unmount: Ue
  }), [Ue]);
  const Ne = Fe((Ye, Ze) => {
      n?.(Ye, Ze), !Ze.isCanceled && Z(Ye);
    }),
    wt = Fe(Ye => {
      const Ze = uh(Ye.scrollHeight, Ye.clientHeight),
        nt = ru(Ye.scrollTop, Ze),
        Jr = nt > 0,
        Mr = nt < Ze;
      Y.set("scrollUpArrowVisible", Jr), Y.set("scrollDownArrowVisible", Mr);
    }),
    Je = Gv({
      open: z,
      onOpenChange: Ge,
      elements: {
        reference: $,
        floating: fe
      }
    }),
    $e = cl(Je, {
      enabled: !V,
      event: "mousedown"
    }),
    De = mp(Je),
    ze = Wv(Je, {
      enabled: !V,
      listRef: pe,
      activeIndex: ce,
      selectedIndex: J,
      disabledIndices: zn,
      onNavigate(Ye) {
        Ye === null && !z || Y.set("activeIndex", Ye);
      },
      focusItemOnHover: E
    }),
    U = $v(Je, {
      enabled: !V && (z || !p && !y),
      listRef: me,
      activeIndex: ce,
      selectedIndex: J,
      disabledIndices: a(Ye => s8(pe.current[Ye]), "disabledIndices"),
      onMatch(Ye) {
        z ? Y.set("activeIndex", Ye) : Ne(Q.current[Ye], We(Ee.none));
      },
      onTyping(Ye) {
        he.current = Ye;
      }
    }),
    se = hr.useMemo(() => un(U.reference, ze.reference, De.reference, $e.reference, ue), [$e.reference, U.reference, ze.reference, De.reference, ue]),
    ie = hr.useMemo(() => un(xp, U.floating, ze.floating, De.floating), [U.floating, ze.floating, De.floating]),
    xe = ze.item ?? Wt;
  Y.useContextCallback("setValue", Ne), Y.useContextCallback("setOpen", Ge), Y.useContextCallback("handleScrollArrowVisibility", wt), Y.useContextCallback("onOpenChangeComplete", v), Rb(() => {
    Y.update({
      popupProps: ie,
      triggerProps: se
    });
  }), Y.useSyncedValues({
    id: K,
    modal: f,
    multiple: y,
    value: ee,
    open: z,
    mounted: oe,
    transitionStatus: Re,
    popupProps: ie,
    triggerProps: se,
    items: w,
    itemToStringLabel: b,
    itemToStringValue: C,
    isItemEqualToValue: I,
    openMethod: O
  });
  const Ie = hr.useMemo(() => ({
      disabled: V,
      readOnly: p,
      required: h,
      multiple: y,
      highlightItemOnHover: E,
      itemProps: xe
    }), [V, p, h, y, E, xe]),
    Me = xa(x, j.inputRef),
    Tt = y ? void 0 : W,
    yt = hr.useMemo(() => !y || !Array.isArray(ee) || !W ? null : ee.map(Ye => {
      const Ze = Ko(Ye, C);
      return Uu("input", {
        type: "hidden",
        form: l,
        name: W,
        value: Ze,
        disabled: V
      }, Ze);
    }), [y, ee, l, W, C, V]);
  return X$(m8.Provider, {
    value: Y,
    children: [Uu(l8.Provider, {
      value: Ie,
      children: Uu(u8.Provider, {
        value: Je,
        children: S
      })
    }), Uu("input", {
      ...j.getValidationProps(V, {
        onFocus() {
          Y.state.triggerElement?.focus({
            focusVisible: !0
          });
        },
        onChange(Ye) {
          if (Ye.nativeEvent.defaultPrevented || V || p) return;
          const Ze = Ye.currentTarget.value,
            nt = We(Ee.none, Ye.nativeEvent);
          function Jr() {
            if (y) return;
            const Mr = Ze.toLowerCase();
            let eo = Q.current.findIndex(Oo => Ko(Oo, C).toLowerCase() === Mr || bn(Oo, b).toLowerCase() === Mr);
            eo === -1 && (eo = Q.current.findIndex((Oo, Nt) => {
              const Tn = me.current[Nt];
              return Tn != null && Tn.toLowerCase() === Mr;
            }));
            const or = Q.current[eo];
            or != null && Ne(or, nt);
          }
          a(Jr, "handleChange"), Y.set("forceMount", !0), queueMicrotask(Jr);
        }
      }),
      id: K && Tt == null ? `${K}-hidden-input` : void 0,
      form: l,
      name: Tt,
      autoComplete: u,
      value: H,
      disabled: V,
      required: h && !(y && ke),
      readOnly: p,
      ref: Me,
      style: W ? Ym : $m,
      tabIndex: -1,
      "aria-hidden": !0,
      suppressHydrationWarning: !0
    }), yt]
  });
}
a(d8, "SelectRoot"), ot(), vn(), Hi(), oD(), Np();
var Nre = q$.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      ...c
    } = t,
    s = c;
  delete s.id;
  const m = Go(),
    l = go(),
    u = l.useState("triggerElement"),
    d = l.useState("id"),
    p = jb(d),
    h = Ub({
      id: p,
      fallbackControlId: u?.id ?? d,
      setLabelId(f) {
        const g = typeof f == "function" ? f(l.state.labelId) : f;
        l.set("labelId", g);
      }
    });
  return et("div", t, {
    ref: r,
    state: m.state,
    props: [h, c],
    stateAttributesMapping: us
  });
}, "SelectLabel"));
so(), wa(), qc(), vn(), ds(), Lr(), Hi(), ot(), aD(), xn(), Wc(), qa(), Xt(), Yt(), vl(), Np(), Lr();
var Jse = Om.popupOpen,
  eme = Om.pressed,
  Mre = "data-popup-side",
  _re = 400,
  Ore = {
    ...C0,
    ...us,
    popupSide: a(e => e ? {
      [Mre]: e
    } : null, "popupSide"),
    value: a(() => null, "value")
  },
  Dre = Ax.forwardRef(a(function (t, r) {
    const {
        render: o,
        className: n,
        id: i,
        disabled: c = !1,
        nativeButton: s = !0,
        style: m,
        ...l
      } = t,
      {
        setTouched: u,
        setFocused: d,
        validationMode: p,
        validation: h,
        state: f,
        disabled: g
      } = Go(),
      {
        labelId: x
      } = zi(),
      v = go(),
      {
        readOnly: w,
        required: y,
        disabled: b
      } = tu(),
      C = g || b || c,
      I = v.useState("open"),
      E = v.useState("mounted"),
      S = v.useState("value"),
      T = v.useState("triggerProps"),
      k = v.useState("positionerElement"),
      A = v.useState("listElement"),
      M = v.useState("popupSide"),
      R = v.useState("id"),
      _ = v.useState("labelId"),
      B = v.useState("hasSelectedValue"),
      G = E && k ? M : null,
      j = i ?? R,
      L = Hb(x, _);
    ps({
      id: i
    });
    const K = Vr(k),
      V = Ax.useRef(null),
      {
        getButtonProps: W,
        buttonRef: ee
      } = pn({
        disabled: C,
        native: s
      }),
      Z = v.useStateSetter("triggerElement"),
      z = Eo(),
      ne = Eo(),
      pe = Eo();
    Ax.useEffect(() => {
      if (I) return pe.start(_re, () => {
        v.context.selectionRef.current.allowUnselectedMouseUp = !0, v.context.selectionRef.current.allowSelectedMouseUp = !0;
      }), () => {
        pe.clear();
      };
      v.context.selectionRef.current = {
        allowSelectedMouseUp: !1,
        allowUnselectedMouseUp: !1,
        dragY: 0
      }, ne.clear();
    }, [I, v, ne, pe]);
    const me = un(T, {
        id: j,
        role: "combobox",
        "aria-expanded": I,
        "aria-haspopup": "listbox",
        "aria-controls": I ? A?.id ?? zm(k)?.id : void 0,
        "aria-labelledby": L,
        "aria-readonly": w || void 0,
        "aria-required": y || void 0,
        tabIndex: C ? -1 : 0,
        onFocus(we) {
          d(!0), I && v.context.alignItemWithTriggerActiveRef.current && v.context.setOpen(!1, We(Ee.none, we.nativeEvent)), z.start(0, () => {
            v.set("forceMount", !0);
          });
        },
        onBlur(we) {
          tt(k, we.relatedTarget) || (u(!0), d(!1), p === "onBlur" && h.commit(S));
        },
        onMouseDown(we) {
          if (I) return;
          const Pe = Dt(we.currentTarget);
          function Q(he) {
            if (!V.current) return;
            const Te = he.target;
            tt(V.current, Te) || tt(K.current, Te) || zb(he, V.current) || v.context.setOpen(!1, We(Ee.cancelOpen, he));
          }
          a(Q, "handleMouseUp"), ne.start(0, () => {
            Pe.addEventListener("mouseup", Q, {
              once: !0
            });
          });
        }
      }, l, W),
      X = h.getValidationProps(C, me);
    X.role = "combobox";
    const Le = {
      ...f,
      open: I,
      disabled: C,
      value: S,
      readOnly: w,
      popupSide: G,
      placeholder: !B
    };
    return et("button", t, {
      ref: [r, V, ee, Z],
      state: Le,
      stateAttributesMapping: Ore,
      props: X
    });
  }, "SelectTrigger"));
ot(), Ta();
var Lre = {
    value: a(() => null, "value")
  },
  Fre = Z$.forwardRef(a(function (t, r) {
    const {
        className: o,
        render: n,
        children: i,
        placeholder: c,
        style: s,
        ...m
      } = t,
      l = go(),
      u = l.useState("value"),
      d = l.useState("items"),
      p = l.useState("itemToStringLabel"),
      h = l.useState("hasSelectedValue"),
      f = !h && c != null && i == null,
      g = l.useState("hasNullItemLabel", f),
      x = {
        value: u,
        placeholder: !h
      };
    let v = null;
    return typeof i == "function" ? v = i(u) : i != null ? v = i : f && !g ? v = c : Array.isArray(u) ? v = Vb(u, d, p) : v = Ap(u, d, p), et("span", t, {
      state: x,
      ref: [r, l.context.valueRef],
      props: [{
        children: v
      }, m],
      stateAttributesMapping: Lre
    });
  }, "SelectValue"));
ot(), Lr();
var Vre = Q$.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      ...c
    } = t,
    l = {
      open: go().useState("open")
    };
  return et("span", t, {
    state: l,
    ref: r,
    props: [{
      "aria-hidden": !0,
      children: "\u25BC"
    }, c],
    stateAttributesMapping: Ad
  });
}, "SelectIcon"));
zo();
var Bre = J$.forwardRef(a(function (t, r) {
  const o = go(),
    n = o.useState("mounted"),
    i = o.useState("forceMount");
  return n || i ? eY(ap, {
    ref: r,
    ...t
  }) : null;
}, "SelectPortal"));
Lr(), dn(), ot();
var Ure = {
    ...ga,
    ...jo
  },
  jre = tY.forwardRef(a(function (t, r) {
    const {
        render: o,
        className: n,
        style: i,
        ...c
      } = t,
      s = go(),
      m = s.useState("open"),
      l = s.useState("mounted"),
      u = s.useState("transitionStatus");
    return et("div", t, {
      state: {
        open: m,
        transitionStatus: u
      },
      ref: r,
      props: [{
        role: "presentation",
        hidden: !l,
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      }, c],
      stateAttributesMapping: Ure
    });
  }, "SelectBackdrop"));
Yv(), bt(), $t(), Wb(), ED(), ur();
var p8 = EI.createContext(void 0);
function ou() {
  const e = EI.useContext(p8);
  if (!e) throw new Error(zt(59));
  return e;
}
a(ou, "useSelectPositionerContext"), Xv(), os();
function nu(e, t) {
  e && Object.assign(e.style, t);
}
a(nu, "clearStyles");
var f8 = {
  position: "relative",
  maxHeight: "100%",
  overflowX: "hidden",
  overflowY: "auto"
};
Xt(), Yt(), Ia(), kD(), TD();
var Hre = {
    position: "fixed"
  },
  zre = Ii.forwardRef(a(function (t, r) {
    const {
        anchor: o,
        className: n,
        render: i,
        positionMethod: c,
        side: s,
        align: m,
        sideOffset: l,
        alignOffset: u,
        collisionBoundary: d = "clipping-ancestors",
        collisionPadding: p,
        arrowPadding: h,
        sticky: f,
        disableAnchorTracking: g,
        alignItemWithTrigger: x = !0,
        collisionAvoidance: v = dv,
        style: w,
        ...y
      } = t,
      b = go(),
      C = KS(),
      I = b.useState("open"),
      E = b.useState("mounted"),
      S = b.useState("modal"),
      T = b.useState("value"),
      k = b.useState("openMethod"),
      A = b.useState("positionerElement"),
      M = b.useState("triggerElement"),
      R = b.useState("isItemEqualToValue"),
      _ = b.useState("transitionStatus"),
      B = Ii.useRef(null),
      G = Ii.useRef(null),
      [j, L] = Ii.useState(x),
      K = E && j && k !== "touch";
    !E && j !== x && L(x), Ii.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => K), tw((K || S) && I, k === "touch", A, M);
    const V = Xb({
        anchor: o,
        floatingRootContext: C,
        positionMethod: c,
        mounted: E,
        side: s,
        sideOffset: l,
        align: m,
        alignOffset: u,
        arrowPadding: h,
        collisionBoundary: d,
        collisionPadding: p,
        sticky: f,
        disableAnchorTracking: g ?? K,
        collisionAvoidance: v,
        keepMounted: !0
      }),
      W = K ? "none" : V.side,
      ee = K ? Hre : V.positionerStyles,
      Z = {
        open: I,
        side: W,
        align: V.align,
        anchorHidden: V.anchorHidden
      };
    Oe(() => {
      b.set("popupSide", V.side);
    }, [b, V.side]);
    const z = b.useStateSetter("positionerElement"),
      ne = ew(t, Z, {
        styles: ee,
        transitionStatus: _,
        props: y,
        refs: [r, z],
        hidden: !E,
        inert: !I
      }),
      pe = Ii.useRef(0),
      me = Fe(Le => {
        if (b.context.valuesRef.current.length === 0) return;
        const we = pe.current;
        pe.current = Le.size;
        const Pe = We(Ee.none);
        if (we !== 0 && !b.state.multiple && T !== null && ni(b.context.valuesRef.current, T, R) === -1) {
          const he = b.context.initialValueRef.current,
            Ce = he != null && ni(b.context.valuesRef.current, he, R) !== -1 ? he : null;
          b.context.setValue(Ce, Pe), Ce === null && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null);
        }
        if (we !== 0 && b.state.multiple && Array.isArray(T)) {
          const Q = T.filter(he => ni(b.context.valuesRef.current, he, R) !== -1);
          Q.length !== T.length && (b.context.setValue(Q, Pe), Q.length === 0 && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null));
        }
        if (I && K) {
          b.update({
            scrollUpArrowVisible: !1,
            scrollDownArrowVisible: !1
          });
          const Q = {
            height: ""
          };
          nu(A, Q), nu(b.context.popupRef.current, Q);
        }
      }),
      X = Ii.useMemo(() => ({
        ...V,
        side: W,
        alignItemWithTriggerActive: K,
        setControlledAlignItemWithTrigger: L,
        scrollUpArrowRef: B,
        scrollDownArrowRef: G
      }), [V, W, K, L]);
    return kI(Mp, {
      elementsRef: b.context.listRef,
      labelsRef: b.context.labelsRef,
      onMapChange: me,
      children: rY(p8.Provider, {
        value: X,
        children: [E && S && kI(yp, {
          inert: wp(!I),
          cutout: M
        }), ne]
      })
    });
  }, "SelectPositioner"));
Bi(), Gm(), hn(), $t(), so(), bt(), Fi(), zo(), Lr();
var dh = "base-ui-disable-scrollbar",
  WS = {
    className: dh,
    getElement(e) {
      return oY("style", {
        nonce: e,
        href: dh,
        precedence: "base-ui:low",
        children: `.${dh}{scrollbar-width:none}.${dh}::-webkit-scrollbar{display:none}`
      });
    }
  };
dn(), gn(), ot(), Xt(), Yt(), ur();
var Gre = II.createContext(void 0);
function h8(e) {
  const t = II.useContext(Gre);
  if (t === void 0 && !e) throw new Error(zt(69));
  return t;
}
a(h8, "useToolbarRootContext"), Jb();
var Kre = TI.createContext(void 0),
  Wre = {
    disableStyleElements: !1
  };
function x8() {
  return TI.useContext(Kre) ?? Wre;
}
a(x8, "useCSPContext"), Sl();
var g8 = "--transform-origin",
  $re = {
    ...ga,
    ...jo
  },
  Yre = Ti.forwardRef(a(function (t, r) {
    const {
        render: o,
        className: n,
        style: i,
        finalFocus: c,
        ...s
      } = t,
      m = go(),
      {
        multiple: l,
        readOnly: u,
        highlightItemOnHover: d
      } = tu(),
      p = KS(),
      {
        side: h,
        align: f,
        alignItemWithTriggerActive: g,
        isPositioned: x,
        setControlledAlignItemWithTrigger: v
      } = ou(),
      w = h8(!0) != null,
      y = xs(),
      {
        nonce: b,
        disableStyleElements: C
      } = x8(),
      I = m.useState("id"),
      E = m.useState("open"),
      S = m.useState("openMethod"),
      T = m.useState("mounted"),
      k = m.useState("popupProps"),
      A = m.useState("transitionStatus"),
      M = m.useState("triggerElement"),
      R = m.useState("positionerElement"),
      _ = m.useState("listElement"),
      B = Ti.useRef(!1),
      G = Ti.useRef(!1),
      j = Ti.useRef({}),
      L = Li(),
      K = Fe(Z => {
        if (!R || !m.context.popupRef.current || !G.current) return;
        const z = R.style.top === "0px",
          ne = R.style.bottom === "0px";
        if (B.current || !g || !z && !ne) {
          m.context.handleScrollArrowVisibility(Z);
          return;
        }
        const pe = YS(R),
          me = Gs(R.getBoundingClientRect().height, "y", pe),
          X = Dt(R),
          Le = Gt(R),
          we = Le.getComputedStyle(R),
          Pe = parseFloat(we.marginTop),
          Q = parseFloat(we.marginBottom),
          he = $S(Le.getComputedStyle(m.context.popupRef.current)),
          Te = Math.min(X.documentElement.clientHeight - Pe - Q, he),
          Ce = Z.scrollTop,
          ge = au(Z);
        let le = null;
        const re = a(Se => {
            R.style.height = `${Se}px`;
          }, "setHeight"),
          oe = z ? ge - Ce : Ce,
          be = Math.min(me + oe, Te);
        if (oe <= kn) {
          const Se = zs(oe, 0, Te - me);
          Se > 0 && re(me + Se), Z.scrollTop = z ? ge : 0, Te - (me + Se) <= kn && (B.current = !0), m.context.handleScrollArrowVisibility(Z);
          return;
        }
        if (Te - be > kn) le = z ? 1 / 0 : 0;else if (ne && Ce < ge) {
          const Se = me + oe - Te;
          le = Ce - (oe - Se);
        }
        const Re = Math.ceil(be);
        if (Re !== 0 && re(Re), le != null) {
          const Se = zs(le, 0, au(Z));
          Math.abs(Z.scrollTop - Se) > kn && (Z.scrollTop = Se);
        }
        Re >= Te - kn && (B.current = !0), m.context.handleScrollArrowVisibility(Z);
      });
    Ti.useImperativeHandle(m.context.scrollHandlerRef, () => K, [K]), Ho({
      open: E,
      ref: m.context.popupRef,
      onComplete() {
        E && m.context.onOpenChangeComplete(!0);
      }
    });
    const V = {
      open: E,
      transitionStatus: A,
      side: h,
      align: f
    };
    Oe(() => {
      !R || !m.context.popupRef.current || Object.keys(j.current).length || (j.current = {
        top: R.style.top || "0",
        left: R.style.left || "0",
        right: R.style.right,
        height: R.style.height,
        bottom: R.style.bottom,
        minHeight: R.style.minHeight,
        maxHeight: R.style.maxHeight,
        marginTop: R.style.marginTop,
        marginBottom: R.style.marginBottom
      });
    }, [m, R]), Oe(() => {
      E || g || (G.current = !1, B.current = !1, nu(R, j.current));
    }, [E, g, R]), Oe(() => {
      const Z = m.context.popupRef.current;
      if (!E || !M || !R || !Z || g && !x || m.state.transitionStatus === "ending") return;
      if (G.current = !0, Z.style.removeProperty(g8), !g) {
        L.request(() => m.context.handleScrollArrowVisibility(_ || Z));
        return;
      }
      const z = b8(Z);
      try {
        let ne = m.context.selectedItemTextRef.current;
        ne?.isConnected || (ne = !m.select("hasSelectedValue") && m.context.firstItemTextRef.current?.isConnected ? m.context.firstItemTextRef.current : null);
        const pe = m.context.valueRef.current,
          me = Gt(R),
          X = me.getComputedStyle(R),
          Le = me.getComputedStyle(Z),
          we = Dt(M),
          Pe = YS(M),
          Q = iu(M.getBoundingClientRect(), Pe),
          he = iu(R.getBoundingClientRect(), Pe),
          Te = Q.height,
          Ce = _ || Z,
          ge = Ce.scrollHeight,
          le = parseFloat(Le.borderBottomWidth),
          re = parseFloat(X.marginTop) || 10,
          oe = parseFloat(X.marginBottom) || 10,
          be = parseFloat(X.minHeight) || 100,
          Re = $S(Le),
          Se = 5,
          ue = 5,
          Y = 20,
          ce = we.documentElement.clientHeight - re - oe,
          J = we.documentElement.clientWidth,
          $ = ce - Q.bottom + Te;
        let fe,
          P = y === "rtl" ? Q.right - he.width : Q.left,
          O = 0;
        if (ne && pe) {
          const $e = iu(pe.getBoundingClientRect(), Pe);
          fe = iu(ne.getBoundingClientRect(), Pe), P = he.left + (y === "rtl" ? $e.right - fe.right : $e.left - fe.left);
          const De = $e.top - Q.top + $e.height / 2;
          O = fe.top - he.top + fe.height / 2 - De;
        }
        const H = $ + O + oe + le;
        let te = Math.min(ce, H);
        const F = ce - re - oe,
          ae = H - te,
          ke = J - ue;
        R.style.left = `${zs(P, Se, ke - he.width)}px`, R.style.height = `${te}px`, R.style.maxHeight = "none", R.style.marginTop = `${re}px`, R.style.marginBottom = `${oe}px`, Z.style.height = "100%";
        const Ge = au(Ce),
          Ue = ae >= Ge - kn;
        Ue && (te = Math.min(ce, he.height) - (ae - Ge));
        const Ne = Q.top < Y || Q.bottom > ce - Y || Math.ceil(te) + kn < Math.min(ge, be),
          wt = (me.visualViewport?.scale ?? 1) !== 1 && Sr.engine.webkit;
        if (Ne || wt) {
          nu(R, j.current), v(!1);
          return;
        }
        const Je = Math.max(be, te);
        if (Ue) {
          const $e = Math.max(0, ce - H);
          R.style.top = he.height >= F ? "0" : `${$e}px`, R.style.height = `${te}px`, Ce.scrollTop = au(Ce);
        } else R.style.bottom = "0", Ce.scrollTop = ae;
        if (fe) {
          const $e = he.top,
            De = he.height,
            ze = fe.top + fe.height / 2,
            U = zs(De > 0 ? (ze - $e) / De * 100 : 50, 0, 100);
          Z.style.setProperty(g8, `50% ${U}%`);
        }
        (Je === ce || te >= Re) && (B.current = !0), m.context.handleScrollArrowVisibility(Ce), d && m.state.selectedIndex === null && m.state.activeIndex === null && m.context.listRef.current[0] != null && m.set("activeIndex", 0);
      } finally {
        z();
      }
    }, [m, E, R, M, g, v, L, _, d, y, x]), Ti.useEffect(() => {
      if (!g || !R || !E) return;
      const Z = Gt(R);
      function z(ne) {
        m.context.setOpen(!1, We(Ee.windowResize, ne));
      }
      return a(z, "handleResize"), Vt(Z, "resize", z);
    }, [m, g, R, E]);
    const W = {
        ...(_ ? {
          role: "presentation"
        } : {
          role: "listbox",
          "aria-multiselectable": l || void 0,
          "aria-readonly": u || void 0,
          id: `${I}-list`
        }),
        onKeyDown(Z) {
          w && FL.has(Z.key) && Z.stopPropagation();
        },
        onScroll(Z) {
          _ || K(Z.currentTarget);
        },
        ...(g && {
          style: _ ? {
            height: "100%"
          } : f8
        }),
        className: !_ && g ? WS.className : void 0
      },
      ee = et("div", t, {
        ref: [r, m.context.popupRef],
        state: V,
        stateAttributesMapping: $re,
        props: [k, W, _p(A), s]
      });
    return aY(Ti.Fragment, {
      children: [!C && WS.getElement(b), nY(sp, {
        context: p,
        modal: !1,
        disabled: !T,
        openInteractionType: S,
        returnFocus: c,
        restoreFocus: !0,
        children: ee
      })]
    });
  }, "SelectPopup"));
function $S(e) {
  const t = e.maxHeight;
  return t.endsWith("px") && parseFloat(t) || 1 / 0;
}
a($S, "getMaxPopupHeight");
function au(e) {
  return uh(e.scrollHeight, e.clientHeight);
}
a(au, "getMaxScrollTop");
function YS(e) {
  return Av.getScale(e);
}
a(YS, "getScale");
function Gs(e, t, r) {
  return e / r[t];
}
a(Gs, "normalizeSize");
function iu(e, t) {
  return Zc({
    x: Gs(e.x, "x", t),
    y: Gs(e.y, "y", t),
    width: Gs(e.width, "x", t),
    height: Gs(e.height, "y", t)
  });
}
a(iu, "normalizeRect");
var v8 = [["transform", "none"], ["scale", "1"], ["translate", "0 0"]];
function b8(e) {
  const {
      style: t
    } = e,
    r = {};
  for (const [o, n] of v8) r[o] = t.getPropertyValue(o), t.setProperty(o, n, "important");
  return () => {
    for (const [o] of v8) {
      const n = r[o];
      n ? t.setProperty(o, n) : t.removeProperty(o);
    }
  };
}
a(b8, "unsetTransformStyles"), ot();
var Xre = iY.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      ...c
    } = t,
    s = go(),
    {
      multiple: m,
      readOnly: l
    } = tu(),
    {
      alignItemWithTriggerActive: u
    } = ou(),
    d = s.useState("hasScrollArrows"),
    p = s.useState("openMethod"),
    f = {
      id: `${s.useState("id")}-list`,
      role: "listbox",
      "aria-multiselectable": m || void 0,
      "aria-readonly": l || void 0,
      onScroll(x) {
        s.context.scrollHandlerRef.current?.(x.currentTarget);
      },
      ...(u && {
        style: f8
      }),
      className: d && p !== "touch" ? WS.className : void 0
    },
    g = s.useStateSetter("listElement");
  return et("div", t, {
    ref: [r, g],
    props: [f, c]
  });
}, "SelectList"));
bt(), rw(), ot(), ur();
var w8 = RI.createContext(void 0);
function ph() {
  const e = RI.useContext(w8);
  if (!e) throw new Error(zt(57));
  return e;
}
a(ph, "useSelectItemContext"), qa(), Xt(), Yt(), Ia(), Za();
var qre = Ri.memo(Ri.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      value: c = null,
      label: s,
      disabled: m = !1,
      nativeButton: l = !1,
      ...u
    } = t,
    d = Ri.useRef(null),
    p = Op({
      guess: !0,
      label: s,
      textRef: d
    }),
    h = go(),
    {
      itemProps: f,
      multiple: g,
      disabled: x,
      readOnly: v
    } = tu(),
    w = x || m,
    y = h.useState("isActive", p.index),
    b = h.useState("open"),
    C = h.useState("isSelected", c),
    I = h.useState("isSelectedByFocus", p.index),
    E = h.useState("isItemEqualToValue"),
    S = p.index,
    T = Ri.useRef(null);
  Oe(() => {
    const V = h.context.valuesRef.current;
    return V[S] = c, () => {
      delete V[S];
    };
  }, [S, c, h]), Oe(() => {
    const V = h.state.value,
      W = h.state.selectedIndex;
    let ee = W,
      Z;
    g && Array.isArray(V) ? (ee = Db(S, c, h.context.valuesRef.current, V, E, W), Z = ee === S, S === W && !Z && (h.context.selectedItemTextRef.current = null)) : (Z = V !== void 0 && Ro(c, V, E), Z && (ee = S)), h.set("selectedIndex", ee), Z && d.current && (h.context.selectedItemTextRef.current = d.current);
  }, [S, g, E, h, c]);
  const k = Ri.useRef("mouse"),
    A = Ri.useRef(!1),
    {
      getButtonProps: M,
      buttonRef: R
    } = pn({
      disabled: w,
      focusableWhenDisabled: !0,
      native: l,
      composite: !0
    }),
    _ = {
      disabled: w,
      selected: C,
      highlighted: y
    };
  function B(V) {
    if (x || v) return;
    const W = h.state.value;
    if (g) {
      const ee = Array.isArray(W) ? W : [],
        Z = C ? Lb(ee, c, E) : [...ee, c];
      h.context.setValue(Z, We(Ee.itemPress, V));
    } else h.context.setValue(c, We(Ee.itemPress, V)), h.context.setOpen(!1, We(Ee.itemPress, V));
  }
  a(B, "commitSelection");
  function G() {
    h.context.selectionRef.current.dragY = 0;
  }
  a(G, "resetDragMovement");
  const j = {
      role: "option",
      "aria-selected": C,
      tabIndex: b && y ? 0 : -1,
      onKeyDown(V) {
        h.set("activeIndex", S), V.key === " " && h.context.typingRef.current && V.preventDefault();
      },
      onClick(V) {
        const W = k.current !== "touch",
          ee = V.nativeEvent.pointerType,
          Z = W && jm(V.nativeEvent) && (ee !== void 0 || y),
          z = W && !Z && !A.current;
        A.current = !1, !(w || z) && B(V.nativeEvent);
      },
      onPointerEnter(V) {
        k.current = V.pointerType;
      },
      onPointerMove(V) {
        if (V.pointerType === "mouse" && V.buttons === 1) {
          const W = h.context.selectionRef.current;
          W.dragY += V.movementY, W.dragY ** 2 >= 64 && (W.allowUnselectedMouseUp = !0);
        }
      },
      onPointerDown(V) {
        k.current = V.pointerType, A.current = !0, G();
      },
      onMouseUp() {
        if (G(), w || k.current === "touch" || A.current) return;
        const V = !h.context.selectionRef.current.allowSelectedMouseUp && C,
          W = !h.context.selectionRef.current.allowUnselectedMouseUp && !C;
        V || W || (A.current = !0, T.current?.click(), A.current = !1);
      }
    },
    L = et("div", t, {
      ref: [R, r, p.ref, T],
      state: _,
      props: [f, j, u, M]
    }),
    K = Ri.useMemo(() => ({
      selected: C,
      index: S,
      textRef: d,
      selectedByFocus: I
    }), [C, S, d, I]);
  return cY(w8.Provider, {
    value: K,
    children: L
  });
}, "SelectItem")));
ri(), gn(), ot(), dn();
var Zre = ju.forwardRef(a(function (t, r) {
    const {
      selected: o
    } = ph();
    return t.keepMounted || o ? sY(Qre, {
      ...t,
      ref: r
    }) : null;
  }, "SelectItemIndicator")),
  Qre = ju.memo(ju.forwardRef((e, t) => {
    const {
        render: r,
        className: o,
        style: n,
        keepMounted: i,
        ...c
      } = e,
      {
        selected: s
      } = ph(),
      m = ju.useRef(null),
      {
        transitionStatus: l,
        setMounted: u
      } = ka(s),
      p = et("span", e, {
        ref: [t, m],
        state: {
          selected: s,
          transitionStatus: l
        },
        props: [{
          "aria-hidden": !0,
          children: "\u2714\uFE0F"
        }, c],
        stateAttributesMapping: jo
      });
    return Ho({
      batch: !0,
      enabled: !s,
      open: s,
      ref: m,
      onComplete() {
        s || u(!1);
      }
    }), p;
  }));
ot();
var Jre = Px.memo(Px.forwardRef(a(function (t, r) {
  const {
      index: o,
      textRef: n,
      selectedByFocus: i
    } = ph(),
    c = go(),
    {
      render: s,
      className: m,
      style: l,
      ...u
    } = t,
    d = Px.useCallback(h => {
      h && (o === 0 && (c.context.firstItemTextRef.current = h), i && (c.context.selectedItemTextRef.current = h));
    }, [c, o, i]);
  return et("div", t, {
    ref: [d, r, n],
    props: u
  });
}, "SelectItemText")));
Lr(), ot();