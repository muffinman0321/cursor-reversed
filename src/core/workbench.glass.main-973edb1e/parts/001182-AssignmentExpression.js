ozh = function (e, n, i, r, s) {
        var o,
          a = e.height + e.depth + i + r;
        if (/fbox|color|angl/.test(n)) {
          if (o = Ap(["stretchy", n], [], s), n === "fbox") {
            var l = s.color && s.getColor();
            l && (o.style.borderColor = l);
          }
        } else {
          var c = [];
          /^[bx]cancel$/.test(n) && c.push(new S4r({
            x1: "0",
            y1: "0",
            x2: "100%",
            y2: "100%",
            "stroke-width": "0.046em"
          })), /^x?cancel$/.test(n) && c.push(new S4r({
            x1: "0",
            y1: "100%",
            x2: "100%",
            y2: "0",
            "stroke-width": "0.046em"
          }));
          var u = new BWe(c, {
            width: "100%",
            height: Jm(a)
          });
          o = yrt([], [u], s);
        }
        return o.height = a, o.style.height = Jm(a), o;
      }, iya = t => {
        if (t instanceof v_e) return t;
        if (Bqh(t) && t.children.length === 1) return iya(t.children[0]);
      }, D4r = (t, e) => {
        var n, i, r;
        t && t.type === "supsub" ? (i = jT(t.base, "accent"), n = i.base, t.base = n, r = eG1(bM(t, e)), t.base = i) : (i = jT(t, "accent"), n = i.base);
        var s = bM(n, e.havingCrampedStyle()),
          o = i.isShifty && OWe(n),
          a = 0;
        if (o) {
          var l, c;
          a = (l = (c = iya(s)) == null ? void 0 : c.skew) != null ? l : 0;
        }
        var u = i.label === "\\c",
          d = u ? s.height + s.depth : Math.min(s.height, e.fontMetrics().xHeight),
          h;
        if (i.isStretchy) h = Gfi(i, e), h = _M({
          positionType: "firstBaseline",
          children: [{
            type: "elem",
            elem: s
          }, {
            type: "elem",
            elem: h,
            wrapperClasses: ["svg-align"],
            wrapperStyle: a > 0 ? {
              width: "calc(100% - " + Jm(2 * a) + ")",
              marginLeft: Jm(2 * a)
            } : void 0
          }]
        });else {
          var p, f;
          i.label === "\\vec" ? (p = Kba("vec", e), f = Vba.vec[1]) : (p = Bfi({
            type: "textord",
            mode: i.mode,
            text: i.label
          }, e, "textord"), p = JW1(p), p.italic = 0, f = p.width, u && (d += p.depth)), h = Ap(["accent-body"], [p]);
          var g = i.label === "\\textcircled";
          g && (h.classes.push("accent-full"), d = s.height);
          var _ = a;
          g || (_ -= f / 2), h.style.left = Jm(_), i.label === "\\textcircled" && (h.style.top = ".2em"), h = _M({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: s
            }, {
              type: "kern",
              size: -d
            }, {
              type: "elem",
              elem: h
            }]
          });
        }
        var b = Ap(["mord", "accent"], [h], e);
        return r ? (r.children[0] = b, r.height = Math.max(b.height, r.height), r.classes[0] = "mord", r) : b;
      }, rya = (t, e) => {
        var n = t.isStretchy ? Wfi(t.label) : new pm("mo", [X0e(t.label, t.mode)]),
          i = new pm("mover", [bO(t.base, e), n]);
        return i.setAttribute("accent", "true"), i;
      }, azh = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map(t => "\\" + t).join("|")), sv({
        type: "accent",
        names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
        props: {
          numArgs: 1
        },
        handler: (t, e) => {
          var n = Hfi(e[0]),
            i = !azh.test(t.funcName),
            r = !i || t.funcName === "\\widehat" || t.funcName === "\\widetilde" || t.funcName === "\\widecheck";
          return {
            type: "accent",
            mode: t.parser.mode,
            label: t.funcName,
            isStretchy: i,
            isShifty: r,
            base: n
          };
        },
        htmlBuilder: D4r,
        mathmlBuilder: rya
      }), sv({
        type: "accent",
        names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["primitive"]
        },
        handler: (t, e) => {
          var n = e[0],
            i = t.parser.mode;
          return i === "math" && (t.parser.settings.reportNonstrict("mathVsTextAccents", "LaTeX's accent " + t.funcName + " works only in text mode"), i = "text"), {
            type: "accent",
            mode: i,
            label: t.funcName,
            isStretchy: !1,
            isShifty: !0,
            base: n
          };
        },
        htmlBuilder: D4r,
        mathmlBuilder: rya
      }), sv({
        type: "accentUnder",
        names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"],
        props: {
          numArgs: 1
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0];
          return {
            type: "accentUnder",
            mode: n.mode,
            label: i,
            base: r
          };
        },
        htmlBuilder: (t, e) => {
          var n = bM(t.base, e),
            i = Gfi(t, e),
            r = t.label === "\\utilde" ? .12 : 0,
            s = _M({
              positionType: "top",
              positionData: n.height,
              children: [{
                type: "elem",
                elem: i,
                wrapperClasses: ["svg-align"]
              }, {
                type: "kern",
                size: r
              }, {
                type: "elem",
                elem: n
              }]
            });
          return Ap(["mord", "accentunder"], [s], e);
        },
        mathmlBuilder: (t, e) => {
          var n = Wfi(t.label),
            i = new pm("munder", [bO(t.base, e), n]);
          return i.setAttribute("accentunder", "true"), i;
        }
      }), qfi = t => {
        var e = new pm("mpadded", t ? [t] : []);
        return e.setAttribute("width", "+0.6em"), e.setAttribute("lspace", "0.3em"), e;
      }, sv({
        type: "xArrow",
        names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(t, e, n) {
          var {
            parser: i,
            funcName: r
          } = t;
          return {
            type: "xArrow",
            mode: i.mode,
            label: r,
            body: e[0],
            below: n[0]
          };
        },
        htmlBuilder(t, e) {
          var n = e.style,
            i = e.havingStyle(n.sup()),
            r = b$t(bM(t.body, i, e), e),
            s = t.label.slice(0, 2) === "\\x" ? "x" : "cd";
          r.classes.push(s + "-arrow-pad");
          var o;
          t.below && (i = e.havingStyle(n.sub()), o = b$t(bM(t.below, i, e), e), o.classes.push(s + "-arrow-pad"));
          var a = Gfi(t, e),
            l = -e.fontMetrics().axisHeight + .5 * a.height,
            c = -e.fontMetrics().axisHeight - .5 * a.height - .111;
          (r.depth > .25 || t.label === "\\xleftequilibrium") && (c -= r.depth);
          var u;
          if (o) {
            var d = -e.fontMetrics().axisHeight + o.height + .5 * a.height + .111;
            u = _M({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: r,
                shift: c
              }, {
                type: "elem",
                elem: a,
                shift: l
              }, {
                type: "elem",
                elem: o,
                shift: d
              }]
            });
          } else u = _M({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: r,
              shift: c
            }, {
              type: "elem",
              elem: a,
              shift: l
            }]
          });
          return u.children[0].children[0].children[1].classes.push("svg-align"), Ap(["mrel", "x-arrow"], [u], e);
        },
        mathmlBuilder(t, e) {
          var n = Wfi(t.label);
          n.setAttribute("minsize", t.label.charAt(0) === "x" ? "1.75em" : "3.0em");
          var i;
          if (t.body) {
            var r = qfi(bO(t.body, e));
            if (t.below) {
              var s = qfi(bO(t.below, e));
              i = new pm("munderover", [n, s, r]);
            } else i = new pm("mover", [n, r]);
          } else if (t.below) {
            var o = qfi(bO(t.below, e));
            i = new pm("munder", [n, o]);
          } else i = qfi(), i = new pm("mover", [n, i]);
          return i;
        }
      }), sv({
        type: "mclass",
        names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler(t, e) {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0];
          return {
            type: "mclass",
            mode: n.mode,
            mclass: "m" + i.slice(5),
            body: KW(r),
            isCharacterBox: OWe(r)
          };
        },
        htmlBuilder: lqh,
        mathmlBuilder: cqh
      }), zfi = t => {
        var e = t.type === "ordgroup" && t.body.length ? t.body[0] : t;
        return e.type === "atom" && (e.family === "bin" || e.family === "rel") ? "m" + e.family : "mord";
      }, sv({
        type: "mclass",
        names: ["\\@binrel"],
        props: {
          numArgs: 2
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "mclass",
            mode: n.mode,
            mclass: zfi(e[0]),
            body: KW(e[1]),
            isCharacterBox: OWe(e[1])
          };
        }
      }), sv({
        type: "mclass",
        names: ["\\stackrel", "\\overset", "\\underset"],
        props: {
          numArgs: 2
        },
        handler(t, e) {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[1],
            s = e[0],
            o;
          i !== "\\stackrel" ? o = zfi(r) : o = "mrel";
          var a = {
              type: "op",
              mode: r.mode,
              limits: !0,
              alwaysHandleSupSub: !0,
              parentIsSupSub: !1,
              symbol: !1,
              suppressBaseShift: i !== "\\stackrel",
              body: KW(r)
            },
            l = {
              type: "supsub",
              mode: s.mode,
              base: a,
              sup: i === "\\underset" ? null : s,
              sub: i === "\\underset" ? s : null
            };
          return {
            type: "mclass",
            mode: n.mode,
            mclass: o,
            body: [l],
            isCharacterBox: OWe(l)
          };
        },
        htmlBuilder: lqh,
        mathmlBuilder: cqh
      }), sv({
        type: "pmb",
        names: ["\\pmb"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "pmb",
            mode: n.mode,
            mclass: zfi(e[0]),
            body: KW(e[0])
          };
        },
        htmlBuilder(t, e) {
          var n = qz(t.body, e, !0),
            i = Ap([t.mclass], n, e);
          return i.style.textShadow = "0.02em 0.01em 0.04px", i;
        },
        mathmlBuilder(t, e) {
          var n = b_e(t.body, e),
            i = new pm("mstyle", n);
          return i.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), i;
        }
      }), lzh = {
        ">": "\\\\cdrightarrow",
        "<": "\\\\cdleftarrow",
        "=": "\\\\cdlongequal",
        A: "\\uparrow",
        V: "\\downarrow",
        "|": "\\Vert",
        ".": "no arrow"
      }, sya = () => ({
        type: "styling",
        body: [],
        mode: "math",
        style: "display"
      }), oya = t => t.type === "textord" && t.text === "@", czh = (t, e) => (t.type === "mathord" || t.type === "atom") && t.text === e, sv({
        type: "cdlabel",
        names: ["\\\\cdleft", "\\\\cdright"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          var {
            parser: n,
            funcName: i
          } = t;
          return {
            type: "cdlabel",
            mode: n.mode,
            side: i.slice(4),
            label: e[0]
          };
        },
        htmlBuilder(t, e) {
          var n = e.havingStyle(e.style.sup()),
            i = b$t(bM(t.label, n, e), e);
          return i.classes.push("cd-label-" + t.side), i.style.bottom = Jm(.8 - i.depth), i.height = 0, i.depth = 0, i;
        },
        mathmlBuilder(t, e) {
          var n = new pm("mrow", [bO(t.label, e)]);
          return n = new pm("mpadded", [n]), n.setAttribute("width", "0"), t.side === "left" && n.setAttribute("lspace", "-1width"), n.setAttribute("voffset", "0.7em"), n = new pm("mstyle", [n]), n.setAttribute("displaystyle", "false"), n.setAttribute("scriptlevel", "1"), n;
        }
      }), sv({
        type: "cdlabelparent",
        names: ["\\\\cdparent"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "cdlabelparent",
            mode: n.mode,
            fragment: e[0]
          };
        },
        htmlBuilder(t, e) {
          var n = b$t(bM(t.fragment, e), e);
          return n.classes.push("cd-vert-arrow"), n;
        },
        mathmlBuilder(t, e) {
          return new pm("mrow", [bO(t.fragment, e)]);
        }
      }), sv({
        type: "textord",
        names: ["\\@char"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(t, e) {
          for (var {
              parser: n
            } = t, i = jT(e[0], "ordgroup"), r = i.body, s = "", o = 0; o < r.length; o++) {
            var a = jT(r[o], "textord");
            s += a.text;
          }
          var l = parseInt(s),
            c;
          if (isNaN(l)) throw new Lm("\\@char has non-numeric argument " + s);
          if (l < 0 || l >= 1114111) throw new Lm("\\@char with invalid code point " + s);
          return l <= 65535 ? c = String.fromCharCode(l) : (l -= 65536, c = String.fromCharCode((l >> 10) + 55296, (l & 1023) + 56320)), {
            type: "textord",
            mode: n.mode,
            text: c
          };
        }
      }), aya = (t, e) => {
        var n = qz(t.body, e.withColor(t.color), !1);
        return jWe(n);
      }, lya = (t, e) => {
        var n = b_e(t.body, e.withColor(t.color)),
          i = new pm("mstyle", n);
        return i.setAttribute("mathcolor", t.color), i;
      }, sv({
        type: "color",
        names: ["\\textcolor"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "original"]
        },
        handler(t, e) {
          var {
              parser: n
            } = t,
            i = jT(e[0], "color-token").color,
            r = e[1];
          return {
            type: "color",
            mode: n.mode,
            color: i,
            body: KW(r)
          };
        },
        htmlBuilder: aya,
        mathmlBuilder: lya
      }), sv({
        type: "color",
        names: ["\\color"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          argTypes: ["color"]
        },
        handler(t, e) {
          var {
              parser: n,
              breakOnTokenText: i
            } = t,
            r = jT(e[0], "color-token").color;
          n.gullet.macros.set("\\current@color", r);
          var s = n.parseExpression(!0, i);
          return {
            type: "color",
            mode: n.mode,
            color: r,
            body: s
          };
        },
        htmlBuilder: aya,
        mathmlBuilder: lya
      }), sv({
        type: "cr",
        names: ["\\\\"],
        props: {
          numArgs: 0,
          numOptionalArgs: 0,
          allowedInText: !0
        },
        handler(t, e, n) {
          var {
              parser: i
            } = t,
            r = i.gullet.future().text === "[" ? i.parseSizeGroup(!0) : null,
            s = !i.settings.displayMode || !i.settings.useStrictBehavior("newLineInDisplayMode", "In LaTeX, \\\\ or \\newline does nothing in display mode");
          return {
            type: "cr",
            mode: i.mode,
            newLine: s,
            size: r && jT(r, "size").value
          };
        },
        htmlBuilder(t, e) {
          var n = Ap(["mspace"], [], e);
          return t.newLine && (n.classes.push("newline"), t.size && (n.style.marginTop = Jm(bB(t.size, e)))), n;
        },
        mathmlBuilder(t, e) {
          var n = new pm("mspace");
          return t.newLine && (n.setAttribute("linebreak", "newline"), t.size && n.setAttribute("height", Jm(bB(t.size, e)))), n;
        }
      }), N4r = {
        "\\global": "\\global",
        "\\long": "\\\\globallong",
        "\\\\globallong": "\\\\globallong",
        "\\def": "\\gdef",
        "\\gdef": "\\gdef",
        "\\edef": "\\xdef",
        "\\xdef": "\\xdef",
        "\\let": "\\\\globallet",
        "\\futurelet": "\\\\globalfuture"
      }, cya = t => {
        var e = t.text;
        if (/^(?:[\\{}$&#^_]|EOF)$/.test(e)) throw new Lm("Expected a control sequence", t);
        return e;
      }, uzh = t => {
        var e = t.gullet.popToken();
        return e.text === "=" && (e = t.gullet.popToken(), e.text === " " && (e = t.gullet.popToken())), e;
      }, uya = (t, e, n, i) => {
        var r = t.gullet.macros.get(n.text);
        r == null && (n.noexpand = !0, r = {
          tokens: [n],
          numArgs: 0,
          unexpandable: !t.gullet.isExpandable(n.text)
        }), t.gullet.macros.set(e, r, i);
      }, sv({
        type: "internal",
        names: ["\\global", "\\long", "\\\\globallong"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(t) {
          var {
            parser: e,
            funcName: n
          } = t;
          e.consumeSpaces();
          var i = e.fetch();
          if (N4r[i.text]) return (n === "\\global" || n === "\\\\globallong") && (i.text = N4r[i.text]), jT(e.parseFunction(), "internal");
          throw new Lm("Invalid token after macro prefix", i);
        }
      }), sv({
        type: "internal",
        names: ["\\def", "\\gdef", "\\edef", "\\xdef"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t) {
          var {
              parser: e,
              funcName: n
            } = t,
            i = e.gullet.popToken(),
            r = i.text;
          if (/^(?:[\\{}$&#^_]|EOF)$/.test(r)) throw new Lm("Expected a control sequence", i);
          for (var s = 0, o, a = [[]]; e.gullet.future().text !== "{";) if (i = e.gullet.popToken(), i.text === "#") {
            if (e.gullet.future().text === "{") {
              o = e.gullet.future(), a[s].push("{");
              break;
            }
            if (i = e.gullet.popToken(), !/^[1-9]$/.test(i.text)) throw new Lm('Invalid argument number "' + i.text + '"');
            if (parseInt(i.text) !== s + 1) throw new Lm('Argument number "' + i.text + '" out of order');
            s++, a.push([]);
          } else {
            if (i.text === "EOF") throw new Lm("Expected a macro definition");
            a[s].push(i.text);
          }
          var {
            tokens: l
          } = e.gullet.consumeArg();
          return o && l.unshift(o), (n === "\\edef" || n === "\\xdef") && (l = e.gullet.expandTokens(l), l.reverse()), e.gullet.macros.set(r, {
            tokens: l,
            numArgs: s,
            delimiters: a
          }, n === N4r[n]), {
            type: "internal",
            mode: e.mode
          };
        }
      }), sv({
        type: "internal",
        names: ["\\let", "\\\\globallet"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t) {
          var {
              parser: e,
              funcName: n
            } = t,
            i = cya(e.gullet.popToken());
          e.gullet.consumeSpaces();
          var r = uzh(e);
          return uya(e, i, r, n === "\\\\globallet"), {
            type: "internal",
            mode: e.mode
          };
        }
      }), sv({
        type: "internal",
        names: ["\\futurelet", "\\\\globalfuture"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(t) {
          var {
              parser: e,
              funcName: n
            } = t,
            i = cya(e.gullet.popToken()),
            r = e.gullet.popToken(),
            s = e.gullet.popToken();
          return uya(e, i, s, n === "\\\\globalfuture"), e.gullet.pushToken(s), e.gullet.pushToken(r), {
            type: "internal",
            mode: e.mode
          };
        }
      }), ukn = function (e, n, i) {
        var r = A4.math[e] && A4.math[e].replace,
          s = xba(r || e, n, i);
        if (!s) throw new Error("Unsupported symbol " + e + " and font size " + n + ".");
        return s;
      }, L4r = function (e, n, i, r) {
        var s = i.havingBaseStyle(n),
          o = Ap(r.concat(s.sizingClasses(i)), [e], i),
          a = s.sizeMultiplier / i.sizeMultiplier;
        return o.height *= a, o.depth *= a, o.maxFontSize = s.sizeMultiplier, o;
      }, dya = function (e, n, i) {
        var r = n.havingBaseStyle(i),
          s = (1 - n.sizeMultiplier / r.sizeMultiplier) * n.fontMetrics().axisHeight;
        e.classes.push("delimcenter"), e.style.top = Jm(s), e.height -= s, e.depth += s;
      }, dzh = function (e, n, i, r, s, o) {
        var a = tae(e, "Main-Regular", s, r),
          l = L4r(a, n, r, o);
        return i && dya(l, r, n), l;
      }, hzh = function (e, n, i, r) {
        return tae(e, "Size" + n + "-Regular", i, r);
      }, hya = function (e, n, i, r, s, o) {
        var a = hzh(e, n, s, r),
          l = L4r(Ap(["delimsizing", "size" + n], [a], r), J0.TEXT, r, o);
        return i && dya(l, r, J0.TEXT), l;
      }, O4r = function (e, n, i) {
        var r;
        n === "Size1-Regular" ? r = "delim-size1" : r = "delim-size4";
        var s = Ap(["delimsizinginner", r], [Ap([], [tae(e, n, i)])]);
        return {
          type: "elem",
          elem: s
        };
      }, F4r = function (e, n, i) {
        var r = T5e["Size4-Regular"][e.charCodeAt(0)] ? T5e["Size4-Regular"][e.charCodeAt(0)][4] : T5e["Size1-Regular"][e.charCodeAt(0)][4],
          s = new _rt("inner", Mqh(e, Math.round(1e3 * n))),
          o = new BWe([s], {
            width: Jm(r),
            height: Jm(n),
            style: "width:" + Jm(r),
            viewBox: "0 0 " + 1e3 * r + " " + Math.round(1e3 * n),
            preserveAspectRatio: "xMinYMin"
          }),
          a = yrt([], [o], i);
        return a.height = n, a.style.height = Jm(n), a.style.width = Jm(r), {
          type: "elem",
          elem: a
        };
      }, B4r = .008, Vfi = {
        type: "kern",
        size: -1 * B4r
      }, pzh = new Set(["|", "\\lvert", "\\rvert", "\\vert"]), mzh = new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), pya = function (e, n, i, r, s, o) {
        var a,
          l,
          c,
          u,
          d = "",
          h = 0;
        a = c = u = e, l = null;
        var p = "Size1-Regular";
        e === "\\uparrow" ? c = u = "\u23D0" : e === "\\Uparrow" ? c = u = "\u2016" : e === "\\downarrow" ? a = c = "\u23D0" : e === "\\Downarrow" ? a = c = "\u2016" : e === "\\updownarrow" ? (a = "\\uparrow", c = "\u23D0", u = "\\downarrow") : e === "\\Updownarrow" ? (a = "\\Uparrow", c = "\u2016", u = "\\Downarrow") : pzh.has(e) ? (c = "\u2223", d = "vert", h = 333) : mzh.has(e) ? (c = "\u2225", d = "doublevert", h = 556) : e === "[" || e === "\\lbrack" ? (a = "\u23A1", c = "\u23A2", u = "\u23A3", p = "Size4-Regular", d = "lbrack", h = 667) : e === "]" || e === "\\rbrack" ? (a = "\u23A4", c = "\u23A5", u = "\u23A6", p = "Size4-Regular", d = "rbrack", h = 667) : e === "\\lfloor" || e === "\u230A" ? (c = a = "\u23A2", u = "\u23A3", p = "Size4-Regular", d = "lfloor", h = 667) : e === "\\lceil" || e === "\u2308" ? (a = "\u23A1", c = u = "\u23A2", p = "Size4-Regular", d = "lceil", h = 667) : e === "\\rfloor" || e === "\u230B" ? (c = a = "\u23A5", u = "\u23A6", p = "Size4-Regular", d = "rfloor", h = 667) : e === "\\rceil" || e === "\u2309" ? (a = "\u23A4", c = u = "\u23A5", p = "Size4-Regular", d = "rceil", h = 667) : e === "(" || e === "\\lparen" ? (a = "\u239B", c = "\u239C", u = "\u239D", p = "Size4-Regular", d = "lparen", h = 875) : e === ")" || e === "\\rparen" ? (a = "\u239E", c = "\u239F", u = "\u23A0", p = "Size4-Regular", d = "rparen", h = 875) : e === "\\{" || e === "\\lbrace" ? (a = "\u23A7", l = "\u23A8", u = "\u23A9", c = "\u23AA", p = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (a = "\u23AB", l = "\u23AC", u = "\u23AD", c = "\u23AA", p = "Size4-Regular") : e === "\\lgroup" || e === "\u27EE" ? (a = "\u23A7", u = "\u23A9", c = "\u23AA", p = "Size4-Regular") : e === "\\rgroup" || e === "\u27EF" ? (a = "\u23AB", u = "\u23AD", c = "\u23AA", p = "Size4-Regular") : e === "\\lmoustache" || e === "\u23B0" ? (a = "\u23A7", u = "\u23AD", c = "\u23AA", p = "Size4-Regular") : (e === "\\rmoustache" || e === "\u23B1") && (a = "\u23AB", u = "\u23A9", c = "\u23AA", p = "Size4-Regular");
        var f = ukn(a, p, s),
          g = f.height + f.depth,
          _ = ukn(c, p, s),
          b = _.height + _.depth,
          y = ukn(u, p, s),
          S = y.height + y.depth,
          k = 0,
          w = 1;
        if (l !== null) {
          var T = ukn(l, p, s);
          k = T.height + T.depth, w = 2;
        }
        var I = g + S + k,
          A = Math.max(0, Math.ceil((n - I) / (w * b))),
          P = I + A * w * b,
          M = r.fontMetrics().axisHeight;
        i && (M *= r.sizeMultiplier);
        var N = P / 2 - M,
          O = [];
        if (d.length > 0) {
          var U = P - g - S,
            j = Math.round(P * 1e3),
            $ = Dqh(d, Math.round(U * 1e3)),
            H = new _rt(d, $),
            W = Jm(h / 1e3),
            z = Jm(j / 1e3),
            K = new BWe([H], {
              width: W,
              height: z,
              viewBox: "0 0 " + h + " " + j
            }),
            G = yrt([], [K], r);
          G.height = j / 1e3, G.style.width = W, G.style.height = z, O.push({
            type: "elem",
            elem: G
          });
        } else {
          if (O.push(O4r(u, p, s)), O.push(Vfi), l === null) {
            var Y = P - g - S + 2 * B4r;
            O.push(F4r(c, Y, r));
          } else {
            var Q = (P - g - S - k) / 2 + 2 * B4r;
            O.push(F4r(c, Q, r)), O.push(Vfi), O.push(O4r(l, p, s)), O.push(Vfi), O.push(F4r(c, Q, r));
          }
          O.push(Vfi), O.push(O4r(a, p, s));
        }
        var X = r.havingBaseStyle(J0.TEXT),
          ee = _M({
            positionType: "bottom",
            positionData: N,
            children: O
          });
        return L4r(Ap(["delimsizing", "mult"], [ee], X), J0.TEXT, r, o);
      }, U4r = 80, j4r = .08, $4r = function (e, n, i, r, s) {
        var o = Pqh(e, r, i),
          a = new _rt(e, o),
          l = new BWe([a], {
            width: "400em",
            height: Jm(n),
            viewBox: "0 0 400000 " + i,
            preserveAspectRatio: "xMinYMin slice"
          });
        return yrt(["hide-tail"], [l], s);
      }, fzh = function (e, n) {
        var i = n.havingBaseSizing(),
          r = _ya("\\surd", e * i.sizeMultiplier, vya, i),
          s = i.sizeMultiplier,
          o = Math.max(0, n.minRuleThickness - n.fontMetrics().sqrtRuleThickness),
          a,
          l = 0,
          c = 0,
          u = 0,
          d;
        return r.type === "small" ? (u = 1e3 + 1e3 * o + U4r, e < 1 ? s = 1 : e < 1.4 && (s = .7), l = (1 + o + j4r) / s, c = (1 + o) / s, a = $4r("sqrtMain", l, u, o, n), a.style.minWidth = "0.853em", d = .833 / s) : r.type === "large" ? (u = (1e3 + U4r) * dkn[r.size], c = (dkn[r.size] + o) / s, l = (dkn[r.size] + o + j4r) / s, a = $4r("sqrtSize" + r.size, l, u, o, n), a.style.minWidth = "1.02em", d = 1 / s) : (l = e + o + j4r, c = e + o, u = Math.floor(1e3 * e + o) + U4r, a = $4r("sqrtTall", l, u, o, n), a.style.minWidth = "0.742em", d = 1.056), a.height = c, a.style.height = Jm(l), {
          span: a,
          advanceWidth: d,
          ruleWidth: (n.fontMetrics().sqrtRuleThickness + o) * s
        };
      }, mya = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "\\surd"]), gzh = new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1"]), fya = new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), dkn = [0, 1.2, 1.8, 2.4, 3], gya = function (e, n, i, r, s) {
        if (e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle"), mya.has(e) || fya.has(e)) return hya(e, n, !1, i, r, s);
        if (gzh.has(e)) return pya(e, dkn[n], !1, i, r, s);
        throw new Lm("Illegal delimiter: '" + e + "'");
      }, vzh = [{
        type: "small",
        style: J0.SCRIPTSCRIPT
      }, {
        type: "small",
        style: J0.SCRIPT
      }, {
        type: "small",
        style: J0.TEXT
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
      }], _zh = [{
        type: "small",
        style: J0.SCRIPTSCRIPT
      }, {
        type: "small",
        style: J0.SCRIPT
      }, {
        type: "small",
        style: J0.TEXT
      }, {
        type: "stack"
      }], vya = [{
        type: "small",
        style: J0.SCRIPTSCRIPT
      }, {
        type: "small",
        style: J0.SCRIPT
      }, {
        type: "small",
        style: J0.TEXT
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
      }], bzh = function (e) {
        if (e.type === "small") return "Main-Regular";
        if (e.type === "large") return "Size" + e.size + "-Regular";
        if (e.type === "stack") return "Size4-Regular";
        var n = e.type;
        throw new Error("Add support for delim type '" + n + "' here.");
      }, _ya = function (e, n, i, r) {
        for (var s = Math.min(2, 3 - r.style.size), o = s; o < i.length; o++) {
          var a = i[o];
          if (a.type === "stack") break;
          var l = ukn(e, bzh(a), "math"),
            c = l.height + l.depth;
          if (a.type === "small") {
            var u = r.havingBaseStyle(a.style);
            c *= u.sizeMultiplier;
          }
          if (c > n) return a;
        }
        return i[i.length - 1];
      }, H4r = function (e, n, i, r, s, o) {
        e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle");
        var a;
        fya.has(e) ? a = vzh : mya.has(e) ? a = vya : a = _zh;
        var l = _ya(e, n, a, r);
        return l.type === "small" ? dzh(e, l.style, i, r, s, o) : l.type === "large" ? hya(e, l.size, i, r, s, o) : pya(e, n, i, r, s, o);
      }, W4r = function (e, n, i, r, s, o) {
        var a = r.fontMetrics().axisHeight * r.sizeMultiplier,
          l = 901,
          c = 5 / r.fontMetrics().ptPerEm,
          u = Math.max(n - a, i + a),
          d = Math.max(u / 500 * l, 2 * u - c);
        return H4r(e, d, !0, r, s, o);
      }, bya = {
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
      }, yzh = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "<", ">", "\\langle", "\u27E8", "\\rangle", "\u27E9", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]), sv({
        type: "delimsizing",
        names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
        props: {
          numArgs: 1,
          argTypes: ["primitive"]
        },
        handler: (t, e) => {
          var n = m4r(e[0], t);
          return {
            type: "delimsizing",
            mode: t.parser.mode,
            size: bya[t.funcName].size,
            mclass: bya[t.funcName].mclass,
            delim: n.text
          };
        },
        htmlBuilder: (t, e) => t.delim === "." ? Ap([t.mclass]) : gya(t.delim, t.size, e, t.mode, [t.mclass]),
        mathmlBuilder: t => {
          var e = [];
          t.delim !== "." && e.push(X0e(t.delim, t.mode));
          var n = new pm("mo", e);
          t.mclass === "mopen" || t.mclass === "mclose" ? n.setAttribute("fence", "true") : n.setAttribute("fence", "false"), n.setAttribute("stretchy", "true");
          var i = Jm(dkn[t.size]);
          return n.setAttribute("minsize", i), n.setAttribute("maxsize", i), n;
        }
      }), sv({
        type: "leftright-right",
        names: ["\\right"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          var n = t.parser.gullet.macros.get("\\current@color");
          if (n && typeof n != "string") throw new Lm("\\current@color set to non-string in \\right");
          return {
            type: "leftright-right",
            mode: t.parser.mode,
            delim: m4r(e[0], t).text,
            color: n
          };
        }
      })