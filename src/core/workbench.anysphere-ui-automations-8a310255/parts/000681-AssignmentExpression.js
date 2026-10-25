Nge = i(function (e, a) {
        function s() {
          var m = 4e5,
            b = e.label.slice(1);
          if (K7r.has(b)) {
            var g = e,
              _ = g.base.type === "ordgroup" ? g.base.body.length : 1,
              k,
              x,
              C;
            if (_ > 5) b === "widehat" || b === "widecheck" ? (k = 420, m = 2364, C = .42, x = b + "4") : (k = 312, m = 2340, C = .34, x = "tilde4");else {
              var E = [1, 1, 2, 2, 3, 3][_];
              b === "widehat" || b === "widecheck" ? (m = [0, 1062, 2364, 2364, 2364][E], k = [0, 239, 300, 360, 420][E], C = [0, .24, .3, .3, .36, .42][E], x = b + E) : (m = [0, 600, 1033, 2339, 2340][E], k = [0, 260, 286, 306, 312][E], C = [0, .26, .286, .3, .306, .34][E], x = "tilde" + E);
            }
            var A = new h$(x),
              $ = new r8([A], {
                width: "100%",
                height: Wi(C),
                viewBox: "0 0 " + m + " " + k,
                preserveAspectRatio: "none"
              });
            return {
              span: b$([], [$], a),
              minWidth: 0,
              height: C
            };
          } else {
            var I = [],
              R = Z7r[b],
              [M, P, j] = R,
              L = j / 1e3,
              z = M.length,
              B,
              F;
            if (z === 1) {
              var q = R[3];
              B = ["hide-tail"], F = [q];
            } else if (z === 2) B = ["halfarrow-left", "halfarrow-right"], F = ["xMinYMin", "xMaxYMin"];else if (z === 3) B = ["brace-left", "brace-center", "brace-right"], F = ["xMinYMin", "xMidYMin", "xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    ` + z + " children.");
            for (var H = 0; H < z; H++) {
              var Z = new h$(M[H]),
                V = new r8([Z], {
                  width: "400em",
                  height: Wi(L),
                  viewBox: "0 0 " + m + " " + j,
                  preserveAspectRatio: F[H] + " slice"
                }),
                K = b$([B[H]], [V], a);
              if (z === 1) return {
                span: K,
                minWidth: P,
                height: L
              };
              K.style.height = Wi(L), I.push(K);
            }
            return {
              span: _i(["stretchy"], I, a),
              minWidth: P,
              height: L
            };
          }
        }
        i(s, "buildSvgSpan_");
        var {
          span: l,
          minWidth: u,
          height: p
        } = s();
        return l.height = p, l.style.height = Wi(p), u > 0 && (l.style.minWidth = Wi(u)), l;
      }, "stretchySvg"), X7r = i(function (e, a, s, l, u) {
        var p,
          m = e.height + e.depth + s + l;
        if (/fbox|color|angl/.test(a)) {
          if (p = _i(["stretchy", a], [], u), a === "fbox") {
            var b = u.color && u.getColor();
            b && (p.style.borderColor = b);
          }
        } else {
          var g = [];
          /^[bx]cancel$/.test(a) && g.push(new tje({
            x1: "0",
            y1: "0",
            x2: "100%",
            y2: "100%",
            "stroke-width": "0.046em"
          })), /^x?cancel$/.test(a) && g.push(new tje({
            x1: "0",
            y1: "100%",
            x2: "100%",
            y2: "0",
            "stroke-width": "0.046em"
          }));
          var _ = new r8(g, {
            width: "100%",
            height: Wi(m)
          });
          p = b$([], [_], u);
        }
        return p.height = m, p.style.height = Wi(m), p;
      }, "stretchyEnclose"), i(jc, "assertNodeType"), i(pge, "assertSymbolNodeType"), i(mge, "checkSymbolNodeType"), SBt = i(r => {
        if (r instanceof ov) return r;
        if (T7r(r) && r.children.length === 1) return SBt(r.children[0]);
      }, "getBaseSymbol"), gje = i((r, e) => {
        var a, s, l;
        r && r.type === "supsub" ? (s = jc(r.base, "accent"), a = s.base, r.base = a, l = JCr(qu(r, e)), r.base = s) : (s = jc(r, "accent"), a = s.base);
        var u = qu(a, e.havingCrampedStyle()),
          p = s.isShifty && t8(a),
          m = 0;
        if (p) {
          var b, g;
          m = (b = (g = SBt(u)) == null ? void 0 : g.skew) != null ? b : 0;
        }
        var _ = s.label === "\\c",
          k = _ ? u.height + u.depth : Math.min(u.height, e.fontMetrics().xHeight),
          x;
        if (s.isStretchy) x = Nge(s, e), x = Bu({
          positionType: "firstBaseline",
          children: [{
            type: "elem",
            elem: u
          }, {
            type: "elem",
            elem: x,
            wrapperClasses: ["svg-align"],
            wrapperStyle: m > 0 ? {
              width: "calc(100% - " + Wi(2 * m) + ")",
              marginLeft: Wi(2 * m)
            } : void 0
          }]
        });else {
          var C, E;
          s.label === "\\vec" ? (C = pBt("vec", e), E = dBt.vec[1]) : (C = Sge({
            type: "textord",
            mode: s.mode,
            text: s.label
          }, e, "textord"), C = YCr(C), C.italic = 0, E = C.width, _ && (k += C.depth)), x = _i(["accent-body"], [C]);
          var A = s.label === "\\textcircled";
          A && (x.classes.push("accent-full"), k = u.height);
          var $ = m;
          A || ($ -= E / 2), x.style.left = Wi($), s.label === "\\textcircled" && (x.style.top = ".2em"), x = Bu({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: u
            }, {
              type: "kern",
              size: -k
            }, {
              type: "elem",
              elem: x
            }]
          });
        }
        var I = _i(["mord", "accent"], [x], e);
        return l ? (l.children[0] = I, l.height = Math.max(I.height, l.height), l.classes[0] = "mord", l) : I;
      }, "htmlBuilder$a"), EBt = i((r, e) => {
        var a = r.isStretchy ? Ige(r.label) : new Ri("mo", [y3(r.label, r.mode)]),
          s = new Ri("mover", [ap(r.base, e), a]);
        return s.setAttribute("accent", "true"), s;
      }, "mathmlBuilder$9"), Y7r = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map(r => "\\" + r).join("|")), ka({
        type: "accent",
        names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
        props: {
          numArgs: 1
        },
        handler: i((r, e) => {
          var a = $ge(e[0]),
            s = !Y7r.test(r.funcName),
            l = !s || r.funcName === "\\widehat" || r.funcName === "\\widetilde" || r.funcName === "\\widecheck";
          return {
            type: "accent",
            mode: r.parser.mode,
            label: r.funcName,
            isStretchy: s,
            isShifty: l,
            base: a
          };
        }, "handler"),
        htmlBuilder: gje,
        mathmlBuilder: EBt
      }), ka({
        type: "accent",
        names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["primitive"]
        },
        handler: i((r, e) => {
          var a = e[0],
            s = r.parser.mode;
          return s === "math" && (r.parser.settings.reportNonstrict("mathVsTextAccents", "LaTeX's accent " + r.funcName + " works only in text mode"), s = "text"), {
            type: "accent",
            mode: s,
            label: r.funcName,
            isStretchy: !1,
            isShifty: !0,
            base: a
          };
        }, "handler"),
        htmlBuilder: gje,
        mathmlBuilder: EBt
      }), ka({
        type: "accentUnder",
        names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"],
        props: {
          numArgs: 1
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0];
          return {
            type: "accentUnder",
            mode: a.mode,
            label: s,
            base: l
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = qu(r.base, e),
            s = Nge(r, e),
            l = r.label === "\\utilde" ? .12 : 0,
            u = Bu({
              positionType: "top",
              positionData: a.height,
              children: [{
                type: "elem",
                elem: s,
                wrapperClasses: ["svg-align"]
              }, {
                type: "kern",
                size: l
              }, {
                type: "elem",
                elem: a
              }]
            });
          return _i(["mord", "accentunder"], [u], e);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = Ige(r.label),
            s = new Ri("munder", [ap(r.base, e), a]);
          return s.setAttribute("accentunder", "true"), s;
        }, "mathmlBuilder")
      }), Rge = i(r => {
        var e = new Ri("mpadded", r ? [r] : []);
        return e.setAttribute("width", "+0.6em"), e.setAttribute("lspace", "0.3em"), e;
      }, "paddedNode"), ka({
        type: "xArrow",
        names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(r, e, a) {
          var {
            parser: s,
            funcName: l
          } = r;
          return {
            type: "xArrow",
            mode: s.mode,
            label: l,
            body: e[0],
            below: a[0]
          };
        },
        htmlBuilder(r, e) {
          var a = e.style,
            s = e.havingStyle(a.sup()),
            l = fq(qu(r.body, s, e), e),
            u = r.label.slice(0, 2) === "\\x" ? "x" : "cd";
          l.classes.push(u + "-arrow-pad");
          var p;
          r.below && (s = e.havingStyle(a.sub()), p = fq(qu(r.below, s, e), e), p.classes.push(u + "-arrow-pad"));
          var m = Nge(r, e),
            b = -e.fontMetrics().axisHeight + .5 * m.height,
            g = -e.fontMetrics().axisHeight - .5 * m.height - .111;
          (l.depth > .25 || r.label === "\\xleftequilibrium") && (g -= l.depth);
          var _;
          if (p) {
            var k = -e.fontMetrics().axisHeight + p.height + .5 * m.height + .111;
            _ = Bu({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: l,
                shift: g
              }, {
                type: "elem",
                elem: m,
                shift: b
              }, {
                type: "elem",
                elem: p,
                shift: k
              }]
            });
          } else _ = Bu({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: l,
              shift: g
            }, {
              type: "elem",
              elem: m,
              shift: b
            }]
          });
          return _.children[0].children[0].children[1].classes.push("svg-align"), _i(["mrel", "x-arrow"], [_], e);
        },
        mathmlBuilder(r, e) {
          var a = Ige(r.label);
          a.setAttribute("minsize", r.label.charAt(0) === "x" ? "1.75em" : "3.0em");
          var s;
          if (r.body) {
            var l = Rge(ap(r.body, e));
            if (r.below) {
              var u = Rge(ap(r.below, e));
              s = new Ri("munderover", [a, u, l]);
            } else s = new Ri("mover", [a, l]);
          } else if (r.below) {
            var p = Rge(ap(r.below, e));
            s = new Ri("munder", [a, p]);
          } else s = Rge(), s = new Ri("mover", [a, s]);
          return s;
        }
      }), i(jzt, "htmlBuilder$9"), i(Lzt, "mathmlBuilder$8"), ka({
        type: "mclass",
        names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler(r, e) {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0];
          return {
            type: "mclass",
            mode: a.mode,
            mclass: "m" + s.slice(5),
            body: eg(l),
            isCharacterBox: t8(l)
          };
        },
        htmlBuilder: jzt,
        mathmlBuilder: Lzt
      }), Mge = i(r => {
        var e = r.type === "ordgroup" && r.body.length ? r.body[0] : r;
        return e.type === "atom" && (e.family === "bin" || e.family === "rel") ? "m" + e.family : "mord";
      }, "binrelClass"), ka({
        type: "mclass",
        names: ["\\@binrel"],
        props: {
          numArgs: 2
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "mclass",
            mode: a.mode,
            mclass: Mge(e[0]),
            body: eg(e[1]),
            isCharacterBox: t8(e[1])
          };
        }
      }), ka({
        type: "mclass",
        names: ["\\stackrel", "\\overset", "\\underset"],
        props: {
          numArgs: 2
        },
        handler(r, e) {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[1],
            u = e[0],
            p;
          s !== "\\stackrel" ? p = Mge(l) : p = "mrel";
          var m = {
              type: "op",
              mode: l.mode,
              limits: !0,
              alwaysHandleSupSub: !0,
              parentIsSupSub: !1,
              symbol: !1,
              suppressBaseShift: s !== "\\stackrel",
              body: eg(l)
            },
            b = {
              type: "supsub",
              mode: u.mode,
              base: m,
              sup: s === "\\underset" ? null : u,
              sub: s === "\\underset" ? u : null
            };
          return {
            type: "mclass",
            mode: a.mode,
            mclass: p,
            body: [b],
            isCharacterBox: t8(b)
          };
        },
        htmlBuilder: jzt,
        mathmlBuilder: Lzt
      }), ka({
        type: "pmb",
        names: ["\\pmb"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "pmb",
            mode: a.mode,
            mclass: Mge(e[0]),
            body: eg(e[0])
          };
        },
        htmlBuilder(r, e) {
          var a = Dg(r.body, e, !0),
            s = _i([r.mclass], a, e);
          return s.style.textShadow = "0.02em 0.01em 0.04px", s;
        },
        mathmlBuilder(r, e) {
          var a = cv(r.body, e),
            s = new Ri("mstyle", a);
          return s.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), s;
        }
      }), J7r = {
        ">": "\\\\cdrightarrow",
        "<": "\\\\cdleftarrow",
        "=": "\\\\cdlongequal",
        A: "\\uparrow",
        V: "\\downarrow",
        "|": "\\Vert",
        ".": "no arrow"
      }, ABt = i(() => ({
        type: "styling",
        body: [],
        mode: "math",
        style: "display"
      }), "newCell"), TBt = i(r => r.type === "textord" && r.text === "@", "isStartOfArrow"), Q7r = i((r, e) => (r.type === "mathord" || r.type === "atom") && r.text === e, "isLabelEnd"), i(t7r, "cdArrow"), i(n7r, "parseCD"), ka({
        type: "cdlabel",
        names: ["\\\\cdleft", "\\\\cdright"],
        props: {
          numArgs: 1
        },
        handler(r, e) {
          var {
            parser: a,
            funcName: s
          } = r;
          return {
            type: "cdlabel",
            mode: a.mode,
            side: s.slice(4),
            label: e[0]
          };
        },
        htmlBuilder(r, e) {
          var a = e.havingStyle(e.style.sup()),
            s = fq(qu(r.label, a, e), e);
          return s.classes.push("cd-label-" + r.side), s.style.bottom = Wi(.8 - s.depth), s.height = 0, s.depth = 0, s;
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mrow", [ap(r.label, e)]);
          return a = new Ri("mpadded", [a]), a.setAttribute("width", "0"), r.side === "left" && a.setAttribute("lspace", "-1width"), a.setAttribute("voffset", "0.7em"), a = new Ri("mstyle", [a]), a.setAttribute("displaystyle", "false"), a.setAttribute("scriptlevel", "1"), a;
        }
      }), ka({
        type: "cdlabelparent",
        names: ["\\\\cdparent"],
        props: {
          numArgs: 1
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "cdlabelparent",
            mode: a.mode,
            fragment: e[0]
          };
        },
        htmlBuilder(r, e) {
          var a = fq(qu(r.fragment, e), e);
          return a.classes.push("cd-vert-arrow"), a;
        },
        mathmlBuilder(r, e) {
          return new Ri("mrow", [ap(r.fragment, e)]);
        }
      }), ka({
        type: "textord",
        names: ["\\@char"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(r, e) {
          for (var {
              parser: a
            } = r, s = jc(e[0], "ordgroup"), l = s.body, u = "", p = 0; p < l.length; p++) {
            var m = jc(l[p], "textord");
            u += m.text;
          }
          var b = parseInt(u),
            g;
          if (isNaN(b)) throw new Fi("\\@char has non-numeric argument " + u);
          if (b < 0 || b >= 1114111) throw new Fi("\\@char with invalid code point " + u);
          return b <= 65535 ? g = String.fromCharCode(b) : (b -= 65536, g = String.fromCharCode((b >> 10) + 55296, (b & 1023) + 56320)), {
            type: "textord",
            mode: a.mode,
            text: g
          };
        }
      }), $Bt = i((r, e) => {
        var a = Dg(r.body, e.withColor(r.color), !1);
        return a8(a);
      }, "htmlBuilder$8"), IBt = i((r, e) => {
        var a = cv(r.body, e.withColor(r.color)),
          s = new Ri("mstyle", a);
        return s.setAttribute("mathcolor", r.color), s;
      }, "mathmlBuilder$7"), ka({
        type: "color",
        names: ["\\textcolor"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "original"]
        },
        handler(r, e) {
          var {
              parser: a
            } = r,
            s = jc(e[0], "color-token").color,
            l = e[1];
          return {
            type: "color",
            mode: a.mode,
            color: s,
            body: eg(l)
          };
        },
        htmlBuilder: $Bt,
        mathmlBuilder: IBt
      }), ka({
        type: "color",
        names: ["\\color"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          argTypes: ["color"]
        },
        handler(r, e) {
          var {
              parser: a,
              breakOnTokenText: s
            } = r,
            l = jc(e[0], "color-token").color;
          a.gullet.macros.set("\\current@color", l);
          var u = a.parseExpression(!0, s);
          return {
            type: "color",
            mode: a.mode,
            color: l,
            body: u
          };
        },
        htmlBuilder: $Bt,
        mathmlBuilder: IBt
      }), ka({
        type: "cr",
        names: ["\\\\"],
        props: {
          numArgs: 0,
          numOptionalArgs: 0,
          allowedInText: !0
        },
        handler(r, e, a) {
          var {
              parser: s
            } = r,
            l = s.gullet.future().text === "[" ? s.parseSizeGroup(!0) : null,
            u = !s.settings.displayMode || !s.settings.useStrictBehavior("newLineInDisplayMode", "In LaTeX, \\\\ or \\newline does nothing in display mode");
          return {
            type: "cr",
            mode: s.mode,
            newLine: u,
            size: l && jc(l, "size").value
          };
        },
        htmlBuilder(r, e) {
          var a = _i(["mspace"], [], e);
          return r.newLine && (a.classes.push("newline"), r.size && (a.style.marginTop = Wi(Ym(r.size, e)))), a;
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mspace");
          return r.newLine && (a.setAttribute("linebreak", "newline"), r.size && a.setAttribute("height", Wi(Ym(r.size, e)))), a;
        }
      }), bje = {
        "\\global": "\\global",
        "\\long": "\\\\globallong",
        "\\\\globallong": "\\\\globallong",
        "\\def": "\\gdef",
        "\\gdef": "\\gdef",
        "\\edef": "\\xdef",
        "\\xdef": "\\xdef",
        "\\let": "\\\\globallet",
        "\\futurelet": "\\\\globalfuture"
      }, NBt = i(r => {
        var e = r.text;
        if (/^(?:[\\{}$&#^_]|EOF)$/.test(e)) throw new Fi("Expected a control sequence", r);
        return e;
      }, "checkControlSequence"), e9r = i(r => {
        var e = r.gullet.popToken();
        return e.text === "=" && (e = r.gullet.popToken(), e.text === " " && (e = r.gullet.popToken())), e;
      }, "getRHS"), RBt = i((r, e, a, s) => {
        var l = r.gullet.macros.get(a.text);
        l == null && (a.noexpand = !0, l = {
          tokens: [a],
          numArgs: 0,
          unexpandable: !r.gullet.isExpandable(a.text)
        }), r.gullet.macros.set(e, l, s);
      }, "letCommand"), ka({
        type: "internal",
        names: ["\\global", "\\long", "\\\\globallong"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(r) {
          var {
            parser: e,
            funcName: a
          } = r;
          e.consumeSpaces();
          var s = e.fetch();
          if (bje[s.text]) return (a === "\\global" || a === "\\\\globallong") && (s.text = bje[s.text]), jc(e.parseFunction(), "internal");
          throw new Fi("Invalid token after macro prefix", s);
        }
      }), ka({
        type: "internal",
        names: ["\\def", "\\gdef", "\\edef", "\\xdef"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(r) {
          var {
              parser: e,
              funcName: a
            } = r,
            s = e.gullet.popToken(),
            l = s.text;
          if (/^(?:[\\{}$&#^_]|EOF)$/.test(l)) throw new Fi("Expected a control sequence", s);
          for (var u = 0, p, m = [[]]; e.gullet.future().text !== "{";) if (s = e.gullet.popToken(), s.text === "#") {
            if (e.gullet.future().text === "{") {
              p = e.gullet.future(), m[u].push("{");
              break;
            }
            if (s = e.gullet.popToken(), !/^[1-9]$/.test(s.text)) throw new Fi('Invalid argument number "' + s.text + '"');
            if (parseInt(s.text) !== u + 1) throw new Fi('Argument number "' + s.text + '" out of order');
            u++, m.push([]);
          } else {
            if (s.text === "EOF") throw new Fi("Expected a macro definition");
            m[u].push(s.text);
          }
          var {
            tokens: b
          } = e.gullet.consumeArg();
          return p && b.unshift(p), (a === "\\edef" || a === "\\xdef") && (b = e.gullet.expandTokens(b), b.reverse()), e.gullet.macros.set(l, {
            tokens: b,
            numArgs: u,
            delimiters: m
          }, a === bje[a]), {
            type: "internal",
            mode: e.mode
          };
        }
      }), ka({
        type: "internal",
        names: ["\\let", "\\\\globallet"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(r) {
          var {
              parser: e,
              funcName: a
            } = r,
            s = NBt(e.gullet.popToken());
          e.gullet.consumeSpaces();
          var l = e9r(e);
          return RBt(e, s, l, a === "\\\\globallet"), {
            type: "internal",
            mode: e.mode
          };
        }
      }), ka({
        type: "internal",
        names: ["\\futurelet", "\\\\globalfuture"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(r) {
          var {
              parser: e,
              funcName: a
            } = r,
            s = NBt(e.gullet.popToken()),
            l = e.gullet.popToken(),
            u = e.gullet.popToken();
          return RBt(e, s, u, a === "\\\\globalfuture"), e.gullet.pushToken(u), e.gullet.pushToken(l), {
            type: "internal",
            mode: e.mode
          };
        }
      }), fQ = i(function (e, a, s) {
        var l = mm.math[e] && mm.math[e].replace,
          u = GPe(l || e, a, s);
        if (!u) throw new Error("Unsupported symbol " + e + " and font size " + a + ".");
        return u;
      }, "getMetrics"), yje = i(function (e, a, s, l) {
        var u = s.havingBaseStyle(a),
          p = _i(l.concat(u.sizingClasses(s)), [e], s),
          m = u.sizeMultiplier / s.sizeMultiplier;
        return p.height *= m, p.depth *= m, p.maxFontSize = u.sizeMultiplier, p;
      }, "styleWrap"), MBt = i(function (e, a, s) {
        var l = a.havingBaseStyle(s),
          u = (1 - a.sizeMultiplier / l.sizeMultiplier) * a.fontMetrics().axisHeight;
        e.classes.push("delimcenter"), e.style.top = Wi(u), e.height -= u, e.depth += u;
      }, "centerSpan"), t9r = i(function (e, a, s, l, u, p) {
        var m = Zy(e, "Main-Regular", u, l),
          b = yje(m, a, l, p);
        return s && MBt(b, l, a), b;
      }, "makeSmallDelim"), n9r = i(function (e, a, s, l) {
        return Zy(e, "Size" + a + "-Regular", s, l);
      }, "mathrmSize"), PBt = i(function (e, a, s, l, u, p) {
        var m = n9r(e, a, u, l),
          b = yje(_i(["delimsizing", "size" + a], [m], l), nc.TEXT, l, p);
        return s && MBt(b, l, nc.TEXT), b;
      }, "makeLargeDelim"), wje = i(function (e, a, s) {
        var l;
        a === "Size1-Regular" ? l = "delim-size1" : l = "delim-size4";
        var u = _i(["delimsizinginner", l], [_i([], [Zy(e, a, s)])]);
        return {
          type: "elem",
          elem: u
        };
      }, "makeGlyphSpan"), _je = i(function (e, a, s) {
        var l = PC["Size4-Regular"][e.charCodeAt(0)] ? PC["Size4-Regular"][e.charCodeAt(0)][4] : PC["Size1-Regular"][e.charCodeAt(0)][4],
          u = new h$("inner", k7r(e, Math.round(1e3 * a))),
          p = new r8([u], {
            width: Wi(l),
            height: Wi(a),
            style: "width:" + Wi(l),
            viewBox: "0 0 " + 1e3 * l + " " + Math.round(1e3 * a),
            preserveAspectRatio: "xMinYMin"
          }),
          m = b$([], [p], s);
        return m.height = a, m.style.height = Wi(a), m.style.width = Wi(l), {
          type: "elem",
          elem: m
        };
      }, "makeInner"), vje = .008, Pge = {
        type: "kern",
        size: -1 * vje
      }, r9r = new Set(["|", "\\lvert", "\\rvert", "\\vert"]), i9r = new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), jBt = i(function (e, a, s, l, u, p) {
        var m,
          b,
          g,
          _,
          k = "",
          x = 0;
        m = g = _ = e, b = null;
        var C = "Size1-Regular";
        e === "\\uparrow" ? g = _ = "\u23D0" : e === "\\Uparrow" ? g = _ = "\u2016" : e === "\\downarrow" ? m = g = "\u23D0" : e === "\\Downarrow" ? m = g = "\u2016" : e === "\\updownarrow" ? (m = "\\uparrow", g = "\u23D0", _ = "\\downarrow") : e === "\\Updownarrow" ? (m = "\\Uparrow", g = "\u2016", _ = "\\Downarrow") : r9r.has(e) ? (g = "\u2223", k = "vert", x = 333) : i9r.has(e) ? (g = "\u2225", k = "doublevert", x = 556) : e === "[" || e === "\\lbrack" ? (m = "\u23A1", g = "\u23A2", _ = "\u23A3", C = "Size4-Regular", k = "lbrack", x = 667) : e === "]" || e === "\\rbrack" ? (m = "\u23A4", g = "\u23A5", _ = "\u23A6", C = "Size4-Regular", k = "rbrack", x = 667) : e === "\\lfloor" || e === "\u230A" ? (g = m = "\u23A2", _ = "\u23A3", C = "Size4-Regular", k = "lfloor", x = 667) : e === "\\lceil" || e === "\u2308" ? (m = "\u23A1", g = _ = "\u23A2", C = "Size4-Regular", k = "lceil", x = 667) : e === "\\rfloor" || e === "\u230B" ? (g = m = "\u23A5", _ = "\u23A6", C = "Size4-Regular", k = "rfloor", x = 667) : e === "\\rceil" || e === "\u2309" ? (m = "\u23A4", g = _ = "\u23A5", C = "Size4-Regular", k = "rceil", x = 667) : e === "(" || e === "\\lparen" ? (m = "\u239B", g = "\u239C", _ = "\u239D", C = "Size4-Regular", k = "lparen", x = 875) : e === ")" || e === "\\rparen" ? (m = "\u239E", g = "\u239F", _ = "\u23A0", C = "Size4-Regular", k = "rparen", x = 875) : e === "\\{" || e === "\\lbrace" ? (m = "\u23A7", b = "\u23A8", _ = "\u23A9", g = "\u23AA", C = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (m = "\u23AB", b = "\u23AC", _ = "\u23AD", g = "\u23AA", C = "Size4-Regular") : e === "\\lgroup" || e === "\u27EE" ? (m = "\u23A7", _ = "\u23A9", g = "\u23AA", C = "Size4-Regular") : e === "\\rgroup" || e === "\u27EF" ? (m = "\u23AB", _ = "\u23AD", g = "\u23AA", C = "Size4-Regular") : e === "\\lmoustache" || e === "\u23B0" ? (m = "\u23A7", _ = "\u23AD", g = "\u23AA", C = "Size4-Regular") : (e === "\\rmoustache" || e === "\u23B1") && (m = "\u23AB", _ = "\u23A9", g = "\u23AA", C = "Size4-Regular");
        var E = fQ(m, C, u),
          A = E.height + E.depth,
          $ = fQ(g, C, u),
          I = $.height + $.depth,
          R = fQ(_, C, u),
          M = R.height + R.depth,
          P = 0,
          j = 1;
        if (b !== null) {
          var L = fQ(b, C, u);
          P = L.height + L.depth, j = 2;
        }
        var z = A + M + P,
          B = Math.max(0, Math.ceil((a - z) / (j * I))),
          F = z + B * j * I,
          q = l.fontMetrics().axisHeight;
        s && (q *= l.sizeMultiplier);
        var H = F / 2 - q,
          Z = [];
        if (k.length > 0) {
          var V = F - A - M,
            K = Math.round(F * 1e3),
            X = x7r(k, Math.round(V * 1e3)),
            J = new h$(k, X),
            te = Wi(x / 1e3),
            ne = Wi(K / 1e3),
            ie = new r8([J], {
              width: te,
              height: ne,
              viewBox: "0 0 " + x + " " + K
            }),
            W = b$([], [ie], l);
          W.height = K / 1e3, W.style.width = te, W.style.height = ne, Z.push({
            type: "elem",
            elem: W
          });
        } else {
          if (Z.push(wje(_, C, u)), Z.push(Pge), b === null) {
            var oe = F - A - M + 2 * vje;
            Z.push(_je(g, oe, l));
          } else {
            var le = (F - A - M - P) / 2 + 2 * vje;
            Z.push(_je(g, le, l)), Z.push(Pge), Z.push(wje(b, C, u)), Z.push(Pge), Z.push(_je(g, le, l));
          }
          Z.push(Pge), Z.push(wje(m, C, u));
        }
        var Q = l.havingBaseStyle(nc.TEXT),
          ce = Bu({
            positionType: "bottom",
            positionData: H,
            children: Z
          });
        return yje(_i(["delimsizing", "mult"], [ce], Q), nc.TEXT, l, p);
      }, "makeStackedDelim"), kje = 80, xje = .08, Cje = i(function (e, a, s, l, u) {
        var p = v7r(e, l, s),
          m = new h$(e, p),
          b = new r8([m], {
            width: "400em",
            height: Wi(a),
            viewBox: "0 0 400000 " + s,
            preserveAspectRatio: "xMinYMin slice"
          });
        return b$(["hide-tail"], [b], u);
      }, "sqrtSvg"), a9r = i(function (e, a) {
        var s = a.havingBaseSizing(),
          l = zBt("\\surd", e * s.sizeMultiplier, OBt, s),
          u = s.sizeMultiplier,
          p = Math.max(0, a.minRuleThickness - a.fontMetrics().sqrtRuleThickness),
          m,
          b = 0,
          g = 0,
          _ = 0,
          k;
        return l.type === "small" ? (_ = 1e3 + 1e3 * p + kje, e < 1 ? u = 1 : e < 1.4 && (u = .7), b = (1 + p + xje) / u, g = (1 + p) / u, m = Cje("sqrtMain", b, _, p, a), m.style.minWidth = "0.853em", k = .833 / u) : l.type === "large" ? (_ = (1e3 + kje) * hQ[l.size], g = (hQ[l.size] + p) / u, b = (hQ[l.size] + p + xje) / u, m = Cje("sqrtSize" + l.size, b, _, p, a), m.style.minWidth = "1.02em", k = 1 / u) : (b = e + p + xje, g = e + p, _ = Math.floor(1e3 * e + p) + kje, m = Cje("sqrtTall", b, _, p, a), m.style.minWidth = "0.742em", k = 1.056), m.height = g, m.style.height = Wi(b), {
          span: m,
          advanceWidth: k,
          ruleWidth: (a.fontMetrics().sqrtRuleThickness + p) * u
        };
      }, "makeSqrtImage"), LBt = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "\\surd"]), o9r = new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1"]), DBt = new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), hQ = [0, 1.2, 1.8, 2.4, 3], FBt = i(function (e, a, s, l, u) {
        if (e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle"), LBt.has(e) || DBt.has(e)) return PBt(e, a, !1, s, l, u);
        if (o9r.has(e)) return jBt(e, hQ[a], !1, s, l, u);
        throw new Fi("Illegal delimiter: '" + e + "'");
      }, "makeSizedDelim"), s9r = [{
        type: "small",
        style: nc.SCRIPTSCRIPT
      }, {
        type: "small",
        style: nc.SCRIPT
      }, {
        type: "small",
        style: nc.TEXT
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
      }], c9r = [{
        type: "small",
        style: nc.SCRIPTSCRIPT
      }, {
        type: "small",
        style: nc.SCRIPT
      }, {
        type: "small",
        style: nc.TEXT
      }, {
        type: "stack"
      }], OBt = [{
        type: "small",
        style: nc.SCRIPTSCRIPT
      }, {
        type: "small",
        style: nc.SCRIPT
      }, {
        type: "small",
        style: nc.TEXT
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
      }], l9r = i(function (e) {
        if (e.type === "small") return "Main-Regular";
        if (e.type === "large") return "Size" + e.size + "-Regular";
        if (e.type === "stack") return "Size4-Regular";
        var a = e.type;
        throw new Error("Add support for delim type '" + a + "' here.");
      }, "delimTypeToFont"), zBt = i(function (e, a, s, l) {
        for (var u = Math.min(2, 3 - l.style.size), p = u; p < s.length; p++) {
          var m = s[p];
          if (m.type === "stack") break;
          var b = fQ(e, l9r(m), "math"),
            g = b.height + b.depth;
          if (m.type === "small") {
            var _ = l.havingBaseStyle(m.style);
            g *= _.sizeMultiplier;
          }
          if (g > a) return m;
        }
        return s[s.length - 1];
      }, "traverseSequence"), Sje = i(function (e, a, s, l, u, p) {
        e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle");
        var m;
        DBt.has(e) ? m = s9r : LBt.has(e) ? m = OBt : m = c9r;
        var b = zBt(e, a, m, l);
        return b.type === "small" ? t9r(e, b.style, s, l, u, p) : b.type === "large" ? PBt(e, b.size, s, l, u, p) : jBt(e, a, s, l, u, p);
      }, "makeCustomSizedDelim"), Eje = i(function (e, a, s, l, u, p) {
        var m = l.fontMetrics().axisHeight * l.sizeMultiplier,
          b = 901,
          g = 5 / l.fontMetrics().ptPerEm,
          _ = Math.max(a - m, s + m),
          k = Math.max(_ / 500 * b, 2 * _ - g);
        return Sje(e, k, !0, l, u, p);
      }, "makeLeftRightDelim")