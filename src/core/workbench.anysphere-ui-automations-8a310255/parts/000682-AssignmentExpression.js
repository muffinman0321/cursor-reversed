BBt = {
        "\\bigl": {
          mclass: "mopen",
          size: 1
        },
        "\\Bigl": {
          mclass: "mopen",
          size: 2
        },
        "\\biggl": {
          mclass: "mopen",
          size: 3
        },
        "\\Biggl": {
          mclass: "mopen",
          size: 4
        },
        "\\bigr": {
          mclass: "mclose",
          size: 1
        },
        "\\Bigr": {
          mclass: "mclose",
          size: 2
        },
        "\\biggr": {
          mclass: "mclose",
          size: 3
        },
        "\\Biggr": {
          mclass: "mclose",
          size: 4
        },
        "\\bigm": {
          mclass: "mrel",
          size: 1
        },
        "\\Bigm": {
          mclass: "mrel",
          size: 2
        },
        "\\biggm": {
          mclass: "mrel",
          size: 3
        },
        "\\Biggm": {
          mclass: "mrel",
          size: 4
        },
        "\\big": {
          mclass: "mord",
          size: 1
        },
        "\\Big": {
          mclass: "mord",
          size: 2
        },
        "\\bigg": {
          mclass: "mord",
          size: 3
        },
        "\\Bigg": {
          mclass: "mord",
          size: 4
        }
      }, u9r = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "<", ">", "\\langle", "\u27E8", "\\rangle", "\u27E9", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]), i(fge, "checkDelimiter"), ka({
        type: "delimsizing",
        names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
        props: {
          numArgs: 1,
          argTypes: ["primitive"]
        },
        handler: i((r, e) => {
          var a = fge(e[0], r);
          return {
            type: "delimsizing",
            mode: r.parser.mode,
            size: BBt[r.funcName].size,
            mclass: BBt[r.funcName].mclass,
            delim: a.text
          };
        }, "handler"),
        htmlBuilder: i((r, e) => r.delim === "." ? _i([r.mclass]) : FBt(r.delim, r.size, e, r.mode, [r.mclass]), "htmlBuilder"),
        mathmlBuilder: i(r => {
          var e = [];
          r.delim !== "." && e.push(y3(r.delim, r.mode));
          var a = new Ri("mo", e);
          r.mclass === "mopen" || r.mclass === "mclose" ? a.setAttribute("fence", "true") : a.setAttribute("fence", "false"), a.setAttribute("stretchy", "true");
          var s = Wi(hQ[r.size]);
          return a.setAttribute("minsize", s), a.setAttribute("maxsize", s), a;
        }, "mathmlBuilder")
      }), i(Dzt, "assertParsed"), ka({
        type: "leftright-right",
        names: ["\\right"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: i((r, e) => {
          var a = r.parser.gullet.macros.get("\\current@color");
          if (a && typeof a != "string") throw new Fi("\\current@color set to non-string in \\right");
          return {
            type: "leftright-right",
            mode: r.parser.mode,
            delim: fge(e[0], r).text,
            color: a
          };
        }, "handler")
      }), ka({
        type: "leftright",
        names: ["\\left"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: i((r, e) => {
          var a = fge(e[0], r),
            s = r.parser;
          ++s.leftrightDepth;
          var l = s.parseExpression(!1);
          --s.leftrightDepth, s.expect("\\right", !1);
          var u = jc(s.parseFunction(), "leftright-right");
          return {
            type: "leftright",
            mode: s.mode,
            body: l,
            left: a.text,
            right: u.delim,
            rightColor: u.color
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          Dzt(r);
          for (var a = Dg(r.body, e, !0, ["mopen", "mclose"]), s = 0, l = 0, u = !1, p = 0; p < a.length; p++) a[p].isMiddle ? u = !0 : (s = Math.max(a[p].height, s), l = Math.max(a[p].depth, l));
          s *= e.sizeMultiplier, l *= e.sizeMultiplier;
          var m;
          if (r.left === "." ? m = mQ(e, ["mopen"]) : m = Eje(r.left, s, l, e, r.mode, ["mopen"]), a.unshift(m), u) for (var b = 1; b < a.length; b++) {
            var g = a[b],
              _ = g.isMiddle;
            _ && (a[b] = Eje(_.delim, s, l, _.options, r.mode, []));
          }
          var k;
          if (r.right === ".") k = mQ(e, ["mclose"]);else {
            var x = r.rightColor ? e.withColor(r.rightColor) : e;
            k = Eje(r.right, s, l, x, r.mode, ["mclose"]);
          }
          return a.push(k), _i(["minner"], a, e);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          Dzt(r);
          var a = cv(r.body, e);
          if (r.left !== ".") {
            var s = new Ri("mo", [y3(r.left, r.mode)]);
            s.setAttribute("fence", "true"), a.unshift(s);
          }
          if (r.right !== ".") {
            var l = new Ri("mo", [y3(r.right, r.mode)]);
            l.setAttribute("fence", "true"), r.rightColor && l.setAttribute("mathcolor", r.rightColor), a.push(l);
          }
          return fje(a);
        }, "mathmlBuilder")
      }), ka({
        type: "middle",
        names: ["\\middle"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: i((r, e) => {
          var a = fge(e[0], r);
          if (!r.parser.leftrightDepth) throw new Fi("\\middle without preceding \\left", a);
          return {
            type: "middle",
            mode: r.parser.mode,
            delim: a.text
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a;
          if (r.delim === ".") a = mQ(e, []);else {
            a = FBt(r.delim, 1, e, r.mode, []);
            var s = {
              delim: r.delim,
              options: e
            };
            a.isMiddle = s;
          }
          return a;
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = r.delim === "\\vert" || r.delim === "|" ? y3("|", "text") : y3(r.delim, r.mode),
            s = new Ri("mo", [a]);
          return s.setAttribute("fence", "true"), s.setAttribute("lspace", "0.05em"), s.setAttribute("rspace", "0.05em"), s;
        }, "mathmlBuilder")
      }), jge = i((r, e) => {
        var a = fq(qu(r.body, e), e),
          s = r.label.slice(1),
          l = e.sizeMultiplier,
          u,
          p = 0,
          m = t8(r.body);
        if (s === "sout") u = _i(["stretchy", "sout"]), u.height = e.fontMetrics().defaultRuleThickness / l, p = -.5 * e.fontMetrics().xHeight;else if (s === "phase") {
          var b = Ym({
              number: .6,
              unit: "pt"
            }, e),
            g = Ym({
              number: .35,
              unit: "ex"
            }, e),
            _ = e.havingBaseSizing();
          l = l / _.sizeMultiplier;
          var k = a.height + a.depth + b + g;
          a.style.paddingLeft = Wi(k / 2 + b);
          var x = Math.floor(1e3 * k * l),
            C = w7r(x),
            E = new r8([new h$("phase", C)], {
              width: "400em",
              height: Wi(x / 1e3),
              viewBox: "0 0 400000 " + x,
              preserveAspectRatio: "xMinYMin slice"
            });
          u = b$(["hide-tail"], [E], e), u.style.height = Wi(k), p = a.depth + b + g;
        } else {
          /cancel/.test(s) ? m || a.classes.push("cancel-pad") : s === "angl" ? a.classes.push("anglpad") : a.classes.push("boxpad");
          var A = 0,
            $ = 0,
            I = 0;
          /box/.test(s) ? (I = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness), A = e.fontMetrics().fboxsep + (s === "colorbox" ? 0 : I), $ = A) : s === "angl" ? (I = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), A = 4 * I, $ = Math.max(0, .25 - a.depth)) : (A = m ? .2 : 0, $ = A), u = X7r(a, s, A, $, e), /fbox|boxed|fcolorbox/.test(s) ? (u.style.borderStyle = "solid", u.style.borderWidth = Wi(I)) : s === "angl" && I !== .049 && (u.style.borderTopWidth = Wi(I), u.style.borderRightWidth = Wi(I)), p = a.depth + $, r.backgroundColor && (u.style.backgroundColor = r.backgroundColor, r.borderColor && (u.style.borderColor = r.borderColor));
        }
        var R;
        if (r.backgroundColor) R = Bu({
          positionType: "individualShift",
          children: [{
            type: "elem",
            elem: u,
            shift: p
          }, {
            type: "elem",
            elem: a,
            shift: 0
          }]
        });else {
          var M = /cancel|phase/.test(s) ? ["svg-align"] : [];
          R = Bu({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: a,
              shift: 0
            }, {
              type: "elem",
              elem: u,
              shift: p,
              wrapperClasses: M
            }]
          });
        }
        return /cancel/.test(s) && (R.height = a.height, R.depth = a.depth), /cancel/.test(s) && !m ? _i(["mord", "cancel-lap"], [R], e) : _i(["mord"], [R], e);
      }, "htmlBuilder$7"), Lge = i((r, e) => {
        var a = 0,
          s = new Ri(r.label.includes("colorbox") ? "mpadded" : "menclose", [ap(r.body, e)]);
        switch (r.label) {
          case "\\cancel":
            s.setAttribute("notation", "updiagonalstrike");
            break;
          case "\\bcancel":
            s.setAttribute("notation", "downdiagonalstrike");
            break;
          case "\\phase":
            s.setAttribute("notation", "phasorangle");
            break;
          case "\\sout":
            s.setAttribute("notation", "horizontalstrike");
            break;
          case "\\fbox":
            s.setAttribute("notation", "box");
            break;
          case "\\angl":
            s.setAttribute("notation", "actuarial");
            break;
          case "\\fcolorbox":
          case "\\colorbox":
            if (a = e.fontMetrics().fboxsep * e.fontMetrics().ptPerEm, s.setAttribute("width", "+" + 2 * a + "pt"), s.setAttribute("height", "+" + 2 * a + "pt"), s.setAttribute("lspace", a + "pt"), s.setAttribute("voffset", a + "pt"), r.label === "\\fcolorbox") {
              var l = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness);
              s.setAttribute("style", "border: " + Wi(l) + " solid " + r.borderColor);
            }
            break;
          case "\\xcancel":
            s.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
            break;
        }
        return r.backgroundColor && s.setAttribute("mathbackground", r.backgroundColor), s;
      }, "mathmlBuilder$6"), ka({
        type: "enclose",
        names: ["\\colorbox"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "text"]
        },
        handler(r, e, a) {
          var {
              parser: s,
              funcName: l
            } = r,
            u = jc(e[0], "color-token").color,
            p = e[1];
          return {
            type: "enclose",
            mode: s.mode,
            label: l,
            backgroundColor: u,
            body: p
          };
        },
        htmlBuilder: jge,
        mathmlBuilder: Lge
      }), ka({
        type: "enclose",
        names: ["\\fcolorbox"],
        props: {
          numArgs: 3,
          allowedInText: !0,
          argTypes: ["color", "color", "text"]
        },
        handler(r, e, a) {
          var {
              parser: s,
              funcName: l
            } = r,
            u = jc(e[0], "color-token").color,
            p = jc(e[1], "color-token").color,
            m = e[2];
          return {
            type: "enclose",
            mode: s.mode,
            label: l,
            backgroundColor: p,
            borderColor: u,
            body: m
          };
        },
        htmlBuilder: jge,
        mathmlBuilder: Lge
      }), ka({
        type: "enclose",
        names: ["\\fbox"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !0
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "enclose",
            mode: a.mode,
            label: "\\fbox",
            body: e[0]
          };
        }
      }), ka({
        type: "enclose",
        names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"],
        props: {
          numArgs: 1
        },
        handler(r, e) {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0];
          return {
            type: "enclose",
            mode: a.mode,
            label: s,
            body: l
          };
        },
        htmlBuilder: jge,
        mathmlBuilder: Lge
      }), ka({
        type: "enclose",
        names: ["\\sout"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(r, e) {
          var {
            parser: a,
            funcName: s
          } = r;
          a.mode === "math" && a.settings.reportNonstrict("mathVsSout", "LaTeX's \\sout works only in text mode");
          var l = e[0];
          return {
            type: "enclose",
            mode: a.mode,
            label: s,
            body: l
          };
        },
        htmlBuilder: jge,
        mathmlBuilder: Lge
      }), ka({
        type: "enclose",
        names: ["\\angl"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !1
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "enclose",
            mode: a.mode,
            label: "\\angl",
            body: e[0]
          };
        }
      }), qBt = {}, i(RC, "defineEnvironment"), UBt = {}, i(gt, "defineMacro"), GBt = class jdi {
        constructor(e, a, s) {
          this.lexer = e, this.start = a, this.end = s;
        }
        static range(e, a) {
          return a ? !e || !e.loc || !a.loc || e.loc.lexer !== a.loc.lexer ? null : new jdi(e.loc.lexer, e.loc.start, a.loc.end) : e && e.loc;
        }
      }, i(GBt, "SourceLocation"), w3 = GBt, WBt = class Ldi {
        constructor(e, a) {
          this.text = e, this.loc = a;
        }
        range(e, a) {
          return new Ldi(a, w3.range(this, e));
        }
      }, i(WBt, "Token"), J4 = WBt, i(Fzt, "getHLines"), Dge = i(r => {
        var e = r.parser.settings;
        if (!e.displayMode) throw new Fi("{" + r.envName + "} can be used only in display mode.");
      }, "validateAmsEnvironmentContext"), d9r = new Set(["gather", "gather*"]), i(VPe, "getAutoTag"), i(p$, "parseArray"), i(ZPe, "dCellStyle"), jC = i(function (e, a) {
        var s,
          l,
          u = e.body.length,
          p = e.hLinesBeforeRow,
          m = 0,
          b = new Array(u),
          g = [],
          _ = Math.max(a.fontMetrics().arrayRuleWidth, a.minRuleThickness),
          k = 1 / a.fontMetrics().ptPerEm,
          x = 5 * k;
        if (e.colSeparationType && e.colSeparationType === "small") {
          var C = a.havingStyle(nc.SCRIPT).sizeMultiplier;
          x = .2778 * (C / a.sizeMultiplier);
        }
        var E = e.colSeparationType === "CD" ? Ym({
            number: 3,
            unit: "ex"
          }, a) : 12 * k,
          A = 3 * k,
          $ = e.arraystretch * E,
          I = .7 * $,
          R = .3 * $,
          M = 0;
        function P(re) {
          for (var Je = 0; Je < re.length; ++Je) Je > 0 && (M += .25), g.push({
            pos: M,
            isDashed: re[Je]
          });
        }
        for (i(P, "setHLinePos"), P(p[0]), s = 0; s < e.body.length; ++s) {
          var j = e.body[s],
            L = I,
            z = R;
          m < j.length && (m = j.length);
          var B = new Array(j.length);
          for (l = 0; l < j.length; ++l) {
            var F = qu(j[l], a);
            z < F.depth && (z = F.depth), L < F.height && (L = F.height), B[l] = F;
          }
          var q = e.rowGaps[s],
            H = 0;
          q && (H = Ym(q, a), H > 0 && (H += R, z < H && (z = H), H = 0)), e.addJot && s < e.body.length - 1 && (z += A), B.height = L, B.depth = z, M += L, B.pos = M, M += z + H, b[s] = B, P(p[s + 1]);
        }
        var Z = M / 2 + a.fontMetrics().axisHeight,
          V = e.cols || [],
          K = [],
          X,
          J,
          te = [];
        if (e.tags && e.tags.some(re => re)) for (s = 0; s < u; ++s) {
          var ne = b[s],
            ie = ne.pos - Z,
            W = e.tags[s],
            oe = void 0;
          W === !0 ? oe = _i(["eqn-num"], [], a) : W === !1 ? oe = _i([], [], a) : oe = _i([], Dg(W, a, !0), a), oe.depth = ne.depth, oe.height = ne.height, te.push({
            type: "elem",
            elem: oe,
            shift: ie
          });
        }
        for (l = 0, J = 0; l < m || J < V.length; ++l, ++J) {
          for (var le, Q = V[J], ce = !0; ((de = Q) == null ? void 0 : de.type) === "separator";) {
            var de;
            if (ce || (X = _i(["arraycolsep"], []), X.style.width = Wi(a.fontMetrics().doubleRuleSep), K.push(X)), Q.separator === "|" || Q.separator === ":") {
              var pe = Q.separator === "|" ? "solid" : "dashed",
                ye = _i(["vertical-separator"], [], a);
              ye.style.height = Wi(M), ye.style.borderRightWidth = Wi(_), ye.style.borderRightStyle = pe, ye.style.margin = "0 " + Wi(-_ / 2);
              var ue = M - Z;
              ue && (ye.style.verticalAlign = Wi(-ue)), K.push(ye);
            } else throw new Fi("Invalid separator type: " + Q.separator);
            J++, Q = V[J], ce = !1;
          }
          if (!(l >= m)) {
            var ge = void 0;
            if (l > 0 || e.hskipBeforeAndAfter) {
              var we, Ce;
              ge = (we = (Ce = Q) == null ? void 0 : Ce.pregap) != null ? we : x, ge !== 0 && (X = _i(["arraycolsep"], []), X.style.width = Wi(ge), K.push(X));
            }
            var Ae = [];
            for (s = 0; s < u; ++s) {
              var Se = b[s],
                je = Se[l];
              if (je) {
                var He = Se.pos - Z;
                je.depth = Se.depth, je.height = Se.height, Ae.push({
                  type: "elem",
                  elem: je,
                  shift: He
                });
              }
            }
            var Ue = Bu({
                positionType: "individualShift",
                children: Ae
              }),
              et = _i(["col-align-" + (((le = Q) == null ? void 0 : le.align) || "c")], [Ue]);
            if (K.push(et), l < m - 1 || e.hskipBeforeAndAfter) {
              var ut, nt;
              ge = (ut = (nt = Q) == null ? void 0 : nt.postgap) != null ? ut : x, ge !== 0 && (X = _i(["arraycolsep"], []), X.style.width = Wi(ge), K.push(X));
            }
          }
        }
        var Ve = _i(["mtable"], K);
        if (g.length > 0) {
          for (var Ie = mq("hline", a, _), De = mq("hdashline", a, _), Ze = [{
              type: "elem",
              elem: Ve,
              shift: 0
            }]; g.length > 0;) {
            var Ge = g.pop(),
              at = Ge.pos - Z;
            Ge.isDashed ? Ze.push({
              type: "elem",
              elem: De,
              shift: at
            }) : Ze.push({
              type: "elem",
              elem: Ie,
              shift: at
            });
          }
          Ve = Bu({
            positionType: "individualShift",
            children: Ze
          });
        }
        if (te.length === 0) return _i(["mord"], [Ve], a);
        var Me = Bu({
            positionType: "individualShift",
            children: te
          }),
          We = _i(["tag"], [Me], a);
        return a8([Ve, We]);
      }, "htmlBuilder"), p9r = {
        c: "center ",
        l: "left ",
        r: "right "
      }, LC = i(function (e, a) {
        for (var s = [], l = new Ri("mtd", [], ["mtr-glue"]), u = new Ri("mtd", [], ["mml-eqn-num"]), p = 0; p < e.body.length; p++) {
          for (var m = e.body[p], b = [], g = 0; g < m.length; g++) b.push(new Ri("mtd", [ap(m[g], a)]));
          e.tags && e.tags[p] && (b.unshift(l), b.push(l), e.leqno ? b.unshift(u) : b.push(u)), s.push(new Ri("mtr", b));
        }
        var _ = new Ri("mtable", s),
          k = e.arraystretch === .5 ? .1 : .16 + e.arraystretch - 1 + (e.addJot ? .09 : 0);
        _.setAttribute("rowspacing", Wi(k));
        var x = "",
          C = "";
        if (e.cols && e.cols.length > 0) {
          var E = e.cols,
            A = "",
            $ = !1,
            I = 0,
            R = E.length;
          E[0].type === "separator" && (x += "top ", I = 1), E[E.length - 1].type === "separator" && (x += "bottom ", R -= 1);
          for (var M = I; M < R; M++) {
            var P = E[M];
            P.type === "align" ? (C += p9r[P.align], $ && (A += "none "), $ = !0) : P.type === "separator" && $ && (A += P.separator === "|" ? "solid " : "dashed ", $ = !1);
          }
          _.setAttribute("columnalign", C.trim()), /[sd]/.test(A) && _.setAttribute("columnlines", A.trim());
        }
        if (e.colSeparationType === "align") {
          for (var j = e.cols || [], L = "", z = 1; z < j.length; z++) L += z % 2 ? "0em " : "1em ";
          _.setAttribute("columnspacing", L.trim());
        } else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? _.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? _.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? _.setAttribute("columnspacing", "0.5em") : _.setAttribute("columnspacing", "1em");
        var B = "",
          F = e.hLinesBeforeRow;
        x += F[0].length > 0 ? "left " : "", x += F[F.length - 1].length > 0 ? "right " : "";
        for (var q = 1; q < F.length - 1; q++) B += F[q].length === 0 ? "none " : F[q][0] ? "dashed " : "solid ";
        return /[sd]/.test(B) && _.setAttribute("rowlines", B.trim()), x !== "" && (_ = new Ri("menclose", [_]), _.setAttribute("notation", x.trim())), e.arraystretch && e.arraystretch < 1 && (_ = new Ri("mstyle", [_]), _.setAttribute("scriptlevel", "1")), _;
      }, "mathmlBuilder"), HBt = i(function (e, a) {
        e.envName.includes("ed") || Dge(e);
        var s = [],
          l = e.envName.includes("at") ? "alignat" : "align",
          u = e.envName === "split",
          p = p$(e.parser, {
            cols: s,
            addJot: !0,
            autoTag: u ? void 0 : VPe(e.envName),
            emptySingleRow: !0,
            colSeparationType: l,
            maxNumCols: u ? 2 : void 0,
            leqno: e.parser.settings.leqno
          }, "display"),
          m = 0,
          b = 0,
          g = {
            type: "ordgroup",
            mode: e.mode,
            body: []
          };
        if (a[0] && a[0].type === "ordgroup") {
          for (var _ = "", k = 0; k < a[0].body.length; k++) {
            var x = jc(a[0].body[k], "textord");
            _ += x.text;
          }
          m = Number(_), b = m * 2;
        }
        var C = !b;
        p.body.forEach(function (I) {
          for (var R = 1; R < I.length; R += 2) {
            var M = jc(I[R], "styling"),
              P = jc(M.body[0], "ordgroup");
            P.body.unshift(g);
          }
          if (C) b < I.length && (b = I.length);else {
            var j = I.length / 2;
            if (m < j) throw new Fi("Too many math in a row: " + ("expected " + m + ", but got " + j), I[0]);
          }
        });
        for (var E = 0; E < b; ++E) {
          var A = "r",
            $ = 0;
          E % 2 === 1 ? A = "l" : E > 0 && C && ($ = 1), s[E] = {
            type: "align",
            align: A,
            pregap: $,
            postgap: 0
          };
        }
        return p.colSeparationType = C ? "align" : "alignat", p;
      }, "alignedHandler"), RC({
        type: "array",
        names: ["array", "darray"],
        props: {
          numArgs: 1
        },
        handler(r, e) {
          var a = mge(e[0]),
            s = a ? [e[0]] : jc(e[0], "ordgroup").body,
            l = s.map(function (p) {
              var m = pge(p),
                b = m.text;
              if ("lcr".includes(b)) return {
                type: "align",
                align: b
              };
              if (b === "|") return {
                type: "separator",
                separator: "|"
              };
              if (b === ":") return {
                type: "separator",
                separator: ":"
              };
              throw new Fi("Unknown column alignment: " + b, p);
            }),
            u = {
              cols: l,
              hskipBeforeAndAfter: !0,
              maxNumCols: l.length
            };
          return p$(r.parser, u, ZPe(r.envName));
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"],
        props: {
          numArgs: 0
        },
        handler(r) {
          var e = {
              matrix: null,
              pmatrix: ["(", ")"],
              bmatrix: ["[", "]"],
              Bmatrix: ["\\{", "\\}"],
              vmatrix: ["|", "|"],
              Vmatrix: ["\\Vert", "\\Vert"]
            }[r.envName.replace("*", "")],
            a = "c",
            s = {
              hskipBeforeAndAfter: !1,
              cols: [{
                type: "align",
                align: a
              }]
            };
          if (r.envName.charAt(r.envName.length - 1) === "*") {
            var l = r.parser;
            if (l.consumeSpaces(), l.fetch().text === "[") {
              if (l.consume(), l.consumeSpaces(), a = l.fetch().text, !"lcr".includes(a)) throw new Fi("Expected l or c or r", l.nextToken);
              l.consume(), l.consumeSpaces(), l.expect("]"), l.consume(), s.cols = [{
                type: "align",
                align: a
              }];
            }
          }
          var u = p$(r.parser, s, ZPe(r.envName)),
            p = Math.max(0, ...u.body.map(m => m.length));
          return u.cols = new Array(p).fill({
            type: "align",
            align: a
          }), e ? {
            type: "leftright",
            mode: r.mode,
            body: [u],
            left: e[0],
            right: e[1],
            rightColor: void 0
          } : u;
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["smallmatrix"],
        props: {
          numArgs: 0
        },
        handler(r) {
          var e = {
              arraystretch: .5
            },
            a = p$(r.parser, e, "script");
          return a.colSeparationType = "small", a;
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["subarray"],
        props: {
          numArgs: 1
        },
        handler(r, e) {
          var a = mge(e[0]),
            s = a ? [e[0]] : jc(e[0], "ordgroup").body,
            l = s.map(function (m) {
              var b = pge(m),
                g = b.text;
              if ("lc".includes(g)) return {
                type: "align",
                align: g
              };
              throw new Fi("Unknown column alignment: " + g, m);
            });
          if (l.length > 1) throw new Fi("{subarray} can contain only one column");
          var u = {
              cols: l,
              hskipBeforeAndAfter: !1,
              arraystretch: .5
            },
            p = p$(r.parser, u, "script");
          if (p.body.length > 0 && p.body[0].length > 1) throw new Fi("{subarray} can contain only one column");
          return p;
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["cases", "dcases", "rcases", "drcases"],
        props: {
          numArgs: 0
        },
        handler(r) {
          var e = {
              arraystretch: 1.2,
              cols: [{
                type: "align",
                align: "l",
                pregap: 0,
                postgap: 1
              }, {
                type: "align",
                align: "l",
                pregap: 0,
                postgap: 0
              }]
            },
            a = p$(r.parser, e, ZPe(r.envName));
          return {
            type: "leftright",
            mode: r.mode,
            body: [a],
            left: r.envName.includes("r") ? "." : "\\{",
            right: r.envName.includes("r") ? "\\}" : ".",
            rightColor: void 0
          };
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["align", "align*", "aligned", "split"],
        props: {
          numArgs: 0
        },
        handler: HBt,
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["gathered", "gather", "gather*"],
        props: {
          numArgs: 0
        },
        handler(r) {
          d9r.has(r.envName) && Dge(r);
          var e = {
            cols: [{
              type: "align",
              align: "c"
            }],
            addJot: !0,
            colSeparationType: "gather",
            autoTag: VPe(r.envName),
            emptySingleRow: !0,
            leqno: r.parser.settings.leqno
          };
          return p$(r.parser, e, "display");
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["alignat", "alignat*", "alignedat"],
        props: {
          numArgs: 1
        },
        handler: HBt,
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["equation", "equation*"],
        props: {
          numArgs: 0
        },
        handler(r) {
          Dge(r);
          var e = {
            autoTag: VPe(r.envName),
            emptySingleRow: !0,
            singleRow: !0,
            maxNumCols: 1,
            leqno: r.parser.settings.leqno
          };
          return p$(r.parser, e, "display");
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), RC({
        type: "array",
        names: ["CD"],
        props: {
          numArgs: 0
        },
        handler(r) {
          return Dge(r), n7r(r.parser);
        },
        htmlBuilder: jC,
        mathmlBuilder: LC
      }), gt("\\nonumber", "\\gdef\\@eqnsw{0}"), gt("\\notag", "\\nonumber"), ka({
        type: "text",
        names: ["\\hline", "\\hdashline"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !0
        },
        handler(r, e) {
          throw new Fi(r.funcName + " valid only within array environment");
        }
      }), VBt = qBt, ka({
        type: "environment",
        names: ["\\begin", "\\end"],
        props: {
          numArgs: 1,
          argTypes: ["text"]
        },
        handler(r, e) {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0];
          if (l.type !== "ordgroup") throw new Fi("Invalid environment name", l);
          for (var u = "", p = 0; p < l.body.length; ++p) u += jc(l.body[p], "textord").text;
          if (s === "\\begin") {
            if (!VBt.hasOwnProperty(u)) throw new Fi("No such environment: " + u, l);
            var m = VBt[u],
              {
                args: b,
                optArgs: g
              } = a.parseArguments("\\begin{" + u + "}", m),
              _ = {
                mode: a.mode,
                envName: u,
                parser: a
              },
              k = m.handler(_, b, g);
            a.expect("\\end", !1);
            var x = a.nextToken,
              C = jc(a.parseFunction(), "environment");
            if (C.name !== u) throw new Fi("Mismatch: \\begin{" + u + "} matched by \\end{" + C.name + "}", x);
            return k;
          }
          return {
            type: "environment",
            mode: a.mode,
            name: u,
            nameGroup: l
          };
        }
      }), ZBt = i((r, e) => {
        var a = r.font,
          s = e.withFont(a);
        return qu(r.body, s);
      }, "htmlBuilder$5"), KBt = i((r, e) => {
        var a = r.font,
          s = e.withFont(a);
        return ap(r.body, s);
      }, "mathmlBuilder$4"), XBt = {
        "\\Bbb": "\\mathbb",
        "\\bold": "\\mathbf",
        "\\frak": "\\mathfrak",
        "\\bm": "\\boldsymbol"
      }, ka({
        type: "font",
        names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"],
        props: {
          numArgs: 1,
          allowedInArgument: !0
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s
            } = r,
            l = $ge(e[0]),
            u = s;
          return u in XBt && (u = XBt[u]), {
            type: "font",
            mode: a.mode,
            font: u.slice(1),
            body: l
          };
        }, "handler"),
        htmlBuilder: ZBt,
        mathmlBuilder: KBt
      }), ka({
        type: "mclass",
        names: ["\\boldsymbol", "\\bm"],
        props: {
          numArgs: 1
        },
        handler: i((r, e) => {
          var {
              parser: a
            } = r,
            s = e[0];
          return {
            type: "mclass",
            mode: a.mode,
            mclass: Mge(s),
            body: [{
              type: "font",
              mode: a.mode,
              font: "boldsymbol",
              body: s
            }],
            isCharacterBox: t8(s)
          };
        }, "handler")
      }), ka({
        type: "font",
        names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s,
              breakOnTokenText: l
            } = r,
            {
              mode: u
            } = a,
            p = a.parseExpression(!0, l),
            m = "math" + s.slice(1);
          return {
            type: "font",
            mode: u,
            font: m,
            body: {
              type: "ordgroup",
              mode: a.mode,
              body: p
            }
          };
        }, "handler"),
        htmlBuilder: ZBt,
        mathmlBuilder: KBt
      })