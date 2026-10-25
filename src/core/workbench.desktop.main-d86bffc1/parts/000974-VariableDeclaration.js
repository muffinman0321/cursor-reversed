var WUl,
  GUl,
  jUl,
  Ixs,
  VUl,
  qUl,
  nNi,
  zee,
  Mbt,
  e1e,
  xxs,
  zUl,
  Dbt,
  pQe,
  YUt,
  Pbt,
  XUt,
  iNi,
  Axs,
  TEn,
  s8,
  bk,
  VDe,
  Rxs,
  KUl,
  YUl,
  XUl,
  qDe,
  rNi,
  ZUl,
  QUl,
  JUl,
  e8l,
  Mxs,
  t8l,
  n8l,
  i8l,
  r8l,
  s8l,
  o8l,
  a8l,
  c8l,
  Dxs,
  l8l,
  u8l,
  aRf = W({
    "index.js"() {
      I(), IAf(), xAf(), FAf(), $Af(), dUl(), CUl(), WUl = Object.defineProperty, GUl = Object.getPrototypeOf, jUl = Reflect.get, Ixs = e => {
        throw TypeError(e);
      }, VUl = (e, t, n) => t in e ? WUl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, qUl = (e, t, n) => VUl(e, typeof t != "symbol" ? t + "" : t, n), nNi = (e, t, n) => t.has(e) || Ixs("Cannot " + n), zee = (e, t, n) => (nNi(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Mbt = (e, t, n) => t.has(e) ? Ixs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), e1e = (e, t, n, i) => (nNi(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), xxs = (e, t, n) => (nNi(e, t, "access private method"), n), zUl = (e, t, n) => jUl(GUl(e), n, t), s8 = String.fromCodePoint, bk = String.raw, VDe = {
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
      }, VDe.bugFlagVLiteralHyphenIsRange = VDe.unicodeSets ? (() => {
        try {
          new RegExp(bk`[\d\-a]`, "v");
        } catch {
          return !0;
        }
        return !1;
      })() : !1, VDe.bugNestedClassIgnoresNegation = VDe.unicodeSets && new RegExp("[[^a]]", "v").test("a"), Rxs = {
        ES2025: 2025,
        ES2024: 2024,
        ES2018: 2018
      }, KUl = {
        auto: "auto",
        ES2025: "ES2025",
        ES2024: "ES2024",
        ES2018: "ES2018"
      }, YUl = "[	-\r ]", XUl = new Set([s8(304), s8(305)]), qDe = bk`[\p{L}\p{M}\p{N}\p{Pc}]`, rNi = new Map(`C Other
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
XID_Start XIDS`.split(/\s/).map(e => [YLi(e), e])), ZUl = new Map([["s", s8(383)], [s8(383), "s"]]), QUl = new Map([[s8(223), s8(7838)], [s8(107), s8(8490)], [s8(229), s8(8491)], [s8(969), s8(8486)]]), JUl = new Map([dQe(453), dQe(456), dQe(459), dQe(498), ...kxs(8072, 8079), ...kxs(8088, 8095), ...kxs(8104, 8111), dQe(8124), dQe(8140), dQe(8188)]), e8l = new Map([["alnum", bk`[\p{Alpha}\p{Nd}]`], ["alpha", bk`\p{Alpha}`], ["ascii", bk`\p{ASCII}`], ["blank", bk`[\p{Zs}\t]`], ["cntrl", bk`\p{Cc}`], ["digit", bk`\p{Nd}`], ["graph", bk`[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]`], ["lower", bk`\p{Lower}`], ["print", bk`[[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]\p{Zs}]`], ["punct", bk`[\p{P}\p{S}]`], ["space", bk`\p{space}`], ["upper", bk`\p{Upper}`], ["word", bk`[\p{Alpha}\p{M}\p{Nd}\p{Pc}]`], ["xdigit", bk`\p{AHex}`]]), Mxs = new Set(["Lower", "Lowercase", "Upper", "Uppercase", "Ll", "Lowercase_Letter", "Lt", "Titlecase_Letter", "Lu", "Uppercase_Letter"]), t8l = {
        AbsenceFunction({
          node: e,
          parent: t,
          replaceWith: n
        }) {
          const {
            body: i,
            kind: r
          } = e;
          if (r === "repeater") {
            const s = J0e();
            s.body[0].body.push(Rbt({
              negate: !0,
              body: i
            }), qUt("Any"));
            const o = J0e();
            o.body[0].body.push(mUl("greedy", 0, 1 / 0, s)), n(V6(o, t), {
              traverse: !0
            });
          } else throw new Error('Unsupported absence function "(?~|"');
        },
        Alternative: {
          enter({
            node: e,
            parent: t,
            key: n
          }, {
            flagDirectivesByAlt: i
          }) {
            const r = e.body.filter(s => s.kind === "flags");
            for (let s = n + 1; s < t.body.length; s++) {
              const o = t.body[s];
              CEn(i, o, []).push(...r);
            }
          },
          exit({
            node: e
          }, {
            flagDirectivesByAlt: t
          }) {
            if (t.get(e)?.length) {
              const n = NUl(t.get(e));
              if (n) {
                const i = J0e({
                  flags: n
                });
                i.body[0].body = e.body, e.body = [V6(i, e)];
              }
            }
          }
        },
        Assertion({
          node: e,
          parent: t,
          key: n,
          container: i,
          root: r,
          remove: s,
          replaceWith: o
        }, a) {
          const {
              kind: c,
              negate: l
            } = e,
            {
              asciiWordBoundaries: u,
              avoidSubclass: h,
              supportedGNodes: p,
              wordIsAscii: g
            } = a;
          if (c === "text_segment_boundary") throw new Error(`Unsupported text segment boundary "\\${l ? "Y" : "y"}"`);
          if (c === "line_end") o(V6(Rbt({
            body: [Abt({
              body: [mxs("string_end")]
            }), Abt({
              body: [zLi(10)]
            })]
          }), t));else if (c === "line_start") o(V6(I4e(bk`(?<=\A|\n(?!\z))`, {
            skipLookbehindValidation: !0
          }), t));else if (c === "search_start") {
            if (p.has(e)) r.flags.sticky = !0, s();else {
              const f = i[n - 1];
              if (f && YAf(f)) o(V6(Rbt({
                negate: !0
              }), t));else {
                if (h) throw new Error(bk`Uses "\G" in a way that requires a subclass`);
                o(hQe(mxs("string_start"), t)), a.strategy = "clip_search";
              }
            }
          } else if (!(c === "string_end" || c === "string_start")) if (c === "string_end_newline") o(V6(I4e(bk`(?=\n?\z)`), t));else if (c === "word_boundary") {
            if (!g && !u) {
              const f = `(?:(?<=${qDe})(?!${qDe})|(?<!${qDe})(?=${qDe}))`,
                v = `(?:(?<=${qDe})(?=${qDe})|(?<!${qDe})(?!${qDe}))`;
              o(V6(I4e(l ? v : f), t));
            }
          } else throw new Error(`Unexpected assertion kind "${c}"`);
        },
        Backreference({
          node: e
        }, {
          jsGroupNameMap: t
        }) {
          let {
            ref: n
          } = e;
          typeof n == "string" && !Cxs(n) && (n = wxs(n, t), e.ref = n);
        },
        CapturingGroup({
          node: e
        }, {
          jsGroupNameMap: t,
          subroutineRefMap: n
        }) {
          let {
            name: i
          } = e;
          i && !Cxs(i) && (i = wxs(i, t), e.name = i), n.set(e.number, e), i && n.set(i, e);
        },
        CharacterClassRange({
          node: e,
          parent: t,
          replaceWith: n
        }) {
          if (t.kind === "intersection") {
            const i = KLi({
              body: [e]
            });
            n(V6(i, t), {
              traverse: !0
            });
          }
        },
        CharacterSet({
          node: e,
          parent: t,
          replaceWith: n
        }, {
          accuracy: i,
          minTargetEs2024: r,
          digitIsAscii: s,
          spaceIsAscii: o,
          wordIsAscii: a
        }) {
          const {
            kind: c,
            negate: l,
            value: u
          } = e;
          if (s && (c === "digit" || u === "digit")) {
            n(hQe(fxs("digit", {
              negate: l
            }), t));
            return;
          }
          if (o && (c === "space" || u === "space")) {
            n(V6(Txs(I4e(YUl), l), t));
            return;
          }
          if (a && (c === "word" || u === "word")) {
            n(hQe(fxs("word", {
              negate: l
            }), t));
            return;
          }
          if (c === "any") n(hQe(qUt("Any"), t));else if (c === "digit") n(hQe(qUt("Nd", {
            negate: l
          }), t));else if (c !== "dot") if (c === "text_segment") {
            if (i === "strict") throw new Error(bk`Use of "\X" requires non-strict accuracy`);
            const h = "\\p{Emoji}(?:\\p{EMod}|\\uFE0F\\u20E3?|[\\x{E0020}-\\x{E007E}]+\\x{E007F})?",
              p = bk`\p{RI}{2}|${h}(?:\u200D${h})*`;
            n(V6(I4e(bk`(?>\r\n|${r ? bk`\p{RGI_Emoji}` : p}|\P{M}\p{M}*)`, {
              skipPropertyNameValidation: !0
            }), t));
          } else if (c === "hex") n(hQe(qUt("AHex", {
            negate: l
          }), t));else if (c === "newline") n(V6(I4e(l ? `[^
]` : `(?>\r
?|[
\v\f\x85\u2028\u2029])`), t));else if (c === "posix") {
            if (!r && (u === "graph" || u === "print")) {
              if (i === "strict") throw new Error(`POSIX class "${u}" requires min target ES2024 or non-strict accuracy`);
              let h = {
                graph: "!-~",
                print: " -~"
              }[u];
              l && (h = `\0-${s8(h.codePointAt(0) - 1)}${s8(h.codePointAt(2) + 1)}-\u{10FFFF}`), n(V6(I4e(`[${h}]`), t));
            } else n(V6(Txs(I4e(e8l.get(u)), l), t));
          } else if (c === "property") rNi.has(YLi(u)) || (e.key = "sc");else if (c === "space") n(hQe(qUt("space", {
            negate: l
          }), t));else if (c === "word") n(V6(Txs(I4e(qDe), l), t));else throw new Error(`Unexpected character set kind "${c}"`);
        },
        Directive({
          node: e,
          parent: t,
          root: n,
          remove: i,
          replaceWith: r,
          removeAllPrevSiblings: s,
          removeAllNextSiblings: o
        }) {
          const {
            kind: a,
            flags: c
          } = e;
          if (a === "flags") {
            if (!c.enable && !c.disable) i();else {
              const l = J0e({
                flags: c
              });
              l.body[0].body = o(), r(V6(l, t), {
                traverse: !0
              });
            }
          } else if (a === "keep") {
            const l = n.body[0],
              h = n.body.length === 1 && lUl(l, {
                type: "Group"
              }) && l.body[0].body.length === 1 ? l.body[0] : n;
            if (t.parent !== h || h.body.length > 1) throw new Error(bk`Uses "\K" in a way that's unsupported`);
            const p = Rbt({
              behind: !0
            });
            p.body[0].body = s(), r(V6(p, t));
          } else throw new Error(`Unexpected directive kind "${a}"`);
        },
        Flags({
          node: e,
          parent: t
        }) {
          if (e.posixIsAscii) throw new Error('Unsupported flag "P"');
          if (e.textSegmentMode === "word") throw new Error('Unsupported flag "y{w}"');
          ["digitIsAscii", "extended", "posixIsAscii", "spaceIsAscii", "wordIsAscii", "textSegmentMode"].forEach(n => delete e[n]), Object.assign(e, {
            global: !1,
            hasIndices: !1,
            multiline: !1,
            sticky: e.sticky ?? !1
          }), t.options = {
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
            enable: t,
            disable: n
          } = e.flags;
          t?.extended && delete t.extended, n?.extended && delete n.extended, t?.dotAll && n?.dotAll && delete t.dotAll, t?.ignoreCase && n?.ignoreCase && delete t.ignoreCase, t && !Object.keys(t).length && delete e.flags.enable, n && !Object.keys(n).length && delete e.flags.disable, !e.flags.enable && !e.flags.disable && delete e.flags;
        },
        LookaroundAssertion({
          node: e
        }, t) {
          const {
            kind: n
          } = e;
          n === "lookbehind" && (t.passedLookbehind = !0);
        },
        NamedCallout({
          node: e,
          parent: t,
          replaceWith: n
        }) {
          const {
            kind: i
          } = e;
          if (i === "fail") n(V6(Rbt({
            negate: !0
          }), t));else throw new Error(`Unsupported named callout "(*${i.toUpperCase()}"`);
        },
        Quantifier({
          node: e
        }) {
          if (e.body.type === "Quantifier") {
            const t = J0e();
            t.body[0].body.push(e.body), e.body = V6(t, e);
          }
        },
        Regex: {
          enter({
            node: e
          }, {
            supportedGNodes: t
          }) {
            const n = [];
            let i = !1,
              r = !1;
            for (const s of e.body) if (s.body.length === 1 && s.body[0].kind === "search_start") s.body.pop();else {
              const o = FUl(s.body);
              o ? (i = !0, Array.isArray(o) ? n.push(...o) : n.push(o)) : r = !0;
            }
            i && !r && n.forEach(s => t.add(s));
          },
          exit(e, {
            accuracy: t,
            passedLookbehind: n,
            strategy: i
          }) {
            if (t === "strict" && n && i) throw new Error(bk`Uses "\G" in a way that requires non-strict accuracy`);
          }
        },
        Subroutine({
          node: e
        }, {
          jsGroupNameMap: t
        }) {
          let {
            ref: n
          } = e;
          typeof n == "string" && !Cxs(n) && (n = wxs(n, t), e.ref = n);
        }
      }, n8l = {
        Backreference({
          node: e
        }, {
          multiplexCapturesToLeftByRef: t,
          reffedNodesByReferencer: n
        }) {
          const {
            orphan: i,
            ref: r
          } = e;
          i || n.set(e, [...t.get(r).map(({
            node: s
          }) => s)]);
        },
        CapturingGroup: {
          enter({
            node: e,
            parent: t,
            replaceWith: n,
            skip: i
          }, {
            groupOriginByCopy: r,
            groupsByName: s,
            multiplexCapturesToLeftByRef: o,
            openRefs: a,
            reffedNodesByReferencer: c
          }) {
            const l = r.get(e);
            if (l && a.has(e.number)) {
              const h = hQe(LUl(e.number), t);
              c.set(h, a.get(e.number)), n(h);
              return;
            }
            a.set(e.number, e), o.set(e.number, []), e.name && CEn(o, e.name, []);
            const u = o.get(e.name ?? e.number);
            for (let h = 0; h < u.length; h++) {
              const p = u[h];
              if (l === p.node || l && l === p.origin || e === p.origin) {
                u.splice(h, 1);
                break;
              }
            }
            if (o.get(e.number).push({
              node: e,
              origin: l
            }), e.name && o.get(e.name).push({
              node: e,
              origin: l
            }), e.name) {
              const h = CEn(s, e.name, new Map());
              let p = !1;
              if (l) p = !0;else for (const g of h.values()) if (!g.hasDuplicateNameToRemove) {
                p = !0;
                break;
              }
              s.get(e.name).set(e, {
                node: e,
                hasDuplicateNameToRemove: p
              });
            }
          },
          exit({
            node: e
          }, {
            openRefs: t
          }) {
            t.delete(e.number);
          }
        },
        Group: {
          enter({
            node: e
          }, t) {
            t.prevFlags = t.currentFlags, e.flags && (t.currentFlags = tNi(t.currentFlags, e.flags));
          },
          exit(e, t) {
            t.currentFlags = t.prevFlags;
          }
        },
        Subroutine({
          node: e,
          parent: t,
          replaceWith: n
        }, i) {
          const {
            isRecursive: r,
            ref: s
          } = e;
          if (r) {
            let u = t;
            for (; (u = u.parent) && !(u.type === "CapturingGroup" && (u.name === s || u.number === s)););
            i.reffedNodesByReferencer.set(e, u);
            return;
          }
          const o = i.subroutineRefMap.get(s),
            a = s === 0,
            c = a ? LUl(0) : PUl(o, i.groupOriginByCopy, null);
          let l = c;
          if (!a) {
            const u = NUl(qAf(o, p => p.type === "Group" && !!p.flags)),
              h = u ? tNi(i.globalFlags, u) : i.globalFlags;
            jAf(h, i.currentFlags) || (l = J0e({
              flags: zAf(h)
            }), l.body[0].body.push(c));
          }
          n(V6(l, t), {
            traverse: !a
          });
        }
      }, i8l = {
        Backreference({
          node: e,
          parent: t,
          replaceWith: n
        }, i) {
          if (e.orphan) {
            i.highestOrphanBackref = Math.max(i.highestOrphanBackref, e.ref);
            return;
          }
          const s = i.reffedNodesByReferencer.get(e).filter(o => VAf(o, e));
          if (!s.length) n(V6(Rbt({
            negate: !0
          }), t));else if (s.length > 1) {
            const o = J0e({
              atomic: !0,
              body: s.reverse().map(a => Abt({
                body: [gxs(a.number)]
              }))
            });
            n(V6(o, t));
          } else e.ref = s[0].number;
        },
        CapturingGroup({
          node: e
        }, t) {
          e.number = ++t.numCapturesToLeft, e.name && t.groupsByName.get(e.name).get(e).hasDuplicateNameToRemove && delete e.name;
        },
        Regex: {
          exit({
            node: e
          }, t) {
            const n = Math.max(t.highestOrphanBackref - t.numCapturesToLeft, 0);
            for (let i = 0; i < n; i++) {
              const r = pUl();
              e.body.at(-1).body.push(r);
            }
          }
        },
        Subroutine({
          node: e
        }, t) {
          !e.isRecursive || e.ref === 0 || (e.ref = t.reffedNodesByReferencer.get(e).number);
        }
      }, r8l = {
        "*": {
          enter({
            node: e
          }, t) {
            if ($Ul(e)) {
              const n = t.getCurrentModI();
              t.pushModI(e.flags ? tNi({
                ignoreCase: n
              }, e.flags).ignoreCase : n);
            }
          },
          exit({
            node: e
          }, t) {
            $Ul(e) && t.popModI();
          }
        },
        Backreference(e, t) {
          t.setHasCasedChar();
        },
        Character({
          node: e
        }, t) {
          Exs(s8(e.value)) && t.setHasCasedChar();
        },
        CharacterClassRange({
          node: e,
          skip: t
        }, n) {
          t(), UUl(e, {
            firstOnly: !0
          }).length && n.setHasCasedChar();
        },
        CharacterSet({
          node: e
        }, t) {
          e.kind === "property" && Mxs.has(e.value) && t.setHasCasedChar();
        }
      }, s8l = {
        Alternative({
          body: e
        }, t, n) {
          return e.map(n).join("");
        },
        Assertion({
          kind: e,
          negate: t
        }) {
          if (e === "string_end") return "$";
          if (e === "string_start") return "^";
          if (e === "word_boundary") return t ? bk`\B` : bk`\b`;
          throw new Error(`Unexpected assertion kind "${e}"`);
        },
        Backreference({
          ref: e
        }, t) {
          if (typeof e != "number") throw new Error("Unexpected named backref in transformed AST");
          if (!t.useFlagMods && t.accuracy === "strict" && t.currentFlags.ignoreCase && !t.captureMap.get(e).ignoreCase) throw new Error("Use of case-insensitive backref to case-sensitive group requires target ES2025 or non-strict accuracy");
          return "\\" + e;
        },
        CapturingGroup(e, t, n) {
          const {
              body: i,
              name: r,
              number: s
            } = e,
            o = {
              ignoreCase: t.currentFlags.ignoreCase
            },
            a = t.originMap.get(e);
          return a && (o.hidden = !0, s > a.number && (o.transferTo = a.number)), t.captureMap.set(s, o), `(${r ? `?<${r}>` : ""}${i.map(n).join("|")})`;
        },
        Character({
          value: e
        }, t) {
          const n = s8(e),
            i = KUt(e, {
              escDigit: t.lastNode.type === "Backreference",
              inCharClass: t.inCharClass,
              useFlagV: t.useFlagV
            });
          if (i !== n) return i;
          if (t.useAppliedIgnoreCase && t.currentFlags.ignoreCase && Exs(n)) {
            const r = MUl(n);
            return t.inCharClass ? r.join("") : r.length > 1 ? `[${r.join("")}]` : r[0];
          }
          return n;
        },
        CharacterClass(e, t, n) {
          const {
            kind: i,
            negate: r,
            parent: s
          } = e;
          let {
            body: o
          } = e;
          if (i === "intersection" && !t.useFlagV) throw new Error("Use of character class intersection requires min target ES2024");
          VDe.bugFlagVLiteralHyphenIsRange && t.useFlagV && o.some(HUl) && (o = [zLi(45), ...o.filter(l => !HUl(l))]);
          const a = () => `[${r ? "^" : ""}${o.map(n).join(i === "intersection" ? "&&" : "")}]`;
          if (!t.inCharClass) {
            if ((!t.useFlagV || VDe.bugNestedClassIgnoresNegation) && !r) {
              const u = o.filter(h => h.type === "CharacterClass" && h.kind === "union" && h.negate);
              if (u.length) {
                const h = J0e(),
                  p = h.body[0];
                return h.parent = s, p.parent = h, o = o.filter(g => !u.includes(g)), e.body = o, o.length ? (e.parent = p, p.body.push(e)) : h.body.pop(), u.forEach(g => {
                  const f = Abt({
                    body: [g]
                  });
                  g.parent = f, f.parent = h, h.body.push(f);
                }), n(h);
              }
            }
            t.inCharClass = !0;
            const l = a();
            return t.inCharClass = !1, l;
          }
          const c = o[0];
          if (i === "union" && !r && c && ((!t.useFlagV || !t.verbose) && s.kind === "union" && !(VDe.bugFlagVLiteralHyphenIsRange && t.useFlagV) || !t.verbose && s.kind === "intersection" && o.length === 1 && c.type !== "CharacterClassRange")) return o.map(n).join("");
          if (!t.useFlagV && s.type === "CharacterClass") throw new Error("Uses nested character class in a way that requires min target ES2024");
          return a();
        },
        CharacterClassRange(e, t) {
          const n = e.min.value,
            i = e.max.value,
            r = {
              escDigit: !1,
              inCharClass: !0,
              useFlagV: t.useFlagV
            },
            s = KUt(n, r),
            o = KUt(i, r),
            a = new Set();
          if (t.useAppliedIgnoreCase && t.currentFlags.ignoreCase) {
            const c = UUl(e);
            QAf(c).forEach(u => {
              a.add(Array.isArray(u) ? `${KUt(u[0], r)}-${KUt(u[1], r)}` : KUt(u, r));
            });
          }
          return `${s}-${o}${[...a].join("")}`;
        },
        CharacterSet({
          kind: e,
          negate: t,
          value: n,
          key: i
        }, r) {
          if (e === "dot") return r.currentFlags.dotAll ? r.appliedGlobalFlags.dotAll || r.useFlagMods ? "." : "[^]" : bk`[^\n]`;
          if (e === "digit") return t ? bk`\D` : bk`\d`;
          if (e === "property") {
            if (r.useAppliedIgnoreCase && r.currentFlags.ignoreCase && Mxs.has(n)) throw new Error(`Unicode property "${n}" can't be case-insensitive when other chars have specific case`);
            return `${t ? bk`\P` : bk`\p`}{${i ? `${i}=` : ""}${n}}`;
          }
          if (e === "word") return t ? bk`\W` : bk`\w`;
          throw new Error(`Unexpected character set kind "${e}"`);
        },
        Flags(e, t) {
          return (t.appliedGlobalFlags.ignoreCase ? "i" : "") + (e.dotAll ? "s" : "") + (e.sticky ? "y" : "");
        },
        Group({
          atomic: e,
          body: t,
          flags: n,
          parent: i
        }, r, s) {
          const o = r.currentFlags;
          n && (r.currentFlags = tNi(o, n));
          const a = t.map(s).join("|"),
            c = !r.verbose && t.length === 1 && i.type !== "Quantifier" && !e && (!r.useFlagMods || !n) ? a : `(?${JAf(e, n, r.useFlagMods)}${a})`;
          return r.currentFlags = o, c;
        },
        LookaroundAssertion({
          body: e,
          kind: t,
          negate: n
        }, i, r) {
          return `(?${`${t === "lookahead" ? "" : "<"}${n ? "!" : "="}`}${e.map(r).join("|")})`;
        },
        Quantifier(e, t, n) {
          return n(e.body) + eRf(e);
        },
        Subroutine({
          isRecursive: e,
          ref: t
        }, n) {
          if (!e) throw new Error("Unexpected non-recursive subroutine in transformed AST");
          const i = n.recursionLimit;
          return t === 0 ? `(?R=${i})` : bk`\g<${t}&R=${i}>`;
        }
      }, o8l = new Set(["$", "(", ")", "*", "+", ".", "?", "[", "\\", "]", "^", "{", "|", "}"]), a8l = new Set(["-", "\\", "]", "^", "["]), c8l = new Set(["(", ")", "-", "/", "[", "\\", "]", "^", "{", "|", "}", "!", "#", "$", "%", "&", "*", "+", ",", ".", ":", ";", "<", "=", ">", "?", "@", "`", "~"]), Dxs = new Map([[9, bk`\t`], [10, bk`\n`], [11, bk`\v`], [12, bk`\f`], [13, bk`\r`], [8232, bk`\u2028`], [8233, bk`\u2029`], [65279, bk`\uFEFF`]]), l8l = /^\p{Cased}$/u, u8l = (TEn = class extends RegExp {
        constructor(e, t, n) {
          var i = (...s) => (super(...s), Mbt(this, iNi), Mbt(this, Dbt, new Map()), Mbt(this, pQe, null), Mbt(this, YUt), Mbt(this, Pbt, null), Mbt(this, XUt, null), qUl(this, "rawOptions", {}), this);
          const r = !!n?.lazyCompile;
          if (e instanceof RegExp) {
            if (n) throw new Error("Cannot provide options when copying a regexp");
            const s = e;
            i(s, t), e1e(this, YUt, s.source), s instanceof TEn && (e1e(this, Dbt, zee(s, Dbt)), e1e(this, Pbt, zee(s, Pbt)), e1e(this, XUt, zee(s, XUt)), this.rawOptions = s.rawOptions);
          } else {
            const s = {
              hiddenCaptures: [],
              strategy: null,
              transfers: [],
              ...n
            };
            i(r ? "" : e, t), e1e(this, YUt, e), e1e(this, Dbt, iRf(s.hiddenCaptures, s.transfers)), e1e(this, XUt, s.strategy), this.rawOptions = n ?? {};
          }
          r || e1e(this, pQe, this);
        }
        get source() {
          return zee(this, YUt) || "(?:)";
        }
        exec(e) {
          if (!zee(this, pQe)) {
            const {
              lazyCompile: i,
              ...r
            } = this.rawOptions;
            e1e(this, pQe, new TEn(zee(this, YUt), this.flags, r));
          }
          const t = this.global || this.sticky,
            n = this.lastIndex;
          if (zee(this, XUt) === "clip_search" && t && n) {
            this.lastIndex = 0;
            const i = xxs(this, iNi, Axs).call(this, e.slice(n));
            return i && (nRf(i, n, e, this.hasIndices), this.lastIndex += n), i;
          }
          return xxs(this, iNi, Axs).call(this, e);
        }
      }, Dbt = new WeakMap(), pQe = new WeakMap(), YUt = new WeakMap(), Pbt = new WeakMap(), XUt = new WeakMap(), iNi = new WeakSet(), Axs = function (e) {
        zee(this, pQe).lastIndex = this.lastIndex;
        const t = zUl(TEn.prototype, this, "exec").call(zee(this, pQe), e);
        if (this.lastIndex = zee(this, pQe).lastIndex, !t || !zee(this, Dbt).size) return t;
        const n = [...t];
        t.length = 1;
        let i;
        this.hasIndices && (i = [...t.indices], t.indices.length = 1);
        const r = [0];
        for (let s = 1; s < n.length; s++) {
          const {
            hidden: o,
            transferTo: a
          } = zee(this, Dbt).get(s) ?? {};
          if (o ? r.push(null) : (r.push(t.length), t.push(n[s]), this.hasIndices && t.indices.push(i[s])), a && n[s] !== void 0) {
            const c = r[a];
            if (!c) throw new Error(`Invalid capture transfer to "${c}"`);
            if (t[c] = n[s], this.hasIndices && (t.indices[c] = i[s]), t.groups) {
              zee(this, Pbt) || e1e(this, Pbt, rRf(this.source));
              const l = zee(this, Pbt).get(a);
              l && (t.groups[l] = n[s], this.hasIndices && (t.indices.groups[l] = i[s]));
            }
          }
        }
        return t;
      }, TEn);
    }
  });
function cRf(e, t) {
  return sRf(e, {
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
    ...t
  });
}
function lRf(e = {}) {
  const t = Object.assign({
    target: "auto",
    cache: new Map()
  }, e);
  return t.regexConstructor || (t.regexConstructor = n => cRf(n, {
    target: t.target
  })), {
    createScanner(n) {
      return new eUl(n, t);
    },
    createString(n) {
      return {
        content: n
      };
    }
  };
}
var uRf = W({
  "engine-compile.js"() {
    I(), Fxf(), aRf();
  }
});
function d8l() {
  return sNi || (sNi = Nxf({
    themes: [bIs],
    langs: [],
    engine: lRf()
  })), sNi;
}
function h8l(e, t) {
  const n = aQe(t);
  if (n === void 0 || e.getLoadedLanguages().includes(n)) return !0;
  const i = OIs(n);
  return i === void 0 ? (FIs(n), !1) : (e.loadLanguageSync(i), !0);
}
function dRf() {
  return typeof navigator > "u" ? !1 : navigator.scheduling?.isInputPending?.() === !0;
}
function hRf(e) {
  const t = globalThis;
  let n = !1,
    i,
    r;
  const s = () => {
      if (!n) {
        if (dRf()) {
          o();
          return;
        }
        e();
      }
    },
    o = () => {
      t.requestIdleCallback ? i = t.requestIdleCallback(s, {
        timeout: m8l
      }) : r = setTimeout(s, 0);
    };
  return o(), () => {
    n = !0, i !== void 0 && t.cancelIdleCallback?.(i), r !== void 0 && clearTimeout(r);
  };
}
function p8l(e, t) {
  const n = d8l();
  if (!h8l(n, t)) return wbt(e);
  const i = ITf(n, e, t);
  return ZUt.add(aQe(t) ?? t), i;
}
function pRf(e) {
  const t = aQe(e);
  return t === void 0 || ZUt.has(t);
}
function mRf(e, t, n = hRf) {
  if (n === null) return oNi;
  const i = aQe(t) ?? t;
  if (ZUt.has(i)) return oNi;
  let r = Lbt.get(i);
  if (r === void 0) {
    const a = {
      holders: 0,
      cancelRun: oNi
    };
    Lbt.set(i, a), a.cancelRun = n(() => {
      Lbt.get(i) === a && Lbt.delete(i), ZUt.has(i) || p8l(e, t);
    }), r = a;
  }
  const s = r;
  s.holders += 1;
  let o = !1;
  return () => {
    o || (o = !0, s.holders -= 1, !(s.holders > 0 || Lbt.get(i) !== s) && (Lbt.delete(i), s.cancelRun()));
  };
}
function gRf(e, t, n) {
  const i = d8l();
  if (!h8l(i, t)) return;
  const r = xTf(i, e, t, n);
  return ZUt.add(aQe(t) ?? t), r;
}
var sNi,
  ZUt,
  Lbt,
  m8l,
  oNi,
  g8l = W({
    "shiki-sync.js"() {
      "use strict";

      I(), Cbt(), SIs(), vLi(), Oxf(), uRf(), t3l(), sNi = null, ZUt = new Set(), Lbt = new Map(), m8l = 2e3, oNi = () => {};
    }
  });
function fRf(e) {
  return e.split(/\r?\n/);
}
function vRf(e, t, n) {
  const i = e.nextLineIndex;
  let r = i,
    s = 0;
  for (; r < t;) {
    const o = e.lines[r]?.length ?? 0,
      a = r === i ? o : o + 1;
    if (r > i && s + a > n) break;
    s += a, r++;
  }
  return r;
}
function f8l(e, t) {
  return `${e}\0${t}`;
}
var v8l,
  _8l,
  EEn,
  b8l,
  y8l,
  _Rf = W({
    "shiki-incremental-tokenizer.js"() {
      "use strict";

      I(), SIs(), g8l(), v8l = Object.defineProperty, _8l = (e, t, n) => t in e ? v8l(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, EEn = (e, t, n) => _8l(e, typeof t != "symbol" ? t + "" : t, n), b8l = 8, y8l = class {
        constructor(e) {
          EEn(this, "cache", new Map()), EEn(this, "maxCachedTexts"), EEn(this, "tokenizeChunk"), EEn(this, "latest"), this.maxCachedTexts = Math.max(1, e?.maxCachedTexts ?? b8l), this.tokenizeChunk = e?.tokenizeChunk ?? gRf;
        }
        tokenizeLines(e, t, n, i) {
          const r = new Map();
          if (n.length === 0) return r;
          const s = this.getState(e, t);
          let o = 0;
          for (const a of n) a > o && (o = a);
          this.advanceTo(e, s, o, i?.budgetChars);
          for (const a of n) {
            const c = a - 1;
            if (c < 0) continue;
            const l = s.tokensByLine[c];
            r.set(a, l ?? [{
              content: s.lines[c] ?? "",
              col: 0
            }]);
          }
          return r;
        }
        advanceTo(e, t, n, i) {
          const r = Math.min(n, t.lines.length);
          let s = i ?? Number.POSITIVE_INFINITY,
            o = !1;
          for (; t.nextLineIndex < r && s > 0;) {
            const a = vRf(t, r, Math.min(s, rLi)),
              c = t.lines.slice(t.nextLineIndex, a).join(`
`);
            if (o && c.length > s) return;
            const l = this.tokenizeChunk(c, e, t.grammarState);
            if (l === void 0) return;
            s -= c.length, o = !0;
            const {
              tokens: u,
              grammarState: h
            } = l;
            for (let p = 0; p < u.length; p++) t.tokensByLine[t.nextLineIndex + p] = u[p];
            if (h !== void 0 && (t.grammarState = h), u.length === 0) break;
            t.nextLineIndex += u.length;
          }
        }
        tokenizedLineCount(e, t) {
          const n = this.latestState(e, t);
          return n !== void 0 ? n.nextLineIndex : this.cache.get(f8l(e, t))?.nextLineIndex ?? 0;
        }
        latestState(e, t) {
          const n = this.latest;
          return n !== void 0 && n.text === t && n.language === e ? n.state : void 0;
        }
        getState(e, t) {
          const n = this.latestState(e, t);
          if (n !== void 0) return n;
          const i = f8l(e, t),
            r = this.cache.get(i);
          if (r) return this.cache.delete(i), this.cache.set(i, r), this.latest = {
            language: e,
            text: t,
            state: r
          }, r;
          const s = fRf(t),
            o = {
              lines: s,
              tokensByLine: new Array(s.length),
              grammarState: void 0,
              nextLineIndex: 0
            };
          for (this.cache.set(i, o), this.latest = {
            language: e,
            text: t,
            state: o
          }; this.cache.size > this.maxCachedTexts;) {
            const a = this.cache.keys().next().value;
            if (a === void 0) break;
            this.cache.delete(a);
          }
          return o;
        }
      };
    }
  });
function S8l(e, t) {
  return `${bIs.name}\0${aQe(t) ?? t}\0${e}`;
}
function bRf(e, t) {
  const n = S8l(e, t),
    i = zDe.get(n);
  if (i !== void 0) return zDe.delete(n), zDe.set(n, i), i.tokens;
}