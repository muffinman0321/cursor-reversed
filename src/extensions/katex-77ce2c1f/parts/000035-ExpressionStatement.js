h("\\bra@ket", ln(!1)), h("\\bra@set", ln(!0)), h("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}"), h("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}"), h("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}"), h("\\angln", "{\\angl n}"), h("\\blue", "\\textcolor{##6495ed}{#1}"), h("\\orange", "\\textcolor{##ffa500}{#1}"), h("\\pink", "\\textcolor{##ff00af}{#1}"), h("\\red", "\\textcolor{##df0030}{#1}"), h("\\green", "\\textcolor{##28ae7b}{#1}"), h("\\gray", "\\textcolor{gray}{#1}"), h("\\purple", "\\textcolor{##9d38bd}{#1}"), h("\\blueA", "\\textcolor{##ccfaff}{#1}"), h("\\blueB", "\\textcolor{##80f6ff}{#1}"), h("\\blueC", "\\textcolor{##63d9ea}{#1}"), h("\\blueD", "\\textcolor{##11accd}{#1}"), h("\\blueE", "\\textcolor{##0c7f99}{#1}"), h("\\tealA", "\\textcolor{##94fff5}{#1}"), h("\\tealB", "\\textcolor{##26edd5}{#1}"), h("\\tealC", "\\textcolor{##01d1c1}{#1}"), h("\\tealD", "\\textcolor{##01a995}{#1}"), h("\\tealE", "\\textcolor{##208170}{#1}"), h("\\greenA", "\\textcolor{##b6ffb0}{#1}"), h("\\greenB", "\\textcolor{##8af281}{#1}"), h("\\greenC", "\\textcolor{##74cf70}{#1}"), h("\\greenD", "\\textcolor{##1fab54}{#1}"), h("\\greenE", "\\textcolor{##0d923f}{#1}"), h("\\goldA", "\\textcolor{##ffd0a9}{#1}"), h("\\goldB", "\\textcolor{##ffbb71}{#1}"), h("\\goldC", "\\textcolor{##ff9c39}{#1}"), h("\\goldD", "\\textcolor{##e07d10}{#1}"), h("\\goldE", "\\textcolor{##a75a05}{#1}"), h("\\redA", "\\textcolor{##fca9a9}{#1}"), h("\\redB", "\\textcolor{##ff8482}{#1}"), h("\\redC", "\\textcolor{##f9685d}{#1}"), h("\\redD", "\\textcolor{##e84d39}{#1}"), h("\\redE", "\\textcolor{##bc2612}{#1}"), h("\\maroonA", "\\textcolor{##ffbde0}{#1}"), h("\\maroonB", "\\textcolor{##ff92c6}{#1}"), h("\\maroonC", "\\textcolor{##ed5fa6}{#1}"), h("\\maroonD", "\\textcolor{##ca337c}{#1}"), h("\\maroonE", "\\textcolor{##9e034e}{#1}"), h("\\purpleA", "\\textcolor{##ddd7ff}{#1}"), h("\\purpleB", "\\textcolor{##c6b9fc}{#1}"), h("\\purpleC", "\\textcolor{##aa87ff}{#1}"), h("\\purpleD", "\\textcolor{##7854ab}{#1}"), h("\\purpleE", "\\textcolor{##543b78}{#1}"), h("\\mintA", "\\textcolor{##f5f9e8}{#1}"), h("\\mintB", "\\textcolor{##edf2df}{#1}"), h("\\mintC", "\\textcolor{##e0e5cc}{#1}"), h("\\grayA", "\\textcolor{##f6f7f7}{#1}"), h("\\grayB", "\\textcolor{##f0f1f2}{#1}"), h("\\grayC", "\\textcolor{##e3e5e6}{#1}"), h("\\grayD", "\\textcolor{##d6d8da}{#1}"), h("\\grayE", "\\textcolor{##babec2}{#1}"), h("\\grayF", "\\textcolor{##888d93}{#1}"), h("\\grayG", "\\textcolor{##626569}{#1}"), h("\\grayH", "\\textcolor{##3b3e40}{#1}"), h("\\grayI", "\\textcolor{##21242c}{#1}"), h("\\kaBlue", "\\textcolor{##314453}{#1}"), h("\\kaGreen", "\\textcolor{##71B307}{#1}");
      let on = {
        "^": !0,
        _: !0,
        "\\limits": !0,
        "\\nolimits": !0
      };
      class Y1 {
        constructor(e, r, n) {
          this.settings = r, this.expansionCount = 0, this.feed(e), this.macros = new V1(j1, r.macros), this.mode = n, this.stack = [];
        }
        feed(e) {
          this.lexer = new tn(e, this.settings);
        }
        switchMode(e) {
          this.mode = e;
        }
        beginGroup() {
          this.macros.beginGroup();
        }
        endGroup() {
          this.macros.endGroup();
        }
        endGroups() {
          this.macros.endGroups();
        }
        future() {
          return this.stack.length === 0 && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1];
        }
        popToken() {
          return this.future(), this.stack.pop();
        }
        pushToken(e) {
          this.stack.push(e);
        }
        pushTokens(e) {
          this.stack.push(...e);
        }
        scanArgument(e) {
          let r, n, s;
          if (e) {
            if (this.consumeSpaces(), this.future().text !== "[") return null;
            r = this.popToken(), {
              tokens: s,
              end: n
            } = this.consumeArg(["]"]);
          } else ({
            tokens: s,
            start: r,
            end: n
          } = this.consumeArg());
          return this.pushToken(new B0("EOF", n.loc)), this.pushTokens(s), new B0("", M0.range(r, n));
        }
        consumeSpaces() {
          for (; this.future().text === " ";) this.stack.pop();
        }
        consumeArg(e) {
          let r = [],
            n = e && e.length > 0;
          n || this.consumeSpaces();
          let s = this.future(),
            o,
            a = 0,
            u = 0;
          do {
            if (o = this.popToken(), r.push(o), o.text === "{") ++a;else if (o.text === "}") {
              if (--a, a === -1) throw new k("Extra }", o);
            } else if (o.text === "EOF") throw new k("Unexpected end of input in a macro argument, expected '" + (e && n ? e[u] : "}") + "'", o);
            if (e && n) if ((a === 0 || a === 1 && e[u] === "{") && o.text === e[u]) {
              if (++u, u === e.length) {
                r.splice(-u, u);
                break;
              }
            } else u = 0;
          } while (a !== 0 || n);
          return s.text === "{" && r[r.length - 1].text === "}" && (r.pop(), r.shift()), r.reverse(), {
            tokens: r,
            start: s,
            end: o
          };
        }
        consumeArgs(e, r) {
          if (r) {
            if (r.length !== e + 1) throw new k("The length of delimiters doesn't match the number of args!");
            let s = r[0];
            for (let o = 0; o < s.length; o++) {
              let a = this.popToken();
              if (s[o] !== a.text) throw new k("Use of the macro doesn't match its definition", a);
            }
          }
          let n = [];
          for (let s = 0; s < e; s++) n.push(this.consumeArg(r && r[s + 1]).tokens);
          return n;
        }
        countExpansion(e) {
          if (this.expansionCount += e, this.expansionCount > this.settings.maxExpand) throw new k("Too many expansions: infinite loop or need to increase maxExpand setting");
        }
        expandOnce(e) {
          let r = this.popToken(),
            n = r.text,
            s = r.noexpand ? null : this._getExpansion(n);
          if (s == null || e && s.unexpandable) {
            if (e && s == null && n[0] === "\\" && !this.isDefined(n)) throw new k("Undefined control sequence: " + n);
            return this.pushToken(r), !1;
          }
          this.countExpansion(1);
          let o = s.tokens,
            a = this.consumeArgs(s.numArgs, s.delimiters);
          if (s.numArgs) {
            o = o.slice();
            for (let u = o.length - 1; u >= 0; --u) {
              let m = o[u];
              if (m.text === "#") {
                if (u === 0) throw new k("Incomplete placeholder at end of macro body", m);
                if (m = o[--u], m.text === "#") o.splice(u + 1, 1);else if (/^[1-9]$/.test(m.text)) o.splice(u, 2, ...a[+m.text - 1]);else throw new k("Not a valid argument number", m);
              }
            }
          }
          return this.pushTokens(o), o.length;
        }
        expandAfterFuture() {
          return this.expandOnce(), this.future();
        }
        expandNextToken() {
          for (;;) if (this.expandOnce() === !1) {
            let e = this.stack.pop();
            return e.treatAsRelax && (e.text = "\\relax"), e;
          }
        }
        expandMacro(e) {
          return this.macros.has(e) ? this.expandTokens([new B0(e)]) : void 0;
        }
        expandTokens(e) {
          let r = [],
            n = this.stack.length;
          for (this.pushTokens(e); this.stack.length > n;) if (this.expandOnce(!0) === !1) {
            let s = this.stack.pop();
            s.treatAsRelax && (s.noexpand = !1, s.treatAsRelax = !1), r.push(s);
          }
          return this.countExpansion(r.length), r;
        }
        expandMacroAsText(e) {
          let r = this.expandMacro(e);
          return r && r.map(n => n.text).join("");
        }
        _getExpansion(e) {
          let r = this.macros.get(e);
          if (r == null) return r;
          if (e.length === 1) {
            let s = this.lexer.catcodes[e];
            if (s != null && s !== 13) return;
          }
          let n = typeof r == "function" ? r(this) : r;
          if (typeof n == "string") {
            let s = 0;
            if (n.includes("#")) {
              let p = n.replace(/##/g, "");
              for (; p.includes("#" + (s + 1));) ++s;
            }
            let o = new tn(n, this.settings),
              a = [],
              u = o.lex();
            for (; u.text !== "EOF";) a.push(u), u = o.lex();
            return a.reverse(), {
              tokens: a,
              numArgs: s
            };
          }
          return n;
        }
        isDefined(e) {
          return this.macros.has(e) || Q0.hasOwnProperty(e) || i0.math.hasOwnProperty(e) || i0.text.hasOwnProperty(e) || on.hasOwnProperty(e);
        }
        isExpandable(e) {
          let r = this.macros.get(e);
          return r != null ? typeof r == "string" || typeof r == "function" || !r.unexpandable : Q0.hasOwnProperty(e) && !Q0[e].primitive;
        }
      }
      let an = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,
        Xe = Object.freeze({
          "\u208A": "+",
          "\u208B": "-",
          "\u208C": "=",
          "\u208D": "(",
          "\u208E": ")",
          "\u2080": "0",
          "\u2081": "1",
          "\u2082": "2",
          "\u2083": "3",
          "\u2084": "4",
          "\u2085": "5",
          "\u2086": "6",
          "\u2087": "7",
          "\u2088": "8",
          "\u2089": "9",
          "\u2090": "a",
          "\u2091": "e",
          "\u2095": "h",
          "\u1D62": "i",
          "\u2C7C": "j",
          "\u2096": "k",
          "\u2097": "l",
          "\u2098": "m",
          "\u2099": "n",
          "\u2092": "o",
          "\u209A": "p",
          "\u1D63": "r",
          "\u209B": "s",
          "\u209C": "t",
          "\u1D64": "u",
          "\u1D65": "v",
          "\u2093": "x",
          "\u1D66": "\u03B2",
          "\u1D67": "\u03B3",
          "\u1D68": "\u03C1",
          "\u1D69": "\u03D5",
          "\u1D6A": "\u03C7",
          "\u207A": "+",
          "\u207B": "-",
          "\u207C": "=",
          "\u207D": "(",
          "\u207E": ")",
          "\u2070": "0",
          "\xB9": "1",
          "\xB2": "2",
          "\xB3": "3",
          "\u2074": "4",
          "\u2075": "5",
          "\u2076": "6",
          "\u2077": "7",
          "\u2078": "8",
          "\u2079": "9",
          "\u1D2C": "A",
          "\u1D2E": "B",
          "\u1D30": "D",
          "\u1D31": "E",
          "\u1D33": "G",
          "\u1D34": "H",
          "\u1D35": "I",
          "\u1D36": "J",
          "\u1D37": "K",
          "\u1D38": "L",
          "\u1D39": "M",
          "\u1D3A": "N",
          "\u1D3C": "O",
          "\u1D3E": "P",
          "\u1D3F": "R",
          "\u1D40": "T",
          "\u1D41": "U",
          "\u2C7D": "V",
          "\u1D42": "W",
          "\u1D43": "a",
          "\u1D47": "b",
          "\u1D9C": "c",
          "\u1D48": "d",
          "\u1D49": "e",
          "\u1DA0": "f",
          "\u1D4D": "g",
          ʰ: "h",
          "\u2071": "i",
          ʲ: "j",
          "\u1D4F": "k",
          ˡ: "l",
          "\u1D50": "m",
          ⁿ: "n",
          "\u1D52": "o",
          "\u1D56": "p",
          ʳ: "r",
          ˢ: "s",
          "\u1D57": "t",
          "\u1D58": "u",
          "\u1D5B": "v",
          ʷ: "w",
          ˣ: "x",
          ʸ: "y",
          "\u1DBB": "z",
          "\u1D5D": "\u03B2",
          "\u1D5E": "\u03B3",
          "\u1D5F": "\u03B4",
          "\u1D60": "\u03D5",
          "\u1D61": "\u03C7",
          "\u1DBF": "\u03B8"
        }),
        Rt = {
          "\u0301": {
            text: "\\'",
            math: "\\acute"
          },
          "\u0300": {
            text: "\\`",
            math: "\\grave"
          },
          "\u0308": {
            text: '\\"',
            math: "\\ddot"
          },
          "\u0303": {
            text: "\\~",
            math: "\\tilde"
          },
          "\u0304": {
            text: "\\=",
            math: "\\bar"
          },
          "\u0306": {
            text: "\\u",
            math: "\\breve"
          },
          "\u030C": {
            text: "\\v",
            math: "\\check"
          },
          "\u0302": {
            text: "\\^",
            math: "\\hat"
          },
          "\u0307": {
            text: "\\.",
            math: "\\dot"
          },
          "\u030A": {
            text: "\\r",
            math: "\\mathring"
          },
          "\u030B": {
            text: "\\H"
          },
          "\u0327": {
            text: "\\c"
          }
        },
        cn = {
          á: "a\u0301",
          à: "a\u0300",
          ä: "a\u0308",
          ǟ: "a\u0308\u0304",
          ã: "a\u0303",
          ā: "a\u0304",
          ă: "a\u0306",
          ắ: "a\u0306\u0301",
          ằ: "a\u0306\u0300",
          ẵ: "a\u0306\u0303",
          ǎ: "a\u030C",
          â: "a\u0302",
          ấ: "a\u0302\u0301",
          ầ: "a\u0302\u0300",
          ẫ: "a\u0302\u0303",
          ȧ: "a\u0307",
          ǡ: "a\u0307\u0304",
          å: "a\u030A",
          ǻ: "a\u030A\u0301",
          ḃ: "b\u0307",
          ć: "c\u0301",
          ḉ: "c\u0327\u0301",
          č: "c\u030C",
          ĉ: "c\u0302",
          ċ: "c\u0307",
          ç: "c\u0327",
          ď: "d\u030C",
          ḋ: "d\u0307",
          ḑ: "d\u0327",
          é: "e\u0301",
          è: "e\u0300",
          ë: "e\u0308",
          ẽ: "e\u0303",
          ē: "e\u0304",
          ḗ: "e\u0304\u0301",
          ḕ: "e\u0304\u0300",
          ĕ: "e\u0306",
          ḝ: "e\u0327\u0306",
          ě: "e\u030C",
          ê: "e\u0302",
          ế: "e\u0302\u0301",
          ề: "e\u0302\u0300",
          ễ: "e\u0302\u0303",
          ė: "e\u0307",
          ȩ: "e\u0327",
          ḟ: "f\u0307",
          ǵ: "g\u0301",
          ḡ: "g\u0304",
          ğ: "g\u0306",
          ǧ: "g\u030C",
          ĝ: "g\u0302",
          ġ: "g\u0307",
          ģ: "g\u0327",
          ḧ: "h\u0308",
          ȟ: "h\u030C",
          ĥ: "h\u0302",
          ḣ: "h\u0307",
          ḩ: "h\u0327",
          í: "i\u0301",
          ì: "i\u0300",
          ï: "i\u0308",
          ḯ: "i\u0308\u0301",
          ĩ: "i\u0303",
          ī: "i\u0304",
          ĭ: "i\u0306",
          ǐ: "i\u030C",
          î: "i\u0302",
          ǰ: "j\u030C",
          ĵ: "j\u0302",
          ḱ: "k\u0301",
          ǩ: "k\u030C",
          ķ: "k\u0327",
          ĺ: "l\u0301",
          ľ: "l\u030C",
          ļ: "l\u0327",
          ḿ: "m\u0301",
          ṁ: "m\u0307",
          ń: "n\u0301",
          ǹ: "n\u0300",
          ñ: "n\u0303",
          ň: "n\u030C",
          ṅ: "n\u0307",
          ņ: "n\u0327",
          ó: "o\u0301",
          ò: "o\u0300",
          ö: "o\u0308",
          ȫ: "o\u0308\u0304",
          õ: "o\u0303",
          ṍ: "o\u0303\u0301",
          ṏ: "o\u0303\u0308",
          ȭ: "o\u0303\u0304",
          ō: "o\u0304",
          ṓ: "o\u0304\u0301",
          ṑ: "o\u0304\u0300",
          ŏ: "o\u0306",
          ǒ: "o\u030C",
          ô: "o\u0302",
          ố: "o\u0302\u0301",
          ồ: "o\u0302\u0300",
          ỗ: "o\u0302\u0303",
          ȯ: "o\u0307",
          ȱ: "o\u0307\u0304",
          ő: "o\u030B",
          ṕ: "p\u0301",
          ṗ: "p\u0307",
          ŕ: "r\u0301",
          ř: "r\u030C",
          ṙ: "r\u0307",
          ŗ: "r\u0327",
          ś: "s\u0301",
          ṥ: "s\u0301\u0307",
          š: "s\u030C",
          ṧ: "s\u030C\u0307",
          ŝ: "s\u0302",
          ṡ: "s\u0307",
          ş: "s\u0327",
          ẗ: "t\u0308",
          ť: "t\u030C",
          ṫ: "t\u0307",
          ţ: "t\u0327",
          ú: "u\u0301",
          ù: "u\u0300",
          ü: "u\u0308",
          ǘ: "u\u0308\u0301",
          ǜ: "u\u0308\u0300",
          ǖ: "u\u0308\u0304",
          ǚ: "u\u0308\u030C",
          ũ: "u\u0303",
          ṹ: "u\u0303\u0301",
          ū: "u\u0304",
          ṻ: "u\u0304\u0308",
          ŭ: "u\u0306",
          ǔ: "u\u030C",
          û: "u\u0302",
          ů: "u\u030A",
          ű: "u\u030B",
          ṽ: "v\u0303",
          ẃ: "w\u0301",
          ẁ: "w\u0300",
          ẅ: "w\u0308",
          ŵ: "w\u0302",
          ẇ: "w\u0307",
          ẘ: "w\u030A",
          ẍ: "x\u0308",
          ẋ: "x\u0307",
          ý: "y\u0301",
          ỳ: "y\u0300",
          ÿ: "y\u0308",
          ỹ: "y\u0303",
          ȳ: "y\u0304",
          ŷ: "y\u0302",
          ẏ: "y\u0307",
          ẙ: "y\u030A",
          ź: "z\u0301",
          ž: "z\u030C",
          ẑ: "z\u0302",
          ż: "z\u0307",
          Á: "A\u0301",
          À: "A\u0300",
          Ä: "A\u0308",
          Ǟ: "A\u0308\u0304",
          Ã: "A\u0303",
          Ā: "A\u0304",
          Ă: "A\u0306",
          Ắ: "A\u0306\u0301",
          Ằ: "A\u0306\u0300",
          Ẵ: "A\u0306\u0303",
          Ǎ: "A\u030C",
          Â: "A\u0302",
          Ấ: "A\u0302\u0301",
          Ầ: "A\u0302\u0300",
          Ẫ: "A\u0302\u0303",
          Ȧ: "A\u0307",
          Ǡ: "A\u0307\u0304",
          Å: "A\u030A",
          Ǻ: "A\u030A\u0301",
          Ḃ: "B\u0307",
          Ć: "C\u0301",
          Ḉ: "C\u0327\u0301",
          Č: "C\u030C",
          Ĉ: "C\u0302",
          Ċ: "C\u0307",
          Ç: "C\u0327",
          Ď: "D\u030C",
          Ḋ: "D\u0307",
          Ḑ: "D\u0327",
          É: "E\u0301",
          È: "E\u0300",
          Ë: "E\u0308",
          Ẽ: "E\u0303",
          Ē: "E\u0304",
          Ḗ: "E\u0304\u0301",
          Ḕ: "E\u0304\u0300",
          Ĕ: "E\u0306",
          Ḝ: "E\u0327\u0306",
          Ě: "E\u030C",
          Ê: "E\u0302",
          Ế: "E\u0302\u0301",
          Ề: "E\u0302\u0300",
          Ễ: "E\u0302\u0303",
          Ė: "E\u0307",
          Ȩ: "E\u0327",
          Ḟ: "F\u0307",
          Ǵ: "G\u0301",
          Ḡ: "G\u0304",
          Ğ: "G\u0306",
          Ǧ: "G\u030C",
          Ĝ: "G\u0302",
          Ġ: "G\u0307",
          Ģ: "G\u0327",
          Ḧ: "H\u0308",
          Ȟ: "H\u030C",
          Ĥ: "H\u0302",
          Ḣ: "H\u0307",
          Ḩ: "H\u0327",
          Í: "I\u0301",
          Ì: "I\u0300",
          Ï: "I\u0308",
          Ḯ: "I\u0308\u0301",
          Ĩ: "I\u0303",
          Ī: "I\u0304",
          Ĭ: "I\u0306",
          Ǐ: "I\u030C",
          Î: "I\u0302",
          İ: "I\u0307",
          Ĵ: "J\u0302",
          Ḱ: "K\u0301",
          Ǩ: "K\u030C",
          Ķ: "K\u0327",
          Ĺ: "L\u0301",
          Ľ: "L\u030C",
          Ļ: "L\u0327",
          Ḿ: "M\u0301",
          Ṁ: "M\u0307",
          Ń: "N\u0301",
          Ǹ: "N\u0300",
          Ñ: "N\u0303",
          Ň: "N\u030C",
          Ṅ: "N\u0307",
          Ņ: "N\u0327",
          Ó: "O\u0301",
          Ò: "O\u0300",
          Ö: "O\u0308",
          Ȫ: "O\u0308\u0304",
          Õ: "O\u0303",
          Ṍ: "O\u0303\u0301",
          Ṏ: "O\u0303\u0308",
          Ȭ: "O\u0303\u0304",
          Ō: "O\u0304",
          Ṓ: "O\u0304\u0301",
          Ṑ: "O\u0304\u0300",
          Ŏ: "O\u0306",
          Ǒ: "O\u030C",
          Ô: "O\u0302",
          Ố: "O\u0302\u0301",
          Ồ: "O\u0302\u0300",
          Ỗ: "O\u0302\u0303",
          Ȯ: "O\u0307",
          Ȱ: "O\u0307\u0304",
          Ő: "O\u030B",
          Ṕ: "P\u0301",
          Ṗ: "P\u0307",
          Ŕ: "R\u0301",
          Ř: "R\u030C",
          Ṙ: "R\u0307",
          Ŗ: "R\u0327",
          Ś: "S\u0301",
          Ṥ: "S\u0301\u0307",
          Š: "S\u030C",
          Ṧ: "S\u030C\u0307",
          Ŝ: "S\u0302",
          Ṡ: "S\u0307",
          Ş: "S\u0327",
          Ť: "T\u030C",
          Ṫ: "T\u0307",
          Ţ: "T\u0327",
          Ú: "U\u0301",
          Ù: "U\u0300",
          Ü: "U\u0308",
          Ǘ: "U\u0308\u0301",
          Ǜ: "U\u0308\u0300",
          Ǖ: "U\u0308\u0304",
          Ǚ: "U\u0308\u030C",
          Ũ: "U\u0303",
          Ṹ: "U\u0303\u0301",
          Ū: "U\u0304",
          Ṻ: "U\u0304\u0308",
          Ŭ: "U\u0306",
          Ǔ: "U\u030C",
          Û: "U\u0302",
          Ů: "U\u030A",
          Ű: "U\u030B",
          Ṽ: "V\u0303",
          Ẃ: "W\u0301",
          Ẁ: "W\u0300",
          Ẅ: "W\u0308",
          Ŵ: "W\u0302",
          Ẇ: "W\u0307",
          Ẍ: "X\u0308",
          Ẋ: "X\u0307",
          Ý: "Y\u0301",
          Ỳ: "Y\u0300",
          Ÿ: "Y\u0308",
          Ỹ: "Y\u0303",
          Ȳ: "Y\u0304",
          Ŷ: "Y\u0302",
          Ẏ: "Y\u0307",
          Ź: "Z\u0301",
          Ž: "Z\u030C",
          Ẑ: "Z\u0302",
          Ż: "Z\u0307",
          ά: "\u03B1\u0301",
          ὰ: "\u03B1\u0300",
          ᾱ: "\u03B1\u0304",
          ᾰ: "\u03B1\u0306",
          έ: "\u03B5\u0301",
          ὲ: "\u03B5\u0300",
          ή: "\u03B7\u0301",
          ὴ: "\u03B7\u0300",
          ί: "\u03B9\u0301",
          ὶ: "\u03B9\u0300",
          ϊ: "\u03B9\u0308",
          ΐ: "\u03B9\u0308\u0301",
          ῒ: "\u03B9\u0308\u0300",
          ῑ: "\u03B9\u0304",
          ῐ: "\u03B9\u0306",
          ό: "\u03BF\u0301",
          ὸ: "\u03BF\u0300",
          ύ: "\u03C5\u0301",
          ὺ: "\u03C5\u0300",
          ϋ: "\u03C5\u0308",
          ΰ: "\u03C5\u0308\u0301",
          ῢ: "\u03C5\u0308\u0300",
          ῡ: "\u03C5\u0304",
          ῠ: "\u03C5\u0306",
          ώ: "\u03C9\u0301",
          ὼ: "\u03C9\u0300",
          Ύ: "\u03A5\u0301",
          Ὺ: "\u03A5\u0300",
          Ϋ: "\u03A5\u0308",
          Ῡ: "\u03A5\u0304",
          Ῠ: "\u03A5\u0306",
          Ώ: "\u03A9\u0301",
          Ὼ: "\u03A9\u0300"
        };