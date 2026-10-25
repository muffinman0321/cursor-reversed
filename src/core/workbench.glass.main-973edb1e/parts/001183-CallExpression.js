sv({
        type: "leftright",
        names: ["\\left"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          var n = m4r(e[0], t),
            i = t.parser;
          ++i.leftrightDepth;
          var r = i.parseExpression(!1);
          --i.leftrightDepth, i.expect("\\right", !1);
          var s = jT(i.parseFunction(), "leftright-right");
          return {
            type: "leftright",
            mode: i.mode,
            body: r,
            left: n.text,
            right: s.delim,
            rightColor: s.color
          };
        },
        htmlBuilder: (t, e) => {
          uqh(t);
          for (var n = qz(t.body, e, !0, ["mopen", "mclose"]), i = 0, r = 0, s = !1, o = 0; o < n.length; o++) n[o].isMiddle ? s = !0 : (i = Math.max(n[o].height, i), r = Math.max(n[o].depth, r));
          i *= e.sizeMultiplier, r *= e.sizeMultiplier;
          var a;
          if (t.left === "." ? a = ckn(e, ["mopen"]) : a = W4r(t.left, i, r, e, t.mode, ["mopen"]), n.unshift(a), s) for (var l = 1; l < n.length; l++) {
            var c = n[l],
              u = c.isMiddle;
            u && (n[l] = W4r(u.delim, i, r, u.options, t.mode, []));
          }
          var d;
          if (t.right === ".") d = ckn(e, ["mclose"]);else {
            var h = t.rightColor ? e.withColor(t.rightColor) : e;
            d = W4r(t.right, i, r, h, t.mode, ["mclose"]);
          }
          return n.push(d), Ap(["minner"], n, e);
        },
        mathmlBuilder: (t, e) => {
          uqh(t);
          var n = b_e(t.body, e);
          if (t.left !== ".") {
            var i = new pm("mo", [X0e(t.left, t.mode)]);
            i.setAttribute("fence", "true"), n.unshift(i);
          }
          if (t.right !== ".") {
            var r = new pm("mo", [X0e(t.right, t.mode)]);
            r.setAttribute("fence", "true"), t.rightColor && r.setAttribute("mathcolor", t.rightColor), n.push(r);
          }
          return P4r(n);
        }
      }), sv({
        type: "middle",
        names: ["\\middle"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          var n = m4r(e[0], t);
          if (!t.parser.leftrightDepth) throw new Lm("\\middle without preceding \\left", n);
          return {
            type: "middle",
            mode: t.parser.mode,
            delim: n.text
          };
        },
        htmlBuilder: (t, e) => {
          var n;
          if (t.delim === ".") n = ckn(e, []);else {
            n = gya(t.delim, 1, e, t.mode, []);
            var i = {
              delim: t.delim,
              options: e
            };
            n.isMiddle = i;
          }
          return n;
        },
        mathmlBuilder: (t, e) => {
          var n = t.delim === "\\vert" || t.delim === "|" ? X0e("|", "text") : X0e(t.delim, t.mode),
            i = new pm("mo", [n]);
          return i.setAttribute("fence", "true"), i.setAttribute("lspace", "0.05em"), i.setAttribute("rspace", "0.05em"), i;
        }
      }), Kfi = (t, e) => {
        var n = b$t(bM(t.body, e), e),
          i = t.label.slice(1),
          r = e.sizeMultiplier,
          s,
          o = 0,
          a = OWe(t.body);
        if (i === "sout") s = Ap(["stretchy", "sout"]), s.height = e.fontMetrics().defaultRuleThickness / r, o = -.5 * e.fontMetrics().xHeight;else if (i === "phase") {
          var l = bB({
              number: .6,
              unit: "pt"
            }, e),
            c = bB({
              number: .35,
              unit: "ex"
            }, e),
            u = e.havingBaseSizing();
          r = r / u.sizeMultiplier;
          var d = n.height + n.depth + l + c;
          n.style.paddingLeft = Jm(d / 2 + l);
          var h = Math.floor(1e3 * d * r),
            p = Aqh(h),
            f = new BWe([new _rt("phase", p)], {
              width: "400em",
              height: Jm(h / 1e3),
              viewBox: "0 0 400000 " + h,
              preserveAspectRatio: "xMinYMin slice"
            });
          s = yrt(["hide-tail"], [f], e), s.style.height = Jm(d), o = n.depth + l + c;
        } else {
          /cancel/.test(i) ? a || n.classes.push("cancel-pad") : i === "angl" ? n.classes.push("anglpad") : n.classes.push("boxpad");
          var g = 0,
            _ = 0,
            b = 0;
          /box/.test(i) ? (b = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness), g = e.fontMetrics().fboxsep + (i === "colorbox" ? 0 : b), _ = g) : i === "angl" ? (b = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), g = 4 * b, _ = Math.max(0, .25 - n.depth)) : (g = a ? .2 : 0, _ = g), s = ozh(n, i, g, _, e), /fbox|boxed|fcolorbox/.test(i) ? (s.style.borderStyle = "solid", s.style.borderWidth = Jm(b)) : i === "angl" && b !== .049 && (s.style.borderTopWidth = Jm(b), s.style.borderRightWidth = Jm(b)), o = n.depth + _, t.backgroundColor && (s.style.backgroundColor = t.backgroundColor, t.borderColor && (s.style.borderColor = t.borderColor));
        }
        var y;
        if (t.backgroundColor) y = _M({
          positionType: "individualShift",
          children: [{
            type: "elem",
            elem: s,
            shift: o
          }, {
            type: "elem",
            elem: n,
            shift: 0
          }]
        });else {
          var S = /cancel|phase/.test(i) ? ["svg-align"] : [];
          y = _M({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: n,
              shift: 0
            }, {
              type: "elem",
              elem: s,
              shift: o,
              wrapperClasses: S
            }]
          });
        }
        return /cancel/.test(i) && (y.height = n.height, y.depth = n.depth), /cancel/.test(i) && !a ? Ap(["mord", "cancel-lap"], [y], e) : Ap(["mord"], [y], e);
      }, Yfi = (t, e) => {
        var n = 0,
          i = new pm(t.label.includes("colorbox") ? "mpadded" : "menclose", [bO(t.body, e)]);
        switch (t.label) {
          case "\\cancel":
            i.setAttribute("notation", "updiagonalstrike");
            break;
          case "\\bcancel":
            i.setAttribute("notation", "downdiagonalstrike");
            break;
          case "\\phase":
            i.setAttribute("notation", "phasorangle");
            break;
          case "\\sout":
            i.setAttribute("notation", "horizontalstrike");
            break;
          case "\\fbox":
            i.setAttribute("notation", "box");
            break;
          case "\\angl":
            i.setAttribute("notation", "actuarial");
            break;
          case "\\fcolorbox":
          case "\\colorbox":
            if (n = e.fontMetrics().fboxsep * e.fontMetrics().ptPerEm, i.setAttribute("width", "+" + 2 * n + "pt"), i.setAttribute("height", "+" + 2 * n + "pt"), i.setAttribute("lspace", n + "pt"), i.setAttribute("voffset", n + "pt"), t.label === "\\fcolorbox") {
              var r = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness);
              i.setAttribute("style", "border: " + Jm(r) + " solid " + t.borderColor);
            }
            break;
          case "\\xcancel":
            i.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
            break;
        }
        return t.backgroundColor && i.setAttribute("mathbackground", t.backgroundColor), i;
      }, sv({
        type: "enclose",
        names: ["\\colorbox"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "text"]
        },
        handler(t, e, n) {
          var {
              parser: i,
              funcName: r
            } = t,
            s = jT(e[0], "color-token").color,
            o = e[1];
          return {
            type: "enclose",
            mode: i.mode,
            label: r,
            backgroundColor: s,
            body: o
          };
        },
        htmlBuilder: Kfi,
        mathmlBuilder: Yfi
      }), sv({
        type: "enclose",
        names: ["\\fcolorbox"],
        props: {
          numArgs: 3,
          allowedInText: !0,
          argTypes: ["color", "color", "text"]
        },
        handler(t, e, n) {
          var {
              parser: i,
              funcName: r
            } = t,
            s = jT(e[0], "color-token").color,
            o = jT(e[1], "color-token").color,
            a = e[2];
          return {
            type: "enclose",
            mode: i.mode,
            label: r,
            backgroundColor: o,
            borderColor: s,
            body: a
          };
        },
        htmlBuilder: Kfi,
        mathmlBuilder: Yfi
      }), sv({
        type: "enclose",
        names: ["\\fbox"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !0
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "enclose",
            mode: n.mode,
            label: "\\fbox",
            body: e[0]
          };
        }
      }), sv({
        type: "enclose",
        names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0];
          return {
            type: "enclose",
            mode: n.mode,
            label: i,
            body: r
          };
        },
        htmlBuilder: Kfi,
        mathmlBuilder: Yfi
      }), sv({
        type: "enclose",
        names: ["\\sout"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          var {
            parser: n,
            funcName: i
          } = t;
          n.mode === "math" && n.settings.reportNonstrict("mathVsSout", "LaTeX's \\sout works only in text mode");
          var r = e[0];
          return {
            type: "enclose",
            mode: n.mode,
            label: i,
            body: r
          };
        },
        htmlBuilder: Kfi,
        mathmlBuilder: Yfi
      }), sv({
        type: "enclose",
        names: ["\\angl"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !1
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "enclose",
            mode: n.mode,
            label: "\\angl",
            body: e[0]
          };
        }
      }), yya = {}, Sya = {}, Q0e = class quy {
        constructor(e, n, i) {
          this.lexer = e, this.start = n, this.end = i;
        }
        static range(e, n) {
          return n ? !e || !e.loc || !n.loc || e.loc.lexer !== n.loc.lexer ? null : new quy(e.loc.lexer, e.loc.start, n.loc.end) : e && e.loc;
        }
      }, c2e = class zuy {
        constructor(e, n) {
          this.text = e, this.loc = n;
        }
        range(e, n) {
          return new zuy(n, Q0e.range(this, e));
        }
      }, Xfi = t => {
        var e = t.parser.settings;
        if (!e.displayMode) throw new Lm("{" + t.envName + "} can be used only in display mode.");
      }, Szh = new Set(["gather", "gather*"]), E5e = function (e, n) {
        var i,
          r,
          s = e.body.length,
          o = e.hLinesBeforeRow,
          a = 0,
          l = new Array(s),
          c = [],
          u = Math.max(n.fontMetrics().arrayRuleWidth, n.minRuleThickness),
          d = 1 / n.fontMetrics().ptPerEm,
          h = 5 * d;
        if (e.colSeparationType && e.colSeparationType === "small") {
          var p = n.havingStyle(J0.SCRIPT).sizeMultiplier;
          h = .2778 * (p / n.sizeMultiplier);
        }
        var f = e.colSeparationType === "CD" ? bB({
            number: 3,
            unit: "ex"
          }, n) : 12 * d,
          g = 3 * d,
          _ = e.arraystretch * f,
          b = .7 * _,
          y = .3 * _,
          S = 0;
        function k(Fe) {
          for (var we = 0; we < Fe.length; ++we) we > 0 && (S += .25), c.push({
            pos: S,
            isDashed: Fe[we]
          });
        }
        for (k(o[0]), i = 0; i < e.body.length; ++i) {
          var w = e.body[i],
            T = b,
            I = y;
          a < w.length && (a = w.length);
          var A = new Array(w.length);
          for (r = 0; r < w.length; ++r) {
            var P = bM(w[r], n);
            I < P.depth && (I = P.depth), T < P.height && (T = P.height), A[r] = P;
          }
          var M = e.rowGaps[i],
            N = 0;
          M && (N = bB(M, n), N > 0 && (N += y, I < N && (I = N), N = 0)), e.addJot && i < e.body.length - 1 && (I += g), A.height = T, A.depth = I, S += T, A.pos = S, S += I + N, l[i] = A, k(o[i + 1]);
        }
        var O = S / 2 + n.fontMetrics().axisHeight,
          U = e.cols || [],
          j = [],
          $,
          H,
          W = [];
        if (e.tags && e.tags.some(Fe => Fe)) for (i = 0; i < s; ++i) {
          var z = l[i],
            K = z.pos - O,
            G = e.tags[i],
            Y = void 0;
          G === !0 ? Y = Ap(["eqn-num"], [], n) : G === !1 ? Y = Ap([], [], n) : Y = Ap([], qz(G, n, !0), n), Y.depth = z.depth, Y.height = z.height, W.push({
            type: "elem",
            elem: Y,
            shift: K
          });
        }
        for (r = 0, H = 0; r < a || H < U.length; ++r, ++H) {
          for (var Q, X = U[H], ee = !0; ((te = X) == null ? void 0 : te.type) === "separator";) {
            var te;
            if (ee || ($ = Ap(["arraycolsep"], []), $.style.width = Jm(n.fontMetrics().doubleRuleSep), j.push($)), X.separator === "|" || X.separator === ":") {
              var ie = X.separator === "|" ? "solid" : "dashed",
                re = Ap(["vertical-separator"], [], n);
              re.style.height = Jm(S), re.style.borderRightWidth = Jm(u), re.style.borderRightStyle = ie, re.style.margin = "0 " + Jm(-u / 2);
              var se = S - O;
              se && (re.style.verticalAlign = Jm(-se)), j.push(re);
            } else throw new Lm("Invalid separator type: " + X.separator);
            H++, X = U[H], ee = !1;
          }
          if (!(r >= a)) {
            var oe = void 0;
            if (r > 0 || e.hskipBeforeAndAfter) {
              var le, ce;
              oe = (le = (ce = X) == null ? void 0 : ce.pregap) != null ? le : h, oe !== 0 && ($ = Ap(["arraycolsep"], []), $.style.width = Jm(oe), j.push($));
            }
            var ae = [];
            for (i = 0; i < s; ++i) {
              var de = l[i],
                ue = de[r];
              if (ue) {
                var pe = de.pos - O;
                ue.depth = de.depth, ue.height = de.height, ae.push({
                  type: "elem",
                  elem: ue,
                  shift: pe
                });
              }
            }
            var me = _M({
                positionType: "individualShift",
                children: ae
              }),
              fe = Ap(["col-align-" + (((Q = X) == null ? void 0 : Q.align) || "c")], [me]);
            if (j.push(fe), r < a - 1 || e.hskipBeforeAndAfter) {
              var be, ge;
              oe = (be = (ge = X) == null ? void 0 : ge.postgap) != null ? be : h, oe !== 0 && ($ = Ap(["arraycolsep"], []), $.style.width = Jm(oe), j.push($));
            }
          }
        }
        var _e = Ap(["mtable"], j);
        if (c.length > 0) {
          for (var Ee = _$t("hline", n, u), ye = _$t("hdashline", n, u), Te = [{
              type: "elem",
              elem: _e,
              shift: 0
            }]; c.length > 0;) {
            var Ce = c.pop(),
              De = Ce.pos - O;
            Ce.isDashed ? Te.push({
              type: "elem",
              elem: ye,
              shift: De
            }) : Te.push({
              type: "elem",
              elem: Ee,
              shift: De
            });
          }
          _e = _M({
            positionType: "individualShift",
            children: Te
          });
        }
        if (W.length === 0) return Ap(["mord"], [_e], n);
        var Re = _M({
            positionType: "individualShift",
            children: W
          }),
          Me = Ap(["tag"], [Re], n);
        return jWe([_e, Me]);
      }, kzh = {
        c: "center ",
        l: "left ",
        r: "right "
      }, I5e = function (e, n) {
        for (var i = [], r = new pm("mtd", [], ["mtr-glue"]), s = new pm("mtd", [], ["mml-eqn-num"]), o = 0; o < e.body.length; o++) {
          for (var a = e.body[o], l = [], c = 0; c < a.length; c++) l.push(new pm("mtd", [bO(a[c], n)]));
          e.tags && e.tags[o] && (l.unshift(r), l.push(r), e.leqno ? l.unshift(s) : l.push(s)), i.push(new pm("mtr", l));
        }
        var u = new pm("mtable", i),
          d = e.arraystretch === .5 ? .1 : .16 + e.arraystretch - 1 + (e.addJot ? .09 : 0);
        u.setAttribute("rowspacing", Jm(d));
        var h = "",
          p = "";
        if (e.cols && e.cols.length > 0) {
          var f = e.cols,
            g = "",
            _ = !1,
            b = 0,
            y = f.length;
          f[0].type === "separator" && (h += "top ", b = 1), f[f.length - 1].type === "separator" && (h += "bottom ", y -= 1);
          for (var S = b; S < y; S++) {
            var k = f[S];
            k.type === "align" ? (p += kzh[k.align], _ && (g += "none "), _ = !0) : k.type === "separator" && _ && (g += k.separator === "|" ? "solid " : "dashed ", _ = !1);
          }
          u.setAttribute("columnalign", p.trim()), /[sd]/.test(g) && u.setAttribute("columnlines", g.trim());
        }
        if (e.colSeparationType === "align") {
          for (var w = e.cols || [], T = "", I = 1; I < w.length; I++) T += I % 2 ? "0em " : "1em ";
          u.setAttribute("columnspacing", T.trim());
        } else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? u.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? u.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? u.setAttribute("columnspacing", "0.5em") : u.setAttribute("columnspacing", "1em");
        var A = "",
          P = e.hLinesBeforeRow;
        h += P[0].length > 0 ? "left " : "", h += P[P.length - 1].length > 0 ? "right " : "";
        for (var M = 1; M < P.length - 1; M++) A += P[M].length === 0 ? "none " : P[M][0] ? "dashed " : "solid ";
        return /[sd]/.test(A) && u.setAttribute("rowlines", A.trim()), h !== "" && (u = new pm("menclose", [u]), u.setAttribute("notation", h.trim())), e.arraystretch && e.arraystretch < 1 && (u = new pm("mstyle", [u]), u.setAttribute("scriptlevel", "1")), u;
      }, kya = function (e, n) {
        e.envName.includes("ed") || Xfi(e);
        var i = [],
          r = e.envName.includes("at") ? "alignat" : "align",
          s = e.envName === "split",
          o = Dkt(e.parser, {
            cols: i,
            addJot: !0,
            autoTag: s ? void 0 : Pba(e.envName),
            emptySingleRow: !0,
            colSeparationType: r,
            maxNumCols: s ? 2 : void 0,
            leqno: e.parser.settings.leqno
          }, "display"),
          a = 0,
          l = 0,
          c = {
            type: "ordgroup",
            mode: e.mode,
            body: []
          };
        if (n[0] && n[0].type === "ordgroup") {
          for (var u = "", d = 0; d < n[0].body.length; d++) {
            var h = jT(n[0].body[d], "textord");
            u += h.text;
          }
          a = Number(u), l = a * 2;
        }
        var p = !l;
        o.body.forEach(function (b) {
          for (var y = 1; y < b.length; y += 2) {
            var S = jT(b[y], "styling"),
              k = jT(S.body[0], "ordgroup");
            k.body.unshift(c);
          }
          if (p) l < b.length && (l = b.length);else {
            var w = b.length / 2;
            if (a < w) throw new Lm("Too many math in a row: " + ("expected " + a + ", but got " + w), b[0]);
          }
        });
        for (var f = 0; f < l; ++f) {
          var g = "r",
            _ = 0;
          f % 2 === 1 ? g = "l" : f > 0 && p && (_ = 1), i[f] = {
            type: "align",
            align: g,
            pregap: _,
            postgap: 0
          };
        }
        return o.colSeparationType = p ? "align" : "alignat", o;
      }, LWe({
        type: "array",
        names: ["array", "darray"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          var n = p4r(e[0]),
            i = n ? [e[0]] : jT(e[0], "ordgroup").body,
            r = i.map(function (o) {
              var a = h4r(o),
                l = a.text;
              if ("lcr".includes(l)) return {
                type: "align",
                align: l
              };
              if (l === "|") return {
                type: "separator",
                separator: "|"
              };
              if (l === ":") return {
                type: "separator",
                separator: ":"
              };
              throw new Lm("Unknown column alignment: " + l, o);
            }),
            s = {
              cols: r,
              hskipBeforeAndAfter: !0,
              maxNumCols: r.length
            };
          return Dkt(t.parser, s, Mba(t.envName));
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          var e = {
              matrix: null,
              pmatrix: ["(", ")"],
              bmatrix: ["[", "]"],
              Bmatrix: ["\\{", "\\}"],
              vmatrix: ["|", "|"],
              Vmatrix: ["\\Vert", "\\Vert"]
            }[t.envName.replace("*", "")],
            n = "c",
            i = {
              hskipBeforeAndAfter: !1,
              cols: [{
                type: "align",
                align: n
              }]
            };
          if (t.envName.charAt(t.envName.length - 1) === "*") {
            var r = t.parser;
            if (r.consumeSpaces(), r.fetch().text === "[") {
              if (r.consume(), r.consumeSpaces(), n = r.fetch().text, !"lcr".includes(n)) throw new Lm("Expected l or c or r", r.nextToken);
              r.consume(), r.consumeSpaces(), r.expect("]"), r.consume(), i.cols = [{
                type: "align",
                align: n
              }];
            }
          }
          var s = Dkt(t.parser, i, Mba(t.envName)),
            o = Math.max(0, ...s.body.map(a => a.length));
          return s.cols = new Array(o).fill({
            type: "align",
            align: n
          }), e ? {
            type: "leftright",
            mode: t.mode,
            body: [s],
            left: e[0],
            right: e[1],
            rightColor: void 0
          } : s;
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["smallmatrix"],
        props: {
          numArgs: 0
        },
        handler(t) {
          var e = {
              arraystretch: .5
            },
            n = Dkt(t.parser, e, "script");
          return n.colSeparationType = "small", n;
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["subarray"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          var n = p4r(e[0]),
            i = n ? [e[0]] : jT(e[0], "ordgroup").body,
            r = i.map(function (a) {
              var l = h4r(a),
                c = l.text;
              if ("lc".includes(c)) return {
                type: "align",
                align: c
              };
              throw new Lm("Unknown column alignment: " + c, a);
            });
          if (r.length > 1) throw new Lm("{subarray} can contain only one column");
          var s = {
              cols: r,
              hskipBeforeAndAfter: !1,
              arraystretch: .5
            },
            o = Dkt(t.parser, s, "script");
          if (o.body.length > 0 && o.body[0].length > 1) throw new Lm("{subarray} can contain only one column");
          return o;
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["cases", "dcases", "rcases", "drcases"],
        props: {
          numArgs: 0
        },
        handler(t) {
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
            n = Dkt(t.parser, e, Mba(t.envName));
          return {
            type: "leftright",
            mode: t.mode,
            body: [n],
            left: t.envName.includes("r") ? "." : "\\{",
            right: t.envName.includes("r") ? "\\}" : ".",
            rightColor: void 0
          };
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["align", "align*", "aligned", "split"],
        props: {
          numArgs: 0
        },
        handler: kya,
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["gathered", "gather", "gather*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          Szh.has(t.envName) && Xfi(t);
          var e = {
            cols: [{
              type: "align",
              align: "c"
            }],
            addJot: !0,
            colSeparationType: "gather",
            autoTag: Pba(t.envName),
            emptySingleRow: !0,
            leqno: t.parser.settings.leqno
          };
          return Dkt(t.parser, e, "display");
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["alignat", "alignat*", "alignedat"],
        props: {
          numArgs: 1
        },
        handler: kya,
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["equation", "equation*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          Xfi(t);
          var e = {
            autoTag: Pba(t.envName),
            emptySingleRow: !0,
            singleRow: !0,
            maxNumCols: 1,
            leqno: t.parser.settings.leqno
          };
          return Dkt(t.parser, e, "display");
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), LWe({
        type: "array",
        names: ["CD"],
        props: {
          numArgs: 0
        },
        handler(t) {
          return Xfi(t), rG1(t.parser);
        },
        htmlBuilder: E5e,
        mathmlBuilder: I5e
      }), Nr("\\nonumber", "\\gdef\\@eqnsw{0}"), Nr("\\notag", "\\nonumber"), sv({
        type: "text",
        names: ["\\hline", "\\hdashline"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !0
        },
        handler(t, e) {
          throw new Lm(t.funcName + " valid only within array environment");
        }
      }), wya = yya, sv({
        type: "environment",
        names: ["\\begin", "\\end"],
        props: {
          numArgs: 1,
          argTypes: ["text"]
        },
        handler(t, e) {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0];
          if (r.type !== "ordgroup") throw new Lm("Invalid environment name", r);
          for (var s = "", o = 0; o < r.body.length; ++o) s += jT(r.body[o], "textord").text;
          if (i === "\\begin") {
            if (!wya.hasOwnProperty(s)) throw new Lm("No such environment: " + s, r);
            var a = wya[s],
              {
                args: l,
                optArgs: c
              } = n.parseArguments("\\begin{" + s + "}", a),
              u = {
                mode: n.mode,
                envName: s,
                parser: n
              },
              d = a.handler(u, l, c);
            n.expect("\\end", !1);
            var h = n.nextToken,
              p = jT(n.parseFunction(), "environment");
            if (p.name !== s) throw new Lm("Mismatch: \\begin{" + s + "} matched by \\end{" + p.name + "}", h);
            return d;
          }
          return {
            type: "environment",
            mode: n.mode,
            name: s,
            nameGroup: r
          };
        }
      }), Cya = (t, e) => {
        var n = t.font,
          i = e.withFont(n);
        return bM(t.body, i);
      }, Tya = (t, e) => {
        var n = t.font,
          i = e.withFont(n);
        return bO(t.body, i);
      }, Eya = {
        "\\Bbb": "\\mathbb",
        "\\bold": "\\mathbf",
        "\\frak": "\\mathfrak",
        "\\bm": "\\boldsymbol"
      }, sv({
        type: "font",
        names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"],
        props: {
          numArgs: 1,
          allowedInArgument: !0
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i
            } = t,
            r = Hfi(e[0]),
            s = i;
          return s in Eya && (s = Eya[s]), {
            type: "font",
            mode: n.mode,
            font: s.slice(1),
            body: r
          };
        },
        htmlBuilder: Cya,
        mathmlBuilder: Tya
      }), sv({
        type: "mclass",
        names: ["\\boldsymbol", "\\bm"],
        props: {
          numArgs: 1
        },
        handler: (t, e) => {
          var {
              parser: n
            } = t,
            i = e[0];
          return {
            type: "mclass",
            mode: n.mode,
            mclass: zfi(i),
            body: [{
              type: "font",
              mode: n.mode,
              font: "boldsymbol",
              body: i
            }],
            isCharacterBox: OWe(i)
          };
        }
      }), sv({
        type: "font",
        names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i,
              breakOnTokenText: r
            } = t,
            {
              mode: s
            } = n,
            o = n.parseExpression(!0, r),
            a = "math" + i.slice(1);
          return {
            type: "font",
            mode: s,
            font: a,
            body: {
              type: "ordgroup",
              mode: n.mode,
              body: o
            }
          };
        },
        htmlBuilder: Cya,
        mathmlBuilder: Tya
      }), wzh = (t, e) => {
        var n = e.style,
          i = n.fracNum(),
          r = n.fracDen(),
          s;
        s = e.havingStyle(i);
        var o = bM(t.numer, s, e);
        if (t.continued) {
          var a = 8.5 / e.fontMetrics().ptPerEm,
            l = 3.5 / e.fontMetrics().ptPerEm;
          o.height = o.height < a ? a : o.height, o.depth = o.depth < l ? l : o.depth;
        }
        s = e.havingStyle(r);
        var c = bM(t.denom, s, e),
          u,
          d,
          h;
        t.hasBarLine ? (t.barSize ? (d = bB(t.barSize, e), u = _$t("frac-line", e, d)) : u = _$t("frac-line", e), d = u.height, h = u.height) : (u = null, d = 0, h = e.fontMetrics().defaultRuleThickness);
        var p, f, g;
        n.size === J0.DISPLAY.size ? (p = e.fontMetrics().num1, d > 0 ? f = 3 * h : f = 7 * h, g = e.fontMetrics().denom1) : (d > 0 ? (p = e.fontMetrics().num2, f = h) : (p = e.fontMetrics().num3, f = 3 * h), g = e.fontMetrics().denom2);
        var _;
        if (u) {
          var y = e.fontMetrics().axisHeight;
          p - o.depth - (y + .5 * d) < f && (p += f - (p - o.depth - (y + .5 * d))), y - .5 * d - (c.height - g) < f && (g += f - (y - .5 * d - (c.height - g)));
          var S = -(y - .5 * d);
          _ = _M({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: c,
              shift: g
            }, {
              type: "elem",
              elem: u,
              shift: S
            }, {
              type: "elem",
              elem: o,
              shift: -p
            }]
          });
        } else {
          var b = p - o.depth - (c.height - g);
          b < f && (p += .5 * (f - b), g += .5 * (f - b)), _ = _M({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: c,
              shift: g
            }, {
              type: "elem",
              elem: o,
              shift: -p
            }]
          });
        }
        s = e.havingStyle(n), _.height *= s.sizeMultiplier / e.sizeMultiplier, _.depth *= s.sizeMultiplier / e.sizeMultiplier;
        var k;
        n.size === J0.DISPLAY.size ? k = e.fontMetrics().delim1 : n.size === J0.SCRIPTSCRIPT.size ? k = e.havingStyle(J0.SCRIPT).fontMetrics().delim2 : k = e.fontMetrics().delim2;
        var w, T;
        return t.leftDelim == null ? w = ckn(e, ["mopen"]) : w = H4r(t.leftDelim, k, !0, e.havingStyle(n), t.mode, ["mopen"]), t.continued ? T = Ap([]) : t.rightDelim == null ? T = ckn(e, ["mclose"]) : T = H4r(t.rightDelim, k, !0, e.havingStyle(n), t.mode, ["mclose"]), Ap(["mord"].concat(s.sizingClasses(e)), [w, Ap(["mfrac"], [_]), T], e);
      }, Czh = (t, e) => {
        var n = new pm("mfrac", [bO(t.numer, e), bO(t.denom, e)]);
        if (!t.hasBarLine) n.setAttribute("linethickness", "0px");else if (t.barSize) {
          var i = bB(t.barSize, e);
          n.setAttribute("linethickness", Jm(i));
        }
        if (t.leftDelim != null || t.rightDelim != null) {
          var r = [];
          if (t.leftDelim != null) {
            var s = new pm("mo", [new YW(t.leftDelim.replace("\\", ""))]);
            s.setAttribute("fence", "true"), r.push(s);
          }
          if (r.push(n), t.rightDelim != null) {
            var o = new pm("mo", [new YW(t.rightDelim.replace("\\", ""))]);
            o.setAttribute("fence", "true"), r.push(o);
          }
          return P4r(r);
        }
        return n;
      }, Iya = (t, e) => {
        if (!e) return t;
        var n = {
          type: "styling",
          mode: t.mode,
          style: e,
          body: [t]
        };
        return n;
      }, sv({
        type: "genfrac",
        names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"],
        props: {
          numArgs: 2,
          allowedInArgument: !0
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0],
            s = e[1],
            o,
            a = null,
            l = null;
          switch (i) {
            case "\\cfrac":
            case "\\dfrac":
            case "\\frac":
            case "\\tfrac":
              o = !0;
              break;
            case "\\\\atopfrac":
              o = !1;
              break;
            case "\\dbinom":
            case "\\binom":
            case "\\tbinom":
              o = !1, a = "(", l = ")";
              break;
            case "\\\\bracefrac":
              o = !1, a = "\\{", l = "\\}";
              break;
            case "\\\\brackfrac":
              o = !1, a = "[", l = "]";
              break;
            default:
              throw new Error("Unrecognized genfrac command");
          }
          var c = i === "\\cfrac",
            u = null;
          return c || i.startsWith("\\d") ? u = "display" : i.startsWith("\\t") && (u = "text"), Iya({
            type: "genfrac",
            mode: n.mode,
            numer: r,
            denom: s,
            continued: c,
            hasBarLine: o,
            leftDelim: a,
            rightDelim: l,
            barSize: null
          }, u);
        },
        htmlBuilder: wzh,
        mathmlBuilder: Czh
      })