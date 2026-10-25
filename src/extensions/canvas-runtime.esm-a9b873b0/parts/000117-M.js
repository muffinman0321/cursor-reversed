function M(e, n = {}) {
  const t = {
    flags: "",
    ...n,
    rules: {
      captureGroup: !1,
      singleline: !1,
      ...n.rules
    }
  };
  if ("string" != typeof e) throw new Error("String expected as pattern");
  const a = Y(t.flags),
    r = [a.extended],
    s = {
      captureGroup: t.rules.captureGroup,
      getCurrentModX: () => r.at(-1),
      numOpenGroups: 0,
      popModX() {
        r.pop();
      },
      pushModX(e) {
        r.push(e);
      },
      replaceCurrentModX(e) {
        r[r.length - 1] = e;
      },
      singleline: t.rules.singleline
    };
  let i,
    o = [];
  for (C.lastIndex = 0; i = C.exec(e);) {
    const n = F(s, e, i[0], C.lastIndex);
    n.tokens ? o.push(...n.tokens) : n.token && o.push(n.token), void 0 !== n.lastIndex && (C.lastIndex = n.lastIndex);
  }
  const l = [];
  let c = 0;
  o.filter(e => "GroupOpen" === e.type).forEach(e => {
    "capturing" === e.kind ? e.number = ++c : "(" === e.raw && l.push(e);
  }), c || l.forEach((e, n) => {
    e.kind = "capturing", e.number = n + 1;
  });
  const u = c || l.length;
  return {
    tokens: o.map(e => "EscapedNumber" === e.type ? ee(e, u) : e).flat(),
    flags: a
  };
}
function F(e, n, t, a) {
  const [s, i] = t;
  if ("[" === t || "[^" === t) {
    const e = K(n, t, a);
    return {
      tokens: e.tokens,
      lastIndex: e.lastIndex
    };
  }
  if ("\\" === s) {
    if ("AbBGyYzZ".includes(i)) return {
      token: w(t, t)
    };
    if (/^\\g[<']/.test(t)) {
      if (!/^\\g(?:<[^>]+>|'[^']+')$/.test(t)) throw new Error(`Invalid group name "${t}"`);
      return {
        token: R(t)
      };
    }
    if (/^\\k[<']/.test(t)) {
      if (!/^\\k(?:<[^>]+>|'[^']+')$/.test(t)) throw new Error(`Invalid group name "${t}"`);
      return {
        token: A(t)
      };
    }
    if ("K" === i) return {
      token: I("keep", t)
    };
    if ("N" === i || "R" === i) return {
      token: k("newline", t, {
        negate: "N" === i
      })
    };
    if ("O" === i) return {
      token: k("any", t)
    };
    if ("X" === i) return {
      token: k("text_segment", t)
    };
    const e = x(t, {
      inCharClass: !1
    });
    return Array.isArray(e) ? {
      tokens: e
    } : {
      token: e
    };
  }
  if ("(" === s) {
    if ("*" === i) return {
      token: j(t)
    };
    if ("(?{" === t) throw new Error(`Unsupported callout "${t}"`);
    if (t.startsWith("(?#")) {
      if (")" !== n[a]) throw new Error('Unclosed comment group "(?#"');
      return {
        lastIndex: a + 1
      };
    }
    if (/^\(\?[-imx]+[:)]$/.test(t)) return {
      token: L(t, e)
    };
    if (e.pushModX(e.getCurrentModX()), e.numOpenGroups++, "(" === t && !e.captureGroup || "(?:" === t) return {
      token: f("group", t)
    };
    if ("(?>" === t) return {
      token: f("atomic", t)
    };
    if ("(?=" === t || "(?!" === t || "(?<=" === t || "(?<!" === t) return {
      token: f("<" === t[2] ? "lookbehind" : "lookahead", t, {
        negate: t.endsWith("!")
      })
    };
    if ("(" === t && e.captureGroup || t.startsWith("(?<") && t.endsWith(">") || t.startsWith("(?'") && t.endsWith("'")) return {
      token: f("capturing", t, {
        ...("(" !== t && {
          name: t.slice(3, -1)
        })
      })
    };
    if (t.startsWith("(?~")) {
      if ("(?~|" === t) throw new Error(`Unsupported absence function kind "${t}"`);
      return {
        token: f("absence_repeater", t)
      };
    }
    throw "(?(" === t ? new Error(`Unsupported conditional "${t}"`) : new Error(`Invalid or unsupported group option "${t}"`);
  }
  if (")" === t) {
    if (e.popModX(), e.numOpenGroups--, e.numOpenGroups < 0) throw new Error('Unmatched ")"');
    return {
      token: Q(t)
    };
  }
  if (e.getCurrentModX()) {
    if ("#" === t) {
      const e = n.indexOf("\n", a);
      return {
        lastIndex: -1 === e ? n.length : e
      };
    }
    if (/^\s$/.test(t)) {
      const e = /\s+/y;
      return e.lastIndex = a, {
        lastIndex: e.exec(n) ? e.lastIndex : a
      };
    }
  }
  if ("." === t) return {
    token: k("dot", t)
  };
  if ("^" === t || "$" === t) {
    return {
      token: w(e.singleline ? {
        "^": o`\A`,
        $: o`\Z`
      }[t] : t, t)
    };
  }
  return "|" === t ? {
    token: P(t)
  } : y.test(t) ? {
    tokens: te(t)
  } : {
    token: d(r(t), t)
  };
}
function K(e, n, t) {
  const a = [E("^" === n[1], n)];
  let r,
    s = 1;
  for (T.lastIndex = t; r = T.exec(e);) {
    const e = r[0];
    if ("[" === e[0] && ":" !== e[1]) s++, a.push(E("^" === e[1], e));else if ("]" === e) {
      if ("CharacterClassOpen" === a.at(-1).type) a.push(d(93, e));else if (s--, a.push(z(e)), !s) break;
    } else {
      const n = X(e);
      Array.isArray(n) ? a.push(...n) : a.push(n);
    }
  }
  return {
    tokens: a,
    lastIndex: T.lastIndex || e.length
  };
}
function X(e) {
  if ("\\" === e[0]) return x(e, {
    inCharClass: !0
  });
  if ("[" === e[0]) {
    const n = /\[:(?<negate>\^?)(?<name>[a-z]+):\]/.exec(e);
    if (!n || !i.has(n.groups.name)) throw new Error(`Invalid POSIX class "${e}"`);
    return k("posix", e, {
      value: n.groups.name,
      negate: !!n.groups.negate
    });
  }
  return "-" === e ? U(e) : "&&" === e ? H(e) : d(r(e), e);
}
function x(e, {
  inCharClass: n
}) {
  const t = e[1];
  if ("c" === t || "C" === t) return Z(e);
  if ("dDhHsSwW".includes(t)) return q(e);
  if (e.startsWith(o`\o{`)) throw new Error(`Incomplete, invalid, or unsupported octal code point "${e}"`);
  if (/^\\[pP]\{/.test(e)) {
    if (3 === e.length) throw new Error(`Incomplete or invalid Unicode property "${e}"`);
    return V(e);
  }
  if (/^\\x[89A-Fa-f]\p{AHex}/u.test(e)) try {
    const n = e.split(/\\x/).slice(1).map(e => parseInt(e, 16)),
      t = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }).decode(new Uint8Array(n)),
      a = new TextEncoder();
    return [...t].map(e => {
      const n = [...a.encode(e)].map(e => `\\x${e.toString(16)}`).join("");
      return d(r(e), n);
    });
  } catch {
    throw new Error(`Multibyte code "${e}" incomplete or invalid in Oniguruma`);
  }
  if ("u" === t || "x" === t) return d(J(e), e);
  if ($.has(t)) return d($.get(t), e);
  if (/\d/.test(t)) return W(n, e);
  if ("\\" === e) throw new Error(o`Incomplete escape "\"`);
  if ("M" === t) throw new Error(`Unsupported meta "${e}"`);
  if (2 === [...e].length) return d(e.codePointAt(1), e);
  throw new Error(`Unexpected escape "${e}"`);
}
function P(e) {
  return {
    type: "Alternator",
    raw: e
  };
}
function w(e, n) {
  return {
    type: "Assertion",
    kind: e,
    raw: n
  };
}
function A(e) {
  return {
    type: "Backreference",
    raw: e
  };
}
function d(e, n) {
  return {
    type: "Character",
    value: e,
    raw: n
  };
}
function z(e) {
  return {
    type: "CharacterClassClose",
    raw: e
  };
}
function U(e) {
  return {
    type: "CharacterClassHyphen",
    raw: e
  };
}
function H(e) {
  return {
    type: "CharacterClassIntersector",
    raw: e
  };
}
function E(e, n) {
  return {
    type: "CharacterClassOpen",
    negate: e,
    raw: n
  };
}
function k(e, n, t = {}) {
  return {
    type: "CharacterSet",
    kind: e,
    ...t,
    raw: n
  };
}
function I(e, n, t = {}) {
  return "keep" === e ? {
    type: "Directive",
    kind: e,
    raw: n
  } : {
    type: "Directive",
    kind: e,
    flags: u(t.flags),
    raw: n
  };
}
function W(e, n) {
  return {
    type: "EscapedNumber",
    inCharClass: e,
    raw: n
  };
}
function Q(e) {
  return {
    type: "GroupClose",
    raw: e
  };
}
function f(e, n, t = {}) {
  return {
    type: "GroupOpen",
    kind: e,
    ...t,
    raw: n
  };
}
function D(e, n, t, a) {
  return {
    type: "NamedCallout",
    kind: e,
    tag: n,
    arguments: t,
    raw: a
  };
}
function _(e, n, t, a) {
  return {
    type: "Quantifier",
    kind: e,
    min: n,
    max: t,
    raw: a
  };
}
function R(e) {
  return {
    type: "Subroutine",
    raw: e
  };
}
var B = new Set(["COUNT", "CMP", "ERROR", "FAIL", "MAX", "MISMATCH", "SKIP", "TOTAL_COUNT"]),
  $ = new Map([["a", 7], ["b", 8], ["e", 27], ["f", 12], ["n", 10], ["r", 13], ["t", 9], ["v", 11]]);
function Z(e) {
  const n = "c" === e[1] ? e[2] : e[3];
  if (!n || !/[A-Za-z]/.test(n)) throw new Error(`Unsupported control character "${e}"`);
  return d(r(n.toUpperCase()) - 64, e);
}
function L(e, n) {
  let {
    on: t,
    off: a
  } = /^\(\?(?<on>[imx]*)(?:-(?<off>[-imx]*))?/.exec(e).groups;
  a ??= "";
  const r = (n.getCurrentModX() || t.includes("x")) && !a.includes("x"),
    s = v(t),
    i = v(a),
    o = {};
  if (s && (o.enable = s), i && (o.disable = i), e.endsWith(")")) return n.replaceCurrentModX(r), I("flags", e, {
    flags: o
  });
  if (e.endsWith(":")) return n.pushModX(r), n.numOpenGroups++, f("group", e, {
    ...((s || i) && {
      flags: o
    })
  });
  throw new Error(`Unexpected flag modifier "${e}"`);
}
function j(e) {
  const n = /\(\*(?<name>[A-Za-z_]\w*)?(?:\[(?<tag>(?:[A-Za-z_]\w*)?)\])?(?:\{(?<args>[^}]*)\})?\)/.exec(e);
  if (!n) throw new Error(`Incomplete or invalid named callout "${e}"`);
  const {
    name: t,
    tag: a,
    args: r
  } = n.groups;
  if (!t) throw new Error(`Invalid named callout "${e}"`);
  if ("" === a) throw new Error(`Named callout tag with empty value not allowed "${e}"`);
  const s = r ? r.split(",").filter(e => "" !== e).map(e => /^[+-]?\d+$/.test(e) ? +e : e) : [],
    [i, o, l] = s,
    c = B.has(t) ? t.toLowerCase() : "custom";
  switch (c) {
    case "fail":
    case "mismatch":
    case "skip":
      if (s.length > 0) throw new Error(`Named callout arguments not allowed "${s}"`);
      break;
    case "error":
      if (s.length > 1) throw new Error(`Named callout allows only one argument "${s}"`);
      if ("string" == typeof i) throw new Error(`Named callout argument must be a number "${i}"`);
      break;
    case "max":
      if (!s.length || s.length > 2) throw new Error(`Named callout must have one or two arguments "${s}"`);
      if ("string" == typeof i && !/^[A-Za-z_]\w*$/.test(i)) throw new Error(`Named callout argument one must be a tag or number "${i}"`);
      if (2 === s.length && ("number" == typeof o || !/^[<>X]$/.test(o))) throw new Error(`Named callout optional argument two must be '<', '>', or 'X' "${o}"`);
      break;
    case "count":
    case "total_count":
      if (s.length > 1) throw new Error(`Named callout allows only one argument "${s}"`);
      if (1 === s.length && ("number" == typeof i || !/^[<>X]$/.test(i))) throw new Error(`Named callout optional argument must be '<', '>', or 'X' "${i}"`);
      break;
    case "cmp":
      if (3 !== s.length) throw new Error(`Named callout must have three arguments "${s}"`);
      if ("string" == typeof i && !/^[A-Za-z_]\w*$/.test(i)) throw new Error(`Named callout argument one must be a tag or number "${i}"`);
      if ("number" == typeof o || !/^(?:[<>!=]=|[<>])$/.test(o)) throw new Error(`Named callout argument two must be '==', '!=', '>', '<', '>=', or '<=' "${o}"`);
      if ("string" == typeof l && !/^[A-Za-z_]\w*$/.test(l)) throw new Error(`Named callout argument three must be a tag or number "${l}"`);
      break;
    case "custom":
      throw new Error(`Undefined callout name "${t}"`);
    default:
      throw new Error(`Unexpected named callout kind "${c}"`);
  }
  return D(c, a ?? null, r?.split(",") ?? null, e);
}
function O(e) {
  let n,
    t,
    a = null;
  if ("{" === e[0]) {
    const {
        minStr: r,
        maxStr: s
      } = /^\{(?<minStr>\d*)(?:,(?<maxStr>\d*))?/.exec(e).groups,
      i = 1e5;
    if (+r > i || s && +s > i) throw new Error("Quantifier value unsupported in Oniguruma");
    if (n = +r, t = void 0 === s ? +r : "" === s ? 1 / 0 : +s, n > t && (a = "possessive", [n, t] = [t, n]), e.endsWith("?")) {
      if ("possessive" === a) throw new Error('Unsupported possessive interval quantifier chain with "?"');
      a = "lazy";
    } else a || (a = "greedy");
  } else n = "+" === e[0] ? 1 : 0, t = "?" === e[0] ? 1 : 1 / 0, a = "+" === e[1] ? "possessive" : "?" === e[1] ? "lazy" : "greedy";
  return _(a, n, t, e);
}
function q(e) {
  const n = e[1].toLowerCase();
  return k({
    d: "digit",
    h: "hex",
    s: "space",
    w: "word"
  }[n], e, {
    negate: e[1] !== n
  });
}
function V(e) {
  const {
    p: n,
    neg: t,
    value: a
  } = /^\\(?<p>[pP])\{(?<neg>\^?)(?<value>[^}]+)/.exec(e).groups;
  return k("property", e, {
    value: a,
    negate: "P" === n && !t || "p" === n && !!t
  });
}
function v(e) {
  const n = {};
  return e.includes("i") && (n.ignoreCase = !0), e.includes("m") && (n.dotAll = !0), e.includes("x") && (n.extended = !0), Object.keys(n).length ? n : null;
}
function Y(e) {
  const n = {
    ignoreCase: !1,
    dotAll: !1,
    extended: !1,
    digitIsAscii: !1,
    posixIsAscii: !1,
    spaceIsAscii: !1,
    wordIsAscii: !1,
    textSegmentMode: null
  };
  for (let t = 0; t < e.length; t++) {
    const a = e[t];
    if (!"imxDPSWy".includes(a)) throw new Error(`Invalid flag "${a}"`);
    if ("y" !== a) n[{
      i: "ignoreCase",
      m: "dotAll",
      x: "extended",
      D: "digitIsAscii",
      P: "posixIsAscii",
      S: "spaceIsAscii",
      W: "wordIsAscii"
    }[a]] = !0;else {
      if (!/^y{[gw]}/.test(e.slice(t))) throw new Error('Invalid or unspecified flag "y" mode');
      n.textSegmentMode = "g" === e[t + 2] ? "grapheme" : "word", t += 3;
    }
  }
  return n;
}
function J(e) {
  if (/^(?:\\u(?!\p{AHex}{4})|\\x(?!\p{AHex}{1,2}|\{\p{AHex}{1,8}\}))/u.test(e)) throw new Error(`Incomplete or invalid escape "${e}"`);
  const n = "{" === e[2] ? /^\\x\{\s*(?<hex>\p{AHex}+)/u.exec(e).groups.hex : e.slice(2);
  return parseInt(n, 16);
}
function ee(e, n) {
  const {
      raw: t,
      inCharClass: a
    } = e,
    s = t.slice(1);
  if (!a && ("0" !== s && 1 === s.length || "0" !== s[0] && +s <= n)) return [A(t)];
  const i = [],
    l = s.match(/^[0-7]+|\d/g);
  for (let e = 0; e < l.length; e++) {
    const n = l[e];
    let a;
    if (0 === e && "8" !== n && "9" !== n) {
      if (a = parseInt(n, 8), a > 127) throw new Error(o`Octal encoded byte above 177 unsupported "${t}"`);
    } else a = r(n);
    i.push(d(a, (0 === e ? "\\" : "") + n));
  }
  return i;
}
function te(e) {
  const n = [],
    t = new RegExp(y, "gy");
  let a;
  for (; a = t.exec(e);) {
    const e = a[0];
    if ("{" === e[0]) {
      const a = /^\{(?<min>\d+),(?<max>\d+)\}\??$/.exec(e);
      if (a) {
        const {
          min: r,
          max: s
        } = a.groups;
        if (+r > +s && e.endsWith("?")) {
          t.lastIndex--, n.push(O(e.slice(0, -1)));
          continue;
        }
      }
    }
    n.push(O(e));
  }
  return n;
}
function o2(e, n) {
  if (!Array.isArray(e.body)) throw new Error("Expected node with body array");
  if (1 !== e.body.length) return !1;
  const t = e.body[0];
  return !n || Object.keys(n).every(e => n[e] === t[e]);
}
function s(e) {
  return y2.has(e.type);
}
var y2 = new Set(["AbsenceFunction", "Backreference", "CapturingGroup", "Character", "CharacterClass", "CharacterSet", "Group", "Quantifier", "Subroutine"]);
function J2(e, n = {}) {
  const t = {
      flags: "",
      normalizeUnknownPropertyNames: !1,
      skipBackrefValidation: !1,
      skipLookbehindValidation: !1,
      skipPropertyNameValidation: !1,
      unicodePropertyMap: null,
      ...n,
      rules: {
        captureGroup: !1,
        singleline: !1,
        ...n.rules
      }
    },
    a = M(e, {
      flags: t.flags,
      rules: {
        captureGroup: t.rules.captureGroup,
        singleline: t.rules.singleline
      }
    }),
    r = (e, n) => {
      const t = a.tokens[s.nextIndex];
      switch (s.parent = e, s.nextIndex++, t.type) {
        case "Alternator":
          return b2();
        case "Assertion":
          return W2(t);
        case "Backreference":
          return X2(t, s);
        case "Character":
          return m2(t.value, {
            useLastValid: !!n.isCheckingRangeEnd
          });
        case "CharacterClassHyphen":
          return ee2(t, s, n);
        case "CharacterClassOpen":
          return re2(t, s, n);
        case "CharacterSet":
          return ne(t, s);
        case "Directive":
          return I2(t.kind, {
            flags: t.flags
          });
        case "GroupOpen":
          return te2(t, s, n);
        case "NamedCallout":
          return U2(t.kind, t.tag, t.arguments);
        case "Quantifier":
          return oe(t, s);
        case "Subroutine":
          return ae(t, s);
        default:
          throw new Error(`Unexpected token type "${t.type}"`);
      }
    },
    s = {
      capturingGroups: [],
      hasNumberedRef: !1,
      namedGroupsByName: new Map(),
      nextIndex: 0,
      normalizeUnknownPropertyNames: t.normalizeUnknownPropertyNames,
      parent: null,
      skipBackrefValidation: t.skipBackrefValidation,
      skipLookbehindValidation: t.skipLookbehindValidation,
      skipPropertyNameValidation: t.skipPropertyNameValidation,
      subroutines: [],
      tokens: a.tokens,
      unicodePropertyMap: t.unicodePropertyMap,
      walk: r
    },
    i = B2(T2(a.flags));
  let l = i.body[0];
  for (; s.nextIndex < a.tokens.length;) {
    const e = r(l, {});
    "Alternative" === e.type ? (i.body.push(e), l = e) : l.body.push(e);
  }
  const {
    capturingGroups: c,
    hasNumberedRef: u,
    namedGroupsByName: p,
    subroutines: d
  } = s;
  if (u && p.size && !t.rules.captureGroup) throw new Error("Numbered backref/subroutine not allowed when using named capture");
  for (const {
    ref: e
  } of d) if ("number" == typeof e) {
    if (e > c.length) throw new Error("Subroutine uses a group number that's not defined");
    e && (c[e - 1].isSubroutined = !0);
  } else {
    if (!p.has(e)) throw new Error(o`Subroutine uses a group name that's not defined "\g<${e}>"`);
    if (p.get(e).length > 1) throw new Error(o`Subroutine uses a duplicate group name "\g<${e}>"`);
    p.get(e)[0].isSubroutined = !0;
  }
  return i;
}
function W2({
  kind: e
}) {
  return F2(u({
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
    negate: e === o`\B` || e === o`\Y`
  });
}
function X2({
  raw: e
}, n) {
  const t = /^\\k[<']/.test(e),
    a = t ? e.slice(3, -1) : e.slice(1),
    r = (t, a = !1) => {
      const r = n.capturingGroups.length;
      let s = !1;
      if (t > r) {
        if (!n.skipBackrefValidation) throw new Error(`Not enough capturing groups defined to the left "${e}"`);
        s = !0;
      }
      return n.hasNumberedRef = !0, k2(a ? r + 1 - t : t, {
        orphan: s
      });
    };
  if (t) {
    const t = /^(?<sign>-?)0*(?<num>[1-9]\d*)$/.exec(a);
    if (t) return r(+t.groups.num, !!t.groups.sign);
    if (/[-+]/.test(a)) throw new Error(`Invalid backref name "${e}"`);
    if (!n.namedGroupsByName.has(a)) throw new Error(`Group name not defined to the left "${e}"`);
    return k2(a);
  }
  return r(+a);
}
function ee2(e, n, t) {
  const {
      tokens: a,
      walk: s
    } = n,
    i = n.parent,
    o = i.body.at(-1),
    l = a[n.nextIndex];
  if (!t.isCheckingRangeEnd && o && "CharacterClass" !== o.type && "CharacterClassRange" !== o.type && l && "CharacterClassOpen" !== l.type && "CharacterClassClose" !== l.type && "CharacterClassIntersector" !== l.type) {
    const e = s(i, {
      ...t,
      isCheckingRangeEnd: !0
    });
    if ("Character" === o.type && "Character" === e.type) return i.body.pop(), L2(o, e);
    throw new Error("Invalid character class range");
  }
  return m2(r("-"));
}
function re2({
  negate: e
}, n, t) {
  const {
      tokens: a,
      walk: r
    } = n,
    s = a[n.nextIndex],
    i = [C2()];
  let o = z2(s);
  for (; "CharacterClassClose" !== o.type;) {
    if ("CharacterClassIntersector" === o.type) i.push(C2()), n.nextIndex++;else {
      const e = i.at(-1);
      e.body.push(r(e, t));
    }
    o = z2(a[n.nextIndex], s);
  }
  const l = C2({
    negate: e
  });
  return 1 === i.length ? l.body = i[0].body : (l.kind = "intersection", l.body = i.map(e => 1 === e.body.length ? e.body[0] : e)), n.nextIndex++, l;
}
function ne({
  kind: e,
  negate: n,
  value: t
}, a) {
  const {
    normalizeUnknownPropertyNames: r,
    skipPropertyNameValidation: s,
    unicodePropertyMap: o
  } = a;
  if ("property" === e) {
    const a = w2(t);
    if (!i.has(a) || o?.has(a)) return Q2(t, {
      negate: n,
      normalizeUnknownPropertyNames: r,
      skipPropertyNameValidation: s,
      unicodePropertyMap: o
    });
    e = "posix", t = a;
  }
  return "posix" === e ? R2(t, {
    negate: n
  }) : E2(e, {
    negate: n
  });
}
function te2(e, n, t) {
  const {
      tokens: a,
      capturingGroups: r,
      namedGroupsByName: s,
      skipLookbehindValidation: i,
      walk: o
    } = n,
    c = ie(e),
    u = "AbsenceFunction" === c.type,
    p = $2(c),
    d = p && c.negate;
  if ("CapturingGroup" === c.type && (r.push(c), c.name && l(s, c.name, []).push(c)), u && t.isInAbsenceFunction) throw new Error("Nested absence function not supported by Oniguruma");
  let m = D2(a[n.nextIndex]);
  for (; "GroupClose" !== m.type;) {
    if ("Alternator" === m.type) c.body.push(b2()), n.nextIndex++;else {
      const e = c.body.at(-1),
        n = o(e, {
          ...t,
          isInAbsenceFunction: t.isInAbsenceFunction || u,
          isInLookbehind: t.isInLookbehind || p,
          isInNegLookbehind: t.isInNegLookbehind || d
        });
      if (e.body.push(n), (p || t.isInLookbehind) && !i) {
        const e = "Lookbehind includes a pattern not allowed by Oniguruma";
        if (d || t.isInNegLookbehind) {
          if (M2(n) || "CapturingGroup" === n.type) throw new Error(e);
        } else if (M2(n) || $2(n) && n.negate) throw new Error(e);
      }
    }
    m = D2(a[n.nextIndex]);
  }
  return n.nextIndex++, c;
}
function oe({
  kind: e,
  min: n,
  max: t
}, a) {
  const r = a.parent,
    i = r.body.at(-1);
  if (!i || !s(i)) throw new Error("Quantifier requires a repeatable token");
  const o = _2(e, n, t, i);
  return r.body.pop(), o;
}
function ae({
  raw: e
}, n) {
  const {
    capturingGroups: t,
    subroutines: a
  } = n;
  let r = e.slice(3, -1);
  const s = /^(?<sign>[-+]?)0*(?<num>[1-9]\d*)$/.exec(r);
  if (s) {
    const e = +s.groups.num,
      a = t.length;
    if (n.hasNumberedRef = !0, r = {
      "": e,
      "+": a + e,
      "-": a + 1 - e
    }[s.groups.sign], r < 1) throw new Error("Invalid subroutine number");
  } else "0" === r && (r = 0);
  const i = O2(r);
  return a.push(i), i;
}
function G(e, n) {
  if ("repeater" !== e) throw new Error(`Unexpected absence function kind "${e}"`);
  return {
    type: "AbsenceFunction",
    kind: e,
    body: h(n?.body)
  };
}
function b2(e) {
  return {
    type: "Alternative",
    body: V2(e?.body)
  };
}
function F2(e, n) {
  const t = {
    type: "Assertion",
    kind: e
  };
  return ("word_boundary" === e || "text_segment_boundary" === e) && (t.negate = !!n?.negate), t;
}
function k2(e, n) {
  const t = !!n?.orphan;
  return {
    type: "Backreference",
    ref: e,
    ...(t && {
      orphan: t
    })
  };
}
function P2(e, n) {
  const t = {
    name: void 0,
    isSubroutined: !1,
    ...n
  };
  if (void 0 !== t.name && !se(t.name)) throw new Error(`Group name "${t.name}" invalid in Oniguruma`);
  return {
    type: "CapturingGroup",
    number: e,
    ...(t.name && {
      name: t.name
    }),
    ...(t.isSubroutined && {
      isSubroutined: t.isSubroutined
    }),
    body: h(n?.body)
  };
}
function m2(e, n) {
  const t = {
    useLastValid: !1,
    ...n
  };
  if (e > 1114111) {
    const n = e.toString(16);
    if (!t.useLastValid) throw e > 1310719 ? new Error(`Invalid code point out of range "\\x{${n}}"`) : new Error(`Invalid code point out of range in JS "\\x{${n}}"`);
    e = 1114111;
  }
  return {
    type: "Character",
    value: e
  };
}
function C2(e) {
  const n = {
    kind: "union",
    negate: !1,
    ...e
  };
  return {
    type: "CharacterClass",
    kind: n.kind,
    negate: n.negate,
    body: V2(e?.body)
  };
}
function L2(e, n) {
  if (n.value < e.value) throw new Error("Character class range out of order");
  return {
    type: "CharacterClassRange",
    min: e,
    max: n
  };
}
function E2(e, n) {
  const t = !!n?.negate,
    a = {
      type: "CharacterSet",
      kind: e
    };
  return ("digit" === e || "hex" === e || "newline" === e || "space" === e || "word" === e) && (a.negate = t), ("text_segment" === e || "newline" === e && !t) && (a.variableLength = !0), a;
}
function I2(e, n = {}) {
  if ("keep" === e) return {
    type: "Directive",
    kind: e
  };
  if ("flags" === e) return {
    type: "Directive",
    kind: e,
    flags: u(n.flags)
  };
  throw new Error(`Unexpected directive kind "${e}"`);
}
function T2(e) {
  return {
    type: "Flags",
    ...e
  };
}
function A2(e) {
  const n = e?.atomic,
    t = e?.flags;
  if (n && t) throw new Error("Atomic group cannot have flags");
  return {
    type: "Group",
    ...(n && {
      atomic: n
    }),
    ...(t && {
      flags: t
    }),
    body: h(e?.body)
  };
}
function K2(e) {
  const n = {
    behind: !1,
    negate: !1,
    ...e
  };
  return {
    type: "LookaroundAssertion",
    kind: n.behind ? "lookbehind" : "lookahead",
    negate: n.negate,
    body: h(e?.body)
  };
}
function U2(e, n, t) {
  return {
    type: "NamedCallout",
    kind: e,
    tag: n,
    arguments: t
  };
}
function R2(e, n) {
  const t = !!n?.negate;
  if (!i.has(e)) throw new Error(`Invalid POSIX class "${e}"`);
  return {
    type: "CharacterSet",
    kind: "posix",
    value: e,
    negate: t
  };
}
function _2(e, n, t, a) {
  if (n > t) throw new Error("Invalid reversed quantifier range");
  return {
    type: "Quantifier",
    kind: e,
    min: n,
    max: t,
    body: a
  };
}
function B2(e, n) {
  return {
    type: "Regex",
    body: h(n?.body),
    flags: e
  };
}
function O2(e) {
  return {
    type: "Subroutine",
    ref: e
  };
}
function Q2(e, n) {
  const t = {
    negate: !1,
    normalizeUnknownPropertyNames: !1,
    skipPropertyNameValidation: !1,
    unicodePropertyMap: null,
    ...n
  };
  let a = t.unicodePropertyMap?.get(w2(e));
  if (!a) if (t.normalizeUnknownPropertyNames) a = de(e);else if (t.unicodePropertyMap && !t.skipPropertyNameValidation) throw new Error(o`Invalid Unicode property "\p{${e}}"`);
  return {
    type: "CharacterSet",
    kind: "property",
    value: a ?? e,
    negate: t.negate
  };
}
function ie({
  flags: e,
  kind: n,
  name: t,
  negate: a,
  number: r
}) {
  switch (n) {
    case "absence_repeater":
      return G("repeater");
    case "atomic":
      return A2({
        atomic: !0
      });
    case "capturing":
      return P2(r, {
        name: t
      });
    case "group":
      return A2({
        flags: e
      });
    case "lookahead":
    case "lookbehind":
      return K2({
        behind: "lookbehind" === n,
        negate: a
      });
    default:
      throw new Error(`Unexpected group kind "${n}"`);
  }
}
function h(e) {
  if (void 0 === e) e = [b2()];else if (!Array.isArray(e) || !e.length || !e.every(e => "Alternative" === e.type)) throw new Error("Invalid body; expected array of one or more Alternative nodes");
  return e;
}
function V2(e) {
  if (void 0 === e) e = [];else if (!Array.isArray(e) || !e.every(e => !!e.type)) throw new Error("Invalid body; expected array of nodes");
  return e;
}
function M2(e) {
  return "LookaroundAssertion" === e.type && "lookahead" === e.kind;
}
function $2(e) {
  return "LookaroundAssertion" === e.type && "lookbehind" === e.kind;
}
function se(e) {
  return /^[\p{Alpha}\p{Pc}][^)]*$/u.test(e);
}
function de(e) {
  return e.trim().replace(/[- _]+/g, "_").replace(/[A-Z][a-z]+(?=[A-Z])/g, "$&_").replace(/[A-Za-z]+/g, e => e[0].toUpperCase() + e.slice(1).toLowerCase());
}
function w2(e) {
  return e.replace(/[- _]+/g, "").toLowerCase();
}
function z2(e, n) {
  return u(e, ("Character" === n?.type && 93 === n.value ? "Empty" : "Unclosed") + " character class");
}
function D2(e) {
  return u(e, "Unclosed group");
}
function S(e, n, t = null) {
  function a(e, n) {
    for (let t = 0; t < e.length; t++) {
      const a = r(e[t], n, t, e);
      t = Math.max(-1, t + a);
    }
  }
  function r(s, i = null, o = null, l = null) {
    let c = 0,
      p = !1;
    const d = {
        node: s,
        parent: i,
        key: o,
        container: l,
        root: e,
        remove() {
          f2(l).splice(Math.max(0, l2(o) + c), 1), c--, p = !0;
        },
        removeAllNextSiblings: () => f2(l).splice(l2(o) + 1),
        removeAllPrevSiblings() {
          const e = l2(o) + c;
          return c -= e, f2(l).splice(0, Math.max(0, e));
        },
        replaceWith(e, n = {}) {
          const t = !!n.traverse;
          l ? l[Math.max(0, l2(o) + c)] = e : u(i, "Can't replace root node")[o] = e, t && r(e, i, o, l), p = !0;
        },
        replaceWithMultiple(e, n = {}) {
          const t = !!n.traverse;
          if (f2(l).splice(Math.max(0, l2(o) + c), 1, ...e), c += e.length - 1, t) {
            let n = 0;
            for (let t = 0; t < e.length; t++) n += r(e[t], i, l2(o) + t + n, l);
          }
          p = !0;
        },
        skip() {
          p = !0;
        }
      },
      {
        type: m
      } = s,
      g = n["*"],
      h = n[m],
      b = "function" == typeof g ? g : g?.enter,
      f = "function" == typeof h ? h : h?.enter;
    if (b?.(d, t), f?.(d, t), !p) switch (m) {
      case "AbsenceFunction":
      case "CapturingGroup":
      case "Group":
      case "Alternative":
      case "CharacterClass":
      case "LookaroundAssertion":
        a(s.body, s);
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
      case "Quantifier":
        r(s.body, s, "body");
        break;
      case "Regex":
        a(s.body, s), r(s.flags, s, "flags");
        break;
      default:
        throw new Error(`Unexpected node type "${m}"`);
    }
    return h?.exit?.(d, t), g?.exit?.(d, t), c;
  }
  return r(e), e;
}
function f2(e) {
  if (!Array.isArray(e)) throw new Error("Container expected");
  return e;
}
function l2(e) {
  if ("number" != typeof e) throw new Error("Numeric key expected");
  return e;
}
var noncapturingDelim = String.raw`\(\?(?:[:=!>A-Za-z\-]|<[=!]|\(DEFINE\))`;
function incrementIfAtLeast(e, n) {
  for (let t = 0; t < e.length; t++) e[t] >= n && e[t]++;
}
function spliceStr(e, n, t, a) {
  return e.slice(0, n) + a + e.slice(n + t.length);
}
var Context = Object.freeze({
  DEFAULT: "DEFAULT",
  CHAR_CLASS: "CHAR_CLASS"
});
function replaceUnescaped(e, n, t, a) {
  const r = new RegExp(String.raw`${n}|(?<$skip>\[\^?|\\?.)`, "gsu"),
    s = [!1];
  let i = 0,
    o = "";
  for (const n of e.matchAll(r)) {
    const {
      0: e,
      groups: {
        $skip: r
      }
    } = n;
    r || a && a === Context.DEFAULT != !i ? ("[" === e[0] ? (i++, s.push("^" === e[1])) : "]" === e && i && (i--, s.pop()), o += e) : o += t instanceof Function ? t(n, {
      context: i ? Context.CHAR_CLASS : Context.DEFAULT,
      negated: s[s.length - 1]
    }) : t;
  }
  return o;
}
function forEachUnescaped(e, n, t, a) {
  replaceUnescaped(e, n, t, a);
}
function execUnescaped(e, n, t = 0, a) {
  if (!new RegExp(n, "su").test(e)) return null;
  const r = new RegExp(`${n}|(?<$skip>\\\\?.)`, "gsu");
  r.lastIndex = t;
  let s,
    i = 0;
  for (; s = r.exec(e);) {
    const {
      0: e,
      groups: {
        $skip: n
      }
    } = s;
    if (!(n || a && a === Context.DEFAULT != !i)) return s;
    "[" === e ? i++ : "]" === e && i && i--, r.lastIndex == s.index && r.lastIndex++;
  }
  return null;
}
function hasUnescaped(e, n, t) {
  return !!execUnescaped(e, n, 0, t);
}
function getGroupContents(e, n) {
  const t = /\\?./gsu;
  t.lastIndex = n;
  let a,
    r = e.length,
    s = 0,
    i = 1;
  for (; a = t.exec(e);) {
    const [e] = a;
    if ("[" === e) s++;else if (s) "]" === e && s--;else if ("(" === e) i++;else if (")" === e && (i--, !i)) {
      r = a.index;
      break;
    }
  }
  return e.slice(n, r);
}
var atomicPluginToken = new RegExp(String.raw`(?<noncapturingStart>${noncapturingDelim})|(?<capturingStart>\((?:\?<[^>]+>)?)|\\?.`, "gsu");
function atomic(e, n) {
  const t = n?.hiddenCaptures ?? [];
  let a = n?.captureTransfers ?? new Map();
  if (!/\(\?>/.test(e)) return {
    pattern: e,
    captureTransfers: a,
    hiddenCaptures: t
  };
  const r = "(?:(?=(",
    s = [0],
    i = [];
  let o,
    l = 0,
    c = 0,
    u = NaN;
  do {
    o = !1;
    let n,
      p = 0,
      d = 0,
      m = !1;
    for (atomicPluginToken.lastIndex = Number.isNaN(u) ? 0 : u + 7; n = atomicPluginToken.exec(e);) {
      const {
        0: g,
        index: h,
        groups: {
          capturingStart: b,
          noncapturingStart: f
        }
      } = n;
      if ("[" === g) p++;else if (p) "]" === g && p--;else if ("(?>" !== g || m) {
        if (m && f) d++;else if (b) m ? d++ : (l++, s.push(l + c));else if (")" === g && m) {
          if (!d) {
            c++;
            const n = l + c;
            if (e = `${e.slice(0, u)}${r}${e.slice(u + 3, h)}))<$$${n}>)${e.slice(h + 1)}`, o = !0, i.push(n), incrementIfAtLeast(t, n), a.size) {
              const e = new Map();
              a.forEach((t, a) => {
                e.set(a >= n ? a + 1 : a, t.map(e => e >= n ? e + 1 : e));
              }), a = e;
            }
            break;
          }
          d--;
        }
      } else u = h, m = !0;
    }
  } while (o);
  return t.push(...i), {
    pattern: e = replaceUnescaped(e, String.raw`\\(?<backrefNum>[1-9]\d*)|<\$\$(?<wrappedBackrefNum>\d+)>`, ({
      0: e,
      groups: {
        backrefNum: n,
        wrappedBackrefNum: t
      }
    }) => {
      if (n) {
        const t = +n;
        if (t > s.length - 1) throw new Error(`Backref "${e}" greater than number of captures`);
        return `\\${s[t]}`;
      }
      return `\\${t}`;
    }, Context.DEFAULT),
    captureTransfers: a,
    hiddenCaptures: t
  };
}
var baseQuantifier = String.raw`(?:[?*+]|\{\d+(?:,\d*)?\})`,
  possessivePluginToken = new RegExp(String.raw`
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
| (?<qBase>${baseQuantifier})(?<qMod>[?+]?)(?<invalidQ>[?*+\{]?)
| \\?.
`.replace(/\s+/g, ""), "gsu");
function possessive(e) {
  if (!new RegExp(`${baseQuantifier}\\+`).test(e)) return {
    pattern: e
  };
  const n = [];
  let t,
    a = null,
    r = null,
    s = "",
    i = 0;
  for (possessivePluginToken.lastIndex = 0; t = possessivePluginToken.exec(e);) {
    const {
      0: o,
      index: l,
      groups: {
        qBase: c,
        qMod: u,
        invalidQ: p
      }
    } = t;
    if ("[" === o) i || (r = l), i++;else if ("]" === o) i ? i-- : r = null;else if (!i) if ("+" === u && s && !s.startsWith("(")) {
      if (p) throw new Error(`Invalid quantifier "${o}"`);
      let n = -1;
      if (/^\{\d+\}$/.test(c)) e = spliceStr(e, l + c.length, u, "");else {
        if (")" === s || "]" === s) {
          const n = ")" === s ? a : r;
          if (null === n) throw new Error(`Invalid unmatched "${s}"`);
          e = `${e.slice(0, n)}(?>${e.slice(n, l)}${c})${e.slice(l + o.length)}`;
        } else e = `${e.slice(0, l - s.length)}(?>${s}${c})${e.slice(l + o.length)}`;
        n += 4;
      }
      possessivePluginToken.lastIndex += n;
    } else "(" === o[0] ? n.push(l) : ")" === o && (a = n.length ? n.pop() : null);
    s = o;
  }
  return {
    pattern: e
  };
}
var r2 = String.raw,
  gRToken = r2`\\g<(?<gRNameOrNum>[^>&]+)&R=(?<gRDepth>[^>]+)>`,
  recursiveToken = r2`\(\?R=(?<rDepth>[^\)]+)\)|${gRToken}`,
  namedCaptureDelim = r2`\(\?<(?![=!])(?<captureName>[^>]+)>`,
  captureDelim = r2`${namedCaptureDelim}|(?<unnamed>\()(?!\?)`,
  token = new RegExp(r2`${namedCaptureDelim}|${recursiveToken}|\(\?|\\?.`, "gsu"),
  overlappingRecursionMsg = "Cannot use multiple overlapping recursions";