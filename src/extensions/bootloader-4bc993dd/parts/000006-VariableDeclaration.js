var ln = w((rl, an) => {
    "use strict";

    var rt = Pe(),
      Q = Le(),
      {
        MAX_LENGTH: nt,
        POSIX_REGEX_SOURCE: zo,
        REGEX_NON_SPECIAL_CHARS: Qo,
        REGEX_SPECIAL_CHARS_BACKREF: Yo,
        REPLACEMENTS: on
      } = rt,
      Zo = (e, t) => {
        if (typeof t.expandRange == "function") return t.expandRange(...e, t);
        e.sort();
        let r = `[${e.join("-")}]`;
        try {
          new RegExp(r);
        } catch {
          return e.map(s => Q.escapeRegex(s)).join("..");
        }
        return r;
      },
      Re = (e, t) => `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`,
      Dt = (e, t) => {
        if (typeof e != "string") throw new TypeError("Expected a string");
        e = on[e] || e;
        let r = {
            ...t
          },
          n = typeof r.maxLength == "number" ? Math.min(nt, r.maxLength) : nt,
          s = e.length;
        if (s > n) throw new SyntaxError(`Input length: ${s}, exceeds maximum allowed length: ${n}`);
        let o = {
            type: "bos",
            value: "",
            output: r.prepend || ""
          },
          i = [o],
          a = r.capture ? "" : "?:",
          l = Q.isWindows(t),
          u = rt.globChars(l),
          c = rt.extglobChars(u),
          {
            DOT_LITERAL: g,
            PLUS_LITERAL: p,
            SLASH_LITERAL: b,
            ONE_CHAR: _,
            DOTS_SLASH: m,
            NO_DOT: v,
            NO_DOT_SLASH: k,
            NO_DOTS_SLASH: $,
            QMARK: O,
            QMARK_NO_DOT: q,
            STAR: B,
            START_ANCHOR: ee
          } = u,
          F = x => `(${a}(?:(?!${ee}${x.dot ? m : g}).)*?)`,
          S = r.dot ? "" : v,
          R = r.dot ? O : q,
          U = r.bash === !0 ? F(r) : B;
        r.capture && (U = `(${U})`), typeof r.noext == "boolean" && (r.noextglob = r.noext);
        let h = {
          input: e,
          index: -1,
          start: 0,
          dot: r.dot === !0,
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
          tokens: i
        };
        e = Q.removePrefix(e, h), s = e.length;
        let P = [],
          I = [],
          de = [],
          f = o,
          d,
          G = () => h.index === s - 1,
          A = h.peek = (x = 1) => e[h.index + x],
          re = h.advance = () => e[++h.index] || "",
          ne = () => e.slice(h.index + 1),
          X = (x = "", N = 0) => {
            h.consumed += x, h.index += N;
          },
          Ke = x => {
            h.output += x.output != null ? x.output : x.value, X(x.value);
          },
          Ls = () => {
            let x = 1;
            for (; A() === "!" && (A(2) !== "(" || A(3) === "?");) re(), h.start++, x++;
            return x % 2 === 0 ? !1 : (h.negated = !0, h.start++, !0);
          },
          Xe = x => {
            h[x]++, de.push(x);
          },
          _e = x => {
            h[x]--, de.pop();
          },
          C = x => {
            if (f.type === "globstar") {
              let N = h.braces > 0 && (x.type === "comma" || x.type === "brace"),
                y = x.extglob === !0 || P.length && (x.type === "pipe" || x.type === "paren");
              x.type !== "slash" && x.type !== "paren" && !N && !y && (h.output = h.output.slice(0, -f.output.length), f.type = "star", f.value = "*", f.output = U, h.output += f.output);
            }
            if (P.length && x.type !== "paren" && (P[P.length - 1].inner += x.value), (x.value || x.output) && Ke(x), f && f.type === "text" && x.type === "text") {
              f.output = (f.output || f.value) + x.value, f.value += x.value;
              return;
            }
            x.prev = f, i.push(x), f = x;
          },
          ze = (x, N) => {
            let y = {
              ...c[N],
              conditions: 1,
              inner: ""
            };
            y.prev = f, y.parens = h.parens, y.output = h.output;
            let T = (r.capture ? "(" : "") + y.open;
            Xe("parens"), C({
              type: x,
              value: N,
              output: h.output ? "" : _
            }), C({
              type: "paren",
              extglob: !0,
              value: re(),
              output: T
            }), P.push(y);
          },
          Ds = x => {
            let N = x.close + (r.capture ? ")" : ""),
              y;
            if (x.type === "negate") {
              let T = U;
              if (x.inner && x.inner.length > 1 && x.inner.includes("/") && (T = F(r)), (T !== U || G() || /^\)+$/.test(ne())) && (N = x.close = `)$))${T}`), x.inner.includes("*") && (y = ne()) && /^\.[^\\/.]+$/.test(y)) {
                let D = Dt(y, {
                  ...t,
                  fastpaths: !1
                }).output;
                N = x.close = `)${D})${T})`;
              }
              x.prev.type === "bos" && (h.negatedExtglob = !0);
            }
            C({
              type: "paren",
              extglob: !0,
              value: d,
              output: N
            }), _e("parens");
          };
        if (r.fastpaths !== !1 && !/(^[*!]|[/()[\]{}"])/.test(e)) {
          let x = !1,
            N = e.replace(Yo, (y, T, D, V, j, vt) => V === "\\" ? (x = !0, y) : V === "?" ? T ? T + V + (j ? O.repeat(j.length) : "") : vt === 0 ? R + (j ? O.repeat(j.length) : "") : O.repeat(D.length) : V === "." ? g.repeat(D.length) : V === "*" ? T ? T + V + (j ? U : "") : U : T ? y : `\\${y}`);
          return x === !0 && (r.unescape === !0 ? N = N.replace(/\\/g, "") : N = N.replace(/\\+/g, y => y.length % 2 === 0 ? "\\\\" : y ? "\\" : "")), N === e && r.contains === !0 ? (h.output = e, h) : (h.output = Q.wrapOutput(N, h, t), h);
        }
        for (; !G();) {
          if (d = re(), d === "\0") continue;
          if (d === "\\") {
            let y = A();
            if (y === "/" && r.bash !== !0 || y === "." || y === ";") continue;
            if (!y) {
              d += "\\", C({
                type: "text",
                value: d
              });
              continue;
            }
            let T = /^\\+/.exec(ne()),
              D = 0;
            if (T && T[0].length > 2 && (D = T[0].length, h.index += D, D % 2 !== 0 && (d += "\\")), r.unescape === !0 ? d = re() : d += re(), h.brackets === 0) {
              C({
                type: "text",
                value: d
              });
              continue;
            }
          }
          if (h.brackets > 0 && (d !== "]" || f.value === "[" || f.value === "[^")) {
            if (r.posix !== !1 && d === ":") {
              let y = f.value.slice(1);
              if (y.includes("[") && (f.posix = !0, y.includes(":"))) {
                let T = f.value.lastIndexOf("["),
                  D = f.value.slice(0, T),
                  V = f.value.slice(T + 2),
                  j = zo[V];
                if (j) {
                  f.value = D + j, h.backtrack = !0, re(), !o.output && i.indexOf(f) === 1 && (o.output = _);
                  continue;
                }
              }
            }
            (d === "[" && A() !== ":" || d === "-" && A() === "]") && (d = `\\${d}`), d === "]" && (f.value === "[" || f.value === "[^") && (d = `\\${d}`), r.posix === !0 && d === "!" && f.value === "[" && (d = "^"), f.value += d, Ke({
              value: d
            });
            continue;
          }
          if (h.quotes === 1 && d !== '"') {
            d = Q.escapeRegex(d), f.value += d, Ke({
              value: d
            });
            continue;
          }
          if (d === '"') {
            h.quotes = h.quotes === 1 ? 0 : 1, r.keepQuotes === !0 && C({
              type: "text",
              value: d
            });
            continue;
          }
          if (d === "(") {
            Xe("parens"), C({
              type: "paren",
              value: d
            });
            continue;
          }
          if (d === ")") {
            if (h.parens === 0 && r.strictBrackets === !0) throw new SyntaxError(Re("opening", "("));
            let y = P[P.length - 1];
            if (y && h.parens === y.parens + 1) {
              Ds(P.pop());
              continue;
            }
            C({
              type: "paren",
              value: d,
              output: h.parens ? ")" : "\\)"
            }), _e("parens");
            continue;
          }
          if (d === "[") {
            if (r.nobracket === !0 || !ne().includes("]")) {
              if (r.nobracket !== !0 && r.strictBrackets === !0) throw new SyntaxError(Re("closing", "]"));
              d = `\\${d}`;
            } else Xe("brackets");
            C({
              type: "bracket",
              value: d
            });
            continue;
          }
          if (d === "]") {
            if (r.nobracket === !0 || f && f.type === "bracket" && f.value.length === 1) {
              C({
                type: "text",
                value: d,
                output: `\\${d}`
              });
              continue;
            }
            if (h.brackets === 0) {
              if (r.strictBrackets === !0) throw new SyntaxError(Re("opening", "["));
              C({
                type: "text",
                value: d,
                output: `\\${d}`
              });
              continue;
            }
            _e("brackets");
            let y = f.value.slice(1);
            if (f.posix !== !0 && y[0] === "^" && !y.includes("/") && (d = `/${d}`), f.value += d, Ke({
              value: d
            }), r.literalBrackets === !1 || Q.hasRegexChars(y)) continue;
            let T = Q.escapeRegex(f.value);
            if (h.output = h.output.slice(0, -f.value.length), r.literalBrackets === !0) {
              h.output += T, f.value = T;
              continue;
            }
            f.value = `(${a}${T}|${f.value})`, h.output += f.value;
            continue;
          }
          if (d === "{" && r.nobrace !== !0) {
            Xe("braces");
            let y = {
              type: "brace",
              value: d,
              output: "(",
              outputIndex: h.output.length,
              tokensIndex: h.tokens.length
            };
            I.push(y), C(y);
            continue;
          }
          if (d === "}") {
            let y = I[I.length - 1];
            if (r.nobrace === !0 || !y) {
              C({
                type: "text",
                value: d,
                output: d
              });
              continue;
            }
            let T = ")";
            if (y.dots === !0) {
              let D = i.slice(),
                V = [];
              for (let j = D.length - 1; j >= 0 && (i.pop(), D[j].type !== "brace"); j--) D[j].type !== "dots" && V.unshift(D[j].value);
              T = Zo(V, r), h.backtrack = !0;
            }
            if (y.comma !== !0 && y.dots !== !0) {
              let D = h.output.slice(0, y.outputIndex),
                V = h.tokens.slice(y.tokensIndex);
              y.value = y.output = "\\{", d = T = "\\}", h.output = D;
              for (let j of V) h.output += j.output || j.value;
            }
            C({
              type: "brace",
              value: d,
              output: T
            }), _e("braces"), I.pop();
            continue;
          }
          if (d === "|") {
            P.length > 0 && P[P.length - 1].conditions++, C({
              type: "text",
              value: d
            });
            continue;
          }
          if (d === ",") {
            let y = d,
              T = I[I.length - 1];
            T && de[de.length - 1] === "braces" && (T.comma = !0, y = "|"), C({
              type: "comma",
              value: d,
              output: y
            });
            continue;
          }
          if (d === "/") {
            if (f.type === "dot" && h.index === h.start + 1) {
              h.start = h.index + 1, h.consumed = "", h.output = "", i.pop(), f = o;
              continue;
            }
            C({
              type: "slash",
              value: d,
              output: b
            });
            continue;
          }
          if (d === ".") {
            if (h.braces > 0 && f.type === "dot") {
              f.value === "." && (f.output = g);
              let y = I[I.length - 1];
              f.type = "dots", f.output += d, f.value += d, y.dots = !0;
              continue;
            }
            if (h.braces + h.parens === 0 && f.type !== "bos" && f.type !== "slash") {
              C({
                type: "text",
                value: d,
                output: g
              });
              continue;
            }
            C({
              type: "dot",
              value: d,
              output: g
            });
            continue;
          }
          if (d === "?") {
            if (!(f && f.value === "(") && r.noextglob !== !0 && A() === "(" && A(2) !== "?") {
              ze("qmark", d);
              continue;
            }
            if (f && f.type === "paren") {
              let T = A(),
                D = d;
              if (T === "<" && !Q.supportsLookbehinds()) throw new Error("Node.js v10 or higher is required for regex lookbehinds");
              (f.value === "(" && !/[!=<:]/.test(T) || T === "<" && !/<([!=]|\w+>)/.test(ne())) && (D = `\\${d}`), C({
                type: "text",
                value: d,
                output: D
              });
              continue;
            }
            if (r.dot !== !0 && (f.type === "slash" || f.type === "bos")) {
              C({
                type: "qmark",
                value: d,
                output: q
              });
              continue;
            }
            C({
              type: "qmark",
              value: d,
              output: O
            });
            continue;
          }
          if (d === "!") {
            if (r.noextglob !== !0 && A() === "(" && (A(2) !== "?" || !/[!=<:]/.test(A(3)))) {
              ze("negate", d);
              continue;
            }
            if (r.nonegate !== !0 && h.index === 0) {
              Ls();
              continue;
            }
          }
          if (d === "+") {
            if (r.noextglob !== !0 && A() === "(" && A(2) !== "?") {
              ze("plus", d);
              continue;
            }
            if (f && f.value === "(" || r.regex === !1) {
              C({
                type: "plus",
                value: d,
                output: p
              });
              continue;
            }
            if (f && (f.type === "bracket" || f.type === "paren" || f.type === "brace") || h.parens > 0) {
              C({
                type: "plus",
                value: d
              });
              continue;
            }
            C({
              type: "plus",
              value: p
            });
            continue;
          }
          if (d === "@") {
            if (r.noextglob !== !0 && A() === "(" && A(2) !== "?") {
              C({
                type: "at",
                extglob: !0,
                value: d,
                output: ""
              });
              continue;
            }
            C({
              type: "text",
              value: d
            });
            continue;
          }
          if (d !== "*") {
            (d === "$" || d === "^") && (d = `\\${d}`);
            let y = Qo.exec(ne());
            y && (d += y[0], h.index += y[0].length), C({
              type: "text",
              value: d
            });
            continue;
          }
          if (f && (f.type === "globstar" || f.star === !0)) {
            f.type = "star", f.star = !0, f.value += d, f.output = U, h.backtrack = !0, h.globstar = !0, X(d);
            continue;
          }
          let x = ne();
          if (r.noextglob !== !0 && /^\([^?]/.test(x)) {
            ze("star", d);
            continue;
          }
          if (f.type === "star") {
            if (r.noglobstar === !0) {
              X(d);
              continue;
            }
            let y = f.prev,
              T = y.prev,
              D = y.type === "slash" || y.type === "bos",
              V = T && (T.type === "star" || T.type === "globstar");
            if (r.bash === !0 && (!D || x[0] && x[0] !== "/")) {
              C({
                type: "star",
                value: d,
                output: ""
              });
              continue;
            }
            let j = h.braces > 0 && (y.type === "comma" || y.type === "brace"),
              vt = P.length && (y.type === "pipe" || y.type === "paren");
            if (!D && y.type !== "paren" && !j && !vt) {
              C({
                type: "star",
                value: d,
                output: ""
              });
              continue;
            }
            for (; x.slice(0, 3) === "/**";) {
              let Qe = e[h.index + 4];
              if (Qe && Qe !== "/") break;
              x = x.slice(3), X("/**", 3);
            }
            if (y.type === "bos" && G()) {
              f.type = "globstar", f.value += d, f.output = F(r), h.output = f.output, h.globstar = !0, X(d);
              continue;
            }
            if (y.type === "slash" && y.prev.type !== "bos" && !V && G()) {
              h.output = h.output.slice(0, -(y.output + f.output).length), y.output = `(?:${y.output}`, f.type = "globstar", f.output = F(r) + (r.strictSlashes ? ")" : "|$)"), f.value += d, h.globstar = !0, h.output += y.output + f.output, X(d);
              continue;
            }
            if (y.type === "slash" && y.prev.type !== "bos" && x[0] === "/") {
              let Qe = x[1] !== void 0 ? "|$" : "";
              h.output = h.output.slice(0, -(y.output + f.output).length), y.output = `(?:${y.output}`, f.type = "globstar", f.output = `${F(r)}${b}|${b}${Qe})`, f.value += d, h.output += y.output + f.output, h.globstar = !0, X(d + re()), C({
                type: "slash",
                value: "/",
                output: ""
              });
              continue;
            }
            if (y.type === "bos" && x[0] === "/") {
              f.type = "globstar", f.value += d, f.output = `(?:^|${b}|${F(r)}${b})`, h.output = f.output, h.globstar = !0, X(d + re()), C({
                type: "slash",
                value: "/",
                output: ""
              });
              continue;
            }
            h.output = h.output.slice(0, -f.output.length), f.type = "globstar", f.output = F(r), f.value += d, h.output += f.output, h.globstar = !0, X(d);
            continue;
          }
          let N = {
            type: "star",
            value: d,
            output: U
          };
          if (r.bash === !0) {
            N.output = ".*?", (f.type === "bos" || f.type === "slash") && (N.output = S + N.output), C(N);
            continue;
          }
          if (f && (f.type === "bracket" || f.type === "paren") && r.regex === !0) {
            N.output = d, C(N);
            continue;
          }
          (h.index === h.start || f.type === "slash" || f.type === "dot") && (f.type === "dot" ? (h.output += k, f.output += k) : r.dot === !0 ? (h.output += $, f.output += $) : (h.output += S, f.output += S), A() !== "*" && (h.output += _, f.output += _)), C(N);
        }
        for (; h.brackets > 0;) {
          if (r.strictBrackets === !0) throw new SyntaxError(Re("closing", "]"));
          h.output = Q.escapeLast(h.output, "["), _e("brackets");
        }
        for (; h.parens > 0;) {
          if (r.strictBrackets === !0) throw new SyntaxError(Re("closing", ")"));
          h.output = Q.escapeLast(h.output, "("), _e("parens");
        }
        for (; h.braces > 0;) {
          if (r.strictBrackets === !0) throw new SyntaxError(Re("closing", "}"));
          h.output = Q.escapeLast(h.output, "{"), _e("braces");
        }
        if (r.strictSlashes !== !0 && (f.type === "star" || f.type === "bracket") && C({
          type: "maybe_slash",
          value: "",
          output: `${b}?`
        }), h.backtrack === !0) {
          h.output = "";
          for (let x of h.tokens) h.output += x.output != null ? x.output : x.value, x.suffix && (h.output += x.suffix);
        }
        return h;
      };
    Dt.fastpaths = (e, t) => {
      let r = {
          ...t
        },
        n = typeof r.maxLength == "number" ? Math.min(nt, r.maxLength) : nt,
        s = e.length;
      if (s > n) throw new SyntaxError(`Input length: ${s}, exceeds maximum allowed length: ${n}`);
      e = on[e] || e;
      let o = Q.isWindows(t),
        {
          DOT_LITERAL: i,
          SLASH_LITERAL: a,
          ONE_CHAR: l,
          DOTS_SLASH: u,
          NO_DOT: c,
          NO_DOTS: g,
          NO_DOTS_SLASH: p,
          STAR: b,
          START_ANCHOR: _
        } = rt.globChars(o),
        m = r.dot ? g : c,
        v = r.dot ? p : c,
        k = r.capture ? "" : "?:",
        $ = {
          negated: !1,
          prefix: ""
        },
        O = r.bash === !0 ? ".*?" : b;
      r.capture && (O = `(${O})`);
      let q = S => S.noglobstar === !0 ? O : `(${k}(?:(?!${_}${S.dot ? u : i}).)*?)`,
        B = S => {
          switch (S) {
            case "*":
              return `${m}${l}${O}`;
            case ".*":
              return `${i}${l}${O}`;
            case "*.*":
              return `${m}${O}${i}${l}${O}`;
            case "*/*":
              return `${m}${O}${a}${l}${v}${O}`;
            case "**":
              return m + q(r);
            case "**/*":
              return `(?:${m}${q(r)}${a})?${v}${l}${O}`;
            case "**/*.*":
              return `(?:${m}${q(r)}${a})?${v}${O}${i}${l}${O}`;
            case "**/.*":
              return `(?:${m}${q(r)}${a})?${i}${l}${O}`;
            default:
              {
                let R = /^(.*?)\.(\w+)$/.exec(S);
                if (!R) return;
                let U = B(R[1]);
                return U ? U + i + R[2] : void 0;
              }
          }
        },
        ee = Q.removePrefix(e, $),
        F = B(ee);
      return F && r.strictSlashes !== !0 && (F += `${a}?`), F;
    };
    an.exports = Dt;
  });
  var cn = w((nl, un) => {
    "use strict";

    var Jo = E("path"),
      ei = sn(),
      Bt = ln(),
      Ht = Le(),
      ti = Pe(),
      ri = e => e && typeof e == "object" && !Array.isArray(e),
      H = (e, t, r = !1) => {
        if (Array.isArray(e)) {
          let c = e.map(p => H(p, t, r));
          return p => {
            for (let b of c) {
              let _ = b(p);
              if (_) return _;
            }
            return !1;
          };
        }
        let n = ri(e) && e.tokens && e.input;
        if (e === "" || typeof e != "string" && !n) throw new TypeError("Expected pattern to be a non-empty string");
        let s = t || {},
          o = Ht.isWindows(t),
          i = n ? H.compileRe(e, t) : H.makeRe(e, t, !1, !0),
          a = i.state;
        delete i.state;
        let l = () => !1;
        if (s.ignore) {
          let c = {
            ...t,
            ignore: null,
            onMatch: null,
            onResult: null
          };
          l = H(s.ignore, c, r);
        }
        let u = (c, g = !1) => {
          let {
              isMatch: p,
              match: b,
              output: _
            } = H.test(c, i, t, {
              glob: e,
              posix: o
            }),
            m = {
              glob: e,
              state: a,
              regex: i,
              posix: o,
              input: c,
              output: _,
              match: b,
              isMatch: p
            };
          return typeof s.onResult == "function" && s.onResult(m), p === !1 ? (m.isMatch = !1, g ? m : !1) : l(c) ? (typeof s.onIgnore == "function" && s.onIgnore(m), m.isMatch = !1, g ? m : !1) : (typeof s.onMatch == "function" && s.onMatch(m), g ? m : !0);
        };
        return r && (u.state = a), u;
      };
    H.test = (e, t, r, {
      glob: n,
      posix: s
    } = {}) => {
      if (typeof e != "string") throw new TypeError("Expected input to be a string");
      if (e === "") return {
        isMatch: !1,
        output: ""
      };
      let o = r || {},
        i = o.format || (s ? Ht.toPosixSlashes : null),
        a = e === n,
        l = a && i ? i(e) : e;
      return a === !1 && (l = i ? i(e) : e, a = l === n), (a === !1 || o.capture === !0) && (o.matchBase === !0 || o.basename === !0 ? a = H.matchBase(e, t, r, s) : a = t.exec(l)), {
        isMatch: !!a,
        match: a,
        output: l
      };
    };
    H.matchBase = (e, t, r, n = Ht.isWindows(r)) => (t instanceof RegExp ? t : H.makeRe(t, r)).test(Jo.basename(e));
    H.isMatch = (e, t, r) => H(t, r)(e);
    H.parse = (e, t) => Array.isArray(e) ? e.map(r => H.parse(r, t)) : Bt(e, {
      ...t,
      fastpaths: !1
    });
    H.scan = (e, t) => ei(e, t);
    H.compileRe = (e, t, r = !1, n = !1) => {
      if (r === !0) return e.output;
      let s = t || {},
        o = s.contains ? "" : "^",
        i = s.contains ? "" : "$",
        a = `${o}(?:${e.output})${i}`;
      e && e.negated === !0 && (a = `^(?!${a}).*$`);
      let l = H.toRegex(a, t);
      return n === !0 && (l.state = e), l;
    };
    H.makeRe = (e, t = {}, r = !1, n = !1) => {
      if (!e || typeof e != "string") throw new TypeError("Expected a non-empty string");
      let s = {
        negated: !1,
        fastpaths: !0
      };
      return t.fastpaths !== !1 && (e[0] === "." || e[0] === "*") && (s.output = Bt.fastpaths(e, t)), s.output || (s = Bt(e, t)), H.compileRe(s, t, r, n);
    };
    H.toRegex = (e, t) => {
      try {
        let r = t || {};
        return new RegExp(e, r.flags || (r.nocase ? "i" : ""));
      } catch (r) {
        if (t && t.debug === !0) throw r;
        return /$^/;
      }
    };
    H.constants = ti;
    un.exports = H;
  });
  var pn = w((sl, fn) => {
    "use strict";

    fn.exports = cn();
  });
  var _n = w((ol, mn) => {
    "use strict";

    var hn = E("util"),
      gn = Gr(),
      ie = pn(),
      Mt = Le(),
      dn = e => e === "" || e === "./",
      L = (e, t, r) => {
        t = [].concat(t), e = [].concat(e);
        let n = new Set(),
          s = new Set(),
          o = new Set(),
          i = 0,
          a = c => {
            o.add(c.output), r && r.onResult && r.onResult(c);
          };
        for (let c = 0; c < t.length; c++) {
          let g = ie(String(t[c]), {
              ...r,
              onResult: a
            }, !0),
            p = g.state.negated || g.state.negatedExtglob;
          p && i++;
          for (let b of e) {
            let _ = g(b, !0);
            (p ? !_.isMatch : _.isMatch) && (p ? n.add(_.output) : (n.delete(_.output), s.add(_.output)));
          }
        }
        let u = (i === t.length ? [...o] : [...s]).filter(c => !n.has(c));
        if (r && u.length === 0) {
          if (r.failglob === !0) throw new Error(`No matches found for "${t.join(", ")}"`);
          if (r.nonull === !0 || r.nullglob === !0) return r.unescape ? t.map(c => c.replace(/\\/g, "")) : t;
        }
        return u;
      };
    L.match = L;
    L.matcher = (e, t) => ie(e, t);
    L.isMatch = (e, t, r) => ie(t, r)(e);
    L.any = L.isMatch;
    L.not = (e, t, r = {}) => {
      t = [].concat(t).map(String);
      let n = new Set(),
        s = [],
        o = a => {
          r.onResult && r.onResult(a), s.push(a.output);
        },
        i = new Set(L(e, t, {
          ...r,
          onResult: o
        }));
      for (let a of s) i.has(a) || n.add(a);
      return [...n];
    };
    L.contains = (e, t, r) => {
      if (typeof e != "string") throw new TypeError(`Expected a string: "${hn.inspect(e)}"`);
      if (Array.isArray(t)) return t.some(n => L.contains(e, n, r));
      if (typeof t == "string") {
        if (dn(e) || dn(t)) return !1;
        if (e.includes(t) || e.startsWith("./") && e.slice(2).includes(t)) return !0;
      }
      return L.isMatch(e, t, {
        ...r,
        contains: !0
      });
    };
    L.matchKeys = (e, t, r) => {
      if (!Mt.isObject(e)) throw new TypeError("Expected the first argument to be an object");
      let n = L(Object.keys(e), t, r),
        s = {};
      for (let o of n) s[o] = e[o];
      return s;
    };
    L.some = (e, t, r) => {
      let n = [].concat(e);
      for (let s of [].concat(t)) {
        let o = ie(String(s), r);
        if (n.some(i => o(i))) return !0;
      }
      return !1;
    };
    L.every = (e, t, r) => {
      let n = [].concat(e);
      for (let s of [].concat(t)) {
        let o = ie(String(s), r);
        if (!n.every(i => o(i))) return !1;
      }
      return !0;
    };
    L.all = (e, t, r) => {
      if (typeof e != "string") throw new TypeError(`Expected a string: "${hn.inspect(e)}"`);
      return [].concat(t).every(n => ie(n, r)(e));
    };
    L.capture = (e, t, r) => {
      let n = Mt.isWindows(r),
        o = ie.makeRe(String(e), {
          ...r,
          capture: !0
        }).exec(n ? Mt.toPosixSlashes(t) : t);
      if (o) return o.slice(1).map(i => i === void 0 ? "" : i);
    };
    L.makeRe = (...e) => ie.makeRe(...e);
    L.scan = (...e) => ie.scan(...e);
    L.parse = (e, t) => {
      let r = [];
      for (let n of [].concat(e || [])) for (let s of gn(String(n), t)) r.push(ie.parse(s, t));
      return r;
    };
    L.braces = (e, t) => {
      if (typeof e != "string") throw new TypeError("Expected a string");
      return t && t.nobrace === !0 || !/\{.*\}/.test(e) ? [e] : gn(e, t);
    };
    L.braceExpand = (e, t) => {
      if (typeof e != "string") throw new TypeError("Expected a string");
      return L.braces(e, {
        ...t,
        expand: !0
      });
    };
    mn.exports = L;
  });
  var Sn = w((ul, bn) => {
    "use strict";

    var {
      Duplex: oi
    } = E("stream");
    function yn(e) {
      e.emit("close");
    }
    function ii() {
      !this.destroyed && this._writableState.finished && this.destroy();
    }
    function xn(e) {
      this.removeListener("error", xn), this.destroy(), this.listenerCount("error") === 0 && this.emit("error", e);
    }
    function ai(e, t) {
      let r = !0,
        n = new oi({
          ...t,
          autoDestroy: !1,
          emitClose: !1,
          objectMode: !1,
          writableObjectMode: !1
        });
      return e.on("message", function (o, i) {
        let a = !i && n._readableState.objectMode ? o.toString() : o;
        n.push(a) || e.pause();
      }), e.once("error", function (o) {
        n.destroyed || (r = !1, n.destroy(o));
      }), e.once("close", function () {
        n.destroyed || n.push(null);
      }), n._destroy = function (s, o) {
        if (e.readyState === e.CLOSED) {
          o(s), process.nextTick(yn, n);
          return;
        }
        let i = !1;
        e.once("error", function (l) {
          i = !0, o(l);
        }), e.once("close", function () {
          i || o(s), process.nextTick(yn, n);
        }), r && e.terminate();
      }, n._final = function (s) {
        if (e.readyState === e.CONNECTING) {
          e.once("open", function () {
            n._final(s);
          });
          return;
        }
        e._socket !== null && (e._socket._writableState.finished ? (s(), n._readableState.endEmitted && n.destroy()) : (e._socket.once("finish", function () {
          s();
        }), e.close()));
      }, n._read = function () {
        e.isPaused && e.resume();
      }, n._write = function (s, o, i) {
        if (e.readyState === e.CONNECTING) {
          e.once("open", function () {
            n._write(s, o, i);
          });
          return;
        }
        e.send(s, i);
      }, n.on("end", ii), n.on("error", xn), n;
    }
    bn.exports = ai;
  });
  var he = w((cl, vn) => {
    "use strict";

    vn.exports = {
      BINARY_TYPES: ["nodebuffer", "arraybuffer", "fragments"],
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
      kListener: Symbol("kListener"),
      kStatusCode: Symbol("status-code"),
      kWebSocket: Symbol("websocket"),
      NOOP: () => {}
    };
  });
  var Be = w((fl, st) => {
    "use strict";

    var {
        EMPTY_BUFFER: li
      } = he(),
      $t = Buffer[Symbol.species];
    function ui(e, t) {
      if (e.length === 0) return li;
      if (e.length === 1) return e[0];
      let r = Buffer.allocUnsafe(t),
        n = 0;
      for (let s = 0; s < e.length; s++) {
        let o = e[s];
        r.set(o, n), n += o.length;
      }
      return n < t ? new $t(r.buffer, r.byteOffset, n) : r;
    }
    function En(e, t, r, n, s) {
      for (let o = 0; o < s; o++) r[n + o] = e[o] ^ t[o & 3];
    }
    function Tn(e, t) {
      for (let r = 0; r < e.length; r++) e[r] ^= t[r & 3];
    }
    function ci(e) {
      return e.length === e.buffer.byteLength ? e.buffer : e.buffer.slice(e.byteOffset, e.byteOffset + e.length);
    }
    function Ft(e) {
      if (Ft.readOnly = !0, Buffer.isBuffer(e)) return e;
      let t;
      return e instanceof ArrayBuffer ? t = new $t(e) : ArrayBuffer.isView(e) ? t = new $t(e.buffer, e.byteOffset, e.byteLength) : (t = Buffer.from(e), Ft.readOnly = !1), t;
    }
    st.exports = {
      concat: ui,
      mask: En,
      toArrayBuffer: ci,
      toBuffer: Ft,
      unmask: Tn
    };
    if (!process.env.WS_NO_BUFFER_UTIL) try {
      let e = E("bufferutil");
      st.exports.mask = function (t, r, n, s, o) {
        o < 48 ? En(t, r, n, s, o) : e.mask(t, r, n, s, o);
      }, st.exports.unmask = function (t, r) {
        t.length < 32 ? Tn(t, r) : e.unmask(t, r);
      };
    } catch {}
  });
  var An = w((pl, Rn) => {
    "use strict";

    var Cn = Symbol("kDone"),
      Ut = Symbol("kRun"),
      jt = class {
        constructor(t) {
          this[Cn] = () => {
            this.pending--, this[Ut]();
          }, this.concurrency = t || 1 / 0, this.jobs = [], this.pending = 0;
        }
        add(t) {
          this.jobs.push(t), this[Ut]();
        }
        [Ut]() {
          if (this.pending !== this.concurrency && this.jobs.length) {
            let t = this.jobs.shift();
            this.pending++, t(this[Cn]);
          }
        }
      };
    Rn.exports = jt;
  });