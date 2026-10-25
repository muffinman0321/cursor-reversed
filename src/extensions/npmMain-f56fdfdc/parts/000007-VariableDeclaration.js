var za = H((Dm, Xa) => {
  "use strict";

  var mn = Lt(),
    we = It(),
    {
      MAX_LENGTH: yn,
      POSIX_REGEX_SOURCE: Qh,
      REGEX_NON_SPECIAL_CHARS: Zh,
      REGEX_SPECIAL_CHARS_BACKREF: ed,
      REPLACEMENTS: Ka
    } = mn,
    td = (e, t) => {
      if (typeof t.expandRange == "function") return t.expandRange(...e, t);
      e.sort();
      let n = `[${e.join("-")}]`;
      try {
        new RegExp(n);
      } catch {
        return e.map(i => we.escapeRegex(i)).join("..");
      }
      return n;
    },
    dt = (e, t) => `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`,
    Nr = (e, t) => {
      if (typeof e != "string") throw new TypeError("Expected a string");
      e = Ka[e] || e;
      let n = {
          ...t
        },
        r = typeof n.maxLength == "number" ? Math.min(yn, n.maxLength) : yn,
        i = e.length;
      if (i > r) throw new SyntaxError(`Input length: ${i}, exceeds maximum allowed length: ${r}`);
      let o = {
          type: "bos",
          value: "",
          output: n.prepend || ""
        },
        s = [o],
        a = n.capture ? "" : "?:",
        u = we.isWindows(t),
        l = mn.globChars(u),
        c = mn.extglobChars(l),
        {
          DOT_LITERAL: d,
          PLUS_LITERAL: h,
          SLASH_LITERAL: v,
          ONE_CHAR: m,
          DOTS_SLASH: w,
          NO_DOT: T,
          NO_DOT_SLASH: N,
          NO_DOTS_SLASH: L,
          QMARK: k,
          QMARK_NO_DOT: O,
          STAR: F,
          START_ANCHOR: M
        } = l,
        _ = q => `(${a}(?:(?!${M}${q.dot ? w : d}).)*?)`,
        b = n.dot ? "" : T,
        x = n.dot ? k : O,
        C = n.bash === !0 ? _(n) : F;
      n.capture && (C = `(${C})`), typeof n.noext == "boolean" && (n.noextglob = n.noext);
      let p = {
        input: e,
        index: -1,
        start: 0,
        dot: n.dot === !0,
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
      e = we.removePrefix(e, p), i = e.length;
      let y = [],
        S = [],
        A = [],
        f = o,
        g,
        E = () => p.index === i - 1,
        R = p.peek = (q = 1) => e[p.index + q],
        P = p.advance = () => e[++p.index] || "",
        I = () => e.slice(p.index + 1),
        D = (q = "", Q = 0) => {
          p.consumed += q, p.index += Q;
        },
        $ = q => {
          p.output += q.output != null ? q.output : q.value, D(q.value);
        },
        J = () => {
          let q = 1;
          for (; R() === "!" && (R(2) !== "(" || R(3) === "?");) P(), p.start++, q++;
          return q % 2 === 0 ? !1 : (p.negated = !0, p.start++, !0);
        },
        X = q => {
          p[q]++, A.push(q);
        },
        re = q => {
          p[q]--, A.pop();
        },
        W = q => {
          if (f.type === "globstar") {
            let Q = p.braces > 0 && (q.type === "comma" || q.type === "brace"),
              j = q.extglob === !0 || y.length && (q.type === "pipe" || q.type === "paren");
            q.type !== "slash" && q.type !== "paren" && !Q && !j && (p.output = p.output.slice(0, -f.output.length), f.type = "star", f.value = "*", f.output = C, p.output += f.output);
          }
          if (y.length && q.type !== "paren" && (y[y.length - 1].inner += q.value), (q.value || q.output) && $(q), f && f.type === "text" && q.type === "text") {
            f.value += q.value, f.output = (f.output || "") + q.value;
            return;
          }
          q.prev = f, s.push(q), f = q;
        },
        Te = (q, Q) => {
          let j = {
            ...c[Q],
            conditions: 1,
            inner: ""
          };
          j.prev = f, j.parens = p.parens, j.output = p.output;
          let V = (n.capture ? "(" : "") + j.open;
          X("parens"), W({
            type: q,
            value: Q,
            output: p.output ? "" : m
          }), W({
            type: "paren",
            extglob: !0,
            value: P(),
            output: V
          }), y.push(j);
        },
        et = q => {
          let Q = q.close + (n.capture ? ")" : ""),
            j;
          if (q.type === "negate") {
            let V = C;
            if (q.inner && q.inner.length > 1 && q.inner.includes("/") && (V = _(n)), (V !== C || E() || /^\)+$/.test(I())) && (Q = q.close = `)$))${V}`), q.inner.includes("*") && (j = I()) && /^\.[^\\/.]+$/.test(j)) {
              let Z = Nr(j, {
                ...t,
                fastpaths: !1
              }).output;
              Q = q.close = `)${Z})${V})`;
            }
            q.prev.type === "bos" && (p.negatedExtglob = !0);
          }
          W({
            type: "paren",
            extglob: !0,
            value: g,
            output: Q
          }), re("parens");
        };
      if (n.fastpaths !== !1 && !/(^[*!]|[/()[\]{}"])/.test(e)) {
        let q = !1,
          Q = e.replace(ed, (j, V, Z, he, ue, Pn) => he === "\\" ? (q = !0, j) : he === "?" ? V ? V + he + (ue ? k.repeat(ue.length) : "") : Pn === 0 ? x + (ue ? k.repeat(ue.length) : "") : k.repeat(Z.length) : he === "." ? d.repeat(Z.length) : he === "*" ? V ? V + he + (ue ? C : "") : C : V ? j : `\\${j}`);
        return q === !0 && (n.unescape === !0 ? Q = Q.replace(/\\/g, "") : Q = Q.replace(/\\+/g, j => j.length % 2 === 0 ? "\\\\" : j ? "\\" : "")), Q === e && n.contains === !0 ? (p.output = e, p) : (p.output = we.wrapOutput(Q, p, t), p);
      }
      for (; !E();) {
        if (g = P(), g === "\0") continue;
        if (g === "\\") {
          let j = R();
          if (j === "/" && n.bash !== !0 || j === "." || j === ";") continue;
          if (!j) {
            g += "\\", W({
              type: "text",
              value: g
            });
            continue;
          }
          let V = /^\\+/.exec(I()),
            Z = 0;
          if (V && V[0].length > 2 && (Z = V[0].length, p.index += Z, Z % 2 !== 0 && (g += "\\")), n.unescape === !0 ? g = P() : g += P(), p.brackets === 0) {
            W({
              type: "text",
              value: g
            });
            continue;
          }
        }
        if (p.brackets > 0 && (g !== "]" || f.value === "[" || f.value === "[^")) {
          if (n.posix !== !1 && g === ":") {
            let j = f.value.slice(1);
            if (j.includes("[") && (f.posix = !0, j.includes(":"))) {
              let V = f.value.lastIndexOf("["),
                Z = f.value.slice(0, V),
                he = f.value.slice(V + 2),
                ue = Qh[he];
              if (ue) {
                f.value = Z + ue, p.backtrack = !0, P(), !o.output && s.indexOf(f) === 1 && (o.output = m);
                continue;
              }
            }
          }
          (g === "[" && R() !== ":" || g === "-" && R() === "]") && (g = `\\${g}`), g === "]" && (f.value === "[" || f.value === "[^") && (g = `\\${g}`), n.posix === !0 && g === "!" && f.value === "[" && (g = "^"), f.value += g, $({
            value: g
          });
          continue;
        }
        if (p.quotes === 1 && g !== '"') {
          g = we.escapeRegex(g), f.value += g, $({
            value: g
          });
          continue;
        }
        if (g === '"') {
          p.quotes = p.quotes === 1 ? 0 : 1, n.keepQuotes === !0 && W({
            type: "text",
            value: g
          });
          continue;
        }
        if (g === "(") {
          X("parens"), W({
            type: "paren",
            value: g
          });
          continue;
        }
        if (g === ")") {
          if (p.parens === 0 && n.strictBrackets === !0) throw new SyntaxError(dt("opening", "("));
          let j = y[y.length - 1];
          if (j && p.parens === j.parens + 1) {
            et(y.pop());
            continue;
          }
          W({
            type: "paren",
            value: g,
            output: p.parens ? ")" : "\\)"
          }), re("parens");
          continue;
        }
        if (g === "[") {
          if (n.nobracket === !0 || !I().includes("]")) {
            if (n.nobracket !== !0 && n.strictBrackets === !0) throw new SyntaxError(dt("closing", "]"));
            g = `\\${g}`;
          } else X("brackets");
          W({
            type: "bracket",
            value: g
          });
          continue;
        }
        if (g === "]") {
          if (n.nobracket === !0 || f && f.type === "bracket" && f.value.length === 1) {
            W({
              type: "text",
              value: g,
              output: `\\${g}`
            });
            continue;
          }
          if (p.brackets === 0) {
            if (n.strictBrackets === !0) throw new SyntaxError(dt("opening", "["));
            W({
              type: "text",
              value: g,
              output: `\\${g}`
            });
            continue;
          }
          re("brackets");
          let j = f.value.slice(1);
          if (f.posix !== !0 && j[0] === "^" && !j.includes("/") && (g = `/${g}`), f.value += g, $({
            value: g
          }), n.literalBrackets === !1 || we.hasRegexChars(j)) continue;
          let V = we.escapeRegex(f.value);
          if (p.output = p.output.slice(0, -f.value.length), n.literalBrackets === !0) {
            p.output += V, f.value = V;
            continue;
          }
          f.value = `(${a}${V}|${f.value})`, p.output += f.value;
          continue;
        }
        if (g === "{" && n.nobrace !== !0) {
          X("braces");
          let j = {
            type: "brace",
            value: g,
            output: "(",
            outputIndex: p.output.length,
            tokensIndex: p.tokens.length
          };
          S.push(j), W(j);
          continue;
        }
        if (g === "}") {
          let j = S[S.length - 1];
          if (n.nobrace === !0 || !j) {
            W({
              type: "text",
              value: g,
              output: g
            });
            continue;
          }
          let V = ")";
          if (j.dots === !0) {
            let Z = s.slice(),
              he = [];
            for (let ue = Z.length - 1; ue >= 0 && (s.pop(), Z[ue].type !== "brace"); ue--) Z[ue].type !== "dots" && he.unshift(Z[ue].value);
            V = td(he, n), p.backtrack = !0;
          }
          if (j.comma !== !0 && j.dots !== !0) {
            let Z = p.output.slice(0, j.outputIndex),
              he = p.tokens.slice(j.tokensIndex);
            j.value = j.output = "\\{", g = V = "\\}", p.output = Z;
            for (let ue of he) p.output += ue.output || ue.value;
          }
          W({
            type: "brace",
            value: g,
            output: V
          }), re("braces"), S.pop();
          continue;
        }
        if (g === "|") {
          y.length > 0 && y[y.length - 1].conditions++, W({
            type: "text",
            value: g
          });
          continue;
        }
        if (g === ",") {
          let j = g,
            V = S[S.length - 1];
          V && A[A.length - 1] === "braces" && (V.comma = !0, j = "|"), W({
            type: "comma",
            value: g,
            output: j
          });
          continue;
        }
        if (g === "/") {
          if (f.type === "dot" && p.index === p.start + 1) {
            p.start = p.index + 1, p.consumed = "", p.output = "", s.pop(), f = o;
            continue;
          }
          W({
            type: "slash",
            value: g,
            output: v
          });
          continue;
        }
        if (g === ".") {
          if (p.braces > 0 && f.type === "dot") {
            f.value === "." && (f.output = d);
            let j = S[S.length - 1];
            f.type = "dots", f.output += g, f.value += g, j.dots = !0;
            continue;
          }
          if (p.braces + p.parens === 0 && f.type !== "bos" && f.type !== "slash") {
            W({
              type: "text",
              value: g,
              output: d
            });
            continue;
          }
          W({
            type: "dot",
            value: g,
            output: d
          });
          continue;
        }
        if (g === "?") {
          if (!(f && f.value === "(") && n.noextglob !== !0 && R() === "(" && R(2) !== "?") {
            Te("qmark", g);
            continue;
          }
          if (f && f.type === "paren") {
            let V = R(),
              Z = g;
            if (V === "<" && !we.supportsLookbehinds()) throw new Error("Node.js v10 or higher is required for regex lookbehinds");
            (f.value === "(" && !/[!=<:]/.test(V) || V === "<" && !/<([!=]|\w+>)/.test(I())) && (Z = `\\${g}`), W({
              type: "text",
              value: g,
              output: Z
            });
            continue;
          }
          if (n.dot !== !0 && (f.type === "slash" || f.type === "bos")) {
            W({
              type: "qmark",
              value: g,
              output: O
            });
            continue;
          }
          W({
            type: "qmark",
            value: g,
            output: k
          });
          continue;
        }
        if (g === "!") {
          if (n.noextglob !== !0 && R() === "(" && (R(2) !== "?" || !/[!=<:]/.test(R(3)))) {
            Te("negate", g);
            continue;
          }
          if (n.nonegate !== !0 && p.index === 0) {
            J();
            continue;
          }
        }
        if (g === "+") {
          if (n.noextglob !== !0 && R() === "(" && R(2) !== "?") {
            Te("plus", g);
            continue;
          }
          if (f && f.value === "(" || n.regex === !1) {
            W({
              type: "plus",
              value: g,
              output: h
            });
            continue;
          }
          if (f && (f.type === "bracket" || f.type === "paren" || f.type === "brace") || p.parens > 0) {
            W({
              type: "plus",
              value: g
            });
            continue;
          }
          W({
            type: "plus",
            value: h
          });
          continue;
        }
        if (g === "@") {
          if (n.noextglob !== !0 && R() === "(" && R(2) !== "?") {
            W({
              type: "at",
              extglob: !0,
              value: g,
              output: ""
            });
            continue;
          }
          W({
            type: "text",
            value: g
          });
          continue;
        }
        if (g !== "*") {
          (g === "$" || g === "^") && (g = `\\${g}`);
          let j = Zh.exec(I());
          j && (g += j[0], p.index += j[0].length), W({
            type: "text",
            value: g
          });
          continue;
        }
        if (f && (f.type === "globstar" || f.star === !0)) {
          f.type = "star", f.star = !0, f.value += g, f.output = C, p.backtrack = !0, p.globstar = !0, D(g);
          continue;
        }
        let q = I();
        if (n.noextglob !== !0 && /^\([^?]/.test(q)) {
          Te("star", g);
          continue;
        }
        if (f.type === "star") {
          if (n.noglobstar === !0) {
            D(g);
            continue;
          }
          let j = f.prev,
            V = j.prev,
            Z = j.type === "slash" || j.type === "bos",
            he = V && (V.type === "star" || V.type === "globstar");
          if (n.bash === !0 && (!Z || q[0] && q[0] !== "/")) {
            W({
              type: "star",
              value: g,
              output: ""
            });
            continue;
          }
          let ue = p.braces > 0 && (j.type === "comma" || j.type === "brace"),
            Pn = y.length && (j.type === "pipe" || j.type === "paren");
          if (!Z && j.type !== "paren" && !ue && !Pn) {
            W({
              type: "star",
              value: g,
              output: ""
            });
            continue;
          }
          for (; q.slice(0, 3) === "/**";) {
            let qt = e[p.index + 4];
            if (qt && qt !== "/") break;
            q = q.slice(3), D("/**", 3);
          }
          if (j.type === "bos" && E()) {
            f.type = "globstar", f.value += g, f.output = _(n), p.output = f.output, p.globstar = !0, D(g);
            continue;
          }
          if (j.type === "slash" && j.prev.type !== "bos" && !he && E()) {
            p.output = p.output.slice(0, -(j.output + f.output).length), j.output = `(?:${j.output}`, f.type = "globstar", f.output = _(n) + (n.strictSlashes ? ")" : "|$)"), f.value += g, p.globstar = !0, p.output += j.output + f.output, D(g);
            continue;
          }
          if (j.type === "slash" && j.prev.type !== "bos" && q[0] === "/") {
            let qt = q[1] !== void 0 ? "|$" : "";
            p.output = p.output.slice(0, -(j.output + f.output).length), j.output = `(?:${j.output}`, f.type = "globstar", f.output = `${_(n)}${v}|${v}${qt})`, f.value += g, p.output += j.output + f.output, p.globstar = !0, D(g + P()), W({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          if (j.type === "bos" && q[0] === "/") {
            f.type = "globstar", f.value += g, f.output = `(?:^|${v}|${_(n)}${v})`, p.output = f.output, p.globstar = !0, D(g + P()), W({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          p.output = p.output.slice(0, -f.output.length), f.type = "globstar", f.output = _(n), f.value += g, p.output += f.output, p.globstar = !0, D(g);
          continue;
        }
        let Q = {
          type: "star",
          value: g,
          output: C
        };
        if (n.bash === !0) {
          Q.output = ".*?", (f.type === "bos" || f.type === "slash") && (Q.output = b + Q.output), W(Q);
          continue;
        }
        if (f && (f.type === "bracket" || f.type === "paren") && n.regex === !0) {
          Q.output = g, W(Q);
          continue;
        }
        (p.index === p.start || f.type === "slash" || f.type === "dot") && (f.type === "dot" ? (p.output += N, f.output += N) : n.dot === !0 ? (p.output += L, f.output += L) : (p.output += b, f.output += b), R() !== "*" && (p.output += m, f.output += m)), W(Q);
      }
      for (; p.brackets > 0;) {
        if (n.strictBrackets === !0) throw new SyntaxError(dt("closing", "]"));
        p.output = we.escapeLast(p.output, "["), re("brackets");
      }
      for (; p.parens > 0;) {
        if (n.strictBrackets === !0) throw new SyntaxError(dt("closing", ")"));
        p.output = we.escapeLast(p.output, "("), re("parens");
      }
      for (; p.braces > 0;) {
        if (n.strictBrackets === !0) throw new SyntaxError(dt("closing", "}"));
        p.output = we.escapeLast(p.output, "{"), re("braces");
      }
      if (n.strictSlashes !== !0 && (f.type === "star" || f.type === "bracket") && W({
        type: "maybe_slash",
        value: "",
        output: `${v}?`
      }), p.backtrack === !0) {
        p.output = "";
        for (let q of p.tokens) p.output += q.output != null ? q.output : q.value, q.suffix && (p.output += q.suffix);
      }
      return p;
    };
  Nr.fastpaths = (e, t) => {
    let n = {
        ...t
      },
      r = typeof n.maxLength == "number" ? Math.min(yn, n.maxLength) : yn,
      i = e.length;
    if (i > r) throw new SyntaxError(`Input length: ${i}, exceeds maximum allowed length: ${r}`);
    e = Ka[e] || e;
    let o = we.isWindows(t),
      {
        DOT_LITERAL: s,
        SLASH_LITERAL: a,
        ONE_CHAR: u,
        DOTS_SLASH: l,
        NO_DOT: c,
        NO_DOTS: d,
        NO_DOTS_SLASH: h,
        STAR: v,
        START_ANCHOR: m
      } = mn.globChars(o),
      w = n.dot ? d : c,
      T = n.dot ? h : c,
      N = n.capture ? "" : "?:",
      L = {
        negated: !1,
        prefix: ""
      },
      k = n.bash === !0 ? ".*?" : v;
    n.capture && (k = `(${k})`);
    let O = b => b.noglobstar === !0 ? k : `(${N}(?:(?!${m}${b.dot ? l : s}).)*?)`,
      F = b => {
        switch (b) {
          case "*":
            return `${w}${u}${k}`;
          case ".*":
            return `${s}${u}${k}`;
          case "*.*":
            return `${w}${k}${s}${u}${k}`;
          case "*/*":
            return `${w}${k}${a}${u}${T}${k}`;
          case "**":
            return w + O(n);
          case "**/*":
            return `(?:${w}${O(n)}${a})?${T}${u}${k}`;
          case "**/*.*":
            return `(?:${w}${O(n)}${a})?${T}${k}${s}${u}${k}`;
          case "**/.*":
            return `(?:${w}${O(n)}${a})?${s}${u}${k}`;
          default:
            {
              let x = /^(.*?)\.(\w+)$/.exec(b);
              if (!x) return;
              let C = F(x[1]);
              return C ? C + s + x[2] : void 0;
            }
        }
      },
      M = we.removePrefix(e, L),
      _ = F(M);
    return _ && n.strictSlashes !== !0 && (_ += `${a}?`), _;
  };
  Xa.exports = Nr;
});
var Za = H((jm, Qa) => {
  "use strict";

  var nd = require("path"),
    rd = Ja(),
    Fr = za(),
    Mr = It(),
    id = Lt(),
    od = e => e && typeof e == "object" && !Array.isArray(e),
    oe = (e, t, n = !1) => {
      if (Array.isArray(e)) {
        let c = e.map(h => oe(h, t, n));
        return h => {
          for (let v of c) {
            let m = v(h);
            if (m) return m;
          }
          return !1;
        };
      }
      let r = od(e) && e.tokens && e.input;
      if (e === "" || typeof e != "string" && !r) throw new TypeError("Expected pattern to be a non-empty string");
      let i = t || {},
        o = Mr.isWindows(t),
        s = r ? oe.compileRe(e, t) : oe.makeRe(e, t, !1, !0),
        a = s.state;
      delete s.state;
      let u = () => !1;
      if (i.ignore) {
        let c = {
          ...t,
          ignore: null,
          onMatch: null,
          onResult: null
        };
        u = oe(i.ignore, c, n);
      }
      let l = (c, d = !1) => {
        let {
            isMatch: h,
            match: v,
            output: m
          } = oe.test(c, s, t, {
            glob: e,
            posix: o
          }),
          w = {
            glob: e,
            state: a,
            regex: s,
            posix: o,
            input: c,
            output: m,
            match: v,
            isMatch: h
          };
        return typeof i.onResult == "function" && i.onResult(w), h === !1 ? (w.isMatch = !1, d ? w : !1) : u(c) ? (typeof i.onIgnore == "function" && i.onIgnore(w), w.isMatch = !1, d ? w : !1) : (typeof i.onMatch == "function" && i.onMatch(w), d ? w : !0);
      };
      return n && (l.state = a), l;
    };
  oe.test = (e, t, n, {
    glob: r,
    posix: i
  } = {}) => {
    if (typeof e != "string") throw new TypeError("Expected input to be a string");
    if (e === "") return {
      isMatch: !1,
      output: ""
    };
    let o = n || {},
      s = o.format || (i ? Mr.toPosixSlashes : null),
      a = e === r,
      u = a && s ? s(e) : e;
    return a === !1 && (u = s ? s(e) : e, a = u === r), (a === !1 || o.capture === !0) && (o.matchBase === !0 || o.basename === !0 ? a = oe.matchBase(e, t, n, i) : a = t.exec(u)), {
      isMatch: !!a,
      match: a,
      output: u
    };
  };
  oe.matchBase = (e, t, n, r = Mr.isWindows(n)) => (t instanceof RegExp ? t : oe.makeRe(t, n)).test(nd.basename(e));
  oe.isMatch = (e, t, n) => oe(t, n)(e);
  oe.parse = (e, t) => Array.isArray(e) ? e.map(n => oe.parse(n, t)) : Fr(e, {
    ...t,
    fastpaths: !1
  });
  oe.scan = (e, t) => rd(e, t);
  oe.compileRe = (e, t, n = !1, r = !1) => {
    if (n === !0) return e.output;
    let i = t || {},
      o = i.contains ? "" : "^",
      s = i.contains ? "" : "$",
      a = `${o}(?:${e.output})${s}`;
    e && e.negated === !0 && (a = `^(?!${a}).*$`);
    let u = oe.toRegex(a, t);
    return r === !0 && (u.state = e), u;
  };
  oe.makeRe = (e, t = {}, n = !1, r = !1) => {
    if (!e || typeof e != "string") throw new TypeError("Expected a non-empty string");
    let i = {
      negated: !1,
      fastpaths: !0
    };
    return t.fastpaths !== !1 && (e[0] === "." || e[0] === "*") && (i.output = Fr.fastpaths(e, t)), i.output || (i = Fr(e, t)), oe.compileRe(i, t, n, r);
  };
  oe.toRegex = (e, t) => {
    try {
      let n = t || {};
      return new RegExp(e, n.flags || (n.nocase ? "i" : ""));
    } catch (n) {
      if (t && t.debug === !0) throw n;
      return /$^/;
    }
  };
  oe.constants = id;
  Qa.exports = oe;
});
var tu = H((Hm, eu) => {
  "use strict";

  eu.exports = Za();
});
var au = H((qm, su) => {
  "use strict";

  var ru = require("util"),
    iu = Fa(),
    _e = tu(),
    Dr = It(),
    nu = e => e === "" || e === "./",
    ou = e => {
      let t = e.indexOf("{");
      return t > -1 && e.indexOf("}", t) > -1;
    },
    te = (e, t, n) => {
      t = [].concat(t), e = [].concat(e);
      let r = new Set(),
        i = new Set(),
        o = new Set(),
        s = 0,
        a = c => {
          o.add(c.output), n && n.onResult && n.onResult(c);
        };
      for (let c = 0; c < t.length; c++) {
        let d = _e(String(t[c]), {
            ...n,
            onResult: a
          }, !0),
          h = d.state.negated || d.state.negatedExtglob;
        h && s++;
        for (let v of e) {
          let m = d(v, !0);
          (h ? !m.isMatch : m.isMatch) && (h ? r.add(m.output) : (r.delete(m.output), i.add(m.output)));
        }
      }
      let l = (s === t.length ? [...o] : [...i]).filter(c => !r.has(c));
      if (n && l.length === 0) {
        if (n.failglob === !0) throw new Error(`No matches found for "${t.join(", ")}"`);
        if (n.nonull === !0 || n.nullglob === !0) return n.unescape ? t.map(c => c.replace(/\\/g, "")) : t;
      }
      return l;
    };
  te.match = te;
  te.matcher = (e, t) => _e(e, t);
  te.isMatch = (e, t, n) => _e(t, n)(e);
  te.any = te.isMatch;
  te.not = (e, t, n = {}) => {
    t = [].concat(t).map(String);
    let r = new Set(),
      i = [],
      o = a => {
        n.onResult && n.onResult(a), i.push(a.output);
      },
      s = new Set(te(e, t, {
        ...n,
        onResult: o
      }));
    for (let a of i) s.has(a) || r.add(a);
    return [...r];
  };
  te.contains = (e, t, n) => {
    if (typeof e != "string") throw new TypeError(`Expected a string: "${ru.inspect(e)}"`);
    if (Array.isArray(t)) return t.some(r => te.contains(e, r, n));
    if (typeof t == "string") {
      if (nu(e) || nu(t)) return !1;
      if (e.includes(t) || e.startsWith("./") && e.slice(2).includes(t)) return !0;
    }
    return te.isMatch(e, t, {
      ...n,
      contains: !0
    });
  };
  te.matchKeys = (e, t, n) => {
    if (!Dr.isObject(e)) throw new TypeError("Expected the first argument to be an object");
    let r = te(Object.keys(e), t, n),
      i = {};
    for (let o of r) i[o] = e[o];
    return i;
  };
  te.some = (e, t, n) => {
    let r = [].concat(e);
    for (let i of [].concat(t)) {
      let o = _e(String(i), n);
      if (r.some(s => o(s))) return !0;
    }
    return !1;
  };
  te.every = (e, t, n) => {
    let r = [].concat(e);
    for (let i of [].concat(t)) {
      let o = _e(String(i), n);
      if (!r.every(s => o(s))) return !1;
    }
    return !0;
  };
  te.all = (e, t, n) => {
    if (typeof e != "string") throw new TypeError(`Expected a string: "${ru.inspect(e)}"`);
    return [].concat(t).every(r => _e(r, n)(e));
  };
  te.capture = (e, t, n) => {
    let r = Dr.isWindows(n),
      o = _e.makeRe(String(e), {
        ...n,
        capture: !0
      }).exec(r ? Dr.toPosixSlashes(t) : t);
    if (o) return o.slice(1).map(s => s === void 0 ? "" : s);
  };
  te.makeRe = (...e) => _e.makeRe(...e);
  te.scan = (...e) => _e.scan(...e);
  te.parse = (e, t) => {
    let n = [];
    for (let r of [].concat(e || [])) for (let i of iu(String(r), t)) n.push(_e.parse(i, t));
    return n;
  };
  te.braces = (e, t) => {
    if (typeof e != "string") throw new TypeError("Expected a string");
    return t && t.nobrace === !0 || !ou(e) ? [e] : iu(e, t);
  };
  te.braceExpand = (e, t) => {
    if (typeof e != "string") throw new TypeError("Expected a string");
    return te.braces(e, {
      ...t,
      expand: !0
    });
  };
  te.hasBraces = ou;
  su.exports = te;
});
var lu = H(($m, cu) => {
  "use strict";

  var uu = require("fs"),
    sd = au(),
    xn = require("path");
  cu.exports = ad;
  function ad(e) {
    e || (e = process.cwd());
    let t = null,
      n = xn.normalize(e);
    do {
      let r = cd(n),
        i = ud(r);
      if (i) {
        let o = xn.relative(n, e);
        return o === "" || sd([o], i).length > 0 ? n : null;
      }
      t = n, n = xn.dirname(n);
    } while (n !== t);
    return null;
  }
  function ud(e) {
    let t = (e || {}).workspaces;
    return t && t.packages || (Array.isArray(t) ? t : null);
  }
  function cd(e) {
    let t = xn.join(e, "package.json");
    return uu.existsSync(t) ? JSON.parse(uu.readFileSync(t, "utf8")) : null;
  }
});
var Nu = H(vt => {
  "use strict";

  Object.defineProperty(vt, "__esModule", {
    value: !0
  });
  vt.sync = vt.isexe = void 0;
  var Rd = require("fs"),
    Cd = require("fs/promises"),
    Od = async (e, t = {}) => {
      let {
        ignoreErrors: n = !1
      } = t;
      try {
        return Iu(await (0, Cd.stat)(e), t);
      } catch (r) {
        let i = r;
        if (n || i.code === "EACCES") return !1;
        throw i;
      }
    };
  vt.isexe = Od;
  var Pd = (e, t = {}) => {
    let {
      ignoreErrors: n = !1
    } = t;
    try {
      return Iu((0, Rd.statSync)(e), t);
    } catch (r) {
      let i = r;
      if (n || i.code === "EACCES") return !1;
      throw i;
    }
  };
  vt.sync = Pd;
  var Iu = (e, t) => e.isFile() && Ld(e, t),
    Ld = (e, t) => {
      let n = t.uid ?? process.getuid?.(),
        r = t.groups ?? process.getgroups?.() ?? [],
        i = t.gid ?? process.getgid?.() ?? r[0];
      if (n === void 0 || i === void 0) throw new Error("cannot get uid or gid");
      let o = new Set([i, ...r]),
        s = e.mode,
        a = e.uid,
        u = e.gid,
        l = parseInt("100", 8),
        c = parseInt("010", 8),
        d = parseInt("001", 8),
        h = l | c;
      return !!(s & d || s & c && o.has(u) || s & l && a === n || s & h && n === 0);
    };
});
var Mu = H(bt => {
  "use strict";

  Object.defineProperty(bt, "__esModule", {
    value: !0
  });
  bt.sync = bt.isexe = void 0;
  var Id = require("fs"),
    Nd = require("fs/promises"),
    Fd = async (e, t = {}) => {
      let {
        ignoreErrors: n = !1
      } = t;
      try {
        return Fu(await (0, Nd.stat)(e), e, t);
      } catch (r) {
        let i = r;
        if (n || i.code === "EACCES") return !1;
        throw i;
      }
    };
  bt.isexe = Fd;
  var Md = (e, t = {}) => {
    let {
      ignoreErrors: n = !1
    } = t;
    try {
      return Fu((0, Id.statSync)(e), e, t);
    } catch (r) {
      let i = r;
      if (n || i.code === "EACCES") return !1;
      throw i;
    }
  };
  bt.sync = Md;
  var Dd = (e, t) => {
      let {
          pathExt: n = process.env.PATHEXT || ""
        } = t,
        r = n.split(";");
      if (r.indexOf("") !== -1) return !0;
      for (let i = 0; i < r.length; i++) {
        let o = r[i].toLowerCase(),
          s = e.substring(e.length - o.length).toLowerCase();
        if (o && s === o) return !0;
      }
      return !1;
    },
    Fu = (e, t, n) => e.isFile() && Dd(t, n);
});
var ju = H(Du => {
  "use strict";

  Object.defineProperty(Du, "__esModule", {
    value: !0
  });
});
var Gu = H(le => {
  "use strict";

  var Hu = le && le.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    jd = le && le.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    qu = le && le.__importStar || function (e) {
      if (e && e.__esModule) return e;
      var t = {};
      if (e != null) for (var n in e) n !== "default" && Object.prototype.hasOwnProperty.call(e, n) && Hu(t, e, n);
      return jd(t, e), t;
    },
    Hd = le && le.__exportStar || function (e, t) {
      for (var n in e) n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && Hu(t, e, n);
    };
  Object.defineProperty(le, "__esModule", {
    value: !0
  });
  le.sync = le.isexe = le.posix = le.win32 = void 0;
  var $u = qu(Nu());
  le.posix = $u;
  var Uu = qu(Mu());
  le.win32 = Uu;
  Hd(ju(), le);
  var qd = process.env._ISEXE_TEST_PLATFORM_ || process.platform,
    Bu = qd === "win32" ? Uu : $u;
  le.isexe = Bu.isexe;
  le.sync = Bu.sync;
});
var ec = H((l0, Zu) => {
  var {
      isexe: $d,
      sync: Ud
    } = Gu(),
    {
      join: Bd,
      delimiter: Gd,
      sep: Wu,
      posix: Yu
    } = require("path"),
    Vu = process.platform === "win32",
    Ju = new RegExp(`[${Yu.sep}${Wu === Yu.sep ? "" : Wu}]`.replace(/(\\)/g, "\\$1")),
    Wd = new RegExp(`^\\.${Ju.source}`),
    Ku = e => Object.assign(new Error(`not found: ${e}`), {
      code: "ENOENT"
    }),
    Xu = (e, {
      path: t = process.env.PATH,
      pathExt: n = process.env.PATHEXT,
      delimiter: r = Gd
    }) => {
      let i = e.match(Ju) ? [""] : [...(Vu ? [process.cwd()] : []), ...(t || "").split(r)];
      if (Vu) {
        let o = n || [".EXE", ".CMD", ".BAT", ".COM"].join(r),
          s = o.split(r).flatMap(a => [a, a.toLowerCase()]);
        return e.includes(".") && s[0] !== "" && s.unshift(""), {
          pathEnv: i,
          pathExt: s,
          pathExtExe: o
        };
      }
      return {
        pathEnv: i,
        pathExt: [""]
      };
    },
    zu = (e, t) => {
      let n = /^".*"$/.test(e) ? e.slice(1, -1) : e;
      return (!n && Wd.test(t) ? t.slice(0, 2) : "") + Bd(n, t);
    },
    Qu = async (e, t = {}) => {
      let {
          pathEnv: n,
          pathExt: r,
          pathExtExe: i
        } = Xu(e, t),
        o = [];
      for (let s of n) {
        let a = zu(s, e);
        for (let u of r) {
          let l = a + u;
          if (await $d(l, {
            pathExt: i,
            ignoreErrors: !0
          })) {
            if (!t.all) return l;
            o.push(l);
          }
        }
      }
      if (t.all && o.length) return o;
      if (t.nothrow) return null;
      throw Ku(e);
    },
    Yd = (e, t = {}) => {
      let {
          pathEnv: n,
          pathExt: r,
          pathExtExe: i
        } = Xu(e, t),
        o = [];
      for (let s of n) {
        let a = zu(s, e);
        for (let u of r) {
          let l = a + u;
          if (Ud(l, {
            pathExt: i,
            ignoreErrors: !0
          })) {
            if (!t.all) return l;
            o.push(l);
          }
        }
      }
      if (t.all && o.length) return o;
      if (t.nothrow) return null;
      throw Ku(e);
    };
  Zu.exports = Qu;
  Qu.sync = Yd;
});
var eg = {};
uc(eg, {
  activate: () => Vd,
  deactivate: () => Zd
});
module.exports = cc(eg);
var On = xe(Yr()),
  z = xe(require("vscode"));