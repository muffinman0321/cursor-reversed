57589(e, t, r) {
      "use strict";

      const n = r(68139),
        {
          CHAR_ASTERISK: o,
          CHAR_AT: s,
          CHAR_BACKWARD_SLASH: i,
          CHAR_COMMA: a,
          CHAR_DOT: l,
          CHAR_EXCLAMATION_MARK: c,
          CHAR_FORWARD_SLASH: u,
          CHAR_LEFT_CURLY_BRACE: d,
          CHAR_LEFT_PARENTHESES: p,
          CHAR_LEFT_SQUARE_BRACKET: h,
          CHAR_PLUS: m,
          CHAR_QUESTION_MARK: f,
          CHAR_RIGHT_CURLY_BRACE: g,
          CHAR_RIGHT_PARENTHESES: y,
          CHAR_RIGHT_SQUARE_BRACKET: v
        } = r(94443),
        w = e => e === u || e === i,
        b = e => {
          !0 !== e.isPrefix && (e.depth = e.isGlobstar ? 1 / 0 : 1);
        };
      e.exports = (e, t) => {
        const r = t || {},
          _ = e.length - 1,
          S = !0 === r.parts || !0 === r.scanToEnd,
          x = [],
          k = [],
          T = [];
        let E,
          C,
          I = e,
          A = -1,
          P = 0,
          M = 0,
          R = !1,
          O = !1,
          D = !1,
          N = !1,
          F = !1,
          L = !1,
          U = !1,
          B = !1,
          $ = !1,
          q = !1,
          j = 0,
          J = {
            value: "",
            depth: 0,
            isGlob: !1
          };
        const z = () => A >= _,
          H = () => (E = C, I.charCodeAt(++A));
        for (; A < _;) {
          let e;
          if (C = H(), C !== i) {
            if (!0 === L || C === d) {
              for (j++; !0 !== z() && (C = H());) if (C !== i) {
                if (C !== d) {
                  if (!0 !== L && C === l && (C = H()) === l) {
                    if (R = J.isBrace = !0, D = J.isGlob = !0, q = !0, !0 === S) continue;
                    break;
                  }
                  if (!0 !== L && C === a) {
                    if (R = J.isBrace = !0, D = J.isGlob = !0, q = !0, !0 === S) continue;
                    break;
                  }
                  if (C === g && (j--, 0 === j)) {
                    L = !1, R = J.isBrace = !0, q = !0;
                    break;
                  }
                } else j++;
              } else U = J.backslashes = !0, H();
              if (!0 === S) continue;
              break;
            }
            if (C !== u) {
              if (!0 !== r.noext) {
                if (!0 === (C === m || C === s || C === o || C === f || C === c) && I.charCodeAt(A + 1) === p) {
                  if (D = J.isGlob = !0, N = J.isExtglob = !0, q = !0, C === c && A === P && ($ = !0), !0 === S) {
                    for (; !0 !== z() && (C = H());) if (C !== i) {
                      if (C === y) {
                        D = J.isGlob = !0, q = !0;
                        break;
                      }
                    } else U = J.backslashes = !0, C = H();
                    continue;
                  }
                  break;
                }
              }
              if (C === o) {
                if (E === o && (F = J.isGlobstar = !0), D = J.isGlob = !0, q = !0, !0 === S) continue;
                break;
              }
              if (C === f) {
                if (D = J.isGlob = !0, q = !0, !0 === S) continue;
                break;
              }
              if (C === h) {
                for (; !0 !== z() && (e = H());) if (e !== i) {
                  if (e === v) {
                    O = J.isBracket = !0, D = J.isGlob = !0, q = !0;
                    break;
                  }
                } else U = J.backslashes = !0, H();
                if (!0 === S) continue;
                break;
              }
              if (!0 === r.nonegate || C !== c || A !== P) {
                if (!0 !== r.noparen && C === p) {
                  if (D = J.isGlob = !0, !0 === S) {
                    for (; !0 !== z() && (C = H());) if (C !== p) {
                      if (C === y) {
                        q = !0;
                        break;
                      }
                    } else U = J.backslashes = !0, C = H();
                    continue;
                  }
                  break;
                }
                if (!0 === D) {
                  if (q = !0, !0 === S) continue;
                  break;
                }
              } else B = J.negated = !0, P++;
            } else {
              if (x.push(A), k.push(J), J = {
                value: "",
                depth: 0,
                isGlob: !1
              }, !0 === q) continue;
              if (E === l && A === P + 1) {
                P += 2;
                continue;
              }
              M = A + 1;
            }
          } else U = J.backslashes = !0, C = H(), C === d && (L = !0);
        }
        !0 === r.noext && (N = !1, D = !1);
        let W = I,
          G = "",
          Y = "";
        P > 0 && (G = I.slice(0, P), I = I.slice(P), M -= P), W && !0 === D && M > 0 ? (W = I.slice(0, M), Y = I.slice(M)) : !0 === D ? (W = "", Y = I) : W = I, W && "" !== W && "/" !== W && W !== I && w(W.charCodeAt(W.length - 1)) && (W = W.slice(0, -1)), !0 === r.unescape && (Y && (Y = n.removeBackslashes(Y)), W && !0 === U && (W = n.removeBackslashes(W)));
        const V = {
          prefix: G,
          input: e,
          start: P,
          base: W,
          glob: Y,
          isBrace: R,
          isBracket: O,
          isGlob: D,
          isExtglob: N,
          isGlobstar: F,
          negated: B,
          negatedExtglob: $
        };
        if (!0 === r.tokens && (V.maxDepth = 0, w(C) || k.push(J), V.tokens = k), !0 === r.parts || !0 === r.tokens) {
          let t;
          for (let n = 0; n < x.length; n++) {
            const o = t ? t + 1 : P,
              s = x[n],
              i = e.slice(o, s);
            r.tokens && (0 === n && 0 !== P ? (k[n].isPrefix = !0, k[n].value = G) : k[n].value = i, b(k[n]), V.maxDepth += k[n].depth), 0 === n && "" === i || T.push(i), t = s;
          }
          if (t && t + 1 < e.length) {
            const n = e.slice(t + 1);
            T.push(n), r.tokens && (k[k.length - 1].value = n, b(k[k.length - 1]), V.maxDepth += k[k.length - 1].depth);
          }
          V.slashes = x, V.parts = T;
        }
        return V;
      };
    },
    68139(e, t, r) {
      "use strict";

      const {
        REGEX_BACKSLASH: n,
        REGEX_REMOVE_BACKSLASH: o,
        REGEX_SPECIAL_CHARS: s,
        REGEX_SPECIAL_CHARS_GLOBAL: i
      } = r(94443);
      t.isObject = e => null !== e && "object" == typeof e && !Array.isArray(e), t.hasRegexChars = e => s.test(e), t.isRegexChar = e => 1 === e.length && t.hasRegexChars(e), t.escapeRegex = e => e.replace(i, "\\$1"), t.toPosixSlashes = e => e.replace(n, "/"), t.isWindows = () => {
        if ("undefined" != typeof navigator && navigator.platform) {
          const e = navigator.platform.toLowerCase();
          return "win32" === e || "windows" === e;
        }
        return !("undefined" == typeof process || !process.platform) && "win32" === process.platform;
      }, t.removeBackslashes = e => e.replace(o, e => "\\" === e ? "" : e), t.escapeLast = (e, r, n) => {
        const o = e.lastIndexOf(r, n);
        return -1 === o ? e : "\\" === e[o - 1] ? t.escapeLast(e, r, o - 1) : `${e.slice(0, o)}\\${e.slice(o)}`;
      }, t.removePrefix = (e, t = {}) => {
        let r = e;
        return r.startsWith("./") && (r = r.slice(2), t.prefix = "./"), r;
      }, t.wrapOutput = (e, t = {}, r = {}) => {
        let n = `${r.contains ? "" : "^"}(?:${e})${r.contains ? "" : "$"}`;
        return !0 === t.negated && (n = `(?:^(?!${n}).*$)`), n;
      }, t.basename = (e, {
        windows: t
      } = {}) => {
        const r = e.split(t ? /[\\/]/ : "/"),
          n = r[r.length - 1];
        return "" === n ? r[r.length - 2] : n;
      };
    }