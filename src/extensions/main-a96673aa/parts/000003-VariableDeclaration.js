var Xa = he((Bm, Ya) => {
  "use strict";

  var ja = Rr(),
    {
      CHAR_ASTERISK: sn,
      CHAR_AT: fd,
      CHAR_BACKWARD_SLASH: Pi,
      CHAR_COMMA: yd,
      CHAR_DOT: an,
      CHAR_EXCLAMATION_MARK: ln,
      CHAR_FORWARD_SLASH: Qa,
      CHAR_LEFT_CURLY_BRACE: cn,
      CHAR_LEFT_PARENTHESES: un,
      CHAR_LEFT_SQUARE_BRACKET: bd,
      CHAR_PLUS: Cd,
      CHAR_QUESTION_MARK: Ja,
      CHAR_RIGHT_CURLY_BRACE: wd,
      CHAR_RIGHT_PARENTHESES: Va,
      CHAR_RIGHT_SQUARE_BRACKET: vd
    } = xi(),
    za = n => n === Qa || n === Pi,
    qa = n => {
      n.isPrefix !== !0 && (n.depth = n.isGlobstar ? 1 / 0 : 1);
    },
    Rd = (n, e) => {
      let t = e || {},
        i = n.length - 1,
        r = t.parts === !0 || t.scanToEnd === !0,
        o = [],
        s = [],
        a = [],
        l = n,
        u = -1,
        d = 0,
        h = 0,
        p = !1,
        f = !1,
        y = !1,
        C = !1,
        S = !1,
        k = !1,
        G = !1,
        I = !1,
        x = !1,
        M = !1,
        H = 0,
        W,
        _,
        $ = {
          value: "",
          depth: 0,
          isGlob: !1
        },
        q = () => u >= i,
        E = () => l.charCodeAt(u + 1),
        oe = () => (W = _, l.charCodeAt(++u));
      for (; u < i;) {
        _ = oe();
        let Ae;
        if (_ === Pi) {
          G = $.backslashes = !0, _ = oe(), _ === cn && (k = !0);
          continue;
        }
        if (k === !0 || _ === cn) {
          for (H++; q() !== !0 && (_ = oe());) {
            if (_ === Pi) {
              G = $.backslashes = !0, oe();
              continue;
            }
            if (_ === cn) {
              H++;
              continue;
            }
            if (k !== !0 && _ === an && (_ = oe()) === an) {
              if (p = $.isBrace = !0, y = $.isGlob = !0, M = !0, r === !0) continue;
              break;
            }
            if (k !== !0 && _ === yd) {
              if (p = $.isBrace = !0, y = $.isGlob = !0, M = !0, r === !0) continue;
              break;
            }
            if (_ === wd && (H--, H === 0)) {
              k = !1, p = $.isBrace = !0, M = !0;
              break;
            }
          }
          if (r === !0) continue;
          break;
        }
        if (_ === Qa) {
          if (o.push(u), s.push($), $ = {
            value: "",
            depth: 0,
            isGlob: !1
          }, M === !0) continue;
          if (W === an && u === d + 1) {
            d += 2;
            continue;
          }
          h = u + 1;
          continue;
        }
        if (t.noext !== !0 && (_ === Cd || _ === fd || _ === sn || _ === Ja || _ === ln) === !0 && E() === un) {
          if (y = $.isGlob = !0, C = $.isExtglob = !0, M = !0, _ === ln && u === d && (x = !0), r === !0) {
            for (; q() !== !0 && (_ = oe());) {
              if (_ === Pi) {
                G = $.backslashes = !0, _ = oe();
                continue;
              }
              if (_ === Va) {
                y = $.isGlob = !0, M = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (_ === sn) {
          if (W === sn && (S = $.isGlobstar = !0), y = $.isGlob = !0, M = !0, r === !0) continue;
          break;
        }
        if (_ === Ja) {
          if (y = $.isGlob = !0, M = !0, r === !0) continue;
          break;
        }
        if (_ === bd) {
          for (; q() !== !0 && (Ae = oe());) {
            if (Ae === Pi) {
              G = $.backslashes = !0, oe();
              continue;
            }
            if (Ae === vd) {
              f = $.isBracket = !0, y = $.isGlob = !0, M = !0;
              break;
            }
          }
          if (r === !0) continue;
          break;
        }
        if (t.nonegate !== !0 && _ === ln && u === d) {
          I = $.negated = !0, d++;
          continue;
        }
        if (t.noparen !== !0 && _ === un) {
          if (y = $.isGlob = !0, r === !0) {
            for (; q() !== !0 && (_ = oe());) {
              if (_ === un) {
                G = $.backslashes = !0, _ = oe();
                continue;
              }
              if (_ === Va) {
                M = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (y === !0) {
          if (M = !0, r === !0) continue;
          break;
        }
      }
      t.noext === !0 && (C = !1, y = !1);
      let ne = l,
        Ze = "",
        D = "";
      d > 0 && (Ze = l.slice(0, d), l = l.slice(d), h -= d), ne && y === !0 && h > 0 ? (ne = l.slice(0, h), D = l.slice(h)) : y === !0 ? (ne = "", D = l) : ne = l, ne && ne !== "" && ne !== "/" && ne !== l && za(ne.charCodeAt(ne.length - 1)) && (ne = ne.slice(0, -1)), t.unescape === !0 && (D && (D = ja.removeBackslashes(D)), ne && G === !0 && (ne = ja.removeBackslashes(ne)));
      let w = {
        prefix: Ze,
        input: n,
        start: d,
        base: ne,
        glob: D,
        isBrace: p,
        isBracket: f,
        isGlob: y,
        isExtglob: C,
        isGlobstar: S,
        negated: I,
        negatedExtglob: x
      };
      if (t.tokens === !0 && (w.maxDepth = 0, za(_) || s.push($), w.tokens = s), t.parts === !0 || t.tokens === !0) {
        let Ae;
        for (let ue = 0; ue < o.length; ue++) {
          let st = Ae ? Ae + 1 : d,
            at = o[ue],
            ze = n.slice(st, at);
          t.tokens && (ue === 0 && d !== 0 ? (s[ue].isPrefix = !0, s[ue].value = Ze) : s[ue].value = ze, qa(s[ue]), w.maxDepth += s[ue].depth), (ue !== 0 || ze !== "") && a.push(ze), Ae = at;
        }
        if (Ae && Ae + 1 < n.length) {
          let ue = n.slice(Ae + 1);
          a.push(ue), t.tokens && (s[s.length - 1].value = ue, qa(s[s.length - 1]), w.maxDepth += s[s.length - 1].depth);
        }
        w.slashes = o, w.parts = a;
      }
      return w;
    };
  Ya.exports = Rd;
});
var rl = he((_m, il) => {
  "use strict";

  var Si = xi(),
    Ke = Rr(),
    {
      MAX_LENGTH: Er,
      POSIX_REGEX_SOURCE: Ed,
      REGEX_NON_SPECIAL_CHARS: Dd,
      REGEX_SPECIAL_CHARS_BACKREF: xd,
      REPLACEMENTS: Za
    } = Si,
    Pd = (n, e) => {
      if (typeof e.expandRange == "function") return e.expandRange(...n, e);
      n.sort();
      let t = `[${n.join("-")}]`;
      try {
        new RegExp(t);
      } catch {
        return n.map(r => Ke.escapeRegex(r)).join("..");
      }
      return t;
    },
    ei = (n, e) => `Missing ${n}: "${e}" - use "\\\\${e}" to match literal characters`,
    el = n => {
      let e = [],
        t = 0,
        i = 0,
        r = 0,
        o = "",
        s = !1;
      for (let a of n) {
        if (s === !0) {
          o += a, s = !1;
          continue;
        }
        if (a === "\\") {
          o += a, s = !0;
          continue;
        }
        if (a === '"') {
          r = r === 1 ? 0 : 1, o += a;
          continue;
        }
        if (r === 0) {
          if (a === "[") t++;else if (a === "]" && t > 0) t--;else if (t === 0) {
            if (a === "(") i++;else if (a === ")" && i > 0) i--;else if (a === "|" && i === 0) {
              e.push(o), o = "";
              continue;
            }
          }
        }
        o += a;
      }
      return e.push(o), e;
    },
    Sd = n => {
      let e = !1;
      for (let t of n) {
        if (e === !0) {
          e = !1;
          continue;
        }
        if (t === "\\") {
          e = !0;
          continue;
        }
        if (/[?*+@!()[\]{}]/.test(t)) return !1;
      }
      return !0;
    },
    tl = n => {
      let e = n.trim(),
        t = !0;
      for (; t === !0;) t = !1, /^@\([^\\()[\]{}|]+\)$/.test(e) && (e = e.slice(2, -1), t = !0);
      if (Sd(e)) return e.replace(/\\(.)/g, "$1");
    },
    kd = n => {
      let e = n.map(tl).filter(Boolean);
      for (let t = 0; t < e.length; t++) for (let i = t + 1; i < e.length; i++) {
        let r = e[t],
          o = e[i],
          s = r[0];
        if (!(!s || r !== s.repeat(r.length) || o !== s.repeat(o.length)) && (r === o || r.startsWith(o) || o.startsWith(r))) return !0;
      }
      return !1;
    },
    dn = (n, e = !0) => {
      if (n[0] !== "+" && n[0] !== "*" || n[1] !== "(") return;
      let t = 0,
        i = 0,
        r = 0,
        o = !1;
      for (let s = 1; s < n.length; s++) {
        let a = n[s];
        if (o === !0) {
          o = !1;
          continue;
        }
        if (a === "\\") {
          o = !0;
          continue;
        }
        if (a === '"') {
          r = r === 1 ? 0 : 1;
          continue;
        }
        if (r !== 1) {
          if (a === "[") {
            t++;
            continue;
          }
          if (a === "]" && t > 0) {
            t--;
            continue;
          }
          if (!(t > 0)) {
            if (a === "(") {
              i++;
              continue;
            }
            if (a === ")" && (i--, i === 0)) return e === !0 && s !== n.length - 1 ? void 0 : {
              type: n[0],
              body: n.slice(2, s),
              end: s
            };
          }
        }
      }
    },
    Td = n => {
      let e = 0,
        t = [];
      for (; e < n.length;) {
        let r = dn(n.slice(e), !1);
        if (!r || r.type !== "*") return;
        let o = el(r.body).map(a => a.trim());
        if (o.length !== 1) return;
        let s = tl(o[0]);
        if (!s || s.length !== 1) return;
        t.push(s), e += r.end + 1;
      }
      return t.length < 1 ? void 0 : `${t.length === 1 ? Ke.escapeRegex(t[0]) : `[${t.map(r => Ke.escapeRegex(r)).join("")}]`}*`;
    },
    Ad = n => {
      let e = 0,
        t = n.trim(),
        i = dn(t);
      for (; i;) e++, t = i.body.trim(), i = dn(t);
      return e;
    },
    Id = (n, e) => {
      if (e.maxExtglobRecursion === !1) return {
        risky: !1
      };
      let t = typeof e.maxExtglobRecursion == "number" ? e.maxExtglobRecursion : Si.DEFAULT_MAX_EXTGLOB_RECURSION,
        i = el(n).map(r => r.trim());
      if (i.length > 1 && (i.some(r => r === "") || i.some(r => /^[*?]+$/.test(r)) || kd(i))) return {
        risky: !0
      };
      for (let r of i) {
        let o = Td(r);
        if (o) return {
          risky: !0,
          safeOutput: o
        };
        if (Ad(r) > t) return {
          risky: !0
        };
      }
      return {
        risky: !1
      };
    },
    hn = (n, e) => {
      if (typeof n != "string") throw new TypeError("Expected a string");
      n = Za[n] || n;
      let t = {
          ...e
        },
        i = typeof t.maxLength == "number" ? Math.min(Er, t.maxLength) : Er,
        r = n.length;
      if (r > i) throw new SyntaxError(`Input length: ${r}, exceeds maximum allowed length: ${i}`);
      let o = {
          type: "bos",
          value: "",
          output: t.prepend || ""
        },
        s = [o],
        a = t.capture ? "" : "?:",
        l = Ke.isWindows(e),
        u = Si.globChars(l),
        d = Si.extglobChars(u),
        {
          DOT_LITERAL: h,
          PLUS_LITERAL: p,
          SLASH_LITERAL: f,
          ONE_CHAR: y,
          DOTS_SLASH: C,
          NO_DOT: S,
          NO_DOT_SLASH: k,
          NO_DOTS_SLASH: G,
          QMARK: I,
          QMARK_NO_DOT: x,
          STAR: M,
          START_ANCHOR: H
        } = u,
        W = O => `(${a}(?:(?!${H}${O.dot ? C : h}).)*?)`,
        _ = t.dot ? "" : S,
        $ = t.dot ? I : x,
        q = t.bash === !0 ? W(t) : M;
      t.capture && (q = `(${q})`), typeof t.noext == "boolean" && (t.noextglob = t.noext);
      let E = {
        input: n,
        index: -1,
        start: 0,
        dot: t.dot === !0,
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
        tokens: s
      };
      n = Ke.removePrefix(n, E), r = n.length;
      let oe = [],
        ne = [],
        Ze = [],
        D = o,
        w,
        Ae = () => E.index === r - 1,
        ue = E.peek = (O = 1) => n[E.index + O],
        st = E.advance = () => n[++E.index] || "",
        at = () => n.slice(E.index + 1),
        ze = (O = "", we = 0) => {
          E.consumed += O, E.index += we;
        },
        ji = O => {
          E.output += O.output != null ? O.output : O.value, ze(O.value);
        },
        ql = () => {
          let O = 1;
          for (; ue() === "!" && (ue(2) !== "(" || ue(3) === "?");) st(), E.start++, O++;
          return O % 2 === 0 ? !1 : (E.negated = !0, E.start++, !0);
        },
        Ji = O => {
          E[O]++, Ze.push(O);
        },
        Rt = O => {
          E[O]--, Ze.pop();
        },
        te = O => {
          if (D.type === "globstar") {
            let we = E.braces > 0 && (O.type === "comma" || O.type === "brace"),
              B = O.extglob === !0 || oe.length && (O.type === "pipe" || O.type === "paren");
            O.type !== "slash" && O.type !== "paren" && !we && !B && (E.output = E.output.slice(0, -D.output.length), D.type = "star", D.value = "*", D.output = q, E.output += D.output);
          }
          if (oe.length && O.type !== "paren" && (oe[oe.length - 1].inner += O.value), (O.value || O.output) && ji(O), D && D.type === "text" && O.type === "text") {
            D.value += O.value, D.output = (D.output || "") + O.value;
            return;
          }
          O.prev = D, s.push(O), D = O;
        },
        Vi = (O, we) => {
          let B = {
            ...d[we],
            conditions: 1,
            inner: ""
          };
          B.prev = D, B.parens = E.parens, B.output = E.output, B.startIndex = E.index, B.tokensIndex = s.length;
          let ee = (t.capture ? "(" : "") + B.open;
          Ji("parens"), te({
            type: O,
            value: we,
            output: E.output ? "" : y
          }), te({
            type: "paren",
            extglob: !0,
            value: st(),
            output: ee
          }), oe.push(B);
        },
        Ql = O => {
          let we = n.slice(O.startIndex, E.index + 1),
            B = n.slice(O.startIndex + 2, E.index),
            ee = Id(B, t);
          if ((O.type === "plus" || O.type === "star") && ee.risky) {
            let fe = ee.safeOutput ? (O.output ? "" : y) + (t.capture ? `(${ee.safeOutput})` : ee.safeOutput) : void 0,
              lt = s[O.tokensIndex];
            lt.type = "text", lt.value = we, lt.output = fe || Ke.escapeRegex(we);
            for (let ct = O.tokensIndex + 1; ct < s.length; ct++) s[ct].value = "", s[ct].output = "", delete s[ct].suffix;
            E.output = O.output + lt.output, E.backtrack = !0, te({
              type: "paren",
              extglob: !0,
              value: w,
              output: ""
            }), Rt("parens");
            return;
          }
          let ye = O.close + (t.capture ? ")" : ""),
            Ie;
          if (O.type === "negate") {
            let fe = q;
            if (O.inner && O.inner.length > 1 && O.inner.includes("/") && (fe = W(t)), (fe !== q || Ae() || /^\)+$/.test(at())) && (ye = O.close = `)$))${fe}`), O.inner.includes("*") && (Ie = at()) && /^\.[^\\/.]+$/.test(Ie)) {
              let lt = hn(Ie, {
                ...e,
                fastpaths: !1
              }).output;
              ye = O.close = `)${lt})${fe})`;
            }
            O.prev.type === "bos" && (E.negatedExtglob = !0);
          }
          te({
            type: "paren",
            extglob: !0,
            value: w,
            output: ye
          }), Rt("parens");
        };
      if (t.fastpaths !== !1 && !/(^[*!]|[/()[\]{}"])/.test(n)) {
        let O = !1,
          we = n.replace(xd, (B, ee, ye, Ie, fe, lt) => Ie === "\\" ? (O = !0, B) : Ie === "?" ? ee ? ee + Ie + (fe ? I.repeat(fe.length) : "") : lt === 0 ? $ + (fe ? I.repeat(fe.length) : "") : I.repeat(ye.length) : Ie === "." ? h.repeat(ye.length) : Ie === "*" ? ee ? ee + Ie + (fe ? q : "") : q : ee ? B : `\\${B}`);
        return O === !0 && (t.unescape === !0 ? we = we.replace(/\\/g, "") : we = we.replace(/\\+/g, B => B.length % 2 === 0 ? "\\\\" : B ? "\\" : "")), we === n && t.contains === !0 ? (E.output = n, E) : (E.output = Ke.wrapOutput(we, E, e), E);
      }
      for (; !Ae();) {
        if (w = st(), w === "\0") continue;
        if (w === "\\") {
          let B = ue();
          if (B === "/" && t.bash !== !0 || B === "." || B === ";") continue;
          if (!B) {
            w += "\\", te({
              type: "text",
              value: w
            });
            continue;
          }
          let ee = /^\\+/.exec(at()),
            ye = 0;
          if (ee && ee[0].length > 2 && (ye = ee[0].length, E.index += ye, ye % 2 !== 0 && (w += "\\")), t.unescape === !0 ? w = st() : w += st(), E.brackets === 0) {
            te({
              type: "text",
              value: w
            });
            continue;
          }
        }
        if (E.brackets > 0 && (w !== "]" || D.value === "[" || D.value === "[^")) {
          if (t.posix !== !1 && w === ":") {
            let B = D.value.slice(1);
            if (B.includes("[") && (D.posix = !0, B.includes(":"))) {
              let ee = D.value.lastIndexOf("["),
                ye = D.value.slice(0, ee),
                Ie = D.value.slice(ee + 2),
                fe = Ed[Ie];
              if (fe) {
                D.value = ye + fe, E.backtrack = !0, st(), !o.output && s.indexOf(D) === 1 && (o.output = y);
                continue;
              }
            }
          }
          (w === "[" && ue() !== ":" || w === "-" && ue() === "]") && (w = `\\${w}`), w === "]" && (D.value === "[" || D.value === "[^") && (w = `\\${w}`), t.posix === !0 && w === "!" && D.value === "[" && (w = "^"), D.value += w, ji({
            value: w
          });
          continue;
        }
        if (E.quotes === 1 && w !== '"') {
          w = Ke.escapeRegex(w), D.value += w, ji({
            value: w
          });
          continue;
        }
        if (w === '"') {
          E.quotes = E.quotes === 1 ? 0 : 1, t.keepQuotes === !0 && te({
            type: "text",
            value: w
          });
          continue;
        }
        if (w === "(") {
          Ji("parens"), te({
            type: "paren",
            value: w
          });
          continue;
        }
        if (w === ")") {
          if (E.parens === 0 && t.strictBrackets === !0) throw new SyntaxError(ei("opening", "("));
          let B = oe[oe.length - 1];
          if (B && E.parens === B.parens + 1) {
            Ql(oe.pop());
            continue;
          }
          te({
            type: "paren",
            value: w,
            output: E.parens ? ")" : "\\)"
          }), Rt("parens");
          continue;
        }
        if (w === "[") {
          if (t.nobracket === !0 || !at().includes("]")) {
            if (t.nobracket !== !0 && t.strictBrackets === !0) throw new SyntaxError(ei("closing", "]"));
            w = `\\${w}`;
          } else Ji("brackets");
          te({
            type: "bracket",
            value: w
          });
          continue;
        }
        if (w === "]") {
          if (t.nobracket === !0 || D && D.type === "bracket" && D.value.length === 1) {
            te({
              type: "text",
              value: w,
              output: `\\${w}`
            });
            continue;
          }
          if (E.brackets === 0) {
            if (t.strictBrackets === !0) throw new SyntaxError(ei("opening", "["));
            te({
              type: "text",
              value: w,
              output: `\\${w}`
            });
            continue;
          }
          Rt("brackets");
          let B = D.value.slice(1);
          if (D.posix !== !0 && B[0] === "^" && !B.includes("/") && (w = `/${w}`), D.value += w, ji({
            value: w
          }), t.literalBrackets === !1 || Ke.hasRegexChars(B)) continue;
          let ee = Ke.escapeRegex(D.value);
          if (E.output = E.output.slice(0, -D.value.length), t.literalBrackets === !0) {
            E.output += ee, D.value = ee;
            continue;
          }
          D.value = `(${a}${ee}|${D.value})`, E.output += D.value;
          continue;
        }
        if (w === "{" && t.nobrace !== !0) {
          Ji("braces");
          let B = {
            type: "brace",
            value: w,
            output: "(",
            outputIndex: E.output.length,
            tokensIndex: E.tokens.length
          };
          ne.push(B), te(B);
          continue;
        }
        if (w === "}") {
          let B = ne[ne.length - 1];
          if (t.nobrace === !0 || !B) {
            te({
              type: "text",
              value: w,
              output: w
            });
            continue;
          }
          let ee = ")";
          if (B.dots === !0) {
            let ye = s.slice(),
              Ie = [];
            for (let fe = ye.length - 1; fe >= 0 && (s.pop(), ye[fe].type !== "brace"); fe--) ye[fe].type !== "dots" && Ie.unshift(ye[fe].value);
            ee = Pd(Ie, t), E.backtrack = !0;
          }
          if (B.comma !== !0 && B.dots !== !0) {
            let ye = E.output.slice(0, B.outputIndex),
              Ie = E.tokens.slice(B.tokensIndex);
            B.value = B.output = "\\{", w = ee = "\\}", E.output = ye;
            for (let fe of Ie) E.output += fe.output || fe.value;
          }
          te({
            type: "brace",
            value: w,
            output: ee
          }), Rt("braces"), ne.pop();
          continue;
        }
        if (w === "|") {
          oe.length > 0 && oe[oe.length - 1].conditions++, te({
            type: "text",
            value: w
          });
          continue;
        }
        if (w === ",") {
          let B = w,
            ee = ne[ne.length - 1];
          ee && Ze[Ze.length - 1] === "braces" && (ee.comma = !0, B = "|"), te({
            type: "comma",
            value: w,
            output: B
          });
          continue;
        }
        if (w === "/") {
          if (D.type === "dot" && E.index === E.start + 1) {
            E.start = E.index + 1, E.consumed = "", E.output = "", s.pop(), D = o;
            continue;
          }
          te({
            type: "slash",
            value: w,
            output: f
          });
          continue;
        }
        if (w === ".") {
          if (E.braces > 0 && D.type === "dot") {
            D.value === "." && (D.output = h);
            let B = ne[ne.length - 1];
            D.type = "dots", D.output += w, D.value += w, B.dots = !0;
            continue;
          }
          if (E.braces + E.parens === 0 && D.type !== "bos" && D.type !== "slash") {
            te({
              type: "text",
              value: w,
              output: h
            });
            continue;
          }
          te({
            type: "dot",
            value: w,
            output: h
          });
          continue;
        }
        if (w === "?") {
          if (!(D && D.value === "(") && t.noextglob !== !0 && ue() === "(" && ue(2) !== "?") {
            Vi("qmark", w);
            continue;
          }
          if (D && D.type === "paren") {
            let ee = ue(),
              ye = w;
            if (ee === "<" && !Ke.supportsLookbehinds()) throw new Error("Node.js v10 or higher is required for regex lookbehinds");
            (D.value === "(" && !/[!=<:]/.test(ee) || ee === "<" && !/<([!=]|\w+>)/.test(at())) && (ye = `\\${w}`), te({
              type: "text",
              value: w,
              output: ye
            });
            continue;
          }
          if (t.dot !== !0 && (D.type === "slash" || D.type === "bos")) {
            te({
              type: "qmark",
              value: w,
              output: x
            });
            continue;
          }
          te({
            type: "qmark",
            value: w,
            output: I
          });
          continue;
        }
        if (w === "!") {
          if (t.noextglob !== !0 && ue() === "(" && (ue(2) !== "?" || !/[!=<:]/.test(ue(3)))) {
            Vi("negate", w);
            continue;
          }
          if (t.nonegate !== !0 && E.index === 0) {
            ql();
            continue;
          }
        }
        if (w === "+") {
          if (t.noextglob !== !0 && ue() === "(" && ue(2) !== "?") {
            Vi("plus", w);
            continue;
          }
          if (D && D.value === "(" || t.regex === !1) {
            te({
              type: "plus",
              value: w,
              output: p
            });
            continue;
          }
          if (D && (D.type === "bracket" || D.type === "paren" || D.type === "brace") || E.parens > 0) {
            te({
              type: "plus",
              value: w
            });
            continue;
          }
          te({
            type: "plus",
            value: p
          });
          continue;
        }
        if (w === "@") {
          if (t.noextglob !== !0 && ue() === "(" && ue(2) !== "?") {
            te({
              type: "at",
              extglob: !0,
              value: w,
              output: ""
            });
            continue;
          }
          te({
            type: "text",
            value: w
          });
          continue;
        }
        if (w !== "*") {
          (w === "$" || w === "^") && (w = `\\${w}`);
          let B = Dd.exec(at());
          B && (w += B[0], E.index += B[0].length), te({
            type: "text",
            value: w
          });
          continue;
        }
        if (D && (D.type === "globstar" || D.star === !0)) {
          D.type = "star", D.star = !0, D.value += w, D.output = q, E.backtrack = !0, E.globstar = !0, ze(w);
          continue;
        }
        let O = at();
        if (t.noextglob !== !0 && /^\([^?]/.test(O)) {
          Vi("star", w);
          continue;
        }
        if (D.type === "star") {
          if (t.noglobstar === !0) {
            ze(w);
            continue;
          }
          let B = D.prev,
            ee = B.prev,
            ye = B.type === "slash" || B.type === "bos",
            Ie = ee && (ee.type === "star" || ee.type === "globstar");
          if (t.bash === !0 && (!ye || O[0] && O[0] !== "/")) {
            te({
              type: "star",
              value: w,
              output: ""
            });
            continue;
          }
          let fe = E.braces > 0 && (B.type === "comma" || B.type === "brace"),
            lt = oe.length && (B.type === "pipe" || B.type === "paren");
          if (!ye && B.type !== "paren" && !fe && !lt) {
            te({
              type: "star",
              value: w,
              output: ""
            });
            continue;
          }
          for (; O.slice(0, 3) === "/**";) {
            let ct = n[E.index + 4];
            if (ct && ct !== "/") break;
            O = O.slice(3), ze("/**", 3);
          }
          if (B.type === "bos" && Ae()) {
            D.type = "globstar", D.value += w, D.output = W(t), E.output = D.output, E.globstar = !0, ze(w);
            continue;
          }
          if (B.type === "slash" && B.prev.type !== "bos" && !Ie && Ae()) {
            E.output = E.output.slice(0, -(B.output + D.output).length), B.output = `(?:${B.output}`, D.type = "globstar", D.output = W(t) + (t.strictSlashes ? ")" : "|$)"), D.value += w, E.globstar = !0, E.output += B.output + D.output, ze(w);
            continue;
          }
          if (B.type === "slash" && B.prev.type !== "bos" && O[0] === "/") {
            let ct = O[1] !== void 0 ? "|$" : "";
            E.output = E.output.slice(0, -(B.output + D.output).length), B.output = `(?:${B.output}`, D.type = "globstar", D.output = `${W(t)}${f}|${f}${ct})`, D.value += w, E.output += B.output + D.output, E.globstar = !0, ze(w + st()), te({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          if (B.type === "bos" && O[0] === "/") {
            D.type = "globstar", D.value += w, D.output = `(?:^|${f}|${W(t)}${f})`, E.output = D.output, E.globstar = !0, ze(w + st()), te({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          E.output = E.output.slice(0, -D.output.length), D.type = "globstar", D.output = W(t), D.value += w, E.output += D.output, E.globstar = !0, ze(w);
          continue;
        }
        let we = {
          type: "star",
          value: w,
          output: q
        };
        if (t.bash === !0) {
          we.output = ".*?", (D.type === "bos" || D.type === "slash") && (we.output = _ + we.output), te(we);
          continue;
        }
        if (D && (D.type === "bracket" || D.type === "paren") && t.regex === !0) {
          we.output = w, te(we);
          continue;
        }
        (E.index === E.start || D.type === "slash" || D.type === "dot") && (D.type === "dot" ? (E.output += k, D.output += k) : t.dot === !0 ? (E.output += G, D.output += G) : (E.output += _, D.output += _), ue() !== "*" && (E.output += y, D.output += y)), te(we);
      }
      for (; E.brackets > 0;) {
        if (t.strictBrackets === !0) throw new SyntaxError(ei("closing", "]"));
        E.output = Ke.escapeLast(E.output, "["), Rt("brackets");
      }
      for (; E.parens > 0;) {
        if (t.strictBrackets === !0) throw new SyntaxError(ei("closing", ")"));
        E.output = Ke.escapeLast(E.output, "("), Rt("parens");
      }
      for (; E.braces > 0;) {
        if (t.strictBrackets === !0) throw new SyntaxError(ei("closing", "}"));
        E.output = Ke.escapeLast(E.output, "{"), Rt("braces");
      }
      if (t.strictSlashes !== !0 && (D.type === "star" || D.type === "bracket") && te({
        type: "maybe_slash",
        value: "",
        output: `${f}?`
      }), E.backtrack === !0) {
        E.output = "";
        for (let O of E.tokens) E.output += O.output != null ? O.output : O.value, O.suffix && (E.output += O.suffix);
      }
      return E;
    };
  hn.fastpaths = (n, e) => {
    let t = {
        ...e
      },
      i = typeof t.maxLength == "number" ? Math.min(Er, t.maxLength) : Er,
      r = n.length;
    if (r > i) throw new SyntaxError(`Input length: ${r}, exceeds maximum allowed length: ${i}`);
    n = Za[n] || n;
    let o = Ke.isWindows(e),
      {
        DOT_LITERAL: s,
        SLASH_LITERAL: a,
        ONE_CHAR: l,
        DOTS_SLASH: u,
        NO_DOT: d,
        NO_DOTS: h,
        NO_DOTS_SLASH: p,
        STAR: f,
        START_ANCHOR: y
      } = Si.globChars(o),
      C = t.dot ? h : d,
      S = t.dot ? p : d,
      k = t.capture ? "" : "?:",
      G = {
        negated: !1,
        prefix: ""
      },
      I = t.bash === !0 ? ".*?" : f;
    t.capture && (I = `(${I})`);
    let x = _ => _.noglobstar === !0 ? I : `(${k}(?:(?!${y}${_.dot ? u : s}).)*?)`,
      M = _ => {
        switch (_) {
          case "*":
            return `${C}${l}${I}`;
          case ".*":
            return `${s}${l}${I}`;
          case "*.*":
            return `${C}${I}${s}${l}${I}`;
          case "*/*":
            return `${C}${I}${a}${l}${S}${I}`;
          case "**":
            return C + x(t);
          case "**/*":
            return `(?:${C}${x(t)}${a})?${S}${l}${I}`;
          case "**/*.*":
            return `(?:${C}${x(t)}${a})?${S}${I}${s}${l}${I}`;
          case "**/.*":
            return `(?:${C}${x(t)}${a})?${s}${l}${I}`;
          default:
            {
              let $ = /^(.*?)\.(\w+)$/.exec(_);
              if (!$) return;
              let q = M($[1]);
              return q ? q + s + $[2] : void 0;
            }
        }
      },
      H = Ke.removePrefix(n, G),
      W = M(H);
    return W && t.strictSlashes !== !0 && (W += `${a}?`), W;
  };
  il.exports = hn;
});
var nl = he((Om, ol) => {
  "use strict";

  var Bd = require("path"),
    _d = Xa(),
    mn = rl(),
    pn = Rr(),
    Od = xi(),
    Md = n => n && typeof n == "object" && !Array.isArray(n),
    Se = (n, e, t = !1) => {
      if (Array.isArray(n)) {
        let d = n.map(p => Se(p, e, t));
        return p => {
          for (let f of d) {
            let y = f(p);
            if (y) return y;
          }
          return !1;
        };
      }
      let i = Md(n) && n.tokens && n.input;
      if (n === "" || typeof n != "string" && !i) throw new TypeError("Expected pattern to be a non-empty string");
      let r = e || {},
        o = pn.isWindows(e),
        s = i ? Se.compileRe(n, e) : Se.makeRe(n, e, !1, !0),
        a = s.state;
      delete s.state;
      let l = () => !1;
      if (r.ignore) {
        let d = {
          ...e,
          ignore: null,
          onMatch: null,
          onResult: null
        };
        l = Se(r.ignore, d, t);
      }
      let u = (d, h = !1) => {
        let {
            isMatch: p,
            match: f,
            output: y
          } = Se.test(d, s, e, {
            glob: n,
            posix: o
          }),
          C = {
            glob: n,
            state: a,
            regex: s,
            posix: o,
            input: d,
            output: y,
            match: f,
            isMatch: p
          };
        return typeof r.onResult == "function" && r.onResult(C), p === !1 ? (C.isMatch = !1, h ? C : !1) : l(d) ? (typeof r.onIgnore == "function" && r.onIgnore(C), C.isMatch = !1, h ? C : !1) : (typeof r.onMatch == "function" && r.onMatch(C), h ? C : !0);
      };
      return t && (u.state = a), u;
    };
  Se.test = (n, e, t, {
    glob: i,
    posix: r
  } = {}) => {
    if (typeof n != "string") throw new TypeError("Expected input to be a string");
    if (n === "") return {
      isMatch: !1,
      output: ""
    };
    let o = t || {},
      s = o.format || (r ? pn.toPosixSlashes : null),
      a = n === i,
      l = a && s ? s(n) : n;
    return a === !1 && (l = s ? s(n) : n, a = l === i), (a === !1 || o.capture === !0) && (o.matchBase === !0 || o.basename === !0 ? a = Se.matchBase(n, e, t, r) : a = e.exec(l)), {
      isMatch: !!a,
      match: a,
      output: l
    };
  };
  Se.matchBase = (n, e, t, i = pn.isWindows(t)) => (e instanceof RegExp ? e : Se.makeRe(e, t)).test(Bd.basename(n));
  Se.isMatch = (n, e, t) => Se(e, t)(n);
  Se.parse = (n, e) => Array.isArray(n) ? n.map(t => Se.parse(t, e)) : mn(n, {
    ...e,
    fastpaths: !1
  });
  Se.scan = (n, e) => _d(n, e);
  Se.compileRe = (n, e, t = !1, i = !1) => {
    if (t === !0) return n.output;
    let r = e || {},
      o = r.contains ? "" : "^",
      s = r.contains ? "" : "$",
      a = `${o}(?:${n.output})${s}`;
    n && n.negated === !0 && (a = `^(?!${a}).*$`);
    let l = Se.toRegex(a, e);
    return i === !0 && (l.state = n), l;
  };
  Se.makeRe = (n, e = {}, t = !1, i = !1) => {
    if (!n || typeof n != "string") throw new TypeError("Expected a non-empty string");
    let r = {
      negated: !1,
      fastpaths: !0
    };
    return e.fastpaths !== !1 && (n[0] === "." || n[0] === "*") && (r.output = mn.fastpaths(n, e)), r.output || (r = mn(n, e)), Se.compileRe(r, e, t, i);
  };
  Se.toRegex = (n, e) => {
    try {
      let t = e || {};
      return new RegExp(n, t.flags || (t.nocase ? "i" : ""));
    } catch (t) {
      if (e && e.debug === !0) throw t;
      return /$^/;
    }
  };
  Se.constants = Od;
  ol.exports = Se;
});
var al = he((Mm, sl) => {
  "use strict";

  sl.exports = nl();
});
var Rh = {};
tc(Rh, {
  _activate: () => Vl,
  activate: () => bh,
  deactivate: () => gh,
  getExtensionContext: () => Rn
});
module.exports = ic(Rh);
var K = require("vscode");
var Ge = require("fs"),
  J = ie(require("path")),
  Sa = ie(require("vscode")),
  yr = ie(require("os")),
  Zt = ie(require("child_process")),
  ka = require("async_hooks"),
  Ta = require("url"),
  tn = ie(fo()),
  Aa = require("events"),
  Ia = ie(Zs());
var U = require("vscode"),
  dt = require("path"),
  gi = require("fs"),
  oa = ie(Ao()),
  _o = process.platform === "darwin",
  Ct = process.platform === "win32",
  ur = U.env.remoteName !== void 0,
  Zc = process.platform === "linux",
  dr = Zc && !!process.env.SNAP && !!process.env.SNAP_REVISION;
function j(n) {
  return n.forEach(e => e.dispose()), [];
}
function _e(n) {
  return {
    dispose: n
  };
}
function _t(n) {
  return _e(() => j(n));
}
var it = _e(() => null);
function St(n, e) {
  return (t, i, r) => n(o => t.call(i, e(o)), null, r);
}
function V(n, e) {
  return (t, i, r) => n(o => e(o) && t.call(i, o), null, r);
}
function Oo(n, e, t) {
  return e(t), n(i => e(i));
}
function je(...n) {
  return (e, t, i) => {
    let r = _t(n.map(o => o(s => e.call(t, s))));
    return i?.push(r), r;
  };
}
function Mo(n) {
  return n.then(() => {});
}