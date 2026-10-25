var sQl = W({
    "use-droppable.js"() {
      "use strict";

      I(), N8t();
    }
  }),
  oQl,
  aQl,
  uNs,
  cQl,
  Sxn,
  dNs,
  r$f,
  kxn,
  lQl,
  uQl,
  dQl = W({
    "dot-grid-animator-constants.js"() {
      "use strict";

      I(), oQl = 250, aQl = 3, uNs = "md", cQl = "default", Sxn = 4, dNs = 1.125, r$f = dNs * 2, kxn = 1.25, lQl = {
        3: kxn * 2 + Sxn * 2,
        4: kxn * 2 + Sxn * 3
      }, uQl = {
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
      };
    }
  }),
  hQl,
  pQl,
  mQl,
  hNs,
  bFi,
  s$f = W({
    "dot-grid-animator-frames.js"() {
      "use strict";

      I(), bZl(), hQl = Object.defineProperty, pQl = (e, t, n) => t in e ? hQl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, mQl = (e, t, n) => pQl(e, typeof t != "symbol" ? t + "" : t, n), hNs = class OL {
        static getCellCount(t) {
          return OL.assertDimension(t), t * t;
        }
        static getMaxMask(t) {
          return 2 ** OL.getCellCount(t) - 1;
        }
        static normalizeMask(t, n) {
          OL.assertDimension(t), OL.assertNonNegativeInteger(n, "DotGridAnimator mask");
          const i = OL.getMaxMask(t);
          if (n > i) throw new Error(`Mask ${n} exceeds the ${t}x${t} grid range (max ${i}).`);
          return n;
        }
        static getMaskBits(t, n) {
          return OL.getMaskBitsFromNormalizedMask(t, OL.normalizeMask(t, n));
        }
        static getMaskActiveDots(t, n) {
          return OL.getMaskBits(t, n).map((i, r) => i ? r + 1 : null).filter(i => i !== null);
        }
        static indicesToMask(t, n) {
          OL.assertDimension(t);
          let i = 0;
          for (const r of n) OL.assertDotIndexInRange(t, r), i |= 1 << OL.dotIndexToBitPosition(t, r);
          return i;
        }
        static rowToMask(t, n) {
          if (OL.assertDimension(t), !Number.isInteger(n) || n < 1 || n > t) throw new Error(`Row ${n} is out of range for a ${t}x${t} grid.`);
          const i = (n - 1) * t + 1;
          return OL.indicesToMask(t, Array.from({
            length: t
          }, (r, s) => i + s));
        }
        static columnToMask(t, n) {
          if (OL.assertDimension(t), !Number.isInteger(n) || n < 1 || n > t) throw new Error(`Column ${n} is out of range for a ${t}x${t} grid.`);
          return OL.indicesToMask(t, Array.from({
            length: t
          }, (i, r) => r * t + n));
        }
        static createAnimationDefinition(t, n) {
          const i = OL.getCellCount(t),
            r = OL.normalizeFrames(t, n),
            s = r.map(o => OL.getMaskBitsFromNormalizedMask(t, o));
          return {
            animationId: OL.getAnimationId(t, r),
            dotKeyframes: Array.from({
              length: i
            }, (o, a) => OL.keyframesForDot(s.map(c => c[a]))),
            initialMask: r[0],
            normalizedFrames: r
          };
        }
        static playDotAnimations({
          root: t,
          definition: n,
          durationMs: i,
          delayMs: r
        }) {
          const s = Array.from(t.querySelectorAll("[data-dot-index]"));
          if (s.length === 0 || typeof s[0].animate != "function") return () => {};
          const o = t.ownerDocument.defaultView?.matchMedia(OL.REDUCED_MOTION_QUERY);
          let a = [];
          const c = () => {
              for (const u of a) u.cancel();
              a = [];
            },
            l = () => {
              c(), o?.matches !== !0 && (a = s.flatMap(u => {
                const h = n.dotKeyframes[Number(u.dataset.dotIndex) - 1];
                return h === void 0 ? [] : [u.animate(h, {
                  duration: i,
                  delay: r,
                  iterations: 1 / 0
                })];
              }));
            };
          return l(), o?.addEventListener("change", l), () => {
            o?.removeEventListener("change", l), c();
          };
        }
        static assertDimension(t) {
          if (t !== 3 && t !== 4) throw new Error(`Unsupported DotGridAnimator dimension: ${t}`);
        }
        static assertNonNegativeInteger(t, n) {
          if (!Number.isInteger(t) || t < 0) throw new Error(`${n} must be a non-negative integer.`);
        }
        static assertDotIndexInRange(t, n) {
          const i = OL.getCellCount(t);
          if (!Number.isInteger(n) || n < 1 || n > i) throw new Error(`Dot index ${n} is out of range for a ${t}x${t} grid.`);
        }
        static normalizeFrames(t, n) {
          return n.length === 0 ? [0] : n.map(i => OL.normalizeMask(t, i));
        }
        static getMaskBitsFromNormalizedMask(t, n) {
          return Array.from({
            length: OL.getCellCount(t)
          }, (i, r) => {
            const s = r + 1,
              o = OL.dotIndexToBitPosition(t, s);
            return (n & 1 << o) !== 0;
          });
        }
        static dotIndexToBitPosition(t, n) {
          return OL.getCellCount(t) - n;
        }
        static getAnimationId(t, n) {
          return `ui-dot-grid-${t}-${_Zl(`${t}:${n.join(",")}`)}`;
        }
        static keyframesForDot(t) {
          const n = r => r ? "1" : "var(--dot-grid-off-opacity)",
            i = t.map((r, s) => ({
              offset: s / t.length,
              opacity: n(r),
              easing: "steps(1, end)"
            }));
          return i.push({
            offset: 1,
            opacity: n(t[t.length - 1])
          }), i;
        }
      }, mQl(hNs, "REDUCED_MOTION_QUERY", "(prefers-reduced-motion: reduce)"), bFi = hNs;
    }
  });
import { jsx as pNs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gQl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as mNs, useEffect as o$f, useRef as a$f } from "./react-runtime/react/esm-index-production.js";
function c$f() {
  return fQl.base;
}
function l$f() {
  return vQl.base;
}
function u$f(e) {
  return [SG.base, d$f(e.dotIndex)];
}
function d$f(e) {
  switch (e) {
    case 1:
      return SG.dot1;
    case 2:
      return SG.dot2;
    case 3:
      return SG.dot3;
    case 4:
      return SG.dot4;
    case 5:
      return SG.dot5;
    case 6:
      return SG.dot6;
    case 7:
      return SG.dot7;
    case 8:
      return SG.dot8;
    case 9:
      return SG.dot9;
    case 10:
      return SG.dot10;
    case 11:
      return SG.dot11;
    case 12:
      return SG.dot12;
    case 13:
      return SG.dot13;
    case 14:
      return SG.dot14;
    case 15:
      return SG.dot15;
    case 16:
      return SG.dot16;
    default:
      return null;
  }
}
function h$f(e) {
  const t = gQl(3),
    [n, i] = mNs(!1);
  let r, s;
  return t[0] !== e ? (r = () => {
    if (e === null || typeof IntersectionObserver > "u") return;
    const o = new IntersectionObserver(a => {
      const c = a[a.length - 1];
      c !== void 0 && i(!c.isIntersecting);
    });
    return o.observe(e), () => {
      o.disconnect(), i(!1);
    };
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), o$f(r, s), n;
}
function p$f(e) {
  const t = gQl(65);
  let n, i, r, s, o, a, c, l, u, h, p;
  t[0] !== e ? ({
    dimension: c,
    frames: i,
    frameDurationMs: l,
    size: u,
    variant: h,
    syncAnimation: p,
    syncAnimationInstanceKey: a,
    className: n,
    style: o,
    ref: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11]);
  const g = c === void 0 ? aQl : c,
    f = l === void 0 ? oQl : l,
    v = u === void 0 ? uNs : u,
    b = h === void 0 ? cQl : h,
    y = p === void 0 ? !0 : p,
    w = FLs(),
    [E, x] = mNs(null),
    A = h$f(E),
    M = w || A,
    D = a$f(!1),
    [L, O] = mNs(0);
  let F, H;
  t[12] !== A ? (F = () => {
    D.current && !A && O(m$f), D.current = A;
  }, H = [A], t[12] = A, t[13] = F, t[14] = H) : (F = t[13], H = t[14]), cFi(F, H);
  let B;
  t[15] !== s ? (B = et => {
    x(et), typeof s == "function" ? s(et) : s != null && (s.current = et);
  }, t[15] = s, t[16] = B) : B = t[16];
  const G = B;
  let j;
  t[17] !== g || t[18] !== i ? (j = bFi.createAnimationDefinition(g, i), t[17] = g, t[18] = i, t[19] = j) : j = t[19];
  const q = j,
    z = q.normalizedFrames.length * f;
  let Y;
  t[20] !== q.initialMask || t[21] !== g ? (Y = bFi.getMaskBits(g, q.initialMask), t[20] = q.initialMask, t[21] = g, t[22] = Y) : Y = t[22];
  const Z = Y,
    X = uQl[g],
    K = lQl[g],
    Q = a !== void 0 && a.length > 0 ? `${q.animationId}:${a}` : q.animationId;
  let te;
  t[23] !== L || t[24] !== y || t[25] !== z || t[26] !== Q ? (te = {
    enabled: y,
    durationMs: z,
    syncKey: Q,
    resyncEpoch: L
  }, t[23] = L, t[24] = y, t[25] = z, t[26] = Q, t[27] = te) : te = t[27];
  const ee = OLs(te);
  let ne;
  t[28] !== ee ? (ne = ee === void 0 ? 0 : Number.parseFloat(ee), t[28] = ee, t[29] = ne) : ne = t[29];
  const oe = ne;
  let ce, le;
  t[30] !== q || t[31] !== M || t[32] !== E || t[33] !== oe || t[34] !== z ? (ce = () => {
    if (!(E === null || M)) return bFi.playDotAnimations({
      root: E,
      definition: q,
      durationMs: z,
      delayMs: oe
    });
  }, le = [E, M, q, z, oe], t[30] = q, t[31] = M, t[32] = E, t[33] = oe, t[34] = z, t[35] = ce, t[36] = le) : (ce = t[35], le = t[36]), cFi(ce, le);
  let ue;
  t[37] !== Z ? (ue = {}, Z.forEach((et, Qe) => {
    ue[`--dot-grid-dot-${Qe + 1}-initial-opacity`] = et ? "1" : "var(--dot-grid-off-opacity)";
  }), t[37] = Z, t[38] = ue) : ue = t[38];
  const de = ue,
    pe = b === "filled" ? "0.2" : "0",
    fe = _Ql[v];
  let me;
  if (t[39] !== n || t[40] !== de || t[41] !== o || t[42] !== pe || t[43] !== fe) {
    const et = {
      "--dot-grid-off-opacity": pe,
      "--dot-grid-size": fe,
      ...o,
      ...de
    };
    me = qr({
      rootClass: "ui-dot-grid-animator",
      stylexStyles: c$f(),
      className: n,
      style: et
    }), t[39] = n, t[40] = de, t[41] = o, t[42] = pe, t[43] = fe, t[44] = me;
  } else me = t[44];
  const Ce = me;
  let ye;
  t[45] === Symbol.for("react.memo_cache_sentinel") ? (ye = Pn(l$f()), t[45] = ye) : ye = t[45];
  const ke = ye,
    Re = Ce.className,
    Ne = q.animationId,
    Ke = M ? !0 : void 0,
    qe = Ce.style,
    je = ke.className,
    it = ke.style,
    Ge = `0 0 ${K} ${K}`;
  let Xe;
  if (t[46] !== g || t[47] !== X) {
    let et;
    t[49] !== g ? (et = Qe => {
      const lt = Math.floor((Qe - 1) / g),
        xe = (Qe - 1) % g,
        rt = Pn(u$f({
          dotIndex: Qe
        }));
      return pNs("circle", {
        className: rt.className,
        "data-dot-index": Qe,
        cx: kxn + xe * Sxn,
        cy: kxn + lt * Sxn,
        r: dNs,
        style: rt.style
      }, Qe);
    }, t[49] = g, t[50] = et) : et = t[50], Xe = X.map(et), t[46] = g, t[47] = X, t[48] = Xe;
  } else Xe = t[48];
  let Be;
  t[51] !== Ge || t[52] !== Xe ? (Be = pNs("svg", {
    className: je,
    style: it,
    viewBox: Ge,
    "aria-hidden": !0,
    role: "presentation",
    focusable: "false",
    children: Xe
  }), t[51] = Ge, t[52] = Xe, t[53] = Be) : Be = t[53];
  let dt;
  return t[54] !== q.animationId || t[55] !== G || t[56] !== g || t[57] !== r || t[58] !== Ce.className || t[59] !== Ce.style || t[60] !== v || t[61] !== Ke || t[62] !== Be || t[63] !== b ? (dt = pNs("span", {
    ref: G,
    className: Re,
    "data-animation-id": Ne,
    "data-dimension": g,
    "data-size": v,
    "data-variant": b,
    "data-paused": Ke,
    style: qe,
    "aria-hidden": !0,
    ...r,
    children: Be
  }), t[54] = q.animationId, t[55] = G, t[56] = g, t[57] = r, t[58] = Ce.className, t[59] = Ce.style, t[60] = v, t[61] = Ke, t[62] = Be, t[63] = b, t[64] = dt) : dt = t[64], dt;
}
function m$f(e) {
  return e + 1;
}
var fQl,
  vQl,
  SG,
  _Ql,
  g$f = W({
    "dot-grid-animator.js"() {
      "use strict";

      I(), Ac(), TZl(), EZl(), yZl(), dQl(), s$f(), yh(), fQl = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          kzqmXN: "ui-10f37ev",
          kZKoxP: "ui-1x7nq80",
          kMwMTN: "ui-15rks2t",
          ktR8K2: "ui-19w4fkz",
          $$css: !0
        }
      }, vQl = {
        base: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          $$css: !0
        }
      }, SG = {
        base: {
          kDwRjp: "ui-117rol3",
          k6sLGO: "ui-1larqbn",
          $$css: !0
        },
        dot1: {
          kSiTet: "ui-ixvtfk",
          $$css: !0
        },
        dot2: {
          kSiTet: "ui-1u5apr9",
          $$css: !0
        },
        dot3: {
          kSiTet: "ui-1y5dkuf",
          $$css: !0
        },
        dot4: {
          kSiTet: "ui-plmpwn",
          $$css: !0
        },
        dot5: {
          kSiTet: "ui-1ab71rv",
          $$css: !0
        },
        dot6: {
          kSiTet: "ui-1b9nsrr",
          $$css: !0
        },
        dot7: {
          kSiTet: "ui-8olkx4",
          $$css: !0
        },
        dot8: {
          kSiTet: "ui-p4tg5k",
          $$css: !0
        },
        dot9: {
          kSiTet: "ui-csqixm",
          $$css: !0
        },
        dot10: {
          kSiTet: "ui-jmx9i7",
          $$css: !0
        },
        dot11: {
          kSiTet: "ui-wjhs34",
          $$css: !0
        },
        dot12: {
          kSiTet: "ui-1uejbzv",
          $$css: !0
        },
        dot13: {
          kSiTet: "ui-r71e7m",
          $$css: !0
        },
        dot14: {
          kSiTet: "ui-nvvhcj",
          $$css: !0
        },
        dot15: {
          kSiTet: "ui-1x0sumi",
          $$css: !0
        },
        dot16: {
          kSiTet: "ui-1vnhw9o",
          $$css: !0
        }
      }, _Ql = {
        xs: "10px",
        sm: "12px",
        md: "14px",
        lg: "16px",
        xl: "18px"
      };
    }
  }),
  yFi,
  WQe,
  bQl,
  f$f = W({
    "dot-grid-loader-frames.js"() {
      "use strict";

      I(), yFi = 3, WQe = 4, bQl = {
        braille_4x4: {
          dimension: WQe,
          frames: [61696, 28944, 12561, 4371, 279, 31, 143, 2190, 34956, 51336, 59520, 63488]
        },
        braille_3x3: {
          dimension: yFi,
          frames: [480, 456, 201, 75, 15, 39, 294, 420]
        },
        rotate: {
          dimension: WQe,
          frames: [52224, 13056, 51, 204]
        },
        bouncer: {
          dimension: WQe,
          frames: [52224, 26112, 13056, 816, 51, 102, 204, 3264]
        },
        curve: {
          dimension: yFi,
          frames: [168, 84, 42, 273]
        },
        sine_4x4: {
          dimension: WQe,
          frames: [20129, 26265, 10072, 13260, 7076, 39270, 36178, 52275]
        },
        sine_3x3: {
          dimension: yFi,
          frames: [189, 220, 90, 78, 45, 291, 306, 433]
        },
        wave: {
          dimension: WQe,
          frames: [60544, 32456, 14316, 4990, 311, 32787, 51201]
        },
        wave2: {
          dimension: WQe,
          frames: [65224, 32748, 14334, 4991, 33079, 51219, 60545]
        },
        tetris: {
          dimension: WQe,
          frames: [7052, 6588, 2463, 2463, 2448, 153, 26265, 1785, 255, 255, 19968, 1248, 78, 4430, 4446, 4447, 4447, 4432, 52501, 3541, 477, 8669, 9181]
        }
      };
    }
  });
import { jsx as yQl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as v$f } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _$f(e) {
  return [Cyt.base, b$f(e)];
}
function b$f(e) {
  switch (e) {
    case "current":
      return Cyt.colorCurrent;
    case "primary":
      return Cyt.colorPrimary;
    case "secondary":
      return Cyt.colorSecondary;
    case "tertiary":
      return Cyt.colorTertiary;
    case "quaternary":
      return Cyt.colorQuaternary;
  }
}
function SFi(e) {
  const t = v$f(34);
  let n, i, r, s, o, a, c, l, u, h, p;
  t[0] !== e ? ({
    color: c,
    shape: l,
    variant: u,
    size: h,
    syncAnimation: p,
    syncAnimationInstanceKey: a,
    className: n,
    rootStyle: s,
    style: o,
    ref: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11]);
  const g = c === void 0 ? "current" : c,
    f = l === void 0 ? "braille_4x4" : l,
    v = u === void 0 ? "default" : u,
    b = h === void 0 ? kQl : h,
    y = p === void 0 ? !0 : p,
    w = bQl[f];
  let E;
  t[12] !== n || t[13] !== g || t[14] !== s || t[15] !== o ? (E = qr({
    rootClass: "ui-dot-grid-loader",
    stylexStyles: [_$f(g), s],
    className: n,
    style: o
  }), t[12] = n, t[13] = g, t[14] = s, t[15] = o, t[16] = E) : E = t[16];
  const x = E;
  let A;
  t[17] !== w.dimension || t[18] !== w.frames || t[19] !== b || t[20] !== y || t[21] !== a || t[22] !== v ? (A = yQl(p$f, {
    className: "ui-dot-grid-loader__grid",
    dimension: w.dimension,
    frames: w.frames,
    frameDurationMs: SQl,
    size: b,
    variant: v,
    syncAnimation: y,
    syncAnimationInstanceKey: a
  }), t[17] = w.dimension, t[18] = w.frames, t[19] = b, t[20] = y, t[21] = a, t[22] = v, t[23] = A) : A = t[23];
  let M;
  return t[24] !== x.className || t[25] !== x.style || t[26] !== g || t[27] !== i || t[28] !== r || t[29] !== f || t[30] !== b || t[31] !== A || t[32] !== v ? (M = yQl("span", {
    ref: r,
    ...i,
    className: x.className,
    "data-color": g,
    "data-size": b,
    "data-shape": f,
    "data-variant": v,
    style: x.style,
    "aria-hidden": !0,
    children: A
  }), t[24] = x.className, t[25] = x.style, t[26] = g, t[27] = i, t[28] = r, t[29] = f, t[30] = b, t[31] = A, t[32] = v, t[33] = M) : M = t[33], M;
}
var Cyt,
  SQl,
  kQl,
  gNs = W({
    "dot-grid-loader.js"() {
      "use strict";

      I(), g$f(), dQl(), f$f(), yh(), Cyt = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kUk6DE: "ui-3psx0u",
          kMwMTN: "ui-15rks2t",
          kXLuUW: "ui-xymvpz",
          ktR8K2: "ui-19w4fkz",
          $$css: !0
        },
        colorCurrent: {
          $$css: !0
        },
        colorPrimary: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        colorSecondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        colorTertiary: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        colorQuaternary: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, SQl = 175, kQl = uNs;
    }
  });
import { jsxs as kFi, jsx as x_e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as y$f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as S$f, useState as k$f, useId as w$f, useCallback as wxn } from "./react-runtime/react/esm-index-production.js";
function C$f({
  board: e,
  groupValue: t,
  label: n,
  tone: i,
  icon: r,
  cards: s,
  allCards: o = s,
  dependencyGraph: a,
  onAction: c,
  onCardActivate: l,
  onCreateTask: u,
  getCardContextMenu: h,
  getCardPresentation: p,
  getCardSelectionValue: g,
  headingTone: f = "group",
  onLinkClick: v,
  newTaskEditor: b,
  columnScrollMode: y = "contained",
  columnCount: w = 3,
  isLastColumn: E = !1
}) {
  const x = S$f(null),
    [A, M] = k$f(!1),
    D = w$f(),
    L = wxn(z => {
      if (z === null || z.payload.boardId !== e.config.id) return !1;
      const Y = e.cards[z.payload.cardId];
      return Y === void 0 ? !1 : dmf({
        board: e,
        dependencyState: a.byTaskId[Y.id],
        fromGroupValue: z.payload.fromGroupValue,
        groupValue: t
      });
    }, [e, a.byTaskId, t]),
    O = wxn((z, Y) => {
      M(L(Y));
    }, [L]),
    F = wxn(() => {
      M(!1);
    }, []),
    H = wxn((z, Y) => {
      if (M(!1), Y === null || c === void 0 || !L(Y)) return;
      const Z = e.cards[Y.payload.cardId];
      if (Z === void 0) return;
      const X = x$f(x.current, z.clientY),
        K = T$f({
          visibleCards: s,
          allCards: o,
          draggedCardId: Z.id,
          isSameGroup: Y.payload.fromGroupValue === t,
          rawIndex: X
        });
      c({
        type: "card.move",
        cardId: Z.id,
        toGroupValue: t,
        toIndex: K
      });
    }, [o, e.cards, L, s, t, c]),
    B = rQl({
      accept: NCs,
      disabled: c === void 0,
      onDragEnter: O,
      onDragOver: O,
      onDragLeave: F,
      onDrop: H
    }),
    G = wxn(z => (x.current = z, B.ref(z)), [B.ref]),
    j = e.config.view.groupOrder[0] === t,
    q = kFi("div", {
      ref: G,
      role: "list",
      "data-project-column-drop-target": "true",
      ...{
        0: {
          className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-pkkfsy ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-e8uvvx ui-1m7fhj7 ui-jbqb8w ui-yl69t7 ui-15406qy ui-g3p6pi ui-6tor67"
        },
        1: {
          className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-pkkfsy ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-e8uvvx ui-1m7fhj7 ui-15406qy ui-g3p6pi ui-6tor67 ui-1gae822"
        }
      }[!!(B.isOver && B.canDrop && A) << 0],
      children: [s.map(z => x_e("div", {
        role: "listitem",
        "data-project-card-list-item": "true",
        className: "ui-1lliihq ui-euugli",
        children: x_e(aNs, {
          board: e,
          card: z,
          contextMenu: h?.(z),
          sectionGroupValue: t,
          sectionToneKind: i,
          dependencyState: a.byTaskId[z.id],
          layout: "kanban",
          draggable: c !== void 0,
          onActivate: l,
          onLinkClick: v,
          presentation: p?.(z),
          selectionValue: g?.(z)
        })
      }, z.id)), j && u !== void 0 && b !== void 0 ? x_e("div", {
        role: "listitem",
        className: "ui-1lliihq ui-euugli",
        children: x_e(e$f, {
          groupPropertyId: e.config.view.groupBy,
          groupValue: t,
          groupLabel: n,
          activeEditor: b.activeEditor,
          onCreateTask: u,
          onNewTaskEditorOpen: b.onOpen,
          onNewTaskEditorClose: b.onClose,
          onNewTaskDraftChange: b.onDraftChange
        })
      }) : null]
    });
  return kFi("section", {
    "data-project-column-sizing": "non-shrinking",
    "data-project-column-edge": j ? "first" : E ? "last" : void 0,
    ...Pn(O8t.column, O8t.columnBasis(pmf(w)), E && O8t.trailingInset),
    "aria-labelledby": D,
    children: [kFi("header", {
      className: "ui-78zum5 ui-3zvfii ui-2lah0s ui-6s0dn4 ui-ehausa ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l",
      children: [x_e(iTn, {
        tone: i,
        rootStyle: O8t.glyph,
        "aria-hidden": !0,
        children: x_e(E$f, {
          icon: r,
          tone: i,
          instanceKey: t
        })
      }), kFi($s, {
        as: "div",
        id: D,
        role: "heading",
        "aria-level": 2,
        size: "sm",
        weight: "regular",
        className: "ui-78zum5 ui-euugli ui-1a02dak ui-1pha0wt ui-pkkfsy",
        children: [f === "group" ? x_e(iTn, {
          tone: i,
          rootStyle: O8t.title,
          children: n
        }) : x_e("span", {
          className: "ui-euugli ui-19aaqeu",
          children: n
        }), s.length > 0 ? x_e($s, {
          size: "sm",
          weight: "regular",
          numeric: !0,
          className: "ui-4b2ntj",
          children: s.length
        }) : null]
      })]
    }), y === "contained" ? x_e(n0, {
      direction: "vertical",
      scrollbarVisibility: "never",
      "data-project-column-scroll": "vertical",
      className: "ui-2lwn1j ui-12lumcd",
      children: q
    }) : q]
  });
}
function T$f({
  visibleCards: e,
  allCards: t,
  draggedCardId: n,
  isSameGroup: i,
  rawIndex: r
}) {
  const s = e.findIndex(g => g.id === n),
    o = i && s !== -1 && s < r ? r - 1 : r,
    a = e.filter(g => g.id !== n),
    c = t.filter(g => g.id !== n),
    l = Math.max(0, Math.min(o, a.length)),
    u = a[l];
  if (u !== void 0) {
    const g = c.findIndex(f => f.id === u.id);
    return g === -1 ? c.length : g;
  }
  const h = a[l - 1];
  if (h === void 0) return 0;
  const p = c.findIndex(g => g.id === h.id);
  return p === -1 ? c.length : p + 1;
}
function E$f(e) {
  const t = y$f(7),
    {
      icon: n,
      tone: i,
      instanceKey: r
    } = e;
  if (n === void 0 && i === "blue") {
    let a;
    return t[0] !== r ? (a = x_e(SFi, {
      shape: "sine_3x3",
      size: "xs",
      syncAnimationInstanceKey: r
    }), t[0] = r, t[1] = a) : a = t[1], a;
  }
  let s;
  t[2] !== n || t[3] !== i ? (s = n ?? I$f(i), t[2] = n, t[3] = i, t[4] = s) : s = t[4];
  let o;
  return t[5] !== s ? (o = x_e(ki, {
    name: s,
    size: "sm",
    "aria-hidden": !0
  }), t[5] = s, t[6] = o) : o = t[6], o;
}
function I$f(e) {
  switch (e) {
    case "green":
      return "git-pull-request";
    default:
      return "circle-dashed";
  }
}
function x$f(e, t) {
  if (e === null) return 0;
  const n = Array.from(e.querySelectorAll("[data-project-card-list-item='true']"));
  for (const [i, r] of n.entries()) {
    const s = r.getBoundingClientRect();
    if (t < s.top + s.height / 2) return i;
  }
  return n.length;
}
var O8t,
  A$f = W({
    "KanbanColumn.js"() {
      "use strict";

      I(), Ac(), hDi(), UCs(), eQl(), n$f(), sQl(), mw(), RM(), gNs(), ip(), O8t = {
        column: {
          k1xSpc: "ui-78zum5",
          kAzted: "ui-2lwn1j",
          k7Eaqz: "ui-12rczxh",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kXwgrk: "ui-dt5ytf",
          km5ZXQ: "ui-1yf7rl7",
          k5xd4v: "ui-1bhewko",
          $$css: !0
        },
        columnBasis: e => [{
          kCS8Yb: e != null ? "ui-1mz2wy7" : e,
          $$css: !0
        }, {
          "--x-flexBasis": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e)
        }],
        trailingInset: {
          km5ZXQ: "ui-16gtfvg",
          $$css: !0
        },
        glyph: {
          k1xSpc: "ui-3nfvp2",
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          $$css: !0
        },
        title: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      };
    }
  });
import { jsx as fNs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as R$f } from "./react-runtime/react/esm-compiler-runtime-production.js";
function M$f(e) {
  return t => e({
    type: "card.create",
    card: {
      id: `task-${globalThis.crypto.randomUUID()}`,
      title: t.title,
      properties: t.properties
    }
  }).accepted;
}
function D$f(e) {
  const t = R$f(46),
    {
      board: n,
      onAction: i,
      onLinkClick: r,
      newTaskEditor: s,
      dependencyGraph: o,
      visibleTaskIds: a,
      columnScrollMode: c,
      contentInset: l,
      onCardActivate: u,
      getCardContextMenu: h,
      getCardPresentation: p,
      getCardSelectionValue: g,
      headingTone: f
    } = e,
    v = c === void 0 ? "contained" : c,
    b = l === void 0 ? "none" : l,
    y = f === void 0 ? "group" : f;
  let w;
  t[0] !== n ? (w = Amf(n), t[0] = n, t[1] = w) : w = t[1];
  const x = o ?? w;
  let A;
  t[2] !== n || t[3] !== a ? (A = WCs(n, a), t[2] = n, t[3] = a, t[4] = A) : A = t[4];
  const M = A;
  let D;
  t[5] !== n ? (D = WCs(n), t[5] = n, t[6] = D) : D = t[6];
  const L = D;
  let O;
  t[7] !== i ? (O = i === void 0 ? void 0 : M$f(i), t[7] = i, t[8] = O) : O = t[8];
  const F = O,
    H = b === "document" && wFi.documentColumns;
  let B;
  t[9] !== H ? (B = [wFi.columns, H], t[9] = H, t[10] = B) : B = t[10];
  const G = b === "document" ? "--cursor-spacing-12" : void 0;
  let j;
  if (t[11] !== L || t[12] !== n || t[13] !== v || t[14] !== x || t[15] !== h || t[16] !== p || t[17] !== g || t[18] !== y || t[19] !== s || t[20] !== i || t[21] !== u || t[22] !== F || t[23] !== r || t[24] !== M) {
    let z;
    t[26] !== L || t[27] !== n || t[28] !== v || t[29] !== x || t[30] !== h || t[31] !== p || t[32] !== g || t[33] !== y || t[34] !== s || t[35] !== i || t[36] !== u || t[37] !== F || t[38] !== r || t[39] !== M.length ? (z = (Y, Z) => fNs(C$f, {
      board: n,
      groupValue: Y.groupValue,
      label: Y.label,
      tone: Y.tone,
      icon: Y.icon,
      cards: Y.cards,
      allCards: L[Z]?.cards ?? Y.cards,
      dependencyGraph: x,
      onAction: i,
      onCreateTask: F,
      onCardActivate: u,
      getCardContextMenu: h,
      getCardPresentation: p,
      getCardSelectionValue: g,
      headingTone: y,
      onLinkClick: r,
      newTaskEditor: s,
      columnScrollMode: v,
      columnCount: M.length,
      isLastColumn: Z === M.length - 1
    }, Y.groupValue), t[26] = L, t[27] = n, t[28] = v, t[29] = x, t[30] = h, t[31] = p, t[32] = g, t[33] = y, t[34] = s, t[35] = i, t[36] = u, t[37] = F, t[38] = r, t[39] = M.length, t[40] = z) : z = t[40], j = M.map(z), t[11] = L, t[12] = n, t[13] = v, t[14] = x, t[15] = h, t[16] = p, t[17] = g, t[18] = y, t[19] = s, t[20] = i, t[21] = u, t[22] = F, t[23] = r, t[24] = M, t[25] = j;
  } else j = t[25];
  let q;
  return t[41] !== b || t[42] !== G || t[43] !== j || t[44] !== B ? (q = fNs(U7f, {
    children: fNs(n0, {
      contentStyle: B,
      direction: "horizontal",
      scrollPadding: 0,
      scrollbarVisibility: "hover",
      viewportStyle: wFi.viewport,
      "data-project-surface": "kanban",
      "data-project-board-content-inset": b,
      "data-project-board-content-inset-token": G,
      className: "ui-2lwn1j ui-euugli ui-12lumcd",
      children: j
    })
  }), t[41] = b, t[42] = G, t[43] = j, t[44] = B, t[45] = q) : q = t[45], q;
}
var wFi,
  P$f = W({
    "KanbanBoard.js"() {
      "use strict";

      I(), Rmf(), GCs(), A$f(), GZl(), RM(), wFi = {
        viewport: {
          kc424l: "ui-hfbhpw",
          kphCe6: "ui-1ukjkrz",
          kC2sXz: "ui-e8dkwi",
          $$css: !0
        },
        columns: {
          kOIVth: "ui-ehausa",
          kZCmMZ: "ui-1gltl91",
          kwRFfy: "ui-469ih9",
          kzqmXN: "ui-ugqocm",
          k7Eaqz: "ui-gqtt45",
          ks0D6T: "ui-1x1rfll",
          $$css: !0
        },
        documentColumns: {
          kB7OPa: "ui-9f619",
          kwRFfy: "ui-1rkwzo6",
          kZCmMZ: "ui-18edtka",
          $$css: !0
        }
      };
    }
  });
import { jsx as mPe, jsxs as vNs, Fragment as L$f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Cxn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as N$f } from "./react-runtime/react/esm-index-production.js";
function O$f(e) {
  const t = Cxn(8),
    {
      "aria-label": n,
      children: i,
      contentInset: r,
      scrollMode: s,
      surface: o
    } = e,
    a = r === void 0 ? "default" : r,
    c = s === void 0 ? "contained" : s;
  let l;
  t[0] !== i || t[1] !== a || t[2] !== c || t[3] !== o ? (l = c === "contained" ? mPe(n0, {
    contentStyle: [F8t.sectionStack, F8t.content, a === "none" && F8t.contentFlush],
    direction: "vertical",
    rootStyle: F8t.gutter,
    scrollbarVisibility: "never",
    "data-project-content-inset": a,
    "data-project-list-gutter": !0,
    "data-project-surface": o,
    children: i
  }) : mPe("div", {
    ...{
      0: {
        className: "ui-8ky9kg ui-2imrbv ui-1qhopif ui-78zum5 ui-dt5ytf ui-uve7l6 ui-1w8q5y7 ui-1rgtt3y ui-9s6atj"
      },
      1: {
        className: "ui-8ky9kg ui-2imrbv ui-1qhopif ui-78zum5 ui-dt5ytf ui-exx8yu ui-13botnq ui-18d9i69 ui-1sudrl5"
      }
    }[(a === "none") << 0],
    "data-project-content-inset": a,
    "data-project-list-gutter": !0,
    "data-project-surface": o,
    children: i
  }), t[0] = i, t[1] = a, t[2] = c, t[3] = o, t[4] = l) : l = t[4];
  const u = l;
  let h;
  return t[5] !== n || t[6] !== u ? (h = mPe("section", {
    className: "ui-rvj5dj ui-2lwn1j ui-12lumcd ui-5o4joa ui-1mkdm3x",
    "aria-label": n,
    children: u
  }), t[5] = n, t[6] = u, t[7] = h) : h = t[7], h;
}
function F$f(e) {
  const t = Cxn(16),
    {
      children: n,
      count: i,
      title: r,
      titleTone: s,
      tone: o
    } = e,
    a = s === void 0 ? "default" : s,
    c = N$f(),
    l = a === "neutral" ? "secondary" : void 0;
  let u;
  t[0] !== r || t[1] !== o ? (u = o === void 0 ? r : mPe(iTn, {
    tone: o,
    children: r
  }), t[0] = r, t[1] = o, t[2] = u) : u = t[2];
  let h;
  t[3] !== i ? (h = i === void 0 || i === 0 ? null : vNs(L$f, {
    children: [" ", mPe($s, {
      size: "sm",
      weight: "regular",
      color: "quaternary",
      numeric: !0,
      children: i
    })]
  }), t[3] = i, t[4] = h) : h = t[4];
  let p;
  t[5] !== c || t[6] !== l || t[7] !== u || t[8] !== h ? (p = mPe("header", {
    className: "ui-78zum5 ui-3zvfii ui-6s0dn4 ui-f6zju3 ui-cnij5n",
    children: vNs($s, {
      as: "div",
      id: c,
      role: "heading",
      "aria-level": 2,
      color: l,
      size: "sm",
      weight: "regular",
      className: "ui-78zum5 ui-euugli ui-1a02dak ui-1pha0wt ui-pkkfsy",
      children: [u, h]
    })
  }), t[5] = c, t[6] = l, t[7] = u, t[8] = h, t[9] = p) : p = t[9];
  let g;
  t[10] !== n ? (g = mPe("div", {
    className: "ui-78zum5 ui-euugli ui-dt5ytf ui-5cdhqx",
    "data-project-list-rows": !0,
    children: n
  }), t[10] = n, t[11] = g) : g = t[11];
  let f;
  return t[12] !== c || t[13] !== p || t[14] !== g ? (f = vNs("section", {
    className: "ui-78zum5 ui-euugli ui-2lah0s ui-dt5ytf ui-137clkk",
    "aria-labelledby": c,
    "data-project-list-section": !0,
    children: [p, g]
  }), t[12] = c, t[13] = p, t[14] = g, t[15] = f) : f = t[15], f;
}
function B$f(e) {
  const t = Cxn(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = mPe("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-euugli ui-2lah0s",
    "data-project-list-row": !0,
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function U$f(e) {
  const t = Cxn(6);
  let n, i;
  t[0] !== e ? ({
    children: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] !== n || t[4] !== i ? (r = mPe("div", {
    "data-project-list-content-inset": !0,
    ...i,
    className: "ui-1qhopif ui-78zum5 ui-h8yej3 ui-euugli ui-9f619 ui-dt5ytf ui-t9g0qb ui-1lg90n0 ui-20eq2h ui-1h3bj18",
    children: n
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function $$f(e) {
  const t = Cxn(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = mPe($s, {
    as: "div",
    color: "tertiary",
    "data-project-list-empty": !0,
    "data-project-list-empty-presentation": "centered-padded",
    rootStyle: F8t.empty,
    size: "md",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var F8t,
  Txn,
  H$f = W({
    "ProjectList.js"() {
      "use strict";

      I(), hDi(), RM(), mw(), F8t = {
        gutter: {
          k71WvV: "ui-8ky9kg",
          keTefX: "ui-2imrbv",
          $$css: !0
        },
        sectionStack: {
          kOIVth: "ui-1qhopif",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kLKAdn: "ui-uve7l6",
          kwRFfy: "ui-1w8q5y7",
          kGO01o: "ui-1rgtt3y",
          kZCmMZ: "ui-9s6atj",
          $$css: !0
        },
        contentFlush: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-13botnq",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1sudrl5",
          $$css: !0
        },
        empty: {
          kzqmXN: "ui-h8yej3",
          k9WMMc: "ui-2b8uid",
          kLKAdn: "ui-1t8xvyj",
          kwRFfy: "ui-19bzwdx",
          kGO01o: "ui-usxwy5",
          kZCmMZ: "ui-v853mj",
          $$css: !0
        }
      }, Txn = Object.assign(O$f, {
        ContentInset: U$f,
        Empty: $$f,
        Row: B$f,
        Section: F$f
      });
    }
  });
import { jsx as wQl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as W$f } from "./react-runtime/react/esm-compiler-runtime-production.js";