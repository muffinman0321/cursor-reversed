function DEp({
  children: t,
  header: e,
  footer: n,
  "aria-label": i,
  "data-testid": r,
  onPointerEnter: s,
  keepSearchFocus: o = !1,
  className: a,
  surfaceStyle: l,
  contentStyle: c,
  listStyle: u,
  width: d,
  minWidth: h,
  maxWidth: p,
  maxHeight: f,
  size: g,
  contentPadding: _
}) {
  const b = $6e(),
    y = DWr("LegacyMenu.SubMenuContent"),
    {
      shouldAllowPointerInteraction: S
    } = MWt("LegacyMenu.SubMenuContent"),
    k = wEp(),
    w = xD(),
    T = eL(),
    {
      portalLayerStyles: I
    } = Zj("popover", y.isMounted),
    A = g ?? b?.menuSize ?? "sm",
    {
      virtualFocus: P
    } = y,
    M = uOS(y.subscribeTriggerElement, y.hasTriggerElement, () => !1);
  if (!y.isMounted) return null;
  const N = {
      ...y.floatingStyles,
      ...y.transitionStyles,
      ...I,
      ...UDa({
        width: d,
        minWidth: h,
        maxWidth: p,
        clampToAvailableWidth: !0
      }),
      ...HDa({
        isOpen: y.isOpen,
        isPositioned: y.context.isPositioned
      })
    },
    O = rOr({
      className: a,
      size: A,
      surfaceStyle: l,
      style: N
    }),
    U = oOr(c),
    j = sOr(!1, u),
    $ = mEp(f),
    H = e != null || n != null,
    W = cda(H ? {
      maxHeight: $
    } : void 0),
    z = uda(),
    K = dda(),
    G = _ === void 0 ? U.style : {
      ...U.style,
      padding: _,
      scrollPaddingBlock: _
    },
    Y = ee => {
      ee.stopPropagation();
    },
    Q = M ? y.triggerId : void 0,
    X = ee => {
      y.markPointerNavigation();
      const te = $Tp(ee, y.listRef);
      if (te != null && te !== y.activeIndex && y.setActiveIndex(te), !o || te == null) return;
      const ie = y.searchInputRef.current;
      if (ie == null) return;
      const re = ie.ownerDocument.activeElement;
      re !== ie && (re instanceof HTMLInputElement || re instanceof HTMLTextAreaElement || ie.focus({
        preventScroll: !0
      }));
    };
  return ND(Spi, {
    ...(T ? {
      root: T
    } : {}),
    children: ND(JLr, {
      context: y.context,
      disabled: P,
      initialFocus: y.hasSearchInput ? y.searchInputRef : -1,
      returnFocus: !1,
      modal: !1,
      closeOnFocusOut: y.trigger === "click",
      children: ND("div", {
        ref: y.refs.setFloating,
        className: O.className,
        style: O.style,
        "data-component": "menu-popup",
        "data-submenu": "",
        "data-size": A,
        ...(r ? {
          "data-testid": r
        } : {}),
        ...y.getFloatingProps({
          ...(Q === void 0 ? {} : {
            "aria-labelledby": Q
          }),
          onClick: Y,
          onPointerEnter: s,
          onMouseMove(ee) {
            X(ee.target);
          },
          onPointerMove(ee) {
            X(ee.target);
          },
          onKeyDown(ee) {
            if (FTp(ee) && y.markKeyboardNavigation(), m0t(ee.key, w) === "start" || ee.key === "Escape") {
              ee.preventDefault(), ee.stopPropagation(), y.closeFromKeyboard();
              const te = y.refs.domReference.current;
              te instanceof HTMLElement && te.focus();
            }
          }
        }),
        children: ND(EDa.Provider, {
          value: !0,
          children: ND(yw, {
            menuSize: A,
            children: ND(Fda, {
              layerNodeId: y.nodeId,
              children: ND(LTp, {
                activeIndex: y.activeIndex,
                setIsOpen: y.setIsOpen,
                getItemProps: y.getItemProps,
                searchValue: y.searchValue,
                closeOnSelect: y.closeOnSelect,
                virtualFocus: P,
                activeDescendantIdPrefix: y.activeDescendantIdPrefix,
                shouldAllowPointerInteraction: S,
                closeMenuLayersOnSelect: k,
                children: ND(Oxh, {
                  elementsRef: y.listRef,
                  labelsRef: y.labelsRef,
                  children: H ? oOS("div", {
                    className: W.className,
                    style: W.style,
                    role: "menu",
                    "aria-label": i ?? "Submenu",
                    "data-component": "menu-layout",
                    children: [e != null ? ND("div", {
                      className: z.className,
                      style: z.style,
                      "data-component": "menu-header",
                      children: ND(bst, {
                        value: "header",
                        children: e
                      })
                    }) : null, ND(Uf, {
                      className: bda,
                      rootStyle: KIh(),
                      maxHeight: "none",
                      "data-component": "menu-body-scroll",
                      children: ND("div", {
                        className: U.className,
                        style: G,
                        "data-component": "menu-content",
                        children: ND("ul", {
                          role: "presentation",
                          className: j.className,
                          style: j.style,
                          "data-component": "menu-list",
                          children: ND(bst, {
                            value: "body",
                            children: ND(kWr, {
                              children: t
                            })
                          })
                        })
                      })
                    }), n != null ? ND("div", {
                      className: K.className,
                      style: K.style,
                      "data-component": "menu-footer",
                      children: ND(bst, {
                        value: "footer",
                        children: n
                      })
                    }) : null]
                  }) : ND(Uf, {
                    maxHeight: $,
                    children: ND("div", {
                      className: U.className,
                      style: G,
                      "data-component": "menu-content",
                      children: ND("ul", {
                        role: "menu",
                        "aria-label": i ?? "Submenu",
                        className: j.className,
                        style: j.style,
                        "data-component": "menu-list",
                        children: ND(bst, {
                          value: "body",
                          children: ND(kWr, {
                            children: t
                          })
                        })
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
}
var ZDa = L({
  "menu-sub-menu.js"() {
    "use strict";

    E(), W6(), Y$t(), Ihe(), fjt(), NDa(), IGe(), ADa(), Hwn(), Y1n(), yst(), awt(), RWt(), _ne(), Wwn(), Xwn(), Qbi(), PWr(), CEp(), Vj(), Oit(), k1n(), xd(), uR(), gB(), joe(), y2();
  }
});
import { jsx as Zwn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NEp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as pOS } from "./react-runtime/react/esm-index-production.js";
function mOS(t) {
  const e = NEp(9);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    label: r,
    ignoreSearch: i,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = r ?? (typeof n == "string" ? n : "");
  if (!yWr(o, i, "LegacyMenu.SwitchItem")) return null;
  let l;
  return e[5] !== n || e[6] !== o || e[7] !== s ? (l = Zwn(fOS, {
    ...s,
    itemLabel: o,
    children: n
  }), e[5] = n, e[6] = o, e[7] = s, e[8] = l) : l = e[8], l;
}
function fOS(t) {
  const e = NEp(62),
    {
      children: n,
      "data-testid": i,
      checked: r,
      defaultChecked: s,
      onChange: o,
      disabled: a,
      switchVariant: l,
      leading: c,
      leadingStyle: u,
      trailing: d,
      contentStyle: h,
      trailingStyle: p,
      rootStyle: f,
      tooltip: g,
      closeOnSelect: _,
      itemLabel: b
    } = t,
    y = s === void 0 ? !1 : s,
    S = a === void 0 ? !1 : a,
    {
      activeIndexStore: k,
      shouldAllowPointerInteraction: w,
      closeMenuLayersOnSelect: T,
      getItemProps: I,
      setIsOpen: A,
      closeOnSelect: P,
      activeDescendantIdPrefix: M
    } = Vbi("LegacyMenu.SwitchItem"),
    N = Xbi(),
    O = Kbi(),
    U = O === "body",
    j = _ ?? P ?? !1,
    [$, H] = pOS(y),
    W = r !== void 0,
    z = W ? r : $,
    K = b || null;
  let G;
  e[0] !== K ? (G = {
    label: K
  }, e[0] = K, e[1] = G) : G = e[1];
  const {
      ref: Y,
      index: Q
    } = ZLr(G),
    X = bWr(k, Q);
  let ee;
  e[2] !== T || e[3] !== j || e[4] !== S || e[5] !== z || e[6] !== W || e[7] !== o || e[8] !== A ? (ee = () => {
    if (S) return;
    const Me = !z;
    W || H(Me);
    const Fe = {
      defaultPrevented: !1,
      preventDefault: () => {
        Fe.defaultPrevented = !0;
      }
    };
    o?.(Me, Fe), j && !Fe.defaultPrevented && T(A);
  }, e[2] = T, e[3] = j, e[4] = S, e[5] = z, e[6] = W, e[7] = o, e[8] = A, e[9] = ee) : ee = e[9];
  const te = ee;
  let ie;
  e[10] !== te || e[11] !== w ? (ie = Me => {
    if (!w(Me.nativeEvent)) {
      Me.preventDefault(), Me.stopPropagation();
      return;
    }
    Me.preventDefault(), Me.stopPropagation(), te();
  }, e[10] = te, e[11] = w, e[12] = ie) : ie = e[12];
  const re = ie;
  let se;
  e[13] !== S || e[14] !== te ? (se = Me => {
    S || (Me.key === "Enter" || Me.key === " ") && (Me.preventDefault(), Me.stopPropagation(), te());
  }, e[13] = S, e[14] = te, e[15] = se) : se = e[15];
  const oe = se;
  let le;
  e[16] !== M || e[17] !== I || e[18] !== re || e[19] !== oe || e[20] !== Q ? (le = I({
    ...Ybi(M, Q),
    onClick: re,
    onKeyDown: oe
  }), e[16] = M, e[17] = I, e[18] = re, e[19] = oe, e[20] = Q, e[21] = le) : le = e[21];
  const ce = le;
  let ae;
  e[22] !== S || e[23] !== X || e[24] !== N || e[25] !== f ? (ae = aA1({
    disabled: S,
    focused: X,
    inSubmenu: N
  }, f), e[22] = S, e[23] = X, e[24] = N, e[25] = f, e[26] = ae) : ae = e[26];
  const de = ae,
    ue = X ? 0 : -1,
    pe = S || void 0,
    me = z || void 0,
    fe = S || void 0,
    be = X || void 0;
  let ge;
  e[27] !== i ? (ge = i ? {
    "data-testid": i
  } : {}, e[27] = i, e[28] = ge) : ge = e[28];
  let _e;
  e[29] !== z || e[30] !== O || e[31] !== de.className || e[32] !== de.style || e[33] !== ce || e[34] !== ue || e[35] !== pe || e[36] !== me || e[37] !== fe || e[38] !== be || e[39] !== ge ? (_e = {
    role: "menuitemcheckbox",
    "aria-checked": z,
    tabIndex: ue,
    "aria-disabled": pe,
    "data-checked": me,
    "data-component": "menu-toggle-row",
    "data-disabled": fe,
    "data-focused": be,
    ...ge,
    [AWt]: O,
    className: de.className,
    style: de.style,
    ...ce
  }, e[29] = z, e[30] = O, e[31] = de.className, e[32] = de.style, e[33] = ce, e[34] = ue, e[35] = pe, e[36] = me, e[37] = fe, e[38] = be, e[39] = ge, e[40] = _e) : _e = e[40];
  const Ee = _e;
  let ye;
  e[41] !== S || e[42] !== z || e[43] !== l ? (ye = Zwn(rvi, {
    checked: z,
    disabled: S,
    size: "sm",
    variant: l
  }), e[41] = S, e[42] = z, e[43] = l, e[44] = ye) : ye = e[44];
  let Te;
  e[45] !== n || e[46] !== h || e[47] !== S || e[48] !== c || e[49] !== u || e[50] !== ye || e[51] !== d || e[52] !== p ? (Te = Zwn(lwt, {
    disabled: S,
    leading: c,
    leadingStyle: u,
    contentStyle: h,
    trailing: d,
    trailingStyle: p,
    trailingAccessory: ye,
    children: n
  }), e[45] = n, e[46] = h, e[47] = S, e[48] = c, e[49] = u, e[50] = ye, e[51] = d, e[52] = p, e[53] = Te) : Te = e[53];
  const Ce = Te;
  let De;
  e[54] !== U || e[55] !== Y || e[56] !== Ce || e[57] !== Ee ? (De = U ? Zwn("li", {
    ref: Y,
    ...Ee,
    children: Ce
  }) : Zwn("div", {
    ref: Y,
    ...Ee,
    children: Ce
  }), e[54] = U, e[55] = Y, e[56] = Ce, e[57] = Ee, e[58] = De) : De = e[58];
  const Re = De;
  if (g != null) {
    let Me;
    return e[59] !== Re || e[60] !== g ? (Me = Zwn(Ejt, {
      content: g,
      openDelay: 0,
      closeDelay: 0,
      children: Re
    }), e[59] = Re, e[60] = g, e[61] = Me) : Me = e[61], Me;
  }
  return Re;
}
var gOS = L({
  "menu-switch-item.js"() {
    "use strict";

    E(), W6(), Hwn(), Ijt(), yst(), awt(), RWt(), _ne(), Wwn(), SWr(), $kn();
  }
});
import { jsx as LEp, jsxs as vOS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _OS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bOS(t) {
  const e = _OS(21),
    {
      title: n,
      subtitle: i,
      inline: r,
      wrapSubtitle: s
    } = t,
    o = r === void 0 ? !1 : r,
    a = s === void 0 ? !1 : s;
  let l;
  e[0] !== o ? (l = hA1(o), e[0] = o, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== o ? (u = pA1(o), e[2] = o, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== o || e[5] !== a ? (h = mA1({
    inline: o,
    wrap: a
  }), e[4] = o, e[5] = a, e[6] = h) : h = e[6];
  const p = h,
    f = o || void 0;
  let g;
  e[7] !== n || e[8] !== d.className || e[9] !== d.style ? (g = LEp(Jt, {
    size: "md",
    weight: "regular",
    color: "primary",
    className: d.className,
    style: d.style,
    children: n
  }), e[7] = n, e[8] = d.className, e[9] = d.style, e[10] = g) : g = e[10];
  let _;
  e[11] !== i || e[12] !== p || e[13] !== a ? (_ = i != null ? LEp(Jt, {
    size: "sm",
    weight: "regular",
    color: "tertiary",
    className: p.className,
    style: p.style,
    "data-wrap": a || void 0,
    children: i
  }) : null, e[11] = i, e[12] = p, e[13] = a, e[14] = _) : _ = e[14];
  let b;
  return e[15] !== f || e[16] !== g || e[17] !== _ || e[18] !== c.className || e[19] !== c.style ? (b = vOS("div", {
    className: c.className,
    style: c.style,
    "data-inline": f,
    children: [g, _]
  }), e[15] = f, e[16] = g, e[17] = _, e[18] = c.className, e[19] = c.style, e[20] = b) : b = e[20], b;
}
var yOS = L({
  "menu-text-item.js"() {
    "use strict";

    E(), Ob(), _ne();
  }
});
import { jsx as JDa, jsxs as SOS, Fragment as kOS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wOS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function OEp(t) {
  const e = wOS(9),
    {
      title: n,
      divider: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = mda(!1, BEp.title), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = vA1(), e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== i ? (l = i ? JDa("div", {
    role: "presentation",
    "aria-hidden": "true",
    className: a.className,
    style: a.style
  }) : null, e[2] = i, e[3] = l) : l = e[3];
  let c;
  e[4] !== n ? (c = n !== void 0 ? JDa("div", {
    role: "presentation",
    className: s.className,
    "data-component": "menu-section-title",
    style: s.style,
    children: JDa("span", {
      children: n
    })
  }) : null, e[4] = n, e[5] = c) : c = e[5];
  let u;
  return e[6] !== l || e[7] !== c ? (u = SOS(kOS, {
    children: [l, c]
  }), e[6] = l, e[7] = c, e[8] = u) : u = e[8], u;
}
var e3a,
  FEp,
  BEp,
  UEp = L({
    "menu-virtualized-section-header.js"() {
      "use strict";

      E(), _ne(), e3a = 24, FEp = 6, BEp = {
        title: {
          kZKoxP: "ui-xk0z11",
          kB7OPa: "ui-9f619",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        }
      };
    }
  });
import { jsx as COS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TOS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as EOS, useContext as IOS } from "./react-runtime/react/esm-index-production.js";
function jEp(t) {
  return String(t);
}
function xOS(t) {
  const e = IOS(t3a);
  if (!e) throw new Error(`${t} must be used within LegacyMenu.VirtualizedContent`);
  return e;
}
function AOS(t) {
  const e = TOS(10),
    {
      children: n,
      activeIndex: i,
      setIsOpen: r,
      getItemProps: s,
      listRef: o,
      closeOnSelect: a,
      onRowElementChange: l
    } = t;
  let c;
  e[0] !== i || e[1] !== a || e[2] !== s || e[3] !== o || e[4] !== l || e[5] !== r ? (c = {
    activeIndex: i,
    setIsOpen: r,
    getItemProps: s,
    listRef: o,
    closeOnSelect: a,
    onRowElementChange: l
  }, e[0] = i, e[1] = a, e[2] = s, e[3] = o, e[4] = l, e[5] = r, e[6] = c) : c = e[6];
  const u = c;
  let d;
  return e[7] !== n || e[8] !== u ? (d = COS(t3a.Provider, {
    value: u,
    children: n
  }), e[7] = n, e[8] = u, e[9] = d) : d = e[9], d;
}
var t3a,
  $Ep = L({
    "virtualized-menu-item-context.js"() {
      "use strict";

      E(), t3a = EOS(null);
    }
  });
import { jsx as $ne, jsxs as HEp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ROS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Nwe, useState as WEp, useEffect as GEp, useLayoutEffect as n3a, useCallback as Jwn } from "./react-runtime/react/esm-index-production.js";
function POS(t) {
  const e = ROS(15),
    {
      index: n,
      style: i,
      items: r,
      activeIndex: s,
      renderItem: o,
      onMouseMove: a
    } = t,
    l = r[n],
    c = s === n;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = yA1(), e[0] = u) : u = e[0];
  const d = u,
    h = d.className;
  let p;
  e[1] !== i ? (p = {
    ...i,
    ...d.style
  }, e[1] = i, e[2] = p) : p = e[2];
  let f;
  e[3] !== n || e[4] !== a ? (f = b => a(n, b), e[3] = n, e[4] = a, e[5] = f) : f = e[5];
  let g;
  e[6] !== n || e[7] !== c || e[8] !== l || e[9] !== o ? (g = o(l, n, c), e[6] = n, e[7] = c, e[8] = l, e[9] = o, e[10] = g) : g = e[10];
  let _;
  return e[11] !== p || e[12] !== f || e[13] !== g ? (_ = $ne("div", {
    className: h,
    style: p,
    onMouseMove: f,
    children: g
  }), e[11] = p, e[12] = f, e[13] = g, e[14] = _) : _ = e[14], _;
}
function MOS({
  items: t,
  itemHeight: e,
  renderItem: n,
  getItemLabel: i,
  header: r,
  footer: s,
  emptyState: o,
  "aria-label": a,
  className: l,
  style: c,
  surfaceStyle: u,
  maxHeight: d,
  width: h = "200px",
  size: p,
  backdrop: f,
  closeOnSelect: g = !0,
  overscanCount: _ = 5,
  getItemKey: b,
  onPreserveActiveIndex: y,
  tooltipFollowsActiveIndex: S = !1,
  renderActivePreview: k,
  ref: w
}) {
  const T = $6e(),
    {
      isOpen: I,
      isMounted: A,
      activeIndex: P,
      setActiveIndex: M,
      setIsOpen: N,
      virtualFocus: O,
      enableHover: U,
      nodeId: j,
      listRef: $,
      labelsRef: H,
      searchValue: W,
      refs: z,
      floatingStyles: K,
      middlewareData: G,
      transitionStyles: Y,
      context: Q,
      getFloatingProps: X,
      getItemProps: ee,
      dismissCauseRef: te,
      returnFocusOnSelect: ie,
      returnFocus: re
    } = MWt("LegacyMenu.VirtualizedContent"),
    se = Nwe(null),
    oe = Nwe(null),
    le = Nwe(P);
  le.current = P;
  const ce = Nwe(null),
    [ae, de] = WEp(null),
    [ue, pe] = WEp(null),
    me = f ?? !U,
    fe = RWr(),
    {
      portalLayerStyles: be
    } = Zj("popover", A),
    ge = Nwe(null),
    _e = Nwe(void 0),
    Ee = Nwe(t),
    ye = Nwe(P),
    Te = Nwe(null);
  GEp(() => {
    i ? H.current = t.map(Et => i(Et)) : H.current = t.map(() => null), $.current.length !== t.length && ($.current.length = t.length);
  }, [t, i, H, $]), n3a(() => {
    const Et = Ee.current !== t,
      Tt = ye.current !== P;
    if (Ee.current = t, ye.current = P, b === void 0 || P == null) {
      _e.current = void 0;
      return;
    }
    const Gt = _e.current;
    if (Et && !Tt && Gt !== void 0) {
      const Ft = t.findIndex(Wt => b(Wt) === Gt);
      if (Ft >= 0 && Ft !== P) {
        Te.current = Ft, y === void 0 ? M(Ft) : y(Ft);
        return;
      }
    }
    const jt = t[P];
    _e.current = jt === void 0 ? void 0 : b(jt);
  }, [P, b, t, y, M]);
  const Ce = Q.placement.startsWith("top"),
    De = Ce && A ? G.bottomAnchor?.bottom ?? null : null,
    Re = Nwe(null);
  n3a(() => {
    if (!I) {
      Re.current = null, ge.current = null;
      return;
    }
    if (P == null || Re.current === P) return;
    Re.current = P;
    const Et = Te.current === P;
    if (Te.current = null, Et) return;
    const Tt = ge.current === P;
    ge.current = null, !Tt && (P < 0 || P >= t.length || oe.current?.scrollToRow({
      index: P,
      align: "smart",
      behavior: "instant"
    }));
  }, [I, P, t.length]);
  const Me = Nwe(W),
    Fe = Nwe(I);
  GEp(() => {
    const Et = Me.current,
      Tt = Fe.current;
    Me.current = W, Fe.current = I, !(!I || !Tt || Et === W) && (t.length > 0 && oe.current?.scrollToRow({
      index: 0,
      align: "start",
      behavior: "instant"
    }), M(t.length > 0 ? 0 : null));
  }, [I, t.length, W, M]);
  const we = Jwn((Et, Tt) => {
    ce.current = Et, de(Gt => Gt === Et ? Gt : Et), pe(Gt => Gt === Tt ? Gt : Tt);
  }, []);
  n3a(() => {
    if (!I || P == null || P < 0 || P >= t.length) {
      we(null, null);
      return;
    }
    const Et = $.current[P];
    Et != null && we(Et, P);
  }, [P, I, t.length, $, we]);
  const $e = Jwn((Et, Tt) => {
      Et === le.current && Tt != null && we(Tt, Et);
    }, [we]),
    Le = Nwe(null),
    qe = Jwn((Et, Tt) => {
      const Gt = Le.current;
      Le.current = {
        x: Tt.clientX,
        y: Tt.clientY
      }, !(Gt !== null && Gt.x === Tt.clientX && Gt.y === Tt.clientY) && P !== Et && (ge.current = Et, M(Et));
    }, [P, M]),
    Ue = Jwn(Et => {
      Et.key === "Escape" && (te.current = "escape");
    }, [te]),
    Pe = Jwn(Et => {
      fe(Et.nativeEvent) && (te.current = "backdrop", N(!1));
    }, [te, N, fe]),
    Oe = Jwn(Et => {
      if (!fe(Et.nativeEvent)) return;
      Et.preventDefault(), te.current = "backdrop", N(!1);
      const jt = document.elementsFromPoint(Et.clientX, Et.clientY).find(Ft => !Ft.classList.contains(lOr));
      jt && jt.dispatchEvent(new MouseEvent("contextmenu", {
        bubbles: !0,
        cancelable: !0,
        view: window,
        clientX: Et.clientX,
        clientY: Et.clientY,
        screenX: Et.screenX,
        screenY: Et.screenY,
        button: Et.button,
        buttons: Et.buttons,
        ctrlKey: Et.ctrlKey,
        shiftKey: Et.shiftKey,
        altKey: Et.altKey,
        metaKey: Et.metaKey
      }));
    }, [te, N, fe]),
    Je = H6([z.setFloating, se, w]),
    it = eL();
  if (!A) return null;
  const rt = d ?? jDa,
    Ke = typeof e == "number" ? t.length * e : t.reduce((Et, Tt, Gt) => Et + e(Gt), 0),
    nt = Math.min(Ke, Math.max(0, rt - qEp * 2)),
    ze = p ?? T?.menuSize ?? "sm",
    ct = {
      ...K,
      ...Y,
      ...c,
      ...UDa({
        width: h
      }),
      ...be,
      ...(Ce && De !== null ? {
        top: "auto",
        bottom: De
      } : {}),
      ...HDa({
        isOpen: I,
        isPositioned: Q.isPositioned
      })
    },
    ht = vAh(be),
    xe = rOr({
      className: l ? `${i3a} ${l}` : i3a,
      size: ze,
      style: ct,
      surfaceStyle: u
    }),
    lt = cda(),
    He = uda(),
    Ne = oOr(),
    tt = sOr(!0),
    ot = SA1(),
    gt = dda(),
    pt = I && ue != null && ue >= 0 && ue < t.length && ae != null && k != null ? k(ue, {
      rowElement: ae,
      menuContentElement: se.current
    }) : null,
    mt = pt != null && ae != null;
  let bt;
  S && (bt = P == null ? null : jEp(P));
  const It = {
    items: t,
    activeIndex: P,
    renderItem: n,
    onMouseMove: qe
  };
  return HEp(Spi, {
    ...(it ? {
      root: it
    } : {}),
    children: [me && $ne("div", {
      className: ht.className,
      style: ht.style,
      "data-component": "menu-backdrop",
      onClick: Pe,
      onContextMenu: Oe,
      role: "none"
    }), $ne(JLr, {
      context: Q,
      initialFocus: -1,
      returnFocus: re ?? (te.current !== "backdrop" && (te.current !== "selection" || ie)),
      modal: !O && I,
      children: $ne("div", {
        ref: Je,
        className: xe.className,
        style: xe.style,
        tabIndex: -1,
        "data-component": "menu-popup",
        "data-virtualized": "",
        "data-size": ze,
        ...X({
          "aria-label": a ?? "Menu",
          "aria-labelledby": void 0,
          onKeyDown: Ue,
          onMouseDown: O ? Et => {
            Et.stopPropagation();
          } : void 0
        }),
        children: $ne(yw, {
          menuSize: ze,
          children: $ne("div", {
            className: lt.className,
            style: lt.style,
            "data-component": "menu-layout",
            role: "none",
            children: $ne(Lpi, {
              dismiss: !I,
              children: $ne(Fda, {
                layerNodeId: j,
                controlledTargetId: bt,
                children: $ne(AOS, {
                  activeIndex: P,
                  setIsOpen: N,
                  getItemProps: ee,
                  listRef: $,
                  closeOnSelect: g,
                  onRowElementChange: $e,
                  children: HEp(kWr, {
                    children: [r != null ? $ne("div", {
                      className: He.className,
                      style: He.style,
                      "data-component": "menu-header",
                      children: $ne(bst, {
                        value: "header",
                        children: r
                      })
                    }) : null, t.length > 0 ? $ne("div", {
                      className: Ne.className,
                      style: Ne.style,
                      "data-component": "menu-content",
                      children: $ne("div", {
                        className: tt.className,
                        style: tt.style,
                        "data-component": "menu-list",
                        role: "presentation",
                        children: $ne(qmp, {
                          listRef: oe,
                          className: ot.className,
                          role: "none",
                          rowComponent: POS,
                          rowProps: It,
                          rowCount: t.length,
                          rowHeight: e,
                          overscanCount: _,
                          "data-native-scrollbar": "none",
                          style: {
                            height: nt
                          }
                        })
                      })
                    }) : o, s != null ? $ne("div", {
                      className: gt.className,
                      style: gt.style,
                      "data-component": "menu-footer",
                      children: $ne(bst, {
                        value: "footer",
                        children: s
                      })
                    }) : null, k != null ? $ne(MEp, {
                      open: mt,
                      placement: "right-start",
                      anchorRef: ce,
                      offset: 6,
                      closeOnSelect: !1,
                      virtualFocus: !0,
                      children: mt ? pt : null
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
var qEp,
  i3a,
  DOS = L({
    "virtualized-menu-content.js"() {
      "use strict";

      E(), W6(), Vmp(), ikt(), NDa(), IGe(), Y1n(), yst(), _ne(), ZDa(), Qbi(), PWr(), $Ep(), uR(), joe(), gB(), qEp = 4, i3a = "ui-menu--virtualized";
    }
  });
import { jsxs as NOS, jsx as eCn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as LOS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function OOS(t) {
  const e = LOS(79),
    {
      index: n,
      children: i,
      disabled: r,
      onSelect: s,
      onMouseDown: o,
      leading: a,
      leadingStyle: l,
      contentStyle: c,
      trailing: u,
      trailingStyle: d,
      wideLeftSection: h,
      tooltip: p,
      tooltipContentKey: f,
      closeOnSelect: g,
      description: _,
      variant: b,
      checked: y,
      ref: S
    } = t,
    k = r === void 0 ? !1 : r,
    w = h === void 0 ? !1 : h,
    T = b === void 0 ? "default" : b,
    {
      shouldAllowPointerInteraction: I,
      virtualFocus: A,
      activeDescendantIdPrefix: P
    } = MWt("LegacyMenu.VirtualizedItem"),
    M = Xbi(),
    {
      activeIndex: N,
      setIsOpen: O,
      getItemProps: U,
      listRef: j,
      closeOnSelect: $,
      onRowElementChange: H
    } = xOS("LegacyMenu.VirtualizedItem"),
    W = g ?? $ ?? !0,
    z = N === n;
  let K;
  e[0] !== S || e[1] !== n || e[2] !== j || e[3] !== H ? (K = it => {
    j.current[n] = it, H?.(n, it), typeof S == "function" ? S(it) : S && (S.current = it);
  }, e[0] = S, e[1] = n, e[2] = j, e[3] = H, e[4] = K) : K = e[4];
  const G = K;
  let Y;
  e[5] !== W || e[6] !== k || e[7] !== s || e[8] !== O ? (Y = () => {
    if (k) return;
    const it = {
      defaultPrevented: !1,
      preventDefault: () => {
        it.defaultPrevented = !0;
      }
    };
    s?.(it), W && !it.defaultPrevented && O(!1);
  }, e[5] = W, e[6] = k, e[7] = s, e[8] = O, e[9] = Y) : Y = e[9];
  const Q = Y;
  let X;
  e[10] !== Q || e[11] !== I ? (X = it => {
    if (!I(it.nativeEvent)) {
      it.preventDefault(), it.stopPropagation();
      return;
    }
    Q();
  }, e[10] = Q, e[11] = I, e[12] = X) : X = e[12];
  const ee = X;
  let te;
  e[13] !== k || e[14] !== Q ? (te = it => {
    k || (it.key === "Enter" || it.key === " ") && (it.preventDefault(), Q());
  }, e[13] = k, e[14] = Q, e[15] = te) : te = e[15];
  const ie = te;
  let re;
  e[16] !== o || e[17] !== I || e[18] !== A ? (re = it => {
    if (!I(it.nativeEvent)) {
      it.preventDefault(), it.stopPropagation();
      return;
    }
    o?.(it), !it.defaultPrevented && A && it.preventDefault();
  }, e[16] = o, e[17] = I, e[18] = A, e[19] = re) : re = e[19];
  const se = re;
  let oe;
  e[20] !== P || e[21] !== U || e[22] !== ee || e[23] !== ie || e[24] !== se || e[25] !== n ? (oe = U({
    ...Ybi(P, n),
    onClick: ee,
    onKeyDown: ie,
    onMouseDown: se
  }), e[20] = P, e[21] = U, e[22] = ee, e[23] = ie, e[24] = se, e[25] = n, e[26] = oe) : oe = e[26];
  let le;
  if (e[27] !== oe) {
    const {
      onMouseMove: it,
      onPointerLeave: rt,
      ...Ke
    } = oe;
    le = Ke, e[27] = oe, e[28] = le;
  } else le = e[28];
  let ce;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (ce = hda(), e[29] = ce) : ce = e[29];
  const ae = ce;
  let de;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (de = aOr(), e[30] = de) : de = e[30];
  const ue = de;
  let pe;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (pe = pda(), e[31] = pe) : pe = e[31];
  const me = pe;
  let fe;
  e[32] !== i || e[33] !== _ ? (fe = _ != null ? NOS("div", {
    className: ae.className,
    style: ae.style,
    children: [eCn("div", {
      className: ue.className,
      style: ue.style,
      children: i
    }), eCn("div", {
      className: me.className,
      style: me.style,
      "data-component": "menu-item-description",
      children: _
    })]
  }) : i, e[32] = i, e[33] = _, e[34] = fe) : fe = e[34];
  const be = fe;
  let ge;
  e[35] !== k || e[36] !== z || e[37] !== M || e[38] !== T ? (ge = Rpi({
    disabled: k,
    focused: z,
    inSubmenu: M,
    variant: T
  }), e[35] = k, e[36] = z, e[37] = M, e[38] = T, e[39] = ge) : ge = e[39];
  const _e = ge,
    Ee = y !== void 0;
  let ye;
  e[40] !== y || e[41] !== k || e[42] !== Ee || e[43] !== a ? (ye = Ee && a == null ? eCn(w_e, {
    checked: y,
    disabled: k
  }) : a, e[40] = y, e[41] = k, e[42] = Ee, e[43] = a, e[44] = ye) : ye = e[44];
  const Te = ye;
  let Ce;
  e[45] !== y || e[46] !== Ee ? (Ce = Ee ? {
    role: "menuitemcheckbox",
    "aria-checked": y,
    "data-checked": y || void 0
  } : {
    role: "menuitem"
  }, e[45] = y, e[46] = Ee, e[47] = Ce) : Ce = e[47];
  const De = Ce,
    Re = z ? 0 : -1,
    Me = k || void 0,
    Fe = k || void 0,
    we = z || void 0,
    $e = _ != null || void 0,
    Le = T !== "default" ? T : void 0,
    qe = w || void 0;
  let Ue;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Ue = {
    [AWt]: "body"
  }, e[48] = Ue) : Ue = e[48];
  let Pe;
  e[49] !== be || e[50] !== c || e[51] !== k || e[52] !== l || e[53] !== Te || e[54] !== u || e[55] !== d || e[56] !== w ? (Pe = eCn(lwt, {
    disabled: k,
    leading: Te,
    leadingStyle: l,
    contentStyle: c,
    trailing: u,
    trailingStyle: d,
    wideLeft: w,
    children: be
  }), e[49] = be, e[50] = c, e[51] = k, e[52] = l, e[53] = Te, e[54] = u, e[55] = d, e[56] = w, e[57] = Pe) : Pe = e[57];
  let Oe;
  e[58] !== le || e[59] !== G || e[60] !== De || e[61] !== _e.className || e[62] !== _e.style || e[63] !== Re || e[64] !== Me || e[65] !== Fe || e[66] !== we || e[67] !== $e || e[68] !== Le || e[69] !== qe || e[70] !== Pe ? (Oe = eCn("li", {
    ref: G,
    ...De,
    tabIndex: Re,
    "aria-disabled": Me,
    "data-component": "menu-row",
    "data-disabled": Fe,
    "data-focused": we,
    "data-has-description": $e,
    "data-variant": Le,
    "data-wide-left": qe,
    ...Ue,
    className: _e.className,
    style: _e.style,
    ...le,
    children: Pe
  }), e[58] = le, e[59] = G, e[60] = De, e[61] = _e.className, e[62] = _e.style, e[63] = Re, e[64] = Me, e[65] = Fe, e[66] = we, e[67] = $e, e[68] = Le, e[69] = qe, e[70] = Pe, e[71] = Oe) : Oe = e[71];
  const Je = Oe;
  if (p != null) {
    let it;
    e[72] !== n ? (it = jEp(n), e[72] = n, e[73] = it) : it = e[73];
    let rt;
    return e[74] !== Je || e[75] !== it || e[76] !== p || e[77] !== f ? (rt = eCn(Ejt, {
      content: p,
      contentKey: f,
      targetId: it,
      children: Je
    }), e[74] = Je, e[75] = it, e[76] = p, e[77] = f, e[78] = rt) : rt = e[78], rt;
  }
  return Je;
}
var FOS = L({
  "virtualized-menu-item.js"() {
    "use strict";

    E(), IGe(), Ijt(), yst(), awt(), RWt(), _ne(), Wwn(), $Ep(), C_e();
  }
});
import { jsx as LWr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Jbi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as BOS } from "./react-runtime/react/esm-index-production.js";
function zEp(t) {
  const e = Jbi(20),
    {
      children: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      activeIndex: o,
      onActiveIndexChange: a,
      placement: l,
      offset: c,
      flip: u,
      closeOnSelect: d,
      instantClose: h,
      instantTransitions: p,
      returnFocusOnSelect: f,
      returnFocus: g,
      focusItemOnOpen: _,
      virtualFocus: b,
      shouldKeepOpenDuringDrag: y,
      lockPositionWhileOpen: S,
      dismissOnReferenceScroll: k
    } = t;
  let w;
  return e[0] !== o || e[1] !== n || e[2] !== d || e[3] !== r || e[4] !== k || e[5] !== u || e[6] !== _ || e[7] !== h || e[8] !== p || e[9] !== S || e[10] !== c || e[11] !== a || e[12] !== s || e[13] !== i || e[14] !== l || e[15] !== g || e[16] !== f || e[17] !== y || e[18] !== b ? (w = LWr(GDa, {
    open: i,
    defaultOpen: r,
    onOpenChange: s,
    activeIndex: o,
    onActiveIndexChange: a,
    placement: l,
    offset: c,
    flip: u,
    closeOnSelect: d,
    instantClose: h,
    instantTransitions: p,
    returnFocusOnSelect: f,
    returnFocus: g,
    focusItemOnOpen: _,
    virtualFocus: b,
    shouldKeepOpenDuringDrag: y,
    lockPositionWhileOpen: S,
    dismissOnReferenceScroll: k,
    children: n
  }), e[0] = o, e[1] = n, e[2] = d, e[3] = r, e[4] = k, e[5] = u, e[6] = _, e[7] = h, e[8] = p, e[9] = S, e[10] = c, e[11] = a, e[12] = s, e[13] = i, e[14] = l, e[15] = g, e[16] = f, e[17] = y, e[18] = b, e[19] = w) : w = e[19], w;
}
function UOS(t) {
  const e = Jbi(4);
  if (_We() === null) {
    let r;
    return e[0] !== t ? (r = LWr(Bxh, {
      children: LWr(zEp, {
        ...t
      })
    }), e[0] = t, e[1] = r) : r = e[1], r;
  }
  let i;
  return e[2] !== t ? (i = LWr(zEp, {
    ...t
  }), e[2] = t, e[3] = i) : i = e[3], i;
}
function VEp(t, e, n) {
  const i = Jbi(7);
  let r, s;
  i[0] !== n ? ({
    ref: s,
    ...r
  } = n, i[0] = n, i[1] = r, i[2] = s) : (r = i[1], s = i[2]);
  let o;
  i[3] !== t || i[4] !== r || i[5] !== s ? (o = {
    defaultTagName: "button",
    props: r,
    ref: s,
    render: t
  }, i[3] = t, i[4] = r, i[5] = s, i[6] = o) : o = i[6];
  const a = Z8t(o);
  return e ? t : a;
}
function jOS(t) {
  const e = Jbi(2),
    {
      children: n,
      disabled: i
    } = t,
    r = i === void 0 ? !1 : i,
    {
      getTriggerProps: s
    } = MWt("LegacyMenu.Trigger");
  let o;
  return e[0] !== s ? (o = s(), e[0] = s, e[1] = o) : o = e[1], VEp(n, r, o);
}