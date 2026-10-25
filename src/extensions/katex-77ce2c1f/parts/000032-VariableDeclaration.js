let F0 = function (t, e) {
          let r,
            n,
            s = t.body.length,
            o = t.hLinesBeforeRow,
            a = 0,
            u = new Array(s),
            m = [],
            p = Math.max(e.fontMetrics().arrayRuleWidth, e.minRuleThickness),
            b = 1 / e.fontMetrics().ptPerEm,
            y = 5 * b;
          t.colSeparationType && t.colSeparationType === "small" && (y = .2778 * (e.havingStyle(H.SCRIPT).sizeMultiplier / e.sizeMultiplier));
          let x = t.colSeparationType === "CD" ? n0({
              number: 3,
              unit: "ex"
            }, e) : 12 * b,
            v = 3 * b,
            T = t.arraystretch * x,
            q = .7 * T,
            P = .3 * T,
            O = 0;
          function $(V) {
            for (let o0 = 0; o0 < V.length; ++o0) o0 > 0 && (O += .25), m.push({
              pos: O,
              isDashed: V[o0]
            });
          }
          for ($(o[0]), r = 0; r < t.body.length; ++r) {
            let V = t.body[r],
              o0 = q,
              Q = P;
            a < V.length && (a = V.length);
            let m0 = new Array(V.length);
            for (n = 0; n < V.length; ++n) {
              let I0 = W(V[n], e);
              Q < I0.depth && (Q = I0.depth), o0 < I0.height && (o0 = I0.height), m0[n] = I0;
            }
            let E0 = t.rowGaps[r],
              V0 = 0;
            E0 && (V0 = n0(E0, e), V0 > 0 && (V0 += P, Q < V0 && (Q = V0), V0 = 0)), t.addJot && r < t.body.length - 1 && (Q += v), m0.height = o0, m0.depth = Q, O += o0, m0.pos = O, O += Q + V0, u[r] = m0, $(o[r + 1]);
          }
          let X = O / 2 + e.fontMetrics().axisHeight,
            h0 = t.cols || [],
            g0 = [],
            b0,
            x0,
            me = [];
          if (t.tags && t.tags.some(V => V)) for (r = 0; r < s; ++r) {
            let V = u[r],
              o0 = V.pos - X,
              Q = t.tags[r],
              m0;
            Q === !0 ? m0 = M(["eqn-num"], [], e) : Q === !1 ? m0 = M([], [], e) : m0 = M([], p0(Q, e, !0), e), m0.depth = V.depth, m0.height = V.height, me.push({
              type: "elem",
              elem: m0,
              shift: o0
            });
          }
          for (n = 0, x0 = 0; n < a || x0 < h0.length; ++n, ++x0) {
            var Ze;
            let V = h0[x0],
              o0 = !0;
            for (; ((S0 = V) == null ? void 0 : S0.type) === "separator";) {
              var S0;
              if (o0 || (b0 = M(["arraycolsep"], []), b0.style.width = A(e.fontMetrics().doubleRuleSep), g0.push(b0)), V.separator === "|" || V.separator === ":") {
                let I0 = V.separator === "|" ? "solid" : "dashed",
                  R0 = M(["vertical-separator"], [], e);
                R0.style.height = A(O), R0.style.borderRightWidth = A(p), R0.style.borderRightStyle = I0, R0.style.margin = "0 " + A(-p / 2);
                let Je = O - X;
                Je && (R0.style.verticalAlign = A(-Je)), g0.push(R0);
              } else throw new k("Invalid separator type: " + V.separator);
              x0++, V = h0[x0], o0 = !1;
            }
            if (n >= a) continue;
            let Q;
            if (n > 0 || t.hskipBeforeAndAfter) {
              var ke, Ke;
              Q = (ke = (Ke = V) == null ? void 0 : Ke.pregap) != null ? ke : y, Q !== 0 && (b0 = M(["arraycolsep"], []), b0.style.width = A(Q), g0.push(b0));
            }
            let m0 = [];
            for (r = 0; r < s; ++r) {
              let I0 = u[r],
                R0 = I0[n];
              if (!R0) continue;
              let Je = I0.pos - X;
              R0.depth = I0.depth, R0.height = I0.height, m0.push({
                type: "elem",
                elem: R0,
                shift: Je
              });
            }
            let E0 = U({
                positionType: "individualShift",
                children: m0
              }, e),
              V0 = M(["col-align-" + (((Ze = V) == null ? void 0 : Ze.align) || "c")], [E0]);
            if (g0.push(V0), n < a - 1 || t.hskipBeforeAndAfter) {
              var N0, de;
              Q = (N0 = (de = V) == null ? void 0 : de.postgap) != null ? N0 : y, Q !== 0 && (b0 = M(["arraycolsep"], []), b0.style.width = A(Q), g0.push(b0));
            }
          }
          let fe = M(["mtable"], g0);
          if (m.length > 0) {
            let V = ce("hline", e, p),
              o0 = ce("hdashline", e, p),
              Q = [{
                type: "elem",
                elem: fe,
                shift: 0
              }];
            for (; m.length > 0;) {
              let m0 = m.pop(),
                E0 = m0.pos - X;
              m0.isDashed ? Q.push({
                type: "elem",
                elem: o0,
                shift: E0
              }) : Q.push({
                type: "elem",
                elem: V,
                shift: E0
              });
            }
            fe = U({
              positionType: "individualShift",
              children: Q
            }, e);
          }
          if (me.length === 0) return M(["mord"], [fe], e);
          {
            let V = U({
                positionType: "individualShift",
                children: me
              }, e),
              o0 = M(["tag"], [V], e);
            return $0([fe, o0]);
          }
        },
        E1 = {
          c: "center ",
          l: "left ",
          r: "right "
        },
        _0 = function (t, e) {
          let r = [],
            n = new z("mtd", [], ["mtr-glue"]),
            s = new z("mtd", [], ["mml-eqn-num"]);
          for (let y = 0; y < t.body.length; y++) {
            let x = t.body[y],
              v = [];
            for (let T = 0; T < x.length; T++) v.push(new z("mtd", [Z(x[T], e)]));
            t.tags && t.tags[y] && (v.unshift(n), v.push(n), t.leqno ? v.unshift(s) : v.push(s)), r.push(new z("mtr", v));
          }
          let o = new z("mtable", r),
            a = t.arraystretch === .5 ? .1 : .16 + t.arraystretch - 1 + (t.addJot ? .09 : 0);
          o.setAttribute("rowspacing", A(a));
          let u = "",
            m = "";
          if (t.cols && t.cols.length > 0) {
            let y = t.cols,
              x = "",
              v = !1,
              T = 0,
              q = y.length;
            y[0].type === "separator" && (u += "top ", T = 1), y[y.length - 1].type === "separator" && (u += "bottom ", q -= 1);
            for (let P = T; P < q; P++) {
              let O = y[P];
              O.type === "align" ? (m += E1[O.align], v && (x += "none "), v = !0) : O.type === "separator" && v && (x += O.separator === "|" ? "solid " : "dashed ", v = !1);
            }
            o.setAttribute("columnalign", m.trim()), /[sd]/.test(x) && o.setAttribute("columnlines", x.trim());
          }
          if (t.colSeparationType === "align") {
            let y = t.cols || [],
              x = "";
            for (let v = 1; v < y.length; v++) x += v % 2 ? "0em " : "1em ";
            o.setAttribute("columnspacing", x.trim());
          } else t.colSeparationType === "alignat" || t.colSeparationType === "gather" ? o.setAttribute("columnspacing", "0em") : t.colSeparationType === "small" ? o.setAttribute("columnspacing", "0.2778em") : t.colSeparationType === "CD" ? o.setAttribute("columnspacing", "0.5em") : o.setAttribute("columnspacing", "1em");
          let p = "",
            b = t.hLinesBeforeRow;
          u += b[0].length > 0 ? "left " : "", u += b[b.length - 1].length > 0 ? "right " : "";
          for (let y = 1; y < b.length - 1; y++) p += b[y].length === 0 ? "none " : b[y][0] ? "dashed " : "solid ";
          return /[sd]/.test(p) && o.setAttribute("rowlines", p.trim()), u !== "" && (o = new z("menclose", [o]), o.setAttribute("notation", u.trim())), t.arraystretch && t.arraystretch < 1 && (o = new z("mstyle", [o]), o.setAttribute("scriptlevel", "1")), o;
        },
        Nr = function (t, e) {
          t.envName.includes("ed") || je(t);
          let r = [],
            n = t.envName.includes("at") ? "alignat" : "align",
            s = t.envName === "split",
            o = J0(t.parser, {
              cols: r,
              addJot: !0,
              autoTag: s ? void 0 : Tt(t.envName),
              emptySingleRow: !0,
              colSeparationType: n,
              maxNumCols: s ? 2 : void 0,
              leqno: t.parser.settings.leqno
            }, "display"),
            a = 0,
            u = 0,
            m = {
              type: "ordgroup",
              mode: t.mode,
              body: []
            };
          if (e[0] && e[0].type === "ordgroup") {
            let b = "";
            for (let y = 0; y < e[0].body.length; y++) {
              let x = F(e[0].body[y], "textord");
              b += x.text;
            }
            a = Number(b), u = a * 2;
          }
          let p = !u;
          o.body.forEach(function (b) {
            for (let y = 1; y < b.length; y += 2) {
              let x = F(b[y], "styling");
              F(x.body[0], "ordgroup").body.unshift(m);
            }
            if (p) u < b.length && (u = b.length);else {
              let y = b.length / 2;
              if (a < y) throw new k("Too many math in a row: " + ("expected " + a + ", but got " + y), b[0]);
            }
          });
          for (let b = 0; b < u; ++b) {
            let y = "r",
              x = 0;
            b % 2 === 1 ? y = "l" : b > 0 && p && (x = 1), r[b] = {
              type: "align",
              align: y,
              pregap: x,
              postgap: 0
            };
          }
          return o.colSeparationType = p ? "align" : "alignat", o;
        };
      L0({
        type: "array",
        names: ["array", "darray"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          let s = (_e(e[0]) ? [e[0]] : F(e[0], "ordgroup").body).map(function (a) {
              let m = Fe(a).text;
              if ("lcr".includes(m)) return {
                type: "align",
                align: m
              };
              if (m === "|") return {
                type: "separator",
                separator: "|"
              };
              if (m === ":") return {
                type: "separator",
                separator: ":"
              };
              throw new k("Unknown column alignment: " + m, a);
            }),
            o = {
              cols: s,
              hskipBeforeAndAfter: !0,
              maxNumCols: s.length
            };
          return J0(t.parser, o, Bt(t.envName));
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          let e = {
              matrix: null,
              pmatrix: ["(", ")"],
              bmatrix: ["[", "]"],
              Bmatrix: ["\\{", "\\}"],
              vmatrix: ["|", "|"],
              Vmatrix: ["\\Vert", "\\Vert"]
            }[t.envName.replace("*", "")],
            r = "c",
            n = {
              hskipBeforeAndAfter: !1,
              cols: [{
                type: "align",
                align: r
              }]
            };
          if (t.envName.charAt(t.envName.length - 1) === "*") {
            let a = t.parser;
            if (a.consumeSpaces(), a.fetch().text === "[") {
              if (a.consume(), a.consumeSpaces(), r = a.fetch().text, !"lcr".includes(r)) throw new k("Expected l or c or r", a.nextToken);
              a.consume(), a.consumeSpaces(), a.expect("]"), a.consume(), n.cols = [{
                type: "align",
                align: r
              }];
            }
          }
          let s = J0(t.parser, n, Bt(t.envName)),
            o = Math.max(0, ...s.body.map(a => a.length));
          return s.cols = new Array(o).fill({
            type: "align",
            align: r
          }), e ? {
            type: "leftright",
            mode: t.mode,
            body: [s],
            left: e[0],
            right: e[1],
            rightColor: void 0
          } : s;
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["smallmatrix"],
        props: {
          numArgs: 0
        },
        handler(t) {
          let e = {
              arraystretch: .5
            },
            r = J0(t.parser, e, "script");
          return r.colSeparationType = "small", r;
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["subarray"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          let s = (_e(e[0]) ? [e[0]] : F(e[0], "ordgroup").body).map(function (u) {
            let p = Fe(u).text;
            if ("lc".includes(p)) return {
              type: "align",
              align: p
            };
            throw new k("Unknown column alignment: " + p, u);
          });
          if (s.length > 1) throw new k("{subarray} can contain only one column");
          let o = {
              cols: s,
              hskipBeforeAndAfter: !1,
              arraystretch: .5
            },
            a = J0(t.parser, o, "script");
          if (a.body.length > 0 && a.body[0].length > 1) throw new k("{subarray} can contain only one column");
          return a;
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["cases", "dcases", "rcases", "drcases"],
        props: {
          numArgs: 0
        },
        handler(t) {
          let e = {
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
            r = J0(t.parser, e, Bt(t.envName));
          return {
            type: "leftright",
            mode: t.mode,
            body: [r],
            left: t.envName.includes("r") ? "." : "\\{",
            right: t.envName.includes("r") ? "\\}" : ".",
            rightColor: void 0
          };
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["align", "align*", "aligned", "split"],
        props: {
          numArgs: 0
        },
        handler: Nr,
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["gathered", "gather", "gather*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          N1.has(t.envName) && je(t);
          let e = {
            cols: [{
              type: "align",
              align: "c"
            }],
            addJot: !0,
            colSeparationType: "gather",
            autoTag: Tt(t.envName),
            emptySingleRow: !0,
            leqno: t.parser.settings.leqno
          };
          return J0(t.parser, e, "display");
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["alignat", "alignat*", "alignedat"],
        props: {
          numArgs: 1
        },
        handler: Nr,
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["equation", "equation*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          je(t);
          let e = {
            autoTag: Tt(t.envName),
            emptySingleRow: !0,
            singleRow: !0,
            maxNumCols: 1,
            leqno: t.parser.settings.leqno
          };
          return J0(t.parser, e, "display");
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["CD"],
        props: {
          numArgs: 0
        },
        handler(t) {
          return je(t), w1(t.parser);
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), h("\\nonumber", "\\gdef\\@eqnsw{0}"), h("\\notag", "\\nonumber"), B({
        type: "text",
        names: ["\\hline", "\\hdashline"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !0
        },
        handler(t, e) {
          throw new k(t.funcName + " valid only within array environment");
        }
      });
      var Er = Cr;
      B({
        type: "environment",
        names: ["\\begin", "\\end"],
        props: {
          numArgs: 1,
          argTypes: ["text"]
        },
        handler(t, e) {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0];
          if (s.type !== "ordgroup") throw new k("Invalid environment name", s);
          let o = "";
          for (let a = 0; a < s.body.length; ++a) o += F(s.body[a], "textord").text;
          if (n === "\\begin") {
            if (!Er.hasOwnProperty(o)) throw new k("No such environment: " + o, s);
            let a = Er[o],
              {
                args: u,
                optArgs: m
              } = r.parseArguments("\\begin{" + o + "}", a),
              p = {
                mode: r.mode,
                envName: o,
                parser: r
              },
              b = a.handler(p, u, m);
            r.expect("\\end", !1);
            let y = r.nextToken,
              x = F(r.parseFunction(), "environment");
            if (x.name !== o) throw new k("Mismatch: \\begin{" + o + "} matched by \\end{" + x.name + "}", y);
            return b;
          }
          return {
            type: "environment",
            mode: r.mode,
            name: o,
            nameGroup: s
          };
        }
      });
      let Ir = (t, e) => {
          let r = t.font,
            n = e.withFont(r);
          return W(t.body, n);
        },
        Rr = (t, e) => {
          let r = t.font,
            n = e.withFont(r);
          return Z(t.body, n);
        },
        Or = {
          "\\Bbb": "\\mathbb",
          "\\bold": "\\mathbf",
          "\\frak": "\\mathfrak",
          "\\bm": "\\boldsymbol"
        };
      B({
        type: "font",
        names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"],
        props: {
          numArgs: 1,
          allowedInArgument: !0
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n
            } = t,
            s = Re(e[0]),
            o = n;
          return o in Or && (o = Or[o]), {
            type: "font",
            mode: r.mode,
            font: o.slice(1),
            body: s
          };
        },
        htmlBuilder: Ir,
        mathmlBuilder: Rr
      }), B({
        type: "mclass",
        names: ["\\boldsymbol", "\\bm"],
        props: {
          numArgs: 1
        },
        handler: (t, e) => {
          let {
              parser: r
            } = t,
            n = e[0];
          return {
            type: "mclass",
            mode: r.mode,
            mclass: Ge(n),
            body: [{
              type: "font",
              mode: r.mode,
              font: "boldsymbol",
              body: n
            }],
            isCharacterBox: t0(n)
          };
        }
      }), B({
        type: "font",
        names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n,
              breakOnTokenText: s
            } = t,
            {
              mode: o
            } = r,
            a = r.parseExpression(!0, s),
            u = "math" + n.slice(1);
          return {
            type: "font",
            mode: o,
            font: u,
            body: {
              type: "ordgroup",
              mode: r.mode,
              body: a
            }
          };
        },
        htmlBuilder: Ir,
        mathmlBuilder: Rr
      });
      let I1 = (t, e) => {
          let r = e.style,
            n = r.fracNum(),
            s = r.fracDen(),
            o;
          o = e.havingStyle(n);
          let a = W(t.numer, o, e);
          if (t.continued) {
            let $ = 8.5 / e.fontMetrics().ptPerEm,
              X = 3.5 / e.fontMetrics().ptPerEm;
            a.height = a.height < $ ? $ : a.height, a.depth = a.depth < X ? X : a.depth;
          }
          o = e.havingStyle(s);
          let u = W(t.denom, o, e),
            m,
            p,
            b;
          t.hasBarLine ? (t.barSize ? (p = n0(t.barSize, e), m = ce("frac-line", e, p)) : m = ce("frac-line", e), p = m.height, b = m.height) : (m = null, p = 0, b = e.fontMetrics().defaultRuleThickness);
          let y, x, v;
          r.size === H.DISPLAY.size ? (y = e.fontMetrics().num1, p > 0 ? x = 3 * b : x = 7 * b, v = e.fontMetrics().denom1) : (p > 0 ? (y = e.fontMetrics().num2, x = b) : (y = e.fontMetrics().num3, x = 3 * b), v = e.fontMetrics().denom2);
          let T;
          if (m) {
            let $ = e.fontMetrics().axisHeight;
            y - a.depth - ($ + .5 * p) < x && (y += x - (y - a.depth - ($ + .5 * p))), $ - .5 * p - (u.height - v) < x && (v += x - ($ - .5 * p - (u.height - v)));
            let X = -($ - .5 * p);
            T = U({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: u,
                shift: v
              }, {
                type: "elem",
                elem: m,
                shift: X
              }, {
                type: "elem",
                elem: a,
                shift: -y
              }]
            }, e);
          } else {
            let $ = y - a.depth - (u.height - v);
            $ < x && (y += .5 * (x - $), v += .5 * (x - $)), T = U({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: u,
                shift: v
              }, {
                type: "elem",
                elem: a,
                shift: -y
              }]
            }, e);
          }
          o = e.havingStyle(r), T.height *= o.sizeMultiplier / e.sizeMultiplier, T.depth *= o.sizeMultiplier / e.sizeMultiplier;
          let q;
          r.size === H.DISPLAY.size ? q = e.fontMetrics().delim1 : r.size === H.SCRIPTSCRIPT.size ? q = e.havingStyle(H.SCRIPT).fontMetrics().delim2 : q = e.fontMetrics().delim2;
          let P, O;
          return t.leftDelim == null ? P = be(e, ["mopen"]) : P = zt(t.leftDelim, q, !0, e.havingStyle(r), t.mode, ["mopen"]), t.continued ? O = M([]) : t.rightDelim == null ? O = be(e, ["mclose"]) : O = zt(t.rightDelim, q, !0, e.havingStyle(r), t.mode, ["mclose"]), M(["mord"].concat(o.sizingClasses(e)), [P, M(["mfrac"], [T]), O], e);
        },
        R1 = (t, e) => {
          let r = new z("mfrac", [Z(t.numer, e), Z(t.denom, e)]);
          if (!t.hasBarLine) r.setAttribute("linethickness", "0px");else if (t.barSize) {
            let n = n0(t.barSize, e);
            r.setAttribute("linethickness", A(n));
          }
          if (t.leftDelim != null || t.rightDelim != null) {
            let n = [];
            if (t.leftDelim != null) {
              let s = new z("mo", [new u0(t.leftDelim.replace("\\", ""))]);
              s.setAttribute("fence", "true"), n.push(s);
            }
            if (n.push(r), t.rightDelim != null) {
              let s = new z("mo", [new u0(t.rightDelim.replace("\\", ""))]);
              s.setAttribute("fence", "true"), n.push(s);
            }
            return dt(n);
          }
          return r;
        },
        Hr = (t, e) => e ? {
          type: "styling",
          mode: t.mode,
          style: e,
          body: [t]
        } : t;
      B({
        type: "genfrac",
        names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"],
        props: {
          numArgs: 2,
          allowedInArgument: !0
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0],
            o = e[1],
            a,
            u = null,
            m = null;
          switch (n) {
            case "\\cfrac":
            case "\\dfrac":
            case "\\frac":
            case "\\tfrac":
              a = !0;
              break;
            case "\\\\atopfrac":
              a = !1;
              break;
            case "\\dbinom":
            case "\\binom":
            case "\\tbinom":
              a = !1, u = "(", m = ")";
              break;
            case "\\\\bracefrac":
              a = !1, u = "\\{", m = "\\}";
              break;
            case "\\\\brackfrac":
              a = !1, u = "[", m = "]";
              break;
            default:
              throw new Error("Unrecognized genfrac command");
          }
          let p = n === "\\cfrac",
            b = null;
          return p || n.startsWith("\\d") ? b = "display" : n.startsWith("\\t") && (b = "text"), Hr({
            type: "genfrac",
            mode: r.mode,
            numer: s,
            denom: o,
            continued: p,
            hasBarLine: a,
            leftDelim: u,
            rightDelim: m,
            barSize: null
          }, b);
        },
        htmlBuilder: I1,
        mathmlBuilder: R1
      }), B({
        type: "infix",
        names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"],
        props: {
          numArgs: 0,
          infix: !0
        },
        handler(t) {
          let {
              parser: e,
              funcName: r,
              token: n
            } = t,
            s;
          switch (r) {
            case "\\over":
              s = "\\frac";
              break;
            case "\\choose":
              s = "\\binom";
              break;
            case "\\atop":
              s = "\\\\atopfrac";
              break;
            case "\\brace":
              s = "\\\\bracefrac";
              break;
            case "\\brack":
              s = "\\\\brackfrac";
              break;
            default:
              throw new Error("Unrecognized infix genfrac command");
          }
          return {
            type: "infix",
            mode: e.mode,
            replaceWith: s,
            token: n
          };
        }
      });
      let Lr = ["display", "text", "script", "scriptscript"],
        Fr = function (t) {
          let e = null;
          return t.length > 0 && (e = t, e = e === "." ? null : e), e;
        };
      B({
        type: "genfrac",
        names: ["\\genfrac"],
        props: {
          numArgs: 6,
          allowedInArgument: !0,
          argTypes: ["math", "math", "size", "text", "math", "math"]
        },
        handler(t, e) {
          let {
              parser: r
            } = t,
            n = e[4],
            s = e[5],
            o = Re(e[0]),
            a = o.type === "atom" && o.family === "open" ? Fr(o.text) : null,
            u = Re(e[1]),
            m = u.type === "atom" && u.family === "close" ? Fr(u.text) : null,
            p = F(e[2], "size"),
            b,
            y = null;
          p.isBlank ? b = !0 : (y = p.value, b = y.number > 0);
          let x = null,
            v = e[3];
          if (v.type === "ordgroup") {
            if (v.body.length > 0) {
              let T = F(v.body[0], "textord");
              x = Lr[Number(T.text)];
            }
          } else v = F(v, "textord"), x = Lr[Number(v.text)];
          return Hr({
            type: "genfrac",
            mode: r.mode,
            numer: n,
            denom: s,
            continued: !1,
            hasBarLine: b,
            barSize: y,
            leftDelim: a,
            rightDelim: m
          }, x);
        }
      }), B({
        type: "infix",
        names: ["\\above"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          infix: !0
        },
        handler(t, e) {
          let {
            parser: r,
            funcName: n,
            token: s
          } = t;
          return {
            type: "infix",
            mode: r.mode,
            replaceWith: "\\\\abovefrac",
            size: F(e[0], "size").value,
            token: s
          };
        }
      }), B({
        type: "genfrac",
        names: ["\\\\abovefrac"],
        props: {
          numArgs: 3,
          argTypes: ["math", "size", "math"]
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0],
            o = F(e[1], "infix").size;
          if (!o) throw new Error("\\\\abovefrac expected size, but got " + String(o));
          let a = e[2],
            u = o.number > 0;
          return {
            type: "genfrac",
            mode: r.mode,
            numer: s,
            denom: a,
            continued: !1,
            hasBarLine: u,
            barSize: o,
            leftDelim: null,
            rightDelim: null
          };
        }
      });
      let _r = (t, e) => {
        let r = e.style,
          n,
          s;
        t.type === "supsub" ? (n = t.sup ? W(t.sup, e.havingStyle(r.sup()), e) : W(t.sub, e.havingStyle(r.sub()), e), s = F(t.base, "horizBrace")) : s = F(t, "horizBrace");
        let o = W(s.base, e.havingBaseStyle(H.DISPLAY)),
          a = Le(s, e),
          u;
        if (s.isOver ? (u = U({
          positionType: "firstBaseline",
          children: [{
            type: "elem",
            elem: o
          }, {
            type: "kern",
            size: .1
          }, {
            type: "elem",
            elem: a
          }]
        }, e), u.children[0].children[0].children[1].classes.push("svg-align")) : (u = U({
          positionType: "bottom",
          positionData: o.depth + .1 + a.height,
          children: [{
            type: "elem",
            elem: a
          }, {
            type: "kern",
            size: .1
          }, {
            type: "elem",
            elem: o
          }]
        }, e), u.children[0].children[0].children[0].classes.push("svg-align")), n) {
          let m = M(["minner", s.isOver ? "mover" : "munder"], [u], e);
          s.isOver ? u = U({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: m
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: n
            }]
          }, e) : u = U({
            positionType: "bottom",
            positionData: m.depth + .2 + n.height + n.depth,
            children: [{
              type: "elem",
              elem: n
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: m
            }]
          }, e);
        }
        return M(["minner", s.isOver ? "mover" : "munder"], [u], e);
      };