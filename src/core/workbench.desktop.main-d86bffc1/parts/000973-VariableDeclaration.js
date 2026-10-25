var ude,
  AUl,
  JLi,
  wEn,
  yxs,
  uQe,
  eNi,
  $Af = W({
    "index.js"() {
      I(), wUl(), ude = String.raw, AUl = ude`\\g<(?<gRNameOrNum>[^>&]+)&R=(?<gRDepth>[^>]+)>`, JLi = ude`\(\?R=(?<rDepth>[^\)]+)\)|${AUl}`, wEn = ude`\(\?<(?![=!])(?<captureName>[^>]+)>`, yxs = ude`${wEn}|(?<unnamed>\()(?!\?)`, uQe = new RegExp(ude`${wEn}|${JLi}|\(\?|\\?.`, "gsu"), eNi = "Cannot use multiple overlapping recursions";
    }
  });
function tNi(e, {
  enable: t,
  disable: n
}) {
  return {
    dotAll: !n?.dotAll && !!(t?.dotAll || e.dotAll),
    ignoreCase: !n?.ignoreCase && !!(t?.ignoreCase || e.ignoreCase)
  };
}
function CEn(e, t, n) {
  return e.has(t) || e.set(t, n), e.get(t);
}
function Sxs(e, t) {
  return Rxs[e] >= Rxs[t];
}
function HAf(e, t) {
  if (e == null) throw new Error(t ?? "Value expected");
  return e;
}
function RUl(e = {}) {
  if ({}.toString.call(e) !== "[object Object]") throw new Error("Unexpected options");
  if (e.target !== void 0 && !KUl[e.target]) throw new Error(`Unexpected target "${e.target}"`);
  const t = {
    accuracy: "default",
    avoidSubclass: !1,
    flags: "",
    global: !1,
    hasIndices: !1,
    lazyCompileLength: 1 / 0,
    target: "auto",
    verbose: !1,
    ...e,
    rules: {
      allowOrphanBackrefs: !1,
      asciiWordBoundaries: !1,
      captureGroup: !1,
      recursionLimit: 20,
      singleline: !1,
      ...e.rules
    }
  };
  return t.target === "auto" && (t.target = VDe.flagGroups ? "ES2025" : VDe.unicodeSets ? "ES2024" : "ES2018"), t;
}
function MUl(e) {
  if (XUl.has(e)) return [e];
  const t = new Set(),
    n = e.toLowerCase(),
    i = n.toUpperCase(),
    r = JUl.get(n),
    s = ZUl.get(n),
    o = QUl.get(n);
  return [...i].length === 1 && t.add(i), o && t.add(o), r && t.add(r), t.add(n), s && t.add(s), [...t];
}
function WAf(e, t) {
  const n = [];
  for (let i = e; i <= t; i++) n.push(i);
  return n;
}
function dQe(e) {
  const t = s8(e);
  return [t.toLowerCase(), t];
}
function kxs(e, t) {
  return WAf(e, t).map(n => dQe(n));
}
function GAf(e, t) {
  const n = {
    accuracy: "default",
    asciiWordBoundaries: !1,
    avoidSubclass: !1,
    bestEffortTarget: "ES2025",
    ...t
  };
  DUl(e);
  const i = {
    accuracy: n.accuracy,
    asciiWordBoundaries: n.asciiWordBoundaries,
    avoidSubclass: n.avoidSubclass,
    flagDirectivesByAlt: new Map(),
    jsGroupNameMap: new Map(),
    minTargetEs2024: Sxs(n.bestEffortTarget, "ES2024"),
    passedLookbehind: !1,
    strategy: null,
    subroutineRefMap: new Map(),
    supportedGNodes: new Set(),
    digitIsAscii: e.flags.digitIsAscii,
    spaceIsAscii: e.flags.spaceIsAscii,
    wordIsAscii: e.flags.wordIsAscii
  };
  kEn(e, t8l, i);
  const r = {
      dotAll: e.flags.dotAll,
      ignoreCase: e.flags.ignoreCase
    },
    s = {
      currentFlags: r,
      prevFlags: null,
      globalFlags: r,
      groupOriginByCopy: new Map(),
      groupsByName: new Map(),
      multiplexCapturesToLeftByRef: new Map(),
      openRefs: new Map(),
      reffedNodesByReferencer: new Map(),
      subroutineRefMap: i.subroutineRefMap
    };
  kEn(e, n8l, s);
  const o = {
    groupsByName: s.groupsByName,
    highestOrphanBackref: 0,
    numCapturesToLeft: 0,
    reffedNodesByReferencer: s.reffedNodesByReferencer
  };
  return kEn(e, i8l, o), e._originMap = s.groupOriginByCopy, e._strategy = i.strategy, e;
}
function DUl(e) {
  kEn(e, {
    "*"({
      node: t,
      parent: n
    }) {
      t.parent = n;
    }
  });
}
function jAf(e, t) {
  return e.dotAll === t.dotAll && e.ignoreCase === t.ignoreCase;
}
function VAf(e, t) {
  let n = t;
  do {
    if (n.type === "Regex") return !1;
    if (n.type === "Alternative") continue;
    if (n === e) return !1;
    const i = OUl(n.parent);
    for (const r of i) {
      if (r === n) break;
      if (r === e || BUl(r, e)) return !0;
    }
  } while (n = n.parent);
  throw new Error("Unexpected path");
}
function PUl(e, t, n, i) {
  const r = Array.isArray(e) ? [] : {};
  for (const [s, o] of Object.entries(e)) s === "parent" ? r.parent = Array.isArray(n) ? i : n : o && typeof o == "object" ? r[s] = PUl(o, t, r, n) : (s === "type" && o === "CapturingGroup" && t.set(r, t.get(e) ?? e), r[s] = o);
  return r;
}
function LUl(e) {
  const t = gUl(e);
  return t.isRecursive = !0, t;
}
function qAf(e, t) {
  const n = [];
  for (; e = e.parent;) (!t || t(e)) && n.push(e);
  return n;
}
function wxs(e, t) {
  if (t.has(e)) return t.get(e);
  const n = `$${t.size}_${e.replace(/^[^$_\p{IDS}]|[^$\u200C\u200D\p{IDC}]/ug, "_")}`;
  return t.set(e, n), n;
}
function NUl(e) {
  const t = ["dotAll", "ignoreCase"],
    n = {
      enable: {},
      disable: {}
    };
  return e.forEach(({
    flags: i
  }) => {
    t.forEach(r => {
      i.enable?.[r] && (delete n.disable[r], n.enable[r] = !0), i.disable?.[r] && (n.disable[r] = !0);
    });
  }), Object.keys(n.enable).length || delete n.enable, Object.keys(n.disable).length || delete n.disable, n.enable || n.disable ? n : null;
}
function zAf({
  dotAll: e,
  ignoreCase: t
}) {
  const n = {};
  return (e || t) && (n.enable = {}, e && (n.enable.dotAll = !0), t && (n.enable.ignoreCase = !0)), (!e || !t) && (n.disable = {}, !e && (n.disable.dotAll = !0), !t && (n.disable.ignoreCase = !0)), n;
}
function OUl(e) {
  if (!e) throw new Error("Node expected");
  const {
    body: t
  } = e;
  return Array.isArray(t) ? t : t ? [t] : null;
}
function FUl(e) {
  const t = e.find(n => n.kind === "search_start" || XAf(n, {
    negate: !1
  }) || !KAf(n));
  if (!t) return null;
  if (t.kind === "search_start") return t;
  if (t.type === "LookaroundAssertion") return t.body[0].body[0];
  if (t.type === "CapturingGroup" || t.type === "Group") {
    const n = [];
    for (const i of t.body) {
      const r = FUl(i.body);
      if (!r) return null;
      Array.isArray(r) ? n.push(...r) : n.push(r);
    }
    return n;
  }
  return null;
}
function BUl(e, t) {
  const n = OUl(e) ?? [];
  for (const i of n) if (i === t || BUl(i, t)) return !0;
  return !1;
}
function KAf({
  type: e
}) {
  return e === "Assertion" || e === "Directive" || e === "LookaroundAssertion";
}
function YAf(e) {
  const t = ["Character", "CharacterClass", "CharacterSet"];
  return t.includes(e.type) || e.type === "Quantifier" && e.min && t.includes(e.body.type);
}
function XAf(e, t) {
  const n = {
    negate: null,
    ...t
  };
  return e.type === "LookaroundAssertion" && (n.negate === null || e.negate === n.negate) && e.body.length === 1 && lUl(e.body[0], {
    type: "Assertion",
    kind: "search_start"
  });
}
function Cxs(e) {
  return /^[$_\p{IDS}][$\u200C\u200D\p{IDC}]*$/u.test(e);
}
function I4e(e, t) {
  const i = hUl(e, {
    ...t,
    unicodePropertyMap: rNi
  }).body;
  return i.length > 1 || i[0].body.length > 1 ? J0e({
    body: i
  }) : i[0].body[0];
}
function Txs(e, t) {
  return e.negate = t, e;
}
function hQe(e, t) {
  return e.parent = t, e;
}
function V6(e, t) {
  return DUl(e), e.parent = t, e;
}
function ZAf(e, t) {
  const n = RUl(t),
    i = Sxs(n.target, "ES2024"),
    r = Sxs(n.target, "ES2025"),
    s = n.rules.recursionLimit;
  if (!Number.isInteger(s) || s < 2 || s > 20) throw new Error("Invalid recursionLimit; use 2-20");
  let o = null,
    a = null;
  if (!r) {
    const g = [e.flags.ignoreCase];
    kEn(e, r8l, {
      getCurrentModI: () => g.at(-1),
      popModI() {
        g.pop();
      },
      pushModI(f) {
        g.push(f);
      },
      setHasCasedChar() {
        g.at(-1) ? o = !0 : a = !0;
      }
    });
  }
  const c = {
    dotAll: e.flags.dotAll,
    ignoreCase: !!((e.flags.ignoreCase || o) && !a)
  };
  let l = e;
  const u = {
    accuracy: n.accuracy,
    appliedGlobalFlags: c,
    captureMap: new Map(),
    currentFlags: {
      dotAll: e.flags.dotAll,
      ignoreCase: e.flags.ignoreCase
    },
    inCharClass: !1,
    lastNode: l,
    originMap: e._originMap,
    recursionLimit: s,
    useAppliedIgnoreCase: !!(!r && o && a),
    useFlagMods: r,
    useFlagV: i,
    verbose: n.verbose
  };
  function h(g) {
    return u.lastNode = l, l = g, HAf(s8l[g.type], `Unexpected node type "${g.type}"`)(g, u, h);
  }
  const p = {
    pattern: e.body.map(h).join("|"),
    flags: h(e.flags),
    options: {
      ...e.options
    }
  };
  return i || (delete p.options.force.v, p.options.disable.v = !0, p.options.unicodeSetsPlugin = null), p._captureTransfers = new Map(), p._hiddenCaptures = [], u.captureMap.forEach((g, f) => {
    g.hidden && p._hiddenCaptures.push(f), g.transferTo && CEn(p._captureTransfers, g.transferTo, []).push(f);
  }), p;
}
function Exs(e) {
  return l8l.test(e);
}
function UUl(e, t) {
  const n = !!t?.firstOnly,
    i = e.min.value,
    r = e.max.value,
    s = [];
  if (i < 65 && (r === 65535 || r >= 131071) || i === 65536 && r >= 131071) return s;
  for (let o = i; o <= r; o++) {
    const a = s8(o);
    if (!Exs(a)) continue;
    const c = MUl(a).filter(l => {
      const u = l.codePointAt(0);
      return u < i || u > r;
    });
    if (c.length && (s.push(...c), n)) break;
  }
  return s;
}
function KUt(e, {
  escDigit: t,
  inCharClass: n,
  useFlagV: i
}) {
  if (Dxs.has(e)) return Dxs.get(e);
  if (e < 32 || e > 126 && e < 160 || e > 262143 || t && tRf(e)) return e > 255 ? `\\u{${e.toString(16).toUpperCase()}}` : `\\x${e.toString(16).toUpperCase().padStart(2, "0")}`;
  const r = n ? i ? c8l : a8l : o8l,
    s = s8(e);
  return (r.has(s) ? "\\" : "") + s;
}
function QAf(e) {
  const t = e.map(r => r.codePointAt(0)).sort((r, s) => r - s),
    n = [];
  let i = null;
  for (let r = 0; r < t.length; r++) t[r + 1] === t[r] + 1 ? i ?? (i = t[r]) : i === null ? n.push(t[r]) : (n.push([i, t[r]]), i = null);
  return n;
}
function JAf(e, t, n) {
  if (e) return ">";
  let i = "";
  if (t && n) {
    const {
      enable: r,
      disable: s
    } = t;
    i = (r?.ignoreCase ? "i" : "") + (r?.dotAll ? "s" : "") + (s ? "-" : "") + (s?.ignoreCase ? "i" : "") + (s?.dotAll ? "s" : "");
  }
  return `${i}:`;
}
function eRf({
  kind: e,
  max: t,
  min: n
}) {
  let i;
  return !n && t === 1 ? i = "?" : !n && t === 1 / 0 ? i = "*" : n === 1 && t === 1 / 0 ? i = "+" : n === t ? i = `{${n}}` : i = `{${n},${t === 1 / 0 ? "" : t}}`, i + {
    greedy: "",
    lazy: "?",
    possessive: "+"
  }[e];
}
function $Ul({
  type: e
}) {
  return e === "CapturingGroup" || e === "Group" || e === "LookaroundAssertion";
}
function tRf(e) {
  return e > 47 && e < 58;
}
function HUl({
  type: e,
  value: t
}) {
  return e === "Character" && t === 45;
}
function nRf(e, t, n, i) {
  if (e.index += t, e.input = n, i) {
    const r = e.indices;
    for (let o = 0; o < r.length; o++) {
      const a = r[o];
      a && (r[o] = [a[0] + t, a[1] + t]);
    }
    const s = r.groups;
    s && Object.keys(s).forEach(o => {
      const a = s[o];
      a && (s[o] = [a[0] + t, a[1] + t]);
    });
  }
}
function iRf(e, t) {
  const n = new Map();
  for (const i of e) n.set(i, {
    hidden: !0
  });
  for (const [i, r] of t) for (const s of r) CEn(n, s, {}).transferTo = i;
  return n;
}
function rRf(e) {
  const t = /(?<capture>\((?:\?<(?![=!])(?<name>[^>]+)>|(?!\?)))|\\?./gsu,
    n = new Map();
  let i = 0,
    r = 0,
    s;
  for (; s = t.exec(e);) {
    const {
      0: o,
      groups: {
        capture: a,
        name: c
      }
    } = s;
    o === "[" ? i++ : i ? o === "]" && i-- : a && (r++, c && n.set(r, c));
  }
  return n;
}
function sRf(e, t) {
  const n = oRf(e, t);
  return n.options ? new u8l(n.pattern, n.flags, n.options) : new RegExp(n.pattern, n.flags);
}
function oRf(e, t) {
  const n = RUl(t),
    i = hUl(e, {
      flags: n.flags,
      normalizeUnknownPropertyNames: !0,
      rules: {
        captureGroup: n.rules.captureGroup,
        singleline: n.rules.singleline
      },
      skipBackrefValidation: n.rules.allowOrphanBackrefs,
      unicodePropertyMap: rNi
    }),
    r = GAf(i, {
      accuracy: n.accuracy,
      asciiWordBoundaries: n.rules.asciiWordBoundaries,
      avoidSubclass: n.avoidSubclass,
      bestEffortTarget: n.target
    }),
    s = ZAf(r, n),
    o = BAf(s.pattern, {
      captureTransfers: s._captureTransfers,
      hiddenCaptures: s._hiddenCaptures,
      mode: "external"
    }),
    a = NAf(o.pattern),
    c = LAf(a.pattern, {
      captureTransfers: o.captureTransfers,
      hiddenCaptures: o.hiddenCaptures
    }),
    l = {
      pattern: c.pattern,
      flags: `${n.hasIndices ? "d" : ""}${n.global ? "g" : ""}${s.flags}${s.options.disable.v ? "u" : "v"}`
    };
  if (n.avoidSubclass) {
    if (n.lazyCompileLength !== 1 / 0) throw new Error("Lazy compilation requires subclass");
  } else {
    const u = c.hiddenCaptures.sort((f, v) => f - v),
      h = Array.from(c.captureTransfers),
      p = r._strategy,
      g = l.pattern.length >= n.lazyCompileLength;
    (u.length || h.length || p || g) && (l.options = {
      ...(u.length && {
        hiddenCaptures: u
      }),
      ...(h.length && {
        transfers: h
      }),
      ...(p && {
        strategy: p
      }),
      ...(g && {
        lazyCompile: g
      })
    });
  }
  return l;
}