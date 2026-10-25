function PSi(t) {
  const e = qsk(66);
  let n, i, r, s, o, a, l, c, u, d, h, p, f;
  e[0] !== t ? ({
    "aria-describedby": n,
    "aria-label": i,
    "aria-labelledby": r,
    getAriaValueText: s,
    inputRef: o,
    max: l,
    min: c,
    orientation: u,
    showDetents: d,
    step: h,
    thumbStyle: p,
    trackStyle: f,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13]);
  const g = l === void 0 ? 100 : l,
    _ = c === void 0 ? 0 : c,
    b = u === void 0 ? "horizontal" : u,
    y = d === void 0 ? !1 : d,
    S = h === void 0 ? 1 : h;
  let k, w, T, I, A, P, M, N, O, U, j, $, H;
  if (e[14] !== g || e[15] !== _ || e[16] !== b || e[17] !== a || e[18] !== y || e[19] !== S || e[20] !== f) {
    const Q = y ? zsk(_, g, S) : [];
    T = z4a, H = a, I = "slider", A = g, P = _, M = b, N = S, O = "ui-1n2onr6 ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-l56j7k ui-h8yej3 ui-1f16buw ui-1vatr1o ui-iqa3gj ui-1hc1fzr ui-1szrgyu", w = V4a, $ = "ui-1n2onr6 ui-78zum5 ui-6s0dn4 ui-l56j7k ui-h8yej3 ui-1f16buw ui-1vatr1o ui-iqa3gj ui-1ypdohk ui-mh7c9n ui-5ve5x3 ui-87ps6o", k = K4a, e[34] !== f ? (U = yn(X$p.root, f), e[34] = f, e[35] = U) : U = e[35];
    let X;
    e[36] !== b ? (X = ee => {
      const te = {
          "--ui-slider-detent-position": `${ee}%`
        },
        ie = {
          0: {
            className: "ui-10l6tqk ui-1vbogu3 ui-1d37o3i ui-1i4c3av ui-bhuhuz ui-byyjgo ui-47corl ui-wa60dl ui-3mvb0x ui-11lhmoz"
          },
          1: {
            className: "ui-10l6tqk ui-1vbogu3 ui-1d37o3i ui-1i4c3av ui-bhuhuz ui-byyjgo ui-47corl ui-ncemre ui-1nrll8i ui-1m9mm8y"
          }
        }[(b === "vertical") << 0];
      return hKr("span", {
        "aria-hidden": !0,
        className: ie.className,
        "data-slider-detent": !0,
        style: {
          ...ie.style,
          ...te
        }
      }, ee);
    }, e[36] = b, e[37] = X) : X = e[37], j = Q.map(X), e[14] = g, e[15] = _, e[16] = b, e[17] = a, e[18] = y, e[19] = S, e[20] = f, e[21] = k, e[22] = w, e[23] = T, e[24] = I, e[25] = A, e[26] = P, e[27] = M, e[28] = N, e[29] = O, e[30] = U, e[31] = j, e[32] = $, e[33] = H;
  } else k = e[21], w = e[22], T = e[23], I = e[24], A = e[25], P = e[26], M = e[27], N = e[28], O = e[29], U = e[30], j = e[31], $ = e[32], H = e[33];
  let W;
  e[38] !== k || e[39] !== U || e[40] !== j ? (W = hKr(k, {
    ...U,
    children: j
  }), e[38] = k, e[39] = U, e[40] = j, e[41] = W) : W = e[41];
  let z;
  e[42] !== p ? (z = yn(Q$p.root, p), e[42] = p, e[43] = z) : z = e[43];
  let K;
  e[44] !== n || e[45] !== i || e[46] !== r || e[47] !== s || e[48] !== o || e[49] !== z ? (K = hKr(Y4a, {
    "aria-describedby": n,
    "aria-label": i,
    "aria-labelledby": r,
    getAriaValueText: s,
    inputRef: o,
    ...z
  }), e[44] = n, e[45] = i, e[46] = r, e[47] = s, e[48] = o, e[49] = z, e[50] = K) : K = e[50];
  let G;
  e[51] !== w || e[52] !== W || e[53] !== K || e[54] !== $ ? (G = Gsk(w, {
    className: $,
    children: [W, K]
  }), e[51] = w, e[52] = W, e[53] = K, e[54] = $, e[55] = G) : G = e[55];
  let Y;
  return e[56] !== T || e[57] !== I || e[58] !== A || e[59] !== P || e[60] !== M || e[61] !== N || e[62] !== O || e[63] !== G || e[64] !== H ? (Y = hKr(T, {
    ...H,
    "data-component": I,
    max: A,
    min: P,
    orientation: M,
    step: N,
    className: O,
    children: G
  }), e[56] = T, e[57] = I, e[58] = A, e[59] = P, e[60] = M, e[61] = N, e[62] = O, e[63] = G, e[64] = H, e[65] = Y) : Y = e[65], Y;
}
var X$p,
  Q$p,
  Z$p = L({
    "Slider.js"() {
      "use strict";

      E(), Za(), Rsk(), Osk(), Bsk(), Wsk(), X$p = {
        root: {
          kzqmXN: "ui-h8yej3 ui-35zhcf",
          kZKoxP: "ui-1feg4er ui-iqa3gj",
          kaIpWk: "ui-1bl94mz",
          kWkggS: "ui-1m4ooaa",
          $$css: !0
        }
      }, Q$p = {
        root: {
          kB7OPa: "ui-9f619",
          kY2c9j: "ui-1vjfegm",
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-1q5geii",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kVAM5u: "ui-1tjqsyf",
          kaIpWk: "ui-1i4c3av",
          kMeerF: "ui-1k57tk5 ui-1yuyh71",
          k3XXqK: "ui-1t137rt ui-1ae5oaz",
          kjBf7l: "ui-1uczgqu ui-xf2pxw",
          kInvED: "ui-1wfwxd8 ui-12ilkhz",
          kWkggS: "ui-mak4db",
          k3aq6I: "ui-3oybdh ui-9m27dc",
          k1ekBW: "ui-11xpdln",
          kIyJzY: "ui-7pq1vu ui-sagj69",
          kAMwcw: "ui-6tor67",
          $$css: !0
        }
      };
    }
  });
import { jsx as ipe, jsxs as ATn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as X4a } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Vsk, useState as J$p, useEffect as eHp } from "./react-runtime/react/esm-index-production.js";
function tHp({
  disabled: t
}) {
  return [Z4a.base, t ? Z4a.disabled : null];
}
function nHp() {
  return dHp.base;
}
function iHp() {
  return hHp.colorPreview;
}
function rHp() {
  return pHp.base;
}
function Ksk() {
  return mHp.base;
}
function Ysk() {
  return fHp.base;
}
function Xsk() {
  return K2e.root;
}
function Qsk() {
  return K2e.field;
}
function Zsk() {
  return K2e.fieldInput;
}
function Jsk() {
  return K2e.fieldSwatchSlot;
}
function eok() {
  return K2e.fieldSwatch;
}
function tok() {
  return K2e.popover;
}
function nok() {
  return K2e.surface;
}
function iok() {
  return K2e.thumb;
}
function rok() {
  return K2e.hue;
}
function RTn(t, e, n) {
  return t < e ? e : t > n ? n : t;
}
function sok(t, e) {
  const n = e === "hex8" ? 8 : 6;
  let i = !1,
    r = "";
  for (const s of t.trim().toUpperCase()) {
    if (s === "#") {
      !i && r.length === 0 && (i = !0);
      continue;
    }
    /[0-9A-F]/.test(s) && r.length < n && (r += s);
  }
  return i ? `#${r}` : r;
}
function sHp({
  width: t,
  hue: e,
  saturation: n,
  lightness: i
}) {
  return {
    width: t,
    "--ui-color-picker-hue": String(e),
    "--ui-color-picker-sat": `${n}%`,
    "--ui-color-picker-light": `${i}%`
  };
}
function MSi(t) {
  return t === "hex6" || t === "hex8";
}
function pKr(t, e) {
  return MSi(e) ? sok(t, e) : t;
}
function oHp(t, e) {
  return MSi(e) ? SFa(t, e) : _Si(t) === e ? t.trim() : null;
}
function aHp(t, e) {
  if (MSi(e)) return SFa(t, e);
  try {
    return oHp(t, e) ?? C8p(c$(t), e);
  } catch {
    return null;
  }
}
function Q4a(t) {
  const e = X4a(51),
    {
      hue: n,
      active: i,
      saturation: r,
      lightness: s,
      width: o,
      showSwatch: a,
      onChange: l,
      onCommit: c,
      disabled: u,
      "aria-label": d,
      "aria-labelledby": h,
      className: p
    } = t,
    f = i === void 0 ? !0 : i,
    g = r === void 0 ? vHp : r,
    _ = s === void 0 ? e9a : s,
    b = o === void 0 ? J4a : o,
    y = a === void 0 ? !0 : a,
    S = u === void 0 ? !1 : u;
  let k, w, T, I, A;
  if (e[0] !== f || e[1] !== p || e[2] !== S || e[3] !== n || e[4] !== _ || e[5] !== g || e[6] !== b) {
    k = RTn(Math.round(n), mKr, fKr), T = f ? RTn(g, 0, 100) : 0, w = RTn(_, 0, 100);
    const se = sHp({
      width: b,
      hue: k,
      saturation: T,
      lightness: w
    });
    let oe;
    e[12] !== p || e[13] !== S ? (oe = yr({
      rootClass: "ui-color-picker",
      stylexStyles: tHp({
        disabled: S
      }),
      className: p
    }), e[12] = p, e[13] = S, e[14] = oe) : oe = e[14], I = oe, A = yr({
      rootClass: "ui-color-picker__slider-frame",
      stylexStyles: nHp(),
      style: se
    }), e[0] = f, e[1] = p, e[2] = S, e[3] = n, e[4] = _, e[5] = g, e[6] = b, e[7] = k, e[8] = w, e[9] = T, e[10] = I, e[11] = A;
  } else k = e[7], w = e[8], T = e[9], I = e[10], A = e[11];
  const P = A;
  let M;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (M = yn(rHp()), e[15] = M) : M = e[15];
  const N = M;
  let O;
  e[16] !== f || e[17] !== k || e[18] !== w || e[19] !== T ? (O = yr({
    rootClass: "ui-color-picker__swatch",
    stylexStyles: Ksk(),
    style: f ? {
      backgroundColor: `hsl(${k} ${T}% ${w}%)`
    } : void 0
  }), e[16] = f, e[17] = k, e[18] = w, e[19] = T, e[20] = O) : O = e[20];
  const U = O,
    j = I.className,
    $ = I.style,
    H = f || void 0,
    W = S || void 0,
    z = P.className,
    K = P.style;
  let G;
  e[21] !== k || e[22] !== c ? (G = () => {
    c?.(k);
  }, e[21] = k, e[22] = c, e[23] = G) : G = e[23];
  let Y;
  e[24] !== l ? (Y = se => {
    l(se);
  }, e[24] = l, e[25] = Y) : Y = e[25];
  let Q;
  e[26] !== c ? (Q = se => {
    c?.(se);
  }, e[26] = c, e[27] = Q) : Q = e[27];
  let X;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (X = iHp(), e[28] = X) : X = e[28];
  let ee;
  e[29] !== d || e[30] !== h || e[31] !== k || e[32] !== S || e[33] !== G || e[34] !== Y || e[35] !== Q ? (ee = ipe(PSi, {
    "aria-label": d,
    "aria-labelledby": h,
    disabled: S,
    max: fKr,
    min: mKr,
    onBlur: G,
    onValueChange: Y,
    onValueCommitted: Q,
    thumbStyle: X,
    value: k
  }), e[29] = d, e[30] = h, e[31] = k, e[32] = S, e[33] = G, e[34] = Y, e[35] = Q, e[36] = ee) : ee = e[36];
  let te;
  e[37] !== P.className || e[38] !== P.style || e[39] !== ee ? (te = ipe("div", {
    className: z,
    style: K,
    children: ee
  }), e[37] = P.className, e[38] = P.style, e[39] = ee, e[40] = te) : te = e[40];
  let ie;
  e[41] !== y || e[42] !== U ? (ie = y && ipe("div", {
    className: N.className,
    style: N.style,
    children: ipe("div", {
      className: U.className,
      style: U.style
    })
  }), e[41] = y, e[42] = U, e[43] = ie) : ie = e[43];
  let re;
  return e[44] !== I.className || e[45] !== I.style || e[46] !== H || e[47] !== W || e[48] !== te || e[49] !== ie ? (re = ATn("div", {
    className: j,
    style: $,
    "data-active": H,
    "data-disabled": W,
    children: [te, ie]
  }), e[44] = I.className, e[45] = I.style, e[46] = H, e[47] = W, e[48] = te, e[49] = ie, e[50] = re) : re = e[50], re;
}
function lHp(t) {
  const e = X4a(43),
    {
      intensity: n,
      hue: i,
      lightness: r,
      width: s,
      showPercentage: o,
      onChange: a,
      onCommit: l,
      disabled: c,
      "aria-label": u,
      "aria-labelledby": d,
      className: h
    } = t,
    p = i === void 0 ? gHp : i,
    f = r === void 0 ? e9a : r,
    g = s === void 0 ? J4a : s,
    _ = o === void 0 ? !0 : o,
    b = c === void 0 ? !1 : c;
  let y, S, k;
  if (e[0] !== h || e[1] !== b || e[2] !== p || e[3] !== n || e[4] !== f || e[5] !== g) {
    y = RTn(Math.round(n), t9a, n9a);
    const X = sHp({
      width: g,
      hue: RTn(Math.round(p), mKr, fKr),
      saturation: y,
      lightness: RTn(f, 0, 100)
    });
    let ee;
    e[9] !== h || e[10] !== b ? (ee = yr({
      rootClass: "ui-color-picker",
      stylexStyles: tHp({
        disabled: b
      }),
      className: h
    }), e[9] = h, e[10] = b, e[11] = ee) : ee = e[11], S = ee, k = yr({
      rootClass: "ui-color-picker__slider-frame",
      stylexStyles: nHp(),
      style: X
    }), e[0] = h, e[1] = b, e[2] = p, e[3] = n, e[4] = f, e[5] = g, e[6] = y, e[7] = S, e[8] = k;
  } else y = e[6], S = e[7], k = e[8];
  const w = k;
  let T;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (T = yn(rHp()), e[12] = T) : T = e[12];
  const I = T;
  let A;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (A = yn(Ysk()), e[13] = A) : A = e[13];
  const P = A,
    M = S.className,
    N = S.style,
    O = b || void 0,
    U = w.className,
    j = w.style;
  let $;
  e[14] !== y || e[15] !== l ? ($ = () => {
    l?.(y);
  }, e[14] = y, e[15] = l, e[16] = $) : $ = e[16];
  let H;
  e[17] !== a ? (H = X => {
    a(X);
  }, e[17] = a, e[18] = H) : H = e[18];
  let W;
  e[19] !== l ? (W = X => {
    l?.(X);
  }, e[19] = l, e[20] = W) : W = e[20];
  let z;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (z = iHp(), e[21] = z) : z = e[21];
  let K;
  e[22] !== u || e[23] !== d || e[24] !== y || e[25] !== b || e[26] !== $ || e[27] !== H || e[28] !== W ? (K = ipe(PSi, {
    "aria-label": u,
    "aria-labelledby": d,
    disabled: b,
    max: n9a,
    min: t9a,
    onBlur: $,
    onValueChange: H,
    onValueCommitted: W,
    thumbStyle: z,
    value: y
  }), e[22] = u, e[23] = d, e[24] = y, e[25] = b, e[26] = $, e[27] = H, e[28] = W, e[29] = K) : K = e[29];
  let G;
  e[30] !== w.className || e[31] !== w.style || e[32] !== K ? (G = ipe("div", {
    className: U,
    style: j,
    children: K
  }), e[30] = w.className, e[31] = w.style, e[32] = K, e[33] = G) : G = e[33];
  let Y;
  e[34] !== y || e[35] !== _ ? (Y = _ && ipe("div", {
    className: I.className,
    style: I.style,
    children: ATn("div", {
      className: P.className,
      style: P.style,
      children: [y, "%"]
    })
  }), e[34] = y, e[35] = _, e[36] = Y) : Y = e[36];
  let Q;
  return e[37] !== S.className || e[38] !== S.style || e[39] !== O || e[40] !== G || e[41] !== Y ? (Q = ATn("div", {
    className: M,
    style: N,
    "data-disabled": O,
    children: [G, Y]
  }), e[37] = S.className, e[38] = S.style, e[39] = O, e[40] = G, e[41] = Y, e[42] = Q) : Q = e[42], Q;
}
function cHp(t) {
  const e = X4a(135),
    {
      value: n,
      format: i,
      size: r,
      variant: s,
      inputGroupRootStyle: o,
      rootStyle: a,
      placeholder: l,
      onChange: c,
      disabled: u,
      className: d,
      "aria-label": h,
      "aria-labelledby": p
    } = t,
    f = r === void 0 ? "md" : r,
    g = u === void 0 ? !1 : u,
    _ = Vsk(null),
    [b, y] = J$p(!1),
    [S, k] = J$p(n);
  let w;
  e[0] !== i || e[1] !== n ? (w = n ? MSi(i) ? gSi(n) : c$(n) : uHp, e[0] = i, e[1] = n, e[2] = w) : w = e[2];
  const T = w;
  let I;
  e[3] !== T ? (I = E8p(T), e[3] = T, e[4] = I) : I = e[4];
  const A = I;
  let P;
  e[5] !== A.h ? (P = Math.round(A.h), e[5] = A.h, e[6] = P) : P = e[6];
  const M = `${P}`;
  let N;
  e[7] !== M ? (N = {
    "--ui-color-picker-pad-input-hue": M
  }, e[7] = M, e[8] = N) : N = e[8];
  const O = N;
  let U;
  e[9] !== d ? (U = yr({
    rootClass: "ui-color-picker-pad-input",
    stylexStyles: Xsk(),
    className: d
  }), e[9] = d, e[10] = U) : U = e[10];
  const j = U;
  let $;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? ($ = yn(Jsk()), e[11] = $) : $ = e[11];
  const H = $;
  let W;
  e[12] !== i || e[13] !== T || e[14] !== n ? (W = yr({
    rootClass: "ui-color-picker-pad-input__field-swatch",
    stylexStyles: [eok(), !n && K2e.fieldSwatchNone],
    style: n ? {
      backgroundColor: i === "hex6" ? _Fe(T) : gTn(T)
    } : void 0
  }), e[12] = i, e[13] = T, e[14] = n, e[15] = W) : W = e[15];
  const z = W;
  let K;
  e[16] !== O ? (K = yr({
    rootClass: "ui-color-picker-pad-input__surface",
    stylexStyles: nok(),
    style: O
  }), e[16] = O, e[17] = K) : K = e[17];
  const G = K;
  let Y;
  e[18] !== A.s || e[19] !== A.v || e[20] !== T ? (Y = yr({
    rootClass: "ui-color-picker-pad-input__thumb",
    stylexStyles: iok(),
    style: {
      left: `${A.s * 100}%`,
      top: `${(1 - A.v) * 100}%`,
      backgroundColor: _Fe(T)
    }
  }), e[18] = A.s, e[19] = A.v, e[20] = T, e[21] = Y) : Y = e[21];
  const Q = Y;
  let X;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (X = yn(rok()), e[22] = X) : X = e[22];
  const ee = X;
  let te, ie;
  e[23] !== i || e[24] !== n ? (te = () => {
    k(pKr(n, i));
  }, ie = [n, i], e[23] = i, e[24] = n, e[25] = te, e[26] = ie) : (te = e[25], ie = e[26]), eHp(te, ie);
  let re, se;
  e[27] !== g ? (re = () => {
    g && y(!1);
  }, se = [g], e[27] = g, e[28] = re, e[29] = se) : (re = e[28], se = e[29]), eHp(re, se);
  let oe;
  e[30] !== i || e[31] !== c || e[32] !== n ? (oe = It => {
    if (It === null) {
      k(pKr(n, i));
      return;
    }
    k(It), It !== n && c(It);
  }, e[30] = i, e[31] = c, e[32] = n, e[33] = oe) : oe = e[33];
  const le = oe;
  let ce;
  e[34] !== le || e[35] !== i ? (ce = It => le(C8p(It, i)), e[34] = le, e[35] = i, e[36] = ce) : ce = e[36];
  const ae = ce;
  let de;
  e[37] !== ae || e[38] !== T.a ? (de = (It, Et, Tt) => {
    ae(I8p({
      h: It,
      s: Et,
      v: Tt
    }, T.a));
  }, e[37] = ae, e[38] = T.a, e[39] = de) : de = e[39];
  const ue = de;
  let pe;
  e[40] !== ue || e[41] !== A.h ? (pe = (It, Et) => {
    const Tt = _.current;
    if (!Tt) return;
    const Gt = Tt.getBoundingClientRect();
    if (Gt.width === 0 || Gt.height === 0) return;
    const jt = Math.min(1, Math.max(0, (It - Gt.left) / Gt.width)),
      Ft = Math.min(1, Math.max(0, 1 - (Et - Gt.top) / Gt.height));
    ue(A.h, jt, Ft);
  }, e[40] = ue, e[41] = A.h, e[42] = pe) : pe = e[42];
  const me = pe;
  let fe;
  e[43] !== g || e[44] !== me ? (fe = It => {
    g || (It.preventDefault(), It.currentTarget.setPointerCapture(It.pointerId), me(It.clientX, It.clientY));
  }, e[43] = g, e[44] = me, e[45] = fe) : fe = e[45];
  const be = fe;
  let ge;
  e[46] !== g || e[47] !== me ? (ge = It => {
    g || (It.buttons & 1) === 0 && !It.currentTarget.hasPointerCapture(It.pointerId) || me(It.clientX, It.clientY);
  }, e[46] = g, e[47] = me, e[48] = ge) : ge = e[48];
  const _e = ge,
    Ee = ook;
  let ye;
  e[49] !== i || e[50] !== n ? (ye = pKr(n, i), e[49] = i, e[50] = n, e[51] = ye) : ye = e[51];
  const Te = S !== ye,
    Ce = j.className,
    De = j.style,
    Re = g || void 0;
  let Me;
  e[52] === Symbol.for("react.memo_cache_sentinel") ? (Me = Qsk(), e[52] = Me) : Me = e[52];
  let Fe;
  e[53] !== o ? (Fe = [Me, o], e[53] = o, e[54] = Fe) : Fe = e[54];
  let we;
  e[55] !== z.className || e[56] !== z.style ? (we = ipe(Fu.Span, {
    className: H.className,
    children: ipe("span", {
      "aria-hidden": "true",
      className: z.className,
      style: z.style
    })
  }), e[55] = z.className, e[56] = z.style, e[57] = we) : we = e[57];
  let $e;
  e[58] !== le || e[59] !== S || e[60] !== i || e[61] !== Te ? ($e = () => {
    Te && le(aHp(S, i));
  }, e[58] = le, e[59] = S, e[60] = i, e[61] = Te, e[62] = $e) : $e = e[62];
  let Le;
  e[63] !== i || e[64] !== c ? (Le = It => {
    const Et = pKr(It.target.value, i);
    k(Et);
    const Tt = oHp(Et, i);
    Tt !== null && c(Tt);
  }, e[63] = i, e[64] = c, e[65] = Le) : Le = e[65];
  let qe;
  e[66] !== le || e[67] !== S || e[68] !== i || e[69] !== Te ? (qe = It => {
    It.key === "Enter" && (It.preventDefault(), Te && le(aHp(S, i)));
  }, e[66] = le, e[67] = S, e[68] = i, e[69] = Te, e[70] = qe) : qe = e[70];
  let Ue;
  e[71] === Symbol.for("react.memo_cache_sentinel") ? (Ue = Zsk(), e[71] = Ue) : Ue = e[71];
  let Pe;
  e[72] !== i ? (Pe = !MSi(i) && K2e.fieldInputAsTyped, e[72] = i, e[73] = Pe) : Pe = e[73];
  let Oe;
  e[74] !== a || e[75] !== Pe ? (Oe = [Ue, Pe, a], e[74] = a, e[75] = Pe, e[76] = Oe) : Oe = e[76];
  let Je;
  e[77] !== h || e[78] !== p || e[79] !== g || e[80] !== S || e[81] !== l || e[82] !== $e || e[83] !== Le || e[84] !== qe || e[85] !== Oe ? (Je = ipe(Fu.Input, {
    "aria-label": h,
    "aria-labelledby": p,
    disabled: g,
    onBlur: $e,
    onChange: Le,
    onKeyDown: qe,
    placeholder: l,
    rootStyle: Oe,
    spellCheck: !1,
    value: S
  }), e[77] = h, e[78] = p, e[79] = g, e[80] = S, e[81] = l, e[82] = $e, e[83] = Le, e[84] = qe, e[85] = Oe, e[86] = Je) : Je = e[86];
  let it;
  e[87] !== g || e[88] !== f || e[89] !== Fe || e[90] !== we || e[91] !== Je || e[92] !== s ? (it = ATn(Fu.Root, {
    disabled: g,
    rootStyle: Fe,
    size: f,
    variant: s,
    children: [we, Je]
  }), e[87] = g, e[88] = f, e[89] = Fe, e[90] = we, e[91] = Je, e[92] = s, e[93] = it) : it = e[93];
  let rt;
  e[94] !== j.className || e[95] !== j.style || e[96] !== Re || e[97] !== it ? (rt = ipe("div", {
    className: Ce,
    style: De,
    "data-disabled": Re,
    role: "group",
    tabIndex: -1,
    children: it
  }), e[94] = j.className, e[95] = j.style, e[96] = Re, e[97] = it, e[98] = rt) : rt = e[98];
  const Ke = rt;
  let nt;
  e[99] !== g ? (nt = It => {
    g || y(It);
  }, e[99] = g, e[100] = nt) : nt = e[100];
  const ze = b && !g;
  let ct;
  e[101] !== g || e[102] !== Ke ? (ct = g ? Ke : ipe(fR.Trigger, {
    nativeButton: !1,
    render: Ke
  }), e[101] = g, e[102] = Ke, e[103] = ct) : ct = e[103];
  let ht;
  e[104] === Symbol.for("react.memo_cache_sentinel") ? (ht = tok(), e[104] = ht) : ht = e[104];
  let xe;
  e[105] !== Q.className || e[106] !== Q.style ? (xe = ipe("div", {
    className: Q.className,
    style: Q.style
  }), e[105] = Q.className, e[106] = Q.style, e[107] = xe) : xe = e[107];
  let lt;
  e[108] !== be || e[109] !== _e || e[110] !== G.className || e[111] !== G.style || e[112] !== xe ? (lt = ipe("div", {
    ref: _,
    "aria-hidden": "true",
    className: G.className,
    style: G.style,
    onPointerDown: be,
    onPointerMove: _e,
    onPointerUp: Ee,
    children: xe
  }), e[108] = be, e[109] = _e, e[110] = G.className, e[111] = G.style, e[112] = xe, e[113] = lt) : lt = e[113];
  const He = h ? `${h} hue` : void 0,
    Ne = h ? void 0 : p;
  let tt, ot;
  e[114] !== ue || e[115] !== A.s || e[116] !== A.v ? (tt = It => {
    ue(It, A.s, A.v);
  }, ot = It => {
    ue(It, A.s, A.v);
  }, e[114] = ue, e[115] = A.s, e[116] = A.v, e[117] = tt, e[118] = ot) : (tt = e[117], ot = e[118]);
  const gt = A.s * 100;
  let pt;
  e[119] !== g || e[120] !== A.h || e[121] !== He || e[122] !== Ne || e[123] !== tt || e[124] !== ot || e[125] !== gt ? (pt = ipe(Q4a, {
    "aria-label": He,
    "aria-labelledby": Ne,
    className: ee.className,
    disabled: g,
    hue: A.h,
    onChange: tt,
    onCommit: ot,
    saturation: gt,
    showSwatch: !1,
    width: "100%"
  }), e[119] = g, e[120] = A.h, e[121] = He, e[122] = Ne, e[123] = tt, e[124] = ot, e[125] = gt, e[126] = pt) : pt = e[126];
  let mt;
  e[127] !== lt || e[128] !== pt ? (mt = ATn(fR.Popup, {
    initialFocus: !1,
    offset: 6,
    placement: "bottom-start",
    surfaceStyle: ht,
    children: [lt, pt]
  }), e[127] = lt, e[128] = pt, e[129] = mt) : mt = e[129];
  let bt;
  return e[130] !== nt || e[131] !== ze || e[132] !== ct || e[133] !== mt ? (bt = ATn(fR.Root, {
    onOpenChange: nt,
    open: ze,
    children: [ct, mt]
  }), e[130] = nt, e[131] = ze, e[132] = ct, e[133] = mt, e[134] = bt) : bt = e[134], bt;
}
function ook(t) {
  t.currentTarget.hasPointerCapture(t.pointerId) && t.currentTarget.releasePointerCapture(t.pointerId);
}
var uHp,
  Z4a,
  dHp,
  hHp,
  pHp,
  mHp,
  fHp,
  K2e,
  J4a,
  gHp,
  vHp,
  e9a,
  mKr,
  fKr,
  t9a,
  n9a,
  PTn,
  aok = L({
    "color-picker.js"() {
      "use strict";

      E(), Za(), _Tn(), Zu(), Z$p(), Uhe(), X0n(), uHp = {
        r: 0,
        g: 0,
        b: 0,
        a: 1
      }, Z4a = {
        base: {
          "--ui-color-picker-slider-flex": "ui-1hx5sy7",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        disabled: {
          kSiTet: "ui-byyjgo",
          $$css: !0
        }
      }, dHp = {
        base: {
          kUk6DE: "ui-1qew1e9",
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kZKoxP: "ui-1vatr1o",
          $$css: !0
        }
      }, hHp = {
        colorPreview: {
          kWkggS: "ui-1curuvt",
          $$css: !0
        }
      }, pHp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1sbws7j",
          $$css: !0
        }
      }, mHp = {
        base: {
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kaIpWk: "ui-1i4c3av",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kWkggS: "ui-1m4ooaa",
          $$css: !0
        }
      }, fHp = {
        base: {
          kzqmXN: "ui-h8yej3",
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-o5v014",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        }
      }, K2e = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        field: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        fieldInput: {
          kcqcaj: "ui-ss6m8b",
          kP9fke: "ui-tvhhri",
          $$css: !0
        },
        fieldInputAsTyped: {
          kP9fke: "ui-6mezaz",
          $$css: !0
        },
        fieldSwatchSlot: {
          kpe85a: "ui-14ndyrl",
          $$css: !0
        },
        fieldSwatch: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-2s4hoy",
          kZKoxP: "ui-px1j5t",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-2kampu",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-hnkhp4",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1jfuf7k",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1l09f48",
          kaIpWk: "ui-1bl94mz",
          kWkggS: "ui-1m4ooaa",
          $$css: !0
        },
        fieldSwatchNone: {
          kWkggS: "ui-f1vpex",
          kKwaWg: "ui-18285hq",
          $$css: !0
        },
        popover: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-rdac2d",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          kLKAdn: "ui-uve7l6",
          kwRFfy: "ui-19bzwdx",
          kGO01o: "ui-1rgtt3y",
          kZCmMZ: "ui-v853mj",
          kWkggS: "ui-f1vpex",
          kaIpWk: "ui-1043rbw",
          kGVxlE: "ui-15jha3u",
          kI3sdo: "ui-1a2a7pz",
          $$css: !0
        },
        surface: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-ifov73",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kaIpWk: "ui-1e1y6u3",
          kWkggS: "ui-7q1c2r",
          kKwaWg: "ui-1b8d4w5",
          kkrTdU: "ui-sid9ct",
          $$css: !0
        },
        thumb: {
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          kEafiO: "ui-amhcws",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1xk0o13",
          kWqL5O: "ui-yy74w7",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-19wp8nt",
          kt9PQ7: "ui-lxy82",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-139nuhn",
          kZ1KPB: "ui-19sr0n1",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-10o5h3t",
          kaIpWk: "ui-1i4c3av",
          kGVxlE: "ui-13wb4mo",
          kfzvcC: "ui-47corl",
          k3aq6I: "ui-11lhmoz",
          $$css: !0
        },
        hue: {
          "--ui-color-picker-slider-flex": "ui-11w2pq1",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-493x5y",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-43mhey",
          $$css: !0
        }
      }, J4a = "120px", gHp = 210, vHp = 60, e9a = 50, mKr = 0, fKr = 360, t9a = 0, n9a = 100, PTn = {
        Hue: Q4a,
        Intensity: lHp,
        PadInput: cHp
      };
    }
  });
function i9a(t) {
  return typeof t == "number" && Object.is(t, -0) ? _Hp : t;
}
function lok(t) {
  if (!t.some(n => n.group !== void 0)) return null;
  const e = new Map();
  for (const n of t) {
    const i = n.group ?? null,
      r = e.get(i);
    r ? (i !== null && r.label === i && n.groupLabel !== void 0 && (r.label = n.groupLabel), r.options.push(n)) : e.set(i, {
      key: i,
      label: i === null ? null : n.groupLabel ?? i,
      options: [n]
    });
  }
  return Array.from(e.values());
}
function cok(t) {
  const e = [],
    n = new Set();
  for (const i of t) {
    const r = i9a(i.value);
    n.has(r) || (n.add(r), e.push(i));
  }
  return e.length === t.length ? t : e;
}
function r9a({
  value: t,
  explicitKey: e
}) {
  if (e !== void 0) return `key:${typeof e}:${String(e)}`;
  if (typeof t == "string" || typeof t == "number" || typeof t == "bigint" || typeof t == "boolean") {
    const n = typeof t == "number" && Object.is(t, -0) ? "-0" : String(t);
    return `value:${typeof t}:${n}`;
  }
  throw new Error("Combobox options with nonprimitive values require a key");
}
function uok(t) {
  const e = new Map();
  for (const n of t) {
    const i = i9a(n.value);
    e.has(i) || e.set(i, n);
  }
  return n => e.get(i9a(n));
}
var _Hp,
  bHp = L({
    "Combobox.options.js"() {
      "use strict";

      E(), _Hp = Symbol("negative zero");
    }
  });
import { jsx as rpe, jsxs as gKr, Fragment as dok } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vKr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as hok } from "./react-runtime/react/esm-index-production.js";
function s9a(t) {
  const e = vKr(33),
    {
      option: n
    } = t,
    i = n.description !== void 0,
    r = hok(),
    s = `${r}-label`,
    o = `${r}-description`;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = yn(Kca), e[0] = a) : a = e[0];
  const l = a;
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    style: l.style
  }, e[1] = c) : c = e[1];
  const u = Lxp(c);
  let d;
  e[2] !== i || e[3] !== n.leading ? (d = n.leading != null ? rpe("span", {
    ...yn(hjt, Zca, i && pjt),
    children: n.leading
  }) : null, e[2] = i, e[3] = n.leading, e[4] = d) : d = e[4];
  let h;
  e[5] !== i ? (h = yn(Yca, i && Xca), e[5] = i, e[6] = h) : h = e[6];
  let p;
  e[7] !== s || e[8] !== n.label ? (p = rpe("span", {
    id: s,
    className: "ui-1lliihq ui-193iq5w ui-b3r6kr ui-lyipyv ui-uxw1ft",
    children: n.label
  }), e[7] = s, e[8] = n.label, e[9] = p) : p = e[9];
  let f;
  e[10] !== o || e[11] !== i || e[12] !== n.description ? (f = i ? rpe("span", {
    id: o,
    ...yn(Qca, j8.root),
    children: n.description
  }) : null, e[10] = o, e[11] = i, e[12] = n.description, e[13] = f) : f = e[13];
  let g;
  e[14] !== h || e[15] !== p || e[16] !== f ? (g = gKr("span", {
    ...h,
    children: [p, f]
  }), e[14] = h, e[15] = p, e[16] = f, e[17] = g) : g = e[17];
  let _;
  e[18] !== i || e[19] !== n.trailing ? (_ = n.trailing != null ? gKr("span", {
    "data-component": "combobox-item-end",
    ...yn(hjt, ipi, Jca, i && pjt),
    children: [n.trailing, rpe(dCn, {
      "data-component": "combobox-item-indicator",
      children: rpe($t, {
        color: "primary",
        name: "check",
        "aria-hidden": !0
      })
    })]
  }) : rpe(dCn, {
    "data-component": "combobox-item-indicator",
    ...yn(hjt, ipi, i && pjt),
    children: rpe($t, {
      color: "primary",
      name: "check",
      "aria-hidden": !0
    })
  }), e[18] = i, e[19] = n.trailing, e[20] = _) : _ = e[20];
  let b;
  e[21] !== d || e[22] !== g || e[23] !== _ ? (b = gKr(dok, {
    children: [d, g, _]
  }), e[21] = d, e[22] = g, e[23] = _, e[24] = b) : b = e[24];
  const y = b,
    S = i ? s : void 0,
    k = i ? o : void 0,
    w = i || void 0;
  let T;
  return e[25] !== n.disabled || e[26] !== n.value || e[27] !== y || e[28] !== S || e[29] !== k || e[30] !== w || e[31] !== u ? (T = rpe(mGr, {
    ...u,
    "aria-labelledby": S,
    "aria-describedby": k,
    "data-component": "combobox-item",
    "data-has-description": w,
    disabled: n.disabled,
    value: n.value,
    className: l.className,
    children: y
  }), e[25] = n.disabled, e[26] = n.value, e[27] = y, e[28] = S, e[29] = k, e[30] = w, e[31] = u, e[32] = T) : T = e[32], T;
}
function pok(t) {
  const e = vKr(5),
    {
      findOption: n
    } = t,
    i = jWt();
  let r;
  if (e[0] !== i || e[1] !== n) {
    let s;
    e[3] !== n ? (s = o => {
      const a = n(o);
      return a ? rpe(s9a, {
        option: a
      }, r9a({
        value: o,
        explicitKey: a.key
      })) : null;
    }, e[3] = n, e[4] = s) : s = e[4], r = i.map(s), e[0] = i, e[1] = n, e[2] = r;
  } else r = e[2];
  return r;
}
function mok(t) {
  const e = vKr(14),
    {
      estimateSize: n,
      findOption: i,
      virtualizerRef: r
    } = t,
    s = jWt();
  let o;
  e[0] !== n || e[1] !== i ? (o = (g, _) => {
    const b = i(g);
    return typeof n == "number" ? n : b === void 0 ? mCn : n?.(b, _) ?? mCn;
  }, e[0] = n, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== i ? (l = g => {
    const _ = i(g);
    return r9a({
      value: g,
      explicitKey: _?.key
    });
  }, e[3] = i, e[4] = l) : l = e[4];
  const c = l;
  let u;
  e[5] !== i ? (u = g => {
    const _ = i(g);
    return _ ? rpe(s9a, {
      option: _
    }) : null;
  }, e[5] = i, e[6] = u) : u = e[6];
  const d = u;
  let h;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = yn(PLr), e[7] = h) : h = e[7];
  const p = h;
  let f;
  return e[8] !== a || e[9] !== s || e[10] !== c || e[11] !== d || e[12] !== r ? (f = rpe(Fxp, {
    contentClassName: p.className,
    contentStyle: p.style,
    estimateSize: a,
    getItemKey: c,
    items: s,
    virtualizerRef: r,
    children: d
  }), e[8] = a, e[9] = s, e[10] = c, e[11] = d, e[12] = r, e[13] = f) : f = e[13], f;
}
function fok(t) {
  const e = vKr(5),
    {
      findOption: n
    } = t,
    i = jWt();
  let r;
  if (e[0] !== n || e[1] !== i) {
    let s;
    e[3] !== n ? (s = (o, a) => gKr(UWt, {
      items: o.items,
      ...(o.ungrouped ? {
        role: "presentation"
      } : {}),
      className: "ui-78zum5 ui-dt5ytf ui-ihas45",
      children: [a > 0 ? rpe("div", {
        "aria-hidden": "true",
        "data-component": "combobox-group-divider",
        className: "ui-9f619 ui-kh2ocl ui-2lah0s ui-jm9jq1 ui-4zw9a1 ui-1m4ooaa ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1sy0etr ui-1b16gh4 ui-1mdx765 ui-1oqmpjk ui-8kmwxx ui-1vez39j ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-47corl"
      }) : null, o.ungrouped ? null : rpe(lyi, {
        ...yn(yHp.groupLabel, j8.root),
        children: o.label
      }), rpe(uCn, {
        children: l => {
          const c = n(l);
          return c ? rpe(s9a, {
            option: c
          }, r9a({
            value: l,
            explicitKey: c.key
          })) : null;
        }
      })]
    }, o.key), e[3] = n, e[4] = s) : s = e[4], r = i.map(s), e[0] = n, e[1] = i, e[2] = r;
  } else r = e[2];
  return r;
}
var yHp,
  gok = L({
    "ComboboxOptionList.js"() {
      "use strict";

      E(), Za(), eua(), $8(), uyi(), bHp(), yxp(), xd(), bxp(), kxp(), H3a(), W3a(), B3a(), yHp = {
        groupLabel: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-xhr3t",
          kAzted: "ui-pwgvza",
          kLKAdn: "ui-p90ga9",
          kpe85a: "ui-1ccxv1t",
          kGO01o: "ui-1ep5yuf",
          kE3dHu: "ui-eomcf8",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      };
    }
  });
import { jsx as rJ, jsxs as _Kr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as o9a, useRef as SHp, useMemo as bKr, useCallback as DSi } from "./react-runtime/react/esm-index-production.js";
function vok(t) {
  return t.reason === "input-change" || t.reason === "list-navigation" || "key" in t.event;
}