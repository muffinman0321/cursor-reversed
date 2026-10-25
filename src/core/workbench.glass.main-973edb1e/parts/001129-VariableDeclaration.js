var dHh,
  hHh,
  pHh,
  m_a,
  mHh,
  fHh,
  jFr,
  Lhe,
  e$t,
  S5e,
  f_a,
  gHh,
  t$t,
  Akt,
  tkn,
  n$t,
  nkn,
  $Fr,
  g_a,
  cfi,
  Wz,
  sC,
  MWe,
  v_a,
  vHh,
  _Hh,
  bHh,
  DWe,
  HFr,
  yHh,
  SHh,
  kHh,
  wHh,
  __a,
  CHh,
  THh,
  EHh,
  IHh,
  xHh,
  AHh,
  RHh,
  PHh,
  b_a,
  MHh,
  DHh,
  e$1 = L({
    "index.js"() {
      E(), yj1(), Sj1(), Rj1(), Dj1(), N$h(), V$h(), dHh = Object.defineProperty, hHh = Object.getPrototypeOf, pHh = Reflect.get, m_a = t => {
        throw TypeError(t);
      }, mHh = (t, e, n) => e in t ? dHh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, fHh = (t, e, n) => mHh(t, typeof e != "symbol" ? e + "" : e, n), jFr = (t, e, n) => e.has(t) || m_a("Cannot " + n), Lhe = (t, e, n) => (jFr(t, e, "read from private field"), n ? n.call(t) : e.get(t)), e$t = (t, e, n) => e.has(t) ? m_a("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, n), S5e = (t, e, n, i) => (jFr(t, e, "write to private field"), i ? i.call(t, n) : e.set(t, n), n), f_a = (t, e, n) => (jFr(t, e, "access private method"), n), gHh = (t, e, n) => pHh(hHh(t), n, e), Wz = String.fromCodePoint, sC = String.raw, MWe = {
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
      }, MWe.bugFlagVLiteralHyphenIsRange = MWe.unicodeSets ? (() => {
        try {
          new RegExp(sC`[\d\-a]`, "v");
        } catch {
          return !0;
        }
        return !1;
      })() : !1, MWe.bugNestedClassIgnoresNegation = MWe.unicodeSets && new RegExp("[[^a]]", "v").test("a"), v_a = {
        ES2025: 2025,
        ES2024: 2024,
        ES2018: 2018
      }, vHh = {
        auto: "auto",
        ES2025: "ES2025",
        ES2024: "ES2024",
        ES2018: "ES2018"
      }, _Hh = "[	-\r ]", bHh = new Set([Wz(304), Wz(305)]), DWe = sC`[\p{L}\p{M}\p{N}\p{Pc}]`, HFr = new Map(`C Other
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
XID_Start XIDS`.split(/\s/).map(t => [DFr(t), t])), yHh = new Map([["s", Wz(383)], [Wz(383), "s"]]), SHh = new Map([[Wz(223), Wz(7838)], [Wz(107), Wz(8490)], [Wz(229), Wz(8491)], [Wz(969), Wz(8486)]]), kHh = new Map([Ikt(453), Ikt(456), Ikt(459), Ikt(498), ...c_a(8072, 8079), ...c_a(8088, 8095), ...c_a(8104, 8111), Ikt(8124), Ikt(8140), Ikt(8188)]), wHh = new Map([["alnum", sC`[\p{Alpha}\p{Nd}]`], ["alpha", sC`\p{Alpha}`], ["ascii", sC`\p{ASCII}`], ["blank", sC`[\p{Zs}\t]`], ["cntrl", sC`\p{Cc}`], ["digit", sC`\p{Nd}`], ["graph", sC`[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]`], ["lower", sC`\p{Lower}`], ["print", sC`[[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]\p{Zs}]`], ["punct", sC`[\p{P}\p{S}]`], ["space", sC`\p{space}`], ["upper", sC`\p{Upper}`], ["word", sC`[\p{Alpha}\p{M}\p{Nd}\p{Pc}]`], ["xdigit", sC`\p{AHex}`]]), __a = new Set(["Lower", "Lowercase", "Upper", "Uppercase", "Ll", "Lowercase_Letter", "Lt", "Titlecase_Letter", "Lu", "Uppercase_Letter"]), CHh = {
        AbsenceFunction({
          node: t,
          parent: e,
          replaceWith: n
        }) {
          const {
            body: i,
            kind: r
          } = t;
          if (r === "repeater") {
            const s = y5e();
            s.body[0].body.push(Jjt({
              negate: !0,
              body: i
            }), ZSn("Any"));
            const o = y5e();
            o.body[0].body.push(F$h("greedy", 0, 1 / 0, s)), n(GW(o, e), {
              traverse: !0
            });
          } else throw new Error('Unsupported absence function "(?~|"');
        },
        Alternative: {
          enter({
            node: t,
            parent: e,
            key: n
          }, {
            flagDirectivesByAlt: i
          }) {
            const r = t.body.filter(s => s.kind === "flags");
            for (let s = n + 1; s < e.body.length; s++) {
              const o = e.body[s];
              lfi(i, o, []).push(...r);
            }
          },
          exit({
            node: t
          }, {
            flagDirectivesByAlt: e
          }) {
            if (e.get(t)?.length) {
              const n = rHh(e.get(t));
              if (n) {
                const i = y5e({
                  flags: n
                });
                i.body[0].body = t.body, t.body = [GW(i, t)];
              }
            }
          }
        },
        Assertion({
          node: t,
          parent: e,
          key: n,
          container: i,
          root: r,
          remove: s,
          replaceWith: o
        }, a) {
          const {
              kind: l,
              negate: c
            } = t,
            {
              asciiWordBoundaries: u,
              avoidSubclass: d,
              supportedGNodes: h,
              wordIsAscii: p
            } = a;
          if (l === "text_segment_boundary") throw new Error(`Unsupported text segment boundary "\\${c ? "Y" : "y"}"`);
          if (l === "line_end") o(GW(Jjt({
            body: [Zjt({
              body: [t_a("string_end")]
            }), Zjt({
              body: [PFr(10)]
            })]
          }), e));else if (l === "line_start") o(GW(drt(sC`(?<=\A|\n(?!\z))`, {
            skipLookbehindValidation: !0
          }), e));else if (l === "search_start") {
            if (h.has(t)) r.flags.sticky = !0, s();else {
              const f = i[n - 1];
              if (f && Hj1(f)) o(GW(Jjt({
                negate: !0
              }), e));else {
                if (d) throw new Error(sC`Uses "\G" in a way that requires a subclass`);
                o(xkt(t_a("string_start"), e)), a.strategy = "clip_search";
              }
            }
          } else if (!(l === "string_end" || l === "string_start")) if (l === "string_end_newline") o(GW(drt(sC`(?=\n?\z)`), e));else if (l === "word_boundary") {
            if (!p && !u) {
              const f = `(?:(?<=${DWe})(?!${DWe})|(?<!${DWe})(?=${DWe}))`,
                g = `(?:(?<=${DWe})(?=${DWe})|(?<!${DWe})(?!${DWe}))`;
              o(GW(drt(c ? g : f), e));
            }
          } else throw new Error(`Unexpected assertion kind "${l}"`);
        },
        Backreference({
          node: t
        }, {
          jsGroupNameMap: e
        }) {
          let {
            ref: n
          } = t;
          typeof n == "string" && !d_a(n) && (n = u_a(n, e), t.ref = n);
        },
        CapturingGroup({
          node: t
        }, {
          jsGroupNameMap: e,
          subroutineRefMap: n
        }) {
          let {
            name: i
          } = t;
          i && !d_a(i) && (i = u_a(i, e), t.name = i), n.set(t.number, t), i && n.set(i, t);
        },
        CharacterClassRange({
          node: t,
          parent: e,
          replaceWith: n
        }) {
          if (e.kind === "intersection") {
            const i = MFr({
              body: [t]
            });
            n(GW(i, e), {
              traverse: !0
            });
          }
        },
        CharacterSet({
          node: t,
          parent: e,
          replaceWith: n
        }, {
          accuracy: i,
          minTargetEs2024: r,
          digitIsAscii: s,
          spaceIsAscii: o,
          wordIsAscii: a
        }) {
          const {
            kind: l,
            negate: c,
            value: u
          } = t;
          if (s && (l === "digit" || u === "digit")) {
            n(xkt(i_a("digit", {
              negate: c
            }), e));
            return;
          }
          if (o && (l === "space" || u === "space")) {
            n(GW(h_a(drt(_Hh), c), e));
            return;
          }
          if (a && (l === "word" || u === "word")) {
            n(xkt(i_a("word", {
              negate: c
            }), e));
            return;
          }
          if (l === "any") n(xkt(ZSn("Any"), e));else if (l === "digit") n(xkt(ZSn("Nd", {
            negate: c
          }), e));else if (l !== "dot") if (l === "text_segment") {
            if (i === "strict") throw new Error(sC`Use of "\X" requires non-strict accuracy`);
            const d = "\\p{Emoji}(?:\\p{EMod}|\\uFE0F\\u20E3?|[\\x{E0020}-\\x{E007E}]+\\x{E007F})?",
              h = sC`\p{RI}{2}|${d}(?:\u200D${d})*`;
            n(GW(drt(sC`(?>\r\n|${r ? sC`\p{RGI_Emoji}` : h}|\P{M}\p{M}*)`, {
              skipPropertyNameValidation: !0
            }), e));
          } else if (l === "hex") n(xkt(ZSn("AHex", {
            negate: c
          }), e));else if (l === "newline") n(GW(drt(c ? `[^
]` : `(?>\r
?|[
\v\f\x85\u2028\u2029])`), e));else if (l === "posix") {
            if (!r && (u === "graph" || u === "print")) {
              if (i === "strict") throw new Error(`POSIX class "${u}" requires min target ES2024 or non-strict accuracy`);
              let d = {
                graph: "!-~",
                print: " -~"
              }[u];
              c && (d = `\0-${Wz(d.codePointAt(0) - 1)}${Wz(d.codePointAt(2) + 1)}-\u{10FFFF}`), n(GW(drt(`[${d}]`), e));
            } else n(GW(h_a(drt(wHh.get(u)), c), e));
          } else if (l === "property") HFr.has(DFr(u)) || (t.key = "sc");else if (l === "space") n(xkt(ZSn("space", {
            negate: c
          }), e));else if (l === "word") n(GW(h_a(drt(DWe), c), e));else throw new Error(`Unexpected character set kind "${l}"`);
        },
        Directive({
          node: t,
          parent: e,
          root: n,
          remove: i,
          replaceWith: r,
          removeAllPrevSiblings: s,
          removeAllNextSiblings: o
        }) {
          const {
            kind: a,
            flags: l
          } = t;
          if (a === "flags") {
            if (!l.enable && !l.disable) i();else {
              const c = y5e({
                flags: l
              });
              c.body[0].body = o(), r(GW(c, e), {
                traverse: !0
              });
            }
          } else if (a === "keep") {
            const c = n.body[0],
              d = n.body.length === 1 && M$h(c, {
                type: "Group"
              }) && c.body[0].body.length === 1 ? c.body[0] : n;
            if (e.parent !== d || d.body.length > 1) throw new Error(sC`Uses "\K" in a way that's unsupported`);
            const h = Jjt({
              behind: !0
            });
            h.body[0].body = s(), r(GW(h, e));
          } else throw new Error(`Unexpected directive kind "${a}"`);
        },
        Flags({
          node: t,
          parent: e
        }) {
          if (t.posixIsAscii) throw new Error('Unsupported flag "P"');
          if (t.textSegmentMode === "word") throw new Error('Unsupported flag "y{w}"');
          ["digitIsAscii", "extended", "posixIsAscii", "spaceIsAscii", "wordIsAscii", "textSegmentMode"].forEach(n => delete t[n]), Object.assign(t, {
            global: !1,
            hasIndices: !1,
            multiline: !1,
            sticky: t.sticky ?? !1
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
          node: t
        }) {
          if (!t.flags) return;
          const {
            enable: e,
            disable: n
          } = t.flags;
          e?.extended && delete e.extended, n?.extended && delete n.extended, e?.dotAll && n?.dotAll && delete e.dotAll, e?.ignoreCase && n?.ignoreCase && delete e.ignoreCase, e && !Object.keys(e).length && delete t.flags.enable, n && !Object.keys(n).length && delete t.flags.disable, !t.flags.enable && !t.flags.disable && delete t.flags;
        },
        LookaroundAssertion({
          node: t
        }, e) {
          const {
            kind: n
          } = t;
          n === "lookbehind" && (e.passedLookbehind = !0);
        },
        NamedCallout({
          node: t,
          parent: e,
          replaceWith: n
        }) {
          const {
            kind: i
          } = t;
          if (i === "fail") n(GW(Jjt({
            negate: !0
          }), e));else throw new Error(`Unsupported named callout "(*${i.toUpperCase()}"`);
        },
        Quantifier({
          node: t
        }) {
          if (t.body.type === "Quantifier") {
            const e = y5e();
            e.body[0].body.push(t.body), t.body = GW(e, t);
          }
        },
        Regex: {
          enter({
            node: t
          }, {
            supportedGNodes: e
          }) {
            const n = [];
            let i = !1,
              r = !1;
            for (const s of t.body) if (s.body.length === 1 && s.body[0].kind === "search_start") s.body.pop();else {
              const o = oHh(s.body);
              o ? (i = !0, Array.isArray(o) ? n.push(...o) : n.push(o)) : r = !0;
            }
            i && !r && n.forEach(s => e.add(s));
          },
          exit(t, {
            accuracy: e,
            passedLookbehind: n,
            strategy: i
          }) {
            if (e === "strict" && n && i) throw new Error(sC`Uses "\G" in a way that requires non-strict accuracy`);
          }
        },
        Subroutine({
          node: t
        }, {
          jsGroupNameMap: e
        }) {
          let {
            ref: n
          } = t;
          typeof n == "string" && !d_a(n) && (n = u_a(n, e), t.ref = n);
        }
      }, THh = {
        Backreference({
          node: t
        }, {
          multiplexCapturesToLeftByRef: e,
          reffedNodesByReferencer: n
        }) {
          const {
            orphan: i,
            ref: r
          } = t;
          i || n.set(t, [...e.get(r).map(({
            node: s
          }) => s)]);
        },
        CapturingGroup: {
          enter({
            node: t,
            parent: e,
            replaceWith: n,
            skip: i
          }, {
            groupOriginByCopy: r,
            groupsByName: s,
            multiplexCapturesToLeftByRef: o,
            openRefs: a,
            reffedNodesByReferencer: l
          }) {
            const c = r.get(t);
            if (c && a.has(t.number)) {
              const d = xkt(iHh(t.number), e);
              l.set(d, a.get(t.number)), n(d);
              return;
            }
            a.set(t.number, t), o.set(t.number, []), t.name && lfi(o, t.name, []);
            const u = o.get(t.name ?? t.number);
            for (let d = 0; d < u.length; d++) {
              const h = u[d];
              if (c === h.node || c && c === h.origin || t === h.origin) {
                u.splice(d, 1);
                break;
              }
            }
            if (o.get(t.number).push({
              node: t,
              origin: c
            }), t.name && o.get(t.name).push({
              node: t,
              origin: c
            }), t.name) {
              const d = lfi(s, t.name, new Map());
              let h = !1;
              if (c) h = !0;else for (const p of d.values()) if (!p.hasDuplicateNameToRemove) {
                h = !0;
                break;
              }
              s.get(t.name).set(t, {
                node: t,
                hasDuplicateNameToRemove: h
              });
            }
          },
          exit({
            node: t
          }, {
            openRefs: e
          }) {
            e.delete(t.number);
          }
        },
        Group: {
          enter({
            node: t
          }, e) {
            e.prevFlags = e.currentFlags, t.flags && (e.currentFlags = UFr(e.currentFlags, t.flags));
          },
          exit(t, e) {
            e.currentFlags = e.prevFlags;
          }
        },
        Subroutine({
          node: t,
          parent: e,
          replaceWith: n
        }, i) {
          const {
            isRecursive: r,
            ref: s
          } = t;
          if (r) {
            let u = e;
            for (; (u = u.parent) && !(u.type === "CapturingGroup" && (u.name === s || u.number === s)););
            i.reffedNodesByReferencer.set(t, u);
            return;
          }
          const o = i.subroutineRefMap.get(s),
            a = s === 0,
            l = a ? iHh(0) : nHh(o, i.groupOriginByCopy, null);
          let c = l;
          if (!a) {
            const u = rHh(Uj1(o, h => h.type === "Group" && !!h.flags)),
              d = u ? UFr(i.globalFlags, u) : i.globalFlags;
            Fj1(d, i.currentFlags) || (c = y5e({
              flags: jj1(d)
            }), c.body[0].body.push(l));
          }
          n(GW(c, e), {
            traverse: !a
          });
        }
      }, EHh = {
        Backreference({
          node: t,
          parent: e,
          replaceWith: n
        }, i) {
          if (t.orphan) {
            i.highestOrphanBackref = Math.max(i.highestOrphanBackref, t.ref);
            return;
          }
          const s = i.reffedNodesByReferencer.get(t).filter(o => Bj1(o, t));
          if (!s.length) n(GW(Jjt({
            negate: !0
          }), e));else if (s.length > 1) {
            const o = y5e({
              atomic: !0,
              body: s.reverse().map(a => Zjt({
                body: [n_a(a.number)]
              }))
            });
            n(GW(o, e));
          } else t.ref = s[0].number;
        },
        CapturingGroup({
          node: t
        }, e) {
          t.number = ++e.numCapturesToLeft, t.name && e.groupsByName.get(t.name).get(t).hasDuplicateNameToRemove && delete t.name;
        },
        Regex: {
          exit({
            node: t
          }, e) {
            const n = Math.max(e.highestOrphanBackref - e.numCapturesToLeft, 0);
            for (let i = 0; i < n; i++) {
              const r = O$h();
              t.body.at(-1).body.push(r);
            }
          }
        },
        Subroutine({
          node: t
        }, e) {
          !t.isRecursive || t.ref === 0 || (t.ref = e.reffedNodesByReferencer.get(t).number);
        }
      }, IHh = {
        "*": {
          enter({
            node: t
          }, e) {
            if (cHh(t)) {
              const n = e.getCurrentModI();
              e.pushModI(t.flags ? UFr({
                ignoreCase: n
              }, t.flags).ignoreCase : n);
            }
          },
          exit({
            node: t
          }, e) {
            cHh(t) && e.popModI();
          }
        },
        Backreference(t, e) {
          e.setHasCasedChar();
        },
        Character({
          node: t
        }, e) {
          p_a(Wz(t.value)) && e.setHasCasedChar();
        },
        CharacterClassRange({
          node: t,
          skip: e
        }, n) {
          e(), lHh(t, {
            firstOnly: !0
          }).length && n.setHasCasedChar();
        },
        CharacterSet({
          node: t
        }, e) {
          t.kind === "property" && __a.has(t.value) && e.setHasCasedChar();
        }
      }, xHh = {
        Alternative({
          body: t
        }, e, n) {
          return t.map(n).join("");
        },
        Assertion({
          kind: t,
          negate: e
        }) {
          if (t === "string_end") return "$";
          if (t === "string_start") return "^";
          if (t === "word_boundary") return e ? sC`\B` : sC`\b`;
          throw new Error(`Unexpected assertion kind "${t}"`);
        },
        Backreference({
          ref: t
        }, e) {
          if (typeof t != "number") throw new Error("Unexpected named backref in transformed AST");
          if (!e.useFlagMods && e.accuracy === "strict" && e.currentFlags.ignoreCase && !e.captureMap.get(t).ignoreCase) throw new Error("Use of case-insensitive backref to case-sensitive group requires target ES2025 or non-strict accuracy");
          return "\\" + t;
        },
        CapturingGroup(t, e, n) {
          const {
              body: i,
              name: r,
              number: s
            } = t,
            o = {
              ignoreCase: e.currentFlags.ignoreCase
            },
            a = e.originMap.get(t);
          return a && (o.hidden = !0, s > a.number && (o.transferTo = a.number)), e.captureMap.set(s, o), `(${r ? `?<${r}>` : ""}${i.map(n).join("|")})`;
        },
        Character({
          value: t
        }, e) {
          const n = Wz(t),
            i = ekn(t, {
              escDigit: e.lastNode.type === "Backreference",
              inCharClass: e.inCharClass,
              useFlagV: e.useFlagV
            });
          if (i !== n) return i;
          if (e.useAppliedIgnoreCase && e.currentFlags.ignoreCase && p_a(n)) {
            const r = eHh(n);
            return e.inCharClass ? r.join("") : r.length > 1 ? `[${r.join("")}]` : r[0];
          }
          return n;
        },
        CharacterClass(t, e, n) {
          const {
            kind: i,
            negate: r,
            parent: s
          } = t;
          let {
            body: o
          } = t;
          if (i === "intersection" && !e.useFlagV) throw new Error("Use of character class intersection requires min target ES2024");
          MWe.bugFlagVLiteralHyphenIsRange && e.useFlagV && o.some(uHh) && (o = [PFr(45), ...o.filter(c => !uHh(c))]);
          const a = () => `[${r ? "^" : ""}${o.map(n).join(i === "intersection" ? "&&" : "")}]`;
          if (!e.inCharClass) {
            if ((!e.useFlagV || MWe.bugNestedClassIgnoresNegation) && !r) {
              const u = o.filter(d => d.type === "CharacterClass" && d.kind === "union" && d.negate);
              if (u.length) {
                const d = y5e(),
                  h = d.body[0];
                return d.parent = s, h.parent = d, o = o.filter(p => !u.includes(p)), t.body = o, o.length ? (t.parent = h, h.body.push(t)) : d.body.pop(), u.forEach(p => {
                  const f = Zjt({
                    body: [p]
                  });
                  p.parent = f, f.parent = d, d.body.push(f);
                }), n(d);
              }
            }
            e.inCharClass = !0;
            const c = a();
            return e.inCharClass = !1, c;
          }
          const l = o[0];
          if (i === "union" && !r && l && ((!e.useFlagV || !e.verbose) && s.kind === "union" && !(MWe.bugFlagVLiteralHyphenIsRange && e.useFlagV) || !e.verbose && s.kind === "intersection" && o.length === 1 && l.type !== "CharacterClassRange")) return o.map(n).join("");
          if (!e.useFlagV && s.type === "CharacterClass") throw new Error("Uses nested character class in a way that requires min target ES2024");
          return a();
        },
        CharacterClassRange(t, e) {
          const n = t.min.value,
            i = t.max.value,
            r = {
              escDigit: !1,
              inCharClass: !0,
              useFlagV: e.useFlagV
            },
            s = ekn(n, r),
            o = ekn(i, r),
            a = new Set();
          if (e.useAppliedIgnoreCase && e.currentFlags.ignoreCase) {
            const l = lHh(t);
            qj1(l).forEach(u => {
              a.add(Array.isArray(u) ? `${ekn(u[0], r)}-${ekn(u[1], r)}` : ekn(u, r));
            });
          }
          return `${s}-${o}${[...a].join("")}`;
        },
        CharacterSet({
          kind: t,
          negate: e,
          value: n,
          key: i
        }, r) {
          if (t === "dot") return r.currentFlags.dotAll ? r.appliedGlobalFlags.dotAll || r.useFlagMods ? "." : "[^]" : sC`[^\n]`;
          if (t === "digit") return e ? sC`\D` : sC`\d`;
          if (t === "property") {
            if (r.useAppliedIgnoreCase && r.currentFlags.ignoreCase && __a.has(n)) throw new Error(`Unicode property "${n}" can't be case-insensitive when other chars have specific case`);
            return `${e ? sC`\P` : sC`\p`}{${i ? `${i}=` : ""}${n}}`;
          }
          if (t === "word") return e ? sC`\W` : sC`\w`;
          throw new Error(`Unexpected character set kind "${t}"`);
        },
        Flags(t, e) {
          return (e.appliedGlobalFlags.ignoreCase ? "i" : "") + (t.dotAll ? "s" : "") + (t.sticky ? "y" : "");
        },
        Group({
          atomic: t,
          body: e,
          flags: n,
          parent: i
        }, r, s) {
          const o = r.currentFlags;
          n && (r.currentFlags = UFr(o, n));
          const a = e.map(s).join("|"),
            l = !r.verbose && e.length === 1 && i.type !== "Quantifier" && !t && (!r.useFlagMods || !n) ? a : `(?${zj1(t, n, r.useFlagMods)}${a})`;
          return r.currentFlags = o, l;
        },
        LookaroundAssertion({
          body: t,
          kind: e,
          negate: n
        }, i, r) {
          return `(?${`${e === "lookahead" ? "" : "<"}${n ? "!" : "="}`}${t.map(r).join("|")})`;
        },
        Quantifier(t, e, n) {
          return n(t.body) + Vj1(t);
        },
        Subroutine({
          isRecursive: t,
          ref: e
        }, n) {
          if (!t) throw new Error("Unexpected non-recursive subroutine in transformed AST");
          const i = n.recursionLimit;
          return e === 0 ? `(?R=${i})` : sC`\g<${e}&R=${i}>`;
        }
      }, AHh = new Set(["$", "(", ")", "*", "+", ".", "?", "[", "\\", "]", "^", "{", "|", "}"]), RHh = new Set(["-", "\\", "]", "^", "["]), PHh = new Set(["(", ")", "-", "/", "[", "\\", "]", "^", "{", "|", "}", "!", "#", "$", "%", "&", "*", "+", ",", ".", ":", ";", "<", "=", ">", "?", "@", "`", "~"]), b_a = new Map([[9, sC`\t`], [10, sC`\n`], [11, sC`\v`], [12, sC`\f`], [13, sC`\r`], [8232, sC`\u2028`], [8233, sC`\u2029`], [65279, sC`\uFEFF`]]), MHh = /^\p{Cased}$/u, DHh = (cfi = class extends RegExp {
        constructor(t, e, n) {
          var i = (...s) => (super(...s), e$t(this, $Fr), e$t(this, t$t, new Map()), e$t(this, Akt, null), e$t(this, tkn), e$t(this, n$t, null), e$t(this, nkn, null), fHh(this, "rawOptions", {}), this);
          const r = !!n?.lazyCompile;
          if (t instanceof RegExp) {
            if (n) throw new Error("Cannot provide options when copying a regexp");
            const s = t;
            i(s, e), S5e(this, tkn, s.source), s instanceof cfi && (S5e(this, t$t, Lhe(s, t$t)), S5e(this, n$t, Lhe(s, n$t)), S5e(this, nkn, Lhe(s, nkn)), this.rawOptions = s.rawOptions);
          } else {
            const s = {
              hiddenCaptures: [],
              strategy: null,
              transfers: [],
              ...n
            };
            i(r ? "" : t, e), S5e(this, tkn, t), S5e(this, t$t, Xj1(s.hiddenCaptures, s.transfers)), S5e(this, nkn, s.strategy), this.rawOptions = n ?? {};
          }
          r || S5e(this, Akt, this);
        }
        get source() {
          return Lhe(this, tkn) || "(?:)";
        }
        exec(t) {
          if (!Lhe(this, Akt)) {
            const {
              lazyCompile: i,
              ...r
            } = this.rawOptions;
            S5e(this, Akt, new cfi(Lhe(this, tkn), this.flags, r));
          }
          const e = this.global || this.sticky,
            n = this.lastIndex;
          if (Lhe(this, nkn) === "clip_search" && e && n) {
            this.lastIndex = 0;
            const i = f_a(this, $Fr, g_a).call(this, t.slice(n));
            return i && (Yj1(i, n, t, this.hasIndices), this.lastIndex += n), i;
          }
          return f_a(this, $Fr, g_a).call(this, t);
        }
      }, t$t = new WeakMap(), Akt = new WeakMap(), tkn = new WeakMap(), n$t = new WeakMap(), nkn = new WeakMap(), $Fr = new WeakSet(), g_a = function (t) {
        Lhe(this, Akt).lastIndex = this.lastIndex;
        const e = gHh(cfi.prototype, this, "exec").call(Lhe(this, Akt), t);
        if (this.lastIndex = Lhe(this, Akt).lastIndex, !e || !Lhe(this, t$t).size) return e;
        const n = [...e];
        e.length = 1;
        let i;
        this.hasIndices && (i = [...e.indices], e.indices.length = 1);
        const r = [0];
        for (let s = 1; s < n.length; s++) {
          const {
            hidden: o,
            transferTo: a
          } = Lhe(this, t$t).get(s) ?? {};
          if (o ? r.push(null) : (r.push(e.length), e.push(n[s]), this.hasIndices && e.indices.push(i[s])), a && n[s] !== void 0) {
            const l = r[a];
            if (!l) throw new Error(`Invalid capture transfer to "${l}"`);
            if (e[l] = n[s], this.hasIndices && (e.indices[l] = i[s]), e.groups) {
              Lhe(this, n$t) || S5e(this, n$t, Qj1(this.source));
              const c = Lhe(this, n$t).get(a);
              c && (e.groups[c] = n[s], this.hasIndices && (e.indices.groups[c] = i[s]));
            }
          }
        }
        return e;
      }, cfi);
    }
  });
function t$1(t, e) {
  return Zj1(t, {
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
function n$1(t = {}) {
  const e = Object.assign({
    target: "auto",
    cache: new Map()
  }, t);
  return e.regexConstructor || (e.regexConstructor = n => t$1(n, {
    target: e.target
  })), {
    createScanner(n) {
      return new w$h(n, e);
    },
    createString(n) {
      return {
        content: n
      };
    }
  };
}
var i$1 = L({
  "engine-compile.js"() {
    E(), RU1(), e$1();
  }
});
function NHh() {
  return WFr || (WFr = xU1({
    themes: [lva],
    langs: [],
    engine: n$1()
  })), WFr;
}
function LHh(t, e) {
  const n = lrt(e);
  if (n === void 0 || t.getLoadedLanguages().includes(n)) return !0;
  const i = tFr(n);
  return i === void 0 ? (Kjt(n), !1) : (t.loadLanguageSync(i), !0);
}
function r$1() {
  return typeof navigator > "u" ? !1 : navigator.scheduling?.isInputPending?.() === !0;
}
function s$1(t) {
  const e = globalThis;
  let n = !1,
    i,
    r;
  const s = () => {
      if (!n) {
        if (r$1()) {
          o();
          return;
        }
        t();
      }
    },
    o = () => {
      e.requestIdleCallback ? i = e.requestIdleCallback(s, {
        timeout: OHh
      }) : r = setTimeout(s, 0);
    };
  return o(), () => {
    n = !0, i !== void 0 && e.cancelIdleCallback?.(i), r !== void 0 && clearTimeout(r);
  };
}
function i$t(t, e) {
  const n = NHh();
  if (!LHh(n, e)) return rrt(t);
  const i = SB1(n, t, e);
  return ikn.add(lrt(e) ?? e), i;
}
function o$1(t) {
  const e = lrt(t);
  return e === void 0 || ikn.has(e);
}
function a$1(t, e, n = s$1) {
  if (n === null) return GFr;
  const i = lrt(e) ?? e;
  if (ikn.has(i)) return GFr;
  let r = r$t.get(i);
  if (r === void 0) {
    const a = {
      holders: 0,
      cancelRun: GFr
    };
    r$t.set(i, a), a.cancelRun = n(() => {
      r$t.get(i) === a && r$t.delete(i), ikn.has(i) || i$t(t, e);
    }), r = a;
  }
  const s = r;
  s.holders += 1;
  let o = !1;
  return () => {
    o || (o = !0, s.holders -= 1, !(s.holders > 0 || r$t.get(i) !== s) && (r$t.delete(i), s.cancelRun()));
  };
}
function l$1(t, e, n) {
  const i = NHh();
  if (!LHh(i, e)) return;
  const r = kB1(i, t, e, n);
  return ikn.add(lrt(e) ?? e), r;
}
var WFr,
  ikn,
  r$t,
  OHh,
  GFr,
  qFr = L({
    "shiki-sync.js"() {
      "use strict";

      E(), srt(), uva(), Yjt(), AU1(), i$1(), w9h(), WFr = null, ikn = new Set(), r$t = new Map(), OHh = 2e3, GFr = () => {};
    }
  });
function c$1(t) {
  return t.split(/\r?\n/);
}
function u$1(t, e, n) {
  const i = t.nextLineIndex;
  let r = i,
    s = 0;
  for (; r < e;) {
    const o = t.lines[r]?.length ?? 0,
      a = r === i ? o : o + 1;
    if (r > i && s + a > n) break;
    s += a, r++;
  }
  return r;
}
function FHh(t, e) {
  return `${t}\0${e}`;
}
var BHh,
  UHh,
  ufi,
  jHh,
  zFr,
  y_a = L({
    "shiki-incremental-tokenizer.js"() {
      "use strict";

      E(), uva(), qFr(), BHh = Object.defineProperty, UHh = (t, e, n) => e in t ? BHh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, ufi = (t, e, n) => UHh(t, typeof e != "symbol" ? e + "" : e, n), jHh = 8, zFr = class {
        constructor(t) {
          ufi(this, "cache", new Map()), ufi(this, "maxCachedTexts"), ufi(this, "tokenizeChunk"), ufi(this, "latest"), this.maxCachedTexts = Math.max(1, t?.maxCachedTexts ?? jHh), this.tokenizeChunk = t?.tokenizeChunk ?? l$1;
        }
        tokenizeLines(t, e, n, i) {
          const r = new Map();
          if (n.length === 0) return r;
          const s = this.getState(t, e);
          let o = 0;
          for (const a of n) a > o && (o = a);
          this.advanceTo(t, s, o, i?.budgetChars);
          for (const a of n) {
            const l = a - 1;
            if (l < 0) continue;
            const c = s.tokensByLine[l];
            r.set(a, c ?? [{
              content: s.lines[l] ?? "",
              col: 0
            }]);
          }
          return r;
        }
        advanceTo(t, e, n, i) {
          const r = Math.min(n, e.lines.length);
          let s = i ?? Number.POSITIVE_INFINITY,
            o = !1;
          for (; e.nextLineIndex < r && s > 0;) {
            const a = u$1(e, r, Math.min(s, H5r)),
              l = e.lines.slice(e.nextLineIndex, a).join(`
`);
            if (o && l.length > s) return;
            const c = this.tokenizeChunk(l, t, e.grammarState);
            if (c === void 0) return;
            s -= l.length, o = !0;
            const {
              tokens: u,
              grammarState: d
            } = c;
            for (let h = 0; h < u.length; h++) e.tokensByLine[e.nextLineIndex + h] = u[h];
            if (d !== void 0 && (e.grammarState = d), u.length === 0) break;
            e.nextLineIndex += u.length;
          }
        }
        tokenizedLineCount(t, e) {
          const n = this.latestState(t, e);
          return n !== void 0 ? n.nextLineIndex : this.cache.get(FHh(t, e))?.nextLineIndex ?? 0;
        }
        latestState(t, e) {
          const n = this.latest;
          return n !== void 0 && n.text === e && n.language === t ? n.state : void 0;
        }
        getState(t, e) {
          const n = this.latestState(t, e);
          if (n !== void 0) return n;
          const i = FHh(t, e),
            r = this.cache.get(i);
          if (r) return this.cache.delete(i), this.cache.set(i, r), this.latest = {
            language: t,
            text: e,
            state: r
          }, r;
          const s = c$1(e),
            o = {
              lines: s,
              tokensByLine: new Array(s.length),
              grammarState: void 0,
              nextLineIndex: 0
            };
          for (this.cache.set(i, o), this.latest = {
            language: t,
            text: e,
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
function $Hh(t, e) {
  return `${lva.name}\0${lrt(e) ?? e}\0${t}`;
}
function HHh(t, e) {
  const n = $Hh(t, e),
    i = k5e.get(n);
  if (i !== void 0) return k5e.delete(n), k5e.set(n, i), i.tokens;
}