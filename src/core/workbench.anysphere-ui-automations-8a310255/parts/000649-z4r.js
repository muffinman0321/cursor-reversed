function z4r(r, e, a, s) {
  const [l, u] = a;
  if (a === "[" || a === "[^") {
    const p = B4r(e, a, s);
    return {
      tokens: p.tokens,
      lastIndex: p.lastIndex
    };
  }
  if (l === "\\") {
    if ("AbBGyYzZ".includes(u)) return {
      token: lOt(a, a)
    };
    if (/^\\g[<']/.test(a)) {
      if (!/^\\g(?:<[^>]+>|'[^']+')$/.test(a)) throw new Error(`Invalid group name "${a}"`);
      return {
        token: Y4r(a)
      };
    }
    if (/^\\k[<']/.test(a)) {
      if (!/^\\k(?:<[^>]+>|'[^']+')$/.test(a)) throw new Error(`Invalid group name "${a}"`);
      return {
        token: uOt(a)
      };
    }
    if (u === "K") return {
      token: pOt("keep", a)
    };
    if (u === "N" || u === "R") return {
      token: TP("newline", a, {
        negate: u === "N"
      })
    };
    if (u === "O") return {
      token: TP("any", a)
    };
    if (u === "X") return {
      token: TP("text_segment", a)
    };
    const p = cOt(a, {
      inCharClass: !1
    });
    return Array.isArray(p) ? {
      tokens: p
    } : {
      token: p
    };
  }
  if (l === "(") {
    if (u === "*") return {
      token: e6r(a)
    };
    if (a === "(?{") throw new Error(`Unsupported callout "${a}"`);
    if (a.startsWith("(?#")) {
      if (e[s] !== ")") throw new Error('Unclosed comment group "(?#"');
      return {
        lastIndex: s + 1
      };
    }
    if (/^\(\?[-imx]+[:)]$/.test(a)) return {
      token: Q4r(a, r)
    };
    if (r.pushModX(r.getCurrentModX()), r.numOpenGroups++, a === "(" && !r.captureGroup || a === "(?:") return {
      token: eq("group", a)
    };
    if (a === "(?>") return {
      token: eq("atomic", a)
    };
    if (a === "(?=" || a === "(?!" || a === "(?<=" || a === "(?<!") return {
      token: eq(a[2] === "<" ? "lookbehind" : "lookahead", a, {
        negate: a.endsWith("!")
      })
    };
    if (a === "(" && r.captureGroup || a.startsWith("(?<") && a.endsWith(">") || a.startsWith("(?'") && a.endsWith("'")) return {
      token: eq("capturing", a, {
        ...(a !== "(" && {
          name: a.slice(3, -1)
        })
      })
    };
    if (a.startsWith("(?~")) {
      if (a === "(?~|") throw new Error(`Unsupported absence function kind "${a}"`);
      return {
        token: eq("absence_repeater", a)
      };
    }
    throw a === "(?(" ? new Error(`Unsupported conditional "${a}"`) : new Error(`Invalid or unsupported group option "${a}"`);
  }
  if (a === ")") {
    if (r.popModX(), r.numOpenGroups--, r.numOpenGroups < 0) throw new Error('Unmatched ")"');
    return {
      token: Z4r(a)
    };
  }
  if (r.getCurrentModX()) {
    if (a === "#") {
      const p = e.indexOf(`
`, s);
      return {
        lastIndex: p === -1 ? e.length : p
      };
    }
    if (/^\s$/.test(a)) {
      const p = /\s+/y;
      return p.lastIndex = s, {
        lastIndex: p.exec(e) ? p.lastIndex : s
      };
    }
  }
  if (a === ".") return {
    token: TP("dot", a)
  };
  if (a === "^" || a === "$") {
    const p = r.singleline ? {
      "^": Rb`\A`,
      $: Rb`\Z`
    }[a] : a;
    return {
      token: lOt(p, a)
    };
  }
  return a === "|" ? {
    token: U4r(a)
  } : pPe.test(a) ? {
    tokens: o6r(a)
  } : {
    token: XS(JB(a), a)
  };
}
function B4r(r, e, a) {
  const s = [dOt(e[1] === "^", e)];
  let l = 1,
    u;
  for (mPe.lastIndex = a; u = mPe.exec(r);) {
    const p = u[0];
    if (p[0] === "[" && p[1] !== ":") l++, s.push(dOt(p[1] === "^", p));else if (p === "]") {
      if (s.at(-1).type === "CharacterClassOpen") s.push(XS(93, p));else if (l--, s.push(G4r(p)), !l) break;
    } else {
      const m = q4r(p);
      Array.isArray(m) ? s.push(...m) : s.push(m);
    }
  }
  return {
    tokens: s,
    lastIndex: mPe.lastIndex || r.length
  };
}
function q4r(r) {
  if (r[0] === "\\") return cOt(r, {
    inCharClass: !0
  });
  if (r[0] === "[") {
    const e = /\[:(?<negate>\^?)(?<name>[a-z]+):\]/.exec(r);
    if (!e || !dPe.has(e.groups.name)) throw new Error(`Invalid POSIX class "${r}"`);
    return TP("posix", r, {
      value: e.groups.name,
      negate: !!e.groups.negate
    });
  }
  return r === "-" ? W4r(r) : r === "&&" ? H4r(r) : XS(JB(r), r);
}
function cOt(r, {
  inCharClass: e
}) {
  const a = r[1];
  if (a === "c" || a === "C") return J4r(r);
  if ("dDhHsSwW".includes(a)) return t6r(r);
  if (r.startsWith(Rb`\o{`)) throw new Error(`Incomplete, invalid, or unsupported octal code point "${r}"`);
  if (/^\\[pP]\{/.test(r)) {
    if (r.length === 3) throw new Error(`Incomplete or invalid Unicode property "${r}"`);
    return n6r(r);
  }
  if (/^\\x[89A-Fa-f]\p{AHex}/u.test(r)) try {
    const s = r.split(/\\x/).slice(1).map(p => parseInt(p, 16)),
      l = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }).decode(new Uint8Array(s)),
      u = new TextEncoder();
    return [...l].map(p => {
      const m = [...u.encode(p)].map(b => `\\x${b.toString(16)}`).join("");
      return XS(JB(p), m);
    });
  } catch {
    throw new Error(`Multibyte code "${r}" incomplete or invalid in Oniguruma`);
  }
  if (a === "u" || a === "x") return XS(i6r(r), r);
  if (bOt.has(a)) return XS(bOt.get(a), r);
  if (/\d/.test(a)) return V4r(e, r);
  if (r === "\\") throw new Error(Rb`Incomplete escape "\"`);
  if (a === "M") throw new Error(`Unsupported meta "${r}"`);
  if ([...r].length === 2) return XS(r.codePointAt(1), r);
  throw new Error(`Unexpected escape "${r}"`);
}
function U4r(r) {
  return {
    type: "Alternator",
    raw: r
  };
}
function lOt(r, e) {
  return {
    type: "Assertion",
    kind: r,
    raw: e
  };
}
function uOt(r) {
  return {
    type: "Backreference",
    raw: r
  };
}
function XS(r, e) {
  return {
    type: "Character",
    value: r,
    raw: e
  };
}
function G4r(r) {
  return {
    type: "CharacterClassClose",
    raw: r
  };
}
function W4r(r) {
  return {
    type: "CharacterClassHyphen",
    raw: r
  };
}
function H4r(r) {
  return {
    type: "CharacterClassIntersector",
    raw: r
  };
}
function dOt(r, e) {
  return {
    type: "CharacterClassOpen",
    negate: r,
    raw: e
  };
}
function TP(r, e, a = {}) {
  return {
    type: "CharacterSet",
    kind: r,
    ...a,
    raw: e
  };
}
function pOt(r, e, a = {}) {
  return r === "keep" ? {
    type: "Directive",
    kind: r,
    raw: e
  } : {
    type: "Directive",
    kind: r,
    flags: QB(a.flags),
    raw: e
  };
}
function V4r(r, e) {
  return {
    type: "EscapedNumber",
    inCharClass: r,
    raw: e
  };
}
function Z4r(r) {
  return {
    type: "GroupClose",
    raw: r
  };
}
function eq(r, e, a = {}) {
  return {
    type: "GroupOpen",
    kind: r,
    ...a,
    raw: e
  };
}
function K4r(r, e, a, s) {
  return {
    type: "NamedCallout",
    kind: r,
    tag: e,
    arguments: a,
    raw: s
  };
}
function X4r(r, e, a, s) {
  return {
    type: "Quantifier",
    kind: r,
    min: e,
    max: a,
    raw: s
  };
}
function Y4r(r) {
  return {
    type: "Subroutine",
    raw: r
  };
}
function J4r(r) {
  const e = r[1] === "c" ? r[2] : r[3];
  if (!e || !/[A-Za-z]/.test(e)) throw new Error(`Unsupported control character "${r}"`);
  return XS(JB(e.toUpperCase()) - 64, r);
}
function Q4r(r, e) {
  let {
    on: a,
    off: s
  } = /^\(\?(?<on>[imx]*)(?:-(?<off>[-imx]*))?/.exec(r).groups;
  s ?? (s = "");
  const l = (e.getCurrentModX() || a.includes("x")) && !s.includes("x"),
    u = fOt(a),
    p = fOt(s),
    m = {};
  if (u && (m.enable = u), p && (m.disable = p), r.endsWith(")")) return e.replaceCurrentModX(l), pOt("flags", r, {
    flags: m
  });
  if (r.endsWith(":")) return e.pushModX(l), e.numOpenGroups++, eq("group", r, {
    ...((u || p) && {
      flags: m
    })
  });
  throw new Error(`Unexpected flag modifier "${r}"`);
}
function e6r(r) {
  const e = /\(\*(?<name>[A-Za-z_]\w*)?(?:\[(?<tag>(?:[A-Za-z_]\w*)?)\])?(?:\{(?<args>[^}]*)\})?\)/.exec(r);
  if (!e) throw new Error(`Incomplete or invalid named callout "${r}"`);
  const {
    name: a,
    tag: s,
    args: l
  } = e.groups;
  if (!a) throw new Error(`Invalid named callout "${r}"`);
  if (s === "") throw new Error(`Named callout tag with empty value not allowed "${r}"`);
  const u = l ? l.split(",").filter(_ => _ !== "").map(_ => /^[+-]?\d+$/.test(_) ? +_ : _) : [],
    [p, m, b] = u,
    g = s6r.has(a) ? a.toLowerCase() : "custom";
  switch (g) {
    case "fail":
    case "mismatch":
    case "skip":
      if (u.length > 0) throw new Error(`Named callout arguments not allowed "${u}"`);
      break;
    case "error":
      if (u.length > 1) throw new Error(`Named callout allows only one argument "${u}"`);
      if (typeof p == "string") throw new Error(`Named callout argument must be a number "${p}"`);
      break;
    case "max":
      if (!u.length || u.length > 2) throw new Error(`Named callout must have one or two arguments "${u}"`);
      if (typeof p == "string" && !/^[A-Za-z_]\w*$/.test(p)) throw new Error(`Named callout argument one must be a tag or number "${p}"`);
      if (u.length === 2 && (typeof m == "number" || !/^[<>X]$/.test(m))) throw new Error(`Named callout optional argument two must be '<', '>', or 'X' "${m}"`);
      break;
    case "count":
    case "total_count":
      if (u.length > 1) throw new Error(`Named callout allows only one argument "${u}"`);
      if (u.length === 1 && (typeof p == "number" || !/^[<>X]$/.test(p))) throw new Error(`Named callout optional argument must be '<', '>', or 'X' "${p}"`);
      break;
    case "cmp":
      if (u.length !== 3) throw new Error(`Named callout must have three arguments "${u}"`);
      if (typeof p == "string" && !/^[A-Za-z_]\w*$/.test(p)) throw new Error(`Named callout argument one must be a tag or number "${p}"`);
      if (typeof m == "number" || !/^(?:[<>!=]=|[<>])$/.test(m)) throw new Error(`Named callout argument two must be '==', '!=', '>', '<', '>=', or '<=' "${m}"`);
      if (typeof b == "string" && !/^[A-Za-z_]\w*$/.test(b)) throw new Error(`Named callout argument three must be a tag or number "${b}"`);
      break;
    case "custom":
      throw new Error(`Undefined callout name "${a}"`);
    default:
      throw new Error(`Unexpected named callout kind "${g}"`);
  }
  return K4r(g, s ?? null, l?.split(",") ?? null, r);
}
function mOt(r) {
  let e = null,
    a,
    s;
  if (r[0] === "{") {
    const {
        minStr: l,
        maxStr: u
      } = /^\{(?<minStr>\d*)(?:,(?<maxStr>\d*))?/.exec(r).groups,
      p = 1e5;
    if (+l > p || u && +u > p) throw new Error("Quantifier value unsupported in Oniguruma");
    if (a = +l, s = u === void 0 ? +l : u === "" ? 1 / 0 : +u, a > s && (e = "possessive", [a, s] = [s, a]), r.endsWith("?")) {
      if (e === "possessive") throw new Error('Unsupported possessive interval quantifier chain with "?"');
      e = "lazy";
    } else e || (e = "greedy");
  } else a = r[0] === "+" ? 1 : 0, s = r[0] === "?" ? 1 : 1 / 0, e = r[1] === "+" ? "possessive" : r[1] === "?" ? "lazy" : "greedy";
  return X4r(e, a, s, r);
}
function t6r(r) {
  const e = r[1].toLowerCase();
  return TP({
    d: "digit",
    h: "hex",
    s: "space",
    w: "word"
  }[e], r, {
    negate: r[1] !== e
  });
}
function n6r(r) {
  const {
    p: e,
    neg: a,
    value: s
  } = /^\\(?<p>[pP])\{(?<neg>\^?)(?<value>[^}]+)/.exec(r).groups;
  return TP("property", r, {
    value: s,
    negate: e === "P" && !a || e === "p" && !!a
  });
}
function fOt(r) {
  const e = {};
  return r.includes("i") && (e.ignoreCase = !0), r.includes("m") && (e.dotAll = !0), r.includes("x") && (e.extended = !0), Object.keys(e).length ? e : null;
}
function r6r(r) {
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
  for (let a = 0; a < r.length; a++) {
    const s = r[a];
    if (!"imxDPSWy".includes(s)) throw new Error(`Invalid flag "${s}"`);
    if (s === "y") {
      if (!/^y{[gw]}/.test(r.slice(a))) throw new Error('Invalid or unspecified flag "y" mode');
      e.textSegmentMode = r[a + 2] === "g" ? "grapheme" : "word", a += 3;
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
    }[s]] = !0;
  }
  return e;
}
function i6r(r) {
  if (/^(?:\\u(?!\p{AHex}{4})|\\x(?!\p{AHex}{1,2}|\{\p{AHex}{1,8}\}))/u.test(r)) throw new Error(`Incomplete or invalid escape "${r}"`);
  const e = r[2] === "{" ? /^\\x\{\s*(?<hex>\p{AHex}+)/u.exec(r).groups.hex : r.slice(2);
  return parseInt(e, 16);
}
function a6r(r, e) {
  const {
      raw: a,
      inCharClass: s
    } = r,
    l = a.slice(1);
  if (!s && (l !== "0" && l.length === 1 || l[0] !== "0" && +l <= e)) return [uOt(a)];
  const u = [],
    p = l.match(/^[0-7]+|\d/g);
  for (let m = 0; m < p.length; m++) {
    const b = p[m];
    let g;
    if (m === 0 && b !== "8" && b !== "9") {
      if (g = parseInt(b, 8), g > 127) throw new Error(Rb`Octal encoded byte above 177 unsupported "${a}"`);
    } else g = JB(b);
    u.push(XS(g, (m === 0 ? "\\" : "") + b));
  }
  return u;
}
function o6r(r) {
  const e = [],
    a = new RegExp(pPe, "gy");
  let s;
  for (; s = a.exec(r);) {
    const l = s[0];
    if (l[0] === "{") {
      const u = /^\{(?<min>\d+),(?<max>\d+)\}\??$/.exec(l);
      if (u) {
        const {
          min: p,
          max: m
        } = u.groups;
        if (+p > +m && l.endsWith("?")) {
          a.lastIndex--, e.push(mOt(l.slice(0, -1)));
          continue;
        }
      }
    }
    e.push(mOt(l));
  }
  return e;
}
var hOt,
  gOt,
  pPe,
  Xhe,
  mPe,
  s6r,
  bOt,
  O9i = Te({
    "tokenize.js"() {
      "use strict";

      sOt(), hOt = Rb`\[\^?`, gOt = `c.? | C(?:-.?)?|${Rb`[pP]\{(?:\^?[-\x20_]*[A-Za-z][-\x20\w]*\})?`}|${Rb`x[89A-Fa-f]\p{AHex}(?:\\x[89A-Fa-f]\p{AHex})*`}|${Rb`u(?:\p{AHex}{4})? | x\{[^\}]*\}? | x\p{AHex}{0,2}`}|${Rb`o\{[^\}]*\}?`}|${Rb`\d{1,3}`}`, pPe = /[?*+][?+]?|\{(?:\d+(?:,\d*)?|,\d+)\}\??/, Xhe = new RegExp(Rb`
  \\ (?:
    ${gOt}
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
  | (?:${pPe.source})+
  | ${hOt}
  | .
`.replace(/\s+/g, ""), "gsu"), mPe = new RegExp(Rb`
  \\ (?:
    ${gOt}
    | .
  )
  | \[:(?:\^?\p{Alpha}+|\^):\]
  | ${hOt}
  | &&
  | .
`.replace(/\s+/g, ""), "gsu"), i(O4r, "M"), i(z4r, "F"), i(B4r, "K"), i(q4r, "X"), i(cOt, "x"), i(U4r, "P"), i(lOt, "w"), i(uOt, "A"), i(XS, "d"), i(G4r, "z"), i(W4r, "U"), i(H4r, "H"), i(dOt, "E"), i(TP, "k"), i(pOt, "I"), i(V4r, "W"), i(Z4r, "Q"), i(eq, "f"), i(K4r, "D"), i(X4r, "_"), i(Y4r, "R"), s6r = new Set(["COUNT", "CMP", "ERROR", "FAIL", "MAX", "MISMATCH", "SKIP", "TOTAL_COUNT"]), bOt = new Map([["a", 7], ["b", 8], ["e", 27], ["f", 12], ["n", 10], ["r", 13], ["t", 9], ["v", 11]]), i(J4r, "Z"), i(Q4r, "L"), i(e6r, "j"), i(mOt, "O"), i(t6r, "q"), i(n6r, "V"), i(fOt, "v"), i(r6r, "Y"), i(i6r, "J"), i(a6r, "ee"), i(o6r, "te");
    }
  });
function yOt(r, e) {
  if (!Array.isArray(r.body)) throw new Error("Expected node with body array");
  if (r.body.length !== 1) return !1;
  const a = r.body[0];
  return !e || Object.keys(e).every(s => e[s] === a[s]);
}
function c6r(r) {
  return l6r.has(r.type);
}
var l6r,
  z9i = Te({
    "node-utils.js"() {
      "use strict";

      i(yOt, "o"), i(c6r, "s"), l6r = new Set(["AbsenceFunction", "Backreference", "CapturingGroup", "Character", "CharacterClass", "CharacterSet", "Group", "Quantifier", "Subroutine"]);
    }
  });
function wOt(r, e = {}) {
  const a = {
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
    s = O4r(r, {
      flags: a.flags,
      rules: {
        captureGroup: a.rules.captureGroup,
        singleline: a.rules.singleline
      }
    }),
    l = i((x, C) => {
      const E = s.tokens[u.nextIndex];
      switch (u.parent = x, u.nextIndex++, E.type) {
        case "Alternator":
          return $P();
        case "Assertion":
          return u6r(E);
        case "Backreference":
          return d6r(E, u);
        case "Character":
          return Yhe(E.value, {
            useLastValid: !!C.isCheckingRangeEnd
          });
        case "CharacterClassHyphen":
          return p6r(E, u, C);
        case "CharacterClassOpen":
          return m6r(E, u, C);
        case "CharacterSet":
          return f6r(E, u);
        case "Directive":
          return _6r(E.kind, {
            flags: E.flags
          });
        case "GroupOpen":
          return h6r(E, u, C);
        case "NamedCallout":
          return k6r(E.kind, E.tag, E.arguments);
        case "Quantifier":
          return g6r(E, u);
        case "Subroutine":
          return b6r(E, u);
        default:
          throw new Error(`Unexpected token type "${E.type}"`);
      }
    }, "s"),
    u = {
      capturingGroups: [],
      hasNumberedRef: !1,
      namedGroupsByName: new Map(),
      nextIndex: 0,
      normalizeUnknownPropertyNames: a.normalizeUnknownPropertyNames,
      parent: null,
      skipBackrefValidation: a.skipBackrefValidation,
      skipLookbehindValidation: a.skipLookbehindValidation,
      skipPropertyNameValidation: a.skipPropertyNameValidation,
      subroutines: [],
      tokens: s.tokens,
      unicodePropertyMap: a.unicodePropertyMap,
      walk: l
    },
    p = C6r(v6r(s.flags));
  let m = p.body[0];
  for (; u.nextIndex < s.tokens.length;) {
    const x = l(m, {});
    x.type === "Alternative" ? (p.body.push(x), m = x) : m.body.push(x);
  }
  const {
    capturingGroups: b,
    hasNumberedRef: g,
    namedGroupsByName: _,
    subroutines: k
  } = u;
  if (g && _.size && !a.rules.captureGroup) throw new Error("Numbered backref/subroutine not allowed when using named capture");
  for (const {
    ref: x
  } of k) if (typeof x == "number") {
    if (x > b.length) throw new Error("Subroutine uses a group number that's not defined");
    x && (b[x - 1].isSubroutined = !0);
  } else if (_.has(x)) {
    if (_.get(x).length > 1) throw new Error(Rb`Subroutine uses a duplicate group name "\g<${x}>"`);
    _.get(x)[0].isSubroutined = !0;
  } else throw new Error(Rb`Subroutine uses a group name that's not defined "\g<${x}>"`);
  return p;
}
function u6r({
  kind: r
}) {
  return fPe(QB({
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
  }[r], `Unexpected assertion kind "${r}"`), {
    negate: r === Rb`\B` || r === Rb`\Y`
  });
}
function d6r({
  raw: r
}, e) {
  const a = /^\\k[<']/.test(r),
    s = a ? r.slice(3, -1) : r.slice(1),
    l = i((u, p = !1) => {
      const m = e.capturingGroups.length;
      let b = !1;
      if (u > m) if (e.skipBackrefValidation) b = !0;else throw new Error(`Not enough capturing groups defined to the left "${r}"`);
      return e.hasNumberedRef = !0, hPe(p ? m + 1 - u : u, {
        orphan: b
      });
    }, "s");
  if (a) {
    const u = /^(?<sign>-?)0*(?<num>[1-9]\d*)$/.exec(s);
    if (u) return l(+u.groups.num, !!u.groups.sign);
    if (/[-+]/.test(s)) throw new Error(`Invalid backref name "${r}"`);
    if (!e.namedGroupsByName.has(s)) throw new Error(`Group name not defined to the left "${r}"`);
    return hPe(s);
  }
  return l(+s);
}
function p6r(r, e, a) {
  const {
      tokens: s,
      walk: l
    } = e,
    u = e.parent,
    p = u.body.at(-1),
    m = s[e.nextIndex];
  if (!a.isCheckingRangeEnd && p && p.type !== "CharacterClass" && p.type !== "CharacterClassRange" && m && m.type !== "CharacterClassOpen" && m.type !== "CharacterClassClose" && m.type !== "CharacterClassIntersector") {
    const b = l(u, {
      ...a,
      isCheckingRangeEnd: !0
    });
    if (p.type === "Character" && b.type === "Character") return u.body.pop(), w6r(p, b);
    throw new Error("Invalid character class range");
  }
  return Yhe(JB("-"));
}
function m6r({
  negate: r
}, e, a) {
  const {
      tokens: s,
      walk: l
    } = e,
    u = s[e.nextIndex],
    p = [Jhe()];
  let m = EOt(u);
  for (; m.type !== "CharacterClassClose";) {
    if (m.type === "CharacterClassIntersector") p.push(Jhe()), e.nextIndex++;else {
      const g = p.at(-1);
      g.body.push(l(g, a));
    }
    m = EOt(s[e.nextIndex], u);
  }
  const b = Jhe({
    negate: r
  });
  return p.length === 1 ? b.body = p[0].body : (b.kind = "intersection", b.body = p.map(g => g.body.length === 1 ? g.body[0] : g)), e.nextIndex++, b;
}
function f6r({
  kind: r,
  negate: e,
  value: a
}, s) {
  const {
    normalizeUnknownPropertyNames: l,
    skipPropertyNameValidation: u,
    unicodePropertyMap: p
  } = s;
  if (r === "property") {
    const m = Qhe(a);
    if (dPe.has(m) && !p?.has(m)) r = "posix", a = m;else return tq(a, {
      negate: e,
      normalizeUnknownPropertyNames: l,
      skipPropertyNameValidation: u,
      unicodePropertyMap: p
    });
  }
  return r === "posix" ? x6r(a, {
    negate: e
  }) : gPe(r, {
    negate: e
  });
}
function h6r(r, e, a) {
  const {
      tokens: s,
      capturingGroups: l,
      namedGroupsByName: u,
      skipLookbehindValidation: p,
      walk: m
    } = e,
    b = S6r(r),
    g = b.type === "AbsenceFunction",
    _ = SOt(b),
    k = _ && b.negate;
  if (b.type === "CapturingGroup" && (l.push(b), b.name && F4r(u, b.name, []).push(b)), g && a.isInAbsenceFunction) throw new Error("Nested absence function not supported by Oniguruma");
  let x = AOt(s[e.nextIndex]);
  for (; x.type !== "GroupClose";) {
    if (x.type === "Alternator") b.body.push($P()), e.nextIndex++;else {
      const C = b.body.at(-1),
        E = m(C, {
          ...a,
          isInAbsenceFunction: a.isInAbsenceFunction || g,
          isInLookbehind: a.isInLookbehind || _,
          isInNegLookbehind: a.isInNegLookbehind || k
        });
      if (C.body.push(E), (_ || a.isInLookbehind) && !p) {
        const A = "Lookbehind includes a pattern not allowed by Oniguruma";
        if (k || a.isInNegLookbehind) {
          if (COt(E) || E.type === "CapturingGroup") throw new Error(A);
        } else if (COt(E) || SOt(E) && E.negate) throw new Error(A);
      }
    }
    x = AOt(s[e.nextIndex]);
  }
  return e.nextIndex++, b;
}
function g6r({
  kind: r,
  min: e,
  max: a
}, s) {
  const l = s.parent,
    u = l.body.at(-1);
  if (!u || !c6r(u)) throw new Error("Quantifier requires a repeatable token");
  const p = vOt(r, e, a, u);
  return l.body.pop(), p;
}
function b6r({
  raw: r
}, e) {
  const {
    capturingGroups: a,
    subroutines: s
  } = e;
  let l = r.slice(3, -1);
  const u = /^(?<sign>[-+]?)0*(?<num>[1-9]\d*)$/.exec(l);
  if (u) {
    const m = +u.groups.num,
      b = a.length;
    if (e.hasNumberedRef = !0, l = {
      "": m,
      "+": b + m,
      "-": b + 1 - m
    }[u.groups.sign], l < 1) throw new Error("Invalid subroutine number");
  } else l === "0" && (l = 0);
  const p = kOt(l);
  return s.push(p), p;
}
function y6r(r, e) {
  if (r !== "repeater") throw new Error(`Unexpected absence function kind "${r}"`);
  return {
    type: "AbsenceFunction",
    kind: r,
    body: rQ(e?.body)
  };
}
function $P(r) {
  return {
    type: "Alternative",
    body: xOt(r?.body)
  };
}
function fPe(r, e) {
  const a = {
    type: "Assertion",
    kind: r
  };
  return (r === "word_boundary" || r === "text_segment_boundary") && (a.negate = !!e?.negate), a;
}
function hPe(r, e) {
  const a = !!e?.orphan;
  return {
    type: "Backreference",
    ref: r,
    ...(a && {
      orphan: a
    })
  };
}
function _Ot(r, e) {
  const a = {
    name: void 0,
    isSubroutined: !1,
    ...e
  };
  if (a.name !== void 0 && !E6r(a.name)) throw new Error(`Group name "${a.name}" invalid in Oniguruma`);
  return {
    type: "CapturingGroup",
    number: r,
    ...(a.name && {
      name: a.name
    }),
    ...(a.isSubroutined && {
      isSubroutined: a.isSubroutined
    }),
    body: rQ(e?.body)
  };
}
function Yhe(r, e) {
  const a = {
    useLastValid: !1,
    ...e
  };
  if (r > 1114111) {
    const s = r.toString(16);
    if (a.useLastValid) r = 1114111;else throw r > 1310719 ? new Error(`Invalid code point out of range "\\x{${s}}"`) : new Error(`Invalid code point out of range in JS "\\x{${s}}"`);
  }
  return {
    type: "Character",
    value: r
  };
}
function Jhe(r) {
  const e = {
    kind: "union",
    negate: !1,
    ...r
  };
  return {
    type: "CharacterClass",
    kind: e.kind,
    negate: e.negate,
    body: xOt(r?.body)
  };
}
function w6r(r, e) {
  if (e.value < r.value) throw new Error("Character class range out of order");
  return {
    type: "CharacterClassRange",
    min: r,
    max: e
  };
}
function gPe(r, e) {
  const a = !!e?.negate,
    s = {
      type: "CharacterSet",
      kind: r
    };
  return (r === "digit" || r === "hex" || r === "newline" || r === "space" || r === "word") && (s.negate = a), (r === "text_segment" || r === "newline" && !a) && (s.variableLength = !0), s;
}
function _6r(r, e = {}) {
  if (r === "keep") return {
    type: "Directive",
    kind: r
  };
  if (r === "flags") return {
    type: "Directive",
    kind: r,
    flags: QB(e.flags)
  };
  throw new Error(`Unexpected directive kind "${r}"`);
}
function v6r(r) {
  return {
    type: "Flags",
    ...r
  };
}
function Y4(r) {
  const e = r?.atomic,
    a = r?.flags;
  if (e && a) throw new Error("Atomic group cannot have flags");
  return {
    type: "Group",
    ...(e && {
      atomic: e
    }),
    ...(a && {
      flags: a
    }),
    body: rQ(r?.body)
  };
}
function IP(r) {
  const e = {
    behind: !1,
    negate: !1,
    ...r
  };
  return {
    type: "LookaroundAssertion",
    kind: e.behind ? "lookbehind" : "lookahead",
    negate: e.negate,
    body: rQ(r?.body)
  };
}
function k6r(r, e, a) {
  return {
    type: "NamedCallout",
    kind: r,
    tag: e,
    arguments: a
  };
}
function x6r(r, e) {
  const a = !!e?.negate;
  if (!dPe.has(r)) throw new Error(`Invalid POSIX class "${r}"`);
  return {
    type: "CharacterSet",
    kind: "posix",
    value: r,
    negate: a
  };
}
function vOt(r, e, a, s) {
  if (e > a) throw new Error("Invalid reversed quantifier range");
  return {
    type: "Quantifier",
    kind: r,
    min: e,
    max: a,
    body: s
  };
}
function C6r(r, e) {
  return {
    type: "Regex",
    body: rQ(e?.body),
    flags: r
  };
}
function kOt(r) {
  return {
    type: "Subroutine",
    ref: r
  };
}
function tq(r, e) {
  const a = {
    negate: !1,
    normalizeUnknownPropertyNames: !1,
    skipPropertyNameValidation: !1,
    unicodePropertyMap: null,
    ...e
  };
  let s = a.unicodePropertyMap?.get(Qhe(r));
  if (!s) {
    if (a.normalizeUnknownPropertyNames) s = A6r(r);else if (a.unicodePropertyMap && !a.skipPropertyNameValidation) throw new Error(Rb`Invalid Unicode property "\p{${r}}"`);
  }
  return {
    type: "CharacterSet",
    kind: "property",
    value: s ?? r,
    negate: a.negate
  };
}
function S6r({
  flags: r,
  kind: e,
  name: a,
  negate: s,
  number: l
}) {
  switch (e) {
    case "absence_repeater":
      return y6r("repeater");
    case "atomic":
      return Y4({
        atomic: !0
      });
    case "capturing":
      return _Ot(l, {
        name: a
      });
    case "group":
      return Y4({
        flags: r
      });
    case "lookahead":
    case "lookbehind":
      return IP({
        behind: e === "lookbehind",
        negate: s
      });
    default:
      throw new Error(`Unexpected group kind "${e}"`);
  }
}
function rQ(r) {
  if (r === void 0) r = [$P()];else if (!Array.isArray(r) || !r.length || !r.every(e => e.type === "Alternative")) throw new Error("Invalid body; expected array of one or more Alternative nodes");
  return r;
}
function xOt(r) {
  if (r === void 0) r = [];else if (!Array.isArray(r) || !r.every(e => !!e.type)) throw new Error("Invalid body; expected array of nodes");
  return r;
}
function COt(r) {
  return r.type === "LookaroundAssertion" && r.kind === "lookahead";
}
function SOt(r) {
  return r.type === "LookaroundAssertion" && r.kind === "lookbehind";
}
function E6r(r) {
  return /^[\p{Alpha}\p{Pc}][^)]*$/u.test(r);
}
function A6r(r) {
  return r.trim().replace(/[- _]+/g, "_").replace(/[A-Z][a-z]+(?=[A-Z])/g, "$&_").replace(/[A-Za-z]+/g, e => e[0].toUpperCase() + e.slice(1).toLowerCase());
}
function Qhe(r) {
  return r.replace(/[- _]+/g, "").toLowerCase();
}
function EOt(r, e) {
  return QB(r, `${e?.type === "Character" && e.value === 93 ? "Empty" : "Unclosed"} character class`);
}
function AOt(r) {
  return QB(r, "Unclosed group");
}
var bPe = Te({
  "parse.js"() {
    "use strict";

    O9i(), sOt(), z9i(), i(wOt, "J"), i(u6r, "W"), i(d6r, "X"), i(p6r, "ee"), i(m6r, "re"), i(f6r, "ne"), i(h6r, "te"), i(g6r, "oe"), i(b6r, "ae"), i(y6r, "G"), i($P, "b"), i(fPe, "F"), i(hPe, "k"), i(_Ot, "P"), i(Yhe, "m"), i(Jhe, "C"), i(w6r, "L"), i(gPe, "E"), i(_6r, "I"), i(v6r, "T"), i(Y4, "A"), i(IP, "K"), i(k6r, "U"), i(x6r, "R"), i(vOt, "_"), i(C6r, "B"), i(kOt, "O"), i(tq, "Q"), i(S6r, "ie"), i(rQ, "h"), i(xOt, "V"), i(COt, "M"), i(SOt, "$"), i(E6r, "se"), i(A6r, "de"), i(Qhe, "w"), i(EOt, "z"), i(AOt, "D");
  }
});
function iQ(r, e, a = null) {
  function s(u, p) {
    for (let m = 0; m < u.length; m++) {
      const b = l(u[m], p, m, u);
      m = Math.max(-1, m + b);
    }
  }
  i(s, "u");
  function l(u, p = null, m = null, b = null) {
    let g = 0,
      _ = !1;
    const k = {
        node: u,
        parent: p,
        key: m,
        container: b,
        root: r,
        remove() {
          ege(b).splice(Math.max(0, nq(m) + g), 1), g--, _ = !0;
        },
        removeAllNextSiblings() {
          return ege(b).splice(nq(m) + 1);
        },
        removeAllPrevSiblings() {
          const I = nq(m) + g;
          return g -= I, ege(b).splice(0, Math.max(0, I));
        },
        replaceWith(I, R = {}) {
          const M = !!R.traverse;
          b ? b[Math.max(0, nq(m) + g)] = I : QB(p, "Can't replace root node")[m] = I, M && l(I, p, m, b), _ = !0;
        },
        replaceWithMultiple(I, R = {}) {
          const M = !!R.traverse;
          if (ege(b).splice(Math.max(0, nq(m) + g), 1, ...I), g += I.length - 1, M) {
            let P = 0;
            for (let j = 0; j < I.length; j++) P += l(I[j], p, nq(m) + j + P, b);
          }
          _ = !0;
        },
        skip() {
          _ = !0;
        }
      },
      {
        type: x
      } = u,
      C = e["*"],
      E = e[x],
      A = typeof C == "function" ? C : C?.enter,
      $ = typeof E == "function" ? E : E?.enter;
    if (A?.(k, a), $?.(k, a), !_) switch (x) {
      case "AbsenceFunction":
      case "CapturingGroup":
      case "Group":
        s(u.body, u);
        break;
      case "Alternative":
      case "CharacterClass":
        s(u.body, u);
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
        l(u.min, u, "min"), l(u.max, u, "max");
        break;
      case "LookaroundAssertion":
        s(u.body, u);
        break;
      case "Quantifier":
        l(u.body, u, "body");
        break;
      case "Regex":
        s(u.body, u), l(u.flags, u, "flags");
        break;
      default:
        throw new Error(`Unexpected node type "${x}"`);
    }
    return E?.exit?.(k, a), C?.exit?.(k, a), g;
  }
  return i(l, "n"), l(r), r;
}
function ege(r) {
  if (!Array.isArray(r)) throw new Error("Container expected");
  return r;
}
function nq(r) {
  if (typeof r != "number") throw new Error("Numeric key expected");
  return r;
}
var T6r = Te({
  "traverse.js"() {
    "use strict";

    sOt(), i(iQ, "S"), i(ege, "f"), i(nq, "l");
  }
});
function $6r(r, e) {
  for (let a = 0; a < r.length; a++) r[a] >= e && r[a]++;
}
function I6r(r, e, a, s) {
  return r.slice(0, e) + s + r.slice(e + a.length);
}
var N6r,
  B9i = Te({
    "utils-internals.js"() {
      N6r = String.raw`\(\?(?:[:=!>A-Za-z\-]|<[=!]|\(DEFINE\))`, i($6r, "incrementIfAtLeast"), i(I6r, "spliceStr");
    }
  });
function yPe(r, e, a, s) {
  const l = new RegExp(String.raw`${e}|(?<$skip>\[\^?|\\?.)`, "gsu"),
    u = [!1];
  let p = 0,
    m = "";
  for (const b of r.matchAll(l)) {
    const {
      0: g,
      groups: {
        $skip: _
      }
    } = b;
    if (!_ && (!s || s === h3.DEFAULT == !p)) {
      a instanceof Function ? m += a(b, {
        context: p ? h3.CHAR_CLASS : h3.DEFAULT,
        negated: u[u.length - 1]
      }) : m += a;
      continue;
    }
    g[0] === "[" ? (p++, u.push(g[1] === "^")) : g === "]" && p && (p--, u.pop()), m += g;
  }
  return m;
}
function TOt(r, e, a, s) {
  yPe(r, e, a, s);
}
function R6r(r, e, a = 0, s) {
  if (!new RegExp(e, "su").test(r)) return null;
  const l = new RegExp(`${e}|(?<$skip>\\\\?.)`, "gsu");
  l.lastIndex = a;
  let u = 0,
    p;
  for (; p = l.exec(r);) {
    const {
      0: m,
      groups: {
        $skip: b
      }
    } = p;
    if (!b && (!s || s === h3.DEFAULT == !u)) return p;
    m === "[" ? u++ : m === "]" && u && u--, l.lastIndex == p.index && l.lastIndex++;
  }
  return null;
}
function tge(r, e, a) {
  return !!R6r(r, e, 0, a);
}
function M6r(r, e) {
  const a = /\\?./gsu;
  a.lastIndex = e;
  let s = r.length,
    l = 0,
    u = 1,
    p;
  for (; p = a.exec(r);) {
    const [m] = p;
    if (m === "[") l++;else if (l) m === "]" && l--;else if (m === "(") u++;else if (m === ")" && (u--, !u)) {
      s = p.index;
      break;
    }
  }
  return r.slice(e, s);
}
var h3,
  P6r = Te({
    "index.js"() {
      h3 = Object.freeze({
        DEFAULT: "DEFAULT",
        CHAR_CLASS: "CHAR_CLASS"
      }), i(yPe, "replaceUnescaped"), i(TOt, "forEachUnescaped"), i(R6r, "execUnescaped"), i(tge, "hasUnescaped"), i(M6r, "getGroupContents");
    }
  });
function j6r(r, e) {
  const a = e?.hiddenCaptures ?? [];
  let s = e?.captureTransfers ?? new Map();
  if (!/\(\?>/.test(r)) return {
    pattern: r,
    captureTransfers: s,
    hiddenCaptures: a
  };
  const l = "(?>",
    u = "(?:(?=(",
    p = [0],
    m = [];
  let b = 0,
    g = 0,
    _ = NaN,
    k;
  do {
    k = !1;
    let x = 0,
      C = 0,
      E = !1,
      A;
    for ($Ot.lastIndex = Number.isNaN(_) ? 0 : _ + u.length; A = $Ot.exec(r);) {
      const {
        0: $,
        index: I,
        groups: {
          capturingStart: R,
          noncapturingStart: M
        }
      } = A;
      if ($ === "[") x++;else if (x) $ === "]" && x--;else if ($ === l && !E) _ = I, E = !0;else if (E && M) C++;else if (R) E ? C++ : (b++, p.push(b + g));else if ($ === ")" && E) {
        if (!C) {
          g++;
          const P = b + g;
          if (r = `${r.slice(0, _)}${u}${r.slice(_ + l.length, I)}))<$$${P}>)${r.slice(I + 1)}`, k = !0, m.push(P), $6r(a, P), s.size) {
            const j = new Map();
            s.forEach((L, z) => {
              j.set(z >= P ? z + 1 : z, L.map(B => B >= P ? B + 1 : B));
            }), s = j;
          }
          break;
        }
        C--;
      }
    }
  } while (k);
  return a.push(...m), r = yPe(r, String.raw`\\(?<backrefNum>[1-9]\d*)|<\$\$(?<wrappedBackrefNum>\d+)>`, ({
    0: x,
    groups: {
      backrefNum: C,
      wrappedBackrefNum: E
    }
  }) => {
    if (C) {
      const A = +C;
      if (A > p.length - 1) throw new Error(`Backref "${x}" greater than number of captures`);
      return `\\${p[A]}`;
    }
    return `\\${E}`;
  }, h3.DEFAULT), {
    pattern: r,
    captureTransfers: s,
    hiddenCaptures: a
  };
}