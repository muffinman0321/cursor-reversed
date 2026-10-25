let xe = function (t, e, r) {
          let n = i0.math[t] && i0.math[t].replace,
            s = lt(n || t, e, r);
          if (!s) throw new Error("Unsupported symbol " + t + " and font size " + e + ".");
          return s;
        },
        wt = function (t, e, r, n) {
          let s = r.havingBaseStyle(e),
            o = M(n.concat(s.sizingClasses(r)), [t], r),
            a = s.sizeMultiplier / r.sizeMultiplier;
          return o.height *= a, o.depth *= a, o.maxFontSize = s.sizeMultiplier, o;
        },
        kr = function (t, e, r) {
          let n = e.havingBaseStyle(r),
            s = (1 - e.sizeMultiplier / n.sizeMultiplier) * e.fontMetrics().axisHeight;
          t.classes.push("delimcenter"), t.style.top = A(s), t.height -= s, t.depth += s;
        },
        M1 = function (t, e, r, n, s, o) {
          let a = v0(t, "Main-Regular", s, n),
            u = wt(a, e, n, o);
          return r && kr(u, n, e), u;
        },
        z1 = function (t, e, r, n) {
          return v0(t, "Size" + e + "-Regular", r, n);
        },
        vr = function (t, e, r, n, s, o) {
          let a = z1(t, e, s, n),
            u = wt(M(["delimsizing", "size" + e], [a], n), L.TEXT, n, o);
          return r && kr(u, n, L.TEXT), u;
        },
        kt = function (t, e, r) {
          let n;
          return e === "Size1-Regular" ? n = "delim-size1" : n = "delim-size4", {
            type: "elem",
            elem: M(["delimsizinginner", n], [M([], [v0(t, e, r)])])
          };
        },
        vt = function (t, e, r) {
          let n = H0["Size4-Regular"][t.charCodeAt(0)] ? H0["Size4-Regular"][t.charCodeAt(0)][4] : H0["Size1-Regular"][t.charCodeAt(0)][4],
            s = new Y0("inner", Ln(t, Math.round(1e3 * e))),
            o = new P0([s], {
              width: A(n),
              height: A(e),
              style: "width:" + A(n),
              viewBox: "0 0 " + 1e3 * n + " " + Math.round(1e3 * e),
              preserveAspectRatio: "xMinYMin"
            }),
            a = Z0([], [o], r);
          return a.height = e, a.style.height = A(e), a.style.width = A(n), {
            type: "elem",
            elem: a
          };
        },
        St = .008,
        Ue = {
          type: "kern",
          size: -1 * St
        },
        A1 = new Set(["|", "\\lvert", "\\rvert", "\\vert"]),
        T1 = new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]),
        Sr = function (t, e, r, n, s, o) {
          let a,
            u,
            m,
            p,
            b = "",
            y = 0;
          a = m = p = t, u = null;
          let w = "Size1-Regular";
          t === "\\uparrow" ? m = p = "\u23D0" : t === "\\Uparrow" ? m = p = "\u2016" : t === "\\downarrow" ? a = m = "\u23D0" : t === "\\Downarrow" ? a = m = "\u2016" : t === "\\updownarrow" ? (a = "\\uparrow", m = "\u23D0", p = "\\downarrow") : t === "\\Updownarrow" ? (a = "\\Uparrow", m = "\u2016", p = "\\Downarrow") : A1.has(t) ? (m = "\u2223", b = "vert", y = 333) : T1.has(t) ? (m = "\u2225", b = "doublevert", y = 556) : t === "[" || t === "\\lbrack" ? (a = "\u23A1", m = "\u23A2", p = "\u23A3", w = "Size4-Regular", b = "lbrack", y = 667) : t === "]" || t === "\\rbrack" ? (a = "\u23A4", m = "\u23A5", p = "\u23A6", w = "Size4-Regular", b = "rbrack", y = 667) : t === "\\lfloor" || t === "\u230A" ? (m = a = "\u23A2", p = "\u23A3", w = "Size4-Regular", b = "lfloor", y = 667) : t === "\\lceil" || t === "\u2308" ? (a = "\u23A1", m = p = "\u23A2", w = "Size4-Regular", b = "lceil", y = 667) : t === "\\rfloor" || t === "\u230B" ? (m = a = "\u23A5", p = "\u23A6", w = "Size4-Regular", b = "rfloor", y = 667) : t === "\\rceil" || t === "\u2309" ? (a = "\u23A4", m = p = "\u23A5", w = "Size4-Regular", b = "rceil", y = 667) : t === "(" || t === "\\lparen" ? (a = "\u239B", m = "\u239C", p = "\u239D", w = "Size4-Regular", b = "lparen", y = 875) : t === ")" || t === "\\rparen" ? (a = "\u239E", m = "\u239F", p = "\u23A0", w = "Size4-Regular", b = "rparen", y = 875) : t === "\\{" || t === "\\lbrace" ? (a = "\u23A7", u = "\u23A8", p = "\u23A9", m = "\u23AA", w = "Size4-Regular") : t === "\\}" || t === "\\rbrace" ? (a = "\u23AB", u = "\u23AC", p = "\u23AD", m = "\u23AA", w = "Size4-Regular") : t === "\\lgroup" || t === "\u27EE" ? (a = "\u23A7", p = "\u23A9", m = "\u23AA", w = "Size4-Regular") : t === "\\rgroup" || t === "\u27EF" ? (a = "\u23AB", p = "\u23AD", m = "\u23AA", w = "Size4-Regular") : t === "\\lmoustache" || t === "\u23B0" ? (a = "\u23A7", p = "\u23AD", m = "\u23AA", w = "Size4-Regular") : (t === "\\rmoustache" || t === "\u23B1") && (a = "\u23AB", p = "\u23A9", m = "\u23AA", w = "Size4-Regular");
          let v = xe(a, w, s),
            B = v.height + v.depth,
            q = xe(m, w, s),
            P = q.height + q.depth,
            H = xe(p, w, s),
            G = H.height + H.depth,
            X = 0,
            h0 = 1;
          if (u !== null) {
            let N0 = xe(u, w, s);
            X = N0.height + N0.depth, h0 = 2;
          }
          let g0 = B + G + X,
            b0 = Math.max(0, Math.ceil((e - g0) / (h0 * P))),
            x0 = g0 + b0 * h0 * P,
            me = n.fontMetrics().axisHeight;
          r && (me *= n.sizeMultiplier);
          let Ke = x0 / 2 - me,
            S0 = [];
          if (b.length > 0) {
            let N0 = x0 - B - G,
              de = Math.round(x0 * 1e3),
              fe = Fn(b, Math.round(N0 * 1e3)),
              V = new Y0(b, fe),
              o0 = A(y / 1e3),
              J = A(de / 1e3),
              m0 = new P0([V], {
                width: o0,
                height: J,
                viewBox: "0 0 " + y + " " + de
              }),
              E0 = Z0([], [m0], n);
            E0.height = de / 1e3, E0.style.width = o0, E0.style.height = J, S0.push({
              type: "elem",
              elem: E0
            });
          } else {
            if (S0.push(kt(p, w, s)), S0.push(Ue), u === null) {
              let N0 = x0 - B - G + 2 * St;
              S0.push(vt(m, N0, n));
            } else {
              let N0 = (x0 - B - G - X) / 2 + 2 * St;
              S0.push(vt(m, N0, n)), S0.push(Ue), S0.push(kt(u, w, s)), S0.push(Ue), S0.push(vt(m, N0, n));
            }
            S0.push(Ue), S0.push(kt(a, w, s));
          }
          let ve = n.havingBaseStyle(L.TEXT),
            Je = U({
              positionType: "bottom",
              positionData: Ke,
              children: S0
            }, ve);
          return wt(M(["delimsizing", "mult"], [Je], ve), L.TEXT, n, o);
        },
        Mt = 80,
        zt = .08,
        At = function (t, e, r, n, s) {
          let o = Hn(t, n, r),
            a = new Y0(t, o),
            u = new P0([a], {
              width: "400em",
              height: A(e),
              viewBox: "0 0 400000 " + r,
              preserveAspectRatio: "xMinYMin slice"
            });
          return Z0(["hide-tail"], [u], s);
        },
        B1 = function (t, e) {
          let r = e.havingBaseSizing(),
            n = Br("\\surd", t * r.sizeMultiplier, Tr, r),
            s = r.sizeMultiplier,
            o = Math.max(0, e.minRuleThickness - e.fontMetrics().sqrtRuleThickness),
            a,
            u = 0,
            m = 0,
            p = 0,
            b;
          return n.type === "small" ? (p = 1e3 + 1e3 * o + Mt, t < 1 ? s = 1 : t < 1.4 && (s = .7), u = (1 + o + zt) / s, m = (1 + o) / s, a = At("sqrtMain", u, p, o, e), a.style.minWidth = "0.853em", b = .833 / s) : n.type === "large" ? (p = (1e3 + Mt) * we[n.size], m = (we[n.size] + o) / s, u = (we[n.size] + o + zt) / s, a = At("sqrtSize" + n.size, u, p, o, e), a.style.minWidth = "1.02em", b = 1 / s) : (u = t + o + zt, m = t + o, p = Math.floor(1e3 * t + o) + Mt, a = At("sqrtTall", u, p, o, e), a.style.minWidth = "0.742em", b = 1.056), a.height = m, a.style.height = A(u), {
            span: a,
            advanceWidth: b,
            ruleWidth: (e.fontMetrics().sqrtRuleThickness + o) * s
          };
        },
        Mr = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "\\surd"]),
        C1 = new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1"]),
        zr = new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]),
        we = [0, 1.2, 1.8, 2.4, 3],
        Ar = function (t, e, r, n, s) {
          if (t === "<" || t === "\\lt" || t === "\u27E8" ? t = "\\langle" : (t === ">" || t === "\\gt" || t === "\u27E9") && (t = "\\rangle"), Mr.has(t) || zr.has(t)) return vr(t, e, !1, r, n, s);
          if (C1.has(t)) return Sr(t, we[e], !1, r, n, s);
          throw new k("Illegal delimiter: '" + t + "'");
        },
        D1 = [{
          type: "small",
          style: L.SCRIPTSCRIPT
        }, {
          type: "small",
          style: L.SCRIPT
        }, {
          type: "small",
          style: L.TEXT
        }, {
          type: "large",
          size: 1
        }, {
          type: "large",
          size: 2
        }, {
          type: "large",
          size: 3
        }, {
          type: "large",
          size: 4
        }],
        q1 = [{
          type: "small",
          style: L.SCRIPTSCRIPT
        }, {
          type: "small",
          style: L.SCRIPT
        }, {
          type: "small",
          style: L.TEXT
        }, {
          type: "stack"
        }],
        Tr = [{
          type: "small",
          style: L.SCRIPTSCRIPT
        }, {
          type: "small",
          style: L.SCRIPT
        }, {
          type: "small",
          style: L.TEXT
        }, {
          type: "large",
          size: 1
        }, {
          type: "large",
          size: 2
        }, {
          type: "large",
          size: 3
        }, {
          type: "large",
          size: 4
        }, {
          type: "stack"
        }],
        N1 = function (t) {
          if (t.type === "small") return "Main-Regular";
          if (t.type === "large") return "Size" + t.size + "-Regular";
          if (t.type === "stack") return "Size4-Regular";
          {
            let e = t.type;
            throw new Error("Add support for delim type '" + e + "' here.");
          }
        },
        Br = function (t, e, r, n) {
          let s = Math.min(2, 3 - n.style.size);
          for (let o = s; o < r.length; o++) {
            let a = r[o];
            if (a.type === "stack") break;
            let u = xe(t, N1(a), "math"),
              m = u.height + u.depth;
            if (a.type === "small") {
              let p = n.havingBaseStyle(a.style);
              m *= p.sizeMultiplier;
            }
            if (m > e) return a;
          }
          return r[r.length - 1];
        },
        Tt = function (t, e, r, n, s, o) {
          t === "<" || t === "\\lt" || t === "\u27E8" ? t = "\\langle" : (t === ">" || t === "\\gt" || t === "\u27E9") && (t = "\\rangle");
          let a;
          zr.has(t) ? a = D1 : Mr.has(t) ? a = Tr : a = q1;
          let u = Br(t, e, a, n);
          return u.type === "small" ? M1(t, u.style, r, n, s, o) : u.type === "large" ? vr(t, u.size, r, n, s, o) : Sr(t, e, r, n, s, o);
        },
        Bt = function (t, e, r, n, s, o) {
          let a = n.fontMetrics().axisHeight * n.sizeMultiplier,
            u = 901,
            m = 5 / n.fontMetrics().ptPerEm,
            p = Math.max(e - a, r + a),
            b = Math.max(p / 500 * u, 2 * p - m);
          return Tt(t, b, !0, n, s, o);
        },
        Cr = {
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
        },
        E1 = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "<", ">", "\\langle", "\u27E8", "\\rangle", "\u27E9", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
      function We(t, e) {
        let r = Pe(t);
        if (r && E1.has(r.text)) return r;
        throw r ? new k("Invalid delimiter '" + r.text + "' after '" + e.funcName + "'", t) : new k("Invalid delimiter type '" + t.type + "'", t);
      }
      C({
        type: "delimsizing",
        names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
        props: {
          numArgs: 1,
          argTypes: ["primitive"]
        },
        handler: (t, e) => {
          let r = We(e[0], t);
          return {
            type: "delimsizing",
            mode: t.parser.mode,
            size: Cr[t.funcName].size,
            mclass: Cr[t.funcName].mclass,
            delim: r.text
          };
        },
        htmlBuilder: (t, e) => t.delim === "." ? M([t.mclass]) : Ar(t.delim, t.size, e, t.mode, [t.mclass]),
        mathmlBuilder: t => {
          let e = [];
          t.delim !== "." && e.push(q0(t.delim, t.mode));
          let r = new z("mo", e);
          t.mclass === "mopen" || t.mclass === "mclose" ? r.setAttribute("fence", "true") : r.setAttribute("fence", "false"), r.setAttribute("stretchy", "true");
          let n = A(we[t.size]);
          return r.setAttribute("minsize", n), r.setAttribute("maxsize", n), r;
        }
      });
      function Dr(t) {
        if (!t.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
      }
      C({
        type: "leftright-right",
        names: ["\\right"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          let r = t.parser.gullet.macros.get("\\current@color");
          if (r && typeof r != "string") throw new k("\\current@color set to non-string in \\right");
          return {
            type: "leftright-right",
            mode: t.parser.mode,
            delim: We(e[0], t).text,
            color: r
          };
        }
      }), C({
        type: "leftright",
        names: ["\\left"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          let r = We(e[0], t),
            n = t.parser;
          ++n.leftrightDepth;
          let s = n.parseExpression(!1);
          --n.leftrightDepth, n.expect("\\right", !1);
          let o = _(n.parseFunction(), "leftright-right");
          return {
            type: "leftright",
            mode: n.mode,
            body: s,
            left: r.text,
            right: o.delim,
            rightColor: o.color
          };
        },
        htmlBuilder: (t, e) => {
          Dr(t);
          let r = p0(t.body, e, !0, ["mopen", "mclose"]),
            n = 0,
            s = 0,
            o = !1;
          for (let m = 0; m < r.length; m++) r[m].isMiddle ? o = !0 : (n = Math.max(r[m].height, n), s = Math.max(r[m].depth, s));
          n *= e.sizeMultiplier, s *= e.sizeMultiplier;
          let a;
          if (t.left === "." ? a = ye(e, ["mopen"]) : a = Bt(t.left, n, s, e, t.mode, ["mopen"]), r.unshift(a), o) for (let m = 1; m < r.length; m++) {
            let b = r[m].isMiddle;
            b && (r[m] = Bt(b.delim, n, s, b.options, t.mode, []));
          }
          let u;
          if (t.right === ".") u = ye(e, ["mclose"]);else {
            let m = t.rightColor ? e.withColor(t.rightColor) : e;
            u = Bt(t.right, n, s, m, t.mode, ["mclose"]);
          }
          return r.push(u), M(["minner"], r, e);
        },
        mathmlBuilder: (t, e) => {
          Dr(t);
          let r = T0(t.body, e);
          if (t.left !== ".") {
            let n = new z("mo", [q0(t.left, t.mode)]);
            n.setAttribute("fence", "true"), r.unshift(n);
          }
          if (t.right !== ".") {
            let n = new z("mo", [q0(t.right, t.mode)]);
            n.setAttribute("fence", "true"), t.rightColor && n.setAttribute("mathcolor", t.rightColor), r.push(n);
          }
          return pt(r);
        }
      }), C({
        type: "middle",
        names: ["\\middle"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          let r = We(e[0], t);
          if (!t.parser.leftrightDepth) throw new k("\\middle without preceding \\left", r);
          return {
            type: "middle",
            mode: t.parser.mode,
            delim: r.text
          };
        },
        htmlBuilder: (t, e) => {
          let r;
          if (t.delim === ".") r = ye(e, []);else {
            r = Ar(t.delim, 1, e, t.mode, []);
            let n = {
              delim: t.delim,
              options: e
            };
            r.isMiddle = n;
          }
          return r;
        },
        mathmlBuilder: (t, e) => {
          let r = t.delim === "\\vert" || t.delim === "|" ? q0("|", "text") : q0(t.delim, t.mode),
            n = new z("mo", [r]);
          return n.setAttribute("fence", "true"), n.setAttribute("lspace", "0.05em"), n.setAttribute("rspace", "0.05em"), n;
        }
      });
      let Ve = (t, e) => {
          let r = ue(W(t.body, e), e),
            n = t.label.slice(1),
            s = e.sizeMultiplier,
            o,
            a = 0,
            u = t0(t.body);
          if (n === "sout") o = M(["stretchy", "sout"]), o.height = e.fontMetrics().defaultRuleThickness / s, a = -.5 * e.fontMetrics().xHeight;else if (n === "phase") {
            let p = n0({
                number: .6,
                unit: "pt"
              }, e),
              b = n0({
                number: .35,
                unit: "ex"
              }, e),
              y = e.havingBaseSizing();
            s = s / y.sizeMultiplier;
            let w = r.height + r.depth + p + b;
            r.style.paddingLeft = A(w / 2 + p);
            let v = Math.floor(1e3 * w * s),
              B = Rn(v),
              q = new P0([new Y0("phase", B)], {
                width: "400em",
                height: A(v / 1e3),
                viewBox: "0 0 400000 " + v,
                preserveAspectRatio: "xMinYMin slice"
              });
            o = Z0(["hide-tail"], [q], e), o.style.height = A(w), a = r.depth + p + b;
          } else {
            /cancel/.test(n) ? u || r.classes.push("cancel-pad") : n === "angl" ? r.classes.push("anglpad") : r.classes.push("boxpad");
            let p = 0,
              b = 0,
              y = 0;
            /box/.test(n) ? (y = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness), p = e.fontMetrics().fboxsep + (n === "colorbox" ? 0 : y), b = p) : n === "angl" ? (y = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), p = 4 * y, b = Math.max(0, .25 - r.depth)) : (p = u ? .2 : 0, b = p), o = b1(r, n, p, b, e), /fbox|boxed|fcolorbox/.test(n) ? (o.style.borderStyle = "solid", o.style.borderWidth = A(y)) : n === "angl" && y !== .049 && (o.style.borderTopWidth = A(y), o.style.borderRightWidth = A(y)), a = r.depth + b, t.backgroundColor && (o.style.backgroundColor = t.backgroundColor, t.borderColor && (o.style.borderColor = t.borderColor));
          }
          let m;
          if (t.backgroundColor) m = U({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: o,
              shift: a
            }, {
              type: "elem",
              elem: r,
              shift: 0
            }]
          }, e);else {
            let p = /cancel|phase/.test(n) ? ["svg-align"] : [];
            m = U({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: r,
                shift: 0
              }, {
                type: "elem",
                elem: o,
                shift: a,
                wrapperClasses: p
              }]
            }, e);
          }
          return /cancel/.test(n) && (m.height = r.height, m.depth = r.depth), /cancel/.test(n) && !u ? M(["mord", "cancel-lap"], [m], e) : M(["mord"], [m], e);
        },
        je = (t, e) => {
          let r = 0,
            n = new z(t.label.includes("colorbox") ? "mpadded" : "menclose", [Z(t.body, e)]);
          switch (t.label) {
            case "\\cancel":
              n.setAttribute("notation", "updiagonalstrike");
              break;
            case "\\bcancel":
              n.setAttribute("notation", "downdiagonalstrike");
              break;
            case "\\phase":
              n.setAttribute("notation", "phasorangle");
              break;
            case "\\sout":
              n.setAttribute("notation", "horizontalstrike");
              break;
            case "\\fbox":
              n.setAttribute("notation", "box");
              break;
            case "\\angl":
              n.setAttribute("notation", "actuarial");
              break;
            case "\\fcolorbox":
            case "\\colorbox":
              if (r = e.fontMetrics().fboxsep * e.fontMetrics().ptPerEm, n.setAttribute("width", "+" + 2 * r + "pt"), n.setAttribute("height", "+" + 2 * r + "pt"), n.setAttribute("lspace", r + "pt"), n.setAttribute("voffset", r + "pt"), t.label === "\\fcolorbox") {
                let s = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness);
                n.setAttribute("style", "border: " + A(s) + " solid " + t.borderColor);
              }
              break;
            case "\\xcancel":
              n.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
              break;
          }
          return t.backgroundColor && n.setAttribute("mathbackground", t.backgroundColor), n;
        };
      C({
        type: "enclose",
        names: ["\\colorbox"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "text"]
        },
        handler(t, e, r) {
          let {
              parser: n,
              funcName: s
            } = t,
            o = _(e[0], "color-token").color,
            a = e[1];
          return {
            type: "enclose",
            mode: n.mode,
            label: s,
            backgroundColor: o,
            body: a
          };
        },
        htmlBuilder: Ve,
        mathmlBuilder: je
      }), C({
        type: "enclose",
        names: ["\\fcolorbox"],
        props: {
          numArgs: 3,
          allowedInText: !0,
          argTypes: ["color", "color", "text"]
        },
        handler(t, e, r) {
          let {
              parser: n,
              funcName: s
            } = t,
            o = _(e[0], "color-token").color,
            a = _(e[1], "color-token").color,
            u = e[2];
          return {
            type: "enclose",
            mode: n.mode,
            label: s,
            backgroundColor: a,
            borderColor: o,
            body: u
          };
        },
        htmlBuilder: Ve,
        mathmlBuilder: je
      }), C({
        type: "enclose",
        names: ["\\fbox"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !0
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "enclose",
            mode: r.mode,
            label: "\\fbox",
            body: e[0]
          };
        }
      }), C({
        type: "enclose",
        names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0];
          return {
            type: "enclose",
            mode: r.mode,
            label: n,
            body: s
          };
        },
        htmlBuilder: Ve,
        mathmlBuilder: je
      }), C({
        type: "enclose",
        names: ["\\sout"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          let {
            parser: r,
            funcName: n
          } = t;
          r.mode === "math" && r.settings.reportNonstrict("mathVsSout", "LaTeX's \\sout works only in text mode");
          let s = e[0];
          return {
            type: "enclose",
            mode: r.mode,
            label: n,
            body: s
          };
        },
        htmlBuilder: Ve,
        mathmlBuilder: je
      }), C({
        type: "enclose",
        names: ["\\angl"],
        props: {
          numArgs: 1,
          argTypes: ["hbox"],
          allowedInText: !1
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "enclose",
            mode: r.mode,
            label: "\\angl",
            body: e[0]
          };
        }
      });
      let qr = {};
      function L0(t) {
        let {
            type: e,
            names: r,
            props: n,
            handler: s,
            htmlBuilder: o,
            mathmlBuilder: a
          } = t,
          u = {
            type: e,
            numArgs: n.numArgs || 0,
            allowedInText: !1,
            numOptionalArgs: 0,
            handler: s
          };
        for (let m = 0; m < r.length; ++m) qr[r[m]] = u;
        o && (Ie[e] = o), a && (Re[e] = a);
      }
      let Nr = {};
      function h(t, e) {
        Nr[t] = e;
      }
      class M0 {
        constructor(e, r, n) {
          this.lexer = e, this.start = r, this.end = n;
        }
        static range(e, r) {
          return r ? !e || !e.loc || !r.loc || e.loc.lexer !== r.loc.lexer ? null : new M0(e.loc.lexer, e.loc.start, r.loc.end) : e && e.loc;
        }
      }
      class B0 {
        constructor(e, r) {
          this.text = e, this.loc = r;
        }
        range(e, r) {
          return new B0(r, M0.range(this, e));
        }
      }
      function Er(t) {
        let e = [];
        t.consumeSpaces();
        let r = t.fetch().text;
        for (r === "\\relax" && (t.consume(), t.consumeSpaces(), r = t.fetch().text); r === "\\hline" || r === "\\hdashline";) t.consume(), e.push(r === "\\hdashline"), t.consumeSpaces(), r = t.fetch().text;
        return e;
      }
      let Xe = t => {
          if (!t.parser.settings.displayMode) throw new k("{" + t.envName + "} can be used only in display mode.");
        },
        I1 = new Set(["gather", "gather*"]);
      function Ct(t) {
        if (!t.includes("ed")) return !t.includes("*");
      }
      function J0(t, e, r) {
        let {
          hskipBeforeAndAfter: n,
          addJot: s,
          cols: o,
          arraystretch: a,
          colSeparationType: u,
          autoTag: m,
          singleRow: p,
          emptySingleRow: b,
          maxNumCols: y,
          leqno: w
        } = e;
        if (t.gullet.beginGroup(), p || t.gullet.macros.set("\\cr", "\\\\\\relax"), !a) {
          let h0 = t.gullet.expandMacroAsText("\\arraystretch");
          if (h0 == null) a = 1;else if (a = parseFloat(h0), !a || a < 0) throw new k("Invalid \\arraystretch: " + h0);
        }
        t.gullet.beginGroup();
        let v = [],
          B = [v],
          q = [],
          P = [],
          H = m != null ? [] : void 0;
        function G() {
          m && t.gullet.macros.set("\\@eqnsw", "1", !0);
        }
        function X() {
          H && (t.gullet.macros.get("\\df@tag") ? (H.push(t.subparse([new B0("\\df@tag")])), t.gullet.macros.set("\\df@tag", void 0, !0)) : H.push(!!m && t.gullet.macros.get("\\@eqnsw") === "1"));
        }
        for (G(), P.push(Er(t));;) {
          let h0 = t.parseExpression(!1, p ? "\\end" : "\\\\");
          t.gullet.endGroup(), t.gullet.beginGroup();
          let g0 = {
            type: "ordgroup",
            mode: t.mode,
            body: h0
          };
          r && (g0 = {
            type: "styling",
            mode: t.mode,
            style: r,
            body: [g0]
          }), v.push(g0);
          let b0 = t.fetch().text;
          if (b0 === "&") {
            if (y && v.length === y) {
              if (p || u) throw new k("Too many tab characters: &", t.nextToken);
              t.settings.reportNonstrict("textEnv", "Too few columns specified in the {array} column argument.");
            }
            t.consume();
          } else if (b0 === "\\end") {
            X(), v.length === 1 && g0.type === "styling" && g0.body.length === 1 && g0.body[0].type === "ordgroup" && g0.body[0].body.length === 0 && (B.length > 1 || !b) && B.pop(), P.length < B.length + 1 && P.push([]);
            break;
          } else if (b0 === "\\\\") {
            t.consume();
            let x0;
            t.gullet.future().text !== " " && (x0 = t.parseSizeGroup(!0)), q.push(x0 ? x0.value : null), X(), P.push(Er(t)), v = [], B.push(v), G();
          } else throw new k("Expected & or \\\\ or \\cr or \\end", t.nextToken);
        }
        return t.gullet.endGroup(), t.gullet.endGroup(), {
          type: "array",
          mode: t.mode,
          addJot: s,
          arraystretch: a,
          body: B,
          cols: o,
          rowGaps: q,
          hskipBeforeAndAfter: n,
          hLinesBeforeRow: P,
          colSeparationType: u,
          tags: H,
          leqno: w
        };
      }
      function Dt(t) {
        return t.slice(0, 1) === "d" ? "display" : "text";
      }