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
          t.colSeparationType && t.colSeparationType === "small" && (y = .2778 * (e.havingStyle(L.SCRIPT).sizeMultiplier / e.sizeMultiplier));
          let w = t.colSeparationType === "CD" ? n0({
              number: 3,
              unit: "ex"
            }, e) : 12 * b,
            v = 3 * b,
            B = t.arraystretch * w,
            q = .7 * B,
            P = .3 * B,
            H = 0;
          function G(V) {
            for (let o0 = 0; o0 < V.length; ++o0) o0 > 0 && (H += .25), m.push({
              pos: H,
              isDashed: V[o0]
            });
          }
          for (G(o[0]), r = 0; r < t.body.length; ++r) {
            let V = t.body[r],
              o0 = q,
              J = P;
            a < V.length && (a = V.length);
            let m0 = new Array(V.length);
            for (n = 0; n < V.length; ++n) {
              let I0 = W(V[n], e);
              J < I0.depth && (J = I0.depth), o0 < I0.height && (o0 = I0.height), m0[n] = I0;
            }
            let E0 = t.rowGaps[r],
              V0 = 0;
            E0 && (V0 = n0(E0, e), V0 > 0 && (V0 += P, J < V0 && (J = V0), V0 = 0)), t.addJot && r < t.body.length - 1 && (J += v), m0.height = o0, m0.depth = J, H += o0, m0.pos = H, H += J + V0, u[r] = m0, G(o[r + 1]);
          }
          let X = H / 2 + e.fontMetrics().axisHeight,
            h0 = t.cols || [],
            g0 = [],
            b0,
            x0,
            me = [];
          if (t.tags && t.tags.some(V => V)) for (r = 0; r < s; ++r) {
            let V = u[r],
              o0 = V.pos - X,
              J = t.tags[r],
              m0;
            J === !0 ? m0 = M(["eqn-num"], [], e) : J === !1 ? m0 = M([], [], e) : m0 = M([], p0(J, e, !0), e), m0.depth = V.depth, m0.height = V.height, me.push({
              type: "elem",
              elem: m0,
              shift: o0
            });
          }
          for (n = 0, x0 = 0; n < a || x0 < h0.length; ++n, ++x0) {
            var Ke;
            let V = h0[x0],
              o0 = !0;
            for (; ((S0 = V) == null ? void 0 : S0.type) === "separator";) {
              var S0;
              if (o0 || (b0 = M(["arraycolsep"], []), b0.style.width = A(e.fontMetrics().doubleRuleSep), g0.push(b0)), V.separator === "|" || V.separator === ":") {
                let I0 = V.separator === "|" ? "solid" : "dashed",
                  R0 = M(["vertical-separator"], [], e);
                R0.style.height = A(H), R0.style.borderRightWidth = A(p), R0.style.borderRightStyle = I0, R0.style.margin = "0 " + A(-p / 2);
                let Qe = H - X;
                Qe && (R0.style.verticalAlign = A(-Qe)), g0.push(R0);
              } else throw new k("Invalid separator type: " + V.separator);
              x0++, V = h0[x0], o0 = !1;
            }
            if (n >= a) continue;
            let J;
            if (n > 0 || t.hskipBeforeAndAfter) {
              var ve, Je;
              J = (ve = (Je = V) == null ? void 0 : Je.pregap) != null ? ve : y, J !== 0 && (b0 = M(["arraycolsep"], []), b0.style.width = A(J), g0.push(b0));
            }
            let m0 = [];
            for (r = 0; r < s; ++r) {
              let I0 = u[r],
                R0 = I0[n];
              if (!R0) continue;
              let Qe = I0.pos - X;
              R0.depth = I0.depth, R0.height = I0.height, m0.push({
                type: "elem",
                elem: R0,
                shift: Qe
              });
            }
            let E0 = U({
                positionType: "individualShift",
                children: m0
              }, e),
              V0 = M(["col-align-" + (((Ke = V) == null ? void 0 : Ke.align) || "c")], [E0]);
            if (g0.push(V0), n < a - 1 || t.hskipBeforeAndAfter) {
              var N0, de;
              J = (N0 = (de = V) == null ? void 0 : de.postgap) != null ? N0 : y, J !== 0 && (b0 = M(["arraycolsep"], []), b0.style.width = A(J), g0.push(b0));
            }
          }
          let fe = M(["mtable"], g0);
          if (m.length > 0) {
            let V = ce("hline", e, p),
              o0 = ce("hdashline", e, p),
              J = [{
                type: "elem",
                elem: fe,
                shift: 0
              }];
            for (; m.length > 0;) {
              let m0 = m.pop(),
                E0 = m0.pos - X;
              m0.isDashed ? J.push({
                type: "elem",
                elem: o0,
                shift: E0
              }) : J.push({
                type: "elem",
                elem: V,
                shift: E0
              });
            }
            fe = U({
              positionType: "individualShift",
              children: J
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
        R1 = {
          c: "center ",
          l: "left ",
          r: "right "
        },
        _0 = function (t, e) {
          let r = [],
            n = new z("mtd", [], ["mtr-glue"]),
            s = new z("mtd", [], ["mml-eqn-num"]);
          for (let y = 0; y < t.body.length; y++) {
            let w = t.body[y],
              v = [];
            for (let B = 0; B < w.length; B++) v.push(new z("mtd", [Z(w[B], e)]));
            t.tags && t.tags[y] && (v.unshift(n), v.push(n), t.leqno ? v.unshift(s) : v.push(s)), r.push(new z("mtr", v));
          }
          let o = new z("mtable", r),
            a = t.arraystretch === .5 ? .1 : .16 + t.arraystretch - 1 + (t.addJot ? .09 : 0);
          o.setAttribute("rowspacing", A(a));
          let u = "",
            m = "";
          if (t.cols && t.cols.length > 0) {
            let y = t.cols,
              w = "",
              v = !1,
              B = 0,
              q = y.length;
            y[0].type === "separator" && (u += "top ", B = 1), y[y.length - 1].type === "separator" && (u += "bottom ", q -= 1);
            for (let P = B; P < q; P++) {
              let H = y[P];
              H.type === "align" ? (m += R1[H.align], v && (w += "none "), v = !0) : H.type === "separator" && v && (w += H.separator === "|" ? "solid " : "dashed ", v = !1);
            }
            o.setAttribute("columnalign", m.trim()), /[sd]/.test(w) && o.setAttribute("columnlines", w.trim());
          }
          if (t.colSeparationType === "align") {
            let y = t.cols || [],
              w = "";
            for (let v = 1; v < y.length; v++) w += v % 2 ? "0em " : "1em ";
            o.setAttribute("columnspacing", w.trim());
          } else t.colSeparationType === "alignat" || t.colSeparationType === "gather" ? o.setAttribute("columnspacing", "0em") : t.colSeparationType === "small" ? o.setAttribute("columnspacing", "0.2778em") : t.colSeparationType === "CD" ? o.setAttribute("columnspacing", "0.5em") : o.setAttribute("columnspacing", "1em");
          let p = "",
            b = t.hLinesBeforeRow;
          u += b[0].length > 0 ? "left " : "", u += b[b.length - 1].length > 0 ? "right " : "";
          for (let y = 1; y < b.length - 1; y++) p += b[y].length === 0 ? "none " : b[y][0] ? "dashed " : "solid ";
          return /[sd]/.test(p) && o.setAttribute("rowlines", p.trim()), u !== "" && (o = new z("menclose", [o]), o.setAttribute("notation", u.trim())), t.arraystretch && t.arraystretch < 1 && (o = new z("mstyle", [o]), o.setAttribute("scriptlevel", "1")), o;
        },
        Ir = function (t, e) {
          t.envName.includes("ed") || Xe(t);
          let r = [],
            n = t.envName.includes("at") ? "alignat" : "align",
            s = t.envName === "split",
            o = J0(t.parser, {
              cols: r,
              addJot: !0,
              autoTag: s ? void 0 : Ct(t.envName),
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
              let w = _(e[0].body[y], "textord");
              b += w.text;
            }
            a = Number(b), u = a * 2;
          }
          let p = !u;
          o.body.forEach(function (b) {
            for (let y = 1; y < b.length; y += 2) {
              let w = _(b[y], "styling");
              _(w.body[0], "ordgroup").body.unshift(m);
            }
            if (p) u < b.length && (u = b.length);else {
              let y = b.length / 2;
              if (a < y) throw new k("Too many math in a row: " + ("expected " + a + ", but got " + y), b[0]);
            }
          });
          for (let b = 0; b < u; ++b) {
            let y = "r",
              w = 0;
            b % 2 === 1 ? y = "l" : b > 0 && p && (w = 1), r[b] = {
              type: "align",
              align: y,
              pregap: w,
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
          let s = (Pe(e[0]) ? [e[0]] : _(e[0], "ordgroup").body).map(function (a) {
              let m = _e(a).text;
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
          return J0(t.parser, o, Dt(t.envName));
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
          let s = J0(t.parser, n, Dt(t.envName)),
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
          let s = (Pe(e[0]) ? [e[0]] : _(e[0], "ordgroup").body).map(function (u) {
            let p = _e(u).text;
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
            r = J0(t.parser, e, Dt(t.envName));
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
        handler: Ir,
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["gathered", "gather", "gather*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          I1.has(t.envName) && Xe(t);
          let e = {
            cols: [{
              type: "align",
              align: "c"
            }],
            addJot: !0,
            colSeparationType: "gather",
            autoTag: Ct(t.envName),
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
        handler: Ir,
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), L0({
        type: "array",
        names: ["equation", "equation*"],
        props: {
          numArgs: 0
        },
        handler(t) {
          Xe(t);
          let e = {
            autoTag: Ct(t.envName),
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
          return Xe(t), v1(t.parser);
        },
        htmlBuilder: F0,
        mathmlBuilder: _0
      }), h("\\nonumber", "\\gdef\\@eqnsw{0}"), h("\\notag", "\\nonumber"), C({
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
      var Rr = qr;
      C({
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
          for (let a = 0; a < s.body.length; ++a) o += _(s.body[a], "textord").text;
          if (n === "\\begin") {
            if (!Rr.hasOwnProperty(o)) throw new k("No such environment: " + o, s);
            let a = Rr[o],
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
              w = _(r.parseFunction(), "environment");
            if (w.name !== o) throw new k("Mismatch: \\begin{" + o + "} matched by \\end{" + w.name + "}", y);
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
      let Or = (t, e) => {
          let r = t.font,
            n = e.withFont(r);
          return W(t.body, n);
        },
        Hr = (t, e) => {
          let r = t.font,
            n = e.withFont(r);
          return Z(t.body, n);
        },
        Lr = {
          "\\Bbb": "\\mathbb",
          "\\bold": "\\mathbf",
          "\\frak": "\\mathfrak",
          "\\bm": "\\boldsymbol"
        };
      C({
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
            s = Oe(e[0]),
            o = n;
          return o in Lr && (o = Lr[o]), {
            type: "font",
            mode: r.mode,
            font: o.slice(1),
            body: s
          };
        },
        htmlBuilder: Or,
        mathmlBuilder: Hr
      }), C({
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
            mclass: $e(n),
            body: [{
              type: "font",
              mode: r.mode,
              font: "boldsymbol",
              body: n
            }],
            isCharacterBox: t0(n)
          };
        }
      }), C({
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
        htmlBuilder: Or,
        mathmlBuilder: Hr
      });
      let O1 = (t, e) => {
          let r = e.style,
            n = r.fracNum(),
            s = r.fracDen(),
            o;
          o = e.havingStyle(n);
          let a = W(t.numer, o, e);
          if (t.continued) {
            let G = 8.5 / e.fontMetrics().ptPerEm,
              X = 3.5 / e.fontMetrics().ptPerEm;
            a.height = a.height < G ? G : a.height, a.depth = a.depth < X ? X : a.depth;
          }
          o = e.havingStyle(s);
          let u = W(t.denom, o, e),
            m,
            p,
            b;
          t.hasBarLine ? (t.barSize ? (p = n0(t.barSize, e), m = ce("frac-line", e, p)) : m = ce("frac-line", e), p = m.height, b = m.height) : (m = null, p = 0, b = e.fontMetrics().defaultRuleThickness);
          let y, w, v;
          r.size === L.DISPLAY.size ? (y = e.fontMetrics().num1, p > 0 ? w = 3 * b : w = 7 * b, v = e.fontMetrics().denom1) : (p > 0 ? (y = e.fontMetrics().num2, w = b) : (y = e.fontMetrics().num3, w = 3 * b), v = e.fontMetrics().denom2);
          let B;
          if (m) {
            let G = e.fontMetrics().axisHeight;
            y - a.depth - (G + .5 * p) < w && (y += w - (y - a.depth - (G + .5 * p))), G - .5 * p - (u.height - v) < w && (v += w - (G - .5 * p - (u.height - v)));
            let X = -(G - .5 * p);
            B = U({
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
            let G = y - a.depth - (u.height - v);
            G < w && (y += .5 * (w - G), v += .5 * (w - G)), B = U({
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
          o = e.havingStyle(r), B.height *= o.sizeMultiplier / e.sizeMultiplier, B.depth *= o.sizeMultiplier / e.sizeMultiplier;
          let q;
          r.size === L.DISPLAY.size ? q = e.fontMetrics().delim1 : r.size === L.SCRIPTSCRIPT.size ? q = e.havingStyle(L.SCRIPT).fontMetrics().delim2 : q = e.fontMetrics().delim2;
          let P, H;
          return t.leftDelim == null ? P = ye(e, ["mopen"]) : P = Tt(t.leftDelim, q, !0, e.havingStyle(r), t.mode, ["mopen"]), t.continued ? H = M([]) : t.rightDelim == null ? H = ye(e, ["mclose"]) : H = Tt(t.rightDelim, q, !0, e.havingStyle(r), t.mode, ["mclose"]), M(["mord"].concat(o.sizingClasses(e)), [P, M(["mfrac"], [B]), H], e);
        },
        H1 = (t, e) => {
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
            return pt(n);
          }
          return r;
        },
        Fr = (t, e) => e ? {
          type: "styling",
          mode: t.mode,
          style: e,
          body: [t]
        } : t;
      C({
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
          return p || n.startsWith("\\d") ? b = "display" : n.startsWith("\\t") && (b = "text"), Fr({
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
        htmlBuilder: O1,
        mathmlBuilder: H1
      }), C({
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
      let _r = ["display", "text", "script", "scriptscript"],
        Pr = function (t) {
          let e = null;
          return t.length > 0 && (e = t, e = e === "." ? null : e), e;
        };
      C({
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
            o = Oe(e[0]),
            a = o.type === "atom" && o.family === "open" ? Pr(o.text) : null,
            u = Oe(e[1]),
            m = u.type === "atom" && u.family === "close" ? Pr(u.text) : null,
            p = _(e[2], "size"),
            b,
            y = null;
          p.isBlank ? b = !0 : (y = p.value, b = y.number > 0);
          let w = null,
            v = e[3];
          if (v.type === "ordgroup") {
            if (v.body.length > 0) {
              let B = _(v.body[0], "textord");
              w = _r[Number(B.text)];
            }
          } else v = _(v, "textord"), w = _r[Number(v.text)];
          return Fr({
            type: "genfrac",
            mode: r.mode,
            numer: n,
            denom: s,
            continued: !1,
            hasBarLine: b,
            barSize: y,
            leftDelim: a,
            rightDelim: m
          }, w);
        }
      }), C({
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
            size: _(e[0], "size").value,
            token: s
          };
        }
      }), C({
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
            o = _(e[1], "infix").size;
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
      let Gr = (t, e) => {
        let r = e.style,
          n,
          s;
        t.type === "supsub" ? (n = t.sup ? W(t.sup, e.havingStyle(r.sup()), e) : W(t.sub, e.havingStyle(r.sub()), e), s = _(t.base, "horizBrace")) : s = _(t, "horizBrace");
        let o = W(s.base, e.havingBaseStyle(L.DISPLAY)),
          a = Fe(s, e),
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