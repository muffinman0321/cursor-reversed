m9r = i((r, e) => {
        var a = e.style,
          s = a.fracNum(),
          l = a.fracDen(),
          u;
        u = e.havingStyle(s);
        var p = qu(r.numer, u, e);
        if (r.continued) {
          var m = 8.5 / e.fontMetrics().ptPerEm,
            b = 3.5 / e.fontMetrics().ptPerEm;
          p.height = p.height < m ? m : p.height, p.depth = p.depth < b ? b : p.depth;
        }
        u = e.havingStyle(l);
        var g = qu(r.denom, u, e),
          _,
          k,
          x;
        r.hasBarLine ? (r.barSize ? (k = Ym(r.barSize, e), _ = mq("frac-line", e, k)) : _ = mq("frac-line", e), k = _.height, x = _.height) : (_ = null, k = 0, x = e.fontMetrics().defaultRuleThickness);
        var C, E, A;
        a.size === nc.DISPLAY.size ? (C = e.fontMetrics().num1, k > 0 ? E = 3 * x : E = 7 * x, A = e.fontMetrics().denom1) : (k > 0 ? (C = e.fontMetrics().num2, E = x) : (C = e.fontMetrics().num3, E = 3 * x), A = e.fontMetrics().denom2);
        var $;
        if (_) {
          var R = e.fontMetrics().axisHeight;
          C - p.depth - (R + .5 * k) < E && (C += E - (C - p.depth - (R + .5 * k))), R - .5 * k - (g.height - A) < E && (A += E - (R - .5 * k - (g.height - A)));
          var M = -(R - .5 * k);
          $ = Bu({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: g,
              shift: A
            }, {
              type: "elem",
              elem: _,
              shift: M
            }, {
              type: "elem",
              elem: p,
              shift: -C
            }]
          });
        } else {
          var I = C - p.depth - (g.height - A);
          I < E && (C += .5 * (E - I), A += .5 * (E - I)), $ = Bu({
            positionType: "individualShift",
            children: [{
              type: "elem",
              elem: g,
              shift: A
            }, {
              type: "elem",
              elem: p,
              shift: -C
            }]
          });
        }
        u = e.havingStyle(a), $.height *= u.sizeMultiplier / e.sizeMultiplier, $.depth *= u.sizeMultiplier / e.sizeMultiplier;
        var P;
        a.size === nc.DISPLAY.size ? P = e.fontMetrics().delim1 : a.size === nc.SCRIPTSCRIPT.size ? P = e.havingStyle(nc.SCRIPT).fontMetrics().delim2 : P = e.fontMetrics().delim2;
        var j, L;
        return r.leftDelim == null ? j = mQ(e, ["mopen"]) : j = Sje(r.leftDelim, P, !0, e.havingStyle(a), r.mode, ["mopen"]), r.continued ? L = _i([]) : r.rightDelim == null ? L = mQ(e, ["mclose"]) : L = Sje(r.rightDelim, P, !0, e.havingStyle(a), r.mode, ["mclose"]), _i(["mord"].concat(u.sizingClasses(e)), [j, _i(["mfrac"], [$]), L], e);
      }, "htmlBuilder$4"), f9r = i((r, e) => {
        var a = new Ri("mfrac", [ap(r.numer, e), ap(r.denom, e)]);
        if (!r.hasBarLine) a.setAttribute("linethickness", "0px");else if (r.barSize) {
          var s = Ym(r.barSize, e);
          a.setAttribute("linethickness", Wi(s));
        }
        if (r.leftDelim != null || r.rightDelim != null) {
          var l = [];
          if (r.leftDelim != null) {
            var u = new Ri("mo", [new tg(r.leftDelim.replace("\\", ""))]);
            u.setAttribute("fence", "true"), l.push(u);
          }
          if (l.push(a), r.rightDelim != null) {
            var p = new Ri("mo", [new tg(r.rightDelim.replace("\\", ""))]);
            p.setAttribute("fence", "true"), l.push(p);
          }
          return fje(l);
        }
        return a;
      }, "mathmlBuilder$3"), YBt = i((r, e) => {
        if (!e) return r;
        var a = {
          type: "styling",
          mode: r.mode,
          style: e,
          body: [r]
        };
        return a;
      }, "wrapWithStyle"), ka({
        type: "genfrac",
        names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"],
        props: {
          numArgs: 2,
          allowedInArgument: !0
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0],
            u = e[1],
            p,
            m = null,
            b = null;
          switch (s) {
            case "\\cfrac":
            case "\\dfrac":
            case "\\frac":
            case "\\tfrac":
              p = !0;
              break;
            case "\\\\atopfrac":
              p = !1;
              break;
            case "\\dbinom":
            case "\\binom":
            case "\\tbinom":
              p = !1, m = "(", b = ")";
              break;
            case "\\\\bracefrac":
              p = !1, m = "\\{", b = "\\}";
              break;
            case "\\\\brackfrac":
              p = !1, m = "[", b = "]";
              break;
            default:
              throw new Error("Unrecognized genfrac command");
          }
          var g = s === "\\cfrac",
            _ = null;
          return g || s.startsWith("\\d") ? _ = "display" : s.startsWith("\\t") && (_ = "text"), YBt({
            type: "genfrac",
            mode: a.mode,
            numer: l,
            denom: u,
            continued: g,
            hasBarLine: p,
            leftDelim: m,
            rightDelim: b,
            barSize: null
          }, _);
        }, "handler"),
        htmlBuilder: m9r,
        mathmlBuilder: f9r
      }), ka({
        type: "infix",
        names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"],
        props: {
          numArgs: 0,
          infix: !0
        },
        handler(r) {
          var {
              parser: e,
              funcName: a,
              token: s
            } = r,
            l;
          switch (a) {
            case "\\over":
              l = "\\frac";
              break;
            case "\\choose":
              l = "\\binom";
              break;
            case "\\atop":
              l = "\\\\atopfrac";
              break;
            case "\\brace":
              l = "\\\\bracefrac";
              break;
            case "\\brack":
              l = "\\\\brackfrac";
              break;
            default:
              throw new Error("Unrecognized infix genfrac command");
          }
          return {
            type: "infix",
            mode: e.mode,
            replaceWith: l,
            token: s
          };
        }
      }), JBt = ["display", "text", "script", "scriptscript"], QBt = i(function (e) {
        var a = null;
        return e.length > 0 && (a = e, a = a === "." ? null : a), a;
      }, "delimFromValue"), ka({
        type: "genfrac",
        names: ["\\genfrac"],
        props: {
          numArgs: 6,
          allowedInArgument: !0,
          argTypes: ["math", "math", "size", "text", "math", "math"]
        },
        handler(r, e) {
          var {
              parser: a
            } = r,
            s = e[4],
            l = e[5],
            u = $ge(e[0]),
            p = u.type === "atom" && u.family === "open" ? QBt(u.text) : null,
            m = $ge(e[1]),
            b = m.type === "atom" && m.family === "close" ? QBt(m.text) : null,
            g = jc(e[2], "size"),
            _,
            k = null;
          g.isBlank ? _ = !0 : (k = g.value, _ = k.number > 0);
          var x = null,
            C = e[3];
          if (C.type === "ordgroup") {
            if (C.body.length > 0) {
              var E = jc(C.body[0], "textord");
              x = JBt[Number(E.text)];
            }
          } else C = jc(C, "textord"), x = JBt[Number(C.text)];
          return YBt({
            type: "genfrac",
            mode: a.mode,
            numer: s,
            denom: l,
            continued: !1,
            hasBarLine: _,
            barSize: k,
            leftDelim: p,
            rightDelim: b
          }, x);
        }
      }), ka({
        type: "infix",
        names: ["\\above"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          infix: !0
        },
        handler(r, e) {
          var {
            parser: a,
            funcName: s,
            token: l
          } = r;
          return {
            type: "infix",
            mode: a.mode,
            replaceWith: "\\\\abovefrac",
            size: jc(e[0], "size").value,
            token: l
          };
        }
      }), ka({
        type: "genfrac",
        names: ["\\\\abovefrac"],
        props: {
          numArgs: 3,
          argTypes: ["math", "size", "math"]
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0],
            u = jc(e[1], "infix").size;
          if (!u) throw new Error("\\\\abovefrac expected size, but got " + String(u));
          var p = e[2],
            m = u.number > 0;
          return {
            type: "genfrac",
            mode: a.mode,
            numer: l,
            denom: p,
            continued: !1,
            hasBarLine: m,
            barSize: u,
            leftDelim: null,
            rightDelim: null
          };
        }, "handler")
      }), eqt = i((r, e) => {
        var a = e.style,
          s,
          l;
        r.type === "supsub" ? (s = r.sup ? qu(r.sup, e.havingStyle(a.sup()), e) : qu(r.sub, e.havingStyle(a.sub()), e), l = jc(r.base, "horizBrace")) : l = jc(r, "horizBrace");
        var u = qu(l.base, e.havingBaseStyle(nc.DISPLAY)),
          p = Nge(l, e),
          m;
        if (l.isOver ? (m = Bu({
          positionType: "firstBaseline",
          children: [{
            type: "elem",
            elem: u
          }, {
            type: "kern",
            size: .1
          }, {
            type: "elem",
            elem: p
          }]
        }), m.children[0].children[0].children[1].classes.push("svg-align")) : (m = Bu({
          positionType: "bottom",
          positionData: u.depth + .1 + p.height,
          children: [{
            type: "elem",
            elem: p
          }, {
            type: "kern",
            size: .1
          }, {
            type: "elem",
            elem: u
          }]
        }), m.children[0].children[0].children[0].classes.push("svg-align")), s) {
          var b = _i(["minner", l.isOver ? "mover" : "munder"], [m], e);
          l.isOver ? m = Bu({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: b
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: s
            }]
          }) : m = Bu({
            positionType: "bottom",
            positionData: b.depth + .2 + s.height + s.depth,
            children: [{
              type: "elem",
              elem: s
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: b
            }]
          });
        }
        return _i(["minner", l.isOver ? "mover" : "munder"], [m], e);
      }, "htmlBuilder$3"), h9r = i((r, e) => {
        var a = Ige(r.label);
        return new Ri(r.isOver ? "mover" : "munder", [ap(r.base, e), a]);
      }, "mathmlBuilder$2"), ka({
        type: "horizBrace",
        names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"],
        props: {
          numArgs: 1
        },
        handler(r, e) {
          var {
            parser: a,
            funcName: s
          } = r;
          return {
            type: "horizBrace",
            mode: a.mode,
            label: s,
            isOver: s.includes("\\over"),
            base: e[0]
          };
        },
        htmlBuilder: eqt,
        mathmlBuilder: h9r
      }), ka({
        type: "href",
        names: ["\\href"],
        props: {
          numArgs: 2,
          argTypes: ["url", "original"],
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              parser: a
            } = r,
            s = e[1],
            l = jc(e[0], "url").url;
          return a.settings.isTrusted({
            command: "\\href",
            url: l
          }) ? {
            type: "href",
            mode: a.mode,
            href: l,
            body: eg(s)
          } : a.formatUnsupportedCmd("\\href");
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = Dg(r.body, e, !1);
          return P7r(r.href, [], a, e);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = y$(r.body, e);
          return a instanceof Ri || (a = new Ri("mrow", [a])), a.setAttribute("href", r.href), a;
        }, "mathmlBuilder")
      }), ka({
        type: "href",
        names: ["\\url"],
        props: {
          numArgs: 1,
          argTypes: ["url"],
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              parser: a
            } = r,
            s = jc(e[0], "url").url;
          if (!a.settings.isTrusted({
            command: "\\url",
            url: s
          })) return a.formatUnsupportedCmd("\\url");
          for (var l = [], u = 0; u < s.length; u++) {
            var p = s[u];
            p === "~" && (p = "\\textasciitilde"), l.push({
              type: "textord",
              mode: "text",
              text: p
            });
          }
          var m = {
            type: "text",
            mode: a.mode,
            font: "\\texttt",
            body: l
          };
          return {
            type: "href",
            mode: a.mode,
            href: s,
            body: eg(m)
          };
        }, "handler")
      }), ka({
        type: "hbox",
        names: ["\\hbox"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInText: !0,
          primitive: !0
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "hbox",
            mode: a.mode,
            body: eg(e[0])
          };
        },
        htmlBuilder(r, e) {
          var a = Dg(r.body, e, !1);
          return a8(a);
        },
        mathmlBuilder(r, e) {
          return new Ri("mrow", cv(r.body, e));
        }
      }), ka({
        type: "html",
        names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"],
        props: {
          numArgs: 2,
          argTypes: ["raw", "original"],
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s,
              token: l
            } = r,
            u = jc(e[0], "raw").string,
            p = e[1];
          a.settings.strict && a.settings.reportNonstrict("htmlExtension", "HTML extension is disabled on strict mode");
          var m,
            b = {};
          switch (s) {
            case "\\htmlClass":
              b.class = u, m = {
                command: "\\htmlClass",
                class: u
              };
              break;
            case "\\htmlId":
              b.id = u, m = {
                command: "\\htmlId",
                id: u
              };
              break;
            case "\\htmlStyle":
              b.style = u, m = {
                command: "\\htmlStyle",
                style: u
              };
              break;
            case "\\htmlData":
              {
                for (var g = u.split(","), _ = 0; _ < g.length; _++) {
                  var k = g[_],
                    x = k.indexOf("=");
                  if (x < 0) throw new Fi("\\htmlData key/value '" + k + "' missing equals sign");
                  var C = k.slice(0, x),
                    E = k.slice(x + 1);
                  b["data-" + C.trim()] = E;
                }
                m = {
                  command: "\\htmlData",
                  attributes: b
                };
                break;
              }
            default:
              throw new Error("Unrecognized html command");
          }
          return a.settings.isTrusted(m) ? {
            type: "html",
            mode: a.mode,
            attributes: b,
            body: eg(p)
          } : a.formatUnsupportedCmd(s);
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = Dg(r.body, e, !1),
            s = ["enclosing"];
          r.attributes.class && s.push(...r.attributes.class.trim().split(/\s+/));
          var l = _i(s, a, e);
          for (var u in r.attributes) u !== "class" && r.attributes.hasOwnProperty(u) && l.setAttribute(u, r.attributes[u]);
          return l;
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => y$(r.body, e), "mathmlBuilder")
      }), ka({
        type: "htmlmathml",
        names: ["\\html@mathml"],
        props: {
          numArgs: 2,
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
            parser: a
          } = r;
          return {
            type: "htmlmathml",
            mode: a.mode,
            html: eg(e[0]),
            mathml: eg(e[1])
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = Dg(r.html, e, !1);
          return a8(a);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => y$(r.mathml, e), "mathmlBuilder")
      }), Aje = i(function (e) {
        if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e)) return {
          number: +e,
          unit: "bp"
        };
        var a = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
        if (!a) throw new Fi("Invalid size: '" + e + "' in \\includegraphics");
        var s = {
          number: +(a[1] + a[2]),
          unit: a[3]
        };
        if (!Wzt(s)) throw new Fi("Invalid unit: '" + s.unit + "' in \\includegraphics.");
        return s;
      }, "sizeData"), ka({
        type: "includegraphics",
        names: ["\\includegraphics"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          argTypes: ["raw", "url"],
          allowedInText: !1
        },
        handler: i((r, e, a) => {
          var {
              parser: s
            } = r,
            l = {
              number: 0,
              unit: "em"
            },
            u = {
              number: .9,
              unit: "em"
            },
            p = {
              number: 0,
              unit: "em"
            },
            m = "";
          if (a[0]) for (var b = jc(a[0], "raw").string, g = b.split(","), _ = 0; _ < g.length; _++) {
            var k = g[_].split("=");
            if (k.length === 2) {
              var x = k[1].trim();
              switch (k[0].trim()) {
                case "alt":
                  m = x;
                  break;
                case "width":
                  l = Aje(x);
                  break;
                case "height":
                  u = Aje(x);
                  break;
                case "totalheight":
                  p = Aje(x);
                  break;
                default:
                  throw new Fi("Invalid key: '" + k[0] + "' in \\includegraphics.");
              }
            }
          }
          var C = jc(e[0], "url").url;
          return m === "" && (m = C, m = m.replace(/^.*[\\/]/, ""), m = m.substring(0, m.lastIndexOf("."))), s.settings.isTrusted({
            command: "\\includegraphics",
            url: C
          }) ? {
            type: "includegraphics",
            mode: s.mode,
            alt: m,
            width: l,
            height: u,
            totalheight: p,
            src: C
          } : s.formatUnsupportedCmd("\\includegraphics");
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = Ym(r.height, e),
            s = 0;
          r.totalheight.number > 0 && (s = Ym(r.totalheight, e) - a);
          var l = 0;
          r.width.number > 0 && (l = Ym(r.width, e));
          var u = {
            height: Wi(a + s)
          };
          l > 0 && (u.width = Wi(l)), s > 0 && (u.verticalAlign = Wi(-s));
          var p = new E7r(r.src, r.alt, u);
          return p.height = a, p.depth = s, p;
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = new Ri("mglyph", []);
          a.setAttribute("alt", r.alt);
          var s = Ym(r.height, e),
            l = 0;
          if (r.totalheight.number > 0 && (l = Ym(r.totalheight, e) - s, a.setAttribute("valign", Wi(-l))), a.setAttribute("height", Wi(s + l)), r.width.number > 0) {
            var u = Ym(r.width, e);
            a.setAttribute("width", Wi(u));
          }
          return a.setAttribute("src", r.src), a;
        }, "mathmlBuilder")
      }), ka({
        type: "kern",
        names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          primitive: !0,
          allowedInText: !0
        },
        handler(r, e) {
          var {
              parser: a,
              funcName: s
            } = r,
            l = jc(e[0], "size");
          if (a.settings.strict) {
            var u = s[1] === "m",
              p = l.value.unit === "mu";
            u ? (p || a.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + s + " supports only mu units, " + ("not " + l.value.unit + " units")), a.mode !== "math" && a.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + s + " works only in math mode")) : p && a.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + s + " doesn't support mu units");
          }
          return {
            type: "kern",
            mode: a.mode,
            dimension: l.value
          };
        },
        htmlBuilder(r, e) {
          return uBt(r.dimension, e);
        },
        mathmlBuilder(r, e) {
          var a = Ym(r.dimension, e);
          return new yBt(a);
        }
      }), ka({
        type: "lap",
        names: ["\\mathllap", "\\mathrlap", "\\mathclap"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0];
          return {
            type: "lap",
            mode: a.mode,
            alignment: s.slice(5),
            body: l
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a;
          r.alignment === "clap" ? (a = _i([], [qu(r.body, e)]), a = _i(["inner"], [a], e)) : a = _i(["inner"], [qu(r.body, e)]);
          var s = _i(["fix"], []),
            l = _i([r.alignment], [a, s], e),
            u = _i(["strut"]);
          return u.style.height = Wi(l.height + l.depth), l.depth && (u.style.verticalAlign = Wi(-l.depth)), l.children.unshift(u), l = _i(["thinbox"], [l], e), _i(["mord", "vbox"], [l], e);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = new Ri("mpadded", [ap(r.body, e)]);
          if (r.alignment !== "rlap") {
            var s = r.alignment === "llap" ? "-1" : "-0.5";
            a.setAttribute("lspace", s + "width");
          }
          return a.setAttribute("width", "0px"), a;
        }, "mathmlBuilder")
      }), ka({
        type: "styling",
        names: ["\\(", "$"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(r, e) {
          var {
              funcName: a,
              parser: s
            } = r,
            l = s.mode;
          s.switchMode("math");
          var u = a === "\\(" ? "\\)" : "$",
            p = s.parseExpression(!1, u);
          return s.expect(u), s.switchMode(l), {
            type: "styling",
            mode: s.mode,
            style: "text",
            body: p
          };
        }
      }), ka({
        type: "text",
        names: ["\\)", "\\]"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(r, e) {
          throw new Fi("Mismatched " + r.funcName);
        }
      }), tqt = i((r, e) => {
        switch (e.style.size) {
          case nc.DISPLAY.size:
            return r.display;
          case nc.TEXT.size:
            return r.text;
          case nc.SCRIPT.size:
            return r.script;
          case nc.SCRIPTSCRIPT.size:
            return r.scriptscript;
          default:
            return r.text;
        }
      }, "chooseMathStyle"), ka({
        type: "mathchoice",
        names: ["\\mathchoice"],
        props: {
          numArgs: 4,
          primitive: !0
        },
        handler: i((r, e) => {
          var {
            parser: a
          } = r;
          return {
            type: "mathchoice",
            mode: a.mode,
            display: eg(e[0]),
            text: eg(e[1]),
            script: eg(e[2]),
            scriptscript: eg(e[3])
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = tqt(r, e),
            s = Dg(a, e, !1);
          return a8(s);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = tqt(r, e);
          return y$(a, e);
        }, "mathmlBuilder")
      }), nqt = i((r, e, a, s, l, u, p) => {
        r = _i([], [r]);
        var m = a && t8(a),
          b,
          g;
        if (e) {
          var _ = qu(e, s.havingStyle(l.sup()), s);
          g = {
            elem: _,
            kern: Math.max(s.fontMetrics().bigOpSpacing1, s.fontMetrics().bigOpSpacing3 - _.depth)
          };
        }
        if (a) {
          var k = qu(a, s.havingStyle(l.sub()), s);
          b = {
            elem: k,
            kern: Math.max(s.fontMetrics().bigOpSpacing2, s.fontMetrics().bigOpSpacing4 - k.height)
          };
        }
        var x;
        if (g && b) {
          var C = s.fontMetrics().bigOpSpacing5 + b.elem.height + b.elem.depth + b.kern + r.depth + p;
          x = Bu({
            positionType: "bottom",
            positionData: C,
            children: [{
              type: "kern",
              size: s.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: b.elem,
              marginLeft: Wi(-u)
            }, {
              type: "kern",
              size: b.kern
            }, {
              type: "elem",
              elem: r
            }, {
              type: "kern",
              size: g.kern
            }, {
              type: "elem",
              elem: g.elem,
              marginLeft: Wi(u)
            }, {
              type: "kern",
              size: s.fontMetrics().bigOpSpacing5
            }]
          });
        } else if (b) {
          var E = r.height - p;
          x = Bu({
            positionType: "top",
            positionData: E,
            children: [{
              type: "kern",
              size: s.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: b.elem,
              marginLeft: Wi(-u)
            }, {
              type: "kern",
              size: b.kern
            }, {
              type: "elem",
              elem: r
            }]
          });
        } else if (g) {
          var A = r.depth + p;
          x = Bu({
            positionType: "bottom",
            positionData: A,
            children: [{
              type: "elem",
              elem: r
            }, {
              type: "kern",
              size: g.kern
            }, {
              type: "elem",
              elem: g.elem,
              marginLeft: Wi(u)
            }, {
              type: "kern",
              size: s.fontMetrics().bigOpSpacing5
            }]
          });
        } else return r;
        var $ = [x];
        if (b && u !== 0 && !m) {
          var I = _i(["mspace"], [], s);
          I.style.marginRight = Wi(u), $.unshift(I);
        }
        return _i(["mop", "op-limits"], $, s);
      }, "assembleSupSub"), rqt = new Set(["\\smallint"]), hq = i((r, e) => {
        var a,
          s,
          l = !1,
          u;
        r.type === "supsub" ? (a = r.sup, s = r.sub, u = jc(r.base, "op"), l = !0) : u = jc(r, "op");
        var p = e.style,
          m = !1;
        p.size === nc.DISPLAY.size && u.symbol && !rqt.has(u.name) && (m = !0);
        var b;
        if (u.symbol) {
          var g = m ? "Size2-Regular" : "Size1-Regular",
            _ = "";
          if ((u.name === "\\oiint" || u.name === "\\oiiint") && (_ = u.name.slice(1), u.name = _ === "oiint" ? "\\iint" : "\\iiint"), b = Zy(u.name, g, "math", e, ["mop", "op-symbol", m ? "large-op" : "small-op"]), _.length > 0) {
            var k = b.italic,
              x = pBt(_ + "Size" + (m ? "2" : "1"), e);
            b = Bu({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: b,
                shift: 0
              }, {
                type: "elem",
                elem: x,
                shift: m ? .08 : 0
              }]
            }), u.name = "\\" + _, b.classes.unshift("mop"), b.italic = k;
          }
        } else if (u.body) {
          var C = Dg(u.body, e, !0);
          C.length === 1 && C[0] instanceof ov ? (b = C[0], b.classes[0] = "mop") : b = _i(["mop"], C, e);
        } else {
          for (var E = [], A = 1; A < u.name.length; A++) E.push(cje(u.name[A], u.mode, e));
          b = _i(["mop"], E, e);
        }
        var $ = 0,
          I = 0;
        return (b instanceof ov || u.name === "\\oiint" || u.name === "\\oiiint") && !u.suppressBaseShift && ($ = (b.height - b.depth) / 2 - e.fontMetrics().axisHeight, I = b.italic || 0), l ? nqt(b, a, s, e, p, I, $) : ($ && (b.style.position = "relative", b.style.top = Wi($)), b);
      }, "htmlBuilder$2"), gQ = i((r, e) => {
        var a;
        if (r.symbol) a = new Ri("mo", [y3(r.name, r.mode)]), rqt.has(r.name) && a.setAttribute("largeop", "false");else if (r.body) a = new Ri("mo", cv(r.body, e));else {
          a = new Ri("mi", [new tg(r.name.slice(1))]);
          var s = new Ri("mo", [y3("\u2061", "text")]);
          r.parentIsSupSub ? a = new Ri("mrow", [a, s]) : a = Mzt([a, s]);
        }
        return a;
      }, "mathmlBuilder$1"), g9r = {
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
      }, ka({
        type: "op",
        names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "\u220F", "\u2210", "\u2211", "\u22C0", "\u22C1", "\u22C2", "\u22C3", "\u2A00", "\u2A01", "\u2A02", "\u2A04", "\u2A06"],
        props: {
          numArgs: 0
        },
        handler: i((r, e) => {
          var {
              parser: a,
              funcName: s
            } = r,
            l = s;
          return l.length === 1 && (l = g9r[l]), {
            type: "op",
            mode: a.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !0,
            name: l
          };
        }, "handler"),
        htmlBuilder: hq,
        mathmlBuilder: gQ
      }), ka({
        type: "op",
        names: ["\\mathop"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: i((r, e) => {
          var {
              parser: a
            } = r,
            s = e[0];
          return {
            type: "op",
            mode: a.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            body: eg(s)
          };
        }, "handler"),
        htmlBuilder: hq,
        mathmlBuilder: gQ
      }), b9r = {
        "\u222B": "\\int",
        "\u222C": "\\iint",
        "\u222D": "\\iiint",
        "\u222E": "\\oint",
        "\u222F": "\\oiint",
        "\u2230": "\\oiiint"
      }, ka({
        type: "op",
        names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"],
        props: {
          numArgs: 0
        },
        handler(r) {
          var {
            parser: e,
            funcName: a
          } = r;
          return {
            type: "op",
            mode: e.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            name: a
          };
        },
        htmlBuilder: hq,
        mathmlBuilder: gQ
      }), ka({
        type: "op",
        names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"],
        props: {
          numArgs: 0
        },
        handler(r) {
          var {
            parser: e,
            funcName: a
          } = r;
          return {
            type: "op",
            mode: e.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !1,
            name: a
          };
        },
        htmlBuilder: hq,
        mathmlBuilder: gQ
      }), ka({
        type: "op",
        names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "\u222B", "\u222C", "\u222D", "\u222E", "\u222F", "\u2230"],
        props: {
          numArgs: 0,
          allowedInArgument: !0
        },
        handler(r) {
          var {
              parser: e,
              funcName: a
            } = r,
            s = a;
          return s.length === 1 && (s = b9r[s]), {
            type: "op",
            mode: e.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !0,
            name: s
          };
        },
        htmlBuilder: hq,
        mathmlBuilder: gQ
      }), iqt = i((r, e) => {
        var a,
          s,
          l = !1,
          u;
        r.type === "supsub" ? (a = r.sup, s = r.sub, u = jc(r.base, "operatorname"), l = !0) : u = jc(r, "operatorname");
        var p;
        if (u.body.length > 0) {
          for (var m = u.body.map(k => {
              var x = "text" in k ? k.text : void 0;
              return typeof x == "string" ? {
                type: "textord",
                mode: k.mode,
                text: x
              } : k;
            }), b = Dg(m, e.withFont("mathrm"), !0), g = 0; g < b.length; g++) {
            var _ = b[g];
            _ instanceof ov && (_.text = _.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
          }
          p = _i(["mop"], b, e);
        } else p = _i(["mop"], [], e);
        return l ? nqt(p, a, s, e, e.style, 0, 0) : p;
      }, "htmlBuilder$1"), y9r = i((r, e) => {
        for (var a = cv(r.body, e.withFont("mathrm")), s = !0, l = 0; l < a.length; l++) {
          var u = a[l];
          if (!(u instanceof yBt)) if (u instanceof Ri) switch (u.type) {
            case "mi":
            case "mn":
            case "mspace":
            case "mtext":
              break;
            case "mo":
              {
                var p = u.children[0];
                u.children.length === 1 && p instanceof tg ? p.text = p.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : s = !1;
                break;
              }
            default:
              s = !1;
          } else s = !1;
        }
        if (s) {
          var m = a.map(_ => _.toText()).join("");
          a = [new tg(m)];
        }
        var b = new Ri("mi", a);
        b.setAttribute("mathvariant", "normal");
        var g = new Ri("mo", [y3("\u2061", "text")]);
        return r.parentIsSupSub ? new Ri("mrow", [b, g]) : Mzt([b, g]);
      }, "mathmlBuilder"), ka({
        type: "operatorname",
        names: ["\\operatorname@", "\\operatornamewithlimits"],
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
            type: "operatorname",
            mode: a.mode,
            body: eg(l),
            alwaysHandleSupSub: s === "\\operatornamewithlimits",
            limits: !1,
            parentIsSupSub: !1
          };
        }, "handler"),
        htmlBuilder: iqt,
        mathmlBuilder: y9r
      }), gt("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@"), PP({
        type: "ordgroup",
        htmlBuilder(r, e) {
          return r.semisimple ? a8(Dg(r.body, e, !1)) : _i(["mord"], Dg(r.body, e, !0), e);
        },
        mathmlBuilder(r, e) {
          return y$(r.body, e, !0);
        }
      })