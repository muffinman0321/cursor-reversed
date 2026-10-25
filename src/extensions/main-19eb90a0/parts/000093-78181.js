78181(e, t, r) {
      "use strict";

      var n,
        s,
        o = r(66733),
        i = r(16928).extname,
        a = r(80027),
        c = /^\s*([^;\s]*)(?:;|\s|$)/,
        l = /^text\//i;
      function u(e) {
        if (!e || "string" != typeof e) return !1;
        var t = c.exec(e),
          r = t && o[t[1].toLowerCase()];
        return r && r.charset ? r.charset : !(!t || !l.test(t[1])) && "UTF-8";
      }
      function d(e) {
        if (!e || "string" != typeof e) return !1;
        var r = c.exec(e),
          n = r && t.extensions[r[1].toLowerCase()];
        return !(!n || !n.length) && n[0];
      }
      function p(e, r, n) {
        var s = ["nginx", "apache", void 0, "iana"],
          i = r ? s.indexOf(o[r].source) : 0,
          a = n ? s.indexOf(o[n].source) : 0;
        return "application/octet-stream" !== t.types[d] && (i > a || i === a && "application/" === t.types[d]?.slice(0, 12)) || i > a ? r : n;
      }
      t.charset = u, t.charsets = {
        lookup: u
      }, t.contentType = function (e) {
        if (!e || "string" != typeof e) return !1;
        var r = -1 === e.indexOf("/") ? t.lookup(e) : e;
        if (!r) return !1;
        if (-1 === r.indexOf("charset")) {
          var n = t.charset(r);
          n && (r += "; charset=" + n.toLowerCase());
        }
        return r;
      }, t.extension = d, t.extensions = Object.create(null), t.lookup = function (e) {
        if (!e || "string" != typeof e) return !1;
        var r = i("x." + e).toLowerCase().slice(1);
        if (!r) return !1;
        return t.types[r] || !1;
      }, t.types = Object.create(null), t._extensionConflicts = [], n = t.extensions, s = t.types, Object.keys(o).forEach((function (e) {
        var r = o[e].extensions;
        if (r && r.length) {
          n[e] = r;
          for (var i = 0; i < r.length; i++) {
            var c = r[i];
            s[c] = (l = s[c], u = e, d = void 0, m = void 0, d = l ? a(l, o[l].source) : 0, m = u ? a(u, o[u].source) : 0, d > m ? l : u);
            const n = p(c, s[c], e);
            n !== s[c] && t._extensionConflicts.push([c, n, s[c]]);
          }
          var l, u, d, m;
        }
      }));
    },
    80027(e) {
      var t = {
          "prs.": 100,
          "x-": 200,
          "x.": 300,
          "vnd.": 400,
          default: 900
        },
        r = {
          nginx: 10,
          apache: 20,
          iana: 40,
          default: 30
        },
        n = {
          application: 1,
          font: 2,
          default: 0
        };
      e.exports = function (e, s = "default") {
        if ("application/octet-stream" === e) return 0;
        const [o, i] = e.split("/"),
          a = i.replace(/(\.|x-).*/, "$1");
        return (t[a] || t.default) + (r[s] || r.default) + (n[o] || n.default) + (1 - e.length / 100);
      };
    },
    84234(e) {
      "use strict";

      const t = (e = {}) => {
        const t = e.env || process.env;
        return "win32" !== (e.platform || process.platform) ? "PATH" : Object.keys(t).reverse().find(e => "PATH" === e.toUpperCase()) || "Path";
      };
      e.exports = t, e.exports.default = t;
    },
    70406(e, t, r) {
      "use strict";

      const n = r(13808),
        s = r(68139);
      function o(e, t, r = !1) {
        return !t || null !== t.windows && void 0 !== t.windows || (t = {
          ...t,
          windows: s.isWindows()
        }), n(e, t, r);
      }
      Object.assign(o, n), e.exports = o;
    },
    94443(e) {
      "use strict";

      const t = "\\\\/",
        r = `[^${t}]`,
        n = "\\.",
        s = "\\/",
        o = "[^/]",
        i = `(?:${s}|$)`,
        a = `(?:^|${s})`,
        c = `${n}{1,2}${i}`,
        l = {
          DOT_LITERAL: n,
          PLUS_LITERAL: "\\+",
          QMARK_LITERAL: "\\?",
          SLASH_LITERAL: s,
          ONE_CHAR: "(?=.)",
          QMARK: o,
          END_ANCHOR: i,
          DOTS_SLASH: c,
          NO_DOT: `(?!${n})`,
          NO_DOTS: `(?!${a}${c})`,
          NO_DOT_SLASH: `(?!${n}{0,1}${i})`,
          NO_DOTS_SLASH: `(?!${c})`,
          QMARK_NO_DOT: `[^.${s}]`,
          STAR: `${o}*?`,
          START_ANCHOR: a,
          SEP: "/"
        },
        u = {
          ...l,
          SLASH_LITERAL: `[${t}]`,
          QMARK: r,
          STAR: `${r}*?`,
          DOTS_SLASH: `${n}{1,2}(?:[${t}]|$)`,
          NO_DOT: `(?!${n})`,
          NO_DOTS: `(?!(?:^|[${t}])${n}{1,2}(?:[${t}]|$))`,
          NO_DOT_SLASH: `(?!${n}{0,1}(?:[${t}]|$))`,
          NO_DOTS_SLASH: `(?!${n}{1,2}(?:[${t}]|$))`,
          QMARK_NO_DOT: `[^.${t}]`,
          START_ANCHOR: `(?:^|[${t}])`,
          END_ANCHOR: `(?:[${t}]|$)`,
          SEP: "\\"
        };
      e.exports = {
        DEFAULT_MAX_EXTGLOB_RECURSION: 0,
        MAX_LENGTH: 65536,
        POSIX_REGEX_SOURCE: {
          __proto__: null,
          alnum: "a-zA-Z0-9",
          alpha: "a-zA-Z",
          ascii: "\\x00-\\x7F",
          blank: " \\t",
          cntrl: "\\x00-\\x1F\\x7F",
          digit: "0-9",
          graph: "\\x21-\\x7E",
          lower: "a-z",
          print: "\\x20-\\x7E ",
          punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
          space: " \\t\\r\\n\\v\\f",
          upper: "A-Z",
          word: "A-Za-z0-9_",
          xdigit: "A-Fa-f0-9"
        },
        REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
        REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
        REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
        REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
        REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
        REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
        REPLACEMENTS: {
          __proto__: null,
          "***": "*",
          "**/**": "**",
          "**/**/**": "**"
        },
        CHAR_0: 48,
        CHAR_9: 57,
        CHAR_UPPERCASE_A: 65,
        CHAR_LOWERCASE_A: 97,
        CHAR_UPPERCASE_Z: 90,
        CHAR_LOWERCASE_Z: 122,
        CHAR_LEFT_PARENTHESES: 40,
        CHAR_RIGHT_PARENTHESES: 41,
        CHAR_ASTERISK: 42,
        CHAR_AMPERSAND: 38,
        CHAR_AT: 64,
        CHAR_BACKWARD_SLASH: 92,
        CHAR_CARRIAGE_RETURN: 13,
        CHAR_CIRCUMFLEX_ACCENT: 94,
        CHAR_COLON: 58,
        CHAR_COMMA: 44,
        CHAR_DOT: 46,
        CHAR_DOUBLE_QUOTE: 34,
        CHAR_EQUAL: 61,
        CHAR_EXCLAMATION_MARK: 33,
        CHAR_FORM_FEED: 12,
        CHAR_FORWARD_SLASH: 47,
        CHAR_GRAVE_ACCENT: 96,
        CHAR_HASH: 35,
        CHAR_HYPHEN_MINUS: 45,
        CHAR_LEFT_ANGLE_BRACKET: 60,
        CHAR_LEFT_CURLY_BRACE: 123,
        CHAR_LEFT_SQUARE_BRACKET: 91,
        CHAR_LINE_FEED: 10,
        CHAR_NO_BREAK_SPACE: 160,
        CHAR_PERCENT: 37,
        CHAR_PLUS: 43,
        CHAR_QUESTION_MARK: 63,
        CHAR_RIGHT_ANGLE_BRACKET: 62,
        CHAR_RIGHT_CURLY_BRACE: 125,
        CHAR_RIGHT_SQUARE_BRACKET: 93,
        CHAR_SEMICOLON: 59,
        CHAR_SINGLE_QUOTE: 39,
        CHAR_SPACE: 32,
        CHAR_TAB: 9,
        CHAR_UNDERSCORE: 95,
        CHAR_VERTICAL_LINE: 124,
        CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
        extglobChars: e => ({
          "!": {
            type: "negate",
            open: "(?:(?!(?:",
            close: `))${e.STAR})`
          },
          "?": {
            type: "qmark",
            open: "(?:",
            close: ")?"
          },
          "+": {
            type: "plus",
            open: "(?:",
            close: ")+"
          },
          "*": {
            type: "star",
            open: "(?:",
            close: ")*"
          },
          "@": {
            type: "at",
            open: "(?:",
            close: ")"
          }
        }),
        globChars: e => !0 === e ? u : l
      };
    },
    53993(e, t, r) {
      "use strict";

      const n = r(94443),
        s = r(68139),
        {
          MAX_LENGTH: o,
          POSIX_REGEX_SOURCE: i,
          REGEX_NON_SPECIAL_CHARS: a,
          REGEX_SPECIAL_CHARS_BACKREF: c,
          REPLACEMENTS: l
        } = n,
        u = (e, t) => {
          if ("function" == typeof t.expandRange) return t.expandRange(...e, t);
          e.sort();
          const r = `[${e.join("-")}]`;
          try {
            new RegExp(r);
          } catch (t) {
            return e.map(e => s.escapeRegex(e)).join("..");
          }
          return r;
        },
        d = (e, t) => `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`,
        p = e => {
          const t = [];
          let r = 0,
            n = 0,
            s = 0,
            o = "",
            i = !1;
          for (const a of e) if (!0 !== i) {
            if ("\\" !== a) {
              if ('"' !== a) {
                if (0 === s) if ("[" === a) r++;else if ("]" === a && r > 0) r--;else if (0 === r) if ("(" === a) n++;else if (")" === a && n > 0) n--;else if ("|" === a && 0 === n) {
                  t.push(o), o = "";
                  continue;
                }
                o += a;
              } else s = 1 === s ? 0 : 1, o += a;
            } else o += a, i = !0;
          } else o += a, i = !1;
          return t.push(o), t;
        },
        m = e => {
          let t = e.trim(),
            r = !0;
          for (; !0 === r;) r = !1, /^@\([^\\()[\]{}|]+\)$/.test(t) && (t = t.slice(2, -1), r = !0);
          if ((e => {
            let t = !1;
            for (const r of e) if (!0 !== t) {
              if ("\\" !== r) {
                if (/[?*+@!()[\]{}]/.test(r)) return !1;
              } else t = !0;
            } else t = !1;
            return !0;
          })(t)) return t.replace(/\\(.)/g, "$1");
        },
        h = (e, t = !0) => {
          if ("+" !== e[0] && "*" !== e[0] || "(" !== e[1]) return;
          let r = 0,
            n = 0,
            s = 0,
            o = !1;
          for (let i = 1; i < e.length; i++) {
            const a = e[i];
            if (!0 !== o) {
              if ("\\" !== a) {
                if ('"' !== a) {
                  if (1 !== s) if ("[" !== a) {
                    if ("]" === a && r > 0) r--;else if (!(r > 0)) if ("(" !== a) {
                      if (")" === a && (n--, 0 === n)) {
                        if (!0 === t && i !== e.length - 1) return;
                        return {
                          type: e[0],
                          body: e.slice(2, i),
                          end: i
                        };
                      }
                    } else n++;
                  } else r++;
                } else s = 1 === s ? 0 : 1;
              } else o = !0;
            } else o = !1;
          }
        },
        f = e => {
          let t = 0;
          const r = [];
          for (; t < e.length;) {
            const n = h(e.slice(t), !1);
            if (!n || "*" !== n.type) return;
            const s = p(n.body).map(e => e.trim());
            if (1 !== s.length) return;
            const o = m(s[0]);
            if (!o || 1 !== o.length) return;
            r.push(o), t += n.end + 1;
          }
          if (!(r.length < 1)) return r;
        },
        g = e => {
          let t = 0,
            r = e.trim(),
            n = h(r);
          for (; n;) t++, r = n.body.trim(), n = h(r);
          return t;
        },
        y = (e, t) => {
          if (!1 === t.maxExtglobRecursion) return {
            risky: !1
          };
          const r = "number" == typeof t.maxExtglobRecursion ? t.maxExtglobRecursion : n.DEFAULT_MAX_EXTGLOB_RECURSION,
            o = p(e).map(e => e.trim());
          if (o.length > 1 && (o.some(e => "" === e) || o.some(e => /^[*?]+$/.test(e)) || (e => {
            const t = e.map(m).filter(Boolean);
            for (let e = 0; e < t.length; e++) for (let r = e + 1; r < t.length; r++) {
              const n = t[e],
                s = t[r],
                o = n[0];
              if (o && n === o.repeat(n.length) && s === o.repeat(s.length) && (n === s || n.startsWith(s) || s.startsWith(n))) return !0;
            }
            return !1;
          })(o))) return {
            risky: !0
          };
          const i = [];
          let a = !1,
            c = !0;
          for (const e of o) {
            const t = f(e);
            if (t) {
              a = !0, i.push(...t);
              continue;
            }
            const n = m(e);
            if (n && 1 === n.length) i.push(n);else if (c = !1, g(e) > r) return {
              risky: !0
            };
          }
          return a ? c ? {
            risky: !0,
            safeOutput: (l = [...new Set(i)], `${1 === l.length ? s.escapeRegex(l[0]) : `[${l.map(e => s.escapeRegex(e)).join("")}]`}*`)
          } : {
            risky: !0
          } : {
            risky: !1
          };
          var l;
        },
        w = (e, t) => {
          if ("string" != typeof e) throw new TypeError("Expected a string");
          e = l[e] || e;
          const r = {
              ...t
            },
            p = "number" == typeof r.maxLength ? Math.min(o, r.maxLength) : o;
          let m = e.length;
          if (m > p) throw new SyntaxError(`Input length: ${m}, exceeds maximum allowed length: ${p}`);
          const h = {
              type: "bos",
              value: "",
              output: r.prepend || ""
            },
            f = [h],
            g = r.capture ? "" : "?:",
            v = n.globChars(r.windows),
            _ = n.extglobChars(v),
            {
              DOT_LITERAL: b,
              PLUS_LITERAL: S,
              SLASH_LITERAL: k,
              ONE_CHAR: I,
              DOTS_SLASH: x,
              NO_DOT: E,
              NO_DOT_SLASH: C,
              NO_DOTS_SLASH: T,
              QMARK: P,
              QMARK_NO_DOT: A,
              STAR: J,
              START_ANCHOR: R
            } = v,
            B = e => `(${g}(?:(?!${R}${e.dot ? x : b}).)*?)`,
            M = r.dot ? "" : E,
            q = r.dot ? P : A;
          let O = !0 === r.bash ? B(r) : J;
          r.capture && (O = `(${O})`), "boolean" == typeof r.noext && (r.noextglob = r.noext);
          const D = {
            input: e,
            index: -1,
            start: 0,
            dot: !0 === r.dot,
            consumed: "",
            output: "",
            prefix: "",
            backtrack: !1,
            negated: !1,
            brackets: 0,
            braces: 0,
            parens: 0,
            quotes: 0,
            globstar: !1,
            tokens: f
          };
          e = s.removePrefix(e, D), m = e.length;
          const N = [],
            U = [],
            F = [];
          let $,
            L = h;
          const j = () => D.index === m - 1,
            G = D.peek = (t = 1) => e[D.index + t],
            z = D.advance = () => e[++D.index] || "",
            H = () => e.slice(D.index + 1),
            W = (e = "", t = 0) => {
              D.consumed += e, D.index += t;
            },
            K = e => {
              D.output += null != e.output ? e.output : e.value, W(e.value);
            },
            V = () => {
              let e = 1;
              for (; "!" === G() && ("(" !== G(2) || "?" === G(3));) z(), D.start++, e++;
              return e % 2 != 0 && (D.negated = !0, D.start++, !0);
            },
            Y = e => {
              D[e]++, F.push(e);
            },
            Z = e => {
              D[e]--, F.pop();
            },
            Q = e => {
              if ("globstar" === L.type) {
                const t = D.braces > 0 && ("comma" === e.type || "brace" === e.type),
                  r = !0 === e.extglob || N.length && ("pipe" === e.type || "paren" === e.type);
                "slash" === e.type || "paren" === e.type || t || r || (D.output = D.output.slice(0, -L.output.length), L.type = "star", L.value = "*", L.output = O, D.output += L.output);
              }
              if (N.length && "paren" !== e.type && (N[N.length - 1].inner += e.value), (e.value || e.output) && K(e), L && "text" === L.type && "text" === e.type) return L.output = (L.output || L.value) + e.value, void (L.value += e.value);
              e.prev = L, f.push(e), L = e;
            },
            X = (e, t) => {
              const n = {
                ..._[t],
                conditions: 1,
                inner: ""
              };
              n.prev = L, n.parens = D.parens, n.output = D.output, n.startIndex = D.index, n.tokensIndex = f.length;
              const s = (r.capture ? "(" : "") + n.open;
              Y("parens"), Q({
                type: e,
                value: t,
                output: D.output ? "" : I
              }), Q({
                type: "paren",
                extglob: !0,
                value: z(),
                output: s
              }), N.push(n);
            },
            ee = n => {
              const o = e.slice(n.startIndex, D.index + 1),
                i = e.slice(n.startIndex + 2, D.index),
                a = y(i, r);
              if (("plus" === n.type || "star" === n.type) && a.risky) {
                const e = a.safeOutput ? (n.output ? "" : I) + (r.capture ? `(${a.safeOutput})` : a.safeOutput) : void 0,
                  t = f[n.tokensIndex];
                t.type = "text", t.value = o, t.output = e || s.escapeRegex(o);
                for (let e = n.tokensIndex + 1; e < f.length; e++) f[e].value = "", f[e].output = "", delete f[e].suffix;
                return D.output = n.output + t.output, D.backtrack = !0, Q({
                  type: "paren",
                  extglob: !0,
                  value: $,
                  output: ""
                }), void Z("parens");
              }
              let c,
                l = n.close + (r.capture ? ")" : "");
              if ("negate" === n.type) {
                let e = O;
                if (n.inner && n.inner.length > 1 && n.inner.includes("/") && (e = B(r)), (e !== O || j() || /^\)+$/.test(H())) && (l = n.close = `)$))${e}`), n.inner.includes("*") && (c = H()) && /^\.[^\\/.]+$/.test(c)) {
                  const r = w(c, {
                    ...t,
                    fastpaths: !1
                  }).output;
                  l = n.close = `)${r})${e})`;
                }
                "bos" === n.prev.type && (D.negatedExtglob = !0);
              }
              Q({
                type: "paren",
                extglob: !0,
                value: $,
                output: l
              }), Z("parens");
            };
          if (!1 !== r.fastpaths && !/(^[*!]|[/()[\]{}"])/.test(e)) {
            let n = !1,
              o = e.replace(c, (e, t, r, s, o, i) => "\\" === s ? (n = !0, e) : "?" === s ? t ? t + s + (o ? P.repeat(o.length) : "") : 0 === i ? q + (o ? P.repeat(o.length) : "") : P.repeat(r.length) : "." === s ? b.repeat(r.length) : "*" === s ? t ? t + s + (o ? O : "") : O : t ? e : `\\${e}`);
            return !0 === n && (o = !0 === r.unescape ? o.replace(/\\/g, "") : o.replace(/\\+/g, e => e.length % 2 == 0 ? "\\\\" : e ? "\\" : "")), o === e && !0 === r.contains ? (D.output = e, D) : (D.output = s.wrapOutput(o, D, t), D);
          }
          for (; !j();) {
            if ($ = z(), "\0" === $) continue;
            if ("\\" === $) {
              const e = G();
              if ("/" === e && !0 !== r.bash) continue;
              if ("." === e || ";" === e) continue;
              if (!e) {
                $ += "\\", Q({
                  type: "text",
                  value: $
                });
                continue;
              }
              const t = /^\\+/.exec(H());
              let n = 0;
              if (t && t[0].length > 2 && (n = t[0].length, D.index += n, n % 2 != 0 && ($ += "\\")), !0 === r.unescape ? $ = z() : $ += z(), 0 === D.brackets) {
                Q({
                  type: "text",
                  value: $
                });
                continue;
              }
            }
            if (D.brackets > 0 && ("]" !== $ || "[" === L.value || "[^" === L.value)) {
              if (!1 !== r.posix && ":" === $) {
                const e = L.value.slice(1);
                if (e.includes("[") && (L.posix = !0, e.includes(":"))) {
                  const e = L.value.lastIndexOf("["),
                    t = L.value.slice(0, e),
                    r = L.value.slice(e + 2),
                    n = i[r];
                  if (n) {
                    L.value = t + n, D.backtrack = !0, z(), h.output || 1 !== f.indexOf(L) || (h.output = I);
                    continue;
                  }
                }
              }
              ("[" === $ && ":" !== G() || "-" === $ && "]" === G()) && ($ = `\\${$}`), "]" !== $ || "[" !== L.value && "[^" !== L.value || ($ = `\\${$}`), !0 === r.posix && "!" === $ && "[" === L.value && ($ = "^"), L.value += $, K({
                value: $
              });
              continue;
            }
            if (1 === D.quotes && '"' !== $) {
              $ = s.escapeRegex($), L.value += $, K({
                value: $
              });
              continue;
            }
            if ('"' === $) {
              D.quotes = 1 === D.quotes ? 0 : 1, !0 === r.keepQuotes && Q({
                type: "text",
                value: $
              });
              continue;
            }
            if ("(" === $) {
              Y("parens"), Q({
                type: "paren",
                value: $
              });
              continue;
            }
            if (")" === $) {
              if (0 === D.parens && !0 === r.strictBrackets) throw new SyntaxError(d("opening", "("));
              const e = N[N.length - 1];
              if (e && D.parens === e.parens + 1) {
                ee(N.pop());
                continue;
              }
              Q({
                type: "paren",
                value: $,
                output: D.parens ? ")" : "\\)"
              }), Z("parens");
              continue;
            }
            if ("[" === $) {
              if (!0 !== r.nobracket && H().includes("]")) Y("brackets");else {
                if (!0 !== r.nobracket && !0 === r.strictBrackets) throw new SyntaxError(d("closing", "]"));
                $ = `\\${$}`;
              }
              Q({
                type: "bracket",
                value: $
              });
              continue;
            }
            if ("]" === $) {
              if (!0 === r.nobracket || L && "bracket" === L.type && 1 === L.value.length) {
                Q({
                  type: "text",
                  value: $,
                  output: `\\${$}`
                });
                continue;
              }
              if (0 === D.brackets) {
                if (!0 === r.strictBrackets) throw new SyntaxError(d("opening", "["));
                Q({
                  type: "text",
                  value: $,
                  output: `\\${$}`
                });
                continue;
              }
              Z("brackets");
              const e = L.value.slice(1);
              if (!0 === L.posix || "^" !== e[0] || e.includes("/") || ($ = `/${$}`), L.value += $, K({
                value: $
              }), !1 === r.literalBrackets || s.hasRegexChars(e)) continue;
              const t = s.escapeRegex(L.value);
              if (D.output = D.output.slice(0, -L.value.length), !0 === r.literalBrackets) {
                D.output += t, L.value = t;
                continue;
              }
              L.value = `(${g}${t}|${L.value})`, D.output += L.value;
              continue;
            }
            if ("{" === $ && !0 !== r.nobrace) {
              Y("braces");
              const e = {
                type: "brace",
                value: $,
                output: "(",
                outputIndex: D.output.length,
                tokensIndex: D.tokens.length
              };
              U.push(e), Q(e);
              continue;
            }
            if ("}" === $) {
              const e = U[U.length - 1];
              if (!0 === r.nobrace || !e) {
                Q({
                  type: "text",
                  value: $,
                  output: $
                });
                continue;
              }
              let t = ")";
              if (!0 === e.dots) {
                const e = f.slice(),
                  n = [];
                for (let t = e.length - 1; t >= 0 && (f.pop(), "brace" !== e[t].type); t--) "dots" !== e[t].type && n.unshift(e[t].value);
                t = u(n, r), D.backtrack = !0;
              }
              if (!0 !== e.comma && !0 !== e.dots) {
                const r = D.output.slice(0, e.outputIndex),
                  n = D.tokens.slice(e.tokensIndex);
                e.value = e.output = "\\{", $ = t = "\\}", D.output = r;
                for (const e of n) D.output += e.output || e.value;
              }
              Q({
                type: "brace",
                value: $,
                output: t
              }), Z("braces"), U.pop();
              continue;
            }
            if ("|" === $) {
              N.length > 0 && N[N.length - 1].conditions++, Q({
                type: "text",
                value: $
              });
              continue;
            }
            if ("," === $) {
              let e = $;
              const t = U[U.length - 1];
              t && "braces" === F[F.length - 1] && (t.comma = !0, e = "|"), Q({
                type: "comma",
                value: $,
                output: e
              });
              continue;
            }
            if ("/" === $) {
              if ("dot" === L.type && D.index === D.start + 1) {
                D.start = D.index + 1, D.consumed = "", D.output = "", f.pop(), L = h;
                continue;
              }
              Q({
                type: "slash",
                value: $,
                output: k
              });
              continue;
            }
            if ("." === $) {
              if (D.braces > 0 && "dot" === L.type) {
                "." === L.value && (L.output = b);
                const e = U[U.length - 1];
                L.type = "dots", L.output += $, L.value += $, e.dots = !0;
                continue;
              }
              if (D.braces + D.parens === 0 && "bos" !== L.type && "slash" !== L.type) {
                Q({
                  type: "text",
                  value: $,
                  output: b
                });
                continue;
              }
              Q({
                type: "dot",
                value: $,
                output: b
              });
              continue;
            }
            if ("?" === $) {
              if (!(L && "(" === L.value) && !0 !== r.noextglob && "(" === G() && "?" !== G(2)) {
                X("qmark", $);
                continue;
              }
              if (L && "paren" === L.type) {
                const e = G();
                let t = $;
                ("(" === L.value && !/[!=<:]/.test(e) || "<" === e && !/<([!=]|\w+>)/.test(H())) && (t = `\\${$}`), Q({
                  type: "text",
                  value: $,
                  output: t
                });
                continue;
              }
              if (!0 !== r.dot && ("slash" === L.type || "bos" === L.type)) {
                Q({
                  type: "qmark",
                  value: $,
                  output: A
                });
                continue;
              }
              Q({
                type: "qmark",
                value: $,
                output: P
              });
              continue;
            }
            if ("!" === $) {
              if (!0 !== r.noextglob && "(" === G() && ("?" !== G(2) || !/[!=<:]/.test(G(3)))) {
                X("negate", $);
                continue;
              }
              if (!0 !== r.nonegate && 0 === D.index) {
                V();
                continue;
              }
            }
            if ("+" === $) {
              if (!0 !== r.noextglob && "(" === G() && "?" !== G(2)) {
                X("plus", $);
                continue;
              }
              if (L && "(" === L.value || !1 === r.regex) {
                Q({
                  type: "plus",
                  value: $,
                  output: S
                });
                continue;
              }
              if (L && ("bracket" === L.type || "paren" === L.type || "brace" === L.type) || D.parens > 0) {
                Q({
                  type: "plus",
                  value: $
                });
                continue;
              }
              Q({
                type: "plus",
                value: S
              });
              continue;
            }
            if ("@" === $) {
              if (!0 !== r.noextglob && "(" === G() && "?" !== G(2)) {
                Q({
                  type: "at",
                  extglob: !0,
                  value: $,
                  output: ""
                });
                continue;
              }
              Q({
                type: "text",
                value: $
              });
              continue;
            }
            if ("*" !== $) {
              "$" !== $ && "^" !== $ || ($ = `\\${$}`);
              const e = a.exec(H());
              e && ($ += e[0], D.index += e[0].length), Q({
                type: "text",
                value: $
              });
              continue;
            }
            if (L && ("globstar" === L.type || !0 === L.star)) {
              L.type = "star", L.star = !0, L.value += $, L.output = O, D.backtrack = !0, D.globstar = !0, W($);
              continue;
            }
            let t = H();
            if (!0 !== r.noextglob && /^\([^?]/.test(t)) {
              X("star", $);
              continue;
            }
            if ("star" === L.type) {
              if (!0 === r.noglobstar) {
                W($);
                continue;
              }
              const n = L.prev,
                s = n.prev,
                o = "slash" === n.type || "bos" === n.type,
                i = s && ("star" === s.type || "globstar" === s.type);
              if (!0 === r.bash && (!o || t[0] && "/" !== t[0])) {
                Q({
                  type: "star",
                  value: $,
                  output: ""
                });
                continue;
              }
              const a = D.braces > 0 && ("comma" === n.type || "brace" === n.type),
                c = N.length && ("pipe" === n.type || "paren" === n.type);
              if (!o && "paren" !== n.type && !a && !c) {
                Q({
                  type: "star",
                  value: $,
                  output: ""
                });
                continue;
              }
              for (; "/**" === t.slice(0, 3);) {
                const r = e[D.index + 4];
                if (r && "/" !== r) break;
                t = t.slice(3), W("/**", 3);
              }
              if ("bos" === n.type && j()) {
                L.type = "globstar", L.value += $, L.output = B(r), D.output = L.output, D.globstar = !0, W($);
                continue;
              }
              if ("slash" === n.type && "bos" !== n.prev.type && !i && j()) {
                D.output = D.output.slice(0, -(n.output + L.output).length), n.output = `(?:${n.output}`, L.type = "globstar", L.output = B(r) + (r.strictSlashes ? ")" : "|$)"), L.value += $, D.globstar = !0, D.output += n.output + L.output, W($);
                continue;
              }
              if ("slash" === n.type && "bos" !== n.prev.type && "/" === t[0]) {
                const e = void 0 !== t[1] ? "|$" : "";
                D.output = D.output.slice(0, -(n.output + L.output).length), n.output = `(?:${n.output}`, L.type = "globstar", L.output = `${B(r)}${k}|${k}${e})`, L.value += $, D.output += n.output + L.output, D.globstar = !0, W($ + z()), Q({
                  type: "slash",
                  value: "/",
                  output: ""
                });
                continue;
              }
              if ("bos" === n.type && "/" === t[0]) {
                L.type = "globstar", L.value += $, L.output = `(?:^|${k}|${B(r)}${k})`, D.output = L.output, D.globstar = !0, W($ + z()), Q({
                  type: "slash",
                  value: "/",
                  output: ""
                });
                continue;
              }
              D.output = D.output.slice(0, -L.output.length), L.type = "globstar", L.output = B(r), L.value += $, D.output += L.output, D.globstar = !0, W($);
              continue;
            }
            const n = {
              type: "star",
              value: $,
              output: O
            };
            !0 !== r.bash ? !L || "bracket" !== L.type && "paren" !== L.type || !0 !== r.regex ? (D.index !== D.start && "slash" !== L.type && "dot" !== L.type || ("dot" === L.type ? (D.output += C, L.output += C) : !0 === r.dot ? (D.output += T, L.output += T) : (D.output += M, L.output += M), "*" !== G() && (D.output += I, L.output += I)), Q(n)) : (n.output = $, Q(n)) : (n.output = ".*?", "bos" !== L.type && "slash" !== L.type || (n.output = M + n.output), Q(n));
          }
          for (; D.brackets > 0;) {
            if (!0 === r.strictBrackets) throw new SyntaxError(d("closing", "]"));
            D.output = s.escapeLast(D.output, "["), Z("brackets");
          }
          for (; D.parens > 0;) {
            if (!0 === r.strictBrackets) throw new SyntaxError(d("closing", ")"));
            D.output = s.escapeLast(D.output, "("), Z("parens");
          }
          for (; D.braces > 0;) {
            if (!0 === r.strictBrackets) throw new SyntaxError(d("closing", "}"));
            D.output = s.escapeLast(D.output, "{"), Z("braces");
          }
          if (!0 === r.strictSlashes || "star" !== L.type && "bracket" !== L.type || Q({
            type: "maybe_slash",
            value: "",
            output: `${k}?`
          }), !0 === D.backtrack) {
            D.output = "";
            for (const e of D.tokens) D.output += null != e.output ? e.output : e.value, e.suffix && (D.output += e.suffix);
          }
          return D;
        };
      w.fastpaths = (e, t) => {
        const r = {
            ...t
          },
          i = "number" == typeof r.maxLength ? Math.min(o, r.maxLength) : o,
          a = e.length;
        if (a > i) throw new SyntaxError(`Input length: ${a}, exceeds maximum allowed length: ${i}`);
        e = l[e] || e;
        const {
            DOT_LITERAL: c,
            SLASH_LITERAL: u,
            ONE_CHAR: d,
            DOTS_SLASH: p,
            NO_DOT: m,
            NO_DOTS: h,
            NO_DOTS_SLASH: f,
            STAR: g,
            START_ANCHOR: y
          } = n.globChars(r.windows),
          w = r.dot ? h : m,
          v = r.dot ? f : m,
          _ = r.capture ? "" : "?:";
        let b = !0 === r.bash ? ".*?" : g;
        r.capture && (b = `(${b})`);
        const S = e => !0 === e.noglobstar ? b : `(${_}(?:(?!${y}${e.dot ? p : c}).)*?)`,
          k = e => {
            switch (e) {
              case "*":
                return `${w}${d}${b}`;
              case ".*":
                return `${c}${d}${b}`;
              case "*.*":
                return `${w}${b}${c}${d}${b}`;
              case "*/*":
                return `${w}${b}${u}${d}${v}${b}`;
              case "**":
                return w + S(r);
              case "**/*":
                return `(?:${w}${S(r)}${u})?${v}${d}${b}`;
              case "**/*.*":
                return `(?:${w}${S(r)}${u})?${v}${b}${c}${d}${b}`;
              case "**/.*":
                return `(?:${w}${S(r)}${u})?${c}${d}${b}`;
              default:
                {
                  const t = /^(.*?)\.(\w+)$/.exec(e);
                  if (!t) return;
                  const r = k(t[1]);
                  if (!r) return;
                  return r + c + t[2];
                }
            }
          },
          I = s.removePrefix(e, {
            negated: !1,
            prefix: ""
          });
        let x = k(I);
        return x && !0 !== r.strictSlashes && (x += `${u}?`), x;
      }, e.exports = w;
    }