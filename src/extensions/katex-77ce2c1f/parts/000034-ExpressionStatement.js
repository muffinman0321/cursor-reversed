B({
        type: "styling",
        names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t, e) {
          let {
              breakOnTokenText: r,
              funcName: n,
              parser: s
            } = t,
            o = s.parseExpression(!0, r),
            a = n.slice(1, n.length - 5);
          return {
            type: "styling",
            mode: s.mode,
            style: a,
            body: o
          };
        },
        htmlBuilder(t, e) {
          let r = jr[t.style],
            n = e.havingStyle(r).withFont("");
          return Wr(t.body, n, e);
        },
        mathmlBuilder(t, e) {
          let r = jr[t.style],
            n = e.havingStyle(r),
            s = T0(t.body, n),
            o = new z("mstyle", s),
            u = {
              display: ["0", "true"],
              text: ["0", "false"],
              script: ["1", "false"],
              scriptscript: ["2", "false"]
            }[t.style];
          return o.setAttribute("scriptlevel", u[0]), o.setAttribute("displaystyle", u[1]), o;
        }
      });
      let L1 = function (t, e) {
        let r = t.base;
        return r ? r.type === "op" ? r.limits && (e.style.size === H.DISPLAY.size || r.alwaysHandleSupSub) ? he : null : r.type === "operatorname" ? r.alwaysHandleSupSub && (e.style.size === H.DISPLAY.size || r.limits) ? Ur : null : r.type === "accent" ? t0(r.base) ? gt : null : r.type === "horizBrace" && !t.sub === r.isOver ? _r : null : null;
      };
      re({
        type: "supsub",
        htmlBuilder(t, e) {
          let r = L1(t, e);
          if (r) return r(t, e);
          let {
              base: n,
              sup: s,
              sub: o
            } = t,
            a = W(n, e),
            u,
            m,
            p = e.fontMetrics(),
            b = 0,
            y = 0,
            x = n && t0(n);
          if (s) {
            let X = e.havingStyle(e.style.sup());
            u = W(s, X, e), x || (b = a.height - X.fontMetrics().supDrop * X.sizeMultiplier / e.sizeMultiplier);
          }
          if (o) {
            let X = e.havingStyle(e.style.sub());
            m = W(o, X, e), x || (y = a.depth + X.fontMetrics().subDrop * X.sizeMultiplier / e.sizeMultiplier);
          }
          let v;
          e.style === H.DISPLAY ? v = p.sup1 : e.style.cramped ? v = p.sup3 : v = p.sup2;
          let T = e.sizeMultiplier,
            q = A(.5 / p.ptPerEm / T),
            P = null;
          if (m) {
            let X = t.base && t.base.type === "op" && t.base.name && (t.base.name === "\\oiint" || t.base.name === "\\oiiint");
            (a instanceof z0 || X) && (P = A(-a.italic));
          }
          let O;
          if (u && m) {
            b = Math.max(b, v, u.depth + .25 * p.xHeight), y = Math.max(y, p.sub2);
            let h0 = 4 * p.defaultRuleThickness;
            if (b - u.depth - (m.height - y) < h0) {
              y = h0 - (b - u.depth) + m.height;
              let b0 = .8 * p.xHeight - (b - u.depth);
              b0 > 0 && (b += b0, y -= b0);
            }
            let g0 = [{
              type: "elem",
              elem: m,
              shift: y,
              marginRight: q,
              marginLeft: P
            }, {
              type: "elem",
              elem: u,
              shift: -b,
              marginRight: q
            }];
            O = U({
              positionType: "individualShift",
              children: g0
            }, e);
          } else if (m) y = Math.max(y, p.sub1, m.height - .8 * p.xHeight), O = U({
            positionType: "shift",
            positionData: y,
            children: [{
              type: "elem",
              elem: m,
              marginLeft: P,
              marginRight: q
            }]
          }, e);else if (u) b = Math.max(b, v, u.depth + .25 * p.xHeight), O = U({
            positionType: "shift",
            positionData: -b,
            children: [{
              type: "elem",
              elem: u,
              marginRight: q
            }]
          }, e);else throw new Error("supsub must have either sup or sub.");
          let $ = ht(a, "right") || "mord";
          return M([$], [a, M(["msupsub"], [O])], e);
        },
        mathmlBuilder(t, e) {
          let r = !1,
            n,
            s;
          t.base && t.base.type === "horizBrace" && (s = !!t.sup, s === t.base.isOver && (r = !0, n = t.base.isOver)), t.base && (t.base.type === "op" || t.base.type === "operatorname") && (t.base.parentIsSupSub = !0);
          let o = [Z(t.base, e)];
          t.sub && o.push(Z(t.sub, e)), t.sup && o.push(Z(t.sup, e));
          let a;
          if (r) a = n ? "mover" : "munder";else if (t.sub) {
            if (t.sup) {
              let u = t.base;
              u && u.type === "op" && u.limits && e.style === H.DISPLAY || u && u.type === "operatorname" && u.alwaysHandleSupSub && (e.style === H.DISPLAY || u.limits) ? a = "munderover" : a = "msubsup";
            } else {
              let u = t.base;
              u && u.type === "op" && u.limits && (e.style === H.DISPLAY || u.alwaysHandleSupSub) || u && u.type === "operatorname" && u.alwaysHandleSupSub && (u.limits || e.style === H.DISPLAY) ? a = "munder" : a = "msub";
            }
          } else {
            let u = t.base;
            u && u.type === "op" && u.limits && (e.style === H.DISPLAY || u.alwaysHandleSupSub) || u && u.type === "operatorname" && u.alwaysHandleSupSub && (u.limits || e.style === H.DISPLAY) ? a = "mover" : a = "msup";
          }
          return new z(a, o);
        }
      }), re({
        type: "atom",
        htmlBuilder(t, e) {
          return it(t.text, t.mode, e, ["m" + t.family]);
        },
        mathmlBuilder(t, e) {
          let r = new z("mo", [q0(t.text, t.mode)]);
          if (t.family === "bin") {
            let n = ft(t, e);
            n === "bold-italic" && r.setAttribute("mathvariant", n);
          } else t.family === "punct" ? r.setAttribute("separator", "true") : (t.family === "open" || t.family === "close") && r.setAttribute("stretchy", "false");
          return r;
        }
      });
      let Xr = {
        mi: "italic",
        mn: "normal",
        mtext: "normal"
      };
      re({
        type: "mathord",
        htmlBuilder(t, e) {
          return qe(t, e, "mathord");
        },
        mathmlBuilder(t, e) {
          let r = new z("mi", [q0(t.text, t.mode, e)]),
            n = ft(t, e) || "italic";
          return n !== Xr[r.type] && r.setAttribute("mathvariant", n), r;
        }
      }), re({
        type: "textord",
        htmlBuilder(t, e) {
          return qe(t, e, "textord");
        },
        mathmlBuilder(t, e) {
          let r = q0(t.text, t.mode, e),
            n = ft(t, e) || "normal",
            s;
          return t.mode === "text" ? s = new z("mtext", [r]) : /[0-9]/.test(t.text) ? s = new z("mn", [r]) : t.text === "\\prime" ? s = new z("mo", [r]) : s = new z("mi", [r]), n !== Xr[s.type] && s.setAttribute("mathvariant", n), s;
        }
      });
      let Dt = {
          "\\nobreak": "nobreak",
          "\\allowbreak": "allowbreak"
        },
        qt = {
          " ": {},
          "\\ ": {},
          "~": {
            className: "nobreak"
          },
          "\\space": {},
          "\\nobreakspace": {
            className: "nobreak"
          }
        };
      re({
        type: "spacing",
        htmlBuilder(t, e) {
          if (qt.hasOwnProperty(t.text)) {
            let r = qt[t.text].className || "";
            if (t.mode === "text") {
              let n = qe(t, e, "textord");
              return n.classes.push(r), n;
            } else return M(["mspace", r], [it(t.text, t.mode, e)], e);
          } else {
            if (Dt.hasOwnProperty(t.text)) return M(["mspace", Dt[t.text]], [], e);
            throw new k('Unknown type of space "' + t.text + '"');
          }
        },
        mathmlBuilder(t, e) {
          let r;
          if (qt.hasOwnProperty(t.text)) r = new z("mtext", [new u0("\xA0")]);else {
            if (Dt.hasOwnProperty(t.text)) return new z("mspace");
            throw new k('Unknown type of space "' + t.text + '"');
          }
          return r;
        }
      });
      let Yr = () => {
        let t = new z("mtd", []);
        return t.setAttribute("width", "50%"), t;
      };
      re({
        type: "tag",
        mathmlBuilder(t, e) {
          let r = new z("mtable", [new z("mtr", [Yr(), new z("mtd", [K0(t.body, e)]), Yr(), new z("mtd", [K0(t.tag, e)])])]);
          return r.setAttribute("width", "100%"), r;
        }
      });
      let Zr = {
          "\\text": void 0,
          "\\textrm": "textrm",
          "\\textsf": "textsf",
          "\\texttt": "texttt",
          "\\textnormal": "textrm"
        },
        Kr = {
          "\\textbf": "textbf",
          "\\textmd": "textmd"
        },
        F1 = {
          "\\textit": "textit",
          "\\textup": "textup"
        },
        Jr = (t, e) => {
          let r = t.font;
          if (r) {
            if (Zr[r]) return e.withTextFontFamily(Zr[r]);
            if (Kr[r]) return e.withTextFontWeight(Kr[r]);
            if (r === "\\emph") return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
          } else return e;
          return e.withTextFontShape(F1[r]);
        };
      B({
        type: "text",
        names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler(t, e) {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0];
          return {
            type: "text",
            mode: r.mode,
            body: c0(s),
            font: n
          };
        },
        htmlBuilder(t, e) {
          let r = Jr(t, e),
            n = p0(t.body, r, !0);
          return M(["mord", "text"], n, r);
        },
        mathmlBuilder(t, e) {
          let r = Jr(t, e);
          return K0(t.body, r);
        }
      }), B({
        type: "underline",
        names: ["\\underline"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "underline",
            mode: r.mode,
            body: e[0]
          };
        },
        htmlBuilder(t, e) {
          let r = W(t.body, e),
            n = ce("underline-line", e),
            s = e.fontMetrics().defaultRuleThickness,
            o = U({
              positionType: "top",
              positionData: r.height,
              children: [{
                type: "kern",
                size: s
              }, {
                type: "elem",
                elem: n
              }, {
                type: "kern",
                size: 3 * s
              }, {
                type: "elem",
                elem: r
              }]
            }, e);
          return M(["mord", "underline"], [o], e);
        },
        mathmlBuilder(t, e) {
          let r = new z("mo", [new u0("\u203E")]);
          r.setAttribute("stretchy", "true");
          let n = new z("munder", [Z(t.body, e), r]);
          return n.setAttribute("accentunder", "true"), n;
        }
      }), B({
        type: "vcenter",
        names: ["\\vcenter"],
        props: {
          numArgs: 1,
          argTypes: ["original"],
          allowedInText: !1
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "vcenter",
            mode: r.mode,
            body: e[0]
          };
        },
        htmlBuilder(t, e) {
          let r = W(t.body, e),
            n = e.fontMetrics().axisHeight,
            s = .5 * (r.height - n - (r.depth + n));
          return U({
            positionType: "shift",
            positionData: s,
            children: [{
              type: "elem",
              elem: r
            }]
          }, e);
        },
        mathmlBuilder(t, e) {
          let r = new z("mpadded", [Z(t.body, e)], ["vcenter"]);
          return new z("mrow", [r]);
        }
      }), B({
        type: "verb",
        names: ["\\verb"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(t, e, r) {
          throw new k("\\verb ended by end of line instead of matching delimiter");
        },
        htmlBuilder(t, e) {
          let r = Qr(t),
            n = [],
            s = e.havingStyle(e.style.text());
          for (let o = 0; o < r.length; o++) {
            let a = r[o];
            a === "~" && (a = "\\textasciitilde"), n.push(v0(a, "Typewriter-Regular", t.mode, s, ["mord", "texttt"]));
          }
          return M(["mord", "text"].concat(s.sizingClasses(e)), Zt(n), s);
        },
        mathmlBuilder(t, e) {
          let r = new u0(Qr(t)),
            n = new z("mtext", [r]);
          return n.setAttribute("mathvariant", "monospace"), n;
        }
      });
      let Qr = t => t.body.replace(/ /g, t.star ? "\u2423" : "\xA0");
      var Q0 = er;
      let en = `[ \r
	]`,
        _1 = "\\\\[a-zA-Z@]+",
        P1 = "\\\\[^\uD800-\uDFFF]",
        G1 = "(" + _1 + ")" + en + "*",
        $1 = `\\\\(
|[ \r	]+
?)[ \r	]*`,
        Nt = "[\u0300-\u036F]",
        U1 = new RegExp(Nt + "+$"),
        W1 = "(" + en + "+)|" + ($1 + "|") + "([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]" + (Nt + "*") + "|[\uD800-\uDBFF][\uDC00-\uDFFF]" + (Nt + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + G1) + ("|" + P1 + ")");
      class tn {
        constructor(e, r) {
          this.input = e, this.settings = r, this.tokenRegex = new RegExp(W1, "g"), this.catcodes = {
            "%": 14,
            "~": 13
          };
        }
        setCatcode(e, r) {
          this.catcodes[e] = r;
        }
        lex() {
          let e = this.input,
            r = this.tokenRegex.lastIndex;
          if (r === e.length) return new B0("EOF", new M0(this, r, r));
          let n = this.tokenRegex.exec(e);
          if (n === null || n.index !== r) throw new k("Unexpected character: '" + e[r] + "'", new B0(e[r], new M0(this, r, r + 1)));
          let s = n[6] || n[3] || (n[2] ? "\\ " : " ");
          if (this.catcodes[s] === 14) {
            let o = e.indexOf(`
`, this.tokenRegex.lastIndex);
            return o === -1 ? (this.tokenRegex.lastIndex = e.length, this.settings.reportNonstrict("commentAtEnd", "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")) : this.tokenRegex.lastIndex = o + 1, this.lex();
          }
          return new B0(s, new M0(this, r, this.tokenRegex.lastIndex));
        }
      }
      class V1 {
        constructor(e, r) {
          e === void 0 && (e = {}), r === void 0 && (r = {}), this.current = r, this.builtins = e, this.undefStack = [];
        }
        beginGroup() {
          this.undefStack.push({});
        }
        endGroup() {
          if (this.undefStack.length === 0) throw new k("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
          let e = this.undefStack.pop();
          for (let r in e) e.hasOwnProperty(r) && (e[r] == null ? delete this.current[r] : this.current[r] = e[r]);
        }
        endGroups() {
          for (; this.undefStack.length > 0;) this.endGroup();
        }
        has(e) {
          return this.current.hasOwnProperty(e) || this.builtins.hasOwnProperty(e);
        }
        get(e) {
          return this.current.hasOwnProperty(e) ? this.current[e] : this.builtins[e];
        }
        set(e, r, n) {
          if (n === void 0 && (n = !1), n) {
            for (let s = 0; s < this.undefStack.length; s++) delete this.undefStack[s][e];
            this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = r);
          } else {
            let s = this.undefStack[this.undefStack.length - 1];
            s && !s.hasOwnProperty(e) && (s[e] = this.current[e]);
          }
          r == null ? delete this.current[e] : this.current[e] = r;
        }
      }
      var j1 = Dr;
      h("\\noexpand", function (t) {
        let e = t.popToken();
        return t.isExpandable(e.text) && (e.noexpand = !0, e.treatAsRelax = !0), {
          tokens: [e],
          numArgs: 0
        };
      }), h("\\expandafter", function (t) {
        let e = t.popToken();
        return t.expandOnce(!0), {
          tokens: [e],
          numArgs: 0
        };
      }), h("\\@firstoftwo", function (t) {
        return {
          tokens: t.consumeArgs(2)[0],
          numArgs: 0
        };
      }), h("\\@secondoftwo", function (t) {
        return {
          tokens: t.consumeArgs(2)[1],
          numArgs: 0
        };
      }), h("\\@ifnextchar", function (t) {
        let e = t.consumeArgs(3);
        t.consumeSpaces();
        let r = t.future();
        return e[0].length === 1 && e[0][0].text === r.text ? {
          tokens: e[1],
          numArgs: 0
        } : {
          tokens: e[2],
          numArgs: 0
        };
      }), h("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}"), h("\\TextOrMath", function (t) {
        let e = t.consumeArgs(2);
        return t.mode === "text" ? {
          tokens: e[0],
          numArgs: 0
        } : {
          tokens: e[1],
          numArgs: 0
        };
      });
      let rn = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9,
        a: 10,
        A: 10,
        b: 11,
        B: 11,
        c: 12,
        C: 12,
        d: 13,
        D: 13,
        e: 14,
        E: 14,
        f: 15,
        F: 15
      };
      h("\\char", function (t) {
        let e = t.popToken(),
          r,
          n = 0;
        if (e.text === "'") r = 8, e = t.popToken();else if (e.text === '"') r = 16, e = t.popToken();else if (e.text === "`") {
          if (e = t.popToken(), e.text[0] === "\\") n = e.text.charCodeAt(1);else {
            if (e.text === "EOF") throw new k("\\char` missing argument");
            n = e.text.charCodeAt(0);
          }
        } else r = 10;
        if (r) {
          if (n = rn[e.text], n == null || n >= r) throw new k("Invalid base-" + r + " digit " + e.text);
          let s;
          for (; (s = rn[t.future().text]) != null && s < r;) n *= r, n += s, t.popToken();
        }
        return "\\@char{" + n + "}";
      });
      let Et = (t, e, r, n) => {
        let s = t.consumeArg().tokens;
        if (s.length !== 1) throw new k("\\newcommand's first argument must be a macro name");
        let o = s[0].text,
          a = t.isDefined(o);
        if (a && !e) throw new k("\\newcommand{" + o + "} attempting to redefine " + (o + "; use \\renewcommand"));
        if (!a && !r) throw new k("\\renewcommand{" + o + "} when command " + o + " does not yet exist; use \\newcommand");
        let u = 0;
        if (s = t.consumeArg().tokens, s.length === 1 && s[0].text === "[") {
          let m = "",
            p = t.expandNextToken();
          for (; p.text !== "]" && p.text !== "EOF";) m += p.text, p = t.expandNextToken();
          if (!m.match(/^\s*[0-9]+\s*$/)) throw new k("Invalid number of arguments: " + m);
          u = parseInt(m), s = t.consumeArg().tokens;
        }
        return a && n || t.macros.set(o, {
          tokens: s,
          numArgs: u
        }), "";
      };
      h("\\newcommand", t => Et(t, !1, !0, !1)), h("\\renewcommand", t => Et(t, !0, !1, !1)), h("\\providecommand", t => Et(t, !0, !0, !0)), h("\\message", t => {
        let e = t.consumeArgs(1)[0];
        return console.log(e.reverse().map(r => r.text).join("")), "";
      }), h("\\errmessage", t => {
        let e = t.consumeArgs(1)[0];
        return console.error(e.reverse().map(r => r.text).join("")), "";
      }), h("\\show", t => {
        let e = t.popToken(),
          r = e.text;
        return console.log(e, t.macros.get(r), Q0[r], i0.math[r], i0.text[r]), "";
      }), h("\\bgroup", "{"), h("\\egroup", "}"), h("~", "\\nobreakspace"), h("\\lq", "`"), h("\\rq", "'"), h("\\aa", "\\r a"), h("\\AA", "\\r A"), h("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`\xA9}"), h("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"), h("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}"), h("\u212C", "\\mathscr{B}"), h("\u2130", "\\mathscr{E}"), h("\u2131", "\\mathscr{F}"), h("\u210B", "\\mathscr{H}"), h("\u2110", "\\mathscr{I}"), h("\u2112", "\\mathscr{L}"), h("\u2133", "\\mathscr{M}"), h("\u211B", "\\mathscr{R}"), h("\u212D", "\\mathfrak{C}"), h("\u210C", "\\mathfrak{H}"), h("\u2128", "\\mathfrak{Z}"), h("\\Bbbk", "\\Bbb{k}"), h("\\llap", "\\mathllap{\\textrm{#1}}"), h("\\rlap", "\\mathrlap{\\textrm{#1}}"), h("\\clap", "\\mathclap{\\textrm{#1}}"), h("\\mathstrut", "\\vphantom{(}"), h("\\underbar", "\\underline{\\text{#1}}"), h("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}'), h("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}"), h("\\ne", "\\neq"), h("\u2260", "\\neq"), h("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}"), h("\u2209", "\\notin"), h("\u2258", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}"), h("\u2259", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}"), h("\u225A", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}"), h("\u225B", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}"), h("\u225D", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}"), h("\u225E", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}"), h("\u225F", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}"), h("\u27C2", "\\perp"), h("\u203C", "\\mathclose{!\\mkern-0.8mu!}"), h("\u220C", "\\notni"), h("\u231C", "\\ulcorner"), h("\u231D", "\\urcorner"), h("\u231E", "\\llcorner"), h("\u231F", "\\lrcorner"), h("\xA9", "\\copyright"), h("\xAE", "\\textregistered"), h("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}'), h("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}'), h("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}'), h("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}'), h("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}"), h("\u22EE", "\\vdots"), h("\\varGamma", "\\mathit{\\Gamma}"), h("\\varDelta", "\\mathit{\\Delta}"), h("\\varTheta", "\\mathit{\\Theta}"), h("\\varLambda", "\\mathit{\\Lambda}"), h("\\varXi", "\\mathit{\\Xi}"), h("\\varPi", "\\mathit{\\Pi}"), h("\\varSigma", "\\mathit{\\Sigma}"), h("\\varUpsilon", "\\mathit{\\Upsilon}"), h("\\varPhi", "\\mathit{\\Phi}"), h("\\varPsi", "\\mathit{\\Psi}"), h("\\varOmega", "\\mathit{\\Omega}"), h("\\substack", "\\begin{subarray}{c}#1\\end{subarray}"), h("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"), h("\\boxed", "\\fbox{$\\displaystyle{#1}$}"), h("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;"), h("\\implies", "\\DOTSB\\;\\Longrightarrow\\;"), h("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;"), h("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"), h("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
      let nn = {
          ",": "\\dotsc",
          "\\not": "\\dotsb",
          "+": "\\dotsb",
          "=": "\\dotsb",
          "<": "\\dotsb",
          ">": "\\dotsb",
          "-": "\\dotsb",
          "*": "\\dotsb",
          ":": "\\dotsb",
          "\\DOTSB": "\\dotsb",
          "\\coprod": "\\dotsb",
          "\\bigvee": "\\dotsb",
          "\\bigwedge": "\\dotsb",
          "\\biguplus": "\\dotsb",
          "\\bigcap": "\\dotsb",
          "\\bigcup": "\\dotsb",
          "\\prod": "\\dotsb",
          "\\sum": "\\dotsb",
          "\\bigotimes": "\\dotsb",
          "\\bigoplus": "\\dotsb",
          "\\bigodot": "\\dotsb",
          "\\bigsqcup": "\\dotsb",
          "\\And": "\\dotsb",
          "\\longrightarrow": "\\dotsb",
          "\\Longrightarrow": "\\dotsb",
          "\\longleftarrow": "\\dotsb",
          "\\Longleftarrow": "\\dotsb",
          "\\longleftrightarrow": "\\dotsb",
          "\\Longleftrightarrow": "\\dotsb",
          "\\mapsto": "\\dotsb",
          "\\longmapsto": "\\dotsb",
          "\\hookrightarrow": "\\dotsb",
          "\\doteq": "\\dotsb",
          "\\mathbin": "\\dotsb",
          "\\mathrel": "\\dotsb",
          "\\relbar": "\\dotsb",
          "\\Relbar": "\\dotsb",
          "\\xrightarrow": "\\dotsb",
          "\\xleftarrow": "\\dotsb",
          "\\DOTSI": "\\dotsi",
          "\\int": "\\dotsi",
          "\\oint": "\\dotsi",
          "\\iint": "\\dotsi",
          "\\iiint": "\\dotsi",
          "\\iiiint": "\\dotsi",
          "\\idotsint": "\\dotsi",
          "\\DOTSX": "\\dotsx"
        },
        X1 = new Set(["bin", "rel"]);
      h("\\dots", function (t) {
        let e = "\\dotso",
          r = t.expandAfterFuture().text;
        return r in nn ? e = nn[r] : (r.slice(0, 4) === "\\not" || r in i0.math && X1.has(i0.math[r].group)) && (e = "\\dotsb"), e;
      });
      let It = {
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
      };
      h("\\dotso", function (t) {
        return t.future().text in It ? "\\ldots\\," : "\\ldots";
      }), h("\\dotsc", function (t) {
        let e = t.future().text;
        return e in It && e !== "," ? "\\ldots\\," : "\\ldots";
      }), h("\\cdots", function (t) {
        return t.future().text in It ? "\\@cdots\\," : "\\@cdots";
      }), h("\\dotsb", "\\cdots"), h("\\dotsm", "\\cdots"), h("\\dotsi", "\\!\\cdots"), h("\\dotsx", "\\ldots\\,"), h("\\DOTSI", "\\relax"), h("\\DOTSB", "\\relax"), h("\\DOTSX", "\\relax"), h("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"), h("\\,", "\\tmspace+{3mu}{.1667em}"), h("\\thinspace", "\\,"), h("\\>", "\\mskip{4mu}"), h("\\:", "\\tmspace+{4mu}{.2222em}"), h("\\medspace", "\\:"), h("\\;", "\\tmspace+{5mu}{.2777em}"), h("\\thickspace", "\\;"), h("\\!", "\\tmspace-{3mu}{.1667em}"), h("\\negthinspace", "\\!"), h("\\negmedspace", "\\tmspace-{4mu}{.2222em}"), h("\\negthickspace", "\\tmspace-{5mu}{.277em}"), h("\\enspace", "\\kern.5em "), h("\\enskip", "\\hskip.5em\\relax"), h("\\quad", "\\hskip1em\\relax"), h("\\qquad", "\\hskip2em\\relax"), h("\\tag", "\\@ifstar\\tag@literal\\tag@paren"), h("\\tag@paren", "\\tag@literal{({#1})}"), h("\\tag@literal", t => {
        if (t.macros.get("\\df@tag")) throw new k("Multiple \\tag");
        return "\\gdef\\df@tag{\\text{#1}}";
      }), h("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"), h("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"), h("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}"), h("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"), h("\\newline", "\\\\\\relax"), h("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
      let sn = A(H0["Main-Regular"][84][1] - .7 * H0["Main-Regular"][65][1]);
      h("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + sn + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}"), h("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + sn + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}"), h("\\hspace", "\\@ifstar\\@hspacer\\@hspace"), h("\\@hspace", "\\hskip #1\\relax"), h("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax"), h("\\ordinarycolon", ":"), h("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}"), h("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'), h("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'), h("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'), h("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'), h("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'), h("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'), h("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'), h("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'), h("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'), h("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'), h("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'), h("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'), h("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'), h("\u2237", "\\dblcolon"), h("\u2239", "\\eqcolon"), h("\u2254", "\\coloneqq"), h("\u2255", "\\eqqcolon"), h("\u2A74", "\\Coloneqq"), h("\\ratio", "\\vcentcolon"), h("\\coloncolon", "\\dblcolon"), h("\\colonequals", "\\coloneqq"), h("\\coloncolonequals", "\\Coloneqq"), h("\\equalscolon", "\\eqqcolon"), h("\\equalscoloncolon", "\\Eqqcolon"), h("\\colonminus", "\\coloneq"), h("\\coloncolonminus", "\\Coloneq"), h("\\minuscolon", "\\eqcolon"), h("\\minuscoloncolon", "\\Eqcolon"), h("\\coloncolonapprox", "\\Colonapprox"), h("\\coloncolonsim", "\\Colonsim"), h("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), h("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"), h("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), h("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"), h("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}"), h("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}"), h("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}"), h("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}"), h("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}"), h("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}"), h("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}"), h("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}"), h("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}"), h("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{\u2269}"), h("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{\u2268}"), h("\\ngeqq", "\\html@mathml{\\@ngeqq}{\u2271}"), h("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{\u2271}"), h("\\nleqq", "\\html@mathml{\\@nleqq}{\u2270}"), h("\\nleqslant", "\\html@mathml{\\@nleqslant}{\u2270}"), h("\\nshortmid", "\\html@mathml{\\@nshortmid}{\u2224}"), h("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{\u2226}"), h("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{\u2288}"), h("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{\u2289}"), h("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{\u228A}"), h("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{\u2ACB}"), h("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{\u228B}"), h("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{\u2ACC}"), h("\\imath", "\\html@mathml{\\@imath}{\u0131}"), h("\\jmath", "\\html@mathml{\\@jmath}{\u0237}"), h("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}"), h("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}"), h("\u27E6", "\\llbracket"), h("\u27E7", "\\rrbracket"), h("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}"), h("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}"), h("\u2983", "\\lBrace"), h("\u2984", "\\rBrace"), h("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}"), h("\u29B5", "\\minuso"), h("\\darr", "\\downarrow"), h("\\dArr", "\\Downarrow"), h("\\Darr", "\\Downarrow"), h("\\lang", "\\langle"), h("\\rang", "\\rangle"), h("\\uarr", "\\uparrow"), h("\\uArr", "\\Uparrow"), h("\\Uarr", "\\Uparrow"), h("\\N", "\\mathbb{N}"), h("\\R", "\\mathbb{R}"), h("\\Z", "\\mathbb{Z}"), h("\\alef", "\\aleph"), h("\\alefsym", "\\aleph"), h("\\Alpha", "\\mathrm{A}"), h("\\Beta", "\\mathrm{B}"), h("\\bull", "\\bullet"), h("\\Chi", "\\mathrm{X}"), h("\\clubs", "\\clubsuit"), h("\\cnums", "\\mathbb{C}"), h("\\Complex", "\\mathbb{C}"), h("\\Dagger", "\\ddagger"), h("\\diamonds", "\\diamondsuit"), h("\\empty", "\\emptyset"), h("\\Epsilon", "\\mathrm{E}"), h("\\Eta", "\\mathrm{H}"), h("\\exist", "\\exists"), h("\\harr", "\\leftrightarrow"), h("\\hArr", "\\Leftrightarrow"), h("\\Harr", "\\Leftrightarrow"), h("\\hearts", "\\heartsuit"), h("\\image", "\\Im"), h("\\infin", "\\infty"), h("\\Iota", "\\mathrm{I}"), h("\\isin", "\\in"), h("\\Kappa", "\\mathrm{K}"), h("\\larr", "\\leftarrow"), h("\\lArr", "\\Leftarrow"), h("\\Larr", "\\Leftarrow"), h("\\lrarr", "\\leftrightarrow"), h("\\lrArr", "\\Leftrightarrow"), h("\\Lrarr", "\\Leftrightarrow"), h("\\Mu", "\\mathrm{M}"), h("\\natnums", "\\mathbb{N}"), h("\\Nu", "\\mathrm{N}"), h("\\Omicron", "\\mathrm{O}"), h("\\plusmn", "\\pm"), h("\\rarr", "\\rightarrow"), h("\\rArr", "\\Rightarrow"), h("\\Rarr", "\\Rightarrow"), h("\\real", "\\Re"), h("\\reals", "\\mathbb{R}"), h("\\Reals", "\\mathbb{R}"), h("\\Rho", "\\mathrm{P}"), h("\\sdot", "\\cdot"), h("\\sect", "\\S"), h("\\spades", "\\spadesuit"), h("\\sub", "\\subset"), h("\\sube", "\\subseteq"), h("\\supe", "\\supseteq"), h("\\Tau", "\\mathrm{T}"), h("\\thetasym", "\\vartheta"), h("\\weierp", "\\wp"), h("\\Zeta", "\\mathrm{Z}"), h("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}"), h("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}"), h("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits"), h("\\bra", "\\mathinner{\\langle{#1}|}"), h("\\ket", "\\mathinner{|{#1}\\rangle}"), h("\\braket", "\\mathinner{\\langle{#1}\\rangle}"), h("\\Bra", "\\left\\langle#1\\right|"), h("\\Ket", "\\left|#1\\right\\rangle");
      let ln = t => e => {
        let r = e.consumeArg().tokens,
          n = e.consumeArg().tokens,
          s = e.consumeArg().tokens,
          o = e.consumeArg().tokens,
          a = e.macros.get("|"),
          u = e.macros.get("\\|");
        e.macros.beginGroup();
        let m = y => x => {
          t && (x.macros.set("|", a), s.length && x.macros.set("\\|", u));
          let v = y;
          return !y && s.length && x.future().text === "|" && (x.popToken(), v = !0), {
            tokens: v ? s : n,
            numArgs: 0
          };
        };
        e.macros.set("|", m(!1)), s.length && e.macros.set("\\|", m(!0));
        let p = e.consumeArg().tokens,
          b = e.expandTokens([...o, ...p, ...r]);
        return e.macros.endGroup(), {
          tokens: b.reverse(),
          numArgs: 0
        };
      };