var K0e,
  Z$h,
  FFr,
  afi,
  a_a,
  Ekt,
  BFr,
  Dj1 = L({
    "index.js"() {
      E(), z$h(), K0e = String.raw, Z$h = K0e`\\g<(?<gRNameOrNum>[^>&]+)&R=(?<gRDepth>[^>]+)>`, FFr = K0e`\(\?R=(?<rDepth>[^\)]+)\)|${Z$h}`, afi = K0e`\(\?<(?![=!])(?<captureName>[^>]+)>`, a_a = K0e`${afi}|(?<unnamed>\()(?!\?)`, Ekt = new RegExp(K0e`${afi}|${FFr}|\(\?|\\?.`, "gsu"), BFr = "Cannot use multiple overlapping recursions";
    }
  });
function UFr(t, {
  enable: e,
  disable: n
}) {
  return {
    dotAll: !n?.dotAll && !!(e?.dotAll || t.dotAll),
    ignoreCase: !n?.ignoreCase && !!(e?.ignoreCase || t.ignoreCase)
  };
}
function lfi(t, e, n) {
  return t.has(e) || t.set(e, n), t.get(e);
}
function l_a(t, e) {
  return v_a[t] >= v_a[e];
}
function Nj1(t, e) {
  if (t == null) throw new Error(e ?? "Value expected");
  return t;
}
function J$h(t = {}) {
  if ({}.toString.call(t) !== "[object Object]") throw new Error("Unexpected options");
  if (t.target !== void 0 && !vHh[t.target]) throw new Error(`Unexpected target "${t.target}"`);
  const e = {
    accuracy: "default",
    avoidSubclass: !1,
    flags: "",
    global: !1,
    hasIndices: !1,
    lazyCompileLength: 1 / 0,
    target: "auto",
    verbose: !1,
    ...t,
    rules: {
      allowOrphanBackrefs: !1,
      asciiWordBoundaries: !1,
      captureGroup: !1,
      recursionLimit: 20,
      singleline: !1,
      ...t.rules
    }
  };
  return e.target === "auto" && (e.target = MWe.flagGroups ? "ES2025" : MWe.unicodeSets ? "ES2024" : "ES2018"), e;
}
function eHh(t) {
  if (bHh.has(t)) return [t];
  const e = new Set(),
    n = t.toLowerCase(),
    i = n.toUpperCase(),
    r = kHh.get(n),
    s = yHh.get(n),
    o = SHh.get(n);
  return [...i].length === 1 && e.add(i), o && e.add(o), r && e.add(r), e.add(n), s && e.add(s), [...e];
}
function Lj1(t, e) {
  const n = [];
  for (let i = t; i <= e; i++) n.push(i);
  return n;
}
function Ikt(t) {
  const e = Wz(t);
  return [e.toLowerCase(), e];
}
function c_a(t, e) {
  return Lj1(t, e).map(n => Ikt(n));
}
function Oj1(t, e) {
  const n = {
    accuracy: "default",
    asciiWordBoundaries: !1,
    avoidSubclass: !1,
    bestEffortTarget: "ES2025",
    ...e
  };
  tHh(t);
  const i = {
    accuracy: n.accuracy,
    asciiWordBoundaries: n.asciiWordBoundaries,
    avoidSubclass: n.avoidSubclass,
    flagDirectivesByAlt: new Map(),
    jsGroupNameMap: new Map(),
    minTargetEs2024: l_a(n.bestEffortTarget, "ES2024"),
    passedLookbehind: !1,
    strategy: null,
    subroutineRefMap: new Map(),
    supportedGNodes: new Set(),
    digitIsAscii: t.flags.digitIsAscii,
    spaceIsAscii: t.flags.spaceIsAscii,
    wordIsAscii: t.flags.wordIsAscii
  };
  ofi(t, CHh, i);
  const r = {
      dotAll: t.flags.dotAll,
      ignoreCase: t.flags.ignoreCase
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
  ofi(t, THh, s);
  const o = {
    groupsByName: s.groupsByName,
    highestOrphanBackref: 0,
    numCapturesToLeft: 0,
    reffedNodesByReferencer: s.reffedNodesByReferencer
  };
  return ofi(t, EHh, o), t._originMap = s.groupOriginByCopy, t._strategy = i.strategy, t;
}
function tHh(t) {
  ofi(t, {
    "*"({
      node: e,
      parent: n
    }) {
      e.parent = n;
    }
  });
}
function Fj1(t, e) {
  return t.dotAll === e.dotAll && t.ignoreCase === e.ignoreCase;
}
function Bj1(t, e) {
  let n = e;
  do {
    if (n.type === "Regex") return !1;
    if (n.type === "Alternative") continue;
    if (n === t) return !1;
    const i = sHh(n.parent);
    for (const r of i) {
      if (r === n) break;
      if (r === t || aHh(r, t)) return !0;
    }
  } while (n = n.parent);
  throw new Error("Unexpected path");
}
function nHh(t, e, n, i) {
  const r = Array.isArray(t) ? [] : {};
  for (const [s, o] of Object.entries(t)) s === "parent" ? r.parent = Array.isArray(n) ? i : n : o && typeof o == "object" ? r[s] = nHh(o, e, r, n) : (s === "type" && o === "CapturingGroup" && e.set(r, e.get(t) ?? t), r[s] = o);
  return r;
}
function iHh(t) {
  const e = B$h(t);
  return e.isRecursive = !0, e;
}
function Uj1(t, e) {
  const n = [];
  for (; t = t.parent;) (!e || e(t)) && n.push(t);
  return n;
}
function u_a(t, e) {
  if (e.has(t)) return e.get(t);
  const n = `$${e.size}_${t.replace(/^[^$_\p{IDS}]|[^$\u200C\u200D\p{IDC}]/ug, "_")}`;
  return e.set(t, n), n;
}
function rHh(t) {
  const e = ["dotAll", "ignoreCase"],
    n = {
      enable: {},
      disable: {}
    };
  return t.forEach(({
    flags: i
  }) => {
    e.forEach(r => {
      i.enable?.[r] && (delete n.disable[r], n.enable[r] = !0), i.disable?.[r] && (n.disable[r] = !0);
    });
  }), Object.keys(n.enable).length || delete n.enable, Object.keys(n.disable).length || delete n.disable, n.enable || n.disable ? n : null;
}
function jj1({
  dotAll: t,
  ignoreCase: e
}) {
  const n = {};
  return (t || e) && (n.enable = {}, t && (n.enable.dotAll = !0), e && (n.enable.ignoreCase = !0)), (!t || !e) && (n.disable = {}, !t && (n.disable.dotAll = !0), !e && (n.disable.ignoreCase = !0)), n;
}
function sHh(t) {
  if (!t) throw new Error("Node expected");
  const {
    body: e
  } = t;
  return Array.isArray(e) ? e : e ? [e] : null;
}
function oHh(t) {
  const e = t.find(n => n.kind === "search_start" || Wj1(n, {
    negate: !1
  }) || !$j1(n));
  if (!e) return null;
  if (e.kind === "search_start") return e;
  if (e.type === "LookaroundAssertion") return e.body[0].body[0];
  if (e.type === "CapturingGroup" || e.type === "Group") {
    const n = [];
    for (const i of e.body) {
      const r = oHh(i.body);
      if (!r) return null;
      Array.isArray(r) ? n.push(...r) : n.push(r);
    }
    return n;
  }
  return null;
}
function aHh(t, e) {
  const n = sHh(t) ?? [];
  for (const i of n) if (i === e || aHh(i, e)) return !0;
  return !1;
}
function $j1({
  type: t
}) {
  return t === "Assertion" || t === "Directive" || t === "LookaroundAssertion";
}
function Hj1(t) {
  const e = ["Character", "CharacterClass", "CharacterSet"];
  return e.includes(t.type) || t.type === "Quantifier" && t.min && e.includes(t.body.type);
}
function Wj1(t, e) {
  const n = {
    negate: null,
    ...e
  };
  return t.type === "LookaroundAssertion" && (n.negate === null || t.negate === n.negate) && t.body.length === 1 && M$h(t.body[0], {
    type: "Assertion",
    kind: "search_start"
  });
}
function d_a(t) {
  return /^[$_\p{IDS}][$\u200C\u200D\p{IDC}]*$/u.test(t);
}
function drt(t, e) {
  const i = L$h(t, {
    ...e,
    unicodePropertyMap: HFr
  }).body;
  return i.length > 1 || i[0].body.length > 1 ? y5e({
    body: i
  }) : i[0].body[0];
}
function h_a(t, e) {
  return t.negate = e, t;
}
function xkt(t, e) {
  return t.parent = e, t;
}
function GW(t, e) {
  return tHh(t), t.parent = e, t;
}
function Gj1(t, e) {
  const n = J$h(e),
    i = l_a(n.target, "ES2024"),
    r = l_a(n.target, "ES2025"),
    s = n.rules.recursionLimit;
  if (!Number.isInteger(s) || s < 2 || s > 20) throw new Error("Invalid recursionLimit; use 2-20");
  let o = null,
    a = null;
  if (!r) {
    const p = [t.flags.ignoreCase];
    ofi(t, IHh, {
      getCurrentModI: () => p.at(-1),
      popModI() {
        p.pop();
      },
      pushModI(f) {
        p.push(f);
      },
      setHasCasedChar() {
        p.at(-1) ? o = !0 : a = !0;
      }
    });
  }
  const l = {
    dotAll: t.flags.dotAll,
    ignoreCase: !!((t.flags.ignoreCase || o) && !a)
  };
  let c = t;
  const u = {
    accuracy: n.accuracy,
    appliedGlobalFlags: l,
    captureMap: new Map(),
    currentFlags: {
      dotAll: t.flags.dotAll,
      ignoreCase: t.flags.ignoreCase
    },
    inCharClass: !1,
    lastNode: c,
    originMap: t._originMap,
    recursionLimit: s,
    useAppliedIgnoreCase: !!(!r && o && a),
    useFlagMods: r,
    useFlagV: i,
    verbose: n.verbose
  };
  function d(p) {
    return u.lastNode = c, c = p, Nj1(xHh[p.type], `Unexpected node type "${p.type}"`)(p, u, d);
  }
  const h = {
    pattern: t.body.map(d).join("|"),
    flags: d(t.flags),
    options: {
      ...t.options
    }
  };
  return i || (delete h.options.force.v, h.options.disable.v = !0, h.options.unicodeSetsPlugin = null), h._captureTransfers = new Map(), h._hiddenCaptures = [], u.captureMap.forEach((p, f) => {
    p.hidden && h._hiddenCaptures.push(f), p.transferTo && lfi(h._captureTransfers, p.transferTo, []).push(f);
  }), h;
}
function p_a(t) {
  return MHh.test(t);
}
function lHh(t, e) {
  const n = !!e?.firstOnly,
    i = t.min.value,
    r = t.max.value,
    s = [];
  if (i < 65 && (r === 65535 || r >= 131071) || i === 65536 && r >= 131071) return s;
  for (let o = i; o <= r; o++) {
    const a = Wz(o);
    if (!p_a(a)) continue;
    const l = eHh(a).filter(c => {
      const u = c.codePointAt(0);
      return u < i || u > r;
    });
    if (l.length && (s.push(...l), n)) break;
  }
  return s;
}
function ekn(t, {
  escDigit: e,
  inCharClass: n,
  useFlagV: i
}) {
  if (b_a.has(t)) return b_a.get(t);
  if (t < 32 || t > 126 && t < 160 || t > 262143 || e && Kj1(t)) return t > 255 ? `\\u{${t.toString(16).toUpperCase()}}` : `\\x${t.toString(16).toUpperCase().padStart(2, "0")}`;
  const r = n ? i ? PHh : RHh : AHh,
    s = Wz(t);
  return (r.has(s) ? "\\" : "") + s;
}
function qj1(t) {
  const e = t.map(r => r.codePointAt(0)).sort((r, s) => r - s),
    n = [];
  let i = null;
  for (let r = 0; r < e.length; r++) e[r + 1] === e[r] + 1 ? i ?? (i = e[r]) : i === null ? n.push(e[r]) : (n.push([i, e[r]]), i = null);
  return n;
}
function zj1(t, e, n) {
  if (t) return ">";
  let i = "";
  if (e && n) {
    const {
      enable: r,
      disable: s
    } = e;
    i = (r?.ignoreCase ? "i" : "") + (r?.dotAll ? "s" : "") + (s ? "-" : "") + (s?.ignoreCase ? "i" : "") + (s?.dotAll ? "s" : "");
  }
  return `${i}:`;
}
function Vj1({
  kind: t,
  max: e,
  min: n
}) {
  let i;
  return !n && e === 1 ? i = "?" : !n && e === 1 / 0 ? i = "*" : n === 1 && e === 1 / 0 ? i = "+" : n === e ? i = `{${n}}` : i = `{${n},${e === 1 / 0 ? "" : e}}`, i + {
    greedy: "",
    lazy: "?",
    possessive: "+"
  }[t];
}
function cHh({
  type: t
}) {
  return t === "CapturingGroup" || t === "Group" || t === "LookaroundAssertion";
}
function Kj1(t) {
  return t > 47 && t < 58;
}
function uHh({
  type: t,
  value: e
}) {
  return t === "Character" && e === 45;
}
function Yj1(t, e, n, i) {
  if (t.index += e, t.input = n, i) {
    const r = t.indices;
    for (let o = 0; o < r.length; o++) {
      const a = r[o];
      a && (r[o] = [a[0] + e, a[1] + e]);
    }
    const s = r.groups;
    s && Object.keys(s).forEach(o => {
      const a = s[o];
      a && (s[o] = [a[0] + e, a[1] + e]);
    });
  }
}
function Xj1(t, e) {
  const n = new Map();
  for (const i of t) n.set(i, {
    hidden: !0
  });
  for (const [i, r] of e) for (const s of r) lfi(n, s, {}).transferTo = i;
  return n;
}
function Qj1(t) {
  const e = /(?<capture>\((?:\?<(?![=!])(?<name>[^>]+)>|(?!\?)))|\\?./gsu,
    n = new Map();
  let i = 0,
    r = 0,
    s;
  for (; s = e.exec(t);) {
    const {
      0: o,
      groups: {
        capture: a,
        name: l
      }
    } = s;
    o === "[" ? i++ : i ? o === "]" && i-- : a && (r++, l && n.set(r, l));
  }
  return n;
}
function Zj1(t, e) {
  const n = Jj1(t, e);
  return n.options ? new DHh(n.pattern, n.flags, n.options) : new RegExp(n.pattern, n.flags);
}
function Jj1(t, e) {
  const n = J$h(e),
    i = L$h(t, {
      flags: n.flags,
      normalizeUnknownPropertyNames: !0,
      rules: {
        captureGroup: n.rules.captureGroup,
        singleline: n.rules.singleline
      },
      skipBackrefValidation: n.rules.allowOrphanBackrefs,
      unicodePropertyMap: HFr
    }),
    r = Oj1(i, {
      accuracy: n.accuracy,
      asciiWordBoundaries: n.rules.asciiWordBoundaries,
      avoidSubclass: n.avoidSubclass,
      bestEffortTarget: n.target
    }),
    s = Gj1(r, n),
    o = Pj1(s.pattern, {
      captureTransfers: s._captureTransfers,
      hiddenCaptures: s._hiddenCaptures,
      mode: "external"
    }),
    a = xj1(o.pattern),
    l = Ij1(a.pattern, {
      captureTransfers: o.captureTransfers,
      hiddenCaptures: o.hiddenCaptures
    }),
    c = {
      pattern: l.pattern,
      flags: `${n.hasIndices ? "d" : ""}${n.global ? "g" : ""}${s.flags}${s.options.disable.v ? "u" : "v"}`
    };
  if (n.avoidSubclass) {
    if (n.lazyCompileLength !== 1 / 0) throw new Error("Lazy compilation requires subclass");
  } else {
    const u = l.hiddenCaptures.sort((f, g) => f - g),
      d = Array.from(l.captureTransfers),
      h = r._strategy,
      p = c.pattern.length >= n.lazyCompileLength;
    (u.length || d.length || h || p) && (c.options = {
      ...(u.length && {
        hiddenCaptures: u
      }),
      ...(d.length && {
        transfers: d
      }),
      ...(h && {
        strategy: h
      }),
      ...(p && {
        lazyCompile: p
      })
    });
  }
  return c;
}