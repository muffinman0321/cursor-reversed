function C$h(t, {
  inCharClass: e
}) {
  const n = t[1];
  if (n === "c" || n === "C") return qU1(t);
  if ("dDhHsSwW".includes(n)) return KU1(t);
  if (t.startsWith(YY`\o{`)) throw new Error(`Incomplete, invalid, or unsupported octal code point "${t}"`);
  if (/^\\[pP]\{/.test(t)) {
    if (t.length === 3) throw new Error(`Incomplete or invalid Unicode property "${t}"`);
    return YU1(t);
  }
  if (/^\\x[89A-Fa-f]\p{AHex}/u.test(t)) try {
    const i = t.split(/\\x/).slice(1).map(o => parseInt(o, 16)),
      r = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }).decode(new Uint8Array(i)),
      s = new TextEncoder();
    return [...r].map(o => {
      const a = [...s.encode(o)].map(l => `\\x${l.toString(16)}`).join("");
      return urt(YSn(o), a);
    });
  } catch {
    throw new Error(`Multibyte code "${t}" incomplete or invalid in Oniguruma`);
  }
  if (n === "u" || n === "x") return urt(QU1(t), t);
  if (e_a.has(n)) return urt(e_a.get(n), t);
  if (/\d/.test(n)) return jU1(e, t);
  if (t === "\\") throw new Error(YY`Incomplete escape "\"`);
  if (n === "M") throw new Error(`Unsupported meta "${t}"`);
  if ([...t].length === 2) return urt(t.codePointAt(1), t);
  throw new Error(`Unexpected escape "${t}"`);
}
function OU1(t) {
  return {
    type: "Alternator",
    raw: t
  };
}
function T$h(t, e) {
  return {
    type: "Assertion",
    kind: t,
    raw: e
  };
}
function E$h(t) {
  return {
    type: "Backreference",
    raw: t
  };
}
function urt(t, e) {
  return {
    type: "Character",
    value: t,
    raw: e
  };
}
function FU1(t) {
  return {
    type: "CharacterClassClose",
    raw: t
  };
}
function BU1(t) {
  return {
    type: "CharacterClassHyphen",
    raw: t
  };
}
function UU1(t) {
  return {
    type: "CharacterClassIntersector",
    raw: t
  };
}
function I$h(t, e) {
  return {
    type: "CharacterClassOpen",
    negate: t,
    raw: e
  };
}
function Qjt(t, e, n = {}) {
  return {
    type: "CharacterSet",
    kind: t,
    ...n,
    raw: e
  };
}
function x$h(t, e, n = {}) {
  return t === "keep" ? {
    type: "Directive",
    kind: t,
    raw: e
  } : {
    type: "Directive",
    kind: t,
    flags: XSn(n.flags),
    raw: e
  };
}
function jU1(t, e) {
  return {
    type: "EscapedNumber",
    inCharClass: t,
    raw: e
  };
}
function $U1(t) {
  return {
    type: "GroupClose",
    raw: t
  };
}
function QSn(t, e, n = {}) {
  return {
    type: "GroupOpen",
    kind: t,
    ...n,
    raw: e
  };
}
function HU1(t, e, n, i) {
  return {
    type: "NamedCallout",
    kind: t,
    tag: e,
    arguments: n,
    raw: i
  };
}
function WU1(t, e, n, i) {
  return {
    type: "Quantifier",
    kind: t,
    min: e,
    max: n,
    raw: i
  };
}
function GU1(t) {
  return {
    type: "Subroutine",
    raw: t
  };
}
function qU1(t) {
  const e = t[1] === "c" ? t[2] : t[3];
  if (!e || !/[A-Za-z]/.test(e)) throw new Error(`Unsupported control character "${t}"`);
  return urt(YSn(e.toUpperCase()) - 64, t);
}
function zU1(t, e) {
  let {
    on: n,
    off: i
  } = /^\(\?(?<on>[imx]*)(?:-(?<off>[-imx]*))?/.exec(t).groups;
  i ?? (i = "");
  const r = (e.getCurrentModX() || n.includes("x")) && !i.includes("x"),
    s = R$h(n),
    o = R$h(i),
    a = {};
  if (s && (a.enable = s), o && (a.disable = o), t.endsWith(")")) return e.replaceCurrentModX(r), x$h("flags", t, {
    flags: a
  });
  if (t.endsWith(":")) return e.pushModX(r), e.numOpenGroups++, QSn("group", t, {
    ...((s || o) && {
      flags: a
    })
  });
  throw new Error(`Unexpected flag modifier "${t}"`);
}
function VU1(t) {
  const e = /\(\*(?<name>[A-Za-z_]\w*)?(?:\[(?<tag>(?:[A-Za-z_]\w*)?)\])?(?:\{(?<args>[^}]*)\})?\)/.exec(t);
  if (!e) throw new Error(`Incomplete or invalid named callout "${t}"`);
  const {
    name: n,
    tag: i,
    args: r
  } = e.groups;
  if (!n) throw new Error(`Invalid named callout "${t}"`);
  if (i === "") throw new Error(`Named callout tag with empty value not allowed "${t}"`);
  const s = r ? r.split(",").filter(u => u !== "").map(u => /^[+-]?\d+$/.test(u) ? +u : u) : [],
    [o, a, l] = s,
    c = P$h.has(n) ? n.toLowerCase() : "custom";
  switch (c) {
    case "fail":
    case "mismatch":
    case "skip":
      if (s.length > 0) throw new Error(`Named callout arguments not allowed "${s}"`);
      break;
    case "error":
      if (s.length > 1) throw new Error(`Named callout allows only one argument "${s}"`);
      if (typeof o == "string") throw new Error(`Named callout argument must be a number "${o}"`);
      break;
    case "max":
      if (!s.length || s.length > 2) throw new Error(`Named callout must have one or two arguments "${s}"`);
      if (typeof o == "string" && !/^[A-Za-z_]\w*$/.test(o)) throw new Error(`Named callout argument one must be a tag or number "${o}"`);
      if (s.length === 2 && (typeof a == "number" || !/^[<>X]$/.test(a))) throw new Error(`Named callout optional argument two must be '<', '>', or 'X' "${a}"`);
      break;
    case "count":
    case "total_count":
      if (s.length > 1) throw new Error(`Named callout allows only one argument "${s}"`);
      if (s.length === 1 && (typeof o == "number" || !/^[<>X]$/.test(o))) throw new Error(`Named callout optional argument must be '<', '>', or 'X' "${o}"`);
      break;
    case "cmp":
      if (s.length !== 3) throw new Error(`Named callout must have three arguments "${s}"`);
      if (typeof o == "string" && !/^[A-Za-z_]\w*$/.test(o)) throw new Error(`Named callout argument one must be a tag or number "${o}"`);
      if (typeof a == "number" || !/^(?:[<>!=]=|[<>])$/.test(a)) throw new Error(`Named callout argument two must be '==', '!=', '>', '<', '>=', or '<=' "${a}"`);
      if (typeof l == "string" && !/^[A-Za-z_]\w*$/.test(l)) throw new Error(`Named callout argument three must be a tag or number "${l}"`);
      break;
    case "custom":
      throw new Error(`Undefined callout name "${n}"`);
    default:
      throw new Error(`Unexpected named callout kind "${c}"`);
  }
  return HU1(c, i ?? null, r?.split(",") ?? null, t);
}
function A$h(t) {
  let e = null,
    n,
    i;
  if (t[0] === "{") {
    const {
        minStr: r,
        maxStr: s
      } = /^\{(?<minStr>\d*)(?:,(?<maxStr>\d*))?/.exec(t).groups,
      o = 1e5;
    if (+r > o || s && +s > o) throw new Error("Quantifier value unsupported in Oniguruma");
    if (n = +r, i = s === void 0 ? +r : s === "" ? 1 / 0 : +s, n > i && (e = "possessive", [n, i] = [i, n]), t.endsWith("?")) {
      if (e === "possessive") throw new Error('Unsupported possessive interval quantifier chain with "?"');
      e = "lazy";
    } else e || (e = "greedy");
  } else n = t[0] === "+" ? 1 : 0, i = t[0] === "?" ? 1 : 1 / 0, e = t[1] === "+" ? "possessive" : t[1] === "?" ? "lazy" : "greedy";
  return WU1(e, n, i, t);
}
function KU1(t) {
  const e = t[1].toLowerCase();
  return Qjt({
    d: "digit",
    h: "hex",
    s: "space",
    w: "word"
  }[e], t, {
    negate: t[1] !== e
  });
}
function YU1(t) {
  const {
    p: e,
    neg: n,
    value: i
  } = /^\\(?<p>[pP])\{(?<neg>\^?)(?<value>[^}]+)/.exec(t).groups;
  return Qjt("property", t, {
    value: i,
    negate: e === "P" && !n || e === "p" && !!n
  });
}
function R$h(t) {
  const e = {};
  return t.includes("i") && (e.ignoreCase = !0), t.includes("m") && (e.dotAll = !0), t.includes("x") && (e.extended = !0), Object.keys(e).length ? e : null;
}
function XU1(t) {
  const e = {
    ignoreCase: !1,
    dotAll: !1,
    extended: !1,
    digitIsAscii: !1,
    posixIsAscii: !1,
    spaceIsAscii: !1,
    wordIsAscii: !1,
    textSegmentMode: null
  };
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    if (!"imxDPSWy".includes(i)) throw new Error(`Invalid flag "${i}"`);
    if (i === "y") {
      if (!/^y{[gw]}/.test(t.slice(n))) throw new Error('Invalid or unspecified flag "y" mode');
      e.textSegmentMode = t[n + 2] === "g" ? "grapheme" : "word", n += 3;
      continue;
    }
    e[{
      i: "ignoreCase",
      m: "dotAll",
      x: "extended",
      D: "digitIsAscii",
      P: "posixIsAscii",
      S: "spaceIsAscii",
      W: "wordIsAscii"
    }[i]] = !0;
  }
  return e;
}
function QU1(t) {
  if (/^(?:\\u(?!\p{AHex}{4})|\\x(?!\p{AHex}{1,2}|\{\p{AHex}{1,8}\}))/u.test(t)) throw new Error(`Incomplete or invalid escape "${t}"`);
  const e = t[2] === "{" ? /^\\x\{\s*(?<hex>\p{AHex}+)/u.exec(t).groups.hex : t.slice(2);
  return parseInt(e, 16);
}
function ZU1(t, e) {
  const {
      raw: n,
      inCharClass: i
    } = t,
    r = n.slice(1);
  if (!i && (r !== "0" && r.length === 1 || r[0] !== "0" && +r <= e)) return [E$h(n)];
  const s = [],
    o = r.match(/^[0-7]+|\d/g);
  for (let a = 0; a < o.length; a++) {
    const l = o[a];
    let c;
    if (a === 0 && l !== "8" && l !== "9") {
      if (c = parseInt(l, 8), c > 127) throw new Error(YY`Octal encoded byte above 177 unsupported "${n}"`);
    } else c = YSn(l);
    s.push(urt(c, (a === 0 ? "\\" : "") + l));
  }
  return s;
}
function JU1(t) {
  const e = [],
    n = new RegExp(AFr, "gy");
  let i;
  for (; i = n.exec(t);) {
    const r = i[0];
    if (r[0] === "{") {
      const s = /^\{(?<min>\d+),(?<max>\d+)\}\??$/.exec(r);
      if (s) {
        const {
          min: o,
          max: a
        } = s.groups;
        if (+o > +a && r.endsWith("?")) {
          n.lastIndex--, e.push(A$h(r.slice(0, -1)));
          continue;
        }
      }
    }
    e.push(A$h(r));
  }
  return e;
}
var Zva,
  Jva,
  AFr,
  rfi,
  RFr,
  P$h,
  e_a,
  ej1 = L({
    "tokenize.js"() {
      E(), Qva(), Zva = YY`\[\^?`, Jva = `c.? | C(?:-.?)?|${YY`[pP]\{(?:\^?[-\x20_]*[A-Za-z][-\x20\w]*\})?`}|${YY`x[89A-Fa-f]\p{AHex}(?:\\x[89A-Fa-f]\p{AHex})*`}|${YY`u(?:\p{AHex}{4})? | x\{[^\}]*\}? | x\p{AHex}{0,2}`}|${YY`o\{[^\}]*\}?`}|${YY`\d{1,3}`}`, AFr = /[?*+][?+]?|\{(?:\d+(?:,\d*)?|,\d+)\}\??/, rfi = new RegExp(YY`
  \\ (?:
    ${Jva}
    | [gk]<[^>]*>?
    | [gk]'[^']*'?
    | .
  )
  | \( (?:
    \? (?:
      [:=!>({]
      | <[=!]
      | <[^>]*>
      | '[^']*'
      | ~\|?
      | #(?:[^)\\]|\\.?)*
      | [^:)]*[:)]
    )?
    | \*[^\)]*\)?
  )?
  | (?:${AFr.source})+
  | ${Zva}
  | .
`.replace(/\s+/g, ""), "gsu"), RFr = new RegExp(YY`
  \\ (?:
    ${Jva}
    | .
  )
  | \[:(?:\^?\p{Alpha}+|\^):\]
  | ${Zva}
  | &&
  | .
`.replace(/\s+/g, ""), "gsu"), P$h = new Set(["COUNT", "CMP", "ERROR", "FAIL", "MAX", "MISMATCH", "SKIP", "TOTAL_COUNT"]), e_a = new Map([["a", 7], ["b", 8], ["e", 27], ["f", 12], ["n", 10], ["r", 13], ["t", 9], ["v", 11]]);
    }
  });
function M$h(t, e) {
  if (!Array.isArray(t.body)) throw new Error("Expected node with body array");
  if (t.body.length !== 1) return !1;
  const n = t.body[0];
  return !e || Object.keys(e).every(i => e[i] === n[i]);
}
function tj1(t) {
  return D$h.has(t.type);
}
var D$h,
  N$h = L({
    "node-utils.js"() {
      E(), D$h = new Set(["AbsenceFunction", "Backreference", "CapturingGroup", "Character", "CharacterClass", "CharacterSet", "Group", "Quantifier", "Subroutine"]);
    }
  });
function L$h(t, e = {}) {
  const n = {
      flags: "",
      normalizeUnknownPropertyNames: !1,
      skipBackrefValidation: !1,
      skipLookbehindValidation: !1,
      skipPropertyNameValidation: !1,
      unicodePropertyMap: null,
      ...e,
      rules: {
        captureGroup: !1,
        singleline: !1,
        ...e.rules
      }
    },
    i = MU1(t, {
      flags: n.flags,
      rules: {
        captureGroup: n.rules.captureGroup,
        singleline: n.rules.singleline
      }
    }),
    r = (h, p) => {
      const f = i.tokens[s.nextIndex];
      switch (s.parent = h, s.nextIndex++, f.type) {
        case "Alternator":
          return Zjt();
        case "Assertion":
          return nj1(f);
        case "Backreference":
          return ij1(f, s);
        case "Character":
          return PFr(f.value, {
            useLastValid: !!p.isCheckingRangeEnd
          });
        case "CharacterClassHyphen":
          return rj1(f, s, p);
        case "CharacterClassOpen":
          return sj1(f, s, p);
        case "CharacterSet":
          return oj1(f, s);
        case "Directive":
          return hj1(f.kind, {
            flags: f.flags
          });
        case "GroupOpen":
          return aj1(f, s, p);
        case "NamedCallout":
          return mj1(f.kind, f.tag, f.arguments);
        case "Quantifier":
          return lj1(f, s);
        case "Subroutine":
          return cj1(f, s);
        default:
          throw new Error(`Unexpected token type "${f.type}"`);
      }
    },
    s = {
      capturingGroups: [],
      hasNumberedRef: !1,
      namedGroupsByName: new Map(),
      nextIndex: 0,
      normalizeUnknownPropertyNames: n.normalizeUnknownPropertyNames,
      parent: null,
      skipBackrefValidation: n.skipBackrefValidation,
      skipLookbehindValidation: n.skipLookbehindValidation,
      skipPropertyNameValidation: n.skipPropertyNameValidation,
      subroutines: [],
      tokens: i.tokens,
      unicodePropertyMap: n.unicodePropertyMap,
      walk: r
    },
    o = gj1(pj1(i.flags));
  let a = o.body[0];
  for (; s.nextIndex < i.tokens.length;) {
    const h = r(a, {});
    h.type === "Alternative" ? (o.body.push(h), a = h) : a.body.push(h);
  }
  const {
    capturingGroups: l,
    hasNumberedRef: c,
    namedGroupsByName: u,
    subroutines: d
  } = s;
  if (c && u.size && !n.rules.captureGroup) throw new Error("Numbered backref/subroutine not allowed when using named capture");
  for (const {
    ref: h
  } of d) if (typeof h == "number") {
    if (h > l.length) throw new Error("Subroutine uses a group number that's not defined");
    h && (l[h - 1].isSubroutined = !0);
  } else if (u.has(h)) {
    if (u.get(h).length > 1) throw new Error(YY`Subroutine uses a duplicate group name "\g<${h}>"`);
    u.get(h)[0].isSubroutined = !0;
  } else throw new Error(YY`Subroutine uses a group name that's not defined "\g<${h}>"`);
  return o;
}
function nj1({
  kind: t
}) {
  return t_a(XSn({
    "^": "line_start",
    $: "line_end",
    "\\A": "string_start",
    "\\b": "word_boundary",
    "\\B": "word_boundary",
    "\\G": "search_start",
    "\\y": "text_segment_boundary",
    "\\Y": "text_segment_boundary",
    "\\z": "string_end",
    "\\Z": "string_end_newline"
  }[t], `Unexpected assertion kind "${t}"`), {
    negate: t === YY`\B` || t === YY`\Y`
  });
}
function ij1({
  raw: t
}, e) {
  const n = /^\\k[<']/.test(t),
    i = n ? t.slice(3, -1) : t.slice(1),
    r = (s, o = !1) => {
      const a = e.capturingGroups.length;
      let l = !1;
      if (s > a) if (e.skipBackrefValidation) l = !0;else throw new Error(`Not enough capturing groups defined to the left "${t}"`);
      return e.hasNumberedRef = !0, n_a(o ? a + 1 - s : s, {
        orphan: l
      });
    };
  if (n) {
    const s = /^(?<sign>-?)0*(?<num>[1-9]\d*)$/.exec(i);
    if (s) return r(+s.groups.num, !!s.groups.sign);
    if (/[-+]/.test(i)) throw new Error(`Invalid backref name "${t}"`);
    if (!e.namedGroupsByName.has(i)) throw new Error(`Group name not defined to the left "${t}"`);
    return n_a(i);
  }
  return r(+i);
}
function rj1(t, e, n) {
  const {
      tokens: i,
      walk: r
    } = e,
    s = e.parent,
    o = s.body.at(-1),
    a = i[e.nextIndex];
  if (!n.isCheckingRangeEnd && o && o.type !== "CharacterClass" && o.type !== "CharacterClassRange" && a && a.type !== "CharacterClassOpen" && a.type !== "CharacterClassClose" && a.type !== "CharacterClassIntersector") {
    const l = r(s, {
      ...n,
      isCheckingRangeEnd: !0
    });
    if (o.type === "Character" && l.type === "Character") return s.body.pop(), dj1(o, l);
    throw new Error("Invalid character class range");
  }
  return PFr(YSn("-"));
}
function sj1({
  negate: t
}, e, n) {
  const {
      tokens: i,
      walk: r
    } = e,
    s = i[e.nextIndex],
    o = [MFr()];
  let a = H$h(s);
  for (; a.type !== "CharacterClassClose";) {
    if (a.type === "CharacterClassIntersector") o.push(MFr()), e.nextIndex++;else {
      const c = o.at(-1);
      c.body.push(r(c, n));
    }
    a = H$h(i[e.nextIndex], s);
  }
  const l = MFr({
    negate: t
  });
  return o.length === 1 ? l.body = o[0].body : (l.kind = "intersection", l.body = o.map(c => c.body.length === 1 ? c.body[0] : c)), e.nextIndex++, l;
}
function oj1({
  kind: t,
  negate: e,
  value: n
}, i) {
  const {
    normalizeUnknownPropertyNames: r,
    skipPropertyNameValidation: s,
    unicodePropertyMap: o
  } = i;
  if (t === "property") {
    const a = DFr(n);
    if (xFr.has(a) && !o?.has(a)) t = "posix", n = a;else return ZSn(n, {
      negate: e,
      normalizeUnknownPropertyNames: r,
      skipPropertyNameValidation: s,
      unicodePropertyMap: o
    });
  }
  return t === "posix" ? fj1(n, {
    negate: e
  }) : i_a(t, {
    negate: e
  });
}
function aj1(t, e, n) {
  const {
      tokens: i,
      capturingGroups: r,
      namedGroupsByName: s,
      skipLookbehindValidation: o,
      walk: a
    } = e,
    l = vj1(t),
    c = l.type === "AbsenceFunction",
    u = $$h(l),
    d = u && l.negate;
  if (l.type === "CapturingGroup" && (r.push(l), l.name && PU1(s, l.name, []).push(l)), c && n.isInAbsenceFunction) throw new Error("Nested absence function not supported by Oniguruma");
  let h = W$h(i[e.nextIndex]);
  for (; h.type !== "GroupClose";) {
    if (h.type === "Alternator") l.body.push(Zjt()), e.nextIndex++;else {
      const p = l.body.at(-1),
        f = a(p, {
          ...n,
          isInAbsenceFunction: n.isInAbsenceFunction || c,
          isInLookbehind: n.isInLookbehind || u,
          isInNegLookbehind: n.isInNegLookbehind || d
        });
      if (p.body.push(f), (u || n.isInLookbehind) && !o) {
        const g = "Lookbehind includes a pattern not allowed by Oniguruma";
        if (d || n.isInNegLookbehind) {
          if (j$h(f) || f.type === "CapturingGroup") throw new Error(g);
        } else if (j$h(f) || $$h(f) && f.negate) throw new Error(g);
      }
    }
    h = W$h(i[e.nextIndex]);
  }
  return e.nextIndex++, l;
}
function lj1({
  kind: t,
  min: e,
  max: n
}, i) {
  const r = i.parent,
    s = r.body.at(-1);
  if (!s || !tj1(s)) throw new Error("Quantifier requires a repeatable token");
  const o = F$h(t, e, n, s);
  return r.body.pop(), o;
}
function cj1({
  raw: t
}, e) {
  const {
    capturingGroups: n,
    subroutines: i
  } = e;
  let r = t.slice(3, -1);
  const s = /^(?<sign>[-+]?)0*(?<num>[1-9]\d*)$/.exec(r);
  if (s) {
    const a = +s.groups.num,
      l = n.length;
    if (e.hasNumberedRef = !0, r = {
      "": a,
      "+": l + a,
      "-": l + 1 - a
    }[s.groups.sign], r < 1) throw new Error("Invalid subroutine number");
  } else r === "0" && (r = 0);
  const o = B$h(r);
  return i.push(o), o;
}
function uj1(t, e) {
  if (t !== "repeater") throw new Error(`Unexpected absence function kind "${t}"`);
  return {
    type: "AbsenceFunction",
    kind: t,
    body: sfi(e?.body)
  };
}
function Zjt(t) {
  return {
    type: "Alternative",
    body: U$h(t?.body)
  };
}
function t_a(t, e) {
  const n = {
    type: "Assertion",
    kind: t
  };
  return (t === "word_boundary" || t === "text_segment_boundary") && (n.negate = !!e?.negate), n;
}
function n_a(t, e) {
  const n = !!e?.orphan;
  return {
    type: "Backreference",
    ref: t,
    ...(n && {
      orphan: n
    })
  };
}
function O$h(t, e) {
  const n = {
    name: void 0,
    isSubroutined: !1,
    ...e
  };
  if (n.name !== void 0 && !_j1(n.name)) throw new Error(`Group name "${n.name}" invalid in Oniguruma`);
  return {
    type: "CapturingGroup",
    number: t,
    ...(n.name && {
      name: n.name
    }),
    ...(n.isSubroutined && {
      isSubroutined: n.isSubroutined
    }),
    body: sfi(e?.body)
  };
}
function PFr(t, e) {
  const n = {
    useLastValid: !1,
    ...e
  };
  if (t > 1114111) {
    const i = t.toString(16);
    if (n.useLastValid) t = 1114111;else throw t > 1310719 ? new Error(`Invalid code point out of range "\\x{${i}}"`) : new Error(`Invalid code point out of range in JS "\\x{${i}}"`);
  }
  return {
    type: "Character",
    value: t
  };
}
function MFr(t) {
  const e = {
    kind: "union",
    negate: !1,
    ...t
  };
  return {
    type: "CharacterClass",
    kind: e.kind,
    negate: e.negate,
    body: U$h(t?.body)
  };
}
function dj1(t, e) {
  if (e.value < t.value) throw new Error("Character class range out of order");
  return {
    type: "CharacterClassRange",
    min: t,
    max: e
  };
}
function i_a(t, e) {
  const n = !!e?.negate,
    i = {
      type: "CharacterSet",
      kind: t
    };
  return (t === "digit" || t === "hex" || t === "newline" || t === "space" || t === "word") && (i.negate = n), (t === "text_segment" || t === "newline" && !n) && (i.variableLength = !0), i;
}
function hj1(t, e = {}) {
  if (t === "keep") return {
    type: "Directive",
    kind: t
  };
  if (t === "flags") return {
    type: "Directive",
    kind: t,
    flags: XSn(e.flags)
  };
  throw new Error(`Unexpected directive kind "${t}"`);
}
function pj1(t) {
  return {
    type: "Flags",
    ...t
  };
}
function y5e(t) {
  const e = t?.atomic,
    n = t?.flags;
  if (e && n) throw new Error("Atomic group cannot have flags");
  return {
    type: "Group",
    ...(e && {
      atomic: e
    }),
    ...(n && {
      flags: n
    }),
    body: sfi(t?.body)
  };
}
function Jjt(t) {
  const e = {
    behind: !1,
    negate: !1,
    ...t
  };
  return {
    type: "LookaroundAssertion",
    kind: e.behind ? "lookbehind" : "lookahead",
    negate: e.negate,
    body: sfi(t?.body)
  };
}
function mj1(t, e, n) {
  return {
    type: "NamedCallout",
    kind: t,
    tag: e,
    arguments: n
  };
}
function fj1(t, e) {
  const n = !!e?.negate;
  if (!xFr.has(t)) throw new Error(`Invalid POSIX class "${t}"`);
  return {
    type: "CharacterSet",
    kind: "posix",
    value: t,
    negate: n
  };
}
function F$h(t, e, n, i) {
  if (e > n) throw new Error("Invalid reversed quantifier range");
  return {
    type: "Quantifier",
    kind: t,
    min: e,
    max: n,
    body: i
  };
}
function gj1(t, e) {
  return {
    type: "Regex",
    body: sfi(e?.body),
    flags: t
  };
}
function B$h(t) {
  return {
    type: "Subroutine",
    ref: t
  };
}
function ZSn(t, e) {
  const n = {
    negate: !1,
    normalizeUnknownPropertyNames: !1,
    skipPropertyNameValidation: !1,
    unicodePropertyMap: null,
    ...e
  };
  let i = n.unicodePropertyMap?.get(DFr(t));
  if (!i) {
    if (n.normalizeUnknownPropertyNames) i = bj1(t);else if (n.unicodePropertyMap && !n.skipPropertyNameValidation) throw new Error(YY`Invalid Unicode property "\p{${t}}"`);
  }
  return {
    type: "CharacterSet",
    kind: "property",
    value: i ?? t,
    negate: n.negate
  };
}
function vj1({
  flags: t,
  kind: e,
  name: n,
  negate: i,
  number: r
}) {
  switch (e) {
    case "absence_repeater":
      return uj1("repeater");
    case "atomic":
      return y5e({
        atomic: !0
      });
    case "capturing":
      return O$h(r, {
        name: n
      });
    case "group":
      return y5e({
        flags: t
      });
    case "lookahead":
    case "lookbehind":
      return Jjt({
        behind: e === "lookbehind",
        negate: i
      });
    default:
      throw new Error(`Unexpected group kind "${e}"`);
  }
}
function sfi(t) {
  if (t === void 0) t = [Zjt()];else if (!Array.isArray(t) || !t.length || !t.every(e => e.type === "Alternative")) throw new Error("Invalid body; expected array of one or more Alternative nodes");
  return t;
}
function U$h(t) {
  if (t === void 0) t = [];else if (!Array.isArray(t) || !t.every(e => !!e.type)) throw new Error("Invalid body; expected array of nodes");
  return t;
}
function j$h(t) {
  return t.type === "LookaroundAssertion" && t.kind === "lookahead";
}
function $$h(t) {
  return t.type === "LookaroundAssertion" && t.kind === "lookbehind";
}
function _j1(t) {
  return /^[\p{Alpha}\p{Pc}][^)]*$/u.test(t);
}
function bj1(t) {
  return t.trim().replace(/[- _]+/g, "_").replace(/[A-Z][a-z]+(?=[A-Z])/g, "$&_").replace(/[A-Za-z]+/g, e => e[0].toUpperCase() + e.slice(1).toLowerCase());
}
function DFr(t) {
  return t.replace(/[- _]+/g, "").toLowerCase();
}
function H$h(t, e) {
  return XSn(t, `${e?.type === "Character" && e.value === 93 ? "Empty" : "Unclosed"} character class`);
}
function W$h(t) {
  return XSn(t, "Unclosed group");
}
var yj1 = L({
  "parse.js"() {
    E(), ej1(), Qva(), N$h();
  }
});
function ofi(t, e, n = null) {
  function i(s, o) {
    for (let a = 0; a < s.length; a++) {
      const l = r(s[a], o, a, s);
      a = Math.max(-1, a + l);
    }
  }
  function r(s, o = null, a = null, l = null) {
    let c = 0,
      u = !1;
    const d = {
        node: s,
        parent: o,
        key: a,
        container: l,
        root: t,
        remove() {
          NFr(l).splice(Math.max(0, JSn(a) + c), 1), c--, u = !0;
        },
        removeAllNextSiblings() {
          return NFr(l).splice(JSn(a) + 1);
        },
        removeAllPrevSiblings() {
          const b = JSn(a) + c;
          return c -= b, NFr(l).splice(0, Math.max(0, b));
        },
        replaceWith(b, y = {}) {
          const S = !!y.traverse;
          l ? l[Math.max(0, JSn(a) + c)] = b : XSn(o, "Can't replace root node")[a] = b, S && r(b, o, a, l), u = !0;
        },
        replaceWithMultiple(b, y = {}) {
          const S = !!y.traverse;
          if (NFr(l).splice(Math.max(0, JSn(a) + c), 1, ...b), c += b.length - 1, S) {
            let k = 0;
            for (let w = 0; w < b.length; w++) k += r(b[w], o, JSn(a) + w + k, l);
          }
          u = !0;
        },
        skip() {
          u = !0;
        }
      },
      {
        type: h
      } = s,
      p = e["*"],
      f = e[h],
      g = typeof p == "function" ? p : p?.enter,
      _ = typeof f == "function" ? f : f?.enter;
    if (g?.(d, n), _?.(d, n), !u) switch (h) {
      case "AbsenceFunction":
      case "CapturingGroup":
      case "Group":
        i(s.body, s);
        break;
      case "Alternative":
      case "CharacterClass":
        i(s.body, s);
        break;
      case "Assertion":
      case "Backreference":
      case "Character":
      case "CharacterSet":
      case "Directive":
      case "Flags":
      case "NamedCallout":
      case "Subroutine":
        break;
      case "CharacterClassRange":
        r(s.min, s, "min"), r(s.max, s, "max");
        break;
      case "LookaroundAssertion":
        i(s.body, s);
        break;
      case "Quantifier":
        r(s.body, s, "body");
        break;
      case "Regex":
        i(s.body, s), r(s.flags, s, "flags");
        break;
      default:
        throw new Error(`Unexpected node type "${h}"`);
    }
    return f?.exit?.(d, n), p?.exit?.(d, n), c;
  }
  return r(t), t;
}
function NFr(t) {
  if (!Array.isArray(t)) throw new Error("Container expected");
  return t;
}
function JSn(t) {
  if (typeof t != "number") throw new Error("Numeric key expected");
  return t;
}
var Sj1 = L({
  "traverse.js"() {
    E(), Qva();
  }
});
function kj1(t, e) {
  for (let n = 0; n < t.length; n++) t[n] >= e && t[n]++;
}
function wj1(t, e, n, i) {
  return t.slice(0, e) + i + t.slice(e + n.length);
}
var G$h,
  Cj1 = L({
    "utils-internals.js"() {
      E(), G$h = String.raw`\(\?(?:[:=!>A-Za-z\-]|<[=!]|\(DEFINE\))`;
    }
  });
function r_a(t, e, n, i) {
  const r = new RegExp(String.raw`${e}|(?<$skip>\[\^?|\\?.)`, "gsu"),
    s = [!1];
  let o = 0,
    a = "";
  for (const l of t.matchAll(r)) {
    const {
      0: c,
      groups: {
        $skip: u
      }
    } = l;
    if (!u && (!i || i === V0e.DEFAULT == !o)) {
      n instanceof Function ? a += n(l, {
        context: o ? V0e.CHAR_CLASS : V0e.DEFAULT,
        negated: s[s.length - 1]
      }) : a += n;
      continue;
    }
    c[0] === "[" ? (o++, s.push(c[1] === "^")) : c === "]" && o && (o--, s.pop()), a += c;
  }
  return a;
}
function q$h(t, e, n, i) {
  r_a(t, e, n, i);
}
function Tj1(t, e, n = 0, i) {
  if (!new RegExp(e, "su").test(t)) return null;
  const r = new RegExp(`${e}|(?<$skip>\\\\?.)`, "gsu");
  r.lastIndex = n;
  let s = 0,
    o;
  for (; o = r.exec(t);) {
    const {
      0: a,
      groups: {
        $skip: l
      }
    } = o;
    if (!l && (!i || i === V0e.DEFAULT == !s)) return o;
    a === "[" ? s++ : a === "]" && s && s--, r.lastIndex == o.index && r.lastIndex++;
  }
  return null;
}
function LFr(t, e, n) {
  return !!Tj1(t, e, 0, n);
}
function Ej1(t, e) {
  const n = /\\?./gsu;
  n.lastIndex = e;
  let i = t.length,
    r = 0,
    s = 1,
    o;
  for (; o = n.exec(t);) {
    const [a] = o;
    if (a === "[") r++;else if (r) a === "]" && r--;else if (a === "(") s++;else if (a === ")" && (s--, !s)) {
      i = o.index;
      break;
    }
  }
  return t.slice(e, i);
}
var V0e,
  z$h = L({
    "index.js"() {
      E(), V0e = Object.freeze({
        DEFAULT: "DEFAULT",
        CHAR_CLASS: "CHAR_CLASS"
      });
    }
  });
function Ij1(t, e) {
  const n = e?.hiddenCaptures ?? [];
  let i = e?.captureTransfers ?? new Map();
  if (!/\(\?>/.test(t)) return {
    pattern: t,
    captureTransfers: i,
    hiddenCaptures: n
  };
  const r = "(?>",
    s = "(?:(?=(",
    o = [0],
    a = [];
  let l = 0,
    c = 0,
    u = NaN,
    d;
  do {
    d = !1;
    let h = 0,
      p = 0,
      f = !1,
      g;
    for (s_a.lastIndex = Number.isNaN(u) ? 0 : u + s.length; g = s_a.exec(t);) {
      const {
        0: _,
        index: b,
        groups: {
          capturingStart: y,
          noncapturingStart: S
        }
      } = g;
      if (_ === "[") h++;else if (h) _ === "]" && h--;else if (_ === r && !f) u = b, f = !0;else if (f && S) p++;else if (y) f ? p++ : (l++, o.push(l + c));else if (_ === ")" && f) {
        if (!p) {
          c++;
          const k = l + c;
          if (t = `${t.slice(0, u)}${s}${t.slice(u + r.length, b)}))<$$${k}>)${t.slice(b + 1)}`, d = !0, a.push(k), kj1(n, k), i.size) {
            const w = new Map();
            i.forEach((T, I) => {
              w.set(I >= k ? I + 1 : I, T.map(A => A >= k ? A + 1 : A));
            }), i = w;
          }
          break;
        }
        p--;
      }
    }
  } while (d);
  return n.push(...a), t = r_a(t, String.raw`\\(?<backrefNum>[1-9]\d*)|<\$\$(?<wrappedBackrefNum>\d+)>`, ({
    0: h,
    groups: {
      backrefNum: p,
      wrappedBackrefNum: f
    }
  }) => {
    if (p) {
      const g = +p;
      if (g > o.length - 1) throw new Error(`Backref "${h}" greater than number of captures`);
      return `\\${o[g]}`;
    }
    return `\\${f}`;
  }, V0e.DEFAULT), {
    pattern: t,
    captureTransfers: i,
    hiddenCaptures: n
  };
}
function xj1(t) {
  if (!new RegExp(`${o_a}\\+`).test(t)) return {
    pattern: t
  };
  const e = [];
  let n = null,
    i = null,
    r = "",
    s = 0,
    o;
  for (OFr.lastIndex = 0; o = OFr.exec(t);) {
    const {
      0: a,
      index: l,
      groups: {
        qBase: c,
        qMod: u,
        invalidQ: d
      }
    } = o;
    if (a === "[") s || (i = l), s++;else if (a === "]") s ? s-- : i = null;else if (!s) if (u === "+" && r && !r.startsWith("(")) {
      if (d) throw new Error(`Invalid quantifier "${a}"`);
      let h = -1;
      if (/^\{\d+\}$/.test(c)) t = wj1(t, l + c.length, u, "");else {
        if (r === ")" || r === "]") {
          const p = r === ")" ? n : i;
          if (p === null) throw new Error(`Invalid unmatched "${r}"`);
          t = `${t.slice(0, p)}(?>${t.slice(p, l)}${c})${t.slice(l + a.length)}`;
        } else t = `${t.slice(0, l - r.length)}(?>${r}${c})${t.slice(l + a.length)}`;
        h += 4;
      }
      OFr.lastIndex += h;
    } else a[0] === "(" ? e.push(l) : a === ")" && (n = e.length ? e.pop() : null);
    r = a;
  }
  return {
    pattern: t
  };
}
var s_a,
  o_a,
  OFr,
  V$h = L({
    "atomic.js"() {
      E(), Cj1(), z$h(), s_a = new RegExp(String.raw`(?<noncapturingStart>${G$h})|(?<capturingStart>\((?:\?<[^>]+>)?)|\\?.`, "gsu"), o_a = String.raw`(?:[?*+]|\{\d+(?:,\d*)?\})`, OFr = new RegExp(String.raw`
\\(?: \d+
  | c[A-Za-z]
  | [gk]<[^>]+>
  | [pPu]\{[^\}]+\}
  | u[A-Fa-f\d]{4}
  | x[A-Fa-f\d]{2}
  )
| \((?: \? (?: [:=!>]
  | <(?:[=!]|[^>]+>)
  | [A-Za-z\-]+:
  | \(DEFINE\)
  ))?
| (?<qBase>${o_a})(?<qMod>[?+]?)(?<invalidQ>[?*+\{]?)
| \\?.
`.replace(/\s+/g, ""), "gsu");
    }
  }),
  Aj1 = L({
    "subclass.js"() {
      E();
    }
  }),
  Rj1 = L({
    "internals.js"() {
      E(), V$h(), Aj1();
    }
  });
function Pj1(t, e) {
  const {
    hiddenCaptures: n,
    mode: i
  } = {
    hiddenCaptures: [],
    mode: "plugin",
    ...e
  };
  let r = e?.captureTransfers ?? new Map();
  if (!new RegExp(FFr, "su").test(t)) return {
    pattern: t,
    captureTransfers: r,
    hiddenCaptures: n
  };
  if (i === "plugin" && LFr(t, K0e`\(\?\(DEFINE\)`, V0e.DEFAULT)) throw new Error("DEFINE groups cannot be used with recursion");
  const s = [],
    o = LFr(t, K0e`\\[1-9]`, V0e.DEFAULT),
    a = new Map(),
    l = [];
  let c = !1,
    u = 0,
    d = 0,
    h;
  for (Ekt.lastIndex = 0; h = Ekt.exec(t);) {
    const {
      0: p,
      groups: {
        captureName: f,
        rDepth: g,
        gRNameOrNum: _,
        gRDepth: b
      }
    } = h;
    if (p === "[") u++;else if (u) p === "]" && u--;else if (g) {
      if (K$h(g), c) throw new Error(BFr);
      if (o) throw new Error(`${i === "external" ? "Backrefs" : "Numbered backrefs"} cannot be used with global recursion`);
      const y = t.slice(0, h.index),
        S = t.slice(Ekt.lastIndex);
      if (LFr(S, FFr, V0e.DEFAULT)) throw new Error(BFr);
      const k = +g - 1;
      t = Y$h(y, S, k, !1, n, s, d), r = Q$h(r, y, k, s.length, 0, d);
      break;
    } else if (_) {
      K$h(b);
      let y = !1;
      for (const O of l) if (O.name === _ || O.num === +_) {
        if (y = !0, O.hasRecursedWithin) throw new Error(BFr);
        break;
      }
      if (!y) throw new Error(K0e`Recursive \g cannot be used outside the referenced group "${i === "external" ? _ : K0e`\g<${_}&R=${b}>`}"`);
      const S = a.get(_),
        k = Ej1(t, S);
      if (o && LFr(k, K0e`${afi}|\((?!\?)`, V0e.DEFAULT)) throw new Error(`${i === "external" ? "Backrefs" : "Numbered backrefs"} cannot be used with recursion of capturing groups`);
      const w = t.slice(S, h.index),
        T = k.slice(w.length + p.length),
        I = s.length,
        A = +b - 1,
        P = Y$h(w, T, A, !0, n, s, d);
      r = Q$h(r, w, A, s.length - I, I, d);
      const M = t.slice(0, S),
        N = t.slice(S + k.length);
      t = `${M}${P}${N}`, Ekt.lastIndex += P.length - p.length - w.length - T.length, l.forEach(O => O.hasRecursedWithin = !0), c = !0;
    } else if (f) d++, a.set(String(d), Ekt.lastIndex), a.set(f, Ekt.lastIndex), l.push({
      num: d,
      name: f
    });else if (p[0] === "(") {
      const y = p === "(";
      y && (d++, a.set(String(d), Ekt.lastIndex)), l.push(y ? {
        num: d
      } : {});
    } else p === ")" && l.pop();
  }
  return n.push(...s), {
    pattern: t,
    captureTransfers: r,
    hiddenCaptures: n
  };
}
function K$h(t) {
  const e = `Max depth must be integer between 2 and 100; used ${t}`;
  if (!/^[1-9]\d*$/.test(t)) throw new Error(e);
  if (t = +t, t < 2 || t > 100) throw new Error(e);
}
function Y$h(t, e, n, i, r, s, o) {
  const a = new Set();
  i && q$h(t + e, afi, ({
    groups: {
      captureName: c
    }
  }) => {
    a.add(c);
  }, V0e.DEFAULT);
  const l = [n, i ? a : null, r, s, o];
  return `${t}${X$h(`(?:${t}`, "forward", ...l)}(?:)${X$h(`${e})`, "backward", ...l)}${e}`;
}
function X$h(t, e, n, i, r, s, o) {
  const l = u => e === "forward" ? u + 2 : n - u + 2 - 1;
  let c = "";
  for (let u = 0; u < n; u++) {
    const d = l(u);
    c += r_a(t, K0e`${a_a}|\\k<(?<backref>[^>]+)>`, ({
      0: h,
      groups: {
        captureName: p,
        unnamed: f,
        backref: g
      }
    }) => {
      if (g && i && !i.has(g)) return h;
      const _ = `_$${d}`;
      if (f || p) {
        const b = o + s.length + 1;
        return s.push(b), Mj1(r, b), f ? h : `(?<${p}${_}>`;
      }
      return K0e`\k<${g}${_}>`;
    }, V0e.DEFAULT);
  }
  return c;
}
function Mj1(t, e) {
  for (let n = 0; n < t.length; n++) t[n] >= e && t[n]++;
}
function Q$h(t, e, n, i, r, s) {
  if (t.size && i) {
    let o = 0;
    q$h(e, a_a, () => o++, V0e.DEFAULT);
    const a = s - o + r,
      l = new Map();
    return t.forEach((c, u) => {
      const d = (i - o * n) / n,
        h = o * n,
        p = u > a + o ? u + i : u,
        f = [];
      for (const g of c) if (g <= a) f.push(g);else if (g > a + o + d) f.push(g + i);else if (g <= a + o) for (let _ = 0; _ <= n; _++) f.push(g + o * _);else for (let _ = 0; _ <= n; _++) f.push(g + h + d * _);
      l.set(p, f);
    }), l;
  }
  return t;
}