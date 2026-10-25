var ljr = Oz.forwardRef(i(function (e, a) {
  const {
      anchor: s,
      positionMethod: l = "absolute",
      className: u,
      render: p,
      side: m,
      align: b,
      sideOffset: g = 0,
      alignOffset: _ = 0,
      collisionBoundary: k = "clipping-ancestors",
      collisionPadding: x = 5,
      arrowPadding: C = 5,
      sticky: E = !1,
      disableAnchorTracking: A = !1,
      collisionAvoidance: $ = nHt,
      style: I,
      ...R
    } = e,
    {
      store: M
    } = Cw(),
    P = JPr(),
    j = Hbe(!0),
    L = M.useState("parent"),
    z = M.useState("floatingRootContext"),
    B = M.useState("floatingTreeRoot"),
    F = M.useState("mounted"),
    q = M.useState("open"),
    H = M.useState("modal"),
    Z = M.useState("openMethod"),
    V = M.useState("activeTriggerElement"),
    K = M.useState("transitionStatus"),
    X = M.useState("positionerElement"),
    J = M.useState("instantType"),
    te = M.useState("adaptiveOrigin"),
    ne = M.useState("lastOpenChangeReason"),
    ie = M.useState("floatingNodeId"),
    W = M.useState("floatingParentNodeId"),
    oe = z.useState("domReferenceElement"),
    le = Oz.useRef(null),
    Q = zQ(X);
  let ce = s,
    de = g,
    pe = _,
    ye = b,
    ue = $;
  L.type === "context-menu" && (ce = s ?? L.context?.anchor, ye = ye ?? "start", !m && ye !== "center" && (pe = e.alignOffset ?? 2, de = e.sideOffset ?? -5));
  let ge = m,
    we = ye;
  L.type === "menu" ? (ge = ge ?? "inline-end", we = we ?? "start", ue = e.collisionAvoidance ?? rHt) : L.type === "menubar" && (ge = ge ?? (L.context.orientation === "vertical" ? "inline-end" : "bottom"), we = we ?? "start");
  const Ce = L.type === "context-menu",
    Ae = BQ({
      anchor: ce,
      floatingRootContext: z,
      positionMethod: j ? "fixed" : l,
      mounted: F,
      side: ge,
      sideOffset: de,
      align: we,
      alignOffset: pe,
      arrowPadding: Ce ? 0 : C,
      collisionBoundary: k,
      collisionPadding: x,
      sticky: E,
      nodeId: ie,
      keepMounted: P,
      disableAnchorTracking: A,
      collisionAvoidance: ue,
      shift: Ce ? {
        crossAxis: !("side" in ue && ue.side === "flip"),
        rootBoundary: "layoutViewport"
      } : void 0,
      externalTree: B,
      adaptiveOrigin: te
    });
  Oz.useEffect(() => {
    function Ve(Ie) {
      Ie.open && (Ie.parentNodeId === ie && M.set("hoverEnabled", !1), Ie.nodeId !== ie && Ie.parentNodeId === M.select("floatingParentNodeId") && M.setOpen(!1, Yi(fr.siblingOpen)));
    }
    return i(Ve, "onMenuOpenChange"), B.events.on("menuopenchange", Ve), () => {
      B.events.off("menuopenchange", Ve);
    };
  }, [M, B.events, ie]), Oz.useEffect(() => {
    if (M.select("floatingParentNodeId") == null) return;
    function Ve(Ie) {
      if (Ie.open || Ie.nodeId !== M.select("floatingParentNodeId")) return;
      const De = Ie.reason ?? fr.siblingOpen;
      M.setOpen(!1, Yi(De));
    }
    return i(Ve, "onParentClose"), B.events.on("menuopenchange", Ve), () => {
      B.events.off("menuopenchange", Ve);
    };
  }, [B.events, M]);
  const Se = ef();
  Oz.useEffect(() => {
    q || Se.clear();
  }, [q, Se]), Oz.useEffect(() => {
    function Ve(Ie) {
      if (!(!q || Ie.nodeId !== M.select("floatingParentNodeId"))) if (Ie.target && V && V !== Ie.target) {
        const De = M.select("closeDelay");
        De > 0 ? Se.isStarted() || Se.start(De, () => {
          M.setOpen(!1, Yi(fr.siblingOpen));
        }) : M.setOpen(!1, Yi(fr.siblingOpen));
      } else Se.clear();
    }
    return i(Ve, "onItemHover"), B.events.on("itemhover", Ve), () => {
      B.events.off("itemhover", Ve);
    };
  }, [B.events, q, V, M, Se]), Oz.useEffect(() => {
    const Ve = {
      open: q,
      nodeId: ie,
      parentNodeId: W,
      reason: M.select("lastOpenChangeReason")
    };
    B.events.emit("menuopenchange", Ve);
  }, [B.events, q, M, ie, W]), Lr(() => {
    const Ve = oe,
      Ie = le.current;
    if (Ve && (le.current = Ve), Ie && Ve && Ve !== Ie) {
      M.set("instantType", void 0);
      const De = new AbortController();
      return Q(() => {
        M.set("instantType", "trigger-change");
      }, De.signal), () => {
        De.abort();
      };
    }
  }, [oe, Q, M]);
  const je = {
      open: q,
      side: Ae.side,
      align: Ae.align,
      anchorHidden: Ae.anchorHidden,
      nested: L.type === "menu",
      instant: J
    },
    He = L.type === "menubar" && L.context.modal,
    Ue = H && ne !== fr.triggerHover;
  TDe(q && (He || Ue), Z === "touch", X, V);
  const et = qQ(e, je, {
      styles: Ae.positionerStyles,
      transitionStatus: K,
      props: R,
      refs: [a, M.useStateSetter("positionerElement")],
      hidden: !F,
      inert: !q
    }),
    ut = F && L.type !== "menu" && (L.type !== "menubar" && H && ne !== fr.triggerHover || L.type === "menubar" && L.context.modal);
  let nt = null;
  return L.type === "menubar" ? nt = L.context.contentElement : L.type === void 0 && (nt = V), Egi(NVt.Provider, {
    value: Ae,
    children: [ut && Y8t(ADe, {
      ref: L.type === "context-menu" || L.type === "nested-context-menu" ? L.context.internalBackdropRef : null,
      inert: UQ(!q),
      cutout: nt
    }), Y8t(uHt, {
      id: ie,
      children: Y8t(Nq, {
        elementsRef: M.context.itemDomElements,
        labelsRef: M.context.itemLabels,
        children: et
      })
    })]
  });
}, "MenuPositioner"));
ljr.displayName = "MenuPositioner", OT(), yc();
var FVt = $Zn.createContext(void 0);
FVt.displayName = "MenuRadioGroupContext";
function ujr() {
  const r = $Zn.useContext(FVt);
  if (r === void 0) throw new Error("Base UI: MenuRadioGroupContext is missing. MenuRadioGroup parts must be placed within <Menu.RadioGroup>.");
  return r;
}
i(ujr, "useMenuRadioGroupContext"), Gi();
var djr = MTe.memo(MTe.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      value: u,
      defaultValue: p,
      onValueChange: m,
      disabled: b = !1,
      style: g,
      "aria-labelledby": _,
      ...k
    } = e,
    [x, C] = MTe.useState(void 0),
    [E, A] = c3({
      controlled: u,
      default: p,
      name: "MenuRadioGroup"
    }),
    $ = Hr((P, j) => {
      m?.(P, j), !j.isCanceled && A(P);
    }),
    R = Ui("div", e, {
      state: {
        disabled: b
      },
      ref: a,
      props: {
        role: "group",
        "aria-labelledby": _ ?? x,
        "aria-disabled": b || void 0,
        ...k
      }
    }),
    M = MTe.useMemo(() => ({
      value: E,
      setValue: $,
      disabled: b
    }), [E, $, b]);
  return IZn(EDe.Provider, {
    value: C,
    children: IZn(FVt.Provider, {
      value: M,
      children: R
    })
  });
}, "MenuRadioGroup")));
djr.displayName = "MenuRadioGroup", Ol(), Gi(), Xm();
var OVt = RZn.createContext(void 0);
OVt.displayName = "MenuRadioItemContext";
function pjr() {
  const r = RZn.useContext(OVt);
  if (r === void 0) throw new Error("Base UI: MenuRadioItemContext is missing. MenuRadioItem parts must be placed within <Menu.RadioItem>.");
  return r;
}
i(pjr, "useMenuRadioItemContext"), zS(), Hc(), tc();
var mjr = NZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      id: u,
      label: p,
      nativeButton: m = !1,
      disabled: b = !1,
      closeOnClick: g = !1,
      value: _,
      style: k,
      ...x
    } = e,
    C = vC({
      guess: !0,
      label: p
    }),
    E = j$(!0),
    A = um(u),
    {
      store: $
    } = Cw(),
    I = $.useState("isActive", C.index),
    R = $.useState("itemProps"),
    {
      value: M,
      setValue: P,
      disabled: j
    } = ujr(),
    L = $.useState("disabled"),
    z = b || j || L,
    B = M === _,
    {
      getItemProps: F,
      itemRef: q
    } = Vbe({
      closeOnClick: g,
      disabled: z,
      highlighted: I,
      id: A,
      store: $,
      nativeButton: m,
      nodeId: E?.context.nodeId,
      itemMetadata: CDe
    }),
    H = NZn.useMemo(() => ({
      disabled: z,
      highlighted: I,
      checked: B
    }), [z, I, B]);
  function Z(K) {
    const X = Yi(fr.itemPress, K.nativeEvent, void 0, {
      preventUnmountOnClose: ec
    });
    P(_, X);
  }
  i(Z, "handleClick");
  const V = Ui("div", e, {
    state: H,
    stateAttributesMapping: SDe,
    props: [R, {
      role: "menuitemradio",
      "aria-checked": B,
      onClick: Z
    }, x, F],
    ref: [q, a, C.ref]
  });
  return Agi(OVt.Provider, {
    value: H,
    children: V
  });
}, "MenuRadioItem"));
mjr.displayName = "MenuRadioItem", Gi();
var fjr = MZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      keepMounted: p = !1,
      ...m
    } = e,
    b = pjr(),
    g = MZn.useRef(null),
    {
      transitionStatus: _,
      mounted: k,
      setMounted: x
    } = xw(b.checked);
  jb({
    batch: !0,
    enabled: !b.checked,
    open: b.checked,
    ref: g,
    onComplete() {
      b.checked || x(!1);
    }
  });
  const C = {
    checked: b.checked,
    disabled: b.disabled,
    highlighted: b.highlighted,
    transitionStatus: _
  };
  return Ui("span", e, {
    state: C,
    stateAttributesMapping: SDe,
    ref: [a, g],
    props: {
      "aria-hidden": !0,
      ...m
    },
    enabled: p || k
  });
}, "MenuRadioItemIndicator"));
fjr.displayName = "MenuRadioItemIndicator", yc(), qY(), Co(), b1(), Ol();
var hjr = PZn.createContext(null);
hjr.displayName = "MenubarContext";
function zVt(r) {
  const e = PZn.useContext(hjr);
  if (e === null && !r) throw new Error("Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>.");
  return e;
}
i(zVt, "useMenubarContext"), tP(), yc();
function gjr(r) {
  const e = Q8t.useRef(""),
    a = Q8t.useCallback(l => {
      l.defaultPrevented || (e.current = l.pointerType, r(l, l.pointerType));
    }, [r]);
  return {
    onClick: Q8t.useCallback(l => {
      if (l.detail === 0) {
        r(l, "keyboard");
        return;
      }
      "pointerType" in l ? r(l, l.pointerType) : r(l, e.current), e.current = "";
    }, [r]),
    onPointerDown: a
  };
}
i(gjr, "useEnhancedClickHandler"), Co(), yc();
function r6(r, e) {
  const a = Tgi.useRef(r),
    s = Hr(e);
  Lr(() => {
    a.current !== r && s(a.current), a.current = r;
  }, [r, s]);
}
i(r6, "useValueChanged");
function bjr(r, e) {
  const a = Hr((u, p) => {
      (typeof r == "function" ? r() : r) || e(p || (tf.os.ios ? "touch" : ""));
    }),
    {
      onClick: s,
      onPointerDown: l
    } = gjr(a);
  return J8t.useMemo(() => ({
    onClick: s,
    onPointerDown: l
  }), [s, l]);
}
i(bjr, "useOpenMethodTriggerProps");
function $De(r) {
  const [e, a] = J8t.useState(null),
    s = bjr(r, a);
  return r6(r, l => {
    l && !r && a(null);
  }), J8t.useMemo(() => ({
    openMethod: e,
    triggerProps: s
  }), [e, s]);
}
i($De, "useOpenInteractionType"), Hc(), tc(), X_(), Ol();
var yjr = {
    ...RHt,
    disabled: i(r => r.parent.type === "menubar" && r.parent.context.disabled || r.disabled, "disabled"),
    modal: i(r => (r.parent.type === void 0 || r.parent.type === "context-menu") && (r.modal ?? !0), "modal"),
    openMethod: i(r => r.openMethod, "openMethod"),
    allowMouseEnter: i(r => r.allowMouseEnter, "allowMouseEnter"),
    highlightItemOnHover: i(r => r.highlightItemOnHover, "highlightItemOnHover"),
    parent: i(r => r.parent, "parent"),
    rootId: i(r => r.parent.type === "menu" ? r.parent.store.select("rootId") : r.parent.type !== void 0 ? r.parent.context.rootId : r.rootId, "rootId"),
    activeIndex: i(r => r.activeIndex, "activeIndex"),
    isActive: i((r, e) => r.activeIndex === e, "isActive"),
    hoverEnabled: i(r => r.hoverEnabled, "hoverEnabled"),
    instantType: i(r => r.instantType, "instantType"),
    lastOpenChangeReason: i(r => r.openChangeReason, "lastOpenChangeReason"),
    floatingTreeRoot: i(r => r.parent.type === "menu" ? r.parent.store.select("floatingTreeRoot") : r.floatingTreeRoot, "floatingTreeRoot"),
    floatingNodeId: i(r => r.floatingNodeId, "floatingNodeId"),
    floatingParentNodeId: i(r => r.floatingParentNodeId, "floatingParentNodeId"),
    itemProps: i(r => r.itemProps, "itemProps"),
    closeDelay: i(r => r.closeDelay, "closeDelay"),
    adaptiveOrigin: i(r => r.adaptiveOrigin, "adaptiveOrigin"),
    keyboardEventRelay: i(r => {
      if (r.keyboardEventRelay) return r.keyboardEventRelay;
      if (r.parent.type === "menu") return r.parent.store.select("keyboardEventRelay");
    }, "keyboardEventRelay")
  },
  wjr = class extends Eq {
    constructor(e, a, s = !1) {
      const l = new Aq(),
        u = qVt(l, a, s, e);
      super(u, BVt(l), yjr), Ye(this, "unsubscribeParentListener", null), this.unsubscribeParentListener = this.observe("parent", p => {
        if (this.unsubscribeParentListener?.(), p.type === "menu") {
          let m = p.store.select("rootId"),
            b = p.store.select("floatingTreeRoot"),
            g = p.store.select("keyboardEventRelay");
          this.unsubscribeParentListener = p.store.subscribe(() => {
            const _ = p.store.select("rootId"),
              k = p.store.select("floatingTreeRoot"),
              x = p.store.select("keyboardEventRelay");
            m === _ && b === k && g === x || (m = _, b = k, g = x, this.notifyAll());
          }), this.context.allowMouseUpTriggerRef = p.store.context.allowMouseUpTriggerRef;
          return;
        }
        p.type !== void 0 && (this.context.allowMouseUpTriggerRef = p.context.allowMouseUpTriggerRef), this.unsubscribeParentListener = null;
      });
    }
    setOpen(e, a) {
      this.state.floatingRootContext.context.events.emit("setOpen", {
        open: e,
        eventDetails: a
      });
    }
  };
i(wjr, "MenuStore");
var PEi = wjr;
function _jr() {
  const r = new Aq(),
    e = new DHt(Object.freeze(qVt(r)), Object.freeze(BVt(r)), yjr);
  return Object.assign(e, {
    setOpen: ec
  });
}
i(_jr, "createNullMenuStore");
function BVt(r) {
  return {
    positionerRef: PTe.createRef(),
    popupRef: PTe.createRef(),
    typingRef: {
      current: !1
    },
    itemDomElements: {
      current: []
    },
    itemLabels: {
      current: []
    },
    allowMouseUpTriggerRef: {
      current: !1
    },
    triggerFocusTargetRef: PTe.createRef(),
    beforeContentFocusGuardRef: PTe.createRef(),
    onOpenChangeComplete: void 0,
    triggerElements: r
  };
}
i(BVt, "createInitialContext");
function qVt(r, e, a = !1, s) {
  return {
    ...nDe(r, e, a),
    disabled: !1,
    modal: !0,
    openMethod: null,
    allowMouseEnter: !1,
    highlightItemOnHover: !0,
    parent: {
      type: void 0
    },
    rootId: void 0,
    activeIndex: null,
    hoverEnabled: !0,
    instantType: void 0,
    openChangeReason: null,
    floatingTreeRoot: new sHt(),
    floatingNodeId: void 0,
    floatingParentNodeId: null,
    itemProps: yl,
    keyboardEventRelay: void 0,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...s
  };
}
i(qVt, "createInitialState");
var UVt = jZn.createContext(void 0);
UVt.displayName = "MenuSubmenuRootContext";
function GVt() {
  return jZn.useContext(UVt);
}
i(GVt, "useMenuSubmenuRootContext");
var WVt = pbe(i(function (e) {
  const {
      children: a,
      open: s,
      onOpenChange: l,
      onOpenChangeComplete: u,
      defaultOpen: p = !1,
      disabled: m = !1,
      modal: b,
      loopFocus: g = !0,
      orientation: _ = "vertical",
      actionsRef: k,
      closeParentOnEsc: x = !1,
      handle: C,
      triggerId: E,
      defaultTriggerId: A = null,
      highlightItemOnHover: $ = !0
    } = e,
    I = Hbe(!0),
    R = Cw(!0),
    M = zVt(!0),
    P = GVt(),
    j = Ny.useMemo(() => P && R ? {
      type: "menu",
      store: R.store
    } : M ? {
      type: "menubar",
      context: M
    } : I && !R ? {
      type: "context-menu",
      context: I
    } : {
      type: void 0
    }, [I, R, M, P]),
    L = aP(),
    z = aP(),
    B = HP(),
    F = j.type === "menu" ? j.store : void 0,
    q = (s ?? p) && F?.state.transitionStatus === "starting",
    H = Km(() => q ? F?.state.instantType : void 0).current,
    Z = vjr({
      open: p,
      openProp: s,
      activeTriggerId: A,
      triggerIdProp: E,
      parent: j,
      disabled: m,
      highlightItemOnHover: $,
      modal: j.type === void 0 ? b : void 0,
      rootId: L,
      instantType: H
    }, z, B != null);
  Z.useControlledProp("openProp", s), Z.useControlledProp("triggerIdProp", E), Z.useContextCallback("onOpenChangeComplete", u);
  const V = Z.useState("floatingTreeRoot"),
    K = VLe(V),
    X = Z.useState("open"),
    J = Z.useState("activeTriggerElement"),
    te = Z.useState("positionerElement"),
    ne = Z.useState("hoverEnabled"),
    ie = Z.useState("disabled"),
    W = Z.useState("lastOpenChangeReason"),
    oe = Z.useState("parent"),
    le = Z.useState("activeIndex"),
    Q = Z.useState("payload"),
    ce = Z.useState("floatingParentNodeId"),
    de = Ny.useRef(null),
    pe = Ny.useRef(oe.type !== "context-menu"),
    ye = ef(),
    ue = Ny.useRef(!0),
    ge = ef(),
    we = ce != null;
  oe.type !== void 0 && b !== void 0 && console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
  const {
    openMethod: Ce,
    triggerProps: Ae
  } = $De(X);
  Z.useSyncedValues({
    disabled: m,
    highlightItemOnHover: $,
    modal: oe.type === void 0 ? b : void 0,
    openMethod: Ce,
    rootId: L
  }), QLe(Z);
  const {
      forceUnmount: Se,
      transitionStatus: je
    } = eDe(X, Z, () => {
      Z.set("allowMouseEnter", !1);
    }, q),
    He = zQ(Z.context.popupRef);
  Ny.useEffect(() => {
    if (H === void 0) return;
    const ze = i(() => {
      Z.state.instantType === H && Z.set("instantType", void 0);
    }, "clearSeededInstantType");
    if (!X) {
      ze();
      return;
    }
    if (je !== void 0) return;
    if (Z.context.popupRef.current == null) {
      ze();
      return;
    }
    const Re = new AbortController();
    return He(ze, Re.signal), () => {
      Re.abort();
    };
  }, [H, X, je, He, Z]), Lr(() => {
    I && !R ? Z.update({
      parent: {
        type: "context-menu",
        context: I
      },
      floatingNodeId: K,
      floatingParentNodeId: B
    }) : R && Z.update({
      floatingNodeId: K,
      floatingParentNodeId: B
    });
  }, [I, R, K, B, Z]), Ny.useEffect(() => {
    if (X || (de.current = null), oe.type === "context-menu") {
      if (!X) {
        ye.clear(), pe.current = !1;
        return;
      }
      ye.start(500, () => {
        pe.current = !0;
      });
    }
  }, [ye, X, oe.type]), Lr(() => {
    !X && !ne && Z.set("hoverEnabled", !0);
  }, [X, ne, Z]);
  const Ue = Hr((ze, Re) => {
      const vt = Re.reason;
      if (!ze && !Z.select("open") || X === ze && Re.trigger === J && W === vt) return;
      const Rt = THt(Re);
      if (!ze && Re.trigger == null && (Re.trigger = J ?? void 0), l?.(ze, Re), Re.isCanceled) return;
      Z.state.floatingRootContext.dispatchOpenChange(ze, Re);
      const ht = Re.event;
      if (ze === !1 && ht?.type === "click" && ht.pointerType === "touch" && !ue.current) return;
      ze && vt === fr.triggerFocus ? (ue.current = !1, ge.start(300, () => {
        ue.current = !0;
      })) : (ue.current = !0, ge.clear());
      const wt = (vt === fr.triggerPress || vt === fr.itemPress) && ht.detail === 0,
        dn = !ze && (vt === fr.escapeKey || vt == null);
      de.current = Re.event;
      const Vt = AHt(Z.state, ze, Re.trigger, Rt());
      Vt.openChangeReason = vt, oe.type === "menubar" && (vt === fr.triggerFocus || vt === fr.focusOut || vt === fr.triggerHover || vt === fr.listNavigation || vt === fr.siblingOpen) ? Vt.instantType = "group" : wt || dn ? Vt.instantType = wt ? "click" : "dismiss" : Vt.instantType = void 0, Z.update(Vt);
    }),
    et = xHt({
      popupStore: Z,
      floatingRootContext: Z.state.floatingRootContext,
      floatingId: z,
      nested: B != null,
      onOpenChange: Ue
    }),
    ut = et.context.events;
  Lr(() => {
    const ze = i(({
      open: Re,
      eventDetails: vt
    }) => Ue(Re, vt), "handleSetOpenEvent");
    return ut.on("setOpen", ze), () => {
      ut?.off("setOpen", ze);
    };
  }, [ut, Ue]);
  const nt = Ny.useCallback(() => {
    Z.setOpen(!1, Yi(fr.imperativeAction));
  }, [Z]);
  Ny.useImperativeHandle(k, () => ({
    unmount: Se,
    close: nt
  }), [Se, nt]);
  let Ve;
  oe.type === "context-menu" && (Ve = oe.context), Ny.useImperativeHandle(Ve?.positionerRef, () => te, [te]), Ny.useImperativeHandle(Ve?.actionsRef, () => ({
    setOpen: Ue
  }), [Ue]);
  const Ie = OQ(et, {
      enabled: !ie,
      bubbles: {
        escapeKey: x && oe.type === "menu"
      },
      outsidePress() {
        return oe.type !== "context-menu" || de.current?.type === "contextmenu" ? !0 : pe.current;
      },
      externalTree: we ? V : void 0
    }),
    De = Bd(),
    Ze = Ny.useCallback(ze => {
      Z.select("activeIndex") !== ze && Z.set("activeIndex", ze);
    }, [Z]),
    Ge = lDe(et, {
      enabled: !ie,
      listRef: Z.context.itemDomElements,
      activeIndex: le,
      nested: oe.type !== void 0,
      loopFocus: g,
      orientation: _,
      parentOrientation: oe.type === "menubar" ? oe.context.orientation : void 0,
      rtl: De === "rtl",
      disabledIndices: w0,
      onNavigate: Ze,
      openOnArrowKeyDown: oe.type !== "context-menu",
      externalTree: we ? V : void 0,
      focusItemOnHover: $
    }),
    at = Ny.useCallback(ze => {
      Z.context.typingRef.current = ze;
    }, [Z]),
    Me = uDe(et, {
      enabled: !ie,
      listRef: Z.context.itemLabels,
      elementsRef: Z.context.itemDomElements,
      activeIndex: le,
      resetMs: y8i,
      onMatch: i(ze => {
        X && ze !== le && Z.set("activeIndex", ze);
      }, "onMatch"),
      onTyping: at
    }),
    We = Ny.useMemo(() => {
      const ze = Xh(Me.reference, Ge.reference, Ie.reference, {
        onMouseMove() {
          Z.set("allowMouseEnter", !0);
        }
      }, Ae);
      return ze["aria-haspopup"] = "menu", ze["aria-expanded"] = X, ze;
    }, [Z, Me.reference, Ge.reference, Ie.reference, Ae, X]),
    re = Ny.useMemo(() => {
      const ze = Xh(Ge.trigger, Ie.trigger, Ae);
      return ze["aria-haspopup"] = "menu", ze["aria-expanded"] = !1, ze;
    }, [Ge.trigger, Ie.trigger, Ae]);
  Km(() => (Z.update({
    inactiveTriggerProps: re
  }), null));
  const Je = Ny.useMemo(() => Xh(Sbe, {
      id: z,
      role: "menu",
      "aria-orientation": _ === "horizontal" ? "horizontal" : void 0,
      "aria-labelledby": J?.id,
      onMouseMove() {
        Z.set("allowMouseEnter", !0), oe.type === "menu" && Z.set("hoverEnabled", !1);
      },
      onClick() {
        Z.select("hoverEnabled") && Z.set("hoverEnabled", !1);
      },
      onKeyDown(ze) {
        const Re = Z.select("keyboardEventRelay");
        Re && !ze.isPropagationStopped() && Re(ze);
      }
    }, Me.floating, Ge.floating, Ie.floating), [J, z, _, oe.type, Z, Me.floating, Ge.floating, Ie.floating]),
    rt = Ge.item ?? yl;
  tDe(Z, {
    floatingRootContext: et,
    activeTriggerProps: We,
    inactiveTriggerProps: re,
    popupProps: Je,
    itemProps: rt
  });
  const lt = Ny.useMemo(() => ({
      store: Z,
      parent: j
    }), [Z, j]),
    Fe = $gi(RVt.Provider, {
      value: lt,
      children: [C && LZn(YLe, {
        handle: C,
        store: Z
      }), typeof a == "function" ? a({
        payload: Q
      }) : a]
    });
  return oe.type === void 0 || oe.type === "context-menu" ? LZn(dHt, {
    externalTree: V,
    children: Fe
  }) : Fe;
}, "MenuRoot"));
WVt.displayName = "MenuRoot";
function vjr(r, e, a) {
  return Km(() => new PEi(r, e, a)).current;
}
i(vjr, "useMenuRootStore");
function kjr(r) {
  const e = Cw().store,
    a = Igi.useMemo(() => ({
      parentMenu: e
    }), [e]);
  return DZn(UVt.Provider, {
    value: a,
    children: DZn(WVt, {
      ...r
    })
  });
}
i(kjr, "MenuSubmenuRoot"), Gp(), yc(), Co(), Ol(), Gi(), Zme(), Gp();
var IDe = 5;
function NDe(r, e) {
  const a = xjr(e);
  return r.clientX >= a.left - IDe && r.clientX <= a.right + IDe && r.clientY >= a.top - IDe && r.clientY <= a.bottom + IDe;
}
i(NDe, "isMouseWithinBounds");
function xjr(r) {
  const e = r.getBoundingClientRect(),
    a = nd(r);
  if (tf.env.jsdom) return e;
  const s = a.getComputedStyle(r, "::before"),
    l = a.getComputedStyle(r, "::after");
  if (!(s.content !== "none" || l.content !== "none")) return e;
  const p = parseFloat(s.width) || 0,
    m = parseFloat(s.height) || 0,
    b = parseFloat(l.width) || 0,
    g = parseFloat(l.height) || 0,
    _ = Math.max(e.width, p, b),
    k = Math.max(e.height, m, g),
    x = _ - e.width,
    C = k - e.height;
  return {
    left: e.left - x / 2,
    right: e.right + x / 2,
    top: e.top - C / 2,
    bottom: e.bottom + C / 2
  };
}
i(xjr, "getPseudoElementBounds"), L$t(), Wme(), ou();
function HVt(r) {
  if (bc(r) && r.hasAttribute("data-rootownerid")) return r.getAttribute("data-rootownerid");
  if (!Y_(r)) return HVt(n3(r));
}
i(HVt, "findRootOwnerId"), Hc(), tc();
function Cjr(r, e) {
  const a = Ngi.useRef(null);
  function s(u) {
    FZn.flushSync(() => {
      r.setOpen(!1, Yi(fr.focusOut, u.nativeEvent, u.currentTarget));
    }), iRr(a.current)?.focus();
  }
  i(s, "handlePreFocusGuardFocus");
  function l(u) {
    const p = r.select("positionerElement");
    if (p && Sq(u, p)) r.context.beforeContentFocusGuardRef.current?.focus();else {
      FZn.flushSync(() => {
        r.setOpen(!1, Yi(fr.focusOut, u.nativeEvent, u.currentTarget));
      });
      let m = rRr(r.context.triggerFocusTargetRef.current || e.current);
      for (; m !== null && Fa(p, m);) {
        const b = m;
        if (m = GLe(m), m === b) break;
      }
      m?.focus();
    }
  }
  return i(l, "handleFocusTargetFocus"), {
    preFocusGuardRef: a,
    handlePreFocusGuardFocus: s,
    handleFocusTargetFocus: l
  };
}
i(Cjr, "useTriggerFocusGuards"), Xm(), tc(), Gp(), Ol();
function Sjr(r) {
  const {
      enabled: e = !0,
      mouseDownAction: a,
      open: s
    } = r,
    l = OZn.useRef(!1);
  return OZn.useMemo(() => e ? {
    onMouseDown: i(u => {
      (a === "open" && !s || a === "close" && s) && (l.current = !0, wc(u.currentTarget).addEventListener("click", () => {
        l.current = !1;
      }, {
        once: !0
      }));
    }, "onMouseDown"),
    onClick: i(u => {
      l.current && (l.current = !1, u.preventBaseUIHandler());
    }, "onClick")
  } : yl, [e, a, s]);
}
i(Sjr, "useMixedToggleClickHandler"), X_();
var Ejr = ILe(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      disabled: p = !1,
      nativeButton: m = !0,
      id: b,
      openOnHover: g,
      delay: _ = 100,
      closeDelay: k = 0,
      handle: x,
      payload: C,
      ...E
    } = e,
    A = Cw(!0),
    I = rDe(x) ?? A?.store;
  if (!I) throw new Error("Base UI: <Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle.");
  const R = um(b),
    M = I.useState("isTriggerActive", R),
    P = I.useState("floatingRootContext"),
    j = I.useState("isOpenedByTrigger", R),
    L = I.useState("triggerPopupId", R),
    z = cC.useRef(null),
    B = Tjr(),
    F = Gme(!0),
    q = VP(),
    H = cC.useMemo(() => q ?? new sHt(), [q]),
    Z = VLe(H),
    V = HP(),
    {
      registerTrigger: K,
      isMountedByThisTrigger: X
    } = JLe(R, z, I, {
      payload: C,
      closeDelay: k,
      parent: B,
      floatingTreeRoot: H,
      floatingNodeId: Z,
      floatingParentNodeId: V,
      keyboardEventRelay: F?.relayKeyboardEvent
    }),
    J = B.type === "menubar",
    te = I.useState("disabled"),
    ne = p || te || J && B.context.disabled,
    {
      getButtonProps: ie,
      buttonRef: W
    } = v0({
      disabled: ne,
      native: m
    });
  cC.useEffect(() => {
    !j && B.type === void 0 && (I.context.allowMouseUpTriggerRef.current = !1);
  }, [I, j, B.type]);
  const oe = cC.useRef(null),
    le = ef(),
    Q = Hr(Ve => {
      if (!oe.current) return;
      le.clear(), I.context.allowMouseUpTriggerRef.current = !1;
      const Ie = Ve.target;
      Fa(oe.current, Ie) || Fa(I.select("positionerElement"), Ie) || Ie === oe.current || Ie != null && HVt(Ie) === I.select("rootId") || NDe(Ve, oe.current) || H.events.emit("close", {
        domEvent: Ve,
        reason: fr.cancelOpen
      });
    });
  cC.useEffect(() => {
    j && I.select("lastOpenChangeReason") === fr.triggerHover && wc(oe.current).addEventListener("mouseup", Q, {
      once: !0
    });
  }, [j, Q, I]);
  const ce = J && B.context.hasSubmenuOpen,
    pe = $be(P, {
      enabled: (g ?? ce) && !ne && (!J || ce && !X),
      handleClose: jbe({
        blockPointerEvents: !J
      }),
      mouseOnly: !0,
      move: !1,
      restMs: B.type === void 0 ? _ : void 0,
      delay: {
        close: k
      },
      triggerElementRef: z,
      externalTree: H,
      isActiveTrigger: M,
      isClosing: i(() => I.select("transitionStatus") === "ending", "isClosing")
    }),
    ye = Ajr(j, I.select("lastOpenChangeReason")),
    ue = FQ(P, {
      enabled: !ne,
      event: j && J ? "click" : "mousedown",
      toggle: !0,
      ignoreMouse: !1,
      stickIfOpen: B.type === void 0 ? ye : !1
    }),
    ge = iDe(P, {
      enabled: !ne && ce
    }),
    we = Sjr({
      open: j,
      enabled: J,
      mouseDownAction: "open"
    }),
    Ce = cC.useMemo(() => Xh(ge.reference, ue.reference), [ge.reference, ue.reference]),
    Ae = I.useState("triggerProps", X),
    {
      preFocusGuardRef: Se,
      handlePreFocusGuardFocus: je,
      handleFocusTargetFocus: He
    } = Cjr(I, z),
    Ue = {
      disabled: ne,
      open: j
    },
    et = [oe, a, W, K, z],
    ut = [Ce, pe ?? yl, Ae, {
      "aria-haspopup": "menu",
      "aria-controls": L,
      id: R,
      onMouseDown: i(Ve => {
        if (I.select("open")) return;
        le.start(200, () => {
          I.context.allowMouseUpTriggerRef.current = !0;
        }), wc(Ve.currentTarget).addEventListener("mouseup", Q, {
          once: !0
        });
      }, "onMouseDown")
    }, J ? {
      role: "menuitem"
    } : {}, we, E, ie],
    nt = Ui("button", e, {
      enabled: !J,
      stateAttributesMapping: jLe,
      state: Ue,
      ref: et,
      props: ut
    });
  return J ? Npe(zIe, {
    tag: "button",
    render: s,
    className: l,
    style: u,
    state: Ue,
    refs: et,
    props: ut,
    stateAttributesMapping: jLe
  }) : j ? Rgi(cC.Fragment, {
    children: [Npe(Cq, {
      ref: Se,
      onFocus: je
    }, `${R}-pre-focus-guard`), Npe(cC.Fragment, {
      children: nt
    }, R), Npe(Cq, {
      ref: I.context.triggerFocusTargetRef,
      onFocus: He
    }, `${R}-post-focus-guard`)]
  }) : Npe(cC.Fragment, {
    children: nt
  }, R);
}, "MenuTrigger"));
Ejr.displayName = "MenuTrigger";
function Ajr(r, e) {
  const a = ef(),
    [s, l] = cC.useState(!1);
  return Lr(() => {
    r && e === fr.triggerHover ? (l(!0), a.start(w8i, () => {
      l(!1);
    })) : r || (a.clear(), l(!1));
  }, [r, e, a]), s;
}
i(Ajr, "useStickIfOpen");
function Tjr() {
  const r = zVt(!0);
  return cC.useMemo(() => r ? {
    type: "menubar",
    context: r
  } : {
    type: void 0
  }, [r]);
}
i(Tjr, "useMenuParent"), Gi();
var $jr = Mgi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      children: p,
      ...m
    } = e,
    {
      store: b
    } = Cw(),
    {
      side: g
    } = j$(),
    _ = b.useState("instantType"),
    {
      children: k,
      state: x
    } = fDe({
      store: b,
      side: g,
      children: p
    }),
    C = {
      activationDirection: x.activationDirection,
      transitioning: x.transitioning,
      instant: _
    };
  return Ui("div", e, {
    state: C,
    ref: a,
    props: [m, {
      children: k
    }],
    stateAttributesMapping: JHt
  });
}, "MenuViewport"));
$jr.displayName = "MenuViewport", Gi();
var Ijr = Pgi.forwardRef(i(function (e, a) {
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
      role: "separator",
      "aria-orientation": u
    }, m]
  });
}, "SeparatorComponent"));
Ijr.displayName = "Separator", ftr(), zY(), Ol(), yc(), Co(), Xm(), zS(), Gi(), tc();
var jEi = {
    "aria-expanded": void 0
  },
  Njr = Rpe.forwardRef(i(function (e, a) {
    const {
        render: s,
        className: l,
        style: u,
        label: p,
        id: m,
        nativeButton: b = !1,
        openOnHover: g = !0,
        delay: _ = 100,
        closeDelay: k = 0,
        disabled: x = !1,
        ...C
      } = e,
      E = GVt();
    if (!E?.parentMenu) throw new Error("Base UI: <Menu.SubmenuTrigger> must be placed in <Menu.SubmenuRoot>.");
    const A = vC({
        guess: !0,
        label: p
      }),
      $ = j$(),
      {
        store: I
      } = Cw(),
      R = um(m),
      M = I.useState("open"),
      P = I.useState("floatingRootContext"),
      j = I.useState("floatingTreeRoot"),
      L = I.useState("triggerPopupId", R),
      z = EHt(R, I),
      B = Hr(Ce => {
        z(Ce), Ce !== null && I.select("open") && I.select("activeTriggerId") == null && I.update({
          activeTriggerId: R ?? null,
          activeTriggerElement: Ce,
          closeDelay: k
        });
      }),
      F = Rpe.useRef(null),
      q = Rpe.useCallback(Ce => {
        F.current = Ce, I.set("activeTriggerElement", Ce);
      }, [I]);
    Lr(() => (B(F.current), () => B(null)), [B, R, I]), I.useSyncedValue("closeDelay", k);
    const H = E.parentMenu,
      Z = I.useState("disabled"),
      V = H.useState("disabled"),
      K = x || Z || V;
    Rpe.useEffect(() => {
      const Ce = F.current;
      if (Ce && kDe(Ce) && !K) {
        const Ae = MS.captureOwnerStack?.() || "";
        s$t(`A disabled element was detected on <Menu.SubmenuTrigger>. To properly disable the trigger, use the \`disabled\` prop on the component instead of setting it on the rendered element.${Ae}`);
      }
    });
    const X = H.useState("itemProps"),
      J = H.useState("isActive", A.index),
      te = Rpe.useMemo(() => ({
        type: "submenu-trigger",
        setActive() {
          H.select("highlightItemOnHover") && H.set("activeIndex", A.index);
        }
      }), [H, A.index]),
      {
        getItemProps: ne,
        itemRef: ie
      } = Vbe({
        closeOnClick: !1,
        disabled: K,
        highlighted: J,
        id: R,
        store: I,
        typingRef: H.context.typingRef,
        nativeButton: b,
        itemMetadata: te,
        nodeId: $?.context.nodeId
      }),
      W = I.useState("hoverEnabled"),
      oe = $be(P, {
        enabled: W && g && !K,
        handleClose: jbe({
          blockPointerEvents: !0
        }),
        mouseOnly: !0,
        move: !0,
        restMs: _,
        delay: {
          open: _,
          close: k
        },
        shouldOpen: _ > 0 ? () => H.select("allowMouseEnter") : void 0,
        triggerElementRef: F,
        externalTree: j,
        isClosing: i(() => I.select("transitionStatus") === "ending", "isClosing"),
        guardStaleOpen: !0
      }),
      Q = FQ(P, {
        enabled: !K,
        event: "mousedown",
        toggle: !g,
        ignoreMouse: g,
        stickIfOpen: !1
      }).reference ?? yl,
      ce = I.useState("triggerProps", !0);
    delete ce.id;
    const de = {
        disabled: K,
        highlighted: J,
        open: M
      },
      pe = I.useState("openMethod"),
      ue = I.useState("lastOpenChangeReason") === fr.listNavigation || pe === "keyboard",
      ge = M && ue && tf.screenReader.voiceOver;
    return Ui("div", e, {
      state: de,
      stateAttributesMapping: hbe,
      props: [Q, oe, ce, X, ge ? jEi : void 0, {
        "aria-controls": L,
        tabIndex: M || J ? 0 : -1,
        onBlur() {
          J && H.set("activeIndex", null);
        }
      }, C, ne],
      ref: [a, A.ref, ie, B, q]
    });
  }, "MenuSubmenuTrigger"));
Njr.displayName = "MenuSubmenuTrigger";
var Rjr = class extends _Ht {
  constructor() {
    super(_jr(), "Menu");
  }
  open(e) {
    this.openByTrigger(e);
  }
  close() {
    this.closePopup();
  }
  get isOpen() {
    return this.attachedStore?.select("open") ?? !1;
  }
};
i(Rjr, "MenuHandle");
var Mjr = Rjr;
function Pjr() {
  return new Mjr();
}
i(Pjr, "createMenuHandle"), zo();
function VVt(r) {
  const e = r?.target;
  if (e == null || typeof e != "object" || !("ownerDocument" in e)) return null;
  const a = e.ownerDocument;
  return a != null && typeof a == "object" && "hasFocus" in a ? a : null;
}
i(VVt, "eventTargetOwnerDocument");