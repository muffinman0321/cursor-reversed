WHl = function (t, n, i, r, s) {
        var o,
          a = t.height + t.depth + i + r;
        if (/fbox|color|angl/.test(n)) {
          if (o = Vd(["stretchy", n], [], s), n === "fbox") {
            var c = s.color && s.getColor();
            c && (o.style.borderColor = c);
          }
        } else {
          var l = [];
          /^[bx]cancel$/.test(n) && l.push(new PNi({
            x1: "0",
            y1: "0",
            x2: "100%",
            y2: "100%",
            "stroke-width": "0.046em"
          })), /^x?cancel$/.test(n) && l.push(new PNi({
            x1: "0",
            y1: "100%",
            x2: "100%",
            y2: "0",
            "stroke-width": "0.046em"
          }));
          var u = new QDe(l, {
            width: "100%",
            height: Qh(a)
          });
          o = N4e([], [u], s);
        }
        return o.height = a, o.style.height = Qh(a), o;
      }, nRs = e => {
        if (e instanceof $se) return e;
        if (yHl(e) && e.children.length === 1) return nRs(e.children[0]);
      }, zNi = (e, t) => {
        var n, i, r;
        e && e.type === "supsub" ? (i = $w(e.base, "accent"), n = i.base, e.base = n, r = vPf(Ix(e, t)), e.base = i) : (i = $w(e, "accent"), n = i.base);
        var s = Ix(n, t.havingCrampedStyle()),
          o = i.isShifty && XDe(n),
          a = 0;
        if (o) {
          var c, l;
          a = (c = (l = nRs(s)) == null ? void 0 : l.skew) != null ? c : 0;
        }
        var u = i.label === "\\c",
          h = u ? s.height + s.depth : Math.min(s.height, t.fontMetrics().xHeight),
          p;
        if (i.isStretchy) p = cIn(i, t), p = Ex({
          positionType: "firstBaseline",
          children: [{
            type: "elem",
            elem: s
          }, {
            type: "elem",
            elem: p,
            wrapperClasses: ["svg-align"],
            wrapperStyle: a > 0 ? {
              width: "calc(100% - " + Qh(2 * a) + ")",
              marginLeft: Qh(2 * a)
            } : void 0
          }]
        });else {
          var g, f;
          i.label === "\\vec" ? (g = zAs("vec", t), f = qAs.vec[1]) : (g = nIn({
            type: "textord",
            mode: i.mode,
            text: i.label
          }, t, "textord"), g = fPf(g), g.italic = 0, f = g.width, u && (h += g.depth)), p = Vd(["accent-body"], [g]);
          var v = i.label === "\\textcircled";
          v && (p.classes.push("accent-full"), h = s.height);
          var b = a;
          v || (b -= f / 2), p.style.left = Qh(b), i.label === "\\textcircled" && (p.style.top = ".2em"), p = Ex({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: s
            }, {
              type: "kern",
              size: -h
            }, {
              type: "elem",
              elem: p
            }]
          });
        }
        var y = Vd(["mord", "accent"], [p], t);
        return r ? (r.children[0] = y, r.height = Math.max(y.height, r.height), r.classes[0] = "mord", r) : y;
      }, iRs = (e, t) => {
        var n = e.isStretchy ? aIn(e.label) : new xh("mo", [pde(e.label, e.mode)]),
          i = new xh("mover", [OD(e.base, t), n]);
        return i.setAttribute("accent", "true"), i;
      }, GHl = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map(e => "\\" + e).join("|")), jm({
        type: "accent",
        names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
        props: {
          numArgs: 1
        },
        handler: (e, t) => {
          var n = oIn(t[0]),
            i = !GHl.test(e.funcName),
            r = !i || e.funcName === "\\widehat" || e.funcName === "\\widetilde" || e.funcName === "\\widecheck";
          return {
            type: "accent",
            mode: e.parser.mode,
            label: e.funcName,
            isStretchy: i,
            isShifty: r,
            base: n
          };
        },
        htmlBuilder: zNi,
        mathmlBuilder: iRs
      }), jm({
        type: "accent",
        names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["primitive"]
        },
        handler: (e, t) => {
          var n = t[0],
            i = e.parser.mode;
          return i === "math" && (e.parser.settings.reportNonstrict("mathVsTextAccents", "LaTeX's accent " + e.funcName + " works only in text mode"), i = "text"), {
            type: "accent",
            mode: i,
            label: e.funcName,
            isStretchy: !1,
            isShifty: !0,
            base: n
          };
        },
        htmlBuilder: zNi,
        mathmlBuilder: iRs
      }), jm({
        type: "accentUnder",
        names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"],
        props: {
          numArgs: 1
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0];
          return {
            type: "accentUnder",
            mode: n.mode,
            label: i,
            base: r
          };
        },
        htmlBuilder: (e, t) => {
          var n = Ix(e.base, t),
            i = cIn(e, t),
            r = e.label === "\\utilde" ? .12 : 0,
            s = Ex({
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
          return Vd(["mord", "accentunder"], [s], t);
        },
        mathmlBuilder: (e, t) => {
          var n = aIn(e.label),
            i = new xh("munder", [OD(e.base, t), n]);
          return i.setAttribute("accentunder", "true"), i;
        }
      }), lIn = e => {
        var t = new xh("mpadded", e ? [e] : []);
        return t.setAttribute("width", "+0.6em"), t.setAttribute("lspace", "0.3em"), t;
      }, jm({
        type: "xArrow",
        names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(e, t, n) {
          var {
            parser: i,
            funcName: r
          } = e;
          return {
            type: "xArrow",
            mode: i.mode,
            label: r,
            body: t[0],
            below: n[0]
          };
        },
        htmlBuilder(e, t) {
          var n = t.style,
            i = t.havingStyle(n.sup()),
            r = zbt(Ix(e.body, i, t), t),
            s = e.label.slice(0, 2) === "\\x" ? "x" : "cd";
          r.classes.push(s + "-arrow-pad");
          var o;
          e.below && (i = t.havingStyle(n.sub()), o = zbt(Ix(e.below, i, t), t), o.classes.push(s + "-arrow-pad"));
          var a = cIn(e, t),
            c = -t.fontMetrics().axisHeight + .5 * a.height,
            l = -t.fontMetrics().axisHeight - .5 * a.height - .111;
          (r.depth > .25 || e.label === "\\xleftequilibrium") && (l -= r.depth);
          var u;
          if (o) {
            var h = -t.fontMetrics().axisHeight + o.height + .5 * a.height + .111;
            u = Ex({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: r,
                shift: l
              }, {
                type: "elem",
                elem: a,
                shift: c
              }, {
                type: "elem",
                elem: o,
                shift: h
              }]
            });
          } else u = Ex({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: r,
              shift: l
            }, {
              type: "elem",
              elem: a,
              shift: c
            }]
          });
          return u.children[0].children[0].children[1].classes.push("svg-align"), Vd(["mrel", "x-arrow"], [u], t);
        },
        mathmlBuilder(e, t) {
          var n = aIn(e.label);
          n.setAttribute("minsize", e.label.charAt(0) === "x" ? "1.75em" : "3.0em");
          var i;
          if (e.body) {
            var r = lIn(OD(e.body, t));
            if (e.below) {
              var s = lIn(OD(e.below, t));
              i = new xh("munderover", [n, s, r]);
            } else i = new xh("mover", [n, r]);
          } else if (e.below) {
            var o = lIn(OD(e.below, t));
            i = new xh("munder", [n, o]);
          } else i = lIn(), i = new xh("mover", [n, i]);
          return i;
        }
      }), jm({
        type: "mclass",
        names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler(e, t) {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0];
          return {
            type: "mclass",
            mode: n.mode,
            mclass: "m" + i.slice(5),
            body: K6(r),
            isCharacterBox: XDe(r)
          };
        },
        htmlBuilder: j$l,
        mathmlBuilder: V$l
      }), uIn = e => {
        var t = e.type === "ordgroup" && e.body.length ? e.body[0] : e;
        return t.type === "atom" && (t.family === "bin" || t.family === "rel") ? "m" + t.family : "mord";
      }, jm({
        type: "mclass",
        names: ["\\@binrel"],
        props: {
          numArgs: 2
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "mclass",
            mode: n.mode,
            mclass: uIn(t[0]),
            body: K6(t[1]),
            isCharacterBox: XDe(t[1])
          };
        }
      }), jm({
        type: "mclass",
        names: ["\\stackrel", "\\overset", "\\underset"],
        props: {
          numArgs: 2
        },
        handler(e, t) {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[1],
            s = t[0],
            o;
          i !== "\\stackrel" ? o = uIn(r) : o = "mrel";
          var a = {
              type: "op",
              mode: r.mode,
              limits: !0,
              alwaysHandleSupSub: !0,
              parentIsSupSub: !1,
              symbol: !1,
              suppressBaseShift: i !== "\\stackrel",
              body: K6(r)
            },
            c = {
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
            body: [c],
            isCharacterBox: XDe(c)
          };
        },
        htmlBuilder: j$l,
        mathmlBuilder: V$l
      }), jm({
        type: "pmb",
        names: ["\\pmb"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "pmb",
            mode: n.mode,
            mclass: uIn(t[0]),
            body: K6(t[0])
          };
        },
        htmlBuilder(e, t) {
          var n = a8(e.body, t, !0),
            i = Vd([e.mclass], n, t);
          return i.style.textShadow = "0.02em 0.01em 0.04px", i;
        },
        mathmlBuilder(e, t) {
          var n = Wse(e.body, t),
            i = new xh("mstyle", n);
          return i.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), i;
        }
      }), jHl = {
        ">": "\\\\cdrightarrow",
        "<": "\\\\cdleftarrow",
        "=": "\\\\cdlongequal",
        A: "\\uparrow",
        V: "\\downarrow",
        "|": "\\Vert",
        ".": "no arrow"
      }, rRs = () => ({
        type: "styling",
        body: [],
        mode: "math",
        style: "display"
      }), sRs = e => e.type === "textord" && e.text === "@", VHl = (e, t) => (e.type === "mathord" || e.type === "atom") && e.text === t, jm({
        type: "cdlabel",
        names: ["\\\\cdleft", "\\\\cdright"],
        props: {
          numArgs: 1
        },
        handler(e, t) {
          var {
            parser: n,
            funcName: i
          } = e;
          return {
            type: "cdlabel",
            mode: n.mode,
            side: i.slice(4),
            label: t[0]
          };
        },
        htmlBuilder(e, t) {
          var n = t.havingStyle(t.style.sup()),
            i = zbt(Ix(e.label, n, t), t);
          return i.classes.push("cd-label-" + e.side), i.style.bottom = Qh(.8 - i.depth), i.height = 0, i.depth = 0, i;
        },
        mathmlBuilder(e, t) {
          var n = new xh("mrow", [OD(e.label, t)]);
          return n = new xh("mpadded", [n]), n.setAttribute("width", "0"), e.side === "left" && n.setAttribute("lspace", "-1width"), n.setAttribute("voffset", "0.7em"), n = new xh("mstyle", [n]), n.setAttribute("displaystyle", "false"), n.setAttribute("scriptlevel", "1"), n;
        }
      }), jm({
        type: "cdlabelparent",
        names: ["\\\\cdparent"],
        props: {
          numArgs: 1
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "cdlabelparent",
            mode: n.mode,
            fragment: t[0]
          };
        },
        htmlBuilder(e, t) {
          var n = zbt(Ix(e.fragment, t), t);
          return n.classes.push("cd-vert-arrow"), n;
        },
        mathmlBuilder(e, t) {
          return new xh("mrow", [OD(e.fragment, t)]);
        }
      }), jm({
        type: "textord",
        names: ["\\@char"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(e, t) {
          for (var {
              parser: n
            } = e, i = $w(t[0], "ordgroup"), r = i.body, s = "", o = 0; o < r.length; o++) {
            var a = $w(r[o], "textord");
            s += a.text;
          }
          var c = parseInt(s),
            l;
          if (isNaN(c)) throw new Wh("\\@char has non-numeric argument " + s);
          if (c < 0 || c >= 1114111) throw new Wh("\\@char with invalid code point " + s);
          return c <= 65535 ? l = String.fromCharCode(c) : (c -= 65536, l = String.fromCharCode((c >> 10) + 55296, (c & 1023) + 56320)), {
            type: "textord",
            mode: n.mode,
            text: l
          };
        }
      }), oRs = (e, t) => {
        var n = a8(e.body, t.withColor(e.color), !1);
        return ePe(n);
      }, aRs = (e, t) => {
        var n = Wse(e.body, t.withColor(e.color)),
          i = new xh("mstyle", n);
        return i.setAttribute("mathcolor", e.color), i;
      }, jm({
        type: "color",
        names: ["\\textcolor"],
        props: {
          numArgs: 2,
          allowedInText: !0,
          argTypes: ["color", "original"]
        },
        handler(e, t) {
          var {
              parser: n
            } = e,
            i = $w(t[0], "color-token").color,
            r = t[1];
          return {
            type: "color",
            mode: n.mode,
            color: i,
            body: K6(r)
          };
        },
        htmlBuilder: oRs,
        mathmlBuilder: aRs
      }), jm({
        type: "color",
        names: ["\\color"],
        props: {
          numArgs: 1,
          allowedInText: !0,
          argTypes: ["color"]
        },
        handler(e, t) {
          var {
              parser: n,
              breakOnTokenText: i
            } = e,
            r = $w(t[0], "color-token").color;
          n.gullet.macros.set("\\current@color", r);
          var s = n.parseExpression(!0, i);
          return {
            type: "color",
            mode: n.mode,
            color: r,
            body: s
          };
        },
        htmlBuilder: oRs,
        mathmlBuilder: aRs
      }), jm({
        type: "cr",
        names: ["\\\\"],
        props: {
          numArgs: 0,
          numOptionalArgs: 0,
          allowedInText: !0
        },
        handler(e, t, n) {
          var {
              parser: i
            } = e,
            r = i.gullet.future().text === "[" ? i.parseSizeGroup(!0) : null,
            s = !i.settings.displayMode || !i.settings.useStrictBehavior("newLineInDisplayMode", "In LaTeX, \\\\ or \\newline does nothing in display mode");
          return {
            type: "cr",
            mode: i.mode,
            newLine: s,
            size: r && $w(r, "size").value
          };
        },
        htmlBuilder(e, t) {
          var n = Vd(["mspace"], [], t);
          return e.newLine && (n.classes.push("newline"), e.size && (n.style.marginTop = Qh(dF(e.size, t)))), n;
        },
        mathmlBuilder(e, t) {
          var n = new xh("mspace");
          return e.newLine && (n.setAttribute("linebreak", "newline"), e.size && n.setAttribute("height", Qh(dF(e.size, t)))), n;
        }
      }), KNi = {
        "\\global": "\\global",
        "\\long": "\\\\globallong",
        "\\\\globallong": "\\\\globallong",
        "\\def": "\\gdef",
        "\\gdef": "\\gdef",
        "\\edef": "\\xdef",
        "\\xdef": "\\xdef",
        "\\let": "\\\\globallet",
        "\\futurelet": "\\\\globalfuture"
      }, cRs = e => {
        var t = e.text;
        if (/^(?:[\\{}$&#^_]|EOF)$/.test(t)) throw new Wh("Expected a control sequence", e);
        return t;
      }, qHl = e => {
        var t = e.gullet.popToken();
        return t.text === "=" && (t = e.gullet.popToken(), t.text === " " && (t = e.gullet.popToken())), t;
      }, lRs = (e, t, n, i) => {
        var r = e.gullet.macros.get(n.text);
        r == null && (n.noexpand = !0, r = {
          tokens: [n],
          numArgs: 0,
          unexpandable: !e.gullet.isExpandable(n.text)
        }), e.gullet.macros.set(t, r, i);
      }, jm({
        type: "internal",
        names: ["\\global", "\\long", "\\\\globallong"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(e) {
          var {
            parser: t,
            funcName: n
          } = e;
          t.consumeSpaces();
          var i = t.fetch();
          if (KNi[i.text]) return (n === "\\global" || n === "\\\\globallong") && (i.text = KNi[i.text]), $w(t.parseFunction(), "internal");
          throw new Wh("Invalid token after macro prefix", i);
        }
      }), jm({
        type: "internal",
        names: ["\\def", "\\gdef", "\\edef", "\\xdef"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(e) {
          var {
              parser: t,
              funcName: n
            } = e,
            i = t.gullet.popToken(),
            r = i.text;
          if (/^(?:[\\{}$&#^_]|EOF)$/.test(r)) throw new Wh("Expected a control sequence", i);
          for (var s = 0, o, a = [[]]; t.gullet.future().text !== "{";) if (i = t.gullet.popToken(), i.text === "#") {
            if (t.gullet.future().text === "{") {
              o = t.gullet.future(), a[s].push("{");
              break;
            }
            if (i = t.gullet.popToken(), !/^[1-9]$/.test(i.text)) throw new Wh('Invalid argument number "' + i.text + '"');
            if (parseInt(i.text) !== s + 1) throw new Wh('Argument number "' + i.text + '" out of order');
            s++, a.push([]);
          } else {
            if (i.text === "EOF") throw new Wh("Expected a macro definition");
            a[s].push(i.text);
          }
          var {
            tokens: c
          } = t.gullet.consumeArg();
          return o && c.unshift(o), (n === "\\edef" || n === "\\xdef") && (c = t.gullet.expandTokens(c), c.reverse()), t.gullet.macros.set(r, {
            tokens: c,
            numArgs: s,
            delimiters: a
          }, n === KNi[n]), {
            type: "internal",
            mode: t.mode
          };
        }
      }), jm({
        type: "internal",
        names: ["\\let", "\\\\globallet"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(e) {
          var {
              parser: t,
              funcName: n
            } = e,
            i = cRs(t.gullet.popToken());
          t.gullet.consumeSpaces();
          var r = qHl(t);
          return lRs(t, i, r, n === "\\\\globallet"), {
            type: "internal",
            mode: t.mode
          };
        }
      }), jm({
        type: "internal",
        names: ["\\futurelet", "\\\\globalfuture"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(e) {
          var {
              parser: t,
              funcName: n
            } = e,
            i = cRs(t.gullet.popToken()),
            r = t.gullet.popToken(),
            s = t.gullet.popToken();
          return lRs(t, i, s, n === "\\\\globalfuture"), t.gullet.pushToken(s), t.gullet.pushToken(r), {
            type: "internal",
            mode: t.mode
          };
        }
      }), i8t = function (t, n, i) {
        var r = x2.math[t] && x2.math[t].replace,
          s = IAs(r || t, n, i);
        if (!s) throw new Error("Unsupported symbol " + t + " and font size " + n + ".");
        return s;
      }, YNi = function (t, n, i, r) {
        var s = i.havingBaseStyle(n),
          o = Vd(r.concat(s.sizingClasses(i)), [t], i),
          a = s.sizeMultiplier / i.sizeMultiplier;
        return o.height *= a, o.depth *= a, o.maxFontSize = s.sizeMultiplier, o;
      }, uRs = function (t, n, i) {
        var r = n.havingBaseStyle(i),
          s = (1 - n.sizeMultiplier / r.sizeMultiplier) * n.fontMetrics().axisHeight;
        t.classes.push("delimcenter"), t.style.top = Qh(s), t.height -= s, t.depth += s;
      }, zHl = function (t, n, i, r, s, o) {
        var a = SX(t, "Main-Regular", s, r),
          c = YNi(a, n, r, o);
        return i && uRs(c, r, n), c;
      }, KHl = function (t, n, i, r) {
        return SX(t, "Size" + n + "-Regular", i, r);
      }, dRs = function (t, n, i, r, s, o) {
        var a = KHl(t, n, s, r),
          c = YNi(Vd(["delimsizing", "size" + n], [a], r), kS.TEXT, r, o);
        return i && uRs(c, r, kS.TEXT), c;
      }, XNi = function (t, n, i) {
        var r;
        n === "Size1-Regular" ? r = "delim-size1" : r = "delim-size4";
        var s = Vd(["delimsizinginner", r], [Vd([], [SX(t, n, i)])]);
        return {
          type: "elem",
          elem: s
        };
      }, ZNi = function (t, n, i) {
        var r = i1e["Size4-Regular"][t.charCodeAt(0)] ? i1e["Size4-Regular"][t.charCodeAt(0)][4] : i1e["Size1-Regular"][t.charCodeAt(0)][4],
          s = new P4e("inner", mHl(t, Math.round(1e3 * n))),
          o = new QDe([s], {
            width: Qh(r),
            height: Qh(n),
            style: "width:" + Qh(r),
            viewBox: "0 0 " + 1e3 * r + " " + Math.round(1e3 * n),
            preserveAspectRatio: "xMinYMin"
          }),
          a = N4e([], [o], i);
        return a.height = n, a.style.height = Qh(n), a.style.width = Qh(r), {
          type: "elem",
          elem: a
        };
      }, QNi = .008, dIn = {
        type: "kern",
        size: -1 * QNi
      }, YHl = new Set(["|", "\\lvert", "\\rvert", "\\vert"]), XHl = new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), hRs = function (t, n, i, r, s, o) {
        var a,
          c,
          l,
          u,
          h = "",
          p = 0;
        a = l = u = t, c = null;
        var g = "Size1-Regular";
        t === "\\uparrow" ? l = u = "\u23D0" : t === "\\Uparrow" ? l = u = "\u2016" : t === "\\downarrow" ? a = l = "\u23D0" : t === "\\Downarrow" ? a = l = "\u2016" : t === "\\updownarrow" ? (a = "\\uparrow", l = "\u23D0", u = "\\downarrow") : t === "\\Updownarrow" ? (a = "\\Uparrow", l = "\u2016", u = "\\Downarrow") : YHl.has(t) ? (l = "\u2223", h = "vert", p = 333) : XHl.has(t) ? (l = "\u2225", h = "doublevert", p = 556) : t === "[" || t === "\\lbrack" ? (a = "\u23A1", l = "\u23A2", u = "\u23A3", g = "Size4-Regular", h = "lbrack", p = 667) : t === "]" || t === "\\rbrack" ? (a = "\u23A4", l = "\u23A5", u = "\u23A6", g = "Size4-Regular", h = "rbrack", p = 667) : t === "\\lfloor" || t === "\u230A" ? (l = a = "\u23A2", u = "\u23A3", g = "Size4-Regular", h = "lfloor", p = 667) : t === "\\lceil" || t === "\u2308" ? (a = "\u23A1", l = u = "\u23A2", g = "Size4-Regular", h = "lceil", p = 667) : t === "\\rfloor" || t === "\u230B" ? (l = a = "\u23A5", u = "\u23A6", g = "Size4-Regular", h = "rfloor", p = 667) : t === "\\rceil" || t === "\u2309" ? (a = "\u23A4", l = u = "\u23A5", g = "Size4-Regular", h = "rceil", p = 667) : t === "(" || t === "\\lparen" ? (a = "\u239B", l = "\u239C", u = "\u239D", g = "Size4-Regular", h = "lparen", p = 875) : t === ")" || t === "\\rparen" ? (a = "\u239E", l = "\u239F", u = "\u23A0", g = "Size4-Regular", h = "rparen", p = 875) : t === "\\{" || t === "\\lbrace" ? (a = "\u23A7", c = "\u23A8", u = "\u23A9", l = "\u23AA", g = "Size4-Regular") : t === "\\}" || t === "\\rbrace" ? (a = "\u23AB", c = "\u23AC", u = "\u23AD", l = "\u23AA", g = "Size4-Regular") : t === "\\lgroup" || t === "\u27EE" ? (a = "\u23A7", u = "\u23A9", l = "\u23AA", g = "Size4-Regular") : t === "\\rgroup" || t === "\u27EF" ? (a = "\u23AB", u = "\u23AD", l = "\u23AA", g = "Size4-Regular") : t === "\\lmoustache" || t === "\u23B0" ? (a = "\u23A7", u = "\u23AD", l = "\u23AA", g = "Size4-Regular") : (t === "\\rmoustache" || t === "\u23B1") && (a = "\u23AB", u = "\u23A9", l = "\u23AA", g = "Size4-Regular");
        var f = i8t(a, g, s),
          v = f.height + f.depth,
          b = i8t(l, g, s),
          y = b.height + b.depth,
          w = i8t(u, g, s),
          E = w.height + w.depth,
          x = 0,
          A = 1;
        if (c !== null) {
          var M = i8t(c, g, s);
          x = M.height + M.depth, A = 2;
        }
        var D = v + E + x,
          L = Math.max(0, Math.ceil((n - D) / (A * y))),
          O = D + L * A * y,
          F = r.fontMetrics().axisHeight;
        i && (F *= r.sizeMultiplier);
        var H = O / 2 - F,
          B = [];
        if (h.length > 0) {
          var G = O - v - E,
            j = Math.round(O * 1e3),
            q = gHl(h, Math.round(G * 1e3)),
            z = new P4e(h, q),
            Y = Qh(p / 1e3),
            Z = Qh(j / 1e3),
            X = new QDe([z], {
              width: Y,
              height: Z,
              viewBox: "0 0 " + p + " " + j
            }),
            K = N4e([], [X], r);
          K.height = j / 1e3, K.style.width = Y, K.style.height = Z, B.push({
            type: "elem",
            elem: K
          });
        } else {
          if (B.push(XNi(u, g, s)), B.push(dIn), c === null) {
            var Q = O - v - E + 2 * QNi;
            B.push(ZNi(l, Q, r));
          } else {
            var te = (O - v - E - x) / 2 + 2 * QNi;
            B.push(ZNi(l, te, r)), B.push(dIn), B.push(XNi(c, g, s)), B.push(dIn), B.push(ZNi(l, te, r));
          }
          B.push(dIn), B.push(XNi(a, g, s));
        }
        var ee = r.havingBaseStyle(kS.TEXT),
          ne = Ex({
            positionType: "bottom",
            positionData: H,
            children: B
          });
        return YNi(Vd(["delimsizing", "mult"], [ne], ee), kS.TEXT, r, o);
      }, JNi = 80, e2i = .08, t2i = function (t, n, i, r, s) {
        var o = pHl(t, r, i),
          a = new P4e(t, o),
          c = new QDe([a], {
            width: "400em",
            height: Qh(n),
            viewBox: "0 0 400000 " + i,
            preserveAspectRatio: "xMinYMin slice"
          });
        return N4e(["hide-tail"], [c], s);
      }, ZHl = function (t, n) {
        var i = n.havingBaseSizing(),
          r = vRs("\\surd", t * i.sizeMultiplier, fRs, i),
          s = i.sizeMultiplier,
          o = Math.max(0, n.minRuleThickness - n.fontMetrics().sqrtRuleThickness),
          a,
          c = 0,
          l = 0,
          u = 0,
          h;
        return r.type === "small" ? (u = 1e3 + 1e3 * o + JNi, t < 1 ? s = 1 : t < 1.4 && (s = .7), c = (1 + o + e2i) / s, l = (1 + o) / s, a = t2i("sqrtMain", c, u, o, n), a.style.minWidth = "0.853em", h = .833 / s) : r.type === "large" ? (u = (1e3 + JNi) * r8t[r.size], l = (r8t[r.size] + o) / s, c = (r8t[r.size] + o + e2i) / s, a = t2i("sqrtSize" + r.size, c, u, o, n), a.style.minWidth = "1.02em", h = 1 / s) : (c = t + o + e2i, l = t + o, u = Math.floor(1e3 * t + o) + JNi, a = t2i("sqrtTall", c, u, o, n), a.style.minWidth = "0.742em", h = 1.056), a.height = l, a.style.height = Qh(c), {
          span: a,
          advanceWidth: h,
          ruleWidth: (n.fontMetrics().sqrtRuleThickness + o) * s
        };
      }, pRs = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "\\surd"]), QHl = new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1"]), mRs = new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), r8t = [0, 1.2, 1.8, 2.4, 3], gRs = function (t, n, i, r, s) {
        if (t === "<" || t === "\\lt" || t === "\u27E8" ? t = "\\langle" : (t === ">" || t === "\\gt" || t === "\u27E9") && (t = "\\rangle"), pRs.has(t) || mRs.has(t)) return dRs(t, n, !1, i, r, s);
        if (QHl.has(t)) return hRs(t, r8t[n], !1, i, r, s);
        throw new Wh("Illegal delimiter: '" + t + "'");
      }, JHl = [{
        type: "small",
        style: kS.SCRIPTSCRIPT
      }, {
        type: "small",
        style: kS.SCRIPT
      }, {
        type: "small",
        style: kS.TEXT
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
      }], eWl = [{
        type: "small",
        style: kS.SCRIPTSCRIPT
      }, {
        type: "small",
        style: kS.SCRIPT
      }, {
        type: "small",
        style: kS.TEXT
      }, {
        type: "stack"
      }], fRs = [{
        type: "small",
        style: kS.SCRIPTSCRIPT
      }, {
        type: "small",
        style: kS.SCRIPT
      }, {
        type: "small",
        style: kS.TEXT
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
      }], tWl = function (t) {
        if (t.type === "small") return "Main-Regular";
        if (t.type === "large") return "Size" + t.size + "-Regular";
        if (t.type === "stack") return "Size4-Regular";
        var n = t.type;
        throw new Error("Add support for delim type '" + n + "' here.");
      }, vRs = function (t, n, i, r) {
        for (var s = Math.min(2, 3 - r.style.size), o = s; o < i.length; o++) {
          var a = i[o];
          if (a.type === "stack") break;
          var c = i8t(t, tWl(a), "math"),
            l = c.height + c.depth;
          if (a.type === "small") {
            var u = r.havingBaseStyle(a.style);
            l *= u.sizeMultiplier;
          }
          if (l > n) return a;
        }
        return i[i.length - 1];
      }, n2i = function (t, n, i, r, s, o) {
        t === "<" || t === "\\lt" || t === "\u27E8" ? t = "\\langle" : (t === ">" || t === "\\gt" || t === "\u27E9") && (t = "\\rangle");
        var a;
        mRs.has(t) ? a = JHl : pRs.has(t) ? a = fRs : a = eWl;
        var c = vRs(t, n, a, r);
        return c.type === "small" ? zHl(t, c.style, i, r, s, o) : c.type === "large" ? dRs(t, c.size, i, r, s, o) : hRs(t, n, i, r, s, o);
      }, i2i = function (t, n, i, r, s, o) {
        var a = r.fontMetrics().axisHeight * r.sizeMultiplier,
          c = 901,
          l = 5 / r.fontMetrics().ptPerEm,
          u = Math.max(n - a, i + a),
          h = Math.max(u / 500 * c, 2 * u - l);
        return n2i(t, h, !0, r, s, o);
      }, _Rs = {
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
      }, nWl = new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "<", ">", "\\langle", "\u27E8", "\\rangle", "\u27E9", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]), jm({
        type: "delimsizing",
        names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
        props: {
          numArgs: 1,
          argTypes: ["primitive"]
        },
        handler: (e, t) => {
          var n = ENi(t[0], e);
          return {
            type: "delimsizing",
            mode: e.parser.mode,
            size: _Rs[e.funcName].size,
            mclass: _Rs[e.funcName].mclass,
            delim: n.text
          };
        },
        htmlBuilder: (e, t) => e.delim === "." ? Vd([e.mclass]) : gRs(e.delim, e.size, t, e.mode, [e.mclass]),
        mathmlBuilder: e => {
          var t = [];
          e.delim !== "." && t.push(pde(e.delim, e.mode));
          var n = new xh("mo", t);
          e.mclass === "mopen" || e.mclass === "mclose" ? n.setAttribute("fence", "true") : n.setAttribute("fence", "false"), n.setAttribute("stretchy", "true");
          var i = Qh(r8t[e.size]);
          return n.setAttribute("minsize", i), n.setAttribute("maxsize", i), n;
        }
      }), jm({
        type: "leftright-right",
        names: ["\\right"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (e, t) => {
          var n = e.parser.gullet.macros.get("\\current@color");
          if (n && typeof n != "string") throw new Wh("\\current@color set to non-string in \\right");
          return {
            type: "leftright-right",
            mode: e.parser.mode,
            delim: ENi(t[0], e).text,
            color: n
          };
        }
      })