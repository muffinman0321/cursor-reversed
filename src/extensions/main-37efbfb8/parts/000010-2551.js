2551(e, a, n) {
      "use strict";

      const t = n(5177),
        s = n(9853),
        {
          MAX_LENGTH: o,
          POSIX_REGEX_SOURCE: r,
          REGEX_NON_SPECIAL_CHARS: i,
          REGEX_SPECIAL_CHARS_BACKREF: m,
          REPLACEMENTS: d
        } = t,
        l = (e, a) => {
          if ("function" == typeof a.expandRange) return a.expandRange(...e, a);
          e.sort();
          const n = `[${e.join("-")}]`;
          try {
            new RegExp(n);
          } catch (a) {
            return e.map(e => s.escapeRegex(e)).join("..");
          }
          return n;
        },
        p = (e, a) => `Missing ${e}: "${a}" - use "\\\\${a}" to match literal characters`,
        c = e => {
          const a = [];
          let n = 0,
            t = 0,
            s = 0,
            o = "",
            r = !1;
          for (const i of e) if (!0 !== r) {
            if ("\\" !== i) {
              if ('"' !== i) {
                if (0 === s) if ("[" === i) n++;else if ("]" === i && n > 0) n--;else if (0 === n) if ("(" === i) t++;else if (")" === i && t > 0) t--;else if ("|" === i && 0 === t) {
                  a.push(o), o = "";
                  continue;
                }
                o += i;
              } else s = 1 === s ? 0 : 1, o += i;
            } else o += i, r = !0;
          } else o += i, r = !1;
          return a.push(o), a;
        },
        u = e => {
          let a = e.trim(),
            n = !0;
          for (; !0 === n;) n = !1, /^@\([^\\()[\]{}|]+\)$/.test(a) && (a = a.slice(2, -1), n = !0);
          if ((e => {
            let a = !1;
            for (const n of e) if (!0 !== a) {
              if ("\\" !== n) {
                if (/[?*+@!()[\]{}]/.test(n)) return !1;
              } else a = !0;
            } else a = !1;
            return !0;
          })(a)) return a.replace(/\\(.)/g, "$1");
        },
        T = (e, a = !0) => {
          if ("+" !== e[0] && "*" !== e[0] || "(" !== e[1]) return;
          let n = 0,
            t = 0,
            s = 0,
            o = !1;
          for (let r = 1; r < e.length; r++) {
            const i = e[r];
            if (!0 !== o) {
              if ("\\" !== i) {
                if ('"' !== i) {
                  if (1 !== s) if ("[" !== i) {
                    if ("]" === i && n > 0) n--;else if (!(n > 0)) if ("(" !== i) {
                      if (")" === i && (t--, 0 === t)) {
                        if (!0 === a && r !== e.length - 1) return;
                        return {
                          type: e[0],
                          body: e.slice(2, r),
                          end: r
                        };
                      }
                    } else t++;
                  } else n++;
                } else s = 1 === s ? 0 : 1;
              } else o = !0;
            } else o = !1;
          }
        },
        _ = e => {
          let a = 0;
          const n = [];
          for (; a < e.length;) {
            const t = T(e.slice(a), !1);
            if (!t || "*" !== t.type) return;
            const s = c(t.body).map(e => e.trim());
            if (1 !== s.length) return;
            const o = u(s[0]);
            if (!o || 1 !== o.length) return;
            n.push(o), a += t.end + 1;
          }
          if (n.length < 1) return;
          return `${1 === n.length ? s.escapeRegex(n[0]) : `[${n.map(e => s.escapeRegex(e)).join("")}]`}*`;
        },
        g = e => {
          let a = 0,
            n = e.trim(),
            t = T(n);
          for (; t;) a++, n = t.body.trim(), t = T(n);
          return a;
        },
        k = (e, a) => {
          if (!1 === a.maxExtglobRecursion) return {
            risky: !1
          };
          const n = "number" == typeof a.maxExtglobRecursion ? a.maxExtglobRecursion : t.DEFAULT_MAX_EXTGLOB_RECURSION,
            s = c(e).map(e => e.trim());
          if (s.length > 1 && (s.some(e => "" === e) || s.some(e => /^[*?]+$/.test(e)) || (e => {
            const a = e.map(u).filter(Boolean);
            for (let e = 0; e < a.length; e++) for (let n = e + 1; n < a.length; n++) {
              const t = a[e],
                s = a[n],
                o = t[0];
              if (o && t === o.repeat(t.length) && s === o.repeat(s.length) && (t === s || t.startsWith(s) || s.startsWith(t))) return !0;
            }
            return !1;
          })(s))) return {
            risky: !0
          };
          for (const e of s) {
            const a = _(e);
            if (a) return {
              risky: !0,
              safeOutput: a
            };
            if (g(e) > n) return {
              risky: !0
            };
          }
          return {
            risky: !1
          };
        },
        h = (e, a) => {
          if ("string" != typeof e) throw new TypeError("Expected a string");
          e = d[e] || e;
          const n = {
              ...a
            },
            c = "number" == typeof n.maxLength ? Math.min(o, n.maxLength) : o;
          let u = e.length;
          if (u > c) throw new SyntaxError(`Input length: ${u}, exceeds maximum allowed length: ${c}`);
          const T = {
              type: "bos",
              value: "",
              output: n.prepend || ""
            },
            _ = [T],
            g = n.capture ? "" : "?:",
            f = s.isWindows(a),
            v = t.globChars(f),
            E = t.extglobChars(v),
            {
              DOT_LITERAL: y,
              PLUS_LITERAL: S,
              SLASH_LITERAL: R,
              ONE_CHAR: N,
              DOTS_SLASH: C,
              NO_DOT: I,
              NO_DOT_SLASH: b,
              NO_DOTS_SLASH: w,
              QMARK: A,
              QMARK_NO_DOT: O,
              STAR: M,
              START_ANCHOR: P
            } = v,
            D = e => `(${g}(?:(?!${P}${e.dot ? C : y}).)*?)`,
            U = n.dot ? "" : I,
            F = n.dot ? A : O;
          let L = !0 === n.bash ? D(n) : M;
          n.capture && (L = `(${L})`), "boolean" == typeof n.noext && (n.noextglob = n.noext);
          const x = {
            input: e,
            index: -1,
            start: 0,
            dot: !0 === n.dot,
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
            tokens: _
          };
          e = s.removePrefix(e, x), u = e.length;
          const G = [],
            B = [],
            q = [];
          let V,
            W = T;
          const H = () => x.index === u - 1,
            $ = x.peek = (a = 1) => e[x.index + a],
            K = x.advance = () => e[++x.index] || "",
            j = () => e.slice(x.index + 1),
            Y = (e = "", a = 0) => {
              x.consumed += e, x.index += a;
            },
            J = e => {
              x.output += null != e.output ? e.output : e.value, Y(e.value);
            },
            z = () => {
              let e = 1;
              for (; "!" === $() && ("(" !== $(2) || "?" === $(3));) K(), x.start++, e++;
              return e % 2 != 0 && (x.negated = !0, x.start++, !0);
            },
            X = e => {
              x[e]++, q.push(e);
            },
            Q = e => {
              x[e]--, q.pop();
            },
            Z = e => {
              if ("globstar" === W.type) {
                const a = x.braces > 0 && ("comma" === e.type || "brace" === e.type),
                  n = !0 === e.extglob || G.length && ("pipe" === e.type || "paren" === e.type);
                "slash" === e.type || "paren" === e.type || a || n || (x.output = x.output.slice(0, -W.output.length), W.type = "star", W.value = "*", W.output = L, x.output += W.output);
              }
              if (G.length && "paren" !== e.type && (G[G.length - 1].inner += e.value), (e.value || e.output) && J(e), W && "text" === W.type && "text" === e.type) return W.value += e.value, void (W.output = (W.output || "") + e.value);
              e.prev = W, _.push(e), W = e;
            },
            ee = (e, a) => {
              const t = {
                ...E[a],
                conditions: 1,
                inner: ""
              };
              t.prev = W, t.parens = x.parens, t.output = x.output, t.startIndex = x.index, t.tokensIndex = _.length;
              const s = (n.capture ? "(" : "") + t.open;
              X("parens"), Z({
                type: e,
                value: a,
                output: x.output ? "" : N
              }), Z({
                type: "paren",
                extglob: !0,
                value: K(),
                output: s
              }), G.push(t);
            },
            ae = t => {
              const o = e.slice(t.startIndex, x.index + 1),
                r = e.slice(t.startIndex + 2, x.index),
                i = k(r, n);
              if (("plus" === t.type || "star" === t.type) && i.risky) {
                const e = i.safeOutput ? (t.output ? "" : N) + (n.capture ? `(${i.safeOutput})` : i.safeOutput) : void 0,
                  a = _[t.tokensIndex];
                a.type = "text", a.value = o, a.output = e || s.escapeRegex(o);
                for (let e = t.tokensIndex + 1; e < _.length; e++) _[e].value = "", _[e].output = "", delete _[e].suffix;
                return x.output = t.output + a.output, x.backtrack = !0, Z({
                  type: "paren",
                  extglob: !0,
                  value: V,
                  output: ""
                }), void Q("parens");
              }
              let m,
                d = t.close + (n.capture ? ")" : "");
              if ("negate" === t.type) {
                let e = L;
                if (t.inner && t.inner.length > 1 && t.inner.includes("/") && (e = D(n)), (e !== L || H() || /^\)+$/.test(j())) && (d = t.close = `)$))${e}`), t.inner.includes("*") && (m = j()) && /^\.[^\\/.]+$/.test(m)) {
                  const n = h(m, {
                    ...a,
                    fastpaths: !1
                  }).output;
                  d = t.close = `)${n})${e})`;
                }
                "bos" === t.prev.type && (x.negatedExtglob = !0);
              }
              Z({
                type: "paren",
                extglob: !0,
                value: V,
                output: d
              }), Q("parens");
            };
          if (!1 !== n.fastpaths && !/(^[*!]|[/()[\]{}"])/.test(e)) {
            let t = !1,
              o = e.replace(m, (e, a, n, s, o, r) => "\\" === s ? (t = !0, e) : "?" === s ? a ? a + s + (o ? A.repeat(o.length) : "") : 0 === r ? F + (o ? A.repeat(o.length) : "") : A.repeat(n.length) : "." === s ? y.repeat(n.length) : "*" === s ? a ? a + s + (o ? L : "") : L : a ? e : `\\${e}`);
            return !0 === t && (o = !0 === n.unescape ? o.replace(/\\/g, "") : o.replace(/\\+/g, e => e.length % 2 == 0 ? "\\\\" : e ? "\\" : "")), o === e && !0 === n.contains ? (x.output = e, x) : (x.output = s.wrapOutput(o, x, a), x);
          }
          for (; !H();) {
            if (V = K(), "\0" === V) continue;
            if ("\\" === V) {
              const e = $();
              if ("/" === e && !0 !== n.bash) continue;
              if ("." === e || ";" === e) continue;
              if (!e) {
                V += "\\", Z({
                  type: "text",
                  value: V
                });
                continue;
              }
              const a = /^\\+/.exec(j());
              let t = 0;
              if (a && a[0].length > 2 && (t = a[0].length, x.index += t, t % 2 != 0 && (V += "\\")), !0 === n.unescape ? V = K() : V += K(), 0 === x.brackets) {
                Z({
                  type: "text",
                  value: V
                });
                continue;
              }
            }
            if (x.brackets > 0 && ("]" !== V || "[" === W.value || "[^" === W.value)) {
              if (!1 !== n.posix && ":" === V) {
                const e = W.value.slice(1);
                if (e.includes("[") && (W.posix = !0, e.includes(":"))) {
                  const e = W.value.lastIndexOf("["),
                    a = W.value.slice(0, e),
                    n = W.value.slice(e + 2),
                    t = r[n];
                  if (t) {
                    W.value = a + t, x.backtrack = !0, K(), T.output || 1 !== _.indexOf(W) || (T.output = N);
                    continue;
                  }
                }
              }
              ("[" === V && ":" !== $() || "-" === V && "]" === $()) && (V = `\\${V}`), "]" !== V || "[" !== W.value && "[^" !== W.value || (V = `\\${V}`), !0 === n.posix && "!" === V && "[" === W.value && (V = "^"), W.value += V, J({
                value: V
              });
              continue;
            }
            if (1 === x.quotes && '"' !== V) {
              V = s.escapeRegex(V), W.value += V, J({
                value: V
              });
              continue;
            }
            if ('"' === V) {
              x.quotes = 1 === x.quotes ? 0 : 1, !0 === n.keepQuotes && Z({
                type: "text",
                value: V
              });
              continue;
            }
            if ("(" === V) {
              X("parens"), Z({
                type: "paren",
                value: V
              });
              continue;
            }
            if (")" === V) {
              if (0 === x.parens && !0 === n.strictBrackets) throw new SyntaxError(p("opening", "("));
              const e = G[G.length - 1];
              if (e && x.parens === e.parens + 1) {
                ae(G.pop());
                continue;
              }
              Z({
                type: "paren",
                value: V,
                output: x.parens ? ")" : "\\)"
              }), Q("parens");
              continue;
            }
            if ("[" === V) {
              if (!0 !== n.nobracket && j().includes("]")) X("brackets");else {
                if (!0 !== n.nobracket && !0 === n.strictBrackets) throw new SyntaxError(p("closing", "]"));
                V = `\\${V}`;
              }
              Z({
                type: "bracket",
                value: V
              });
              continue;
            }
            if ("]" === V) {
              if (!0 === n.nobracket || W && "bracket" === W.type && 1 === W.value.length) {
                Z({
                  type: "text",
                  value: V,
                  output: `\\${V}`
                });
                continue;
              }
              if (0 === x.brackets) {
                if (!0 === n.strictBrackets) throw new SyntaxError(p("opening", "["));
                Z({
                  type: "text",
                  value: V,
                  output: `\\${V}`
                });
                continue;
              }
              Q("brackets");
              const e = W.value.slice(1);
              if (!0 === W.posix || "^" !== e[0] || e.includes("/") || (V = `/${V}`), W.value += V, J({
                value: V
              }), !1 === n.literalBrackets || s.hasRegexChars(e)) continue;
              const a = s.escapeRegex(W.value);
              if (x.output = x.output.slice(0, -W.value.length), !0 === n.literalBrackets) {
                x.output += a, W.value = a;
                continue;
              }
              W.value = `(${g}${a}|${W.value})`, x.output += W.value;
              continue;
            }
            if ("{" === V && !0 !== n.nobrace) {
              X("braces");
              const e = {
                type: "brace",
                value: V,
                output: "(",
                outputIndex: x.output.length,
                tokensIndex: x.tokens.length
              };
              B.push(e), Z(e);
              continue;
            }
            if ("}" === V) {
              const e = B[B.length - 1];
              if (!0 === n.nobrace || !e) {
                Z({
                  type: "text",
                  value: V,
                  output: V
                });
                continue;
              }
              let a = ")";
              if (!0 === e.dots) {
                const e = _.slice(),
                  t = [];
                for (let a = e.length - 1; a >= 0 && (_.pop(), "brace" !== e[a].type); a--) "dots" !== e[a].type && t.unshift(e[a].value);
                a = l(t, n), x.backtrack = !0;
              }
              if (!0 !== e.comma && !0 !== e.dots) {
                const n = x.output.slice(0, e.outputIndex),
                  t = x.tokens.slice(e.tokensIndex);
                e.value = e.output = "\\{", V = a = "\\}", x.output = n;
                for (const e of t) x.output += e.output || e.value;
              }
              Z({
                type: "brace",
                value: V,
                output: a
              }), Q("braces"), B.pop();
              continue;
            }
            if ("|" === V) {
              G.length > 0 && G[G.length - 1].conditions++, Z({
                type: "text",
                value: V
              });
              continue;
            }
            if ("," === V) {
              let e = V;
              const a = B[B.length - 1];
              a && "braces" === q[q.length - 1] && (a.comma = !0, e = "|"), Z({
                type: "comma",
                value: V,
                output: e
              });
              continue;
            }
            if ("/" === V) {
              if ("dot" === W.type && x.index === x.start + 1) {
                x.start = x.index + 1, x.consumed = "", x.output = "", _.pop(), W = T;
                continue;
              }
              Z({
                type: "slash",
                value: V,
                output: R
              });
              continue;
            }
            if ("." === V) {
              if (x.braces > 0 && "dot" === W.type) {
                "." === W.value && (W.output = y);
                const e = B[B.length - 1];
                W.type = "dots", W.output += V, W.value += V, e.dots = !0;
                continue;
              }
              if (x.braces + x.parens === 0 && "bos" !== W.type && "slash" !== W.type) {
                Z({
                  type: "text",
                  value: V,
                  output: y
                });
                continue;
              }
              Z({
                type: "dot",
                value: V,
                output: y
              });
              continue;
            }
            if ("?" === V) {
              if (!(W && "(" === W.value) && !0 !== n.noextglob && "(" === $() && "?" !== $(2)) {
                ee("qmark", V);
                continue;
              }
              if (W && "paren" === W.type) {
                const e = $();
                let a = V;
                if ("<" === e && !s.supportsLookbehinds()) throw new Error("Node.js v10 or higher is required for regex lookbehinds");
                ("(" === W.value && !/[!=<:]/.test(e) || "<" === e && !/<([!=]|\w+>)/.test(j())) && (a = `\\${V}`), Z({
                  type: "text",
                  value: V,
                  output: a
                });
                continue;
              }
              if (!0 !== n.dot && ("slash" === W.type || "bos" === W.type)) {
                Z({
                  type: "qmark",
                  value: V,
                  output: O
                });
                continue;
              }
              Z({
                type: "qmark",
                value: V,
                output: A
              });
              continue;
            }
            if ("!" === V) {
              if (!0 !== n.noextglob && "(" === $() && ("?" !== $(2) || !/[!=<:]/.test($(3)))) {
                ee("negate", V);
                continue;
              }
              if (!0 !== n.nonegate && 0 === x.index) {
                z();
                continue;
              }
            }
            if ("+" === V) {
              if (!0 !== n.noextglob && "(" === $() && "?" !== $(2)) {
                ee("plus", V);
                continue;
              }
              if (W && "(" === W.value || !1 === n.regex) {
                Z({
                  type: "plus",
                  value: V,
                  output: S
                });
                continue;
              }
              if (W && ("bracket" === W.type || "paren" === W.type || "brace" === W.type) || x.parens > 0) {
                Z({
                  type: "plus",
                  value: V
                });
                continue;
              }
              Z({
                type: "plus",
                value: S
              });
              continue;
            }
            if ("@" === V) {
              if (!0 !== n.noextglob && "(" === $() && "?" !== $(2)) {
                Z({
                  type: "at",
                  extglob: !0,
                  value: V,
                  output: ""
                });
                continue;
              }
              Z({
                type: "text",
                value: V
              });
              continue;
            }
            if ("*" !== V) {
              "$" !== V && "^" !== V || (V = `\\${V}`);
              const e = i.exec(j());
              e && (V += e[0], x.index += e[0].length), Z({
                type: "text",
                value: V
              });
              continue;
            }
            if (W && ("globstar" === W.type || !0 === W.star)) {
              W.type = "star", W.star = !0, W.value += V, W.output = L, x.backtrack = !0, x.globstar = !0, Y(V);
              continue;
            }
            let a = j();
            if (!0 !== n.noextglob && /^\([^?]/.test(a)) {
              ee("star", V);
              continue;
            }
            if ("star" === W.type) {
              if (!0 === n.noglobstar) {
                Y(V);
                continue;
              }
              const t = W.prev,
                s = t.prev,
                o = "slash" === t.type || "bos" === t.type,
                r = s && ("star" === s.type || "globstar" === s.type);
              if (!0 === n.bash && (!o || a[0] && "/" !== a[0])) {
                Z({
                  type: "star",
                  value: V,
                  output: ""
                });
                continue;
              }
              const i = x.braces > 0 && ("comma" === t.type || "brace" === t.type),
                m = G.length && ("pipe" === t.type || "paren" === t.type);
              if (!o && "paren" !== t.type && !i && !m) {
                Z({
                  type: "star",
                  value: V,
                  output: ""
                });
                continue;
              }
              for (; "/**" === a.slice(0, 3);) {
                const n = e[x.index + 4];
                if (n && "/" !== n) break;
                a = a.slice(3), Y("/**", 3);
              }
              if ("bos" === t.type && H()) {
                W.type = "globstar", W.value += V, W.output = D(n), x.output = W.output, x.globstar = !0, Y(V);
                continue;
              }
              if ("slash" === t.type && "bos" !== t.prev.type && !r && H()) {
                x.output = x.output.slice(0, -(t.output + W.output).length), t.output = `(?:${t.output}`, W.type = "globstar", W.output = D(n) + (n.strictSlashes ? ")" : "|$)"), W.value += V, x.globstar = !0, x.output += t.output + W.output, Y(V);
                continue;
              }
              if ("slash" === t.type && "bos" !== t.prev.type && "/" === a[0]) {
                const e = void 0 !== a[1] ? "|$" : "";
                x.output = x.output.slice(0, -(t.output + W.output).length), t.output = `(?:${t.output}`, W.type = "globstar", W.output = `${D(n)}${R}|${R}${e})`, W.value += V, x.output += t.output + W.output, x.globstar = !0, Y(V + K()), Z({
                  type: "slash",
                  value: "/",
                  output: ""
                });
                continue;
              }
              if ("bos" === t.type && "/" === a[0]) {
                W.type = "globstar", W.value += V, W.output = `(?:^|${R}|${D(n)}${R})`, x.output = W.output, x.globstar = !0, Y(V + K()), Z({
                  type: "slash",
                  value: "/",
                  output: ""
                });
                continue;
              }
              x.output = x.output.slice(0, -W.output.length), W.type = "globstar", W.output = D(n), W.value += V, x.output += W.output, x.globstar = !0, Y(V);
              continue;
            }
            const t = {
              type: "star",
              value: V,
              output: L
            };
            !0 !== n.bash ? !W || "bracket" !== W.type && "paren" !== W.type || !0 !== n.regex ? (x.index !== x.start && "slash" !== W.type && "dot" !== W.type || ("dot" === W.type ? (x.output += b, W.output += b) : !0 === n.dot ? (x.output += w, W.output += w) : (x.output += U, W.output += U), "*" !== $() && (x.output += N, W.output += N)), Z(t)) : (t.output = V, Z(t)) : (t.output = ".*?", "bos" !== W.type && "slash" !== W.type || (t.output = U + t.output), Z(t));
          }
          for (; x.brackets > 0;) {
            if (!0 === n.strictBrackets) throw new SyntaxError(p("closing", "]"));
            x.output = s.escapeLast(x.output, "["), Q("brackets");
          }
          for (; x.parens > 0;) {
            if (!0 === n.strictBrackets) throw new SyntaxError(p("closing", ")"));
            x.output = s.escapeLast(x.output, "("), Q("parens");
          }
          for (; x.braces > 0;) {
            if (!0 === n.strictBrackets) throw new SyntaxError(p("closing", "}"));
            x.output = s.escapeLast(x.output, "{"), Q("braces");
          }
          if (!0 === n.strictSlashes || "star" !== W.type && "bracket" !== W.type || Z({
            type: "maybe_slash",
            value: "",
            output: `${R}?`
          }), !0 === x.backtrack) {
            x.output = "";
            for (const e of x.tokens) x.output += null != e.output ? e.output : e.value, e.suffix && (x.output += e.suffix);
          }
          return x;
        };
      h.fastpaths = (e, a) => {
        const n = {
            ...a
          },
          r = "number" == typeof n.maxLength ? Math.min(o, n.maxLength) : o,
          i = e.length;
        if (i > r) throw new SyntaxError(`Input length: ${i}, exceeds maximum allowed length: ${r}`);
        e = d[e] || e;
        const m = s.isWindows(a),
          {
            DOT_LITERAL: l,
            SLASH_LITERAL: p,
            ONE_CHAR: c,
            DOTS_SLASH: u,
            NO_DOT: T,
            NO_DOTS: _,
            NO_DOTS_SLASH: g,
            STAR: k,
            START_ANCHOR: h
          } = t.globChars(m),
          f = n.dot ? _ : T,
          v = n.dot ? g : T,
          E = n.capture ? "" : "?:";
        let y = !0 === n.bash ? ".*?" : k;
        n.capture && (y = `(${y})`);
        const S = e => !0 === e.noglobstar ? y : `(${E}(?:(?!${h}${e.dot ? u : l}).)*?)`,
          R = e => {
            switch (e) {
              case "*":
                return `${f}${c}${y}`;
              case ".*":
                return `${l}${c}${y}`;
              case "*.*":
                return `${f}${y}${l}${c}${y}`;
              case "*/*":
                return `${f}${y}${p}${c}${v}${y}`;
              case "**":
                return f + S(n);
              case "**/*":
                return `(?:${f}${S(n)}${p})?${v}${c}${y}`;
              case "**/*.*":
                return `(?:${f}${S(n)}${p})?${v}${y}${l}${c}${y}`;
              case "**/.*":
                return `(?:${f}${S(n)}${p})?${l}${c}${y}`;
              default:
                {
                  const a = /^(.*?)\.(\w+)$/.exec(e);
                  if (!a) return;
                  const n = R(a[1]);
                  if (!n) return;
                  return n + l + a[2];
                }
            }
          },
          N = s.removePrefix(e, {
            negated: !1,
            prefix: ""
          });
        let C = R(N);
        return C && !0 !== n.strictSlashes && (C += `${p}?`), C;
      }, e.exports = h;
    },
    5794(e, a, n) {
      "use strict";

      const t = n(6928),
        s = n(8155),
        o = n(2551),
        r = n(9853),
        i = n(5177),
        m = (e, a, n = !1) => {
          if (Array.isArray(e)) {
            const t = e.map(e => m(e, a, n)),
              s = e => {
                for (const a of t) {
                  const n = a(e);
                  if (n) return n;
                }
                return !1;
              };
            return s;
          }
          const t = (s = e) && "object" == typeof s && !Array.isArray(s) && e.tokens && e.input;
          var s;
          if ("" === e || "string" != typeof e && !t) throw new TypeError("Expected pattern to be a non-empty string");
          const o = a || {},
            i = r.isWindows(a),
            d = t ? m.compileRe(e, a) : m.makeRe(e, a, !1, !0),
            l = d.state;
          delete d.state;
          let p = () => !1;
          if (o.ignore) {
            const e = {
              ...a,
              ignore: null,
              onMatch: null,
              onResult: null
            };
            p = m(o.ignore, e, n);
          }
          const c = (n, t = !1) => {
            const {
                isMatch: s,
                match: r,
                output: c
              } = m.test(n, d, a, {
                glob: e,
                posix: i
              }),
              u = {
                glob: e,
                state: l,
                regex: d,
                posix: i,
                input: n,
                output: c,
                match: r,
                isMatch: s
              };
            return "function" == typeof o.onResult && o.onResult(u), !1 === s ? (u.isMatch = !1, !!t && u) : p(n) ? ("function" == typeof o.onIgnore && o.onIgnore(u), u.isMatch = !1, !!t && u) : ("function" == typeof o.onMatch && o.onMatch(u), !t || u);
          };
          return n && (c.state = l), c;
        };
      m.test = (e, a, n, {
        glob: t,
        posix: s
      } = {}) => {
        if ("string" != typeof e) throw new TypeError("Expected input to be a string");
        if ("" === e) return {
          isMatch: !1,
          output: ""
        };
        const o = n || {},
          i = o.format || (s ? r.toPosixSlashes : null);
        let d = e === t,
          l = d && i ? i(e) : e;
        return !1 === d && (l = i ? i(e) : e, d = l === t), !1 !== d && !0 !== o.capture || (d = !0 === o.matchBase || !0 === o.basename ? m.matchBase(e, a, n, s) : a.exec(l)), {
          isMatch: Boolean(d),
          match: d,
          output: l
        };
      }, m.matchBase = (e, a, n, s = r.isWindows(n)) => (a instanceof RegExp ? a : m.makeRe(a, n)).test(t.basename(e)), m.isMatch = (e, a, n) => m(a, n)(e), m.parse = (e, a) => Array.isArray(e) ? e.map(e => m.parse(e, a)) : o(e, {
        ...a,
        fastpaths: !1
      }), m.scan = (e, a) => s(e, a), m.compileRe = (e, a, n = !1, t = !1) => {
        if (!0 === n) return e.output;
        const s = a || {},
          o = s.contains ? "" : "^",
          r = s.contains ? "" : "$";
        let i = `${o}(?:${e.output})${r}`;
        e && !0 === e.negated && (i = `^(?!${i}).*$`);
        const d = m.toRegex(i, a);
        return !0 === t && (d.state = e), d;
      }, m.makeRe = (e, a = {}, n = !1, t = !1) => {
        if (!e || "string" != typeof e) throw new TypeError("Expected a non-empty string");
        let s = {
          negated: !1,
          fastpaths: !0
        };
        return !1 === a.fastpaths || "." !== e[0] && "*" !== e[0] || (s.output = o.fastpaths(e, a)), s.output || (s = o(e, a)), m.compileRe(s, a, n, t);
      }, m.toRegex = (e, a) => {
        try {
          const n = a || {};
          return new RegExp(e, n.flags || (n.nocase ? "i" : ""));
        } catch (e) {
          if (a && !0 === a.debug) throw e;
          return /$^/;
        }
      }, m.constants = i, e.exports = m;
    }