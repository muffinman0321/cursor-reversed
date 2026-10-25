function recursion(e, n) {
  const {
    hiddenCaptures: t,
    mode: a
  } = {
    hiddenCaptures: [],
    mode: "plugin",
    ...n
  };
  let r = n?.captureTransfers ?? new Map();
  if (!new RegExp(recursiveToken, "su").test(e)) return {
    pattern: e,
    captureTransfers: r,
    hiddenCaptures: t
  };
  if ("plugin" === a && hasUnescaped(e, r2`\(\?\(DEFINE\)`, Context.DEFAULT)) throw new Error("DEFINE groups cannot be used with recursion");
  const s = [],
    i = hasUnescaped(e, r2`\\[1-9]`, Context.DEFAULT),
    o = new Map(),
    l = [];
  let c,
    u = !1,
    p = 0,
    d = 0;
  for (token.lastIndex = 0; c = token.exec(e);) {
    const {
      0: n,
      groups: {
        captureName: m,
        rDepth: g,
        gRNameOrNum: h,
        gRDepth: b
      }
    } = c;
    if ("[" === n) p++;else if (p) "]" === n && p--;else {
      if (g) {
        if (assertMaxInBounds(g), u) throw new Error(overlappingRecursionMsg);
        if (i) throw new Error(("external" === a ? "Backrefs" : "Numbered backrefs") + " cannot be used with global recursion");
        const n = e.slice(0, c.index),
          o = e.slice(token.lastIndex);
        if (hasUnescaped(o, recursiveToken, Context.DEFAULT)) throw new Error(overlappingRecursionMsg);
        const l = +g - 1;
        e = makeRecursive(n, o, l, !1, t, s, d), r = mapCaptureTransfers(r, n, l, s.length, 0, d);
        break;
      }
      if (h) {
        assertMaxInBounds(b);
        let p = !1;
        for (const e of l) if (e.name === h || e.num === +h) {
          if (p = !0, e.hasRecursedWithin) throw new Error(overlappingRecursionMsg);
          break;
        }
        if (!p) throw new Error(r2`Recursive \g cannot be used outside the referenced group "${"external" === a ? h : r2`\g<${h}&R=${b}>`}"`);
        const m = o.get(h),
          g = getGroupContents(e, m);
        if (i && hasUnescaped(g, r2`${namedCaptureDelim}|\((?!\?)`, Context.DEFAULT)) throw new Error(("external" === a ? "Backrefs" : "Numbered backrefs") + " cannot be used with recursion of capturing groups");
        const f = e.slice(m, c.index),
          y = g.slice(f.length + n.length),
          _ = s.length,
          x = +b - 1,
          k = makeRecursive(f, y, x, !0, t, s, d);
        r = mapCaptureTransfers(r, f, x, s.length - _, _, d);
        const w = e.slice(0, m),
          $ = e.slice(m + g.length);
        e = `${w}${k}${$}`, token.lastIndex += k.length - n.length - f.length - y.length, l.forEach(e => e.hasRecursedWithin = !0), u = !0;
      } else if (m) d++, o.set(String(d), token.lastIndex), o.set(m, token.lastIndex), l.push({
        num: d,
        name: m
      });else if ("(" === n[0]) {
        const e = "(" === n;
        e && (d++, o.set(String(d), token.lastIndex)), l.push(e ? {
          num: d
        } : {});
      } else ")" === n && l.pop();
    }
  }
  return t.push(...s), {
    pattern: e,
    captureTransfers: r,
    hiddenCaptures: t
  };
}
function assertMaxInBounds(e) {
  const n = `Max depth must be integer between 2 and 100; used ${e}`;
  if (!/^[1-9]\d*$/.test(e)) throw new Error(n);
  if ((e = +e) < 2 || e > 100) throw new Error(n);
}
function makeRecursive(e, n, t, a, r, s, i) {
  const o = new Set();
  a && forEachUnescaped(e + n, namedCaptureDelim, ({
    groups: {
      captureName: e
    }
  }) => {
    o.add(e);
  }, Context.DEFAULT);
  const l = [t, a ? o : null, r, s, i];
  return `${e}${repeatWithDepth(`(?:${e}`, "forward", ...l)}(?:)${repeatWithDepth(`${n})`, "backward", ...l)}${n}`;
}
function repeatWithDepth(e, n, t, a, r, s, i) {
  const o = e => "forward" === n ? e + 2 : t - e + 2 - 1;
  let l = "";
  for (let n = 0; n < t; n++) {
    const t = o(n);
    l += replaceUnescaped(e, r2`${captureDelim}|\\k<(?<backref>[^>]+)>`, ({
      0: e,
      groups: {
        captureName: n,
        unnamed: o,
        backref: l
      }
    }) => {
      if (l && a && !a.has(l)) return e;
      const c = `_$${t}`;
      if (o || n) {
        const t = i + s.length + 1;
        return s.push(t), incrementIfAtLeast2(r, t), o ? e : `(?<${n}${c}>`;
      }
      return r2`\k<${l}${c}>`;
    }, Context.DEFAULT);
  }
  return l;
}
function incrementIfAtLeast2(e, n) {
  for (let t = 0; t < e.length; t++) e[t] >= n && e[t]++;
}
function mapCaptureTransfers(e, n, t, a, r, s) {
  if (e.size && a) {
    let i = 0;
    forEachUnescaped(n, captureDelim, () => i++, Context.DEFAULT);
    const o = s - i + r,
      l = new Map();
    return e.forEach((e, n) => {
      const r = (a - i * t) / t,
        s = i * t,
        c = n > o + i ? n + a : n,
        u = [];
      for (const n of e) if (n <= o) u.push(n);else if (n > o + i + r) u.push(n + a);else if (n <= o + i) for (let e = 0; e <= t; e++) u.push(n + i * e);else for (let e = 0; e <= t; e++) u.push(n + s + r * e);
      l.set(c, u);
    }), l;
  }
  return e;
}
var cp = String.fromCodePoint,
  r3 = String.raw,
  envFlags = {
    flagGroups: (() => {
      try {
        new RegExp("(?i:)");
      } catch {
        return !1;
      }
      return !0;
    })(),
    unicodeSets: (() => {
      try {
        new RegExp("[[]]", "v");
      } catch {
        return !1;
      }
      return !0;
    })()
  };
function getNewCurrentFlags(e, {
  enable: n,
  disable: t
}) {
  return {
    dotAll: !(t?.dotAll || !n?.dotAll && !e.dotAll),
    ignoreCase: !(t?.ignoreCase || !n?.ignoreCase && !e.ignoreCase)
  };
}
function getOrInsert(e, n, t) {
  return e.has(n) || e.set(n, t), e.get(n);
}
function isMinTarget(e, n) {
  return EsVersion[e] >= EsVersion[n];
}
function throwIfNullish(e, n) {
  if (null == e) throw new Error(n ?? "Value expected");
  return e;
}
envFlags.bugFlagVLiteralHyphenIsRange = !!envFlags.unicodeSets && (() => {
  try {
    new RegExp(r3`[\d\-a]`, "v");
  } catch {
    return !0;
  }
  return !1;
})(), envFlags.bugNestedClassIgnoresNegation = envFlags.unicodeSets && new RegExp("[[^a]]", "v").test("a");
var EsVersion = {
    ES2025: 2025,
    ES2024: 2024,
    ES2018: 2018
  },
  Target = {
    auto: "auto",
    ES2025: "ES2025",
    ES2024: "ES2024",
    ES2018: "ES2018"
  };
function getOptions(e = {}) {
  if ("[object Object]" !== {}.toString.call(e)) throw new Error("Unexpected options");
  if (void 0 !== e.target && !Target[e.target]) throw new Error(`Unexpected target "${e.target}"`);
  const n = {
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
  return "auto" === n.target && (n.target = envFlags.flagGroups ? "ES2025" : envFlags.unicodeSets ? "ES2024" : "ES2018"), n;
}
var asciiSpaceChar = "[\t-\r ]",
  CharsWithoutIgnoreCaseExpansion = new Set([cp(304), cp(305)]),
  defaultWordChar = r3`[\p{L}\p{M}\p{N}\p{Pc}]`;
function getIgnoreCaseMatchChars(e) {
  if (CharsWithoutIgnoreCaseExpansion.has(e)) return [e];
  const n = new Set(),
    t = e.toLowerCase(),
    a = t.toUpperCase(),
    r = LowerToTitleCaseMap.get(t),
    s = LowerToAlternativeLowerCaseMap.get(t),
    i = LowerToAlternativeUpperCaseMap.get(t);
  return 1 === [...a].length && n.add(a), i && n.add(i), r && n.add(r), n.add(t), s && n.add(s), [...n];
}
var JsUnicodePropertyMap = new Map("C Other\nCc Control cntrl\nCf Format\nCn Unassigned\nCo Private_Use\nCs Surrogate\nL Letter\nLC Cased_Letter\nLl Lowercase_Letter\nLm Modifier_Letter\nLo Other_Letter\nLt Titlecase_Letter\nLu Uppercase_Letter\nM Mark Combining_Mark\nMc Spacing_Mark\nMe Enclosing_Mark\nMn Nonspacing_Mark\nN Number\nNd Decimal_Number digit\nNl Letter_Number\nNo Other_Number\nP Punctuation punct\nPc Connector_Punctuation\nPd Dash_Punctuation\nPe Close_Punctuation\nPf Final_Punctuation\nPi Initial_Punctuation\nPo Other_Punctuation\nPs Open_Punctuation\nS Symbol\nSc Currency_Symbol\nSk Modifier_Symbol\nSm Math_Symbol\nSo Other_Symbol\nZ Separator\nZl Line_Separator\nZp Paragraph_Separator\nZs Space_Separator\nASCII\nASCII_Hex_Digit AHex\nAlphabetic Alpha\nAny\nAssigned\nBidi_Control Bidi_C\nBidi_Mirrored Bidi_M\nCase_Ignorable CI\nCased\nChanges_When_Casefolded CWCF\nChanges_When_Casemapped CWCM\nChanges_When_Lowercased CWL\nChanges_When_NFKC_Casefolded CWKCF\nChanges_When_Titlecased CWT\nChanges_When_Uppercased CWU\nDash\nDefault_Ignorable_Code_Point DI\nDeprecated Dep\nDiacritic Dia\nEmoji\nEmoji_Component EComp\nEmoji_Modifier EMod\nEmoji_Modifier_Base EBase\nEmoji_Presentation EPres\nExtended_Pictographic ExtPict\nExtender Ext\nGrapheme_Base Gr_Base\nGrapheme_Extend Gr_Ext\nHex_Digit Hex\nIDS_Binary_Operator IDSB\nIDS_Trinary_Operator IDST\nID_Continue IDC\nID_Start IDS\nIdeographic Ideo\nJoin_Control Join_C\nLogical_Order_Exception LOE\nLowercase Lower\nMath\nNoncharacter_Code_Point NChar\nPattern_Syntax Pat_Syn\nPattern_White_Space Pat_WS\nQuotation_Mark QMark\nRadical\nRegional_Indicator RI\nSentence_Terminal STerm\nSoft_Dotted SD\nTerminal_Punctuation Term\nUnified_Ideograph UIdeo\nUppercase Upper\nVariation_Selector VS\nWhite_Space space\nXID_Continue XIDC\nXID_Start XIDS".split(/\s/).map(e => [w2(e), e])),
  LowerToAlternativeLowerCaseMap = new Map([["s", cp(383)], [cp(383), "s"]]),
  LowerToAlternativeUpperCaseMap = new Map([[cp(223), cp(7838)], [cp(107), cp(8490)], [cp(229), cp(8491)], [cp(969), cp(8486)]]),
  LowerToTitleCaseMap = new Map([titleEntry(453), titleEntry(456), titleEntry(459), titleEntry(498), ...titleRange(8072, 8079), ...titleRange(8088, 8095), ...titleRange(8104, 8111), titleEntry(8124), titleEntry(8140), titleEntry(8188)]),
  PosixClassMap = new Map([["alnum", r3`[\p{Alpha}\p{Nd}]`], ["alpha", r3`\p{Alpha}`], ["ascii", r3`\p{ASCII}`], ["blank", r3`[\p{Zs}\t]`], ["cntrl", r3`\p{Cc}`], ["digit", r3`\p{Nd}`], ["graph", r3`[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]`], ["lower", r3`\p{Lower}`], ["print", r3`[[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]\p{Zs}]`], ["punct", r3`[\p{P}\p{S}]`], ["space", r3`\p{space}`], ["upper", r3`\p{Upper}`], ["word", r3`[\p{Alpha}\p{M}\p{Nd}\p{Pc}]`], ["xdigit", r3`\p{AHex}`]]);
function range(e, n) {
  const t = [];
  for (let a = e; a <= n; a++) t.push(a);
  return t;
}
function titleEntry(e) {
  const n = cp(e);
  return [n.toLowerCase(), n];
}
function titleRange(e, n) {
  return range(e, n).map(e => titleEntry(e));
}
var UnicodePropertiesWithSpecificCase = new Set(["Lower", "Lowercase", "Upper", "Uppercase", "Ll", "Lowercase_Letter", "Lt", "Titlecase_Letter", "Lu", "Uppercase_Letter"]);
function transform(e, n) {
  const t = {
    accuracy: "default",
    asciiWordBoundaries: !1,
    avoidSubclass: !1,
    bestEffortTarget: "ES2025",
    ...n
  };
  addParentProperties(e);
  const a = {
    accuracy: t.accuracy,
    asciiWordBoundaries: t.asciiWordBoundaries,
    avoidSubclass: t.avoidSubclass,
    flagDirectivesByAlt: new Map(),
    jsGroupNameMap: new Map(),
    minTargetEs2024: isMinTarget(t.bestEffortTarget, "ES2024"),
    passedLookbehind: !1,
    strategy: null,
    subroutineRefMap: new Map(),
    supportedGNodes: new Set(),
    digitIsAscii: e.flags.digitIsAscii,
    spaceIsAscii: e.flags.spaceIsAscii,
    wordIsAscii: e.flags.wordIsAscii
  };
  S(e, FirstPassVisitor, a);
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
      subroutineRefMap: a.subroutineRefMap
    };
  S(e, SecondPassVisitor, s);
  return S(e, ThirdPassVisitor, {
    groupsByName: s.groupsByName,
    highestOrphanBackref: 0,
    numCapturesToLeft: 0,
    reffedNodesByReferencer: s.reffedNodesByReferencer
  }), e._originMap = s.groupOriginByCopy, e._strategy = a.strategy, e;
}
var FirstPassVisitor = {
    AbsenceFunction({
      node: e,
      parent: n,
      replaceWith: t
    }) {
      const {
        body: a,
        kind: r
      } = e;
      if ("repeater" !== r) throw new Error('Unsupported absence function "(?~|"');
      {
        const e = A2();
        e.body[0].body.push(K2({
          negate: !0,
          body: a
        }), Q2("Any"));
        const r = A2();
        r.body[0].body.push(_2("greedy", 0, 1 / 0, e)), t(setParentDeep(r, n), {
          traverse: !0
        });
      }
    },
    Alternative: {
      enter({
        node: e,
        parent: n,
        key: t
      }, {
        flagDirectivesByAlt: a
      }) {
        const r = e.body.filter(e => "flags" === e.kind);
        for (let e = t + 1; e < n.body.length; e++) {
          getOrInsert(a, n.body[e], []).push(...r);
        }
      },
      exit({
        node: e
      }, {
        flagDirectivesByAlt: n
      }) {
        if (n.get(e)?.length) {
          const t = getCombinedFlagModsFromFlagNodes(n.get(e));
          if (t) {
            const n = A2({
              flags: t
            });
            n.body[0].body = e.body, e.body = [setParentDeep(n, e)];
          }
        }
      }
    },
    Assertion({
      node: e,
      parent: n,
      key: t,
      container: a,
      root: r,
      remove: s,
      replaceWith: i
    }, o) {
      const {
          kind: l,
          negate: c
        } = e,
        {
          asciiWordBoundaries: u,
          avoidSubclass: p,
          supportedGNodes: d,
          wordIsAscii: m
        } = o;
      if ("text_segment_boundary" === l) throw new Error(`Unsupported text segment boundary "\\${c ? "Y" : "y"}"`);
      if ("line_end" === l) i(setParentDeep(K2({
        body: [b2({
          body: [F2("string_end")]
        }), b2({
          body: [m2(10)]
        })]
      }), n));else if ("line_start" === l) i(setParentDeep(parseFragment(r3`(?<=\A|\n(?!\z))`, {
        skipLookbehindValidation: !0
      }), n));else if ("search_start" === l) {
        if (d.has(e)) r.flags.sticky = !0, s();else {
          const e = a[t - 1];
          if (e && isAlwaysNonZeroLength(e)) i(setParentDeep(K2({
            negate: !0
          }), n));else {
            if (p) throw new Error(r3`Uses "\G" in a way that requires a subclass`);
            i(setParent(F2("string_start"), n)), o.strategy = "clip_search";
          }
        }
      } else if ("string_end" === l || "string_start" === l) ;else if ("string_end_newline" === l) i(setParentDeep(parseFragment(r3`(?=\n?\z)`), n));else {
        if ("word_boundary" !== l) throw new Error(`Unexpected assertion kind "${l}"`);
        if (!m && !u) {
          i(setParentDeep(parseFragment(c ? `(?:(?<=${defaultWordChar})(?=${defaultWordChar})|(?<!${defaultWordChar})(?!${defaultWordChar}))` : `(?:(?<=${defaultWordChar})(?!${defaultWordChar})|(?<!${defaultWordChar})(?=${defaultWordChar}))`), n));
        }
      }
    },
    Backreference({
      node: e
    }, {
      jsGroupNameMap: n
    }) {
      let {
        ref: t
      } = e;
      "string" != typeof t || isValidJsGroupName(t) || (t = getAndStoreJsGroupName(t, n), e.ref = t);
    },
    CapturingGroup({
      node: e
    }, {
      jsGroupNameMap: n,
      subroutineRefMap: t
    }) {
      let {
        name: a
      } = e;
      a && !isValidJsGroupName(a) && (a = getAndStoreJsGroupName(a, n), e.name = a), t.set(e.number, e), a && t.set(a, e);
    },
    CharacterClassRange({
      node: e,
      parent: n,
      replaceWith: t
    }) {
      if ("intersection" === n.kind) {
        t(setParentDeep(C2({
          body: [e]
        }), n), {
          traverse: !0
        });
      }
    },
    CharacterSet({
      node: e,
      parent: n,
      replaceWith: t
    }, {
      accuracy: a,
      minTargetEs2024: r,
      digitIsAscii: s,
      spaceIsAscii: i,
      wordIsAscii: o
    }) {
      const {
        kind: l,
        negate: c,
        value: u
      } = e;
      if (!s || "digit" !== l && "digit" !== u) {
        if (!i || "space" !== l && "space" !== u) {
          if (!o || "word" !== l && "word" !== u) {
            if ("any" === l) t(setParent(Q2("Any"), n));else if ("digit" === l) t(setParent(Q2("Nd", {
              negate: c
            }), n));else if ("dot" === l) ;else if ("text_segment" === l) {
              if ("strict" === a) throw new Error(r3`Use of "\X" requires non-strict accuracy`);
              const e = "\\p{Emoji}(?:\\p{EMod}|\\uFE0F\\u20E3?|[\\x{E0020}-\\x{E007E}]+\\x{E007F})?",
                s = r3`\p{RI}{2}|${e}(?:\u200D${e})*`;
              t(setParentDeep(parseFragment(r3`(?>\r\n|${r ? r3`\p{RGI_Emoji}` : s}|\P{M}\p{M}*)`, {
                skipPropertyNameValidation: !0
              }), n));
            } else if ("hex" === l) t(setParent(Q2("AHex", {
              negate: c
            }), n));else if ("newline" === l) t(setParentDeep(parseFragment(c ? "[^\n]" : "(?>\r\n?|[\n\v\f\u2028\u2029])"), n));else if ("posix" === l) {
              if (r || "graph" !== u && "print" !== u) t(setParentDeep(setNegate(parseFragment(PosixClassMap.get(u)), c), n));else {
                if ("strict" === a) throw new Error(`POSIX class "${u}" requires min target ES2024 or non-strict accuracy`);
                let e = {
                  graph: "!-~",
                  print: " -~"
                }[u];
                c && (e = `\0-${cp(e.codePointAt(0) - 1)}${cp(e.codePointAt(2) + 1)}-􏿿`), t(setParentDeep(parseFragment(`[${e}]`), n));
              }
            } else if ("property" === l) JsUnicodePropertyMap.has(w2(u)) || (e.key = "sc");else if ("space" === l) t(setParent(Q2("space", {
              negate: c
            }), n));else {
              if ("word" !== l) throw new Error(`Unexpected character set kind "${l}"`);
              t(setParentDeep(setNegate(parseFragment(defaultWordChar), c), n));
            }
          } else t(setParent(E2("word", {
            negate: c
          }), n));
        } else t(setParentDeep(setNegate(parseFragment(asciiSpaceChar), c), n));
      } else t(setParent(E2("digit", {
        negate: c
      }), n));
    },
    Directive({
      node: e,
      parent: n,
      root: t,
      remove: a,
      replaceWith: r,
      removeAllPrevSiblings: s,
      removeAllNextSiblings: i
    }) {
      const {
        kind: o,
        flags: l
      } = e;
      if ("flags" === o) {
        if (l.enable || l.disable) {
          const e = A2({
            flags: l
          });
          e.body[0].body = i(), r(setParentDeep(e, n), {
            traverse: !0
          });
        } else a();
      } else {
        if ("keep" !== o) throw new Error(`Unexpected directive kind "${o}"`);
        {
          const e = t.body[0],
            a = 1 === t.body.length && o2(e, {
              type: "Group"
            }) && 1 === e.body[0].body.length ? e.body[0] : t;
          if (n.parent !== a || a.body.length > 1) throw new Error(r3`Uses "\K" in a way that's unsupported`);
          const i = K2({
            behind: !0
          });
          i.body[0].body = s(), r(setParentDeep(i, n));
        }
      }
    },
    Flags({
      node: e,
      parent: n
    }) {
      if (e.posixIsAscii) throw new Error('Unsupported flag "P"');
      if ("word" === e.textSegmentMode) throw new Error('Unsupported flag "y{w}"');
      ["digitIsAscii", "extended", "posixIsAscii", "spaceIsAscii", "wordIsAscii", "textSegmentMode"].forEach(n => delete e[n]), Object.assign(e, {
        global: !1,
        hasIndices: !1,
        multiline: !1,
        sticky: e.sticky ?? !1
      }), n.options = {
        disable: {
          x: !0,
          n: !0
        },
        force: {
          v: !0
        }
      };
    },
    Group({
      node: e
    }) {
      if (!e.flags) return;
      const {
        enable: n,
        disable: t
      } = e.flags;
      n?.extended && delete n.extended, t?.extended && delete t.extended, n?.dotAll && t?.dotAll && delete n.dotAll, n?.ignoreCase && t?.ignoreCase && delete n.ignoreCase, n && !Object.keys(n).length && delete e.flags.enable, t && !Object.keys(t).length && delete e.flags.disable, !e.flags.enable && !e.flags.disable && delete e.flags;
    },
    LookaroundAssertion({
      node: e
    }, n) {
      const {
        kind: t
      } = e;
      "lookbehind" === t && (n.passedLookbehind = !0);
    },
    NamedCallout({
      node: e,
      parent: n,
      replaceWith: t
    }) {
      const {
        kind: a
      } = e;
      if ("fail" !== a) throw new Error(`Unsupported named callout "(*${a.toUpperCase()}"`);
      t(setParentDeep(K2({
        negate: !0
      }), n));
    },
    Quantifier({
      node: e
    }) {
      if ("Quantifier" === e.body.type) {
        const n = A2();
        n.body[0].body.push(e.body), e.body = setParentDeep(n, e);
      }
    },
    Regex: {
      enter({
        node: e
      }, {
        supportedGNodes: n
      }) {
        const t = [];
        let a = !1,
          r = !1;
        for (const n of e.body) if (1 === n.body.length && "search_start" === n.body[0].kind) n.body.pop();else {
          const e = getLeadingG(n.body);
          e ? (a = !0, Array.isArray(e) ? t.push(...e) : t.push(e)) : r = !0;
        }
        a && !r && t.forEach(e => n.add(e));
      },
      exit(e, {
        accuracy: n,
        passedLookbehind: t,
        strategy: a
      }) {
        if ("strict" === n && t && a) throw new Error(r3`Uses "\G" in a way that requires non-strict accuracy`);
      }
    },
    Subroutine({
      node: e
    }, {
      jsGroupNameMap: n
    }) {
      let {
        ref: t
      } = e;
      "string" != typeof t || isValidJsGroupName(t) || (t = getAndStoreJsGroupName(t, n), e.ref = t);
    }
  },
  SecondPassVisitor = {
    Backreference({
      node: e
    }, {
      multiplexCapturesToLeftByRef: n,
      reffedNodesByReferencer: t
    }) {
      const {
        orphan: a,
        ref: r
      } = e;
      a || t.set(e, [...n.get(r).map(({
        node: e
      }) => e)]);
    },
    CapturingGroup: {
      enter({
        node: e,
        parent: n,
        replaceWith: t,
        skip: a
      }, {
        groupOriginByCopy: r,
        groupsByName: s,
        multiplexCapturesToLeftByRef: i,
        openRefs: o,
        reffedNodesByReferencer: l
      }) {
        const c = r.get(e);
        if (c && o.has(e.number)) {
          const a = setParent(createRecursion(e.number), n);
          return l.set(a, o.get(e.number)), void t(a);
        }
        o.set(e.number, e), i.set(e.number, []), e.name && getOrInsert(i, e.name, []);
        const u = i.get(e.name ?? e.number);
        for (let n = 0; n < u.length; n++) {
          const t = u[n];
          if (c === t.node || c && c === t.origin || e === t.origin) {
            u.splice(n, 1);
            break;
          }
        }
        if (i.get(e.number).push({
          node: e,
          origin: c
        }), e.name && i.get(e.name).push({
          node: e,
          origin: c
        }), e.name) {
          const n = getOrInsert(s, e.name, new Map());
          let t = !1;
          if (c) t = !0;else for (const e of n.values()) if (!e.hasDuplicateNameToRemove) {
            t = !0;
            break;
          }
          s.get(e.name).set(e, {
            node: e,
            hasDuplicateNameToRemove: t
          });
        }
      },
      exit({
        node: e
      }, {
        openRefs: n
      }) {
        n.delete(e.number);
      }
    },
    Group: {
      enter({
        node: e
      }, n) {
        n.prevFlags = n.currentFlags, e.flags && (n.currentFlags = getNewCurrentFlags(n.currentFlags, e.flags));
      },
      exit(e, n) {
        n.currentFlags = n.prevFlags;
      }
    },
    Subroutine({
      node: e,
      parent: n,
      replaceWith: t
    }, a) {
      const {
        isRecursive: r,
        ref: s
      } = e;
      if (r) {
        let t = n;
        for (; (t = t.parent) && ("CapturingGroup" !== t.type || t.name !== s && t.number !== s););
        return void a.reffedNodesByReferencer.set(e, t);
      }
      const i = a.subroutineRefMap.get(s),
        o = 0 === s,
        l = o ? createRecursion(0) : cloneCapturingGroup(i, a.groupOriginByCopy, null);
      let c = l;
      if (!o) {
        const e = getCombinedFlagModsFromFlagNodes(getAllParents(i, e => "Group" === e.type && !!e.flags)),
          n = e ? getNewCurrentFlags(a.globalFlags, e) : a.globalFlags;
        areFlagsEqual(n, a.currentFlags) || (c = A2({
          flags: getFlagModsFromFlags(n)
        }), c.body[0].body.push(l));
      }
      t(setParentDeep(c, n), {
        traverse: !o
      });
    }
  },
  ThirdPassVisitor = {
    Backreference({
      node: e,
      parent: n,
      replaceWith: t
    }, a) {
      if (e.orphan) return void (a.highestOrphanBackref = Math.max(a.highestOrphanBackref, e.ref));
      const r = a.reffedNodesByReferencer.get(e).filter(n => canParticipateWithNode(n, e));
      if (r.length) {
        if (r.length > 1) {
          t(setParentDeep(A2({
            atomic: !0,
            body: r.reverse().map(e => b2({
              body: [k2(e.number)]
            }))
          }), n));
        } else e.ref = r[0].number;
      } else t(setParentDeep(K2({
        negate: !0
      }), n));
    },
    CapturingGroup({
      node: e
    }, n) {
      e.number = ++n.numCapturesToLeft, e.name && n.groupsByName.get(e.name).get(e).hasDuplicateNameToRemove && delete e.name;
    },
    Regex: {
      exit({
        node: e
      }, n) {
        const t = Math.max(n.highestOrphanBackref - n.numCapturesToLeft, 0);
        for (let n = 0; n < t; n++) {
          const n = P2();
          e.body.at(-1).body.push(n);
        }
      }
    },
    Subroutine({
      node: e
    }, n) {
      e.isRecursive && 0 !== e.ref && (e.ref = n.reffedNodesByReferencer.get(e).number);
    }
  };
function addParentProperties(e) {
  S(e, {
    "*"({
      node: e,
      parent: n
    }) {
      e.parent = n;
    }
  });
}
function areFlagsEqual(e, n) {
  return e.dotAll === n.dotAll && e.ignoreCase === n.ignoreCase;
}
function canParticipateWithNode(e, n) {
  let t = n;
  do {
    if ("Regex" === t.type) return !1;
    if ("Alternative" === t.type) continue;
    if (t === e) return !1;
    const n = getKids(t.parent);
    for (const a of n) {
      if (a === t) break;
      if (a === e || isAncestorOf(a, e)) return !0;
    }
  } while (t = t.parent);
  throw new Error("Unexpected path");
}
function cloneCapturingGroup(e, n, t, a) {
  const r = Array.isArray(e) ? [] : {};
  for (const [s, i] of Object.entries(e)) "parent" === s ? r.parent = Array.isArray(t) ? a : t : i && "object" == typeof i ? r[s] = cloneCapturingGroup(i, n, r, t) : ("type" === s && "CapturingGroup" === i && n.set(r, n.get(e) ?? e), r[s] = i);
  return r;
}
function createRecursion(e) {
  const n = O2(e);
  return n.isRecursive = !0, n;
}
function getAllParents(e, n) {
  const t = [];
  for (; e = e.parent;) n && !n(e) || t.push(e);
  return t;
}
function getAndStoreJsGroupName(e, n) {
  if (n.has(e)) return n.get(e);
  const t = `$${n.size}_${e.replace(/^[^$_\p{IDS}]|[^$\u200C\u200D\p{IDC}]/gu, "_")}`;
  return n.set(e, t), t;
}
function getCombinedFlagModsFromFlagNodes(e) {
  const n = ["dotAll", "ignoreCase"],
    t = {
      enable: {},
      disable: {}
    };
  return e.forEach(({
    flags: e
  }) => {
    n.forEach(n => {
      e.enable?.[n] && (delete t.disable[n], t.enable[n] = !0), e.disable?.[n] && (t.disable[n] = !0);
    });
  }), Object.keys(t.enable).length || delete t.enable, Object.keys(t.disable).length || delete t.disable, t.enable || t.disable ? t : null;
}
function getFlagModsFromFlags({
  dotAll: e,
  ignoreCase: n
}) {
  const t = {};
  return (e || n) && (t.enable = {}, e && (t.enable.dotAll = !0), n && (t.enable.ignoreCase = !0)), e && n || (t.disable = {}, !e && (t.disable.dotAll = !0), !n && (t.disable.ignoreCase = !0)), t;
}
function getKids(e) {
  if (!e) throw new Error("Node expected");
  const {
    body: n
  } = e;
  return Array.isArray(n) ? n : n ? [n] : null;
}
function getLeadingG(e) {
  const n = e.find(e => "search_start" === e.kind || isLoneGLookaround(e, {
    negate: !1
  }) || !isAlwaysZeroLength(e));
  if (!n) return null;
  if ("search_start" === n.kind) return n;
  if ("LookaroundAssertion" === n.type) return n.body[0].body[0];
  if ("CapturingGroup" === n.type || "Group" === n.type) {
    const e = [];
    for (const t of n.body) {
      const n = getLeadingG(t.body);
      if (!n) return null;
      Array.isArray(n) ? e.push(...n) : e.push(n);
    }
    return e;
  }
  return null;
}
function isAncestorOf(e, n) {
  const t = getKids(e) ?? [];
  for (const e of t) if (e === n || isAncestorOf(e, n)) return !0;
  return !1;
}
function isAlwaysZeroLength({
  type: e
}) {
  return "Assertion" === e || "Directive" === e || "LookaroundAssertion" === e;
}
function isAlwaysNonZeroLength(e) {
  const n = ["Character", "CharacterClass", "CharacterSet"];
  return n.includes(e.type) || "Quantifier" === e.type && e.min && n.includes(e.body.type);
}
function isLoneGLookaround(e, n) {
  const t = {
    negate: null,
    ...n
  };
  return "LookaroundAssertion" === e.type && (null === t.negate || e.negate === t.negate) && 1 === e.body.length && o2(e.body[0], {
    type: "Assertion",
    kind: "search_start"
  });
}
function isValidJsGroupName(e) {
  return /^[$_\p{IDS}][$\u200C\u200D\p{IDC}]*$/u.test(e);
}
function parseFragment(e, n) {
  const t = J2(e, {
    ...n,
    unicodePropertyMap: JsUnicodePropertyMap
  }).body;
  return t.length > 1 || t[0].body.length > 1 ? A2({
    body: t
  }) : t[0].body[0];
}
function setNegate(e, n) {
  return e.negate = n, e;
}
function setParent(e, n) {
  return e.parent = n, e;
}
function setParentDeep(e, n) {
  return addParentProperties(e), e.parent = n, e;
}
function generate(e, n) {
  const t = getOptions(n),
    a = isMinTarget(t.target, "ES2024"),
    r = isMinTarget(t.target, "ES2025"),
    s = t.rules.recursionLimit;
  if (!Number.isInteger(s) || s < 2 || s > 20) throw new Error("Invalid recursionLimit; use 2-20");
  let i = null,
    o = null;
  if (!r) {
    const n = [e.flags.ignoreCase];
    S(e, FlagModifierVisitor, {
      getCurrentModI: () => n.at(-1),
      popModI() {
        n.pop();
      },
      pushModI(e) {
        n.push(e);
      },
      setHasCasedChar() {
        n.at(-1) ? i = !0 : o = !0;
      }
    });
  }
  const l = {
    dotAll: e.flags.dotAll,
    ignoreCase: !(!e.flags.ignoreCase && !i || o)
  };
  let c = e;
  const u = {
    accuracy: t.accuracy,
    appliedGlobalFlags: l,
    captureMap: new Map(),
    currentFlags: {
      dotAll: e.flags.dotAll,
      ignoreCase: e.flags.ignoreCase
    },
    inCharClass: !1,
    lastNode: c,
    originMap: e._originMap,
    recursionLimit: s,
    useAppliedIgnoreCase: !(r || !i || !o),
    useFlagMods: r,
    useFlagV: a,
    verbose: t.verbose
  };
  function p(e) {
    u.lastNode = c, c = e;
    return throwIfNullish(generator[e.type], `Unexpected node type "${e.type}"`)(e, u, p);
  }
  const d = {
    pattern: e.body.map(p).join("|"),
    flags: p(e.flags),
    options: {
      ...e.options
    }
  };
  return a || (delete d.options.force.v, d.options.disable.v = !0, d.options.unicodeSetsPlugin = null), d._captureTransfers = new Map(), d._hiddenCaptures = [], u.captureMap.forEach((e, n) => {
    e.hidden && d._hiddenCaptures.push(n), e.transferTo && getOrInsert(d._captureTransfers, e.transferTo, []).push(n);
  }), d;
}