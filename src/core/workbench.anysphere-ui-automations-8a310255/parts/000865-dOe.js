function dOe(r) {
  const e = QX(45),
    {
      children: a,
      value: s,
      onSelect: l,
      leading: u,
      trailing: p,
      description: m,
      priority: b,
      disabled: g,
      ref: _,
      detachedTriggerProps: k,
      checked: x,
      tooltip: C,
      tooltipDisabled: E,
      trailingKind: A,
      ...$
    } = r,
    I = b === void 0 ? "primary" : b,
    R = g === void 0 ? !1 : g,
    M = E === void 0 ? !1 : E,
    P = uVr(),
    {
      multiple: j,
      registerToggle: L
    } = T1("Item"),
    {
      handleClick: z,
      handleMouseDown: B
    } = bVr("Item", l),
    F = Syi(null),
    q = Cyi(),
    H = $["aria-label"] == null,
    Z = H ? `${q}-label` : void 0,
    V = H && m != null ? `${q}-description` : void 0,
    K = V == null ? Z : `${Z} ${V}`;
  let X;
  e[0] !== R || e[1] !== u || e[2] !== j || e[3] !== p ? (X = j && !R && (wQt(u) || wQt(p)), e[0] = R, e[1] = u, e[2] = j, e[3] = p, e[4] = X) : X = e[4];
  const J = X;
  let te, ne;
  e[5] !== L || e[6] !== J || e[7] !== s ? (te = i(() => {
    if (J) return L(s, () => F.current?.click());
  }, "t5"), ne = [L, J, s], e[5] = L, e[6] = J, e[7] = s, e[8] = te, e[9] = ne) : (te = e[8], ne = e[9]), SXn(te, ne);
  let ie;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (ie = _n(XP), e[10] = ie) : ie = e[10];
  const W = ie;
  let oe;
  e[11] !== _ || e[12] !== W.style ? (oe = {
    ref: _,
    style: W.style
  }, e[11] = _, e[12] = W.style, e[13] = oe) : oe = e[13];
  const le = rVr(oe),
    Q = k?.ref;
  let ce;
  e[14] !== Q || e[15] !== le.ref ? (ce = [le.ref, Q, F], e[14] = Q, e[15] = le.ref, e[16] = ce) : ce = e[16];
  const de = ev(ce),
    pe = hVr(s, C != null);
  let ye;
  e[17] !== B ? (ye = i(He => {
    K1e(He), B(He);
  }, "t11"), e[17] = B, e[18] = ye) : ye = e[18];
  const ue = Xh(k, $, {
    onClick: z,
    onMouseDown: ye,
    onPointerDownCapture: wVr
  });
  if (P !== null && !P.has(s)) return null;
  const ge = R || void 0,
    we = m != null || void 0,
    Ce = I === "tertiary" ? I : void 0;
  let Ae;
  e[19] !== C || e[20] !== M || e[21] !== pe ? (Ae = C == null ? void 0 : He => {
    const {
      children: Ue,
      ...et
    } = He;
    return qk(VQ, {
      ...et,
      content: C,
      disabled: M,
      targetId: pe,
      children: qk("div", {
        children: Ue
      })
    });
  }, e[19] = C, e[20] = M, e[21] = pe, e[22] = Ae) : Ae = e[22];
  let Se;
  e[23] !== a || e[24] !== m || e[25] !== V || e[26] !== Z || e[27] !== u || e[28] !== p || e[29] !== A ? (Se = qk(HC, {
    leading: u,
    trailing: p,
    trailingKind: A,
    description: m,
    labelId: Z,
    descriptionId: V,
    children: a
  }), e[23] = a, e[24] = m, e[25] = V, e[26] = Z, e[27] = u, e[28] = p, e[29] = A, e[30] = Se) : Se = e[30];
  let je;
  return e[31] !== x || e[32] !== R || e[33] !== ue || e[34] !== K || e[35] !== de || e[36] !== W.className || e[37] !== ge || e[38] !== we || e[39] !== Ce || e[40] !== Ae || e[41] !== Se || e[42] !== s || e[43] !== le ? (je = qk(xd.Item, {
    ...le,
    ...ue,
    ref: de,
    "aria-checked": x,
    "aria-labelledby": K,
    "data-component": "search-menu-row",
    "data-disabled": ge,
    "data-has-description": we,
    "data-priority": Ce,
    disabled: R,
    value: s,
    className: W.className,
    render: Ae,
    children: Se
  }), e[31] = x, e[32] = R, e[33] = ue, e[34] = K, e[35] = de, e[36] = W.className, e[37] = ge, e[38] = we, e[39] = Ce, e[40] = Ae, e[41] = Se, e[42] = s, e[43] = le, e[44] = je) : je = e[44], je;
}
i(dOe, "SearchMenuItemImpl");
function wVr(r) {
  K1e(r);
}
i(wVr, "_temp");
function _Vr(r) {
  const e = QX(2);
  let a;
  return e[0] !== r ? (a = qk(dOe, {
    ...r
  }), e[0] = r, e[1] = a) : a = e[1], a;
}
i(_Vr, "SearchMenuItem");
function vVr(r) {
  const e = QX(27);
  let a, s, l, u, p;
  e[0] !== r ? ({
    checked: a,
    onCheckedChange: s,
    disabled: u,
    value: p,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = u === void 0 ? !1 : u,
    {
      registerToggle: b
    } = T1("ToggleItem");
  let g;
  e[6] !== a || e[7] !== s ? (g = i(() => {
    s(!a);
  }, "t2"), e[6] = a, e[7] = s, e[8] = g) : g = e[8];
  const _ = g;
  let k, x;
  e[9] !== m || e[10] !== b || e[11] !== _ || e[12] !== p ? (k = i(() => {
    if (!m) return b(p, _);
  }, "t3"), x = [m, b, _, p], e[9] = m, e[10] = b, e[11] = _, e[12] = p, e[13] = k, e[14] = x) : (k = e[13], x = e[14]), SXn(k, x);
  let C;
  e[15] !== _ ? (C = i($ => {
    $.preventDefault(), _();
  }, "t5"), e[15] = _, e[16] = C) : C = e[16];
  let E;
  e[17] !== a || e[18] !== m ? (E = qk(HDe, {
    checked: a,
    disabled: m,
    size: "sm"
  }), e[17] = a, e[18] = m, e[19] = E) : E = e[19];
  let A;
  return e[20] !== a || e[21] !== m || e[22] !== l || e[23] !== C || e[24] !== E || e[25] !== p ? (A = qk(dOe, {
    ...l,
    checked: a,
    disabled: m,
    onSelect: C,
    trailing: E,
    trailingKind: "switch",
    value: p
  }), e[20] = a, e[21] = m, e[22] = l, e[23] = C, e[24] = E, e[25] = p, e[26] = A) : A = e[26], A;
}
i(vVr, "SearchMenuToggleItem");
function kVr(r) {
  const e = QX(2);
  let a;
  return e[0] !== r ? (a = qk(dOe, {
    ...r
  }), e[0] = r, e[1] = a) : a = e[1], a;
}
i(kVr, "SearchMenuDetachedTriggerItem");
function _Qt(r) {
  const e = QX(6),
    {
      variant: a,
      ref: s
    } = r,
    l = a === void 0 ? "check" : a;
  switch (l) {
    case "checkbox":
      {
        let u;
        return e[0] !== s ? (u = qk(xd.ItemIndicator, {
          ref: s,
          keepMounted: !0,
          render: xVr
        }), e[0] = s, e[1] = u) : u = e[1], u;
      }
    case "check":
      {
        let u, p;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = _n(gVr.itemIndicator, DLr), p = qk(Mn, {
          name: "check",
          "aria-hidden": !0
        }), e[2] = u, e[3] = p) : (u = e[2], p = e[3]);
        let m;
        return e[4] !== s ? (m = qk(xd.ItemIndicator, {
          ref: s,
          "data-component": "search-menu-item-indicator",
          "data-variant": "check",
          ...u,
          children: p
        }), e[4] = s, e[5] = m) : m = e[5], m;
      }
    default:
      return l;
  }
}
i(_Qt, "SearchMenuItemIndicator");
function xVr(r, e) {
  return qk("span", {
    ...r,
    "data-component": "search-menu-item-indicator",
    "data-variant": "checkbox",
    ..._n(gVr.itemIndicator, DLr),
    children: qk(b8, {
      checked: e.selected
    })
  });
}
i(xVr, "_temp2"), Ume(), Rrr();
function vQt() {
  const r = Pyi(5),
    e = TXn(!0),
    a = TXn(void 0);
  let s;
  r[0] === Symbol.for("react.memo_cache_sentinel") ? (s = i(() => {
    a.current !== void 0 && (clearTimeout(a.current), a.current = void 0);
  }, "t0"), r[0] = s) : s = r[0];
  const l = s;
  let u;
  r[1] === Symbol.for("react.memo_cache_sentinel") ? (u = i((_, k) => {
    e.current && (l(), a.current = setTimeout(() => {
      a.current = void 0, _();
    }, k));
  }, "t1"), r[1] = u) : u = r[1];
  const p = u;
  let m, b;
  r[2] === Symbol.for("react.memo_cache_sentinel") ? (m = i(() => (e.current = !0, () => {
    e.current = !1, l();
  }), "t2"), b = [l], r[2] = m, r[3] = b) : (m = r[2], b = r[3]), jyi(m, b);
  let g;
  return r[4] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    cancel: l,
    schedule: p
  }, r[4] = g) : g = r[4], g;
}
i(vQt, "useTimeout");
var kQt = Lyi(null);
function xQt() {
  return Dyi(kQt);
}
i(xQt, "useOptionalSearchMenuSubMenuContext");
function yee(r) {
  const e = xQt();
  if (e === null) throw new Error(`SearchMenu.${r} must be used within SearchMenu.SubMenu`);
  return e;
}
i(yee, "useSearchMenuSubMenuContext");
function CQt(r, e, a) {
  return r === "search" && e === "trigger-hover" && a !== null && a.value !== "" && a.ownerDocument.activeElement === a;
}
i(CQt, "shouldCancelSearchSubmenuHoverClose");
function CVr({
  children: r,
  contentType: e = "menu",
  defaultOpen: a = !1,
  open: s,
  onOpenChange: l,
  onOpenChangeComplete: u
}) {
  const {
      closeAfterNestedSelection: p,
      focusInput: m,
      isRootOpen: b,
      registerSubmenuContent: g,
      requestRootDismissFromTab: _,
      setSubmenuActive: k
    } = T1("SubMenu"),
    [x, C] = k3(s, a, void 0, "SearchMenu.SubMenu");
  oZt(x);
  const E = s$e(x);
  E.current = x;
  const A = s$e(null),
    $ = Oyi(),
    I = s$e(!1),
    R = HM((V, K) => E.current === V ? !0 : (l?.(V, K), !K.isCanceled), [l]),
    M = HM(V => {
      E.current = V, C(V);
    }, [C]),
    P = HM(V => {
      const K = uOe(new Event("search-menu-submenu"));
      return R(V, K);
    }, [R]),
    j = HM(V => (V === void 0 ? P(!1) : R(!1, pQt(V))) ? (M(!1), !0) : !1, [M, R, P]),
    L = HM(V => !b() || (I.current = V, !P(!0)) ? !1 : (M(!0), !0), [M, b, P]),
    z = s$e({
      closeState: j,
      openState: L
    });
  z.current = {
    closeState: j,
    openState: L
  };
  const [B] = Byi(() => ({
      close: i(V => z.current.closeState(V), "close"),
      openFromKeyboard: i(() => z.current.openState(!0), "openFromKeyboard")
    })),
    F = HM(V => B.close(V) ? (k(B, !1), queueMicrotask(() => {
      b() && m();
    }), !0) : !1, [m, b, k, B]),
    q = HM(() => E.current, []);
  Fyi(() => () => {
    k(B, !1);
  }, [k, B]);
  const H = HM((V, K) => {
      if (V) {
        if (!b()) {
          K.cancel();
          return;
        }
        if (I.current = !1, !k(B, !0)) {
          K.cancel();
          return;
        }
        if (!R(!0, K)) {
          k(B, !1);
          return;
        }
        M(!0);
        return;
      }
      if (CQt(e, K.reason, A.current?.querySelector('[data-component="search-menu-input"] input') ?? null)) {
        K.cancel();
        return;
      }
      if (K.reason === "item-press") {
        if (e === "search") {
          K.cancel();
          return;
        }
        p(K) || K.cancel();
        return;
      }
      if (!R(!1, K)) return;
      const X = A.current,
        J = X?.contains(X.ownerDocument.activeElement) === !0;
      M(!1), k(B, !1), J && b() && m();
    }, [p, M, e, m, b, R, k, B]),
    Z = zyi(() => ({
      closeSubmenu: F,
      contentRef: A,
      contentId: $,
      contentType: e,
      isParentRootOpen: b,
      isSubmenuOpen: q,
      keyboardOpenRef: I,
      open: x,
      parent: "search-menu",
      registerParentSubmenuContent: g,
      requestParentDismissFromTab: _,
      submenuHandle: B
    }), [F, $, e, b, q, x, g, _, B]);
  return $Xn(kQt.Provider, {
    value: Z,
    children: $Xn(ln, {
      open: x,
      onOpenChange: H,
      onOpenChangeComplete: u,
      returnFocusOnSelect: !1,
      children: r
    })
  });
}
i(CVr, "SearchMenuSubMenu");
var SVr = 300,
  tMi = i(() => "", "NO_FORM_VALUE");
function pOe(r) {
  return typeof r == "object" && r !== null && "nodeType" in r;
}
i(pOe, "isNode");
function SQt(r) {
  return pOe(r) && r.nodeType === 1;
}
i(SQt, "isElementNode");
function EVr(r) {
  if (!SQt(r)) return null;
  const e = lfe(r);
  return e === r ? null : e;
}
i(EVr, "nextTabbableFrom");
function AVr(r, e) {
  const a = r?.getAttribute("aria-controls"),
    l = (a == null ? null : r?.ownerDocument.getElementById(a))?.querySelectorAll('[role="option"]')[e],
    u = l?.closest('[data-native-scrollbar="none"]');
  if (l === void 0 || u == null) return;
  const p = u.ownerDocument.defaultView?.getComputedStyle(u),
    m = Number.parseFloat(p?.scrollPaddingTop ?? "") || 0,
    b = Number.parseFloat(p?.scrollPaddingBottom ?? "") || 0,
    g = u.getBoundingClientRect(),
    _ = l.getBoundingClientRect(),
    k = g.top + m - _.top,
    x = _.bottom - (g.bottom - b);
  k > 0 ? u.scrollTop -= k : x > 0 && (u.scrollTop += x);
}
i(AVr, "scrollOptionIntoView");
function TVr(r) {
  return r?.type === "keydown" && "key" in r && r.key === "Enter";
}
i(TVr, "isEnterKeyDown");
function $Vr(r, e) {
  const a = "relatedTarget" in r ? r.relatedTarget : void 0;
  return Array.from(e).some(s => r.composedPath().includes(s) || pOe(a) && s.contains(a));
}
i($Vr, "eventTargetsSubmenu");
function IVr(r) {
  const {
      children: e,
      open: a,
      defaultOpen: s = !1,
      onOpenChange: l,
      onOpenChangeComplete: u,
      disabled: p,
      inputValue: m,
      onInputValueChange: b,
      filter: g,
      itemToStringLabel: _,
      returnFocusOnSelect: k
    } = r,
    x = fQt(),
    C = xQt(),
    E = C?.closeAfterNestedSelection ?? x?.closeAfterNestedSelection,
    [A, $] = k3(C === null ? a : void 0, C === null ? s : !1, void 0, "SearchMenu.Root"),
    I = C?.open ?? A,
    {
      allowOutsidePress: R,
      allowActivation: M
    } = sZt(),
    P = Uk(null),
    j = o$e(() => {
      if (r.groups === void 0) return {
        type: "flat"
      };
      const Fe = new Set();
      for (const ze of r.groups) {
        if (Fe.has(ze.id)) throw new Error("SearchMenu.Root group ids must be unique");
        Fe.add(ze.id);
      }
      return {
        type: "grouped",
        groups: r.groups
      };
    }, [r.groups]),
    L = Uk(null),
    z = Uk(null),
    B = Uk(null),
    F = Uk(void 0),
    q = Uk("none"),
    H = Uk(new Map()),
    Z = Uk(new Map()),
    [V] = UEt(mVr),
    K = Uk(new Set()),
    X = Uk(I);
  X.current = I;
  const J = Uk(null),
    [te, ne] = UEt(!1),
    ie = vQt(),
    W = Uk({
      kind: "other"
    }),
    [oe, le] = UEt(!1);
  I && oe && le(!1);
  const Q = h0((Fe, ze) => !Fe && (ze.reason === "outside-press" || ze.reason === "focus-out") && ze.event instanceof Event && ($Vr(ze.event, K.current) || ze.reason === "outside-press" && !R(ze.event)) ? (ze.cancel(), !1) : (l?.(Fe, ze), !ze.isCanceled), [R, l]),
    ce = h0((Fe, ze, Re) => {
      if (Fe && (W.current = {
        kind: "other"
      }), X.current = Fe, !Fe) {
        const vt = J.current;
        J.current = null, vt?.close(), ie.cancel(), ne(!1), W.current = Re ?? (ze.reason === "item-press" ? {
          kind: "selection",
          focusAfter: null
        } : {
          kind: "other"
        });
      }
      if (le(!Fe && ze.reason === "escape-key"), C !== null) {
        Fe || C.closeSubmenu(ze.reason === "escape-key" ? ze.event : void 0);
        return;
      }
      $(Fe);
    }, [C, $, ie]),
    de = h0((Fe, ze) => {
      if (C !== null && !Fe && (ze.reason === "outside-press" || ze.reason === "focus-out")) {
        ze.cancel();
        return;
      }
      if (!Fe && ze.reason === "none" && TVr(ze.event)) {
        ze.cancel();
        return;
      }
      if (!Fe && ze.reason === "escape-key") {
        const Re = C === null ? J.current : null;
        if ((C !== null || Re !== null) && ze.event instanceof Event && ze.event.stopPropagation(), Re !== null) {
          ze.cancel();
          const vt = ze.event instanceof KeyboardEvent ? ze.event : void 0;
          Re.close(vt) && (J.current = null, ie.schedule(() => {
            ne(!1);
          }, SVr));
          return;
        }
      }
      if (!Fe && ze.reason === "item-press" && r.mode !== "multiple" && E !== void 0 && !E(ze)) {
        ze.cancel();
        return;
      }
      Q(Fe, ze) && ce(Fe, ze);
    }, [ce, C, E, r.mode, Q, ie]),
    pe = h0(Fe => {
      const ze = Fe.event.target,
        Re = pOe(ze) ? ze.ownerDocument : null,
        vt = HQ(Re);
      return Q(!1, Fe) ? (ce(!1, Fe, {
        kind: "selection",
        focusAfter: vt
      }), !0) : !1;
    }, [ce, Q]),
    ye = h0((Fe, ze) => {
      const Re = J.current;
      if (ze) {
        if (Re !== Fe) {
          if (Re !== null && !Re.close()) return !1;
          J.current = Fe;
        }
        ie.cancel(), ne(!0);
      } else Re === Fe && (J.current = null, ie.schedule(() => {
        ne(!1);
      }, SVr));
      return !0;
    }, [ie]),
    ue = h0(Fe => {
      if (C !== null || Fe.ctrlKey || Fe.metaKey || Fe.altKey) return !1;
      const ze = uOe(Fe),
        Re = Q(!1, ze);
      return Fe.preventDefault(), Re ? (ce(!1, ze, {
        kind: "tab",
        backward: Fe.shiftKey
      }), !0) : !1;
    }, [ce, C, Q]);
  Myi(() => {
    if (!I || C !== null) return;
    const ze = (L.current ?? B.current)?.ownerDocument.defaultView ?? null;
    if (ze === null) return;
    const Re = i(() => {
        const ht = (L.current?.ownerDocument ?? B.current?.ownerDocument)?.activeElement,
          wt = L.current,
          dn = wt !== null && ht instanceof ze.HTMLElement && (ht === wt || wt.contains(ht));
        if (ht instanceof ze.HTMLElement && !dn) {
          if (bQt(ht)) return;
          for (const Vt of K.current) if (Vt.contains(ht)) return;
          if (gQt(ht) && ht.closest('[data-component="search-menu-popup"]') !== null) return;
        }
        (wt ?? z.current)?.focus();
      }, "restoreOwnedWindowFocus"),
      vt = i(Rt => {
        Rt.key !== "Tab" || Rt.ctrlKey || Rt.metaKey || Rt.altKey || SQt(Rt.target) && Rt.target.closest('[data-component="search-menu-popup"]') !== null || (ue(Rt), Rt.defaultPrevented && (Rt.stopImmediatePropagation(), Rt.stopPropagation()));
      }, "dismissOwnedWindowTab");
    return ze.addEventListener("focus", Re), ze.addEventListener("keydown", vt, !0), () => {
      ze.removeEventListener("focus", Re), ze.removeEventListener("keydown", vt, !0);
    };
  }, [C, I, ue]);
  const ge = h0(Fe => {
      if (!Fe) {
        const ze = W.current;
        switch (ze.kind) {
          case "tab":
            {
              W.current = {
                kind: "other"
              };
              const Re = B.current;
              Re !== null && requestAnimationFrame(() => {
                if (!Re.isConnected) return;
                Re.focus();
                const vt = ze.backward ? JIe(Re) : lfe(Re);
                vt !== Re && vt?.focus();
              });
              break;
            }
          case "selection":
          case "other":
            break;
          default:
            {
              const Re = ze;
            }
        }
      }
      u?.(Fe);
    }, [u]),
    we = h0(() => {
      (L.current ?? z.current)?.focus();
    }, []),
    Ce = h0(() => X.current, []),
    Ae = h0((Fe, ze) => (H.current.set(Fe, ze), () => {
      H.current.get(Fe) === ze && H.current.delete(Fe);
    }), []),
    Se = h0(Fe => (K.current.add(Fe), () => {
      K.current.delete(Fe);
    }), []),
    je = h0((Fe, ze) => (Z.current.set(Fe, ze), () => {
      Z.current.get(Fe) === ze && Z.current.delete(Fe);
    }), []),
    He = h0(() => {
      const Fe = Z.current.get(F.current);
      return Fe === void 0 || q.current !== "keyboard" && (L.current?.value ?? "") !== "" ? !1 : (Fe(), !0);
    }, []),
    Ue = h0(() => {
      const Fe = H.current.get(F.current);
      return Fe === void 0 || !ye(Fe, !0) ? !1 : Fe.openFromKeyboard() ? !0 : (ye(Fe, !1), !1);
    }, [ye]),
    et = h0(() => {
      const Fe = L.current?.ownerDocument ?? B.current?.ownerDocument,
        ze = Fe?.activeElement;
      if (ze == null || ze === Fe?.body) return !1;
      const Re = B.current;
      if (Re !== null && (ze === Re || Re.contains(ze)) || ze.closest('[data-component="search-menu-popup"]') !== null) return !1;
      for (const vt of K.current) if (vt.contains(ze)) return !1;
      return !0;
    }, []),
    ut = o$e(() => () => {
      const Fe = W.current;
      switch (Fe.kind) {
        case "selection":
          return W.current = {
            kind: "selection",
            focusAfter: null
          }, k === !1 && Fe.focusAfter?.isConnected ? Fe.focusAfter : k ?? !0;
        case "tab":
          return !1;
        case "other":
          return !et();
        default:
          return Fe;
      }
    }, [et, k]),
    nt = r.groups ?? r.items,
    Ve = r.filteredItems,
    Ie = r.items !== void 0 || r.groups !== void 0 || Ve !== void 0,
    De = r.virtualization?.estimateSize,
    Ze = r.virtualization?.getItemKey,
    Ge = o$e(() => Ze === void 0 ? null : {
      estimateSize: De,
      getItemKey: Ze
    }, [De, Ze]),
    at = h0((Fe, ze) => {
      F.current = Fe, q.current = ze.reason, cVr(P, ze), C !== null && Ge === null && ze.reason !== "pointer" && AVr(L.current, ze.index), V.highlight(Fe, ze.reason);
    }, [C, V, Ge]),
    Me = Uk(void 0),
    We = h0((Fe, ze) => {
      const Re = Me.current;
      if (Me.current = void 0, Re !== void 0 && ze.reason === "input-clear" && ze.event === Re) {
        ze.cancel();
        return;
      }
      b?.(Fe, ze);
    }, [b]),
    re = r.mode === "multiple",
    Je = o$e(() => ({
      allowActivation: M,
      catalog: j,
      closeAfterNestedSelection: pe,
      focusInput: we,
      hasFilterableCatalog: Ie,
      inputRef: L,
      isDismissClosing: oe,
      isOpen: I,
      isRootOpen: Ce,
      isSubmenuHoverAccelerated: te,
      listRef: z,
      multiple: re,
      openHighlightedSubmenu: Ue,
      registerSubmenu: Ae,
      registerSubmenuContent: Se,
      registerToggle: je,
      requestRootDismissFromTab: ue,
      resolveFinalFocus: ut,
      setSubmenuActive: ye,
      toggleHighlighted: He,
      tooltipTargets: V,
      triggerRef: B,
      virtualization: Ge,
      virtualizerRef: P
    }), [M, j, pe, we, Ie, oe, I, Ce, te, re, Ue, Ae, Se, je, ue, ut, ye, He, V, Ge]),
    rt = {
      autoHighlight: !0,
      disabled: p,
      filter: g,
      filteredItems: Ve,
      inputValue: m,
      items: nt,
      itemToStringLabel: _,
      itemToStringValue: tMi,
      onOpenChange: de,
      onOpenChangeComplete: ge,
      open: I,
      onItemHighlighted: at,
      virtualized: Ge !== null
    };
  let lt;
  return r.mode === "multiple" ? lt = GEt(xd.Root, {
    ...rt,
    defaultValue: r.defaultValue,
    multiple: !0,
    onInputValueChange: We,
    onValueChange: (Fe, ze) => {
      r.onValueChange?.(Fe, ze), ze.isCanceled || (Me.current = ze.event);
    },
    value: r.value,
    children: e
  }) : lt = GEt(xd.Root, {
    ...rt,
    defaultValue: r.mode === "selection" ? r.defaultValue : void 0,
    onInputValueChange: b,
    onValueChange: r.mode === "selection" ? r.onValueChange : void 0,
    value: r.mode === "selection" ? r.value : null,
    children: e
  }), GEt(pVr, {
    value: Je,
    children: lt
  });
}
i(IVr, "SearchMenuRoot");
var NVr = i(() => {}, "noop");
function RVr(r) {
  const e = $yi(49);
  let a, s, l, u, p;
  e[0] !== r ? ({
    children: a,
    defaultOpen: p,
    open: s,
    onOpenChange: l,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = p === void 0 ? !1 : p,
    {
      isOpen: b,
      closeFromItemPress: g
    } = F$("SubMenu"),
    [_, k] = k3(s, m, void 0, "SearchMenu.MenuSubMenu"),
    x = i3(_),
    C = i3(b),
    E = a$e(null),
    A = a$e(!1),
    $ = a$e(!1),
    I = a$e(!1),
    R = Nyi(),
    M = Iyi(bZt);
  let P;
  e[6] !== s || e[7] !== l || e[8] !== x || e[9] !== M || e[10] !== k ? (P = i((ue, ge) => {
    if (x.current === ue) return;
    if (!ue && CQt("search", ge.reason, E.current?.querySelector('[data-component="search-menu-input"] input') ?? null)) {
      ge.cancel();
      return;
    }
    if (l?.(ue, ge), ge.isCanceled) return;
    const we = E.current;
    !ue && (ge.reason === "trigger-hover" || ge.reason === "sibling-open") && we?.contains(we.ownerDocument.activeElement) && M?.current?.focus({
      preventScroll: !0
    }), s === void 0 && (x.current = ue), k(ue);
  }, "t2"), e[6] = s, e[7] = l, e[8] = x, e[9] = M, e[10] = k, e[11] = P) : P = e[11];
  const j = P;
  let L;
  e[12] !== j || e[13] !== x ? (L = i((ue, ge) => {
    if (x.current === ue) return !0;
    const we = ge === void 0 ? uOe(new Event("search-menu-submenu")) : pQt(ge);
    return $.current = !ue && !I.current, j(ue, we), we.isCanceled ? ($.current = !1, !1) : !0;
  }, "t3"), e[12] = j, e[13] = x, e[14] = L) : L = e[14];
  const z = L;
  let B;
  e[15] !== j ? (B = i((ue, ge) => {
    $.current = !1, j(ue, ge);
  }, "t4"), e[15] = j, e[16] = B) : B = e[16];
  const F = B;
  let q, H;
  e[17] !== _ ? (q = i(() => {
    _ && ($.current = !1, I.current = !1);
  }, "t5"), H = [_], e[17] = _, e[18] = q, e[19] = H) : (q = e[18], H = e[19]), Ryi(q, H);
  let Z;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (Z = i(() => $.current, "t7"), e[20] = Z) : Z = e[20];
  const V = Z;
  let K;
  e[21] !== z ? (K = {
    close: i(ue => z(!1, ue), "close"),
    openFromKeyboard: i(() => z(!0), "openFromKeyboard")
  }, e[21] = z, e[22] = K) : K = e[22];
  const X = K,
    J = PVr;
  let te;
  e[23] !== x ? (te = i(() => {
    const ue = E.current;
    return x.current && ue !== null && ue.contains(ue.ownerDocument.activeElement);
  }, "t9"), e[23] = x, e[24] = te) : te = e[24];
  const ne = te;
  let ie;
  e[25] !== g ? (ie = i(ue => {
    const ge = g(ue.event);
    return I.current = ge, ge;
  }, "t10"), e[25] = g, e[26] = ie) : ie = e[26];
  const W = ie;
  let oe;
  e[27] !== C ? (oe = i(() => C.current, "t11"), e[27] = C, e[28] = oe) : oe = e[28];
  let le;
  e[29] !== x ? (le = i(() => x.current, "t12"), e[29] = x, e[30] = le) : le = e[30];
  let Q;
  e[31] !== W || e[32] !== R || e[33] !== _ || e[34] !== X || e[35] !== oe || e[36] !== le ? (Q = {
    closeAfterNestedSelection: W,
    closeSubmenu: X.close,
    contentId: R,
    contentRef: E,
    contentType: "search",
    focusParentInput: NVr,
    isParentRootOpen: oe,
    isSubmenuOpen: le,
    keyboardOpenRef: A,
    open: _,
    parent: "menu",
    registerParentSubmenuContent: MVr,
    requestParentDismissFromTab: J,
    returnFocusOnClose: V,
    submenuHandle: X
  }, e[31] = W, e[32] = R, e[33] = _, e[34] = X, e[35] = oe, e[36] = le, e[37] = Q) : Q = e[37];
  const ce = Q;
  let de;
  e[38] !== a || e[39] !== ne ? (de = WEt(QFr.Provider, {
    value: ne,
    children: a
  }), e[38] = a, e[39] = ne, e[40] = de) : de = e[40];
  let pe;
  e[41] !== F || e[42] !== _ || e[43] !== u || e[44] !== de ? (pe = WEt(nKt, {
    ...u,
    open: _,
    onOpenChange: F,
    children: de
  }), e[41] = F, e[42] = _, e[43] = u, e[44] = de, e[45] = pe) : pe = e[45];
  let ye;
  return e[46] !== ce || e[47] !== pe ? (ye = WEt(kQt.Provider, {
    value: ce,
    children: pe
  }), e[46] = ce, e[47] = pe, e[48] = ye) : ye = e[48], ye;
}
i(RVr, "SearchMenuMenuSubMenu");
function MVr() {
  return NVr;
}
i(MVr, "_temp2");
function PVr(r) {
  if (r.shiftKey || r.ctrlKey || r.metaKey || r.altKey) return !1;
  const e = EVr(r.target);
  return e === null ? !1 : (r.preventDefault(), e.focus(), !0);
}
i(PVr, "_temp"), e3(), w1(), Aa();
function jVr(r, e) {
  if (!(r instanceof HTMLInputElement) && !(r instanceof HTMLTextAreaElement)) return null;
  if (e === "rtl") {
    const a = r.value.length;
    return r.selectionStart === a && r.selectionEnd === a;
  }
  return r.selectionStart === 0 && r.selectionEnd === 0;
}
i(jVr, "isCaretAtCloseEdge");
function EQt() {
  const r = eY(16),
    {
      closeSubmenu: e,
      contentId: a,
      contentRef: s,
      isSubmenuOpen: l,
      keyboardOpenRef: u,
      open: p,
      registerParentSubmenuContent: m,
      requestParentDismissFromTab: b
    } = yee("SubMenuContent"),
    g = Bd();
  let _;
  r[0] !== e || r[1] !== g || r[2] !== l || r[3] !== b ? (_ = i(A => {
    if (A.key === "Tab") {
      !b(A.nativeEvent) && A.nativeEvent.defaultPrevented && A.preventBaseUIHandler();
      return;
    }
    const $ = g === "rtl" ? "ArrowRight" : "ArrowLeft";
    A.key !== $ && A.key !== "Escape" || !l() || A.key === $ && jVr(A.target, g) === !1 || (A.preventDefault(), A.stopPropagation(), e(A.key === "Escape" ? A.nativeEvent : void 0));
  }, "t0"), r[0] = e, r[1] = g, r[2] = l, r[3] = b, r[4] = _) : _ = r[4];
  const k = _;
  let x, C;
  r[5] !== s || r[6] !== p || r[7] !== m ? (x = i(() => {
    const A = s.current;
    if (!(!p || A === null)) return m(A);
  }, "t1"), C = [s, p, m], r[5] = s, r[6] = p, r[7] = m, r[8] = x, r[9] = C) : (x = r[8], C = r[9]), HEt(x, C);
  let E;
  return r[10] !== a || r[11] !== s || r[12] !== k || r[13] !== u || r[14] !== p ? (E = {
    contentId: a,
    contentRef: s,
    handleKeyDown: k,
    keyboardOpenRef: u,
    open: p
  }, r[10] = a, r[11] = s, r[12] = k, r[13] = u, r[14] = p, r[15] = E) : E = r[15], E;
}
i(EQt, "useSubMenuContentBehavior");
function AQt(r) {
  const e = eY(2),
    {
      ref: a
    } = r;
  let s;
  return e[0] !== a ? (s = dC("div", {
    ref: a,
    "data-component": "search-menu-submenu-portal-slot",
    className: "ui-jp7ctv"
  }), e[0] = a, e[1] = s) : s = e[1], s;
}
i(AQt, "SearchMenuSubmenuPortalSlot");
function TQt() {
  const r = eY(3),
    e = qyi(uQt),
    {
      parent: a
    } = yee("SubMenuContent");
  let s;
  return r[0] !== a || r[1] !== e ? (s = i(l => a === "search-menu" && e !== null ? Wyi(l, e) : l, "t0"), r[0] = a, r[1] = e, r[2] = s) : s = r[2], s;
}
i(TQt, "useSearchMenuSubmenuPortalPlacement");
function LVr(r) {
  const e = eY(32);
  let a, s, l, u, p, m, b, g, _;
  e[0] !== r ? ({
    children: a,
    value: _,
    delay: b,
    closeDelay: s,
    disabled: l,
    indicator: u,
    trailing: g,
    ref: m,
    ...p
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9]);
  const k = b === void 0 ? 0 : b,
    x = Bd(),
    {
      isSubmenuHoverAccelerated: C,
      registerSubmenu: E
    } = T1("SubMenuTrigger"),
    {
      contentId: A,
      contentType: $,
      submenuHandle: I
    } = yee("SubMenuTrigger");
  let R, M;
  e[10] !== l || e[11] !== E || e[12] !== I || e[13] !== _ ? (R = i(() => {
    if (!l) return E(_, I);
  }, "t2"), M = [l, E, I, _], e[10] = l, e[11] = E, e[12] = I, e[13] = _, e[14] = R, e[15] = M) : (R = e[14], M = e[15]), Uyi(R, M);
  const P = C ? 0 : k;
  let j;
  e[16] !== a || e[17] !== A || e[18] !== $ || e[19] !== x || e[20] !== l || e[21] !== u || e[22] !== p || e[23] !== m || e[24] !== g || e[25] !== _ ? (j = i(z => {
    const B = yVr(z);
    return dC(kVr, {
      ...p,
      ref: m,
      detachedTriggerProps: {
        ...B,
        "aria-controls": A,
        "aria-haspopup": $ === "search" ? "listbox" : "menu"
      },
      disabled: l,
      onSelect: DVr,
      trailingKind: g != null ? "value" : void 0,
      trailing: IXn("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-5tgm6f ui-euugli",
        children: [typeof g == "string" || typeof g == "number" ? dC(xo, {
          color: "tertiary",
          size: "md",
          title: String(g),
          truncate: !0,
          children: g
        }) : g, u, dC(Mn, {
          color: "tertiary",
          name: x === "rtl" ? "chevron-left" : "chevron-right"
        })]
      }),
      value: _,
      children: a
    });
  }, "t5"), e[16] = a, e[17] = A, e[18] = $, e[19] = x, e[20] = l, e[21] = u, e[22] = p, e[23] = m, e[24] = g, e[25] = _, e[26] = j) : j = e[26];
  let L;
  return e[27] !== s || e[28] !== l || e[29] !== P || e[30] !== j ? (L = dC(EZt, {
    closeDelay: s,
    delay: P,
    disabled: l,
    nativeButton: !1,
    openOnHover: !0,
    render: j
  }), e[27] = s, e[28] = l, e[29] = P, e[30] = j, e[31] = L) : L = e[31], L;
}
i(LVr, "SearchMenuSubMenuTrigger");
function DVr(r) {
  r.preventDefault();
}
i(DVr, "_temp");
function FVr(r) {
  const e = eY(22);
  let a, s, l;
  e[0] !== r ? ({
    children: a,
    ref: l,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l) : (a = e[1], s = e[2], l = e[3]);
  const {
      contentType: u
    } = yee("SubMenuContent"),
    {
      contentId: p,
      contentRef: m,
      handleKeyDown: b,
      keyboardOpenRef: g,
      open: _
    } = EQt();
  if (u !== "menu") throw new Error('SearchMenu.SubMenuContent requires SearchMenu.SubMenu contentType="menu"');
  const k = Bd();
  let x;
  e[4] !== m || e[5] !== l ? (x = [m, l], e[4] = m, e[5] = l, e[6] = x) : x = e[6];
  const C = ev(x),
    E = TQt();
  let A, $;
  e[7] !== m || e[8] !== g || e[9] !== _ ? (A = i(() => {
    if (!_ || !g.current) return;
    g.current = !1;
    const P = requestAnimationFrame(() => {
      m.current?.querySelector('[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]')?.focus();
    });
    return () => cancelAnimationFrame(P);
  }, "t2"), $ = [m, g, _], e[7] = m, e[8] = g, e[9] = _, e[10] = A, e[11] = $) : (A = e[10], $ = e[11]), HEt(A, $);
  const I = tKt[k];
  let R;
  e[12] !== a || e[13] !== p || e[14] !== b || e[15] !== C || e[16] !== s || e[17] !== I ? (R = dC(SZt, {
    ...s,
    ref: C,
    backdrop: !1,
    offset: KDe,
    onKeyDown: b,
    placement: I,
    popupId: p,
    returnFocus: !1,
    children: a
  }), e[12] = a, e[13] = p, e[14] = b, e[15] = C, e[16] = s, e[17] = I, e[18] = R) : R = e[18];
  let M;
  return e[19] !== E || e[20] !== R ? (M = E(R), e[19] = E, e[20] = R, e[21] = M) : M = e[21], M;
}
i(FVr, "SearchMenuSubMenuContent");
function OVr(r) {
  const e = eY(43);
  let a, s, l, u;
  e[0] !== r ? ({
    "aria-label": a,
    children: s,
    ref: u,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const {
      inputRef: p
    } = T1("SubMenuSearchContent"),
    {
      contentType: m,
      isParentRootOpen: b,
      isSubmenuOpen: g,
      parent: _,
      returnFocusOnClose: k
    } = yee("SubMenuSearchContent"),
    {
      contentId: x,
      contentRef: C,
      handleKeyDown: E,
      open: A
    } = EQt();
  if (m !== "search") throw new Error('SearchMenu.SubMenuSearchContent requires SearchMenu.SubMenu contentType="search"');
  const $ = Bd();
  let I;
  e[5] !== C || e[6] !== u ? (I = [C, u], e[5] = C, e[6] = u, e[7] = I) : I = e[7];
  const R = ev(I),
    M = TQt(),
    [P, j] = Gyi(null);
  let L, z;
  e[8] !== p || e[9] !== b || e[10] !== g || e[11] !== A ? (L = i(() => {
    if (!A) return;
    const ie = requestAnimationFrame(() => {
      b() && g() && p.current?.isConnected && p.current.focus({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(ie);
  }, "t2"), z = [p, b, g, A], e[8] = p, e[9] = b, e[10] = g, e[11] = A, e[12] = L, e[13] = z) : (L = e[12], z = e[13]), HEt(L, z);
  let B;
  e[14] !== a || e[15] !== x ? (B = {
    ariaLabel: a,
    listId: x
  }, e[14] = a, e[15] = x, e[16] = B) : B = e[16];
  let F;
  e[17] !== s || e[18] !== P ? (F = dC(uQt.Provider, {
    value: P,
    children: s
  }), e[17] = s, e[18] = P, e[19] = F) : F = e[19];
  let q;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (q = dC(AQt, {
    ref: j
  }), e[20] = q) : q = e[20];
  let H;
  e[21] !== B || e[22] !== F ? (H = IXn(lQt.Provider, {
    value: B,
    children: [F, q]
  }), e[21] = B, e[22] = F, e[23] = H) : H = e[23];
  const Z = H,
    V = tKt[$],
    K = _ === "menu" ? void 0 : !1;
  let X;
  e[24] !== _ || e[25] !== k ? (X = _ === "menu" && k !== void 0 ? {
    returnFocus: k
  } : void 0, e[24] = _, e[25] = k, e[26] = X) : X = e[26];
  let J;
  e[27] !== a || e[28] !== Z || e[29] !== _ ? (J = _ === "menu" ? Z : dC(xd.Popup, {
    "aria-label": a,
    finalFocus: !1,
    render: dC("div", {
      role: "presentation",
      style: {
        display: "contents"
      }
    }),
    ...yQt(),
    children: Z
  }), e[27] = a, e[28] = Z, e[29] = _, e[30] = J) : J = e[30];
  let te;
  e[31] !== a || e[32] !== E || e[33] !== R || e[34] !== l || e[35] !== X || e[36] !== J || e[37] !== V || e[38] !== K ? (te = dC(CZt, {
    ...l,
    ref: R,
    "aria-label": a,
    backdrop: !1,
    "data-component": "search-menu-popup",
    offset: KDe,
    onKeyDown: E,
    placement: V,
    popupRole: "presentation",
    returnFocus: K,
    submenu: X,
    children: J
  }), e[31] = a, e[32] = E, e[33] = R, e[34] = l, e[35] = X, e[36] = J, e[37] = V, e[38] = K, e[39] = te) : te = e[39];
  let ne;
  return e[40] !== M || e[41] !== te ? (ne = M(te), e[40] = M, e[41] = te, e[42] = ne) : ne = e[42], ne;
}
i(OVr, "SearchMenuSubMenuSearchContent");
var nMi = {
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  },
  rMi = {
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  },
  $Qt = {
    emptyStatus: {
      kkrTdU: "ui-t0e3qv",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    },
    dismissClosingPopup: {
      kfzvcC: "ui-67bb7w",
      $$css: !0
    }
  };