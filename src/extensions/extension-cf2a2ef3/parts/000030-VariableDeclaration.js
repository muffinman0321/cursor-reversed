let f1 = {
          widehat: "^",
          widecheck: "\u02C7",
          widetilde: "~",
          utilde: "~",
          overleftarrow: "\u2190",
          underleftarrow: "\u2190",
          xleftarrow: "\u2190",
          overrightarrow: "\u2192",
          underrightarrow: "\u2192",
          xrightarrow: "\u2192",
          underbrace: "\u23DF",
          overbrace: "\u23DE",
          underbracket: "\u23B5",
          overbracket: "\u23B4",
          overgroup: "\u23E0",
          undergroup: "\u23E1",
          overleftrightarrow: "\u2194",
          underleftrightarrow: "\u2194",
          xleftrightarrow: "\u2194",
          Overrightarrow: "\u21D2",
          xRightarrow: "\u21D2",
          overleftharpoon: "\u21BC",
          xleftharpoonup: "\u21BC",
          overrightharpoon: "\u21C0",
          xrightharpoonup: "\u21C0",
          xLeftarrow: "\u21D0",
          xLeftrightarrow: "\u21D4",
          xhookleftarrow: "\u21A9",
          xhookrightarrow: "\u21AA",
          xmapsto: "\u21A6",
          xrightharpoondown: "\u21C1",
          xleftharpoondown: "\u21BD",
          xrightleftharpoons: "\u21CC",
          xleftrightharpoons: "\u21CB",
          xtwoheadleftarrow: "\u219E",
          xtwoheadrightarrow: "\u21A0",
          xlongequal: "=",
          xtofrom: "\u21C4",
          xrightleftarrows: "\u21C4",
          xrightequilibrium: "\u21CC",
          xleftequilibrium: "\u21CB",
          "\\cdrightarrow": "\u2192",
          "\\cdleftarrow": "\u2190",
          "\\cdlongequal": "="
        },
        Le = function (t) {
          let e = new z("mo", [new u0(f1[t.replace(/^\\/, "")])]);
          return e.setAttribute("stretchy", "true"), e;
        },
        p1 = {
          overrightarrow: [["rightarrow"], .888, 522, "xMaxYMin"],
          overleftarrow: [["leftarrow"], .888, 522, "xMinYMin"],
          underrightarrow: [["rightarrow"], .888, 522, "xMaxYMin"],
          underleftarrow: [["leftarrow"], .888, 522, "xMinYMin"],
          xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"],
          "\\cdrightarrow": [["rightarrow"], 3, 522, "xMaxYMin"],
          xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"],
          "\\cdleftarrow": [["leftarrow"], 3, 522, "xMinYMin"],
          Overrightarrow: [["doublerightarrow"], .888, 560, "xMaxYMin"],
          xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"],
          xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"],
          overleftharpoon: [["leftharpoon"], .888, 522, "xMinYMin"],
          xleftharpoonup: [["leftharpoon"], .888, 522, "xMinYMin"],
          xleftharpoondown: [["leftharpoondown"], .888, 522, "xMinYMin"],
          overrightharpoon: [["rightharpoon"], .888, 522, "xMaxYMin"],
          xrightharpoonup: [["rightharpoon"], .888, 522, "xMaxYMin"],
          xrightharpoondown: [["rightharpoondown"], .888, 522, "xMaxYMin"],
          xlongequal: [["longequal"], .888, 334, "xMinYMin"],
          "\\cdlongequal": [["longequal"], 3, 334, "xMinYMin"],
          xtwoheadleftarrow: [["twoheadleftarrow"], .888, 334, "xMinYMin"],
          xtwoheadrightarrow: [["twoheadrightarrow"], .888, 334, "xMaxYMin"],
          overleftrightarrow: [["leftarrow", "rightarrow"], .888, 522],
          overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548],
          underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548],
          underleftrightarrow: [["leftarrow", "rightarrow"], .888, 522],
          xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522],
          xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560],
          xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716],
          xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716],
          xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522],
          xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522],
          overlinesegment: [["leftlinesegment", "rightlinesegment"], .888, 522],
          underlinesegment: [["leftlinesegment", "rightlinesegment"], .888, 522],
          overbracket: [["leftbracketover", "rightbracketover"], 1.6, 440],
          underbracket: [["leftbracketunder", "rightbracketunder"], 1.6, 410],
          overgroup: [["leftgroup", "rightgroup"], .888, 342],
          undergroup: [["leftgroupunder", "rightgroupunder"], .888, 342],
          xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522],
          xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528],
          xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901],
          xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716],
          xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716]
        },
        g1 = new Set(["widehat", "widecheck", "widetilde", "utilde"]),
        Fe = function (t, e) {
          function r() {
            let a = 4e5,
              u = t.label.slice(1);
            if (g1.has(u)) {
              let m = t,
                p = m.base.type === "ordgroup" ? m.base.body.length : 1,
                b,
                y,
                w;
              if (p > 5) u === "widehat" || u === "widecheck" ? (b = 420, a = 2364, w = .42, y = u + "4") : (b = 312, a = 2340, w = .34, y = "tilde4");else {
                let q = [1, 1, 2, 2, 3, 3][p];
                u === "widehat" || u === "widecheck" ? (a = [0, 1062, 2364, 2364, 2364][q], b = [0, 239, 300, 360, 420][q], w = [0, .24, .3, .3, .36, .42][q], y = u + q) : (a = [0, 600, 1033, 2339, 2340][q], b = [0, 260, 286, 306, 312][q], w = [0, .26, .286, .3, .306, .34][q], y = "tilde" + q);
              }
              let v = new Y0(y),
                B = new P0([v], {
                  width: "100%",
                  height: A(w),
                  viewBox: "0 0 " + a + " " + b,
                  preserveAspectRatio: "none"
                });
              return {
                span: Z0([], [B], e),
                minWidth: 0,
                height: w
              };
            } else {
              let m = [],
                p = p1[u],
                [b, y, w] = p,
                v = w / 1e3,
                B = b.length,
                q,
                P;
              if (B === 1) {
                let H = p[3];
                q = ["hide-tail"], P = [H];
              } else if (B === 2) q = ["halfarrow-left", "halfarrow-right"], P = ["xMinYMin", "xMaxYMin"];else if (B === 3) q = ["brace-left", "brace-center", "brace-right"], P = ["xMinYMin", "xMidYMin", "xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    ` + B + " children.");
              for (let H = 0; H < B; H++) {
                let G = new Y0(b[H]),
                  X = new P0([G], {
                    width: "400em",
                    height: A(v),
                    viewBox: "0 0 " + a + " " + w,
                    preserveAspectRatio: P[H] + " slice"
                  }),
                  h0 = Z0([q[H]], [X], e);
                if (B === 1) return {
                  span: h0,
                  minWidth: y,
                  height: v
                };
                h0.style.height = A(v), m.push(h0);
              }
              return {
                span: M(["stretchy"], m, e),
                minWidth: y,
                height: v
              };
            }
          }
          let {
            span: n,
            minWidth: s,
            height: o
          } = r();
          return n.height = o, n.style.height = A(o), s > 0 && (n.style.minWidth = A(s)), n;
        },
        b1 = function (t, e, r, n, s) {
          let o,
            a = t.height + t.depth + r + n;
          if (/fbox|color|angl/.test(e)) {
            if (o = M(["stretchy", e], [], s), e === "fbox") {
              let u = s.color && s.getColor();
              u && (o.style.borderColor = u);
            }
          } else {
            let u = [];
            /^[bx]cancel$/.test(e) && u.push(new st({
              x1: "0",
              y1: "0",
              x2: "100%",
              y2: "100%",
              "stroke-width": "0.046em"
            })), /^x?cancel$/.test(e) && u.push(new st({
              x1: "0",
              y1: "100%",
              x2: "100%",
              y2: "0",
              "stroke-width": "0.046em"
            }));
            let m = new P0(u, {
              width: "100%",
              height: A(a)
            });
            o = Z0([], [m], s);
          }
          return o.height = a, o.style.height = A(a), o;
        };
      function _(t, e) {
        if (!t || t.type !== e) throw new Error("Expected node of type " + e + ", but got " + (t ? "node of type " + t.type : String(t)));
        return t;
      }
      function _e(t) {
        let e = Pe(t);
        if (!e) throw new Error("Expected node of symbol group type, but got " + (t ? "node of type " + t.type : String(t)));
        return e;
      }
      function Pe(t) {
        return t && (t.type === "atom" || Zn.hasOwnProperty(t.type)) ? t : null;
      }
      let hr = t => {
          if (t instanceof z0) return t;
          if (Vn(t) && t.children.length === 1) return hr(t.children[0]);
        },
        yt = (t, e) => {
          let r, n, s;
          t && t.type === "supsub" ? (n = _(t.base, "accent"), r = n.base, t.base = r, s = Wn(W(t, e)), t.base = n) : (n = _(t, "accent"), r = n.base);
          let o = W(r, e.havingCrampedStyle()),
            a = n.isShifty && t0(r),
            u = 0;
          if (a) {
            var m, p;
            u = (m = (p = hr(o)) == null ? void 0 : p.skew) != null ? m : 0;
          }
          let b = n.label === "\\c",
            y = b ? o.height + o.depth : Math.min(o.height, e.fontMetrics().xHeight),
            w;
          if (n.isStretchy) w = Fe(n, e), w = U({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: o
            }, {
              type: "elem",
              elem: w,
              wrapperClasses: ["svg-align"],
              wrapperStyle: u > 0 ? {
                width: "calc(100% - " + A(2 * u) + ")",
                marginLeft: A(2 * u)
              } : void 0
            }]
          }, e);else {
            let B, q;
            n.label === "\\vec" ? (B = tr("vec", e), q = er.vec[1]) : (B = Ne({
              type: "textord",
              mode: n.mode,
              text: n.label
            }, e, "textord"), B = Un(B), B.italic = 0, q = B.width, b && (y += B.depth)), w = M(["accent-body"], [B]);
            let P = n.label === "\\textcircled";
            P && (w.classes.push("accent-full"), y = o.height);
            let H = u;
            P || (H -= q / 2), w.style.left = A(H), n.label === "\\textcircled" && (w.style.top = ".2em"), w = U({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: o
              }, {
                type: "kern",
                size: -y
              }, {
                type: "elem",
                elem: w
              }]
            }, e);
          }
          let v = M(["mord", "accent"], [w], e);
          return s ? (s.children[0] = v, s.height = Math.max(v.height, s.height), s.classes[0] = "mord", s) : v;
        },
        mr = (t, e) => {
          let r = t.isStretchy ? Le(t.label) : new z("mo", [q0(t.label, t.mode)]),
            n = new z("mover", [Z(t.base, e), r]);
          return n.setAttribute("accent", "true"), n;
        },
        y1 = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map(t => "\\" + t).join("|"));
      C({
        type: "accent",
        names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
        props: {
          numArgs: 1
        },
        handler: (t, e) => {
          let r = Oe(e[0]),
            n = !y1.test(t.funcName),
            s = !n || t.funcName === "\\widehat" || t.funcName === "\\widetilde" || t.funcName === "\\widecheck";
          return {
            type: "accent",
            mode: t.parser.mode,
            label: t.funcName,
            isStretchy: n,
            isShifty: s,
            base: r
          };
        },
        htmlBuilder: yt,
        mathmlBuilder: mr
      }), C({
        type: "accent",
        names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["primitive"]
        },
        handler: (t, e) => {
          let r = e[0],
            n = t.parser.mode;
          return n === "math" && (t.parser.settings.reportNonstrict("mathVsTextAccents", "LaTeX's accent " + t.funcName + " works only in text mode"), n = "text"), {
            type: "accent",
            mode: n,
            label: t.funcName,
            isStretchy: !1,
            isShifty: !0,
            base: r
          };
        },
        htmlBuilder: yt,
        mathmlBuilder: mr
      }), C({
        type: "accentUnder",
        names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"],
        props: {
          numArgs: 1
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0];
          return {
            type: "accentUnder",
            mode: r.mode,
            label: n,
            base: s
          };
        },
        htmlBuilder: (t, e) => {
          let r = W(t.base, e),
            n = Fe(t, e),
            s = t.label === "\\utilde" ? .12 : 0,
            o = U({
              positionType: "top",
              positionData: r.height,
              children: [{
                type: "elem",
                elem: n,
                wrapperClasses: ["svg-align"]
              }, {
                type: "kern",
                size: s
              }, {
                type: "elem",
                elem: r
              }]
            }, e);
          return M(["mord", "accentunder"], [o], e);
        },
        mathmlBuilder: (t, e) => {
          let r = Le(t.label),
            n = new z("munder", [Z(t.base, e), r]);
          return n.setAttribute("accentunder", "true"), n;
        }
      });
      let Ge = t => {
        let e = new z("mpadded", t ? [t] : []);
        return e.setAttribute("width", "+0.6em"), e.setAttribute("lspace", "0.3em"), e;
      };
      C({
        type: "xArrow",
        names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(t, e, r) {
          let {
            parser: n,
            funcName: s
          } = t;
          return {
            type: "xArrow",
            mode: n.mode,
            label: s,
            body: e[0],
            below: r[0]
          };
        },
        htmlBuilder(t, e) {
          let r = e.style,
            n = e.havingStyle(r.sup()),
            s = ue(W(t.body, n, e), e),
            o = t.label.slice(0, 2) === "\\x" ? "x" : "cd";
          s.classes.push(o + "-arrow-pad");
          let a;
          t.below && (n = e.havingStyle(r.sub()), a = ue(W(t.below, n, e), e), a.classes.push(o + "-arrow-pad"));
          let u = Fe(t, e),
            m = -e.fontMetrics().axisHeight + .5 * u.height,
            p = -e.fontMetrics().axisHeight - .5 * u.height - .111;
          (s.depth > .25 || t.label === "\\xleftequilibrium") && (p -= s.depth);
          let b;
          if (a) {
            let y = -e.fontMetrics().axisHeight + a.height + .5 * u.height + .111;
            b = U({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: s,
                shift: p
              }, {
                type: "elem",
                elem: u,
                shift: m
              }, {
                type: "elem",
                elem: a,
                shift: y
              }]
            }, e);
          } else b = U({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: s,
              shift: p
            }, {
              type: "elem",
              elem: u,
              shift: m
            }]
          }, e);
          return b.children[0].children[0].children[1].classes.push("svg-align"), M(["mrel", "x-arrow"], [b], e);
        },
        mathmlBuilder(t, e) {
          let r = Le(t.label);
          r.setAttribute("minsize", t.label.charAt(0) === "x" ? "1.75em" : "3.0em");
          let n;
          if (t.body) {
            let s = Ge(Z(t.body, e));
            if (t.below) {
              let o = Ge(Z(t.below, e));
              n = new z("munderover", [r, o, s]);
            } else n = new z("mover", [r, s]);
          } else if (t.below) {
            let s = Ge(Z(t.below, e));
            n = new z("munder", [r, s]);
          } else n = Ge(), n = new z("mover", [r, n]);
          return n;
        }
      });
      function dr(t, e) {
        let r = p0(t.body, e, !0);
        return M([t.mclass], r, e);
      }
      function fr(t, e) {
        let r,
          n = T0(t.body, e);
        return t.mclass === "minner" ? r = new z("mpadded", n) : t.mclass === "mord" ? t.isCharacterBox ? (r = n[0], r.type = "mi") : r = new z("mi", n) : (t.isCharacterBox ? (r = n[0], r.type = "mo") : r = new z("mo", n), t.mclass === "mbin" ? (r.attributes.lspace = "0.22em", r.attributes.rspace = "0.22em") : t.mclass === "mpunct" ? (r.attributes.lspace = "0em", r.attributes.rspace = "0.17em") : t.mclass === "mopen" || t.mclass === "mclose" ? (r.attributes.lspace = "0em", r.attributes.rspace = "0em") : t.mclass === "minner" && (r.attributes.lspace = "0.0556em", r.attributes.width = "+0.1111em")), r;
      }
      C({
        type: "mclass",
        names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler(t, e) {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0];
          return {
            type: "mclass",
            mode: r.mode,
            mclass: "m" + n.slice(5),
            body: c0(s),
            isCharacterBox: t0(s)
          };
        },
        htmlBuilder: dr,
        mathmlBuilder: fr
      });
      let $e = t => {
        let e = t.type === "ordgroup" && t.body.length ? t.body[0] : t;
        return e.type === "atom" && (e.family === "bin" || e.family === "rel") ? "m" + e.family : "mord";
      };
      C({
        type: "mclass",
        names: ["\\@binrel"],
        props: {
          numArgs: 2
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "mclass",
            mode: r.mode,
            mclass: $e(e[0]),
            body: c0(e[1]),
            isCharacterBox: t0(e[1])
          };
        }
      }), C({
        type: "mclass",
        names: ["\\stackrel", "\\overset", "\\underset"],
        props: {
          numArgs: 2
        },
        handler(t, e) {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[1],
            o = e[0],
            a;
          n !== "\\stackrel" ? a = $e(s) : a = "mrel";
          let u = {
              type: "op",
              mode: s.mode,
              limits: !0,
              alwaysHandleSupSub: !0,
              parentIsSupSub: !1,
              symbol: !1,
              suppressBaseShift: n !== "\\stackrel",
              body: c0(s)
            },
            m = {
              type: "supsub",
              mode: o.mode,
              base: u,
              sup: n === "\\underset" ? null : o,
              sub: n === "\\underset" ? o : null
            };
          return {
            type: "mclass",
            mode: r.mode,
            mclass: a,
            body: [m],
            isCharacterBox: t0(m)
          };
        },
        htmlBuilder: dr,
        mathmlBuilder: fr
      }), C({
        type: "pmb",
        names: ["\\pmb"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "pmb",
            mode: r.mode,
            mclass: $e(e[0]),
            body: c0(e[0])
          };
        },
        htmlBuilder(t, e) {
          let r = p0(t.body, e, !0),
            n = M([t.mclass], r, e);
          return n.style.textShadow = "0.02em 0.01em 0.04px", n;
        },
        mathmlBuilder(t, e) {
          let r = T0(t.body, e),
            n = new z("mstyle", r);
          return n.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), n;
        }
      });
      let x1 = {
          ">": "\\\\cdrightarrow",
          "<": "\\\\cdleftarrow",
          "=": "\\\\cdlongequal",
          A: "\\uparrow",
          V: "\\downarrow",
          "|": "\\Vert",
          ".": "no arrow"
        },
        pr = () => ({
          type: "styling",
          body: [],
          mode: "math",
          style: "display"
        }),
        gr = t => t.type === "textord" && t.text === "@",
        w1 = (t, e) => (t.type === "mathord" || t.type === "atom") && t.text === e;
      function k1(t, e, r) {
        let n = x1[t];
        switch (n) {
          case "\\\\cdrightarrow":
          case "\\\\cdleftarrow":
            return r.callFunction(n, [e[0]], [e[1]]);
          case "\\uparrow":
          case "\\downarrow":
            {
              let s = r.callFunction("\\\\cdleft", [e[0]], []),
                o = {
                  type: "atom",
                  text: n,
                  mode: "math",
                  family: "rel"
                },
                a = r.callFunction("\\Big", [o], []),
                u = r.callFunction("\\\\cdright", [e[1]], []),
                m = {
                  type: "ordgroup",
                  mode: "math",
                  body: [s, a, u]
                };
              return r.callFunction("\\\\cdparent", [m], []);
            }
          case "\\\\cdlongequal":
            return r.callFunction("\\\\cdlongequal", [], []);
          case "\\Vert":
            {
              let s = {
                type: "textord",
                text: "\\Vert",
                mode: "math"
              };
              return r.callFunction("\\Big", [s], []);
            }
          default:
            return {
              type: "textord",
              text: " ",
              mode: "math"
            };
        }
      }
      function v1(t) {
        let e = [];
        for (t.gullet.beginGroup(), t.gullet.macros.set("\\cr", "\\\\\\relax"), t.gullet.beginGroup();;) {
          e.push(t.parseExpression(!1, "\\\\")), t.gullet.endGroup(), t.gullet.beginGroup();
          let o = t.fetch().text;
          if (o === "&" || o === "\\\\") t.consume();else if (o === "\\end") {
            e[e.length - 1].length === 0 && e.pop();
            break;
          } else throw new k("Expected \\\\ or \\cr or \\end", t.nextToken);
        }
        let r = [],
          n = [r];
        for (let o = 0; o < e.length; o++) {
          let a = e[o],
            u = pr();
          for (let m = 0; m < a.length; m++) if (!gr(a[m])) u.body.push(a[m]);else {
            r.push(u), m += 1;
            let p = _e(a[m]).text,
              b = new Array(2);
            if (b[0] = {
              type: "ordgroup",
              mode: "math",
              body: []
            }, b[1] = {
              type: "ordgroup",
              mode: "math",
              body: []
            }, !"=|.".includes(p)) if ("<>AV".includes(p)) for (let v = 0; v < 2; v++) {
              let B = !0;
              for (let q = m + 1; q < a.length; q++) {
                if (w1(a[q], p)) {
                  B = !1, m = q;
                  break;
                }
                if (gr(a[q])) throw new k("Missing a " + p + " character to complete a CD arrow.", a[q]);
                b[v].body.push(a[q]);
              }
              if (B) throw new k("Missing a " + p + " character to complete a CD arrow.", a[m]);
            } else throw new k('Expected one of "<>AV=|." after @', a[m]);
            let w = {
              type: "styling",
              body: [k1(p, b, t)],
              mode: "math",
              style: "display"
            };
            r.push(w), u = pr();
          }
          o % 2 === 0 ? r.push(u) : r.shift(), r = [], n.push(r);
        }
        t.gullet.endGroup(), t.gullet.endGroup();
        let s = new Array(n[0].length).fill({
          type: "align",
          align: "c",
          pregap: .25,
          postgap: .25
        });
        return {
          type: "array",
          mode: "math",
          body: n,
          arraystretch: 1,
          addJot: !0,
          rowGaps: [null],
          cols: s,
          colSeparationType: "CD",
          hLinesBeforeRow: new Array(n.length + 1).fill([])
        };
      }
      C({
        type: "cdlabel",
        names: ["\\\\cdleft", "\\\\cdright"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          let {
            parser: r,
            funcName: n
          } = t;
          return {
            type: "cdlabel",
            mode: r.mode,
            side: n.slice(4),
            label: e[0]
          };
        },
        htmlBuilder(t, e) {
          let r = e.havingStyle(e.style.sup()),
            n = ue(W(t.label, r, e), e);
          return n.classes.push("cd-label-" + t.side), n.style.bottom = A(.8 - n.depth), n.height = 0, n.depth = 0, n;
        },
        mathmlBuilder(t, e) {
          let r = new z("mrow", [Z(t.label, e)]);
          return r = new z("mpadded", [r]), r.setAttribute("width", "0"), t.side === "left" && r.setAttribute("lspace", "-1width"), r.setAttribute("voffset", "0.7em"), r = new z("mstyle", [r]), r.setAttribute("displaystyle", "false"), r.setAttribute("scriptlevel", "1"), r;
        }
      }), C({
        type: "cdlabelparent",
        names: ["\\\\cdparent"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "cdlabelparent",
            mode: r.mode,
            fragment: e[0]
          };
        },
        htmlBuilder(t, e) {
          let r = ue(W(t.fragment, e), e);
          return r.classes.push("cd-vert-arrow"), r;
        },
        mathmlBuilder(t, e) {
          return new z("mrow", [Z(t.fragment, e)]);
        }
      }), C({
        type: "textord",
        names: ["\\@char"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          let {
              parser: r
            } = t,
            s = _(e[0], "ordgroup").body,
            o = "";
          for (let m = 0; m < s.length; m++) {
            let p = _(s[m], "textord");
            o += p.text;
          }
          let a = parseInt(o),
            u;
          if (isNaN(a)) throw new k("\\@char has non-numeric argument " + o);
          if (a < 0 || a >= 1114111) throw new k("\\@char with invalid code point " + o);
          return a <= 65535 ? u = String.fromCharCode(a) : (a -= 65536, u = String.fromCharCode((a >> 10) + 55296, (a & 1023) + 56320)), {
            type: "textord",
            mode: r.mode,
            text: u
          };
        }
      });
      let br = (t, e) => {
          let r = p0(t.body, e.withColor(t.color), !1);
          return $0(r);
        },
        yr = (t, e) => {
          let r = T0(t.body, e.withColor(t.color)),
            n = new z("mstyle", r);
          return n.setAttribute("mathcolor", t.color), n;
        };
      C({
        type: "color",
        names: ["\\textcolor"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "original"]
        },
        handler(t, e) {
          let {
              parser: r
            } = t,
            n = _(e[0], "color-token").color,
            s = e[1];
          return {
            type: "color",
            mode: r.mode,
            color: n,
            body: c0(s)
          };
        },
        htmlBuilder: br,
        mathmlBuilder: yr
      }), C({
        type: "color",
        names: ["\\color"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          argTypes: ["color"]
        },
        handler(t, e) {
          let {
              parser: r,
              breakOnTokenText: n
            } = t,
            s = _(e[0], "color-token").color;
          r.gullet.macros.set("\\current@color", s);
          let o = r.parseExpression(!0, n);
          return {
            type: "color",
            mode: r.mode,
            color: s,
            body: o
          };
        },
        htmlBuilder: br,
        mathmlBuilder: yr
      }), C({
        type: "cr",
        names: ["\\\\"],
        props: {
          numArgs: 0,
          numOptionalArgs: 0,
          allowedInText: !0
        },
        handler(t, e, r) {
          let {
              parser: n
            } = t,
            s = n.gullet.future().text === "[" ? n.parseSizeGroup(!0) : null,
            o = !n.settings.displayMode || !n.settings.useStrictBehavior("newLineInDisplayMode", "In LaTeX, \\\\ or \\newline does nothing in display mode");
          return {
            type: "cr",
            mode: n.mode,
            newLine: o,
            size: s && _(s, "size").value
          };
        },
        htmlBuilder(t, e) {
          let r = M(["mspace"], [], e);
          return t.newLine && (r.classes.push("newline"), t.size && (r.style.marginTop = A(n0(t.size, e)))), r;
        },
        mathmlBuilder(t, e) {
          let r = new z("mspace");
          return t.newLine && (r.setAttribute("linebreak", "newline"), t.size && r.setAttribute("height", A(n0(t.size, e)))), r;
        }
      });
      let xt = {
          "\\global": "\\global",
          "\\long": "\\\\globallong",
          "\\\\globallong": "\\\\globallong",
          "\\def": "\\gdef",
          "\\gdef": "\\gdef",
          "\\edef": "\\xdef",
          "\\xdef": "\\xdef",
          "\\let": "\\\\globallet",
          "\\futurelet": "\\\\globalfuture"
        },
        xr = t => {
          let e = t.text;
          if (/^(?:[\\{}$&#^_]|EOF)$/.test(e)) throw new k("Expected a control sequence", t);
          return e;
        },
        S1 = t => {
          let e = t.gullet.popToken();
          return e.text === "=" && (e = t.gullet.popToken(), e.text === " " && (e = t.gullet.popToken())), e;
        },
        wr = (t, e, r, n) => {
          let s = t.gullet.macros.get(r.text);
          s == null && (r.noexpand = !0, s = {
            tokens: [r],
            numArgs: 0,
            unexpandable: !t.gullet.isExpandable(r.text)
          }), t.gullet.macros.set(e, s, n);
        };
      C({
        type: "internal",
        names: ["\\global", "\\long", "\\\\globallong"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(t) {
          let {
            parser: e,
            funcName: r
          } = t;
          e.consumeSpaces();
          let n = e.fetch();
          if (xt[n.text]) return (r === "\\global" || r === "\\\\globallong") && (n.text = xt[n.text]), _(e.parseFunction(), "internal");
          throw new k("Invalid token after macro prefix", n);
        }
      }), C({
        type: "internal",
        names: ["\\def", "\\gdef", "\\edef", "\\xdef"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t) {
          let {
              parser: e,
              funcName: r
            } = t,
            n = e.gullet.popToken(),
            s = n.text;
          if (/^(?:[\\{}$&#^_]|EOF)$/.test(s)) throw new k("Expected a control sequence", n);
          let o = 0,
            a,
            u = [[]];
          for (; e.gullet.future().text !== "{";) if (n = e.gullet.popToken(), n.text === "#") {
            if (e.gullet.future().text === "{") {
              a = e.gullet.future(), u[o].push("{");
              break;
            }
            if (n = e.gullet.popToken(), !/^[1-9]$/.test(n.text)) throw new k('Invalid argument number "' + n.text + '"');
            if (parseInt(n.text) !== o + 1) throw new k('Argument number "' + n.text + '" out of order');
            o++, u.push([]);
          } else {
            if (n.text === "EOF") throw new k("Expected a macro definition");
            u[o].push(n.text);
          }
          let {
            tokens: m
          } = e.gullet.consumeArg();
          return a && m.unshift(a), (r === "\\edef" || r === "\\xdef") && (m = e.gullet.expandTokens(m), m.reverse()), e.gullet.macros.set(s, {
            tokens: m,
            numArgs: o,
            delimiters: u
          }, r === xt[r]), {
            type: "internal",
            mode: e.mode
          };
        }
      }), C({
        type: "internal",
        names: ["\\let", "\\\\globallet"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t) {
          let {
              parser: e,
              funcName: r
            } = t,
            n = xr(e.gullet.popToken());
          e.gullet.consumeSpaces();
          let s = S1(e);
          return wr(e, n, s, r === "\\\\globallet"), {
            type: "internal",
            mode: e.mode
          };
        }
      }), C({
        type: "internal",
        names: ["\\futurelet", "\\\\globalfuture"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t) {
          let {
              parser: e,
              funcName: r
            } = t,
            n = xr(e.gullet.popToken()),
            s = e.gullet.popToken(),
            o = e.gullet.popToken();
          return wr(e, n, o, r === "\\\\globalfuture"), e.gullet.pushToken(o), e.gullet.pushToken(s), {
            type: "internal",
            mode: e.mode
          };
        }
      });