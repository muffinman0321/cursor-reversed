jm({
        type: "leftright",
        names: ["\\left"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (e, t) => {
          var n = ENi(t[0], e),
            i = e.parser;
          ++i.leftrightDepth;
          var r = i.parseExpression(!1);
          --i.leftrightDepth, i.expect("\\right", !1);
          var s = $w(i.parseFunction(), "leftright-right");
          return {
            type: "leftright",
            mode: i.mode,
            body: r,
            left: n.text,
            right: s.delim,
            rightColor: s.color
          };
        },
        htmlBuilder: (e, t) => {
          q$l(e);
          for (var n = a8(e.body, t, !0, ["mopen", "mclose"]), i = 0, r = 0, s = !1, o = 0; o < n.length; o++) n[o].isMiddle ? s = !0 : (i = Math.max(n[o].height, i), r = Math.max(n[o].depth, r));
          i *= t.sizeMultiplier, r *= t.sizeMultiplier;
          var a;
          if (e.left === "." ? a = n8t(t, ["mopen"]) : a = i2i(e.left, i, r, t, e.mode, ["mopen"]), n.unshift(a), s) for (var c = 1; c < n.length; c++) {
            var l = n[c],
              u = l.isMiddle;
            u && (n[c] = i2i(u.delim, i, r, u.options, e.mode, []));
          }
          var h;
          if (e.right === ".") h = n8t(t, ["mclose"]);else {
            var p = e.rightColor ? t.withColor(e.rightColor) : t;
            h = i2i(e.right, i, r, p, e.mode, ["mclose"]);
          }
          return n.push(h), Vd(["minner"], n, t);
        },
        mathmlBuilder: (e, t) => {
          q$l(e);
          var n = Wse(e.body, t);
          if (e.left !== ".") {
            var i = new xh("mo", [pde(e.left, e.mode)]);
            i.setAttribute("fence", "true"), n.unshift(i);
          }
          if (e.right !== ".") {
            var r = new xh("mo", [pde(e.right, e.mode)]);
            r.setAttribute("fence", "true"), e.rightColor && r.setAttribute("mathcolor", e.rightColor), n.push(r);
          }
          return VNi(n);
        }
      }), jm({
        type: "middle",
        names: ["\\middle"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (e, t) => {
          var n = ENi(t[0], e);
          if (!e.parser.leftrightDepth) throw new Wh("\\middle without preceding \\left", n);
          return {
            type: "middle",
            mode: e.parser.mode,
            delim: n.text
          };
        },
        htmlBuilder: (e, t) => {
          var n;
          if (e.delim === ".") n = n8t(t, []);else {
            n = gRs(e.delim, 1, t, e.mode, []);
            var i = {
              delim: e.delim,
              options: t
            };
            n.isMiddle = i;
          }
          return n;
        },
        mathmlBuilder: (e, t) => {
          var n = e.delim === "\\vert" || e.delim === "|" ? pde("|", "text") : pde(e.delim, e.mode),
            i = new xh("mo", [n]);
          return i.setAttribute("fence", "true"), i.setAttribute("lspace", "0.05em"), i.setAttribute("rspace", "0.05em"), i;
        }
      }), hIn = (e, t) => {
        var n = zbt(Ix(e.body, t), t),
          i = e.label.slice(1),
          r = t.sizeMultiplier,
          s,
          o = 0,
          a = XDe(e.body);
        if (i === "sout") s = Vd(["stretchy", "sout"]), s.height = t.fontMetrics().defaultRuleThickness / r, o = -.5 * t.fontMetrics().xHeight;else if (i === "phase") {
          var c = dF({
              number: .6,
              unit: "pt"
            }, t),
            l = dF({
              number: .35,
              unit: "ex"
            }, t),
            u = t.havingBaseSizing();
          r = r / u.sizeMultiplier;
          var h = n.height + n.depth + c + l;
          n.style.paddingLeft = Qh(h / 2 + c);
          var p = Math.floor(1e3 * h * r),
            g = dHl(p),
            f = new QDe([new P4e("phase", g)], {
              width: "400em",
              height: Qh(p / 1e3),
              viewBox: "0 0 400000 " + p,
              preserveAspectRatio: "xMinYMin slice"
            });
          s = N4e(["hide-tail"], [f], t), s.style.height = Qh(h), o = n.depth + c + l;
        } else {
          /cancel/.test(i) ? a || n.classes.push("cancel-pad") : i === "angl" ? n.classes.push("anglpad") : n.classes.push("boxpad");
          var v = 0,
            b = 0,
            y = 0;
          /box/.test(i) ? (y = Math.max(t.fontMetrics().fboxrule, t.minRuleThickness), v = t.fontMetrics().fboxsep + (i === "colorbox" ? 0 : y), b = v) : i === "angl" ? (y = Math.max(t.fontMetrics().defaultRuleThickness, t.minRuleThickness), v = 4 * y, b = Math.max(0, .25 - n.depth)) : (v = a ? .2 : 0, b = v), s = WHl(n, i, v, b, t), /fbox|boxed|fcolorbox/.test(i) ? (s.style.borderStyle = "solid", s.style.borderWidth = Qh(y)) : i === "angl" && y !== .049 && (s.style.borderTopWidth = Qh(y), s.style.borderRightWidth = Qh(y)), o = n.depth + b, e.backgroundColor && (s.style.backgroundColor = e.backgroundColor, e.borderColor && (s.style.borderColor = e.borderColor));
        }
        var w;
        if (e.backgroundColor) w = Ex({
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
          var E = /cancel|phase/.test(i) ? ["svg-align"] : [];
          w = Ex({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: n,
              shift: 0
            }, {
              type: "elem",
              elem: s,
              shift: o,
              wrapperClasses: E
            }]
          });
        }
        return /cancel/.test(i) && (w.height = n.height, w.depth = n.depth), /cancel/.test(i) && !a ? Vd(["mord", "cancel-lap"], [w], t) : Vd(["mord"], [w], t);
      }, pIn = (e, t) => {
        var n = 0,
          i = new xh(e.label.includes("colorbox") ? "mpadded" : "menclose", [OD(e.body, t)]);
        switch (e.label) {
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
            if (n = t.fontMetrics().fboxsep * t.fontMetrics().ptPerEm, i.setAttribute("width", "+" + 2 * n + "pt"), i.setAttribute("height", "+" + 2 * n + "pt"), i.setAttribute("lspace", n + "pt"), i.setAttribute("voffset", n + "pt"), e.label === "\\fcolorbox") {
              var r = Math.max(t.fontMetrics().fboxrule, t.minRuleThickness);
              i.setAttribute("style", "border: " + Qh(r) + " solid " + e.borderColor);
            }
            break;
          case "\\xcancel":
            i.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
            break;
        }
        return e.backgroundColor && i.setAttribute("mathbackground", e.backgroundColor), i;
      }, jm({
        type: "enclose",
        names: ["\\colorbox"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "text"]
        },
        handler(e, t, n) {
          var {
              parser: i,
              funcName: r
            } = e,
            s = $w(t[0], "color-token").color,
            o = t[1];
          return {
            type: "enclose",
            mode: i.mode,
            label: r,
            backgroundColor: s,
            body: o
          };
        },
        htmlBuilder: hIn,
        mathmlBuilder: pIn
      }), jm({
        type: "enclose",
        names: ["\\fcolorbox"],
        props: {
          numArgs: 3,
          allowedInText: !0,
          argTypes: ["color", "color", "text"]
        },
        handler(e, t, n) {
          var {
              parser: i,
              funcName: r
            } = e,
            s = $w(t[0], "color-token").color,
            o = $w(t[1], "color-token").color,
            a = t[2];
          return {
            type: "enclose",
            mode: i.mode,
            label: r,
            backgroundColor: o,
            borderColor: s,
            body: a
          };
        },
        htmlBuilder: hIn,
        mathmlBuilder: pIn
      }), jm({
        type: "enclose",
        names: ["\\fbox"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !0
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "enclose",
            mode: n.mode,
            label: "\\fbox",
            body: t[0]
          };
        }
      }), jm({
        type: "enclose",
        names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"],
        props: {
          numArgs: 1
        },
        handler(e, t) {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0];
          return {
            type: "enclose",
            mode: n.mode,
            label: i,
            body: r
          };
        },
        htmlBuilder: hIn,
        mathmlBuilder: pIn
      }), jm({
        type: "enclose",
        names: ["\\sout"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(e, t) {
          var {
            parser: n,
            funcName: i
          } = e;
          n.mode === "math" && n.settings.reportNonstrict("mathVsSout", "LaTeX's \\sout works only in text mode");
          var r = t[0];
          return {
            type: "enclose",
            mode: n.mode,
            label: i,
            body: r
          };
        },
        htmlBuilder: hIn,
        mathmlBuilder: pIn
      }), jm({
        type: "enclose",
        names: ["\\angl"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !1
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "enclose",
            mode: n.mode,
            label: "\\angl",
            body: t[0]
          };
        }
      }), bRs = {}, yRs = {}, mde = class yXm {
        constructor(t, n, i) {
          this.lexer = t, this.start = n, this.end = i;
        }
        static range(t, n) {
          return n ? !t || !t.loc || !n.loc || t.loc.lexer !== n.loc.lexer ? null : new yXm(t.loc.lexer, t.loc.start, n.loc.end) : t && t.loc;
        }
      }, w_e = class SXm {
        constructor(t, n) {
          this.text = t, this.loc = n;
        }
        range(t, n) {
          return new SXm(n, mde.range(this, t));
        }
      }, mIn = e => {
        var t = e.parser.settings;
        if (!t.displayMode) throw new Wh("{" + e.envName + "} can be used only in display mode.");
      }, iWl = new Set(["gather", "gather*"]), r1e = function (t, n) {
        var i,
          r,
          s = t.body.length,
          o = t.hLinesBeforeRow,
          a = 0,
          c = new Array(s),
          l = [],
          u = Math.max(n.fontMetrics().arrayRuleWidth, n.minRuleThickness),
          h = 1 / n.fontMetrics().ptPerEm,
          p = 5 * h;
        if (t.colSeparationType && t.colSeparationType === "small") {
          var g = n.havingStyle(kS.SCRIPT).sizeMultiplier;
          p = .2778 * (g / n.sizeMultiplier);
        }
        var f = t.colSeparationType === "CD" ? dF({
            number: 3,
            unit: "ex"
          }, n) : 12 * h,
          v = 3 * h,
          b = t.arraystretch * f,
          y = .7 * b,
          w = .3 * b,
          E = 0;
        function x(lt) {
          for (var xe = 0; xe < lt.length; ++xe) xe > 0 && (E += .25), l.push({
            pos: E,
            isDashed: lt[xe]
          });
        }
        for (x(o[0]), i = 0; i < t.body.length; ++i) {
          var A = t.body[i],
            M = y,
            D = w;
          a < A.length && (a = A.length);
          var L = new Array(A.length);
          for (r = 0; r < A.length; ++r) {
            var O = Ix(A[r], n);
            D < O.depth && (D = O.depth), M < O.height && (M = O.height), L[r] = O;
          }
          var F = t.rowGaps[i],
            H = 0;
          F && (H = dF(F, n), H > 0 && (H += w, D < H && (D = H), H = 0)), t.addJot && i < t.body.length - 1 && (D += v), L.height = M, L.depth = D, E += M, L.pos = E, E += D + H, c[i] = L, x(o[i + 1]);
        }
        var B = E / 2 + n.fontMetrics().axisHeight,
          G = t.cols || [],
          j = [],
          q,
          z,
          Y = [];
        if (t.tags && t.tags.some(lt => lt)) for (i = 0; i < s; ++i) {
          var Z = c[i],
            X = Z.pos - B,
            K = t.tags[i],
            Q = void 0;
          K === !0 ? Q = Vd(["eqn-num"], [], n) : K === !1 ? Q = Vd([], [], n) : Q = Vd([], a8(K, n, !0), n), Q.depth = Z.depth, Q.height = Z.height, Y.push({
            type: "elem",
            elem: Q,
            shift: X
          });
        }
        for (r = 0, z = 0; r < a || z < G.length; ++r, ++z) {
          for (var te, ee = G[z], ne = !0; ((oe = ee) == null ? void 0 : oe.type) === "separator";) {
            var oe;
            if (ne || (q = Vd(["arraycolsep"], []), q.style.width = Qh(n.fontMetrics().doubleRuleSep), j.push(q)), ee.separator === "|" || ee.separator === ":") {
              var ce = ee.separator === "|" ? "solid" : "dashed",
                le = Vd(["vertical-separator"], [], n);
              le.style.height = Qh(E), le.style.borderRightWidth = Qh(u), le.style.borderRightStyle = ce, le.style.margin = "0 " + Qh(-u / 2);
              var ue = E - B;
              ue && (le.style.verticalAlign = Qh(-ue)), j.push(le);
            } else throw new Wh("Invalid separator type: " + ee.separator);
            z++, ee = G[z], ne = !1;
          }
          if (!(r >= a)) {
            var de = void 0;
            if (r > 0 || t.hskipBeforeAndAfter) {
              var pe, fe;
              de = (pe = (fe = ee) == null ? void 0 : fe.pregap) != null ? pe : p, de !== 0 && (q = Vd(["arraycolsep"], []), q.style.width = Qh(de), j.push(q));
            }
            var me = [];
            for (i = 0; i < s; ++i) {
              var Ce = c[i],
                ye = Ce[r];
              if (ye) {
                var ke = Ce.pos - B;
                ye.depth = Ce.depth, ye.height = Ce.height, me.push({
                  type: "elem",
                  elem: ye,
                  shift: ke
                });
              }
            }
            var Re = Ex({
                positionType: "individualShift",
                children: me
              }),
              Ne = Vd(["col-align-" + (((te = ee) == null ? void 0 : te.align) || "c")], [Re]);
            if (j.push(Ne), r < a - 1 || t.hskipBeforeAndAfter) {
              var Ke, qe;
              de = (Ke = (qe = ee) == null ? void 0 : qe.postgap) != null ? Ke : p, de !== 0 && (q = Vd(["arraycolsep"], []), q.style.width = Qh(de), j.push(q));
            }
          }
        }
        var je = Vd(["mtable"], j);
        if (l.length > 0) {
          for (var it = qbt("hline", n, u), Ge = qbt("hdashline", n, u), Xe = [{
              type: "elem",
              elem: je,
              shift: 0
            }]; l.length > 0;) {
            var Be = l.pop(),
              dt = Be.pos - B;
            Be.isDashed ? Xe.push({
              type: "elem",
              elem: Ge,
              shift: dt
            }) : Xe.push({
              type: "elem",
              elem: it,
              shift: dt
            });
          }
          je = Ex({
            positionType: "individualShift",
            children: Xe
          });
        }
        if (Y.length === 0) return Vd(["mord"], [je], n);
        var et = Ex({
            positionType: "individualShift",
            children: Y
          }),
          Qe = Vd(["tag"], [et], n);
        return ePe([je, Qe]);
      }, rWl = {
        c: "center ",
        l: "left ",
        r: "right "
      }, s1e = function (t, n) {
        for (var i = [], r = new xh("mtd", [], ["mtr-glue"]), s = new xh("mtd", [], ["mml-eqn-num"]), o = 0; o < t.body.length; o++) {
          for (var a = t.body[o], c = [], l = 0; l < a.length; l++) c.push(new xh("mtd", [OD(a[l], n)]));
          t.tags && t.tags[o] && (c.unshift(r), c.push(r), t.leqno ? c.unshift(s) : c.push(s)), i.push(new xh("mtr", c));
        }
        var u = new xh("mtable", i),
          h = t.arraystretch === .5 ? .1 : .16 + t.arraystretch - 1 + (t.addJot ? .09 : 0);
        u.setAttribute("rowspacing", Qh(h));
        var p = "",
          g = "";
        if (t.cols && t.cols.length > 0) {
          var f = t.cols,
            v = "",
            b = !1,
            y = 0,
            w = f.length;
          f[0].type === "separator" && (p += "top ", y = 1), f[f.length - 1].type === "separator" && (p += "bottom ", w -= 1);
          for (var E = y; E < w; E++) {
            var x = f[E];
            x.type === "align" ? (g += rWl[x.align], b && (v += "none "), b = !0) : x.type === "separator" && b && (v += x.separator === "|" ? "solid " : "dashed ", b = !1);
          }
          u.setAttribute("columnalign", g.trim()), /[sd]/.test(v) && u.setAttribute("columnlines", v.trim());
        }
        if (t.colSeparationType === "align") {
          for (var A = t.cols || [], M = "", D = 1; D < A.length; D++) M += D % 2 ? "0em " : "1em ";
          u.setAttribute("columnspacing", M.trim());
        } else t.colSeparationType === "alignat" || t.colSeparationType === "gather" ? u.setAttribute("columnspacing", "0em") : t.colSeparationType === "small" ? u.setAttribute("columnspacing", "0.2778em") : t.colSeparationType === "CD" ? u.setAttribute("columnspacing", "0.5em") : u.setAttribute("columnspacing", "1em");
        var L = "",
          O = t.hLinesBeforeRow;
        p += O[0].length > 0 ? "left " : "", p += O[O.length - 1].length > 0 ? "right " : "";
        for (var F = 1; F < O.length - 1; F++) L += O[F].length === 0 ? "none " : O[F][0] ? "dashed " : "solid ";
        return /[sd]/.test(L) && u.setAttribute("rowlines", L.trim()), p !== "" && (u = new xh("menclose", [u]), u.setAttribute("notation", p.trim())), t.arraystretch && t.arraystretch < 1 && (u = new xh("mstyle", [u]), u.setAttribute("scriptlevel", "1")), u;
      }, SRs = function (t, n) {
        t.envName.includes("ed") || mIn(t);
        var i = [],
          r = t.envName.includes("at") ? "alignat" : "align",
          s = t.envName === "split",
          o = gQe(t.parser, {
            cols: i,
            addJot: !0,
            autoTag: s ? void 0 : RAs(t.envName),
            emptySingleRow: !0,
            colSeparationType: r,
            maxNumCols: s ? 2 : void 0,
            leqno: t.parser.settings.leqno
          }, "display"),
          a = 0,
          c = 0,
          l = {
            type: "ordgroup",
            mode: t.mode,
            body: []
          };
        if (n[0] && n[0].type === "ordgroup") {
          for (var u = "", h = 0; h < n[0].body.length; h++) {
            var p = $w(n[0].body[h], "textord");
            u += p.text;
          }
          a = Number(u), c = a * 2;
        }
        var g = !c;
        o.body.forEach(function (y) {
          for (var w = 1; w < y.length; w += 2) {
            var E = $w(y[w], "styling"),
              x = $w(E.body[0], "ordgroup");
            x.body.unshift(l);
          }
          if (g) c < y.length && (c = y.length);else {
            var A = y.length / 2;
            if (a < A) throw new Wh("Too many math in a row: " + ("expected " + a + ", but got " + A), y[0]);
          }
        });
        for (var f = 0; f < c; ++f) {
          var v = "r",
            b = 0;
          f % 2 === 1 ? v = "l" : f > 0 && g && (b = 1), i[f] = {
            type: "align",
            align: v,
            pregap: b,
            postgap: 0
          };
        }
        return o.colSeparationType = g ? "align" : "alignat", o;
      }, YDe({
        type: "array",
        names: ["array", "darray"],
        props: {
          numArgs: 1
        },
        handler(e, t) {
          var n = TNi(t[0]),
            i = n ? [t[0]] : $w(t[0], "ordgroup").body,
            r = i.map(function (o) {
              var a = CNi(o),
                c = a.text;
              if ("lcr".includes(c)) return {
                type: "align",
                align: c
              };
              if (c === "|") return {
                type: "separator",
                separator: "|"
              };
              if (c === ":") return {
                type: "separator",
                separator: ":"
              };
              throw new Wh("Unknown column alignment: " + c, o);
            }),
            s = {
              cols: r,
              hskipBeforeAndAfter: !0,
              maxNumCols: r.length
            };
          return gQe(e.parser, s, MAs(e.envName));
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"],
        props: {
          numArgs: 0
        },
        handler(e) {
          var t = {
              matrix: null,
              pmatrix: ["(", ")"],
              bmatrix: ["[", "]"],
              Bmatrix: ["\\{", "\\}"],
              vmatrix: ["|", "|"],
              Vmatrix: ["\\Vert", "\\Vert"]
            }[e.envName.replace("*", "")],
            n = "c",
            i = {
              hskipBeforeAndAfter: !1,
              cols: [{
                type: "align",
                align: n
              }]
            };
          if (e.envName.charAt(e.envName.length - 1) === "*") {
            var r = e.parser;
            if (r.consumeSpaces(), r.fetch().text === "[") {
              if (r.consume(), r.consumeSpaces(), n = r.fetch().text, !"lcr".includes(n)) throw new Wh("Expected l or c or r", r.nextToken);
              r.consume(), r.consumeSpaces(), r.expect("]"), r.consume(), i.cols = [{
                type: "align",
                align: n
              }];
            }
          }
          var s = gQe(e.parser, i, MAs(e.envName)),
            o = Math.max(0, ...s.body.map(a => a.length));
          return s.cols = new Array(o).fill({
            type: "align",
            align: n
          }), t ? {
            type: "leftright",
            mode: e.mode,
            body: [s],
            left: t[0],
            right: t[1],
            rightColor: void 0
          } : s;
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["smallmatrix"],
        props: {
          numArgs: 0
        },
        handler(e) {
          var t = {
              arraystretch: .5
            },
            n = gQe(e.parser, t, "script");
          return n.colSeparationType = "small", n;
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["subarray"],
        props: {
          numArgs: 1
        },
        handler(e, t) {
          var n = TNi(t[0]),
            i = n ? [t[0]] : $w(t[0], "ordgroup").body,
            r = i.map(function (a) {
              var c = CNi(a),
                l = c.text;
              if ("lc".includes(l)) return {
                type: "align",
                align: l
              };
              throw new Wh("Unknown column alignment: " + l, a);
            });
          if (r.length > 1) throw new Wh("{subarray} can contain only one column");
          var s = {
              cols: r,
              hskipBeforeAndAfter: !1,
              arraystretch: .5
            },
            o = gQe(e.parser, s, "script");
          if (o.body.length > 0 && o.body[0].length > 1) throw new Wh("{subarray} can contain only one column");
          return o;
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["cases", "dcases", "rcases", "drcases"],
        props: {
          numArgs: 0
        },
        handler(e) {
          var t = {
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
            n = gQe(e.parser, t, MAs(e.envName));
          return {
            type: "leftright",
            mode: e.mode,
            body: [n],
            left: e.envName.includes("r") ? "." : "\\{",
            right: e.envName.includes("r") ? "\\}" : ".",
            rightColor: void 0
          };
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["align", "align*", "aligned", "split"],
        props: {
          numArgs: 0
        },
        handler: SRs,
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["gathered", "gather", "gather*"],
        props: {
          numArgs: 0
        },
        handler(e) {
          iWl.has(e.envName) && mIn(e);
          var t = {
            cols: [{
              type: "align",
              align: "c"
            }],
            addJot: !0,
            colSeparationType: "gather",
            autoTag: RAs(e.envName),
            emptySingleRow: !0,
            leqno: e.parser.settings.leqno
          };
          return gQe(e.parser, t, "display");
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["alignat", "alignat*", "alignedat"],
        props: {
          numArgs: 1
        },
        handler: SRs,
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["equation", "equation*"],
        props: {
          numArgs: 0
        },
        handler(e) {
          mIn(e);
          var t = {
            autoTag: RAs(e.envName),
            emptySingleRow: !0,
            singleRow: !0,
            maxNumCols: 1,
            leqno: e.parser.settings.leqno
          };
          return gQe(e.parser, t, "display");
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), YDe({
        type: "array",
        names: ["CD"],
        props: {
          numArgs: 0
        },
        handler(e) {
          return mIn(e), SPf(e.parser);
        },
        htmlBuilder: r1e,
        mathmlBuilder: s1e
      }), Li("\\nonumber", "\\gdef\\@eqnsw{0}"), Li("\\notag", "\\nonumber"), jm({
        type: "text",
        names: ["\\hline", "\\hdashline"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !0
        },
        handler(e, t) {
          throw new Wh(e.funcName + " valid only within array environment");
        }
      }), kRs = bRs, jm({
        type: "environment",
        names: ["\\begin", "\\end"],
        props: {
          numArgs: 1,
          argTypes: ["text"]
        },
        handler(e, t) {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0];
          if (r.type !== "ordgroup") throw new Wh("Invalid environment name", r);
          for (var s = "", o = 0; o < r.body.length; ++o) s += $w(r.body[o], "textord").text;
          if (i === "\\begin") {
            if (!kRs.hasOwnProperty(s)) throw new Wh("No such environment: " + s, r);
            var a = kRs[s],
              {
                args: c,
                optArgs: l
              } = n.parseArguments("\\begin{" + s + "}", a),
              u = {
                mode: n.mode,
                envName: s,
                parser: n
              },
              h = a.handler(u, c, l);
            n.expect("\\end", !1);
            var p = n.nextToken,
              g = $w(n.parseFunction(), "environment");
            if (g.name !== s) throw new Wh("Mismatch: \\begin{" + s + "} matched by \\end{" + g.name + "}", p);
            return h;
          }
          return {
            type: "environment",
            mode: n.mode,
            name: s,
            nameGroup: r
          };
        }
      }), wRs = (e, t) => {
        var n = e.font,
          i = t.withFont(n);
        return Ix(e.body, i);
      }, CRs = (e, t) => {
        var n = e.font,
          i = t.withFont(n);
        return OD(e.body, i);
      }, TRs = {
        "\\Bbb": "\\mathbb",
        "\\bold": "\\mathbf",
        "\\frak": "\\mathfrak",
        "\\bm": "\\boldsymbol"
      }, jm({
        type: "font",
        names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"],
        props: {
          numArgs: 1,
          allowedInArgument: !0
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i
            } = e,
            r = oIn(t[0]),
            s = i;
          return s in TRs && (s = TRs[s]), {
            type: "font",
            mode: n.mode,
            font: s.slice(1),
            body: r
          };
        },
        htmlBuilder: wRs,
        mathmlBuilder: CRs
      }), jm({
        type: "mclass",
        names: ["\\boldsymbol", "\\bm"],
        props: {
          numArgs: 1
        },
        handler: (e, t) => {
          var {
              parser: n
            } = e,
            i = t[0];
          return {
            type: "mclass",
            mode: n.mode,
            mclass: uIn(i),
            body: [{
              type: "font",
              mode: n.mode,
              font: "boldsymbol",
              body: i
            }],
            isCharacterBox: XDe(i)
          };
        }
      }), jm({
        type: "font",
        names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i,
              breakOnTokenText: r
            } = e,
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
        htmlBuilder: wRs,
        mathmlBuilder: CRs
      }), sWl = (e, t) => {
        var n = t.style,
          i = n.fracNum(),
          r = n.fracDen(),
          s;
        s = t.havingStyle(i);
        var o = Ix(e.numer, s, t);
        if (e.continued) {
          var a = 8.5 / t.fontMetrics().ptPerEm,
            c = 3.5 / t.fontMetrics().ptPerEm;
          o.height = o.height < a ? a : o.height, o.depth = o.depth < c ? c : o.depth;
        }
        s = t.havingStyle(r);
        var l = Ix(e.denom, s, t),
          u,
          h,
          p;
        e.hasBarLine ? (e.barSize ? (h = dF(e.barSize, t), u = qbt("frac-line", t, h)) : u = qbt("frac-line", t), h = u.height, p = u.height) : (u = null, h = 0, p = t.fontMetrics().defaultRuleThickness);
        var g, f, v;
        n.size === kS.DISPLAY.size ? (g = t.fontMetrics().num1, h > 0 ? f = 3 * p : f = 7 * p, v = t.fontMetrics().denom1) : (h > 0 ? (g = t.fontMetrics().num2, f = p) : (g = t.fontMetrics().num3, f = 3 * p), v = t.fontMetrics().denom2);
        var b;
        if (u) {
          var w = t.fontMetrics().axisHeight;
          g - o.depth - (w + .5 * h) < f && (g += f - (g - o.depth - (w + .5 * h))), w - .5 * h - (l.height - v) < f && (v += f - (w - .5 * h - (l.height - v)));
          var E = -(w - .5 * h);
          b = Ex({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: l,
              shift: v
            }, {
              type: "elem",
              elem: u,
              shift: E
            }, {
              type: "elem",
              elem: o,
              shift: -g
            }]
          });
        } else {
          var y = g - o.depth - (l.height - v);
          y < f && (g += .5 * (f - y), v += .5 * (f - y)), b = Ex({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: l,
              shift: v
            }, {
              type: "elem",
              elem: o,
              shift: -g
            }]
          });
        }
        s = t.havingStyle(n), b.height *= s.sizeMultiplier / t.sizeMultiplier, b.depth *= s.sizeMultiplier / t.sizeMultiplier;
        var x;
        n.size === kS.DISPLAY.size ? x = t.fontMetrics().delim1 : n.size === kS.SCRIPTSCRIPT.size ? x = t.havingStyle(kS.SCRIPT).fontMetrics().delim2 : x = t.fontMetrics().delim2;
        var A, M;
        return e.leftDelim == null ? A = n8t(t, ["mopen"]) : A = n2i(e.leftDelim, x, !0, t.havingStyle(n), e.mode, ["mopen"]), e.continued ? M = Vd([]) : e.rightDelim == null ? M = n8t(t, ["mclose"]) : M = n2i(e.rightDelim, x, !0, t.havingStyle(n), e.mode, ["mclose"]), Vd(["mord"].concat(s.sizingClasses(t)), [A, Vd(["mfrac"], [b]), M], t);
      }, oWl = (e, t) => {
        var n = new xh("mfrac", [OD(e.numer, t), OD(e.denom, t)]);
        if (!e.hasBarLine) n.setAttribute("linethickness", "0px");else if (e.barSize) {
          var i = dF(e.barSize, t);
          n.setAttribute("linethickness", Qh(i));
        }
        if (e.leftDelim != null || e.rightDelim != null) {
          var r = [];
          if (e.leftDelim != null) {
            var s = new xh("mo", [new Y6(e.leftDelim.replace("\\", ""))]);
            s.setAttribute("fence", "true"), r.push(s);
          }
          if (r.push(n), e.rightDelim != null) {
            var o = new xh("mo", [new Y6(e.rightDelim.replace("\\", ""))]);
            o.setAttribute("fence", "true"), r.push(o);
          }
          return VNi(r);
        }
        return n;
      }, ERs = (e, t) => {
        if (!t) return e;
        var n = {
          type: "styling",
          mode: e.mode,
          style: t,
          body: [e]
        };
        return n;
      }, jm({
        type: "genfrac",
        names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"],
        props: {
          numArgs: 2,
          allowedInArgument: !0
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0],
            s = t[1],
            o,
            a = null,
            c = null;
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
              o = !1, a = "(", c = ")";
              break;
            case "\\\\bracefrac":
              o = !1, a = "\\{", c = "\\}";
              break;
            case "\\\\brackfrac":
              o = !1, a = "[", c = "]";
              break;
            default:
              throw new Error("Unrecognized genfrac command");
          }
          var l = i === "\\cfrac",
            u = null;
          return l || i.startsWith("\\d") ? u = "display" : i.startsWith("\\t") && (u = "text"), ERs({
            type: "genfrac",
            mode: n.mode,
            numer: r,
            denom: s,
            continued: l,
            hasBarLine: o,
            leftDelim: a,
            rightDelim: c,
            barSize: null
          }, u);
        },
        htmlBuilder: sWl,
        mathmlBuilder: oWl
      })