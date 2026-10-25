function _2e(t) {
  const {
      accept: e,
      disabled: n = !1,
      acceptData: i,
      acceptNativeTypes: r,
      onDragEnter: s,
      onDragOver: o,
      onDragLeave: a,
      onDrop: l
    } = t,
    c = Frt(null),
    u = Frt(null),
    d = Frt(0),
    h = Frt(null),
    [p, f] = Fnp(!1),
    [g, _] = Fnp(!1),
    b = Frt(p);
  b.current = p;
  const y = gwa(() => {
      d.current = 0, f(!1), _(!1);
    }, []),
    S = gwa(() => {
      h.current !== null && (cancelAnimationFrame(h.current), h.current = null);
    }, []);
  Bnp(() => {
    if (!p) return;
    const P = u.current?.ownerDocument ?? document,
      M = () => {
        S(), y();
      };
    return P.addEventListener("mousemove", M, !0), () => {
      P.removeEventListener("mousemove", M, !0);
    };
  }, [p, S, y]);
  const k = Frt({
    onDragEnter: s,
    onDragOver: o,
    onDragLeave: a,
    onDrop: l
  });
  k.current = {
    onDragEnter: s,
    onDragOver: o,
    onDragLeave: a,
    onDrop: l
  };
  const w = Frt(r);
  w.current = r;
  const T = Frt(Array.isArray(e) ? e : [e]);
  T.current = Array.isArray(e) ? e : [e];
  const I = Frt(i);
  I.current = i;
  const A = gwa(P => {
    if (u.current = P, c.current && (c.current(), c.current = null), d.current = 0, P !== null && (f(!1), _(!1)), !P || n) return;
    const M = Q3.getInstance(),
      N = () => {
        if (n) return null;
        const Y = M.getValidatedData(T.current);
        return Y && (I.current?.(Y) ?? !0) ? Y : null;
      },
      O = Y => {
        if (d.current++, d.current === 1) {
          f(!0);
          const Q = N();
          _(Q !== null || !n && vwa(Y, w.current)), k.current.onDragEnter?.(Y, Q);
        }
      },
      U = Y => {
        d.current = Math.max(0, d.current - 1), d.current === 0 && (S(), y(), k.current.onDragLeave?.(Y));
      },
      j = Y => {
        const Q = N(),
          X = Q !== null,
          ee = !X && !n && vwa(Y, w.current);
        (X || ee) && (Y.preventDefault(), Y.dataTransfer && (Y.dataTransfer.dropEffect = X ? "move" : "copy"), d.current === 0 && (d.current = 1, f(!0), _(!0), k.current.onDragEnter?.(Y, Q)), k.current.onDragOver && h.current === null && (h.current = requestAnimationFrame(() => {
          h.current = null, k.current.onDragOver?.(Y, Q);
        })));
      },
      $ = Y => {
        Y.preventDefault(), S(), y();
        const Q = N();
        if (Q) {
          const {
            onDrop: X
          } = k.current;
          X && (X(Y, Q), Y.stopPropagation());
        } else if (vwa(Y, w.current)) {
          const {
            onDrop: X
          } = k.current;
          X && (X(Y, null), Y.stopPropagation());
        }
      };
    P.addEventListener("dragenter", O), P.addEventListener("dragleave", U), P.addEventListener("dragover", j), P.addEventListener("drop", $);
    const H = P.ownerDocument,
      W = () => {
        (d.current !== 0 || b.current) && (S(), y());
      },
      z = () => W(),
      K = () => W(),
      G = Y => {
        orS(Y, H) && W();
      };
    H.addEventListener("drop", z, !0), H.addEventListener("dragend", K, !0), H.addEventListener("dragleave", G, !0), c.current = () => {
      P.removeEventListener("dragenter", O), P.removeEventListener("dragleave", U), P.removeEventListener("dragover", j), P.removeEventListener("drop", $), H.removeEventListener("drop", z, !0), H.removeEventListener("dragend", K, !0), H.removeEventListener("dragleave", G, !0), h.current !== null && (cancelAnimationFrame(h.current), h.current = null);
    };
  }, [n, y, S]);
  return Bnp(() => () => {
    c.current && (c.current(), c.current = null);
  }, []), {
    ref: A,
    isOver: p,
    canDrop: g,
    isDropBlocked: p && !g
  };
}
var h0t = L({
    "use-droppable.js"() {
      "use strict";

      E(), c0t();
    }
  }),
  Unp,
  jnp,
  _wa,
  $np,
  vvi,
  bwa,
  arS,
  _vi,
  Hnp,
  Wnp,
  Gnp = L({
    "dot-grid-animator-constants.js"() {
      "use strict";

      E(), Unp = 250, jnp = 3, _wa = "md", $np = "default", vvi = 4, bwa = 1.125, arS = bwa * 2, _vi = 1.25, Hnp = {
        3: _vi * 2 + vvi * 2,
        4: _vi * 2 + vvi * 3
      }, Wnp = {
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
      };
    }
  }),
  qnp,
  znp,
  Vnp,
  ywa,
  y7r,
  lrS = L({
    "dot-grid-animator-frames.js"() {
      "use strict";

      E(), inp(), qnp = Object.defineProperty, znp = (t, e, n) => e in t ? qnp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, Vnp = (t, e, n) => znp(t, typeof e != "symbol" ? e + "" : e, n), ywa = class L5 {
        static getCellCount(e) {
          return L5.assertDimension(e), e * e;
        }
        static getMaxMask(e) {
          return 2 ** L5.getCellCount(e) - 1;
        }
        static normalizeMask(e, n) {
          L5.assertDimension(e), L5.assertNonNegativeInteger(n, "DotGridAnimator mask");
          const i = L5.getMaxMask(e);
          if (n > i) throw new Error(`Mask ${n} exceeds the ${e}x${e} grid range (max ${i}).`);
          return n;
        }
        static getMaskBits(e, n) {
          return L5.getMaskBitsFromNormalizedMask(e, L5.normalizeMask(e, n));
        }
        static getMaskActiveDots(e, n) {
          return L5.getMaskBits(e, n).map((i, r) => i ? r + 1 : null).filter(i => i !== null);
        }
        static indicesToMask(e, n) {
          L5.assertDimension(e);
          let i = 0;
          for (const r of n) L5.assertDotIndexInRange(e, r), i |= 1 << L5.dotIndexToBitPosition(e, r);
          return i;
        }
        static rowToMask(e, n) {
          if (L5.assertDimension(e), !Number.isInteger(n) || n < 1 || n > e) throw new Error(`Row ${n} is out of range for a ${e}x${e} grid.`);
          const i = (n - 1) * e + 1;
          return L5.indicesToMask(e, Array.from({
            length: e
          }, (r, s) => i + s));
        }
        static columnToMask(e, n) {
          if (L5.assertDimension(e), !Number.isInteger(n) || n < 1 || n > e) throw new Error(`Column ${n} is out of range for a ${e}x${e} grid.`);
          return L5.indicesToMask(e, Array.from({
            length: e
          }, (i, r) => r * e + n));
        }
        static createAnimationDefinition(e, n) {
          const i = L5.getCellCount(e),
            r = L5.normalizeFrames(e, n),
            s = r.map(o => L5.getMaskBitsFromNormalizedMask(e, o));
          return {
            animationId: L5.getAnimationId(e, r),
            dotKeyframes: Array.from({
              length: i
            }, (o, a) => L5.keyframesForDot(s.map(l => l[a]))),
            initialMask: r[0],
            normalizedFrames: r
          };
        }
        static playDotAnimations({
          root: e,
          definition: n,
          durationMs: i,
          delayMs: r
        }) {
          const s = Array.from(e.querySelectorAll("[data-dot-index]"));
          if (s.length === 0 || typeof s[0].animate != "function") return () => {};
          const o = e.ownerDocument.defaultView?.matchMedia(L5.REDUCED_MOTION_QUERY);
          let a = [];
          const l = () => {
              for (const u of a) u.cancel();
              a = [];
            },
            c = () => {
              l(), o?.matches !== !0 && (a = s.flatMap(u => {
                const d = n.dotKeyframes[Number(u.dataset.dotIndex) - 1];
                return d === void 0 ? [] : [u.animate(d, {
                  duration: i,
                  delay: r,
                  iterations: 1 / 0
                })];
              }));
            };
          return c(), o?.addEventListener("change", c), () => {
            o?.removeEventListener("change", c), l();
          };
        }
        static assertDimension(e) {
          if (e !== 3 && e !== 4) throw new Error(`Unsupported DotGridAnimator dimension: ${e}`);
        }
        static assertNonNegativeInteger(e, n) {
          if (!Number.isInteger(e) || e < 0) throw new Error(`${n} must be a non-negative integer.`);
        }
        static assertDotIndexInRange(e, n) {
          const i = L5.getCellCount(e);
          if (!Number.isInteger(n) || n < 1 || n > i) throw new Error(`Dot index ${n} is out of range for a ${e}x${e} grid.`);
        }
        static normalizeFrames(e, n) {
          return n.length === 0 ? [0] : n.map(i => L5.normalizeMask(e, i));
        }
        static getMaskBitsFromNormalizedMask(e, n) {
          return Array.from({
            length: L5.getCellCount(e)
          }, (i, r) => {
            const s = r + 1,
              o = L5.dotIndexToBitPosition(e, s);
            return (n & 1 << o) !== 0;
          });
        }
        static dotIndexToBitPosition(e, n) {
          return L5.getCellCount(e) - n;
        }
        static getAnimationId(e, n) {
          return `ui-dot-grid-${e}-${nnp(`${e}:${n.join(",")}`)}`;
        }
        static keyframesForDot(e) {
          const n = r => r ? "1" : "var(--dot-grid-off-opacity)",
            i = e.map((r, s) => ({
              offset: s / e.length,
              opacity: n(r),
              easing: "steps(1, end)"
            }));
          return i.push({
            offset: 1,
            opacity: n(e[e.length - 1])
          }), i;
        }
      }, Vnp(ywa, "REDUCED_MOTION_QUERY", "(prefers-reduced-motion: reduce)"), y7r = ywa;
    }
  });
import { jsx as Swa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Knp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as kwa, useEffect as crS, useRef as urS } from "./react-runtime/react/esm-index-production.js";
function drS() {
  return Ynp.base;
}
function hrS() {
  return Xnp.base;
}
function prS(t) {
  return [zZ.base, mrS(t.dotIndex)];
}
function mrS(t) {
  switch (t) {
    case 1:
      return zZ.dot1;
    case 2:
      return zZ.dot2;
    case 3:
      return zZ.dot3;
    case 4:
      return zZ.dot4;
    case 5:
      return zZ.dot5;
    case 6:
      return zZ.dot6;
    case 7:
      return zZ.dot7;
    case 8:
      return zZ.dot8;
    case 9:
      return zZ.dot9;
    case 10:
      return zZ.dot10;
    case 11:
      return zZ.dot11;
    case 12:
      return zZ.dot12;
    case 13:
      return zZ.dot13;
    case 14:
      return zZ.dot14;
    case 15:
      return zZ.dot15;
    case 16:
      return zZ.dot16;
    default:
      return null;
  }
}
function frS(t) {
  const e = Knp(3),
    [n, i] = kwa(!1);
  let r, s;
  return e[0] !== t ? (r = () => {
    if (t === null || typeof IntersectionObserver > "u") return;
    const o = new IntersectionObserver(a => {
      const l = a[a.length - 1];
      l !== void 0 && i(!l.isIntersecting);
    });
    return o.observe(t), () => {
      o.disconnect(), i(!1);
    };
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), crS(r, s), n;
}
function grS(t) {
  const e = Knp(65);
  let n, i, r, s, o, a, l, c, u, d, h;
  e[0] !== t ? ({
    dimension: l,
    frames: i,
    frameDurationMs: c,
    size: u,
    variant: d,
    syncAnimation: h,
    syncAnimationInstanceKey: a,
    className: n,
    style: o,
    ref: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11]);
  const p = l === void 0 ? jnp : l,
    f = c === void 0 ? Unp : c,
    g = u === void 0 ? _wa : u,
    _ = d === void 0 ? $np : d,
    b = h === void 0 ? !0 : h,
    y = o7r(),
    [S, k] = kwa(null),
    w = frS(S),
    T = y || w,
    I = urS(!1),
    [A, P] = kwa(0);
  let M, N;
  e[12] !== w ? (M = () => {
    I.current && !w && P(vrS), I.current = w;
  }, N = [w], e[12] = w, e[13] = M, e[14] = N) : (M = e[13], N = e[14]), zkn(M, N);
  let O;
  e[15] !== s ? (O = Re => {
    k(Re), typeof s == "function" ? s(Re) : s != null && (s.current = Re);
  }, e[15] = s, e[16] = O) : O = e[16];
  const U = O;
  let j;
  e[17] !== p || e[18] !== i ? (j = y7r.createAnimationDefinition(p, i), e[17] = p, e[18] = i, e[19] = j) : j = e[19];
  const $ = j,
    H = $.normalizedFrames.length * f;
  let W;
  e[20] !== $.initialMask || e[21] !== p ? (W = y7r.getMaskBits(p, $.initialMask), e[20] = $.initialMask, e[21] = p, e[22] = W) : W = e[22];
  const z = W,
    K = Wnp[p],
    G = Hnp[p],
    Y = a !== void 0 && a.length > 0 ? `${$.animationId}:${a}` : $.animationId;
  let Q;
  e[23] !== A || e[24] !== b || e[25] !== H || e[26] !== Y ? (Q = {
    enabled: b,
    durationMs: H,
    syncKey: Y,
    resyncEpoch: A
  }, e[23] = A, e[24] = b, e[25] = H, e[26] = Y, e[27] = Q) : Q = e[27];
  const X = s7r(Q);
  let ee;
  e[28] !== X ? (ee = X === void 0 ? 0 : Number.parseFloat(X), e[28] = X, e[29] = ee) : ee = e[29];
  const te = ee;
  let ie, re;
  e[30] !== $ || e[31] !== T || e[32] !== S || e[33] !== te || e[34] !== H ? (ie = () => {
    if (!(S === null || T)) return y7r.playDotAnimations({
      root: S,
      definition: $,
      durationMs: H,
      delayMs: te
    });
  }, re = [S, T, $, H, te], e[30] = $, e[31] = T, e[32] = S, e[33] = te, e[34] = H, e[35] = ie, e[36] = re) : (ie = e[35], re = e[36]), zkn(ie, re);
  let se;
  e[37] !== z ? (se = {}, z.forEach((Re, Me) => {
    se[`--dot-grid-dot-${Me + 1}-initial-opacity`] = Re ? "1" : "var(--dot-grid-off-opacity)";
  }), e[37] = z, e[38] = se) : se = e[38];
  const oe = se,
    le = _ === "filled" ? "0.2" : "0",
    ce = Qnp[g];
  let ae;
  if (e[39] !== n || e[40] !== oe || e[41] !== o || e[42] !== le || e[43] !== ce) {
    const Re = {
      "--dot-grid-off-opacity": le,
      "--dot-grid-size": ce,
      ...o,
      ...oe
    };
    ae = yr({
      rootClass: "ui-dot-grid-animator",
      stylexStyles: drS(),
      className: n,
      style: Re
    }), e[39] = n, e[40] = oe, e[41] = o, e[42] = le, e[43] = ce, e[44] = ae;
  } else ae = e[44];
  const de = ae;
  let ue;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (ue = yn(hrS()), e[45] = ue) : ue = e[45];
  const pe = ue,
    me = de.className,
    fe = $.animationId,
    be = T ? !0 : void 0,
    ge = de.style,
    _e = pe.className,
    Ee = pe.style,
    ye = `0 0 ${G} ${G}`;
  let Te;
  if (e[46] !== p || e[47] !== K) {
    let Re;
    e[49] !== p ? (Re = Me => {
      const Fe = Math.floor((Me - 1) / p),
        we = (Me - 1) % p,
        $e = yn(prS({
          dotIndex: Me
        }));
      return Swa("circle", {
        className: $e.className,
        "data-dot-index": Me,
        cx: _vi + we * vvi,
        cy: _vi + Fe * vvi,
        r: bwa,
        style: $e.style
      }, Me);
    }, e[49] = p, e[50] = Re) : Re = e[50], Te = K.map(Re), e[46] = p, e[47] = K, e[48] = Te;
  } else Te = e[48];
  let Ce;
  e[51] !== ye || e[52] !== Te ? (Ce = Swa("svg", {
    className: _e,
    style: Ee,
    viewBox: ye,
    "aria-hidden": !0,
    role: "presentation",
    focusable: "false",
    children: Te
  }), e[51] = ye, e[52] = Te, e[53] = Ce) : Ce = e[53];
  let De;
  return e[54] !== $.animationId || e[55] !== U || e[56] !== p || e[57] !== r || e[58] !== de.className || e[59] !== de.style || e[60] !== g || e[61] !== be || e[62] !== Ce || e[63] !== _ ? (De = Swa("span", {
    ref: U,
    className: me,
    "data-animation-id": fe,
    "data-dimension": p,
    "data-size": g,
    "data-variant": _,
    "data-paused": be,
    style: ge,
    "aria-hidden": !0,
    ...r,
    children: Ce
  }), e[54] = $.animationId, e[55] = U, e[56] = p, e[57] = r, e[58] = de.className, e[59] = de.style, e[60] = g, e[61] = be, e[62] = Ce, e[63] = _, e[64] = De) : De = e[64], De;
}
function vrS(t) {
  return t + 1;
}
var Ynp,
  Xnp,
  zZ,
  Qnp,
  _rS = L({
    "dot-grid-animator.js"() {
      "use strict";

      E(), Za(), z0a(), V0a(), r7r(), Gnp(), lrS(), Zu(), Ynp = {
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
      }, Xnp = {
        base: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          $$css: !0
        }
      }, zZ = {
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
      }, Qnp = {
        xs: "10px",
        sm: "12px",
        md: "14px",
        lg: "16px",
        xl: "18px"
      };
    }
  }),
  S7r,
  p0t,
  Znp,
  brS = L({
    "dot-grid-loader-frames.js"() {
      "use strict";

      E(), S7r = 3, p0t = 4, Znp = {
        braille_4x4: {
          dimension: p0t,
          frames: [61696, 28944, 12561, 4371, 279, 31, 143, 2190, 34956, 51336, 59520, 63488]
        },
        braille_3x3: {
          dimension: S7r,
          frames: [480, 456, 201, 75, 15, 39, 294, 420]
        },
        rotate: {
          dimension: p0t,
          frames: [52224, 13056, 51, 204]
        },
        bouncer: {
          dimension: p0t,
          frames: [52224, 26112, 13056, 816, 51, 102, 204, 3264]
        },
        curve: {
          dimension: S7r,
          frames: [168, 84, 42, 273]
        },
        sine_4x4: {
          dimension: p0t,
          frames: [20129, 26265, 10072, 13260, 7076, 39270, 36178, 52275]
        },
        sine_3x3: {
          dimension: S7r,
          frames: [189, 220, 90, 78, 45, 291, 306, 433]
        },
        wave: {
          dimension: p0t,
          frames: [60544, 32456, 14316, 4990, 311, 32787, 51201]
        },
        wave2: {
          dimension: p0t,
          frames: [65224, 32748, 14334, 4991, 33079, 51219, 60545]
        },
        tetris: {
          dimension: p0t,
          frames: [7052, 6588, 2463, 2463, 2448, 153, 26265, 1785, 255, 255, 19968, 1248, 78, 4430, 4446, 4447, 4447, 4432, 52501, 3541, 477, 8669, 9181]
        }
      };
    }
  });
import { jsx as Jnp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yrS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function SrS(t) {
  return [K$t.base, krS(t)];
}
function krS(t) {
  switch (t) {
    case "current":
      return K$t.colorCurrent;
    case "primary":
      return K$t.colorPrimary;
    case "secondary":
      return K$t.colorSecondary;
    case "tertiary":
      return K$t.colorTertiary;
    case "quaternary":
      return K$t.colorQuaternary;
  }
}
function swe(t) {
  const e = yrS(34);
  let n, i, r, s, o, a, l, c, u, d, h;
  e[0] !== t ? ({
    color: l,
    shape: c,
    variant: u,
    size: d,
    syncAnimation: h,
    syncAnimationInstanceKey: a,
    className: n,
    rootStyle: s,
    style: o,
    ref: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11]);
  const p = l === void 0 ? "current" : l,
    f = c === void 0 ? "braille_4x4" : c,
    g = u === void 0 ? "default" : u,
    _ = d === void 0 ? wwa : d,
    b = h === void 0 ? !0 : h,
    y = Znp[f];
  let S;
  e[12] !== n || e[13] !== p || e[14] !== s || e[15] !== o ? (S = yr({
    rootClass: "ui-dot-grid-loader",
    stylexStyles: [SrS(p), s],
    className: n,
    style: o
  }), e[12] = n, e[13] = p, e[14] = s, e[15] = o, e[16] = S) : S = e[16];
  const k = S;
  let w;
  e[17] !== y.dimension || e[18] !== y.frames || e[19] !== _ || e[20] !== b || e[21] !== a || e[22] !== g ? (w = Jnp(grS, {
    className: "ui-dot-grid-loader__grid",
    dimension: y.dimension,
    frames: y.frames,
    frameDurationMs: eip,
    size: _,
    variant: g,
    syncAnimation: b,
    syncAnimationInstanceKey: a
  }), e[17] = y.dimension, e[18] = y.frames, e[19] = _, e[20] = b, e[21] = a, e[22] = g, e[23] = w) : w = e[23];
  let T;
  return e[24] !== k.className || e[25] !== k.style || e[26] !== p || e[27] !== i || e[28] !== r || e[29] !== f || e[30] !== _ || e[31] !== w || e[32] !== g ? (T = Jnp("span", {
    ref: r,
    ...i,
    className: k.className,
    "data-color": p,
    "data-size": _,
    "data-shape": f,
    "data-variant": g,
    style: k.style,
    "aria-hidden": !0,
    children: w
  }), e[24] = k.className, e[25] = k.style, e[26] = p, e[27] = i, e[28] = r, e[29] = f, e[30] = _, e[31] = w, e[32] = g, e[33] = T) : T = e[33], T;
}
var K$t,
  eip,
  wwa,
  k7r = L({
    "dot-grid-loader.js"() {
      "use strict";

      E(), _rS(), Gnp(), brS(), Zu(), K$t = {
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
      }, eip = 175, wwa = _wa;
    }
  });
import { jsxs as w7r, jsx as b2e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wrS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as CrS, useState as TrS, useId as ErS, useCallback as bvi } from "./react-runtime/react/esm-index-production.js";
function IrS({
  board: t,
  groupValue: e,
  label: n,
  tone: i,
  icon: r,
  cards: s,
  allCards: o = s,
  dependencyGraph: a,
  onAction: l,
  onCardActivate: c,
  onCreateTask: u,
  getCardContextMenu: d,
  getCardPresentation: h,
  getCardSelectionValue: p,
  headingTone: f = "group",
  onLinkClick: g,
  newTaskEditor: _,
  columnScrollMode: b = "contained",
  columnCount: y = 3,
  isLastColumn: S = !1
}) {
  const k = CrS(null),
    [w, T] = TrS(!1),
    I = ErS(),
    A = bvi(H => {
      if (H === null || H.payload.boardId !== t.config.id) return !1;
      const W = t.cards[H.payload.cardId];
      return W === void 0 ? !1 : C21({
        board: t,
        dependencyState: a.byTaskId[W.id],
        fromGroupValue: H.payload.fromGroupValue,
        groupValue: e
      });
    }, [t, a.byTaskId, e]),
    P = bvi((H, W) => {
      T(A(W));
    }, [A]),
    M = bvi(() => {
      T(!1);
    }, []),
    N = bvi((H, W) => {
      if (T(!1), W === null || l === void 0 || !A(W)) return;
      const z = t.cards[W.payload.cardId];
      if (z === void 0) return;
      const K = PrS(k.current, H.clientY),
        G = xrS({
          visibleCards: s,
          allCards: o,
          draggedCardId: z.id,
          isSameGroup: W.payload.fromGroupValue === e,
          rawIndex: K
        });
      l({
        type: "card.move",
        cardId: z.id,
        toGroupValue: e,
        toIndex: G
      });
    }, [o, t.cards, A, s, e, l]),
    O = _2e({
      accept: aha,
      disabled: l === void 0,
      onDragEnter: P,
      onDragOver: P,
      onDragLeave: M,
      onDrop: N
    }),
    U = bvi(H => (k.current = H, O.ref(H)), [O.ref]),
    j = t.config.view.groupOrder[0] === e,
    $ = w7r("div", {
      ref: U,
      role: "list",
      "data-project-column-drop-target": "true",
      ...{
        0: {
          className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-pkkfsy ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-e8uvvx ui-1m7fhj7 ui-jbqb8w ui-yl69t7 ui-15406qy ui-g3p6pi ui-6tor67"
        },
        1: {
          className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-pkkfsy ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-e8uvvx ui-1m7fhj7 ui-15406qy ui-g3p6pi ui-6tor67 ui-1gae822"
        }
      }[!!(O.isOver && O.canDrop && w) << 0],
      children: [s.map(H => b2e("div", {
        role: "listitem",
        "data-project-card-list-item": "true",
        className: "ui-1lliihq ui-euugli",
        children: b2e(b7r, {
          board: t,
          card: H,
          contextMenu: d?.(H),
          sectionGroupValue: e,
          sectionToneKind: i,
          dependencyState: a.byTaskId[H.id],
          layout: "kanban",
          draggable: l !== void 0,
          onActivate: c,
          onLinkClick: g,
          presentation: h?.(H),
          selectionValue: p?.(H)
        })
      }, H.id)), j && u !== void 0 && _ !== void 0 ? b2e("div", {
        role: "listitem",
        className: "ui-1lliihq ui-euugli",
        children: b2e(irS, {
          groupPropertyId: t.config.view.groupBy,
          groupValue: e,
          groupLabel: n,
          activeEditor: _.activeEditor,
          onCreateTask: u,
          onNewTaskEditorOpen: _.onOpen,
          onNewTaskEditorClose: _.onClose,
          onNewTaskDraftChange: _.onDraftChange
        })
      }) : null]
    });
  return w7r("section", {
    "data-project-column-sizing": "non-shrinking",
    "data-project-column-edge": j ? "first" : S ? "last" : void 0,
    ...yn(Kkn.column, Kkn.columnBasis(T21(y)), S && Kkn.trailingInset),
    "aria-labelledby": I,
    children: [w7r("header", {
      className: "ui-78zum5 ui-3zvfii ui-2lah0s ui-6s0dn4 ui-ehausa ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l",
      children: [b2e(Vit, {
        tone: i,
        rootStyle: Kkn.glyph,
        "aria-hidden": !0,
        children: b2e(ArS, {
          icon: r,
          tone: i,
          instanceKey: e
        })
      }), w7r(Jt, {
        as: "div",
        id: I,
        role: "heading",
        "aria-level": 2,
        size: "sm",
        weight: "regular",
        className: "ui-78zum5 ui-euugli ui-1a02dak ui-1pha0wt ui-pkkfsy",
        children: [f === "group" ? b2e(Vit, {
          tone: i,
          rootStyle: Kkn.title,
          children: n
        }) : b2e("span", {
          className: "ui-euugli ui-19aaqeu",
          children: n
        }), s.length > 0 ? b2e(Jt, {
          size: "sm",
          weight: "regular",
          numeric: !0,
          className: "ui-4b2ntj",
          children: s.length
        }) : null]
      })]
    }), b === "contained" ? b2e(Uf, {
      direction: "vertical",
      scrollbarVisibility: "never",
      "data-project-column-scroll": "vertical",
      className: "ui-2lwn1j ui-12lumcd",
      children: $
    }) : $]
  });
}
function xrS({
  visibleCards: t,
  allCards: e,
  draggedCardId: n,
  isSameGroup: i,
  rawIndex: r
}) {
  const s = t.findIndex(p => p.id === n),
    o = i && s !== -1 && s < r ? r - 1 : r,
    a = t.filter(p => p.id !== n),
    l = e.filter(p => p.id !== n),
    c = Math.max(0, Math.min(o, a.length)),
    u = a[c];
  if (u !== void 0) {
    const p = l.findIndex(f => f.id === u.id);
    return p === -1 ? l.length : p;
  }
  const d = a[c - 1];
  if (d === void 0) return 0;
  const h = l.findIndex(p => p.id === d.id);
  return h === -1 ? l.length : h + 1;
}
function ArS(t) {
  const e = wrS(7),
    {
      icon: n,
      tone: i,
      instanceKey: r
    } = t;
  if (n === void 0 && i === "blue") {
    let a;
    return e[0] !== r ? (a = b2e(swe, {
      shape: "sine_3x3",
      size: "xs",
      syncAnimationInstanceKey: r
    }), e[0] = r, e[1] = a) : a = e[1], a;
  }
  let s;
  e[2] !== n || e[3] !== i ? (s = n ?? RrS(i), e[2] = n, e[3] = i, e[4] = s) : s = e[4];
  let o;
  return e[5] !== s ? (o = b2e($t, {
    name: s,
    size: "sm",
    "aria-hidden": !0
  }), e[5] = s, e[6] = o) : o = e[6], o;
}
function RrS(t) {
  switch (t) {
    case "green":
      return "git-pull-request";
    default:
      return "circle-dashed";
  }
}
function PrS(t, e) {
  if (t === null) return 0;
  const n = Array.from(t.querySelectorAll("[data-project-card-list-item='true']"));
  for (const [i, r] of n.entries()) {
    const s = r.getBoundingClientRect();
    if (e < s.top + s.height / 2) return i;
  }
  return n.length;
}
var Kkn,
  MrS = L({
    "KanbanColumn.js"() {
      "use strict";

      E(), Za(), Kit(), Hpi(), fwa(), srS(), h0t(), Ob(), y2(), k7r(), xd(), Kkn = {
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
        columnBasis: t => [{
          kCS8Yb: t != null ? "ui-1mz2wy7" : t,
          $$css: !0
        }, {
          "--x-flexBasis": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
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
import { jsx as Cwa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DrS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tip(t) {
  return e => t({
    type: "card.create",
    card: {
      id: `task-${globalThis.crypto.randomUUID()}`,
      title: e.title,
      properties: e.properties
    }
  }).accepted;
}
function Twa(t) {
  const e = DrS(46),
    {
      board: n,
      onAction: i,
      onLinkClick: r,
      newTaskEditor: s,
      dependencyGraph: o,
      visibleTaskIds: a,
      columnScrollMode: l,
      contentInset: c,
      onCardActivate: u,
      getCardContextMenu: d,
      getCardPresentation: h,
      getCardSelectionValue: p,
      headingTone: f
    } = t,
    g = l === void 0 ? "contained" : l,
    _ = c === void 0 ? "none" : c,
    b = f === void 0 ? "group" : f;
  let y;
  e[0] !== n ? (y = gha(n), e[0] = n, e[1] = y) : y = e[1];
  const k = o ?? y;
  let w;
  e[2] !== n || e[3] !== a ? (w = vha(n, a), e[2] = n, e[3] = a, e[4] = w) : w = e[4];
  const T = w;
  let I;
  e[5] !== n ? (I = vha(n), e[5] = n, e[6] = I) : I = e[6];
  const A = I;
  let P;
  e[7] !== i ? (P = i === void 0 ? void 0 : tip(i), e[7] = i, e[8] = P) : P = e[8];
  const M = P,
    N = _ === "document" && C7r.documentColumns;
  let O;
  e[9] !== N ? (O = [C7r.columns, N], e[9] = N, e[10] = O) : O = e[10];
  const U = _ === "document" ? "--cursor-spacing-12" : void 0;
  let j;
  if (e[11] !== A || e[12] !== n || e[13] !== g || e[14] !== k || e[15] !== d || e[16] !== h || e[17] !== p || e[18] !== b || e[19] !== s || e[20] !== i || e[21] !== u || e[22] !== M || e[23] !== r || e[24] !== T) {
    let H;
    e[26] !== A || e[27] !== n || e[28] !== g || e[29] !== k || e[30] !== d || e[31] !== h || e[32] !== p || e[33] !== b || e[34] !== s || e[35] !== i || e[36] !== u || e[37] !== M || e[38] !== r || e[39] !== T.length ? (H = (W, z) => Cwa(IrS, {
      board: n,
      groupValue: W.groupValue,
      label: W.label,
      tone: W.tone,
      icon: W.icon,
      cards: W.cards,
      allCards: A[z]?.cards ?? W.cards,
      dependencyGraph: k,
      onAction: i,
      onCreateTask: M,
      onCardActivate: u,
      getCardContextMenu: d,
      getCardPresentation: h,
      getCardSelectionValue: p,
      headingTone: b,
      onLinkClick: r,
      newTaskEditor: s,
      columnScrollMode: g,
      columnCount: T.length,
      isLastColumn: z === T.length - 1
    }, W.groupValue), e[26] = A, e[27] = n, e[28] = g, e[29] = k, e[30] = d, e[31] = h, e[32] = p, e[33] = b, e[34] = s, e[35] = i, e[36] = u, e[37] = M, e[38] = r, e[39] = T.length, e[40] = H) : H = e[40], j = T.map(H), e[11] = A, e[12] = n, e[13] = g, e[14] = k, e[15] = d, e[16] = h, e[17] = p, e[18] = b, e[19] = s, e[20] = i, e[21] = u, e[22] = M, e[23] = r, e[24] = T, e[25] = j;
  } else j = e[25];
  let $;
  return e[41] !== _ || e[42] !== U || e[43] !== j || e[44] !== O ? ($ = Cwa(lwa, {
    children: Cwa(Uf, {
      contentStyle: O,
      direction: "horizontal",
      scrollPadding: 0,
      scrollbarVisibility: "hover",
      viewportStyle: C7r.viewport,
      "data-project-surface": "kanban",
      "data-project-board-content-inset": _,
      "data-project-board-content-inset-token": U,
      className: "ui-2lwn1j ui-euugli ui-12lumcd",
      children: j
    })
  }), e[41] = _, e[42] = U, e[43] = j, e[44] = O, e[45] = $) : $ = e[45], $;
}
var C7r,
  Ewa = L({
    "KanbanBoard.js"() {
      "use strict";

      E(), KOr(), _ha(), MrS(), m7r(), y2(), C7r = {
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
import { jsx as eGe, jsxs as Iwa, Fragment as NrS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yvi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as LrS } from "./react-runtime/react/esm-index-production.js";
function OrS(t) {
  const e = yvi(8),
    {
      "aria-label": n,
      children: i,
      contentInset: r,
      scrollMode: s,
      surface: o
    } = t,
    a = r === void 0 ? "default" : r,
    l = s === void 0 ? "contained" : s;
  let c;
  e[0] !== i || e[1] !== a || e[2] !== l || e[3] !== o ? (c = l === "contained" ? eGe(Uf, {
    contentStyle: [Ykn.sectionStack, Ykn.content, a === "none" && Ykn.contentFlush],
    direction: "vertical",
    rootStyle: Ykn.gutter,
    scrollbarVisibility: "never",
    "data-project-content-inset": a,
    "data-project-list-gutter": !0,
    "data-project-surface": o,
    children: i
  }) : eGe("div", {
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
  }), e[0] = i, e[1] = a, e[2] = l, e[3] = o, e[4] = c) : c = e[4];
  const u = c;
  let d;
  return e[5] !== n || e[6] !== u ? (d = eGe("section", {
    className: "ui-rvj5dj ui-2lwn1j ui-12lumcd ui-5o4joa ui-1mkdm3x",
    "aria-label": n,
    children: u
  }), e[5] = n, e[6] = u, e[7] = d) : d = e[7], d;
}