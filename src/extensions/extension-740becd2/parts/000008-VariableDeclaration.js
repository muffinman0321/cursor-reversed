var Wk = y((zle, Uk) => {
  "use strict";

  var XH = $d(),
    qr = kd(),
    {
      MAX_LENGTH: zH,
      POSIX_REGEX_SOURCE: wz,
      REGEX_NON_SPECIAL_CHARS: Az,
      REGEX_SPECIAL_CHARS_BACKREF: _z,
      REPLACEMENTS: Bk
    } = XH,
    Sz = (r, e) => {
      if (typeof e.expandRange == "function") return e.expandRange(...r, e);
      r.sort();
      let t = `[${r.join("-")}]`;
      try {
        new RegExp(t);
      } catch {
        return r.map(i => qr.escapeRegex(i)).join("..");
      }
      return t;
    },
    vu = (r, e) => `Missing ${r}: "${e}" - use "\\\\${e}" to match literal characters`,
    VA = (r, e) => {
      if (typeof r != "string") throw new TypeError("Expected a string");
      r = Bk[r] || r;
      let t = {
          ...e
        },
        n = typeof t.maxLength == "number" ? Math.min(zH, t.maxLength) : zH,
        i = r.length;
      if (i > n) throw new SyntaxError(`Input length: ${i}, exceeds maximum allowed length: ${n}`);
      let o = {
          type: "bos",
          value: "",
          output: t.prepend || ""
        },
        s = [o],
        a = t.capture ? "" : "?:",
        c = qr.isWindows(e),
        u = XH.globChars(c),
        l = XH.extglobChars(u),
        {
          DOT_LITERAL: p,
          PLUS_LITERAL: d,
          SLASH_LITERAL: f,
          ONE_CHAR: h,
          DOTS_SLASH: H,
          NO_DOT: b,
          NO_DOT_SLASH: A,
          NO_DOTS_SLASH: L,
          QMARK: F,
          QMARK_NO_DOT: X,
          STAR: B,
          START_ANCHOR: V
        } = u,
        N = j => `(${a}(?:(?!${V}${j.dot ? H : p}).)*?)`,
        G = t.dot ? "" : b,
        ne = t.dot ? F : X,
        ke = t.bash === !0 ? N(t) : B;
      t.capture && (ke = `(${ke})`), typeof t.noext == "boolean" && (t.noextglob = t.noext);
      let x = {
        input: r,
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
      r = qr.removePrefix(r, x), i = r.length;
      let De = [],
        Se = [],
        br = [],
        E = o,
        P,
        qe = () => x.index === i - 1,
        ue = x.peek = (j = 1) => r[x.index + j],
        Rr = x.advance = () => r[++x.index] || "",
        Mr = () => r.slice(x.index + 1),
        Qt = (j = "", He = 0) => {
          x.consumed += j, x.index += He;
        },
        te = j => {
          x.output += j.output != null ? j.output : j.value, Qt(j.value);
        },
        Fo = () => {
          let j = 1;
          for (; ue() === "!" && (ue(2) !== "(" || ue(3) === "?");) Rr(), x.start++, j++;
          return j % 2 === 0 ? !1 : (x.negated = !0, x.start++, !0);
        },
        Sc = j => {
          x[j]++, br.push(j);
        },
        Le = j => {
          x[j]--, br.pop();
        },
        de = j => {
          if (E.type === "globstar") {
            let He = x.braces > 0 && (j.type === "comma" || j.type === "brace"),
              M = j.extglob === !0 || De.length && (j.type === "pipe" || j.type === "paren");
            j.type !== "slash" && j.type !== "paren" && !He && !M && (x.output = x.output.slice(0, -E.output.length), E.type = "star", E.value = "*", E.output = ke, x.output += E.output);
          }
          if (De.length && j.type !== "paren" && (De[De.length - 1].inner += j.value), (j.value || j.output) && te(j), E && E.type === "text" && j.type === "text") {
            E.output = (E.output || E.value) + j.value, E.value += j.value;
            return;
          }
          j.prev = E, s.push(j), E = j;
        },
        Ec = (j, He) => {
          let M = {
            ...l[He],
            conditions: 1,
            inner: ""
          };
          M.prev = E, M.parens = x.parens, M.output = x.output;
          let oe = (t.capture ? "(" : "") + M.open;
          Sc("parens"), de({
            type: j,
            value: He,
            output: x.output ? "" : h
          }), de({
            type: "paren",
            extglob: !0,
            value: Rr(),
            output: oe
          }), De.push(M);
        },
        Ih = j => {
          let He = j.close + (t.capture ? ")" : ""),
            M;
          if (j.type === "negate") {
            let oe = ke;
            if (j.inner && j.inner.length > 1 && j.inner.includes("/") && (oe = N(t)), (oe !== ke || qe() || /^\)+$/.test(Mr())) && (He = j.close = `)$))${oe}`), j.inner.includes("*") && (M = Mr()) && /^\.[^\\/.]+$/.test(M)) {
              let Be = VA(M, {
                ...e,
                fastpaths: !1
              }).output;
              He = j.close = `)${Be})${oe})`;
            }
            j.prev.type === "bos" && (x.negatedExtglob = !0);
          }
          de({
            type: "paren",
            extglob: !0,
            value: P,
            output: He
          }), Le("parens");
        };
      if (t.fastpaths !== !1 && !/(^[*!]|[/()[\]{}"])/.test(r)) {
        let j = !1,
          He = r.replace(_z, (M, oe, Be, jt, rt, Pc) => jt === "\\" ? (j = !0, M) : jt === "?" ? oe ? oe + jt + (rt ? F.repeat(rt.length) : "") : Pc === 0 ? ne + (rt ? F.repeat(rt.length) : "") : F.repeat(Be.length) : jt === "." ? p.repeat(Be.length) : jt === "*" ? oe ? oe + jt + (rt ? ke : "") : ke : oe ? M : `\\${M}`);
        return j === !0 && (t.unescape === !0 ? He = He.replace(/\\/g, "") : He = He.replace(/\\+/g, M => M.length % 2 === 0 ? "\\\\" : M ? "\\" : "")), He === r && t.contains === !0 ? (x.output = r, x) : (x.output = qr.wrapOutput(He, x, e), x);
      }
      for (; !qe();) {
        if (P = Rr(), P === "\0") continue;
        if (P === "\\") {
          let M = ue();
          if (M === "/" && t.bash !== !0 || M === "." || M === ";") continue;
          if (!M) {
            P += "\\", de({
              type: "text",
              value: P
            });
            continue;
          }
          let oe = /^\\+/.exec(Mr()),
            Be = 0;
          if (oe && oe[0].length > 2 && (Be = oe[0].length, x.index += Be, Be % 2 !== 0 && (P += "\\")), t.unescape === !0 ? P = Rr() : P += Rr(), x.brackets === 0) {
            de({
              type: "text",
              value: P
            });
            continue;
          }
        }
        if (x.brackets > 0 && (P !== "]" || E.value === "[" || E.value === "[^")) {
          if (t.posix !== !1 && P === ":") {
            let M = E.value.slice(1);
            if (M.includes("[") && (E.posix = !0, M.includes(":"))) {
              let oe = E.value.lastIndexOf("["),
                Be = E.value.slice(0, oe),
                jt = E.value.slice(oe + 2),
                rt = wz[jt];
              if (rt) {
                E.value = Be + rt, x.backtrack = !0, Rr(), !o.output && s.indexOf(E) === 1 && (o.output = h);
                continue;
              }
            }
          }
          (P === "[" && ue() !== ":" || P === "-" && ue() === "]") && (P = `\\${P}`), P === "]" && (E.value === "[" || E.value === "[^") && (P = `\\${P}`), t.posix === !0 && P === "!" && E.value === "[" && (P = "^"), E.value += P, te({
            value: P
          });
          continue;
        }
        if (x.quotes === 1 && P !== '"') {
          P = qr.escapeRegex(P), E.value += P, te({
            value: P
          });
          continue;
        }
        if (P === '"') {
          x.quotes = x.quotes === 1 ? 0 : 1, t.keepQuotes === !0 && de({
            type: "text",
            value: P
          });
          continue;
        }
        if (P === "(") {
          Sc("parens"), de({
            type: "paren",
            value: P
          });
          continue;
        }
        if (P === ")") {
          if (x.parens === 0 && t.strictBrackets === !0) throw new SyntaxError(vu("opening", "("));
          let M = De[De.length - 1];
          if (M && x.parens === M.parens + 1) {
            Ih(De.pop());
            continue;
          }
          de({
            type: "paren",
            value: P,
            output: x.parens ? ")" : "\\)"
          }), Le("parens");
          continue;
        }
        if (P === "[") {
          if (t.nobracket === !0 || !Mr().includes("]")) {
            if (t.nobracket !== !0 && t.strictBrackets === !0) throw new SyntaxError(vu("closing", "]"));
            P = `\\${P}`;
          } else Sc("brackets");
          de({
            type: "bracket",
            value: P
          });
          continue;
        }
        if (P === "]") {
          if (t.nobracket === !0 || E && E.type === "bracket" && E.value.length === 1) {
            de({
              type: "text",
              value: P,
              output: `\\${P}`
            });
            continue;
          }
          if (x.brackets === 0) {
            if (t.strictBrackets === !0) throw new SyntaxError(vu("opening", "["));
            de({
              type: "text",
              value: P,
              output: `\\${P}`
            });
            continue;
          }
          Le("brackets");
          let M = E.value.slice(1);
          if (E.posix !== !0 && M[0] === "^" && !M.includes("/") && (P = `/${P}`), E.value += P, te({
            value: P
          }), t.literalBrackets === !1 || qr.hasRegexChars(M)) continue;
          let oe = qr.escapeRegex(E.value);
          if (x.output = x.output.slice(0, -E.value.length), t.literalBrackets === !0) {
            x.output += oe, E.value = oe;
            continue;
          }
          E.value = `(${a}${oe}|${E.value})`, x.output += E.value;
          continue;
        }
        if (P === "{" && t.nobrace !== !0) {
          Sc("braces");
          let M = {
            type: "brace",
            value: P,
            output: "(",
            outputIndex: x.output.length,
            tokensIndex: x.tokens.length
          };
          Se.push(M), de(M);
          continue;
        }
        if (P === "}") {
          let M = Se[Se.length - 1];
          if (t.nobrace === !0 || !M) {
            de({
              type: "text",
              value: P,
              output: P
            });
            continue;
          }
          let oe = ")";
          if (M.dots === !0) {
            let Be = s.slice(),
              jt = [];
            for (let rt = Be.length - 1; rt >= 0 && (s.pop(), Be[rt].type !== "brace"); rt--) Be[rt].type !== "dots" && jt.unshift(Be[rt].value);
            oe = Sz(jt, t), x.backtrack = !0;
          }
          if (M.comma !== !0 && M.dots !== !0) {
            let Be = x.output.slice(0, M.outputIndex),
              jt = x.tokens.slice(M.tokensIndex);
            M.value = M.output = "\\{", P = oe = "\\}", x.output = Be;
            for (let rt of jt) x.output += rt.output || rt.value;
          }
          de({
            type: "brace",
            value: P,
            output: oe
          }), Le("braces"), Se.pop();
          continue;
        }
        if (P === "|") {
          De.length > 0 && De[De.length - 1].conditions++, de({
            type: "text",
            value: P
          });
          continue;
        }
        if (P === ",") {
          let M = P,
            oe = Se[Se.length - 1];
          oe && br[br.length - 1] === "braces" && (oe.comma = !0, M = "|"), de({
            type: "comma",
            value: P,
            output: M
          });
          continue;
        }
        if (P === "/") {
          if (E.type === "dot" && x.index === x.start + 1) {
            x.start = x.index + 1, x.consumed = "", x.output = "", s.pop(), E = o;
            continue;
          }
          de({
            type: "slash",
            value: P,
            output: f
          });
          continue;
        }
        if (P === ".") {
          if (x.braces > 0 && E.type === "dot") {
            E.value === "." && (E.output = p);
            let M = Se[Se.length - 1];
            E.type = "dots", E.output += P, E.value += P, M.dots = !0;
            continue;
          }
          if (x.braces + x.parens === 0 && E.type !== "bos" && E.type !== "slash") {
            de({
              type: "text",
              value: P,
              output: p
            });
            continue;
          }
          de({
            type: "dot",
            value: P,
            output: p
          });
          continue;
        }
        if (P === "?") {
          if (!(E && E.value === "(") && t.noextglob !== !0 && ue() === "(" && ue(2) !== "?") {
            Ec("qmark", P);
            continue;
          }
          if (E && E.type === "paren") {
            let oe = ue(),
              Be = P;
            if (oe === "<" && !qr.supportsLookbehinds()) throw new Error("Node.js v10 or higher is required for regex lookbehinds");
            (E.value === "(" && !/[!=<:]/.test(oe) || oe === "<" && !/<([!=]|\w+>)/.test(Mr())) && (Be = `\\${P}`), de({
              type: "text",
              value: P,
              output: Be
            });
            continue;
          }
          if (t.dot !== !0 && (E.type === "slash" || E.type === "bos")) {
            de({
              type: "qmark",
              value: P,
              output: X
            });
            continue;
          }
          de({
            type: "qmark",
            value: P,
            output: F
          });
          continue;
        }
        if (P === "!") {
          if (t.noextglob !== !0 && ue() === "(" && (ue(2) !== "?" || !/[!=<:]/.test(ue(3)))) {
            Ec("negate", P);
            continue;
          }
          if (t.nonegate !== !0 && x.index === 0) {
            Fo();
            continue;
          }
        }
        if (P === "+") {
          if (t.noextglob !== !0 && ue() === "(" && ue(2) !== "?") {
            Ec("plus", P);
            continue;
          }
          if (E && E.value === "(" || t.regex === !1) {
            de({
              type: "plus",
              value: P,
              output: d
            });
            continue;
          }
          if (E && (E.type === "bracket" || E.type === "paren" || E.type === "brace") || x.parens > 0) {
            de({
              type: "plus",
              value: P
            });
            continue;
          }
          de({
            type: "plus",
            value: d
          });
          continue;
        }
        if (P === "@") {
          if (t.noextglob !== !0 && ue() === "(" && ue(2) !== "?") {
            de({
              type: "at",
              extglob: !0,
              value: P,
              output: ""
            });
            continue;
          }
          de({
            type: "text",
            value: P
          });
          continue;
        }
        if (P !== "*") {
          (P === "$" || P === "^") && (P = `\\${P}`);
          let M = Az.exec(Mr());
          M && (P += M[0], x.index += M[0].length), de({
            type: "text",
            value: P
          });
          continue;
        }
        if (E && (E.type === "globstar" || E.star === !0)) {
          E.type = "star", E.star = !0, E.value += P, E.output = ke, x.backtrack = !0, x.globstar = !0, Qt(P);
          continue;
        }
        let j = Mr();
        if (t.noextglob !== !0 && /^\([^?]/.test(j)) {
          Ec("star", P);
          continue;
        }
        if (E.type === "star") {
          if (t.noglobstar === !0) {
            Qt(P);
            continue;
          }
          let M = E.prev,
            oe = M.prev,
            Be = M.type === "slash" || M.type === "bos",
            jt = oe && (oe.type === "star" || oe.type === "globstar");
          if (t.bash === !0 && (!Be || j[0] && j[0] !== "/")) {
            de({
              type: "star",
              value: P,
              output: ""
            });
            continue;
          }
          let rt = x.braces > 0 && (M.type === "comma" || M.type === "brace"),
            Pc = De.length && (M.type === "pipe" || M.type === "paren");
          if (!Be && M.type !== "paren" && !rt && !Pc) {
            de({
              type: "star",
              value: P,
              output: ""
            });
            continue;
          }
          for (; j.slice(0, 3) === "/**";) {
            let ra = r[x.index + 4];
            if (ra && ra !== "/") break;
            j = j.slice(3), Qt("/**", 3);
          }
          if (M.type === "bos" && qe()) {
            E.type = "globstar", E.value += P, E.output = N(t), x.output = E.output, x.globstar = !0, Qt(P);
            continue;
          }
          if (M.type === "slash" && M.prev.type !== "bos" && !jt && qe()) {
            x.output = x.output.slice(0, -(M.output + E.output).length), M.output = `(?:${M.output}`, E.type = "globstar", E.output = N(t) + (t.strictSlashes ? ")" : "|$)"), E.value += P, x.globstar = !0, x.output += M.output + E.output, Qt(P);
            continue;
          }
          if (M.type === "slash" && M.prev.type !== "bos" && j[0] === "/") {
            let ra = j[1] !== void 0 ? "|$" : "";
            x.output = x.output.slice(0, -(M.output + E.output).length), M.output = `(?:${M.output}`, E.type = "globstar", E.output = `${N(t)}${f}|${f}${ra})`, E.value += P, x.output += M.output + E.output, x.globstar = !0, Qt(P + Rr()), de({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          if (M.type === "bos" && j[0] === "/") {
            E.type = "globstar", E.value += P, E.output = `(?:^|${f}|${N(t)}${f})`, x.output = E.output, x.globstar = !0, Qt(P + Rr()), de({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          x.output = x.output.slice(0, -E.output.length), E.type = "globstar", E.output = N(t), E.value += P, x.output += E.output, x.globstar = !0, Qt(P);
          continue;
        }
        let He = {
          type: "star",
          value: P,
          output: ke
        };
        if (t.bash === !0) {
          He.output = ".*?", (E.type === "bos" || E.type === "slash") && (He.output = G + He.output), de(He);
          continue;
        }
        if (E && (E.type === "bracket" || E.type === "paren") && t.regex === !0) {
          He.output = P, de(He);
          continue;
        }
        (x.index === x.start || E.type === "slash" || E.type === "dot") && (E.type === "dot" ? (x.output += A, E.output += A) : t.dot === !0 ? (x.output += L, E.output += L) : (x.output += G, E.output += G), ue() !== "*" && (x.output += h, E.output += h)), de(He);
      }
      for (; x.brackets > 0;) {
        if (t.strictBrackets === !0) throw new SyntaxError(vu("closing", "]"));
        x.output = qr.escapeLast(x.output, "["), Le("brackets");
      }
      for (; x.parens > 0;) {
        if (t.strictBrackets === !0) throw new SyntaxError(vu("closing", ")"));
        x.output = qr.escapeLast(x.output, "("), Le("parens");
      }
      for (; x.braces > 0;) {
        if (t.strictBrackets === !0) throw new SyntaxError(vu("closing", "}"));
        x.output = qr.escapeLast(x.output, "{"), Le("braces");
      }
      if (t.strictSlashes !== !0 && (E.type === "star" || E.type === "bracket") && de({
        type: "maybe_slash",
        value: "",
        output: `${f}?`
      }), x.backtrack === !0) {
        x.output = "";
        for (let j of x.tokens) x.output += j.output != null ? j.output : j.value, j.suffix && (x.output += j.suffix);
      }
      return x;
    };
  VA.fastpaths = (r, e) => {
    let t = {
        ...e
      },
      n = typeof t.maxLength == "number" ? Math.min(zH, t.maxLength) : zH,
      i = r.length;
    if (i > n) throw new SyntaxError(`Input length: ${i}, exceeds maximum allowed length: ${n}`);
    r = Bk[r] || r;
    let o = qr.isWindows(e),
      {
        DOT_LITERAL: s,
        SLASH_LITERAL: a,
        ONE_CHAR: c,
        DOTS_SLASH: u,
        NO_DOT: l,
        NO_DOTS: p,
        NO_DOTS_SLASH: d,
        STAR: f,
        START_ANCHOR: h
      } = XH.globChars(o),
      H = t.dot ? p : l,
      b = t.dot ? d : l,
      A = t.capture ? "" : "?:",
      L = {
        negated: !1,
        prefix: ""
      },
      F = t.bash === !0 ? ".*?" : f;
    t.capture && (F = `(${F})`);
    let X = G => G.noglobstar === !0 ? F : `(${A}(?:(?!${h}${G.dot ? u : s}).)*?)`,
      B = G => {
        switch (G) {
          case "*":
            return `${H}${c}${F}`;
          case ".*":
            return `${s}${c}${F}`;
          case "*.*":
            return `${H}${F}${s}${c}${F}`;
          case "*/*":
            return `${H}${F}${a}${c}${b}${F}`;
          case "**":
            return H + X(t);
          case "**/*":
            return `(?:${H}${X(t)}${a})?${b}${c}${F}`;
          case "**/*.*":
            return `(?:${H}${X(t)}${a})?${b}${F}${s}${c}${F}`;
          case "**/.*":
            return `(?:${H}${X(t)}${a})?${s}${c}${F}`;
          default:
            {
              let ne = /^(.*?)\.(\w+)$/.exec(G);
              if (!ne) return;
              let ke = B(ne[1]);
              return ke ? ke + s + ne[2] : void 0;
            }
        }
      },
      V = qr.removePrefix(r, L),
      N = B(V);
    return N && t.strictSlashes !== !0 && (N += `${a}?`), N;
  };
  Uk.exports = VA;
});
var Vk = y((Jle, jk) => {
  "use strict";

  var Ez = require("path"),
    Pz = Fk(),
    qA = Wk(),
    GA = kd(),
    Cz = $d(),
    xz = r => r && typeof r == "object" && !Array.isArray(r),
    ht = (r, e, t = !1) => {
      if (Array.isArray(r)) {
        let l = r.map(d => ht(d, e, t));
        return d => {
          for (let f of l) {
            let h = f(d);
            if (h) return h;
          }
          return !1;
        };
      }
      let n = xz(r) && r.tokens && r.input;
      if (r === "" || typeof r != "string" && !n) throw new TypeError("Expected pattern to be a non-empty string");
      let i = e || {},
        o = GA.isWindows(e),
        s = n ? ht.compileRe(r, e) : ht.makeRe(r, e, !1, !0),
        a = s.state;
      delete s.state;
      let c = () => !1;
      if (i.ignore) {
        let l = {
          ...e,
          ignore: null,
          onMatch: null,
          onResult: null
        };
        c = ht(i.ignore, l, t);
      }
      let u = (l, p = !1) => {
        let {
            isMatch: d,
            match: f,
            output: h
          } = ht.test(l, s, e, {
            glob: r,
            posix: o
          }),
          H = {
            glob: r,
            state: a,
            regex: s,
            posix: o,
            input: l,
            output: h,
            match: f,
            isMatch: d
          };
        return typeof i.onResult == "function" && i.onResult(H), d === !1 ? (H.isMatch = !1, p ? H : !1) : c(l) ? (typeof i.onIgnore == "function" && i.onIgnore(H), H.isMatch = !1, p ? H : !1) : (typeof i.onMatch == "function" && i.onMatch(H), p ? H : !0);
      };
      return t && (u.state = a), u;
    };
  ht.test = (r, e, t, {
    glob: n,
    posix: i
  } = {}) => {
    if (typeof r != "string") throw new TypeError("Expected input to be a string");
    if (r === "") return {
      isMatch: !1,
      output: ""
    };
    let o = t || {},
      s = o.format || (i ? GA.toPosixSlashes : null),
      a = r === n,
      c = a && s ? s(r) : r;
    return a === !1 && (c = s ? s(r) : r, a = c === n), (a === !1 || o.capture === !0) && (o.matchBase === !0 || o.basename === !0 ? a = ht.matchBase(r, e, t, i) : a = e.exec(c)), {
      isMatch: !!a,
      match: a,
      output: c
    };
  };
  ht.matchBase = (r, e, t, n = GA.isWindows(t)) => (e instanceof RegExp ? e : ht.makeRe(e, t)).test(Ez.basename(r));
  ht.isMatch = (r, e, t) => ht(e, t)(r);
  ht.parse = (r, e) => Array.isArray(r) ? r.map(t => ht.parse(t, e)) : qA(r, {
    ...e,
    fastpaths: !1
  });
  ht.scan = (r, e) => Pz(r, e);
  ht.compileRe = (r, e, t = !1, n = !1) => {
    if (t === !0) return r.output;
    let i = e || {},
      o = i.contains ? "" : "^",
      s = i.contains ? "" : "$",
      a = `${o}(?:${r.output})${s}`;
    r && r.negated === !0 && (a = `^(?!${a}).*$`);
    let c = ht.toRegex(a, e);
    return n === !0 && (c.state = r), c;
  };
  ht.makeRe = (r, e = {}, t = !1, n = !1) => {
    if (!r || typeof r != "string") throw new TypeError("Expected a non-empty string");
    let i = {
      negated: !1,
      fastpaths: !0
    };
    return e.fastpaths !== !1 && (r[0] === "." || r[0] === "*") && (i.output = qA.fastpaths(r, e)), i.output || (i = qA(r, e)), ht.compileRe(i, e, t, n);
  };
  ht.toRegex = (r, e) => {
    try {
      let t = e || {};
      return new RegExp(r, t.flags || (t.nocase ? "i" : ""));
    } catch (t) {
      if (e && e.debug === !0) throw t;
      return /$^/;
    }
  };
  ht.constants = Cz;
  jk.exports = ht;
});
var KA = y((Yle, qk) => {
  "use strict";

  qk.exports = Vk();
});
var Md = y((Qle, zk) => {
  "use strict";

  var Kk = require("util"),
    Xk = Ek(),
    ki = KA(),
    XA = kd(),
    Gk = r => r === "" || r === "./",
    et = (r, e, t) => {
      e = [].concat(e), r = [].concat(r);
      let n = new Set(),
        i = new Set(),
        o = new Set(),
        s = 0,
        a = l => {
          o.add(l.output), t && t.onResult && t.onResult(l);
        };
      for (let l = 0; l < e.length; l++) {
        let p = ki(String(e[l]), {
            ...t,
            onResult: a
          }, !0),
          d = p.state.negated || p.state.negatedExtglob;
        d && s++;
        for (let f of r) {
          let h = p(f, !0);
          (d ? !h.isMatch : h.isMatch) && (d ? n.add(h.output) : (n.delete(h.output), i.add(h.output)));
        }
      }
      let u = (s === e.length ? [...o] : [...i]).filter(l => !n.has(l));
      if (t && u.length === 0) {
        if (t.failglob === !0) throw new Error(`No matches found for "${e.join(", ")}"`);
        if (t.nonull === !0 || t.nullglob === !0) return t.unescape ? e.map(l => l.replace(/\\/g, "")) : e;
      }
      return u;
    };
  et.match = et;
  et.matcher = (r, e) => ki(r, e);
  et.isMatch = (r, e, t) => ki(e, t)(r);
  et.any = et.isMatch;
  et.not = (r, e, t = {}) => {
    e = [].concat(e).map(String);
    let n = new Set(),
      i = [],
      o = a => {
        t.onResult && t.onResult(a), i.push(a.output);
      },
      s = new Set(et(r, e, {
        ...t,
        onResult: o
      }));
    for (let a of i) s.has(a) || n.add(a);
    return [...n];
  };
  et.contains = (r, e, t) => {
    if (typeof r != "string") throw new TypeError(`Expected a string: "${Kk.inspect(r)}"`);
    if (Array.isArray(e)) return e.some(n => et.contains(r, n, t));
    if (typeof e == "string") {
      if (Gk(r) || Gk(e)) return !1;
      if (r.includes(e) || r.startsWith("./") && r.slice(2).includes(e)) return !0;
    }
    return et.isMatch(r, e, {
      ...t,
      contains: !0
    });
  };
  et.matchKeys = (r, e, t) => {
    if (!XA.isObject(r)) throw new TypeError("Expected the first argument to be an object");
    let n = et(Object.keys(r), e, t),
      i = {};
    for (let o of n) i[o] = r[o];
    return i;
  };
  et.some = (r, e, t) => {
    let n = [].concat(r);
    for (let i of [].concat(e)) {
      let o = ki(String(i), t);
      if (n.some(s => o(s))) return !0;
    }
    return !1;
  };
  et.every = (r, e, t) => {
    let n = [].concat(r);
    for (let i of [].concat(e)) {
      let o = ki(String(i), t);
      if (!n.every(s => o(s))) return !1;
    }
    return !0;
  };
  et.all = (r, e, t) => {
    if (typeof r != "string") throw new TypeError(`Expected a string: "${Kk.inspect(r)}"`);
    return [].concat(e).every(n => ki(n, t)(r));
  };
  et.capture = (r, e, t) => {
    let n = XA.isWindows(t),
      o = ki.makeRe(String(r), {
        ...t,
        capture: !0
      }).exec(n ? XA.toPosixSlashes(e) : e);
    if (o) return o.slice(1).map(s => s === void 0 ? "" : s);
  };
  et.makeRe = (...r) => ki.makeRe(...r);
  et.scan = (...r) => ki.scan(...r);
  et.parse = (r, e) => {
    let t = [];
    for (let n of [].concat(r || [])) for (let i of Xk(String(n), e)) t.push(ki.parse(i, e));
    return t;
  };
  et.braces = (r, e) => {
    if (typeof r != "string") throw new TypeError("Expected a string");
    return e && e.nobrace === !0 || !/\{.*\}/.test(r) ? [r] : Xk(r, e);
  };
  et.braceExpand = (r, e) => {
    if (typeof r != "string") throw new TypeError("Expected a string");
    return et.braces(r, {
      ...e,
      expand: !0
    });
  };
  zk.exports = et;
});
var yR = y((efe, gR) => {
  "use strict";

  var {
    Duplex: Fz
  } = require("stream");
  function mR(r) {
    r.emit("close");
  }
  function Bz() {
    !this.destroyed && this._writableState.finished && this.destroy();
  }
  function HR(r) {
    this.removeListener("error", HR), this.destroy(), this.listenerCount("error") === 0 && this.emit("error", r);
  }
  function Uz(r, e) {
    let t = !0,
      n = new Fz({
        ...e,
        autoDestroy: !1,
        emitClose: !1,
        objectMode: !1,
        writableObjectMode: !1
      });
    return r.on("message", function (o, s) {
      let a = !s && n._readableState.objectMode ? o.toString() : o;
      n.push(a) || r.pause();
    }), r.once("error", function (o) {
      n.destroyed || (t = !1, n.destroy(o));
    }), r.once("close", function () {
      n.destroyed || n.push(null);
    }), n._destroy = function (i, o) {
      if (r.readyState === r.CLOSED) {
        o(i), process.nextTick(mR, n);
        return;
      }
      let s = !1;
      r.once("error", function (c) {
        s = !0, o(c);
      }), r.once("close", function () {
        s || o(i), process.nextTick(mR, n);
      }), t && r.terminate();
    }, n._final = function (i) {
      if (r.readyState === r.CONNECTING) {
        r.once("open", function () {
          n._final(i);
        });
        return;
      }
      r._socket !== null && (r._socket._writableState.finished ? (i(), n._readableState.endEmitted && n.destroy()) : (r._socket.once("finish", function () {
        i();
      }), r.close()));
    }, n._read = function () {
      r.isPaused && r.resume();
    }, n._write = function (i, o, s) {
      if (r.readyState === r.CONNECTING) {
        r.once("open", function () {
          n._write(i, o, s);
        });
        return;
      }
      r.send(i, s);
    }, n.on("end", Bz), n.on("error", HR), n;
  }
  gR.exports = Uz;
});
var as = y((tfe, bR) => {
  "use strict";

  bR.exports = {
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
var Bd = y((rfe, rg) => {
  "use strict";

  var {
      EMPTY_BUFFER: Wz
    } = as(),
    o_ = Buffer[Symbol.species];
  function jz(r, e) {
    if (r.length === 0) return Wz;
    if (r.length === 1) return r[0];
    let t = Buffer.allocUnsafe(e),
      n = 0;
    for (let i = 0; i < r.length; i++) {
      let o = r[i];
      t.set(o, n), n += o.length;
    }
    return n < e ? new o_(t.buffer, t.byteOffset, n) : t;
  }
  function vR(r, e, t, n, i) {
    for (let o = 0; o < i; o++) t[n + o] = r[o] ^ e[o & 3];
  }
  function IR(r, e) {
    for (let t = 0; t < r.length; t++) r[t] ^= e[t & 3];
  }
  function Vz(r) {
    return r.length === r.buffer.byteLength ? r.buffer : r.buffer.slice(r.byteOffset, r.byteOffset + r.length);
  }
  function s_(r) {
    if (s_.readOnly = !0, Buffer.isBuffer(r)) return r;
    let e;
    return r instanceof ArrayBuffer ? e = new o_(r) : ArrayBuffer.isView(r) ? e = new o_(r.buffer, r.byteOffset, r.byteLength) : (e = Buffer.from(r), s_.readOnly = !1), e;
  }
  rg.exports = {
    concat: jz,
    mask: vR,
    toArrayBuffer: Vz,
    toBuffer: s_,
    unmask: IR
  };
  if (!process.env.WS_NO_BUFFER_UTIL) try {
    let r = require("bufferutil");
    rg.exports.mask = function (e, t, n, i, o) {
      o < 48 ? vR(e, t, n, i, o) : r.mask(e, t, n, i, o);
    }, rg.exports.unmask = function (e, t) {
      e.length < 32 ? IR(e, t) : r.unmask(e, t);
    };
  } catch {}
});
var _R = y((nfe, AR) => {
  "use strict";

  var wR = Symbol("kDone"),
    a_ = Symbol("kRun"),
    c_ = class {
      constructor(e) {
        this[wR] = () => {
          this.pending--, this[a_]();
        }, this.concurrency = e || 1 / 0, this.jobs = [], this.pending = 0;
      }
      add(e) {
        this.jobs.push(e), this[a_]();
      }
      [a_]() {
        if (this.pending !== this.concurrency && this.jobs.length) {
          let e = this.jobs.shift();
          this.pending++, e(this[wR]);
        }
      }
    };
  AR.exports = c_;
});