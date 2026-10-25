sv({
        type: "sizing",
        names: Lya,
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              breakOnTokenText: n,
              funcName: i,
              parser: r
            } = t,
            s = r.parseExpression(!1, n);
          return {
            type: "sizing",
            mode: r.mode,
            size: Lya.indexOf(i) + 1,
            body: s
          };
        },
        htmlBuilder: Azh,
        mathmlBuilder: (t, e) => {
          var n = e.havingSize(t.size),
            i = b_e(t.body, n),
            r = new pm("mstyle", i);
          return r.setAttribute("mathsize", Jm(n.sizeMultiplier)), r;
        }
      }), sv({
        type: "smash",
        names: ["\\smash"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          allowedInText: !0
        },
        handler: (t, e, n) => {
          var {
              parser: i
            } = t,
            r = !1,
            s = !1,
            o = n[0] && jT(n[0], "ordgroup");
          if (o) for (var a = "", l = 0; l < o.body.length; ++l) {
            var c = o.body[l];
            if (a = h4r(c).text, a === "t") r = !0;else if (a === "b") s = !0;else {
              r = !1, s = !1;
              break;
            }
          } else r = !0, s = !0;
          var u = e[0];
          return {
            type: "smash",
            mode: i.mode,
            body: u,
            smashHeight: r,
            smashDepth: s
          };
        },
        htmlBuilder: (t, e) => {
          var n = Ap([], [bM(t.body, e)]);
          if (!t.smashHeight && !t.smashDepth) return n;
          if (t.smashHeight && (n.height = 0), t.smashDepth && (n.depth = 0), t.smashHeight && t.smashDepth) return Ap(["mord", "smash"], [n], e);
          if (n.children) for (var i = 0; i < n.children.length; i++) t.smashHeight && (n.children[i].height = 0), t.smashDepth && (n.children[i].depth = 0);
          var r = _M({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: n
            }]
          });
          return Ap(["mord"], [r], e);
        },
        mathmlBuilder: (t, e) => {
          var n = new pm("mpadded", [bO(t.body, e)]);
          return t.smashHeight && n.setAttribute("height", "0px"), t.smashDepth && n.setAttribute("depth", "0px"), n;
        }
      }), sv({
        type: "sqrt",
        names: ["\\sqrt"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(t, e, n) {
          var {
              parser: i
            } = t,
            r = n[0],
            s = e[0];
          return {
            type: "sqrt",
            mode: i.mode,
            body: s,
            index: r
          };
        },
        htmlBuilder(t, e) {
          var n = bM(t.body, e.havingCrampedStyle());
          n.height === 0 && (n.height = e.fontMetrics().xHeight), n = b$t(n, e);
          var i = e.fontMetrics(),
            r = i.defaultRuleThickness,
            s = r;
          e.style.id < J0.TEXT.id && (s = e.fontMetrics().xHeight);
          var o = r + s / 4,
            a = n.height + n.depth + o + r,
            {
              span: l,
              ruleWidth: c,
              advanceWidth: u
            } = fzh(a, e),
            d = l.height - c;
          d > n.height + n.depth + o && (o = (o + d - n.height - n.depth) / 2);
          var h = l.height - n.height - o - c;
          n.style.paddingLeft = Jm(u);
          var p = _M({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: n,
              wrapperClasses: ["svg-align"]
            }, {
              type: "kern",
              size: -(n.height + h)
            }, {
              type: "elem",
              elem: l
            }, {
              type: "kern",
              size: c
            }]
          });
          if (t.index) {
            var f = e.havingStyle(J0.SCRIPTSCRIPT),
              g = bM(t.index, f, e),
              _ = .6 * (p.height - p.depth),
              b = _M({
                positionType: "shift",
                positionData: -_,
                children: [{
                  type: "elem",
                  elem: g
                }]
              }),
              y = Ap(["root"], [b]);
            return Ap(["mord", "sqrt"], [y, p], e);
          } else return Ap(["mord", "sqrt"], [p], e);
        },
        mathmlBuilder(t, e) {
          var {
            body: n,
            index: i
          } = t;
          return i ? new pm("mroot", [bO(n, e), bO(i, e)]) : new pm("msqrt", [bO(n, e)]);
        }
      }), Oya = {
        display: J0.DISPLAY,
        text: J0.TEXT,
        script: J0.SCRIPT,
        scriptscript: J0.SCRIPTSCRIPT
      }, sv({
        type: "styling",
        names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t, e) {
          var {
              breakOnTokenText: n,
              funcName: i,
              parser: r
            } = t,
            s = r.parseExpression(!0, n),
            o = i.slice(1, i.length - 5);
          return {
            type: "styling",
            mode: r.mode,
            style: o,
            body: s
          };
        },
        htmlBuilder(t, e) {
          var n = Oya[t.style],
            i = e.havingStyle(n).withFont("");
          return hqh(t.body, i, e);
        },
        mathmlBuilder(t, e) {
          var n = Oya[t.style],
            i = e.havingStyle(n),
            r = b_e(t.body, i),
            s = new pm("mstyle", r),
            o = {
              display: ["0", "true"],
              text: ["0", "false"],
              script: ["1", "false"],
              scriptscript: ["2", "false"]
            },
            a = o[t.style];
          return s.setAttribute("scriptlevel", a[0]), s.setAttribute("displaystyle", a[1]), s;
        }
      }), Rzh = function (e, n) {
        var i = e.base;
        if (i) {
          if (i.type === "op") {
            var r = i.limits && (n.style.size === J0.DISPLAY.size || i.alwaysHandleSupSub);
            return r ? y$t : null;
          } else if (i.type === "operatorname") {
            var s = i.alwaysHandleSupSub && (n.style.size === J0.DISPLAY.size || i.limits);
            return s ? Nya : null;
          } else {
            if (i.type === "accent") return OWe(i.base) ? D4r : null;
            if (i.type === "horizBrace") {
              var o = !e.sub;
              return o === i.isOver ? Rya : null;
            } else return null;
          }
        } else return null;
      }, d$t({
        type: "supsub",
        htmlBuilder(t, e) {
          var n = Rzh(t, e);
          if (n) return n(t, e);
          var {
              base: i,
              sup: r,
              sub: s
            } = t,
            o = bM(i, e),
            a,
            l,
            c = e.fontMetrics(),
            u = 0,
            d = 0,
            h = i && OWe(i);
          if (r) {
            var p = e.havingStyle(e.style.sup());
            a = bM(r, p, e), h || (u = o.height - p.fontMetrics().supDrop * p.sizeMultiplier / e.sizeMultiplier);
          }
          if (s) {
            var f = e.havingStyle(e.style.sub());
            l = bM(s, f, e), h || (d = o.depth + f.fontMetrics().subDrop * f.sizeMultiplier / e.sizeMultiplier);
          }
          var g;
          e.style === J0.DISPLAY ? g = c.sup1 : e.style.cramped ? g = c.sup3 : g = c.sup2;
          var _ = e.sizeMultiplier,
            b = Jm(.5 / c.ptPerEm / _),
            y = null;
          if (l) {
            var S = t.base && t.base.type === "op" && t.base.name && (t.base.name === "\\oiint" || t.base.name === "\\oiiint");
            (o instanceof v_e || S) && (y = Jm(-o.italic));
          }
          var k;
          if (a && l) {
            u = Math.max(u, g, a.depth + .25 * c.xHeight), d = Math.max(d, c.sub2);
            var w = c.defaultRuleThickness,
              T = 4 * w;
            if (u - a.depth - (l.height - d) < T) {
              d = T - (u - a.depth) + l.height;
              var I = .8 * c.xHeight - (u - a.depth);
              I > 0 && (u += I, d -= I);
            }
            var A = [{
              type: "elem",
              elem: l,
              shift: d,
              marginRight: b,
              marginLeft: y
            }, {
              type: "elem",
              elem: a,
              shift: -u,
              marginRight: b
            }];
            k = _M({
              positionType: "individualShift",
              children: A
            });
          } else if (l) {
            d = Math.max(d, c.sub1, l.height - .8 * c.xHeight);
            var P = [{
              type: "elem",
              elem: l,
              marginLeft: y,
              marginRight: b
            }];
            k = _M({
              positionType: "shift",
              positionData: d,
              children: P
            });
          } else if (a) u = Math.max(u, g, a.depth + .25 * c.xHeight), k = _M({
            positionType: "shift",
            positionData: -u,
            children: [{
              type: "elem",
              elem: a,
              marginRight: b
            }]
          });else throw new Error("supsub must have either sup or sub.");
          var M = R4r(o, "right") || "mord";
          return Ap([M], [o, Ap(["msupsub"], [k])], e);
        },
        mathmlBuilder(t, e) {
          var n = !1,
            i,
            r;
          t.base && t.base.type === "horizBrace" && (r = !!t.sup, r === t.base.isOver && (n = !0, i = t.base.isOver)), t.base && (t.base.type === "op" || t.base.type === "operatorname") && (t.base.parentIsSupSub = !0);
          var s = [bO(t.base, e)];
          t.sub && s.push(bO(t.sub, e)), t.sup && s.push(bO(t.sup, e));
          var o;
          if (n) o = i ? "mover" : "munder";else if (t.sub) {
            if (t.sup) {
              var c = t.base;
              c && c.type === "op" && c.limits && e.style === J0.DISPLAY || c && c.type === "operatorname" && c.alwaysHandleSupSub && (e.style === J0.DISPLAY || c.limits) ? o = "munderover" : o = "msubsup";
            } else {
              var l = t.base;
              l && l.type === "op" && l.limits && (e.style === J0.DISPLAY || l.alwaysHandleSupSub) || l && l.type === "operatorname" && l.alwaysHandleSupSub && (l.limits || e.style === J0.DISPLAY) ? o = "munder" : o = "msub";
            }
          } else {
            var a = t.base;
            a && a.type === "op" && a.limits && (e.style === J0.DISPLAY || a.alwaysHandleSupSub) || a && a.type === "operatorname" && a.alwaysHandleSupSub && (a.limits || e.style === J0.DISPLAY) ? o = "mover" : o = "msup";
          }
          return new pm(o, s);
        }
      }), d$t({
        type: "atom",
        htmlBuilder(t, e) {
          return T4r(t.text, t.mode, e, ["m" + t.family]);
        },
        mathmlBuilder(t, e) {
          var n = new pm("mo", [X0e(t.text, t.mode)]);
          if (t.family === "bin") {
            var i = M4r(t, e);
            i === "bold-italic" && n.setAttribute("mathvariant", i);
          } else t.family === "punct" ? n.setAttribute("separator", "true") : (t.family === "open" || t.family === "close") && n.setAttribute("stretchy", "false");
          return n;
        }
      }), Fya = {
        mi: "italic",
        mn: "normal",
        mtext: "normal"
      }, d$t({
        type: "mathord",
        htmlBuilder(t, e) {
          return Bfi(t, e, "mathord");
        },
        mathmlBuilder(t, e) {
          var n = new pm("mi", [X0e(t.text, t.mode, e)]),
            i = M4r(t, e) || "italic";
          return i !== Fya[n.type] && n.setAttribute("mathvariant", i), n;
        }
      }), d$t({
        type: "textord",
        htmlBuilder(t, e) {
          return Bfi(t, e, "textord");
        },
        mathmlBuilder(t, e) {
          var n = X0e(t.text, t.mode, e),
            i = M4r(t, e) || "normal",
            r;
          return t.mode === "text" ? r = new pm("mtext", [n]) : /[0-9]/.test(t.text) ? r = new pm("mn", [n]) : t.text === "\\prime" ? r = new pm("mo", [n]) : r = new pm("mi", [n]), i !== Fya[r.type] && r.setAttribute("mathvariant", i), r;
        }
      }), q4r = {
        "\\nobreak": "nobreak",
        "\\allowbreak": "allowbreak"
      }, z4r = {
        " ": {},
        "\\ ": {},
        "~": {
          className: "nobreak"
        },
        "\\space": {},
        "\\nobreakspace": {
          className: "nobreak"
        }
      }, d$t({
        type: "spacing",
        htmlBuilder(t, e) {
          if (z4r.hasOwnProperty(t.text)) {
            var n = z4r[t.text].className || "";
            if (t.mode === "text") {
              var i = Bfi(t, e, "textord");
              return i.classes.push(n), i;
            } else return Ap(["mspace", n], [T4r(t.text, t.mode, e)], e);
          } else {
            if (q4r.hasOwnProperty(t.text)) return Ap(["mspace", q4r[t.text]], [], e);
            throw new Lm('Unknown type of space "' + t.text + '"');
          }
        },
        mathmlBuilder(t, e) {
          var n;
          if (z4r.hasOwnProperty(t.text)) n = new pm("mtext", [new YW("\xA0")]);else {
            if (q4r.hasOwnProperty(t.text)) return new pm("mspace");
            throw new Lm('Unknown type of space "' + t.text + '"');
          }
          return n;
        }
      }), Bya = () => {
        var t = new pm("mtd", []);
        return t.setAttribute("width", "50%"), t;
      }, d$t({
        type: "tag",
        mathmlBuilder(t, e) {
          var n = new pm("mtable", [new pm("mtr", [Bya(), new pm("mtd", [Srt(t.body, e)]), Bya(), new pm("mtd", [Srt(t.tag, e)])])]);
          return n.setAttribute("width", "100%"), n;
        }
      }), Uya = {
        "\\text": void 0,
        "\\textrm": "textrm",
        "\\textsf": "textsf",
        "\\texttt": "texttt",
        "\\textnormal": "textrm"
      }, jya = {
        "\\textbf": "textbf",
        "\\textmd": "textmd"
      }, Pzh = {
        "\\textit": "textit",
        "\\textup": "textup"
      }, $ya = (t, e) => {
        var n = t.font;
        if (n) {
          if (Uya[n]) return e.withTextFontFamily(Uya[n]);
          if (jya[n]) return e.withTextFontWeight(jya[n]);
          if (n === "\\emph") return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
        } else return e;
        return e.withTextFontShape(Pzh[n]);
      }, sv({
        type: "text",
        names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler(t, e) {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0];
          return {
            type: "text",
            mode: n.mode,
            body: KW(r),
            font: i
          };
        },
        htmlBuilder(t, e) {
          var n = $ya(t, e),
            i = qz(t.body, n, !0);
          return Ap(["mord", "text"], i, n);
        },
        mathmlBuilder(t, e) {
          var n = $ya(t, e);
          return Srt(t.body, n);
        }
      }), sv({
        type: "underline",
        names: ["\\underline"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "underline",
            mode: n.mode,
            body: e[0]
          };
        },
        htmlBuilder(t, e) {
          var n = bM(t.body, e),
            i = _$t("underline-line", e),
            r = e.fontMetrics().defaultRuleThickness,
            s = _M({
              positionType: "top",
              positionData: n.height,
              children: [{
                type: "kern",
                size: r
              }, {
                type: "elem",
                elem: i
              }, {
                type: "kern",
                size: 3 * r
              }, {
                type: "elem",
                elem: n
              }]
            });
          return Ap(["mord", "underline"], [s], e);
        },
        mathmlBuilder(t, e) {
          var n = new pm("mo", [new YW("\u203E")]);
          n.setAttribute("stretchy", "true");
          var i = new pm("munder", [bO(t.body, e), n]);
          return i.setAttribute("accentunder", "true"), i;
        }
      }), sv({
        type: "vcenter",
        names: ["\\vcenter"],
        props: {
          numArgs: 1,
          argTypes: ["original"],
          allowedInText: !1
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "vcenter",
            mode: n.mode,
            body: e[0]
          };
        },
        htmlBuilder(t, e) {
          var n = bM(t.body, e),
            i = e.fontMetrics().axisHeight,
            r = .5 * (n.height - i - (n.depth + i));
          return _M({
            positionType: "shift",
            positionData: r,
            children: [{
              type: "elem",
              elem: n
            }]
          });
        },
        mathmlBuilder(t, e) {
          var n = new pm("mpadded", [bO(t.body, e)], ["vcenter"]);
          return new pm("mrow", [n]);
        }
      }), sv({
        type: "verb",
        names: ["\\verb"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(t, e, n) {
          throw new Lm("\\verb ended by end of line instead of matching delimiter");
        },
        htmlBuilder(t, e) {
          for (var n = Hya(t), i = [], r = e.havingStyle(e.style.text()), s = 0; s < n.length; s++) {
            var o = n[s];
            o === "~" && (o = "\\textasciitilde"), i.push(tae(o, "Typewriter-Regular", t.mode, r, ["mord", "texttt"]));
          }
          return Ap(["mord", "text"].concat(r.sizingClasses(e)), qba(i), r);
        },
        mathmlBuilder(t, e) {
          var n = new YW(Hya(t)),
            i = new pm("mtext", [n]);
          return i.setAttribute("mathvariant", "monospace"), i;
        }
      }), Hya = t => t.body.replace(/ /g, t.star ? "\u2423" : "\xA0"), krt = Yba, Wya = `[ \r
	]`, Mzh = "\\\\[a-zA-Z@]+", Dzh = "\\\\[^\uD800-\uDFFF]", Nzh = "(" + Mzh + ")" + Wya + "*", Lzh = `\\\\(
|[ \r	]+
?)[ \r	]*`, V4r = "[\u0300-\u036F]", Ozh = new RegExp(V4r + "+$"), Fzh = "(" + Wya + "+)|" + (Lzh + "|") + "([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]" + (V4r + "*") + "|[\uD800-\uDBFF][\uDC00-\uDFFF]" + (V4r + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + Nzh) + ("|" + Dzh + ")"), Gya = class {
        constructor(t, e) {
          this.input = t, this.settings = e, this.tokenRegex = new RegExp(Fzh, "g"), this.catcodes = {
            "%": 14,
            "~": 13
          };
        }
        setCatcode(t, e) {
          this.catcodes[t] = e;
        }
        lex() {
          var t = this.input,
            e = this.tokenRegex.lastIndex;
          if (e === t.length) return new c2e("EOF", new Q0e(this, e, e));
          var n = this.tokenRegex.exec(t);
          if (n === null || n.index !== e) throw new Lm("Unexpected character: '" + t[e] + "'", new c2e(t[e], new Q0e(this, e, e + 1)));
          var i = n[6] || n[3] || (n[2] ? "\\ " : " ");
          if (this.catcodes[i] === 14) {
            var r = t.indexOf(`
`, this.tokenRegex.lastIndex);
            return r === -1 ? (this.tokenRegex.lastIndex = t.length, this.settings.reportNonstrict("commentAtEnd", "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")) : this.tokenRegex.lastIndex = r + 1, this.lex();
          }
          return new c2e(i, new Q0e(this, e, this.tokenRegex.lastIndex));
        }
      }, Bzh = class {
        constructor(t, e) {
          t === void 0 && (t = {}), e === void 0 && (e = {}), this.current = e, this.builtins = t, this.undefStack = [];
        }
        beginGroup() {
          this.undefStack.push({});
        }
        endGroup() {
          if (this.undefStack.length === 0) throw new Lm("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
          var t = this.undefStack.pop();
          for (var e in t) t.hasOwnProperty(e) && (t[e] == null ? delete this.current[e] : this.current[e] = t[e]);
        }
        endGroups() {
          for (; this.undefStack.length > 0;) this.endGroup();
        }
        has(t) {
          return this.current.hasOwnProperty(t) || this.builtins.hasOwnProperty(t);
        }
        get(t) {
          return this.current.hasOwnProperty(t) ? this.current[t] : this.builtins[t];
        }
        set(t, e, n) {
          if (n === void 0 && (n = !1), n) {
            for (var i = 0; i < this.undefStack.length; i++) delete this.undefStack[i][t];
            this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][t] = e);
          } else {
            var r = this.undefStack[this.undefStack.length - 1];
            r && !r.hasOwnProperty(t) && (r[t] = this.current[t]);
          }
          e == null ? delete this.current[t] : this.current[t] = e;
        }
      }, Uzh = Sya, Nr("\\noexpand", function (t) {
        var e = t.popToken();
        return t.isExpandable(e.text) && (e.noexpand = !0, e.treatAsRelax = !0), {
          tokens: [e],
          numArgs: 0
        };
      }), Nr("\\expandafter", function (t) {
        var e = t.popToken();
        return t.expandOnce(!0), {
          tokens: [e],
          numArgs: 0
        };
      }), Nr("\\@firstoftwo", function (t) {
        var e = t.consumeArgs(2);
        return {
          tokens: e[0],
          numArgs: 0
        };
      }), Nr("\\@secondoftwo", function (t) {
        var e = t.consumeArgs(2);
        return {
          tokens: e[1],
          numArgs: 0
        };
      }), Nr("\\@ifnextchar", function (t) {
        var e = t.consumeArgs(3);
        t.consumeSpaces();
        var n = t.future();
        return e[0].length === 1 && e[0][0].text === n.text ? {
          tokens: e[1],
          numArgs: 0
        } : {
          tokens: e[2],
          numArgs: 0
        };
      }), Nr("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}"), Nr("\\TextOrMath", function (t) {
        var e = t.consumeArgs(2);
        return t.mode === "text" ? {
          tokens: e[0],
          numArgs: 0
        } : {
          tokens: e[1],
          numArgs: 0
        };
      }), qya = {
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
      }, Nr("\\char", function (t) {
        var e = t.popToken(),
          n,
          i = 0;
        if (e.text === "'") n = 8, e = t.popToken();else if (e.text === '"') n = 16, e = t.popToken();else if (e.text === "`") {
          if (e = t.popToken(), e.text[0] === "\\") i = e.text.charCodeAt(1);else {
            if (e.text === "EOF") throw new Lm("\\char` missing argument");
            i = e.text.charCodeAt(0);
          }
        } else n = 10;
        if (n) {
          if (i = qya[e.text], i == null || i >= n) throw new Lm("Invalid base-" + n + " digit " + e.text);
          for (var r; (r = qya[t.future().text]) != null && r < n;) i *= n, i += r, t.popToken();
        }
        return "\\@char{" + i + "}";
      }), K4r = (t, e, n, i) => {
        var r = t.consumeArg().tokens;
        if (r.length !== 1) throw new Lm("\\newcommand's first argument must be a macro name");
        var s = r[0].text,
          o = t.isDefined(s);
        if (o && !e) throw new Lm("\\newcommand{" + s + "} attempting to redefine " + (s + "; use \\renewcommand"));
        if (!o && !n) throw new Lm("\\renewcommand{" + s + "} when command " + s + " does not yet exist; use \\newcommand");
        var a = 0;
        if (r = t.consumeArg().tokens, r.length === 1 && r[0].text === "[") {
          for (var l = "", c = t.expandNextToken(); c.text !== "]" && c.text !== "EOF";) l += c.text, c = t.expandNextToken();
          if (!l.match(/^\s*[0-9]+\s*$/)) throw new Lm("Invalid number of arguments: " + l);
          a = parseInt(l), r = t.consumeArg().tokens;
        }
        return o && i || t.macros.set(s, {
          tokens: r,
          numArgs: a
        }), "";
      }, Nr("\\newcommand", t => K4r(t, !1, !0, !1)), Nr("\\renewcommand", t => K4r(t, !0, !1, !1)), Nr("\\providecommand", t => K4r(t, !0, !0, !0)), Nr("\\message", t => {
        var e = t.consumeArgs(1)[0];
        return console.log(e.reverse().map(n => n.text).join("")), "";
      }), Nr("\\errmessage", t => {
        var e = t.consumeArgs(1)[0];
        return console.error(e.reverse().map(n => n.text).join("")), "";
      }), Nr("\\show", t => {
        var e = t.popToken(),
          n = e.text;
        return console.log(e, t.macros.get(n), krt[n], A4.math[n], A4.text[n]), "";
      }), Nr("\\bgroup", "{"), Nr("\\egroup", "}"), Nr("~", "\\nobreakspace"), Nr("\\lq", "`"), Nr("\\rq", "'"), Nr("\\aa", "\\r a"), Nr("\\AA", "\\r A"), Nr("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`\xA9}"), Nr("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"), Nr("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}"), Nr("\u212C", "\\mathscr{B}"), Nr("\u2130", "\\mathscr{E}"), Nr("\u2131", "\\mathscr{F}"), Nr("\u210B", "\\mathscr{H}"), Nr("\u2110", "\\mathscr{I}"), Nr("\u2112", "\\mathscr{L}"), Nr("\u2133", "\\mathscr{M}"), Nr("\u211B", "\\mathscr{R}"), Nr("\u212D", "\\mathfrak{C}"), Nr("\u210C", "\\mathfrak{H}"), Nr("\u2128", "\\mathfrak{Z}"), Nr("\\Bbbk", "\\Bbb{k}"), Nr("\\llap", "\\mathllap{\\textrm{#1}}"), Nr("\\rlap", "\\mathrlap{\\textrm{#1}}"), Nr("\\clap", "\\mathclap{\\textrm{#1}}"), Nr("\\mathstrut", "\\vphantom{(}"), Nr("\\underbar", "\\underline{\\text{#1}}"), Nr("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}'), Nr("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}"), Nr("\\ne", "\\neq"), Nr("\u2260", "\\neq"), Nr("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}"), Nr("\u2209", "\\notin"), Nr("\u2258", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}"), Nr("\u2259", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}"), Nr("\u225A", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}"), Nr("\u225B", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}"), Nr("\u225D", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}"), Nr("\u225E", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}"), Nr("\u225F", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}"), Nr("\u27C2", "\\perp"), Nr("\u203C", "\\mathclose{!\\mkern-0.8mu!}"), Nr("\u220C", "\\notni"), Nr("\u231C", "\\ulcorner"), Nr("\u231D", "\\urcorner"), Nr("\u231E", "\\llcorner"), Nr("\u231F", "\\lrcorner"), Nr("\xA9", "\\copyright"), Nr("\xAE", "\\textregistered"), Nr("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}'), Nr("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}'), Nr("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}'), Nr("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}'), Nr("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}"), Nr("\u22EE", "\\vdots"), Nr("\\varGamma", "\\mathit{\\Gamma}"), Nr("\\varDelta", "\\mathit{\\Delta}"), Nr("\\varTheta", "\\mathit{\\Theta}"), Nr("\\varLambda", "\\mathit{\\Lambda}"), Nr("\\varXi", "\\mathit{\\Xi}"), Nr("\\varPi", "\\mathit{\\Pi}"), Nr("\\varSigma", "\\mathit{\\Sigma}"), Nr("\\varUpsilon", "\\mathit{\\Upsilon}"), Nr("\\varPhi", "\\mathit{\\Phi}"), Nr("\\varPsi", "\\mathit{\\Psi}"), Nr("\\varOmega", "\\mathit{\\Omega}"), Nr("\\substack", "\\begin{subarray}{c}#1\\end{subarray}"), Nr("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"), Nr("\\boxed", "\\fbox{$\\displaystyle{#1}$}"), Nr("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;"), Nr("\\implies", "\\DOTSB\\;\\Longrightarrow\\;"), Nr("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;"), Nr("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"), Nr("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}"), zya = {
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
      }, jzh = new Set(["bin", "rel"]), Nr("\\dots", function (t) {
        var e = "\\dotso",
          n = t.expandAfterFuture().text;
        return n in zya ? e = zya[n] : (n.slice(0, 4) === "\\not" || n in A4.math && jzh.has(A4.math[n].group)) && (e = "\\dotsb"), e;
      }), Y4r = {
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
      }, Nr("\\dotso", function (t) {
        var e = t.future().text;
        return e in Y4r ? "\\ldots\\," : "\\ldots";
      }), Nr("\\dotsc", function (t) {
        var e = t.future().text;
        return e in Y4r && e !== "," ? "\\ldots\\," : "\\ldots";
      }), Nr("\\cdots", function (t) {
        var e = t.future().text;
        return e in Y4r ? "\\@cdots\\," : "\\@cdots";
      }), Nr("\\dotsb", "\\cdots"), Nr("\\dotsm", "\\cdots"), Nr("\\dotsi", "\\!\\cdots"), Nr("\\dotsx", "\\ldots\\,"), Nr("\\DOTSI", "\\relax"), Nr("\\DOTSB", "\\relax"), Nr("\\DOTSX", "\\relax"), Nr("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"), Nr("\\,", "\\tmspace+{3mu}{.1667em}"), Nr("\\thinspace", "\\,"), Nr("\\>", "\\mskip{4mu}"), Nr("\\:", "\\tmspace+{4mu}{.2222em}"), Nr("\\medspace", "\\:"), Nr("\\;", "\\tmspace+{5mu}{.2777em}"), Nr("\\thickspace", "\\;"), Nr("\\!", "\\tmspace-{3mu}{.1667em}"), Nr("\\negthinspace", "\\!"), Nr("\\negmedspace", "\\tmspace-{4mu}{.2222em}"), Nr("\\negthickspace", "\\tmspace-{5mu}{.277em}"), Nr("\\enspace", "\\kern.5em "), Nr("\\enskip", "\\hskip.5em\\relax"), Nr("\\quad", "\\hskip1em\\relax"), Nr("\\qquad", "\\hskip2em\\relax"), Nr("\\tag", "\\@ifstar\\tag@literal\\tag@paren"), Nr("\\tag@paren", "\\tag@literal{({#1})}"), Nr("\\tag@literal", t => {
        if (t.macros.get("\\df@tag")) throw new Lm("Multiple \\tag");
        return "\\gdef\\df@tag{\\text{#1}}";
      }), Nr("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"), Nr("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"), Nr("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}"), Nr("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"), Nr("\\newline", "\\\\\\relax"), Nr("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}"), Vya = Jm(T5e["Main-Regular"][84][1] - .7 * T5e["Main-Regular"][65][1]), Nr("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + Vya + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}"), Nr("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + Vya + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}"), Nr("\\hspace", "\\@ifstar\\@hspacer\\@hspace"), Nr("\\@hspace", "\\hskip #1\\relax"), Nr("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax"), Nr("\\ordinarycolon", ":"), Nr("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}"), Nr("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'), Nr("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'), Nr("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'), Nr("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'), Nr("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'), Nr("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'), Nr("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'), Nr("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'), Nr("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'), Nr("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'), Nr("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'), Nr("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'), Nr("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'), Nr("\u2237", "\\dblcolon"), Nr("\u2239", "\\eqcolon"), Nr("\u2254", "\\coloneqq"), Nr("\u2255", "\\eqqcolon"), Nr("\u2A74", "\\Coloneqq"), Nr("\\ratio", "\\vcentcolon"), Nr("\\coloncolon", "\\dblcolon"), Nr("\\colonequals", "\\coloneqq"), Nr("\\coloncolonequals", "\\Coloneqq"), Nr("\\equalscolon", "\\eqqcolon"), Nr("\\equalscoloncolon", "\\Eqqcolon"), Nr("\\colonminus", "\\coloneq"), Nr("\\coloncolonminus", "\\Coloneq"), Nr("\\minuscolon", "\\eqcolon"), Nr("\\minuscoloncolon", "\\Eqcolon"), Nr("\\coloncolonapprox", "\\Colonapprox"), Nr("\\coloncolonsim", "\\Colonsim"), Nr("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), Nr("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"), Nr("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), Nr("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"), Nr("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}"), Nr("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}"), Nr("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}"), Nr("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}"), Nr("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}"), Nr("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}"), Nr("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}"), Nr("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}"), Nr("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}"), Nr("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{\u2269}"), Nr("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{\u2268}"), Nr("\\ngeqq", "\\html@mathml{\\@ngeqq}{\u2271}"), Nr("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{\u2271}")