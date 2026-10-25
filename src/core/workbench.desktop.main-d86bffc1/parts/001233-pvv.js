function pvv({
  closeDuration: e = N5s.close,
  transform: t
} = {}) {
  return {
    duration: {
      open: N5s.open,
      close: e
    },
    initial: ({
      placement: n
    }) => dvv(n, t),
    common: ({
      placement: n
    }) => hvv(n)
  };
}
function Wmu(e) {
  switch (e) {
    case "start":
      return "left";
    case "end":
      return "right";
    case void 0:
      return "center";
  }
}
function Gmu(e) {
  switch (e) {
    case "start":
      return "top";
    case "end":
      return "bottom";
    case void 0:
      return "center";
  }
}
var jmu,
  Vmu,
  N5s,
  qmu,
  mvv = W({
    "floating-anchor-animation.js"() {
      "use strict";

      I(), L5s(), jmu = .98, Vmu = 2, N5s = {
        open: X5i.fast,
        close: X5i.fast
      }, qmu = P5s.outQuint;
    }
  });
function zmu(e) {
  const t = `var(${Z5i}, 100vh)`;
  return e == null || gvv(e) ? t : `min(${Y7t(e)}, ${t})`;
}
function gvv(e) {
  return typeof e == "string" && Ymu.has(e.trim().toLowerCase());
}
function Y7t(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function O5s(e) {
  return `min(${e}, var(${B5s}, 100vw))`;
}
function F5s(e) {
  const {
      width: t,
      minWidth: n,
      maxWidth: i,
      clampToAvailableWidth: r = !1
    } = e,
    o = t === void 0 && (n !== void 0 || i !== void 0) ? "max-content" : Y7t(t ?? "200px");
  return r ? {
    width: o === "max-content" ? o : O5s(o),
    ...(n != null && {
      minWidth: O5s(Y7t(n))
    }),
    maxWidth: O5s(i != null ? Y7t(i) : Xmu)
  } : {
    width: o,
    ...(n != null && {
      minWidth: Y7t(n)
    }),
    ...(i != null && {
      maxWidth: Y7t(i)
    })
  };
}
var Kmu,
  B5s,
  Z5i,
  Ymu,
  Xmu,
  Q5i = W({
    "menu-surface-dimensions.js"() {
      "use strict";

      I(), Kmu = 360, B5s = "--ui-menu-available-width", Z5i = "--ui-menu-available-height", Ymu = new Set(["none", "auto", "initial", "inherit", "unset", "revert", "revert-layer", "min-content", "max-content", "fit-content", "stretch"]), Xmu = "320px";
    }
  });
import { c as Zmu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as fvv, useRef as vvv, useEffect as _vv } from "./react-runtime/react/esm-index-production.js";
function U5s({
  isOpen: e,
  isPositioned: t
}) {
  return e && !t ? {
    opacity: 0
  } : void 0;
}
function bvv(e, t) {
  const n = Zmu(4);
  let i, r;
  n[0] !== e || n[1] !== t ? (i = () => {
    if (!e) return;
    const s = t.current;
    if (!(s instanceof HTMLElement)) return;
    const o = s.closest('[role="menu"]');
    if (o != null) return o.style.pointerEvents = "none", s.style.pointerEvents = "auto", () => {
      o.style.pointerEvents = "", s.style.pointerEvents = "";
    };
  }, r = [e, t], n[0] = e, n[1] = t, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), fvv(i, r);
}
function yvv() {
  return {
    name: "bottomAnchor",
    fn({
      y: e,
      placement: t,
      rects: n,
      elements: i
    }) {
      if (!t.startsWith("top")) return {};
      const r = i.floating.offsetParent,
        s = r === document.body && window.getComputedStyle(r).position === "static";
      return {
        data: {
          bottom: (!r || r === document.documentElement || s ? document.documentElement.clientHeight || window.innerHeight : r.clientHeight) - e - n.floating.height
        }
      };
    }
  };
}
function J5i(e) {
  const t = Zmu(4),
    n = e === void 0 ? 200 : e,
    i = vvv(0);
  let r, s;
  t[0] !== n ? (r = () => {
    const a = () => {
      i.current = Date.now() + n;
    };
    return window.addEventListener("focus", a), () => {
      window.removeEventListener("focus", a);
    };
  }, s = [n], t[0] = n, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), _vv(r, s);
  let o;
  return t[3] === Symbol.for("react.memo_cache_sentinel") ? (o = a => {
    const c = a.target,
      l = c instanceof Node ? c.ownerDocument : document,
      u = Date.now(),
      h = l?.hasFocus() ?? document.hasFocus(),
      p = u >= i.current;
    return h && p;
  }, t[3] = o) : o = t[3], o;
}
var Qmu,
  e9i = W({
    "menu-utils.js"() {
      "use strict";

      I(), Qmu = 50;
    }
  });
import { jsx as Jmu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Svv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as kvv, useContext as wvv, useState as $5s, useRef as tRn, useLayoutEffect as Cvv } from "./react-runtime/react/esm-index-production.js";
function MSt(e) {
  const t = wvv(n9i);
  if (!t) throw new Error(`${e} must be used within LegacyMenu`);
  return t;
}
function t9i() {
  return MSt("LegacyMenu.useContext");
}
function egu(e) {
  const t = Svv(100),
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
      dismissOnReferenceScroll: x,
      enableClick: A,
      strategy: M,
      shouldDismissOutsidePress: D
    } = e,
    L = r === void 0 ? !1 : r,
    O = c === void 0 ? "bottom-start" : c,
    F = l === void 0 ? 4 : l,
    H = u === void 0 ? !0 : u,
    B = p === void 0 ? !1 : p,
    G = g === void 0 ? !1 : g,
    j = f === void 0 ? !0 : f,
    q = b === void 0 ? !1 : b,
    z = y === void 0 ? !1 : y,
    Y = w === void 0 ? !1 : w,
    Z = E === void 0 ? !1 : E,
    X = x === void 0 ? !1 : x,
    K = A === void 0 ? !0 : A,
    Q = dws(),
    [te, ee] = iq(i, L, s, "LegacyMenu.Root (open)"),
    [ne, oe] = $5s(""),
    ce = tRn(null),
    [le, ue] = $5s(!1),
    [de, pe] = $5s(!1),
    [fe, me] = iq(o, null, a, "LegacyMenu.Root (activeIndex)"),
    {
      focusItemOnHoverEnabled: Ce,
      markKeyboardNavigation: ye,
      markPointerNavigation: ke,
      resetFocusItemOnHover: Re
    } = Smu();
  let Ne;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (Ne = [], t[0] = Ne) : Ne = t[0];
  const Ke = tRn(Ne);
  let qe;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (qe = [], t[1] = qe) : qe = t[1];
  const je = tRn(qe),
    it = tRn(null);
  let Ge;
  t[2] !== Re || t[3] !== me || t[4] !== ee ? (Ge = es => {
    ee(es), es ? (oe(""), it.current = null) : me(null), Re();
  }, t[2] = Re, t[3] = me, t[4] = ee, t[5] = Ge) : Ge = t[5];
  const Xe = Ge,
    Be = tRn(!1);
  let dt, et;
  t[6] !== te || t[7] !== Re ? (dt = () => {
    const es = Be.current;
    Be.current = te, !es && te && oe(""), es !== te && Re();
  }, et = [te, Re], t[6] = te, t[7] = Re, t[8] = dt, t[9] = et) : (dt = t[8], et = t[9]), Cvv(dt, et);
  let Qe;
  t[10] !== F ? (Qe = iRi(F), t[10] = F, t[11] = Qe) : Qe = t[11];
  let lt;
  t[12] !== H ? (lt = H ? [sRi()] : [], t[12] = H, t[13] = lt) : lt = t[13];
  let xe, rt, Ue;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (xe = rRi(), rt = oRi({
    padding: 8,
    apply(es) {
      const {
        availableHeight: Ra,
        elements: _c
      } = es;
      _c.floating.style.setProperty(Z5i, `${Math.max(0, Math.floor(Ra))}px`);
    }
  }), Ue = yvv(), t[14] = xe, t[15] = rt, t[16] = Ue) : (xe = t[14], rt = t[15], Ue = t[16]);
  let mt;
  t[17] !== Qe || t[18] !== lt ? (mt = [Qe, ...lt, xe, rt, Ue], t[17] = Qe, t[18] = lt, t[19] = mt) : mt = t[19];
  const at = Z ? void 0 : L0n;
  let Je;
  t[20] !== Xe || t[21] !== te || t[22] !== Q || t[23] !== O || t[24] !== M || t[25] !== mt || t[26] !== at ? (Je = {
    nodeId: Q,
    open: te,
    onOpenChange: Xe,
    placement: O,
    strategy: M,
    middleware: mt,
    whileElementsMounted: at,
    transform: !1
  }, t[20] = Xe, t[21] = te, t[22] = Q, t[23] = O, t[24] = M, t[25] = mt, t[26] = at, t[27] = Je) : Je = t[27];
  const {
    refs: ht,
    floatingStyles: Ot,
    middlewareData: Tt,
    context: Wt,
    update: Ht
  } = xMi(Je);
  let Pt, Kt;
  t[28] === Symbol.for("react.memo_cache_sentinel") ? (Pt = {
    open: 75
  }, Kt = I1l({
    blockPointerEvents: !0,
    requireIntent: !1
  }), t[28] = Pt, t[29] = Kt) : (Pt = t[28], Kt = t[29]);
  let gt;
  t[30] !== de ? (gt = {
    enabled: de,
    delay: Pt,
    handleClose: Kt
  }, t[30] = de, t[31] = gt) : gt = t[31];
  const st = d1l(Wt, gt),
    tt = K && !de;
  let St;
  t[32] !== tt ? (St = {
    enabled: tt
  }, t[32] = tt, t[33] = St) : St = t[33];
  const kt = vws(Wt, St),
    bt = J5i();
  let Bt;
  t[34] !== bt || t[35] !== D || t[36] !== Y ? (Bt = es => D !== void 0 && !D(es) || Y && wde.getInstance().hasData() ? !1 : bt(es), t[34] = bt, t[35] = D, t[36] = Y, t[37] = Bt) : Bt = t[37];
  const Xt = Bt;
  let tn;
  t[38] !== X || t[39] !== Xt ? (tn = {
    ancestorScroll: X,
    outsidePressEvent: "click",
    outsidePress: Xt
  }, t[38] = X, t[39] = Xt, t[40] = tn) : tn = t[40];
  const ln = _ws(Wt, tn);
  let an;
  t[41] === Symbol.for("react.memo_cache_sentinel") ? (an = {
    role: "menu"
  }, t[41] = an) : an = t[41];
  const pn = kws(Wt, an),
    In = z || le;
  let Nn;
  t[42] !== fe || t[43] !== Ce || t[44] !== q || t[45] !== me || t[46] !== In ? (Nn = {
    listRef: Ke,
    activeIndex: fe,
    onNavigate: me,
    loop: !1,
    virtual: In,
    focusItemOnOpen: q,
    focusItemOnHover: Ce
  }, t[42] = fe, t[43] = Ce, t[44] = q, t[45] = me, t[46] = In, t[47] = Nn) : Nn = t[47];
  const Ln = S1l(Wt, Nn),
    Ni = le ? void 0 : me,
    Hi = !le;
  let Qn;
  t[48] !== fe || t[49] !== Ni || t[50] !== Hi ? (Qn = {
    listRef: je,
    activeIndex: fe,
    onMatch: Ni,
    enabled: Hi
  }, t[48] = fe, t[49] = Ni, t[50] = Hi, t[51] = Qn) : Qn = t[51];
  const Bn = C1l(Wt, Qn);
  let Ti;
  t[52] !== kt || t[53] !== ln || t[54] !== st || t[55] !== Ln || t[56] !== pn || t[57] !== Bn ? (Ti = [st, kt, ln, pn, Ln, Bn], t[52] = kt, t[53] = ln, t[54] = st, t[55] = Ln, t[56] = pn, t[57] = Bn, t[58] = Ti) : Ti = t[58];
  const {
      getReferenceProps: cr,
      getFloatingProps: _r,
      getItemProps: Qr
    } = yws(Ti),
    Dr = ymu(Qr, te);
  let si;
  t[59] !== cr || t[60] !== te || t[61] !== ht.setReference ? (si = es => ({
    ...vmu(cr(es)),
    ref: ht.setReference,
    "aria-haspopup": "menu",
    "aria-expanded": te
  }), t[59] = cr, t[60] = te, t[61] = ht.setReference, t[62] = si) : si = t[62];
  const Pr = si;
  let Tr;
  t[63] !== B || t[64] !== G ? (Tr = G ? {
    duration: tgu,
    initial: ngu
  } : pvv(B ? {
    closeDuration: 0
  } : void 0), t[63] = B, t[64] = G, t[65] = Tr) : Tr = t[65];
  const wr = Tr,
    {
      isMounted: gs,
      styles: Er
    } = w1l(Wt, wr),
    so = le ? Q : void 0,
    ss = Er;
  let ra;
  t[66] !== fe || t[67] !== h || t[68] !== Wt || t[69] !== Ot || t[70] !== _r || t[71] !== Dr || t[72] !== cr || t[73] !== Pr || t[74] !== de || t[75] !== le || t[76] !== gs || t[77] !== te || t[78] !== ye || t[79] !== ke || t[80] !== Tt || t[81] !== Q || t[82] !== ht || t[83] !== v || t[84] !== j || t[85] !== ne || t[86] !== me || t[87] !== ee || t[88] !== Xt || t[89] !== so || t[90] !== ss || t[91] !== Ht || t[92] !== z ? (ra = {
    isOpen: te,
    isMounted: gs,
    setIsOpen: ee,
    activeIndex: fe,
    setActiveIndex: me,
    markKeyboardNavigation: ye,
    markPointerNavigation: ke,
    virtualFocus: z,
    searchValue: ne,
    setSearchValue: oe,
    hasSearchInput: le,
    setHasSearchInput: ue,
    enableHover: de,
    setHasHoverTrigger: pe,
    closeOnSelect: h,
    returnFocusOnSelect: j,
    returnFocus: v,
    nodeId: Q,
    activeDescendantIdPrefix: so,
    listRef: Ke,
    labelsRef: je,
    searchInputRef: ce,
    refs: ht,
    floatingStyles: Ot,
    middlewareData: Tt,
    transitionStyles: ss,
    context: Wt,
    updateFloating: Ht,
    getReferenceProps: cr,
    getFloatingProps: _r,
    getItemProps: Dr,
    getTriggerProps: Pr,
    dismissCauseRef: it,
    shouldAllowPointerInteraction: Xt
  }, t[66] = fe, t[67] = h, t[68] = Wt, t[69] = Ot, t[70] = _r, t[71] = Dr, t[72] = cr, t[73] = Pr, t[74] = de, t[75] = le, t[76] = gs, t[77] = te, t[78] = ye, t[79] = ke, t[80] = Tt, t[81] = Q, t[82] = ht, t[83] = v, t[84] = j, t[85] = ne, t[86] = me, t[87] = ee, t[88] = Xt, t[89] = so, t[90] = ss, t[91] = Ht, t[92] = z, t[93] = ra) : ra = t[93];
  const Vo = ra;
  let li;
  t[94] !== n || t[95] !== Vo ? (li = Jmu(n9i.Provider, {
    value: Vo,
    children: n
  }), t[94] = n, t[95] = Vo, t[96] = li) : li = t[96];
  let gr;
  return t[97] !== Q || t[98] !== li ? (gr = Jmu(hws, {
    id: Q,
    children: li
  }), t[97] = Q, t[98] = li, t[99] = gr) : gr = t[99], gr;
}
var tgu,
  ngu,
  n9i,
  bUe = W({
    "menu-context.js"() {
      "use strict";

      I(), G5(), rde(), N8t(), mvv(), EJe(), Q5i(), e9i(), O0n(), MZe(), tgu = {
        open: 0,
        close: 0
      }, ngu = {
        opacity: 1,
        transform: "none"
      }, n9i = kvv(null);
    }
  });
import { createContext as Tvv, useContext as Evv } from "./react-runtime/react/esm-index-production.js";
function i9i(e) {
  const t = Evv(xJe);
  if (!t) throw new Error(`${e} must be used within LegacyMenu.SubMenu`);
  return t;
}
function Ivv() {
  return i9i("LegacyMenu.SubMenu.useContext");
}
var xJe,
  nRn = W({
    "menu-submenu-context.js"() {
      "use strict";

      I(), xJe = Tvv(null);
    }
  });
import { c as xvv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as Avv } from "./react-runtime/react/esm-index-production.js";
function igu() {
  const e = xvv(4),
    t = Avv(xJe) != null,
    {
      setIsOpen: n,
      dismissCauseRef: i
    } = t9i();
  let r;
  return e[0] !== i || e[1] !== t || e[2] !== n ? (r = s => {
    i.current = "selection", s(!1), t && n(!1);
  }, e[0] = i, e[1] = t, e[2] = n, e[3] = r) : r = e[3], r;
}
var rgu = W({
  "use-close-menu-layers-on-select.js"() {
    "use strict";

    I(), bUe(), nRn();
  }
});
import { jsxs as r9i, jsx as EG } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as Rvv, useSyncExternalStore as Mvv, useRef as H5s, useLayoutEffect as W5s, useCallback as G5s } from "./react-runtime/react/esm-index-production.js";
function Dvv({
  children: e,
  header: t,
  footer: n,
  attachment: i,
  "aria-label": r,
  popupRole: s = "menu",
  "data-testid": o,
  className: a,
  surfaceStyle: c,
  contentStyle: l,
  layoutStyle: u,
  listStyle: h,
  scrollAreaStyles: p,
  style: g,
  dropIndicatorTop: f,
  maxHeight: v,
  width: b,
  minWidth: y,
  maxWidth: w,
  tooltipPlacement: E,
  size: x,
  backdrop: A,
  adaptiveHeight: M = !0,
  returnFocus: D,
  onKeyDownCapture: L,
  onBodyPointerEnter: O,
  droppable: F,
  ref: H
}) {
  const B = uDe(),
    {
      isOpen: G,
      isMounted: j,
      activeIndex: q,
      setActiveIndex: z,
      setIsOpen: Y,
      markKeyboardNavigation: Z,
      markPointerNavigation: X,
      virtualFocus: K,
      searchValue: Q,
      setSearchValue: te,
      hasSearchInput: ee,
      searchInputRef: ne,
      enableHover: oe,
      closeOnSelect: ce,
      nodeId: le,
      activeDescendantIdPrefix: ue,
      listRef: de,
      labelsRef: pe,
      refs: fe,
      floatingStyles: me,
      middlewareData: Ce,
      transitionStyles: ye,
      context: ke,
      getFloatingProps: Re,
      getItemProps: Ne,
      dismissCauseRef: Ke,
      returnFocusOnSelect: qe,
      returnFocus: je,
      shouldAllowPointerInteraction: it
    } = MSt("LegacyMenu.Content"),
    Ge = igu(),
    Xe = A ?? !oe,
    [Be, dt] = Rvv(null),
    et = K && !ee,
    Qe = J5i(),
    lt = Mvv(wde.subscribe, wde.isDragActive, wde.isDragActive),
    xe = ke.placement.startsWith("top"),
    rt = xe && j ? Ce.bottomAnchor?.bottom ?? null : null,
    Ue = H5s(null),
    mt = H5s(q),
    at = H5s(!1);
  W5s(() => {
    mt.current = q;
  }, [q]), W5s(() => {
    if (!G) {
      at.current = !1;
      return;
    }
    const Bn = Qr => {
        gmu(Qr) && (at.current = !0, Z());
      },
      Ti = Qr => {
        const Dr = bmu(Qr, de);
        Dr == null || Dr === mt.current || z(Dr);
      },
      cr = Qr => {
        const Dr = at.current;
        at.current = !1, X(), Dr && Ti(Qr.target);
      };
    document.addEventListener("keydown", Bn, !0);
    const _r = Afv(Be, cr);
    return () => {
      document.removeEventListener("keydown", Bn, !0), _r();
    };
  }, [G, de, Z, X, Be, z]), W5s(() => {
    if (!G) {
      Ue.current = null;
      return;
    }
    if (!K || q == null || Ue.current === q || (Ue.current = q, !at.current)) return;
    const Bn = de.current[q] ?? null;
    if (!Bn) return;
    const Ti = requestAnimationFrame(() => {
      Bn.scrollIntoView({
        block: "nearest",
        inline: "nearest"
      });
    });
    return () => cancelAnimationFrame(Ti);
  }, [G, K, q, de]);
  const Je = G5s(Bn => {
      if (Bn.key === "Escape") {
        Ke.current = "escape";
        return;
      }
      if (Bn.ctrlKey && !Bn.metaKey) {
        const cr = Bn.key.toLowerCase(),
          _r = cr === "n" || cr === "j";
        if (_r || cr === "p" || cr === "k") {
          Bn.preventDefault();
          const Dr = de.current,
            si = Dr.length;
          if (si === 0) return;
          const Pr = mt.current,
            Tr = _r ? 1 : -1;
          let wr = Pr == null ? _r ? 0 : si - 1 : Pr + Tr;
          for (; wr >= 0 && wr < si;) {
            if (Dr[wr] != null) {
              z(wr);
              return;
            }
            wr += Tr;
          }
          return;
        }
      }
      if (!ee) return;
      if (Bn.key.length === 1 && !Bn.ctrlKey && !Bn.metaKey && !Bn.altKey) {
        if (document.activeElement === ne.current) return;
        Bn.preventDefault(), Bn.stopPropagation(), ne.current?.focus(), te(Q + Bn.key), _mu(de, "body", z);
      }
    }, [Ke, ee, de, ne, Q, z, te]),
    ht = G5s(Bn => {
      Qe(Bn.nativeEvent) && (Ke.current = "backdrop", Y(!1));
    }, [Ke, Y, Qe]),
    Ot = G5s(Bn => {
      if (Bn.stopPropagation(), !Qe(Bn.nativeEvent)) return;
      Bn.preventDefault(), Ke.current = "backdrop", Y(!1);
      const _r = document.elementsFromPoint(Bn.clientX, Bn.clientY).find(Qr => !Qr.classList.contains(LMi));
      _r && _r.dispatchEvent(new MouseEvent("contextmenu", {
        bubbles: !0,
        cancelable: !0,
        view: window,
        clientX: Bn.clientX,
        clientY: Bn.clientY,
        screenX: Bn.screenX,
        screenY: Bn.screenY,
        button: Bn.button,
        buttons: Bn.buttons,
        ctrlKey: Bn.ctrlKey,
        shiftKey: Bn.shiftKey,
        altKey: Bn.altKey,
        metaKey: Bn.metaKey
      }));
    }, [Ke, Y, Qe]),
    Tt = F != null,
    {
      ref: Wt,
      isOver: Ht,
      isDropBlocked: Pt
    } = rQl({
      accept: F?.accept ?? sgu,
      disabled: !Tt || (F?.disabled ?? !1),
      onDragEnter: F?.onDragEnter,
      onDragOver: F?.onDragOver,
      onDragLeave: F?.onDragLeave,
      onDrop: F?.onDrop
    }),
    Kt = sq([fe.setFloating, dt, H, Tt ? Wt : null]),
    gt = U6(),
    {
      zIndex: st,
      portalLayerStyles: tt
    } = Uee("popover", j);
  if (!j) return null;
  const St = x ?? B?.menuSize ?? "sm",
    kt = {
      ...me,
      ...ye,
      ...tt,
      ...(st !== null ? {
        zIndex: st
      } : {}),
      ...g,
      ...(f !== void 0 ? {
        "--ui-menu-drop-indicator-top": `${f}px`
      } : {}),
      ...F5s({
        width: b,
        minWidth: y,
        maxWidth: w
      }),
      ...(xe && rt !== null ? {
        top: "auto",
        bottom: rt
      } : {}),
      ...U5s({
        isOpen: G,
        isPositioned: ke.isPositioned
      })
    },
    bt = {
      ...tt,
      ...(st !== null ? {
        zIndex: st - 1
      } : {}),
      pointerEvents: Tt && lt ? "none" : void 0
    },
    Bt = M ? zmu(v) : v,
    Xt = i != null,
    tn = s === "dialog",
    ln = G1l(bt),
    an = $ws({
      className: a,
      hasDropIndicator: f !== void 0,
      size: St,
      surfaceStyle: c,
      style: Xt && Bt !== void 0 ? {
        ...kt,
        maxHeight: Bt
      } : kt,
      hasAttachment: Xt
    }),
    pn = Gws(Xt || Bt === void 0 ? void 0 : {
      maxHeight: Bt
    }, Xt, u),
    In = jws(),
    Nn = Wws(l),
    Ln = Hws(!1, h),
    Ni = Vws(),
    Hi = Fdf(),
    Qn = Odf();
  return r9i(B1n, {
    ...(gt ? {
      root: gt
    } : {}),
    children: [Xe && EG("div", {
      className: ln.className,
      style: ln.style,
      "data-component": "menu-backdrop",
      onClick: ht,
      onContextMenu: Ot,
      role: "none"
    }), EG(IMi, {
      context: ke,
      initialFocus: et ? -1 : ne,
      returnFocus: D ?? je ?? (Ke.current !== "backdrop" && (Ke.current !== "selection" || qe)),
      modal: !et,
      children: r9i("div", {
        ref: Kt,
        className: an.className,
        style: an.style,
        tabIndex: -1,
        "data-component": "menu-popup",
        "data-size": St,
        "data-drop-active": Tt && Ht && !Pt ? "" : void 0,
        "data-drop-blocked": Tt && Pt ? "" : void 0,
        ...(o ? {
          "data-testid": o
        } : {}),
        ...(Xt ? {
          "aria-label": r ?? "Menu"
        } : {}),
        ...Re({
          ...(tn ? {
            role: "dialog",
            "aria-label": r ?? "Menu",
            "aria-labelledby": void 0,
            "aria-orientation": void 0
          } : {}),
          onKeyDown: Je,
          onKeyDownCapture: L,
          onMouseDown: K ? Bn => {
            Bn.stopPropagation();
          } : void 0
        }),
        children: [Tt && F?.indicator != null ? EG("div", {
          "aria-hidden": "true",
          className: Qn.className,
          style: Qn.style,
          children: F.indicator
        }) : null, EG(LI, {
          menuSize: St,
          children: EG(X1n, {
            dismiss: !G,
            children: EG(cCs, {
              layerNodeId: le,
              placement: E,
              children: EG(pmu, {
                activeIndex: q,
                setIsOpen: Y,
                getItemProps: Ne,
                searchValue: Q,
                closeOnSelect: ce,
                virtualFocus: K,
                activeDescendantIdPrefix: ue,
                shouldAllowPointerInteraction: it,
                closeMenuLayersOnSelect: Ge,
                children: EG(K5i, {
                  children: r9i(c1l, {
                    elementsRef: de,
                    labelsRef: pe,
                    children: [r9i("div", {
                      className: pn.className,
                      style: pn.style,
                      "data-component": "menu-layout",
                      ...(Xt || tn ? {} : {
                        role: "menu",
                        "aria-label": r ?? "Menu"
                      }),
                      children: [t != null ? EG("div", {
                        className: In.className,
                        style: In.style,
                        "data-component": "menu-header",
                        children: EG(fUe, {
                          value: "header",
                          children: t
                        })
                      }) : null, EG(n0, {
                        className: Yws,
                        rootStyle: [y0l(), p?.root],
                        viewportStyle: p?.viewport,
                        contentStyle: p?.content,
                        maxHeight: "none",
                        "data-component": "menu-body-scroll",
                        children: EG("div", {
                          className: Nn.className,
                          style: Nn.style,
                          "data-component": "menu-content",
                          onPointerEnter: O,
                          children: EG("ul", {
                            role: "presentation",
                            className: Ln.className,
                            style: Ln.style,
                            "data-component": "menu-list",
                            children: e
                          })
                        })
                      }), n != null ? EG("div", {
                        className: Ni.className,
                        style: Ni.style,
                        "data-component": "menu-footer",
                        children: EG(fUe, {
                          value: "footer",
                          children: n
                        })
                      }) : null]
                    }), i != null ? EG("div", {
                      className: Hi.className,
                      style: Hi.style,
                      "data-component": "menu-attachment",
                      children: EG("div", {
                        className: Nn.className,
                        style: Nn.style,
                        "data-component": "menu-content",
                        children: EG(fUe, {
                          value: "footer",
                          children: i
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
var sgu,
  Pvv = W({
    "menu-content.js"() {
      "use strict";

      I(), G5(), nTn(), N8t(), sQl(), obt(), J_t(), M5s(), bUe(), j7t(), L4t(), vUe(), EJe(), cX(), Q5i(), e9i(), rgu(), xM(), $6(), $ee(), RM(), sgu = tTn("@@menu-content-noop");
    }
  });
import { jsx as Lvv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Nvv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ovv(e) {
  const t = Nvv(8),
    {
      children: n,
      indent: i,
      rootStyle: r
    } = e,
    s = i === void 0 ? !1 : i;
  let o;
  t[0] !== s || t[1] !== r ? (o = Xdf(s, r), t[0] = s, t[1] = r, t[2] = o) : o = t[2];
  const a = o,
    c = s || void 0;
  let l;
  return t[3] !== a.className || t[4] !== a.style || t[5] !== n || t[6] !== c ? (l = Lvv("div", {
    className: a.className,
    style: a.style,
    "data-component": "menu-empty",
    "data-indent": c,
    children: n
  }), t[3] = a.className, t[4] = a.style, t[5] = n, t[6] = c, t[7] = l) : l = t[7], l;
}
var Fvv = W({
  "menu-empty-state.js"() {
    "use strict";

    I(), cX();
  }
});
import { useContext as ogu } from "./react-runtime/react/esm-index-production.js";
function agu(e) {
  const t = ogu(xJe),
    n = ogu(n9i),
    i = t ?? n;
  if (!i) throw new Error(`${e} must be used within LegacyMenu or LegacyMenu.SubMenu`);
  return i;
}
function yUe() {
  return agu("LegacyMenu.useLayerContext");
}
var AJe = W({
  "menu-layer-context.js"() {
    "use strict";

    I(), bUe(), nRn();
  }
});
import { jsx as cgu, jsxs as Bvv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Uvv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $vv(e) {
  const t = Uvv(4),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Zdf(), t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = cgu(ki, {
    name: "loading",
    size: "base",
    modifier: "spin",
    className: CTl
  }), t[1] = s) : s = t[1];
  const o = n ?? "Loading...";
  let a;
  return t[2] !== o ? (a = Bvv("div", {
    className: r.className,
    style: r.style,
    role: "status",
    "aria-live": "polite",
    "aria-busy": "true",
    children: [s, cgu("span", {
      children: o
    })]
  }), t[2] = o, t[3] = a) : a = t[3], a;
}
var Hvv = W({
  "menu-loading-state.js"() {
    "use strict";

    I(), cX(), ip();
  }
});
import { jsx as j5s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wvv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Gvv, useEffect as jvv, useLayoutEffect as Vvv } from "./react-runtime/react/esm-index-production.js";
function qvv(e) {
  const t = Wvv(41),
    {
      placeholder: n,
      "aria-label": i,
      className: r,
      rootStyle: s,
      inputGroupRootStyle: o,
      value: a,
      onValueChange: c,
      autoFocus: l
    } = e,
    u = n === void 0 ? "Search..." : n,
    h = l === void 0 ? !1 : l,
    g = QAn() === "body",
    f = eRn(),
    v = IM(),
    {
      searchValue: b,
      setSearchValue: y,
      searchInputRef: w,
      activeIndex: E,
      setActiveIndex: x,
      listRef: A,
      setHasSearchInput: M,
      activeDescendantIdPrefix: D
    } = agu("LegacyMenu.SearchInput"),
    L = Gvv(null),
    O = a !== void 0 && c !== void 0,
    H = !O || h || f ? w : L,
    B = O ? a : b;
  let G, j;
  t[0] !== O || t[1] !== M ? (G = () => {
    if (!O) return M(!0), () => M(!1);
  }, j = [O, M], t[0] = O, t[1] = M, t[2] = G, t[3] = j) : (G = t[2], j = t[3]), jvv(G, j);
  let q, z;
  t[4] !== h || t[5] !== O || t[6] !== w ? (q = () => {
    if (O && !h) return;
    const ue = w.current;
    if (!ue) return;
    ue.focus({
      preventScroll: !0
    });
    const de = requestAnimationFrame(() => {
      document.activeElement !== ue && ue.focus({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(de);
  }, z = [O, h, w], t[4] = h, t[5] = O, t[6] = w, t[7] = q, t[8] = z) : (q = t[7], z = t[8]), Vvv(q, z);
  let Y;
  t[9] !== O || t[10] !== A || t[11] !== c || t[12] !== x || t[13] !== y ? (Y = ue => {
    O ? c(ue.target.value) : (y(ue.target.value), _mu(A, "body", x), c?.(ue.target.value));
  }, t[9] = O, t[10] = A, t[11] = c, t[12] = x, t[13] = y, t[14] = Y) : Y = t[14];
  const Z = Y;
  let X;
  t[15] !== E || t[16] !== v || t[17] !== O || t[18] !== A || t[19] !== w ? (X = ue => {
    if (ZOi(ue)) return;
    if (ue.ctrlKey && !ue.metaKey) {
      const Ce = ue.key.toLowerCase();
      if (Ce === "n" || Ce === "p" || Ce === "j" || Ce === "k") {
        ue.preventDefault();
        return;
      }
    }
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab", "Escape"].includes(ue.key) && !ue.metaKey && !ue.ctrlKey && !ue.altKey && ue.stopPropagation(), O && ue.key === "Enter") {
      ue.preventDefault(), ue.stopPropagation();
      return;
    }
    if (!O && ue.key === "Enter" && E != null) {
      ue.preventDefault();
      const Ce = A.current[E];
      Ce && (Ce.click(), w.current?.focus());
    }
    if (ue.key !== "ArrowLeft" && ue.key !== "ArrowRight") return;
    const pe = ue.currentTarget,
      fe = GQe(ue.key, v) === "end" ? pe.value.length : 0;
    if (!(pe.selectionStart === fe && pe.selectionEnd === fe)) {
      ue.stopPropagation();
      return;
    }
    Rfv({
      event: ue,
      direction: ue.key,
      activeIndex: E,
      listRef: A,
      restoreFocus: () => w.current?.focus()
    });
  }, t[15] = E, t[16] = v, t[17] = O, t[18] = A, t[19] = w, t[20] = X) : X = t[20];
  const K = X;
  let Q;
  t[21] !== r || t[22] !== s ? (Q = qdf(r, s), t[21] = r, t[22] = s, t[23] = Q) : Q = t[23];
  const te = Q,
    ee = i ?? "Search menu items";
  let ne;
  t[24] !== D || t[25] !== E ? (ne = fmu(D, E), t[24] = D, t[25] = E, t[26] = ne) : ne = t[26];
  let oe;
  t[27] !== Z || t[28] !== K || t[29] !== o || t[30] !== H || t[31] !== B || t[32] !== u || t[33] !== ee || t[34] !== ne ? (oe = j5s(tte, {
    ref: H,
    type: "text",
    variant: "unfilled",
    size: "md",
    inputGroupRootStyle: o,
    value: B,
    onChange: Z,
    onKeyDown: K,
    placeholder: u,
    "aria-label": ee,
    "aria-activedescendant": ne
  }), t[27] = Z, t[28] = K, t[29] = o, t[30] = H, t[31] = B, t[32] = u, t[33] = ee, t[34] = ne, t[35] = oe) : oe = t[35];
  const ce = oe;
  let le;
  return t[36] !== ce || t[37] !== g || t[38] !== te.className || t[39] !== te.style ? (le = g ? j5s("li", {
    className: te.className,
    style: te.style,
    "data-component": "menu-search-row",
    role: "none",
    children: ce
  }) : j5s("div", {
    className: te.className,
    style: te.style,
    "data-component": "menu-search-row",
    role: "none",
    children: ce
  }), t[36] = ce, t[37] = g, t[38] = te.className, t[39] = te.style, t[40] = le) : le = t[40], le;
}
var zvv = W({
  "menu-search-input.js"() {
    "use strict";

    I(), Tyt(), QOi(), AJe(), vUe(), EJe(), cX(), q7t(), JU(), dJe();
  }
});
import { jsxs as lgu, jsx as V5s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ugu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Kvv, useLayoutEffect as Yvv, useRef as Xvv } from "./react-runtime/react/esm-index-production.js";
function Zvv(e) {
  const t = ugu(3),
    [n, i] = Kvv(!1);
  let r, s;
  return t[0] !== e ? (r = () => {
    const o = e.current;
    if (o === null || o.parentElement === null) return;
    const a = () => {
      i(o.nextElementSibling?.hasAttribute("data-menu-section") ?? !1);
    };
    a();
    const c = new MutationObserver(a);
    return c.observe(o.parentElement, {
      childList: !0
    }), () => c.disconnect();
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), Yvv(r, s), n;
}
function Qvv(e) {
  const t = ugu(25),
    {
      children: n,
      title: i,
      dividerVisibility: r,
      trailingDividerVisibility: s,
      textAction: o,
      titleTrailing: a,
      tooltip: c,
      noDivider: l,
      rootStyle: u,
      titleStyle: h
    } = e,
    p = r === void 0 ? "default" : r,
    g = s === void 0 ? "default" : s,
    f = Xvv(null),
    v = Zvv(f);
  let b;
  t[0] !== u ? (b = zdf(u), t[0] = u, t[1] = b) : b = t[1];
  const y = b,
    w = o != null || a != null;
  let E;
  t[2] !== w || t[3] !== h ? (E = j1l(w, h), t[2] = w, t[3] = h, t[4] = E) : E = t[4];
  const x = E;
  let A;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (A = Kdf(), t[5] = A) : A = t[5];
  const M = A;
  let D;
  t[6] !== w || t[7] !== o || t[8] !== i || t[9] !== x || t[10] !== a ? (D = i != null && i !== !1 ? lgu("div", {
    role: "presentation",
    className: x.className,
    style: x.style,
    "data-component": "menu-section-title",
    "data-has-action": w || void 0,
    children: [V5s("span", {
      children: i
    }), a, o != null ? V5s("button", {
      type: "button",
      className: M.className,
      style: M.style,
      onClick: o.onClick,
      children: o.label
    }) : null]
  }) : null, t[6] = w, t[7] = o, t[8] = i, t[9] = x, t[10] = a, t[11] = D) : D = t[11];
  const L = D;
  let O;
  t[12] !== L || t[13] !== c ? (O = L != null && c != null ? V5s(U4t, {
    content: c,
    openDelay: 0,
    closeDelay: 0,
    children: L
  }) : L, t[12] = L, t[13] = c, t[14] = O) : O = t[14];
  const F = O,
    H = typeof i == "string" ? i : void 0,
    B = v || void 0,
    G = p !== "default" ? p : void 0,
    j = g !== "default" ? g : void 0,
    q = l || void 0;
  let z;
  return t[15] !== n || t[16] !== F || t[17] !== y.className || t[18] !== y.style || t[19] !== G || t[20] !== j || t[21] !== q || t[22] !== H || t[23] !== B ? (z = lgu("div", {
    ref: f,
    role: "group",
    "aria-label": H,
    className: y.className,
    style: y.style,
    "data-menu-section": !0,
    "data-next-is-section": B,
    "data-divider-visibility": G,
    "data-trailing-divider-visibility": j,
    "data-no-divider": q,
    children: [F, n]
  }), t[15] = n, t[16] = F, t[17] = y.className, t[18] = y.style, t[19] = G, t[20] = j, t[21] = q, t[22] = H, t[23] = B, t[24] = z) : z = t[24], z;
}
var Jvv = W({
  "menu-section.js"() {
    "use strict";

    I(), $4t(), cX();
  }
});
import { jsx as EA, jsxs as e_v } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dgu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as q5s, useRef as X7t, useId as t_v, useEffect as z5s, useCallback as RJe, useLayoutEffect as n_v, useMemo as i_v, useSyncExternalStore as r_v } from "./react-runtime/react/esm-index-production.js";