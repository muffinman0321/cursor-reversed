function dF(e, t, r, o) {
  switch (e.code) {
    case "AMOUNT_FORMAT":
      return t(o === "USD" ? "Enter a dollar amount" : "Enter a valid amount");
    case "BELOW_MINIMUM":
      return t("Minimum top-up is {amount}", {
        amount: mo(e.limit, r, {
          trailingZeroDisplay: "stripIfInteger"
        })
      });
    case "ABOVE_MAXIMUM":
      return t("Keep this at or below {amount}", {
        amount: mo(e.limit, r, {
          trailingZeroDisplay: "stripIfInteger"
        })
      });
    case "CAP_BELOW_AMOUNT":
      return t("Monthly limit must be at least one top-up");
    case "THRESHOLD_NOT_BELOW_AMOUNT":
      return Vy(e, t);
    default:
      return e;
  }
}
a(dF, "topUpIssueMessage");
function Fy(e, t) {
  switch (e.kind) {
    case "rule-issue":
      return Vy(e.issue, t);
    case "declined":
      return e.retriable ? t("The payment did not go through. Try again or use another card.") : t("The payment could not be completed.");
    case "error":
      return e.code === "PERMISSION_DENIED" ? t("Only a billing admin can manage credits for this account") : e.code === "RATE_LIMITED" ? t("Too many top-ups in a short time. Try again later.") : e.code === "PAYMENT_METHOD_REQUIRED" ? t("Add a payment method first.") : t("The request could not be completed");
    default:
      return e;
  }
}
a(Fy, "topUpFailureMessage");
function Vy(e, t) {
  switch (e.code) {
    case "THRESHOLD_NOT_BELOW_AMOUNT":
      return t("Top-up amount must be greater than the minimum balance you set");
    default:
      return e.code;
  }
}
a(Vy, "ruleSaveIssueMessage"), xr(), fo(), Hn(), ot();
function lf(e) {
  return et(e.defaultTagName ?? "div", e, e);
}
a(lf, "useRender");
var By = UW({});
function ci(e) {
  const t = jW(null);
  return t.current === null && (t.current = e()), t.current;
}
a(ci, "useConstant");
var AJ = typeof window < "u",
  ks = AJ ? HW : zW,
  uf = WW(null);
function df(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
a(df, "addUniqueItem");
function si(e, t) {
  const r = e.indexOf(t);
  r > -1 && e.splice(r, 1);
}
a(si, "removeItem");
var wn = a((e, t, r) => r > t ? t : r < e ? e : r, "clamp"),
  Pl = a(() => {}, "warning"),
  ta = a(() => {}, "invariant");
typeof process < "u";
var Ra = {},
  Uy = a(e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), "isNumericalString"),
  jy = a(e => typeof e == "object" && e !== null, "isObject"),
  Hy = a(e => /^0[^.\s]+$/u.test(e), "isZeroValueString");
function zy(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
a(zy, "memo");
var yn = a(e => e, "noop"),
  Nl = a((...e) => e.reduce((t, r) => o => r(t(o))), "pipe"),
  Is = a((e, t, r) => {
    const o = t - e;
    return o ? (r - e) / o : 1;
  }, "progress"),
  pf = class {
    static {
      a(this, "SubscriptionManager");
    }
    constructor() {
      this.subscriptions = [];
    }
    add(e) {
      return df(this.subscriptions, e), () => this.remove(e);
    }
    remove(e) {
      si(this.subscriptions, e);
    }
    notify(e, t, r) {
      const o = this.subscriptions.length;
      if (o) if (o === 1) this.subscriptions[0](e, t, r);else for (let n = 0; n < o; n++) {
        const i = this.subscriptions[n];
        i && i(e, t, r);
      }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  },
  ho = a(e => e * 1e3, "secondsToMilliseconds"),
  Yo = a(e => e / 1e3, "millisecondsToSeconds"),
  pF = a((e, t) => t ? e * (1e3 / t) : 0, "velocityPerSecond"),
  PJ = a((e, t, r) => {
    const o = t - e;
    return ((r - e) % o + o) % o + e;
  }, "wrap"),
  fF = a((e, t, r) => (((1 - 3 * r + 3 * t) * e + (3 * r - 6 * t)) * e + 3 * t) * e, "calcBezier"),
  NJ = 1e-7,
  MJ = 12;
function hF(e, t, r, o, n) {
  let i,
    c,
    s = 0;
  do c = t + (r - t) / 2, i = fF(c, o, n) - e, i > 0 ? r = c : t = c; while (Math.abs(i) > NJ && ++s < MJ);
  return c;
}
a(hF, "binarySubdivide");
function Ts(e, t, r, o) {
  if (e === t && r === o) return yn;
  const n = a(i => hF(i, 0, 1, e, r), "getTForX");
  return i => i === 0 || i === 1 ? i : fF(n(i), t, o);
}
a(Ts, "cubicBezier");
var xF = a(e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, "mirrorEasing"),
  Gy = a(e => t => 1 - e(1 - t), "reverseEasing"),
  gF = Ts(.33, 1.53, .69, .99),
  Ky = Gy(gF),
  vF = xF(Ky),
  bF = a(e => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * Ky(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))), "anticipate"),
  Wy = a(e => 1 - Math.sin(Math.acos(e)), "circIn"),
  wF = Gy(Wy),
  yF = xF(Wy),
  _J = Ts(.42, 0, 1, 1),
  OJ = Ts(0, 0, .58, 1),
  $y = Ts(.42, 0, .58, 1),
  SF = a(e => Array.isArray(e) && typeof e[0] != "number", "isEasingArray");
function Yy(e, t) {
  return SF(e) ? e[PJ(0, e.length, t)] : e;
}
a(Yy, "getEasingForSegment");
var CF = a(e => Array.isArray(e) && typeof e[0] == "number", "isBezierDefinition"),
  EF = {
    linear: yn,
    easeIn: _J,
    easeInOut: $y,
    easeOut: OJ,
    circIn: Wy,
    circInOut: yF,
    circOut: wF,
    backIn: Ky,
    backInOut: vF,
    backOut: gF,
    anticipate: bF
  },
  DJ = a(e => typeof e == "string", "isValidEasing"),
  kF = a(e => {
    if (CF(e)) {
      ta(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
      const [t, r, o, n] = e;
      return Ts(t, r, o, n);
    } else if (DJ(e)) return ta(EF[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), EF[e];
    return e;
  }, "easingDefinitionToFunction"),
  ff = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
function IF(e) {
  let t = new Set(),
    r = new Set(),
    o = !1,
    n = !1;
  const i = new Set();
  let c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function s(l) {
    i.has(l) && (r.add(l), e()), l(c);
  }
  a(s, "triggerCallback");
  const m = {
    schedule: a((l, u = !1, d = !1) => {
      const h = d && o ? t : r;
      return u && i.add(l), h.add(l), l;
    }, "schedule"),
    cancel: a(l => {
      r.delete(l), i.delete(l);
    }, "cancel"),
    process: a(l => {
      if (c = l, o) {
        n = !0;
        return;
      }
      o = !0;
      const u = t;
      t = r, r = u, t.forEach(s), t.clear(), o = !1, n && (n = !1, m.process(l));
    }, "process")
  };
  return m;
}
a(IF, "createRenderStep");
var LJ = 40;
function Xy(e, t) {
  let r = !1,
    o = !0;
  const n = {
      delta: 0,
      timestamp: 0,
      isProcessing: !1
    },
    i = a(() => r = !0, "flagRunNextFrame"),
    c = ff.reduce((y, b) => (y[b] = IF(i), y), {}),
    {
      setup: s,
      read: m,
      resolveKeyframes: l,
      preUpdate: u,
      update: d,
      preRender: p,
      render: h,
      postRender: f
    } = c,
    g = a(() => {
      const y = Ra.useManualTiming,
        b = y ? n.timestamp : performance.now();
      r = !1, y || (n.delta = o ? 1e3 / 60 : Math.max(Math.min(b - n.timestamp, LJ), 1)), n.timestamp = b, n.isProcessing = !0, s.process(n), m.process(n), l.process(n), u.process(n), d.process(n), p.process(n), h.process(n), f.process(n), n.isProcessing = !1, r && t && (o = !1, e(g));
    }, "processBatch"),
    x = a(() => {
      r = !0, o = !0, n.isProcessing || e(g);
    }, "wake");
  return {
    schedule: ff.reduce((y, b) => {
      const C = c[b];
      return y[b] = (I, E = !1, S = !1) => (r || x(), C.schedule(I, E, S)), y;
    }, {}),
    cancel: a(y => {
      for (let b = 0; b < ff.length; b++) c[ff[b]].cancel(y);
    }, "cancel"),
    state: n,
    steps: c
  };
}
a(Xy, "createRenderBatcher");
var {
    schedule: Pt,
    cancel: Aa,
    state: Pr,
    steps: qy
  } = Xy(typeof requestAnimationFrame < "u" ? requestAnimationFrame : yn, !0),
  hf;
function TF() {
  hf = void 0;
}
a(TF, "clearTime");
var Br = {
    now: a(() => (hf === void 0 && Br.set(Pr.isProcessing || Ra.useManualTiming ? Pr.timestamp : performance.now()), hf), "now"),
    set: a(e => {
      hf = e, queueMicrotask(TF);
    }, "set")
  },
  Rs = a(e => Math.round(e * 1e5) / 1e5, "sanitize"),
  RF = a(e => t => typeof t == "string" && t.startsWith(e), "checkStringStartsWith"),
  AF = RF("--"),
  FJ = RF("var(--"),
  Zy = a(e => FJ(e) ? VJ.test(e.split("/*")[0].trim()) : !1, "isCSSVariableToken"),
  VJ = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Qy(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
a(Qy, "containsCSSVariable");
var As = {
    test: a(e => typeof e == "number", "test"),
    parse: parseFloat,
    transform: a(e => e, "transform")
  },
  Ml = {
    ...As,
    transform: a(e => wn(0, 1, e), "transform")
  },
  xf = {
    ...As,
    default: 1
  },
  Jy = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function PF(e) {
  return e == null;
}
a(PF, "isNullish");
var BJ = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  e1 = a((e, t) => r => !!(typeof r == "string" && BJ.test(r) && r.startsWith(e) || t && !PF(r) && Object.prototype.hasOwnProperty.call(r, t)), "isColorString"),
  NF = a((e, t, r) => o => {
    if (typeof o != "string") return o;
    const [n, i, c, s] = o.match(Jy);
    return {
      [e]: parseFloat(n),
      [t]: parseFloat(i),
      [r]: parseFloat(c),
      alpha: s !== void 0 ? parseFloat(s) : 1
    };
  }, "splitColor"),
  UJ = a(e => wn(0, 255, e), "clampRgbUnit"),
  t1 = {
    ...As,
    transform: a(e => Math.round(UJ(e)), "transform")
  },
  Ji = {
    test: e1("rgb", "red"),
    parse: NF("red", "green", "blue"),
    transform: a(({
      red: e,
      green: t,
      blue: r,
      alpha: o = 1
    }) => "rgba(" + t1.transform(e) + ", " + t1.transform(t) + ", " + t1.transform(r) + ", " + Rs(Ml.transform(o)) + ")", "transform")
  };
function MF(e) {
  let t = "",
    r = "",
    o = "",
    n = "";
  return e.length > 5 ? (t = e.substring(1, 3), r = e.substring(3, 5), o = e.substring(5, 7), n = e.substring(7, 9)) : (t = e.substring(1, 2), r = e.substring(2, 3), o = e.substring(3, 4), n = e.substring(4, 5), t += t, r += r, o += o, n += n), {
    red: parseInt(t, 16),
    green: parseInt(r, 16),
    blue: parseInt(o, 16),
    alpha: n ? parseInt(n, 16) / 255 : 1
  };
}
a(MF, "parseHex");
var r1 = {
    test: e1("#"),
    parse: MF,
    transform: Ji.transform
  },
  _l = a(e => ({
    test: a(t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1, "test"),
    parse: parseFloat,
    transform: a(t => `${t}${e}`, "transform")
  }), "createUnitType"),
  Pa = _l("deg"),
  ra = _l("%"),
  Be = _l("px"),
  jJ = _l("vh"),
  HJ = _l("vw"),
  _F = {
    ...ra,
    parse: a(e => ra.parse(e) / 100, "parse"),
    transform: a(e => ra.transform(e * 100), "transform")
  },
  Ps = {
    test: e1("hsl", "hue"),
    parse: NF("hue", "saturation", "lightness"),
    transform: a(({
      hue: e,
      saturation: t,
      lightness: r,
      alpha: o = 1
    }) => "hsla(" + Math.round(e) + ", " + ra.transform(Rs(t)) + ", " + ra.transform(Rs(r)) + ", " + Rs(Ml.transform(o)) + ")", "transform")
  },
  Cr = {
    test: a(e => Ji.test(e) || r1.test(e) || Ps.test(e), "test"),
    parse: a(e => Ji.test(e) ? Ji.parse(e) : Ps.test(e) ? Ps.parse(e) : r1.parse(e), "parse"),
    transform: a(e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Ji.transform(e) : Ps.transform(e), "transform"),
    getAnimatableNone: a(e => {
      const t = Cr.parse(e);
      return t.alpha = 0, Cr.transform(t);
    }, "getAnimatableNone")
  },
  zJ = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
  OF = new RegExp(Jy.source),
  DF = new RegExp(zJ.source, "i");
function LF(e) {
  return isNaN(e) && typeof e == "string" && (OF.test(e) || DF.test(e));
}
a(LF, "test");
var FF = "number",
  VF = "color",
  GJ = "var",
  KJ = "var(",
  BF = "${}",
  WJ = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function UF(e) {
  const t = e.toString();
  return OF.test(t) || DF.test(t);
}
a(UF, "hasComplexValues");
function Ns(e) {
  const t = e.toString(),
    r = [],
    o = {
      color: [],
      number: [],
      var: []
    },
    n = [];
  let i = 0;
  const s = t.replace(WJ, m => (Cr.test(m) ? (o.color.push(i), n.push(VF), r.push(Cr.parse(m))) : m.startsWith(KJ) ? (o.var.push(i), n.push(GJ), r.push(m)) : (o.number.push(i), n.push(FF), r.push(parseFloat(m))), ++i, BF)).split(BF);
  return {
    values: r,
    split: s,
    indexes: o,
    types: n
  };
}
a(Ns, "analyseComplexValue");
function jF(e) {
  return Ns(e).values;
}
a(jF, "parseComplexValue");
function o1({
  split: e,
  types: t
}) {
  const r = e.length;
  return o => {
    let n = "";
    for (let i = 0; i < r; i++) if (n += e[i], o[i] !== void 0) {
      const c = t[i];
      c === FF ? n += Rs(o[i]) : c === VF ? n += Cr.transform(o[i]) : n += o[i];
    }
    return n;
  };
}
a(o1, "buildTransformer");
function HF(e) {
  return o1(Ns(e));
}
a(HF, "createTransformer");
var $J = a(e => typeof e == "number" ? 0 : Cr.test(e) ? Cr.getAnimatableNone(e) : e, "convertNumbersToZero"),
  YJ = a((e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : $J(e), "convertToZero");
function zF(e) {
  const t = Ns(e);
  return o1(t)(t.values.map((o, n) => YJ(o, t.split[n])));
}
a(zF, "getAnimatableNone");
var Mo = {
  test: LF,
  parse: jF,
  createTransformer: HF,
  getAnimatableNone: zF
};
function gf(e, t, r) {
  return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? e + (t - e) * 6 * r : r < 1 / 2 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e;
}
a(gf, "hueToRgb");
function GF({
  hue: e,
  saturation: t,
  lightness: r,
  alpha: o
}) {
  e /= 360, t /= 100, r /= 100;
  let n = 0,
    i = 0,
    c = 0;
  if (!t) n = i = c = r;else {
    const s = r < .5 ? r * (1 + t) : r + t - r * t,
      m = 2 * r - s;
    n = gf(m, s, e + 1 / 3), i = gf(m, s, e), c = gf(m, s, e - 1 / 3);
  }
  return {
    red: Math.round(n * 255),
    green: Math.round(i * 255),
    blue: Math.round(c * 255),
    alpha: o
  };
}
a(GF, "hslaToRgba");
function Ol(e, t) {
  return r => r > 0 ? t : e;
}
a(Ol, "mixImmediate");
var Ft = a((e, t, r) => e + (t - e) * r, "mixNumber"),
  n1 = a((e, t, r) => {
    const o = e * e,
      n = r * (t * t - o) + o;
    return n < 0 ? 0 : Math.sqrt(n);
  }, "mixLinearColor"),
  XJ = [r1, Ji, Ps],
  qJ = a(e => XJ.find(t => t.test(e)), "getColorType");
function a1(e) {
  const t = qJ(e);
  if (!t) return Pl(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
  let r = t.parse(e);
  return t === Ps && (r = GF(r)), r;
}
a(a1, "asRGBA");
var KF = a((e, t) => {
    const r = a1(e),
      o = a1(t);
    if (!r || !o) return Ol(e, t);
    const n = {
      ...r
    };
    return i => (n.red = n1(r.red, o.red, i), n.green = n1(r.green, o.green, i), n.blue = n1(r.blue, o.blue, i), n.alpha = Ft(r.alpha, o.alpha, i), Ji.transform(n));
  }, "mixColor"),
  i1 = new Set(["none", "hidden"]);
function WF(e, t) {
  return i1.has(e) ? r => r <= 0 ? e : t : r => r >= 1 ? t : e;
}
a(WF, "mixVisibility");
function $F(e, t) {
  return r => Ft(e, t, r);
}
a($F, "mixNumber");
function vf(e) {
  return typeof e == "number" ? $F : typeof e == "string" ? Zy(e) ? Ol : Cr.test(e) ? KF : ZJ : Array.isArray(e) ? c1 : typeof e == "object" ? Cr.test(e) ? KF : YF : Ol;
}
a(vf, "getMixer");
function c1(e, t) {
  const r = [...e],
    o = r.length,
    n = e.map((i, c) => vf(i)(i, t[c]));
  return i => {
    for (let c = 0; c < o; c++) r[c] = n[c](i);
    return r;
  };
}
a(c1, "mixArray");
function YF(e, t) {
  const r = {
      ...e,
      ...t
    },
    o = {};
  for (const n in r) e[n] !== void 0 && t[n] !== void 0 && (o[n] = vf(e[n])(e[n], t[n]));
  return n => {
    for (const i in o) r[i] = o[i](n);
    return r;
  };
}
a(YF, "mixObject");
function XF(e, t) {
  const r = [],
    o = {
      color: 0,
      var: 0,
      number: 0
    };
  for (let n = 0; n < t.values.length; n++) {
    const i = t.types[n],
      c = e.indexes[i][o[i]],
      s = e.values[c] ?? 0;
    r[n] = s, o[i]++;
  }
  return r;
}
a(XF, "matchOrder");
var ZJ = a((e, t) => {
    const r = Mo.createTransformer(t),
      o = Ns(e),
      n = Ns(t);
    return o.indexes.var.length === n.indexes.var.length && o.indexes.color.length === n.indexes.color.length && o.indexes.number.length >= n.indexes.number.length ? i1.has(e) && !n.values.length || i1.has(t) && !o.values.length ? WF(e, t) : Nl(c1(XF(o, n), n.values), r) : (Pl(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Ol(e, t));
  }, "mixComplex"),
  qF = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function ZF(e, t) {
  const r = qF.exec(e);
  if (!r) return;
  const o = qF.exec(t);
  if (!o || r[2] !== o[2]) return;
  const n = r[2],
    i = parseFloat(r[1]),
    c = parseFloat(o[1]);
  return s => Rs(Ft(i, c, s)) + n;
}
a(ZF, "mixUnit");
function bf(e, t, r) {
  if (typeof e == "number" && typeof t == "number" && typeof r == "number") return Ft(e, t, r);
  if (typeof e == "string" && typeof t == "string") {
    const n = ZF(e, t);
    if (n) return n;
  }
  return vf(e)(e, t);
}
a(bf, "mix");
var QJ = a(e => {
    const t = a(({
      timestamp: r
    }) => e(r), "passTimestamp");
    return {
      start: a((r = !0) => Pt.update(t, r), "start"),
      stop: a(() => Aa(t), "stop"),
      now: a(() => Pr.isProcessing ? Pr.timestamp : Br.now(), "now")
    };
  }, "frameloopDriver"),
  QF = a((e, t, r = 10) => {
    let o = "";
    const n = Math.max(Math.round(t / r), 2);
    for (let i = 0; i < n; i++) o += Math.round(e(i / (n - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${o.substring(0, o.length - 2)})`;
  }, "generateLinearEasing"),
  s1 = 2e4;
function wf(e, t = 50, r = s1, o) {
  let n = 0,
    i = e.next(n);
  for (o?.push(i.value); !i.done && n < r;) n += t, i = e.next(n), o?.push(i.value);
  return n >= r ? 1 / 0 : n;
}
a(wf, "calcGeneratorDuration");
function m1(e, t = 100, r) {
  const o = r({
      ...e,
      keyframes: [0, t]
    }),
    n = Math.min(wf(o), s1);
  return {
    type: "keyframes",
    ease: a(i => o.next(n * i).value / t, "ease"),
    duration: Yo(n)
  };
}
a(m1, "createGeneratorEasing");
var Nr = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  duration: 800,
  bounce: .3,
  visualDuration: .3,
  restSpeed: {
    granular: .01,
    default: 2
  },
  restDelta: {
    granular: .005,
    default: .5
  },
  minDuration: .01,
  maxDuration: 10,
  minDamping: .05,
  maxDamping: 1
};
function yf(e, t) {
  return e * Math.sqrt(1 - t * t);
}
a(yf, "calcAngularFreq");
var JJ = 12;
function JF(e, t, r) {
  let o = r;
  for (let n = 1; n < JJ; n++) o = o - e(o) / t(o);
  return o;
}
a(JF, "approximateRoot");
var l1 = .001;
function eV({
  duration: e = Nr.duration,
  bounce: t = Nr.bounce
}) {
  let r, o;
  Pl(e <= ho(Nr.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let n = 1 - t;
  n = wn(Nr.minDamping, Nr.maxDamping, n), e = wn(Nr.minDuration, Nr.maxDuration, Yo(e)), n < 1 ? (r = a(m => {
    const l = m * n,
      u = l * e,
      d = yf(m, n),
      p = Math.exp(-u);
    return l1 - l / d * p;
  }, "envelope"), o = a(m => {
    const u = m * n * e,
      d = n * n * m * m * e,
      p = Math.exp(-u),
      h = yf(m * m, n);
    return (-r(m) + l1 > 0 ? -1 : 1) * -d * p / h;
  }, "derivative")) : (r = a(m => {
    const l = Math.exp(-m * e),
      u = m * e + 1;
    return -l1 + l * u;
  }, "envelope"), o = a(m => {
    const l = Math.exp(-m * e),
      u = -m * (e * e);
    return l * u;
  }, "derivative"));
  const i = 5 / e,
    c = JF(r, o, i),
    s = c * c;
  return {
    stiffness: s,
    damping: n * 2 * Math.sqrt(s),
    duration: ho(e)
  };
}
a(eV, "findSpring");
var u1 = a((e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0, "isValidPhysics");
function Sf(e, t) {
  if (u1(e, t)) return e;
}
a(Sf, "resolvePhysics");
function tV(e) {
  const t = Sf(e.stiffness),
    r = Sf(e.damping, !0),
    o = Sf(e.mass),
    n = {
      ...e,
      stiffness: t ?? Nr.stiffness,
      damping: r ?? Nr.damping,
      mass: o ?? Nr.mass,
      isResolvedFromDuration: !1,
      isTimeDefined: (t ?? r ?? o) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
    };
  if (n.isTimeDefined) {
    if (e.visualDuration) {
      const i = 2 * Math.PI / (e.visualDuration * 1.2);
      n.stiffness = i * i, n.damping = 2 * wn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(n.stiffness);
    } else Object.assign(n, eV(n)), n.isResolvedFromDuration = !0;
    (!u1(n.stiffness) || !u1(n.damping, !0)) && (n.stiffness = Nr.stiffness, n.damping = Nr.damping);
  }
  return n;
}
a(tV, "getSpringOptions");
function Ms(e = Nr.visualDuration, t = Nr.bounce) {
  const r = typeof e != "object" ? {
      visualDuration: e,
      keyframes: [0, 1],
      bounce: t
    } : e,
    o = r.keyframes[0],
    n = r.keyframes[r.keyframes.length - 1],
    i = {
      done: !1,
      value: o
    },
    {
      stiffness: c,
      damping: s,
      mass: m,
      duration: l,
      isResolvedFromDuration: u,
      isTimeDefined: d
    } = tV({
      ...r
    }),
    p = a(E => d ? 0 : -Yo(E), "inheritVelocity"),
    h = s / (2 * Math.sqrt(c * m)),
    f = Yo(Math.sqrt(c / m)),
    g = h * f,
    x = {
      target: n,
      delta: n - o,
      velocity: p(r.velocity || 0) || 0,
      restSpeed: 0,
      restDelta: 0
    },
    v = a(() => {
      const E = Math.abs(x.delta) < 5;
      x.restSpeed = r.restSpeed || (E ? Nr.restSpeed.granular : Nr.restSpeed.default), x.restDelta = r.restDelta || (E ? Nr.restDelta.granular : Nr.restDelta.default);
    }, "setRestThresholds");
  v();
  let w, y, b;
  if (h < 1) {
    const E = yf(f, h),
      S = {
        A: 0,
        sinC: 0,
        cosC: 0,
        t: -1,
        env: 0,
        sin: 0,
        cos: 0
      };
    b = a(() => {
      S.A = (x.velocity + g * x.delta) / E, S.sinC = g * S.A + x.delta * E, S.cosC = g * x.delta - S.A * E;
    }, "update");
    const T = a(k => {
      k !== S.t && (S.t = k, S.env = Math.exp(-g * k), S.sin = Math.sin(E * k), S.cos = Math.cos(E * k));
    }, "sample");
    w = a(k => (T(k), x.target - S.env * (S.A * S.sin + x.delta * S.cos)), "resolveSpring"), y = a(k => (T(k), S.env * (S.sinC * S.sin + S.cosC * S.cos)), "resolveVelocity");
  } else if (h === 1) {
    w = a(S => x.target - Math.exp(-f * S) * (x.delta + (x.velocity + f * x.delta) * S), "resolveSpring");
    const E = {
      C: 0
    };
    b = a(() => {
      E.C = x.velocity + f * x.delta;
    }, "update"), y = a(S => Math.exp(-f * S) * (f * E.C * S - x.velocity), "resolveVelocity");
  } else {
    const E = f * Math.sqrt(h * h - 1);
    w = a(T => {
      const k = Math.exp(-g * T),
        A = Math.min(E * T, 300);
      return x.target - k * ((x.velocity + g * x.delta) * Math.sinh(A) + E * x.delta * Math.cosh(A)) / E;
    }, "resolveSpring");
    const S = {
      P: 0,
      sinh: 0,
      cosh: 0
    };
    b = a(() => {
      S.P = (x.velocity + g * x.delta) / E, S.sinh = g * S.P - x.delta * E, S.cosh = g * x.delta - S.P * E;
    }, "update"), y = a(T => {
      const k = Math.exp(-g * T),
        A = Math.min(E * T, 300);
      return k * (S.sinh * Math.sinh(A) + S.cosh * Math.cosh(A));
    }, "resolveVelocity");
  }
  b();
  const C = u && l || null,
    I = {
      calculatedDuration: C,
      retarget: a((E, S) => {
        x.target = E[E.length - 1], x.delta = x.target - E[0], x.velocity = p(S), r.restSpeed && r.restDelta || v(), I.calculatedDuration = C, i.done = !1, b();
      }, "retarget"),
      velocity: a(E => ho(y(E)), "velocity"),
      next: a(E => {
        const S = w(E);
        if (u) i.done = E >= l;else {
          const T = ho(y(E));
          i.done = Math.abs(T) <= x.restSpeed && Math.abs(x.target - S) <= x.restDelta;
        }
        return i.value = i.done ? x.target : S, i;
      }, "next"),
      toString: a(() => {
        const E = Math.min(wf(I), s1),
          S = QF(T => I.next(E * T).value, E, 30);
        return E + "ms " + S;
      }, "toString"),
      toTransition: a(() => {}, "toTransition")
    };
  return I;
}
a(Ms, "spring"), Ms.applyToOptions = e => {
  const t = m1(e, 100, Ms);
  return e.ease = t.ease, e.duration = ho(t.duration), e.type = "keyframes", e;
};
function Cf({
  keyframes: e,
  velocity: t = 0,
  power: r = .8,
  timeConstant: o = 325,
  bounceDamping: n = 10,
  bounceStiffness: i = 500,
  modifyTarget: c,
  min: s,
  max: m,
  restDelta: l = .5,
  restSpeed: u
}) {
  const d = e[0],
    p = {
      done: !1,
      value: d
    },
    h = a(E => E < s || E > m, "isOutOfBounds"),
    f = a(E => s === void 0 ? m : m === void 0 || Math.abs(s - E) < Math.abs(m - E) ? s : m, "nearestBoundary");
  let g = r * t;
  const x = d + g,
    v = c === void 0 ? x : c(x);
  v !== x && (g = v - d);
  const w = a(E => -g * Math.exp(-E / o), "calcDelta"),
    y = a(E => {
      const S = w(E);
      p.done = Math.abs(S) <= l, p.value = p.done ? v : v + S;
    }, "applyFriction");
  let b, C;
  const I = a(E => {
    h(p.value) && (b = E, C = Ms({
      keyframes: [p.value, f(p.value)],
      velocity: -w(E) / o * 1e3,
      damping: n,
      stiffness: i,
      restDelta: l,
      restSpeed: u
    }));
  }, "checkCatchBoundary");
  return I(0), {
    calculatedDuration: null,
    next: a(E => {
      let S = !1;
      return !C && b === void 0 && (S = !0, y(E), I(E)), b !== void 0 && E >= b ? C.next(E - b) : (!S && y(E), p);
    }, "next")
  };
}
a(Cf, "inertia");
function rV(e, t, r) {
  const o = [],
    n = r || Ra.mix || bf,
    i = e.length - 1;
  for (let c = 0; c < i; c++) {
    let s = n(e[c], e[c + 1]);
    if (t) {
      const m = Array.isArray(t) ? t[c] || yn : t;
      s = Nl(m, s);
    }
    o.push(s);
  }
  return o;
}
a(rV, "createMixers");
function d1(e, t, {
  clamp: r = !0,
  ease: o,
  mixer: n
} = {}) {
  const i = e.length;
  if (ta(i === t.length, "Both input and output ranges must be the same length", "range-length"), i === 1) return () => t[0];
  if (i === 2 && t[0] === t[1]) return () => t[1];
  const c = e[0] === e[1];
  e[0] > e[i - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const s = rV(t, o, n),
    m = s.length,
    l = a(u => {
      if (c && u < e[0]) return t[0];
      let d = 0;
      if (m > 1) for (; d < e.length - 2 && !(u < e[d + 1]); d++);
      const p = Is(e[d], e[d + 1], u);
      return s[d](p);
    }, "interpolator");
  return r ? u => l(wn(e[0], e[i - 1], u)) : l;
}
a(d1, "interpolate");
function p1(e, t) {
  const r = e[e.length - 1];
  for (let o = 1; o <= t; o++) {
    const n = Is(0, t, o);
    e.push(Ft(r, 1, n));
  }
}
a(p1, "fillOffset");
function f1(e) {
  const t = [0];
  return p1(t, e.length - 1), t;
}
a(f1, "defaultOffset");
function oV(e, t) {
  return e.map(r => r * t);
}
a(oV, "convertOffsetToTimes");
function nV(e, t) {
  return e.map(() => t || $y).splice(0, e.length - 1);
}
a(nV, "defaultEasing");
function _s({
  duration: e = 300,
  keyframes: t,
  times: r,
  ease: o = "easeInOut"
}) {
  const n = SF(o) ? o.map(kF) : kF(o) || $y,
    i = {
      done: !1,
      value: t[0]
    };
  if (t.length === 2 && !Array.isArray(n) && (!r || r.length !== 2 || r[0] === 0 && r[1] === 1)) {
    const [m, l] = t,
      u = m === l ? void 0 : (Ra.mix || bf)(m, l);
    return {
      calculatedDuration: e,
      next: a(d => (i.value = u ? u(n(e > 0 ? wn(0, 1, d / e) : 1)) : l, i.done = d >= e, i), "next")
    };
  }
  const c = oV(r && r.length === t.length ? r : f1(t), e),
    s = d1(c, t, {
      ease: Array.isArray(n) ? n : nV(t, n)
    });
  return {
    calculatedDuration: e,
    next: a(m => (i.value = s(m), i.done = m >= e, i), "next")
  };
}
a(_s, "keyframes");
var eee = 5;
function aV(e, t, r) {
  const o = Math.max(t - eee, 0);
  return pF(r - e(o), t - o);
}
a(aV, "getGeneratorVelocity");
function iV(e, t, r = 0) {
  return t <= 0 ? r : e.velocity ? e.velocity(t) : aV(o => e.next(o).value, t, e.next(t).value);
}
a(iV, "calcGeneratorVelocity");
var tee = a(e => e !== null, "isNotNull");
function Dl(e, {
  repeat: t,
  repeatType: r = "loop"
}, o, n = 1) {
  const i = e.filter(tee),
    s = n < 0 || t && r !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return !s || o === void 0 ? i[s] : o;
}
a(Dl, "getFinalKeyframe");
var ree = {
  decay: Cf,
  inertia: Cf,
  tween: _s,
  keyframes: _s,
  spring: Ms
};
function h1(e) {
  typeof e.type == "string" && (e.type = ree[e.type]);
}
a(h1, "replaceTransitionType");
function x1(e, t) {
  return {
    kind: e,
    animation: t,
    timestamp: Br.now(),
    frameTimestamp: Pr.timestamp,
    frameIsProcessing: Pr.isProcessing
  };
}
a(x1, "baseRecord");
function g1(e, t, r) {
  const o = globalThis.__MOTION_INSPECT__;
  if (o) try {
    o({
      ...x1("animation-start", e),
      options: r ? {
        ...t,
        ...r
      } : t
    });
  } catch {}
}
a(g1, "notifyAnimationStart");
function cV(e, t) {
  const r = globalThis.__MOTION_INSPECT__;
  if (r) try {
    r({
      ...x1("layout-animation-start", e),
      node: t
    });
  } catch {}
}
a(cV, "notifyLayoutAnimationStart");
var v1 = class {
    static {
      a(this, "WithPromise");
    }
    constructor() {
      this.isResolved = !1;
    }
    get finished() {
      return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise(e => {
        this._resolve = e;
      })), this._finished;
    }
    updateFinished() {
      this._finished = this._resolve = void 0, this.isResolved = !1;
    }
    notifyFinished() {
      this.isResolved = !0, this._resolve?.();
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
  },
  oee = a(e => e / 100, "percentToProgress"),
  Ef = class extends v1 {
    static {
      a(this, "JSAnimation");
    }
    constructor(e) {
      super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
        done: !1,
        value: void 0
      }, this.stop = () => {
        const {
          motionValue: t
        } = this.options;
        t && t.updatedAt !== Br.now() && this.tick(Br.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
      }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), g1(this, this.options);
    }
    initAnimation() {
      const {
        options: e
      } = this;
      h1(e);
      const {
        type: t = _s,
        repeat: r = 0,
        repeatDelay: o = 0,
        repeatType: n,
        velocity: i = 0
      } = e;
      let {
        keyframes: c
      } = e;
      const s = t || _s;
      s !== _s && typeof c[0] != "number" && (this.mixKeyframes = Nl(oee, bf(c[0], c[1])), c = [0, 100]);
      const m = s(c === e.keyframes ? e : {
        ...e,
        keyframes: c
      });
      n === "mirror" && (this.mirroredGenerator = s({
        ...e,
        keyframes: [...c].reverse(),
        velocity: -i
      })), m.calculatedDuration === null && (m.calculatedDuration = wf(m));
      const {
        calculatedDuration: l
      } = m;
      this.calculatedDuration = l, this.resolvedDuration = l + o, this.totalDuration = this.resolvedDuration * (r + 1) - o, this.generator = m;
    }
    updateTime(e) {
      const t = Math.round(e - this.startTime) * this.playbackSpeed;
      this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = t;
    }
    tick(e, t = !1) {
      const {
        generator: r,
        totalDuration: o,
        mixKeyframes: n,
        mirroredGenerator: i,
        resolvedDuration: c,
        calculatedDuration: s
      } = this;
      if (this.startTime === null) return r.next(0);
      const {
        delay: m = 0,
        keyframes: l,
        repeat: u,
        repeatType: d,
        repeatDelay: p,
        type: h,
        onUpdate: f,
        finalKeyframe: g
      } = this.options;
      this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - o / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
      const x = this.currentTime - m * (this.playbackSpeed >= 0 ? 1 : -1),
        v = this.playbackSpeed >= 0 ? x < 0 : x > o;
      this.currentTime = Math.max(x, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = o);
      let w = this.currentTime,
        y = r;
      if (u) {
        const E = Math.min(this.currentTime, o) / c;
        let S = Math.floor(E),
          T = E % 1;
        !T && E >= 1 && (T = 1), T === 1 && S--, S = Math.min(S, u + 1), !!(S % 2) && (d === "reverse" ? (T = 1 - T, p && (T -= p / c)) : d === "mirror" && (y = i)), w = wn(0, 1, T) * c;
      }
      let b;
      v ? (this.delayState.value = l[0], b = this.delayState) : b = y.next(w), n && !v && (b.value = n(b.value));
      let {
        done: C
      } = b;
      !v && s !== null && (C = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
      const I = this.holdTime === null && (this.state === "finished" || this.state === "running" && C);
      return I && h !== Cf && (b.value = Dl(l, this.options, g, this.speed)), f && f(b.value), I && this.finish(), b;
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
    get duration() {
      return Yo(this.calculatedDuration);
    }
    get iterationDuration() {
      const {
        delay: e = 0
      } = this.options || {};
      return this.duration + Yo(e);
    }
    get time() {
      return Yo(this.currentTime);
    }
    set time(e) {
      e = ho(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
    }
    getGeneratorVelocity() {
      return iV(this.generator, this.currentTime, this.options.velocity);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      const t = this.playbackSpeed !== e;
      t && this.driver && this.updateTime(Br.now()), this.playbackSpeed = e, t && this.driver && (this.time = Yo(this.currentTime));
    }
    play() {
      if (this.isStopped) return;
      const {
        driver: e = QJ,
        startTime: t
      } = this.options;
      this.driver || (this.driver = e(o => this.tick(o))), this.options.onPlay?.();
      const r = this.driver.now();
      this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = t ?? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
    }
    pause() {
      this.state = "paused", this.updateTime(Br.now()), this.holdTime = this.currentTime;
    }
    complete() {
      this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
    }
    finish() {
      this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
    }
    cancel() {
      this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
    }
    teardown() {
      this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
    }
    stopDriver() {
      this.driver && (this.driver.stop(), this.driver = void 0);
    }
    sample(e) {
      return this.startTime = 0, this.tick(e, !0);
    }
    attachTimeline(e) {
      return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
    }
  },
  nee = new Set(["brightness", "contrast", "saturate", "opacity"]);
function sV(e) {
  const [t, r] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [o] = r.match(Jy) || [];
  if (!o) return e;
  const n = r.replace(o, "");
  let i = nee.has(t) ? 1 : 0;
  return o !== r && (i *= 100), t + "(" + i + n + ")";
}
a(sV, "applyDefaultFilter");