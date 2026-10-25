var bHr = aXn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      nativeButton: u = !0,
      disabled: p = !1,
      id: m,
      style: b,
      ...g
    } = e,
    {
      state: _,
      disabled: k,
      setTouched: x,
      setFocused: C,
      validationMode: E,
      validation: A
    } = Bg(),
    {
      labelId: $
    } = Ky(),
    I = yh(),
    R = I.useState("selectionMode"),
    M = I.useState("disabled"),
    P = I.useState("readOnly"),
    j = I.useState("required"),
    L = I.useState("positionerElement"),
    z = I.useState("listElement"),
    B = I.useState("popupId"),
    F = I.useState("triggerProps"),
    q = I.useState("inputInsidePopup"),
    H = I.useState("id"),
    Z = I.useState("labelId"),
    V = I.useState("open"),
    K = I.useState("selectedValue"),
    X = I.useState("activeIndex"),
    J = I.useState("selectedIndex"),
    te = I.useState("hasSelectedValue"),
    ne = H1e(),
    ie = iOe(),
    W = ef(),
    oe = k || M || p,
    le = bee(),
    Q = lOe(I);
  z$({
    id: q ? m : void 0
  });
  const ce = q ? m ?? H : m,
    de = FJt($, Z);
  let pe;
  V && q ? pe = B ?? MJt(H) : V && (pe = z?.id);
  const ye = aXn.useRef("");
  function ue(Ue) {
    ye.current = Ue.pointerType;
  }
  i(ue, "trackPointerType");
  const {
      reference: ge
    } = uDe(ne, {
      enabled: !V && !P && !M && R === "single",
      listRef: I.context.labelsRef,
      activeIndex: X,
      selectedIndex: J,
      onMatch(Ue) {
        const et = I.context.valuesRef.current[Ue];
        et !== void 0 && I.context.setSelectedValue(et, Yi(fr.none));
      }
    }),
    {
      reference: we
    } = FQ(ne, {
      enabled: !M,
      event: "mousedown"
    }),
    {
      buttonRef: Ce,
      getButtonProps: Ae
    } = v0({
      native: u,
      disabled: oe
    }),
    Se = {
      ..._,
      readOnly: P,
      open: V,
      disabled: oe,
      popupSide: Q,
      listEmpty: le,
      placeholder: R === "none" ? !1 : !te
    },
    je = Hr(Ue => {
      I.set("triggerElement", Ue);
    });
  return Ui("button", e, {
    ref: [a, Ce, je],
    state: Se,
    props: [F, we, ge, {
      id: ce,
      tabIndex: q ? 0 : -1,
      role: q ? "combobox" : void 0,
      "aria-expanded": V,
      "aria-haspopup": q ? "dialog" : "listbox",
      "aria-controls": pe,
      "aria-required": q && j || void 0,
      "aria-readonly": q && P || void 0,
      "aria-labelledby": de,
      onPointerDown: ue,
      onPointerEnter: ue,
      onFocus() {
        C(!0), !oe && W.start(0, I.context.forceMount);
      },
      onBlur(Ue) {
        if (!Fa(L, Ue.relatedTarget) && (x(!0), C(!1), E === "onBlur")) {
          const et = R === "none" ? ie : K;
          A.commit(et);
        }
      },
      onMouseDown(Ue) {
        if (oe || (q || ne.set("domReferenceElement", Ue.currentTarget), I.context.forceMount(), ye.current !== "touch" && (I.context.inputRef.current?.focus(), q || Ue.preventDefault()), V)) return;
        const et = wc(Ue.currentTarget);
        function ut(nt) {
          const Ve = I.state.triggerElement;
          if (!Ve) return;
          const Ie = Mf(nt),
            De = I.state.positionerElement,
            Ze = I.state.listElement;
          Fa(Ve, Ie) || Fa(De, Ie) || Fa(Ze, Ie) || NDe(nt, Ve) || I.context.setOpen(!1, Yi(fr.cancelOpen, nt));
        }
        i(ut, "handleMouseUp"), q && et.addEventListener("mouseup", ut, {
          once: !0
        });
      },
      onKeyDown(Ue) {
        (Ue.key === "ArrowDown" || Ue.key === "ArrowUp") && (nf(Ue), I.context.setOpen(!0, Yi(fr.listNavigation, Ue.nativeEvent)), I.context.inputRef.current?.focus());
      }
    }, A.getValidationProps(oe, g), Ae],
    stateAttributesMapping: OJt
  });
}, "ComboboxTrigger"));
bHr.displayName = "ComboboxTrigger", yc(), Gi();
var ZJt = OEt.createContext(null);
ZJt.displayName = "GroupCollectionContext";
function yHr() {
  return OEt.useContext(ZJt);
}
i(yHr, "useGroupCollectionContext");
function wHr(r) {
  const {
      children: e,
      items: a
    } = r,
    s = OEt.useMemo(() => ({
      items: a
    }), [a]);
  return W0i(ZJt.Provider, {
    value: s,
    children: e
  });
}
i(wHr, "GroupCollectionProvider");
function KJt(r) {
  const {
      children: e
    } = r,
    {
      filteredItems: a
    } = Uq(),
    s = yHr(),
    l = s ? s.items : a;
  return H0i(G0i.Fragment, {
    children: l.map(e)
  });
}
i(KJt, "ComboboxCollection");
var _Hr = oXn.forwardRef(i(function (e, a) {
  var s;
  const {
      render: l,
      className: u,
      style: p,
      children: m,
      ...b
    } = e,
    g = yh(),
    _ = H1e(),
    k = !!Z1e(!0),
    {
      filteredItems: x,
      hasItems: C
    } = Uq(),
    E = g.useState("selectionMode"),
    A = g.useState("grid"),
    $ = g.useState("readOnly"),
    I = g.useState("listProps"),
    R = g.useState("virtualized"),
    M = g.useState("forceMounted"),
    P = E === "multiple",
    j = x.length === 0,
    L = Hr(V => {
      g.set("positionerElement", V);
    }),
    z = Hr(V => {
      g.set("listElement", V);
    }),
    B = oXn.useMemo(() => typeof m == "function" ? s || (s = sXn(KJt, {
      children: m
    })) : m, [m]),
    F = {
      empty: j
    },
    q = _.useState("floatingId"),
    H = Ui("div", e, {
      state: F,
      ref: [a, z, k ? null : L],
      props: [I, {
        children: B,
        tabIndex: -1,
        id: q,
        role: A ? "grid" : "listbox",
        "aria-multiselectable": P ? "true" : void 0,
        "aria-readonly": !A && $ ? !0 : void 0,
        onKeyDown(V) {
          if (!(g.state.disabled || g.state.readOnly) && V.key === "Enter") {
            const K = g.state.activeIndex;
            if (K == null) return;
            nf(V), HJt(g, K, V.nativeEvent);
          }
        },
        onKeyDownCapture() {
          g.context.keyboardActiveRef.current = !0;
        },
        onPointerMoveCapture() {
          g.context.keyboardActiveRef.current = !1;
        }
      }, b]
    });
  if (R) return H;
  const Z = C && !M ? void 0 : g.context.labelsRef;
  return sXn(Nq, {
    elementsRef: g.context.listRef,
    labelsRef: Z,
    children: H
  });
}, "ComboboxList"));
_Hr.displayName = "ComboboxList", Gi();
var jRi = "\u2060",
  LRi = 200;
function vHr(r) {
  const e = r.ownerDocument.createTreeWalker(r, NodeFilter.SHOW_TEXT);
  let a = null;
  for (; e.nextNode();) {
    const s = e.currentNode;
    s.nodeValue !== "" && (a = s);
  }
  return a;
}
i(vHr, "findLastTextNode");
function XJt() {
  const r = ef(),
    e = cXn.useRef(null);
  return cXn.useEffect(() => {
    if (tf.os.ios) return;
    const a = e.current;
    if (a == null) return;
    const s = vHr(a);
    if (s == null) return;
    const l = s.data,
      u = `${l}${jRi}`;
    return s.nodeValue = u, r.start(LRi, () => {
      s.nodeValue === u && (s.nodeValue = l);
    }), () => {
      r.clear(), s.nodeValue === u && (s.nodeValue = l);
    };
  }, [e, r]), e;
}
i(XJt, "useInitialLiveRegionTextMutation");
var kHr = V0i.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      children: p,
      ...m
    } = e,
    b = XJt();
  return Ui("div", e, {
    ref: [a, b],
    props: [{
      children: p,
      role: "status",
      "aria-live": "polite",
      "aria-atomic": !0
    }, m]
  });
}, "ComboboxStatus"));
kHr.displayName = "ComboboxStatus";
var YJt = lXn.createContext(void 0);
YJt.displayName = "ComboboxPortalContext";
function xHr() {
  const r = lXn.useContext(YJt);
  if (r === void 0) throw new Error("Base UI: <Combobox.Portal> is missing.");
  return r;
}
i(xHr, "useComboboxPortalContext");
var CHr = Z0i.forwardRef(i(function (e, a) {
  const {
      keepMounted: s = !1,
      ...l
    } = e,
    u = yh(),
    p = u.useState("mounted"),
    m = u.useState("forceMounted");
  return p || s || m ? uXn(YJt.Provider, {
    value: s,
    children: uXn(HLe, {
      ref: a,
      ...l
    })
  }) : null;
}, "ComboboxPortal"));
CHr.displayName = "ComboboxPortal", Gi();
var DRi = {
    ...p8,
    ...lv
  },
  SHr = K0i.forwardRef(i(function (e, a) {
    const {
        render: s,
        className: l,
        style: u,
        ...p
      } = e,
      m = yh(),
      b = m.useState("open"),
      g = m.useState("mounted"),
      _ = m.useState("transitionStatus");
    return Ui("div", e, {
      state: {
        open: b,
        transitionStatus: _
      },
      ref: a,
      stateAttributesMapping: DRi,
      props: [{
        role: "presentation",
        hidden: !g,
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      }, p]
    });
  }, "ComboboxBackdrop"));
SHr.displayName = "ComboboxBackdrop", Co(), yc();
var EHr = X0i.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      anchor: u,
      positionMethod: p,
      side: m,
      align: b,
      sideOffset: g,
      alignOffset: _,
      collisionBoundary: k = "clipping-ancestors",
      collisionPadding: x,
      arrowPadding: C,
      sticky: E,
      disableAnchorTracking: A = !1,
      collisionAvoidance: $ = nHt,
      style: I,
      ...R
    } = e,
    M = yh(),
    P = H1e(),
    j = xHr(),
    L = M.useState("modal"),
    z = M.useState("open"),
    B = M.useState("mounted"),
    F = M.useState("openMethod"),
    q = M.useState("positionerElement"),
    H = M.useState("triggerElement"),
    Z = M.useState("inputElement"),
    V = M.useState("inputGroupElement"),
    K = M.useState("inputInsidePopup"),
    X = M.useState("transitionStatus"),
    J = bee(),
    ne = BQ({
      anchor: u ?? (K ? H : V ?? Z),
      floatingRootContext: P,
      positionMethod: p,
      mounted: B,
      side: m,
      sideOffset: g,
      align: b,
      alignOffset: _,
      arrowPadding: C,
      collisionBoundary: k,
      collisionPadding: x,
      sticky: E,
      disableAnchorTracking: A,
      keepMounted: j,
      collisionAvoidance: $,
      lazyFlip: !0
    });
  TDe(z && L, F === "touch", q, H);
  const ie = {
    open: z,
    side: ne.side,
    align: ne.align,
    anchorHidden: ne.anchorHidden,
    empty: J
  };
  Lr(() => {
    M.set("popupSide", ne.side);
  }, [M, ne.side]);
  const W = Hr(le => {
      M.set("positionerElement", le);
    }),
    oe = qQ(e, ie, {
      styles: ne.positionerStyles,
      transitionStatus: X,
      props: R,
      refs: [a, W],
      hidden: !B,
      inert: !z
    });
  return J0i(qJt.Provider, {
    value: ne,
    children: [B && L && Y0i(ADe, {
      inert: UQ(!z),
      cutout: V ?? Z ?? H
    }), oe]
  });
}, "ComboboxPositioner"));
EHr.displayName = "ComboboxPositioner", Co(), Gi();
var FRi = {
    ...p8,
    ...lv
  },
  AHr = dXn.forwardRef(i(function (e, a) {
    const {
        render: s,
        className: l,
        style: u,
        initialFocus: p,
        finalFocus: m,
        ...b
      } = e,
      g = yh(),
      _ = Z1e(),
      k = H1e(),
      x = g.useState("mounted"),
      C = g.useState("open"),
      E = g.useState("openMethod"),
      A = g.useState("popupProps"),
      $ = g.useState("transitionStatus"),
      I = g.useState("inputInsidePopup"),
      R = g.useState("inputElement"),
      M = g.useState("modal"),
      P = g.useState("id"),
      j = bee(),
      L = b.id ?? (I ? MJt(P) : void 0);
    Lr(() => (g.set("popupId", g.context.popupRef.current?.id || L), () => {
      g.set("popupId", void 0);
    }), [g, L]), jb({
      open: C,
      ref: g.context.popupRef,
      onComplete() {
        C && g.context.onOpenChangeComplete(!0);
      }
    });
    const z = {
        open: C,
        side: _.side,
        align: _.align,
        anchorHidden: _.anchorHidden,
        transitionStatus: $,
        empty: j
      },
      B = Ui("div", e, {
        state: z,
        ref: [a, g.context.popupRef],
        props: [A, {
          id: L,
          role: I ? "dialog" : "presentation",
          onFocus(V) {
            const K = Mf(V.nativeEvent);
            E !== "touch" && (Fa(g.state.listElement, K) || K === V.currentTarget) && g.context.inputRef.current?.focus();
          }
        }, Tq($), b],
        stateAttributesMapping: FRi
      }),
      q = p === void 0 ? I ? V => V === "touch" ? g.context.popupRef.current : R : !1 : p;
    let H;
    m != null ? H = m : H = I ? void 0 : !1;
    const Z = !I || M;
    return pXn(KLe, {
      context: k,
      disabled: !x,
      modal: Z,
      openInteractionType: E,
      initialFocus: q,
      returnFocus: H,
      getInsideElements: i(() => [g.context.startDismissRef.current, g.context.endDismissRef.current], "getInsideElements"),
      children: Q0i(dXn.Fragment, {
        children: [B, Z && pXn(UJt, {
          ref: g.context.endDismissRef
        })]
      })
    });
  }, "ComboboxPopup"));
AHr.displayName = "ComboboxPopup", Gi();
var THr = eyi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = yh(),
    {
      arrowRef: b,
      side: g,
      align: _,
      arrowUncentered: k,
      arrowStyles: x
    } = Z1e(),
    E = {
      open: m.useState("open"),
      side: g,
      align: _,
      uncentered: k
    };
  return Ui("div", e, {
    ref: [b, a],
    stateAttributesMapping: p8,
    state: E,
    props: {
      style: x,
      "aria-hidden": !0,
      ...p
    }
  });
}, "ComboboxArrow"));
THr.displayName = "ComboboxArrow", Gi();
var $Hr = tyi.forwardRef(i(function (e, a) {
  const {
    render: s,
    className: l,
    style: u,
    ...p
  } = e;
  return Ui("span", e, {
    ref: a,
    props: [{
      "aria-hidden": !0,
      children: "\u25BC"
    }, p]
  });
}, "ComboboxIcon"));
$Hr.displayName = "ComboboxIcon", Gi();
var JJt = mXn.createContext(void 0);
JJt.displayName = "ComboboxGroupContext";
function IHr() {
  const r = mXn.useContext(JJt);
  if (r === void 0) throw new Error("Base UI: ComboboxGroupContext is missing. ComboboxGroup parts must be placed within <Combobox.Group>.");
  return r;
}
i(IHr, "useComboboxGroupContext");
var NHr = zEt.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      items: p,
      ...m
    } = e,
    g = yh().useState("grid"),
    [_, k] = zEt.useState(),
    x = zEt.useMemo(() => ({
      labelId: _,
      setLabelId: k,
      items: p
    }), [_, k, p]),
    C = Ui("div", e, {
      ref: a,
      props: [{
        role: g ? "rowgroup" : "group",
        "aria-labelledby": _
      }, m]
    }),
    E = fXn(JJt.Provider, {
      value: x,
      children: C
    });
  return p ? fXn(wHr, {
    items: p,
    children: E
  }) : E;
}, "ComboboxGroup"));
NHr.displayName = "ComboboxGroup", Co(), Xm(), Gi();
var RHr = nyi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      id: p,
      ...m
    } = e,
    {
      setLabelId: b
    } = IHr(),
    g = um(p);
  return Lr(() => (b(g), () => {
    b(k => k === g ? void 0 : k);
  }), [g, b]), Ui("div", e, {
    ref: a,
    props: [{
      id: g,
      "aria-hidden": !0
    }, m]
  });
}, "ComboboxGroupLabel"));
RHr.displayName = "ComboboxGroupLabel", Co(), zS(), Gi();
var QJt = hXn.createContext(void 0);
QJt.displayName = "ComboboxItemContext";
function eQt() {
  const r = hXn.useContext(QJt);
  if (!r) throw new Error("Base UI: ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>.");
  return r;
}
i(eQt, "useComboboxItemContext");
var tQt = gXn.createContext(!1);
tQt.displayName = "ComboboxRowContext";
function MHr() {
  return gXn.useContext(tQt);
}
i(MHr, "useComboboxRowContext");
function nQt(r) {
  const {
      componentProps: e,
      forwardedRef: a,
      virtualized: s,
      indexFromFilter: l
    } = r,
    {
      render: u,
      className: p,
      style: m,
      value: b = null,
      index: g,
      disabled: _ = !1,
      nativeButton: k = !1,
      ...x
    } = e,
    C = Kpe.useRef(null),
    E = vC({
      guess: !0,
      index: g,
      textRef: C
    }),
    A = yh(),
    $ = MHr(),
    I = rHr(),
    R = A.useState("selectionMode"),
    M = A.useState("disabled"),
    P = A.useState("readOnly"),
    j = A.useState("isItemEqualToValue"),
    L = M || _,
    z = R !== "none",
    B = g ?? l ?? E.index,
    F = B !== -1,
    q = A.useState("id"),
    H = A.useState("isActive", B),
    Z = A.useState("isSelected", b),
    V = A.useState("itemProps"),
    K = Kpe.useRef(null),
    X = q != null && F ? `${q}-${B}` : void 0,
    J = Z && z;
  Lr(() => {
    if (!(F && (s || g != null))) return;
    const de = A.context.listRef.current;
    return de[B] = K.current, () => {
      delete de[B];
    };
  }, [F, s, B, g, A]), Lr(() => {
    if (!F || I) return;
    const ce = A.context.valuesRef.current;
    return ce[B] = b, () => {
      delete ce[B];
    };
  }, [F, I, B, b, A]), Lr(() => {
    if (!F || I) return;
    const ce = A.state.selectedValue;
    let de = A.state.selectedIndex;
    A.state.selectionMode === "multiple" && Array.isArray(ce) ? de = $Jt(B, b, A.context.valuesRef.current, ce, j, de) : A3(b, ce, j) && (de = B), A.set("selectedIndex", de);
  }, [F, I, A, B, b, j]);
  const {
      getButtonProps: te,
      buttonRef: ne
    } = v0({
      disabled: L,
      focusableWhenDisabled: !0,
      native: k,
      composite: !0
    }),
    ie = {
      disabled: L,
      selected: J,
      highlighted: H
    };
  function W(ce) {
    function de() {
      A.context.handleSelection(ce, b);
    }
    i(de, "selectItem"), A.state.submitOnItemClick ? (ryi.flushSync(de), A.context.requestSubmit()) : de();
  }
  i(W, "commitSelection");
  const oe = {
      id: X,
      role: $ ? "gridcell" : "option",
      "aria-selected": z ? J : void 0,
      tabIndex: void 0,
      onPointerDownCapture(ce) {
        ce.isPrimary && (A.context.pointerDownItemRef.current = ce.currentTarget), ce.preventDefault();
      },
      onMouseDown(ce) {
        ce.preventDefault();
      },
      onClick(ce) {
        L || P || W(ce.nativeEvent);
      },
      onMouseUp(ce) {
        const de = A.context.pointerDownItemRef.current === ce.currentTarget;
        A.context.pointerDownItemRef.current = null, !(L || P || ce.button !== 0 || de || !H) && W(ce.nativeEvent);
      }
    },
    le = Ui("div", e, {
      ref: [ne, a, E.ref, K],
      state: ie,
      props: [V, oe, x, te]
    }),
    Q = Kpe.useMemo(() => ({
      selected: J,
      textRef: C
    }), [J, C]);
  return QTe(QJt.Provider, {
    value: Q,
    children: le
  });
}
i(nQt, "ComboboxItemInner");
function PHr(r) {
  const {
      componentProps: e,
      forwardedRef: a
    } = r,
    l = yh().useState("isItemEqualToValue"),
    {
      flatFilteredValues: u
    } = Uq(),
    p = e.value ?? null,
    m = uj(u, p, l);
  return QTe(nQt, {
    componentProps: e,
    forwardedRef: a,
    virtualized: !0,
    indexFromFilter: m
  });
}
i(PHr, "ComboboxItemVirtualizedIndex");
var jHr = Kpe.memo(Kpe.forwardRef(i(function (e, a) {
  const l = yh().useState("virtualized");
  return l && e.index == null ? QTe(PHr, {
    componentProps: e,
    forwardedRef: a
  }) : QTe(nQt, {
    componentProps: e,
    forwardedRef: a,
    virtualized: l,
    indexFromFilter: void 0
  });
}, "ComboboxItem")));
jHr.displayName = "ComboboxItem", Gi();
var LHr = e$e.forwardRef(i(function (e, a) {
  const {
    selected: s
  } = eQt();
  return e.keepMounted || s ? iyi(DHr, {
    ...e,
    ref: a
  }) : null;
}, "ComboboxItemIndicator"));
LHr.displayName = "ComboboxItemIndicator";
var DHr = e$e.memo(e$e.forwardRef((r, e) => {
  const {
      render: a,
      className: s,
      style: l,
      keepMounted: u,
      ...p
    } = r,
    {
      selected: m
    } = eQt(),
    b = e$e.useRef(null),
    {
      transitionStatus: g,
      setMounted: _
    } = xw(m),
    x = Ui("span", r, {
      ref: [e, b],
      state: {
        selected: m,
        transitionStatus: g
      },
      props: [{
        "aria-hidden": !0,
        children: "\u2714\uFE0F"
      }, p],
      stateAttributesMapping: lv
    });
  return jb({
    batch: !0,
    enabled: !m,
    open: m,
    ref: b,
    onComplete() {
      m || _(!1);
    }
  }), x;
}));
DHr.displayName = "Inner", Ol(), Gi();
var FHr = t$e.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = yh(),
    b = m.useState("open"),
    g = m.useState("hasSelectionChips"),
    [_, k] = t$e.useState(void 0);
  b && _ !== void 0 && k(void 0);
  const x = t$e.useRef([]),
    C = Ui("div", e, {
      ref: [a, m.context.chipsContainerRef],
      props: [g ? {
        role: "toolbar"
      } : yl, {
        onMouseDown(A) {
          VJt(A, m, m.state.disabled);
        }
      }, p]
    }),
    E = t$e.useMemo(() => ({
      highlightedChipIndex: _,
      setHighlightedChipIndex: k,
      chipsRef: x
    }), [_, k, x]);
  return bXn(zJt.Provider, {
    value: E,
    children: bXn(Nq, {
      elementsRef: x,
      children: C
    })
  });
}, "ComboboxChips"));
FHr.displayName = "ComboboxChips", Gi(), zS();
var rQt = wXn.createContext(void 0);
rQt.displayName = "ComboboxChipContext";
function OHr() {
  const r = wXn.useContext(rQt);
  if (!r) throw new Error("Base UI: ComboboxChipContext is missing. ComboboxChip parts must be placed within <Combobox.Chip>.");
  return r;
}
i(OHr, "useComboboxChipContext"), Hc(), tc(), tP();
var zHr = yXn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = yh(),
    {
      setHighlightedChipIndex: b,
      chipsRef: g
    } = BJt(),
    _ = Bd(),
    k = m.useState("disabled"),
    x = m.useState("readOnly"),
    C = m.useState("selectedValue"),
    {
      ref: E,
      index: A
    } = vC();
  function $(P) {
    let j = A;
    const [L, z] = GJt(_);
    return P.key === L ? (P.preventDefault(), A > 0 ? j = A - 1 : j = void 0) : P.key === z ? (P.preventDefault(), A < g.current.length - 1 ? j = A + 1 : j = void 0) : P.key === "Backspace" || P.key === "Delete" ? (j = WJt(A, C.length), nf(P), m.context.setIndices({
      activeIndex: null,
      selectedIndex: null,
      type: fr.keyboard
    }), m.context.setSelectedValue(C.filter((B, F) => F !== A), Yi(fr.none, P.nativeEvent))) : P.key === "Enter" || P.key === " " ? (nf(P), j = void 0) : P.key === "ArrowDown" || P.key === "ArrowUp" ? (nf(P), m.context.setOpen(!0, Yi(fr.listNavigation, P.nativeEvent)), j = void 0) : P.key.length === 1 && !P.ctrlKey && !P.metaKey && !P.altKey && (j = void 0), j;
  }
  i($, "handleKeyDown");
  const R = Ui("div", e, {
      ref: [a, E],
      state: {
        disabled: k
      },
      props: [{
        tabIndex: -1,
        "aria-disabled": k || void 0,
        "aria-readonly": x || void 0,
        onKeyDown(P) {
          if (k || x) return;
          const j = $(P);
          ayi.flushSync(() => {
            b(j);
          }), j === void 0 ? m.context.inputRef.current?.focus() : g.current[j]?.focus();
        }
      }, p]
    }),
    M = yXn.useMemo(() => ({
      index: A
    }), [A]);
  return oyi(rQt.Provider, {
    value: M,
    children: R
  });
}, "ComboboxChip"));
zHr.displayName = "ComboboxChip", Gi(), Hc(), tc();
var BHr = syi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      disabled: u = !1,
      nativeButton: p = !0,
      style: m,
      ...b
    } = e,
    g = yh(),
    {
      index: _
    } = OHr(),
    k = g.useState("disabled"),
    x = g.useState("readOnly"),
    C = g.useState("selectedValue"),
    E = g.useState("isItemEqualToValue"),
    A = k || u,
    {
      buttonRef: $,
      getButtonProps: I
    } = v0({
      native: p,
      disabled: A || x,
      focusableWhenDisabled: !0
    }),
    R = {
      disabled: A
    };
  function M(L) {
    const z = g.state.activeIndex;
    if (z == null) return;
    const B = uj(g.context.valuesRef.current, L, E);
    B !== -1 && z === B && g.context.setIndices({
      activeIndex: null,
      type: g.context.keyboardActiveRef.current ? fr.keyboard : fr.pointer
    });
  }
  i(M, "clearActiveIndexForRemovedItem");
  function P(L) {
    const z = Yi(fr.chipRemovePress, L.nativeEvent),
      B = C[_];
    return M(B), g.context.setSelectedValue(C.filter((F, q) => q !== _), z), g.context.inputRef.current?.focus(), z;
  }
  return i(P, "removeChip"), Ui("button", e, {
    ref: [a, $],
    state: R,
    props: [{
      tabIndex: -1,
      onMouseDown(L) {
        L.preventDefault();
      },
      onClick(L) {
        P(L).isPropagationAllowed || L.stopPropagation();
      },
      onKeyDown(L) {
        (L.key === "Enter" || L.key === " ") && (P(L).isPropagationAllowed || nf(L));
      }
    }, b, I]
  });
}, "ComboboxChipRemove"));
BHr.displayName = "ComboboxChipRemove", Gi();
var qHr = cyi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = Ui("div", e, {
      ref: a,
      props: [{
        role: "row"
      }, p]
    });
  return lyi(tQt.Provider, {
    value: !0,
    children: m
  });
}, "ComboboxRow"));
qHr.displayName = "ComboboxRow", Gi();
var UHr = uyi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      children: p,
      ...m
    } = e,
    {
      filteredItems: b
    } = Uq(),
    g = yh(),
    _ = XJt(),
    k = b.length === 0 ? p : null;
  return Ui("div", e, {
    ref: [a, g.context.emptyRef, _],
    props: [{
      children: k,
      role: "status",
      "aria-live": "polite",
      "aria-atomic": !0
    }, m]
  });
}, "ComboboxEmpty"));
UHr.displayName = "ComboboxEmpty", Gi(), Hc(), tc();
var ORi = {
    ...lv,
    ...hbe
  },
  GHr = dyi.forwardRef(i(function (e, a) {
    const {
        render: s,
        className: l,
        disabled: u = !1,
        nativeButton: p = !0,
        keepMounted: m = !1,
        style: b,
        ...g
      } = e,
      {
        disabled: _
      } = Bg(),
      k = yh(),
      x = k.useState("selectionMode"),
      C = k.useState("disabled"),
      E = k.useState("readOnly"),
      A = k.useState("open"),
      $ = k.useState("selectedValue"),
      I = k.useState("hasSelectionChips"),
      R = iOe();
    let M = !1;
    x === "none" ? M = R !== "" : x === "single" ? M = $ != null : M = I;
    const P = _ || C || u,
      {
        buttonRef: j,
        getButtonProps: L
      } = v0({
        native: p,
        disabled: P
      }),
      {
        mounted: z,
        transitionStatus: B,
        setMounted: F
      } = xw(M),
      q = {
        disabled: P,
        visible: M,
        open: A,
        transitionStatus: B
      };
    jb({
      open: M,
      ref: k.context.clearRef,
      onComplete() {
        M || F(!1);
      }
    });
    const H = Ui("button", e, {
      state: q,
      ref: [a, j, k.context.clearRef],
      props: [{
        tabIndex: -1,
        children: "x",
        onMouseDown(V) {
          V.preventDefault();
        },
        onClick(V) {
          if (P || E) return;
          const K = k.context.keyboardActiveRef.current ? fr.keyboard : fr.pointer;
          k.context.setInputValue("", Yi(fr.clearPress, V.nativeEvent)), x !== "none" ? (k.context.setSelectedValue(Array.isArray($) ? [] : null, Yi(fr.clearPress, V.nativeEvent)), k.context.setIndices({
            activeIndex: null,
            selectedIndex: null,
            type: K
          })) : k.context.setIndices({
            activeIndex: null,
            type: K
          }), k.context.inputRef.current?.focus();
        }
      }, g, L],
      stateAttributesMapping: ORi
    });
    return m || z ? H : null;
  }, "ComboboxClear"));
GHr.displayName = "ComboboxClear", Gi();
var iQt = pyi.forwardRef(i(function (e, a) {
  const {
    className: s,
    render: l,
    orientation: u = "horizontal",
    style: p,
    ...m
  } = e;
  return Ui("div", e, {
    state: {
      orientation: u
    },
    ref: a,
    props: [{
      role: "presentation"
    }, m]
  });
}, "ListboxSeparator"));
iQt.displayName = "ListboxSeparator";
var zRi = iQt;
function WHr() {
  return Uq().filteredItems;
}
i(WHr, "useFilteredItems"), Ol(), UY();
function HHr(r, e) {
  const {
    getValue: a,
    getLabel: s
  } = e;
  let l = null;
  function u() {
    if (l === null) {
      const m = new Map(),
        b = r ? gee(r) : w0;
      for (const g of b) {
        if (g == null) continue;
        const _ = a(g);
        m.has(_) ? OS(`Two items passed to createItems() derived the value ${String(_)}, so selection and label resolution cannot tell them apart: the first item wins the label and every item carrying the value renders as selected. Return a unique value from \`getValue\`.`) : m.set(_, g);
      }
      l = m;
    }
    return l;
  }
  i(u, "ensureDerived");
  function p(m) {
    return m == null ? m : a(m);
  }
  return i(p, "value"), {
    data: r,
    value: p,
    hasValue(m, b) {
      return cOe(u(), m, b) !== void 0;
    },
    itemLabel: s,
    label(m, b, g) {
      const _ = cOe(u(), m, b);
      return _ !== void 0 ? s(_) : KC(m, g);
    }
  };
}
i(HHr, "createComboboxItems"), e3(), w1(), zo();
function Gq(r, e, a) {
  let s = a.initialDeps ?? [],
    l,
    u = !0;
  function p() {
    var m, b, g;
    let _;
    a.key && (m = a.debug) != null && m.call(a) && (_ = Date.now());
    const k = r();
    if (!(k.length !== s.length || k.some((E, A) => s[A] !== E))) return l;
    s = k;
    let C;
    if (a.key && (b = a.debug) != null && b.call(a) && (C = Date.now()), l = e(...k), a.key && (g = a.debug) != null && g.call(a)) {
      const E = Math.round((Date.now() - _) * 100) / 100,
        A = Math.round((Date.now() - C) * 100) / 100,
        $ = A / 16,
        I = i((R, M) => {
          for (R = String(R); R.length < M;) R = " " + R;
          return R;
        }, "pad");
      console.info(`%c\u23F1 ${I(A, 5)} /${I(E, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * $, 120))}deg 100% 31%);`, a?.key);
    }
    return a?.onChange && !(u && a.skipInitialOnChange) && a.onChange(l), u = !1, l;
  }
  return i(p, "memoizedFunction"), p.updateDeps = m => {
    s = m;
  }, p;
}
i(Gq, "memo");
function aQt(r, e) {
  if (r === void 0) throw new Error(`Unexpected undefined${e ? `: ${e}` : ""}`);
  return r;
}
i(aQt, "notUndefined");