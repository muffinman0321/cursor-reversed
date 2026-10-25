var Yb = f((H3, Gb) => {
  "use strict";

  var ba = ha(),
    en = el(),
    {
      MAX_LENGTH: tl,
      POSIX_REGEX_SOURCE: Vq,
      REGEX_NON_SPECIAL_CHARS: $q,
      REGEX_SPECIAL_CHARS_BACKREF: Wq,
      REPLACEMENTS: Ub
    } = ba,
    zq = (t, e) => {
      if (typeof e.expandRange == "function") return e.expandRange(...t, e);
      t.sort();
      let n = `[${t.join("-")}]`;
      try {
        new RegExp(n);
      } catch {
        return t.map(i => en.escapeRegex(i)).join("..");
      }
      return n;
    },
    Ji = (t, e) => `Missing ${t}: "${e}" - use "\\\\${e}" to match literal characters`,
    Bb = t => {
      let e = [],
        n = 0,
        r = 0,
        i = 0,
        o = "",
        a = !1;
      for (let s of t) {
        if (a === !0) {
          o += s, a = !1;
          continue;
        }
        if (s === "\\") {
          o += s, a = !0;
          continue;
        }
        if (s === '"') {
          i = i === 1 ? 0 : 1, o += s;
          continue;
        }
        if (i === 0) {
          if (s === "[") n++;else if (s === "]" && n > 0) n--;else if (n === 0) {
            if (s === "(") r++;else if (s === ")" && r > 0) r--;else if (s === "|" && r === 0) {
              e.push(o), o = "";
              continue;
            }
          }
        }
        o += s;
      }
      return e.push(o), e;
    },
    Kq = t => {
      let e = !1;
      for (let n of t) {
        if (e === !0) {
          e = !1;
          continue;
        }
        if (n === "\\") {
          e = !0;
          continue;
        }
        if (/[?*+@!()[\]{}]/.test(n)) return !1;
      }
      return !0;
    },
    qb = t => {
      let e = t.trim(),
        n = !0;
      for (; n === !0;) n = !1, /^@\([^\\()[\]{}|]+\)$/.test(e) && (e = e.slice(2, -1), n = !0);
      if (Kq(e)) return e.replace(/\\(.)/g, "$1");
    },
    Qq = t => {
      let e = t.map(qb).filter(Boolean);
      for (let n = 0; n < e.length; n++) for (let r = n + 1; r < e.length; r++) {
        let i = e[n],
          o = e[r],
          a = i[0];
        if (!(!a || i !== a.repeat(i.length) || o !== a.repeat(o.length)) && (i === o || i.startsWith(o) || o.startsWith(i))) return !0;
      }
      return !1;
    },
    Ng = (t, e = !0) => {
      if (t[0] !== "+" && t[0] !== "*" || t[1] !== "(") return;
      let n = 0,
        r = 0,
        i = 0,
        o = !1;
      for (let a = 1; a < t.length; a++) {
        let s = t[a];
        if (o === !0) {
          o = !1;
          continue;
        }
        if (s === "\\") {
          o = !0;
          continue;
        }
        if (s === '"') {
          i = i === 1 ? 0 : 1;
          continue;
        }
        if (i !== 1) {
          if (s === "[") {
            n++;
            continue;
          }
          if (s === "]" && n > 0) {
            n--;
            continue;
          }
          if (!(n > 0)) {
            if (s === "(") {
              r++;
              continue;
            }
            if (s === ")" && (r--, r === 0)) return e === !0 && a !== t.length - 1 ? void 0 : {
              type: t[0],
              body: t.slice(2, a),
              end: a
            };
          }
        }
      }
    },
    Xq = t => {
      let e = 0,
        n = [];
      for (; e < t.length;) {
        let i = Ng(t.slice(e), !1);
        if (!i || i.type !== "*") return;
        let o = Bb(i.body).map(s => s.trim());
        if (o.length !== 1) return;
        let a = qb(o[0]);
        if (!a || a.length !== 1) return;
        n.push(a), e += i.end + 1;
      }
      return n.length < 1 ? void 0 : `${n.length === 1 ? en.escapeRegex(n[0]) : `[${n.map(i => en.escapeRegex(i)).join("")}]`}*`;
    },
    Zq = t => {
      let e = 0,
        n = t.trim(),
        r = Ng(n);
      for (; r;) e++, n = r.body.trim(), r = Ng(n);
      return e;
    },
    jq = (t, e) => {
      if (e.maxExtglobRecursion === !1) return {
        risky: !1
      };
      let n = typeof e.maxExtglobRecursion == "number" ? e.maxExtglobRecursion : ba.DEFAULT_MAX_EXTGLOB_RECURSION,
        r = Bb(t).map(i => i.trim());
      if (r.length > 1 && (r.some(i => i === "") || r.some(i => /^[*?]+$/.test(i)) || Qq(r))) return {
        risky: !0
      };
      for (let i of r) {
        let o = Xq(i);
        if (o) return {
          risky: !0,
          safeOutput: o
        };
        if (Zq(i) > n) return {
          risky: !0
        };
      }
      return {
        risky: !1
      };
    },
    Ig = (t, e) => {
      if (typeof t != "string") throw new TypeError("Expected a string");
      t = Ub[t] || t;
      let n = {
          ...e
        },
        r = typeof n.maxLength == "number" ? Math.min(tl, n.maxLength) : tl,
        i = t.length;
      if (i > r) throw new SyntaxError(`Input length: ${i}, exceeds maximum allowed length: ${r}`);
      let o = {
          type: "bos",
          value: "",
          output: n.prepend || ""
        },
        a = [o],
        s = n.capture ? "" : "?:",
        c = en.isWindows(e),
        l = ba.globChars(c),
        d = ba.extglobChars(l),
        {
          DOT_LITERAL: _,
          PLUS_LITERAL: u,
          SLASH_LITERAL: p,
          ONE_CHAR: g,
          DOTS_SLASH: S,
          NO_DOT: T,
          NO_DOT_SLASH: N,
          NO_DOTS_SLASH: v,
          QMARK: y,
          QMARK_NO_DOT: A,
          STAR: P,
          START_ANCHOR: F
        } = l,
        G = Z => `(${s}(?:(?!${F}${Z.dot ? S : _}).)*?)`,
        L = n.dot ? "" : T,
        K = n.dot ? y : A,
        W = n.bash === !0 ? G(n) : P;
      n.capture && (W = `(${W})`), typeof n.noext == "boolean" && (n.noextglob = n.noext);
      let O = {
        input: t,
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
        tokens: a
      };
      t = en.removePrefix(t, O), i = t.length;
      let M = [],
        H = [],
        $ = [],
        b = o,
        C,
        I = () => O.index === i - 1,
        D = O.peek = (Z = 1) => t[O.index + Z],
        q = O.advance = () => t[++O.index] || "",
        Y = () => t.slice(O.index + 1),
        Q = (Z = "", we = 0) => {
          O.consumed += Z, O.index += we;
        },
        ee = Z => {
          O.output += Z.output != null ? Z.output : Z.value, Q(Z.value);
        },
        be = () => {
          let Z = 1;
          for (; D() === "!" && (D(2) !== "(" || D(3) === "?");) q(), O.start++, Z++;
          return Z % 2 === 0 ? !1 : (O.negated = !0, O.start++, !0);
        },
        Ee = Z => {
          O[Z]++, $.push(Z);
        },
        ve = Z => {
          O[Z]--, $.pop();
        },
        se = Z => {
          if (b.type === "globstar") {
            let we = O.braces > 0 && (Z.type === "comma" || Z.type === "brace"),
              j = Z.extglob === !0 || M.length && (Z.type === "pipe" || Z.type === "paren");
            Z.type !== "slash" && Z.type !== "paren" && !we && !j && (O.output = O.output.slice(0, -b.output.length), b.type = "star", b.value = "*", b.output = W, O.output += b.output);
          }
          if (M.length && Z.type !== "paren" && (M[M.length - 1].inner += Z.value), (Z.value || Z.output) && ee(Z), b && b.type === "text" && Z.type === "text") {
            b.value += Z.value, b.output = (b.output || "") + Z.value;
            return;
          }
          Z.prev = b, a.push(Z), b = Z;
        },
        bt = (Z, we) => {
          let j = {
            ...d[we],
            conditions: 1,
            inner: ""
          };
          j.prev = b, j.parens = O.parens, j.output = O.output, j.startIndex = O.index, j.tokensIndex = a.length;
          let _e = (n.capture ? "(" : "") + j.open;
          Ee("parens"), se({
            type: Z,
            value: we,
            output: O.output ? "" : g
          }), se({
            type: "paren",
            extglob: !0,
            value: q(),
            output: _e
          }), M.push(j);
        },
        Kt = Z => {
          let we = t.slice(Z.startIndex, O.index + 1),
            j = t.slice(Z.startIndex + 2, O.index),
            _e = jq(j, n);
          if ((Z.type === "plus" || Z.type === "star") && _e.risky) {
            let Ce = _e.safeOutput ? (Z.output ? "" : g) + (n.capture ? `(${_e.safeOutput})` : _e.safeOutput) : void 0,
              He = a[Z.tokensIndex];
            He.type = "text", He.value = we, He.output = Ce || en.escapeRegex(we);
            for (let rt = Z.tokensIndex + 1; rt < a.length; rt++) a[rt].value = "", a[rt].output = "", delete a[rt].suffix;
            O.output = Z.output + He.output, O.backtrack = !0, se({
              type: "paren",
              extglob: !0,
              value: C,
              output: ""
            }), ve("parens");
            return;
          }
          let ue = Z.close + (n.capture ? ")" : ""),
            Ae;
          if (Z.type === "negate") {
            let Ce = W;
            if (Z.inner && Z.inner.length > 1 && Z.inner.includes("/") && (Ce = G(n)), (Ce !== W || I() || /^\)+$/.test(Y())) && (ue = Z.close = `)$))${Ce}`), Z.inner.includes("*") && (Ae = Y()) && /^\.[^\\/.]+$/.test(Ae)) {
              let He = Ig(Ae, {
                ...e,
                fastpaths: !1
              }).output;
              ue = Z.close = `)${He})${Ce})`;
            }
            Z.prev.type === "bos" && (O.negatedExtglob = !0);
          }
          se({
            type: "paren",
            extglob: !0,
            value: C,
            output: ue
          }), ve("parens");
        };
      if (n.fastpaths !== !1 && !/(^[*!]|[/()[\]{}"])/.test(t)) {
        let Z = !1,
          we = t.replace(Wq, (j, _e, ue, Ae, Ce, He) => Ae === "\\" ? (Z = !0, j) : Ae === "?" ? _e ? _e + Ae + (Ce ? y.repeat(Ce.length) : "") : He === 0 ? K + (Ce ? y.repeat(Ce.length) : "") : y.repeat(ue.length) : Ae === "." ? _.repeat(ue.length) : Ae === "*" ? _e ? _e + Ae + (Ce ? W : "") : W : _e ? j : `\\${j}`);
        return Z === !0 && (n.unescape === !0 ? we = we.replace(/\\/g, "") : we = we.replace(/\\+/g, j => j.length % 2 === 0 ? "\\\\" : j ? "\\" : "")), we === t && n.contains === !0 ? (O.output = t, O) : (O.output = en.wrapOutput(we, O, e), O);
      }
      for (; !I();) {
        if (C = q(), C === "\0") continue;
        if (C === "\\") {
          let j = D();
          if (j === "/" && n.bash !== !0 || j === "." || j === ";") continue;
          if (!j) {
            C += "\\", se({
              type: "text",
              value: C
            });
            continue;
          }
          let _e = /^\\+/.exec(Y()),
            ue = 0;
          if (_e && _e[0].length > 2 && (ue = _e[0].length, O.index += ue, ue % 2 !== 0 && (C += "\\")), n.unescape === !0 ? C = q() : C += q(), O.brackets === 0) {
            se({
              type: "text",
              value: C
            });
            continue;
          }
        }
        if (O.brackets > 0 && (C !== "]" || b.value === "[" || b.value === "[^")) {
          if (n.posix !== !1 && C === ":") {
            let j = b.value.slice(1);
            if (j.includes("[") && (b.posix = !0, j.includes(":"))) {
              let _e = b.value.lastIndexOf("["),
                ue = b.value.slice(0, _e),
                Ae = b.value.slice(_e + 2),
                Ce = Vq[Ae];
              if (Ce) {
                b.value = ue + Ce, O.backtrack = !0, q(), !o.output && a.indexOf(b) === 1 && (o.output = g);
                continue;
              }
            }
          }
          (C === "[" && D() !== ":" || C === "-" && D() === "]") && (C = `\\${C}`), C === "]" && (b.value === "[" || b.value === "[^") && (C = `\\${C}`), n.posix === !0 && C === "!" && b.value === "[" && (C = "^"), b.value += C, ee({
            value: C
          });
          continue;
        }
        if (O.quotes === 1 && C !== '"') {
          C = en.escapeRegex(C), b.value += C, ee({
            value: C
          });
          continue;
        }
        if (C === '"') {
          O.quotes = O.quotes === 1 ? 0 : 1, n.keepQuotes === !0 && se({
            type: "text",
            value: C
          });
          continue;
        }
        if (C === "(") {
          Ee("parens"), se({
            type: "paren",
            value: C
          });
          continue;
        }
        if (C === ")") {
          if (O.parens === 0 && n.strictBrackets === !0) throw new SyntaxError(Ji("opening", "("));
          let j = M[M.length - 1];
          if (j && O.parens === j.parens + 1) {
            Kt(M.pop());
            continue;
          }
          se({
            type: "paren",
            value: C,
            output: O.parens ? ")" : "\\)"
          }), ve("parens");
          continue;
        }
        if (C === "[") {
          if (n.nobracket === !0 || !Y().includes("]")) {
            if (n.nobracket !== !0 && n.strictBrackets === !0) throw new SyntaxError(Ji("closing", "]"));
            C = `\\${C}`;
          } else Ee("brackets");
          se({
            type: "bracket",
            value: C
          });
          continue;
        }
        if (C === "]") {
          if (n.nobracket === !0 || b && b.type === "bracket" && b.value.length === 1) {
            se({
              type: "text",
              value: C,
              output: `\\${C}`
            });
            continue;
          }
          if (O.brackets === 0) {
            if (n.strictBrackets === !0) throw new SyntaxError(Ji("opening", "["));
            se({
              type: "text",
              value: C,
              output: `\\${C}`
            });
            continue;
          }
          ve("brackets");
          let j = b.value.slice(1);
          if (b.posix !== !0 && j[0] === "^" && !j.includes("/") && (C = `/${C}`), b.value += C, ee({
            value: C
          }), n.literalBrackets === !1 || en.hasRegexChars(j)) continue;
          let _e = en.escapeRegex(b.value);
          if (O.output = O.output.slice(0, -b.value.length), n.literalBrackets === !0) {
            O.output += _e, b.value = _e;
            continue;
          }
          b.value = `(${s}${_e}|${b.value})`, O.output += b.value;
          continue;
        }
        if (C === "{" && n.nobrace !== !0) {
          Ee("braces");
          let j = {
            type: "brace",
            value: C,
            output: "(",
            outputIndex: O.output.length,
            tokensIndex: O.tokens.length
          };
          H.push(j), se(j);
          continue;
        }
        if (C === "}") {
          let j = H[H.length - 1];
          if (n.nobrace === !0 || !j) {
            se({
              type: "text",
              value: C,
              output: C
            });
            continue;
          }
          let _e = ")";
          if (j.dots === !0) {
            let ue = a.slice(),
              Ae = [];
            for (let Ce = ue.length - 1; Ce >= 0 && (a.pop(), ue[Ce].type !== "brace"); Ce--) ue[Ce].type !== "dots" && Ae.unshift(ue[Ce].value);
            _e = zq(Ae, n), O.backtrack = !0;
          }
          if (j.comma !== !0 && j.dots !== !0) {
            let ue = O.output.slice(0, j.outputIndex),
              Ae = O.tokens.slice(j.tokensIndex);
            j.value = j.output = "\\{", C = _e = "\\}", O.output = ue;
            for (let Ce of Ae) O.output += Ce.output || Ce.value;
          }
          se({
            type: "brace",
            value: C,
            output: _e
          }), ve("braces"), H.pop();
          continue;
        }
        if (C === "|") {
          M.length > 0 && M[M.length - 1].conditions++, se({
            type: "text",
            value: C
          });
          continue;
        }
        if (C === ",") {
          let j = C,
            _e = H[H.length - 1];
          _e && $[$.length - 1] === "braces" && (_e.comma = !0, j = "|"), se({
            type: "comma",
            value: C,
            output: j
          });
          continue;
        }
        if (C === "/") {
          if (b.type === "dot" && O.index === O.start + 1) {
            O.start = O.index + 1, O.consumed = "", O.output = "", a.pop(), b = o;
            continue;
          }
          se({
            type: "slash",
            value: C,
            output: p
          });
          continue;
        }
        if (C === ".") {
          if (O.braces > 0 && b.type === "dot") {
            b.value === "." && (b.output = _);
            let j = H[H.length - 1];
            b.type = "dots", b.output += C, b.value += C, j.dots = !0;
            continue;
          }
          if (O.braces + O.parens === 0 && b.type !== "bos" && b.type !== "slash") {
            se({
              type: "text",
              value: C,
              output: _
            });
            continue;
          }
          se({
            type: "dot",
            value: C,
            output: _
          });
          continue;
        }
        if (C === "?") {
          if (!(b && b.value === "(") && n.noextglob !== !0 && D() === "(" && D(2) !== "?") {
            bt("qmark", C);
            continue;
          }
          if (b && b.type === "paren") {
            let _e = D(),
              ue = C;
            if (_e === "<" && !en.supportsLookbehinds()) throw new Error("Node.js v10 or higher is required for regex lookbehinds");
            (b.value === "(" && !/[!=<:]/.test(_e) || _e === "<" && !/<([!=]|\w+>)/.test(Y())) && (ue = `\\${C}`), se({
              type: "text",
              value: C,
              output: ue
            });
            continue;
          }
          if (n.dot !== !0 && (b.type === "slash" || b.type === "bos")) {
            se({
              type: "qmark",
              value: C,
              output: A
            });
            continue;
          }
          se({
            type: "qmark",
            value: C,
            output: y
          });
          continue;
        }
        if (C === "!") {
          if (n.noextglob !== !0 && D() === "(" && (D(2) !== "?" || !/[!=<:]/.test(D(3)))) {
            bt("negate", C);
            continue;
          }
          if (n.nonegate !== !0 && O.index === 0) {
            be();
            continue;
          }
        }
        if (C === "+") {
          if (n.noextglob !== !0 && D() === "(" && D(2) !== "?") {
            bt("plus", C);
            continue;
          }
          if (b && b.value === "(" || n.regex === !1) {
            se({
              type: "plus",
              value: C,
              output: u
            });
            continue;
          }
          if (b && (b.type === "bracket" || b.type === "paren" || b.type === "brace") || O.parens > 0) {
            se({
              type: "plus",
              value: C
            });
            continue;
          }
          se({
            type: "plus",
            value: u
          });
          continue;
        }
        if (C === "@") {
          if (n.noextglob !== !0 && D() === "(" && D(2) !== "?") {
            se({
              type: "at",
              extglob: !0,
              value: C,
              output: ""
            });
            continue;
          }
          se({
            type: "text",
            value: C
          });
          continue;
        }
        if (C !== "*") {
          (C === "$" || C === "^") && (C = `\\${C}`);
          let j = $q.exec(Y());
          j && (C += j[0], O.index += j[0].length), se({
            type: "text",
            value: C
          });
          continue;
        }
        if (b && (b.type === "globstar" || b.star === !0)) {
          b.type = "star", b.star = !0, b.value += C, b.output = W, O.backtrack = !0, O.globstar = !0, Q(C);
          continue;
        }
        let Z = Y();
        if (n.noextglob !== !0 && /^\([^?]/.test(Z)) {
          bt("star", C);
          continue;
        }
        if (b.type === "star") {
          if (n.noglobstar === !0) {
            Q(C);
            continue;
          }
          let j = b.prev,
            _e = j.prev,
            ue = j.type === "slash" || j.type === "bos",
            Ae = _e && (_e.type === "star" || _e.type === "globstar");
          if (n.bash === !0 && (!ue || Z[0] && Z[0] !== "/")) {
            se({
              type: "star",
              value: C,
              output: ""
            });
            continue;
          }
          let Ce = O.braces > 0 && (j.type === "comma" || j.type === "brace"),
            He = M.length && (j.type === "pipe" || j.type === "paren");
          if (!ue && j.type !== "paren" && !Ce && !He) {
            se({
              type: "star",
              value: C,
              output: ""
            });
            continue;
          }
          for (; Z.slice(0, 3) === "/**";) {
            let rt = t[O.index + 4];
            if (rt && rt !== "/") break;
            Z = Z.slice(3), Q("/**", 3);
          }
          if (j.type === "bos" && I()) {
            b.type = "globstar", b.value += C, b.output = G(n), O.output = b.output, O.globstar = !0, Q(C);
            continue;
          }
          if (j.type === "slash" && j.prev.type !== "bos" && !Ae && I()) {
            O.output = O.output.slice(0, -(j.output + b.output).length), j.output = `(?:${j.output}`, b.type = "globstar", b.output = G(n) + (n.strictSlashes ? ")" : "|$)"), b.value += C, O.globstar = !0, O.output += j.output + b.output, Q(C);
            continue;
          }
          if (j.type === "slash" && j.prev.type !== "bos" && Z[0] === "/") {
            let rt = Z[1] !== void 0 ? "|$" : "";
            O.output = O.output.slice(0, -(j.output + b.output).length), j.output = `(?:${j.output}`, b.type = "globstar", b.output = `${G(n)}${p}|${p}${rt})`, b.value += C, O.output += j.output + b.output, O.globstar = !0, Q(C + q()), se({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          if (j.type === "bos" && Z[0] === "/") {
            b.type = "globstar", b.value += C, b.output = `(?:^|${p}|${G(n)}${p})`, O.output = b.output, O.globstar = !0, Q(C + q()), se({
              type: "slash",
              value: "/",
              output: ""
            });
            continue;
          }
          O.output = O.output.slice(0, -b.output.length), b.type = "globstar", b.output = G(n), b.value += C, O.output += b.output, O.globstar = !0, Q(C);
          continue;
        }
        let we = {
          type: "star",
          value: C,
          output: W
        };
        if (n.bash === !0) {
          we.output = ".*?", (b.type === "bos" || b.type === "slash") && (we.output = L + we.output), se(we);
          continue;
        }
        if (b && (b.type === "bracket" || b.type === "paren") && n.regex === !0) {
          we.output = C, se(we);
          continue;
        }
        (O.index === O.start || b.type === "slash" || b.type === "dot") && (b.type === "dot" ? (O.output += N, b.output += N) : n.dot === !0 ? (O.output += v, b.output += v) : (O.output += L, b.output += L), D() !== "*" && (O.output += g, b.output += g)), se(we);
      }
      for (; O.brackets > 0;) {
        if (n.strictBrackets === !0) throw new SyntaxError(Ji("closing", "]"));
        O.output = en.escapeLast(O.output, "["), ve("brackets");
      }
      for (; O.parens > 0;) {
        if (n.strictBrackets === !0) throw new SyntaxError(Ji("closing", ")"));
        O.output = en.escapeLast(O.output, "("), ve("parens");
      }
      for (; O.braces > 0;) {
        if (n.strictBrackets === !0) throw new SyntaxError(Ji("closing", "}"));
        O.output = en.escapeLast(O.output, "{"), ve("braces");
      }
      if (n.strictSlashes !== !0 && (b.type === "star" || b.type === "bracket") && se({
        type: "maybe_slash",
        value: "",
        output: `${p}?`
      }), O.backtrack === !0) {
        O.output = "";
        for (let Z of O.tokens) O.output += Z.output != null ? Z.output : Z.value, Z.suffix && (O.output += Z.suffix);
      }
      return O;
    };
  Ig.fastpaths = (t, e) => {
    let n = {
        ...e
      },
      r = typeof n.maxLength == "number" ? Math.min(tl, n.maxLength) : tl,
      i = t.length;
    if (i > r) throw new SyntaxError(`Input length: ${i}, exceeds maximum allowed length: ${r}`);
    t = Ub[t] || t;
    let o = en.isWindows(e),
      {
        DOT_LITERAL: a,
        SLASH_LITERAL: s,
        ONE_CHAR: c,
        DOTS_SLASH: l,
        NO_DOT: d,
        NO_DOTS: _,
        NO_DOTS_SLASH: u,
        STAR: p,
        START_ANCHOR: g
      } = ba.globChars(o),
      S = n.dot ? _ : d,
      T = n.dot ? u : d,
      N = n.capture ? "" : "?:",
      v = {
        negated: !1,
        prefix: ""
      },
      y = n.bash === !0 ? ".*?" : p;
    n.capture && (y = `(${y})`);
    let A = L => L.noglobstar === !0 ? y : `(${N}(?:(?!${g}${L.dot ? l : a}).)*?)`,
      P = L => {
        switch (L) {
          case "*":
            return `${S}${c}${y}`;
          case ".*":
            return `${a}${c}${y}`;
          case "*.*":
            return `${S}${y}${a}${c}${y}`;
          case "*/*":
            return `${S}${y}${s}${c}${T}${y}`;
          case "**":
            return S + A(n);
          case "**/*":
            return `(?:${S}${A(n)}${s})?${T}${c}${y}`;
          case "**/*.*":
            return `(?:${S}${A(n)}${s})?${T}${y}${a}${c}${y}`;
          case "**/.*":
            return `(?:${S}${A(n)}${s})?${a}${c}${y}`;
          default:
            {
              let K = /^(.*?)\.(\w+)$/.exec(L);
              if (!K) return;
              let W = P(K[1]);
              return W ? W + a + K[2] : void 0;
            }
        }
      },
      F = en.removePrefix(t, v),
      G = P(F);
    return G && n.strictSlashes !== !0 && (G += `${s}?`), G;
  };
  Gb.exports = Ig;
});
var Vb = f((V3, Hb) => {
  "use strict";

  var Jq = require("path"),
    eG = Fb(),
    Ag = Yb(),
    Dg = el(),
    tG = ha(),
    nG = t => t && typeof t == "object" && !Array.isArray(t),
    Ot = (t, e, n = !1) => {
      if (Array.isArray(t)) {
        let d = t.map(u => Ot(u, e, n));
        return u => {
          for (let p of d) {
            let g = p(u);
            if (g) return g;
          }
          return !1;
        };
      }
      let r = nG(t) && t.tokens && t.input;
      if (t === "" || typeof t != "string" && !r) throw new TypeError("Expected pattern to be a non-empty string");
      let i = e || {},
        o = Dg.isWindows(e),
        a = r ? Ot.compileRe(t, e) : Ot.makeRe(t, e, !1, !0),
        s = a.state;
      delete a.state;
      let c = () => !1;
      if (i.ignore) {
        let d = {
          ...e,
          ignore: null,
          onMatch: null,
          onResult: null
        };
        c = Ot(i.ignore, d, n);
      }
      let l = (d, _ = !1) => {
        let {
            isMatch: u,
            match: p,
            output: g
          } = Ot.test(d, a, e, {
            glob: t,
            posix: o
          }),
          S = {
            glob: t,
            state: s,
            regex: a,
            posix: o,
            input: d,
            output: g,
            match: p,
            isMatch: u
          };
        return typeof i.onResult == "function" && i.onResult(S), u === !1 ? (S.isMatch = !1, _ ? S : !1) : c(d) ? (typeof i.onIgnore == "function" && i.onIgnore(S), S.isMatch = !1, _ ? S : !1) : (typeof i.onMatch == "function" && i.onMatch(S), _ ? S : !0);
      };
      return n && (l.state = s), l;
    };
  Ot.test = (t, e, n, {
    glob: r,
    posix: i
  } = {}) => {
    if (typeof t != "string") throw new TypeError("Expected input to be a string");
    if (t === "") return {
      isMatch: !1,
      output: ""
    };
    let o = n || {},
      a = o.format || (i ? Dg.toPosixSlashes : null),
      s = t === r,
      c = s && a ? a(t) : t;
    return s === !1 && (c = a ? a(t) : t, s = c === r), (s === !1 || o.capture === !0) && (o.matchBase === !0 || o.basename === !0 ? s = Ot.matchBase(t, e, n, i) : s = e.exec(c)), {
      isMatch: !!s,
      match: s,
      output: c
    };
  };
  Ot.matchBase = (t, e, n, r = Dg.isWindows(n)) => (e instanceof RegExp ? e : Ot.makeRe(e, n)).test(Jq.basename(t));
  Ot.isMatch = (t, e, n) => Ot(e, n)(t);
  Ot.parse = (t, e) => Array.isArray(t) ? t.map(n => Ot.parse(n, e)) : Ag(t, {
    ...e,
    fastpaths: !1
  });
  Ot.scan = (t, e) => eG(t, e);
  Ot.compileRe = (t, e, n = !1, r = !1) => {
    if (n === !0) return t.output;
    let i = e || {},
      o = i.contains ? "" : "^",
      a = i.contains ? "" : "$",
      s = `${o}(?:${t.output})${a}`;
    t && t.negated === !0 && (s = `^(?!${s}).*$`);
    let c = Ot.toRegex(s, e);
    return r === !0 && (c.state = t), c;
  };
  Ot.makeRe = (t, e = {}, n = !1, r = !1) => {
    if (!t || typeof t != "string") throw new TypeError("Expected a non-empty string");
    let i = {
      negated: !1,
      fastpaths: !0
    };
    return e.fastpaths !== !1 && (t[0] === "." || t[0] === "*") && (i.output = Ag.fastpaths(t, e)), i.output || (i = Ag(t, e)), Ot.compileRe(i, e, n, r);
  };
  Ot.toRegex = (t, e) => {
    try {
      let n = e || {};
      return new RegExp(t, n.flags || (n.nocase ? "i" : ""));
    } catch (n) {
      if (e && e.debug === !0) throw n;
      return /$^/;
    }
  };
  Ot.constants = tG;
  Hb.exports = Ot;
});
var wg = f(($3, $b) => {
  "use strict";

  $b.exports = Vb();
});