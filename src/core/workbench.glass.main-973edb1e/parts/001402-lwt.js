function lwt(t) {
  const e = LNS(25),
    {
      children: n,
      disabled: i,
      leading: r,
      trailing: s,
      rightFallback: o,
      trailingAccessory: a,
      trailingHidden: l,
      wideLeft: c,
      leadingStyle: u,
      contentStyle: d,
      trailingStyle: h
    } = t,
    p = i === void 0 ? !1 : i,
    f = l === void 0 ? !1 : l,
    g = c === void 0 ? !1 : c,
    _ = s ?? o,
    b = _ != null || a != null;
  let y;
  e[0] !== u || e[1] !== g ? (y = cA1({
    wideLeft: g
  }, u), e[0] = u, e[1] = g, e[2] = y) : y = e[2];
  const S = y;
  let k;
  e[3] !== d ? (k = uA1(d), e[3] = d, e[4] = k) : k = e[4];
  const w = k;
  let T;
  e[5] !== p || e[6] !== f || e[7] !== h ? (T = dA1({
    disabled: p,
    trailingHidden: f
  }, h), e[5] = p, e[6] = f, e[7] = h, e[8] = T) : T = e[8];
  const I = T;
  let A;
  e[9] !== r || e[10] !== S ? (A = r != null ? qTp("span", {
    className: S.className,
    style: S.style,
    "data-component": "menu-item-left",
    children: r
  }) : null, e[9] = r, e[10] = S, e[11] = A) : A = e[11];
  let P;
  e[12] !== n || e[13] !== w.className || e[14] !== w.style ? (P = qTp("div", {
    className: w.className,
    style: w.style,
    "data-component": "menu-item-content",
    children: n
  }), e[12] = n, e[13] = w.className, e[14] = w.style, e[15] = P) : P = e[15];
  let M;
  e[16] !== b || e[17] !== _ || e[18] !== I || e[19] !== a ? (M = b ? zTp("span", {
    className: I.className,
    style: I.style,
    "data-component": "menu-item-right",
    children: [_, a]
  }) : null, e[16] = b, e[17] = _, e[18] = I, e[19] = a, e[20] = M) : M = e[20];
  let N;
  return e[21] !== A || e[22] !== P || e[23] !== M ? (N = zTp(yw, {
    iconSize: "base",
    children: [A, P, M]
  }), e[21] = A, e[22] = P, e[23] = M, e[24] = N) : N = e[24], N;
}
var RWt = L({
  "menu-row-layout.js"() {
    "use strict";

    E(), _ne(), uR();
  }
});
import { createContext as ONS, useContext as FNS } from "./react-runtime/react/esm-index-production.js";
function Xbi() {
  return FNS(EDa);
}
var EDa,
  Wwn = L({
    "menu-sublayer-context.js"() {
      "use strict";

      E(), EDa = ONS(!1);
    }
  });
import { c as BNS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UNS(t, e) {
  return yWr(t, e, "useMenuItemSearch");
}
function yWr(t, e, n) {
  const i = BNS(3),
    {
      searchValue: r
    } = Vbi(n);
  if (e || !r || !t) return !0;
  let s;
  return i[0] !== t || i[1] !== r ? (s = t.toLowerCase().includes(r.toLowerCase()), i[0] = t, i[1] = r, i[2] = s) : s = i[2], s;
}
var SWr = L({
  "use-menu-item-search.js"() {
    "use strict";

    E(), Hwn();
  }
});
import { jsx as cwt, jsxs as IDa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jNS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as $NS, useContext as HNS, useState as VTp, useRef as Gwn, useId as WNS, useSyncExternalStore as GNS, useCallback as qwn, useMemo as qNS, useEffect as zNS } from "./react-runtime/react/esm-index-production.js";
import { createPortal as VNS } from "./react-runtime/react-dom/esm-index-production.js";
function KNS() {
  return HNS(xDa);
}
function KTp(t) {
  const e = jNS(9);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    label: i,
    ignoreSearch: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? !1 : s,
    a = i ?? (typeof n == "string" ? n : "");
  if (!yWr(a, o, "LegacyMenu.Item")) return null;
  let c;
  return e[5] !== n || e[6] !== a || e[7] !== r ? (c = cwt(YTp, {
    ...r,
    contextPart: "LegacyMenu.Item",
    itemLabel: a,
    children: n
  }), e[5] = n, e[6] = a, e[7] = r, e[8] = c) : c = e[8], c;
}
function YTp({
  children: t,
  "data-testid": e,
  "aria-haspopup": n,
  "aria-expanded": i,
  mentionMenuFlatIndex: r,
  disabled: s = !1,
  onMouseDown: o,
  onAuxClick: a,
  onSelect: l,
  onKeyDown: c,
  leading: u,
  trailing: d,
  tooltip: h,
  tooltipDisabled: p = !1,
  tooltipOpenDelay: f = 0,
  tooltipCloseDelay: g = 0,
  tooltipSurface: _ = "default",
  closeOnSelect: b,
  description: y,
  rootStyle: S,
  leadingStyle: k,
  contentStyle: w,
  trailingStyle: T,
  variant: I = "default",
  trailingVisibility: A = "always",
  selected: P = !1,
  radioChecked: M,
  indent: N = !1,
  wideLeftSection: O = !1,
  draggable: U,
  ref: j,
  itemLabel: $,
  referenceRef: H,
  itemPropsTransform: W,
  trailingAccessory: z,
  contextPart: K
}) {
  const {
      activeIndexStore: G,
      shouldAllowPointerInteraction: Y,
      closeMenuLayersOnSelect: Q,
      setIsOpen: X,
      getItemProps: ee,
      closeOnSelect: te,
      virtualFocus: ie,
      activeDescendantIdPrefix: re
    } = Vbi(K),
    se = Xbi(),
    oe = Kbi(),
    le = xD(),
    ce = oe === "body",
    ae = b ?? te ?? !0,
    {
      ref: de,
      index: ue
    } = ZLr({
      label: $ || null
    }),
    pe = bWr(G, ue),
    [me, fe] = VTp(!1),
    be = Oda(),
    ge = Gwn(null),
    _e = WNS(),
    Ee = U != null,
    ye = U?.mode === "pointer",
    Te = GNS(Q3.subscribe, Q3.isDragActive, Q3.isDragActive),
    Ce = Gwn(null),
    De = Gwn(null),
    Re = Gwn(null),
    Me = Gwn(null),
    Fe = Gwn(!1),
    [we, $e] = VTp(null),
    {
      ref: Le,
      isDragging: qe
    } = JWe({
      id: U?.id ?? `menu-item-${_e}`,
      data: U?.data ?? QTp,
      disabled: !Ee || ye || (U?.disabled ?? !1),
      dragImageOffset: U?.dragImageOffset,
      onDragStart: U?.onDragStart,
      onDragEnd: U?.onDragEnd
    }),
    Ue = H6([de, H, j, Ee && !ye ? Le : null]),
    Pe = qwn(Ft => {
      ge.current = Ft;
    }, []),
    Oe = qNS(() => ({
      setSubMenuOpen: fe,
      isSubMenuOpen: me,
      registerSubMenuOpener: Pe
    }), [me, Pe]),
    Je = YIh(_);
  zNS(() => () => {
    Ce.current?.(), Re.current != null && cancelAnimationFrame(Re.current);
  }, []);
  const it = qwn(() => {
      Re.current = null;
      const Ft = De.current,
        Wt = Me.current;
      !Ft || !Wt || (Ft.style.transform = `translate3d(${Wt.x + 8}px, ${Wt.y + 8}px, 0)`);
    }, []),
    rt = qwn(Ft => {
      Me.current = Ft, Re.current == null && (Re.current = requestAnimationFrame(it));
    }, [it]),
    Ke = qwn(Ft => {
      De.current = Ft, it();
    }, [it]),
    nt = () => {
      if (s) return;
      const Ft = {
        defaultPrevented: !1,
        preventDefault: () => {
          Ft.defaultPrevented = !0;
        }
      };
      l?.(Ft), ae && !Ft.defaultPrevented && Q(X);
    },
    ze = Ft => {
      if (Fe.current) {
        Fe.current = !1, Ft.preventDefault(), Ft.stopPropagation();
        return;
      }
      if (!Y(Ft.nativeEvent)) {
        Ft.preventDefault(), Ft.stopPropagation();
        return;
      }
      nt();
    },
    ct = qwn(Ft => {
      if (!Y(Ft.nativeEvent)) {
        Ft.preventDefault(), Ft.stopPropagation();
        return;
      }
      if (o?.(Ft), !Ft.defaultPrevented) {
        if (ye && U != null && !U.disabled && Ft.button === 0) {
          Ce.current?.();
          const Wt = Q3.getInstance(),
            nn = Ft.currentTarget,
            tn = {
              clientX: Ft.clientX,
              clientY: Ft.clientY,
              isDragging: !1
            },
            gn = () => {
              document.removeEventListener("mousemove", Tn, !0), document.removeEventListener("mouseup", In, !0), Re.current != null && (cancelAnimationFrame(Re.current), Re.current = null), Me.current = null, Ce.current = null, Wt.clearData(), setTimeout(() => {
                Fe.current = !1;
              }, 0);
            },
            Tn = en => {
              const wn = en.clientX - tn.clientX,
                fn = en.clientY - tn.clientY;
              if (!(!tn.isDragging && Math.hypot(wn, fn) < 4)) {
                if (!tn.isDragging) {
                  tn.isDragging = !0, Fe.current = !0, Wt.setData(U.data);
                  const xn = nn.getBoundingClientRect().width;
                  rt({
                    x: en.clientX,
                    y: en.clientY
                  }), $e(xn), U.onPointerDragStart?.(en);
                }
                en.preventDefault(), rt({
                  x: en.clientX,
                  y: en.clientY
                }), U.onPointerDragMove?.(en);
              }
            },
            In = en => {
              if (!tn.isDragging) {
                gn();
                return;
              }
              en.preventDefault(), $e(null), U.onPointerDragEnd?.(en), gn();
            };
          Ce.current = gn, document.addEventListener("mousemove", Tn, !0), document.addEventListener("mouseup", In, !0);
        }
        ie && !Ee && Ft.preventDefault();
      }
    }, [U, Ee, ye, o, rt, Y, ie]),
    ht = qwn(Ft => {
      if (!Y(Ft.nativeEvent)) {
        Ft.preventDefault(), Ft.stopPropagation();
        return;
      }
      a?.(Ft);
    }, [a, Y]),
    xe = Ft => {
      s || (c?.(Ft), !Ft.defaultPrevented && ((Ft.key === "Enter" || Ft.key === " ") && (Ft.preventDefault(), Ft.stopPropagation(), nt()), m0t(Ft.key, le) === "end" && ge.current && (Ft.preventDefault(), Ft.stopPropagation(), ge.current())));
    },
    lt = ee({
      ...Ybi(re, ue),
      onClick: ze,
      onKeyDown: xe,
      onMouseDown: ct,
      onAuxClick: ht
    }),
    He = W?.(lt) ?? lt,
    Ne = d != null ? cwt(xDa.Provider, {
      value: Oe,
      children: d
    }) : void 0,
    tt = hda(),
    ot = aOr(),
    gt = pda(),
    pt = y != null ? IDa("div", {
      className: tt.className,
      style: tt.style,
      children: [cwt("div", {
        className: ot.className,
        style: ot.style,
        children: t
      }), cwt("div", {
        className: gt.className,
        style: gt.style,
        "data-component": "menu-item-description",
        children: y
      })]
    }) : t,
    mt = p || Te || me,
    bt = A === "focused" && (Te || !pe),
    It = Rpi({
      disabled: s,
      expanded: i === !0,
      focused: !Te && pe,
      indent: N,
      inSubmenu: se,
      selected: P,
      variant: I
    }, S),
    Et = {
      role: M === void 0 ? "menuitem" : "menuitemradio",
      tabIndex: pe ? 0 : -1,
      ...(M !== void 0 ? {
        "aria-checked": M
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
      draggable: ye ? !1 : void 0,
      "data-disabled": s || void 0,
      "data-focused": !Te && pe ? !0 : void 0,
      "data-menu-draggable": Ee || void 0,
      "data-selected": P || void 0,
      "data-has-description": y != null || void 0,
      "data-variant": I !== "default" ? I : void 0,
      "data-indent": N || void 0,
      "data-wide-left": O || void 0,
      "data-dragging": qe || we != null || void 0,
      ...(e ? {
        "data-testid": e
      } : {}),
      ...(r !== void 0 ? {
        "data-mention-menu-flat-index": String(r)
      } : {}),
      [AWt]: oe,
      className: It.className,
      style: It.style,
      ...He
    },
    Tt = {
      className: "ui-u96u03 ui-47corl ui-ixxii4 ui-13vifvy ui-u1ixa1 ui-1so62im ui-18ivbjn"
    },
    Gt = we != null && U?.preview != null ? VNS(cwt("div", {
      "aria-hidden": "true",
      ref: Ke,
      className: Tt.className,
      style: {
        ...Tt.style,
        width: we
      },
      children: U.preview
    }), document.body) : null,
    jt = ce ? IDa("li", {
      ref: Ue,
      ...Et,
      children: [cwt(lwt, {
        disabled: s,
        leading: u,
        trailing: Ne,
        trailingAccessory: z,
        trailingHidden: bt,
        wideLeft: O,
        leadingStyle: k,
        contentStyle: w,
        trailingStyle: T,
        children: pt
      }), Gt]
    }) : IDa("div", {
      ref: Ue,
      ...Et,
      children: [cwt(lwt, {
        disabled: s,
        leading: u,
        trailing: Ne,
        trailingAccessory: z,
        trailingHidden: bt,
        wideLeft: O,
        leadingStyle: k,
        contentStyle: w,
        trailingStyle: T,
        children: pt
      }), Gt]
    });
  return h != null ? cwt(Ejt, {
    closeDelay: g,
    content: mt ? null : h,
    disabled: mt,
    openDelay: f,
    surfaceStyle: Je,
    children: jt
  }) : jt;
}
var XTp,
  QTp,
  xDa,
  ADa = L({
    "menu-item.js"() {
      "use strict";

      E(), W6(), Y$t(), okt(), c0t(), d0t(), fjt(), Hwn(), Ijt(), Y1n(), yst(), awt(), RWt(), _ne(), Wwn(), SWr(), Vj(), XTp = kWe("@@menu-item-noop"), QTp = new XTp({}), xDa = $NS(null);
    }
  });
import { jsx as RDa, Fragment as YNS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as PDa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as XNS, useContext as QNS, useState as ZNS } from "./react-runtime/react/esm-index-production.js";
function ZTp(t) {
  const e = QNS(MDa);
  if (!e) throw new Error(`${t} must be used within LegacyMenu.ExpandableSection`);
  return e;
}
function JNS(t) {
  const e = PDa(13),
    {
      children: n,
      defaultExpanded: i,
      expanded: r,
      onExpandedChange: s
    } = t,
    o = i === void 0 ? !1 : i,
    [a, l] = ZNS(o),
    c = r !== void 0,
    u = c ? r : a;
  let d;
  e[0] !== c || e[1] !== s ? (d = b => {
    c || l(b), s?.(b);
  }, e[0] = c, e[1] = s, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] !== u || e[4] !== h ? (p = () => h(!u), e[3] = u, e[4] = h, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== u || e[7] !== h || e[8] !== f ? (g = {
    expanded: u,
    setExpanded: h,
    toggle: f
  }, e[6] = u, e[7] = h, e[8] = f, e[9] = g) : g = e[9];
  let _;
  return e[10] !== n || e[11] !== g ? (_ = RDa(MDa.Provider, {
    value: g,
    children: n
  }), e[10] = n, e[11] = g, e[12] = _) : _ = e[12], _;
}
function eLS(t) {
  const e = PDa(18),
    {
      children: n,
      contentStyle: i,
      leading: r,
      leadingStyle: s,
      rootStyle: o,
      trailing: a,
      trailingStyle: l,
      label: c
    } = t,
    {
      expanded: u,
      setExpanded: d,
      toggle: h
    } = ZTp("LegacyMenu.ExpandableSectionTrigger"),
    p = xD();
  let f;
  e[0] !== u || e[1] !== r ? (f = typeof r == "function" ? r(u) : r, e[0] = u, e[1] = r, e[2] = f) : f = e[2];
  const g = f;
  let _;
  e[3] !== p || e[4] !== u || e[5] !== d ? (_ = k => {
    const w = m0t(k.key, p);
    if (w === "end" && !u) {
      k.preventDefault(), k.stopPropagation(), d(!0);
      return;
    }
    w === "start" && u && (k.preventDefault(), k.stopPropagation(), d(!1));
  }, e[3] = p, e[4] = u, e[5] = d, e[6] = _) : _ = e[6];
  const b = _,
    y = c ?? (typeof n == "string" ? n : void 0);
  let S;
  return e[7] !== n || e[8] !== i || e[9] !== b || e[10] !== s || e[11] !== g || e[12] !== o || e[13] !== y || e[14] !== h || e[15] !== a || e[16] !== l ? (S = RDa(KTp, {
    closeOnSelect: !1,
    contentStyle: i,
    wideLeftSection: !0,
    leading: g,
    leadingStyle: s,
    rootStyle: o,
    trailing: a,
    trailingStyle: l,
    label: y,
    onKeyDown: b,
    onSelect: h,
    children: n
  }), e[7] = n, e[8] = i, e[9] = b, e[10] = s, e[11] = g, e[12] = o, e[13] = y, e[14] = h, e[15] = a, e[16] = l, e[17] = S) : S = e[17], S;
}
function tLS(t) {
  const e = PDa(2),
    {
      children: n
    } = t,
    {
      expanded: i
    } = ZTp("LegacyMenu.ExpandableSectionContent");
  if (!i) return null;
  let r;
  return e[0] !== n ? (r = RDa(YNS, {
    children: n
  }), e[0] = n, e[1] = r) : r = e[1], r;
}
var MDa,
  nLS = L({
    "MenuExpandableSection.js"() {
      "use strict";

      E(), Y$t(), ADa(), Vj(), MDa = XNS(null);
    }
  });
import { jsx as Sst, jsxs as iLS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as JTp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as rLS } from "./react-runtime/react/esm-index-production.js";
function sLS(t) {
  const e = JTp(9);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    label: r,
    ignoreSearch: i,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = r ?? (typeof n == "string" ? n : "");
  if (!yWr(o, i, "LegacyMenu.CheckboxItem")) return null;
  let l;
  return e[5] !== n || e[6] !== o || e[7] !== s ? (l = Sst(oLS, {
    ...s,
    itemLabel: o,
    children: n
  }), e[5] = n, e[6] = o, e[7] = s, e[8] = l) : l = e[8], l;
}
function oLS(t) {
  const e = JTp(83),
    {
      children: n,
      "data-testid": i,
      checked: r,
      defaultChecked: s,
      onChange: o,
      disabled: a,
      trailing: l,
      description: c,
      tooltip: u,
      tooltipOpenDelay: d,
      tooltipCloseDelay: h,
      tooltipSurface: p,
      closeOnSelect: f,
      itemLabel: g,
      rootStyle: _,
      contentStyle: b,
      trailingStyle: y
    } = t,
    S = s === void 0 ? !1 : s,
    k = a === void 0 ? !1 : a,
    w = d === void 0 ? 0 : d,
    T = h === void 0 ? 0 : h,
    I = p === void 0 ? "default" : p,
    {
      activeIndexStore: A,
      shouldAllowPointerInteraction: P,
      closeMenuLayersOnSelect: M,
      getItemProps: N,
      setIsOpen: O,
      closeOnSelect: U,
      activeDescendantIdPrefix: j
    } = Vbi("LegacyMenu.CheckboxItem"),
    $ = Xbi(),
    H = Kbi(),
    W = H === "body",
    z = f ?? U ?? !1,
    [K, G] = rLS(S),
    Y = r !== void 0,
    Q = Y ? r : K,
    X = g || null;
  let ee;
  e[0] !== X ? (ee = {
    label: X
  }, e[0] = X, e[1] = ee) : ee = e[1];
  const {
      ref: te,
      index: ie
    } = ZLr(ee),
    re = bWr(A, ie),
    se = Oda();
  let oe;
  e[2] !== I ? (oe = YIh(I), e[2] = I, e[3] = oe) : oe = e[3];
  const le = oe;
  let ce;
  e[4] !== M || e[5] !== z || e[6] !== k || e[7] !== Q || e[8] !== Y || e[9] !== o || e[10] !== O ? (ce = () => {
    if (k) return;
    const He = !Q;
    Y || G(He);
    const Ne = {
      defaultPrevented: !1,
      preventDefault: () => {
        Ne.defaultPrevented = !0;
      }
    };
    o?.(He, Ne), z && !Ne.defaultPrevented && M(O);
  }, e[4] = M, e[5] = z, e[6] = k, e[7] = Q, e[8] = Y, e[9] = o, e[10] = O, e[11] = ce) : ce = e[11];
  const ae = ce;
  let de;
  e[12] !== ae || e[13] !== P ? (de = He => {
    if (!P(He.nativeEvent)) {
      He.preventDefault(), He.stopPropagation();
      return;
    }
    He.preventDefault(), He.stopPropagation(), ae();
  }, e[12] = ae, e[13] = P, e[14] = de) : de = e[14];
  const ue = de;
  let pe;
  e[15] !== k || e[16] !== ae ? (pe = He => {
    k || (He.key === "Enter" || He.key === " ") && (He.preventDefault(), He.stopPropagation(), ae());
  }, e[15] = k, e[16] = ae, e[17] = pe) : pe = e[17];
  const me = pe;
  let fe;
  e[18] !== j || e[19] !== N || e[20] !== ue || e[21] !== me || e[22] !== ie ? (fe = N({
    ...Ybi(j, ie),
    onClick: ue,
    onKeyDown: me
  }), e[18] = j, e[19] = N, e[20] = ue, e[21] = me, e[22] = ie, e[23] = fe) : fe = e[23];
  const be = fe,
    ge = c != null;
  let _e;
  e[24] !== k || e[25] !== re || e[26] !== $ || e[27] !== _ ? (_e = Rpi({
    disabled: k,
    focused: re,
    inSubmenu: $
  }, _), e[24] = k, e[25] = re, e[26] = $, e[27] = _, e[28] = _e) : _e = e[28];
  const Ee = _e,
    ye = re ? 0 : -1,
    Te = k || void 0,
    Ce = Q || void 0,
    De = k || void 0,
    Re = re || void 0,
    Me = ge || void 0;
  let Fe;
  e[29] !== i ? (Fe = i ? {
    "data-testid": i
  } : {}, e[29] = i, e[30] = Fe) : Fe = e[30];
  let we;
  e[31] !== Q || e[32] !== be || e[33] !== H || e[34] !== Ee.className || e[35] !== Ee.style || e[36] !== ye || e[37] !== Te || e[38] !== Ce || e[39] !== De || e[40] !== Re || e[41] !== Me || e[42] !== Fe ? (we = {
    role: "menuitemcheckbox",
    "aria-checked": Q,
    tabIndex: ye,
    "aria-disabled": Te,
    "data-checked": Ce,
    "data-component": "menu-row",
    "data-disabled": De,
    "data-focused": Re,
    "data-has-description": Me,
    ...Fe,
    [AWt]: H,
    className: Ee.className,
    style: Ee.style,
    ...be
  }, e[31] = Q, e[32] = be, e[33] = H, e[34] = Ee.className, e[35] = Ee.style, e[36] = ye, e[37] = Te, e[38] = Ce, e[39] = De, e[40] = Re, e[41] = Me, e[42] = Fe, e[43] = we) : we = e[43];
  const $e = we;
  let Le;
  e[44] !== k || e[45] !== Q ? (Le = Sst(w_e, {
    checked: Q,
    disabled: k
  }), e[44] = k, e[45] = Q, e[46] = Le) : Le = e[46];
  const qe = Le;
  let Ue;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (Ue = hda(), e[47] = Ue) : Ue = e[47];
  const Pe = Ue;
  let Oe;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Oe = aOr(), e[48] = Oe) : Oe = e[48];
  const Je = Oe;
  let it;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (it = pda(), e[49] = it) : it = e[49];
  const rt = it;
  let Ke;
  e[50] !== n || e[51] !== c || e[52] !== ge ? (Ke = ge ? iLS("div", {
    className: Pe.className,
    style: Pe.style,
    children: [Sst("div", {
      className: Je.className,
      style: Je.style,
      children: n
    }), Sst("div", {
      className: rt.className,
      style: rt.style,
      "data-component": "menu-item-description",
      children: c
    })]
  }) : n, e[50] = n, e[51] = c, e[52] = ge, e[53] = Ke) : Ke = e[53];
  const nt = Ke;
  let ze;
  e[54] !== qe || e[55] !== nt || e[56] !== b || e[57] !== k || e[58] !== l || e[59] !== y ? (ze = Sst(lwt, {
    disabled: k,
    leading: qe,
    trailing: l,
    contentStyle: b,
    trailingStyle: y,
    children: nt
  }), e[54] = qe, e[55] = nt, e[56] = b, e[57] = k, e[58] = l, e[59] = y, e[60] = ze) : ze = e[60];
  const ct = ze,
    ht = u != null && se != null;
  let xe;
  e[61] !== W || e[62] !== te || e[63] !== ct || e[64] !== $e ? (xe = W ? Sst("li", {
    ref: te,
    ...$e,
    children: ct
  }) : Sst("div", {
    ref: te,
    ...$e,
    children: ct
  }), e[61] = W, e[62] = te, e[63] = ct, e[64] = $e, e[65] = xe) : xe = e[65];
  const lt = xe;
  if (ht) {
    let He;
    return e[66] !== lt || e[67] !== u || e[68] !== T || e[69] !== w || e[70] !== le ? (He = Sst(bRh, {
      closeDelay: T,
      content: u,
      openDelay: w,
      surfaceStyle: le,
      children: lt
    }), e[66] = lt, e[67] = u, e[68] = T, e[69] = w, e[70] = le, e[71] = He) : He = e[71], He;
  }
  if (u != null) {
    let He;
    e[72] !== T ? (He = Lda(T), e[72] = T, e[73] = He) : He = e[73];
    let Ne;
    e[74] === Symbol.for("react.memo_cache_sentinel") ? (Ne = _ua(), e[74] = Ne) : Ne = e[74];
    let tt;
    e[75] !== le ? (tt = [Ne, le], e[75] = le, e[76] = tt) : tt = e[76];
    let ot;
    return e[77] !== lt || e[78] !== He || e[79] !== tt || e[80] !== u || e[81] !== w ? (ot = Sst(vB, {
      content: u,
      placement: "right",
      offset: 6,
      openDelay: w,
      closeDelay: He,
      sameAxisOnly: !0,
      surfaceStyle: tt,
      children: lt
    }), e[77] = lt, e[78] = He, e[79] = tt, e[80] = u, e[81] = w, e[82] = ot) : ot = e[82], ot;
  }
  return lt;
}
var aLS = L({
  "menu-checkbox-item.js"() {
    "use strict";

    E(), W6(), fjt(), Hwn(), Y1n(), yst(), awt(), RWt(), _ne(), Wwn(), SWr(), C_e(), skt();
  }
});
import { jsx as lLS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eEp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as cLS, useState as uLS, useContext as dLS, useEffect as hLS } from "./react-runtime/react/esm-index-production.js";
function kWr(t) {
  const e = eEp(11),
    {
      children: n
    } = t,
    [i, r] = uLS(null),
    s = Q8();
  let o;
  e[0] !== s ? (o = p => {
    s.cancel(), r(p);
  }, e[0] = s, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== s ? (l = p => {
    s.schedule(() => {
      r(f => f === p ? null : f);
    }, tEp);
  }, e[2] = s, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== i || e[5] !== c || e[6] !== a ? (u = {
    activeId: i,
    markOpen: a,
    markClosed: c
  }, e[4] = i, e[5] = c, e[6] = a, e[7] = u) : u = e[7];
  const d = u;
  let h;
  return e[8] !== n || e[9] !== d ? (h = lLS(DDa.Provider, {
    value: d,
    children: n
  }), e[8] = n, e[9] = d, e[10] = h) : h = e[10], h;
}
function pLS(t, e) {
  const n = eEp(8),
    i = dLS(DDa),
    r = i?.markOpen,
    s = i?.markClosed;
  let o, a;
  n[0] !== e || n[1] !== s || n[2] !== r || n[3] !== t ? (o = () => {
    if (!(!e || t == null || r == null || s == null)) return r(t), () => s(t);
  }, a = [e, t, r, s], n[0] = e, n[1] = s, n[2] = r, n[3] = t, n[4] = o, n[5] = a) : (o = n[4], a = n[5]), hLS(o, a);
  const l = i?.activeId ?? null;
  let c;
  return n[6] !== l ? (c = {
    activeId: l
  }, n[6] = l, n[7] = c) : c = n[7], c;
}
var tEp,
  DDa,
  NDa = L({
    "menu-active-submenu.js"() {
      "use strict";

      E(), O_i(), tEp = 300, DDa = cLS(null);
    }
  });
function mLS(t, e) {
  const n = $z(e.replace(/\./g, "-"));
  return `--cursor-${t}-${n}`;
}
function kst(t, e, n, i = "") {
  for (const [r, s] of Object.entries(e)) {
    const o = typeof s == "number" ? `${s}${i}` : s;
    n.push(`  ${mLS(t, r)}: ${o};`);
  }
}
function fLS(t = ":root", e = zwn) {
  const n = [`${t} {`];
  for (const [i, r] of Object.entries(e.text)) n.push(`  --cursor-text-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.icon)) n.push(`  --cursor-icon-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.bg)) n.push(`  --cursor-bg-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.stroke)) n.push(`  --cursor-stroke-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.shadow)) n.push(`  --cursor-shadow-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.boxShadow)) n.push(`  --cursor-box-shadow-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.fontFamily)) n.push(`  --cursor-font-family-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.scrollbar)) n.push(`  --cursor-scrollbar-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.syntax)) n.push(`  --cursor-syntax-${$z(i)}: ${r};`);
  for (const [i, r] of Object.entries(e.button)) n.push(`  --cursor-button-${$z(i)}: ${r};`);
  return kst("duration", PWt, n, "ms"), kst("easing", Vwn, n), kst("spacing", Dwe, n, "px"), kst("radius", TWr, n, "px"), kst("height", EWr, n, "px"), kst("font-size", IWr, n, "px"), kst("line-height", xWr, n, "px"), kst("letter-spacing", LDa, n, "px"), kst("elevation", CWr, n), n.push("}"), n.join(`
`);
}