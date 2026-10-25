function tUl(e, {
  inCharClass: t
}) {
  const n = e[1];
  if (n === "c" || n === "C") return Qxf(e);
  if ("dDhHsSwW".includes(n)) return tAf(e);
  if (e.startsWith(F$`\o{`)) throw new Error(`Incomplete, invalid, or unsupported octal code point "${e}"`);
  if (/^\\[pP]\{/.test(e)) {
    if (e.length === 3) throw new Error(`Incomplete or invalid Unicode property "${e}"`);
    return nAf(e);
  }
  if (/^\\x[89A-Fa-f]\p{AHex}/u.test(e)) try {
    const i = e.split(/\\x/).slice(1).map(o => parseInt(o, 16)),
      r = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }).decode(new Uint8Array(i)),
      s = new TextEncoder();
    return [...r].map(o => {
      const a = [...s.encode(o)].map(c => `\\x${c.toString(16)}`).join("");
      return E4e(GUt(o), a);
    });
  } catch {
    throw new Error(`Multibyte code "${e}" incomplete or invalid in Oniguruma`);
  }
  if (n === "u" || n === "x") return E4e(rAf(e), e);
  if (pxs.has(n)) return E4e(pxs.get(n), e);
  if (/\d/.test(n)) return zxf(t, e);
  if (e === "\\") throw new Error(F$`Incomplete escape "\"`);
  if (n === "M") throw new Error(`Unsupported meta "${e}"`);
  if ([...e].length === 2) return E4e(e.codePointAt(1), e);
  throw new Error(`Unexpected escape "${e}"`);
}
function Gxf(e) {
  return {
    type: "Alternator",
    raw: e
  };
}
function nUl(e, t) {
  return {
    type: "Assertion",
    kind: e,
    raw: t
  };
}
function iUl(e) {
  return {
    type: "Backreference",
    raw: e
  };
}
function E4e(e, t) {
  return {
    type: "Character",
    value: e,
    raw: t
  };
}
function jxf(e) {
  return {
    type: "CharacterClassClose",
    raw: e
  };
}
function Vxf(e) {
  return {
    type: "CharacterClassHyphen",
    raw: e
  };
}
function qxf(e) {
  return {
    type: "CharacterClassIntersector",
    raw: e
  };
}
function rUl(e, t) {
  return {
    type: "CharacterClassOpen",
    negate: e,
    raw: t
  };
}
function xbt(e, t, n = {}) {
  return {
    type: "CharacterSet",
    kind: e,
    ...n,
    raw: t
  };
}
function sUl(e, t, n = {}) {
  return e === "keep" ? {
    type: "Directive",
    kind: e,
    raw: t
  } : {
    type: "Directive",
    kind: e,
    flags: jUt(n.flags),
    raw: t
  };
}
function zxf(e, t) {
  return {
    type: "EscapedNumber",
    inCharClass: e,
    raw: t
  };
}
function Kxf(e) {
  return {
    type: "GroupClose",
    raw: e
  };
}
function VUt(e, t, n = {}) {
  return {
    type: "GroupOpen",
    kind: e,
    ...n,
    raw: t
  };
}
function Yxf(e, t, n, i) {
  return {
    type: "NamedCallout",
    kind: e,
    tag: t,
    arguments: n,
    raw: i
  };
}
function Xxf(e, t, n, i) {
  return {
    type: "Quantifier",
    kind: e,
    min: t,
    max: n,
    raw: i
  };
}
function Zxf(e) {
  return {
    type: "Subroutine",
    raw: e
  };
}
function Qxf(e) {
  const t = e[1] === "c" ? e[2] : e[3];
  if (!t || !/[A-Za-z]/.test(t)) throw new Error(`Unsupported control character "${e}"`);
  return E4e(GUt(t.toUpperCase()) - 64, e);
}
function Jxf(e, t) {
  let {
    on: n,
    off: i
  } = /^\(\?(?<on>[imx]*)(?:-(?<off>[-imx]*))?/.exec(e).groups;
  i ?? (i = "");
  const r = (t.getCurrentModX() || n.includes("x")) && !i.includes("x"),
    s = aUl(n),
    o = aUl(i),
    a = {};
  if (s && (a.enable = s), o && (a.disable = o), e.endsWith(")")) return t.replaceCurrentModX(r), sUl("flags", e, {
    flags: a
  });
  if (e.endsWith(":")) return t.pushModX(r), t.numOpenGroups++, VUt("group", e, {
    ...((s || o) && {
      flags: a
    })
  });
  throw new Error(`Unexpected flag modifier "${e}"`);
}
function eAf(e) {
  const t = /\(\*(?<name>[A-Za-z_]\w*)?(?:\[(?<tag>(?:[A-Za-z_]\w*)?)\])?(?:\{(?<args>[^}]*)\})?\)/.exec(e);
  if (!t) throw new Error(`Incomplete or invalid named callout "${e}"`);
  const {
    name: n,
    tag: i,
    args: r
  } = t.groups;
  if (!n) throw new Error(`Invalid named callout "${e}"`);
  if (i === "") throw new Error(`Named callout tag with empty value not allowed "${e}"`);
  const s = r ? r.split(",").filter(u => u !== "").map(u => /^[+-]?\d+$/.test(u) ? +u : u) : [],
    [o, a, c] = s,
    l = cUl.has(n) ? n.toLowerCase() : "custom";
  switch (l) {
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
      if (typeof c == "string" && !/^[A-Za-z_]\w*$/.test(c)) throw new Error(`Named callout argument three must be a tag or number "${c}"`);
      break;
    case "custom":
      throw new Error(`Undefined callout name "${n}"`);
    default:
      throw new Error(`Unexpected named callout kind "${l}"`);
  }
  return Yxf(l, i ?? null, r?.split(",") ?? null, e);
}
function oUl(e) {
  let t = null,
    n,
    i;
  if (e[0] === "{") {
    const {
        minStr: r,
        maxStr: s
      } = /^\{(?<minStr>\d*)(?:,(?<maxStr>\d*))?/.exec(e).groups,
      o = 1e5;
    if (+r > o || s && +s > o) throw new Error("Quantifier value unsupported in Oniguruma");
    if (n = +r, i = s === void 0 ? +r : s === "" ? 1 / 0 : +s, n > i && (t = "possessive", [n, i] = [i, n]), e.endsWith("?")) {
      if (t === "possessive") throw new Error('Unsupported possessive interval quantifier chain with "?"');
      t = "lazy";
    } else t || (t = "greedy");
  } else n = e[0] === "+" ? 1 : 0, i = e[0] === "?" ? 1 : 1 / 0, t = e[1] === "+" ? "possessive" : e[1] === "?" ? "lazy" : "greedy";
  return Xxf(t, n, i, e);
}
function tAf(e) {
  const t = e[1].toLowerCase();
  return xbt({
    d: "digit",
    h: "hex",
    s: "space",
    w: "word"
  }[t], e, {
    negate: e[1] !== t
  });
}
function nAf(e) {
  const {
    p: t,
    neg: n,
    value: i
  } = /^\\(?<p>[pP])\{(?<neg>\^?)(?<value>[^}]+)/.exec(e).groups;
  return xbt("property", e, {
    value: i,
    negate: t === "P" && !n || t === "p" && !!n
  });
}
function aUl(e) {
  const t = {};
  return e.includes("i") && (t.ignoreCase = !0), e.includes("m") && (t.dotAll = !0), e.includes("x") && (t.extended = !0), Object.keys(t).length ? t : null;
}
function iAf(e) {
  const t = {
    ignoreCase: !1,
    dotAll: !1,
    extended: !1,
    digitIsAscii: !1,
    posixIsAscii: !1,
    spaceIsAscii: !1,
    wordIsAscii: !1,
    textSegmentMode: null
  };
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (!"imxDPSWy".includes(i)) throw new Error(`Invalid flag "${i}"`);
    if (i === "y") {
      if (!/^y{[gw]}/.test(e.slice(n))) throw new Error('Invalid or unspecified flag "y" mode');
      t.textSegmentMode = e[n + 2] === "g" ? "grapheme" : "word", n += 3;
      continue;
    }
    t[{
      i: "ignoreCase",
      m: "dotAll",
      x: "extended",
      D: "digitIsAscii",
      P: "posixIsAscii",
      S: "spaceIsAscii",
      W: "wordIsAscii"
    }[i]] = !0;
  }
  return t;
}
function rAf(e) {
  if (/^(?:\\u(?!\p{AHex}{4})|\\x(?!\p{AHex}{1,2}|\{\p{AHex}{1,8}\}))/u.test(e)) throw new Error(`Incomplete or invalid escape "${e}"`);
  const t = e[2] === "{" ? /^\\x\{\s*(?<hex>\p{AHex}+)/u.exec(e).groups.hex : e.slice(2);
  return parseInt(t, 16);
}
function sAf(e, t) {
  const {
      raw: n,
      inCharClass: i
    } = e,
    r = n.slice(1);
  if (!i && (r !== "0" && r.length === 1 || r[0] !== "0" && +r <= t)) return [iUl(n)];
  const s = [],
    o = r.match(/^[0-7]+|\d/g);
  for (let a = 0; a < o.length; a++) {
    const c = o[a];
    let l;
    if (a === 0 && c !== "8" && c !== "9") {
      if (l = parseInt(c, 8), l > 127) throw new Error(F$`Octal encoded byte above 177 unsupported "${n}"`);
    } else l = GUt(c);
    s.push(E4e(l, (a === 0 ? "\\" : "") + c));
  }
  return s;
}
function oAf(e) {
  const t = [],
    n = new RegExp(VLi, "gy");
  let i;
  for (; i = n.exec(e);) {
    const r = i[0];
    if (r[0] === "{") {
      const s = /^\{(?<min>\d+),(?<max>\d+)\}\??$/.exec(r);
      if (s) {
        const {
          min: o,
          max: a
        } = s.groups;
        if (+o > +a && r.endsWith("?")) {
          n.lastIndex--, t.push(oUl(r.slice(0, -1)));
          continue;
        }
      }
    }
    t.push(oUl(r));
  }
  return t;
}
var dxs,
  hxs,
  VLi,
  yEn,
  qLi,
  cUl,
  pxs,
  aAf = W({
    "tokenize.js"() {
      I(), uxs(), dxs = F$`\[\^?`, hxs = `c.? | C(?:-.?)?|${F$`[pP]\{(?:\^?[-\x20_]*[A-Za-z][-\x20\w]*\})?`}|${F$`x[89A-Fa-f]\p{AHex}(?:\\x[89A-Fa-f]\p{AHex})*`}|${F$`u(?:\p{AHex}{4})? | x\{[^\}]*\}? | x\p{AHex}{0,2}`}|${F$`o\{[^\}]*\}?`}|${F$`\d{1,3}`}`, VLi = /[?*+][?+]?|\{(?:\d+(?:,\d*)?|,\d+)\}\??/, yEn = new RegExp(F$`
  \\ (?:
    ${hxs}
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
  | (?:${VLi.source})+
  | ${dxs}
  | .
`.replace(/\s+/g, ""), "gsu"), qLi = new RegExp(F$`
  \\ (?:
    ${hxs}
    | .
  )
  | \[:(?:\^?\p{Alpha}+|\^):\]
  | ${dxs}
  | &&
  | .
`.replace(/\s+/g, ""), "gsu"), cUl = new Set(["COUNT", "CMP", "ERROR", "FAIL", "MAX", "MISMATCH", "SKIP", "TOTAL_COUNT"]), pxs = new Map([["a", 7], ["b", 8], ["e", 27], ["f", 12], ["n", 10], ["r", 13], ["t", 9], ["v", 11]]);
    }
  });
function lUl(e, t) {
  if (!Array.isArray(e.body)) throw new Error("Expected node with body array");
  if (e.body.length !== 1) return !1;
  const n = e.body[0];
  return !t || Object.keys(t).every(i => t[i] === n[i]);
}
function cAf(e) {
  return uUl.has(e.type);
}
var uUl,
  dUl = W({
    "node-utils.js"() {
      I(), uUl = new Set(["AbsenceFunction", "Backreference", "CapturingGroup", "Character", "CharacterClass", "CharacterSet", "Group", "Quantifier", "Subroutine"]);
    }
  });
function hUl(e, t = {}) {
  const n = {
      flags: "",
      normalizeUnknownPropertyNames: !1,
      skipBackrefValidation: !1,
      skipLookbehindValidation: !1,
      skipPropertyNameValidation: !1,
      unicodePropertyMap: null,
      ...t,
      rules: {
        captureGroup: !1,
        singleline: !1,
        ...t.rules
      }
    },
    i = Uxf(e, {
      flags: n.flags,
      rules: {
        captureGroup: n.rules.captureGroup,
        singleline: n.rules.singleline
      }
    }),
    r = (p, g) => {
      const f = i.tokens[s.nextIndex];
      switch (s.parent = p, s.nextIndex++, f.type) {
        case "Alternator":
          return Abt();
        case "Assertion":
          return lAf(f);
        case "Backreference":
          return uAf(f, s);
        case "Character":
          return zLi(f.value, {
            useLastValid: !!g.isCheckingRangeEnd
          });
        case "CharacterClassHyphen":
          return dAf(f, s, g);
        case "CharacterClassOpen":
          return hAf(f, s, g);
        case "CharacterSet":
          return pAf(f, s);
        case "Directive":
          return bAf(f.kind, {
            flags: f.flags
          });
        case "GroupOpen":
          return mAf(f, s, g);
        case "NamedCallout":
          return SAf(f.kind, f.tag, f.arguments);
        case "Quantifier":
          return gAf(f, s);
        case "Subroutine":
          return fAf(f, s);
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
    o = wAf(yAf(i.flags));
  let a = o.body[0];
  for (; s.nextIndex < i.tokens.length;) {
    const p = r(a, {});
    p.type === "Alternative" ? (o.body.push(p), a = p) : a.body.push(p);
  }
  const {
    capturingGroups: c,
    hasNumberedRef: l,
    namedGroupsByName: u,
    subroutines: h
  } = s;
  if (l && u.size && !n.rules.captureGroup) throw new Error("Numbered backref/subroutine not allowed when using named capture");
  for (const {
    ref: p
  } of h) if (typeof p == "number") {
    if (p > c.length) throw new Error("Subroutine uses a group number that's not defined");
    p && (c[p - 1].isSubroutined = !0);
  } else if (u.has(p)) {
    if (u.get(p).length > 1) throw new Error(F$`Subroutine uses a duplicate group name "\g<${p}>"`);
    u.get(p)[0].isSubroutined = !0;
  } else throw new Error(F$`Subroutine uses a group name that's not defined "\g<${p}>"`);
  return o;
}
function lAf({
  kind: e
}) {
  return mxs(jUt({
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
  }[e], `Unexpected assertion kind "${e}"`), {
    negate: e === F$`\B` || e === F$`\Y`
  });
}
function uAf({
  raw: e
}, t) {
  const n = /^\\k[<']/.test(e),
    i = n ? e.slice(3, -1) : e.slice(1),
    r = (s, o = !1) => {
      const a = t.capturingGroups.length;
      let c = !1;
      if (s > a) if (t.skipBackrefValidation) c = !0;else throw new Error(`Not enough capturing groups defined to the left "${e}"`);
      return t.hasNumberedRef = !0, gxs(o ? a + 1 - s : s, {
        orphan: c
      });
    };
  if (n) {
    const s = /^(?<sign>-?)0*(?<num>[1-9]\d*)$/.exec(i);
    if (s) return r(+s.groups.num, !!s.groups.sign);
    if (/[-+]/.test(i)) throw new Error(`Invalid backref name "${e}"`);
    if (!t.namedGroupsByName.has(i)) throw new Error(`Group name not defined to the left "${e}"`);
    return gxs(i);
  }
  return r(+i);
}
function dAf(e, t, n) {
  const {
      tokens: i,
      walk: r
    } = t,
    s = t.parent,
    o = s.body.at(-1),
    a = i[t.nextIndex];
  if (!n.isCheckingRangeEnd && o && o.type !== "CharacterClass" && o.type !== "CharacterClassRange" && a && a.type !== "CharacterClassOpen" && a.type !== "CharacterClassClose" && a.type !== "CharacterClassIntersector") {
    const c = r(s, {
      ...n,
      isCheckingRangeEnd: !0
    });
    if (o.type === "Character" && c.type === "Character") return s.body.pop(), _Af(o, c);
    throw new Error("Invalid character class range");
  }
  return zLi(GUt("-"));
}
function hAf({
  negate: e
}, t, n) {
  const {
      tokens: i,
      walk: r
    } = t,
    s = i[t.nextIndex],
    o = [KLi()];
  let a = bUl(s);
  for (; a.type !== "CharacterClassClose";) {
    if (a.type === "CharacterClassIntersector") o.push(KLi()), t.nextIndex++;else {
      const l = o.at(-1);
      l.body.push(r(l, n));
    }
    a = bUl(i[t.nextIndex], s);
  }
  const c = KLi({
    negate: e
  });
  return o.length === 1 ? c.body = o[0].body : (c.kind = "intersection", c.body = o.map(l => l.body.length === 1 ? l.body[0] : l)), t.nextIndex++, c;
}
function pAf({
  kind: e,
  negate: t,
  value: n
}, i) {
  const {
    normalizeUnknownPropertyNames: r,
    skipPropertyNameValidation: s,
    unicodePropertyMap: o
  } = i;
  if (e === "property") {
    const a = YLi(n);
    if (jLi.has(a) && !o?.has(a)) e = "posix", n = a;else return qUt(n, {
      negate: t,
      normalizeUnknownPropertyNames: r,
      skipPropertyNameValidation: s,
      unicodePropertyMap: o
    });
  }
  return e === "posix" ? kAf(n, {
    negate: t
  }) : fxs(e, {
    negate: t
  });
}
function mAf(e, t, n) {
  const {
      tokens: i,
      capturingGroups: r,
      namedGroupsByName: s,
      skipLookbehindValidation: o,
      walk: a
    } = t,
    c = CAf(e),
    l = c.type === "AbsenceFunction",
    u = _Ul(c),
    h = u && c.negate;
  if (c.type === "CapturingGroup" && (r.push(c), c.name && Bxf(s, c.name, []).push(c)), l && n.isInAbsenceFunction) throw new Error("Nested absence function not supported by Oniguruma");
  let p = yUl(i[t.nextIndex]);
  for (; p.type !== "GroupClose";) {
    if (p.type === "Alternator") c.body.push(Abt()), t.nextIndex++;else {
      const g = c.body.at(-1),
        f = a(g, {
          ...n,
          isInAbsenceFunction: n.isInAbsenceFunction || l,
          isInLookbehind: n.isInLookbehind || u,
          isInNegLookbehind: n.isInNegLookbehind || h
        });
      if (g.body.push(f), (u || n.isInLookbehind) && !o) {
        const v = "Lookbehind includes a pattern not allowed by Oniguruma";
        if (h || n.isInNegLookbehind) {
          if (vUl(f) || f.type === "CapturingGroup") throw new Error(v);
        } else if (vUl(f) || _Ul(f) && f.negate) throw new Error(v);
      }
    }
    p = yUl(i[t.nextIndex]);
  }
  return t.nextIndex++, c;
}
function gAf({
  kind: e,
  min: t,
  max: n
}, i) {
  const r = i.parent,
    s = r.body.at(-1);
  if (!s || !cAf(s)) throw new Error("Quantifier requires a repeatable token");
  const o = mUl(e, t, n, s);
  return r.body.pop(), o;
}
function fAf({
  raw: e
}, t) {
  const {
    capturingGroups: n,
    subroutines: i
  } = t;
  let r = e.slice(3, -1);
  const s = /^(?<sign>[-+]?)0*(?<num>[1-9]\d*)$/.exec(r);
  if (s) {
    const a = +s.groups.num,
      c = n.length;
    if (t.hasNumberedRef = !0, r = {
      "": a,
      "+": c + a,
      "-": c + 1 - a
    }[s.groups.sign], r < 1) throw new Error("Invalid subroutine number");
  } else r === "0" && (r = 0);
  const o = gUl(r);
  return i.push(o), o;
}
function vAf(e, t) {
  if (e !== "repeater") throw new Error(`Unexpected absence function kind "${e}"`);
  return {
    type: "AbsenceFunction",
    kind: e,
    body: SEn(t?.body)
  };
}
function Abt(e) {
  return {
    type: "Alternative",
    body: fUl(e?.body)
  };
}
function mxs(e, t) {
  const n = {
    type: "Assertion",
    kind: e
  };
  return (e === "word_boundary" || e === "text_segment_boundary") && (n.negate = !!t?.negate), n;
}
function gxs(e, t) {
  const n = !!t?.orphan;
  return {
    type: "Backreference",
    ref: e,
    ...(n && {
      orphan: n
    })
  };
}
function pUl(e, t) {
  const n = {
    name: void 0,
    isSubroutined: !1,
    ...t
  };
  if (n.name !== void 0 && !TAf(n.name)) throw new Error(`Group name "${n.name}" invalid in Oniguruma`);
  return {
    type: "CapturingGroup",
    number: e,
    ...(n.name && {
      name: n.name
    }),
    ...(n.isSubroutined && {
      isSubroutined: n.isSubroutined
    }),
    body: SEn(t?.body)
  };
}
function zLi(e, t) {
  const n = {
    useLastValid: !1,
    ...t
  };
  if (e > 1114111) {
    const i = e.toString(16);
    if (n.useLastValid) e = 1114111;else throw e > 1310719 ? new Error(`Invalid code point out of range "\\x{${i}}"`) : new Error(`Invalid code point out of range in JS "\\x{${i}}"`);
  }
  return {
    type: "Character",
    value: e
  };
}
function KLi(e) {
  const t = {
    kind: "union",
    negate: !1,
    ...e
  };
  return {
    type: "CharacterClass",
    kind: t.kind,
    negate: t.negate,
    body: fUl(e?.body)
  };
}
function _Af(e, t) {
  if (t.value < e.value) throw new Error("Character class range out of order");
  return {
    type: "CharacterClassRange",
    min: e,
    max: t
  };
}
function fxs(e, t) {
  const n = !!t?.negate,
    i = {
      type: "CharacterSet",
      kind: e
    };
  return (e === "digit" || e === "hex" || e === "newline" || e === "space" || e === "word") && (i.negate = n), (e === "text_segment" || e === "newline" && !n) && (i.variableLength = !0), i;
}
function bAf(e, t = {}) {
  if (e === "keep") return {
    type: "Directive",
    kind: e
  };
  if (e === "flags") return {
    type: "Directive",
    kind: e,
    flags: jUt(t.flags)
  };
  throw new Error(`Unexpected directive kind "${e}"`);
}
function yAf(e) {
  return {
    type: "Flags",
    ...e
  };
}
function J0e(e) {
  const t = e?.atomic,
    n = e?.flags;
  if (t && n) throw new Error("Atomic group cannot have flags");
  return {
    type: "Group",
    ...(t && {
      atomic: t
    }),
    ...(n && {
      flags: n
    }),
    body: SEn(e?.body)
  };
}
function Rbt(e) {
  const t = {
    behind: !1,
    negate: !1,
    ...e
  };
  return {
    type: "LookaroundAssertion",
    kind: t.behind ? "lookbehind" : "lookahead",
    negate: t.negate,
    body: SEn(e?.body)
  };
}
function SAf(e, t, n) {
  return {
    type: "NamedCallout",
    kind: e,
    tag: t,
    arguments: n
  };
}
function kAf(e, t) {
  const n = !!t?.negate;
  if (!jLi.has(e)) throw new Error(`Invalid POSIX class "${e}"`);
  return {
    type: "CharacterSet",
    kind: "posix",
    value: e,
    negate: n
  };
}
function mUl(e, t, n, i) {
  if (t > n) throw new Error("Invalid reversed quantifier range");
  return {
    type: "Quantifier",
    kind: e,
    min: t,
    max: n,
    body: i
  };
}
function wAf(e, t) {
  return {
    type: "Regex",
    body: SEn(t?.body),
    flags: e
  };
}
function gUl(e) {
  return {
    type: "Subroutine",
    ref: e
  };
}
function qUt(e, t) {
  const n = {
    negate: !1,
    normalizeUnknownPropertyNames: !1,
    skipPropertyNameValidation: !1,
    unicodePropertyMap: null,
    ...t
  };
  let i = n.unicodePropertyMap?.get(YLi(e));
  if (!i) {
    if (n.normalizeUnknownPropertyNames) i = EAf(e);else if (n.unicodePropertyMap && !n.skipPropertyNameValidation) throw new Error(F$`Invalid Unicode property "\p{${e}}"`);
  }
  return {
    type: "CharacterSet",
    kind: "property",
    value: i ?? e,
    negate: n.negate
  };
}
function CAf({
  flags: e,
  kind: t,
  name: n,
  negate: i,
  number: r
}) {
  switch (t) {
    case "absence_repeater":
      return vAf("repeater");
    case "atomic":
      return J0e({
        atomic: !0
      });
    case "capturing":
      return pUl(r, {
        name: n
      });
    case "group":
      return J0e({
        flags: e
      });
    case "lookahead":
    case "lookbehind":
      return Rbt({
        behind: t === "lookbehind",
        negate: i
      });
    default:
      throw new Error(`Unexpected group kind "${t}"`);
  }
}
function SEn(e) {
  if (e === void 0) e = [Abt()];else if (!Array.isArray(e) || !e.length || !e.every(t => t.type === "Alternative")) throw new Error("Invalid body; expected array of one or more Alternative nodes");
  return e;
}
function fUl(e) {
  if (e === void 0) e = [];else if (!Array.isArray(e) || !e.every(t => !!t.type)) throw new Error("Invalid body; expected array of nodes");
  return e;
}
function vUl(e) {
  return e.type === "LookaroundAssertion" && e.kind === "lookahead";
}
function _Ul(e) {
  return e.type === "LookaroundAssertion" && e.kind === "lookbehind";
}
function TAf(e) {
  return /^[\p{Alpha}\p{Pc}][^)]*$/u.test(e);
}
function EAf(e) {
  return e.trim().replace(/[- _]+/g, "_").replace(/[A-Z][a-z]+(?=[A-Z])/g, "$&_").replace(/[A-Za-z]+/g, t => t[0].toUpperCase() + t.slice(1).toLowerCase());
}
function YLi(e) {
  return e.replace(/[- _]+/g, "").toLowerCase();
}
function bUl(e, t) {
  return jUt(e, `${t?.type === "Character" && t.value === 93 ? "Empty" : "Unclosed"} character class`);
}
function yUl(e) {
  return jUt(e, "Unclosed group");
}
var IAf = W({
  "parse.js"() {
    I(), aAf(), uxs(), dUl();
  }
});
function kEn(e, t, n = null) {
  function i(s, o) {
    for (let a = 0; a < s.length; a++) {
      const c = r(s[a], o, a, s);
      a = Math.max(-1, a + c);
    }
  }
  function r(s, o = null, a = null, c = null) {
    let l = 0,
      u = !1;
    const h = {
        node: s,
        parent: o,
        key: a,
        container: c,
        root: e,
        remove() {
          XLi(c).splice(Math.max(0, zUt(a) + l), 1), l--, u = !0;
        },
        removeAllNextSiblings() {
          return XLi(c).splice(zUt(a) + 1);
        },
        removeAllPrevSiblings() {
          const y = zUt(a) + l;
          return l -= y, XLi(c).splice(0, Math.max(0, y));
        },
        replaceWith(y, w = {}) {
          const E = !!w.traverse;
          c ? c[Math.max(0, zUt(a) + l)] = y : jUt(o, "Can't replace root node")[a] = y, E && r(y, o, a, c), u = !0;
        },
        replaceWithMultiple(y, w = {}) {
          const E = !!w.traverse;
          if (XLi(c).splice(Math.max(0, zUt(a) + l), 1, ...y), l += y.length - 1, E) {
            let x = 0;
            for (let A = 0; A < y.length; A++) x += r(y[A], o, zUt(a) + A + x, c);
          }
          u = !0;
        },
        skip() {
          u = !0;
        }
      },
      {
        type: p
      } = s,
      g = t["*"],
      f = t[p],
      v = typeof g == "function" ? g : g?.enter,
      b = typeof f == "function" ? f : f?.enter;
    if (v?.(h, n), b?.(h, n), !u) switch (p) {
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
        throw new Error(`Unexpected node type "${p}"`);
    }
    return f?.exit?.(h, n), g?.exit?.(h, n), l;
  }
  return r(e), e;
}
function XLi(e) {
  if (!Array.isArray(e)) throw new Error("Container expected");
  return e;
}
function zUt(e) {
  if (typeof e != "number") throw new Error("Numeric key expected");
  return e;
}
var xAf = W({
  "traverse.js"() {
    I(), uxs();
  }
});
function AAf(e, t) {
  for (let n = 0; n < e.length; n++) e[n] >= t && e[n]++;
}
function RAf(e, t, n, i) {
  return e.slice(0, t) + i + e.slice(t + n.length);
}
var SUl,
  MAf = W({
    "utils-internals.js"() {
      I(), SUl = String.raw`\(\?(?:[:=!>A-Za-z\-]|<[=!]|\(DEFINE\))`;
    }
  });
function vxs(e, t, n, i) {
  const r = new RegExp(String.raw`${t}|(?<$skip>\[\^?|\\?.)`, "gsu"),
    s = [!1];
  let o = 0,
    a = "";
  for (const c of e.matchAll(r)) {
    const {
      0: l,
      groups: {
        $skip: u
      }
    } = c;
    if (!u && (!i || i === lde.DEFAULT == !o)) {
      n instanceof Function ? a += n(c, {
        context: o ? lde.CHAR_CLASS : lde.DEFAULT,
        negated: s[s.length - 1]
      }) : a += n;
      continue;
    }
    l[0] === "[" ? (o++, s.push(l[1] === "^")) : l === "]" && o && (o--, s.pop()), a += l;
  }
  return a;
}
function kUl(e, t, n, i) {
  vxs(e, t, n, i);
}
function DAf(e, t, n = 0, i) {
  if (!new RegExp(t, "su").test(e)) return null;
  const r = new RegExp(`${t}|(?<$skip>\\\\?.)`, "gsu");
  r.lastIndex = n;
  let s = 0,
    o;
  for (; o = r.exec(e);) {
    const {
      0: a,
      groups: {
        $skip: c
      }
    } = o;
    if (!c && (!i || i === lde.DEFAULT == !s)) return o;
    a === "[" ? s++ : a === "]" && s && s--, r.lastIndex == o.index && r.lastIndex++;
  }
  return null;
}
function ZLi(e, t, n) {
  return !!DAf(e, t, 0, n);
}
function PAf(e, t) {
  const n = /\\?./gsu;
  n.lastIndex = t;
  let i = e.length,
    r = 0,
    s = 1,
    o;
  for (; o = n.exec(e);) {
    const [a] = o;
    if (a === "[") r++;else if (r) a === "]" && r--;else if (a === "(") s++;else if (a === ")" && (s--, !s)) {
      i = o.index;
      break;
    }
  }
  return e.slice(t, i);
}
var lde,
  wUl = W({
    "index.js"() {
      I(), lde = Object.freeze({
        DEFAULT: "DEFAULT",
        CHAR_CLASS: "CHAR_CLASS"
      });
    }
  });
function LAf(e, t) {
  const n = t?.hiddenCaptures ?? [];
  let i = t?.captureTransfers ?? new Map();
  if (!/\(\?>/.test(e)) return {
    pattern: e,
    captureTransfers: i,
    hiddenCaptures: n
  };
  const r = "(?>",
    s = "(?:(?=(",
    o = [0],
    a = [];
  let c = 0,
    l = 0,
    u = NaN,
    h;
  do {
    h = !1;
    let p = 0,
      g = 0,
      f = !1,
      v;
    for (_xs.lastIndex = Number.isNaN(u) ? 0 : u + s.length; v = _xs.exec(e);) {
      const {
        0: b,
        index: y,
        groups: {
          capturingStart: w,
          noncapturingStart: E
        }
      } = v;
      if (b === "[") p++;else if (p) b === "]" && p--;else if (b === r && !f) u = y, f = !0;else if (f && E) g++;else if (w) f ? g++ : (c++, o.push(c + l));else if (b === ")" && f) {
        if (!g) {
          l++;
          const x = c + l;
          if (e = `${e.slice(0, u)}${s}${e.slice(u + r.length, y)}))<$$${x}>)${e.slice(y + 1)}`, h = !0, a.push(x), AAf(n, x), i.size) {
            const A = new Map();
            i.forEach((M, D) => {
              A.set(D >= x ? D + 1 : D, M.map(L => L >= x ? L + 1 : L));
            }), i = A;
          }
          break;
        }
        g--;
      }
    }
  } while (h);
  return n.push(...a), e = vxs(e, String.raw`\\(?<backrefNum>[1-9]\d*)|<\$\$(?<wrappedBackrefNum>\d+)>`, ({
    0: p,
    groups: {
      backrefNum: g,
      wrappedBackrefNum: f
    }
  }) => {
    if (g) {
      const v = +g;
      if (v > o.length - 1) throw new Error(`Backref "${p}" greater than number of captures`);
      return `\\${o[v]}`;
    }
    return `\\${f}`;
  }, lde.DEFAULT), {
    pattern: e,
    captureTransfers: i,
    hiddenCaptures: n
  };
}
function NAf(e) {
  if (!new RegExp(`${bxs}\\+`).test(e)) return {
    pattern: e
  };
  const t = [];
  let n = null,
    i = null,
    r = "",
    s = 0,
    o;
  for (QLi.lastIndex = 0; o = QLi.exec(e);) {
    const {
      0: a,
      index: c,
      groups: {
        qBase: l,
        qMod: u,
        invalidQ: h
      }
    } = o;
    if (a === "[") s || (i = c), s++;else if (a === "]") s ? s-- : i = null;else if (!s) if (u === "+" && r && !r.startsWith("(")) {
      if (h) throw new Error(`Invalid quantifier "${a}"`);
      let p = -1;
      if (/^\{\d+\}$/.test(l)) e = RAf(e, c + l.length, u, "");else {
        if (r === ")" || r === "]") {
          const g = r === ")" ? n : i;
          if (g === null) throw new Error(`Invalid unmatched "${r}"`);
          e = `${e.slice(0, g)}(?>${e.slice(g, c)}${l})${e.slice(c + a.length)}`;
        } else e = `${e.slice(0, c - r.length)}(?>${r}${l})${e.slice(c + a.length)}`;
        p += 4;
      }
      QLi.lastIndex += p;
    } else a[0] === "(" ? t.push(c) : a === ")" && (n = t.length ? t.pop() : null);
    r = a;
  }
  return {
    pattern: e
  };
}
var _xs,
  bxs,
  QLi,
  CUl = W({
    "atomic.js"() {
      I(), MAf(), wUl(), _xs = new RegExp(String.raw`(?<noncapturingStart>${SUl})|(?<capturingStart>\((?:\?<[^>]+>)?)|\\?.`, "gsu"), bxs = String.raw`(?:[?*+]|\{\d+(?:,\d*)?\})`, QLi = new RegExp(String.raw`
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
| (?<qBase>${bxs})(?<qMod>[?+]?)(?<invalidQ>[?*+\{]?)
| \\?.
`.replace(/\s+/g, ""), "gsu");
    }
  }),
  OAf = W({
    "subclass.js"() {
      I();
    }
  }),
  FAf = W({
    "internals.js"() {
      I(), CUl(), OAf();
    }
  });
function BAf(e, t) {
  const {
    hiddenCaptures: n,
    mode: i
  } = {
    hiddenCaptures: [],
    mode: "plugin",
    ...t
  };
  let r = t?.captureTransfers ?? new Map();
  if (!new RegExp(JLi, "su").test(e)) return {
    pattern: e,
    captureTransfers: r,
    hiddenCaptures: n
  };
  if (i === "plugin" && ZLi(e, ude`\(\?\(DEFINE\)`, lde.DEFAULT)) throw new Error("DEFINE groups cannot be used with recursion");
  const s = [],
    o = ZLi(e, ude`\\[1-9]`, lde.DEFAULT),
    a = new Map(),
    c = [];
  let l = !1,
    u = 0,
    h = 0,
    p;
  for (uQe.lastIndex = 0; p = uQe.exec(e);) {
    const {
      0: g,
      groups: {
        captureName: f,
        rDepth: v,
        gRNameOrNum: b,
        gRDepth: y
      }
    } = p;
    if (g === "[") u++;else if (u) g === "]" && u--;else if (v) {
      if (TUl(v), l) throw new Error(eNi);
      if (o) throw new Error(`${i === "external" ? "Backrefs" : "Numbered backrefs"} cannot be used with global recursion`);
      const w = e.slice(0, p.index),
        E = e.slice(uQe.lastIndex);
      if (ZLi(E, JLi, lde.DEFAULT)) throw new Error(eNi);
      const x = +v - 1;
      e = EUl(w, E, x, !1, n, s, h), r = xUl(r, w, x, s.length, 0, h);
      break;
    } else if (b) {
      TUl(y);
      let w = !1;
      for (const B of c) if (B.name === b || B.num === +b) {
        if (w = !0, B.hasRecursedWithin) throw new Error(eNi);
        break;
      }
      if (!w) throw new Error(ude`Recursive \g cannot be used outside the referenced group "${i === "external" ? b : ude`\g<${b}&R=${y}>`}"`);
      const E = a.get(b),
        x = PAf(e, E);
      if (o && ZLi(x, ude`${wEn}|\((?!\?)`, lde.DEFAULT)) throw new Error(`${i === "external" ? "Backrefs" : "Numbered backrefs"} cannot be used with recursion of capturing groups`);
      const A = e.slice(E, p.index),
        M = x.slice(A.length + g.length),
        D = s.length,
        L = +y - 1,
        O = EUl(A, M, L, !0, n, s, h);
      r = xUl(r, A, L, s.length - D, D, h);
      const F = e.slice(0, E),
        H = e.slice(E + x.length);
      e = `${F}${O}${H}`, uQe.lastIndex += O.length - g.length - A.length - M.length, c.forEach(B => B.hasRecursedWithin = !0), l = !0;
    } else if (f) h++, a.set(String(h), uQe.lastIndex), a.set(f, uQe.lastIndex), c.push({
      num: h,
      name: f
    });else if (g[0] === "(") {
      const w = g === "(";
      w && (h++, a.set(String(h), uQe.lastIndex)), c.push(w ? {
        num: h
      } : {});
    } else g === ")" && c.pop();
  }
  return n.push(...s), {
    pattern: e,
    captureTransfers: r,
    hiddenCaptures: n
  };
}
function TUl(e) {
  const t = `Max depth must be integer between 2 and 100; used ${e}`;
  if (!/^[1-9]\d*$/.test(e)) throw new Error(t);
  if (e = +e, e < 2 || e > 100) throw new Error(t);
}
function EUl(e, t, n, i, r, s, o) {
  const a = new Set();
  i && kUl(e + t, wEn, ({
    groups: {
      captureName: l
    }
  }) => {
    a.add(l);
  }, lde.DEFAULT);
  const c = [n, i ? a : null, r, s, o];
  return `${e}${IUl(`(?:${e}`, "forward", ...c)}(?:)${IUl(`${t})`, "backward", ...c)}${t}`;
}
function IUl(e, t, n, i, r, s, o) {
  const c = u => t === "forward" ? u + 2 : n - u + 2 - 1;
  let l = "";
  for (let u = 0; u < n; u++) {
    const h = c(u);
    l += vxs(e, ude`${yxs}|\\k<(?<backref>[^>]+)>`, ({
      0: p,
      groups: {
        captureName: g,
        unnamed: f,
        backref: v
      }
    }) => {
      if (v && i && !i.has(v)) return p;
      const b = `_$${h}`;
      if (f || g) {
        const y = o + s.length + 1;
        return s.push(y), UAf(r, y), f ? p : `(?<${g}${b}>`;
      }
      return ude`\k<${v}${b}>`;
    }, lde.DEFAULT);
  }
  return l;
}
function UAf(e, t) {
  for (let n = 0; n < e.length; n++) e[n] >= t && e[n]++;
}
function xUl(e, t, n, i, r, s) {
  if (e.size && i) {
    let o = 0;
    kUl(t, yxs, () => o++, lde.DEFAULT);
    const a = s - o + r,
      c = new Map();
    return e.forEach((l, u) => {
      const h = (i - o * n) / n,
        p = o * n,
        g = u > a + o ? u + i : u,
        f = [];
      for (const v of l) if (v <= a) f.push(v);else if (v > a + o + h) f.push(v + i);else if (v <= a + o) for (let b = 0; b <= n; b++) f.push(v + o * b);else for (let b = 0; b <= n; b++) f.push(v + p + h * b);
      c.set(g, f);
    }), c;
  }
  return e;
}