var jg,
  pc,
  JS,
  ZOt,
  o5r,
  s5r,
  c5r,
  QS,
  TPe,
  l5r,
  u5r,
  d5r,
  p5r,
  KOt,
  m5r,
  f5r,
  h5r,
  g5r,
  b5r,
  y5r,
  w5r,
  _5r,
  XOt,
  v5r,
  iq,
  RP,
  oQ,
  aq,
  sQ,
  $Pe,
  YOt,
  cQ,
  k5r,
  H9i = Te({
    "index.js"() {
      bPe(), bPe(), T6r(), bPe(), T6r(), bPe(), G9i(), W9i(), jg = String.fromCodePoint, pc = String.raw, JS = {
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
      }, JS.bugFlagVLiteralHyphenIsRange = JS.unicodeSets ? (() => {
        try {
          new RegExp(pc`[\d\-a]`, "v");
        } catch {
          return !0;
        }
        return !1;
      })() : !1, JS.bugNestedClassIgnoresNegation = JS.unicodeSets && new RegExp("[[^a]]", "v").test("a"), i(rge, "getNewCurrentFlags"), i(aQ, "getOrInsert"), i(kPe, "isMinTarget"), i(z6r, "throwIfNullish"), ZOt = {
        ES2025: 2025,
        ES2024: 2024,
        ES2018: 2018
      }, o5r = {
        auto: "auto",
        ES2025: "ES2025",
        ES2024: "ES2024",
        ES2018: "ES2018"
      }, i(LOt, "getOptions"), s5r = "[	-\r ]", c5r = new Set([jg(304), jg(305)]), QS = pc`[\p{L}\p{M}\p{N}\p{Pc}]`, i(DOt, "getIgnoreCaseMatchChars"), TPe = new Map(`C Other
Cc Control cntrl
Cf Format
Cn Unassigned
Co Private_Use
Cs Surrogate
L Letter
LC Cased_Letter
Ll Lowercase_Letter
Lm Modifier_Letter
Lo Other_Letter
Lt Titlecase_Letter
Lu Uppercase_Letter
M Mark Combining_Mark
Mc Spacing_Mark
Me Enclosing_Mark
Mn Nonspacing_Mark
N Number
Nd Decimal_Number digit
Nl Letter_Number
No Other_Number
P Punctuation punct
Pc Connector_Punctuation
Pd Dash_Punctuation
Pe Close_Punctuation
Pf Final_Punctuation
Pi Initial_Punctuation
Po Other_Punctuation
Ps Open_Punctuation
S Symbol
Sc Currency_Symbol
Sk Modifier_Symbol
Sm Math_Symbol
So Other_Symbol
Z Separator
Zl Line_Separator
Zp Paragraph_Separator
Zs Space_Separator
ASCII
ASCII_Hex_Digit AHex
Alphabetic Alpha
Any
Assigned
Bidi_Control Bidi_C
Bidi_Mirrored Bidi_M
Case_Ignorable CI
Cased
Changes_When_Casefolded CWCF
Changes_When_Casemapped CWCM
Changes_When_Lowercased CWL
Changes_When_NFKC_Casefolded CWKCF
Changes_When_Titlecased CWT
Changes_When_Uppercased CWU
Dash
Default_Ignorable_Code_Point DI
Deprecated Dep
Diacritic Dia
Emoji
Emoji_Component EComp
Emoji_Modifier EMod
Emoji_Modifier_Base EBase
Emoji_Presentation EPres
Extended_Pictographic ExtPict
Extender Ext
Grapheme_Base Gr_Base
Grapheme_Extend Gr_Ext
Hex_Digit Hex
IDS_Binary_Operator IDSB
IDS_Trinary_Operator IDST
ID_Continue IDC
ID_Start IDS
Ideographic Ideo
Join_Control Join_C
Logical_Order_Exception LOE
Lowercase Lower
Math
Noncharacter_Code_Point NChar
Pattern_Syntax Pat_Syn
Pattern_White_Space Pat_WS
Quotation_Mark QMark
Radical
Regional_Indicator RI
Sentence_Terminal STerm
Soft_Dotted SD
Terminal_Punctuation Term
Unified_Ideograph UIdeo
Uppercase Upper
Variation_Selector VS
White_Space space
XID_Continue XIDC
XID_Start XIDS`.split(/\s/).map(r => [Qhe(r), r])), l5r = new Map([["s", jg(383)], [jg(383), "s"]]), u5r = new Map([[jg(223), jg(7838)], [jg(107), jg(8490)], [jg(229), jg(8491)], [jg(969), jg(8486)]]), d5r = new Map([c$(453), c$(456), c$(459), c$(498), ...xPe(8072, 8079), ...xPe(8088, 8095), ...xPe(8104, 8111), c$(8124), c$(8140), c$(8188)]), p5r = new Map([["alnum", pc`[\p{Alpha}\p{Nd}]`], ["alpha", pc`\p{Alpha}`], ["ascii", pc`\p{ASCII}`], ["blank", pc`[\p{Zs}\t]`], ["cntrl", pc`\p{Cc}`], ["digit", pc`\p{Nd}`], ["graph", pc`[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]`], ["lower", pc`\p{Lower}`], ["print", pc`[[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]\p{Zs}]`], ["punct", pc`[\p{P}\p{S}]`], ["space", pc`\p{space}`], ["upper", pc`\p{Upper}`], ["word", pc`[\p{Alpha}\p{M}\p{Nd}\p{Pc}]`], ["xdigit", pc`\p{AHex}`]]), i(B6r, "range"), i(c$, "titleEntry"), i(xPe, "titleRange"), KOt = new Set(["Lower", "Lowercase", "Upper", "Uppercase", "Ll", "Lowercase_Letter", "Lt", "Titlecase_Letter", "Lu", "Uppercase_Letter"]), i(q6r, "transform"), m5r = {
        AbsenceFunction({
          node: r,
          parent: e,
          replaceWith: a
        }) {
          const {
            body: s,
            kind: l
          } = r;
          if (l === "repeater") {
            const u = Y4();
            u.body[0].body.push(IP({
              negate: !0,
              body: s
            }), tq("Any"));
            const p = Y4();
            p.body[0].body.push(vOt("greedy", 0, 1 / 0, u)), a(hh(p, e), {
              traverse: !0
            });
          } else throw new Error('Unsupported absence function "(?~|"');
        },
        Alternative: {
          enter({
            node: r,
            parent: e,
            key: a
          }, {
            flagDirectivesByAlt: s
          }) {
            const l = r.body.filter(u => u.kind === "flags");
            for (let u = a + 1; u < e.body.length; u++) {
              const p = e.body[u];
              aQ(s, p, []).push(...l);
            }
          },
          exit({
            node: r
          }, {
            flagDirectivesByAlt: e
          }) {
            if (e.get(r)?.length) {
              const a = BOt(e.get(r));
              if (a) {
                const s = Y4({
                  flags: a
                });
                s.body[0].body = r.body, r.body = [hh(s, r)];
              }
            }
          }
        },
        Assertion({
          node: r,
          parent: e,
          key: a,
          container: s,
          root: l,
          remove: u,
          replaceWith: p
        }, m) {
          const {
              kind: b,
              negate: g
            } = r,
            {
              asciiWordBoundaries: _,
              avoidSubclass: k,
              supportedGNodes: x,
              wordIsAscii: C
            } = m;
          if (b === "text_segment_boundary") throw new Error(`Unsupported text segment boundary "\\${g ? "Y" : "y"}"`);
          if (b === "line_end") p(hh(IP({
            body: [$P({
              body: [fPe("string_end")]
            }), $P({
              body: [Yhe(10)]
            })]
          }), e));else if (b === "line_start") p(hh(YS(pc`(?<=\A|\n(?!\z))`, {
            skipLookbehindValidation: !0
          }), e));else if (b === "search_start") {
            if (x.has(r)) l.flags.sticky = !0, u();else {
              const E = s[a - 1];
              if (E && Z6r(E)) p(hh(IP({
                negate: !0
              }), e));else {
                if (k) throw new Error(pc`Uses "\G" in a way that requires a subclass`);
                p(l$(fPe("string_start"), e)), m.strategy = "clip_search";
              }
            }
          } else if (!(b === "string_end" || b === "string_start")) if (b === "string_end_newline") p(hh(YS(pc`(?=\n?\z)`), e));else if (b === "word_boundary") {
            if (!C && !_) {
              const E = `(?:(?<=${QS})(?!${QS})|(?<!${QS})(?=${QS}))`,
                A = `(?:(?<=${QS})(?=${QS})|(?<!${QS})(?!${QS}))`;
              p(hh(YS(g ? A : E), e));
            }
          } else throw new Error(`Unexpected assertion kind "${b}"`);
        },
        Backreference({
          node: r
        }, {
          jsGroupNameMap: e
        }) {
          let {
            ref: a
          } = r;
          typeof a == "string" && !SPe(a) && (a = CPe(a, e), r.ref = a);
        },
        CapturingGroup({
          node: r
        }, {
          jsGroupNameMap: e,
          subroutineRefMap: a
        }) {
          let {
            name: s
          } = r;
          s && !SPe(s) && (s = CPe(s, e), r.name = s), a.set(r.number, r), s && a.set(s, r);
        },
        CharacterClassRange({
          node: r,
          parent: e,
          replaceWith: a
        }) {
          if (e.kind === "intersection") {
            const s = Jhe({
              body: [r]
            });
            a(hh(s, e), {
              traverse: !0
            });
          }
        },
        CharacterSet({
          node: r,
          parent: e,
          replaceWith: a
        }, {
          accuracy: s,
          minTargetEs2024: l,
          digitIsAscii: u,
          spaceIsAscii: p,
          wordIsAscii: m
        }) {
          const {
            kind: b,
            negate: g,
            value: _
          } = r;
          if (u && (b === "digit" || _ === "digit")) {
            a(l$(gPe("digit", {
              negate: g
            }), e));
            return;
          }
          if (p && (b === "space" || _ === "space")) {
            a(hh(EPe(YS(s5r), g), e));
            return;
          }
          if (m && (b === "word" || _ === "word")) {
            a(l$(gPe("word", {
              negate: g
            }), e));
            return;
          }
          if (b === "any") a(l$(tq("Any"), e));else if (b === "digit") a(l$(tq("Nd", {
            negate: g
          }), e));else if (b !== "dot") if (b === "text_segment") {
            if (s === "strict") throw new Error(pc`Use of "\X" requires non-strict accuracy`);
            const k = "\\p{Emoji}(?:\\p{EMod}|\\uFE0F\\u20E3?|[\\x{E0020}-\\x{E007E}]+\\x{E007F})?",
              x = pc`\p{RI}{2}|${k}(?:\u200D${k})*`;
            a(hh(YS(pc`(?>\r\n|${l ? pc`\p{RGI_Emoji}` : x}|\P{M}\p{M}*)`, {
              skipPropertyNameValidation: !0
            }), e));
          } else if (b === "hex") a(l$(tq("AHex", {
            negate: g
          }), e));else if (b === "newline") a(hh(YS(g ? `[^
]` : `(?>\r
?|[
\v\f\x85\u2028\u2029])`), e));else if (b === "posix") {
            if (!l && (_ === "graph" || _ === "print")) {
              if (s === "strict") throw new Error(`POSIX class "${_}" requires min target ES2024 or non-strict accuracy`);
              let k = {
                graph: "!-~",
                print: " -~"
              }[_];
              g && (k = `\0-${jg(k.codePointAt(0) - 1)}${jg(k.codePointAt(2) + 1)}-\u{10FFFF}`), a(hh(YS(`[${k}]`), e));
            } else a(hh(EPe(YS(p5r.get(_)), g), e));
          } else if (b === "property") TPe.has(Qhe(_)) || (r.key = "sc");else if (b === "space") a(l$(tq("space", {
            negate: g
          }), e));else if (b === "word") a(hh(EPe(YS(QS), g), e));else throw new Error(`Unexpected character set kind "${b}"`);
        },
        Directive({
          node: r,
          parent: e,
          root: a,
          remove: s,
          replaceWith: l,
          removeAllPrevSiblings: u,
          removeAllNextSiblings: p
        }) {
          const {
            kind: m,
            flags: b
          } = r;
          if (m === "flags") {
            if (!b.enable && !b.disable) s();else {
              const g = Y4({
                flags: b
              });
              g.body[0].body = p(), l(hh(g, e), {
                traverse: !0
              });
            }
          } else if (m === "keep") {
            const g = a.body[0],
              k = a.body.length === 1 && yOt(g, {
                type: "Group"
              }) && g.body[0].body.length === 1 ? g.body[0] : a;
            if (e.parent !== k || k.body.length > 1) throw new Error(pc`Uses "\K" in a way that's unsupported`);
            const x = IP({
              behind: !0
            });
            x.body[0].body = u(), l(hh(x, e));
          } else throw new Error(`Unexpected directive kind "${m}"`);
        },
        Flags({
          node: r,
          parent: e
        }) {
          if (r.posixIsAscii) throw new Error('Unsupported flag "P"');
          if (r.textSegmentMode === "word") throw new Error('Unsupported flag "y{w}"');
          ["digitIsAscii", "extended", "posixIsAscii", "spaceIsAscii", "wordIsAscii", "textSegmentMode"].forEach(a => delete r[a]), Object.assign(r, {
            global: !1,
            hasIndices: !1,
            multiline: !1,
            sticky: r.sticky ?? !1
          }), e.options = {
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
          node: r
        }) {
          if (!r.flags) return;
          const {
            enable: e,
            disable: a
          } = r.flags;
          e?.extended && delete e.extended, a?.extended && delete a.extended, e?.dotAll && a?.dotAll && delete e.dotAll, e?.ignoreCase && a?.ignoreCase && delete e.ignoreCase, e && !Object.keys(e).length && delete r.flags.enable, a && !Object.keys(a).length && delete r.flags.disable, !r.flags.enable && !r.flags.disable && delete r.flags;
        },
        LookaroundAssertion({
          node: r
        }, e) {
          const {
            kind: a
          } = r;
          a === "lookbehind" && (e.passedLookbehind = !0);
        },
        NamedCallout({
          node: r,
          parent: e,
          replaceWith: a
        }) {
          const {
            kind: s
          } = r;
          if (s === "fail") a(hh(IP({
            negate: !0
          }), e));else throw new Error(`Unsupported named callout "(*${s.toUpperCase()}"`);
        },
        Quantifier({
          node: r
        }) {
          if (r.body.type === "Quantifier") {
            const e = Y4();
            e.body[0].body.push(r.body), r.body = hh(e, r);
          }
        },
        Regex: {
          enter({
            node: r
          }, {
            supportedGNodes: e
          }) {
            const a = [];
            let s = !1,
              l = !1;
            for (const u of r.body) if (u.body.length === 1 && u.body[0].kind === "search_start") u.body.pop();else {
              const p = UOt(u.body);
              p ? (s = !0, Array.isArray(p) ? a.push(...p) : a.push(p)) : l = !0;
            }
            s && !l && a.forEach(u => e.add(u));
          },
          exit(r, {
            accuracy: e,
            passedLookbehind: a,
            strategy: s
          }) {
            if (e === "strict" && a && s) throw new Error(pc`Uses "\G" in a way that requires non-strict accuracy`);
          }
        },
        Subroutine({
          node: r
        }, {
          jsGroupNameMap: e
        }) {
          let {
            ref: a
          } = r;
          typeof a == "string" && !SPe(a) && (a = CPe(a, e), r.ref = a);
        }
      }, f5r = {
        Backreference({
          node: r
        }, {
          multiplexCapturesToLeftByRef: e,
          reffedNodesByReferencer: a
        }) {
          const {
            orphan: s,
            ref: l
          } = r;
          s || a.set(r, [...e.get(l).map(({
            node: u
          }) => u)]);
        },
        CapturingGroup: {
          enter({
            node: r,
            parent: e,
            replaceWith: a,
            skip: s
          }, {
            groupOriginByCopy: l,
            groupsByName: u,
            multiplexCapturesToLeftByRef: p,
            openRefs: m,
            reffedNodesByReferencer: b
          }) {
            const g = l.get(r);
            if (g && m.has(r.number)) {
              const k = l$(zOt(r.number), e);
              b.set(k, m.get(r.number)), a(k);
              return;
            }
            m.set(r.number, r), p.set(r.number, []), r.name && aQ(p, r.name, []);
            const _ = p.get(r.name ?? r.number);
            for (let k = 0; k < _.length; k++) {
              const x = _[k];
              if (g === x.node || g && g === x.origin || r === x.origin) {
                _.splice(k, 1);
                break;
              }
            }
            if (p.get(r.number).push({
              node: r,
              origin: g
            }), r.name && p.get(r.name).push({
              node: r,
              origin: g
            }), r.name) {
              const k = aQ(u, r.name, new Map());
              let x = !1;
              if (g) x = !0;else for (const C of k.values()) if (!C.hasDuplicateNameToRemove) {
                x = !0;
                break;
              }
              u.get(r.name).set(r, {
                node: r,
                hasDuplicateNameToRemove: x
              });
            }
          },
          exit({
            node: r
          }, {
            openRefs: e
          }) {
            e.delete(r.number);
          }
        },
        Group: {
          enter({
            node: r
          }, e) {
            e.prevFlags = e.currentFlags, r.flags && (e.currentFlags = rge(e.currentFlags, r.flags));
          },
          exit(r, e) {
            e.currentFlags = e.prevFlags;
          }
        },
        Subroutine({
          node: r,
          parent: e,
          replaceWith: a
        }, s) {
          const {
            isRecursive: l,
            ref: u
          } = r;
          if (l) {
            let _ = e;
            for (; (_ = _.parent) && !(_.type === "CapturingGroup" && (_.name === u || _.number === u)););
            s.reffedNodesByReferencer.set(r, _);
            return;
          }
          const p = s.subroutineRefMap.get(u),
            m = u === 0,
            b = m ? zOt(0) : OOt(p, s.groupOriginByCopy, null);
          let g = b;
          if (!m) {
            const _ = BOt(W6r(p, x => x.type === "Group" && !!x.flags)),
              k = _ ? rge(s.globalFlags, _) : s.globalFlags;
            U6r(k, s.currentFlags) || (g = Y4({
              flags: H6r(k)
            }), g.body[0].body.push(b));
          }
          a(hh(g, e), {
            traverse: !m
          });
        }
      }, h5r = {
        Backreference({
          node: r,
          parent: e,
          replaceWith: a
        }, s) {
          if (r.orphan) {
            s.highestOrphanBackref = Math.max(s.highestOrphanBackref, r.ref);
            return;
          }
          const u = s.reffedNodesByReferencer.get(r).filter(p => G6r(p, r));
          if (!u.length) a(hh(IP({
            negate: !0
          }), e));else if (u.length > 1) {
            const p = Y4({
              atomic: !0,
              body: u.reverse().map(m => $P({
                body: [hPe(m.number)]
              }))
            });
            a(hh(p, e));
          } else r.ref = u[0].number;
        },
        CapturingGroup({
          node: r
        }, e) {
          r.number = ++e.numCapturesToLeft, r.name && e.groupsByName.get(r.name).get(r).hasDuplicateNameToRemove && delete r.name;
        },
        Regex: {
          exit({
            node: r
          }, e) {
            const a = Math.max(e.highestOrphanBackref - e.numCapturesToLeft, 0);
            for (let s = 0; s < a; s++) {
              const l = _Ot();
              r.body.at(-1).body.push(l);
            }
          }
        },
        Subroutine({
          node: r
        }, e) {
          !r.isRecursive || r.ref === 0 || (r.ref = e.reffedNodesByReferencer.get(r).number);
        }
      }, i(FOt, "addParentProperties"), i(U6r, "areFlagsEqual"), i(G6r, "canParticipateWithNode"), i(OOt, "cloneCapturingGroup"), i(zOt, "createRecursion"), i(W6r, "getAllParents"), i(CPe, "getAndStoreJsGroupName"), i(BOt, "getCombinedFlagModsFromFlagNodes"), i(H6r, "getFlagModsFromFlags"), i(qOt, "getKids"), i(UOt, "getLeadingG"), i(GOt, "isAncestorOf"), i(V6r, "isAlwaysZeroLength"), i(Z6r, "isAlwaysNonZeroLength"), i(K6r, "isLoneGLookaround"), i(SPe, "isValidJsGroupName"), i(YS, "parseFragment"), i(EPe, "setNegate"), i(l$, "setParent"), i(hh, "setParentDeep"), i(X6r, "generate"), g5r = {
        "*": {
          enter({
            node: r
          }, e) {
            if (HOt(r)) {
              const a = e.getCurrentModI();
              e.pushModI(r.flags ? rge({
                ignoreCase: a
              }, r.flags).ignoreCase : a);
            }
          },
          exit({
            node: r
          }, e) {
            HOt(r) && e.popModI();
          }
        },
        Backreference(r, e) {
          e.setHasCasedChar();
        },
        Character({
          node: r
        }, e) {
          APe(jg(r.value)) && e.setHasCasedChar();
        },
        CharacterClassRange({
          node: r,
          skip: e
        }, a) {
          e(), WOt(r, {
            firstOnly: !0
          }).length && a.setHasCasedChar();
        },
        CharacterSet({
          node: r
        }, e) {
          r.kind === "property" && KOt.has(r.value) && e.setHasCasedChar();
        }
      }, b5r = {
        Alternative({
          body: r
        }, e, a) {
          return r.map(a).join("");
        },
        Assertion({
          kind: r,
          negate: e
        }) {
          if (r === "string_end") return "$";
          if (r === "string_start") return "^";
          if (r === "word_boundary") return e ? pc`\B` : pc`\b`;
          throw new Error(`Unexpected assertion kind "${r}"`);
        },
        Backreference({
          ref: r
        }, e) {
          if (typeof r != "number") throw new Error("Unexpected named backref in transformed AST");
          if (!e.useFlagMods && e.accuracy === "strict" && e.currentFlags.ignoreCase && !e.captureMap.get(r).ignoreCase) throw new Error("Use of case-insensitive backref to case-sensitive group requires target ES2025 or non-strict accuracy");
          return "\\" + r;
        },
        CapturingGroup(r, e, a) {
          const {
              body: s,
              name: l,
              number: u
            } = r,
            p = {
              ignoreCase: e.currentFlags.ignoreCase
            },
            m = e.originMap.get(r);
          return m && (p.hidden = !0, u > m.number && (p.transferTo = m.number)), e.captureMap.set(u, p), `(${l ? `?<${l}>` : ""}${s.map(a).join("|")})`;
        },
        Character({
          value: r
        }, e) {
          const a = jg(r),
            s = rq(r, {
              escDigit: e.lastNode.type === "Backreference",
              inCharClass: e.inCharClass,
              useFlagV: e.useFlagV
            });
          if (s !== a) return s;
          if (e.useAppliedIgnoreCase && e.currentFlags.ignoreCase && APe(a)) {
            const l = DOt(a);
            return e.inCharClass ? l.join("") : l.length > 1 ? `[${l.join("")}]` : l[0];
          }
          return a;
        },
        CharacterClass(r, e, a) {
          const {
            kind: s,
            negate: l,
            parent: u
          } = r;
          let {
            body: p
          } = r;
          if (s === "intersection" && !e.useFlagV) throw new Error("Use of character class intersection requires min target ES2024");
          JS.bugFlagVLiteralHyphenIsRange && e.useFlagV && p.some(VOt) && (p = [Yhe(45), ...p.filter(g => !VOt(g))]);
          const m = i(() => `[${l ? "^" : ""}${p.map(a).join(s === "intersection" ? "&&" : "")}]`, "genClass");
          if (!e.inCharClass) {
            if ((!e.useFlagV || JS.bugNestedClassIgnoresNegation) && !l) {
              const _ = p.filter(k => k.type === "CharacterClass" && k.kind === "union" && k.negate);
              if (_.length) {
                const k = Y4(),
                  x = k.body[0];
                return k.parent = u, x.parent = k, p = p.filter(C => !_.includes(C)), r.body = p, p.length ? (r.parent = x, x.body.push(r)) : k.body.pop(), _.forEach(C => {
                  const E = $P({
                    body: [C]
                  });
                  C.parent = E, E.parent = k, k.body.push(E);
                }), a(k);
              }
            }
            e.inCharClass = !0;
            const g = m();
            return e.inCharClass = !1, g;
          }
          const b = p[0];
          if (s === "union" && !l && b && ((!e.useFlagV || !e.verbose) && u.kind === "union" && !(JS.bugFlagVLiteralHyphenIsRange && e.useFlagV) || !e.verbose && u.kind === "intersection" && p.length === 1 && b.type !== "CharacterClassRange")) return p.map(a).join("");
          if (!e.useFlagV && u.type === "CharacterClass") throw new Error("Uses nested character class in a way that requires min target ES2024");
          return m();
        },
        CharacterClassRange(r, e) {
          const a = r.min.value,
            s = r.max.value,
            l = {
              escDigit: !1,
              inCharClass: !0,
              useFlagV: e.useFlagV
            },
            u = rq(a, l),
            p = rq(s, l),
            m = new Set();
          if (e.useAppliedIgnoreCase && e.currentFlags.ignoreCase) {
            const b = WOt(r);
            Y6r(b).forEach(_ => {
              m.add(Array.isArray(_) ? `${rq(_[0], l)}-${rq(_[1], l)}` : rq(_, l));
            });
          }
          return `${u}-${p}${[...m].join("")}`;
        },
        CharacterSet({
          kind: r,
          negate: e,
          value: a,
          key: s
        }, l) {
          if (r === "dot") return l.currentFlags.dotAll ? l.appliedGlobalFlags.dotAll || l.useFlagMods ? "." : "[^]" : pc`[^\n]`;
          if (r === "digit") return e ? pc`\D` : pc`\d`;
          if (r === "property") {
            if (l.useAppliedIgnoreCase && l.currentFlags.ignoreCase && KOt.has(a)) throw new Error(`Unicode property "${a}" can't be case-insensitive when other chars have specific case`);
            return `${e ? pc`\P` : pc`\p`}{${s ? `${s}=` : ""}${a}}`;
          }
          if (r === "word") return e ? pc`\W` : pc`\w`;
          throw new Error(`Unexpected character set kind "${r}"`);
        },
        Flags(r, e) {
          return (e.appliedGlobalFlags.ignoreCase ? "i" : "") + (r.dotAll ? "s" : "") + (r.sticky ? "y" : "");
        },
        Group({
          atomic: r,
          body: e,
          flags: a,
          parent: s
        }, l, u) {
          const p = l.currentFlags;
          a && (l.currentFlags = rge(p, a));
          const m = e.map(u).join("|"),
            b = !l.verbose && e.length === 1 && s.type !== "Quantifier" && !r && (!l.useFlagMods || !a) ? m : `(?${J6r(r, a, l.useFlagMods)}${m})`;
          return l.currentFlags = p, b;
        },
        LookaroundAssertion({
          body: r,
          kind: e,
          negate: a
        }, s, l) {
          return `(?${`${e === "lookahead" ? "" : "<"}${a ? "!" : "="}`}${r.map(l).join("|")})`;
        },
        Quantifier(r, e, a) {
          return a(r.body) + Q6r(r);
        },
        Subroutine({
          isRecursive: r,
          ref: e
        }, a) {
          if (!r) throw new Error("Unexpected non-recursive subroutine in transformed AST");
          const s = a.recursionLimit;
          return e === 0 ? `(?R=${s})` : pc`\g<${e}&R=${s}>`;
        }
      }, y5r = new Set(["$", "(", ")", "*", "+", ".", "?", "[", "\\", "]", "^", "{", "|", "}"]), w5r = new Set(["-", "\\", "]", "^", "["]), _5r = new Set(["(", ")", "-", "/", "[", "\\", "]", "^", "{", "|", "}", "!", "#", "$", "%", "&", "*", "+", ",", ".", ":", ";", "<", "=", ">", "?", "@", "`", "~"]), XOt = new Map([[9, pc`\t`], [10, pc`\n`], [11, pc`\v`], [12, pc`\f`], [13, pc`\r`], [8232, pc`\u2028`], [8233, pc`\u2029`], [65279, pc`\uFEFF`]]), v5r = /^\p{Cased}$/u, i(APe, "charHasCase"), i(WOt, "getCasesOutsideCharClassRange"), i(rq, "getCharEscape"), i(Y6r, "getCodePointRangesFromChars"), i(J6r, "getGroupPrefix"), i(Q6r, "getQuantifierStr"), i(HOt, "isAnyGroup"), i(e5r, "isDigitCharCode"), i(VOt, "isLiteralHyphen"), k5r = (cQ = class extends RegExp {
        constructor(r, e, a) {
          var s = (...u) => (super(...u), NY(this, $Pe), NY(this, iq, new Map()), NY(this, RP, null), NY(this, oQ), NY(this, aq, null), NY(this, sQ, null), Ye(this, "rawOptions", {}), this);
          const l = !!a?.lazyCompile;
          if (r instanceof RegExp) {
            if (a) throw new Error("Cannot provide options when copying a regexp");
            const u = r;
            s(u, e), IS(this, oQ, u.source), u instanceof cQ && (IS(this, iq, Z_(u, iq)), IS(this, aq, Z_(u, aq)), IS(this, sQ, Z_(u, sQ)), this.rawOptions = u.rawOptions);
          } else {
            const u = {
              hiddenCaptures: [],
              strategy: null,
              transfers: [],
              ...a
            };
            s(l ? "" : r, e), IS(this, oQ, r), IS(this, iq, n5r(u.hiddenCaptures, u.transfers)), IS(this, sQ, u.strategy), this.rawOptions = a ?? {};
          }
          l || IS(this, RP, this);
        }
        get source() {
          return Z_(this, oQ) || "(?:)";
        }
        exec(r) {
          if (!Z_(this, RP)) {
            const {
              lazyCompile: s,
              ...l
            } = this.rawOptions;
            IS(this, RP, new cQ(Z_(this, oQ), this.flags, l));
          }
          const e = this.global || this.sticky,
            a = this.lastIndex;
          if (Z_(this, sQ) === "clip_search" && e && a) {
            this.lastIndex = 0;
            const s = PJn(this, $Pe, YOt).call(this, r.slice(a));
            return s && (t5r(s, a, r, this.hasIndices), this.lastIndex += a), s;
          }
          return PJn(this, $Pe, YOt).call(this, r);
        }
      }, iq = new WeakMap(), RP = new WeakMap(), oQ = new WeakMap(), aq = new WeakMap(), sQ = new WeakMap(), $Pe = new WeakSet(), YOt = i(function (r) {
        Z_(this, RP).lastIndex = this.lastIndex;
        const e = T3i(cQ.prototype, this, "exec").call(Z_(this, RP), r);
        if (this.lastIndex = Z_(this, RP).lastIndex, !e || !Z_(this, iq).size) return e;
        const a = [...e];
        e.length = 1;
        let s;
        this.hasIndices && (s = [...e.indices], e.indices.length = 1);
        const l = [0];
        for (let u = 1; u < a.length; u++) {
          const {
            hidden: p,
            transferTo: m
          } = Z_(this, iq).get(u) ?? {};
          if (p ? l.push(null) : (l.push(e.length), e.push(a[u]), this.hasIndices && e.indices.push(s[u])), m && a[u] !== void 0) {
            const b = l[m];
            if (!b) throw new Error(`Invalid capture transfer to "${b}"`);
            if (e[b] = a[u], this.hasIndices && (e.indices[b] = s[u]), e.groups) {
              Z_(this, aq) || IS(this, aq, r5r(this.source));
              const g = Z_(this, aq).get(m);
              g && (e.groups[g] = a[u], this.hasIndices && (e.indices.groups[g] = s[u]));
            }
          }
        }
        return e;
      }, "#execCore"), i(cQ, "_EmulatedRegExp"), cQ), i(t5r, "adjustMatchDetailsForOffset"), i(n5r, "createCaptureMap"), i(r5r, "createNameMap"), i(i5r, "toRegExp"), i(a5r, "toRegExpDetails");
    }
  });
function x5r(r, e) {
  return i5r(r, {
    global: !0,
    hasIndices: !0,
    lazyCompileLength: 3e3,
    rules: {
      allowOrphanBackrefs: !0,
      asciiWordBoundaries: !0,
      captureGroup: !0,
      recursionLimit: 5,
      singleline: !0
    },
    ...e
  });
}
function C5r(r = {}) {
  const e = Object.assign({
    target: "auto",
    cache: new Map()
  }, r);
  return e.regexConstructor || (e.regexConstructor = a => x5r(a, {
    target: e.target
  })), {
    createScanner(a) {
      return new D4r(a, e);
    },
    createString(a) {
      return {
        content: a
      };
    }
  };
}
var V9i = Te({
    "engine-compile.mjs"() {
      F9i(), H9i(), i(x5r, "defaultJavaScriptRegexConstructor"), i(C5r, "createJavaScriptRegexEngine");
    }
  }),
  Z9i = Te({
    "index.mjs"() {
      V9i();
    }
  }),
  K9i = Te({
    "engine-javascript.mjs"() {
      Z9i();
    }
  });
function JOt() {
  return IPe || (IPe = N4r({
    themes: [pDt],
    langs: [],
    engine: C5r()
  })), IPe;
}
function QOt(r, e) {
  const a = o$(e);
  if (a === void 0 || r.getLoadedLanguages().includes(a)) return !0;
  const s = FMe(a);
  return s === void 0 ? (OMe(a), !1) : (r.loadLanguageSync(s), !0);
}
function S5r() {
  return typeof navigator > "u" ? !1 : navigator.scheduling?.isInputPending?.() === !0;
}
function E5r(r) {
  const e = globalThis;
  let a = !1,
    s,
    l;
  const u = i(() => {
      if (!a) {
        if (S5r()) {
          p();
          return;
        }
        r();
      }
    }, "attempt"),
    p = i(() => {
      e.requestIdleCallback ? s = e.requestIdleCallback(u, {
        timeout: I5r
      }) : l = setTimeout(u, 0);
    }, "arm");
  return p(), () => {
    a = !0, s !== void 0 && e.cancelIdleCallback?.(s), l !== void 0 && clearTimeout(l);
  };
}
function ezt(r, e) {
  const a = JOt();
  if (!QOt(a, e)) return xP(r);
  const s = q2r(a, r, e);
  return lQ.add(o$(e) ?? e), s;
}
function A5r(r) {
  const e = o$(r);
  return e === void 0 || lQ.has(e);
}
function T5r(r, e, a = E5r) {
  if (a === null) return NPe;
  const s = o$(e) ?? e;
  if (lQ.has(s)) return NPe;
  let l = oq.get(s);
  if (l === void 0) {
    const m = {
      holders: 0,
      cancelRun: NPe
    };
    oq.set(s, m), m.cancelRun = a(() => {
      oq.get(s) === m && oq.delete(s), lQ.has(s) || ezt(r, e);
    }), l = m;
  }
  const u = l;
  u.holders += 1;
  let p = !1;
  return () => {
    p || (p = !0, u.holders -= 1, !(u.holders > 0 || oq.get(s) !== u) && (oq.delete(s), u.cancelRun()));
  };
}
function $5r(r, e, a) {
  const s = JOt();
  if (!QOt(s, e)) return;
  const l = U2r(s, r, e, a);
  return lQ.add(o$(e) ?? e), l;
}
var IPe,
  lQ,
  oq,
  I5r,
  NPe,
  N5r = Te({
    "shiki-sync.ts"() {
      "use strict";

      D9i(), K9i(), VB(), bDt(), zMe(), IPe = null, i(JOt, "getHighlighter"), i(QOt, "registerLoadedGrammar"), lQ = new Set(), oq = new Map(), I5r = 2e3, i(S5r, "isInputPending"), i(E5r, "scheduleIdleWarmup"), i(ezt, "tokenizeStructuredSync"), i(A5r, "isSyncTokenizerWarm"), NPe = i(() => {}, "NOTHING_TO_RELEASE"), i(T5r, "warmSyncTokenizer"), i($5r, "tokenizeStructuredSyncWithState");
    }
  });
function R5r(r) {
  return r.split(/\r?\n/);
}
function M5r(r, e, a) {
  const s = r.nextLineIndex;
  let l = s,
    u = 0;
  for (; l < e;) {
    const p = r.lines[l]?.length ?? 0,
      m = l === s ? p : p + 1;
    if (l > s && u + m > a) break;
    u += m, l++;
  }
  return l;
}
function tzt(r, e) {
  return `${r}\0${e}`;
}