function ag(e, t, r) {
  function o(m) {
    return m && m.indexOf("###") > -1 ? m.replace(/###/g, ".") : m;
  }
  a(o, "cleanKey");
  function n() {
    return !e || typeof e == "string";
  }
  a(n, "canNotTraverseDeeper");
  for (var i = typeof t != "string" ? [].concat(t) : t.split("."); i.length > 1;) {
    if (n()) return {};
    var c = o(i.shift());
    if (od.indexOf(c) > -1) return {};
    !e[c] && r && (e[c] = new r()), e = e[c];
  }
  if (n()) return {};
  var s = o(i.shift());
  return od.indexOf(s) > -1 ? {} : {
    obj: e,
    k: s
  };
}
function IT(e, t, r) {
  var o = ag(e, t, Object),
    n = o.obj,
    i = o.k;
  n !== void 0 && (n[i] = r);
}
function TT(e, t) {
  var r = ag(e, t),
    o = r.obj,
    n = r.k;
  if (o) return o[n];
}
function RT(e) {
  return AT.call(PT.call(arguments, 1), function (t) {
    if (t) for (var r = 0, o = Object.keys(t); r < o.length; r++) {
      var n = o[r];
      od.indexOf(n) > -1 || e[n] === void 0 && (e[n] = t[n]);
    }
  }), e;
}
var od,
  ig,
  AT,
  PT,
  EX = N({
    "utils.js"() {
      od = ["__proto__", "constructor", "prototype"], a(ag, "getLastOfPath"), a(IT, "setPath"), a(TT, "getPath"), ig = [], AT = ig.forEach, PT = ig.slice, a(RT, "defaults");
    }
  });
function nd(e, t) {
  const r = t && t.cache ? t.cache : FT,
    o = t && t.serializer ? t.serializer : DT;
  return (t && t.strategy ? t.strategy : MT)(e, {
    cache: r,
    serializer: o
  });
}
function NT(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function cg(e, t, r, o) {
  const n = NT(o) ? o : r(o);
  let i = t.get(n);
  return typeof i > "u" && (i = e.call(this, o), t.set(n, i)), i;
}
function sg(e, t, r) {
  const o = Array.prototype.slice.call(arguments, 3),
    n = r(o);
  let i = t.get(n);
  return typeof i > "u" && (i = e.apply(this, o), t.set(n, i)), i;
}
function ad(e, t, r, o, n) {
  return r.bind(t, e, o, n);
}
function MT(e, t) {
  const r = e.length === 1 ? cg : sg;
  return ad(e, this, r, t.cache.create(), t.serializer);
}
function _T(e, t) {
  return ad(e, this, sg, t.cache.create(), t.serializer);
}
function OT(e, t) {
  return ad(e, this, cg, t.cache.create(), t.serializer);
}
var DT,
  LT,
  FT,
  id,
  kX = N({
    "index.js"() {
      a(nd, "memoize"), a(NT, "isPrimitive"), a(cg, "monadic"), a(sg, "variadic"), a(ad, "assemble"), a(MT, "strategyDefault"), a(_T, "strategyVariadic"), a(OT, "strategyMonadic"), DT = a(function () {
        return JSON.stringify(arguments);
      }, "serializerDefault"), LT = class {
        static {
          a(this, "ObjectWithoutPrototypeCache");
        }
        constructor() {
          this.cache = Object.create(null);
        }
        get(e) {
          return this.cache[e];
        }
        set(e, t) {
          this.cache[e] = t;
        }
      }, FT = {
        create: a(function () {
          return new LT();
        }, "create")
      }, id = {
        variadic: _T,
        monadic: OT
      };
    }
  });
function VT(e) {
  const t = {};
  return e.replace(zT, r => {
    const o = r.length;
    switch (r[0]) {
      case "G":
        t.era = o === 4 ? "long" : o === 5 ? "narrow" : "short";
        break;
      case "y":
        t.year = o === 2 ? "2-digit" : "numeric";
        break;
      case "Y":
      case "u":
      case "U":
      case "r":
        throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
      case "q":
      case "Q":
        throw new RangeError("`q/Q` (quarter) patterns are not supported");
      case "M":
      case "L":
        t.month = ["numeric", "2-digit", "short", "long", "narrow"][o - 1];
        break;
      case "w":
      case "W":
        throw new RangeError("`w/W` (week) patterns are not supported");
      case "d":
        t.day = ["numeric", "2-digit"][o - 1];
        break;
      case "D":
      case "F":
      case "g":
        throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
      case "E":
        t.weekday = o === 4 ? "long" : o === 5 ? "narrow" : "short";
        break;
      case "e":
        if (o < 4) throw new RangeError("`e..eee` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][o - 3];
        break;
      case "c":
        if (o < 4) throw new RangeError("`c..ccc` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][o - 3];
        break;
      case "a":
        t.hour12 = !0;
        break;
      case "b":
      case "B":
        throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");
      case "h":
        t.hourCycle = "h12", t.hour = ["numeric", "2-digit"][o - 1];
        break;
      case "H":
        t.hourCycle = "h23", t.hour = ["numeric", "2-digit"][o - 1];
        break;
      case "K":
        t.hourCycle = "h11", t.hour = ["numeric", "2-digit"][o - 1];
        break;
      case "k":
        t.hourCycle = "h24", t.hour = ["numeric", "2-digit"][o - 1];
        break;
      case "j":
      case "J":
      case "C":
        throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
      case "m":
        t.minute = ["numeric", "2-digit"][o - 1];
        break;
      case "s":
        t.second = ["numeric", "2-digit"][o - 1];
        break;
      case "S":
      case "A":
        throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
      case "z":
        t.timeZoneName = o < 4 ? "short" : "long";
        break;
      case "Z":
      case "O":
      case "v":
      case "V":
      case "X":
      case "x":
        throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
    }
    return "";
  }), t;
}
function BT(e) {
  if (e.length === 0) throw new Error("Number skeleton cannot be empty");
  const t = e.split(GT).filter(o => o.length > 0),
    r = [];
  for (const o of t) {
    let n = o.split("/");
    if (n.length === 0) throw new Error("Invalid number skeleton");
    const [i, ...c] = n;
    for (const s of c) if (s.length === 0) throw new Error("Invalid number skeleton");
    r.push({
      stem: i,
      options: c
    });
  }
  return r;
}
function UT(e) {
  return e.replace(/^(.*?)-/, "");
}
function mg(e) {
  const t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(pg, function (r, o, n) {
    return typeof n != "string" ? (t.minimumSignificantDigits = o.length, t.maximumSignificantDigits = o.length) : n === "+" ? t.minimumSignificantDigits = o.length : o[0] === "#" ? t.maximumSignificantDigits = o.length : (t.minimumSignificantDigits = o.length, t.maximumSignificantDigits = o.length + (typeof n == "string" ? n.length : 0)), "";
  }), t;
}
function lg(e) {
  switch (e) {
    case "sign-auto":
      return {
        signDisplay: "auto"
      };
    case "sign-accounting":
    case "()":
      return {
        currencySign: "accounting"
      };
    case "sign-always":
    case "+!":
      return {
        signDisplay: "always"
      };
    case "sign-accounting-always":
    case "()!":
      return {
        signDisplay: "always",
        currencySign: "accounting"
      };
    case "sign-except-zero":
    case "+?":
      return {
        signDisplay: "exceptZero"
      };
    case "sign-accounting-except-zero":
    case "()?":
      return {
        signDisplay: "exceptZero",
        currencySign: "accounting"
      };
    case "sign-never":
    case "+_":
      return {
        signDisplay: "never"
      };
  }
}
function jT(e) {
  let t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    const r = e.slice(0, 2);
    if (r === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : r === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !fg.test(e)) throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function ug(e) {
  const t = {},
    r = lg(e);
  return r || t;
}
function HT(e) {
  let t = {};
  for (const r of e) {
    switch (r.stem) {
      case "percent":
      case "%":
        t.style = "percent";
        continue;
      case "%x100":
        t.style = "percent", t.scale = 100;
        continue;
      case "currency":
        t.style = "currency", t.currency = r.options[0];
        continue;
      case "group-off":
      case ",_":
        t.useGrouping = !1;
        continue;
      case "precision-integer":
      case ".":
        t.maximumFractionDigits = 0;
        continue;
      case "measure-unit":
      case "unit":
        t.style = "unit", t.unit = UT(r.options[0]);
        continue;
      case "compact-short":
      case "K":
        t.notation = "compact", t.compactDisplay = "short";
        continue;
      case "compact-long":
      case "KK":
        t.notation = "compact", t.compactDisplay = "long";
        continue;
      case "scientific":
        t = {
          ...t,
          notation: "scientific",
          ...r.options.reduce((i, c) => ({
            ...i,
            ...ug(c)
          }), {})
        };
        continue;
      case "engineering":
        t = {
          ...t,
          notation: "engineering",
          ...r.options.reduce((i, c) => ({
            ...i,
            ...ug(c)
          }), {})
        };
        continue;
      case "notation-simple":
        t.notation = "standard";
        continue;
      case "unit-width-narrow":
        t.currencyDisplay = "narrowSymbol", t.unitDisplay = "narrow";
        continue;
      case "unit-width-short":
        t.currencyDisplay = "code", t.unitDisplay = "short";
        continue;
      case "unit-width-full-name":
        t.currencyDisplay = "name", t.unitDisplay = "long";
        continue;
      case "unit-width-iso-code":
        t.currencyDisplay = "symbol";
        continue;
      case "scale":
        t.scale = parseFloat(r.options[0]);
        continue;
      case "rounding-mode-floor":
        t.roundingMode = "floor";
        continue;
      case "rounding-mode-ceiling":
        t.roundingMode = "ceil";
        continue;
      case "rounding-mode-down":
        t.roundingMode = "trunc";
        continue;
      case "rounding-mode-up":
        t.roundingMode = "expand";
        continue;
      case "rounding-mode-half-even":
        t.roundingMode = "halfEven";
        continue;
      case "rounding-mode-half-down":
        t.roundingMode = "halfTrunc";
        continue;
      case "rounding-mode-half-up":
        t.roundingMode = "halfExpand";
        continue;
      case "integer-width":
        if (r.options.length > 1) throw new RangeError("integer-width stems only accept a single optional option");
        r.options[0].replace(KT, function (i, c, s, m, l, u) {
          if (c) t.minimumIntegerDigits = s.length;else {
            if (m && l) throw new Error("We currently do not support maximum integer digits");
            if (u) throw new Error("We currently do not support exact integer digits");
          }
          return "";
        });
        continue;
    }
    if (fg.test(r.stem)) {
      t.minimumIntegerDigits = r.stem.length;
      continue;
    }
    if (dg.test(r.stem)) {
      if (r.options.length > 1) throw new RangeError("Fraction-precision stems only accept a single optional option");
      r.stem.replace(dg, function (c, s, m, l, u, d) {
        return m === "*" ? t.minimumFractionDigits = s.length : l && l[0] === "#" ? t.maximumFractionDigits = l.length : u && d ? (t.minimumFractionDigits = u.length, t.maximumFractionDigits = u.length + d.length) : (t.minimumFractionDigits = s.length, t.maximumFractionDigits = s.length), "";
      });
      const i = r.options[0];
      i === "w" ? t = {
        ...t,
        trailingZeroDisplay: "stripIfInteger"
      } : i && (t = {
        ...t,
        ...mg(i)
      });
      continue;
    }
    if (pg.test(r.stem)) {
      t = {
        ...t,
        ...mg(r.stem)
      };
      continue;
    }
    const o = lg(r.stem);
    o && (t = {
      ...t,
      ...o
    });
    const n = jT(r.stem);
    n && (t = {
      ...t,
      ...n
    });
  }
  return t;
}
var zT,
  GT,
  dg,
  pg,
  KT,
  fg,
  IX = N({
    "index.js"() {
      zT = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g, a(VT, "parseDateTimeSkeleton"), GT = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i, a(BT, "parseNumberSkeletonFromString"), a(UT, "icuUnitToEcma"), dg = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, pg = /^(@+)?(\+|#+)?[rs]?$/g, KT = /(\*)(0+)|(#+)(0+)|(0+)/g, fg = /^(0+)$/, a(mg, "parseSignificantPrecision"), a(lg, "parseSign"), a(jT, "parseConciseScientificAndEngineeringStem"), a(ug, "parseNotationOptions"), a(HT, "parseNumberSkeleton");
    }
  });
function hg(e) {
  return e.type === 0;
}
function WT(e) {
  return e.type === 1;
}
function xg(e) {
  return e.type === 2;
}
function gg(e) {
  return e.type === 3;
}
function vg(e) {
  return e.type === 4;
}
function bg(e) {
  return e.type === 5;
}
function wg(e) {
  return e.type === 6;
}
function $T(e) {
  return e.type === 7;
}
function yg(e) {
  return e.type === 8;
}
function Sg(e) {
  return !!(e && typeof e == "object" && e.type === 0);
}
function cd(e) {
  return !!(e && typeof e == "object" && e.type === 1);
}
function YT(e, t) {
  let r = "";
  for (let o = 0; o < e.length; o++) {
    const n = e.charAt(o);
    if (n === "j") {
      let i = 0;
      for (; o + 1 < e.length && e.charAt(o + 1) === n;) i++, o++;
      let c = 1 + (i & 1),
        s = i < 2 ? 1 : 3 + (i >> 1),
        m = "a",
        l = XT(t);
      for ((l == "H" || l == "k") && (s = 0); s-- > 0;) r += m;
      for (; c-- > 0;) r = l + r;
    } else n === "J" ? r += "H" : r += n;
  }
  return r;
}
function XT(e) {
  let t = e.hourCycle;
  if (t === void 0 && e.hourCycles && e.hourCycles.length && (t = e.hourCycles[0]), t) switch (t) {
    case "h24":
      return "k";
    case "h23":
      return "H";
    case "h12":
      return "h";
    case "h11":
      return "K";
    default:
      throw new Error("Invalid hourCycle");
  }
  const r = e.language;
  let o;
  return r !== "root" && (o = e.maximize().region), (wm[o || ""] || wm[r || ""] || wm[`${r}-001`] || wm["001"])[0];
}
function vt(e, t) {
  return {
    start: e,
    end: t
  };
}
function qT(e, t) {
  return kg.lastIndex = t, kg.exec(e)[1] ?? "";
}
function ZT(e) {
  if (e.length === 0) return null;
  let t = 1,
    r = 1;
  for (let o = 0; o < e.length;) {
    const n = e.charCodeAt(o);
    switch (n) {
      case 35:
      case 39:
      case 60:
      case 123:
      case 125:
        return null;
    }
    if (n === 10) t++, r = 1, o++;else if (r++, n >= 55296 && n <= 56319 && o + 1 < e.length) {
      const i = e.charCodeAt(o + 1);
      o += i >= 56320 && i <= 57343 ? 2 : 1;
    } else o++;
  }
  return {
    offset: e.length,
    line: t,
    column: r
  };
}
function sd(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function QT(e) {
  return sd(e) || e === 47;
}
function JT(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function eR(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function md(e) {
  e.forEach(t => {
    if (delete t.location, bg(t) || wg(t)) for (const r in t.options) delete t.options[r].location, md(t.options[r].value);else xg(t) && Sg(t.style) || (gg(t) || vg(t)) && cd(t.style) ? delete t.style.location : yg(t) && md(t.children);
  });
}
function tR(e, t = {}) {
  t = {
    shouldParseSkeletons: !0,
    requiresOtherClause: !0,
    ...t
  };
  const r = new lR(e, t).parse();
  if (r.err) {
    const o = SyntaxError(rR[r.err.kind]);
    throw o.location = r.err.location, o.originalMessage = r.err.message, o;
  }
  return t?.captureLocation || md(r.val), r.val;
}