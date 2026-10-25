function unp(t) {
  const e = a7r(42);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    value: o,
    size: a,
    indeterminate: l,
    style: s,
    className: n,
    ref: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const c = o === void 0 ? 0 : o,
    u = a === void 0 ? 14 : a,
    d = l === void 0 ? !1 : l,
    h = Math.min(1, Math.max(0, c)),
    p = o7r(),
    f = d && p;
  let g, _, b, y, S, k, w;
  e[8] !== h || e[9] !== n || e[10] !== d || e[11] !== f || e[12] !== i || e[13] !== r ? (_ = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, g = qkn, b = i, y = r, e[21] !== h || e[22] !== d ? (S = d ? null : Math.round(h * 100), e[21] = h, e[22] = d, e[23] = S) : S = e[23], k = d || void 0, w = pi("ui-progress", _.className, "ui-progress-ring", d && "ui-progress-indeterminate", f && "ui-progress-paused", n), e[8] = h, e[9] = n, e[10] = d, e[11] = f, e[12] = i, e[13] = r, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w) : (g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20]);
  let T;
  e[24] !== _.style || e[25] !== u || e[26] !== s ? (T = {
    ..._.style,
    ...s,
    width: u,
    height: u
  }, e[24] = _.style, e[25] = u, e[26] = s, e[27] = T) : T = e[27];
  let I;
  e[28] !== h || e[29] !== d || e[30] !== f || e[31] !== u ? (I = l0t(cnp, {
    indeterminate: d,
    paused: f,
    size: u,
    value: h
  }), e[28] = h, e[29] = d, e[30] = f, e[31] = u, e[32] = I) : I = e[32];
  let A;
  return e[33] !== g || e[34] !== I || e[35] !== b || e[36] !== y || e[37] !== S || e[38] !== k || e[39] !== w || e[40] !== T ? (A = l0t(g, {
    ref: b,
    ...y,
    value: S,
    "aria-busy": k,
    className: w,
    style: T,
    children: I
  }), e[33] = g, e[34] = I, e[35] = b, e[36] = y, e[37] = S, e[38] = k, e[39] = w, e[40] = T, e[41] = A) : A = e[41], A;
}
function CB(t) {
  const e = a7r(26),
    {
      value: n,
      size: i,
      indeterminate: r,
      trackStyle: s,
      fillStyle: o
    } = t,
    a = n === void 0 ? 0 : n,
    l = i === void 0 ? 14 : i,
    c = r === void 0 ? !1 : r,
    u = Math.min(1, Math.max(0, a)),
    d = typeof l == "number" ? l : Z0a[l],
    h = o7r(),
    p = c && h;
  let f;
  e[0] !== c ? (f = {
    enabled: c,
    durationMs: dvi
  }, e[0] = c, e[1] = f) : f = e[1];
  const g = s7r(f);
  let _;
  e[2] !== c || e[3] !== g ? (_ = lnp({
    enabled: c,
    durationMs: dvi,
    syncDelay: g,
    durationVarName: "--cursor-spinner-sync-duration",
    delayVarName: "--cursor-spinner-sync-delay"
  }), e[2] = c, e[3] = g, e[4] = _) : _ = e[4];
  const b = _;
  let y, S, k;
  e[5] !== c || e[6] !== p ? (y = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, S = "true", k = pi("ui-progress", y.className, "ui-progress-ring", c && "ui-progress-indeterminate", p && "ui-progress-paused"), e[5] = c, e[6] = p, e[7] = y, e[8] = S, e[9] = k) : (y = e[7], S = e[8], k = e[9]);
  let w;
  e[10] !== y.style || e[11] !== d || e[12] !== b ? (w = {
    ...y.style,
    ...b,
    width: d,
    height: d
  }, e[10] = y.style, e[11] = d, e[12] = b, e[13] = w) : w = e[13];
  let T;
  e[14] !== u || e[15] !== o || e[16] !== c || e[17] !== p || e[18] !== d || e[19] !== s ? (T = l0t(cnp, {
    fillStyle: o,
    indeterminate: c,
    paused: p,
    size: d,
    trackStyle: s,
    value: u
  }), e[14] = u, e[15] = o, e[16] = c, e[17] = p, e[18] = d, e[19] = s, e[20] = T) : T = e[20];
  let I;
  return e[21] !== S || e[22] !== k || e[23] !== w || e[24] !== T ? (I = l0t("span", {
    "aria-hidden": S,
    className: k,
    style: w,
    children: T
  }), e[21] = S, e[22] = k, e[23] = w, e[24] = T, e[25] = I) : I = e[25], I;
}
function JnS(t) {
  const e = a7r(22);
  let n, i, r, s, o, a, l;
  if (e[0] !== t) {
    const {
      value: y,
      size: S,
      indeterminate: k,
      className: w,
      style: T,
      ref: I,
      variant: A,
      color: P,
      ...M
    } = t;
    o = y, a = S, l = k, n = w, s = T, i = I, r = M, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l;
  } else n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7];
  const c = o === void 0 ? 0 : o,
    u = a === void 0 ? "sm" : a,
    d = l === void 0 ? !1 : l;
  let h;
  e[8] !== d ? (h = {
    enabled: d,
    durationMs: dvi
  }, e[8] = d, e[9] = h) : h = e[9];
  const p = s7r(h);
  let f;
  e[10] !== d || e[11] !== p || e[12] !== s ? (f = lnp({
    style: s,
    enabled: d,
    durationMs: dvi,
    syncDelay: p,
    durationVarName: "--cursor-spinner-sync-duration",
    delayVarName: "--cursor-spinner-sync-delay"
  }), e[10] = d, e[11] = p, e[12] = s, e[13] = f) : f = e[13];
  const g = f,
    _ = Z0a[u];
  let b;
  return e[14] !== n || e[15] !== d || e[16] !== i || e[17] !== r || e[18] !== g || e[19] !== _ || e[20] !== c ? (b = l0t(unp, {
    ref: i,
    value: c,
    size: _,
    indeterminate: d,
    className: n,
    style: g,
    ...r
  }), e[14] = n, e[15] = d, e[16] = i, e[17] = r, e[18] = g, e[19] = _, e[20] = c, e[21] = b) : b = e[21], b;
}
var K0a,
  dnp,
  dvi,
  l7r,
  Y0a,
  X0a,
  Q0a,
  Z0a,
  hvi = L({
    "ProgressRing.js"() {
      "use strict";

      E(), Za(), z0a(), V0a(), rv(), QnS(), G0a(), K0a = {
        track: {
          kSiTet: "ui-z5rk10",
          $$css: !0
        },
        fill: {
          kSiTet: "ui-197sbye",
          k1ekBW: "ui-1ib35zr ui-4wkmsb",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-6tor67",
          k3aq6I: "ui-9tu13d",
          k3nNDw: "ui-1g0ag68",
          $$css: !0
        }
      }, dnp = .16, dvi = 1e3, l7r = 6, Y0a = 2 * Math.PI * l7r, X0a = 1.5, Q0a = 2, Z0a = {
        xs: 11,
        sm: 14,
        md: 18,
        lg: 24
      };
    }
  });
import { jsx as pvi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as J0a } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as eiS, useRef as tiS, useLayoutEffect as niS } from "./react-runtime/react/esm-index-production.js";
function hnp(t) {
  const e = J0a(6),
    {
      clearHighlight: n
    } = n0t("StatusRow"),
    i = eiS(DBr),
    r = tiS(null);
  let s, o;
  e[0] !== n || e[1] !== i ? (s = () => {
    const l = r.current;
    return () => {
      l === null || l.ownerDocument.activeElement !== l || (n(), i?.current?.focus({
        preventScroll: !0
      }));
    };
  }, o = [n, i], e[0] = n, e[1] = i, e[2] = s, e[3] = o) : (s = e[2], o = e[3]), niS(s, o);
  let a;
  return e[4] !== t ? (a = l => {
    r.current = l, iiS(t, l);
  }, e[4] = t, e[5] = a) : a = e[5], a;
}
function iiS(t, e) {
  typeof t == "function" ? t(e) : t && (t.current = e);
}
function riS(t) {
  const e = J0a(8),
    {
      children: n,
      description: i,
      ref: r
    } = t,
    s = hnp(r),
    o = i != null || void 0;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = yn(Nrt, ewa.status), e[0] = a) : a = e[0];
  let l;
  e[1] !== n || e[2] !== i ? (l = pvi(f2e, {
    description: i,
    children: n
  }), e[1] = n, e[2] = i, e[3] = l) : l = e[3];
  let c;
  return e[4] !== s || e[5] !== o || e[6] !== l ? (c = pvi(Ggi, {
    ref: s,
    closeOnClick: !1,
    "data-component": "menu-empty",
    "data-has-description": o,
    disabled: !0,
    ...a,
    children: l
  }), e[4] = s, e[5] = o, e[6] = l, e[7] = c) : c = e[7], c;
}
function siS(t) {
  const e = J0a(7),
    {
      children: n,
      ref: i
    } = t,
    r = n === void 0 ? "Loading\u2026" : n,
    s = hnp(i);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(Nrt, ewa.status), e[0] = o) : o = e[0];
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = pvi(CB, {
    indeterminate: !0,
    size: "sm"
  }), e[1] = a) : a = e[1];
  let l;
  e[2] !== r ? (l = pvi(f2e, {
    leading: a,
    children: r
  }), e[2] = r, e[3] = l) : l = e[3];
  let c;
  return e[4] !== s || e[5] !== l ? (c = pvi(Ggi, {
    ref: s,
    "aria-busy": !0,
    closeOnClick: !1,
    "data-component": "menu-loading",
    disabled: !0,
    ...o,
    children: l
  }), e[4] = s, e[5] = l, e[6] = c) : c = e[6], c;
}
var ewa,
  oiS = L({
    "menu-status.js"() {
      "use strict";

      E(), Za(), Zgi(), QWe(), Lrt(), bJh(), hvi(), ewa = {
        status: {
          kkrTdU: "ui-t0e3qv",
          kMwMTN: "ui-4b2ntj",
          kSiTet: "ui-1hc1fzr",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      };
    }
  });
import { jsx as cae, jsxs as pnp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as c7r } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as mnp, useContext as fnp } from "./react-runtime/react/esm-index-production.js";
function gnp(t) {
  const e = c7r(19);
  let n, i, r, s, o;
  e[0] !== t ? ({
    children: n,
    defaultOpen: o,
    open: r,
    onOpenChange: i,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = o === void 0 ? !1 : o,
    {
      allowOutsidePress: l
    } = n0t("SubMenu"),
    [c, u] = UW(r, a, void 0, "Menu.SubMenu");
  nep(c);
  let d;
  e[6] !== l || e[7] !== i || e[8] !== u ? (d = (g, _) => {
    if (!g && _.reason === "outside-press" && _.event instanceof Event && !l(_.event)) {
      _.cancel();
      return;
    }
    i?.(g, _), _.isCanceled || u(g);
  }, e[6] = l, e[7] = i, e[8] = u, e[9] = d) : d = e[9];
  const h = d;
  let p;
  e[10] !== n || e[11] !== c ? (p = cae(twa.Provider, {
    value: c,
    children: n
  }), e[10] = n, e[11] = c, e[12] = p) : p = e[12];
  let f;
  return e[13] !== a || e[14] !== h || e[15] !== r || e[16] !== s || e[17] !== p ? (f = cae(neS, {
    ...s,
    defaultOpen: a,
    loopFocus: !1,
    onOpenChange: h,
    open: r,
    children: p
  }), e[13] = a, e[14] = h, e[15] = r, e[16] = s, e[17] = p, e[18] = f) : f = e[18], f;
}
function aiS(t) {
  const e = c7r(31),
    {
      children: n,
      leading: i,
      trailing: r,
      priority: s,
      label: o,
      openOnHover: a,
      delay: l,
      closeDelay: c,
      onMouseDown: u,
      ref: d
    } = t,
    h = s === void 0 ? "primary" : s,
    p = a === void 0 ? !0 : a,
    f = l === void 0 ? 0 : l,
    g = xD();
  let _;
  e[0] !== u ? (_ = {
    onMouseDown: u
  }, e[0] = u, e[1] = _) : _ = e[1];
  const {
    allowActivation: b,
    handleMouseDown: y
  } = MBr("SubMenuTrigger", _);
  let S;
  e[2] !== b ? (S = K => {
    b(K.currentTarget.ownerDocument) || K.preventBaseUIHandler();
  }, e[2] = b, e[3] = S) : S = e[3];
  const k = S,
    w = fnp(nwa);
  let T;
  e[4] !== w ? (T = K => {
    w?.() === !0 && K.preventBaseUIHandler();
  }, e[4] = w, e[5] = T) : T = e[5];
  const I = T,
    A = h === "tertiary" ? h : void 0,
    P = w === null ? void 0 : I,
    M = w === null ? void 0 : I;
  let N;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (N = yn(Nrt), e[6] = N) : N = e[6];
  const O = r != null ? "value" : void 0;
  let U;
  e[7] !== r ? (U = r != null ? cae("span", {
    "data-component": "menu-submenu-trailing-metadata",
    className: "ui-3nfvp2 ui-6s0dn4 ui-euugli",
    children: typeof r == "string" || typeof r == "number" ? cae(Jt, {
      color: "tertiary",
      size: "md",
      title: String(r),
      truncate: !0,
      children: r
    }) : r
  }) : null, e[7] = r, e[8] = U) : U = e[8];
  const j = g === "rtl" ? "chevron-left" : "chevron-right";
  let $;
  e[9] !== j ? ($ = cae($t, {
    color: "tertiary",
    name: j
  }), e[9] = j, e[10] = $) : $ = e[10];
  let H;
  e[11] !== U || e[12] !== $ ? (H = pnp("span", {
    "data-component": "menu-submenu-trailing",
    className: "ui-3nfvp2 ui-6s0dn4 ui-5tgm6f ui-euugli",
    children: [U, $]
  }), e[11] = U, e[12] = $, e[13] = H) : H = e[13];
  let W;
  e[14] !== n || e[15] !== i || e[16] !== O || e[17] !== H ? (W = cae(f2e, {
    leading: i,
    trailingKind: O,
    trailing: H,
    children: n
  }), e[14] = n, e[15] = i, e[16] = O, e[17] = H, e[18] = W) : W = e[18];
  let z;
  return e[19] !== c || e[20] !== f || e[21] !== k || e[22] !== y || e[23] !== o || e[24] !== p || e[25] !== d || e[26] !== W || e[27] !== A || e[28] !== P || e[29] !== M ? (z = cae(Fka, {
    ref: d,
    "data-component": "menu-submenu-trigger",
    "data-priority": A,
    closeDelay: c,
    delay: f,
    label: o,
    onClick: k,
    onMouseDown: y,
    onMouseEnter: P,
    onMouseMove: M,
    openOnHover: p,
    ...N,
    children: W
  }), e[19] = c, e[20] = f, e[21] = k, e[22] = y, e[23] = o, e[24] = p, e[25] = d, e[26] = W, e[27] = A, e[28] = P, e[29] = M, e[30] = z) : z = e[30], z;
}
function liS(t) {
  const e = c7r(5),
    i = eL() ?? void 0;
  let r;
  e[0] !== t ? (r = cae(ciS, {
    ...t
  }), e[0] = t, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = cae(yBr, {
    container: i,
    children: r
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function ciS(t) {
  const e = c7r(33),
    {
      children: n,
      header: i,
      "aria-label": r,
      minWidth: s,
      maxWidth: o,
      maxHeight: a,
      surfaceStyle: l,
      ref: c
    } = t,
    u = fnp(twa),
    {
      portalLayerStyles: d
    } = Zj("popover", !0),
    h = xD(),
    p = u7r[h],
    f = fWe(p, mvi, !1);
  let g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = yn(ZSt, Jhi, JSt), e[0] = g) : g = e[0];
  const _ = g;
  if (u === null) throw new Error("Menu.SubMenuContent must be used within Menu.SubMenu");
  let b;
  e[1] !== d ? (b = {
    ..._.style,
    ...d
  }, e[1] = d, e[2] = b) : b = e[2];
  const y = !u;
  let S;
  e[3] !== i ? (S = i != null && i !== !1 ? cae(dep, {
    children: i
  }) : null, e[3] = i, e[4] = S) : S = e[4];
  let k;
  e[5] !== n ? (k = cae(hep, {
    children: cae(mep, {
      children: n
    })
  }), e[5] = n, e[6] = k) : k = e[6];
  let w;
  e[7] !== S || e[8] !== k ? (w = pnp(yw, {
    children: [S, k]
  }), e[7] = S, e[8] = k, e[9] = w) : w = e[9];
  let T;
  e[10] !== p || e[11] !== w ? (T = cae(jka, {
    placement: p,
    children: w
  }), e[10] = p, e[11] = w, e[12] = T) : T = e[12];
  let I;
  e[13] !== y || e[14] !== T ? (I = cae(Lpi, {
    dismiss: y,
    children: T
  }), e[13] = y, e[14] = T, e[15] = I) : I = e[15];
  let A;
  e[16] !== r || e[17] !== h || e[18] !== a || e[19] !== o || e[20] !== s || e[21] !== c || e[22] !== l || e[23] !== I ? (A = cae(pep, {
    ref: c,
    "aria-label": r,
    "data-submenu": "",
    dir: h,
    minWidth: s,
    maxWidth: o,
    maxHeight: a,
    surfaceStyle: l,
    children: I
  }), e[16] = r, e[17] = h, e[18] = a, e[19] = o, e[20] = s, e[21] = c, e[22] = l, e[23] = I, e[24] = A) : A = e[24];
  let P;
  return e[25] !== f.align || e[26] !== f.alignOffset || e[27] !== f.collisionAvoidance || e[28] !== f.positionMethod || e[29] !== f.side || e[30] !== b || e[31] !== A ? (P = cae(SBr, {
    align: f.align,
    alignOffset: f.alignOffset,
    className: _.className,
    collisionAvoidance: f.collisionAvoidance,
    collisionPadding: vnp,
    "data-component": "menu-positioner",
    positionMethod: f.positionMethod,
    side: f.side,
    sideOffset: mvi,
    style: b,
    children: A
  }), e[25] = f.align, e[26] = f.alignOffset, e[27] = f.collisionAvoidance, e[28] = f.positionMethod, e[29] = f.side, e[30] = b, e[31] = A, e[32] = P) : P = e[32], P;
}
var mvi,
  u7r,
  vnp,
  twa,
  nwa,
  iwa = L({
    "menu-submenu.js"() {
      "use strict";

      E(), Za(), d_e(), h_e(), Ihe(), xhe(), ikt(), e0t(), Zgi(), QWe(), Lrt(), ieS(), Vj(), Ob(), xd(), heS(), gB(), TJh(), joe(), uR(), EJh(), mvi = -4, u7r = {
        ltr: "right-start",
        rtl: "left-start"
      }, vnp = 12, twa = mnp(null), nwa = mnp(null);
    }
  });
import { jsx as Vkn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rwa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as uiS, useCallback as _np } from "./react-runtime/react/esm-index-production.js";
function diS(t, e, n, i = {}) {
  const {
      onAuxClick: r,
      onAuxClickCapture: s,
      onMouseDown: o
    } = i,
    {
      allowActivation: a,
      handleAuxClick: l,
      handleAuxClickCapture: c,
      handleMouseDown: u
    } = MBr(n, {
      onAuxClick: r,
      onAuxClickCapture: s,
      onMouseDown: o
    }),
    [d, h] = UW(t, !1, void 0, `Menu.${n}`),
    p = uiS(null),
    f = _np(_ => {
      if (!a(_.currentTarget.ownerDocument)) {
        p.current = null, _.preventBaseUIHandler();
        return;
      }
      p.current = _;
    }, [a]),
    g = _np((_, b) => {
      const y = p.current;
      p.current = null;
      const S = () => {
          y !== null && y.nativeEvent === b.event && y.preventBaseUIHandler();
        },
        k = b.trigger?.ownerDocument ?? JJh(b.event);
      if (k === null || !a(k)) {
        b.cancel(), S();
        return;
      }
      let w = b.isCanceled;
      const T = {
        ...b,
        cancel: () => {
          w = !0, b.cancel();
        },
        get isCanceled() {
          return w || b.isCanceled;
        }
      };
      e?.(_, T), T.isCanceled ? S() : h(_);
    }, [a, h, e]);
  return {
    isChecked: d,
    handleAuxClick: l,
    handleAuxClickCapture: c,
    handleClick: f,
    handleChange: g,
    handleMouseDown: u
  };
}
function hiS(t) {
  return t.indicatorPosition === "leading" ? {
    indicatorPosition: "leading",
    trailing: t.trailing
  } : {
    indicatorPosition: "trailing",
    leading: t.leading
  };
}
function bnp(t) {
  const e = rwa(54);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k;
  if (e[0] !== t) {
    const {
      children: ce,
      checked: ae,
      disabled: de,
      closeOnSelect: ue,
      description: pe,
      priority: me,
      label: fe,
      onChange: be,
      indicator: ge,
      tooltip: _e,
      tooltipDisabled: Ee,
      tooltipOpenDelay: ye,
      tooltipSurface: Te,
      ref: Ce,
      onAuxClick: De,
      onAuxClickCapture: Re,
      onMouseDown: Me,
      part: Fe,
      leading: we,
      trailing: $e,
      indicatorPosition: Le,
      ...qe
    } = t;
    i = ce, n = ae, p = de, f = ue, r = pe, g = me, s = fe, c = be, _ = ge, y = _e, b = Ee, S = ye, k = Te, h = Ce, a = De, l = Re, u = Me, d = Fe, o = qe, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k;
  } else n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19];
  const w = p === void 0 ? !1 : p,
    T = f === void 0 ? !1 : f,
    I = g === void 0 ? "primary" : g,
    A = _ === void 0 ? "checkbox" : _,
    P = b === void 0 ? !1 : b,
    {
      indicatorPosition: M,
      leading: N,
      trailing: O
    } = hiS(t);
  let U;
  e[20] !== a || e[21] !== l || e[22] !== u ? (U = {
    onAuxClick: a,
    onAuxClickCapture: l,
    onMouseDown: u
  }, e[20] = a, e[21] = l, e[22] = u, e[23] = U) : U = e[23];
  const {
      isChecked: j,
      handleAuxClick: $,
      handleAuxClickCapture: H,
      handleClick: W,
      handleChange: z,
      handleMouseDown: K
    } = diS(n, c, d, U),
    G = Wtp({
      indicatorPosition: M,
      indicator: AnS(A, j, w),
      leading: N,
      trailing: O
    }),
    Y = A === "switch" && M === "trailing" ? "switch" : void 0;
  let Q;
  e[24] !== i || e[25] !== r || e[26] !== G.leading || e[27] !== G.trailing || e[28] !== Y ? (Q = Vkn(f2e, {
    leading: G.leading,
    trailing: G.trailing,
    trailingKind: Y,
    description: r,
    children: i
  }), e[24] = i, e[25] = r, e[26] = G.leading, e[27] = G.trailing, e[28] = Y, e[29] = Q) : Q = e[29];
  const X = Q,
    ee = A === "switch" ? "menu-toggle-row" : "menu-row",
    te = r != null || void 0,
    ie = I === "tertiary" ? I : void 0;
  let re;
  e[30] !== X || e[31] !== y || e[32] !== P || e[33] !== S || e[34] !== k ? (re = y == null ? void 0 : Vkn(Xgi, {
    content: y,
    disabled: P,
    openDelay: S,
    surface: k ?? "default",
    children: Vkn("div", {
      children: X
    })
  }), e[30] = X, e[31] = y, e[32] = P, e[33] = S, e[34] = k, e[35] = re) : re = e[35];
  let se;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (se = yn(Nrt), e[36] = se) : se = e[36];
  const oe = y == null ? X : void 0;
  let le;
  return e[37] !== T || e[38] !== w || e[39] !== $ || e[40] !== H || e[41] !== z || e[42] !== W || e[43] !== K || e[44] !== j || e[45] !== s || e[46] !== o || e[47] !== h || e[48] !== ie || e[49] !== re || e[50] !== oe || e[51] !== ee || e[52] !== te ? (le = Vkn(Ska, {
    ...o,
    ref: h,
    checked: j,
    closeOnClick: T,
    "data-component": ee,
    "data-has-description": te,
    "data-priority": ie,
    disabled: w,
    label: s,
    onAuxClick: $,
    onAuxClickCapture: H,
    onClick: W,
    onCheckedChange: z,
    onMouseDown: K,
    render: re,
    ...se,
    children: oe
  }), e[37] = T, e[38] = w, e[39] = $, e[40] = H, e[41] = z, e[42] = W, e[43] = K, e[44] = j, e[45] = s, e[46] = o, e[47] = h, e[48] = ie, e[49] = re, e[50] = oe, e[51] = ee, e[52] = te, e[53] = le) : le = e[53], le;
}
function piS(t) {
  const e = rwa(2);
  let n;
  return e[0] !== t ? (n = Vkn(bnp, {
    ...t,
    part: "CheckboxItem"
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function miS(t) {
  const e = rwa(3),
    n = t.indicator ?? "switch";
  let i;
  return e[0] !== t || e[1] !== n ? (i = Vkn(bnp, {
    ...t,
    indicator: n,
    part: "SwitchItem"
  }), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
var fiS = L({
  "menu-toggle-items.js"() {
    "use strict";

    E(), Za(), Ihe(), Fkn(), e0t(), Lrt(), Gtp(), DJ1();
  }
});
import { jsx as d7r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as swa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as giS, isValidElement as viS } from "./react-runtime/react/esm-index-production.js";
function _iS(t) {
  const e = swa(34);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    children: n,
    closeOnSelect: i,
    returnFocusOnSelect: a,
    defaultOpen: c,
    open: o,
    onOpenChange: r,
    onOpenChangeComplete: s,
    ...l
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = c === void 0 ? !1 : c,
    [d] = giS(biS);
  let h;
  e[9] !== d ? (h = () => {
    d.store.set("activeIndex", null);
  }, e[9] = d, e[10] = h) : h = e[10];
  const p = h;
  let f;
  e[11] !== p || e[12] !== i || e[13] !== u || e[14] !== r || e[15] !== o || e[16] !== a ? (f = {
    componentName: "Menu.Root",
    controlledOpen: o,
    defaultOpen: u,
    closeOnSelect: i,
    returnFocusOnSelect: a,
    onOpenChange: r,
    clearHighlight: p
  }, e[11] = p, e[12] = i, e[13] = u, e[14] = r, e[15] = o, e[16] = a, e[17] = f) : f = e[17];
  const {
    actionsRef: g,
    contextValue: _,
    handleOpenChange: b,
    handleOpenChangeComplete: y
  } = rep(f);
  let S;
  e[18] !== y || e[19] !== s ? (S = A => {
    y(A), s?.(A);
  }, e[18] = y, e[19] = s, e[20] = S) : S = e[20];
  const k = S,
    w = o === void 0 ? void 0 : _.defaultTriggerId;
  let T;
  e[21] !== g || e[22] !== n || e[23] !== u || e[24] !== d || e[25] !== b || e[26] !== k || e[27] !== o || e[28] !== l || e[29] !== w ? (T = d7r(qgi, {
    ...l,
    actionsRef: g,
    defaultOpen: u,
    handle: d,
    loopFocus: !1,
    modal: !1,
    onOpenChange: b,
    onOpenChangeComplete: k,
    open: o,
    triggerId: w,
    children: n
  }), e[21] = g, e[22] = n, e[23] = u, e[24] = d, e[25] = b, e[26] = k, e[27] = o, e[28] = l, e[29] = w, e[30] = T) : T = e[30];
  let I;
  return e[31] !== _ || e[32] !== T ? (I = d7r(RBr.Provider, {
    value: _,
    children: T
  }), e[31] = _, e[32] = T, e[33] = I) : I = e[33], I;
}
function biS() {
  return peS();
}
function yiS(t) {
  const e = swa(7),
    {
      children: n,
      disabled: i,
      openOnHover: r,
      delay: s,
      closeDelay: o,
      nativeButton: a
    } = t;
  if (!viS(n)) return n;
  let l;
  return e[0] !== n || e[1] !== o || e[2] !== s || e[3] !== i || e[4] !== a || e[5] !== r ? (l = d7r(bep, {
    closeDelay: o,
    delay: s,
    disabled: i,
    nativeButton: a,
    openOnHover: r,
    children: n
  }), e[0] = n, e[1] = o, e[2] = s, e[3] = i, e[4] = a, e[5] = r, e[6] = l) : l = e[6], l;
}
function SiS(t) {
  const e = swa(2);
  let n;
  return e[0] !== t ? (n = d7r(Yka, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
var mn,
  n$ = L({
    "Menu.js"() {
      "use strict";

      E(), HeS(), Xka(), yep(), ltS(), itp(), OnS(), QWe(), oiS(), iwa(), fiS(), Nka(), meS(), mn = Object.assign(_iS, {
        Trigger: yiS,
        Content: SiS,
        Input: VtS,
        Item: jeS,
        LinkItem: $eS,
        CheckboxItem: piS,
        SwitchItem: miS,
        RadioGroup: DnS,
        RadioItem: LnS,
        Separator: otS,
        EmptyState: riS,
        LoadingState: siS,
        Section: atS,
        SubMenu: gnp,
        SubMenuTrigger: aiS,
        SubMenuContent: liS
      });
    }
  });
import { jsx as owa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createContext as kiS, useMemo as ynp, useRef as Snp, useLayoutEffect as wiS, useCallback as knp, useContext as CiS } from "./react-runtime/react/esm-index-production.js";
function TiS(t, e) {
  t.reason = "outside-press", t.event = e;
}
function EiS({
  children: t,
  open: e,
  onOpenChange: n,
  onOpenChangeComplete: i,
  closeOnSelect: r,
  returnFocusOnSelect: s
}) {
  const o = e === void 0 ? void 0 : e !== null,
    a = e?.x,
    l = e?.y,
    c = ynp(() => a === void 0 || l === void 0 ? void 0 : mIh({
      x: a,
      y: l
    }), [a, l]),
    u = Snp(c);
  wiS(() => {
    c !== void 0 && (u.current = c);
  }, [c]);
  const d = e === void 0 ? void 0 : c ?? u.current,
    {
      actionsRef: h,
      contextValue: p,
      handleOpenChange: f
    } = rep({
      componentName: "ContextMenu",
      controlledOpen: o,
      defaultOpen: !1,
      closeOnSelect: r,
      returnFocusOnSelect: s,
      onOpenChange: n
    }),
    g = Snp(null),
    _ = knp((T, I) => {
      const A = g.current;
      g.current = null, !T && I.reason === "imperative-action" && A !== null && TiS(I, A), f(T, I);
    }, [f]),
    {
      allowOutsidePress: b,
      close: y,
      isOpen: S
    } = p,
    k = knp(T => (T.stopPropagation(), b(T.nativeEvent) ? (S && (g.current = T.nativeEvent, y(), g.current = null), !0) : !1), [b, y, S]),
    w = ynp(() => ({
      close: y,
      positionerAnchor: d,
      onBackdropDismiss: k
    }), [y, k, d]);
  return owa(RBr.Provider, {
    value: p,
    children: owa(awa.Provider, {
      value: w,
      children: owa(feS, {
        actionsRef: h,
        loopFocus: !1,
        onOpenChange: _,
        onOpenChangeComplete: i,
        open: o,
        children: t
      })
    })
  });
}
function wnp(t) {
  const e = CiS(awa);
  if (e === null) throw new Error(`ContextMenu.${t} must be used within ContextMenu`);
  return e;
}
function IiS() {
  return wnp("useClose").close;
}
var awa,
  xiS = L({
    "context-menu-context.js"() {
      "use strict";

      E(), xhe(), QWe(), geS(), awa = kiS(null);
    }
  });
import { jsx as q$t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as h7r } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isValidElement as Cnp, Fragment as AiS } from "./react-runtime/react/esm-index-production.js";
function RiS(t) {
  return !(t.getAttribute("role") === "presentation" && t.hasAttribute("data-base-ui-inert") && t.getAttribute("data-component") !== "menu-backdrop");
}
function PiS(t) {
  return Cnp(t) && typeof t.type == "string";
}
function MiS(t) {
  const e = h7r(5),
    {
      children: n
    } = t,
    i = NiS,
    r = DiS;
  if (PiS(n)) {
    let a;
    return e[0] !== n ? (a = q$t(IBr, {
      onContextMenu: i,
      onKeyDown: r,
      render: n
    }), e[0] = n, e[1] = a) : a = e[1], a;
  }
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = q$t("div", {}), e[2] = s) : s = e[2];
  let o;
  return e[3] !== n ? (o = q$t(IBr, {
    onContextMenu: i,
    onKeyDown: r,
    render: s,
    children: n
  }), e[3] = n, e[4] = o) : o = e[4], o;
}
function DiS(t) {
  if (!(t.shiftKey && t.key === "F10" || t.key === "ContextMenu") || t.defaultPrevented) return;
  const n = t.currentTarget,
    i = n.ownerDocument.defaultView;
  if (i === null) return;
  const r = n.getBoundingClientRect();
  t.preventDefault(), n.dispatchEvent(new i.MouseEvent("contextmenu", {
    bubbles: !0,
    cancelable: !0,
    clientX: r.left + r.width / 2,
    clientY: r.top + r.height / 2
  }));
}
function NiS(t) {
  t.defaultPrevented && t.preventBaseUIHandler();
}
function LiS(t) {
  const e = h7r(4),
    {
      children: n,
      disabled: i
    } = t;
  if (i === void 0 ? !1 : i) {
    let o;
    return e[0] !== n ? (o = Cnp(n) && n.type !== AiS ? n : q$t("div", {
      children: n
    }), e[0] = n, e[1] = o) : o = e[1], o;
  }
  let s;
  return e[2] !== n ? (s = q$t(MiS, {
    children: n
  }), e[2] = n, e[3] = s) : s = e[3], s;
}
function OiS(t) {
  const e = h7r(2);
  let n;
  return e[0] !== t ? (n = q$t(EiS, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function FiS(t) {
  const e = h7r(4),
    n = wnp("Content");
  let i;
  return e[0] !== n.onBackdropDismiss || e[1] !== n.positionerAnchor || e[2] !== t ? (i = q$t(Yka, {
    ...t,
    backdropPassthroughTargetFilter: RiS,
    onBackdropDismiss: n.onBackdropDismiss,
    pointAnchor: n.positionerAnchor
  }), e[0] = n.onBackdropDismiss, e[1] = n.positionerAnchor, e[2] = t, e[3] = i) : i = e[3], i;
}
var vl,
  fvi = L({
    "context-menu.js"() {
      "use strict";

      E(), n$(), Xka(), xiS(), veS(), vl = Object.assign(OiS, {
        useClose: IiS,
        Trigger: LiS,
        Content: FiS,
        Item: mn.Item,
        LinkItem: mn.LinkItem,
        CheckboxItem: mn.CheckboxItem,
        SwitchItem: mn.SwitchItem,
        RadioGroup: mn.RadioGroup,
        RadioItem: mn.RadioItem,
        Separator: mn.Separator,
        EmptyState: mn.EmptyState,
        LoadingState: mn.LoadingState,
        Section: mn.Section,
        SubMenu: mn.SubMenu,
        SubMenuTrigger: mn.SubMenuTrigger,
        SubMenuContent: mn.SubMenuContent
      });
    }
  });
import { jsx as BiS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as UiS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as jiS, useState as $iS, useContext as Tnp } from "./react-runtime/react/esm-index-production.js";
function lwa(t) {
  const e = UiS(8),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    activeData: null,
    activeDragId: null,
    initialPosition: null
  }, e[0] = i) : i = e[0];
  const [r, s] = $iS(i);
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = (h, p, f) => {
    s(g => g.activeDragId === h ? g : {
      activeData: p,
      activeDragId: h,
      initialPosition: h !== null ? f ?? null : null
    });
  }, e[1] = o) : o = e[1];
  const a = o,
    l = r.activeDragId !== null;
  let c;
  e[2] !== r || e[3] !== l ? (c = {
    ...r,
    isDragging: l,
    setDragging: a
  }, e[2] = r, e[3] = l, e[4] = c) : c = e[4];
  const u = c;
  let d;
  return e[5] !== n || e[6] !== u ? (d = BiS(p7r.Provider, {
    value: u,
    children: n
  }), e[5] = n, e[6] = u, e[7] = d) : d = e[7], d;
}
function HiS() {
  const t = Tnp(p7r);
  if (!t) throw new Error("useGlobalDragState must be used within a GlobalDragStateProvider");
  return t;
}
function WiS() {
  return Tnp(p7r);
}
var p7r,
  m7r = L({
    "drag-context.js"() {
      "use strict";

      E(), p7r = jiS(null);
    }
  });
import { jsx as GiS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qiS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as ziS, useContext as ViS } from "./react-runtime/react/esm-index-production.js";
function f7r(t) {
  const e = qiS(3),
    {
      children: n,
      policy: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = GiS(cwa.Provider, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function KiS() {
  return ViS(cwa);
}
var cwa,
  Enp = L({
    "drag-data-transfer-policy.js"() {
      "use strict";

      E(), cwa = ziS("copy-with-plain-text");
    }
  }),
  Inp,
  xnp,
  g7r,
  uwa,
  Q3,
  c0t = L({
    "drag-transfer.js"() {
      "use strict";

      E(), Inp = Object.defineProperty, xnp = (t, e, n) => e in t ? Inp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, g7r = (t, e, n) => xnp(t, typeof e != "symbol" ? e + "" : e, n), uwa = class tln {
        constructor() {
          g7r(this, "data", null), g7r(this, "listeners", new Set());
        }
        static getInstance() {
          return tln.instance || (tln.instance = new tln()), tln.instance;
        }
        static subscribe(e) {
          return tln.getInstance().subscribeToChanges(e);
        }
        static isDragActive() {
          return tln.getInstance().hasData();
        }
        notifyListeners() {
          for (const e of this.listeners) e();
        }
        subscribeToChanges(e) {
          return this.listeners.add(e), () => {
            this.listeners.delete(e);
          };
        }
        setData(e) {
          this.data !== e && (this.data = e, this.notifyListeners());
        }
        getData() {
          return this.data;
        }
        getValidatedData(e) {
          if (!this.data) return null;
          for (const n of e) if (this.data instanceof n) {
            const i = n.schema.safeParse(this.data.payload);
            return i.success ? this.data : (process.env.NODE_ENV !== "production" && console.warn(`DragTransfer: Payload validation failed for type "${this.data.type}"`, i.error), null);
          }
          return null;
        }
        hasAnyClass(e) {
          return this.data ? e.some(n => this.data instanceof n) : !1;
        }
        clearData() {
          this.data !== null && (this.data = null, this.notifyListeners());
        }
        hasData() {
          return this.data !== null;
        }
      }, g7r(uwa, "instance", null), Q3 = uwa;
    }
  });
import { useRef as z$t, useEffect as dwa, useCallback as YiS } from "./react-runtime/react/esm-index-production.js";
function XiS() {
  return Rnp.base;
}
function Anp() {
  return _7r ?? (_7r = Object.assign(new Image(1, 1), {
    src: "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
  })), _7r;
}
function QiS(t) {
  return t?.split(/\s+/).filter(Boolean) ?? [];
}
function v7r(t, e, n) {
  for (const i of e) t.classList.toggle(i, n);
}
function ZiS() {
  if (pwa || typeof document > "u") return;
  pwa = !0, document.addEventListener("pointerdown", e => {
    if (e.button !== 0 || !(e.target instanceof Element)) {
      u0t = !1;
      return;
    }
    u0t = e.target.closest(`[${hwa}]`) !== null;
  }, {
    capture: !0
  });
  const t = () => {
    u0t = !1;
  };
  document.addEventListener("pointerup", t, {
    capture: !0
  }), document.addEventListener("pointercancel", t, {
    capture: !0
  });
}