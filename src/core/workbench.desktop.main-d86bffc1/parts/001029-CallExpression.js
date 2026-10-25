jm({
        type: "infix",
        names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"],
        props: {
          numArgs: 0,
          infix: !0
        },
        handler(e) {
          var {
              parser: t,
              funcName: n,
              token: i
            } = e,
            r;
          switch (n) {
            case "\\over":
              r = "\\frac";
              break;
            case "\\choose":
              r = "\\binom";
              break;
            case "\\atop":
              r = "\\\\atopfrac";
              break;
            case "\\brace":
              r = "\\\\bracefrac";
              break;
            case "\\brack":
              r = "\\\\brackfrac";
              break;
            default:
              throw new Error("Unrecognized infix genfrac command");
          }
          return {
            type: "infix",
            mode: t.mode,
            replaceWith: r,
            token: i
          };
        }
      }), IRs = ["display", "text", "script", "scriptscript"], xRs = function (t) {
        var n = null;
        return t.length > 0 && (n = t, n = n === "." ? null : n), n;
      }, jm({
        type: "genfrac",
        names: ["\\genfrac"],
        props: {
          numArgs: 6,
          allowedInArgument: !0,
          argTypes: ["math", "math", "size", "text", "math", "math"]
        },
        handler(e, t) {
          var {
              parser: n
            } = e,
            i = t[4],
            r = t[5],
            s = oIn(t[0]),
            o = s.type === "atom" && s.family === "open" ? xRs(s.text) : null,
            a = oIn(t[1]),
            c = a.type === "atom" && a.family === "close" ? xRs(a.text) : null,
            l = $w(t[2], "size"),
            u,
            h = null;
          l.isBlank ? u = !0 : (h = l.value, u = h.number > 0);
          var p = null,
            g = t[3];
          if (g.type === "ordgroup") {
            if (g.body.length > 0) {
              var f = $w(g.body[0], "textord");
              p = IRs[Number(f.text)];
            }
          } else g = $w(g, "textord"), p = IRs[Number(g.text)];
          return ERs({
            type: "genfrac",
            mode: n.mode,
            numer: i,
            denom: r,
            continued: !1,
            hasBarLine: u,
            barSize: h,
            leftDelim: o,
            rightDelim: c
          }, p);
        }
      }), jm({
        type: "infix",
        names: ["\\above"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          infix: !0
        },
        handler(e, t) {
          var {
            parser: n,
            funcName: i,
            token: r
          } = e;
          return {
            type: "infix",
            mode: n.mode,
            replaceWith: "\\\\abovefrac",
            size: $w(t[0], "size").value,
            token: r
          };
        }
      }), jm({
        type: "genfrac",
        names: ["\\\\abovefrac"],
        props: {
          numArgs: 3,
          argTypes: ["math", "size", "math"]
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0],
            s = $w(t[1], "infix").size;
          if (!s) throw new Error("\\\\abovefrac expected size, but got " + String(s));
          var o = t[2],
            a = s.number > 0;
          return {
            type: "genfrac",
            mode: n.mode,
            numer: r,
            denom: o,
            continued: !1,
            hasBarLine: a,
            barSize: s,
            leftDelim: null,
            rightDelim: null
          };
        }
      }), ARs = (e, t) => {
        var n = t.style,
          i,
          r;
        e.type === "supsub" ? (i = e.sup ? Ix(e.sup, t.havingStyle(n.sup()), t) : Ix(e.sub, t.havingStyle(n.sub()), t), r = $w(e.base, "horizBrace")) : r = $w(e, "horizBrace");
        var s = Ix(r.base, t.havingBaseStyle(kS.DISPLAY)),
          o = cIn(r, t),
          a;
        if (r.isOver ? (a = Ex({
          positionType: "firstBaseline",
          children: [{
            type: "elem",
            elem: s
          }, {
            type: "kern",
            size: .1
          }, {
            type: "elem",
            elem: o
          }]
        }), a.children[0].children[0].children[1].classes.push("svg-align")) : (a = Ex({
          positionType: "bottom",
          positionData: s.depth + .1 + o.height,
          children: [{
            type: "elem",
            elem: o
          }, {
            type: "kern",
            size: .1
          }, {
            type: "elem",
            elem: s
          }]
        }), a.children[0].children[0].children[0].classes.push("svg-align")), i) {
          var c = Vd(["minner", r.isOver ? "mover" : "munder"], [a], t);
          r.isOver ? a = Ex({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: c
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: i
            }]
          }) : a = Ex({
            positionType: "bottom",
            positionData: c.depth + .2 + i.height + i.depth,
            children: [{
              type: "elem",
              elem: i
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: c
            }]
          });
        }
        return Vd(["minner", r.isOver ? "mover" : "munder"], [a], t);
      }, aWl = (e, t) => {
        var n = aIn(e.label);
        return new xh(e.isOver ? "mover" : "munder", [OD(e.base, t), n]);
      }, jm({
        type: "horizBrace",
        names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"],
        props: {
          numArgs: 1
        },
        handler(e, t) {
          var {
            parser: n,
            funcName: i
          } = e;
          return {
            type: "horizBrace",
            mode: n.mode,
            label: i,
            isOver: i.includes("\\over"),
            base: t[0]
          };
        },
        htmlBuilder: ARs,
        mathmlBuilder: aWl
      }), jm({
        type: "href",
        names: ["\\href"],
        props: {
          numArgs: 2,
          argTypes: ["url", "original"],
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              parser: n
            } = e,
            i = t[1],
            r = $w(t[0], "url").url;
          return n.settings.isTrusted({
            command: "\\href",
            url: r
          }) ? {
            type: "href",
            mode: n.mode,
            href: r,
            body: K6(i)
          } : n.formatUnsupportedCmd("\\href");
        },
        htmlBuilder: (e, t) => {
          var n = a8(e.body, t, !1);
          return EHl(e.href, [], n, t);
        },
        mathmlBuilder: (e, t) => {
          var n = O4e(e.body, t);
          return n instanceof xh || (n = new xh("mrow", [n])), n.setAttribute("href", e.href), n;
        }
      }), jm({
        type: "href",
        names: ["\\url"],
        props: {
          numArgs: 1,
          argTypes: ["url"],
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              parser: n
            } = e,
            i = $w(t[0], "url").url;
          if (!n.settings.isTrusted({
            command: "\\url",
            url: i
          })) return n.formatUnsupportedCmd("\\url");
          for (var r = [], s = 0; s < i.length; s++) {
            var o = i[s];
            o === "~" && (o = "\\textasciitilde"), r.push({
              type: "textord",
              mode: "text",
              text: o
            });
          }
          var a = {
            type: "text",
            mode: n.mode,
            font: "\\texttt",
            body: r
          };
          return {
            type: "href",
            mode: n.mode,
            href: i,
            body: K6(a)
          };
        }
      }), jm({
        type: "hbox",
        names: ["\\hbox"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInText: !0,
          primitive: !0
        },
        handler(e, t) {
          var {
            parser: n
          } = e;
          return {
            type: "hbox",
            mode: n.mode,
            body: K6(t[0])
          };
        },
        htmlBuilder(e, t) {
          var n = a8(e.body, t, !1);
          return ePe(n);
        },
        mathmlBuilder(e, t) {
          return new xh("mrow", Wse(e.body, t));
        }
      }), jm({
        type: "html",
        names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"],
        props: {
          numArgs: 2,
          argTypes: ["raw", "original"],
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i,
              token: r
            } = e,
            s = $w(t[0], "raw").string,
            o = t[1];
          n.settings.strict && n.settings.reportNonstrict("htmlExtension", "HTML extension is disabled on strict mode");
          var a,
            c = {};
          switch (i) {
            case "\\htmlClass":
              c.class = s, a = {
                command: "\\htmlClass",
                class: s
              };
              break;
            case "\\htmlId":
              c.id = s, a = {
                command: "\\htmlId",
                id: s
              };
              break;
            case "\\htmlStyle":
              c.style = s, a = {
                command: "\\htmlStyle",
                style: s
              };
              break;
            case "\\htmlData":
              {
                for (var l = s.split(","), u = 0; u < l.length; u++) {
                  var h = l[u],
                    p = h.indexOf("=");
                  if (p < 0) throw new Wh("\\htmlData key/value '" + h + "' missing equals sign");
                  var g = h.slice(0, p),
                    f = h.slice(p + 1);
                  c["data-" + g.trim()] = f;
                }
                a = {
                  command: "\\htmlData",
                  attributes: c
                };
                break;
              }
            default:
              throw new Error("Unrecognized html command");
          }
          return n.settings.isTrusted(a) ? {
            type: "html",
            mode: n.mode,
            attributes: c,
            body: K6(o)
          } : n.formatUnsupportedCmd(i);
        },
        htmlBuilder: (e, t) => {
          var n = a8(e.body, t, !1),
            i = ["enclosing"];
          e.attributes.class && i.push(...e.attributes.class.trim().split(/\s+/));
          var r = Vd(i, n, t);
          for (var s in e.attributes) s !== "class" && e.attributes.hasOwnProperty(s) && r.setAttribute(s, e.attributes[s]);
          return r;
        },
        mathmlBuilder: (e, t) => O4e(e.body, t)
      }), jm({
        type: "htmlmathml",
        names: ["\\html@mathml"],
        props: {
          numArgs: 2,
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
            parser: n
          } = e;
          return {
            type: "htmlmathml",
            mode: n.mode,
            html: K6(t[0]),
            mathml: K6(t[1])
          };
        },
        htmlBuilder: (e, t) => {
          var n = a8(e.html, t, !1);
          return ePe(n);
        },
        mathmlBuilder: (e, t) => O4e(e.mathml, t)
      }), r2i = function (t) {
        if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(t)) return {
          number: +t,
          unit: "bp"
        };
        var n = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t);
        if (!n) throw new Wh("Invalid size: '" + t + "' in \\includegraphics");
        var i = {
          number: +(n[1] + n[2]),
          unit: n[3]
        };
        if (!PAs(i)) throw new Wh("Invalid unit: '" + i.unit + "' in \\includegraphics.");
        return i;
      }, jm({
        type: "includegraphics",
        names: ["\\includegraphics"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          argTypes: ["raw", "url"],
          allowedInText: !1
        },
        handler: (e, t, n) => {
          var {
              parser: i
            } = e,
            r = {
              number: 0,
              unit: "em"
            },
            s = {
              number: .9,
              unit: "em"
            },
            o = {
              number: 0,
              unit: "em"
            },
            a = "";
          if (n[0]) for (var c = $w(n[0], "raw").string, l = c.split(","), u = 0; u < l.length; u++) {
            var h = l[u].split("=");
            if (h.length === 2) {
              var p = h[1].trim();
              switch (h[0].trim()) {
                case "alt":
                  a = p;
                  break;
                case "width":
                  r = r2i(p);
                  break;
                case "height":
                  s = r2i(p);
                  break;
                case "totalheight":
                  o = r2i(p);
                  break;
                default:
                  throw new Wh("Invalid key: '" + h[0] + "' in \\includegraphics.");
              }
            }
          }
          var g = $w(t[0], "url").url;
          return a === "" && (a = g, a = a.replace(/^.*[\\/]/, ""), a = a.substring(0, a.lastIndexOf("."))), i.settings.isTrusted({
            command: "\\includegraphics",
            url: g
          }) ? {
            type: "includegraphics",
            mode: i.mode,
            alt: a,
            width: r,
            height: s,
            totalheight: o,
            src: g
          } : i.formatUnsupportedCmd("\\includegraphics");
        },
        htmlBuilder: (e, t) => {
          var n = dF(e.height, t),
            i = 0;
          e.totalheight.number > 0 && (i = dF(e.totalheight, t) - n);
          var r = 0;
          e.width.number > 0 && (r = dF(e.width, t));
          var s = {
            height: Qh(n + i)
          };
          r > 0 && (s.width = Qh(r)), i > 0 && (s.verticalAlign = Qh(-i));
          var o = new _Hl(e.src, e.alt, s);
          return o.height = n, o.depth = i, o;
        },
        mathmlBuilder: (e, t) => {
          var n = new xh("mglyph", []);
          n.setAttribute("alt", e.alt);
          var i = dF(e.height, t),
            r = 0;
          if (e.totalheight.number > 0 && (r = dF(e.totalheight, t) - i, n.setAttribute("valign", Qh(-r))), n.setAttribute("height", Qh(i + r)), e.width.number > 0) {
            var s = dF(e.width, t);
            n.setAttribute("width", Qh(s));
          }
          return n.setAttribute("src", e.src), n;
        }
      }), jm({
        type: "kern",
        names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          primitive: !0,
          allowedInText: !0
        },
        handler(e, t) {
          var {
              parser: n,
              funcName: i
            } = e,
            r = $w(t[0], "size");
          if (n.settings.strict) {
            var s = i[1] === "m",
              o = r.value.unit === "mu";
            s ? (o || n.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + i + " supports only mu units, " + ("not " + r.value.unit + " units")), n.mode !== "math" && n.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + i + " works only in math mode")) : o && n.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + i + " doesn't support mu units");
          }
          return {
            type: "kern",
            mode: n.mode,
            dimension: r.value
          };
        },
        htmlBuilder(e, t) {
          return VAs(e.dimension, t);
        },
        mathmlBuilder(e, t) {
          var n = dF(e.dimension, t);
          return new XAs(n);
        }
      }), jm({
        type: "lap",
        names: ["\\mathllap", "\\mathrlap", "\\mathclap"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i
            } = e,
            r = t[0];
          return {
            type: "lap",
            mode: n.mode,
            alignment: i.slice(5),
            body: r
          };
        },
        htmlBuilder: (e, t) => {
          var n;
          e.alignment === "clap" ? (n = Vd([], [Ix(e.body, t)]), n = Vd(["inner"], [n], t)) : n = Vd(["inner"], [Ix(e.body, t)]);
          var i = Vd(["fix"], []),
            r = Vd([e.alignment], [n, i], t),
            s = Vd(["strut"]);
          return s.style.height = Qh(r.height + r.depth), r.depth && (s.style.verticalAlign = Qh(-r.depth)), r.children.unshift(s), r = Vd(["thinbox"], [r], t), Vd(["mord", "vbox"], [r], t);
        },
        mathmlBuilder: (e, t) => {
          var n = new xh("mpadded", [OD(e.body, t)]);
          if (e.alignment !== "rlap") {
            var i = e.alignment === "llap" ? "-1" : "-0.5";
            n.setAttribute("lspace", i + "width");
          }
          return n.setAttribute("width", "0px"), n;
        }
      }), jm({
        type: "styling",
        names: ["\\(", "$"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(e, t) {
          var {
              funcName: n,
              parser: i
            } = e,
            r = i.mode;
          i.switchMode("math");
          var s = n === "\\(" ? "\\)" : "$",
            o = i.parseExpression(!1, s);
          return i.expect(s), i.switchMode(r), {
            type: "styling",
            mode: i.mode,
            style: "text",
            body: o
          };
        }
      }), jm({
        type: "text",
        names: ["\\)", "\\]"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(e, t) {
          throw new Wh("Mismatched " + e.funcName);
        }
      }), RRs = (e, t) => {
        switch (t.style.size) {
          case kS.DISPLAY.size:
            return e.display;
          case kS.TEXT.size:
            return e.text;
          case kS.SCRIPT.size:
            return e.script;
          case kS.SCRIPTSCRIPT.size:
            return e.scriptscript;
          default:
            return e.text;
        }
      }, jm({
        type: "mathchoice",
        names: ["\\mathchoice"],
        props: {
          numArgs: 4,
          primitive: !0
        },
        handler: (e, t) => {
          var {
            parser: n
          } = e;
          return {
            type: "mathchoice",
            mode: n.mode,
            display: K6(t[0]),
            text: K6(t[1]),
            script: K6(t[2]),
            scriptscript: K6(t[3])
          };
        },
        htmlBuilder: (e, t) => {
          var n = RRs(e, t),
            i = a8(n, t, !1);
          return ePe(i);
        },
        mathmlBuilder: (e, t) => {
          var n = RRs(e, t);
          return O4e(n, t);
        }
      }), MRs = (e, t, n, i, r, s, o) => {
        e = Vd([], [e]);
        var a = n && XDe(n),
          c,
          l;
        if (t) {
          var u = Ix(t, i.havingStyle(r.sup()), i);
          l = {
            elem: u,
            kern: Math.max(i.fontMetrics().bigOpSpacing1, i.fontMetrics().bigOpSpacing3 - u.depth)
          };
        }
        if (n) {
          var h = Ix(n, i.havingStyle(r.sub()), i);
          c = {
            elem: h,
            kern: Math.max(i.fontMetrics().bigOpSpacing2, i.fontMetrics().bigOpSpacing4 - h.height)
          };
        }
        var p;
        if (l && c) {
          var g = i.fontMetrics().bigOpSpacing5 + c.elem.height + c.elem.depth + c.kern + e.depth + o;
          p = Ex({
            positionType: "bottom",
            positionData: g,
            children: [{
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: c.elem,
              marginLeft: Qh(-s)
            }, {
              type: "kern",
              size: c.kern
            }, {
              type: "elem",
              elem: e
            }, {
              type: "kern",
              size: l.kern
            }, {
              type: "elem",
              elem: l.elem,
              marginLeft: Qh(s)
            }, {
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }]
          });
        } else if (c) {
          var f = e.height - o;
          p = Ex({
            positionType: "top",
            positionData: f,
            children: [{
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: c.elem,
              marginLeft: Qh(-s)
            }, {
              type: "kern",
              size: c.kern
            }, {
              type: "elem",
              elem: e
            }]
          });
        } else if (l) {
          var v = e.depth + o;
          p = Ex({
            positionType: "bottom",
            positionData: v,
            children: [{
              type: "elem",
              elem: e
            }, {
              type: "kern",
              size: l.kern
            }, {
              type: "elem",
              elem: l.elem,
              marginLeft: Qh(s)
            }, {
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }]
          });
        } else return e;
        var b = [p];
        if (c && s !== 0 && !a) {
          var y = Vd(["mspace"], [], i);
          y.style.marginRight = Qh(s), b.unshift(y);
        }
        return Vd(["mop", "op-limits"], b, i);
      }, DRs = new Set(["\\smallint"]), Kbt = (e, t) => {
        var n,
          i,
          r = !1,
          s;
        e.type === "supsub" ? (n = e.sup, i = e.sub, s = $w(e.base, "op"), r = !0) : s = $w(e, "op");
        var o = t.style,
          a = !1;
        o.size === kS.DISPLAY.size && s.symbol && !DRs.has(s.name) && (a = !0);
        var c;
        if (s.symbol) {
          var l = a ? "Size2-Regular" : "Size1-Regular",
            u = "";
          if ((s.name === "\\oiint" || s.name === "\\oiiint") && (u = s.name.slice(1), s.name = u === "oiint" ? "\\iint" : "\\iiint"), c = SX(s.name, l, "math", t, ["mop", "op-symbol", a ? "large-op" : "small-op"]), u.length > 0) {
            var h = c.italic,
              p = zAs(u + "Size" + (a ? "2" : "1"), t);
            c = Ex({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: c,
                shift: 0
              }, {
                type: "elem",
                elem: p,
                shift: a ? .08 : 0
              }]
            }), s.name = "\\" + u, c.classes.unshift("mop"), c.italic = h;
          }
        } else if (s.body) {
          var g = a8(s.body, t, !0);
          g.length === 1 && g[0] instanceof $se ? (c = g[0], c.classes[0] = "mop") : c = Vd(["mop"], g, t);
        } else {
          for (var f = [], v = 1; v < s.name.length; v++) f.push(UNi(s.name[v], s.mode, t));
          c = Vd(["mop"], f, t);
        }
        var b = 0,
          y = 0;
        return (c instanceof $se || s.name === "\\oiint" || s.name === "\\oiiint") && !s.suppressBaseShift && (b = (c.height - c.depth) / 2 - t.fontMetrics().axisHeight, y = c.italic || 0), r ? MRs(c, n, i, t, o, y, b) : (b && (c.style.position = "relative", c.style.top = Qh(b)), c);
      }, s8t = (e, t) => {
        var n;
        if (e.symbol) n = new xh("mo", [pde(e.name, e.mode)]), DRs.has(e.name) && n.setAttribute("largeop", "false");else if (e.body) n = new xh("mo", Wse(e.body, t));else {
          n = new xh("mi", [new Y6(e.name.slice(1))]);
          var i = new xh("mo", [pde("\u2061", "text")]);
          e.parentIsSupSub ? n = new xh("mrow", [n, i]) : n = W$l([n, i]);
        }
        return n;
      }, cWl = {
        "\u220F": "\\prod",
        "\u2210": "\\coprod",
        "\u2211": "\\sum",
        "\u22C0": "\\bigwedge",
        "\u22C1": "\\bigvee",
        "\u22C2": "\\bigcap",
        "\u22C3": "\\bigcup",
        "\u2A00": "\\bigodot",
        "\u2A01": "\\bigoplus",
        "\u2A02": "\\bigotimes",
        "\u2A04": "\\biguplus",
        "\u2A06": "\\bigsqcup"
      }, jm({
        type: "op",
        names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "\u220F", "\u2210", "\u2211", "\u22C0", "\u22C1", "\u22C2", "\u22C3", "\u2A00", "\u2A01", "\u2A02", "\u2A04", "\u2A06"],
        props: {
          numArgs: 0
        },
        handler: (e, t) => {
          var {
              parser: n,
              funcName: i
            } = e,
            r = i;
          return r.length === 1 && (r = cWl[r]), {
            type: "op",
            mode: n.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !0,
            name: r
          };
        },
        htmlBuilder: Kbt,
        mathmlBuilder: s8t
      }), jm({
        type: "op",
        names: ["\\mathop"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (e, t) => {
          var {
              parser: n
            } = e,
            i = t[0];
          return {
            type: "op",
            mode: n.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            body: K6(i)
          };
        },
        htmlBuilder: Kbt,
        mathmlBuilder: s8t
      }), lWl = {
        "\u222B": "\\int",
        "\u222C": "\\iint",
        "\u222D": "\\iiint",
        "\u222E": "\\oint",
        "\u222F": "\\oiint",
        "\u2230": "\\oiiint"
      }, jm({
        type: "op",
        names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"],
        props: {
          numArgs: 0
        },
        handler(e) {
          var {
            parser: t,
            funcName: n
          } = e;
          return {
            type: "op",
            mode: t.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            name: n
          };
        },
        htmlBuilder: Kbt,
        mathmlBuilder: s8t
      }), jm({
        type: "op",
        names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"],
        props: {
          numArgs: 0
        },
        handler(e) {
          var {
            parser: t,
            funcName: n
          } = e;
          return {
            type: "op",
            mode: t.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !1,
            name: n
          };
        },
        htmlBuilder: Kbt,
        mathmlBuilder: s8t
      }), jm({
        type: "op",
        names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "\u222B", "\u222C", "\u222D", "\u222E", "\u222F", "\u2230"],
        props: {
          numArgs: 0,
          allowedInArgument: !0
        },
        handler(e) {
          var {
              parser: t,
              funcName: n
            } = e,
            i = n;
          return i.length === 1 && (i = lWl[i]), {
            type: "op",
            mode: t.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !0,
            name: i
          };
        },
        htmlBuilder: Kbt,
        mathmlBuilder: s8t
      }), PRs = (e, t) => {
        var n,
          i,
          r = !1,
          s;
        e.type === "supsub" ? (n = e.sup, i = e.sub, s = $w(e.base, "operatorname"), r = !0) : s = $w(e, "operatorname");
        var o;
        if (s.body.length > 0) {
          for (var a = s.body.map(h => {
              var p = "text" in h ? h.text : void 0;
              return typeof p == "string" ? {
                type: "textord",
                mode: h.mode,
                text: p
              } : h;
            }), c = a8(a, t.withFont("mathrm"), !0), l = 0; l < c.length; l++) {
            var u = c[l];
            u instanceof $se && (u.text = u.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
          }
          o = Vd(["mop"], c, t);
        } else o = Vd(["mop"], [], t);
        return r ? MRs(o, n, i, t, t.style, 0, 0) : o;
      }, uWl = (e, t) => {
        for (var n = Wse(e.body, t.withFont("mathrm")), i = !0, r = 0; r < n.length; r++) {
          var s = n[r];
          if (!(s instanceof XAs)) if (s instanceof xh) switch (s.type) {
            case "mi":
            case "mn":
            case "mspace":
            case "mtext":
              break;
            case "mo":
              {
                var o = s.children[0];
                s.children.length === 1 && o instanceof Y6 ? o.text = o.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : i = !1;
                break;
              }
            default:
              i = !1;
          } else i = !1;
        }
        if (i) {
          var a = n.map(u => u.toText()).join("");
          n = [new Y6(a)];
        }
        var c = new xh("mi", n);
        c.setAttribute("mathvariant", "normal");
        var l = new xh("mo", [pde("\u2061", "text")]);
        return e.parentIsSupSub ? new xh("mrow", [c, l]) : W$l([c, l]);
      }, jm({
        type: "operatorname",
        names: ["\\operatorname@", "\\operatornamewithlimits"],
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
            type: "operatorname",
            mode: n.mode,
            body: K6(r),
            alwaysHandleSupSub: i === "\\operatornamewithlimits",
            limits: !1,
            parentIsSupSub: !1
          };
        },
        htmlBuilder: PRs,
        mathmlBuilder: uWl
      }), Li("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@"), Ubt({
        type: "ordgroup",
        htmlBuilder(e, t) {
          return e.semisimple ? ePe(a8(e.body, t, !1)) : Vd(["mord"], a8(e.body, t, !0), t);
        },
        mathmlBuilder(e, t) {
          return O4e(e.body, t, !0);
        }
      }), jm({
        type: "overline",
        names: ["\\overline"],
        props: {
          numArgs: 1
        },
        handler(e, t) {
          var {
              parser: n
            } = e,
            i = t[0];
          return {
            type: "overline",
            mode: n.mode,
            body: i
          };
        },
        htmlBuilder(e, t) {
          var n = Ix(e.body, t.havingCrampedStyle()),
            i = qbt("overline-line", t),
            r = t.fontMetrics().defaultRuleThickness,
            s = Ex({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: n
              }, {
                type: "kern",
                size: 3 * r
              }, {
                type: "elem",
                elem: i
              }, {
                type: "kern",
                size: r
              }]
            });
          return Vd(["mord", "overline"], [s], t);
        },
        mathmlBuilder(e, t) {
          var n = new xh("mo", [new Y6("\u203E")]);
          n.setAttribute("stretchy", "true");
          var i = new xh("mover", [OD(e.body, t), n]);
          return i.setAttribute("accent", "true"), i;
        }
      }), jm({
        type: "phantom",
        names: ["\\phantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              parser: n
            } = e,
            i = t[0];
          return {
            type: "phantom",
            mode: n.mode,
            body: K6(i)
          };
        },
        htmlBuilder: (e, t) => {
          var n = a8(e.body, t.withPhantom(), !1);
          return ePe(n);
        },
        mathmlBuilder: (e, t) => {
          var n = Wse(e.body, t);
          return new xh("mphantom", n);
        }
      }), Li("\\hphantom", "\\smash{\\phantom{#1}}"), jm({
        type: "vphantom",
        names: ["\\vphantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (e, t) => {
          var {
              parser: n
            } = e,
            i = t[0];
          return {
            type: "vphantom",
            mode: n.mode,
            body: i
          };
        },
        htmlBuilder: (e, t) => {
          var n = Vd(["inner"], [Ix(e.body, t.withPhantom())]),
            i = Vd(["fix"], []);
          return Vd(["mord", "rlap"], [n, i], t);
        },
        mathmlBuilder: (e, t) => {
          var n = Wse(K6(e.body), t),
            i = new xh("mphantom", n),
            r = new xh("mpadded", [i]);
          return r.setAttribute("width", "0px"), r;
        }
      }), jm({
        type: "raisebox",
        names: ["\\raisebox"],
        props: {
          numArgs: 2,
          argTypes: ["size", "hbox"],
          allowedInText: !0
        },
        handler(e, t) {
          var {
              parser: n
            } = e,
            i = $w(t[0], "size").value,
            r = t[1];
          return {
            type: "raisebox",
            mode: n.mode,
            dy: i,
            body: r
          };
        },
        htmlBuilder(e, t) {
          var n = Ix(e.body, t),
            i = dF(e.dy, t);
          return Ex({
            positionType: "shift",
            positionData: -i,
            children: [{
              type: "elem",
              elem: n
            }]
          });
        },
        mathmlBuilder(e, t) {
          var n = new xh("mpadded", [OD(e.body, t)]),
            i = e.dy.number + e.dy.unit;
          return n.setAttribute("voffset", i), n;
        }
      }), jm({
        type: "internal",
        names: ["\\relax"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInArgument: !0
        },
        handler(e) {
          var {
            parser: t
          } = e;
          return {
            type: "internal",
            mode: t.mode
          };
        }
      }), jm({
        type: "rule",
        names: ["\\rule"],
        props: {
          numArgs: 2,
          numOptionalArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["size", "size", "size"]
        },
        handler(e, t, n) {
          var {
              parser: i
            } = e,
            r = n[0],
            s = $w(t[0], "size"),
            o = $w(t[1], "size");
          return {
            type: "rule",
            mode: i.mode,
            shift: r && $w(r, "size").value,
            width: s.value,
            height: o.value
          };
        },
        htmlBuilder(e, t) {
          var n = Vd(["mord", "rule"], [], t),
            i = dF(e.width, t),
            r = dF(e.height, t),
            s = e.shift ? dF(e.shift, t) : 0;
          return n.style.borderRightWidth = Qh(i), n.style.borderTopWidth = Qh(r), n.style.bottom = Qh(s), n.width = i, n.height = r + s, n.depth = -s, n.maxFontSize = r * 1.125 * t.sizeMultiplier, n;
        },
        mathmlBuilder(e, t) {
          var n = dF(e.width, t),
            i = dF(e.height, t),
            r = e.shift ? dF(e.shift, t) : 0,
            s = t.color && t.getColor() || "black",
            o = new xh("mspace");
          o.setAttribute("mathbackground", s), o.setAttribute("width", Qh(n)), o.setAttribute("height", Qh(i));
          var a = new xh("mpadded", [o]);
          return r >= 0 ? a.setAttribute("height", Qh(r)) : (a.setAttribute("height", Qh(r)), a.setAttribute("depth", Qh(-r))), a.setAttribute("voffset", Qh(r)), a;
        }
      }), LRs = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], dWl = (e, t) => {
        var n = t.havingSize(e.size);
        return K$l(e.body, n, t);
      }