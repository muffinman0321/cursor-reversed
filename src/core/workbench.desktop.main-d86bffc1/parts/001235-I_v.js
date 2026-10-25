function I_v({
  items: e,
  itemHeight: t,
  renderItem: n,
  getItemLabel: i,
  header: r,
  footer: s,
  emptyState: o,
  "aria-label": a,
  className: c,
  style: l,
  surfaceStyle: u,
  maxHeight: h,
  width: p = "200px",
  size: g,
  backdrop: f,
  closeOnSelect: v = !0,
  overscanCount: b = 5,
  getItemKey: y,
  onPreserveActiveIndex: w,
  tooltipFollowsActiveIndex: E = !1,
  renderActivePreview: x,
  ref: A
}) {
  const M = uDe(),
    {
      isOpen: D,
      isMounted: L,
      activeIndex: O,
      setActiveIndex: F,
      setIsOpen: H,
      virtualFocus: B,
      enableHover: G,
      nodeId: j,
      listRef: q,
      labelsRef: z,
      searchValue: Y,
      refs: Z,
      floatingStyles: X,
      middlewareData: K,
      transitionStyles: Q,
      context: te,
      getFloatingProps: ee,
      getItemProps: ne,
      dismissCauseRef: oe,
      returnFocusOnSelect: ce,
      returnFocus: le
    } = MSt("LegacyMenu.VirtualizedContent"),
    ue = Hde(null),
    de = Hde(null),
    pe = Hde(O);
  pe.current = O;
  const fe = Hde(null),
    [me, Ce] = kgu(null),
    [ye, ke] = kgu(null),
    Re = f ?? !G,
    Ne = J5i(),
    {
      portalLayerStyles: Ke
    } = Uee("popover", L),
    qe = Hde(null),
    je = Hde(void 0),
    it = Hde(e),
    Ge = Hde(O),
    Xe = Hde(null);
  wgu(() => {
    i ? z.current = e.map(Nn => i(Nn)) : z.current = e.map(() => null), q.current.length !== e.length && (q.current.length = e.length);
  }, [e, i, z, q]), Z5s(() => {
    const Nn = it.current !== e,
      Ln = Ge.current !== O;
    if (it.current = e, Ge.current = O, y === void 0 || O == null) {
      je.current = void 0;
      return;
    }
    const Ni = je.current;
    if (Nn && !Ln && Ni !== void 0) {
      const Qn = e.findIndex(Bn => y(Bn) === Ni);
      if (Qn >= 0 && Qn !== O) {
        Xe.current = Qn, w === void 0 ? F(Qn) : w(Qn);
        return;
      }
    }
    const Hi = e[O];
    je.current = Hi === void 0 ? void 0 : y(Hi);
  }, [O, y, e, w, F]);
  const Be = te.placement.startsWith("top"),
    dt = Be && L ? K.bottomAnchor?.bottom ?? null : null,
    et = Hde(null);
  Z5s(() => {
    if (!D) {
      et.current = null, qe.current = null;
      return;
    }
    if (O == null || et.current === O) return;
    et.current = O;
    const Nn = Xe.current === O;
    if (Xe.current = null, Nn) return;
    const Ln = qe.current === O;
    qe.current = null, !Ln && (O < 0 || O >= e.length || de.current?.scrollToRow({
      index: O,
      align: "smart",
      behavior: "instant"
    }));
  }, [D, O, e.length]);
  const Qe = Hde(Y),
    lt = Hde(D);
  wgu(() => {
    const Nn = Qe.current,
      Ln = lt.current;
    Qe.current = Y, lt.current = D, !(!D || !Ln || Nn === Y) && (e.length > 0 && de.current?.scrollToRow({
      index: 0,
      align: "start",
      behavior: "instant"
    }), F(e.length > 0 ? 0 : null));
  }, [D, e.length, Y, F]);
  const xe = Q7t((Nn, Ln) => {
    fe.current = Nn, Ce(Ni => Ni === Nn ? Ni : Nn), ke(Ni => Ni === Ln ? Ni : Ln);
  }, []);
  Z5s(() => {
    if (!D || O == null || O < 0 || O >= e.length) {
      xe(null, null);
      return;
    }
    const Nn = q.current[O];
    Nn != null && xe(Nn, O);
  }, [O, D, e.length, q, xe]);
  const rt = Q7t((Nn, Ln) => {
      Nn === pe.current && Ln != null && xe(Ln, Nn);
    }, [xe]),
    Ue = Hde(null),
    mt = Q7t((Nn, Ln) => {
      const Ni = Ue.current;
      Ue.current = {
        x: Ln.clientX,
        y: Ln.clientY
      }, !(Ni !== null && Ni.x === Ln.clientX && Ni.y === Ln.clientY) && O !== Nn && (qe.current = Nn, F(Nn));
    }, [O, F]),
    at = Q7t(Nn => {
      Nn.key === "Escape" && (oe.current = "escape");
    }, [oe]),
    Je = Q7t(Nn => {
      Ne(Nn.nativeEvent) && (oe.current = "backdrop", H(!1));
    }, [oe, H, Ne]),
    ht = Q7t(Nn => {
      if (!Ne(Nn.nativeEvent)) return;
      Nn.preventDefault(), oe.current = "backdrop", H(!1);
      const Hi = document.elementsFromPoint(Nn.clientX, Nn.clientY).find(Qn => !Qn.classList.contains(LMi));
      Hi && Hi.dispatchEvent(new MouseEvent("contextmenu", {
        bubbles: !0,
        cancelable: !0,
        view: window,
        clientX: Nn.clientX,
        clientY: Nn.clientY,
        screenX: Nn.screenX,
        screenY: Nn.screenY,
        button: Nn.button,
        buttons: Nn.buttons,
        ctrlKey: Nn.ctrlKey,
        shiftKey: Nn.shiftKey,
        altKey: Nn.altKey,
        metaKey: Nn.metaKey
      }));
    }, [oe, H, Ne]),
    Ot = sq([Z.setFloating, ue, A]),
    Tt = U6();
  if (!L) return null;
  const Wt = h ?? Kmu,
    Ht = typeof t == "number" ? e.length * t : e.reduce((Nn, Ln, Ni) => Nn + t(Ni), 0),
    Pt = Math.min(Ht, Math.max(0, Wt - Cgu * 2)),
    Kt = g ?? M?.menuSize ?? "sm",
    gt = {
      ...X,
      ...Q,
      ...l,
      ...F5s({
        width: p
      }),
      ...Ke,
      ...(Be && dt !== null ? {
        top: "auto",
        bottom: dt
      } : {}),
      ...U5s({
        isOpen: D,
        isPositioned: te.isPositioned
      })
    },
    st = G1l(Ke),
    tt = $ws({
      className: c ? `${Q5s} ${c}` : Q5s,
      size: Kt,
      style: gt,
      surfaceStyle: u
    }),
    St = Gws(),
    kt = jws(),
    bt = Wws(),
    Bt = Hws(!0),
    Xt = Jdf(),
    tn = Vws(),
    ln = D && ye != null && ye >= 0 && ye < e.length && me != null && x != null ? x(ye, {
      rowElement: me,
      menuContentElement: ue.current
    }) : null,
    an = ln != null && me != null;
  let pn;
  E && (pn = O == null ? null : bgu(O));
  const In = {
    items: e,
    activeIndex: O,
    renderItem: n,
    onMouseMove: mt
  };
  return Sgu(B1n, {
    ...(Tt ? {
      root: Tt
    } : {}),
    children: [Re && yq("div", {
      className: st.className,
      style: st.style,
      "data-component": "menu-backdrop",
      onClick: Je,
      onContextMenu: ht,
      role: "none"
    }), yq(IMi, {
      context: te,
      initialFocus: -1,
      returnFocus: le ?? (oe.current !== "backdrop" && (oe.current !== "selection" || ce)),
      modal: !B && D,
      children: yq("div", {
        ref: Ot,
        className: tt.className,
        style: tt.style,
        tabIndex: -1,
        "data-component": "menu-popup",
        "data-virtualized": "",
        "data-size": Kt,
        ...ee({
          "aria-label": a ?? "Menu",
          "aria-labelledby": void 0,
          onKeyDown: at,
          onMouseDown: B ? Nn => {
            Nn.stopPropagation();
          } : void 0
        }),
        children: yq(LI, {
          menuSize: Kt,
          children: yq("div", {
            className: St.className,
            style: St.style,
            "data-component": "menu-layout",
            role: "none",
            children: yq(X1n, {
              dismiss: !D,
              children: yq(cCs, {
                layerNodeId: j,
                controlledTargetId: pn,
                children: yq(C_v, {
                  activeIndex: O,
                  setIsOpen: H,
                  getItemProps: ne,
                  listRef: q,
                  closeOnSelect: v,
                  onRowElementChange: rt,
                  children: Sgu(K5i, {
                    children: [r != null ? yq("div", {
                      className: kt.className,
                      style: kt.style,
                      "data-component": "menu-header",
                      children: yq(fUe, {
                        value: "header",
                        children: r
                      })
                    }) : null, e.length > 0 ? yq("div", {
                      className: bt.className,
                      style: bt.style,
                      "data-component": "menu-content",
                      children: yq("div", {
                        className: Bt.className,
                        style: Bt.style,
                        "data-component": "menu-list",
                        role: "presentation",
                        children: yq(Pcu, {
                          listRef: de,
                          className: Xt.className,
                          role: "none",
                          rowComponent: E_v,
                          rowProps: In,
                          rowCount: e.length,
                          rowHeight: t,
                          overscanCount: b,
                          "data-native-scrollbar": "none",
                          style: {
                            height: Pt
                          }
                        })
                      })
                    }) : o, s != null ? yq("div", {
                      className: tn.className,
                      style: tn.style,
                      "data-component": "menu-footer",
                      children: yq(fUe, {
                        value: "footer",
                        children: s
                      })
                    }) : null, x != null ? yq(hgu, {
                      open: an,
                      placement: "right-start",
                      anchorRef: fe,
                      offset: 6,
                      closeOnSelect: !1,
                      virtualFocus: !0,
                      children: an ? ln : null
                    }) : null]
                  })
                })
              })
            })
          })
        })
      })
    })]
  });
}
var Cgu,
  Q5s,
  x_v = W({
    "virtualized-menu-content.js"() {
      "use strict";

      I(), G5(), Ncu(), obt(), M5s(), bUe(), L4t(), vUe(), cX(), K5s(), Q5i(), e9i(), ygu(), xM(), $ee(), $6(), Cgu = 4, Q5s = "ui-menu--virtualized";
    }
  });
import { jsxs as A_v, jsx as J7t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as R_v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function M_v(e) {
  const t = R_v(79),
    {
      index: n,
      children: i,
      disabled: r,
      onSelect: s,
      onMouseDown: o,
      leading: a,
      leadingStyle: c,
      contentStyle: l,
      trailing: u,
      trailingStyle: h,
      wideLeftSection: p,
      tooltip: g,
      tooltipContentKey: f,
      closeOnSelect: v,
      description: b,
      variant: y,
      checked: w,
      ref: E
    } = e,
    x = r === void 0 ? !1 : r,
    A = p === void 0 ? !1 : p,
    M = y === void 0 ? "default" : y,
    {
      shouldAllowPointerInteraction: D,
      virtualFocus: L,
      activeDescendantIdPrefix: O
    } = MSt("LegacyMenu.VirtualizedItem"),
    F = eRn(),
    {
      activeIndex: H,
      setIsOpen: B,
      getItemProps: G,
      listRef: j,
      closeOnSelect: q,
      onRowElementChange: z
    } = w_v("LegacyMenu.VirtualizedItem"),
    Y = v ?? q ?? !0,
    Z = H === n;
  let X;
  t[0] !== E || t[1] !== n || t[2] !== j || t[3] !== z ? (X = Tt => {
    j.current[n] = Tt, z?.(n, Tt), typeof E == "function" ? E(Tt) : E && (E.current = Tt);
  }, t[0] = E, t[1] = n, t[2] = j, t[3] = z, t[4] = X) : X = t[4];
  const K = X;
  let Q;
  t[5] !== Y || t[6] !== x || t[7] !== s || t[8] !== B ? (Q = () => {
    if (x) return;
    const Tt = {
      defaultPrevented: !1,
      preventDefault: () => {
        Tt.defaultPrevented = !0;
      }
    };
    s?.(Tt), Y && !Tt.defaultPrevented && B(!1);
  }, t[5] = Y, t[6] = x, t[7] = s, t[8] = B, t[9] = Q) : Q = t[9];
  const te = Q;
  let ee;
  t[10] !== te || t[11] !== D ? (ee = Tt => {
    if (!D(Tt.nativeEvent)) {
      Tt.preventDefault(), Tt.stopPropagation();
      return;
    }
    te();
  }, t[10] = te, t[11] = D, t[12] = ee) : ee = t[12];
  const ne = ee;
  let oe;
  t[13] !== x || t[14] !== te ? (oe = Tt => {
    x || (Tt.key === "Enter" || Tt.key === " ") && (Tt.preventDefault(), te());
  }, t[13] = x, t[14] = te, t[15] = oe) : oe = t[15];
  const ce = oe;
  let le;
  t[16] !== o || t[17] !== D || t[18] !== L ? (le = Tt => {
    if (!D(Tt.nativeEvent)) {
      Tt.preventDefault(), Tt.stopPropagation();
      return;
    }
    o?.(Tt), !Tt.defaultPrevented && L && Tt.preventDefault();
  }, t[16] = o, t[17] = D, t[18] = L, t[19] = le) : le = t[19];
  const ue = le;
  let de;
  t[20] !== O || t[21] !== G || t[22] !== ne || t[23] !== ce || t[24] !== ue || t[25] !== n ? (de = G({
    ...JAn(O, n),
    onClick: ne,
    onKeyDown: ce,
    onMouseDown: ue
  }), t[20] = O, t[21] = G, t[22] = ne, t[23] = ce, t[24] = ue, t[25] = n, t[26] = de) : de = t[26];
  let pe;
  if (t[27] !== de) {
    const {
      onMouseMove: Tt,
      onPointerLeave: Wt,
      ...Ht
    } = de;
    pe = Ht, t[27] = de, t[28] = pe;
  } else pe = t[28];
  let fe;
  t[29] === Symbol.for("react.memo_cache_sentinel") ? (fe = qws(), t[29] = fe) : fe = t[29];
  const me = fe;
  let Ce;
  t[30] === Symbol.for("react.memo_cache_sentinel") ? (Ce = zws(), t[30] = Ce) : Ce = t[30];
  const ye = Ce;
  let ke;
  t[31] === Symbol.for("react.memo_cache_sentinel") ? (ke = Kws(), t[31] = ke) : ke = t[31];
  const Re = ke;
  let Ne;
  t[32] !== i || t[33] !== b ? (Ne = b != null ? A_v("div", {
    className: me.className,
    style: me.style,
    children: [J7t("div", {
      className: ye.className,
      style: ye.style,
      children: i
    }), J7t("div", {
      className: Re.className,
      style: Re.style,
      "data-component": "menu-item-description",
      children: b
    })]
  }) : i, t[32] = i, t[33] = b, t[34] = Ne) : Ne = t[34];
  const Ke = Ne;
  let qe;
  t[35] !== x || t[36] !== Z || t[37] !== F || t[38] !== M ? (qe = PMi({
    disabled: x,
    focused: Z,
    inSubmenu: F,
    variant: M
  }), t[35] = x, t[36] = Z, t[37] = F, t[38] = M, t[39] = qe) : qe = t[39];
  const je = qe,
    it = w !== void 0;
  let Ge;
  t[40] !== w || t[41] !== x || t[42] !== it || t[43] !== a ? (Ge = it && a == null ? J7t(_1e, {
    checked: w,
    disabled: x
  }) : a, t[40] = w, t[41] = x, t[42] = it, t[43] = a, t[44] = Ge) : Ge = t[44];
  const Xe = Ge;
  let Be;
  t[45] !== w || t[46] !== it ? (Be = it ? {
    role: "menuitemcheckbox",
    "aria-checked": w,
    "data-checked": w || void 0
  } : {
    role: "menuitem"
  }, t[45] = w, t[46] = it, t[47] = Be) : Be = t[47];
  const dt = Be,
    et = Z ? 0 : -1,
    Qe = x || void 0,
    lt = x || void 0,
    xe = Z || void 0,
    rt = b != null || void 0,
    Ue = M !== "default" ? M : void 0,
    mt = A || void 0;
  let at;
  t[48] === Symbol.for("react.memo_cache_sentinel") ? (at = {
    [ASt]: "body"
  }, t[48] = at) : at = t[48];
  let Je;
  t[49] !== Ke || t[50] !== l || t[51] !== x || t[52] !== c || t[53] !== Xe || t[54] !== u || t[55] !== h || t[56] !== A ? (Je = J7t(RSt, {
    disabled: x,
    leading: Xe,
    leadingStyle: c,
    contentStyle: l,
    trailing: u,
    trailingStyle: h,
    wideLeft: A,
    children: Ke
  }), t[49] = Ke, t[50] = l, t[51] = x, t[52] = c, t[53] = Xe, t[54] = u, t[55] = h, t[56] = A, t[57] = Je) : Je = t[57];
  let ht;
  t[58] !== pe || t[59] !== K || t[60] !== dt || t[61] !== je.className || t[62] !== je.style || t[63] !== et || t[64] !== Qe || t[65] !== lt || t[66] !== xe || t[67] !== rt || t[68] !== Ue || t[69] !== mt || t[70] !== Je ? (ht = J7t("li", {
    ref: K,
    ...dt,
    tabIndex: et,
    "aria-disabled": Qe,
    "data-component": "menu-row",
    "data-disabled": lt,
    "data-focused": xe,
    "data-has-description": rt,
    "data-variant": Ue,
    "data-wide-left": mt,
    ...at,
    className: je.className,
    style: je.style,
    ...pe,
    children: Je
  }), t[58] = pe, t[59] = K, t[60] = dt, t[61] = je.className, t[62] = je.style, t[63] = et, t[64] = Qe, t[65] = lt, t[66] = xe, t[67] = rt, t[68] = Ue, t[69] = mt, t[70] = Je, t[71] = ht) : ht = t[71];
  const Ot = ht;
  if (g != null) {
    let Tt;
    t[72] !== n ? (Tt = bgu(n), t[72] = n, t[73] = Tt) : Tt = t[73];
    let Wt;
    return t[74] !== Ot || t[75] !== Tt || t[76] !== g || t[77] !== f ? (Wt = J7t(U4t, {
      content: g,
      contentKey: f,
      targetId: Tt,
      children: Ot
    }), t[74] = Ot, t[75] = Tt, t[76] = g, t[77] = f, t[78] = Wt) : Wt = t[78], Wt;
  }
  return Ot;
}
var D_v = W({
  "virtualized-menu-item.js"() {
    "use strict";

    I(), bUe(), $4t(), vUe(), EJe(), V7t(), cX(), q7t(), ygu(), qse();
  }
});
import { jsx as s9i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as iRn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as P_v } from "./react-runtime/react/esm-index-production.js";
function Tgu(e) {
  const t = iRn(20),
    {
      children: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      activeIndex: o,
      onActiveIndexChange: a,
      placement: c,
      offset: l,
      flip: u,
      closeOnSelect: h,
      instantClose: p,
      instantTransitions: g,
      returnFocusOnSelect: f,
      returnFocus: v,
      focusItemOnOpen: b,
      virtualFocus: y,
      shouldKeepOpenDuringDrag: w,
      lockPositionWhileOpen: E,
      dismissOnReferenceScroll: x
    } = e;
  let A;
  return t[0] !== o || t[1] !== n || t[2] !== h || t[3] !== r || t[4] !== x || t[5] !== u || t[6] !== b || t[7] !== p || t[8] !== g || t[9] !== E || t[10] !== l || t[11] !== a || t[12] !== s || t[13] !== i || t[14] !== c || t[15] !== v || t[16] !== f || t[17] !== w || t[18] !== y ? (A = s9i(egu, {
    open: i,
    defaultOpen: r,
    onOpenChange: s,
    activeIndex: o,
    onActiveIndexChange: a,
    placement: c,
    offset: l,
    flip: u,
    closeOnSelect: h,
    instantClose: p,
    instantTransitions: g,
    returnFocusOnSelect: f,
    returnFocus: v,
    focusItemOnOpen: b,
    virtualFocus: y,
    shouldKeepOpenDuringDrag: w,
    lockPositionWhileOpen: E,
    dismissOnReferenceScroll: x,
    children: n
  }), t[0] = o, t[1] = n, t[2] = h, t[3] = r, t[4] = x, t[5] = u, t[6] = b, t[7] = p, t[8] = g, t[9] = E, t[10] = l, t[11] = a, t[12] = s, t[13] = i, t[14] = c, t[15] = v, t[16] = f, t[17] = w, t[18] = y, t[19] = A) : A = t[19], A;
}
function L_v(e) {
  const t = iRn(4);
  if (DDe() === null) {
    let r;
    return t[0] !== e ? (r = s9i(u1l, {
      children: s9i(Tgu, {
        ...e
      })
    }), t[0] = e, t[1] = r) : r = t[1], r;
  }
  let i;
  return t[2] !== e ? (i = s9i(Tgu, {
    ...e
  }), t[2] = e, t[3] = i) : i = t[3], i;
}
function Egu(e, t, n) {
  const i = iRn(7);
  let r, s;
  i[0] !== n ? ({
    ref: s,
    ...r
  } = n, i[0] = n, i[1] = r, i[2] = s) : (r = i[1], s = i[2]);
  let o;
  i[3] !== e || i[4] !== r || i[5] !== s ? (o = {
    defaultTagName: "button",
    props: r,
    ref: s,
    render: e
  }, i[3] = e, i[4] = r, i[5] = s, i[6] = o) : o = i[6];
  const a = i6t(o);
  return t ? e : a;
}
function N_v(e) {
  const t = iRn(2),
    {
      children: n,
      disabled: i
    } = e,
    r = i === void 0 ? !1 : i,
    {
      getTriggerProps: s
    } = MSt("LegacyMenu.Trigger");
  let o;
  return t[0] !== s ? (o = s(), t[0] = s, t[1] = o) : o = t[1], Egu(n, r, o);
}
function O_v(e) {
  const t = iRn(25),
    {
      children: n,
      onClick: i,
      disabled: r
    } = e,
    s = r === void 0 ? !1 : r,
    {
      getTriggerProps: o,
      setHasHoverTrigger: a,
      setIsOpen: c
    } = MSt("LegacyMenu.HoverTrigger");
  let l, u;
  t[0] !== s || t[1] !== a ? (l = () => {
    if (!s) return a(!0), () => a(!1);
  }, u = [s, a], t[0] = s, t[1] = a, t[2] = l, t[3] = u) : (l = t[2], u = t[3]), P_v(l, u);
  let h, p, g, f, v, b, y;
  if (t[4] !== n || t[5] !== s || t[6] !== o || t[7] !== i || t[8] !== c) {
    const E = o();
    b = Egu, y = n, h = s, p = E;
    let x;
    t[16] !== c ? (x = M => {
      M.button === 2 && c(!1);
    }, t[16] = c, t[17] = x) : x = t[17], g = yUt(void 0, yUt(E.onPointerDown, x));
    let A;
    t[18] !== c ? (A = M => {
      c(!1), M.stopPropagation();
    }, t[18] = c, t[19] = A) : A = t[19], f = yUt(void 0, yUt(E.onContextMenu, A)), v = yUt(i, M => {
      E.onClick?.(M);
    }), t[4] = n, t[5] = s, t[6] = o, t[7] = i, t[8] = c, t[9] = h, t[10] = p, t[11] = g, t[12] = f, t[13] = v, t[14] = b, t[15] = y;
  } else h = t[9], p = t[10], g = t[11], f = t[12], v = t[13], b = t[14], y = t[15];
  let w;
  return t[20] !== p || t[21] !== g || t[22] !== f || t[23] !== v ? (w = {
    ...p,
    onPointerDown: g,
    onContextMenu: f,
    onClick: v
  }, t[20] = p, t[21] = g, t[22] = f, t[23] = v, t[24] = w) : w = t[24], b(y, h, w);
}
var Igu,
  vl,
  IG = W({
    "menu.js"() {
      "use strict";

      I(), G5(), nOl(), Zfv(), nvv(), Pvv(), bUe(), Fvv(), E5s(), AJe(), Hvv(), zvv(), Jvv(), K5s(), u_v(), m_v(), _gu(), x_v(), D_v(), r6t(), nRn(), Igu = Object.assign(hgu, {
        useContext: Ivv
      }), vl = Object.assign(L_v, {
        useContext: t9i,
        useLayerContext: yUe,
        Trigger: N_v,
        HoverTrigger: O_v,
        Content: Dvv,
        Item: Emu,
        CheckboxItem: evv,
        TextItem: p_v,
        SwitchItem: c_v,
        Section: Qvv,
        SearchInput: qvv,
        EmptyState: Ovv,
        LoadingState: $vv,
        ExpandableSection: Kfv,
        ExpandableSectionTrigger: Yfv,
        ExpandableSectionContent: Xfv,
        SubMenu: Igu,
        SubMenuItem: o_v,
        SubMenuTrigger: s_v,
        SubMenuContent: pgu,
        VirtualizedContent: I_v,
        VirtualizedItem: M_v,
        VirtualizedSectionHeader: __v
      });
    }
  });
import { jsxs as o9i, jsx as rRn, Fragment as F_v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as a9i } from "./react-runtime/react/esm-compiler-runtime-production.js";
function B_v(e) {
  const t = a9i(3),
    {
      count: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-19aaqeu ui-1bfovwe"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = o9i("span", {
    className: r.className,
    style: r.style,
    "data-testid": "model-count-label",
    children: [n, "x"]
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
function U_v(e) {
  const t = a9i(11),
    {
      count: n
    } = e,
    {
      getTriggerProps: i
    } = vl.SubMenu.useContext();
  let r;
  t[0] !== i ? (r = i(), t[0] = i, t[1] = r) : r = t[1];
  const s = r;
  let o, a;
  t[2] !== s ? ({
    onClick: o,
    ...a
  } = s, t[2] = s, t[3] = o, t[4] = a) : (o = t[3], a = t[4]);
  let c;
  t[5] !== o ? (c = u => {
    u.stopPropagation(), typeof o == "function" && o(u);
  }, t[5] = o, t[6] = c) : c = t[6];
  let l;
  return t[7] !== n || t[8] !== a || t[9] !== c ? (l = o9i(Sr, {
    variant: "text",
    size: "sm",
    className: "ui-model-picker__count-btn",
    "data-testid": "model-count-dropdown",
    ...a,
    onClick: c,
    trailingIcon: "chevron-down",
    children: [n, "x"]
  }), t[7] = n, t[8] = a, t[9] = c, t[10] = l) : l = t[10], l;
}
function xgu(e) {
  const t = a9i(10),
    {
      count: n,
      modelId: i
    } = e,
    {
      state: r,
      maxModelCount: s,
      maxSelectedModelCount: o,
      setModelCount: a
    } = uy(),
    {
      setIsOpen: c
    } = vl.SubMenu.useContext();
  let l;
  t[0] !== i ? (l = (v, b) => b.modelId === i ? v : v + (b.count ?? 1), t[0] = i, t[1] = l) : l = t[1];
  const u = r.selections.reduce(l, 0),
    h = o === void 0 ? s : Math.max(1, o - u),
    p = Math.min(s, h);
  let g;
  t[2] !== p ? (g = Array.from({
    length: p
  }, $_v), t[2] = p, t[3] = g) : g = t[3];
  let f;
  return t[4] !== n || t[5] !== i || t[6] !== c || t[7] !== a || t[8] !== g ? (f = rRn(F_v, {
    children: g.map(v => o9i(vl.Item, {
      onSelect: b => {
        b.preventDefault(), a(i, v), c(!1);
      },
      trailing: n === v ? rRn(ki, {
        name: "check",
        size: "sm",
        className: "ui-model-picker__param-check"
      }) : void 0,
      children: [v, "x"]
    }, v))
  }), t[4] = n, t[5] = i, t[6] = c, t[7] = a, t[8] = g, t[9] = f) : f = t[9], f;
}
function $_v(e, t) {
  return t + 1;
}
function H_v(e) {
  const t = a9i(9),
    {
      count: n,
      modelId: i,
      anchorRef: r
    } = e;
  let s;
  t[0] !== n ? (s = rRn(U_v, {
    count: n
  }), t[0] = n, t[1] = s) : s = t[1];
  let o;
  t[2] !== n || t[3] !== i ? (o = rRn(vl.SubMenuContent, {
    "aria-label": "Select model count",
    children: rRn(xgu, {
      count: n,
      modelId: i
    })
  }), t[2] = n, t[3] = i, t[4] = o) : o = t[4];
  let a;
  return t[5] !== r || t[6] !== s || t[7] !== o ? (a = o9i(vl.SubMenu, {
    trigger: "click",
    placement: "right",
    anchorRef: r,
    offset: 4,
    closeOnSelect: !0,
    children: [s, o]
  }), t[5] = r, t[6] = s, t[7] = o, t[8] = a) : a = t[8], a;
}
var Agu = W({
    "ModelCountControls.js"() {
      "use strict";

      I(), d8(), IG(), pw(), ip();
    }
  }),
  Rgu,
  J5s,
  Mgu = W({
    "row-active-reveal.stylex.js"() {
      "use strict";

      I(), Rgu = {
        rowActive: {
          k1xSpc: "ui-1s85apg ui-i8sxwt ui-14aajud ui-1gue9j1",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, J5s = Rgu.rowActive;
    }
  });
import { jsx as j_e, jsxs as e9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as c9i } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sRn(e) {
  const t = c9i(32),
    {
      model: n,
      variant: i,
      multiModelMode: r,
      isDisabled: s,
      searchQuery: o,
      tagline: a
    } = e,
    c = i.displayName;
  let l;
  if (t[0] !== c || t[1] !== o) {
    const b = m5s(c),
      y = o ? hfv(b, o) : [];
    l = y.length > 0 ? pfv(c, y, "ui-model-picker__highlight") : c, t[0] = c, t[1] = o, t[2] = l;
  } else l = t[2];
  const u = l;
  let h;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-19aaqeu"
    }
  }, t[3] = h) : h = t[3];
  const p = h[!!s << 0],
    g = s ? `ui-model-picker__item-content ui-model-picker__item-content--disabled ${p.className ?? ""}` : `ui-model-picker__item-content ${p.className ?? ""}`,
    {
      shouldShowModelPickerBadge: f
    } = uy();
  let v;
  if (t[4] !== u || t[5] !== g || t[6] !== p.style || t[7] !== n || t[8] !== r || t[9] !== o || t[10] !== f || t[11] !== a || t[12] !== i.suppressNameOverflowFade) {
    let b;
    t[14] !== n || t[15] !== f ? (b = B => f(n, B), t[14] = n, t[15] = f, t[16] = b) : b = t[16];
    const y = zAn(n.modelPickerBadges).filter(b),
      w = i.suppressNameOverflowFade === !0 && V_e.itemContentNameUnmasked;
    let E;
    t[17] !== w ? (E = qr({
      rootClass: "ui-model-picker__item-content-name",
      stylexStyles: [V_e.itemContentName, w]
    }), t[17] = w, t[18] = E) : E = t[18];
    const x = E;
    let A;
    t[19] === Symbol.for("react.memo_cache_sentinel") ? (A = {
      className: "ui-19aaqeu"
    }, t[19] = A) : A = t[19];
    const M = A,
      D = r || void 0,
      L = o ? `${n.name}-${o}` : n.name;
    let O;
    t[20] !== u || t[21] !== L ? (O = j_e(R2, {
      generatedChildStyles: Pgu,
      stylexStyles: V_e.nameMarkdown,
      children: u
    }, L), t[20] = u, t[21] = L, t[22] = O) : O = t[22];
    let F;
    t[23] !== a ? (F = a && j_e("span", {
      className: M.className,
      style: M.style,
      children: a
    }), t[23] = a, t[24] = F) : F = t[24];
    let H;
    t[25] !== x.className || t[26] !== x.style || t[27] !== n.name || t[28] !== O || t[29] !== F || t[30] !== D ? (H = e9s("div", {
      className: x.className,
      style: x.style,
      "data-model-picker-item-name": n.name,
      "data-multi-model-mode": D,
      children: [O, F]
    }), t[25] = x.className, t[26] = x.style, t[27] = n.name, t[28] = O, t[29] = F, t[30] = D, t[31] = H) : H = t[31], v = e9s("div", {
      className: g,
      style: p.style,
      children: [H, y.length > 0 ? j_e("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-1ns6icm ui-2lah0s",
        children: y.map(W_v)
      }) : null]
    }), t[4] = u, t[5] = g, t[6] = p.style, t[7] = n, t[8] = r, t[9] = o, t[10] = f, t[11] = a, t[12] = i.suppressNameOverflowFade, t[13] = v;
  } else v = t[13];
  return v;
}
function W_v(e) {
  const t = Dpu(e.variant);
  return j_e("span", {
    "data-testid": "model-picker-badge",
    "data-variant": t,
    ...Pn(B3s(t), V_e.badge, t === "accent" ? V_e.badgeAccentStrongBg : null),
    children: e.label
  }, U7t(e));
}
function G_v(e) {
  const t = c9i(9),
    {
      onReset: n
    } = e,
    {
      labels: i
    } = uy();
  let r;
  t[0] !== n ? (r = c => {
    c.stopPropagation(), n();
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (s = j_e(ki, {
    name: "arrow-ccw",
    size: "xs"
  }), t[2] = s) : s = t[2];
  let o;
  t[3] !== i.restoreDefaultParameters || t[4] !== r ? (o = j_e(Sr, {
    variant: "text",
    "data-testid": "reset-parameters-btn",
    size: "sm",
    rootStyle: J5s,
    frame: "content",
    className: "ui-model-picker__reset-btn",
    "aria-label": i.restoreDefaultParameters,
    onClick: r,
    children: s
  }), t[3] = i.restoreDefaultParameters, t[4] = r, t[5] = o) : o = t[5];
  let a;
  return t[6] !== i.restoreDefaultParameters || t[7] !== o ? (a = j_e(Zh, {
    content: i.restoreDefaultParameters,
    placement: "top",
    openDelay: 200,
    children: o
  }), t[6] = i.restoreDefaultParameters, t[7] = o, t[8] = a) : a = t[8], a;
}
function Dgu(e) {
  const t = c9i(13),
    {
      modelId: n,
      anchorRef: i,
      isSelected: r,
      multiModelMode: s,
      count: o,
      replaceSelectionIndicatorOnRowActive: a,
      children: c
    } = e,
    l = a === void 0 ? !1 : a;
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = qr({
    rootClass: "ui-model-picker__item-right-section",
    stylexStyles: V_e.itemRightSection
  }), t[0] = u) : u = t[0];
  const h = u,
    p = l ? V_e.itemCheckHiddenWhenRowActive : null;
  let g;
  t[1] !== p ? (g = qr({
    rootClass: "ui-model-picker__item-check",
    stylexStyles: [V_e.itemCheck, p]
  }), t[1] = p, t[2] = g) : g = t[2];
  const f = g;
  if (!c && !r) return;
  let v;
  t[3] !== i || t[4] !== o || t[5] !== r || t[6] !== f || t[7] !== n || t[8] !== s ? (v = r && (s ? j_e(H_v, {
    count: o,
    modelId: n,
    anchorRef: i
  }) : j_e(ki, {
    name: "check",
    size: "sm",
    className: f.className,
    style: f.style
  })), t[3] = i, t[4] = o, t[5] = r, t[6] = f, t[7] = n, t[8] = s, t[9] = v) : v = t[9];
  let b;
  return t[10] !== c || t[11] !== v ? (b = e9s("div", {
    className: h.className,
    style: h.style,
    children: [c, v]
  }), t[10] = c, t[11] = v, t[12] = b) : b = t[12], b;
}
function t9s(e) {
  const t = c9i(5),
    {
      isSelected: n,
      multiModelMode: i,
      count: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = qr({
    rootClass: "ui-model-picker__item-right-section",
    stylexStyles: V_e.itemRightSection
  }), t[0] = s) : s = t[0];
  const o = s;
  let a;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (a = qr({
    rootClass: "ui-model-picker__item-check",
    stylexStyles: V_e.itemCheck
  }), t[1] = a) : a = t[1];
  const c = a;
  if (!n) return;
  let l;
  return t[2] !== r || t[3] !== i ? (l = j_e("div", {
    className: o.className,
    style: o.style,
    children: i ? j_e(B_v, {
      count: r
    }) : j_e(ki, {
      name: "check",
      size: "sm",
      className: c.className,
      style: c.style
    })
  }), t[2] = r, t[3] = i, t[4] = l) : l = t[4], l;
}
var V_e,
  Pgu,
  l9i = W({
    "ModelItemRow.js"() {
      "use strict";

      I(), Ac(), d8(), KAn(), omu(), Agu(), UX(), yh(), KBi(), ip(), pw(), Mgu(), C2(), V_e = {
        itemContentName: {
          "--ui-model-picker-row-fade-width": "ui-lvxoj5",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kX1K2I: "ui-zl1669",
          $$css: !0
        },
        itemContentNameUnmasked: {
          kX1K2I: "ui-w4ya9i",
          $$css: !0
        },
        nameMarkdown: {
          k1xSpc: "ui-1lliihq",
          k7Eaqz: "ui-euugli",
          kMwMTN: "ui-1heor9g",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        nameMarkdownParagraph: {
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        badge: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kLKAdn: "ui-4p5aij",
          kwRFfy: "ui-1hcev8z",
          kGO01o: "ui-1j85h84",
          kZCmMZ: "ui-149t747",
          krdFHd: "ui-1fqc64z",
          kfmiAY: "ui-s83zq4",
          kT0f0o: "ui-t6ovg4",
          kVL7Gh: "ui-1ru8ea5",
          kGuDYH: "ui-1k6wstc",
          kLWn49: "ui-1b1uo88",
          k63SB2: "ui-1yl5bsf",
          kb6lSQ: "ui-1dg6oi4",
          kP9fke: "ui-tvhhri",
          khDVqt: "ui-uxw1ft",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        badgeAccentStrongBg: {
          kWkggS: "ui-zo5pyv",
          $$css: !0
        },
        itemCheck: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1czcfko",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1qdp5ne",
          $$css: !0
        },
        itemCheckHiddenWhenRowActive: {
          k1xSpc: "ui-3nfvp2 ui-16rpp5e",
          $$css: !0
        },
        itemRightSection: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1ns6icm",
          $$css: !0
        }
      }, Pgu = {
        p: V_e.nameMarkdownParagraph
      };
    }
  });
import { jsx as j_v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as V_v } from "./react-runtime/react/esm-compiler-runtime-production.js";
function n9s(e) {
  const t = V_v(2),
    {
      testId: n
    } = e;
  let i;
  return t[0] !== n ? (i = j_v("span", {
    "aria-hidden": !0,
    "data-testid": n,
    className: "ui-2lah0s ui-19j8p08 ui-1feg4er ui-1i4c3av ui-1gxx7xa"
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var i9s = W({
  "DismissibleBadgeDot.js"() {
    "use strict";

    I();
  }
});
import { jsx as oRn, jsxs as Lgu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ngu } from "./react-runtime/react/esm-compiler-runtime-production.js";
function q_v(e) {
  const t = Ngu(5),
    {
      showDismissibleBadgeDot: n,
      children: i
    } = e;
  let r;
  t[0] !== n ? (r = n ? oRn(n9s, {
    testId: "parameter-value-dismissible-dot"
  }) : null, t[0] = n, t[1] = r) : r = t[1];
  let s;
  return t[2] !== i || t[3] !== r ? (s = Lgu("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx",
    children: [r, i]
  }), t[2] = i, t[3] = r, t[4] = s) : s = t[4], s;
}
function z_v(e) {
  const t = Ngu(9),
    {
      badges: n,
      markdown: i
    } = e;
  let r, s;
  if (t[0] !== n) {
    const c = zAn(n);
    r = "ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-11twubx", s = c.length > 0 ? oRn("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-1ns6icm",
      children: c.map(K_v)
    }) : null, t[0] = n, t[1] = r, t[2] = s;
  } else r = t[1], s = t[2];
  let o;
  t[3] !== i ? (o = i !== void 0 ? oRn(R2, {
    children: i
  }) : null, t[3] = i, t[4] = o) : o = t[4];
  let a;
  return t[5] !== r || t[6] !== s || t[7] !== o ? (a = Lgu("div", {
    className: r,
    children: [s, o]
  }), t[5] = r, t[6] = s, t[7] = o, t[8] = a) : a = t[8], a;
}
function K_v(e) {
  return oRn(E7t, {
    "data-testid": $7t(e) ? "parameter-value-dismissible-badge" : "parameter-value-badge",
    size: "sm",
    variant: Dpu(e.variant),
    children: oRn("span", {
      className: "ui-tvhhri",
      children: e.label
    })
  }, U7t(e));
}
var Y_v = W({
  "ParameterValueNewStatus.js"() {
    "use strict";

    I(), KAn(), i9s(), UX(), KBi();
  }
});
import { jsx as eoe, jsxs as X_v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as aRn } from "./react-runtime/react/esm-compiler-runtime-production.js";