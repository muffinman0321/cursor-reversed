jm({
        type: "sizing",
        names: LRs,
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              breakOnTokenText: n,
              funcName: i,
              parser: r
            } = e,
            s = r.parseExpression(!1, n);
          return {
            type: "sizing",
            mode: r.mode,
            size: LRs.indexOf(i) + 1,
            body: s
          };
        },
        htmlBuilder: dWl,
        mathmlBuilder: (e, t) => {
          var n = t.havingSize(e.size),
            i = Wse(e.body, n),
            r = new xh("mstyle", i);
          return r.setAttribute("mathsize", Qh(n.sizeMultiplier)), r;
        }
      }), jm({
        type: "smash",
        names: ["\\smash"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          allowedInText: !0
        },
        handler: (e, t, n) => {
          var {
              parser: i
            } = e,
            r = !1,
            s = !1,
            o = n[0] && $w(n[0], "ordgroup");
          if (o) for (var a = "", c = 0; c < o.body.length; ++c) {
            var l = o.body[c];
            if (a = CNi(l).text, a === "t") r = !0;else if (a === "b") s = !0;else {
              r = !1, s = !1;
              break;
            }
          } else r = !0, s = !0;
          var u = t[0];
          return {
            type: "smash",
            mode: i.mode,
            body: u,
            smashHeight: r,
            smashDepth: s
          };
        },
        htmlBuilder: (e, t) => {
          var n = Vd([], [Ix(e.body, t)]);
          if (!e.smashHeight && !e.smashDepth) return n;
          if (e.smashHeight && (n.height = 0), e.smashDepth && (n.depth = 0), e.smashHeight && e.smashDepth) return Vd(["mord", "smash"], [n], t);
          if (n.children) for (var i = 0; i < n.children.length; i++) e.smashHeight && (n.children[i].height = 0), e.smashDepth && (n.children[i].depth = 0);
          var r = Ex({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: n
            }]
          });
          return Vd(["mord"], [r], t);
        },
        mathmlBuilder: (e, t) => {
          var n = new xh("mpadded", [OD(e.body, t)]);
          return e.smashHeight && n.setAttribute("height", "0px"), e.smashDepth && n.setAttribute("depth", "0px"), n;
        }
      }), jm({
        type: "sqrt",
        names: ["\\sqrt"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(e, t, n) {
          var {
              parser: i
            } = e,
            r = n[0],
            s = t[0];
          return {
            type: "sqrt",
            mode: i.mode,
            body: s,
            index: r
          };
        },
        htmlBuilder(e, t) {
          var n = Ix(e.body, t.havingCrampedStyle());
          n.height === 0 && (n.height = t.fontMetrics().xHeight), n = zbt(n, t);
          var i = t.fontMetrics(),
            r = i.defaultRuleThickness,
            s = r;
          t.style.id < kS.TEXT.id && (s = t.fontMetrics().xHeight);
          var o = r + s / 4,
            a = n.height + n.depth + o + r,
            {
              span: c,
              ruleWidth: l,
              advanceWidth: u
            } = ZHl(a, t),
            h = c.height - l;
          h > n.height + n.depth + o && (o = (o + h - n.height - n.depth) / 2);
          var p = c.height - n.height - o - l;
          n.style.paddingLeft = Qh(u);
          var g = Ex({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: n,
              wrapperClasses: ["svg-align"]
            }, {
              type: "kern",
              size: -(n.height + p)
            }, {
              type: "elem",
              elem: c
            }, {
              type: "kern",
              size: l
            }]
          });
          if (e.index) {
            var f = t.havingStyle(kS.SCRIPTSCRIPT),
              v = Ix(e.index, f, t),
              b = .6 * (g.height - g.depth),
              y = Ex({
                positionType: "shift",
                positionData: -b,
                children: [{
                  type: "elem",
                  elem: v
                }]
              }),
              w = Vd(["root"], [y]);
            return Vd(["mord", "sqrt"], [w, g], t);
          } else return Vd(["mord", "sqrt"], [g], t);
        },
        mathmlBuilder(e, t) {
          var {
            body: n,
            index: i
          } = e;
          return i ? new xh("mroot", [OD(n, t), OD(i, t)]) : new xh("msqrt", [OD(n, t)]);
        }
      }), NRs = {
        display: kS.DISPLAY,
        text: kS.TEXT,
        script: kS.SCRIPT,
        scriptscript: kS.SCRIPTSCRIPT
      }, jm({
        type: "styling",
        names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(e, t) {
          var {
              breakOnTokenText: n,
              funcName: i,
              parser: r
            } = e,
            s = r.parseExpression(!0, n),
            o = i.slice(1, i.length - 5);
          return {
            type: "styling",
            mode: r.mode,
            style: o,
            body: s
          };
        },
        htmlBuilder(e, t) {
          var n = NRs[e.style],
            i = t.havingStyle(n).withFont("");
          return K$l(e.body, i, t);
        },
        mathmlBuilder(e, t) {
          var n = NRs[e.style],
            i = t.havingStyle(n),
            r = Wse(e.body, i),
            s = new xh("mstyle", r),
            o = {
              display: ["0", "true"],
              text: ["0", "false"],
              script: ["1", "false"],
              scriptscript: ["2", "false"]
            },
            a = o[e.style];
          return s.setAttribute("scriptlevel", a[0]), s.setAttribute("displaystyle", a[1]), s;
        }
      }), hWl = function (t, n) {
        var i = t.base;
        if (i) {
          if (i.type === "op") {
            var r = i.limits && (n.style.size === kS.DISPLAY.size || i.alwaysHandleSupSub);
            return r ? Kbt : null;
          } else if (i.type === "operatorname") {
            var s = i.alwaysHandleSupSub && (n.style.size === kS.DISPLAY.size || i.limits);
            return s ? PRs : null;
          } else {
            if (i.type === "accent") return XDe(i.base) ? zNi : null;
            if (i.type === "horizBrace") {
              var o = !t.sub;
              return o === i.isOver ? ARs : null;
            } else return null;
          }
        } else return null;
      }, Ubt({
        type: "supsub",
        htmlBuilder(e, t) {
          var n = hWl(e, t);
          if (n) return n(e, t);
          var {
              base: i,
              sup: r,
              sub: s
            } = e,
            o = Ix(i, t),
            a,
            c,
            l = t.fontMetrics(),
            u = 0,
            h = 0,
            p = i && XDe(i);
          if (r) {
            var g = t.havingStyle(t.style.sup());
            a = Ix(r, g, t), p || (u = o.height - g.fontMetrics().supDrop * g.sizeMultiplier / t.sizeMultiplier);
          }
          if (s) {
            var f = t.havingStyle(t.style.sub());
            c = Ix(s, f, t), p || (h = o.depth + f.fontMetrics().subDrop * f.sizeMultiplier / t.sizeMultiplier);
          }
          var v;
          t.style === kS.DISPLAY ? v = l.sup1 : t.style.cramped ? v = l.sup3 : v = l.sup2;
          var b = t.sizeMultiplier,
            y = Qh(.5 / l.ptPerEm / b),
            w = null;
          if (c) {
            var E = e.base && e.base.type === "op" && e.base.name && (e.base.name === "\\oiint" || e.base.name === "\\oiiint");
            (o instanceof $se || E) && (w = Qh(-o.italic));
          }
          var x;
          if (a && c) {
            u = Math.max(u, v, a.depth + .25 * l.xHeight), h = Math.max(h, l.sub2);
            var A = l.defaultRuleThickness,
              M = 4 * A;
            if (u - a.depth - (c.height - h) < M) {
              h = M - (u - a.depth) + c.height;
              var D = .8 * l.xHeight - (u - a.depth);
              D > 0 && (u += D, h -= D);
            }
            var L = [{
              type: "elem",
              elem: c,
              shift: h,
              marginRight: y,
              marginLeft: w
            }, {
              type: "elem",
              elem: a,
              shift: -u,
              marginRight: y
            }];
            x = Ex({
              positionType: "individualShift",
              children: L
            });
          } else if (c) {
            h = Math.max(h, l.sub1, c.height - .8 * l.xHeight);
            var O = [{
              type: "elem",
              elem: c,
              marginLeft: w,
              marginRight: y
            }];
            x = Ex({
              positionType: "shift",
              positionData: h,
              children: O
            });
          } else if (a) u = Math.max(u, v, a.depth + .25 * l.xHeight), x = Ex({
            positionType: "shift",
            positionData: -u,
            children: [{
              type: "elem",
              elem: a,
              marginRight: y
            }]
          });else throw new Error("supsub must have either sup or sub.");
          var F = jNi(o, "right") || "mord";
          return Vd([F], [o, Vd(["msupsub"], [x])], t);
        },
        mathmlBuilder(e, t) {
          var n = !1,
            i,
            r;
          e.base && e.base.type === "horizBrace" && (r = !!e.sup, r === e.base.isOver && (n = !0, i = e.base.isOver)), e.base && (e.base.type === "op" || e.base.type === "operatorname") && (e.base.parentIsSupSub = !0);
          var s = [OD(e.base, t)];
          e.sub && s.push(OD(e.sub, t)), e.sup && s.push(OD(e.sup, t));
          var o;
          if (n) o = i ? "mover" : "munder";else if (e.sub) {
            if (e.sup) {
              var l = e.base;
              l && l.type === "op" && l.limits && t.style === kS.DISPLAY || l && l.type === "operatorname" && l.alwaysHandleSupSub && (t.style === kS.DISPLAY || l.limits) ? o = "munderover" : o = "msubsup";
            } else {
              var c = e.base;
              c && c.type === "op" && c.limits && (t.style === kS.DISPLAY || c.alwaysHandleSupSub) || c && c.type === "operatorname" && c.alwaysHandleSupSub && (c.limits || t.style === kS.DISPLAY) ? o = "munder" : o = "msub";
            }
          } else {
            var a = e.base;
            a && a.type === "op" && a.limits && (t.style === kS.DISPLAY || a.alwaysHandleSupSub) || a && a.type === "operatorname" && a.alwaysHandleSupSub && (a.limits || t.style === kS.DISPLAY) ? o = "mover" : o = "msup";
          }
          return new xh(o, s);
        }
      }), Ubt({
        type: "atom",
        htmlBuilder(e, t) {
          return UNi(e.text, e.mode, t, ["m" + e.family]);
        },
        mathmlBuilder(e, t) {
          var n = new xh("mo", [pde(e.text, e.mode)]);
          if (e.family === "bin") {
            var i = qNi(e, t);
            i === "bold-italic" && n.setAttribute("mathvariant", i);
          } else e.family === "punct" ? n.setAttribute("separator", "true") : (e.family === "open" || e.family === "close") && n.setAttribute("stretchy", "false");
          return n;
        }
      }), ORs = {
        mi: "italic",
        mn: "normal",
        mtext: "normal"
      }, Ubt({
        type: "mathord",
        htmlBuilder(e, t) {
          return nIn(e, t, "mathord");
        },
        mathmlBuilder(e, t) {
          var n = new xh("mi", [pde(e.text, e.mode, t)]),
            i = qNi(e, t) || "italic";
          return i !== ORs[n.type] && n.setAttribute("mathvariant", i), n;
        }
      }), Ubt({
        type: "textord",
        htmlBuilder(e, t) {
          return nIn(e, t, "textord");
        },
        mathmlBuilder(e, t) {
          var n = pde(e.text, e.mode, t),
            i = qNi(e, t) || "normal",
            r;
          return e.mode === "text" ? r = new xh("mtext", [n]) : /[0-9]/.test(e.text) ? r = new xh("mn", [n]) : e.text === "\\prime" ? r = new xh("mo", [n]) : r = new xh("mi", [n]), i !== ORs[r.type] && r.setAttribute("mathvariant", i), r;
        }
      }), s2i = {
        "\\nobreak": "nobreak",
        "\\allowbreak": "allowbreak"
      }, o2i = {
        " ": {},
        "\\ ": {},
        "~": {
          className: "nobreak"
        },
        "\\space": {},
        "\\nobreakspace": {
          className: "nobreak"
        }
      }, Ubt({
        type: "spacing",
        htmlBuilder(e, t) {
          if (o2i.hasOwnProperty(e.text)) {
            var n = o2i[e.text].className || "";
            if (e.mode === "text") {
              var i = nIn(e, t, "textord");
              return i.classes.push(n), i;
            } else return Vd(["mspace", n], [UNi(e.text, e.mode, t)], t);
          } else {
            if (s2i.hasOwnProperty(e.text)) return Vd(["mspace", s2i[e.text]], [], t);
            throw new Wh('Unknown type of space "' + e.text + '"');
          }
        },
        mathmlBuilder(e, t) {
          var n;
          if (o2i.hasOwnProperty(e.text)) n = new xh("mtext", [new Y6("\xA0")]);else {
            if (s2i.hasOwnProperty(e.text)) return new xh("mspace");
            throw new Wh('Unknown type of space "' + e.text + '"');
          }
          return n;
        }
      }), FRs = () => {
        var e = new xh("mtd", []);
        return e.setAttribute("width", "50%"), e;
      }, Ubt({
        type: "tag",
        mathmlBuilder(e, t) {
          var n = new xh("mtable", [new xh("mtr", [FRs(), new xh("mtd", [O4e(e.body, t)]), FRs(), new xh("mtd", [O4e(e.tag, t)])])]);
          return n.setAttribute("width", "100%"), n;
        }
      }), BRs = {
        "\\text": void 0,
        "\\textrm": "textrm",
        "\\textsf": "textsf",
        "\\texttt": "texttt",
        "\\textnormal": "textrm"
      }, URs = {
        "\\textbf": "textbf",
        "\\textmd": "textmd"
      }, pWl = {
        "\\textit": "textit",
        "\\textup": "textup"
      }, $Rs = (e, t) => {
        var n = e.font;
        if (n) {
          if (BRs[n]) return t.withTextFontFamily(BRs[n]);
          if (URs[n]) return t.withTextFontWeight(URs[n]);
          if (n === "\\emph") return t.fontShape === "textit" ? t.withTextFontShape("textup") : t.withTextFontShape("textit");
        } else return t;
        return t.withTextFontShape(pWl[n]);
      }, jm({
        type: "text",
        names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler(e, t) {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0];
          return {
            type: "text",
            mode: n.mode,
            body: K6(r),
            font: i
          };
        },
        htmlBuilder(e, t) {
          var n = $Rs(e, t),
            i = a8(e.body, n, !0);
          return Vd(["mord", "text"], i, n);
        },
        mathmlBuilder(e, t) {
          var n = $Rs(e, t);
          return O4e(e.body, n);
        }
      }), jm({
        type: "underline",
        names: ["\\underline"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "underline",
            mode: n.mode,
            body: t[0]
          };
        },
        htmlBuilder(e, t) {
          var n = Ix(e.body, t),
            i = qbt("underline-line", t),
            r = t.fontMetrics().defaultRuleThickness,
            s = Ex({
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
          return Vd(["mord", "underline"], [s], t);
        },
        mathmlBuilder(e, t) {
          var n = new xh("mo", [new Y6("\u203E")]);
          n.setAttribute("stretchy", "true");
          var i = new xh("munder", [OD(e.body, t), n]);
          return i.setAttribute("accentunder", "true"), i;
        }
      }), jm({
        type: "vcenter",
        names: ["\\vcenter"],
        props: {
          numArgs: 1,
          argTypes: ["original"],
          allowedInText: !1
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "vcenter",
            mode: n.mode,
            body: t[0]
          };
        },
        htmlBuilder(e, t) {
          var n = Ix(e.body, t),
            i = t.fontMetrics().axisHeight,
            r = .5 * (n.height - i - (n.depth + i));
          return Ex({
            positionType: "shift",
            positionData: r,
            children: [{
              type: "elem",
              elem: n
            }]
          });
        },
        mathmlBuilder(e, t) {
          var n = new xh("mpadded", [OD(e.body, t)], ["vcenter"]);
          return new xh("mrow", [n]);
        }
      }), jm({
        type: "verb",
        names: ["\\verb"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(e, t, n) {
          throw new Wh("\\verb ended by end of line instead of matching delimiter");
        },
        htmlBuilder(e, t) {
          for (var n = HRs(e), i = [], r = t.havingStyle(t.style.text()), s = 0; s < n.length; s++) {
            var o = n[s];
            o === "~" && (o = "\\textasciitilde"), i.push(SX(o, "Typewriter-Regular", e.mode, r, ["mord", "texttt"]));
          }
          return Vd(["mord", "text"].concat(r.sizingClasses(t)), jAs(i), r);
        },
        mathmlBuilder(e, t) {
          var n = new Y6(HRs(e)),
            i = new xh("mtext", [n]);
          return i.setAttribute("mathvariant", "monospace"), i;
        }
      }), HRs = e => e.body.replace(/ /g, e.star ? "\u2423" : "\xA0"), F4e = KAs, WRs = `[ \r
	]`, mWl = "\\\\[a-zA-Z@]+", gWl = "\\\\[^\uD800-\uDFFF]", fWl = "(" + mWl + ")" + WRs + "*", vWl = `\\\\(
|[ \r	]+
?)[ \r	]*`, a2i = "[\u0300-\u036F]", _Wl = new RegExp(a2i + "+$"), bWl = "(" + WRs + "+)|" + (vWl + "|") + "([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]" + (a2i + "*") + "|[\uD800-\uDBFF][\uDC00-\uDFFF]" + (a2i + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + fWl) + ("|" + gWl + ")"), GRs = class {
        constructor(e, t) {
          this.input = e, this.settings = t, this.tokenRegex = new RegExp(bWl, "g"), this.catcodes = {
            "%": 14,
            "~": 13
          };
        }
        setCatcode(e, t) {
          this.catcodes[e] = t;
        }
        lex() {
          var e = this.input,
            t = this.tokenRegex.lastIndex;
          if (t === e.length) return new w_e("EOF", new mde(this, t, t));
          var n = this.tokenRegex.exec(e);
          if (n === null || n.index !== t) throw new Wh("Unexpected character: '" + e[t] + "'", new w_e(e[t], new mde(this, t, t + 1)));
          var i = n[6] || n[3] || (n[2] ? "\\ " : " ");
          if (this.catcodes[i] === 14) {
            var r = e.indexOf(`
`, this.tokenRegex.lastIndex);
            return r === -1 ? (this.tokenRegex.lastIndex = e.length, this.settings.reportNonstrict("commentAtEnd", "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")) : this.tokenRegex.lastIndex = r + 1, this.lex();
          }
          return new w_e(i, new mde(this, t, this.tokenRegex.lastIndex));
        }
      }, yWl = class {
        constructor(e, t) {
          e === void 0 && (e = {}), t === void 0 && (t = {}), this.current = t, this.builtins = e, this.undefStack = [];
        }
        beginGroup() {
          this.undefStack.push({});
        }
        endGroup() {
          if (this.undefStack.length === 0) throw new Wh("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
          var e = this.undefStack.pop();
          for (var t in e) e.hasOwnProperty(t) && (e[t] == null ? delete this.current[t] : this.current[t] = e[t]);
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
        set(e, t, n) {
          if (n === void 0 && (n = !1), n) {
            for (var i = 0; i < this.undefStack.length; i++) delete this.undefStack[i][e];
            this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = t);
          } else {
            var r = this.undefStack[this.undefStack.length - 1];
            r && !r.hasOwnProperty(e) && (r[e] = this.current[e]);
          }
          t == null ? delete this.current[e] : this.current[e] = t;
        }
      }, SWl = yRs, Li("\\noexpand", function (e) {
        var t = e.popToken();
        return e.isExpandable(t.text) && (t.noexpand = !0, t.treatAsRelax = !0), {
          tokens: [t],
          numArgs: 0
        };
      }), Li("\\expandafter", function (e) {
        var t = e.popToken();
        return e.expandOnce(!0), {
          tokens: [t],
          numArgs: 0
        };
      }), Li("\\@firstoftwo", function (e) {
        var t = e.consumeArgs(2);
        return {
          tokens: t[0],
          numArgs: 0
        };
      }), Li("\\@secondoftwo", function (e) {
        var t = e.consumeArgs(2);
        return {
          tokens: t[1],
          numArgs: 0
        };
      }), Li("\\@ifnextchar", function (e) {
        var t = e.consumeArgs(3);
        e.consumeSpaces();
        var n = e.future();
        return t[0].length === 1 && t[0][0].text === n.text ? {
          tokens: t[1],
          numArgs: 0
        } : {
          tokens: t[2],
          numArgs: 0
        };
      }), Li("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}"), Li("\\TextOrMath", function (e) {
        var t = e.consumeArgs(2);
        return e.mode === "text" ? {
          tokens: t[0],
          numArgs: 0
        } : {
          tokens: t[1],
          numArgs: 0
        };
      }), jRs = {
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
      }, Li("\\char", function (e) {
        var t = e.popToken(),
          n,
          i = 0;
        if (t.text === "'") n = 8, t = e.popToken();else if (t.text === '"') n = 16, t = e.popToken();else if (t.text === "`") {
          if (t = e.popToken(), t.text[0] === "\\") i = t.text.charCodeAt(1);else {
            if (t.text === "EOF") throw new Wh("\\char` missing argument");
            i = t.text.charCodeAt(0);
          }
        } else n = 10;
        if (n) {
          if (i = jRs[t.text], i == null || i >= n) throw new Wh("Invalid base-" + n + " digit " + t.text);
          for (var r; (r = jRs[e.future().text]) != null && r < n;) i *= n, i += r, e.popToken();
        }
        return "\\@char{" + i + "}";
      }), c2i = (e, t, n, i) => {
        var r = e.consumeArg().tokens;
        if (r.length !== 1) throw new Wh("\\newcommand's first argument must be a macro name");
        var s = r[0].text,
          o = e.isDefined(s);
        if (o && !t) throw new Wh("\\newcommand{" + s + "} attempting to redefine " + (s + "; use \\renewcommand"));
        if (!o && !n) throw new Wh("\\renewcommand{" + s + "} when command " + s + " does not yet exist; use \\newcommand");
        var a = 0;
        if (r = e.consumeArg().tokens, r.length === 1 && r[0].text === "[") {
          for (var c = "", l = e.expandNextToken(); l.text !== "]" && l.text !== "EOF";) c += l.text, l = e.expandNextToken();
          if (!c.match(/^\s*[0-9]+\s*$/)) throw new Wh("Invalid number of arguments: " + c);
          a = parseInt(c), r = e.consumeArg().tokens;
        }
        return o && i || e.macros.set(s, {
          tokens: r,
          numArgs: a
        }), "";
      }, Li("\\newcommand", e => c2i(e, !1, !0, !1)), Li("\\renewcommand", e => c2i(e, !0, !1, !1)), Li("\\providecommand", e => c2i(e, !0, !0, !0)), Li("\\message", e => {
        var t = e.consumeArgs(1)[0];
        return console.log(t.reverse().map(n => n.text).join("")), "";
      }), Li("\\errmessage", e => {
        var t = e.consumeArgs(1)[0];
        return console.error(t.reverse().map(n => n.text).join("")), "";
      }), Li("\\show", e => {
        var t = e.popToken(),
          n = t.text;
        return console.log(t, e.macros.get(n), F4e[n], x2.math[n], x2.text[n]), "";
      }), Li("\\bgroup", "{"), Li("\\egroup", "}"), Li("~", "\\nobreakspace"), Li("\\lq", "`"), Li("\\rq", "'"), Li("\\aa", "\\r a"), Li("\\AA", "\\r A"), Li("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`\xA9}"), Li("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"), Li("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}"), Li("\u212C", "\\mathscr{B}"), Li("\u2130", "\\mathscr{E}"), Li("\u2131", "\\mathscr{F}"), Li("\u210B", "\\mathscr{H}"), Li("\u2110", "\\mathscr{I}"), Li("\u2112", "\\mathscr{L}"), Li("\u2133", "\\mathscr{M}"), Li("\u211B", "\\mathscr{R}"), Li("\u212D", "\\mathfrak{C}"), Li("\u210C", "\\mathfrak{H}"), Li("\u2128", "\\mathfrak{Z}"), Li("\\Bbbk", "\\Bbb{k}"), Li("\\llap", "\\mathllap{\\textrm{#1}}"), Li("\\rlap", "\\mathrlap{\\textrm{#1}}"), Li("\\clap", "\\mathclap{\\textrm{#1}}"), Li("\\mathstrut", "\\vphantom{(}"), Li("\\underbar", "\\underline{\\text{#1}}"), Li("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}'), Li("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}"), Li("\\ne", "\\neq"), Li("\u2260", "\\neq"), Li("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}"), Li("\u2209", "\\notin"), Li("\u2258", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}"), Li("\u2259", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}"), Li("\u225A", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}"), Li("\u225B", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}"), Li("\u225D", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}"), Li("\u225E", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}"), Li("\u225F", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}"), Li("\u27C2", "\\perp"), Li("\u203C", "\\mathclose{!\\mkern-0.8mu!}"), Li("\u220C", "\\notni"), Li("\u231C", "\\ulcorner"), Li("\u231D", "\\urcorner"), Li("\u231E", "\\llcorner"), Li("\u231F", "\\lrcorner"), Li("\xA9", "\\copyright"), Li("\xAE", "\\textregistered"), Li("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}'), Li("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}'), Li("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}'), Li("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}'), Li("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}"), Li("\u22EE", "\\vdots"), Li("\\varGamma", "\\mathit{\\Gamma}"), Li("\\varDelta", "\\mathit{\\Delta}"), Li("\\varTheta", "\\mathit{\\Theta}"), Li("\\varLambda", "\\mathit{\\Lambda}"), Li("\\varXi", "\\mathit{\\Xi}"), Li("\\varPi", "\\mathit{\\Pi}"), Li("\\varSigma", "\\mathit{\\Sigma}"), Li("\\varUpsilon", "\\mathit{\\Upsilon}"), Li("\\varPhi", "\\mathit{\\Phi}"), Li("\\varPsi", "\\mathit{\\Psi}"), Li("\\varOmega", "\\mathit{\\Omega}"), Li("\\substack", "\\begin{subarray}{c}#1\\end{subarray}"), Li("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"), Li("\\boxed", "\\fbox{$\\displaystyle{#1}$}"), Li("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;"), Li("\\implies", "\\DOTSB\\;\\Longrightarrow\\;"), Li("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;"), Li("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"), Li("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}"), VRs = {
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
      }, kWl = new Set(["bin", "rel"]), Li("\\dots", function (e) {
        var t = "\\dotso",
          n = e.expandAfterFuture().text;
        return n in VRs ? t = VRs[n] : (n.slice(0, 4) === "\\not" || n in x2.math && kWl.has(x2.math[n].group)) && (t = "\\dotsb"), t;
      }), l2i = {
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
      }, Li("\\dotso", function (e) {
        var t = e.future().text;
        return t in l2i ? "\\ldots\\," : "\\ldots";
      }), Li("\\dotsc", function (e) {
        var t = e.future().text;
        return t in l2i && t !== "," ? "\\ldots\\," : "\\ldots";
      }), Li("\\cdots", function (e) {
        var t = e.future().text;
        return t in l2i ? "\\@cdots\\," : "\\@cdots";
      }), Li("\\dotsb", "\\cdots"), Li("\\dotsm", "\\cdots"), Li("\\dotsi", "\\!\\cdots"), Li("\\dotsx", "\\ldots\\,"), Li("\\DOTSI", "\\relax"), Li("\\DOTSB", "\\relax"), Li("\\DOTSX", "\\relax"), Li("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"), Li("\\,", "\\tmspace+{3mu}{.1667em}"), Li("\\thinspace", "\\,"), Li("\\>", "\\mskip{4mu}"), Li("\\:", "\\tmspace+{4mu}{.2222em}"), Li("\\medspace", "\\:"), Li("\\;", "\\tmspace+{5mu}{.2777em}"), Li("\\thickspace", "\\;"), Li("\\!", "\\tmspace-{3mu}{.1667em}"), Li("\\negthinspace", "\\!"), Li("\\negmedspace", "\\tmspace-{4mu}{.2222em}"), Li("\\negthickspace", "\\tmspace-{5mu}{.277em}"), Li("\\enspace", "\\kern.5em "), Li("\\enskip", "\\hskip.5em\\relax"), Li("\\quad", "\\hskip1em\\relax"), Li("\\qquad", "\\hskip2em\\relax"), Li("\\tag", "\\@ifstar\\tag@literal\\tag@paren"), Li("\\tag@paren", "\\tag@literal{({#1})}"), Li("\\tag@literal", e => {
        if (e.macros.get("\\df@tag")) throw new Wh("Multiple \\tag");
        return "\\gdef\\df@tag{\\text{#1}}";
      }), Li("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"), Li("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"), Li("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}"), Li("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"), Li("\\newline", "\\\\\\relax"), Li("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}"), qRs = Qh(i1e["Main-Regular"][84][1] - .7 * i1e["Main-Regular"][65][1]), Li("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + qRs + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}"), Li("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + qRs + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}"), Li("\\hspace", "\\@ifstar\\@hspacer\\@hspace"), Li("\\@hspace", "\\hskip #1\\relax"), Li("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax"), Li("\\ordinarycolon", ":"), Li("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}"), Li("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'), Li("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'), Li("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'), Li("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'), Li("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'), Li("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'), Li("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'), Li("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'), Li("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'), Li("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'), Li("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'), Li("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'), Li("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'), Li("\u2237", "\\dblcolon"), Li("\u2239", "\\eqcolon"), Li("\u2254", "\\coloneqq"), Li("\u2255", "\\eqqcolon"), Li("\u2A74", "\\Coloneqq"), Li("\\ratio", "\\vcentcolon"), Li("\\coloncolon", "\\dblcolon"), Li("\\colonequals", "\\coloneqq"), Li("\\coloncolonequals", "\\Coloneqq"), Li("\\equalscolon", "\\eqqcolon"), Li("\\equalscoloncolon", "\\Eqqcolon"), Li("\\colonminus", "\\coloneq"), Li("\\coloncolonminus", "\\Coloneq"), Li("\\minuscolon", "\\eqcolon"), Li("\\minuscoloncolon", "\\Eqcolon"), Li("\\coloncolonapprox", "\\Colonapprox"), Li("\\coloncolonsim", "\\Colonsim"), Li("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), Li("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"), Li("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), Li("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"), Li("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}"), Li("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}"), Li("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}"), Li("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}"), Li("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}"), Li("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}"), Li("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}"), Li("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}"), Li("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}"), Li("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{\u2269}"), Li("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{\u2268}"), Li("\\ngeqq", "\\html@mathml{\\@ngeqq}{\u2271}"), Li("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{\u2271}")