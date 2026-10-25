Nr("\\nleqq", "\\html@mathml{\\@nleqq}{\u2270}"), Nr("\\nleqslant", "\\html@mathml{\\@nleqslant}{\u2270}"), Nr("\\nshortmid", "\\html@mathml{\\@nshortmid}{\u2224}"), Nr("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{\u2226}"), Nr("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{\u2288}"), Nr("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{\u2289}"), Nr("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{\u228A}"), Nr("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{\u2ACB}"), Nr("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{\u228B}"), Nr("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{\u2ACC}"), Nr("\\imath", "\\html@mathml{\\@imath}{\u0131}"), Nr("\\jmath", "\\html@mathml{\\@jmath}{\u0237}"), Nr("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}"), Nr("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}"), Nr("\u27E6", "\\llbracket"), Nr("\u27E7", "\\rrbracket"), Nr("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}"), Nr("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}"), Nr("\u2983", "\\lBrace"), Nr("\u2984", "\\rBrace"), Nr("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}"), Nr("\u29B5", "\\minuso"), Nr("\\darr", "\\downarrow"), Nr("\\dArr", "\\Downarrow"), Nr("\\Darr", "\\Downarrow"), Nr("\\lang", "\\langle"), Nr("\\rang", "\\rangle"), Nr("\\uarr", "\\uparrow"), Nr("\\uArr", "\\Uparrow"), Nr("\\Uarr", "\\Uparrow"), Nr("\\N", "\\mathbb{N}"), Nr("\\R", "\\mathbb{R}"), Nr("\\Z", "\\mathbb{Z}"), Nr("\\alef", "\\aleph"), Nr("\\alefsym", "\\aleph"), Nr("\\Alpha", "\\mathrm{A}"), Nr("\\Beta", "\\mathrm{B}"), Nr("\\bull", "\\bullet"), Nr("\\Chi", "\\mathrm{X}"), Nr("\\clubs", "\\clubsuit"), Nr("\\cnums", "\\mathbb{C}"), Nr("\\Complex", "\\mathbb{C}"), Nr("\\Dagger", "\\ddagger"), Nr("\\diamonds", "\\diamondsuit"), Nr("\\empty", "\\emptyset"), Nr("\\Epsilon", "\\mathrm{E}"), Nr("\\Eta", "\\mathrm{H}"), Nr("\\exist", "\\exists"), Nr("\\harr", "\\leftrightarrow"), Nr("\\hArr", "\\Leftrightarrow"), Nr("\\Harr", "\\Leftrightarrow"), Nr("\\hearts", "\\heartsuit"), Nr("\\image", "\\Im"), Nr("\\infin", "\\infty"), Nr("\\Iota", "\\mathrm{I}"), Nr("\\isin", "\\in"), Nr("\\Kappa", "\\mathrm{K}"), Nr("\\larr", "\\leftarrow"), Nr("\\lArr", "\\Leftarrow"), Nr("\\Larr", "\\Leftarrow"), Nr("\\lrarr", "\\leftrightarrow"), Nr("\\lrArr", "\\Leftrightarrow"), Nr("\\Lrarr", "\\Leftrightarrow"), Nr("\\Mu", "\\mathrm{M}"), Nr("\\natnums", "\\mathbb{N}"), Nr("\\Nu", "\\mathrm{N}"), Nr("\\Omicron", "\\mathrm{O}"), Nr("\\plusmn", "\\pm"), Nr("\\rarr", "\\rightarrow"), Nr("\\rArr", "\\Rightarrow"), Nr("\\Rarr", "\\Rightarrow"), Nr("\\real", "\\Re"), Nr("\\reals", "\\mathbb{R}"), Nr("\\Reals", "\\mathbb{R}"), Nr("\\Rho", "\\mathrm{P}"), Nr("\\sdot", "\\cdot"), Nr("\\sect", "\\S"), Nr("\\spades", "\\spadesuit"), Nr("\\sub", "\\subset"), Nr("\\sube", "\\subseteq"), Nr("\\supe", "\\supseteq"), Nr("\\Tau", "\\mathrm{T}"), Nr("\\thetasym", "\\vartheta"), Nr("\\weierp", "\\wp"), Nr("\\Zeta", "\\mathrm{Z}"), Nr("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}"), Nr("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}"), Nr("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits"), Nr("\\bra", "\\mathinner{\\langle{#1}|}"), Nr("\\ket", "\\mathinner{|{#1}\\rangle}"), Nr("\\braket", "\\mathinner{\\langle{#1}\\rangle}"), Nr("\\Bra", "\\left\\langle#1\\right|"), Nr("\\Ket", "\\left|#1\\right\\rangle"), Kya = t => e => {
        var n = e.consumeArg().tokens,
          i = e.consumeArg().tokens,
          r = e.consumeArg().tokens,
          s = e.consumeArg().tokens,
          o = e.macros.get("|"),
          a = e.macros.get("\\|");
        e.macros.beginGroup();
        var l = d => h => {
          t && (h.macros.set("|", o), r.length && h.macros.set("\\|", a));
          var p = d;
          if (!d && r.length) {
            var f = h.future();
            f.text === "|" && (h.popToken(), p = !0);
          }
          return {
            tokens: p ? r : i,
            numArgs: 0
          };
        };
        e.macros.set("|", l(!1)), r.length && e.macros.set("\\|", l(!0));
        var c = e.consumeArg().tokens,
          u = e.expandTokens([...s, ...c, ...n]);
        return e.macros.endGroup(), {
          tokens: u.reverse(),
          numArgs: 0
        };
      }, Nr("\\bra@ket", Kya(!1)), Nr("\\bra@set", Kya(!0)), Nr("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}"), Nr("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}"), Nr("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}"), Nr("\\angln", "{\\angl n}"), Nr("\\blue", "\\textcolor{##6495ed}{#1}"), Nr("\\orange", "\\textcolor{##ffa500}{#1}"), Nr("\\pink", "\\textcolor{##ff00af}{#1}"), Nr("\\red", "\\textcolor{##df0030}{#1}"), Nr("\\green", "\\textcolor{##28ae7b}{#1}"), Nr("\\gray", "\\textcolor{gray}{#1}"), Nr("\\purple", "\\textcolor{##9d38bd}{#1}"), Nr("\\blueA", "\\textcolor{##ccfaff}{#1}"), Nr("\\blueB", "\\textcolor{##80f6ff}{#1}"), Nr("\\blueC", "\\textcolor{##63d9ea}{#1}"), Nr("\\blueD", "\\textcolor{##11accd}{#1}"), Nr("\\blueE", "\\textcolor{##0c7f99}{#1}"), Nr("\\tealA", "\\textcolor{##94fff5}{#1}"), Nr("\\tealB", "\\textcolor{##26edd5}{#1}"), Nr("\\tealC", "\\textcolor{##01d1c1}{#1}"), Nr("\\tealD", "\\textcolor{##01a995}{#1}"), Nr("\\tealE", "\\textcolor{##208170}{#1}"), Nr("\\greenA", "\\textcolor{##b6ffb0}{#1}"), Nr("\\greenB", "\\textcolor{##8af281}{#1}"), Nr("\\greenC", "\\textcolor{##74cf70}{#1}"), Nr("\\greenD", "\\textcolor{##1fab54}{#1}"), Nr("\\greenE", "\\textcolor{##0d923f}{#1}"), Nr("\\goldA", "\\textcolor{##ffd0a9}{#1}"), Nr("\\goldB", "\\textcolor{##ffbb71}{#1}"), Nr("\\goldC", "\\textcolor{##ff9c39}{#1}"), Nr("\\goldD", "\\textcolor{##e07d10}{#1}"), Nr("\\goldE", "\\textcolor{##a75a05}{#1}"), Nr("\\redA", "\\textcolor{##fca9a9}{#1}"), Nr("\\redB", "\\textcolor{##ff8482}{#1}"), Nr("\\redC", "\\textcolor{##f9685d}{#1}"), Nr("\\redD", "\\textcolor{##e84d39}{#1}"), Nr("\\redE", "\\textcolor{##bc2612}{#1}"), Nr("\\maroonA", "\\textcolor{##ffbde0}{#1}"), Nr("\\maroonB", "\\textcolor{##ff92c6}{#1}"), Nr("\\maroonC", "\\textcolor{##ed5fa6}{#1}"), Nr("\\maroonD", "\\textcolor{##ca337c}{#1}"), Nr("\\maroonE", "\\textcolor{##9e034e}{#1}"), Nr("\\purpleA", "\\textcolor{##ddd7ff}{#1}"), Nr("\\purpleB", "\\textcolor{##c6b9fc}{#1}"), Nr("\\purpleC", "\\textcolor{##aa87ff}{#1}"), Nr("\\purpleD", "\\textcolor{##7854ab}{#1}"), Nr("\\purpleE", "\\textcolor{##543b78}{#1}"), Nr("\\mintA", "\\textcolor{##f5f9e8}{#1}"), Nr("\\mintB", "\\textcolor{##edf2df}{#1}"), Nr("\\mintC", "\\textcolor{##e0e5cc}{#1}"), Nr("\\grayA", "\\textcolor{##f6f7f7}{#1}"), Nr("\\grayB", "\\textcolor{##f0f1f2}{#1}"), Nr("\\grayC", "\\textcolor{##e3e5e6}{#1}"), Nr("\\grayD", "\\textcolor{##d6d8da}{#1}"), Nr("\\grayE", "\\textcolor{##babec2}{#1}"), Nr("\\grayF", "\\textcolor{##888d93}{#1}"), Nr("\\grayG", "\\textcolor{##626569}{#1}"), Nr("\\grayH", "\\textcolor{##3b3e40}{#1}"), Nr("\\grayI", "\\textcolor{##21242c}{#1}"), Nr("\\kaBlue", "\\textcolor{##314453}{#1}"), Nr("\\kaGreen", "\\textcolor{##71B307}{#1}"), Yya = {
        "^": !0,
        _: !0,
        "\\limits": !0,
        "\\nolimits": !0
      }, $zh = class {
        constructor(t, e, n) {
          this.settings = e, this.expansionCount = 0, this.feed(t), this.macros = new Bzh(Uzh, e.macros), this.mode = n, this.stack = [];
        }
        feed(t) {
          this.lexer = new Gya(t, this.settings);
        }
        switchMode(t) {
          this.mode = t;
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
        pushToken(t) {
          this.stack.push(t);
        }
        pushTokens(t) {
          this.stack.push(...t);
        }
        scanArgument(t) {
          var e, n, i;
          if (t) {
            if (this.consumeSpaces(), this.future().text !== "[") return null;
            e = this.popToken(), {
              tokens: i,
              end: n
            } = this.consumeArg(["]"]);
          } else ({
            tokens: i,
            start: e,
            end: n
          } = this.consumeArg());
          return this.pushToken(new c2e("EOF", n.loc)), this.pushTokens(i), new c2e("", Q0e.range(e, n));
        }
        consumeSpaces() {
          for (;;) {
            var t = this.future();
            if (t.text === " ") this.stack.pop();else break;
          }
        }
        consumeArg(t) {
          var e = [],
            n = t && t.length > 0;
          n || this.consumeSpaces();
          var i = this.future(),
            r,
            s = 0,
            o = 0;
          do {
            if (r = this.popToken(), e.push(r), r.text === "{") ++s;else if (r.text === "}") {
              if (--s, s === -1) throw new Lm("Extra }", r);
            } else if (r.text === "EOF") throw new Lm("Unexpected end of input in a macro argument, expected '" + (t && n ? t[o] : "}") + "'", r);
            if (t && n) if ((s === 0 || s === 1 && t[o] === "{") && r.text === t[o]) {
              if (++o, o === t.length) {
                e.splice(-o, o);
                break;
              }
            } else o = 0;
          } while (s !== 0 || n);
          return i.text === "{" && e[e.length - 1].text === "}" && (e.pop(), e.shift()), e.reverse(), {
            tokens: e,
            start: i,
            end: r
          };
        }
        consumeArgs(t, e) {
          if (e) {
            if (e.length !== t + 1) throw new Lm("The length of delimiters doesn't match the number of args!");
            for (var n = e[0], i = 0; i < n.length; i++) {
              var r = this.popToken();
              if (n[i] !== r.text) throw new Lm("Use of the macro doesn't match its definition", r);
            }
          }
          for (var s = [], o = 0; o < t; o++) s.push(this.consumeArg(e && e[o + 1]).tokens);
          return s;
        }
        countExpansion(t) {
          if (this.expansionCount += t, this.expansionCount > this.settings.maxExpand) throw new Lm("Too many expansions: infinite loop or need to increase maxExpand setting");
        }
        expandOnce(t) {
          var e = this.popToken(),
            n = e.text,
            i = e.noexpand ? null : this._getExpansion(n);
          if (i == null || t && i.unexpandable) {
            if (t && i == null && n[0] === "\\" && !this.isDefined(n)) throw new Lm("Undefined control sequence: " + n);
            return this.pushToken(e), !1;
          }
          this.countExpansion(1);
          var r = i.tokens,
            s = this.consumeArgs(i.numArgs, i.delimiters);
          if (i.numArgs) {
            r = r.slice();
            for (var o = r.length - 1; o >= 0; --o) {
              var a = r[o];
              if (a.text === "#") {
                if (o === 0) throw new Lm("Incomplete placeholder at end of macro body", a);
                if (a = r[--o], a.text === "#") r.splice(o + 1, 1);else if (/^[1-9]$/.test(a.text)) r.splice(o, 2, ...s[+a.text - 1]);else throw new Lm("Not a valid argument number", a);
              }
            }
          }
          return this.pushTokens(r), r.length;
        }
        expandAfterFuture() {
          return this.expandOnce(), this.future();
        }
        expandNextToken() {
          for (;;) if (this.expandOnce() === !1) {
            var t = this.stack.pop();
            return t.treatAsRelax && (t.text = "\\relax"), t;
          }
        }
        expandMacro(t) {
          return this.macros.has(t) ? this.expandTokens([new c2e(t)]) : void 0;
        }
        expandTokens(t) {
          var e = [],
            n = this.stack.length;
          for (this.pushTokens(t); this.stack.length > n;) if (this.expandOnce(!0) === !1) {
            var i = this.stack.pop();
            i.treatAsRelax && (i.noexpand = !1, i.treatAsRelax = !1), e.push(i);
          }
          return this.countExpansion(e.length), e;
        }
        expandMacroAsText(t) {
          var e = this.expandMacro(t);
          return e && e.map(n => n.text).join("");
        }
        _getExpansion(t) {
          var e = this.macros.get(t);
          if (e == null) return e;
          if (t.length === 1) {
            var n = this.lexer.catcodes[t];
            if (n != null && n !== 13) return;
          }
          var i = typeof e == "function" ? e(this) : e;
          if (typeof i == "string") {
            var r = 0;
            if (i.includes("#")) for (var s = i.replace(/##/g, ""); s.includes("#" + (r + 1));) ++r;
            for (var o = new Gya(i, this.settings), a = [], l = o.lex(); l.text !== "EOF";) a.push(l), l = o.lex();
            a.reverse();
            var c = {
              tokens: a,
              numArgs: r
            };
            return c;
          }
          return i;
        }
        isDefined(t) {
          return this.macros.has(t) || krt.hasOwnProperty(t) || A4.math.hasOwnProperty(t) || A4.text.hasOwnProperty(t) || Yya.hasOwnProperty(t);
        }
        isExpandable(t) {
          var e = this.macros.get(t);
          return e != null ? typeof e == "string" || typeof e == "function" || !e.unexpandable : krt.hasOwnProperty(t) && !krt[t].primitive;
        }
      }, Xya = /^[\u208A\u208B\u208C\u208D\u208E\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089\u2090\u2091\u2095\u1D62\u2C7C\u2096\u2097\u2098\u2099\u2092\u209A\u1D63\u209B\u209C\u1D64\u1D65\u2093\u1D66\u1D67\u1D68\u1D69\u1D6A]/, Qfi = Object.freeze({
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
      }), X4r = {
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
      }, Qya = {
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
      }