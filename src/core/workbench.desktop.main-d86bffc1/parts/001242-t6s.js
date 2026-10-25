function t6s(e) {
  const t = d$t(45),
    {
      children: n,
      value: i,
      onSelect: r,
      leading: s,
      trailing: o,
      description: a,
      priority: c,
      disabled: l,
      ref: u,
      detachedTriggerProps: h,
      checked: p,
      tooltip: g,
      tooltipDisabled: f,
      trailingKind: v,
      ...b
    } = e,
    y = c === void 0 ? "primary" : c,
    w = l === void 0 ? !1 : l,
    E = f === void 0 ? !1 : f,
    x = fSv(),
    {
      multiple: A,
      registerToggle: M
    } = Sq("Item"),
    {
      handleClick: D,
      handleMouseDown: L
    } = ISv("Item", r),
    O = TSv(null),
    F = ESv(),
    H = b["aria-label"] == null,
    B = H ? `${F}-label` : void 0,
    G = H && a != null ? `${F}-description` : void 0,
    j = G == null ? B : `${B} ${G}`;
  let q;
  t[0] !== w || t[1] !== s || t[2] !== A || t[3] !== o ? (q = A && !w && (wvu(s) || wvu(o)), t[0] = w, t[1] = s, t[2] = A, t[3] = o, t[4] = q) : q = t[4];
  const z = q;
  let Y, Z;
  t[5] !== M || t[6] !== z || t[7] !== i ? (Y = () => {
    if (z) return M(i, () => O.current?.click());
  }, Z = [M, z, i], t[5] = M, t[6] = z, t[7] = i, t[8] = Y, t[9] = Z) : (Y = t[8], Z = t[9]), kvu(Y, Z);
  let X;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (X = Pn(Y4e), t[10] = X) : X = t[10];
  const K = X;
  let Q;
  t[11] !== u || t[12] !== K.style ? (Q = {
    ref: u,
    style: K.style
  }, t[11] = u, t[12] = K.style, t[13] = Q) : Q = t[13];
  const te = oSv(Q),
    ee = h?.ref;
  let ne;
  t[14] !== ee || t[15] !== te.ref ? (ne = [te.ref, ee, O], t[14] = ee, t[15] = te.ref, t[16] = ne) : ne = t[16];
  const oe = sq(ne),
    ce = wSv(i, g != null);
  let le;
  t[17] !== L ? (le = ke => {
    j9i(ke), L(ke);
  }, t[17] = L, t[18] = le) : le = t[18];
  const ue = QU(h, b, {
    onClick: D,
    onMouseDown: le,
    onPointerDownCapture: ASv
  });
  if (x !== null && !x.has(i)) return null;
  const de = w || void 0,
    pe = a != null || void 0,
    fe = y === "tertiary" ? y : void 0;
  let me;
  t[19] !== g || t[20] !== E || t[21] !== ce ? (me = g == null ? void 0 : ke => {
    const {
      children: Re,
      ...Ne
    } = ke;
    return jde(rxn, {
      ...Ne,
      content: g,
      disabled: E,
      targetId: ce,
      children: jde("div", {
        children: Re
      })
    });
  }, t[19] = g, t[20] = E, t[21] = ce, t[22] = me) : me = t[22];
  let Ce;
  t[23] !== n || t[24] !== a || t[25] !== G || t[26] !== B || t[27] !== s || t[28] !== o || t[29] !== v ? (Ce = jde(hPe, {
    leading: s,
    trailing: o,
    trailingKind: v,
    description: a,
    labelId: B,
    descriptionId: G,
    children: n
  }), t[23] = n, t[24] = a, t[25] = G, t[26] = B, t[27] = s, t[28] = o, t[29] = v, t[30] = Ce) : Ce = t[30];
  let ye;
  return t[31] !== p || t[32] !== w || t[33] !== ue || t[34] !== j || t[35] !== oe || t[36] !== K.className || t[37] !== de || t[38] !== pe || t[39] !== fe || t[40] !== me || t[41] !== Ce || t[42] !== i || t[43] !== te ? (ye = jde($9s, {
    ...te,
    ...ue,
    ref: oe,
    "aria-checked": p,
    "aria-labelledby": j,
    "data-component": "search-menu-row",
    "data-disabled": de,
    "data-has-description": pe,
    "data-priority": fe,
    disabled: w,
    value: i,
    className: K.className,
    render: me,
    children: Ce
  }), t[31] = p, t[32] = w, t[33] = ue, t[34] = j, t[35] = oe, t[36] = K.className, t[37] = de, t[38] = pe, t[39] = fe, t[40] = me, t[41] = Ce, t[42] = i, t[43] = te, t[44] = ye) : ye = t[44], ye;
}
function ASv(e) {
  j9i(e);
}
function RSv(e) {
  const t = d$t(2);
  let n;
  return t[0] !== e ? (n = jde(t6s, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function MSv(e) {
  const t = d$t(27);
  let n, i, r, s, o;
  t[0] !== e ? ({
    checked: n,
    onCheckedChange: i,
    disabled: s,
    value: o,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = s === void 0 ? !1 : s,
    {
      registerToggle: c
    } = Sq("ToggleItem");
  let l;
  t[6] !== n || t[7] !== i ? (l = () => {
    i(!n);
  }, t[6] = n, t[7] = i, t[8] = l) : l = t[8];
  const u = l;
  let h, p;
  t[9] !== a || t[10] !== c || t[11] !== u || t[12] !== o ? (h = () => {
    if (!a) return c(o, u);
  }, p = [a, c, u, o], t[9] = a, t[10] = c, t[11] = u, t[12] = o, t[13] = h, t[14] = p) : (h = t[13], p = t[14]), kvu(h, p);
  let g;
  t[15] !== u ? (g = b => {
    b.preventDefault(), u();
  }, t[15] = u, t[16] = g) : g = t[16];
  let f;
  t[17] !== n || t[18] !== a ? (f = jde(tFi, {
    checked: n,
    disabled: a,
    size: "sm"
  }), t[17] = n, t[18] = a, t[19] = f) : f = t[19];
  let v;
  return t[20] !== n || t[21] !== a || t[22] !== r || t[23] !== g || t[24] !== f || t[25] !== o ? (v = jde(t6s, {
    ...r,
    checked: n,
    disabled: a,
    onSelect: g,
    trailing: f,
    trailingKind: "switch",
    value: o
  }), t[20] = n, t[21] = a, t[22] = r, t[23] = g, t[24] = f, t[25] = o, t[26] = v) : v = t[26], v;
}
function DSv(e) {
  const t = d$t(2);
  let n;
  return t[0] !== e ? (n = jde(t6s, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function Cvu(e) {
  const t = d$t(6),
    {
      variant: n,
      ref: i
    } = e,
    r = n === void 0 ? "check" : n;
  switch (r) {
    case "checkbox":
      {
        let s;
        return t[0] !== i ? (s = jde(N9i, {
          ref: i,
          keepMounted: !0,
          render: PSv
        }), t[0] = i, t[1] = s) : s = t[1], s;
      }
    case "check":
      {
        let s, o;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (s = Pn(n6s.itemIndicator, Eks), o = jde(ki, {
          name: "check",
          "aria-hidden": !0
        }), t[2] = s, t[3] = o) : (s = t[2], o = t[3]);
        let a;
        return t[4] !== i ? (a = jde(N9i, {
          ref: i,
          "data-component": "search-menu-item-indicator",
          "data-variant": "check",
          ...s,
          children: o
        }), t[4] = i, t[5] = a) : a = t[5], a;
      }
    default:
      return r;
  }
}
function PSv(e, t) {
  return jde("span", {
    ...e,
    "data-component": "search-menu-item-indicator",
    "data-variant": "checkbox",
    ...Pn(n6s.itemIndicator, Eks),
    children: jde(_1e, {
      checked: t.selected
    })
  });
}
var n6s,
  Tvu,
  Evu = W({
    "search-menu-items.js"() {
      "use strict";

      I(), G5(), Ac(), ide(), X9s(), myt(), LPs(), BSt(), V9i(), PQe(), e6s(), Ase(), Wyv(), dxn(), ip(), jyv(), qse(), n6s = {
        itemIndicator: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, Tvu = ["aria-expanded", "className", "disabled", "id", "role", "style", "tabIndex", "type"];
    }
  });
import { jsx as Ivu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createContext as LSv, useContext as NSv, useRef as q9i, useId as OSv, useCallback as DJe, useState as FSv, useEffect as BSv, useMemo as USv } from "./react-runtime/react/esm-index-production.js";
function xvu() {
  return NSv(z9i);
}
function hRn(e) {
  const t = xvu();
  if (t === null) throw new Error(`SearchMenu.${e} must be used within SearchMenu.SubMenu`);
  return t;
}
function Avu(e, t, n) {
  return e === "search" && t === "trigger-hover" && n !== null && n.value !== "" && n.ownerDocument.activeElement === n;
}
function $Sv({
  children: e,
  contentType: t = "menu",
  defaultOpen: n = !1,
  open: i,
  onOpenChange: r,
  onOpenChangeComplete: s
}) {
  const {
      closeAfterNestedSelection: o,
      focusInput: a,
      isRootOpen: c,
      registerSubmenuContent: l,
      requestRootDismissFromTab: u,
      setSubmenuActive: h
    } = Sq("SubMenu"),
    [p, g] = iq(i, n, void 0, "SearchMenu.SubMenu");
  CYl(p);
  const f = q9i(p);
  f.current = p;
  const v = q9i(null),
    b = OSv(),
    y = q9i(!1),
    w = DJe((G, j) => f.current === G ? !0 : (r?.(G, j), !j.isCanceled), [r]),
    E = DJe(G => {
      f.current = G, g(G);
    }, [g]),
    x = DJe(G => {
      const j = Q9s(new Event("search-menu-submenu"));
      return w(G, j);
    }, [w]),
    A = DJe(G => (G === void 0 ? x(!1) : w(!1, uvu(G))) ? (E(!1), !0) : !1, [E, w, x]),
    M = DJe(G => !c() || (y.current = G, !x(!0)) ? !1 : (E(!0), !0), [E, c, x]),
    D = q9i({
      closeState: A,
      openState: M
    });
  D.current = {
    closeState: A,
    openState: M
  };
  const [L] = FSv(() => ({
      close: G => D.current.closeState(G),
      openFromKeyboard: () => D.current.openState(!0)
    })),
    O = DJe(G => L.close(G) ? (h(L, !1), queueMicrotask(() => {
      c() && a();
    }), !0) : !1, [a, c, h, L]),
    F = DJe(() => f.current, []);
  BSv(() => () => {
    h(L, !1);
  }, [h, L]);
  const H = DJe((G, j) => {
      if (G) {
        if (!c()) {
          j.cancel();
          return;
        }
        if (y.current = !1, !h(L, !0)) {
          j.cancel();
          return;
        }
        if (!w(!0, j)) {
          h(L, !1);
          return;
        }
        E(!0);
        return;
      }
      if (Avu(t, j.reason, v.current?.querySelector('[data-component="search-menu-input"] input') ?? null)) {
        j.cancel();
        return;
      }
      if (j.reason === "item-press") {
        if (t === "search") {
          j.cancel();
          return;
        }
        o(j) || j.cancel();
        return;
      }
      if (!w(!1, j)) return;
      const q = v.current,
        z = q?.contains(q.ownerDocument.activeElement) === !0;
      E(!1), h(L, !1), z && c() && a();
    }, [o, E, t, a, c, w, h, L]),
    B = USv(() => ({
      closeSubmenu: O,
      contentRef: v,
      contentId: b,
      contentType: t,
      isParentRootOpen: c,
      isSubmenuOpen: F,
      keyboardOpenRef: y,
      open: p,
      parent: "search-menu",
      registerParentSubmenuContent: l,
      requestParentDismissFromTab: u,
      submenuHandle: L
    }), [O, b, t, c, F, p, l, u, L]);
  return Ivu(z9i.Provider, {
    value: B,
    children: Ivu(Pi, {
      open: p,
      onOpenChange: H,
      onOpenChangeComplete: s,
      returnFocusOnSelect: !1,
      children: e
    })
  });
}
var z9i,
  K9i = W({
    "search-menu-submenu-root.js"() {
      "use strict";

      I(), rde(), $$(), PQe(), BSt(), z9i = LSv(null);
    }
  });
import { jsx as i6s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as Vde, useMemo as Y9i, useState as r6s, useCallback as kq, useEffect as HSv } from "./react-runtime/react/esm-index-production.js";
function s6s(e) {
  return typeof e == "object" && e !== null && "nodeType" in e;
}
function Rvu(e) {
  return s6s(e) && e.nodeType === 1;
}
function WSv(e) {
  if (!Rvu(e)) return null;
  const t = wMi(e);
  return t === e ? null : t;
}
function GSv(e, t) {
  const n = e?.getAttribute("aria-controls"),
    r = (n == null ? null : e?.ownerDocument.getElementById(n))?.querySelectorAll('[role="option"]')[t],
    s = r?.closest('[data-native-scrollbar="none"]');
  if (r === void 0 || s == null) return;
  const o = s.ownerDocument.defaultView?.getComputedStyle(s),
    a = Number.parseFloat(o?.scrollPaddingTop ?? "") || 0,
    c = Number.parseFloat(o?.scrollPaddingBottom ?? "") || 0,
    l = s.getBoundingClientRect(),
    u = r.getBoundingClientRect(),
    h = l.top + a - u.top,
    p = u.bottom - (l.bottom - c);
  h > 0 ? s.scrollTop -= h : p > 0 && (s.scrollTop += p);
}
function jSv(e) {
  return e?.type === "keydown" && "key" in e && e.key === "Enter";
}
function VSv(e, t) {
  const n = "relatedTarget" in e ? e.relatedTarget : void 0;
  return Array.from(t).some(i => e.composedPath().includes(i) || s6s(n) && i.contains(n));
}
function qSv(e) {
  const {
      children: t,
      open: n,
      defaultOpen: i = !1,
      onOpenChange: r,
      onOpenChangeComplete: s,
      disabled: o,
      inputValue: a,
      onInputValueChange: c,
      filter: l,
      itemToStringLabel: u,
      returnFocusOnSelect: h
    } = e,
    p = hvu(),
    g = xvu(),
    f = g?.closeAfterNestedSelection ?? p?.closeAfterNestedSelection,
    [v, b] = iq(g === null ? n : void 0, g === null ? i : !1, void 0, "SearchMenu.Root"),
    y = g?.open ?? v,
    {
      allowOutsidePress: w,
      allowActivation: E
    } = TYl(),
    x = Vde(null),
    A = Y9i(() => {
      if (e.groups === void 0) return {
        type: "flat"
      };
      const mt = new Set();
      for (const at of e.groups) {
        if (mt.has(at.id)) throw new Error("SearchMenu.Root group ids must be unique");
        mt.add(at.id);
      }
      return {
        type: "grouped",
        groups: e.groups
      };
    }, [e.groups]),
    M = Vde(null),
    D = Vde(null),
    L = Vde(null),
    O = Vde(void 0),
    F = Vde("none"),
    H = Vde(new Map()),
    B = Vde(new Map()),
    [G] = r6s(SSv),
    j = Vde(new Set()),
    q = Vde(y);
  q.current = y;
  const z = Vde(null),
    [Y, Z] = r6s(!1),
    X = bJe(),
    K = Vde({
      kind: "other"
    }),
    [Q, te] = r6s(!1);
  y && Q && te(!1);
  const ee = kq((mt, at) => !mt && (at.reason === "outside-press" || at.reason === "focus-out") && at.event instanceof Event && (VSv(at.event, j.current) || at.reason === "outside-press" && !w(at.event)) ? (at.cancel(), !1) : (r?.(mt, at), !at.isCanceled), [w, r]),
    ne = kq((mt, at, Je) => {
      if (mt && (K.current = {
        kind: "other"
      }), q.current = mt, !mt) {
        const ht = z.current;
        z.current = null, ht?.close(), X.cancel(), Z(!1), K.current = Je ?? (at.reason === "item-press" ? {
          kind: "selection",
          focusAfter: null
        } : {
          kind: "other"
        });
      }
      if (te(!mt && at.reason === "escape-key"), g !== null) {
        mt || g.closeSubmenu(at.reason === "escape-key" ? at.event : void 0);
        return;
      }
      b(mt);
    }, [g, b, X]),
    oe = kq((mt, at) => {
      if (g !== null && !mt && (at.reason === "outside-press" || at.reason === "focus-out")) {
        at.cancel();
        return;
      }
      if (!mt && at.reason === "none" && jSv(at.event)) {
        at.cancel();
        return;
      }
      if (!mt && at.reason === "escape-key") {
        const Je = g === null ? z.current : null;
        if ((g !== null || Je !== null) && at.event instanceof Event && at.event.stopPropagation(), Je !== null) {
          at.cancel();
          const ht = at.event instanceof KeyboardEvent ? at.event : void 0;
          Je.close(ht) && (z.current = null, X.schedule(() => {
            Z(!1);
          }, o6s));
          return;
        }
      }
      if (!mt && at.reason === "item-press" && e.mode !== "multiple" && f !== void 0 && !f(at)) {
        at.cancel();
        return;
      }
      ee(mt, at) && ne(mt, at);
    }, [ne, g, f, e.mode, ee, X]),
    ce = kq(mt => {
      const at = mt.event.target,
        Je = s6s(at) ? at.ownerDocument : null,
        ht = nxn(Je);
      return ee(!1, mt) ? (ne(!1, mt, {
        kind: "selection",
        focusAfter: ht
      }), !0) : !1;
    }, [ne, ee]),
    le = kq((mt, at) => {
      const Je = z.current;
      if (at) {
        if (Je !== mt) {
          if (Je !== null && !Je.close()) return !1;
          z.current = mt;
        }
        X.cancel(), Z(!0);
      } else Je === mt && (z.current = null, X.schedule(() => {
        Z(!1);
      }, o6s));
      return !0;
    }, [X]),
    ue = kq(mt => {
      if (g !== null || mt.ctrlKey || mt.metaKey || mt.altKey) return !1;
      const at = Q9s(mt),
        Je = ee(!1, at);
      return mt.preventDefault(), Je ? (ne(!1, at, {
        kind: "tab",
        backward: mt.shiftKey
      }), !0) : !1;
    }, [ne, g, ee]);
  HSv(() => {
    if (!y || g !== null) return;
    const at = (M.current ?? L.current)?.ownerDocument.defaultView ?? null;
    if (at === null) return;
    const Je = () => {
        const Tt = (M.current?.ownerDocument ?? L.current?.ownerDocument)?.activeElement,
          Wt = M.current,
          Ht = Wt !== null && Tt instanceof at.HTMLElement && (Tt === Wt || Wt.contains(Tt));
        if (Tt instanceof at.HTMLElement && !Ht) {
          if (gvu(Tt)) return;
          for (const Pt of j.current) if (Pt.contains(Tt)) return;
          if (mvu(Tt) && Tt.closest('[data-component="search-menu-popup"]') !== null) return;
        }
        (Wt ?? D.current)?.focus();
      },
      ht = Ot => {
        Ot.key !== "Tab" || Ot.ctrlKey || Ot.metaKey || Ot.altKey || Rvu(Ot.target) && Ot.target.closest('[data-component="search-menu-popup"]') !== null || (ue(Ot), Ot.defaultPrevented && (Ot.stopImmediatePropagation(), Ot.stopPropagation()));
      };
    return at.addEventListener("focus", Je), at.addEventListener("keydown", ht, !0), () => {
      at.removeEventListener("focus", Je), at.removeEventListener("keydown", ht, !0);
    };
  }, [g, y, ue]);
  const de = kq(mt => {
      if (!mt) {
        const at = K.current;
        switch (at.kind) {
          case "tab":
            {
              K.current = {
                kind: "other"
              };
              const Je = L.current;
              Je !== null && requestAnimationFrame(() => {
                if (!Je.isConnected) return;
                Je.focus();
                const ht = at.backward ? cws(Je) : wMi(Je);
                ht !== Je && ht?.focus();
              });
              break;
            }
          case "selection":
          case "other":
            break;
          default:
            {
              const Je = at;
            }
        }
      }
      s?.(mt);
    }, [s]),
    pe = kq(() => {
      (M.current ?? D.current)?.focus();
    }, []),
    fe = kq(() => q.current, []),
    me = kq((mt, at) => (H.current.set(mt, at), () => {
      H.current.get(mt) === at && H.current.delete(mt);
    }), []),
    Ce = kq(mt => (j.current.add(mt), () => {
      j.current.delete(mt);
    }), []),
    ye = kq((mt, at) => (B.current.set(mt, at), () => {
      B.current.get(mt) === at && B.current.delete(mt);
    }), []),
    ke = kq(() => {
      const mt = B.current.get(O.current);
      return mt === void 0 || F.current !== "keyboard" && (M.current?.value ?? "") !== "" ? !1 : (mt(), !0);
    }, []),
    Re = kq(() => {
      const mt = H.current.get(O.current);
      return mt === void 0 || !le(mt, !0) ? !1 : mt.openFromKeyboard() ? !0 : (le(mt, !1), !1);
    }, [le]),
    Ne = kq(() => {
      const mt = M.current?.ownerDocument ?? L.current?.ownerDocument,
        at = mt?.activeElement;
      if (at == null || at === mt?.body) return !1;
      const Je = L.current;
      if (Je !== null && (at === Je || Je.contains(at)) || at.closest('[data-component="search-menu-popup"]') !== null) return !1;
      for (const ht of j.current) if (ht.contains(at)) return !1;
      return !0;
    }, []),
    Ke = Y9i(() => () => {
      const mt = K.current;
      switch (mt.kind) {
        case "selection":
          return K.current = {
            kind: "selection",
            focusAfter: null
          }, h === !1 && mt.focusAfter?.isConnected ? mt.focusAfter : h ?? !0;
        case "tab":
          return !1;
        case "other":
          return !Ne();
        default:
          return mt;
      }
    }, [Ne, h]),
    qe = e.groups ?? e.items,
    je = e.filteredItems,
    it = e.items !== void 0 || e.groups !== void 0 || je !== void 0,
    Ge = e.virtualization?.estimateSize,
    Xe = e.virtualization?.getItemKey,
    Be = Y9i(() => Xe === void 0 ? null : {
      estimateSize: Ge,
      getItemKey: Xe
    }, [Ge, Xe]),
    dt = kq((mt, at) => {
      O.current = mt, F.current = at.reason, dSv(x, at), g !== null && Be === null && at.reason !== "pointer" && GSv(M.current, at.index), G.highlight(mt, at.reason);
    }, [g, G, Be]),
    et = Vde(void 0),
    Qe = kq((mt, at) => {
      const Je = et.current;
      if (et.current = void 0, Je !== void 0 && at.reason === "input-clear" && at.event === Je) {
        at.cancel();
        return;
      }
      c?.(mt, at);
    }, [c]),
    lt = e.mode === "multiple",
    xe = Y9i(() => ({
      allowActivation: E,
      catalog: A,
      closeAfterNestedSelection: ce,
      focusInput: pe,
      hasFilterableCatalog: it,
      inputRef: M,
      isDismissClosing: Q,
      isOpen: y,
      isRootOpen: fe,
      isSubmenuHoverAccelerated: Y,
      listRef: D,
      multiple: lt,
      openHighlightedSubmenu: Re,
      registerSubmenu: me,
      registerSubmenuContent: Ce,
      registerToggle: ye,
      requestRootDismissFromTab: ue,
      resolveFinalFocus: Ke,
      setSubmenuActive: le,
      toggleHighlighted: ke,
      tooltipTargets: G,
      triggerRef: L,
      virtualization: Be,
      virtualizerRef: x
    }), [E, A, ce, pe, it, Q, y, fe, Y, lt, Re, me, Ce, ye, ue, Ke, le, ke, G, Be]),
    rt = {
      autoHighlight: !0,
      disabled: o,
      filter: l,
      filteredItems: je,
      inputValue: a,
      items: qe,
      itemToStringLabel: u,
      itemToStringValue: Mvu,
      onOpenChange: oe,
      onOpenChangeComplete: de,
      open: y,
      onItemHighlighted: dt,
      virtualized: Be !== null
    };
  let Ue;
  return e.mode === "multiple" ? Ue = i6s(ufu, {
    ...rt,
    defaultValue: e.defaultValue,
    multiple: !0,
    onInputValueChange: Qe,
    onValueChange: (mt, at) => {
      e.onValueChange?.(mt, at), at.isCanceled || (et.current = at.event);
    },
    value: e.value,
    children: t
  }) : Ue = i6s(ufu, {
    ...rt,
    defaultValue: e.mode === "selection" ? e.defaultValue : void 0,
    onInputValueChange: c,
    onValueChange: e.mode === "selection" ? e.onValueChange : void 0,
    value: e.mode === "selection" ? e.value : null,
    children: t
  }), i6s(vSv, {
    value: xe,
    children: Ue
  });
}
var o6s,
  Mvu,
  Dvu = W({
    "search-menu-root.js"() {
      "use strict";

      I(), s1l(), IAn(), rde(), X9s(), I8t(), LPs(), BSt(), V9i(), e6s(), K9i(), oyv(), o6s = 300, Mvu = () => "";
    }
  });
import { jsx as a6s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zSv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as X9i, useId as KSv, useContext as YSv, useLayoutEffect as XSv } from "./react-runtime/react/esm-index-production.js";
function ZSv(e) {
  const t = zSv(49);
  let n, i, r, s, o;
  t[0] !== e ? ({
    children: n,
    defaultOpen: o,
    open: i,
    onOpenChange: r,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = o === void 0 ? !1 : o,
    {
      isOpen: c,
      closeFromItemPress: l
    } = NQe("SubMenu"),
    [u, h] = iq(i, a, void 0, "SearchMenu.MenuSubMenu"),
    p = pu(u),
    g = pu(c),
    f = X9i(null),
    v = X9i(!1),
    b = X9i(!1),
    y = X9i(!1),
    w = KSv(),
    E = YSv($Oi);
  let x;
  t[6] !== i || t[7] !== r || t[8] !== p || t[9] !== E || t[10] !== h ? (x = (ue, de) => {
    if (p.current === ue) return;
    if (!ue && Avu("search", de.reason, f.current?.querySelector('[data-component="search-menu-input"] input') ?? null)) {
      de.cancel();
      return;
    }
    if (r?.(ue, de), de.isCanceled) return;
    const pe = f.current;
    !ue && (de.reason === "trigger-hover" || de.reason === "sibling-open") && pe?.contains(pe.ownerDocument.activeElement) && E?.current?.focus({
      preventScroll: !0
    }), i === void 0 && (p.current = ue), h(ue);
  }, t[6] = i, t[7] = r, t[8] = p, t[9] = E, t[10] = h, t[11] = x) : x = t[11];
  const A = x;
  let M;
  t[12] !== A || t[13] !== p ? (M = (ue, de) => {
    if (p.current === ue) return !0;
    const pe = de === void 0 ? Q9s(new Event("search-menu-submenu")) : uvu(de);
    return b.current = !ue && !y.current, A(ue, pe), pe.isCanceled ? (b.current = !1, !1) : !0;
  }, t[12] = A, t[13] = p, t[14] = M) : M = t[14];
  const D = M;
  let L;
  t[15] !== A ? (L = (ue, de) => {
    b.current = !1, A(ue, de);
  }, t[15] = A, t[16] = L) : L = t[16];
  const O = L;
  let F, H;
  t[17] !== u ? (F = () => {
    u && (b.current = !1, y.current = !1);
  }, H = [u], t[17] = u, t[18] = F, t[19] = H) : (F = t[18], H = t[19]), XSv(F, H);
  let B;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (B = () => b.current, t[20] = B) : B = t[20];
  const G = B;
  let j;
  t[21] !== D ? (j = {
    close: ue => D(!1, ue),
    openFromKeyboard: () => D(!0)
  }, t[21] = D, t[22] = j) : j = t[22];
  const q = j,
    z = JSv;
  let Y;
  t[23] !== p ? (Y = () => {
    const ue = f.current;
    return p.current && ue !== null && ue.contains(ue.ownerDocument.activeElement);
  }, t[23] = p, t[24] = Y) : Y = t[24];
  const Z = Y;
  let X;
  t[25] !== l ? (X = ue => {
    const de = l(ue.event);
    return y.current = de, de;
  }, t[25] = l, t[26] = X) : X = t[26];
  const K = X;
  let Q;
  t[27] !== g ? (Q = () => g.current, t[27] = g, t[28] = Q) : Q = t[28];
  let te;
  t[29] !== p ? (te = () => p.current, t[29] = p, t[30] = te) : te = t[30];
  let ee;
  t[31] !== K || t[32] !== w || t[33] !== u || t[34] !== q || t[35] !== Q || t[36] !== te ? (ee = {
    closeAfterNestedSelection: K,
    closeSubmenu: q.close,
    contentId: w,
    contentRef: f,
    contentType: "search",
    focusParentInput: c6s,
    isParentRootOpen: Q,
    isSubmenuOpen: te,
    keyboardOpenRef: v,
    open: u,
    parent: "menu",
    registerParentSubmenuContent: QSv,
    requestParentDismissFromTab: z,
    returnFocusOnClose: G,
    submenuHandle: q
  }, t[31] = K, t[32] = w, t[33] = u, t[34] = q, t[35] = Q, t[36] = te, t[37] = ee) : ee = t[37];
  const ne = ee;
  let oe;
  t[38] !== n || t[39] !== Z ? (oe = a6s(qLs.Provider, {
    value: Z,
    children: n
  }), t[38] = n, t[39] = Z, t[40] = oe) : oe = t[40];
  let ce;
  t[41] !== O || t[42] !== u || t[43] !== s || t[44] !== oe ? (ce = a6s(LZl, {
    ...s,
    open: u,
    onOpenChange: O,
    children: oe
  }), t[41] = O, t[42] = u, t[43] = s, t[44] = oe, t[45] = ce) : ce = t[45];
  let le;
  return t[46] !== ne || t[47] !== ce ? (le = a6s(z9i.Provider, {
    value: ne,
    children: ce
  }), t[46] = ne, t[47] = ce, t[48] = le) : le = t[48], le;
}
function QSv() {
  return c6s;
}
function JSv(e) {
  if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return !1;
  const t = WSv(e.target);
  return t === null ? !1 : (e.preventDefault(), t.focus(), !0);
}
var c6s,
  ekv = W({
    "search-menu-menu-submenu.js"() {
      "use strict";

      I(), lX(), rde(), oxn(), dPe(), zLs(), BSt(), Dvu(), K9i(), c6s = () => {};
    }
  });
import { jsx as R1e, jsxs as Pvu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as h$t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as l6s, useContext as tkv, useEffect as nkv, useState as ikv } from "./react-runtime/react/esm-index-production.js";
import { createPortal as rkv } from "./react-runtime/react-dom/esm-index-production.js";
function skv(e, t) {
  if (!(e instanceof HTMLInputElement) && !(e instanceof HTMLTextAreaElement)) return null;
  if (t === "rtl") {
    const n = e.value.length;
    return e.selectionStart === n && e.selectionEnd === n;
  }
  return e.selectionStart === 0 && e.selectionEnd === 0;
}
function Lvu() {
  const e = h$t(16),
    {
      closeSubmenu: t,
      contentId: n,
      contentRef: i,
      isSubmenuOpen: r,
      keyboardOpenRef: s,
      open: o,
      registerParentSubmenuContent: a,
      requestParentDismissFromTab: c
    } = hRn("SubMenuContent"),
    l = IM();
  let u;
  e[0] !== t || e[1] !== l || e[2] !== r || e[3] !== c ? (u = v => {
    if (v.key === "Tab") {
      !c(v.nativeEvent) && v.nativeEvent.defaultPrevented && v.preventBaseUIHandler();
      return;
    }
    const b = l === "rtl" ? "ArrowRight" : "ArrowLeft";
    v.key !== b && v.key !== "Escape" || !r() || v.key === b && skv(v.target, l) === !1 || (v.preventDefault(), v.stopPropagation(), t(v.key === "Escape" ? v.nativeEvent : void 0));
  }, e[0] = t, e[1] = l, e[2] = r, e[3] = c, e[4] = u) : u = e[4];
  const h = u;
  let p, g;
  e[5] !== i || e[6] !== o || e[7] !== a ? (p = () => {
    const v = i.current;
    if (!(!o || v === null)) return a(v);
  }, g = [i, o, a], e[5] = i, e[6] = o, e[7] = a, e[8] = p, e[9] = g) : (p = e[8], g = e[9]), l6s(p, g);
  let f;
  return e[10] !== n || e[11] !== i || e[12] !== h || e[13] !== s || e[14] !== o ? (f = {
    contentId: n,
    contentRef: i,
    handleKeyDown: h,
    keyboardOpenRef: s,
    open: o
  }, e[10] = n, e[11] = i, e[12] = h, e[13] = s, e[14] = o, e[15] = f) : f = e[15], f;
}
function Nvu(e) {
  const t = h$t(2),
    {
      ref: n
    } = e;
  let i;
  return t[0] !== n ? (i = R1e("div", {
    ref: n,
    "data-component": "search-menu-submenu-portal-slot",
    className: "ui-jp7ctv"
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function Ovu() {
  const e = h$t(3),
    t = tkv(W9i),
    {
      parent: n
    } = hRn("SubMenuContent");
  let i;
  return e[0] !== n || e[1] !== t ? (i = r => n === "search-menu" && t !== null ? rkv(r, t) : r, e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
}
function okv(e) {
  const t = h$t(32);
  let n, i, r, s, o, a, c, l, u;
  t[0] !== e ? ({
    children: n,
    value: u,
    delay: c,
    closeDelay: i,
    disabled: r,
    indicator: s,
    trailing: l,
    ref: a,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9]);
  const h = c === void 0 ? 0 : c,
    p = IM(),
    {
      isSubmenuHoverAccelerated: g,
      registerSubmenu: f
    } = Sq("SubMenuTrigger"),
    {
      contentId: v,
      contentType: b,
      submenuHandle: y
    } = hRn("SubMenuTrigger");
  let w, E;
  t[10] !== r || t[11] !== f || t[12] !== y || t[13] !== u ? (w = () => {
    if (!r) return f(u, y);
  }, E = [r, f, y, u], t[10] = r, t[11] = f, t[12] = y, t[13] = u, t[14] = w, t[15] = E) : (w = t[14], E = t[15]), nkv(w, E);
  const x = g ? 0 : h;
  let A;
  t[16] !== n || t[17] !== v || t[18] !== b || t[19] !== p || t[20] !== r || t[21] !== s || t[22] !== o || t[23] !== a || t[24] !== l || t[25] !== u ? (A = D => {
    const L = xSv(D);
    return R1e(DSv, {
      ...o,
      ref: a,
      detachedTriggerProps: {
        ...L,
        "aria-controls": v,
        "aria-haspopup": b === "search" ? "listbox" : "menu"
      },
      disabled: r,
      onSelect: akv,
      trailingKind: l != null ? "value" : void 0,
      trailing: Pvu("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-5tgm6f ui-euugli",
        children: [typeof l == "string" || typeof l == "number" ? R1e($s, {
          color: "tertiary",
          size: "md",
          title: String(l),
          truncate: !0,
          children: l
        }) : l, s, R1e(ki, {
          color: "tertiary",
          name: p === "rtl" ? "chevron-left" : "chevron-right"
        })]
      }),
      value: u,
      children: n
    });
  }, t[16] = n, t[17] = v, t[18] = b, t[19] = p, t[20] = r, t[21] = s, t[22] = o, t[23] = a, t[24] = l, t[25] = u, t[26] = A) : A = t[26];
  let M;
  return t[27] !== i || t[28] !== r || t[29] !== x || t[30] !== A ? (M = R1e(HYl, {
    closeDelay: i,
    delay: x,
    disabled: r,
    nativeButton: !1,
    openOnHover: !0,
    render: A
  }), t[27] = i, t[28] = r, t[29] = x, t[30] = A, t[31] = M) : M = t[31], M;
}
function akv(e) {
  e.preventDefault();
}
function ckv(e) {
  const t = h$t(22);
  let n, i, r;
  t[0] !== e ? ({
    children: n,
    ref: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const {
      contentType: s
    } = hRn("SubMenuContent"),
    {
      contentId: o,
      contentRef: a,
      handleKeyDown: c,
      keyboardOpenRef: l,
      open: u
    } = Lvu();
  if (s !== "menu") throw new Error('SearchMenu.SubMenuContent requires SearchMenu.SubMenu contentType="menu"');
  const h = IM();
  let p;
  t[4] !== a || t[5] !== r ? (p = [a, r], t[4] = a, t[5] = r, t[6] = p) : p = t[6];
  const g = sq(p),
    f = Ovu();
  let v, b;
  t[7] !== a || t[8] !== l || t[9] !== u ? (v = () => {
    if (!u || !l.current) return;
    l.current = !1;
    const x = requestAnimationFrame(() => {
      a.current?.querySelector('[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]')?.focus();
    });
    return () => cancelAnimationFrame(x);
  }, b = [a, l, u], t[7] = a, t[8] = l, t[9] = u, t[10] = v, t[11] = b) : (v = t[10], b = t[11]), l6s(v, b);
  const y = pFi[h];
  let w;
  t[12] !== n || t[13] !== o || t[14] !== c || t[15] !== g || t[16] !== i || t[17] !== y ? (w = R1e(HPs, {
    ...i,
    ref: g,
    backdrop: !1,
    offset: bxn,
    onKeyDown: c,
    placement: y,
    popupId: o,
    returnFocus: !1,
    children: n
  }), t[12] = n, t[13] = o, t[14] = c, t[15] = g, t[16] = i, t[17] = y, t[18] = w) : w = t[18];
  let E;
  return t[19] !== f || t[20] !== w ? (E = f(w), t[19] = f, t[20] = w, t[21] = E) : E = t[21], E;
}
function lkv(e) {
  const t = h$t(43);
  let n, i, r, s;
  t[0] !== e ? ({
    "aria-label": n,
    children: i,
    ref: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const {
      inputRef: o
    } = Sq("SubMenuSearchContent"),
    {
      contentType: a,
      isParentRootOpen: c,
      isSubmenuOpen: l,
      parent: u,
      returnFocusOnClose: h
    } = hRn("SubMenuSearchContent"),
    {
      contentId: p,
      contentRef: g,
      handleKeyDown: f,
      open: v
    } = Lvu();
  if (a !== "search") throw new Error('SearchMenu.SubMenuSearchContent requires SearchMenu.SubMenu contentType="search"');
  const b = IM();
  let y;
  t[5] !== g || t[6] !== s ? (y = [g, s], t[5] = g, t[6] = s, t[7] = y) : y = t[7];
  const w = sq(y),
    E = Ovu(),
    [x, A] = ikv(null);
  let M, D;
  t[8] !== o || t[9] !== c || t[10] !== l || t[11] !== v ? (M = () => {
    if (!v) return;
    const X = requestAnimationFrame(() => {
      c() && l() && o.current?.isConnected && o.current.focus({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(X);
  }, D = [o, c, l, v], t[8] = o, t[9] = c, t[10] = l, t[11] = v, t[12] = M, t[13] = D) : (M = t[12], D = t[13]), l6s(M, D);
  let L;
  t[14] !== n || t[15] !== p ? (L = {
    ariaLabel: n,
    listId: p
  }, t[14] = n, t[15] = p, t[16] = L) : L = t[16];
  let O;
  t[17] !== i || t[18] !== x ? (O = R1e(W9i.Provider, {
    value: x,
    children: i
  }), t[17] = i, t[18] = x, t[19] = O) : O = t[19];
  let F;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (F = R1e(Nvu, {
    ref: A
  }), t[20] = F) : F = t[20];
  let H;
  t[21] !== L || t[22] !== O ? (H = Pvu(H9i.Provider, {
    value: L,
    children: [O, F]
  }), t[21] = L, t[22] = O, t[23] = H) : H = t[23];
  const B = H,
    G = pFi[b],
    j = u === "menu" ? void 0 : !1;
  let q;
  t[24] !== u || t[25] !== h ? (q = u === "menu" && h !== void 0 ? {
    returnFocus: h
  } : void 0, t[24] = u, t[25] = h, t[26] = q) : q = t[26];
  let z;
  t[27] !== n || t[28] !== B || t[29] !== u ? (z = u === "menu" ? B : R1e(A9i, {
    "aria-label": n,
    finalFocus: !1,
    render: R1e("div", {
      role: "presentation",
      style: {
        display: "contents"
      }
    }),
    ...fvu(),
    children: B
  }), t[27] = n, t[28] = B, t[29] = u, t[30] = z) : z = t[30];
  let Y;
  t[31] !== n || t[32] !== f || t[33] !== w || t[34] !== r || t[35] !== q || t[36] !== z || t[37] !== G || t[38] !== j ? (Y = R1e($Yl, {
    ...r,
    ref: w,
    "aria-label": n,
    backdrop: !1,
    "data-component": "search-menu-popup",
    offset: bxn,
    onKeyDown: f,
    placement: G,
    popupRole: "presentation",
    returnFocus: j,
    submenu: q,
    children: z
  }), t[31] = n, t[32] = f, t[33] = w, t[34] = r, t[35] = q, t[36] = z, t[37] = G, t[38] = j, t[39] = Y) : Y = t[39];
  let Z;
  return t[40] !== E || t[41] !== Y ? (Z = E(Y), t[40] = E, t[41] = Y, t[42] = Z) : Z = t[42], Z;
}
var ukv = W({
  "search-menu-submenu.js"() {
    "use strict";

    I(), G5(), WPs(), WYl(), zLs(), BSt(), V9i(), Evu(), K9i(), JU(), mw(), ip(), Ffu();
  }
});
import { jsx as r_, jsxs as USt, Fragment as u6s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as G$ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isValidElement as Fvu, useId as dkv, useRef as Bvu, useState as Uvu, useLayoutEffect as hkv } from "./react-runtime/react/esm-index-production.js";