function Fen({
  children: r,
  "data-testid": e,
  "aria-haspopup": a,
  "aria-expanded": s,
  mentionMenuFlatIndex: l,
  disabled: u = !1,
  onMouseDown: p,
  onAuxClick: m,
  onSelect: b,
  onKeyDown: g,
  leading: _,
  trailing: k,
  tooltip: x,
  tooltipDisabled: C = !1,
  tooltipOpenDelay: E = 0,
  tooltipCloseDelay: A = 0,
  tooltipSurface: $ = "default",
  closeOnSelect: I,
  description: R,
  rootStyle: M,
  leadingStyle: P,
  contentStyle: j,
  trailingStyle: L,
  variant: z = "default",
  trailingVisibility: B = "always",
  selected: F = !1,
  radioChecked: q,
  indent: H = !1,
  wideLeftSection: Z = !1,
  draggable: V,
  ref: K,
  itemLabel: X,
  referenceRef: J,
  itemPropsTransform: te,
  trailingAccessory: ne,
  contextPart: ie
}) {
  const {
      activeIndexStore: W,
      shouldAllowPointerInteraction: oe,
      closeMenuLayersOnSelect: le,
      setIsOpen: Q,
      getItemProps: ce,
      closeOnSelect: de,
      virtualFocus: pe,
      activeDescendantIdPrefix: ye
    } = Cee(ie),
    ue = Eee(),
    ge = kee(),
    we = Bd(),
    Ce = ge === "body",
    Ae = I ?? de ?? !0,
    {
      ref: Se,
      index: je
    } = ufe({
      label: X || null
    }),
    He = s0e(W, je),
    [Ue, et] = ZXn(!1),
    ut = ZOe(),
    nt = aY(null),
    Ve = j2i(),
    Ie = V != null,
    De = V?.mode === "pointer",
    Ze = D2i(E8.subscribe, E8.isDragActive, E8.isDragActive),
    Ge = aY(null),
    at = aY(null),
    Me = aY(null),
    We = aY(null),
    re = aY(!1),
    [Je, rt] = ZXn(null),
    {
      ref: lt,
      isDragging: Fe
    } = OKr({
      id: V?.id ?? `menu-item-${Ve}`,
      data: V?.data ?? NPi,
      disabled: !Ie || De || (V?.disabled ?? !1),
      dragImageOffset: V?.dragImageOffset,
      onDragStart: V?.onDragStart,
      onDragEnd: V?.onDragEnd
    }),
    ze = ev([Se, J, K, Ie && !De ? lt : null]),
    Re = iY(Vn => {
      nt.current = Vn;
    }, []),
    vt = L2i(() => ({
      setSubMenuOpen: et,
      isSubMenuOpen: Ue,
      registerSubMenuOpener: Re
    }), [Ue, Re]),
    Rt = $en($);
  P2i(() => () => {
    Ge.current?.(), Me.current != null && cancelAnimationFrame(Me.current);
  }, []);
  const ht = iY(() => {
      Me.current = null;
      const Vn = at.current,
        mr = We.current;
      !Vn || !mr || (Vn.style.transform = `translate3d(${mr.x + 8}px, ${mr.y + 8}px, 0)`);
    }, []),
    wt = iY(Vn => {
      We.current = Vn, Me.current == null && (Me.current = requestAnimationFrame(ht));
    }, [ht]),
    dn = iY(Vn => {
      at.current = Vn, ht();
    }, [ht]),
    Vt = i(() => {
      if (u) return;
      const Vn = {
        defaultPrevented: !1,
        preventDefault: i(() => {
          Vn.defaultPrevented = !0;
        }, "preventDefault")
      };
      b?.(Vn), Ae && !Vn.defaultPrevented && le(Q);
    }, "handleSelect"),
    bn = i(Vn => {
      if (re.current) {
        re.current = !1, Vn.preventDefault(), Vn.stopPropagation();
        return;
      }
      if (!oe(Vn.nativeEvent)) {
        Vn.preventDefault(), Vn.stopPropagation();
        return;
      }
      Vt();
    }, "handleClick"),
    St = iY(Vn => {
      if (!oe(Vn.nativeEvent)) {
        Vn.preventDefault(), Vn.stopPropagation();
        return;
      }
      if (p?.(Vn), !Vn.defaultPrevented) {
        if (De && V != null && !V.disabled && Vn.button === 0) {
          Ge.current?.();
          const mr = E8.getInstance(),
            Ji = Vn.currentTarget,
            Ca = {
              clientX: Vn.clientX,
              clientY: Vn.clientY,
              isDragging: !1
            },
            fa = i(() => {
              document.removeEventListener("mousemove", po, !0), document.removeEventListener("mouseup", fs, !0), Me.current != null && (cancelAnimationFrame(Me.current), Me.current = null), We.current = null, Ge.current = null, mr.clearData(), setTimeout(() => {
                re.current = !1;
              }, 0);
            }, "cleanupPointerDrag"),
            po = i(to => {
              const Dc = to.clientX - Ca.clientX,
                Zo = to.clientY - Ca.clientY;
              if (!(!Ca.isDragging && Math.hypot(Dc, Zo) < 4)) {
                if (!Ca.isDragging) {
                  Ca.isDragging = !0, re.current = !0, mr.setData(V.data);
                  const bo = Ji.getBoundingClientRect().width;
                  wt({
                    x: to.clientX,
                    y: to.clientY
                  }), rt(bo), V.onPointerDragStart?.(to);
                }
                to.preventDefault(), wt({
                  x: to.clientX,
                  y: to.clientY
                }), V.onPointerDragMove?.(to);
              }
            }, "handleMouseMove"),
            fs = i(to => {
              if (!Ca.isDragging) {
                fa();
                return;
              }
              to.preventDefault(), rt(null), V.onPointerDragEnd?.(to), fa();
            }, "handleMouseUp");
          Ge.current = fa, document.addEventListener("mousemove", po, !0), document.addEventListener("mouseup", fs, !0);
        }
        pe && !Ie && Vn.preventDefault();
      }
    }, [V, Ie, De, p, wt, oe, pe]),
    qt = iY(Vn => {
      if (!oe(Vn.nativeEvent)) {
        Vn.preventDefault(), Vn.stopPropagation();
        return;
      }
      m?.(Vn);
    }, [m, oe]),
    fn = i(Vn => {
      u || (g?.(Vn), !Vn.defaultPrevented && ((Vn.key === "Enter" || Vn.key === " ") && (Vn.preventDefault(), Vn.stopPropagation(), Vt()), V$(Vn.key, we) === "end" && nt.current && (Vn.preventDefault(), Vn.stopPropagation(), nt.current())));
    }, "handleKeyDown"),
    Rn = ce({
      ...xee(ye, je),
      onClick: bn,
      onKeyDown: fn,
      onMouseDown: St,
      onAuxClick: qt
    }),
    Hn = te?.(Rn) ?? Rn,
    Gt = k != null ? VM(BXr.Provider, {
      value: vt,
      children: k
    }) : void 0,
    vn = UOe(),
    On = GOe(),
    Bn = WOe(),
    pr = R != null ? aAt("div", {
      className: vn.className,
      style: vn.style,
      children: [VM("div", {
        className: On.className,
        style: On.style,
        children: r
      }), VM("div", {
        className: Bn.className,
        style: Bn.style,
        "data-component": "menu-item-description",
        children: R
      })]
    }) : r,
    on = C || Ze || Ue,
    zn = B === "focused" && (Ze || !He),
    gn = c0e({
      disabled: u,
      expanded: s === !0,
      focused: !Ze && He,
      indent: H,
      inSubmenu: ue,
      selected: F,
      variant: z
    }, M),
    Ke = {
      role: q === void 0 ? "menuitem" : "menuitemradio",
      tabIndex: He ? 0 : -1,
      ...(q !== void 0 ? {
        "aria-checked": q
      } : {}),
      ...(a !== void 0 ? {
        "aria-haspopup": a
      } : {}),
      ...(s !== void 0 ? {
        "aria-expanded": s
      } : {}),
      "aria-disabled": u || void 0,
      "data-component": "menu-row",
      "data-expanded": s === !0 || void 0,
      draggable: De ? !1 : void 0,
      "data-disabled": u || void 0,
      "data-focused": !Ze && He ? !0 : void 0,
      "data-menu-draggable": Ie || void 0,
      "data-selected": F || void 0,
      "data-has-description": R != null || void 0,
      "data-variant": z !== "default" ? z : void 0,
      "data-indent": H || void 0,
      "data-wide-left": Z || void 0,
      "data-dragging": Fe || Je != null || void 0,
      ...(e ? {
        "data-testid": e
      } : {}),
      ...(l !== void 0 ? {
        "data-mention-menu-flat-index": String(l)
      } : {}),
      [vee]: ge,
      className: gn.className,
      style: gn.style,
      ...Hn
    },
    $r = {
      className: "ui-u96u03 ui-47corl ui-ixxii4 ui-13vifvy ui-u1ixa1 ui-1so62im ui-18ivbjn"
    },
    Dr = Je != null && V?.preview != null ? F2i(VM("div", {
      "aria-hidden": "true",
      ref: dn,
      className: $r.className,
      style: {
        ...$r.style,
        width: Je
      },
      children: V.preview
    }), document.body) : null,
    Hi = Ce ? aAt("li", {
      ref: ze,
      ...Ke,
      children: [VM(pj, {
        disabled: u,
        leading: _,
        trailing: Gt,
        trailingAccessory: ne,
        trailingHidden: zn,
        wideLeft: Z,
        leadingStyle: P,
        contentStyle: j,
        trailingStyle: L,
        children: pr
      }), Dr]
    }) : aAt("div", {
      ref: ze,
      ...Ke,
      children: [VM(pj, {
        disabled: u,
        leading: _,
        trailing: Gt,
        trailingAccessory: ne,
        trailingHidden: zn,
        wideLeft: Z,
        leadingStyle: P,
        contentStyle: j,
        trailingStyle: L,
        children: pr
      }), Dr]
    });
  return x != null ? VM(See, {
    closeDelay: A,
    content: on ? null : x,
    disabled: on,
    openDelay: E,
    surfaceStyle: Rt,
    children: Hi
  }) : Hi;
}
i(Fen, "MenuItemInner");
var UXr = T2i(null);
function Oen(r) {
  const e = $2i(UXr);
  if (!e) throw new Error(`${r} must be used within LegacyMenu.ExpandableSection`);
  return e;
}
i(Oen, "useExpandableSectionContext");
function GXr(r) {
  const e = nAt(13),
    {
      children: a,
      defaultExpanded: s,
      expanded: l,
      onExpandedChange: u
    } = r,
    p = s === void 0 ? !1 : s,
    [m, b] = I2i(p),
    g = l !== void 0,
    _ = g ? l : m;
  let k;
  e[0] !== g || e[1] !== u ? (k = i(I => {
    g || b(I), u?.(I);
  }, "t2"), e[0] = g, e[1] = u, e[2] = k) : k = e[2];
  const x = k;
  let C;
  e[3] !== _ || e[4] !== x ? (C = i(() => x(!_), "t3"), e[3] = _, e[4] = x, e[5] = C) : C = e[5];
  const E = C;
  let A;
  e[6] !== _ || e[7] !== x || e[8] !== E ? (A = {
    expanded: _,
    setExpanded: x,
    toggle: E
  }, e[6] = _, e[7] = x, e[8] = E, e[9] = A) : A = e[9];
  let $;
  return e[10] !== a || e[11] !== A ? ($ = oAt(UXr.Provider, {
    value: A,
    children: a
  }), e[10] = a, e[11] = A, e[12] = $) : $ = e[12], $;
}
i(GXr, "MenuExpandableSection");
function WXr(r) {
  const e = nAt(18),
    {
      children: a,
      contentStyle: s,
      leading: l,
      leadingStyle: u,
      rootStyle: p,
      trailing: m,
      trailingStyle: b,
      label: g
    } = r,
    {
      expanded: _,
      setExpanded: k,
      toggle: x
    } = Oen("LegacyMenu.ExpandableSectionTrigger"),
    C = Bd();
  let E;
  e[0] !== _ || e[1] !== l ? (E = typeof l == "function" ? l(_) : l, e[0] = _, e[1] = l, e[2] = E) : E = e[2];
  const A = E;
  let $;
  e[3] !== C || e[4] !== _ || e[5] !== k ? ($ = i(P => {
    const j = V$(P.key, C);
    if (j === "end" && !_) {
      P.preventDefault(), P.stopPropagation(), k(!0);
      return;
    }
    j === "start" && _ && (P.preventDefault(), P.stopPropagation(), k(!1));
  }, "t2"), e[3] = C, e[4] = _, e[5] = k, e[6] = $) : $ = e[6];
  const I = $,
    R = g ?? (typeof a == "string" ? a : void 0);
  let M;
  return e[7] !== a || e[8] !== s || e[9] !== I || e[10] !== u || e[11] !== A || e[12] !== p || e[13] !== R || e[14] !== x || e[15] !== m || e[16] !== b ? (M = oAt(Den, {
    closeOnSelect: !1,
    contentStyle: s,
    wideLeftSection: !0,
    leading: A,
    leadingStyle: u,
    rootStyle: p,
    trailing: m,
    trailingStyle: b,
    label: R,
    onKeyDown: I,
    onSelect: x,
    children: a
  }), e[7] = a, e[8] = s, e[9] = I, e[10] = u, e[11] = A, e[12] = p, e[13] = R, e[14] = x, e[15] = m, e[16] = b, e[17] = M) : M = e[17], M;
}
i(WXr, "MenuExpandableSectionTrigger");
function HXr(r) {
  const e = nAt(2),
    {
      children: a
    } = r,
    {
      expanded: s
    } = Oen("LegacyMenu.ExpandableSectionContent");
  if (!s) return null;
  let l;
  return e[0] !== a ? (l = oAt(iwi, {
    children: a
  }), e[0] = a, e[1] = l) : l = e[1], l;
}
i(HXr, "MenuExpandableSectionContent"), w1();
function VXr(r) {
  const e = eYn(9);
  let a, s, l, u;
  e[0] !== r ? ({
    children: a,
    label: l,
    ignoreSearch: s,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const p = l ?? (typeof a == "string" ? a : "");
  if (!XOe(p, s, "LegacyMenu.CheckboxItem")) return null;
  let b;
  return e[5] !== a || e[6] !== p || e[7] !== u ? (b = ET(ZXr, {
    ...u,
    itemLabel: p,
    children: a
  }), e[5] = a, e[6] = p, e[7] = u, e[8] = b) : b = e[8], b;
}
i(VXr, "MenuCheckboxItem");
function ZXr(r) {
  const e = eYn(83),
    {
      children: a,
      "data-testid": s,
      checked: l,
      defaultChecked: u,
      onChange: p,
      disabled: m,
      trailing: b,
      description: g,
      tooltip: _,
      tooltipOpenDelay: k,
      tooltipCloseDelay: x,
      tooltipSurface: C,
      closeOnSelect: E,
      itemLabel: A,
      rootStyle: $,
      contentStyle: I,
      trailingStyle: R
    } = r,
    M = u === void 0 ? !1 : u,
    P = m === void 0 ? !1 : m,
    j = k === void 0 ? 0 : k,
    L = x === void 0 ? 0 : x,
    z = C === void 0 ? "default" : C,
    {
      activeIndexStore: B,
      shouldAllowPointerInteraction: F,
      closeMenuLayersOnSelect: q,
      getItemProps: H,
      setIsOpen: Z,
      closeOnSelect: V,
      activeDescendantIdPrefix: K
    } = Cee("LegacyMenu.CheckboxItem"),
    X = Eee(),
    J = kee(),
    te = J === "body",
    ne = E ?? V ?? !1,
    [ie, W] = awi(M),
    oe = l !== void 0,
    le = oe ? l : ie,
    Q = A || null;
  let ce;
  e[0] !== Q ? (ce = {
    label: Q
  }, e[0] = Q, e[1] = ce) : ce = e[1];
  const {
      ref: de,
      index: pe
    } = ufe(ce),
    ye = s0e(B, pe),
    ue = ZOe();
  let ge;
  e[2] !== z ? (ge = $en(z), e[2] = z, e[3] = ge) : ge = e[3];
  const we = ge;
  let Ce;
  e[4] !== q || e[5] !== ne || e[6] !== P || e[7] !== le || e[8] !== oe || e[9] !== p || e[10] !== Z ? (Ce = i(() => {
    if (P) return;
    const Hn = !le;
    oe || W(Hn);
    const Gt = {
      defaultPrevented: !1,
      preventDefault: i(() => {
        Gt.defaultPrevented = !0;
      }, "preventDefault")
    };
    p?.(Hn, Gt), ne && !Gt.defaultPrevented && q(Z);
  }, "t9"), e[4] = q, e[5] = ne, e[6] = P, e[7] = le, e[8] = oe, e[9] = p, e[10] = Z, e[11] = Ce) : Ce = e[11];
  const Ae = Ce;
  let Se;
  e[12] !== Ae || e[13] !== F ? (Se = i(Hn => {
    if (!F(Hn.nativeEvent)) {
      Hn.preventDefault(), Hn.stopPropagation();
      return;
    }
    Hn.preventDefault(), Hn.stopPropagation(), Ae();
  }, "t10"), e[12] = Ae, e[13] = F, e[14] = Se) : Se = e[14];
  const je = Se;
  let He;
  e[15] !== P || e[16] !== Ae ? (He = i(Hn => {
    P || (Hn.key === "Enter" || Hn.key === " ") && (Hn.preventDefault(), Hn.stopPropagation(), Ae());
  }, "t11"), e[15] = P, e[16] = Ae, e[17] = He) : He = e[17];
  const Ue = He;
  let et;
  e[18] !== K || e[19] !== H || e[20] !== je || e[21] !== Ue || e[22] !== pe ? (et = H({
    ...xee(K, pe),
    onClick: je,
    onKeyDown: Ue
  }), e[18] = K, e[19] = H, e[20] = je, e[21] = Ue, e[22] = pe, e[23] = et) : et = e[23];
  const ut = et,
    nt = g != null;
  let Ve;
  e[24] !== P || e[25] !== ye || e[26] !== X || e[27] !== $ ? (Ve = c0e({
    disabled: P,
    focused: ye,
    inSubmenu: X
  }, $), e[24] = P, e[25] = ye, e[26] = X, e[27] = $, e[28] = Ve) : Ve = e[28];
  const Ie = Ve,
    De = ye ? 0 : -1,
    Ze = P || void 0,
    Ge = le || void 0,
    at = P || void 0,
    Me = ye || void 0,
    We = nt || void 0;
  let re;
  e[29] !== s ? (re = s ? {
    "data-testid": s
  } : {}, e[29] = s, e[30] = re) : re = e[30];
  let Je;
  e[31] !== le || e[32] !== ut || e[33] !== J || e[34] !== Ie.className || e[35] !== Ie.style || e[36] !== De || e[37] !== Ze || e[38] !== Ge || e[39] !== at || e[40] !== Me || e[41] !== We || e[42] !== re ? (Je = {
    role: "menuitemcheckbox",
    "aria-checked": le,
    tabIndex: De,
    "aria-disabled": Ze,
    "data-checked": Ge,
    "data-component": "menu-row",
    "data-disabled": at,
    "data-focused": Me,
    "data-has-description": We,
    ...re,
    [vee]: J,
    className: Ie.className,
    style: Ie.style,
    ...ut
  }, e[31] = le, e[32] = ut, e[33] = J, e[34] = Ie.className, e[35] = Ie.style, e[36] = De, e[37] = Ze, e[38] = Ge, e[39] = at, e[40] = Me, e[41] = We, e[42] = re, e[43] = Je) : Je = e[43];
  const rt = Je;
  let lt;
  e[44] !== P || e[45] !== le ? (lt = ET(b8, {
    checked: le,
    disabled: P
  }), e[44] = P, e[45] = le, e[46] = lt) : lt = e[46];
  const Fe = lt;
  let ze;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (ze = UOe(), e[47] = ze) : ze = e[47];
  const Re = ze;
  let vt;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (vt = GOe(), e[48] = vt) : vt = e[48];
  const Rt = vt;
  let ht;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (ht = WOe(), e[49] = ht) : ht = e[49];
  const wt = ht;
  let dn;
  e[50] !== a || e[51] !== g || e[52] !== nt ? (dn = nt ? owi("div", {
    className: Re.className,
    style: Re.style,
    children: [ET("div", {
      className: Rt.className,
      style: Rt.style,
      children: a
    }), ET("div", {
      className: wt.className,
      style: wt.style,
      "data-component": "menu-item-description",
      children: g
    })]
  }) : a, e[50] = a, e[51] = g, e[52] = nt, e[53] = dn) : dn = e[53];
  const Vt = dn;
  let bn;
  e[54] !== Fe || e[55] !== Vt || e[56] !== I || e[57] !== P || e[58] !== b || e[59] !== R ? (bn = ET(pj, {
    disabled: P,
    leading: Fe,
    trailing: b,
    contentStyle: I,
    trailingStyle: R,
    children: Vt
  }), e[54] = Fe, e[55] = Vt, e[56] = I, e[57] = P, e[58] = b, e[59] = R, e[60] = bn) : bn = e[60];
  const St = bn,
    qt = _ != null && ue != null;
  let fn;
  e[61] !== te || e[62] !== de || e[63] !== St || e[64] !== rt ? (fn = te ? ET("li", {
    ref: de,
    ...rt,
    children: St
  }) : ET("div", {
    ref: de,
    ...rt,
    children: St
  }), e[61] = te, e[62] = de, e[63] = St, e[64] = rt, e[65] = fn) : fn = e[65];
  const Rn = fn;
  if (qt) {
    let Hn;
    return e[66] !== Rn || e[67] !== _ || e[68] !== L || e[69] !== j || e[70] !== we ? (Hn = ET(Len, {
      closeDelay: L,
      content: _,
      openDelay: j,
      surfaceStyle: we,
      children: Rn
    }), e[66] = Rn, e[67] = _, e[68] = L, e[69] = j, e[70] = we, e[71] = Hn) : Hn = e[71], Hn;
  }
  if (_ != null) {
    let Hn;
    e[72] !== L ? (Hn = VOe(L), e[72] = L, e[73] = Hn) : Hn = e[73];
    let Gt;
    e[74] === Symbol.for("react.memo_cache_sentinel") ? (Gt = LOe(), e[74] = Gt) : Gt = e[74];
    let vn;
    e[75] !== we ? (vn = [Gt, we], e[75] = we, e[76] = vn) : vn = e[76];
    let On;
    return e[77] !== Rn || e[78] !== Hn || e[79] !== vn || e[80] !== _ || e[81] !== j ? (On = ET(MDe, {
      content: _,
      placement: "right",
      offset: 6,
      openDelay: j,
      closeDelay: Hn,
      sameAxisOnly: !0,
      surfaceStyle: vn,
      children: Rn
    }), e[77] = Rn, e[78] = Hn, e[79] = vn, e[80] = _, e[81] = j, e[82] = On) : On = e[82], On;
  }
  return Rn;
}
i(ZXr, "MenuCheckboxItemInner"), w1();
function YOe(r, e) {
  if (!e?.length || !r.dataTransfer) return !1;
  for (const a of r.dataTransfer.types) for (const s of e) if (a.toLowerCase() === s.toLowerCase()) return !0;
  return !1;
}
i(YOe, "dragEventHasNativeType");
function KXr(r, e) {
  const a = r.relatedTarget;
  if (a !== null && e.contains(a)) return !1;
  const s = e.defaultView;
  return s ? r.clientX <= 0 || r.clientY <= 0 || r.clientX >= s.innerWidth || r.clientY >= s.innerHeight : !0;
}
i(KXr, "isDragLeavingWindow");
function XXr(r) {
  const {
      accept: e,
      disabled: a = !1,
      acceptData: s,
      acceptNativeTypes: l,
      onDragEnter: u,
      onDragOver: p,
      onDragLeave: m,
      onDrop: b
    } = r,
    g = AT(null),
    _ = AT(null),
    k = AT(0),
    x = AT(null),
    [C, E] = nYn(!1),
    [A, $] = nYn(!1),
    I = AT(C);
  I.current = C;
  const R = uAt(() => {
      k.current = 0, E(!1), $(!1);
    }, []),
    M = uAt(() => {
      x.current !== null && (cancelAnimationFrame(x.current), x.current = null);
    }, []);
  tYn(() => {
    if (!C) return;
    const F = _.current?.ownerDocument ?? document,
      q = i(() => {
        M(), R();
      }, "handlePostDragMouseMove");
    return F.addEventListener("mousemove", q, !0), () => {
      F.removeEventListener("mousemove", q, !0);
    };
  }, [C, M, R]);
  const P = AT({
    onDragEnter: u,
    onDragOver: p,
    onDragLeave: m,
    onDrop: b
  });
  P.current = {
    onDragEnter: u,
    onDragOver: p,
    onDragLeave: m,
    onDrop: b
  };
  const j = AT(l);
  j.current = l;
  const L = AT(Array.isArray(e) ? e : [e]);
  L.current = Array.isArray(e) ? e : [e];
  const z = AT(s);
  z.current = s;
  const B = uAt(F => {
    if (_.current = F, g.current && (g.current(), g.current = null), k.current = 0, F !== null && (E(!1), $(!1)), !F || a) return;
    const q = E8.getInstance(),
      H = i(() => {
        if (a) return null;
        const oe = q.getValidatedData(L.current);
        return oe && (z.current?.(oe) ?? !0) ? oe : null;
      }, "getAcceptedData"),
      Z = i(oe => {
        if (k.current++, k.current === 1) {
          E(!0);
          const le = H();
          $(le !== null || !a && YOe(oe, j.current)), P.current.onDragEnter?.(oe, le);
        }
      }, "handleDragEnter"),
      V = i(oe => {
        k.current = Math.max(0, k.current - 1), k.current === 0 && (M(), R(), P.current.onDragLeave?.(oe));
      }, "handleDragLeave"),
      K = i(oe => {
        const le = H(),
          Q = le !== null,
          ce = !Q && !a && YOe(oe, j.current);
        (Q || ce) && (oe.preventDefault(), oe.dataTransfer && (oe.dataTransfer.dropEffect = Q ? "move" : "copy"), k.current === 0 && (k.current = 1, E(!0), $(!0), P.current.onDragEnter?.(oe, le)), P.current.onDragOver && x.current === null && (x.current = requestAnimationFrame(() => {
          x.current = null, P.current.onDragOver?.(oe, le);
        })));
      }, "handleDragOver"),
      X = i(oe => {
        oe.preventDefault(), M(), R();
        const le = H();
        if (le) {
          const {
            onDrop: Q
          } = P.current;
          Q && (Q(oe, le), oe.stopPropagation());
        } else if (YOe(oe, j.current)) {
          const {
            onDrop: Q
          } = P.current;
          Q && (Q(oe, null), oe.stopPropagation());
        }
      }, "handleDrop");
    F.addEventListener("dragenter", Z), F.addEventListener("dragleave", V), F.addEventListener("dragover", K), F.addEventListener("drop", X);
    const J = F.ownerDocument,
      te = i(() => {
        (k.current !== 0 || I.current) && (M(), R());
      }, "resetIfHovered"),
      ne = i(() => te(), "handleGlobalDrop"),
      ie = i(() => te(), "handleGlobalDragEnd"),
      W = i(oe => {
        KXr(oe, J) && te();
      }, "handleGlobalDragLeave");
    J.addEventListener("drop", ne, !0), J.addEventListener("dragend", ie, !0), J.addEventListener("dragleave", W, !0), g.current = () => {
      F.removeEventListener("dragenter", Z), F.removeEventListener("dragleave", V), F.removeEventListener("dragover", K), F.removeEventListener("drop", X), J.removeEventListener("drop", ne, !0), J.removeEventListener("dragend", ie, !0), J.removeEventListener("dragleave", W, !0), x.current !== null && (cancelAnimationFrame(x.current), x.current = null);
    };
  }, [a, R, M]);
  return tYn(() => () => {
    g.current && (g.current(), g.current = null);
  }, []), {
    ref: B,
    isOver: C,
    canDrop: A,
    isDropBlocked: C && !A
  };
}
i(XXr, "useDroppable"), s3(), BT(), K_();
var RPi = 300,
  YXr = lwi(null);
function l0e(r) {
  const e = rYn(11),
    {
      children: a
    } = r,
    [s, l] = pwi(null),
    u = vQt();
  let p;
  e[0] !== u ? (p = i(C => {
    u.cancel(), l(C);
  }, "t1"), e[0] = u, e[1] = p) : p = e[1];
  const m = p;
  let b;
  e[2] !== u ? (b = i(C => {
    u.schedule(() => {
      l(E => E === C ? null : E);
    }, RPi);
  }, "t2"), e[2] = u, e[3] = b) : b = e[3];
  const g = b;
  let _;
  e[4] !== s || e[5] !== g || e[6] !== m ? (_ = {
    activeId: s,
    markOpen: m,
    markClosed: g
  }, e[4] = s, e[5] = g, e[6] = m, e[7] = _) : _ = e[7];
  const k = _;
  let x;
  return e[8] !== a || e[9] !== k ? (x = mwi(YXr.Provider, {
    value: k,
    children: a
  }), e[8] = a, e[9] = k, e[10] = x) : x = e[10], x;
}
i(l0e, "SubmenuActiveProvider");
function JXr(r, e) {
  const a = rYn(8),
    s = uwi(YXr),
    l = s?.markOpen,
    u = s?.markClosed;
  let p, m;
  a[0] !== e || a[1] !== u || a[2] !== l || a[3] !== r ? (p = i(() => {
    if (!(!e || r == null || l == null || u == null)) return l(r), () => u(r);
  }, "t0"), m = [e, r, l, u], a[0] = e, a[1] = u, a[2] = l, a[3] = r, a[4] = p, a[5] = m) : (p = a[4], m = a[5]), dwi(p, m);
  const b = s?.activeId ?? null;
  let g;
  return a[6] !== b ? (g = {
    activeId: b
  }, a[6] = b, a[7] = g) : g = a[7], g;
}
i(JXr, "useActiveSubmenu");
var Kq = gwi(null);
function u0e(r) {
  const e = bwi(Kq);
  if (!e) throw new Error(`${r} must be used within LegacyMenu.SubMenu`);
  return e;
}
i(u0e, "useSubMenuPartContext");
function QXr() {
  return u0e("LegacyMenu.SubMenu.useContext");
}
i(QXr, "useSubMenuContext");
function zen() {
  const r = fwi(4),
    e = hwi(Kq) != null,
    {
      setIsOpen: a,
      dismissCauseRef: s
    } = xen();
  let l;
  return r[0] !== s || r[1] !== e || r[2] !== a ? (l = i(u => {
    s.current = "selection", u(!1), e && a(!1);
  }, "t0"), r[0] = s, r[1] = e, r[2] = a, r[3] = l) : l = r[3], l;
}
i(zen, "useCloseMenuLayersOnSelect");
var MPi = Cen("@@menu-content-noop");
function eYr({
  children: r,
  header: e,
  footer: a,
  attachment: s,
  "aria-label": l,
  popupRole: u = "menu",
  "data-testid": p,
  className: m,
  surfaceStyle: b,
  contentStyle: g,
  layoutStyle: _,
  listStyle: k,
  scrollAreaStyles: x,
  style: C,
  dropIndicatorTop: E,
  maxHeight: A,
  width: $,
  minWidth: I,
  maxWidth: R,
  tooltipPlacement: M,
  size: P,
  backdrop: j,
  adaptiveHeight: L = !0,
  returnFocus: z,
  onKeyDownCapture: B,
  onBodyPointerEnter: F,
  droppable: q,
  ref: H
}) {
  const Z = rP(),
    {
      isOpen: V,
      isMounted: K,
      activeIndex: X,
      setActiveIndex: J,
      setIsOpen: te,
      markKeyboardNavigation: ne,
      markPointerNavigation: ie,
      virtualFocus: W,
      searchValue: oe,
      setSearchValue: le,
      hasSearchInput: Q,
      searchInputRef: ce,
      enableHover: de,
      closeOnSelect: pe,
      nodeId: ye,
      activeDescendantIdPrefix: ue,
      listRef: ge,
      labelsRef: we,
      refs: Ce,
      floatingStyles: Ae,
      middlewareData: Se,
      transitionStyles: je,
      context: He,
      getFloatingProps: Ue,
      getItemProps: et,
      dismissCauseRef: ut,
      returnFocusOnSelect: nt,
      returnFocus: Ve,
      shouldAllowPointerInteraction: Ie
    } = dj("LegacyMenu.Content"),
    De = zen(),
    Ze = j ?? !de,
    [Ge, at] = swi(null),
    Me = W && !Q,
    We = a0e(),
    re = cwi(E8.subscribe, E8.isDragActive, E8.isDragActive),
    Je = He.placement.startsWith("top"),
    rt = Je && K ? Se.bottomAnchor?.bottom ?? null : null,
    lt = lAt(null),
    Fe = lAt(X),
    ze = lAt(!1);
  cAt(() => {
    Fe.current = X;
  }, [X]), cAt(() => {
    if (!V) {
      ze.current = !1;
      return;
    }
    const mr = i(po => {
        men(po) && (ze.current = !0, ne());
      }, "handleKeyDown"),
      Ji = i(po => {
        const fs = ben(po, ge);
        fs == null || fs === Fe.current || J(fs);
      }, "updateActiveIndexFromPointerTarget"),
      Ca = i(po => {
        const fs = ze.current;
        ze.current = !1, ie(), fs && Ji(po.target);
      }, "handlePointerMove");
    document.addEventListener("keydown", mr, !0);
    const fa = AKr(Ge, Ca);
    return () => {
      document.removeEventListener("keydown", mr, !0), fa();
    };
  }, [V, ge, ne, ie, Ge, J]), cAt(() => {
    if (!V) {
      lt.current = null;
      return;
    }
    if (!W || X == null || lt.current === X || (lt.current = X, !ze.current)) return;
    const mr = ge.current[X] ?? null;
    if (!mr) return;
    const Ji = requestAnimationFrame(() => {
      mr.scrollIntoView({
        block: "nearest",
        inline: "nearest"
      });
    });
    return () => cancelAnimationFrame(Ji);
  }, [V, W, X, ge]);
  const Re = sAt(mr => {
      if (mr.key === "Escape") {
        ut.current = "escape";
        return;
      }
      if (mr.ctrlKey && !mr.metaKey) {
        const Ca = mr.key.toLowerCase(),
          fa = Ca === "n" || Ca === "j";
        if (fa || Ca === "p" || Ca === "k") {
          mr.preventDefault();
          const fs = ge.current,
            to = fs.length;
          if (to === 0) return;
          const Dc = Fe.current,
            Zo = fa ? 1 : -1;
          let bo = Dc == null ? fa ? 0 : to - 1 : Dc + Zo;
          for (; bo >= 0 && bo < to;) {
            if (fs[bo] != null) {
              J(bo);
              return;
            }
            bo += Zo;
          }
          return;
        }
      }
      if (!Q) return;
      if (mr.key.length === 1 && !mr.ctrlKey && !mr.metaKey && !mr.altKey) {
        if (document.activeElement === ce.current) return;
        mr.preventDefault(), mr.stopPropagation(), ce.current?.focus(), le(oe + mr.key), gen(ge, "body", J);
      }
    }, [ut, Q, ge, ce, oe, J, le]),
    vt = sAt(mr => {
      We(mr.nativeEvent) && (ut.current = "backdrop", te(!1));
    }, [ut, te, We]),
    Rt = sAt(mr => {
      if (mr.stopPropagation(), !We(mr.nativeEvent)) return;
      mr.preventDefault(), ut.current = "backdrop", te(!1);
      const fa = document.elementsFromPoint(mr.clientX, mr.clientY).find(po => !po.classList.contains(Nen));
      fa && fa.dispatchEvent(new MouseEvent("contextmenu", {
        bubbles: !0,
        cancelable: !0,
        view: window,
        clientX: mr.clientX,
        clientY: mr.clientY,
        screenX: mr.screenX,
        screenY: mr.screenY,
        button: mr.button,
        buttons: mr.buttons,
        ctrlKey: mr.ctrlKey,
        shiftKey: mr.shiftKey,
        altKey: mr.altKey,
        metaKey: mr.metaKey
      }));
    }, [ut, te, We]),
    ht = q != null,
    {
      ref: wt,
      isOver: dn,
      isDropBlocked: Vt
    } = XXr({
      accept: q?.accept ?? MPi,
      disabled: !ht || (q?.disabled ?? !1),
      onDragEnter: q?.onDragEnter,
      onDragOver: q?.onDragOver,
      onDragLeave: q?.onDragLeave,
      onDrop: q?.onDrop
    }),
    bn = ev([Ce.setFloating, at, H, ht ? wt : null]),
    St = a3(),
    {
      zIndex: qt,
      portalLayerStyles: fn
    } = o3("popover", K);
  if (!K) return null;
  const Rn = P ?? Z?.menuSize ?? "sm",
    Hn = {
      ...Ae,
      ...je,
      ...fn,
      ...(qt !== null ? {
        zIndex: qt
      } : {}),
      ...C,
      ...(E !== void 0 ? {
        "--ui-menu-drop-indicator-top": `${E}px`
      } : {}),
      ...$Oe({
        width: $,
        minWidth: I,
        maxWidth: R
      }),
      ...(Je && rt !== null ? {
        top: "auto",
        bottom: rt
      } : {}),
      ...IOe({
        isOpen: V,
        isPositioned: He.isPositioned
      })
    },
    Gt = {
      ...fn,
      ...(qt !== null ? {
        zIndex: qt - 1
      } : {}),
      pointerEvents: ht && re ? "none" : void 0
    },
    vn = L ? ven(A) : A,
    On = s != null,
    Bn = u === "dialog",
    pr = Ren(Gt),
    on = DOe({
      className: m,
      hasDropIndicator: E !== void 0,
      size: Rn,
      surfaceStyle: b,
      style: On && vn !== void 0 ? {
        ...Hn,
        maxHeight: vn
      } : Hn,
      hasAttachment: On
    }),
    zn = zOe(On || vn === void 0 ? void 0 : {
      maxHeight: vn
    }, On, _),
    gn = BOe(),
    Ke = OOe(g),
    $r = FOe(!1, k),
    Dr = qOe(),
    Hi = vXr(),
    Vn = _Xr();
  return h$e(KY, {
    ...(St ? {
      root: St
    } : {}),
    children: [Ze && f1("div", {
      className: pr.className,
      style: pr.style,
      "data-component": "menu-backdrop",
      onClick: vt,
      onContextMenu: Rt,
      role: "none"
    }), f1(dfe, {
      context: He,
      initialFocus: Me ? -1 : ce,
      returnFocus: z ?? Ve ?? (ut.current !== "backdrop" && (ut.current !== "selection" || nt)),
      modal: !Me,
      children: h$e("div", {
        ref: bn,
        className: on.className,
        style: on.style,
        tabIndex: -1,
        "data-component": "menu-popup",
        "data-size": Rn,
        "data-drop-active": ht && dn && !Vt ? "" : void 0,
        "data-drop-blocked": ht && Vt ? "" : void 0,
        ...(p ? {
          "data-testid": p
        } : {}),
        ...(On ? {
          "aria-label": l ?? "Menu"
        } : {}),
        ...Ue({
          ...(Bn ? {
            role: "dialog",
            "aria-label": l ?? "Menu",
            "aria-labelledby": void 0,
            "aria-orientation": void 0
          } : {}),
          onKeyDown: Re,
          onKeyDownCapture: B,
          onMouseDown: W ? mr => {
            mr.stopPropagation();
          } : void 0
        }),
        children: [ht && q?.indicator != null ? f1("div", {
          "aria-hidden": "true",
          className: Vn.className,
          style: Vn.style,
          children: q.indicator
        }) : null, f1(t3, {
          menuSize: Rn,
          children: f1(WQ, {
            dismiss: !V,
            children: f1(KOe, {
              layerNodeId: ye,
              placement: M,
              children: f1(Ien, {
                activeIndex: X,
                setIsOpen: te,
                getItemProps: et,
                searchValue: oe,
                closeOnSelect: pe,
                virtualFocus: W,
                activeDescendantIdPrefix: ue,
                shouldAllowPointerInteraction: Ie,
                closeMenuLayersOnSelect: De,
                children: f1(l0e, {
                  children: h$e(cIt, {
                    elementsRef: ge,
                    labelsRef: we,
                    children: [h$e("div", {
                      className: zn.className,
                      style: zn.style,
                      "data-component": "menu-layout",
                      ...(On || Bn ? {} : {
                        role: "menu",
                        "aria-label": l ?? "Menu"
                      }),
                      children: [e != null ? f1("div", {
                        className: gn.className,
                        style: gn.style,
                        "data-component": "menu-header",
                        children: f1(A8, {
                          value: "header",
                          children: e
                        })
                      }) : null, f1(z4, {
                        className: wXr,
                        rootStyle: [Ten(), x?.root],
                        viewportStyle: x?.viewport,
                        contentStyle: x?.content,
                        maxHeight: "none",
                        "data-component": "menu-body-scroll",
                        children: f1("div", {
                          className: Ke.className,
                          style: Ke.style,
                          "data-component": "menu-content",
                          onPointerEnter: F,
                          children: f1("ul", {
                            role: "presentation",
                            className: $r.className,
                            style: $r.style,
                            "data-component": "menu-list",
                            children: r
                          })
                        })
                      }), a != null ? f1("div", {
                        className: Dr.className,
                        style: Dr.style,
                        "data-component": "menu-footer",
                        children: f1(A8, {
                          value: "footer",
                          children: a
                        })
                      }) : null]
                    }), s != null ? f1("div", {
                      className: Hi.className,
                      style: Hi.style,
                      "data-component": "menu-attachment",
                      children: f1("div", {
                        className: Ke.className,
                        style: Ke.style,
                        "data-component": "menu-content",
                        children: f1(A8, {
                          value: "footer",
                          children: s
                        })
                      })
                    }) : null]
                  })
                })
              })
            })
          })
        })]
      })
    })]
  });
}
i(eYr, "MenuContent");