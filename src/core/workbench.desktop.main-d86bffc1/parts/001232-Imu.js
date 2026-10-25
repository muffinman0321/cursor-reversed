function Imu({
  children: e,
  "data-testid": t,
  "aria-haspopup": n,
  "aria-expanded": i,
  mentionMenuFlatIndex: r,
  disabled: s = !1,
  onMouseDown: o,
  onAuxClick: a,
  onSelect: c,
  onKeyDown: l,
  leading: u,
  trailing: h,
  tooltip: p,
  tooltipDisabled: g = !1,
  tooltipOpenDelay: f = 0,
  tooltipCloseDelay: v = 0,
  tooltipSurface: b = "default",
  closeOnSelect: y,
  description: w,
  rootStyle: E,
  leadingStyle: x,
  contentStyle: A,
  trailingStyle: M,
  variant: D = "default",
  trailingVisibility: L = "always",
  selected: O = !1,
  radioChecked: F,
  indent: H = !1,
  wideLeftSection: B = !1,
  draggable: G,
  ref: j,
  itemLabel: q,
  referenceRef: z,
  itemPropsTransform: Y,
  trailingAccessory: Z,
  contextPart: X
}) {
  const {
      activeIndexStore: K,
      shouldAllowPointerInteraction: Q,
      closeMenuLayersOnSelect: te,
      setIsOpen: ee,
      getItemProps: ne,
      closeOnSelect: oe,
      virtualFocus: ce,
      activeDescendantIdPrefix: le
    } = ZAn(X),
    ue = eRn(),
    de = QAn(),
    pe = IM(),
    fe = de === "body",
    me = y ?? oe ?? !0,
    {
      ref: Ce,
      index: ye
    } = EMi({
      label: q || null
    }),
    ke = z5i(K, ye),
    [Re, Ne] = Tmu(!1),
    Ke = aCs(),
    qe = z7t(null),
    je = Bfv(),
    it = G != null,
    Ge = G?.mode === "pointer",
    Xe = Ufv(wde.subscribe, wde.isDragActive, wde.isDragActive),
    Be = z7t(null),
    dt = z7t(null),
    et = z7t(null),
    Qe = z7t(null),
    lt = z7t(!1),
    [xe, rt] = Tmu(null),
    {
      ref: Ue,
      isDragging: mt
    } = iNs({
      id: G?.id ?? `menu-item-${je}`,
      data: G?.data ?? Amu,
      disabled: !it || Ge || (G?.disabled ?? !1),
      dragImageOffset: G?.dragImageOffset,
      onDragStart: G?.onDragStart,
      onDragEnd: G?.onDragEnd
    }),
    at = sq([Ce, z, j, it && !Ge ? Ue : null]),
    Je = K7t(Qn => {
      qe.current = Qn;
    }, []),
    ht = $fv(() => ({
      setSubMenuOpen: Ne,
      isSubMenuOpen: Re,
      registerSubMenuOpener: Je
    }), [Re, Je]),
    Ot = S0l(b);
  Hfv(() => () => {
    Be.current?.(), et.current != null && cancelAnimationFrame(et.current);
  }, []);
  const Tt = K7t(() => {
      et.current = null;
      const Qn = dt.current,
        Bn = Qe.current;
      !Qn || !Bn || (Qn.style.transform = `translate3d(${Bn.x + 8}px, ${Bn.y + 8}px, 0)`);
    }, []),
    Wt = K7t(Qn => {
      Qe.current = Qn, et.current == null && (et.current = requestAnimationFrame(Tt));
    }, [Tt]),
    Ht = K7t(Qn => {
      dt.current = Qn, Tt();
    }, [Tt]),
    Pt = () => {
      if (s) return;
      const Qn = {
        defaultPrevented: !1,
        preventDefault: () => {
          Qn.defaultPrevented = !0;
        }
      };
      c?.(Qn), me && !Qn.defaultPrevented && te(ee);
    },
    Kt = Qn => {
      if (lt.current) {
        lt.current = !1, Qn.preventDefault(), Qn.stopPropagation();
        return;
      }
      if (!Q(Qn.nativeEvent)) {
        Qn.preventDefault(), Qn.stopPropagation();
        return;
      }
      Pt();
    },
    gt = K7t(Qn => {
      if (!Q(Qn.nativeEvent)) {
        Qn.preventDefault(), Qn.stopPropagation();
        return;
      }
      if (o?.(Qn), !Qn.defaultPrevented) {
        if (Ge && G != null && !G.disabled && Qn.button === 0) {
          Be.current?.();
          const Bn = wde.getInstance(),
            Ti = Qn.currentTarget,
            cr = {
              clientX: Qn.clientX,
              clientY: Qn.clientY,
              isDragging: !1
            },
            _r = () => {
              document.removeEventListener("mousemove", Qr, !0), document.removeEventListener("mouseup", Dr, !0), et.current != null && (cancelAnimationFrame(et.current), et.current = null), Qe.current = null, Be.current = null, Bn.clearData(), setTimeout(() => {
                lt.current = !1;
              }, 0);
            },
            Qr = si => {
              const Pr = si.clientX - cr.clientX,
                Tr = si.clientY - cr.clientY;
              if (!(!cr.isDragging && Math.hypot(Pr, Tr) < 4)) {
                if (!cr.isDragging) {
                  cr.isDragging = !0, lt.current = !0, Bn.setData(G.data);
                  const wr = Ti.getBoundingClientRect().width;
                  Wt({
                    x: si.clientX,
                    y: si.clientY
                  }), rt(wr), G.onPointerDragStart?.(si);
                }
                si.preventDefault(), Wt({
                  x: si.clientX,
                  y: si.clientY
                }), G.onPointerDragMove?.(si);
              }
            },
            Dr = si => {
              if (!cr.isDragging) {
                _r();
                return;
              }
              si.preventDefault(), rt(null), G.onPointerDragEnd?.(si), _r();
            };
          Be.current = _r, document.addEventListener("mousemove", Qr, !0), document.addEventListener("mouseup", Dr, !0);
        }
        ce && !it && Qn.preventDefault();
      }
    }, [G, it, Ge, o, Wt, Q, ce]),
    st = K7t(Qn => {
      if (!Q(Qn.nativeEvent)) {
        Qn.preventDefault(), Qn.stopPropagation();
        return;
      }
      a?.(Qn);
    }, [a, Q]),
    tt = Qn => {
      s || (l?.(Qn), !Qn.defaultPrevented && ((Qn.key === "Enter" || Qn.key === " ") && (Qn.preventDefault(), Qn.stopPropagation(), Pt()), GQe(Qn.key, pe) === "end" && qe.current && (Qn.preventDefault(), Qn.stopPropagation(), qe.current())));
    },
    St = ne({
      ...JAn(le, ye),
      onClick: Kt,
      onKeyDown: tt,
      onMouseDown: gt,
      onAuxClick: st
    }),
    kt = Y?.(St) ?? St,
    bt = h != null ? IJe(T5s.Provider, {
      value: ht,
      children: h
    }) : void 0,
    Bt = qws(),
    Xt = zws(),
    tn = Kws(),
    ln = w != null ? C5s("div", {
      className: Bt.className,
      style: Bt.style,
      children: [IJe("div", {
        className: Xt.className,
        style: Xt.style,
        children: e
      }), IJe("div", {
        className: tn.className,
        style: tn.style,
        "data-component": "menu-item-description",
        children: w
      })]
    }) : e,
    an = g || Xe || Re,
    pn = L === "focused" && (Xe || !ke),
    In = PMi({
      disabled: s,
      expanded: i === !0,
      focused: !Xe && ke,
      indent: H,
      inSubmenu: ue,
      selected: O,
      variant: D
    }, E),
    Nn = {
      role: F === void 0 ? "menuitem" : "menuitemradio",
      tabIndex: ke ? 0 : -1,
      ...(F !== void 0 ? {
        "aria-checked": F
      } : {}),
      ...(n !== void 0 ? {
        "aria-haspopup": n
      } : {}),
      ...(i !== void 0 ? {
        "aria-expanded": i
      } : {}),
      "aria-disabled": s || void 0,
      "data-component": "menu-row",
      "data-expanded": i === !0 || void 0,
      draggable: Ge ? !1 : void 0,
      "data-disabled": s || void 0,
      "data-focused": !Xe && ke ? !0 : void 0,
      "data-menu-draggable": it || void 0,
      "data-selected": O || void 0,
      "data-has-description": w != null || void 0,
      "data-variant": D !== "default" ? D : void 0,
      "data-indent": H || void 0,
      "data-wide-left": B || void 0,
      "data-dragging": mt || xe != null || void 0,
      ...(t ? {
        "data-testid": t
      } : {}),
      ...(r !== void 0 ? {
        "data-mention-menu-flat-index": String(r)
      } : {}),
      [ASt]: de,
      className: In.className,
      style: In.style,
      ...kt
    },
    Ln = {
      className: "ui-u96u03 ui-47corl ui-ixxii4 ui-13vifvy ui-u1ixa1 ui-1so62im ui-18ivbjn"
    },
    Ni = xe != null && G?.preview != null ? Wfv(IJe("div", {
      "aria-hidden": "true",
      ref: Ht,
      className: Ln.className,
      style: {
        ...Ln.style,
        width: xe
      },
      children: G.preview
    }), document.body) : null,
    Hi = fe ? C5s("li", {
      ref: at,
      ...Nn,
      children: [IJe(RSt, {
        disabled: s,
        leading: u,
        trailing: bt,
        trailingAccessory: Z,
        trailingHidden: pn,
        wideLeft: B,
        leadingStyle: x,
        contentStyle: A,
        trailingStyle: M,
        children: ln
      }), Ni]
    }) : C5s("div", {
      ref: at,
      ...Nn,
      children: [IJe(RSt, {
        disabled: s,
        leading: u,
        trailing: bt,
        trailingAccessory: Z,
        trailingHidden: pn,
        wideLeft: B,
        leadingStyle: x,
        contentStyle: A,
        trailingStyle: M,
        children: ln
      }), Ni]
    });
  return p != null ? IJe(U4t, {
    closeDelay: v,
    content: an ? null : p,
    disabled: an,
    openDelay: f,
    surfaceStyle: Ot,
    children: Hi
  }) : Hi;
}
var xmu,
  Amu,
  T5s,
  E5s = W({
    "menu-item.js"() {
      "use strict";

      I(), G5(), Tyt(), nTn(), N8t(), sNs(), J_t(), j7t(), $4t(), L4t(), vUe(), EJe(), V7t(), cX(), q7t(), w5s(), JU(), xmu = tTn("@@menu-item-noop"), Amu = new xmu({}), T5s = Ofv(null);
    }
  });
import { jsx as I5s, Fragment as jfv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as x5s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Vfv, useContext as qfv, useState as zfv } from "./react-runtime/react/esm-index-production.js";
function Rmu(e) {
  const t = qfv(A5s);
  if (!t) throw new Error(`${e} must be used within LegacyMenu.ExpandableSection`);
  return t;
}
function Kfv(e) {
  const t = x5s(13),
    {
      children: n,
      defaultExpanded: i,
      expanded: r,
      onExpandedChange: s
    } = e,
    o = i === void 0 ? !1 : i,
    [a, c] = zfv(o),
    l = r !== void 0,
    u = l ? r : a;
  let h;
  t[0] !== l || t[1] !== s ? (h = y => {
    l || c(y), s?.(y);
  }, t[0] = l, t[1] = s, t[2] = h) : h = t[2];
  const p = h;
  let g;
  t[3] !== u || t[4] !== p ? (g = () => p(!u), t[3] = u, t[4] = p, t[5] = g) : g = t[5];
  const f = g;
  let v;
  t[6] !== u || t[7] !== p || t[8] !== f ? (v = {
    expanded: u,
    setExpanded: p,
    toggle: f
  }, t[6] = u, t[7] = p, t[8] = f, t[9] = v) : v = t[9];
  let b;
  return t[10] !== n || t[11] !== v ? (b = I5s(A5s.Provider, {
    value: v,
    children: n
  }), t[10] = n, t[11] = v, t[12] = b) : b = t[12], b;
}
function Yfv(e) {
  const t = x5s(18),
    {
      children: n,
      contentStyle: i,
      leading: r,
      leadingStyle: s,
      rootStyle: o,
      trailing: a,
      trailingStyle: c,
      label: l
    } = e,
    {
      expanded: u,
      setExpanded: h,
      toggle: p
    } = Rmu("LegacyMenu.ExpandableSectionTrigger"),
    g = IM();
  let f;
  t[0] !== u || t[1] !== r ? (f = typeof r == "function" ? r(u) : r, t[0] = u, t[1] = r, t[2] = f) : f = t[2];
  const v = f;
  let b;
  t[3] !== g || t[4] !== u || t[5] !== h ? (b = x => {
    const A = GQe(x.key, g);
    if (A === "end" && !u) {
      x.preventDefault(), x.stopPropagation(), h(!0);
      return;
    }
    A === "start" && u && (x.preventDefault(), x.stopPropagation(), h(!1));
  }, t[3] = g, t[4] = u, t[5] = h, t[6] = b) : b = t[6];
  const y = b,
    w = l ?? (typeof n == "string" ? n : void 0);
  let E;
  return t[7] !== n || t[8] !== i || t[9] !== y || t[10] !== s || t[11] !== v || t[12] !== o || t[13] !== w || t[14] !== p || t[15] !== a || t[16] !== c ? (E = I5s(Emu, {
    closeOnSelect: !1,
    contentStyle: i,
    wideLeftSection: !0,
    leading: v,
    leadingStyle: s,
    rootStyle: o,
    trailing: a,
    trailingStyle: c,
    label: w,
    onKeyDown: y,
    onSelect: p,
    children: n
  }), t[7] = n, t[8] = i, t[9] = y, t[10] = s, t[11] = v, t[12] = o, t[13] = w, t[14] = p, t[15] = a, t[16] = c, t[17] = E) : E = t[17], E;
}
function Xfv(e) {
  const t = x5s(2),
    {
      children: n
    } = e,
    {
      expanded: i
    } = Rmu("LegacyMenu.ExpandableSectionContent");
  if (!i) return null;
  let r;
  return t[0] !== n ? (r = I5s(jfv, {
    children: n
  }), t[0] = n, t[1] = r) : r = t[1], r;
}
var A5s,
  Zfv = W({
    "MenuExpandableSection.js"() {
      "use strict";

      I(), Tyt(), E5s(), JU(), A5s = Vfv(null);
    }
  });
import { jsx as _Ue, jsxs as Qfv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Mmu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Jfv } from "./react-runtime/react/esm-index-production.js";
function evv(e) {
  const t = Mmu(9);
  let n, i, r, s;
  t[0] !== e ? ({
    children: n,
    label: r,
    ignoreSearch: i,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = r ?? (typeof n == "string" ? n : "");
  if (!k5s(o, i, "LegacyMenu.CheckboxItem")) return null;
  let c;
  return t[5] !== n || t[6] !== o || t[7] !== s ? (c = _Ue(tvv, {
    ...s,
    itemLabel: o,
    children: n
  }), t[5] = n, t[6] = o, t[7] = s, t[8] = c) : c = t[8], c;
}
function tvv(e) {
  const t = Mmu(83),
    {
      children: n,
      "data-testid": i,
      checked: r,
      defaultChecked: s,
      onChange: o,
      disabled: a,
      trailing: c,
      description: l,
      tooltip: u,
      tooltipOpenDelay: h,
      tooltipCloseDelay: p,
      tooltipSurface: g,
      closeOnSelect: f,
      itemLabel: v,
      rootStyle: b,
      contentStyle: y,
      trailingStyle: w
    } = e,
    E = s === void 0 ? !1 : s,
    x = a === void 0 ? !1 : a,
    A = h === void 0 ? 0 : h,
    M = p === void 0 ? 0 : p,
    D = g === void 0 ? "default" : g,
    {
      activeIndexStore: L,
      shouldAllowPointerInteraction: O,
      closeMenuLayersOnSelect: F,
      getItemProps: H,
      setIsOpen: B,
      closeOnSelect: G,
      activeDescendantIdPrefix: j
    } = ZAn("LegacyMenu.CheckboxItem"),
    q = eRn(),
    z = QAn(),
    Y = z === "body",
    Z = f ?? G ?? !1,
    [X, K] = Jfv(E),
    Q = r !== void 0,
    te = Q ? r : X,
    ee = v || null;
  let ne;
  t[0] !== ee ? (ne = {
    label: ee
  }, t[0] = ee, t[1] = ne) : ne = t[1];
  const {
      ref: oe,
      index: ce
    } = EMi(ne),
    le = z5i(L, ce),
    ue = aCs();
  let de;
  t[2] !== D ? (de = S0l(D), t[2] = D, t[3] = de) : de = t[3];
  const pe = de;
  let fe;
  t[4] !== F || t[5] !== Z || t[6] !== x || t[7] !== te || t[8] !== Q || t[9] !== o || t[10] !== B ? (fe = () => {
    if (x) return;
    const kt = !te;
    Q || K(kt);
    const bt = {
      defaultPrevented: !1,
      preventDefault: () => {
        bt.defaultPrevented = !0;
      }
    };
    o?.(kt, bt), Z && !bt.defaultPrevented && F(B);
  }, t[4] = F, t[5] = Z, t[6] = x, t[7] = te, t[8] = Q, t[9] = o, t[10] = B, t[11] = fe) : fe = t[11];
  const me = fe;
  let Ce;
  t[12] !== me || t[13] !== O ? (Ce = kt => {
    if (!O(kt.nativeEvent)) {
      kt.preventDefault(), kt.stopPropagation();
      return;
    }
    kt.preventDefault(), kt.stopPropagation(), me();
  }, t[12] = me, t[13] = O, t[14] = Ce) : Ce = t[14];
  const ye = Ce;
  let ke;
  t[15] !== x || t[16] !== me ? (ke = kt => {
    x || (kt.key === "Enter" || kt.key === " ") && (kt.preventDefault(), kt.stopPropagation(), me());
  }, t[15] = x, t[16] = me, t[17] = ke) : ke = t[17];
  const Re = ke;
  let Ne;
  t[18] !== j || t[19] !== H || t[20] !== ye || t[21] !== Re || t[22] !== ce ? (Ne = H({
    ...JAn(j, ce),
    onClick: ye,
    onKeyDown: Re
  }), t[18] = j, t[19] = H, t[20] = ye, t[21] = Re, t[22] = ce, t[23] = Ne) : Ne = t[23];
  const Ke = Ne,
    qe = l != null;
  let je;
  t[24] !== x || t[25] !== le || t[26] !== q || t[27] !== b ? (je = PMi({
    disabled: x,
    focused: le,
    inSubmenu: q
  }, b), t[24] = x, t[25] = le, t[26] = q, t[27] = b, t[28] = je) : je = t[28];
  const it = je,
    Ge = le ? 0 : -1,
    Xe = x || void 0,
    Be = te || void 0,
    dt = x || void 0,
    et = le || void 0,
    Qe = qe || void 0;
  let lt;
  t[29] !== i ? (lt = i ? {
    "data-testid": i
  } : {}, t[29] = i, t[30] = lt) : lt = t[30];
  let xe;
  t[31] !== te || t[32] !== Ke || t[33] !== z || t[34] !== it.className || t[35] !== it.style || t[36] !== Ge || t[37] !== Xe || t[38] !== Be || t[39] !== dt || t[40] !== et || t[41] !== Qe || t[42] !== lt ? (xe = {
    role: "menuitemcheckbox",
    "aria-checked": te,
    tabIndex: Ge,
    "aria-disabled": Xe,
    "data-checked": Be,
    "data-component": "menu-row",
    "data-disabled": dt,
    "data-focused": et,
    "data-has-description": Qe,
    ...lt,
    [ASt]: z,
    className: it.className,
    style: it.style,
    ...Ke
  }, t[31] = te, t[32] = Ke, t[33] = z, t[34] = it.className, t[35] = it.style, t[36] = Ge, t[37] = Xe, t[38] = Be, t[39] = dt, t[40] = et, t[41] = Qe, t[42] = lt, t[43] = xe) : xe = t[43];
  const rt = xe;
  let Ue;
  t[44] !== x || t[45] !== te ? (Ue = _Ue(_1e, {
    checked: te,
    disabled: x
  }), t[44] = x, t[45] = te, t[46] = Ue) : Ue = t[46];
  const mt = Ue;
  let at;
  t[47] === Symbol.for("react.memo_cache_sentinel") ? (at = qws(), t[47] = at) : at = t[47];
  const Je = at;
  let ht;
  t[48] === Symbol.for("react.memo_cache_sentinel") ? (ht = zws(), t[48] = ht) : ht = t[48];
  const Ot = ht;
  let Tt;
  t[49] === Symbol.for("react.memo_cache_sentinel") ? (Tt = Kws(), t[49] = Tt) : Tt = t[49];
  const Wt = Tt;
  let Ht;
  t[50] !== n || t[51] !== l || t[52] !== qe ? (Ht = qe ? Qfv("div", {
    className: Je.className,
    style: Je.style,
    children: [_Ue("div", {
      className: Ot.className,
      style: Ot.style,
      children: n
    }), _Ue("div", {
      className: Wt.className,
      style: Wt.style,
      "data-component": "menu-item-description",
      children: l
    })]
  }) : n, t[50] = n, t[51] = l, t[52] = qe, t[53] = Ht) : Ht = t[53];
  const Pt = Ht;
  let Kt;
  t[54] !== mt || t[55] !== Pt || t[56] !== y || t[57] !== x || t[58] !== c || t[59] !== w ? (Kt = _Ue(RSt, {
    disabled: x,
    leading: mt,
    trailing: c,
    contentStyle: y,
    trailingStyle: w,
    children: Pt
  }), t[54] = mt, t[55] = Pt, t[56] = y, t[57] = x, t[58] = c, t[59] = w, t[60] = Kt) : Kt = t[60];
  const gt = Kt,
    st = u != null && ue != null;
  let tt;
  t[61] !== Y || t[62] !== oe || t[63] !== gt || t[64] !== rt ? (tt = Y ? _Ue("li", {
    ref: oe,
    ...rt,
    children: gt
  }) : _Ue("div", {
    ref: oe,
    ...rt,
    children: gt
  }), t[61] = Y, t[62] = oe, t[63] = gt, t[64] = rt, t[65] = tt) : tt = t[65];
  const St = tt;
  if (st) {
    let kt;
    return t[66] !== St || t[67] !== u || t[68] !== M || t[69] !== A || t[70] !== pe ? (kt = _Ue(iEl, {
      closeDelay: M,
      content: u,
      openDelay: A,
      surfaceStyle: pe,
      children: St
    }), t[66] = St, t[67] = u, t[68] = M, t[69] = A, t[70] = pe, t[71] = kt) : kt = t[71], kt;
  }
  if (u != null) {
    let kt;
    t[72] !== M ? (kt = oCs(M), t[72] = M, t[73] = kt) : kt = t[73];
    let bt;
    t[74] === Symbol.for("react.memo_cache_sentinel") ? (bt = Yks(), t[74] = bt) : bt = t[74];
    let Bt;
    t[75] !== pe ? (Bt = [bt, pe], t[75] = pe, t[76] = Bt) : Bt = t[76];
    let Xt;
    return t[77] !== St || t[78] !== kt || t[79] !== Bt || t[80] !== u || t[81] !== A ? (Xt = _Ue(NDe, {
      content: u,
      placement: "right",
      offset: 6,
      openDelay: A,
      closeDelay: kt,
      sameAxisOnly: !0,
      surfaceStyle: Bt,
      children: St
    }), t[77] = St, t[78] = kt, t[79] = Bt, t[80] = u, t[81] = A, t[82] = Xt) : Xt = t[82], Xt;
  }
  return St;
}
var nvv = W({
  "menu-checkbox-item.js"() {
    "use strict";

    I(), G5(), J_t(), j7t(), L4t(), vUe(), EJe(), V7t(), cX(), q7t(), w5s(), qse(), lbt();
  }
});
import { jsx as ivv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Dmu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as rvv, useState as svv, useContext as ovv, useEffect as avv } from "./react-runtime/react/esm-index-production.js";
function K5i(e) {
  const t = Dmu(11),
    {
      children: n
    } = e,
    [i, r] = svv(null),
    s = bJe();
  let o;
  t[0] !== s ? (o = g => {
    s.cancel(), r(g);
  }, t[0] = s, t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] !== s ? (c = g => {
    s.schedule(() => {
      r(f => f === g ? null : f);
    }, Pmu);
  }, t[2] = s, t[3] = c) : c = t[3];
  const l = c;
  let u;
  t[4] !== i || t[5] !== l || t[6] !== a ? (u = {
    activeId: i,
    markOpen: a,
    markClosed: l
  }, t[4] = i, t[5] = l, t[6] = a, t[7] = u) : u = t[7];
  const h = u;
  let p;
  return t[8] !== n || t[9] !== h ? (p = ivv(R5s.Provider, {
    value: h,
    children: n
  }), t[8] = n, t[9] = h, t[10] = p) : p = t[10], p;
}
function cvv(e, t) {
  const n = Dmu(8),
    i = ovv(R5s),
    r = i?.markOpen,
    s = i?.markClosed;
  let o, a;
  n[0] !== t || n[1] !== s || n[2] !== r || n[3] !== e ? (o = () => {
    if (!(!t || e == null || r == null || s == null)) return r(e), () => s(e);
  }, a = [t, e, r, s], n[0] = t, n[1] = s, n[2] = r, n[3] = e, n[4] = o, n[5] = a) : (o = n[4], a = n[5]), avv(o, a);
  const c = i?.activeId ?? null;
  let l;
  return n[6] !== c ? (l = {
    activeId: c
  }, n[6] = c, n[7] = l) : l = n[7], l;
}
var Pmu,
  R5s,
  M5s = W({
    "menu-active-submenu.js"() {
      "use strict";

      I(), IAn(), Pmu = 300, R5s = rvv(null);
    }
  }),
  Y5i,
  D5s,
  Lmu,
  X5i,
  P5s,
  Nmu,
  Omu,
  Fmu,
  Bmu,
  Umu,
  $mu,
  L5s = W({
    "tokens.js"() {
      "use strict";

      I(), Y5i = {
        text: {
          primary: "var(--vscode-foreground)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 74%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 60%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 36%, transparent)",
          invert: "var(--vscode-editor-background)",
          active: "var(--vscode-list-activeSelectionForeground)",
          focused: "var(--vscode-list-focusForeground)",
          redPrimary: "var(--vscode-charts-red)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 78%, transparent)",
          yellowPrimary: "var(--vscode-charts-yellow)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 78%, transparent)",
          greenPrimary: "var(--vscode-charts-green)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 78%, transparent)",
          magentaPrimary: "var(--vscode-charts-purple)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 78%, transparent)",
          cyanPrimary: "var(--vscode-charts-blue)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 78%, transparent)",
          orangePrimary: "var(--vscode-charts-orange)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 78%, transparent)",
          link: "var(--cursor-text-link)"
        },
        icon: {
          primary: "var(--vscode-foreground)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 66%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 52%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 28%, transparent)",
          redPrimary: "var(--vscode-charts-red)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 70%, transparent)",
          yellowPrimary: "var(--vscode-charts-yellow)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 70%, transparent)",
          greenPrimary: "var(--vscode-charts-green)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 70%, transparent)",
          magentaPrimary: "var(--vscode-charts-purple)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 70%, transparent)",
          cyanPrimary: "var(--vscode-charts-blue)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 70%, transparent)",
          orangePrimary: "var(--vscode-charts-orange)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 70%, transparent)",
          purplePrimary: "var(--vscode-charts-purple)",
          purpleSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 70%, transparent)",
          accentPrimary: "var(--vscode-button-background)",
          accentSecondary: "color-mix(in srgb, var(--vscode-button-background) 70%, transparent)"
        },
        bg: {
          primary: "color-mix(in srgb, var(--vscode-foreground) 20%, transparent)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 14%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 8%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          quinary: "color-mix(in srgb, var(--vscode-foreground) 4%, transparent)",
          elevated: "var(--vscode-dropdown-background, var(--vscode-quickInput-background))",
          card: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          input: "var(--vscode-input-background)",
          chrome: "var(--vscode-terminal-background, var(--vscode-panel-background, var(--vscode-sideBar-background)))",
          editor: "var(--vscode-editor-background)",
          sidebar: "var(--vscode-sideBar-background)",
          diffInserted: "var(--vscode-diffEditor-insertedLineBackground)",
          diffRemoved: "var(--vscode-diffEditor-removedLineBackground)",
          active: "var(--vscode-list-activeSelectionBackground)",
          focused: "var(--vscode-list-focusBackground)",
          redPrimary: "var(--vscode-charts-red)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 12%, transparent)",
          yellowPrimary: "var(--vscode-charts-yellow)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 12%, transparent)",
          greenPrimary: "var(--vscode-charts-green)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 12%, transparent)",
          magentaPrimary: "var(--vscode-charts-purple)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 12%, transparent)",
          cyanPrimary: "var(--vscode-charts-blue)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 12%, transparent)",
          orangePrimary: "var(--vscode-charts-orange)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 12%, transparent)",
          purplePrimary: "var(--vscode-charts-purple)",
          purpleSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 12%, transparent)",
          purpleTertiary: "color-mix(in srgb, var(--vscode-charts-purple) 8%, transparent)"
        },
        stroke: {
          primary: "color-mix(in srgb, var(--vscode-foreground) 20%, transparent)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 12%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          focused: "var(--vscode-focusBorder)",
          accent: "color-mix(in srgb, var(--vscode-button-background) 56%, transparent)",
          redPrimary: "color-mix(in srgb, var(--vscode-charts-red) 56%, transparent)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 32%, transparent)",
          yellowPrimary: "color-mix(in srgb, var(--vscode-charts-yellow) 56%, transparent)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 32%, transparent)",
          greenPrimary: "color-mix(in srgb, var(--vscode-charts-green) 56%, transparent)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 32%, transparent)",
          magentaPrimary: "color-mix(in srgb, var(--vscode-charts-purple) 56%, transparent)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 32%, transparent)",
          cyanPrimary: "color-mix(in srgb, var(--vscode-charts-blue) 56%, transparent)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 32%, transparent)",
          orangePrimary: "color-mix(in srgb, var(--vscode-charts-orange) 56%, transparent)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 32%, transparent)"
        },
        shadow: {
          primary: "var(--vscode-widget-shadow)",
          secondary: "color-mix(in srgb, var(--vscode-widget-shadow) 60%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent)"
        },
        boxShadow: {
          sm: "0 2px 8px 0px var(--cursor-shadow-secondary)",
          base: "0 0 8px 2px var(--cursor-shadow-primary)",
          soft: "0 0 8px 2px var(--cursor-shadow-tertiary)",
          popup: "0 3px 8px var(--cursor-shadow-secondary), 0 2px 5px var(--cursor-shadow-secondary), 0 1px 1px var(--cursor-shadow-secondary)",
          lg: "0 0 4px 0 oklch(1 0 0 / 0.05) inset, 0 0 3px 0 var(--cursor-shadow-secondary), 0 16px 24px 0 var(--cursor-shadow-tertiary)",
          xl: "0 0 4px 0 oklch(1 0 0 / 0.05) inset, 0 0 6px 8px var(--cursor-shadow-secondary), 0 24px 16px 6px var(--cursor-shadow-tertiary)",
          workbench: "0 0 8px 2px color-mix(in srgb, var(--vscode-widget-shadow) 40%, transparent)"
        },
        fontFamily: {
          sans: "var(--cursor-font-family, var(--vscode-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif))",
          mono: "var(--cursor-font-family-mono, var(--monaco-monospace-font, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace))"
        },
        scrollbar: {
          verticalSize: "var(--vscode-scrollbar-vertical-size, 14px)",
          horizontalSize: "var(--vscode-scrollbar-horizontal-size, 12px)",
          thumbBackground: "var(--vscode-scrollbarSlider-background)",
          thumbHoverBackground: "var(--vscode-scrollbarSlider-hoverBackground)",
          thumbActiveBackground: "var(--vscode-scrollbarSlider-activeBackground)"
        },
        syntax: {
          foreground: "oklch(0.878 0.01 286.202)",
          background: "oklch(0.209 0 0)",
          keyword: "oklch(0.811 0.079 191.639)",
          string: "oklch(0.769 0.132 329.919)",
          function: "oklch(0.805 0.097 58.138)",
          number: "oklch(0.849 0.086 80.222)",
          comment: "oklch(0.919 0 0 / 0.369)",
          constant: "oklch(0.854 0.131 83.385)",
          parameter: "oklch(0.878 0.01 286.202)",
          punctuation: "oklch(0.878 0.01 286.202)",
          link: "oklch(0.799 0.106 249.274)",
          stringExpression: "oklch(0.769 0.132 329.919)"
        },
        button: {
          background: "var(--vscode-button-background)",
          foreground: "var(--vscode-button-foreground)",
          hoverBackground: "var(--vscode-button-hoverBackground)",
          secondaryBackground: "var(--vscode-button-secondaryBackground)",
          secondaryForeground: "var(--vscode-button-secondaryForeground)",
          secondaryHoverBackground: "var(--vscode-button-secondaryHoverBackground)"
        }
      }, D5s = {
        primary: "var(--cursor-text-primary)",
        secondary: "var(--cursor-text-secondary)",
        tertiary: "var(--cursor-text-tertiary)",
        quaternary: "var(--cursor-text-quaternary)",
        invert: "var(--cursor-text-invert)",
        media: "var(--cursor-text-media)",
        active: "var(--cursor-text-active)",
        focused: "var(--cursor-text-focused)",
        gitAddedPrimary: "var(--cursor-text-git-added-primary)",
        gitAddedSecondary: "var(--cursor-text-git-added-secondary)",
        gitAddedTertiary: "var(--cursor-text-git-added-tertiary)",
        gitAddedQuaternary: "var(--cursor-text-git-added-quaternary)",
        gitModifiedPrimary: "var(--cursor-text-git-modified-primary)",
        gitModifiedSecondary: "var(--cursor-text-git-modified-secondary)",
        gitModifiedTertiary: "var(--cursor-text-git-modified-tertiary)",
        gitModifiedQuaternary: "var(--cursor-text-git-modified-quaternary)",
        gitRemovedPrimary: "var(--cursor-text-git-removed-primary)",
        gitRemovedSecondary: "var(--cursor-text-git-removed-secondary)",
        gitRemovedTertiary: "var(--cursor-text-git-removed-tertiary)",
        gitRemovedQuaternary: "var(--cursor-text-git-removed-quaternary)",
        gitUntrackedPrimary: "var(--cursor-text-git-untracked-primary)",
        gitUntrackedSecondary: "var(--cursor-text-git-untracked-secondary)",
        gitUntrackedTertiary: "var(--cursor-text-git-untracked-tertiary)",
        gitUntrackedQuaternary: "var(--cursor-text-git-untracked-quaternary)",
        redPrimary: "var(--cursor-text-red-primary)",
        redSecondary: "var(--cursor-text-red-secondary)",
        yellowPrimary: "var(--cursor-text-yellow-primary)",
        yellowSecondary: "var(--cursor-text-yellow-secondary)",
        greenPrimary: "var(--cursor-text-green-primary)",
        greenSecondary: "var(--cursor-text-green-secondary)",
        magentaPrimary: "var(--cursor-text-magenta-primary)",
        magentaSecondary: "var(--cursor-text-magenta-secondary)",
        cyanPrimary: "var(--cursor-text-cyan-primary)",
        cyanSecondary: "var(--cursor-text-cyan-secondary)",
        orangePrimary: "var(--cursor-text-orange-primary)",
        orangeSecondary: "var(--cursor-text-orange-secondary)",
        link: "var(--cursor-text-link)"
      }, Lmu = {
        1: 1,
        2: 2
      }, X5i = {
        instant: 50,
        fast: 100,
        normal: 150,
        slow: 200,
        slower: 300
      }, P5s = {
        default: "ease",
        in: "ease-in",
        out: "ease-out",
        inOut: "ease-in-out",
        inStrong: "cubic-bezier(0.895, 0.03, 0.685, 0.22)",
        outStrong: "cubic-bezier(0.165, 0.84, 0.44, 1)",
        outCubic: "cubic-bezier(0.215, 0.61, 0.355, 1)",
        outQuint: "cubic-bezier(0.16, 1, 0.3, 1)",
        inOutStrong: "cubic-bezier(0.77, 0, 0.175, 1)"
      }, Nmu = {
        "ne-0.25": -1,
        "ne-0.5": -2,
        "ne-0.75": -3,
        "ne-1": -4,
        "ne-1.25": -5,
        "ne-1.5": -6,
        "ne-1.75": -7,
        "ne-2": -8,
        "ne-2.25": -9,
        "ne-2.5": -10,
        "ne-2.75": -11,
        "ne-3": -12,
        "ne-3.25": -13,
        "ne-3.5": -14,
        "ne-3.75": -15,
        "ne-4": -16,
        "ne-4.25": -17,
        "ne-4.5": -18,
        "ne-4.75": -19,
        "ne-5": -20,
        "0.25": 1,
        "0.5": 2,
        "0.75": 3,
        1: 4,
        "1.25": 5,
        "1.5": 6,
        "1.75": 7,
        2: 8,
        "2.25": 9,
        "2.5": 10,
        "2.75": 11,
        3: 12,
        "3.25": 13,
        "3.5": 14,
        "3.75": 15,
        4: 16,
        "4.25": 17,
        "4.5": 18,
        "4.75": 19,
        5: 20,
        "5.5": 22,
        6: 24,
        "6.5": 26,
        7: 28,
        "7.5": 30,
        8: 32,
        "8.5": 34,
        9: 36,
        "9.5": 38,
        10: 40,
        11: 44,
        12: 48,
        13: 52,
        14: 56,
        15: 60,
        16: 64,
        17: 68,
        18: 72,
        19: 76,
        20: 80
      }, Omu = {
        none: 0,
        xs: 2,
        sm: 4,
        base: 6,
        lg: 8,
        xl: 12,
        "2xl": 14,
        "3xl": 16,
        "4xl": 18,
        full: 9999
      }, Fmu = {
        xs: 20,
        sm: 24,
        base: 28,
        lg: 32
      }, Bmu = {
        xs: 11,
        sm: 12,
        base: 13,
        lg: 14
      }, Umu = {
        xs: 14,
        sm: 16,
        base: 18,
        lg: 22
      }, $mu = {
        xs: .07,
        sm: 0,
        base: -.08,
        lg: -.15,
        xl: .08,
        "2xl": -.46,
        "3xl": -.26
      };
    }
  });
function Hmu(e) {
  const [t, n] = e.split("-");
  switch (t) {
    case "top":
    case "right":
    case "bottom":
    case "left":
      return {
        side: t,
        alignment: n === "start" || n === "end" ? n : void 0
      };
    default:
      throw new Error(`Unsupported floating placement: ${e}`);
  }
}
function lvv(e) {
  const {
    side: t,
    alignment: n
  } = Hmu(e);
  switch (t) {
    case "top":
      return `${Wmu(n)} bottom`;
    case "right":
      return `left ${Gmu(n)}`;
    case "bottom":
      return `${Wmu(n)} top`;
    case "left":
      return `right ${Gmu(n)}`;
  }
}
function uvv(e, t = {}) {
  const {
      side: n
    } = Hmu(e),
    i = t.offset ?? Vmu,
    r = t.scale ?? jmu;
  switch (n) {
    case "top":
      return `translate3d(0, ${i}px, 0) scale(${r})`;
    case "right":
      return `translate3d(-${i}px, 0, 0) scale(${r})`;
    case "bottom":
      return `translate3d(0, -${i}px, 0) scale(${r})`;
    case "left":
      return `translate3d(${i}px, 0, 0) scale(${r})`;
  }
}
function dvv(e, t) {
  return {
    opacity: 0,
    transform: uvv(e, t)
  };
}
function hvv(e) {
  return {
    transformOrigin: lvv(e),
    transitionTimingFunction: qmu
  };
}