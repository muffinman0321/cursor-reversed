function i7f(e) {
  const t = hFi(31),
    {
      children: n,
      leading: i,
      trailing: r,
      priority: s,
      label: o,
      openOnHover: a,
      delay: c,
      closeDelay: l,
      onMouseDown: u,
      ref: h
    } = e,
    p = s === void 0 ? "primary" : s,
    g = a === void 0 ? !0 : a,
    f = c === void 0 ? 0 : c,
    v = IM();
  let b;
  t[0] !== u ? (b = {
    onMouseDown: u
  }, t[0] = u, t[1] = b) : b = t[1];
  const {
    allowActivation: y,
    handleMouseDown: w
  } = UOi("SubMenuTrigger", b);
  let E;
  t[2] !== y ? (E = X => {
    y(X.currentTarget.ownerDocument) || X.preventBaseUIHandler();
  }, t[2] = y, t[3] = E) : E = t[3];
  const x = E,
    A = PZl(qLs);
  let M;
  t[4] !== A ? (M = X => {
    A?.() === !0 && X.preventBaseUIHandler();
  }, t[4] = A, t[5] = M) : M = t[5];
  const D = M,
    L = p === "tertiary" ? p : void 0,
    O = A === null ? void 0 : D,
    F = A === null ? void 0 : D;
  let H;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (H = Pn(Y4e), t[6] = H) : H = t[6];
  const B = r != null ? "value" : void 0;
  let G;
  t[7] !== r ? (G = r != null ? PX("span", {
    "data-component": "menu-submenu-trailing-metadata",
    className: "ui-3nfvp2 ui-6s0dn4 ui-euugli",
    children: typeof r == "string" || typeof r == "number" ? PX($s, {
      color: "tertiary",
      size: "md",
      title: String(r),
      truncate: !0,
      children: r
    }) : r
  }) : null, t[7] = r, t[8] = G) : G = t[8];
  const j = v === "rtl" ? "chevron-left" : "chevron-right";
  let q;
  t[9] !== j ? (q = PX(ki, {
    color: "tertiary",
    name: j
  }), t[9] = j, t[10] = q) : q = t[10];
  let z;
  t[11] !== G || t[12] !== q ? (z = MZl("span", {
    "data-component": "menu-submenu-trailing",
    className: "ui-3nfvp2 ui-6s0dn4 ui-5tgm6f ui-euugli",
    children: [G, q]
  }), t[11] = G, t[12] = q, t[13] = z) : z = t[13];
  let Y;
  t[14] !== n || t[15] !== i || t[16] !== B || t[17] !== z ? (Y = PX(hPe, {
    leading: i,
    trailingKind: B,
    trailing: z,
    children: n
  }), t[14] = n, t[15] = i, t[16] = B, t[17] = z, t[18] = Y) : Y = t[18];
  let Z;
  return t[19] !== l || t[20] !== f || t[21] !== x || t[22] !== w || t[23] !== o || t[24] !== g || t[25] !== h || t[26] !== Y || t[27] !== L || t[28] !== O || t[29] !== F ? (Z = PX(APs, {
    ref: h,
    "data-component": "menu-submenu-trigger",
    "data-priority": L,
    closeDelay: l,
    delay: f,
    label: o,
    onClick: x,
    onMouseDown: w,
    onMouseEnter: O,
    onMouseMove: F,
    openOnHover: g,
    ...H,
    children: Y
  }), t[19] = l, t[20] = f, t[21] = x, t[22] = w, t[23] = o, t[24] = g, t[25] = h, t[26] = Y, t[27] = L, t[28] = O, t[29] = F, t[30] = Z) : Z = t[30], Z;
}
function r7f(e) {
  const t = hFi(5),
    i = U6() ?? void 0;
  let r;
  t[0] !== e ? (r = PX(s7f, {
    ...e
  }), t[0] = e, t[1] = r) : r = t[1];
  let s;
  return t[2] !== i || t[3] !== r ? (s = PX(IOi, {
    container: i,
    children: r
  }), t[2] = i, t[3] = r, t[4] = s) : s = t[4], s;
}
function s7f(e) {
  const t = hFi(33),
    {
      children: n,
      header: i,
      "aria-label": r,
      minWidth: s,
      maxWidth: o,
      maxHeight: a,
      surfaceStyle: c,
      ref: l
    } = e,
    u = PZl(VLs),
    {
      portalLayerStyles: h
    } = Uee("popover", !0),
    p = IM(),
    g = pFi[p],
    f = UZe(g, bxn, !1);
  let v;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (v = Pn(Y_t, y1n, X_t), t[0] = v) : v = t[0];
  const b = v;
  if (u === null) throw new Error("Menu.SubMenuContent must be used within Menu.SubMenu");
  let y;
  t[1] !== h ? (y = {
    ...b.style,
    ...h
  }, t[1] = h, t[2] = y) : y = t[2];
  const w = !u;
  let E;
  t[3] !== i ? (E = i != null && i !== !1 ? PX(PYl, {
    children: i
  }) : null, t[3] = i, t[4] = E) : E = t[4];
  let x;
  t[5] !== n ? (x = PX(LYl, {
    children: PX(OYl, {
      children: n
    })
  }), t[5] = n, t[6] = x) : x = t[6];
  let A;
  t[7] !== E || t[8] !== x ? (A = MZl(LI, {
    children: [E, x]
  }), t[7] = E, t[8] = x, t[9] = A) : A = t[9];
  let M;
  t[10] !== g || t[11] !== A ? (M = PX(DPs, {
    placement: g,
    children: A
  }), t[10] = g, t[11] = A, t[12] = M) : M = t[12];
  let D;
  t[13] !== w || t[14] !== M ? (D = PX(X1n, {
    dismiss: w,
    children: M
  }), t[13] = w, t[14] = M, t[15] = D) : D = t[15];
  let L;
  t[16] !== r || t[17] !== p || t[18] !== a || t[19] !== o || t[20] !== s || t[21] !== l || t[22] !== c || t[23] !== D ? (L = PX(NYl, {
    ref: l,
    "aria-label": r,
    "data-submenu": "",
    dir: p,
    minWidth: s,
    maxWidth: o,
    maxHeight: a,
    surfaceStyle: c,
    children: D
  }), t[16] = r, t[17] = p, t[18] = a, t[19] = o, t[20] = s, t[21] = l, t[22] = c, t[23] = D, t[24] = L) : L = t[24];
  let O;
  return t[25] !== f.align || t[26] !== f.alignOffset || t[27] !== f.collisionAvoidance || t[28] !== f.positionMethod || t[29] !== f.side || t[30] !== y || t[31] !== L ? (O = PX(xOi, {
    align: f.align,
    alignOffset: f.alignOffset,
    className: b.className,
    collisionAvoidance: f.collisionAvoidance,
    collisionPadding: NZl,
    "data-component": "menu-positioner",
    positionMethod: f.positionMethod,
    side: f.side,
    sideOffset: bxn,
    style: y,
    children: L
  }), t[25] = f.align, t[26] = f.alignOffset, t[27] = f.collisionAvoidance, t[28] = f.positionMethod, t[29] = f.side, t[30] = y, t[31] = L, t[32] = O) : O = t[32], O;
}
var bxn,
  pFi,
  NZl,
  VLs,
  qLs,
  zLs = W({
    "menu-submenu.js"() {
      "use strict";

      I(), Ac(), h_e(), ide(), rde(), sde(), obt(), PQe(), oxn(), dPe(), myt(), Q6f(), JU(), mw(), ip(), a4f(), $6(), zKl(), $ee(), xM(), KKl(), bxn = -4, pFi = {
        ltr: "right-start",
        rtl: "left-start"
      }, NZl = 12, VLs = DZl(null), qLs = DZl(null);
    }
  });
import { jsx as L8t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KLs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as o7f, useCallback as OZl } from "./react-runtime/react/esm-index-production.js";
function a7f(e, t, n, i = {}) {
  const {
      onAuxClick: r,
      onAuxClickCapture: s,
      onMouseDown: o
    } = i,
    {
      allowActivation: a,
      handleAuxClick: c,
      handleAuxClickCapture: l,
      handleMouseDown: u
    } = UOi(n, {
      onAuxClick: r,
      onAuxClickCapture: s,
      onMouseDown: o
    }),
    [h, p] = iq(e, !1, void 0, `Menu.${n}`),
    g = o7f(null),
    f = OZl(b => {
      if (!a(b.currentTarget.ownerDocument)) {
        g.current = null, b.preventBaseUIHandler();
        return;
      }
      g.current = b;
    }, [a]),
    v = OZl((b, y) => {
      const w = g.current;
      g.current = null;
      const E = () => {
          w !== null && w.nativeEvent === y.event && w.preventBaseUIHandler();
        },
        x = y.trigger?.ownerDocument ?? SYl(y.event);
      if (x === null || !a(x)) {
        y.cancel(), E();
        return;
      }
      let A = y.isCanceled;
      const M = {
        ...y,
        cancel: () => {
          A = !0, y.cancel();
        },
        get isCanceled() {
          return A || y.isCanceled;
        }
      };
      t?.(b, M), M.isCanceled ? E() : p(b);
    }, [a, p, t]);
  return {
    isChecked: h,
    handleAuxClick: c,
    handleAuxClickCapture: l,
    handleClick: f,
    handleChange: v,
    handleMouseDown: u
  };
}
function c7f(e) {
  return e.indicatorPosition === "leading" ? {
    indicatorPosition: "leading",
    trailing: e.trailing
  } : {
    indicatorPosition: "trailing",
    leading: e.leading
  };
}
function FZl(e) {
  const t = KLs(54);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x;
  if (t[0] !== e) {
    const {
      children: fe,
      checked: me,
      disabled: Ce,
      closeOnSelect: ye,
      description: ke,
      priority: Re,
      label: Ne,
      onChange: Ke,
      indicator: qe,
      tooltip: je,
      tooltipDisabled: it,
      tooltipOpenDelay: Ge,
      tooltipSurface: Xe,
      ref: Be,
      onAuxClick: dt,
      onAuxClickCapture: et,
      onMouseDown: Qe,
      part: lt,
      leading: xe,
      trailing: rt,
      indicatorPosition: Ue,
      ...mt
    } = e;
    i = fe, n = me, g = Ce, f = ye, r = ke, v = Re, s = Ne, l = Ke, b = qe, w = je, y = it, E = Ge, x = Xe, p = Be, a = dt, c = et, u = Qe, h = lt, o = mt, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x;
  } else n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19];
  const A = g === void 0 ? !1 : g,
    M = f === void 0 ? !1 : f,
    D = v === void 0 ? "primary" : v,
    L = b === void 0 ? "checkbox" : b,
    O = y === void 0 ? !1 : y,
    {
      indicatorPosition: F,
      leading: H,
      trailing: B
    } = c7f(e);
  let G;
  t[20] !== a || t[21] !== c || t[22] !== u ? (G = {
    onAuxClick: a,
    onAuxClickCapture: c,
    onMouseDown: u
  }, t[20] = a, t[21] = c, t[22] = u, t[23] = G) : G = t[23];
  const {
      isChecked: j,
      handleAuxClick: q,
      handleAuxClickCapture: z,
      handleClick: Y,
      handleChange: Z,
      handleMouseDown: X
    } = a7f(n, l, h, G),
    K = aZl({
      indicatorPosition: F,
      indicator: k8f(L, j, A),
      leading: H,
      trailing: B
    }),
    Q = L === "switch" && F === "trailing" ? "switch" : void 0;
  let te;
  t[24] !== i || t[25] !== r || t[26] !== K.leading || t[27] !== K.trailing || t[28] !== Q ? (te = L8t(hPe, {
    leading: K.leading,
    trailing: K.trailing,
    trailingKind: Q,
    description: r,
    children: i
  }), t[24] = i, t[25] = r, t[26] = K.leading, t[27] = K.trailing, t[28] = Q, t[29] = te) : te = t[29];
  const ee = te,
    ne = L === "switch" ? "menu-toggle-row" : "menu-row",
    oe = r != null || void 0,
    ce = D === "tertiary" ? D : void 0;
  let le;
  t[30] !== ee || t[31] !== w || t[32] !== O || t[33] !== E || t[34] !== x ? (le = w == null ? void 0 : L8t(rxn, {
    content: w,
    disabled: O,
    openDelay: E,
    surface: x ?? "default",
    children: L8t("div", {
      children: ee
    })
  }), t[30] = ee, t[31] = w, t[32] = O, t[33] = E, t[34] = x, t[35] = le) : le = t[35];
  let ue;
  t[36] === Symbol.for("react.memo_cache_sentinel") ? (ue = Pn(Y4e), t[36] = ue) : ue = t[36];
  const de = w == null ? ee : void 0;
  let pe;
  return t[37] !== M || t[38] !== A || t[39] !== q || t[40] !== z || t[41] !== Z || t[42] !== Y || t[43] !== X || t[44] !== j || t[45] !== s || t[46] !== o || t[47] !== p || t[48] !== ce || t[49] !== le || t[50] !== de || t[51] !== ne || t[52] !== oe ? (pe = L8t(pPs, {
    ...o,
    ref: p,
    checked: j,
    closeOnClick: M,
    "data-component": ne,
    "data-has-description": oe,
    "data-priority": ce,
    disabled: A,
    label: s,
    onAuxClick: q,
    onAuxClickCapture: z,
    onClick: Y,
    onCheckedChange: Z,
    onMouseDown: X,
    render: le,
    ...ue,
    children: de
  }), t[37] = M, t[38] = A, t[39] = q, t[40] = z, t[41] = Z, t[42] = Y, t[43] = X, t[44] = j, t[45] = s, t[46] = o, t[47] = p, t[48] = ce, t[49] = le, t[50] = de, t[51] = ne, t[52] = oe, t[53] = pe) : pe = t[53], pe;
}
function l7f(e) {
  const t = KLs(2);
  let n;
  return t[0] !== e ? (n = L8t(FZl, {
    ...e,
    part: "CheckboxItem"
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function u7f(e) {
  const t = KLs(3),
    n = e.indicator ?? "switch";
  let i;
  return t[0] !== e || t[1] !== n ? (i = L8t(FZl, {
    ...e,
    indicator: n,
    part: "SwitchItem"
  }), t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}
var d7f = W({
  "menu-toggle-items.js"() {
    "use strict";

    I(), Ac(), rde(), I8t(), PQe(), myt(), cZl(), x6f();
  }
});
import { jsx as mFi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as YLs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as h7f, isValidElement as p7f } from "./react-runtime/react/esm-index-production.js";
function m7f(e) {
  const t = YLs(34);
  let n, i, r, s, o, a, c, l;
  t[0] !== e ? ({
    children: n,
    closeOnSelect: i,
    returnFocusOnSelect: a,
    defaultOpen: l,
    open: o,
    onOpenChange: r,
    onOpenChangeComplete: s,
    ...c
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8]);
  const u = l === void 0 ? !1 : l,
    [h] = h7f(g7f);
  let p;
  t[9] !== h ? (p = () => {
    h.store.set("activeIndex", null);
  }, t[9] = h, t[10] = p) : p = t[10];
  const g = p;
  let f;
  t[11] !== g || t[12] !== i || t[13] !== u || t[14] !== r || t[15] !== o || t[16] !== a ? (f = {
    componentName: "Menu.Root",
    controlledOpen: o,
    defaultOpen: u,
    closeOnSelect: i,
    returnFocusOnSelect: a,
    onOpenChange: r,
    clearHighlight: g
  }, t[11] = g, t[12] = i, t[13] = u, t[14] = r, t[15] = o, t[16] = a, t[17] = f) : f = t[17];
  const {
    actionsRef: v,
    contextValue: b,
    handleOpenChange: y,
    handleOpenChangeComplete: w
  } = EYl(f);
  let E;
  t[18] !== w || t[19] !== s ? (E = L => {
    w(L), s?.(L);
  }, t[18] = w, t[19] = s, t[20] = E) : E = t[20];
  const x = E,
    A = o === void 0 ? void 0 : b.defaultTriggerId;
  let M;
  t[21] !== v || t[22] !== n || t[23] !== u || t[24] !== h || t[25] !== y || t[26] !== x || t[27] !== o || t[28] !== c || t[29] !== A ? (M = mFi(JIn, {
    ...c,
    actionsRef: v,
    defaultOpen: u,
    handle: h,
    loopFocus: !1,
    modal: !1,
    onOpenChange: y,
    onOpenChangeComplete: x,
    open: o,
    triggerId: A,
    children: n
  }), t[21] = v, t[22] = n, t[23] = u, t[24] = h, t[25] = y, t[26] = x, t[27] = o, t[28] = c, t[29] = A, t[30] = M) : M = t[30];
  let D;
  return t[31] !== b || t[32] !== M ? (D = mFi(FOi.Provider, {
    value: b,
    children: M
  }), t[31] = b, t[32] = M, t[33] = D) : D = t[33], D;
}
function g7f() {
  return c4f();
}
function f7f(e) {
  const t = YLs(7),
    {
      children: n,
      disabled: i,
      openOnHover: r,
      delay: s,
      closeDelay: o,
      nativeButton: a
    } = e;
  if (!p7f(n)) return n;
  let c;
  return t[0] !== n || t[1] !== o || t[2] !== s || t[3] !== i || t[4] !== a || t[5] !== r ? (c = mFi(HYl, {
    closeDelay: o,
    delay: s,
    disabled: i,
    nativeButton: a,
    openOnHover: r,
    children: n
  }), t[0] = n, t[1] = o, t[2] = s, t[3] = i, t[4] = a, t[5] = r, t[6] = c) : c = t[6], c;
}
function v7f(e) {
  const t = YLs(2);
  let n;
  return t[0] !== e ? (n = mFi(HPs, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
var Pi,
  $$ = W({
    "Menu.js"() {
      "use strict";

      I(), F4f(), WPs(), WYl(), iUf(), IXl(), A8f(), dPe(), n7f(), zLs(), d7f(), EPs(), l4f(), Pi = Object.assign(m7f, {
        Trigger: f7f,
        Content: v7f,
        Input: WUf,
        Item: N4f,
        LinkItem: O4f,
        CheckboxItem: l7f,
        SwitchItem: u7f,
        RadioGroup: E8f,
        RadioItem: x8f,
        Separator: tUf,
        EmptyState: e7f,
        LoadingState: t7f,
        Section: nUf,
        SubMenu: LZl,
        SubMenuTrigger: i7f,
        SubMenuContent: r7f
      });
    }
  });
import { jsx as XLs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createContext as _7f, useMemo as BZl, useRef as UZl, useLayoutEffect as b7f, useCallback as $Zl, useContext as y7f } from "./react-runtime/react/esm-index-production.js";
function S7f(e, t) {
  e.reason = "outside-press", e.event = t;
}
function k7f({
  children: e,
  open: t,
  onOpenChange: n,
  onOpenChangeComplete: i,
  closeOnSelect: r,
  returnFocusOnSelect: s
}) {
  const o = t === void 0 ? void 0 : t !== null,
    a = t?.x,
    c = t?.y,
    l = BZl(() => a === void 0 || c === void 0 ? void 0 : WCl({
      x: a,
      y: c
    }), [a, c]),
    u = UZl(l);
  b7f(() => {
    l !== void 0 && (u.current = l);
  }, [l]);
  const h = t === void 0 ? void 0 : l ?? u.current,
    {
      actionsRef: p,
      contextValue: g,
      handleOpenChange: f
    } = EYl({
      componentName: "ContextMenu",
      controlledOpen: o,
      defaultOpen: !1,
      closeOnSelect: r,
      returnFocusOnSelect: s,
      onOpenChange: n
    }),
    v = UZl(null),
    b = $Zl((M, D) => {
      const L = v.current;
      v.current = null, !M && D.reason === "imperative-action" && L !== null && S7f(D, L), f(M, D);
    }, [f]),
    {
      allowOutsidePress: y,
      close: w,
      isOpen: E
    } = g,
    x = $Zl(M => (M.stopPropagation(), y(M.nativeEvent) ? (E && (v.current = M.nativeEvent, w(), v.current = null), !0) : !1), [y, w, E]),
    A = BZl(() => ({
      close: w,
      positionerAnchor: h,
      onBackdropDismiss: x
    }), [w, x, h]);
  return XLs(FOi.Provider, {
    value: g,
    children: XLs(ZLs.Provider, {
      value: A,
      children: XLs(u4f, {
        actionsRef: p,
        loopFocus: !1,
        onOpenChange: b,
        onOpenChangeComplete: i,
        open: o,
        children: e
      })
    })
  });
}
function HZl(e) {
  const t = y7f(ZLs);
  if (t === null) throw new Error(`ContextMenu.${e} must be used within ContextMenu`);
  return t;
}
function w7f() {
  return HZl("useClose").close;
}
var ZLs,
  C7f = W({
    "context-menu-context.js"() {
      "use strict";

      I(), sde(), dPe(), d4f(), ZLs = _7f(null);
    }
  });
import { jsx as Syt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gFi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isValidElement as WZl, Fragment as T7f } from "./react-runtime/react/esm-index-production.js";
function E7f(e) {
  return !(e.getAttribute("role") === "presentation" && e.hasAttribute("data-base-ui-inert") && e.getAttribute("data-component") !== "menu-backdrop");
}
function I7f(e) {
  return WZl(e) && typeof e.type == "string";
}
function x7f(e) {
  const t = gFi(5),
    {
      children: n
    } = e,
    i = R7f,
    r = A7f;
  if (I7f(n)) {
    let a;
    return t[0] !== n ? (a = Syt(LOi, {
      onContextMenu: i,
      onKeyDown: r,
      render: n
    }), t[0] = n, t[1] = a) : a = t[1], a;
  }
  let s;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (s = Syt("div", {}), t[2] = s) : s = t[2];
  let o;
  return t[3] !== n ? (o = Syt(LOi, {
    onContextMenu: i,
    onKeyDown: r,
    render: s,
    children: n
  }), t[3] = n, t[4] = o) : o = t[4], o;
}
function A7f(e) {
  if (!(e.shiftKey && e.key === "F10" || e.key === "ContextMenu") || e.defaultPrevented) return;
  const n = e.currentTarget,
    i = n.ownerDocument.defaultView;
  if (i === null) return;
  const r = n.getBoundingClientRect();
  e.preventDefault(), n.dispatchEvent(new i.MouseEvent("contextmenu", {
    bubbles: !0,
    cancelable: !0,
    clientX: r.left + r.width / 2,
    clientY: r.top + r.height / 2
  }));
}
function R7f(e) {
  e.defaultPrevented && e.preventBaseUIHandler();
}
function M7f(e) {
  const t = gFi(4),
    {
      children: n,
      disabled: i
    } = e;
  if (i === void 0 ? !1 : i) {
    let o;
    return t[0] !== n ? (o = WZl(n) && n.type !== T7f ? n : Syt("div", {
      children: n
    }), t[0] = n, t[1] = o) : o = t[1], o;
  }
  let s;
  return t[2] !== n ? (s = Syt(x7f, {
    children: n
  }), t[2] = n, t[3] = s) : s = t[3], s;
}
function D7f(e) {
  const t = gFi(2);
  let n;
  return t[0] !== e ? (n = Syt(k7f, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function P7f(e) {
  const t = gFi(4),
    n = HZl("Content");
  let i;
  return t[0] !== n.onBackdropDismiss || t[1] !== n.positionerAnchor || t[2] !== e ? (i = Syt(HPs, {
    ...e,
    backdropPassthroughTargetFilter: E7f,
    onBackdropDismiss: n.onBackdropDismiss,
    pointAnchor: n.positionerAnchor
  }), t[0] = n.onBackdropDismiss, t[1] = n.positionerAnchor, t[2] = e, t[3] = i) : i = t[3], i;
}
var LX,
  QLs = W({
    "context-menu.js"() {
      "use strict";

      I(), $$(), WPs(), C7f(), h4f(), LX = Object.assign(D7f, {
        useClose: w7f,
        Trigger: M7f,
        Content: P7f,
        Item: Pi.Item,
        LinkItem: Pi.LinkItem,
        CheckboxItem: Pi.CheckboxItem,
        SwitchItem: Pi.SwitchItem,
        RadioGroup: Pi.RadioGroup,
        RadioItem: Pi.RadioItem,
        Separator: Pi.Separator,
        EmptyState: Pi.EmptyState,
        LoadingState: Pi.LoadingState,
        Section: Pi.Section,
        SubMenu: Pi.SubMenu,
        SubMenuTrigger: Pi.SubMenuTrigger,
        SubMenuContent: Pi.SubMenuContent
      });
    }
  });
import { jsx as L7f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as N7f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as O7f, useState as F7f, useContext as B7f } from "./react-runtime/react/esm-index-production.js";
function U7f(e) {
  const t = N7f(8),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    activeData: null,
    activeDragId: null,
    initialPosition: null
  }, t[0] = i) : i = t[0];
  const [r, s] = F7f(i);
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = (p, g, f) => {
    s(v => v.activeDragId === p ? v : {
      activeData: g,
      activeDragId: p,
      initialPosition: p !== null ? f ?? null : null
    });
  }, t[1] = o) : o = t[1];
  const a = o,
    c = r.activeDragId !== null;
  let l;
  t[2] !== r || t[3] !== c ? (l = {
    ...r,
    isDragging: c,
    setDragging: a
  }, t[2] = r, t[3] = c, t[4] = l) : l = t[4];
  const u = l;
  let h;
  return t[5] !== n || t[6] !== u ? (h = L7f(JLs.Provider, {
    value: u,
    children: n
  }), t[5] = n, t[6] = u, t[7] = h) : h = t[7], h;
}
function $7f() {
  return B7f(JLs);
}
var JLs,
  GZl = W({
    "drag-context.js"() {
      "use strict";

      I(), JLs = O7f(null);
    }
  });
import { jsx as H7f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as W7f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as G7f, useContext as j7f } from "./react-runtime/react/esm-index-production.js";
function V7f(e) {
  const t = W7f(3),
    {
      children: n,
      policy: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = H7f(eNs.Provider, {
    value: i,
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function q7f() {
  return j7f(eNs);
}
var eNs,
  jZl = W({
    "drag-data-transfer-policy.js"() {
      "use strict";

      I(), eNs = G7f("copy-with-plain-text");
    }
  }),
  VZl,
  qZl,
  fFi,
  tNs,
  wde,
  N8t = W({
    "drag-transfer.js"() {
      "use strict";

      I(), VZl = Object.defineProperty, qZl = (e, t, n) => t in e ? VZl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, fFi = (e, t, n) => qZl(e, typeof t != "symbol" ? t + "" : t, n), tNs = class YDt {
        constructor() {
          fFi(this, "data", null), fFi(this, "listeners", new Set());
        }
        static getInstance() {
          return YDt.instance || (YDt.instance = new YDt()), YDt.instance;
        }
        static subscribe(t) {
          return YDt.getInstance().subscribeToChanges(t);
        }
        static isDragActive() {
          return YDt.getInstance().hasData();
        }
        notifyListeners() {
          for (const t of this.listeners) t();
        }
        subscribeToChanges(t) {
          return this.listeners.add(t), () => {
            this.listeners.delete(t);
          };
        }
        setData(t) {
          this.data !== t && (this.data = t, this.notifyListeners());
        }
        getData() {
          return this.data;
        }
        getValidatedData(t) {
          if (!this.data) return null;
          for (const n of t) if (this.data instanceof n) {
            const i = n.schema.safeParse(this.data.payload);
            return i.success ? this.data : (process.env.NODE_ENV !== "production" && console.warn(`DragTransfer: Payload validation failed for type "${this.data.type}"`, i.error), null);
          }
          return null;
        }
        hasAnyClass(t) {
          return this.data ? t.some(n => this.data instanceof n) : !1;
        }
        clearData() {
          this.data !== null && (this.data = null, this.notifyListeners());
        }
        hasData() {
          return this.data !== null;
        }
      }, fFi(tNs, "instance", null), wde = tNs;
    }
  });
import { useRef as kyt, useEffect as nNs, useCallback as z7f } from "./react-runtime/react/esm-index-production.js";
function zZl() {
  return _Fi ?? (_Fi = Object.assign(new Image(1, 1), {
    src: "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
  })), _Fi;
}
function K7f(e) {
  return e?.split(/\s+/).filter(Boolean) ?? [];
}
function vFi(e, t, n) {
  for (const i of t) e.classList.toggle(i, n);
}
function Y7f() {
  if (rNs || typeof document > "u") return;
  rNs = !0, document.addEventListener("pointerdown", t => {
    if (t.button !== 0 || !(t.target instanceof Element)) {
      HQe = !1;
      return;
    }
    HQe = t.target.closest(`[${YZl}]`) !== null;
  }, {
    capture: !0
  });
  const e = () => {
    HQe = !1;
  };
  document.addEventListener("pointerup", e, {
    capture: !0
  }), document.addEventListener("pointercancel", e, {
    capture: !0
  });
}
function iNs({
  id: e,
  data: t,
  disabled: n = !1,
  dragImageOffset: i,
  hideNativeDragImage: r = !1,
  onDragStart: s,
  onDragEnd: o
}) {
  const a = $7f(),
    c = q7f(),
    l = kyt(null),
    u = kyt({
      onDragStart: s,
      onDragEnd: o
    });
  u.current = {
    onDragStart: s,
    onDragEnd: o
  };
  const h = kyt(t);
  h.current = t;
  const p = kyt(i);
  p.current = i;
  const g = kyt(r);
  g.current = r, nNs(() => {
    r && zZl();
  }, [r]);
  const f = kyt(a);
  f.current = a;
  const v = a?.activeDragId === e,
    b = kyt(v);
  return b.current = v, nNs(() => {
    const w = l.current;
    if (w) return vFi(w, yxn, !n && v), () => {
      vFi(w, yxn, !1);
    };
  }, [n, v]), nNs(() => {
    const w = l.current;
    if (!w) return;
    if (n) {
      w.removeAttribute("aria-grabbed");
      return;
    }
    const E = v ? "true" : "false";
    w.getAttribute("aria-grabbed") !== E && w.setAttribute("aria-grabbed", E);
  }, [n, v]), {
    ref: z7f(w => {
      if (l.current = w, !w) return;
      vFi(w, yxn, !n && b.current);
      const E = !n;
      if (w.draggable !== E && (w.draggable = E), n) return;
      Y7f();
      const x = wde.getInstance(),
        A = D => {
          if (HQe) {
            HQe = !1, D.preventDefault(), D.stopPropagation();
            return;
          }
          const L = h.current;
          x.setData(L);
          const O = w.ownerDocument,
            F = () => {
              O.removeEventListener("dragend", F, !0), O.removeEventListener("drop", F, !0), O.removeEventListener("mousemove", F, !0), setTimeout(() => {
                x.getData() === L && (x.clearData(), HQe = !1, f.current?.setDragging(null, null));
              }, 0);
            };
          if (O.addEventListener("dragend", F, !0), O.addEventListener("drop", F, !0), O.addEventListener("mousemove", F, !0), D.dataTransfer) {
            const H = c === "copy-with-plain-text";
            D.dataTransfer.effectAllowed = H ? "copyMove" : "move", D.dataTransfer.setData(KZl, L.type), H && D.dataTransfer.setData("text/plain", L.type);
            const B = p.current;
            g.current ? D.dataTransfer.setDragImage(zZl(), 0, 0) : B && D.dataTransfer.setDragImage(w, B.x, B.y);
          }
          f.current?.setDragging(e, L, {
            x: D.clientX,
            y: D.clientY
          }), u.current.onDragStart?.(D);
        },
        M = D => {
          x.clearData(), HQe = !1, f.current?.setDragging(null, null), u.current.onDragEnd?.(D);
        };
      return w.addEventListener("dragstart", A), w.addEventListener("dragend", M), () => {
        w.removeEventListener("dragstart", A), w.removeEventListener("dragend", M), vFi(w, yxn, !1);
      };
    }, [e, n, c]),
    isDragging: v
  };
}
var KZl,
  yxn,
  YZl,
  HQe,
  rNs,
  _Fi,
  sNs = W({
    "use-draggable.js"() {
      "use strict";

      I(), GZl(), jZl(), N8t(), KZl = "application/x-cursor-draggable", yxn = K7f("ui-i9pz9s"), YZl = "data-no-drag", HQe = !1, rNs = !1, _Fi = null;
    }
  });
import { jsxs as I_e, jsx as xR } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as oNs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as X7f } from "./react-runtime/react/esm-index-production.js";
function XZl(e, t) {
  return t === void 0 ? e : I_e(LX, {
    onOpenChange: kof,
    children: [xR(LX.Trigger, {
      children: e
    }), xR(LX.Content, {
      "aria-label": t.ariaLabel ?? "Card actions",
      children: t.content
    })]
  });
}