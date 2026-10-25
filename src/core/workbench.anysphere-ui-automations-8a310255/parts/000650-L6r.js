function L6r(r) {
  if (!new RegExp(`${IOt}\\+`).test(r)) return {
    pattern: r
  };
  const e = [];
  let a = null,
    s = null,
    l = "",
    u = 0,
    p;
  for (wPe.lastIndex = 0; p = wPe.exec(r);) {
    const {
      0: m,
      index: b,
      groups: {
        qBase: g,
        qMod: _,
        invalidQ: k
      }
    } = p;
    if (m === "[") u || (s = b), u++;else if (m === "]") u ? u-- : s = null;else if (!u) if (_ === "+" && l && !l.startsWith("(")) {
      if (k) throw new Error(`Invalid quantifier "${m}"`);
      let x = -1;
      if (/^\{\d+\}$/.test(g)) r = I6r(r, b + g.length, _, "");else {
        if (l === ")" || l === "]") {
          const C = l === ")" ? a : s;
          if (C === null) throw new Error(`Invalid unmatched "${l}"`);
          r = `${r.slice(0, C)}(?>${r.slice(C, b)}${g})${r.slice(b + m.length)}`;
        } else r = `${r.slice(0, b - l.length)}(?>${l}${g})${r.slice(b + m.length)}`;
        x += 4;
      }
      wPe.lastIndex += x;
    } else m[0] === "(" ? e.push(b) : m === ")" && (a = e.length ? e.pop() : null);
    l = m;
  }
  return {
    pattern: r
  };
}
var $Ot,
  IOt,
  wPe,
  q9i = Te({
    "atomic.js"() {
      B9i(), P6r(), $Ot = new RegExp(String.raw`(?<noncapturingStart>${N6r})|(?<capturingStart>\((?:\?<[^>]+>)?)|\\?.`, "gsu"), i(j6r, "atomic"), IOt = String.raw`(?:[?*+]|\{\d+(?:,\d*)?\})`, wPe = new RegExp(String.raw`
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
| (?<qBase>${IOt})(?<qMod>[?+]?)(?<invalidQ>[?*+\{]?)
| \\?.
`.replace(/\s+/g, ""), "gsu"), i(L6r, "possessive");
    }
  }),
  U9i = Te({
    "subclass.js"() {}
  }),
  G9i = Te({
    "internals.js"() {
      q9i(), U9i();
    }
  });
function D6r(r, e) {
  const {
    hiddenCaptures: a,
    mode: s
  } = {
    hiddenCaptures: [],
    mode: "plugin",
    ...e
  };
  let l = e?.captureTransfers ?? new Map();
  if (!new RegExp(_Pe, "su").test(r)) return {
    pattern: r,
    captureTransfers: l,
    hiddenCaptures: a
  };
  if (s === "plugin" && tge(r, g3`\(\?\(DEFINE\)`, h3.DEFAULT)) throw new Error("DEFINE groups cannot be used with recursion");
  const u = [],
    p = tge(r, g3`\\[1-9]`, h3.DEFAULT),
    m = new Map(),
    b = [];
  let g = !1,
    _ = 0,
    k = 0,
    x;
  for (NP.lastIndex = 0; x = NP.exec(r);) {
    const {
      0: C,
      groups: {
        captureName: E,
        rDepth: A,
        gRNameOrNum: $,
        gRDepth: I
      }
    } = x;
    if (C === "[") _++;else if (_) C === "]" && _--;else if (A) {
      if (NOt(A), g) throw new Error(vPe);
      if (p) throw new Error(`${s === "external" ? "Backrefs" : "Numbered backrefs"} cannot be used with global recursion`);
      const R = r.slice(0, x.index),
        M = r.slice(NP.lastIndex);
      if (tge(M, _Pe, h3.DEFAULT)) throw new Error(vPe);
      const P = +A - 1;
      r = ROt(R, M, P, !1, a, u, k), l = POt(l, R, P, u.length, 0, k);
      break;
    } else if ($) {
      NOt(I);
      let R = !1;
      for (const Z of b) if (Z.name === $ || Z.num === +$) {
        if (R = !0, Z.hasRecursedWithin) throw new Error(vPe);
        break;
      }
      if (!R) throw new Error(g3`Recursive \g cannot be used outside the referenced group "${s === "external" ? $ : g3`\g<${$}&R=${I}>`}"`);
      const M = m.get($),
        P = M6r(r, M);
      if (p && tge(P, g3`${nge}|\((?!\?)`, h3.DEFAULT)) throw new Error(`${s === "external" ? "Backrefs" : "Numbered backrefs"} cannot be used with recursion of capturing groups`);
      const j = r.slice(M, x.index),
        L = P.slice(j.length + C.length),
        z = u.length,
        B = +I - 1,
        F = ROt(j, L, B, !0, a, u, k);
      l = POt(l, j, B, u.length - z, z, k);
      const q = r.slice(0, M),
        H = r.slice(M + P.length);
      r = `${q}${F}${H}`, NP.lastIndex += F.length - C.length - j.length - L.length, b.forEach(Z => Z.hasRecursedWithin = !0), g = !0;
    } else if (E) k++, m.set(String(k), NP.lastIndex), m.set(E, NP.lastIndex), b.push({
      num: k,
      name: E
    });else if (C[0] === "(") {
      const R = C === "(";
      R && (k++, m.set(String(k), NP.lastIndex)), b.push(R ? {
        num: k
      } : {});
    } else C === ")" && b.pop();
  }
  return a.push(...u), {
    pattern: r,
    captureTransfers: l,
    hiddenCaptures: a
  };
}
function NOt(r) {
  const e = `Max depth must be integer between 2 and 100; used ${r}`;
  if (!/^[1-9]\d*$/.test(r)) throw new Error(e);
  if (r = +r, r < 2 || r > 100) throw new Error(e);
}
function ROt(r, e, a, s, l, u, p) {
  const m = new Set();
  s && TOt(r + e, nge, ({
    groups: {
      captureName: g
    }
  }) => {
    m.add(g);
  }, h3.DEFAULT);
  const b = [a, s ? m : null, l, u, p];
  return `${r}${MOt(`(?:${r}`, "forward", ...b)}(?:)${MOt(`${e})`, "backward", ...b)}${e}`;
}
function MOt(r, e, a, s, l, u, p) {
  const b = i(_ => e === "forward" ? _ + 2 : a - _ + 2 - 1, "getDepthNum");
  let g = "";
  for (let _ = 0; _ < a; _++) {
    const k = b(_);
    g += yPe(r, g3`${jOt}|\\k<(?<backref>[^>]+)>`, ({
      0: x,
      groups: {
        captureName: C,
        unnamed: E,
        backref: A
      }
    }) => {
      if (A && s && !s.has(A)) return x;
      const $ = `_$${k}`;
      if (E || C) {
        const I = p + u.length + 1;
        return u.push(I), F6r(l, I), E ? x : `(?<${C}${$}>`;
      }
      return g3`\k<${A}${$}>`;
    }, h3.DEFAULT);
  }
  return g;
}
function F6r(r, e) {
  for (let a = 0; a < r.length; a++) r[a] >= e && r[a]++;
}
function POt(r, e, a, s, l, u) {
  if (r.size && s) {
    let p = 0;
    TOt(e, jOt, () => p++, h3.DEFAULT);
    const m = u - p + l,
      b = new Map();
    return r.forEach((g, _) => {
      const k = (s - p * a) / a,
        x = p * a,
        C = _ > m + p ? _ + s : _,
        E = [];
      for (const A of g) if (A <= m) E.push(A);else if (A > m + p + k) E.push(A + s);else if (A <= m + p) for (let $ = 0; $ <= a; $++) E.push(A + p * $);else for (let $ = 0; $ <= a; $++) E.push(A + x + k * $);
      b.set(C, E);
    }), b;
  }
  return r;
}
var g3,
  O6r,
  _Pe,
  nge,
  jOt,
  NP,
  vPe,
  W9i = Te({
    "index.js"() {
      P6r(), g3 = String.raw, O6r = g3`\\g<(?<gRNameOrNum>[^>&]+)&R=(?<gRDepth>[^>]+)>`, _Pe = g3`\(\?R=(?<rDepth>[^\)]+)\)|${O6r}`, nge = g3`\(\?<(?![=!])(?<captureName>[^>]+)>`, jOt = g3`${nge}|(?<unnamed>\()(?!\?)`, NP = new RegExp(g3`${nge}|${_Pe}|\(\?|\\?.`, "gsu"), vPe = "Cannot use multiple overlapping recursions", i(D6r, "recursion"), i(NOt, "assertMaxInBounds"), i(ROt, "makeRecursive"), i(MOt, "repeatWithDepth"), i(F6r, "incrementIfAtLeast"), i(POt, "mapCaptureTransfers");
    }
  });
function rge(r, {
  enable: e,
  disable: a
}) {
  return {
    dotAll: !a?.dotAll && !!(e?.dotAll || r.dotAll),
    ignoreCase: !a?.ignoreCase && !!(e?.ignoreCase || r.ignoreCase)
  };
}
function aQ(r, e, a) {
  return r.has(e) || r.set(e, a), r.get(e);
}
function kPe(r, e) {
  return ZOt[r] >= ZOt[e];
}
function z6r(r, e) {
  if (r == null) throw new Error(e ?? "Value expected");
  return r;
}
function LOt(r = {}) {
  if ({}.toString.call(r) !== "[object Object]") throw new Error("Unexpected options");
  if (r.target !== void 0 && !o5r[r.target]) throw new Error(`Unexpected target "${r.target}"`);
  const e = {
    accuracy: "default",
    avoidSubclass: !1,
    flags: "",
    global: !1,
    hasIndices: !1,
    lazyCompileLength: 1 / 0,
    target: "auto",
    verbose: !1,
    ...r,
    rules: {
      allowOrphanBackrefs: !1,
      asciiWordBoundaries: !1,
      captureGroup: !1,
      recursionLimit: 20,
      singleline: !1,
      ...r.rules
    }
  };
  return e.target === "auto" && (e.target = JS.flagGroups ? "ES2025" : JS.unicodeSets ? "ES2024" : "ES2018"), e;
}
function DOt(r) {
  if (c5r.has(r)) return [r];
  const e = new Set(),
    a = r.toLowerCase(),
    s = a.toUpperCase(),
    l = d5r.get(a),
    u = l5r.get(a),
    p = u5r.get(a);
  return [...s].length === 1 && e.add(s), p && e.add(p), l && e.add(l), e.add(a), u && e.add(u), [...e];
}
function B6r(r, e) {
  const a = [];
  for (let s = r; s <= e; s++) a.push(s);
  return a;
}
function c$(r) {
  const e = jg(r);
  return [e.toLowerCase(), e];
}
function xPe(r, e) {
  return B6r(r, e).map(a => c$(a));
}
function q6r(r, e) {
  const a = {
    accuracy: "default",
    asciiWordBoundaries: !1,
    avoidSubclass: !1,
    bestEffortTarget: "ES2025",
    ...e
  };
  FOt(r);
  const s = {
    accuracy: a.accuracy,
    asciiWordBoundaries: a.asciiWordBoundaries,
    avoidSubclass: a.avoidSubclass,
    flagDirectivesByAlt: new Map(),
    jsGroupNameMap: new Map(),
    minTargetEs2024: kPe(a.bestEffortTarget, "ES2024"),
    passedLookbehind: !1,
    strategy: null,
    subroutineRefMap: new Map(),
    supportedGNodes: new Set(),
    digitIsAscii: r.flags.digitIsAscii,
    spaceIsAscii: r.flags.spaceIsAscii,
    wordIsAscii: r.flags.wordIsAscii
  };
  iQ(r, m5r, s);
  const l = {
      dotAll: r.flags.dotAll,
      ignoreCase: r.flags.ignoreCase
    },
    u = {
      currentFlags: l,
      prevFlags: null,
      globalFlags: l,
      groupOriginByCopy: new Map(),
      groupsByName: new Map(),
      multiplexCapturesToLeftByRef: new Map(),
      openRefs: new Map(),
      reffedNodesByReferencer: new Map(),
      subroutineRefMap: s.subroutineRefMap
    };
  iQ(r, f5r, u);
  const p = {
    groupsByName: u.groupsByName,
    highestOrphanBackref: 0,
    numCapturesToLeft: 0,
    reffedNodesByReferencer: u.reffedNodesByReferencer
  };
  return iQ(r, h5r, p), r._originMap = u.groupOriginByCopy, r._strategy = s.strategy, r;
}
function FOt(r) {
  iQ(r, {
    "*"({
      node: e,
      parent: a
    }) {
      e.parent = a;
    }
  });
}
function U6r(r, e) {
  return r.dotAll === e.dotAll && r.ignoreCase === e.ignoreCase;
}
function G6r(r, e) {
  let a = e;
  do {
    if (a.type === "Regex") return !1;
    if (a.type === "Alternative") continue;
    if (a === r) return !1;
    const s = qOt(a.parent);
    for (const l of s) {
      if (l === a) break;
      if (l === r || GOt(l, r)) return !0;
    }
  } while (a = a.parent);
  throw new Error("Unexpected path");
}
function OOt(r, e, a, s) {
  const l = Array.isArray(r) ? [] : {};
  for (const [u, p] of Object.entries(r)) u === "parent" ? l.parent = Array.isArray(a) ? s : a : p && typeof p == "object" ? l[u] = OOt(p, e, l, a) : (u === "type" && p === "CapturingGroup" && e.set(l, e.get(r) ?? r), l[u] = p);
  return l;
}
function zOt(r) {
  const e = kOt(r);
  return e.isRecursive = !0, e;
}
function W6r(r, e) {
  const a = [];
  for (; r = r.parent;) (!e || e(r)) && a.push(r);
  return a;
}
function CPe(r, e) {
  if (e.has(r)) return e.get(r);
  const a = `$${e.size}_${r.replace(/^[^$_\p{IDS}]|[^$\u200C\u200D\p{IDC}]/ug, "_")}`;
  return e.set(r, a), a;
}
function BOt(r) {
  const e = ["dotAll", "ignoreCase"],
    a = {
      enable: {},
      disable: {}
    };
  return r.forEach(({
    flags: s
  }) => {
    e.forEach(l => {
      s.enable?.[l] && (delete a.disable[l], a.enable[l] = !0), s.disable?.[l] && (a.disable[l] = !0);
    });
  }), Object.keys(a.enable).length || delete a.enable, Object.keys(a.disable).length || delete a.disable, a.enable || a.disable ? a : null;
}
function H6r({
  dotAll: r,
  ignoreCase: e
}) {
  const a = {};
  return (r || e) && (a.enable = {}, r && (a.enable.dotAll = !0), e && (a.enable.ignoreCase = !0)), (!r || !e) && (a.disable = {}, !r && (a.disable.dotAll = !0), !e && (a.disable.ignoreCase = !0)), a;
}
function qOt(r) {
  if (!r) throw new Error("Node expected");
  const {
    body: e
  } = r;
  return Array.isArray(e) ? e : e ? [e] : null;
}
function UOt(r) {
  const e = r.find(a => a.kind === "search_start" || K6r(a, {
    negate: !1
  }) || !V6r(a));
  if (!e) return null;
  if (e.kind === "search_start") return e;
  if (e.type === "LookaroundAssertion") return e.body[0].body[0];
  if (e.type === "CapturingGroup" || e.type === "Group") {
    const a = [];
    for (const s of e.body) {
      const l = UOt(s.body);
      if (!l) return null;
      Array.isArray(l) ? a.push(...l) : a.push(l);
    }
    return a;
  }
  return null;
}
function GOt(r, e) {
  const a = qOt(r) ?? [];
  for (const s of a) if (s === e || GOt(s, e)) return !0;
  return !1;
}
function V6r({
  type: r
}) {
  return r === "Assertion" || r === "Directive" || r === "LookaroundAssertion";
}
function Z6r(r) {
  const e = ["Character", "CharacterClass", "CharacterSet"];
  return e.includes(r.type) || r.type === "Quantifier" && r.min && e.includes(r.body.type);
}
function K6r(r, e) {
  const a = {
    negate: null,
    ...e
  };
  return r.type === "LookaroundAssertion" && (a.negate === null || r.negate === a.negate) && r.body.length === 1 && yOt(r.body[0], {
    type: "Assertion",
    kind: "search_start"
  });
}
function SPe(r) {
  return /^[$_\p{IDS}][$\u200C\u200D\p{IDC}]*$/u.test(r);
}
function YS(r, e) {
  const s = wOt(r, {
    ...e,
    unicodePropertyMap: TPe
  }).body;
  return s.length > 1 || s[0].body.length > 1 ? Y4({
    body: s
  }) : s[0].body[0];
}
function EPe(r, e) {
  return r.negate = e, r;
}
function l$(r, e) {
  return r.parent = e, r;
}
function hh(r, e) {
  return FOt(r), r.parent = e, r;
}
function X6r(r, e) {
  const a = LOt(e),
    s = kPe(a.target, "ES2024"),
    l = kPe(a.target, "ES2025"),
    u = a.rules.recursionLimit;
  if (!Number.isInteger(u) || u < 2 || u > 20) throw new Error("Invalid recursionLimit; use 2-20");
  let p = null,
    m = null;
  if (!l) {
    const C = [r.flags.ignoreCase];
    iQ(r, g5r, {
      getCurrentModI: i(() => C.at(-1), "getCurrentModI"),
      popModI() {
        C.pop();
      },
      pushModI(E) {
        C.push(E);
      },
      setHasCasedChar() {
        C.at(-1) ? p = !0 : m = !0;
      }
    });
  }
  const b = {
    dotAll: r.flags.dotAll,
    ignoreCase: !!((r.flags.ignoreCase || p) && !m)
  };
  let g = r;
  const _ = {
    accuracy: a.accuracy,
    appliedGlobalFlags: b,
    captureMap: new Map(),
    currentFlags: {
      dotAll: r.flags.dotAll,
      ignoreCase: r.flags.ignoreCase
    },
    inCharClass: !1,
    lastNode: g,
    originMap: r._originMap,
    recursionLimit: u,
    useAppliedIgnoreCase: !!(!l && p && m),
    useFlagMods: l,
    useFlagV: s,
    verbose: a.verbose
  };
  function k(C) {
    return _.lastNode = g, g = C, z6r(b5r[C.type], `Unexpected node type "${C.type}"`)(C, _, k);
  }
  i(k, "gen");
  const x = {
    pattern: r.body.map(k).join("|"),
    flags: k(r.flags),
    options: {
      ...r.options
    }
  };
  return s || (delete x.options.force.v, x.options.disable.v = !0, x.options.unicodeSetsPlugin = null), x._captureTransfers = new Map(), x._hiddenCaptures = [], _.captureMap.forEach((C, E) => {
    C.hidden && x._hiddenCaptures.push(E), C.transferTo && aQ(x._captureTransfers, C.transferTo, []).push(E);
  }), x;
}
function APe(r) {
  return v5r.test(r);
}
function WOt(r, e) {
  const a = !!e?.firstOnly,
    s = r.min.value,
    l = r.max.value,
    u = [];
  if (s < 65 && (l === 65535 || l >= 131071) || s === 65536 && l >= 131071) return u;
  for (let p = s; p <= l; p++) {
    const m = jg(p);
    if (!APe(m)) continue;
    const b = DOt(m).filter(g => {
      const _ = g.codePointAt(0);
      return _ < s || _ > l;
    });
    if (b.length && (u.push(...b), a)) break;
  }
  return u;
}
function rq(r, {
  escDigit: e,
  inCharClass: a,
  useFlagV: s
}) {
  if (XOt.has(r)) return XOt.get(r);
  if (r < 32 || r > 126 && r < 160 || r > 262143 || e && e5r(r)) return r > 255 ? `\\u{${r.toString(16).toUpperCase()}}` : `\\x${r.toString(16).toUpperCase().padStart(2, "0")}`;
  const l = a ? s ? _5r : w5r : y5r,
    u = jg(r);
  return (l.has(u) ? "\\" : "") + u;
}
function Y6r(r) {
  const e = r.map(l => l.codePointAt(0)).sort((l, u) => l - u),
    a = [];
  let s = null;
  for (let l = 0; l < e.length; l++) e[l + 1] === e[l] + 1 ? s ?? (s = e[l]) : s === null ? a.push(e[l]) : (a.push([s, e[l]]), s = null);
  return a;
}
function J6r(r, e, a) {
  if (r) return ">";
  let s = "";
  if (e && a) {
    const {
      enable: l,
      disable: u
    } = e;
    s = (l?.ignoreCase ? "i" : "") + (l?.dotAll ? "s" : "") + (u ? "-" : "") + (u?.ignoreCase ? "i" : "") + (u?.dotAll ? "s" : "");
  }
  return `${s}:`;
}
function Q6r({
  kind: r,
  max: e,
  min: a
}) {
  let s;
  return !a && e === 1 ? s = "?" : !a && e === 1 / 0 ? s = "*" : a === 1 && e === 1 / 0 ? s = "+" : a === e ? s = `{${a}}` : s = `{${a},${e === 1 / 0 ? "" : e}}`, s + {
    greedy: "",
    lazy: "?",
    possessive: "+"
  }[r];
}
function HOt({
  type: r
}) {
  return r === "CapturingGroup" || r === "Group" || r === "LookaroundAssertion";
}
function e5r(r) {
  return r > 47 && r < 58;
}
function VOt({
  type: r,
  value: e
}) {
  return r === "Character" && e === 45;
}
function t5r(r, e, a, s) {
  if (r.index += e, r.input = a, s) {
    const l = r.indices;
    for (let p = 0; p < l.length; p++) {
      const m = l[p];
      m && (l[p] = [m[0] + e, m[1] + e]);
    }
    const u = l.groups;
    u && Object.keys(u).forEach(p => {
      const m = u[p];
      m && (u[p] = [m[0] + e, m[1] + e]);
    });
  }
}
function n5r(r, e) {
  const a = new Map();
  for (const s of r) a.set(s, {
    hidden: !0
  });
  for (const [s, l] of e) for (const u of l) aQ(a, u, {}).transferTo = s;
  return a;
}
function r5r(r) {
  const e = /(?<capture>\((?:\?<(?![=!])(?<name>[^>]+)>|(?!\?)))|\\?./gsu,
    a = new Map();
  let s = 0,
    l = 0,
    u;
  for (; u = e.exec(r);) {
    const {
      0: p,
      groups: {
        capture: m,
        name: b
      }
    } = u;
    p === "[" ? s++ : s ? p === "]" && s-- : m && (l++, b && a.set(l, b));
  }
  return a;
}
function i5r(r, e) {
  const a = a5r(r, e);
  return a.options ? new k5r(a.pattern, a.flags, a.options) : new RegExp(a.pattern, a.flags);
}
function a5r(r, e) {
  const a = LOt(e),
    s = wOt(r, {
      flags: a.flags,
      normalizeUnknownPropertyNames: !0,
      rules: {
        captureGroup: a.rules.captureGroup,
        singleline: a.rules.singleline
      },
      skipBackrefValidation: a.rules.allowOrphanBackrefs,
      unicodePropertyMap: TPe
    }),
    l = q6r(s, {
      accuracy: a.accuracy,
      asciiWordBoundaries: a.rules.asciiWordBoundaries,
      avoidSubclass: a.avoidSubclass,
      bestEffortTarget: a.target
    }),
    u = X6r(l, a),
    p = D6r(u.pattern, {
      captureTransfers: u._captureTransfers,
      hiddenCaptures: u._hiddenCaptures,
      mode: "external"
    }),
    m = L6r(p.pattern),
    b = j6r(m.pattern, {
      captureTransfers: p.captureTransfers,
      hiddenCaptures: p.hiddenCaptures
    }),
    g = {
      pattern: b.pattern,
      flags: `${a.hasIndices ? "d" : ""}${a.global ? "g" : ""}${u.flags}${u.options.disable.v ? "u" : "v"}`
    };
  if (a.avoidSubclass) {
    if (a.lazyCompileLength !== 1 / 0) throw new Error("Lazy compilation requires subclass");
  } else {
    const _ = b.hiddenCaptures.sort((E, A) => E - A),
      k = Array.from(b.captureTransfers),
      x = l._strategy,
      C = g.pattern.length >= a.lazyCompileLength;
    (_.length || k.length || x || C) && (g.options = {
      ...(_.length && {
        hiddenCaptures: _
      }),
      ...(k.length && {
        transfers: k
      }),
      ...(x && {
        strategy: x
      }),
      ...(C && {
        lazyCompile: C
      })
    });
  }
  return g;
}