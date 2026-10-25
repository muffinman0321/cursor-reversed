var PGp,
  Jwt,
  Kck,
  eCt,
  nBa,
  Yck,
  HKr,
  iBa,
  BGt,
  MGp,
  DGp,
  WSi,
  GSi,
  NGp,
  LGp,
  OGp,
  rBa,
  Pp,
  not,
  d$,
  SP,
  spe,
  WKr,
  Qne,
  Kwe,
  FGp,
  qSi = L({
    "shared.js"() {
      "use strict";

      E(), j6e(), Wck(), PGp = {
        k1xSpc: "ui-1rg5ohu",
        kaIpWk: "ui-1e6avla",
        kmuXW: "ui-2lah0s",
        $$css: !0
      }, Jwt = FGt.ink, Kck = FGt.inkSecondary, eCt = FGt.inkTertiary, nBa = FGt.hairlineSubtle, Yck = FGt.hairline, HKr = FGt.fill, iBa = [Jwt, eCt, `color-mix(in srgb, ${eCt} 45%, transparent)`, HKr], BGt = (t, e) => `var(--rte-page-data-${t}, ${e})`, MGp = 8, DGp = BGt("other", HKr), WSi = t => t < MGp ? BGt(String(t), iBa[Math.min(t, iBa.length - 1)]) : DGp, GSi = t => BGt("0", t), NGp = t => BGt("rest", t), LGp = BGt("other", eCt), OGp = BGt("area", "transparent"), rBa = {
        success: `var(--rte-page-tone-success, ${Aoe["--cursor-text-success-primary"]})`,
        warning: `var(--rte-page-tone-warning, ${Aoe["--cursor-text-warning-primary"]})`,
        danger: `var(--rte-page-tone-danger, ${Aoe["--cursor-text-danger-primary"]})`
      }, Pp = {
        body1: {
          kGuDYH: "ui-if65rj",
          kLWn49: "ui-1fc57z9",
          kb6lSQ: "ui-12oo3zp",
          $$css: !0
        },
        body2: {
          kGuDYH: "ui-4z9k3i",
          kLWn49: "ui-d4r4e8",
          kb6lSQ: "ui-1yppyca",
          $$css: !0
        },
        label: {
          kGuDYH: "ui-fifm61",
          kLWn49: "ui-1d3mw78",
          kb6lSQ: "ui-12oo3zp",
          $$css: !0
        },
        regular: {
          k63SB2: "ui-o1l8bm",
          $$css: !0
        },
        medium: {
          k63SB2: "ui-k50ysn",
          $$css: !0
        },
        ink: {
          kMwMTN: "ui-gv6h3j",
          $$css: !0
        },
        inkSecondary: {
          kMwMTN: "ui-1g4d90q",
          $$css: !0
        },
        inkTertiary: {
          kMwMTN: "ui-1rrbmv7",
          $$css: !0
        },
        tabular: {
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        right: {
          k9WMMc: "ui-1hr2gdg",
          $$css: !0
        },
        nowrap: {
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        truncate: {
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        tone: t => [{
          kMwMTN: t != null ? "ui-14rh7hd" : t,
          $$css: !0
        }, {
          "--x-color": t ?? void 0
        }]
      }, not = {
        reset: {
          kogj98: "ui-1ghz6dp",
          kmVPX3: "ui-1717udv",
          $$css: !0
        },
        failure: {
          kGuDYH: "ui-1j6dyjg",
          kLWn49: "ui-1d3mw78",
          kMwMTN: "ui-1rrbmv7",
          $$css: !0
        },
        column: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        },
        dot: (t, e) => [PGp, {
          kzqmXN: t != null ? "ui-5lhr3w" : t,
          kZKoxP: t != null ? "ui-16ye13r" : t,
          kWkggS: e != null ? "ui-l8spv7" : e,
          $$css: !0
        }, {
          "--x-width": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-height": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-backgroundColor": e ?? void 0
        }]
      }, d$ = t => typeof t == "object" && t !== null && !Array.isArray(t), SP = t => typeof t == "string", spe = t => typeof t == "number" && Number.isFinite(t), WKr = t => typeof t == "boolean", Qne = (t, e) => t === void 0 || e(t), Kwe = (t, e) => Array.isArray(t) && t.every(e), FGp = new Set(["http:", "https:", "mailto:"]);
    }
  });
import { jsxs as Zne, jsx as Y6 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zSi } from "./react-runtime/react/esm-compiler-runtime-production.js";
function BGp(t, e, n) {
  return t === void 0 ? GSi(n) : e === t ? GSi(Jwt) : NGp(n);
}
function Xck(t) {
  const e = zSi(11),
    {
      data: n
    } = t;
  let i;
  e[0] !== n.bars ? (i = Math.max(...n.bars.map(Qck), 1), e[0] = n.bars, e[1] = i) : i = e[1];
  const r = i;
  let s;
  if (e[2] !== n.bars || e[3] !== n.emphasis || e[4] !== r) {
    let a;
    e[6] !== n.emphasis || e[7] !== r ? (a = (l, c) => {
      const u = c === n.emphasis;
      return Zne("div", {
        className: "ui-jp7ctv",
        children: [Y6("span", {
          ...yn(Pp.body2, Pp.regular, Pp.truncate, u ? Pp.ink : Pp.inkSecondary),
          children: l.label
        }), Y6("span", {
          className: "ui-1lliihq ui-ols6we ui-b3r6kr ui-1e6avla ui-1x50nob",
          children: Y6("span", {
            ...yn(SFe.fillBar(Math.max(l.value, 0) / r * 100, BGp(n.emphasis, c, eCt)))
          })
        }), Zne("span", {
          ...yn(Pp.body2, Pp.regular, Pp.nowrap, Pp.right, Pp.tabular, Pp.ink),
          children: [l.display, l.meta && Zne("span", {
            ...yn(Pp.label, Pp.inkTertiary),
            children: [" \xB7 ", l.meta]
          })]
        })]
      }, `${l.label}-${c}`);
    }, e[6] = n.emphasis, e[7] = r, e[8] = a) : a = e[8], s = n.bars.map(a), e[2] = n.bars, e[3] = n.emphasis, e[4] = r, e[5] = s;
  } else s = e[5];
  let o;
  return e[9] !== s ? (o = Y6("div", {
    className: "ui-rvj5dj ui-1fg1xmc ui-6s0dn4 ui-tqikln ui-1b8z93w",
    "data-document-block": "bars",
    children: s
  }), e[9] = s, e[10] = o) : o = e[10], o;
}
function Qck(t) {
  return t.value;
}
function Zck(t) {
  const e = zSi(17),
    {
      data: n
    } = t;
  let i, r, s, o;
  if (e[0] !== n.bars || e[1] !== n.series) {
    const c = n.bars.map(tuk),
      u = Math.max(...c, 1);
    s = "stacked";
    let d;
    e[6] !== n.series ? (d = n.series.map(euk), e[6] = n.series, e[7] = d) : d = e[7], e[8] !== d ? (o = Y6("div", {
      className: "ui-78zum5 ui-1a02dak ui-40hh3e ui-1r0jzty ui-od5an3",
      children: d
    }), e[8] = d, e[9] = o) : o = e[9], i = "ui-rvj5dj ui-18k9tt1 ui-6s0dn4 ui-tqikln ui-1r0jzty", r = n.bars.map((h, p) => Zne("div", {
      className: "ui-jp7ctv",
      children: [Y6("span", {
        ...yn(Pp.body2, Pp.regular, Pp.truncate, Pp.right, Pp.inkSecondary),
        children: h.label
      }), Zne("span", {
        className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-167g77z",
        children: [Y6("span", {
          ...yn(SFe.stackedBar(c[p] / u * 88)),
          children: h.values.map(Jck)
        }), Y6("span", {
          ...yn(Pp.body2, Pp.regular, Pp.tabular, Pp.ink, SFe.shrink0),
          children: c[p].toLocaleString("en-US")
        })]
      })]
    }, `${h.label}-${p}`)), e[0] = n.bars, e[1] = n.series, e[2] = i, e[3] = r, e[4] = s, e[5] = o;
  } else i = e[2], r = e[3], s = e[4], o = e[5];
  let a;
  e[10] !== i || e[11] !== r ? (a = Y6("div", {
    className: i,
    children: r
  }), e[10] = i, e[11] = r, e[12] = a) : a = e[12];
  let l;
  return e[13] !== s || e[14] !== o || e[15] !== a ? (l = Zne("div", {
    "data-document-block": s,
    children: [o, a]
  }), e[13] = s, e[14] = o, e[15] = a, e[16] = l) : l = e[16], l;
}
function Jck(t, e) {
  return t > 0 ? Y6("span", {
    ...yn(SFe.stackedPart(t, WSi(e)))
  }, e) : null;
}
function euk(t, e) {
  return Zne("span", {
    ...yn(SFe.legendItem, Pp.label, Pp.regular, Pp.inkTertiary),
    children: [Y6("span", {
      ...yn(not.dot(6, WSi(e)))
    }), t]
  }, `${t}-${e}`);
}
function tuk(t) {
  return t.values.reduce(nuk, 0);
}
function nuk(t, e) {
  return t + e;
}
function iuk(t) {
  const e = zSi(14),
    {
      data: n
    } = t;
  let i;
  e[0] !== n.points ? (i = Math.max(...n.points.map(ruk), 1), e[0] = n.points, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n.points.length ? (s = yn(SFe.columnsGrid(Math.max(n.points.length, 1))), e[2] = n.points.length, e[3] = s) : s = e[3];
  let o;
  if (e[4] !== n.emphasis || e[5] !== n.points || e[6] !== r) {
    let l;
    e[8] !== n.emphasis || e[9] !== r ? (l = (c, u) => {
      const d = u === n.emphasis;
      return Zne("div", {
        className: "ui-78zum5 ui-5yr21d ui-dt5ytf ui-6s0dn4 ui-13a6bvl ui-1jnr06f",
        children: [Y6("span", {
          ...yn(Pp.label, Pp.tabular, d ? Pp.medium : Pp.regular, d ? Pp.ink : Pp.inkTertiary),
          children: c.display
        }), Y6("span", {
          ...yn(SFe.columnBar(Math.max(4, Math.max(c.value, 0) / r * 88), BGp(n.emphasis, u, qGp)))
        }), Y6("span", {
          ...yn(Pp.label, d ? Pp.medium : Pp.regular, d ? Pp.ink : Pp.inkTertiary),
          children: c.label
        })]
      }, `${c.label}-${u}`);
    }, e[8] = n.emphasis, e[9] = r, e[10] = l) : l = e[10], o = n.points.map(l), e[4] = n.emphasis, e[5] = n.points, e[6] = r, e[7] = o;
  } else o = e[7];
  let a;
  return e[11] !== s || e[12] !== o ? (a = Y6("div", {
    ...s,
    "data-document-block": "columns",
    children: o
  }), e[11] = s, e[12] = o, e[13] = a) : a = e[13], a;
}
function ruk(t) {
  return t.value;
}
function suk(t) {
  const e = zSi(68),
    {
      data: n
    } = t;
  let i, r, s, o, a, l, c, u, d, h, p;
  if (e[0] !== n.ceiling || e[1] !== n.labels || e[2] !== n.points || e[3] !== n.secondary || e[4] !== n.unit) {
    const y = n.points.map(ouk),
      S = n.ceiling && n.ceiling > 0 ? n.ceiling : Math.max(...y, ...(n.secondary?.values ?? []), 1),
      k = VSi - YSi,
      w = KSi - eqp - sBa,
      T = n.points.length > 1 ? k / (n.points.length - 1) : 0;
    let I;
    e[16] !== T ? (I = H => YSi + H * T, e[16] = T, e[17] = I) : I = e[17], p = I;
    let A;
    e[18] !== S ? (A = H => sBa + w - Math.min(Math.max(H, 0), S) / S * w, e[18] = S, e[19] = A) : A = e[19];
    const P = A;
    let M;
    e[20] !== p || e[21] !== P ? (M = H => H.map((W, z) => `${z === 0 ? "M" : "L"}${p(z).toFixed(1)} ${P(W).toFixed(1)}`).join(" "), e[20] = p, e[21] = P, e[22] = M) : M = e[22];
    const N = M,
      O = S / 2;
    if (e[23] !== S || e[24] !== n.labels || e[25] !== n.secondary || e[26] !== n.unit || e[27] !== O || e[28] !== P) {
      const H = [0, O, S],
        W = n.unit ? ` ${n.unit}` : "";
      let z;
      e[35] !== n.labels || e[36] !== n.secondary ? (z = n.labels ?? (n.secondary?.label ? ["", n.secondary.label] : void 0), e[35] = n.labels, e[36] = n.secondary, e[37] = z) : z = e[37], i = z, h = "line", r = `0 0 ${VSi} ${KSi}`, e[38] === Symbol.for("react.memo_cache_sentinel") ? (s = yn(SFe.svgBlock(`${VSi} / ${KSi}`)), e[38] = s) : s = e[38], o = "img", a = H.map(K => Zne("g", {
        children: [Y6("line", {
          x1: YSi,
          x2: VSi,
          y1: P(K),
          y2: P(K),
          stroke: nBa,
          shapeRendering: "crispEdges"
        }), Zne("text", {
          x: YSi - 8,
          y: P(K),
          textAnchor: "end",
          dominantBaseline: "middle",
          fontSize: 11,
          fill: eCt,
          children: [Math.round(K), W]
        })]
      }, K)), e[23] = S, e[24] = n.labels, e[25] = n.secondary, e[26] = n.unit, e[27] = O, e[28] = P, e[29] = i, e[30] = r, e[31] = s, e[32] = o, e[33] = a, e[34] = h;
    } else i = e[29], r = e[30], s = e[31], o = e[32], a = e[33], h = e[34];
    l = y.length > 1 && Y6("path", {
      d: `${N(y)} L${p(y.length - 1).toFixed(1)} ${P(0).toFixed(1)} L${p(0).toFixed(1)} ${P(0).toFixed(1)} Z`,
      fill: OGp,
      stroke: "none"
    }), e[39] !== n.secondary || e[40] !== N ? (c = n.secondary && Y6("path", {
      d: N(n.secondary.values),
      fill: "none",
      stroke: LGp,
      strokeWidth: 1.25,
      strokeDasharray: "3 3",
      strokeLinejoin: "round"
    }), e[39] = n.secondary, e[40] = N, e[41] = c) : c = e[41];
    const U = N(y);
    let j;
    e[42] === Symbol.for("react.memo_cache_sentinel") ? (j = GSi(Jwt), e[42] = j) : j = e[42], u = Y6("path", {
      d: U,
      fill: "none",
      stroke: j,
      strokeWidth: 1.5,
      strokeLinejoin: "round",
      strokeLinecap: "round"
    });
    let $;
    e[43] !== p || e[44] !== P ? ($ = (H, W) => Y6("circle", {
      cx: p(W),
      cy: P(H),
      r: 2.25,
      fill: GSi(Jwt)
    }, W), e[43] = p, e[44] = P, e[45] = $) : $ = e[45], d = y.map($), e[0] = n.ceiling, e[1] = n.labels, e[2] = n.points, e[3] = n.secondary, e[4] = n.unit, e[5] = i, e[6] = r, e[7] = s, e[8] = o, e[9] = a, e[10] = l, e[11] = c, e[12] = u, e[13] = d, e[14] = h, e[15] = p;
  } else i = e[5], r = e[6], s = e[7], o = e[8], a = e[9], l = e[10], c = e[11], u = e[12], d = e[13], h = e[14], p = e[15];
  let f;
  if (e[46] !== n.points || e[47] !== p) {
    let y;
    e[49] !== n.points.length || e[50] !== p ? (y = (S, k) => Y6("text", {
      x: p(k),
      y: KSi - 4,
      textAnchor: k === 0 ? "start" : k === n.points.length - 1 ? "end" : "middle",
      fontSize: 11,
      fill: eCt,
      children: S.label
    }, `${S.label}-${k}`), e[49] = n.points.length, e[50] = p, e[51] = y) : y = e[51], f = n.points.map(y), e[46] = n.points, e[47] = p, e[48] = f;
  } else f = e[48];
  let g;
  e[52] !== r || e[53] !== f || e[54] !== s || e[55] !== o || e[56] !== a || e[57] !== l || e[58] !== c || e[59] !== u || e[60] !== d ? (g = Zne("svg", {
    viewBox: r,
    ...s,
    role: o,
    children: [a, l, c, u, d, f]
  }), e[52] = r, e[53] = f, e[54] = s, e[55] = o, e[56] = a, e[57] = l, e[58] = c, e[59] = u, e[60] = d, e[61] = g) : g = e[61];
  let _;
  e[62] !== i ? (_ = i && Zne("p", {
    ...yn(not.reset, SFe.legendLine, Pp.label, Pp.regular, Pp.inkTertiary),
    children: [i[0] && `\u2014 ${i[0]}`, i[1] && `   \u2504 ${i[1]}`]
  }), e[62] = i, e[63] = _) : _ = e[63];
  let b;
  return e[64] !== g || e[65] !== _ || e[66] !== h ? (b = Zne("div", {
    "data-document-block": h,
    children: [g, _]
  }), e[64] = g, e[65] = _, e[66] = h, e[67] = b) : b = e[67], b;
}
function ouk(t) {
  return t.value;
}
function auk(t) {
  const e = zSi(16),
    {
      data: n
    } = t;
  let i, r, s, o, a;
  if (e[0] !== n.parts) {
    const u = n.parts.filter(uuk),
      d = u.reduce(cuk, 0) || 1,
      h = 2 * Math.PI * 44,
      p = u.reduce((_, b) => {
        const y = _.length === 0 ? 0 : _[_.length - 1].offset + _[_.length - 1].part.value / d * h,
          S = b.value / d * h,
          k = Math.max(0, S - (u.length > 1 ? 1.5 : 0));
        return _.push({
          part: b,
          dash: k,
          offset: y
        }), _;
      }, []);
    s = "ui-78zum5 ui-6s0dn4 ui-1665zp3", o = "pie";
    let f;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (f = Y6("circle", {
      cx: 60,
      cy: 60,
      r: 44,
      fill: "none",
      stroke: HKr,
      strokeWidth: 24
    }), e[6] = f) : f = e[6];
    let g;
    e[7] === Symbol.for("react.memo_cache_sentinel") ? (g = (_, b) => {
      const {
        part: y,
        dash: S,
        offset: k
      } = _;
      return Y6("circle", {
        cx: 60,
        cy: 60,
        r: 44,
        fill: "none",
        stroke: WSi(b),
        strokeWidth: 24,
        strokeDasharray: `${S} ${h - S}`,
        strokeDashoffset: -k
      }, `${y.label}-${b}`);
    }, e[7] = g) : g = e[7], a = Zne("svg", {
      viewBox: "0 0 120 120",
      className: "ui-ygnafs ui-1wkxgih ui-2lah0s ui-9tu13d",
      role: "img",
      "aria-label": u.map(luk).join(", "),
      children: [f, p.map(g)]
    }), i = "ui-78zum5 ui-euugli ui-dt5ytf ui-17d4w8g", r = u.map((_, b) => Zne("span", {
      ...yn(SFe.pieItem, Pp.body2, Pp.regular, Pp.inkSecondary),
      children: [Y6("span", {
        ...yn(not.dot(8, WSi(b)))
      }), Y6("span", {
        ...yn(Pp.tabular, b === 0 && Pp.medium, b === 0 && Pp.ink),
        children: _.value.toLocaleString("en-US")
      }), Y6("span", {
        children: _.label
      }), Zne("span", {
        ...yn(Pp.tabular, Pp.inkTertiary),
        children: [Math.round(_.value / d * 100), "%"]
      })]
    }, `${_.label}-${b}`)), e[0] = n.parts, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a;
  } else i = e[1], r = e[2], s = e[3], o = e[4], a = e[5];
  let l;
  e[8] !== i || e[9] !== r ? (l = Y6("div", {
    className: i,
    children: r
  }), e[8] = i, e[9] = r, e[10] = l) : l = e[10];
  let c;
  return e[11] !== s || e[12] !== o || e[13] !== a || e[14] !== l ? (c = Zne("div", {
    className: s,
    "data-document-block": o,
    children: [a, l]
  }), e[11] = s, e[12] = o, e[13] = a, e[14] = l, e[15] = c) : c = e[15], c;
}
function luk(t) {
  return `${t.value} ${t.label}`;
}
function cuk(t, e) {
  return t + e.value;
}
function uuk(t) {
  return t.value > 0;
}
var UGp,
  jGp,
  $Gp,
  HGp,
  WGp,
  GGp,
  qGp,
  SFe,
  zGp,
  VGp,
  KGp,
  YGp,
  XGp,
  QGp,
  ZGp,
  JGp,
  VSi,
  KSi,
  YSi,
  eqp,
  sBa,
  tqp,
  nqp,
  duk = L({
    "charts.js"() {
      "use strict";

      E(), Za(), qSi(), UGp = {
        k1xSpc: "ui-1lliihq",
        kZKoxP: "ui-5yr21d",
        kaIpWk: "ui-1e6avla",
        kzqmXN: "ui-5lhr3w",
        $$css: !0
      }, jGp = {
        k1xSpc: "ui-78zum5",
        kZKoxP: "ui-170jfvy",
        k7Eaqz: "ui-9041oi",
        kOIVth: "ui-12mrbbr",
        kVQacm: "ui-b3r6kr",
        kaIpWk: "ui-1cum3z5",
        kzqmXN: "ui-5lhr3w",
        $$css: !0
      }, $Gp = {
        k1xSpc: "ui-1lliihq",
        kZKoxP: "ui-5yr21d",
        kCS8Yb: "ui-1r8uery",
        $$css: !0
      }, HGp = {
        k1xSpc: "ui-rvj5dj",
        kZKoxP: "ui-1h5wmu3",
        kGNEyG: "ui-pqajaz",
        kOIVth: "ui-167g77z",
        kumcoG: "ui-qketvx",
        $$css: !0
      }, WGp = {
        kzqmXN: "ui-h8yej3",
        ks0D6T: "ui-6kucy2",
        kaIpWk: "ui-18zih8k",
        $$css: !0
      }, GGp = {
        k1xSpc: "ui-1lliihq",
        kzqmXN: "ui-h8yej3",
        $$css: !0
      }, qGp = `color-mix(in srgb, ${eCt} 40%, transparent)`, SFe = {
        shrink0: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        fillBar: (t, e) => [UGp, {
          kWkggS: e != null ? "ui-l8spv7" : e,
          $$css: !0
        }, {
          "--x-width": (n => typeof n == "number" ? n + "px" : n ?? void 0)(`${t}%`),
          "--x-backgroundColor": e ?? void 0
        }],
        legendItem: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-17d4w8g",
          $$css: !0
        },
        stackedBar: t => [jGp, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`${t}%`)
        }],
        stackedPart: (t, e) => [$Gp, {
          kzQI83: t != null ? "ui-w36f2b" : t,
          kWkggS: e != null ? "ui-l8spv7" : e,
          $$css: !0
        }, {
          "--x-flexGrow": t ?? void 0,
          "--x-backgroundColor": e ?? void 0
        }],
        columnsGrid: t => [HGp, {
          "--x-gridTemplateColumns": `repeat(${t}, minmax(0, 1fr))` != null ? `repeat(${t}, minmax(0, 1fr))` : void 0
        }],
        columnBar: (t, e) => [WGp, {
          kZKoxP: t != null ? "ui-16ye13r" : t,
          kWkggS: e != null ? "ui-l8spv7" : e,
          $$css: !0
        }, {
          "--x-height": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-backgroundColor": e ?? void 0
        }],
        svgBlock: t => [GGp, {
          kOBAk4: t != null ? "ui-10y9f9r" : t,
          $$css: !0
        }, {
          "--x-aspectRatio": t ?? void 0
        }],
        legendLine: {
          keoZOQ: "ui-1k70j0n",
          $$css: !0
        },
        pieItem: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-167g77z",
          $$css: !0
        }
      }, zGp = t => d$(t) && SP(t.label) && spe(t.value) && SP(t.display) && Qne(t.meta, SP), VGp = t => d$(t) && Kwe(t.bars, zGp) && Qne(t.emphasis, spe), KGp = t => d$(t) && SP(t.label) && Kwe(t.values, spe), YGp = t => d$(t) && Kwe(t.series, SP) && Kwe(t.bars, KGp), XGp = t => d$(t) && SP(t.label) && spe(t.value) && SP(t.display), QGp = t => d$(t) && Kwe(t.points, XGp) && Qne(t.emphasis, spe), ZGp = t => d$(t) && SP(t.label) && spe(t.value), JGp = t => d$(t) && Kwe(t.points, ZGp) && Qne(t.ceiling, spe) && Qne(t.unit, SP) && (t.secondary === void 0 || d$(t.secondary) && Kwe(t.secondary.values, spe) && Qne(t.secondary.label, SP)) && (t.labels === void 0 || Kwe(t.labels, SP)), VSi = 560, KSi = 180, YSi = 52, eqp = 22, sBa = 10, tqp = t => d$(t) && SP(t.label) && spe(t.value), nqp = t => d$(t) && Kwe(t.parts, tqp);
    }
  });
import { jsxs as GKr, jsx as iot } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as huk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function puk(t) {
  const e = t.map((a, l) => l).sort((a, l) => t[a].start - t[l].start),
    n = t.map(() => [0, 1]);
  let i = [],
    r = -1 / 0;
  const s = [],
    o = () => {
      const a = Math.max(1, ...i.map(l => n[l][0] + 1));
      for (const l of i) n[l] = [n[l][0], a];
      i = [], s.length = 0;
    };
  for (const a of e) {
    const l = t[a];
    l.start >= r && o();
    let c = s.findIndex(u => u <= l.start);
    c < 0 && (c = s.length), s[c] = l.end, n[a] = [c, 1], i.push(a), r = Math.max(r, l.end);
  }
  return o(), n;
}
function muk(t) {
  return `${t % 12 || 12} ${t < 12 || t === 24 ? "AM" : "PM"}`;
}
function fuk(t) {
  const e = huk(42),
    {
      data: n
    } = t,
    i = Math.floor(n.start),
    r = Math.ceil(n.end);
  let s;
  e[0] !== i ? (s = w => XSi + (w - i) * qKr, e[0] = i, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n.events ? (a = puk(n.events), e[2] = n.events, e[3] = a) : a = e[3];
  const l = a;
  let c, u, d, h, p, f;
  if (e[4] !== r || e[5] !== i || e[6] !== o) {
    const w = [];
    for (let T = i; T <= r; T = T + 1, T) w.push(T);
    p = "ui-1jp4ehj ui-4pepcl ui-1x50nob ui-c7ga6q", f = "day", e[13] !== r || e[14] !== i ? (c = yn(Pae.dayCanvas((r - i) * qKr + XSi * 2)), e[13] = r, e[14] = i, e[15] = c) : c = e[15], u = "img", d = "Calendar day", h = w.map(T => GKr("div", {
      ...yn(Pae.hourLine(o(T) - XSi, XSi * 2)),
      children: [iot("span", {
        ...yn(Pae.hourLabel(zKr, VKr - zKr), Pp.body2, Pp.regular, Pp.tabular, Pp.inkTertiary),
        children: muk(T)
      }), iot("span", {
        ...yn(Pae.rule(nBa))
      })]
    }, T)), e[4] = r, e[5] = i, e[6] = o, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f;
  } else c = e[7], u = e[8], d = e[9], h = e[10], p = e[11], f = e[12];
  let g;
  e[16] !== n.mark ? (g = yn(Pae.eventsLayer(VKr + mqp, n.mark ? oBa : 0)), e[16] = n.mark, e[17] = g) : g = e[17];
  let _;
  if (e[18] !== n.events || e[19] !== l || e[20] !== o) {
    let w;
    e[22] !== l || e[23] !== o ? (w = (T, I) => {
      const [A, P] = l[I],
        M = Math.max(24, (T.end - T.start) * qKr - 3);
      return GKr("div", {
        ...yn(Pae.event(o(T.start) + 2, M, `calc(${A / P * 100}% + ${A ? 2 : 0}px)`, `calc(${100 / P}% - ${P > 1 ? 2 : 0}px)`), T.free ? Pae.eventFree : T.flag ? Pae.eventFlag : Pae.eventPlain),
        children: [!T.free && iot("span", {
          "aria-hidden": !0,
          ...yn(Pae.eventRule(T.flag ? Aoe["--cursor-bg-accent"] : `color-mix(in srgb, ${Jwt} 20%, transparent)`))
        }), iot("span", {
          ...yn(Pp.label, Pp.medium, Pp.truncate, Pae.eventTitle, T.free && Pae.eventTitleFree),
          children: T.title
        })]
      }, `${T.title}-${I}`);
    }, e[22] = l, e[23] = o, e[24] = w) : w = e[24], _ = n.events.map(w), e[18] = n.events, e[19] = l, e[20] = o, e[21] = _;
  } else _ = e[21];
  let b;
  e[25] !== _ || e[26] !== g ? (b = iot("div", {
    ...g,
    children: _
  }), e[25] = _, e[26] = g, e[27] = b) : b = e[27];
  let y;
  e[28] !== n.mark || e[29] !== o ? (y = n.mark && GKr("div", {
    ...yn(Pae.mark(o(n.mark.at), VKr - 3)),
    children: [iot("span", {
      ...yn(not.dot(6, Jwt))
    }), iot("span", {
      ...yn(Pae.rule(Jwt))
    }), iot("span", {
      ...yn(Pae.markLabel(oBa), Pp.label, Pp.medium, Pp.truncate, Pp.ink),
      children: n.mark.label
    })]
  }), e[28] = n.mark, e[29] = o, e[30] = y) : y = e[30];
  let S;
  e[31] !== b || e[32] !== y || e[33] !== c || e[34] !== u || e[35] !== d || e[36] !== h ? (S = GKr("div", {
    ...c,
    role: u,
    "aria-label": d,
    children: [h, b, y]
  }), e[31] = b, e[32] = y, e[33] = c, e[34] = u, e[35] = d, e[36] = h, e[37] = S) : S = e[37];
  let k;
  return e[38] !== S || e[39] !== p || e[40] !== f ? (k = iot("div", {
    className: p,
    "data-document-block": f,
    children: S
  }), e[38] = S, e[39] = p, e[40] = f, e[41] = k) : k = e[41], k;
}
var iqp,
  rqp,
  sqp,
  oqp,
  aqp,
  lqp,
  cqp,
  uqp,
  dqp,
  Pae,
  hqp,
  pqp,
  qKr,
  zKr,
  VKr,
  mqp,
  XSi,
  oBa,
  guk = L({
    "day.js"() {
      "use strict";

      E(), Za(), j6e(), qSi(), iqp = {
        kVAEAm: "ui-1n2onr6",
        $$css: !0
      }, rqp = {
        kVAEAm: "ui-10l6tqk",
        kbCHJM: "ui-u96u03",
        kCIrl2: "ui-3m8u43",
        k1xSpc: "ui-78zum5",
        kGNEyG: "ui-6s0dn4",
        $$css: !0
      }, sqp = {
        kmuXW: "ui-2lah0s",
        k9WMMc: "ui-1hr2gdg",
        khDVqt: "ui-uxw1ft",
        $$css: !0
      }, oqp = {
        kZKoxP: "ui-jm9jq1",
        kUk6DE: "ui-98rzlu",
        $$css: !0
      }, aqp = {
        kVAEAm: "ui-10l6tqk",
        k87sOh: "ui-13vifvy",
        krVfgx: "ui-1ey2m1c",
        $$css: !0
      }, lqp = {
        kVAEAm: "ui-10l6tqk",
        k1xSpc: "ui-78zum5",
        kOIVth: "ui-167g77z",
        kVQacm: "ui-b3r6kr",
        kaIpWk: "ui-1kogg8i",
        kmVPX3: "ui-fawy5m",
        $$css: !0
      }, cqp = {
        kzqmXN: "ui-fo62xy",
        kmuXW: "ui-2lah0s",
        kSGwAc: "ui-kh2ocl",
        kaIpWk: "ui-1cum3z5",
        $$css: !0
      }, uqp = {
        kVAEAm: "ui-10l6tqk",
        kCIrl2: "ui-3m8u43",
        k1xSpc: "ui-78zum5",
        kGNEyG: "ui-6s0dn4",
        k3aq6I: "ui-1cb1t30",
        $$css: !0
      }, dqp = {
        kmuXW: "ui-2lah0s",
        kE3dHu: "ui-163pfp",
        $$css: !0
      }, Pae = {
        dayCanvas: t => [iqp, {
          kZKoxP: t != null ? "ui-16ye13r" : t,
          $$css: !0
        }, {
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        hourLine: (t, e) => [rqp, {
          k87sOh: t != null ? "ui-jbys53" : t,
          kZKoxP: e != null ? "ui-16ye13r" : e,
          $$css: !0
        }, {
          "--x-top": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-height": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }],
        hourLabel: (t, e) => [sqp, {
          kzqmXN: t != null ? "ui-5lhr3w" : t,
          km5ZXQ: e != null ? "ui-vcn832" : e,
          $$css: !0
        }, {
          "--x-width": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-marginRight": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }],
        rule: t => [oqp, {
          kWkggS: t != null ? "ui-l8spv7" : t,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0
        }],
        eventsLayer: (t, e) => [aqp, {
          kbCHJM: t != null ? "ui-gq9j65" : t,
          kCIrl2: e != null ? "ui-7ok3n0" : e,
          $$css: !0
        }, {
          "--x-left": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-right": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }],
        event: (t, e, n, i) => [lqp, {
          k87sOh: t != null ? "ui-jbys53" : t,
          kZKoxP: e != null ? "ui-16ye13r" : e,
          kbCHJM: n != null ? "ui-gq9j65" : n,
          kzqmXN: i != null ? "ui-5lhr3w" : i,
          $$css: !0
        }, {
          "--x-top": (r => typeof r == "number" ? r + "px" : r ?? void 0)(t),
          "--x-height": (r => typeof r == "number" ? r + "px" : r ?? void 0)(e),
          "--x-left": (r => typeof r == "number" ? r + "px" : r ?? void 0)(n),
          "--x-width": (r => typeof r == "number" ? r + "px" : r ?? void 0)(i)
        }],
        eventPlain: {
          kWkggS: "ui-96iioy",
          kMwMTN: "ui-1g4d90q",
          $$css: !0
        },
        eventFlag: {
          kWkggS: "ui-1fpwj60",
          kMwMTN: "ui-kbann2",
          $$css: !0
        },
        eventFree: {
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-bsl7fq",
          kVAM5u: "ui-3a4ul3",
          kMwMTN: "ui-1rrbmv7",
          $$css: !0
        },
        eventRule: t => [cqp, {
          kWkggS: t != null ? "ui-l8spv7" : t,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0
        }],
        eventTitle: {
          kLKAdn: "ui-4p5aij",
          $$css: !0
        },
        eventTitleFree: {
          kE3dHu: "ui-11iknt3",
          $$css: !0
        },
        mark: (t, e) => [uqp, {
          k87sOh: t != null ? "ui-jbys53" : t,
          kbCHJM: e != null ? "ui-gq9j65" : e,
          $$css: !0
        }, {
          "--x-top": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-left": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }],
        markLabel: t => [dqp, {
          kzqmXN: t != null ? "ui-5lhr3w" : t,
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      }, hqp = t => d$(t) && spe(t.start) && spe(t.end) && SP(t.title) && Qne(t.flag, WKr) && Qne(t.free, WKr), pqp = t => d$(t) && spe(t.start) && spe(t.end) && t.end > t.start && Kwe(t.events, hqp) && (t.mark === void 0 || d$(t.mark) && spe(t.mark.at) && SP(t.mark.label)), qKr = 44, zKr = 53, VKr = zKr + 8, mqp = 12, XSi = 9, oBa = 132;
    }
  });
import { jsx as PB, jsxs as WTn, Fragment as fqp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QSi } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vuk() {
  const t = QSi(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = PB("svg", {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    "aria-hidden": !0,
    children: PB("path", {
      d: "M5 3.5v9l7-4.5z",
      fill: "currentColor"
    })
  }), t[0] = e) : e = t[0], e;
}
function _uk(t) {
  const e = QSi(21),
    {
      data: n
    } = t;
  let i;
  e[0] !== n.href ? (i = AGp(n.href), e[0] = n.href, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n.alt || e[3] !== n.src ? (s = RGp(n.src) && PB("img", {
    src: n.src,
    alt: n.alt,
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r",
    draggable: !1
  }), e[2] = n.alt, e[3] = n.src, e[4] = s) : s = e[4];
  let o, a;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (o = PB("span", {
    className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-78zum5 ui-6s0dn4 ui-l56j7k",
    children: PB("span", {
      className: "ui-78zum5 ui-187nhsf ui-n3w4p2 ui-6s0dn4 ui-l56j7k ui-1e6avla ui-a44r0r ui-fungia ui-1dmgsgi",
      children: PB(vuk, {})
    })
  }), a = yn(KKr.duration, Pp.label, Pp.medium, Pp.tabular), e[5] = o, e[6] = a) : (o = e[5], a = e[6]);
  let l;
  e[7] !== n.duration ? (l = PB("span", {
    ...a,
    children: n.duration
  }), e[7] = n.duration, e[8] = l) : l = e[8];
  let c;
  e[9] !== s || e[10] !== l ? (c = WTn(fqp, {
    children: [s, o, l]
  }), e[9] = s, e[10] = l, e[11] = c) : c = e[11];
  const u = c;
  let d;
  e[12] !== n.alt || e[13] !== u || e[14] !== r ? (d = r ? PB("a", {
    href: r,
    target: "_blank",
    rel: "noreferrer noopener",
    title: n.alt,
    className: "ui-1n2onr6 ui-1lliihq ui-h8yej3 ui-b3r6kr ui-4pepcl ui-1x50nob ui-14w3kke ui-pi5jss ui-1heor9g ui-1hl2dhg",
    children: u
  }) : PB("div", {
    className: "ui-1n2onr6 ui-1lliihq ui-h8yej3 ui-b3r6kr ui-4pepcl ui-1x50nob ui-14w3kke ui-pi5jss ui-1heor9g ui-1hl2dhg",
    children: u
  }), e[12] = n.alt, e[13] = u, e[14] = r, e[15] = d) : d = e[15];
  let h;
  e[16] !== n.caption ? (h = n.caption && PB("figcaption", {
    ...yn(KKr.caption, Pp.label, Pp.regular, Pp.inkTertiary),
    children: n.caption
  }), e[16] = n.caption, e[17] = h) : h = e[17];
  let p;
  return e[18] !== d || e[19] !== h ? (p = WTn("figure", {
    className: "ui-1ghz6dp",
    "data-document-block": "video",
    children: [d, h]
  }), e[18] = d, e[19] = h, e[20] = p) : p = e[20], p;
}
function buk(t) {
  const e = QSi(12),
    {
      lead: n
    } = t;
  let i;
  e[0] !== n.brand || e[1] !== n.kind ? (i = n.kind === "brand" && PB("span", {
    ...yn(Pp.body2, Pp.medium, Pp.inkSecondary),
    children: yqp[n.brand] ?? "\u2197"
  }), e[0] = n.brand, e[1] = n.kind, e[2] = i) : i = e[2];
  let r;
  e[3] !== n.kind || e[4] !== n.src ? (r = n.kind === "thumb" && RGp(n.src) && PB("img", {
    src: n.src,
    alt: "",
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r",
    draggable: !1
  }), e[3] = n.kind, e[4] = n.src, e[5] = r) : r = e[5];
  let s;
  e[6] !== n.kind ? (s = n.kind === "icon" && PB("span", {
    ...yn(Pp.body2, Pp.inkSecondary),
    children: "\u2197"
  }), e[6] = n.kind, e[7] = s) : s = e[7];
  let o;
  return e[8] !== i || e[9] !== r || e[10] !== s ? (o = WTn("span", {
    className: "ui-78zum5 ui-1td3qas ui-10w6t97 ui-2lah0s ui-6s0dn4 ui-l56j7k ui-b3r6kr ui-ur7f20 ui-1x50nob ui-14w3kke",
    children: [i, r, s]
  }), e[8] = i, e[9] = r, e[10] = s, e[11] = o) : o = e[11], o;
}
function yuk() {
  const t = QSi(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = PB("svg", {
    width: 12,
    height: 12,
    viewBox: "0 0 12 12",
    "aria-hidden": !0,
    children: PB("path", {
      d: "M3.5 2.5h6v6M9.5 2.5l-7 7",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.25,
      strokeLinecap: "round"
    })
  }), t[0] = e) : e = t[0], e;
}
function Suk(t) {
  const e = QSi(7),
    {
      data: n
    } = t;
  let i;
  if (e[0] !== n.links || e[1] !== n.numbered) {
    let s;
    e[3] !== n.numbered ? (s = (o, a) => {
      const l = AGp(o.href),
        c = WTn(fqp, {
          children: [n.numbered && PB("span", {
            ...yn(KKr.linkNumber, Pp.label, Pp.medium, Pp.tabular, Pp.inkTertiary),
            children: a + 1
          }), o.lead && PB(buk, {
            lead: o.lead
          }), PB("span", {
            className: "ui-euugli ui-98rzlu",
            children: WTn("span", {
              ...yn(not.column),
              children: [PB("span", {
                ...yn(Pp.body1, Pp.regular, Pp.truncate, Pp.ink),
                children: o.title
              }), WTn("span", {
                ...yn(Pp.label, Pp.regular, Pp.truncate, Pp.inkTertiary),
                children: [o.site, o.date && ` \xB7 ${o.date}`]
              })]
            })
          }), PB("span", {
            className: "ui-2lah0s ui-1rrbmv7",
            children: PB(yuk, {})
          })]
        }),
        u = {
          0: {
            className: "ui-78zum5 ui-6s0dn4 ui-883omv ui-1q4ynmn ui-4hv7ue ui-1y0btm7 ui-3a4ul3 ui-1vvogim ui-nuq7ks ui-f18ygs ui-1heor9g ui-1hl2dhg ui-1ypdohk ui-jbqb8w ui-1xgckil"
          },
          1: {
            className: "ui-78zum5 ui-6s0dn4 ui-883omv ui-1q4ynmn ui-4hv7ue ui-1y0btm7 ui-3a4ul3 ui-1vvogim ui-nuq7ks ui-1heor9g ui-1hl2dhg ui-1ypdohk ui-jbqb8w ui-1xgckil ui-163pfp"
          }
        }[!!(o.lead && !n.numbered) << 0];
      return l ? PB("a", {
        href: l,
        target: "_blank",
        rel: "noreferrer noopener",
        title: o.title,
        ...u,
        children: c
      }, `${o.title}-${a}`) : PB("span", {
        title: o.title,
        ...u,
        children: c
      }, `${o.title}-${a}`);
    }, e[3] = n.numbered, e[4] = s) : s = e[4], i = n.links.map(s), e[0] = n.links, e[1] = n.numbered, e[2] = i;
  } else i = e[2];
  let r;
  return e[5] !== i ? (r = PB("div", {
    className: "ui-78zum5 ui-dt5ytf ui-17d4w8g",
    "data-document-block": "links",
    children: i
  }), e[5] = i, e[6] = r) : r = e[6], r;
}
var KKr,
  gqp,
  vqp,
  _qp,
  bqp,
  yqp,
  kuk = L({
    "media.js"() {
      "use strict";

      E(), Za(), qSi(), KKr = {
        duration: {
          kVAEAm: "ui-10l6tqk",
          kCIrl2: "ui-19up5dg",
          krVfgx: "ui-qo3gd",
          kaIpWk: "ui-1kogg8i",
          kWkggS: "ui-8qq8ib",
          kg3NbH: "ui-1xijbu4",
          kMwMTN: "ui-fungia",
          $$css: !0
        },
        caption: {
          keoZOQ: "ui-1k70j0n",
          $$css: !0
        },
        linkNumber: {
          kzqmXN: "ui-smyaan",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, gqp = t => d$(t) && SP(t.src) && SP(t.alt) && SP(t.duration) && Qne(t.href, SP) && Qne(t.caption, SP), vqp = t => d$(t) && (t.kind === "brand" && SP(t.brand) || t.kind === "thumb" && SP(t.src) || t.kind === "icon" && SP(t.name)), _qp = t => d$(t) && SP(t.title) && SP(t.site) && SP(t.href) && Qne(t.date, SP) && Qne(t.lead, vqp), bqp = t => d$(t) && Kwe(t.links, _qp) && Qne(t.numbered, WKr), yqp = {
        github: "G",
        figma: "F",
        notion: "N",
        slack: "S"
      };
    }
  });
import { jsxs as YKr, jsx as XKr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wuk } from "./react-runtime/react/esm-compiler-runtime-production.js";