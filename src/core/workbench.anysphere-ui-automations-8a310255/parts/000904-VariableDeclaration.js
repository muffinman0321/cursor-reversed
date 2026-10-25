var RDi = {
    ...p8,
    ...lv
  },
  Eri = wvi.forwardRef(i(function (e, a) {
    const {
        render: s,
        className: l,
        style: u,
        ...p
      } = e,
      m = dv(),
      b = m.useState("open"),
      g = m.useState("mounted"),
      _ = m.useState("transitionStatus");
    return Ui("div", e, {
      state: {
        open: b,
        transitionStatus: _
      },
      ref: a,
      props: [{
        role: "presentation",
        hidden: !g,
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      }, p],
      stateAttributesMapping: RDi
    });
  }, "SelectBackdrop"));
Eri.displayName = "SelectBackdrop", Co(), yc();
var frn = qYn.createContext(void 0);
frn.displayName = "SelectPositionerContext";
function L0e() {
  const r = qYn.useContext(frn);
  if (!r) throw new Error("Base UI: SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>.");
  return r;
}
i(L0e, "useSelectPositionerContext");
function D0e(r, e) {
  r && Object.assign(r.style, e);
}
i(D0e, "clearStyles");
var Ari = {
  position: "relative",
  maxHeight: "100%",
  overflowX: "hidden",
  overflowY: "auto"
};
Hc(), tc();
var MDi = {
    position: "fixed"
  },
  Tri = iB.forwardRef(i(function (e, a) {
    const {
        anchor: s,
        className: l,
        render: u,
        positionMethod: p,
        side: m,
        align: b,
        sideOffset: g,
        alignOffset: _,
        collisionBoundary: k = "clipping-ancestors",
        collisionPadding: x,
        arrowPadding: C,
        sticky: E,
        disableAnchorTracking: A,
        alignItemWithTrigger: $ = !0,
        collisionAvoidance: I = nHt,
        style: R,
        ...M
      } = e,
      P = dv(),
      j = mrn(),
      L = P.useState("open"),
      z = P.useState("mounted"),
      B = P.useState("modal"),
      F = P.useState("value"),
      q = P.useState("openMethod"),
      H = P.useState("positionerElement"),
      Z = P.useState("triggerElement"),
      V = P.useState("isItemEqualToValue"),
      K = P.useState("transitionStatus"),
      X = iB.useRef(null),
      J = iB.useRef(null),
      [te, ne] = iB.useState($),
      ie = z && te && q !== "touch";
    !z && te !== $ && ne($), iB.useImperativeHandle(P.context.alignItemWithTriggerActiveRef, () => ie), TDe((ie || B) && L, q === "touch", H, Z);
    const W = BQ({
        anchor: s,
        floatingRootContext: j,
        positionMethod: p,
        mounted: z,
        side: m,
        sideOffset: g,
        align: b,
        alignOffset: _,
        arrowPadding: C,
        collisionBoundary: k,
        collisionPadding: x,
        sticky: E,
        disableAnchorTracking: A ?? ie,
        collisionAvoidance: I,
        keepMounted: !0
      }),
      oe = ie ? "none" : W.side,
      le = ie ? MDi : W.positionerStyles,
      Q = {
        open: L,
        side: oe,
        align: W.align,
        anchorHidden: W.anchorHidden
      };
    Lr(() => {
      P.set("popupSide", W.side);
    }, [P, W.side]);
    const ce = P.useStateSetter("positionerElement"),
      de = qQ(e, Q, {
        styles: le,
        transitionStatus: K,
        props: M,
        refs: [a, ce],
        hidden: !z,
        inert: !L
      }),
      pe = iB.useRef(0),
      ye = Hr(ge => {
        if (P.context.valuesRef.current.length === 0) return;
        const we = pe.current;
        pe.current = ge.size;
        const Ce = Yi(fr.none);
        if (we !== 0 && !P.state.multiple && F !== null && uj(P.context.valuesRef.current, F, V) === -1) {
          const Se = P.context.initialValueRef.current,
            He = Se != null && uj(P.context.valuesRef.current, Se, V) !== -1 ? Se : null;
          P.context.setValue(He, Ce), He === null && (P.set("selectedIndex", null), P.context.selectedItemTextRef.current = null);
        }
        if (we !== 0 && P.state.multiple && Array.isArray(F)) {
          const Ae = F.filter(Se => uj(P.context.valuesRef.current, Se, V) !== -1);
          Ae.length !== F.length && (P.context.setValue(Ae, Ce), Ae.length === 0 && (P.set("selectedIndex", null), P.context.selectedItemTextRef.current = null));
        }
        if (L && ie) {
          P.update({
            scrollUpArrowVisible: !1,
            scrollDownArrowVisible: !1
          });
          const Ae = {
            height: ""
          };
          D0e(H, Ae), D0e(P.context.popupRef.current, Ae);
        }
      }),
      ue = iB.useMemo(() => ({
        ...W,
        side: oe,
        alignItemWithTriggerActive: ie,
        setControlledAlignItemWithTrigger: ne,
        scrollUpArrowRef: X,
        scrollDownArrowRef: J
      }), [W, oe, ie, ne]);
    return UYn(Nq, {
      elementsRef: P.context.listRef,
      labelsRef: P.context.labelsRef,
      onMapChange: ye,
      children: _vi(frn.Provider, {
        value: ue,
        children: [z && B && UYn(ADe, {
          inert: UQ(!L),
          cutout: Z
        }), de]
      })
    });
  }, "SelectPositioner"));
Tri.displayName = "SelectPositioner", FS(), yc(), Gp(), Co();
var Fze = "base-ui-disable-scrollbar",
  Oze = {
    className: Fze,
    getElement(r) {
      return vvi("style", {
        nonce: r,
        href: Fze,
        precedence: "base-ui:low",
        children: `.${Fze}{scrollbar-width:none}.${Fze}::-webkit-scrollbar{display:none}`
      });
    }
  };
Oze.getElement.displayName = "styleDisableScrollbar.getElement", Gi(), Hc(), tc(), tP();
var $ri = "--transform-origin",
  PDi = {
    ...p8,
    ...lv
  },
  Iri = aB.forwardRef(i(function (e, a) {
    const {
        render: s,
        className: l,
        style: u,
        finalFocus: p,
        ...m
      } = e,
      b = dv(),
      {
        multiple: g,
        readOnly: _,
        highlightItemOnHover: k
      } = P0e(),
      x = mrn(),
      {
        side: C,
        align: E,
        alignItemWithTriggerActive: A,
        isPositioned: $,
        setControlledAlignItemWithTrigger: I
      } = L0e(),
      R = jVt(!0) != null,
      M = Bd(),
      {
        nonce: P,
        disableStyleElements: j
      } = mVt(),
      L = b.useState("id"),
      z = b.useState("open"),
      B = b.useState("openMethod"),
      F = b.useState("mounted"),
      q = b.useState("popupProps"),
      H = b.useState("transitionStatus"),
      Z = b.useState("triggerElement"),
      V = b.useState("positionerElement"),
      K = b.useState("listElement"),
      X = aB.useRef(!1),
      J = aB.useRef(!1),
      te = aB.useRef({}),
      ne = N$(),
      ie = Hr(Q => {
        if (!V || !b.context.popupRef.current || !J.current) return;
        const ce = V.style.top === "0px",
          de = V.style.bottom === "0px";
        if (X.current || !A || !ce && !de) {
          b.context.handleScrollArrowVisibility(Q);
          return;
        }
        const pe = grn(V),
          ye = Vee(V.getBoundingClientRect().height, "y", pe),
          ue = wc(V),
          ge = nd(V),
          we = ge.getComputedStyle(V),
          Ce = parseFloat(we.marginTop),
          Ae = parseFloat(we.marginBottom),
          Se = hrn(ge.getComputedStyle(b.context.popupRef.current)),
          je = Math.min(ue.documentElement.clientHeight - Ce - Ae, Se),
          He = Q.scrollTop,
          Ue = F0e(Q);
        let et = null;
        const ut = i(De => {
            V.style.height = `${De}px`;
          }, "setHeight"),
          nt = ce ? Ue - He : He,
          Ve = Math.min(ye + nt, je);
        if (nt <= YC) {
          const De = JP(nt, 0, je - ye);
          De > 0 && ut(ye + De), Q.scrollTop = ce ? Ue : 0, je - (ye + De) <= YC && (X.current = !0), b.context.handleScrollArrowVisibility(Q);
          return;
        }
        if (je - Ve > YC) et = ce ? 1 / 0 : 0;else if (de && He < Ue) {
          const De = ye + nt - je;
          et = He - (nt - De);
        }
        const Ie = Math.ceil(Ve);
        if (Ie !== 0 && ut(Ie), et != null) {
          const De = JP(et, 0, F0e(Q));
          Math.abs(Q.scrollTop - De) > YC && (Q.scrollTop = De);
        }
        Ie >= je - YC && (X.current = !0), b.context.handleScrollArrowVisibility(Q);
      });
    aB.useImperativeHandle(b.context.scrollHandlerRef, () => ie, [ie]), jb({
      open: z,
      ref: b.context.popupRef,
      onComplete() {
        z && b.context.onOpenChangeComplete(!0);
      }
    });
    const W = {
      open: z,
      transitionStatus: H,
      side: C,
      align: E
    };
    Lr(() => {
      !V || !b.context.popupRef.current || Object.keys(te.current).length || (te.current = {
        top: V.style.top || "0",
        left: V.style.left || "0",
        right: V.style.right,
        height: V.style.height,
        bottom: V.style.bottom,
        minHeight: V.style.minHeight,
        maxHeight: V.style.maxHeight,
        marginTop: V.style.marginTop,
        marginBottom: V.style.marginBottom
      });
    }, [b, V]), Lr(() => {
      z || A || (J.current = !1, X.current = !1, D0e(V, te.current));
    }, [z, A, V]), Lr(() => {
      const Q = b.context.popupRef.current;
      if (!z || !Z || !V || !Q || A && !$ || b.state.transitionStatus === "ending") return;
      if (J.current = !0, Q.style.removeProperty($ri), !A) {
        ne.request(() => b.context.handleScrollArrowVisibility(K || Q));
        return;
      }
      const ce = Rri(Q);
      try {
        let de = b.context.selectedItemTextRef.current;
        de?.isConnected || (de = !b.select("hasSelectedValue") && b.context.firstItemTextRef.current?.isConnected ? b.context.firstItemTextRef.current : null);
        const pe = b.context.valueRef.current,
          ye = nd(V),
          ue = ye.getComputedStyle(V),
          ge = ye.getComputedStyle(Q),
          we = wc(Z),
          Ce = grn(Z),
          Ae = O0e(Z.getBoundingClientRect(), Ce),
          Se = O0e(V.getBoundingClientRect(), Ce),
          je = Ae.height,
          He = K || Q,
          Ue = He.scrollHeight,
          et = parseFloat(ge.borderBottomWidth),
          ut = parseFloat(ue.marginTop) || 10,
          nt = parseFloat(ue.marginBottom) || 10,
          Ve = parseFloat(ue.minHeight) || 100,
          Ie = hrn(ge),
          De = 5,
          Ze = 5,
          Ge = 20,
          at = we.documentElement.clientHeight - ut - nt,
          Me = we.documentElement.clientWidth,
          We = at - Ae.bottom + je;
        let re,
          Je = M === "rtl" ? Ae.right - Se.width : Ae.left,
          rt = 0;
        if (de && pe) {
          const bn = O0e(pe.getBoundingClientRect(), Ce);
          re = O0e(de.getBoundingClientRect(), Ce), Je = Se.left + (M === "rtl" ? bn.right - re.right : bn.left - re.left);
          const St = bn.top - Ae.top + bn.height / 2;
          rt = re.top - Se.top + re.height / 2 - St;
        }
        const lt = We + rt + nt + et;
        let Fe = Math.min(at, lt);
        const ze = at - ut - nt,
          Re = lt - Fe,
          vt = Me - Ze;
        V.style.left = `${JP(Je, De, vt - Se.width)}px`, V.style.height = `${Fe}px`, V.style.maxHeight = "none", V.style.marginTop = `${ut}px`, V.style.marginBottom = `${nt}px`, Q.style.height = "100%";
        const Rt = F0e(He),
          ht = Re >= Rt - YC;
        ht && (Fe = Math.min(at, Se.height) - (Re - Rt));
        const wt = Ae.top < Ge || Ae.bottom > at - Ge || Math.ceil(Fe) + YC < Math.min(Ue, Ve),
          dn = (ye.visualViewport?.scale ?? 1) !== 1 && tf.engine.webkit;
        if (wt || dn) {
          D0e(V, te.current), I(!1);
          return;
        }
        const Vt = Math.max(Ve, Fe);
        if (ht) {
          const bn = Math.max(0, at - lt);
          V.style.top = Se.height >= ze ? "0" : `${bn}px`, V.style.height = `${Fe}px`, He.scrollTop = F0e(He);
        } else V.style.bottom = "0", He.scrollTop = Re;
        if (re) {
          const bn = Se.top,
            St = Se.height,
            qt = re.top + re.height / 2,
            fn = JP(St > 0 ? (qt - bn) / St * 100 : 50, 0, 100);
          Q.style.setProperty($ri, `50% ${fn}%`);
        }
        (Vt === at || Fe >= Ie) && (X.current = !0), b.context.handleScrollArrowVisibility(He), k && b.state.selectedIndex === null && b.state.activeIndex === null && b.context.listRef.current[0] != null && b.set("activeIndex", 0);
      } finally {
        ce();
      }
    }, [b, z, V, Z, A, I, ne, K, k, M, $]), aB.useEffect(() => {
      if (!A || !V || !z) return;
      const Q = nd(V);
      function ce(de) {
        b.context.setOpen(!1, Yi(fr.windowResize, de));
      }
      return i(ce, "handleResize"), Vc(Q, "resize", ce);
    }, [b, A, V, z]);
    const oe = {
        ...(K ? {
          role: "presentation"
        } : {
          role: "listbox",
          "aria-multiselectable": g || void 0,
          "aria-readonly": _ || void 0,
          id: `${L}-list`
        }),
        onKeyDown(Q) {
          R && kVt.has(Q.key) && Q.stopPropagation();
        },
        onScroll(Q) {
          K || ie(Q.currentTarget);
        },
        ...(A && {
          style: K ? {
            height: "100%"
          } : Ari
        }),
        className: !K && A ? Oze.className : void 0
      },
      le = Ui("div", e, {
        ref: [a, b.context.popupRef],
        state: W,
        stateAttributesMapping: PDi,
        props: [q, oe, Tq(H), m]
      });
    return xvi(aB.Fragment, {
      children: [!j && Oze.getElement(P), kvi(KLe, {
        context: x,
        modal: !1,
        disabled: !F,
        openInteractionType: B,
        returnFocus: p,
        restoreFocus: !0,
        children: le
      })]
    });
  }, "SelectPopup"));
Iri.displayName = "SelectPopup";
function hrn(r) {
  const e = r.maxHeight;
  return e.endsWith("px") && parseFloat(e) || 1 / 0;
}
i(hrn, "getMaxPopupHeight");
function F0e(r) {
  return Dze(r.scrollHeight, r.clientHeight);
}
i(F0e, "getMaxScrollTop");
function grn(r) {
  return b$t.getScale(r);
}
i(grn, "getScale");
function Vee(r, e, a) {
  return r / a[e];
}
i(Vee, "normalizeSize");
function O0e(r, e) {
  return BY({
    x: Vee(r.x, "x", e),
    y: Vee(r.y, "y", e),
    width: Vee(r.width, "x", e),
    height: Vee(r.height, "y", e)
  });
}
i(O0e, "normalizeRect");
var Nri = [["transform", "none"], ["scale", "1"], ["translate", "0 0"]];
function Rri(r) {
  const {
      style: e
    } = r,
    a = {};
  for (const [s, l] of Nri) a[s] = e.getPropertyValue(s), e.setProperty(s, l, "important");
  return () => {
    for (const [s] of Nri) {
      const l = a[s];
      l ? e.setProperty(s, l) : e.removeProperty(s);
    }
  };
}
i(Rri, "unsetTransformStyles"), Gi();
var Mri = Cvi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = dv(),
    {
      multiple: b,
      readOnly: g
    } = P0e(),
    {
      alignItemWithTriggerActive: _
    } = L0e(),
    k = m.useState("hasScrollArrows"),
    x = m.useState("openMethod"),
    E = {
      id: `${m.useState("id")}-list`,
      role: "listbox",
      "aria-multiselectable": b || void 0,
      "aria-readonly": g || void 0,
      onScroll($) {
        m.context.scrollHandlerRef.current?.($.currentTarget);
      },
      ...(_ && {
        style: Ari
      }),
      className: k && x !== "touch" ? Oze.className : void 0
    },
    A = m.useStateSetter("listElement");
  return Ui("div", e, {
    ref: [a, A],
    props: [E, p]
  });
}, "SelectList"));
Mri.displayName = "SelectList", Co(), zS(), Gi();
var brn = GYn.createContext(void 0);
brn.displayName = "SelectItemContext";
function zze() {
  const r = GYn.useContext(brn);
  if (!r) throw new Error("Base UI: SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>.");
  return r;
}
i(zze, "useSelectItemContext"), Hc(), tc();
var Pri = oB.memo(oB.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      value: p = null,
      label: m,
      disabled: b = !1,
      nativeButton: g = !1,
      ..._
    } = e,
    k = oB.useRef(null),
    x = vC({
      guess: !0,
      label: m,
      textRef: k
    }),
    C = dv(),
    {
      itemProps: E,
      multiple: A,
      disabled: $,
      readOnly: I
    } = P0e(),
    R = $ || b,
    M = C.useState("isActive", x.index),
    P = C.useState("open"),
    j = C.useState("isSelected", p),
    L = C.useState("isSelectedByFocus", x.index),
    z = C.useState("isItemEqualToValue"),
    B = x.index,
    F = oB.useRef(null);
  Lr(() => {
    const W = C.context.valuesRef.current;
    return W[B] = p, () => {
      delete W[B];
    };
  }, [B, p, C]), Lr(() => {
    const W = C.state.value,
      oe = C.state.selectedIndex;
    let le = oe,
      Q;
    A && Array.isArray(W) ? (le = $Jt(B, p, C.context.valuesRef.current, W, z, oe), Q = le === B, B === oe && !Q && (C.context.selectedItemTextRef.current = null)) : (Q = W !== void 0 && A3(p, W, z), Q && (le = B)), C.set("selectedIndex", le), Q && k.current && (C.context.selectedItemTextRef.current = k.current);
  }, [B, A, z, C, p]);
  const q = oB.useRef("mouse"),
    H = oB.useRef(!1),
    {
      getButtonProps: Z,
      buttonRef: V
    } = v0({
      disabled: R,
      focusableWhenDisabled: !0,
      native: g,
      composite: !0
    }),
    K = {
      disabled: R,
      selected: j,
      highlighted: M
    };
  function X(W) {
    if ($ || I) return;
    const oe = C.state.value;
    if (A) {
      const le = Array.isArray(oe) ? oe : [],
        Q = j ? IJt(le, p, z) : [...le, p];
      C.context.setValue(Q, Yi(fr.itemPress, W));
    } else C.context.setValue(p, Yi(fr.itemPress, W)), C.context.setOpen(!1, Yi(fr.itemPress, W));
  }
  i(X, "commitSelection");
  function J() {
    C.context.selectionRef.current.dragY = 0;
  }
  i(J, "resetDragMovement");
  const te = {
      role: "option",
      "aria-selected": j,
      tabIndex: P && M ? 0 : -1,
      onKeyDown(W) {
        C.set("activeIndex", B), W.key === " " && C.context.typingRef.current && W.preventDefault();
      },
      onClick(W) {
        const oe = q.current !== "touch",
          le = W.nativeEvent.pointerType,
          Q = oe && fbe(W.nativeEvent) && (le !== void 0 || M),
          ce = oe && !Q && !H.current;
        H.current = !1, !(R || ce) && X(W.nativeEvent);
      },
      onPointerEnter(W) {
        q.current = W.pointerType;
      },
      onPointerMove(W) {
        if (W.pointerType === "mouse" && W.buttons === 1) {
          const oe = C.context.selectionRef.current;
          oe.dragY += W.movementY, oe.dragY ** 2 >= 64 && (oe.allowUnselectedMouseUp = !0);
        }
      },
      onPointerDown(W) {
        q.current = W.pointerType, H.current = !0, J();
      },
      onMouseUp() {
        if (J(), R || q.current === "touch" || H.current) return;
        const W = !C.context.selectionRef.current.allowSelectedMouseUp && j,
          oe = !C.context.selectionRef.current.allowUnselectedMouseUp && !j;
        W || oe || (H.current = !0, F.current?.click(), H.current = !1);
      }
    },
    ne = Ui("div", e, {
      ref: [V, a, x.ref, F],
      state: K,
      props: [E, te, _, Z]
    }),
    ie = oB.useMemo(() => ({
      selected: j,
      index: B,
      textRef: k,
      selectedByFocus: L
    }), [j, B, k, L]);
  return Svi(brn.Provider, {
    value: ie,
    children: ne
  });
}, "SelectItem")));
Pri.displayName = "SelectItem", Gi();
var jri = T$e.forwardRef(i(function (e, a) {
  const {
    selected: s
  } = zze();
  return e.keepMounted || s ? Evi(Lri, {
    ...e,
    ref: a
  }) : null;
}, "SelectItemIndicator"));
jri.displayName = "SelectItemIndicator";
var Lri = T$e.memo(T$e.forwardRef((r, e) => {
  const {
      render: a,
      className: s,
      style: l,
      keepMounted: u,
      ...p
    } = r,
    {
      selected: m
    } = zze(),
    b = T$e.useRef(null),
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
Lri.displayName = "Inner", Gi();
var Dri = PAt.memo(PAt.forwardRef(i(function (e, a) {
  const {
      index: s,
      textRef: l,
      selectedByFocus: u
    } = zze(),
    p = dv(),
    {
      render: m,
      className: b,
      style: g,
      ..._
    } = e,
    k = PAt.useCallback(C => {
      C && (s === 0 && (p.context.firstItemTextRef.current = C), u && (p.context.selectedItemTextRef.current = C));
    }, [p, s, u]);
  return Ui("div", e, {
    ref: [k, a, l],
    props: _
  });
}, "SelectItemText")));
Dri.displayName = "SelectItemText", Gi();
var Fri = Avi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = dv(),
    {
      side: b,
      align: g,
      arrowRef: _,
      arrowStyles: k,
      arrowUncentered: x,
      alignItemWithTriggerActive: C
    } = L0e(),
    A = {
      open: m.useState("open"),
      side: b,
      align: g,
      uncentered: x
    },
    $ = Ui("div", e, {
      state: A,
      ref: [_, a],
      props: [{
        style: k,
        "aria-hidden": !0
      }, p],
      stateAttributesMapping: PQ
    });
  return C ? null : $;
}, "SelectArrow"));
Fri.displayName = "SelectArrow", Co(), Gi();
var yrn = $vi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      direction: p,
      keepMounted: m,
      ...b
    } = e,
    g = p === "up",
    _ = dv(),
    {
      side: k,
      scrollDownArrowRef: x,
      scrollUpArrowRef: C
    } = L0e(),
    E = g ? "scrollUpArrowVisible" : "scrollDownArrowVisible",
    A = _.useState(E),
    $ = _.useState("openMethod"),
    I = A && $ !== "touch",
    R = ef(),
    M = g ? C : x,
    {
      mounted: P,
      transitionStatus: j,
      setMounted: L
    } = xw(I);
  Lr(() => (_.context.scrollArrowsMountedCountRef.current += 1, _.set("hasScrollArrows", !0), () => {
    _.context.scrollArrowsMountedCountRef.current = Math.max(0, _.context.scrollArrowsMountedCountRef.current - 1), _.context.scrollArrowsMountedCountRef.current === 0 && _.set("hasScrollArrows", !1);
  }), [_]), jb({
    open: I,
    ref: M,
    onComplete() {
      I || L(!1);
    }
  });
  const F = Ui("div", e, {
    ref: [a, M],
    state: {
      direction: p,
      visible: I,
      side: k,
      transitionStatus: j
    },
    props: [{
      "aria-hidden": !0,
      children: g ? "\u25B2" : "\u25BC",
      style: {
        position: "absolute"
      },
      onMouseMove(H) {
        if (H.movementX === 0 && H.movementY === 0 || R.isStarted()) return;
        _.set("activeIndex", null);
        function Z() {
          const V = _.state.listElement ?? _.context.popupRef.current;
          if (!V) return;
          _.set("activeIndex", null), _.context.handleScrollArrowVisibility(V);
          const K = Dze(V.scrollHeight, V.clientHeight),
            X = j0e(V.scrollTop, K),
            J = X === (g ? 0 : K),
            te = _.context.listRef.current;
          if (X !== V.scrollTop && (V.scrollTop = X), J) {
            R.clear();
            return;
          }
          if (te.length > 0) {
            const ne = M.current?.offsetHeight || 0;
            V.scrollTop = Ori(te, g, X, V.clientHeight, ne, K);
          }
          R.start(40, Z);
        }
        i(Z, "scrollNextItem"), R.start(40, Z);
      },
      onMouseLeave() {
        R.clear();
      }
    }, b],
    stateAttributesMapping: lv
  });
  return P || m ? F : null;
}, "SelectScrollArrow"));
yrn.displayName = "SelectScrollArrow";
function Ori(r, e, a, s, l, u) {
  if (e) {
    let _ = 0;
    const k = a + l - YC;
    for (let E = 0; E < r.length; E += 1) {
      const A = r[E];
      if (A && A.offsetTop >= k) {
        _ = E;
        break;
      }
    }
    const x = Math.max(0, _ - 1),
      C = r[x];
    return x < _ && C ? j0e(C.offsetTop - l, u) : 0;
  }
  let p = r.length - 1;
  const m = a + s - l + YC;
  for (let _ = 0; _ < r.length; _ += 1) {
    const k = r[_];
    if (k && k.offsetTop + k.offsetHeight > m) {
      p = Math.max(0, _ - 1);
      break;
    }
  }
  const b = Math.min(r.length - 1, p + 1),
    g = r[b];
  return b > p && g ? j0e(g.offsetTop + g.offsetHeight - s + l, u) : u;
}
i(Ori, "getTargetScrollTop");
var zri = Tvi.forwardRef(i(function (e, a) {
  return Ivi(yrn, {
    ...e,
    ref: a,
    direction: "down"
  });
}, "SelectScrollDownArrow"));
zri.displayName = "SelectScrollDownArrow";
var Bri = Nvi.forwardRef(i(function (e, a) {
  return Rvi(yrn, {
    ...e,
    ref: a,
    direction: "up"
  });
}, "SelectScrollUpArrow"));
Bri.displayName = "SelectScrollUpArrow";
var wrn = WYn.createContext(void 0);
wrn.displayName = "SelectGroupContext";
function qri() {
  const r = WYn.useContext(wrn);
  if (r === void 0) throw new Error("Base UI: SelectGroupContext is missing. SelectGroup parts must be placed within <Select.Group>.");
  return r;
}
i(qri, "useSelectGroupContext"), Gi();
var Uri = jAt.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    [m, b] = jAt.useState(),
    g = jAt.useMemo(() => ({
      labelId: m,
      setLabelId: b
    }), [m, b]),
    _ = Ui("div", e, {
      ref: a,
      props: [{
        role: "group",
        "aria-labelledby": m
      }, p]
    });
  return Mvi(wrn.Provider, {
    value: g,
    children: _
  });
}, "SelectGroup"));
Uri.displayName = "SelectGroup", Co(), Xm(), Gi();
var Gri = Pvi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      id: p,
      ...m
    } = e,
    {
      setLabelId: b
    } = qri(),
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
}, "SelectGroupLabel"));
Gri.displayName = "SelectGroupLabel";
var jDi = iQt;
zo(), g1();
var pv = {
    popup: {
      k7Eaqz: "ui-1i9suas",
      ks0D6T: "ui-13kvn80",
      kskxy: "ui-2pj5ht",
      $$css: !0
    },
    popupWidth: i(r => [{
      kzqmXN: r != null ? "ui-5lhr3w" : r,
      ks0D6T: r != null ? "ui-f68679" : r,
      $$css: !0
    }, {
      "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(r),
      "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(r)
    }], "popupWidth"),
    popupDefaultWidth: {
      kzqmXN: "ui-ezivpi",
      k7Eaqz: "ui-lopysa",
      $$css: !0
    },
    list: {
      kOIVth: "ui-ihas45",
      kLKAdn: "ui-9g4tyx",
      kwRFfy: "ui-yri2b",
      kGO01o: "ui-x776sp",
      kZCmMZ: "ui-1c1uobl",
      $$css: !0
    },
    row: {
      kAzted: "ui-14dnd5q ui-12uk8lx",
      kLKAdn: "ui-p90ga9 ui-17apzky",
      kwRFfy: "ui-mk9vl6",
      kGO01o: "ui-1ep5yuf ui-zkc5ih",
      kZCmMZ: "ui-vtdk6d",
      $$css: !0
    },
    rowText: {
      kUk6DE: "ui-98rzlu",
      k7Eaqz: "ui-euugli",
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1vjfegm",
      $$css: !0
    },
    rowLabel: {
      k1xSpc: "ui-1lliihq",
      kzQI83: "ui-1iyjqo2",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-dl72j9",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      kVQacm: "ui-b3r6kr",
      kg5iWk: "ui-lyipyv",
      khDVqt: "ui-uxw1ft",
      $$css: !0
    },
    itemTextWithMeta: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-1q0g3np",
      kGNEyG: "ui-1pha0wt",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      $$css: !0
    },
    rowTextWithDescription: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kGNEyG: "ui-1cy8zhl",
      kOIVth: "ui-137clkk",
      $$css: !0
    },
    rowDescription: {
      k1xSpc: "ui-1lliihq",
      ks0D6T: "ui-193iq5w",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      khDVqt: "ui-uxw1ft",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    },
    rowMeta: {
      keTefX: "ui-1uokl23",
      $$css: !0
    },
    rowSection: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kmuXW: "ui-2lah0s",
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1vjfegm",
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    },
    rowSectionLeading: {
      k71WvV: "ui-17adnql",
      $$css: !0
    },
    rowSectionEnd: {
      kOIVth: "ui-1jcujwu",
      $$css: !0
    }
  },
  LDi = [bDe, cZt, pv.popup],
  DDi = {
    sm: null,
    md: eEi
  },
  FDi = pv.popupWidth,
  ODi = pv.popupDefaultWidth,
  zDi = [WEi, pv.list],
  BDi = [HEi, VEi, pv.row, xLr, hw.root],
  qDi = pv.rowText,
  UDi = pv.rowLabel,
  GDi = pv.itemTextWithMeta,
  WDi = pv.rowTextWithDescription,
  HDi = pv.rowDescription,
  VDi = pv.rowMeta,
  _rn = pv.rowSection,
  ZDi = pv.rowSectionLeading,
  Wri = lZt,
  KDi = pv.rowSectionEnd,
  vrn = uZt;
g1(), td(), Aa(), s3(), K_();
var Hri = "lg",
  Vri = "outline";
C$t(), zo(), MTt(), DIe(), E$t(), PTt(), DTt(), g1(), td(), Aa();
var XDi = {
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  },
  j8 = {
    base: {
      kysU6D: "ui-jyslct",
      keoZOQ: "ui-dj266r",
      k71WvV: "ui-14z9mp",
      k1K539: "ui-at24cr",
      keTefX: "ui-1lziwak",
      k63SB2: "ui-1pd3egz",
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-1q0g3np",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-11twubx",
      $$css: !0
    },
    sizeLg: {
      kLKAdn: "ui-f6zju3",
      kwRFfy: "ui-1msowdo",
      kGO01o: "ui-cnij5n",
      kZCmMZ: "ui-1uxnm1j",
      $$css: !0
    },
    sizeMd: {
      kLKAdn: "ui-493x5y",
      kwRFfy: "ui-1tlft3r",
      kGO01o: "ui-b6dno7",
      kZCmMZ: "ui-v853mj",
      $$css: !0
    },
    shapeRounded: {
      kaIpWk: "ui-1043rbw",
      $$css: !0
    },
    shapePill: {
      kaIpWk: "ui-1i4c3av",
      $$css: !0
    },
    frameContentLg: {
      keoZOQ: "ui-1m79sar",
      k1K539: "ui-1w4rq16",
      keTefX: "ui-1t34h19",
      k71WvV: "ui-u45m27",
      $$css: !0
    },
    frameContentMd: {
      keoZOQ: "ui-lvyip8",
      k1K539: "ui-b4cpfm",
      keTefX: "ui-1hk7dha",
      k71WvV: "ui-yy14hb",
      $$css: !0
    },
    frameContentHugFalseLg: {
      kzqmXN: "ui-lai49p",
      $$css: !0
    },
    frameContentHugFalseMd: {
      kzqmXN: "ui-u0r5jw",
      $$css: !0
    },
    hugFalse: {
      kzqmXN: "ui-h8yej3",
      kjj79g: "ui-13a6bvl",
      $$css: !0
    }
  },
  Zri = {
    base: {
      kUk6DE: "ui-98rzlu",
      k7Eaqz: "ui-euugli",
      k9WMMc: "ui-1yc453h",
      kMwMTN: "ui-15rks2t",
      $$css: !0
    },
    placeholder: {
      kMwMTN: "ui-4b2ntj ui-1s8h5yg",
      $$css: !0
    }
  },
  YDi = "sm",
  JDi = {
    md: j8.sizeMd,
    lg: j8.sizeLg
  },
  QDi = {
    md: j8.frameContentMd,
    lg: j8.frameContentLg
  },
  eFi = {
    md: j8.frameContentHugFalseMd,
    lg: j8.frameContentHugFalseLg
  };
function Kri(r) {
  const e = Fvi(55);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P, j;
  e[0] !== r ? ({
    children: a,
    variant: E,
    frame: A,
    shape: $,
    size: I,
    hug: R,
    className: s,
    style: C,
    rootStyle: x,
    labelStyle: p,
    disabled: M,
    id: u,
    leading: m,
    trailing: j,
    open: b,
    placeholder: g,
    hideChevron: P,
    ref: k,
    "data-popup-open": l,
    ..._
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P, e[20] = j) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19], j = e[20]);
  const L = E === void 0 ? Vri : E,
    z = A === void 0 ? "container" : A,
    B = $ === void 0 ? "rounded" : $,
    F = I === void 0 ? Hri : I,
    q = R === void 0 ? !0 : R,
    H = M === void 0 ? !1 : M,
    Z = P === void 0 ? !1 : P,
    V = a == null && g != null,
    K = b ?? (l !== void 0 && l !== !1),
    X = b === void 0 ? l : b || void 0;
  let J;
  if (e[21] !== a || e[22] !== s || e[23] !== H || e[24] !== z || e[25] !== Z || e[26] !== q || e[27] !== u || e[28] !== K || e[29] !== p || e[30] !== m || e[31] !== g || e[32] !== X || e[33] !== _ || e[34] !== k || e[35] !== x || e[36] !== B || e[37] !== V || e[38] !== F || e[39] !== C || e[40] !== j || e[41] !== L) {
    const te = dIe(L, void 0),
      ne = _n(AVt.root, j8.base, hw.root, kC[F], JDi[F], O4.appearance, te.applyControlTone && jIe.foreground, te.applyFilledColors && O4.colors, te.applyNonFilledBackground && wB.background, L === "outline" && wB.outline, K && O4.engaged, !q && j8.hugFalse, B === "pill" ? j8.shapePill : j8.shapeRounded, z === "content" && QDi[F], z === "content" && !q && eFi[F], x, XDi),
      ie = _n(wC.root, LY.root, Zri.base, V && Zri.placeholder, p);
    let W;
    e[43] === Symbol.for("react.memo_cache_sentinel") ? (W = {
      className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-1mh7f6w ui-1s8h5yg"
    }, e[43] = W) : W = e[43];
    const oe = W,
      le = {
        0: {
          className: "ui-2lah0s ui-1mh7f6w ui-1s8h5yg"
        },
        1: {
          className: "ui-2lah0s ui-7qsbfx"
        }
      }[!!K << 0],
      Q = Wr("ui-select-trigger", ne.className, s);
    let ce;
    e[44] !== C || e[45] !== ne ? (ce = {
      ...ne.style,
      ...C
    }, e[44] = C, e[45] = ne, e[46] = ce) : ce = e[46];
    let de;
    e[47] !== m ? (de = m != null && $$e("span", {
      className: oe.className,
      style: oe.style,
      children: m
    }), e[47] = m, e[48] = de) : de = e[48];
    const pe = Wr("ui-select-label", ie.className),
      ye = V ? g : a;
    let ue;
    e[49] !== ie || e[50] !== pe || e[51] !== ye ? (ue = $$e("span", {
      className: pe,
      style: ie.style,
      children: ye
    }), e[49] = ie, e[50] = pe, e[51] = ye, e[52] = ue) : ue = e[52];
    let ge;
    e[53] !== j ? (ge = j != null && $$e("span", {
      className: oe.className,
      style: oe.style,
      children: j
    }), e[53] = j, e[54] = ge) : ge = e[54], J = Ovi(Kme, {
      ..._,
      ref: k,
      id: u,
      className: Q,
      style: ce,
      "data-popup-open": X,
      "data-variant": L,
      "data-size": F,
      disabled: H,
      children: [de, ue, ge, Z ? null : $$e(Mn, {
        name: "chevron-down",
        size: 10,
        className: Wr("ui-select-icon", le.className),
        style: le.style
      })]
    }), e[21] = a, e[22] = s, e[23] = H, e[24] = z, e[25] = Z, e[26] = q, e[27] = u, e[28] = K, e[29] = p, e[30] = m, e[31] = g, e[32] = X, e[33] = _, e[34] = k, e[35] = x, e[36] = B, e[37] = V, e[38] = F, e[39] = C, e[40] = j, e[41] = L, e[42] = J;
  } else J = e[42];
  return J;
}
i(Kri, "SelectStyledButton");
var Xri = jvi(null);
function Bze() {
  const r = Lvi(Xri);
  if (!r) throw new Error("Select internals must be used within Select");
  return r;
}
i(Bze, "useSelectContext");