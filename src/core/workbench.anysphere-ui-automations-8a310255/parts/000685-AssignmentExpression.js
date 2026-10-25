Rje = {
        ")": !0,
        "]": !0,
        "\\rbrack": !0,
        "\\}": !0,
        "\\rbrace": !0,
        "\\rangle": !0,
        "\\rceil": !0,
        "\\rfloor": !0,
        "\\rgroup": !0,
        "\\rmoustache": !0,
        "\\right": !0,
        "\\bigr": !0,
        "\\biggr": !0,
        "\\Bigr": !0,
        "\\Biggr": !0,
        $: !0,
        ";": !0,
        ".": !0,
        ",": !0
      }, gt("\\dotso", function (r) {
        var e = r.future().text;
        return e in Rje ? "\\ldots\\," : "\\ldots";
      }), gt("\\dotsc", function (r) {
        var e = r.future().text;
        return e in Rje && e !== "," ? "\\ldots\\," : "\\ldots";
      }), gt("\\cdots", function (r) {
        var e = r.future().text;
        return e in Rje ? "\\@cdots\\," : "\\@cdots";
      }), gt("\\dotsb", "\\cdots"), gt("\\dotsm", "\\cdots"), gt("\\dotsi", "\\!\\cdots"), gt("\\dotsx", "\\ldots\\,"), gt("\\DOTSI", "\\relax"), gt("\\DOTSB", "\\relax"), gt("\\DOTSX", "\\relax"), gt("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"), gt("\\,", "\\tmspace+{3mu}{.1667em}"), gt("\\thinspace", "\\,"), gt("\\>", "\\mskip{4mu}"), gt("\\:", "\\tmspace+{4mu}{.2222em}"), gt("\\medspace", "\\:"), gt("\\;", "\\tmspace+{5mu}{.2777em}"), gt("\\thickspace", "\\;"), gt("\\!", "\\tmspace-{3mu}{.1667em}"), gt("\\negthinspace", "\\!"), gt("\\negmedspace", "\\tmspace-{4mu}{.2222em}"), gt("\\negthickspace", "\\tmspace-{5mu}{.277em}"), gt("\\enspace", "\\kern.5em "), gt("\\enskip", "\\hskip.5em\\relax"), gt("\\quad", "\\hskip1em\\relax"), gt("\\qquad", "\\hskip2em\\relax"), gt("\\tag", "\\@ifstar\\tag@literal\\tag@paren"), gt("\\tag@paren", "\\tag@literal{({#1})}"), gt("\\tag@literal", r => {
        if (r.macros.get("\\df@tag")) throw new Fi("Multiple \\tag");
        return "\\gdef\\df@tag{\\text{#1}}";
      }), gt("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"), gt("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"), gt("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}"), gt("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"), gt("\\newline", "\\\\\\relax"), gt("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}"), wqt = Wi(PC["Main-Regular"][84][1] - .7 * PC["Main-Regular"][65][1]), gt("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + wqt + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}"), gt("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + wqt + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}"), gt("\\hspace", "\\@ifstar\\@hspacer\\@hspace"), gt("\\@hspace", "\\hskip #1\\relax"), gt("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax"), gt("\\ordinarycolon", ":"), gt("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}"), gt("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'), gt("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'), gt("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'), gt("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'), gt("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'), gt("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'), gt("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'), gt("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'), gt("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'), gt("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'), gt("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'), gt("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'), gt("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'), gt("\u2237", "\\dblcolon"), gt("\u2239", "\\eqcolon"), gt("\u2254", "\\coloneqq"), gt("\u2255", "\\eqqcolon"), gt("\u2A74", "\\Coloneqq"), gt("\\ratio", "\\vcentcolon"), gt("\\coloncolon", "\\dblcolon"), gt("\\colonequals", "\\coloneqq"), gt("\\coloncolonequals", "\\Coloneqq"), gt("\\equalscolon", "\\eqqcolon"), gt("\\equalscoloncolon", "\\Eqqcolon"), gt("\\colonminus", "\\coloneq"), gt("\\coloncolonminus", "\\Coloneq"), gt("\\minuscolon", "\\eqcolon"), gt("\\minuscoloncolon", "\\Eqcolon"), gt("\\coloncolonapprox", "\\Colonapprox"), gt("\\coloncolonsim", "\\Colonsim"), gt("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), gt("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"), gt("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), gt("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"), gt("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}"), gt("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}"), gt("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}"), gt("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}"), gt("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}"), gt("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}"), gt("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}"), gt("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}"), gt("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}"), gt("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{\u2269}"), gt("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{\u2268}"), gt("\\ngeqq", "\\html@mathml{\\@ngeqq}{\u2271}"), gt("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{\u2271}"), gt("\\nleqq", "\\html@mathml{\\@nleqq}{\u2270}"), gt("\\nleqslant", "\\html@mathml{\\@nleqslant}{\u2270}"), gt("\\nshortmid", "\\html@mathml{\\@nshortmid}{\u2224}"), gt("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{\u2226}"), gt("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{\u2288}"), gt("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{\u2289}"), gt("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{\u228A}"), gt("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{\u2ACB}"), gt("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{\u228B}"), gt("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{\u2ACC}"), gt("\\imath", "\\html@mathml{\\@imath}{\u0131}"), gt("\\jmath", "\\html@mathml{\\@jmath}{\u0237}"), gt("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}"), gt("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}"), gt("\u27E6", "\\llbracket"), gt("\u27E7", "\\rrbracket"), gt("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}"), gt("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}"), gt("\u2983", "\\lBrace"), gt("\u2984", "\\rBrace"), gt("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}"), gt("\u29B5", "\\minuso"), gt("\\darr", "\\downarrow"), gt("\\dArr", "\\Downarrow"), gt("\\Darr", "\\Downarrow"), gt("\\lang", "\\langle"), gt("\\rang", "\\rangle"), gt("\\uarr", "\\uparrow"), gt("\\uArr", "\\Uparrow"), gt("\\Uarr", "\\Uparrow"), gt("\\N", "\\mathbb{N}"), gt("\\R", "\\mathbb{R}"), gt("\\Z", "\\mathbb{Z}"), gt("\\alef", "\\aleph"), gt("\\alefsym", "\\aleph"), gt("\\Alpha", "\\mathrm{A}"), gt("\\Beta", "\\mathrm{B}"), gt("\\bull", "\\bullet"), gt("\\Chi", "\\mathrm{X}"), gt("\\clubs", "\\clubsuit"), gt("\\cnums", "\\mathbb{C}"), gt("\\Complex", "\\mathbb{C}"), gt("\\Dagger", "\\ddagger"), gt("\\diamonds", "\\diamondsuit"), gt("\\empty", "\\emptyset"), gt("\\Epsilon", "\\mathrm{E}"), gt("\\Eta", "\\mathrm{H}"), gt("\\exist", "\\exists"), gt("\\harr", "\\leftrightarrow"), gt("\\hArr", "\\Leftrightarrow"), gt("\\Harr", "\\Leftrightarrow"), gt("\\hearts", "\\heartsuit"), gt("\\image", "\\Im"), gt("\\infin", "\\infty"), gt("\\Iota", "\\mathrm{I}"), gt("\\isin", "\\in"), gt("\\Kappa", "\\mathrm{K}"), gt("\\larr", "\\leftarrow"), gt("\\lArr", "\\Leftarrow"), gt("\\Larr", "\\Leftarrow"), gt("\\lrarr", "\\leftrightarrow"), gt("\\lrArr", "\\Leftrightarrow"), gt("\\Lrarr", "\\Leftrightarrow"), gt("\\Mu", "\\mathrm{M}"), gt("\\natnums", "\\mathbb{N}"), gt("\\Nu", "\\mathrm{N}"), gt("\\Omicron", "\\mathrm{O}"), gt("\\plusmn", "\\pm"), gt("\\rarr", "\\rightarrow"), gt("\\rArr", "\\Rightarrow"), gt("\\Rarr", "\\Rightarrow"), gt("\\real", "\\Re"), gt("\\reals", "\\mathbb{R}"), gt("\\Reals", "\\mathbb{R}"), gt("\\Rho", "\\mathrm{P}"), gt("\\sdot", "\\cdot"), gt("\\sect", "\\S"), gt("\\spades", "\\spadesuit"), gt("\\sub", "\\subset"), gt("\\sube", "\\subseteq"), gt("\\supe", "\\supseteq"), gt("\\Tau", "\\mathrm{T}"), gt("\\thetasym", "\\vartheta"), gt("\\weierp", "\\wp"), gt("\\Zeta", "\\mathrm{Z}"), gt("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}"), gt("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}"), gt("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits"), gt("\\bra", "\\mathinner{\\langle{#1}|}"), gt("\\ket", "\\mathinner{|{#1}\\rangle}"), gt("\\braket", "\\mathinner{\\langle{#1}\\rangle}"), gt("\\Bra", "\\left\\langle#1\\right|"), gt("\\Ket", "\\left|#1\\right\\rangle"), _qt = i(r => e => {
        var a = e.consumeArg().tokens,
          s = e.consumeArg().tokens,
          l = e.consumeArg().tokens,
          u = e.consumeArg().tokens,
          p = e.macros.get("|"),
          m = e.macros.get("\\|");
        e.macros.beginGroup();
        var b = i(k => x => {
          r && (x.macros.set("|", p), l.length && x.macros.set("\\|", m));
          var C = k;
          if (!k && l.length) {
            var E = x.future();
            E.text === "|" && (x.popToken(), C = !0);
          }
          return {
            tokens: C ? l : s,
            numArgs: 0
          };
        }, "midMacro");
        e.macros.set("|", b(!1)), l.length && e.macros.set("\\|", b(!0));
        var g = e.consumeArg().tokens,
          _ = e.expandTokens([...u, ...g, ...a]);
        return e.macros.endGroup(), {
          tokens: _.reverse(),
          numArgs: 0
        };
      }, "braketHelper"), gt("\\bra@ket", _qt(!1)), gt("\\bra@set", _qt(!0)), gt("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}"), gt("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}"), gt("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}"), gt("\\angln", "{\\angl n}"), gt("\\blue", "\\textcolor{##6495ed}{#1}"), gt("\\orange", "\\textcolor{##ffa500}{#1}"), gt("\\pink", "\\textcolor{##ff00af}{#1}"), gt("\\red", "\\textcolor{##df0030}{#1}"), gt("\\green", "\\textcolor{##28ae7b}{#1}"), gt("\\gray", "\\textcolor{gray}{#1}"), gt("\\purple", "\\textcolor{##9d38bd}{#1}"), gt("\\blueA", "\\textcolor{##ccfaff}{#1}"), gt("\\blueB", "\\textcolor{##80f6ff}{#1}"), gt("\\blueC", "\\textcolor{##63d9ea}{#1}"), gt("\\blueD", "\\textcolor{##11accd}{#1}"), gt("\\blueE", "\\textcolor{##0c7f99}{#1}"), gt("\\tealA", "\\textcolor{##94fff5}{#1}"), gt("\\tealB", "\\textcolor{##26edd5}{#1}"), gt("\\tealC", "\\textcolor{##01d1c1}{#1}"), gt("\\tealD", "\\textcolor{##01a995}{#1}"), gt("\\tealE", "\\textcolor{##208170}{#1}"), gt("\\greenA", "\\textcolor{##b6ffb0}{#1}"), gt("\\greenB", "\\textcolor{##8af281}{#1}"), gt("\\greenC", "\\textcolor{##74cf70}{#1}"), gt("\\greenD", "\\textcolor{##1fab54}{#1}"), gt("\\greenE", "\\textcolor{##0d923f}{#1}"), gt("\\goldA", "\\textcolor{##ffd0a9}{#1}"), gt("\\goldB", "\\textcolor{##ffbb71}{#1}"), gt("\\goldC", "\\textcolor{##ff9c39}{#1}"), gt("\\goldD", "\\textcolor{##e07d10}{#1}"), gt("\\goldE", "\\textcolor{##a75a05}{#1}"), gt("\\redA", "\\textcolor{##fca9a9}{#1}"), gt("\\redB", "\\textcolor{##ff8482}{#1}"), gt("\\redC", "\\textcolor{##f9685d}{#1}"), gt("\\redD", "\\textcolor{##e84d39}{#1}"), gt("\\redE", "\\textcolor{##bc2612}{#1}"), gt("\\maroonA", "\\textcolor{##ffbde0}{#1}"), gt("\\maroonB", "\\textcolor{##ff92c6}{#1}"), gt("\\maroonC", "\\textcolor{##ed5fa6}{#1}"), gt("\\maroonD", "\\textcolor{##ca337c}{#1}"), gt("\\maroonE", "\\textcolor{##9e034e}{#1}"), gt("\\purpleA", "\\textcolor{##ddd7ff}{#1}"), gt("\\purpleB", "\\textcolor{##c6b9fc}{#1}"), gt("\\purpleC", "\\textcolor{##aa87ff}{#1}"), gt("\\purpleD", "\\textcolor{##7854ab}{#1}"), gt("\\purpleE", "\\textcolor{##543b78}{#1}"), gt("\\mintA", "\\textcolor{##f5f9e8}{#1}"), gt("\\mintB", "\\textcolor{##edf2df}{#1}"), gt("\\mintC", "\\textcolor{##e0e5cc}{#1}"), gt("\\grayA", "\\textcolor{##f6f7f7}{#1}"), gt("\\grayB", "\\textcolor{##f0f1f2}{#1}"), gt("\\grayC", "\\textcolor{##e3e5e6}{#1}"), gt("\\grayD", "\\textcolor{##d6d8da}{#1}"), gt("\\grayE", "\\textcolor{##babec2}{#1}"), gt("\\grayF", "\\textcolor{##888d93}{#1}"), gt("\\grayG", "\\textcolor{##626569}{#1}"), gt("\\grayH", "\\textcolor{##3b3e40}{#1}"), gt("\\grayI", "\\textcolor{##21242c}{#1}"), gt("\\kaBlue", "\\textcolor{##314453}{#1}"), gt("\\kaGreen", "\\textcolor{##71B307}{#1}"), vqt = {
        "^": !0,
        _: !0,
        "\\limits": !0,
        "\\nolimits": !0
      }, kqt = class {
        constructor(e, a, s) {
          this.settings = a, this.expansionCount = 0, this.feed(e), this.macros = new T9r($9r, a.macros), this.mode = s, this.stack = [];
        }
        feed(e) {
          this.lexer = new hqt(e, this.settings);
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
          var a, s, l;
          if (e) {
            if (this.consumeSpaces(), this.future().text !== "[") return null;
            a = this.popToken(), {
              tokens: l,
              end: s
            } = this.consumeArg(["]"]);
          } else ({
            tokens: l,
            start: a,
            end: s
          } = this.consumeArg());
          return this.pushToken(new J4("EOF", s.loc)), this.pushTokens(l), new J4("", w3.range(a, s));
        }
        consumeSpaces() {
          for (;;) {
            var e = this.future();
            if (e.text === " ") this.stack.pop();else break;
          }
        }
        consumeArg(e) {
          var a = [],
            s = e && e.length > 0;
          s || this.consumeSpaces();
          var l = this.future(),
            u,
            p = 0,
            m = 0;
          do {
            if (u = this.popToken(), a.push(u), u.text === "{") ++p;else if (u.text === "}") {
              if (--p, p === -1) throw new Fi("Extra }", u);
            } else if (u.text === "EOF") throw new Fi("Unexpected end of input in a macro argument, expected '" + (e && s ? e[m] : "}") + "'", u);
            if (e && s) if ((p === 0 || p === 1 && e[m] === "{") && u.text === e[m]) {
              if (++m, m === e.length) {
                a.splice(-m, m);
                break;
              }
            } else m = 0;
          } while (p !== 0 || s);
          return l.text === "{" && a[a.length - 1].text === "}" && (a.pop(), a.shift()), a.reverse(), {
            tokens: a,
            start: l,
            end: u
          };
        }
        consumeArgs(e, a) {
          if (a) {
            if (a.length !== e + 1) throw new Fi("The length of delimiters doesn't match the number of args!");
            for (var s = a[0], l = 0; l < s.length; l++) {
              var u = this.popToken();
              if (s[l] !== u.text) throw new Fi("Use of the macro doesn't match its definition", u);
            }
          }
          for (var p = [], m = 0; m < e; m++) p.push(this.consumeArg(a && a[m + 1]).tokens);
          return p;
        }
        countExpansion(e) {
          if (this.expansionCount += e, this.expansionCount > this.settings.maxExpand) throw new Fi("Too many expansions: infinite loop or need to increase maxExpand setting");
        }
        expandOnce(e) {
          var a = this.popToken(),
            s = a.text,
            l = a.noexpand ? null : this._getExpansion(s);
          if (l == null || e && l.unexpandable) {
            if (e && l == null && s[0] === "\\" && !this.isDefined(s)) throw new Fi("Undefined control sequence: " + s);
            return this.pushToken(a), !1;
          }
          this.countExpansion(1);
          var u = l.tokens,
            p = this.consumeArgs(l.numArgs, l.delimiters);
          if (l.numArgs) {
            u = u.slice();
            for (var m = u.length - 1; m >= 0; --m) {
              var b = u[m];
              if (b.text === "#") {
                if (m === 0) throw new Fi("Incomplete placeholder at end of macro body", b);
                if (b = u[--m], b.text === "#") u.splice(m + 1, 1);else if (/^[1-9]$/.test(b.text)) u.splice(m, 2, ...p[+b.text - 1]);else throw new Fi("Not a valid argument number", b);
              }
            }
          }
          return this.pushTokens(u), u.length;
        }
        expandAfterFuture() {
          return this.expandOnce(), this.future();
        }
        expandNextToken() {
          for (;;) if (this.expandOnce() === !1) {
            var e = this.stack.pop();
            return e.treatAsRelax && (e.text = "\\relax"), e;
          }
        }
        expandMacro(e) {
          return this.macros.has(e) ? this.expandTokens([new J4(e)]) : void 0;
        }
        expandTokens(e) {
          var a = [],
            s = this.stack.length;
          for (this.pushTokens(e); this.stack.length > s;) if (this.expandOnce(!0) === !1) {
            var l = this.stack.pop();
            l.treatAsRelax && (l.noexpand = !1, l.treatAsRelax = !1), a.push(l);
          }
          return this.countExpansion(a.length), a;
        }
        expandMacroAsText(e) {
          var a = this.expandMacro(e);
          return a && a.map(s => s.text).join("");
        }
        _getExpansion(e) {
          var a = this.macros.get(e);
          if (a == null) return a;
          if (e.length === 1) {
            var s = this.lexer.catcodes[e];
            if (s != null && s !== 13) return;
          }
          var l = typeof a == "function" ? a(this) : a;
          if (typeof l == "string") {
            var u = 0;
            if (l.includes("#")) for (var p = l.replace(/##/g, ""); p.includes("#" + (u + 1));) ++u;
            for (var m = new hqt(l, this.settings), b = [], g = m.lex(); g.text !== "EOF";) b.push(g), g = m.lex();
            b.reverse();
            var _ = {
              tokens: b,
              numArgs: u
            };
            return _;
          }
          return l;
        }
        isDefined(e) {
          return this.macros.has(e) || w$.hasOwnProperty(e) || mm.math.hasOwnProperty(e) || mm.text.hasOwnProperty(e) || vqt.hasOwnProperty(e);
        }
        isExpandable(e) {
          var a = this.macros.get(e);
          return a != null ? typeof a == "string" || typeof a == "function" || !a.unexpandable : w$.hasOwnProperty(e) && !w$[e].primitive;
        }
      }, i(kqt, "MacroExpander"), N9r = kqt, xqt = /^[\u208A\u208B\u208C\u208D\u208E\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089\u2090\u2091\u2095\u1D62\u2C7C\u2096\u2097\u2098\u2099\u2092\u209A\u1D63\u209B\u209C\u1D64\u1D65\u2093\u1D66\u1D67\u1D68\u1D69\u1D6A]/, Fge = Object.freeze({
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
      }), Mje = {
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
      }, Cqt = {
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