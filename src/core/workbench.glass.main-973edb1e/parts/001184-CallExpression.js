sv({
        type: "infix",
        names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"],
        props: {
          numArgs: 0,
          infix: !0
        },
        handler(t) {
          var {
              parser: e,
              funcName: n,
              token: i
            } = t,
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
            mode: e.mode,
            replaceWith: r,
            token: i
          };
        }
      }), xya = ["display", "text", "script", "scriptscript"], Aya = function (e) {
        var n = null;
        return e.length > 0 && (n = e, n = n === "." ? null : n), n;
      }, sv({
        type: "genfrac",
        names: ["\\genfrac"],
        props: {
          numArgs: 6,
          allowedInArgument: !0,
          argTypes: ["math", "math", "size", "text", "math", "math"]
        },
        handler(t, e) {
          var {
              parser: n
            } = t,
            i = e[4],
            r = e[5],
            s = Hfi(e[0]),
            o = s.type === "atom" && s.family === "open" ? Aya(s.text) : null,
            a = Hfi(e[1]),
            l = a.type === "atom" && a.family === "close" ? Aya(a.text) : null,
            c = jT(e[2], "size"),
            u,
            d = null;
          c.isBlank ? u = !0 : (d = c.value, u = d.number > 0);
          var h = null,
            p = e[3];
          if (p.type === "ordgroup") {
            if (p.body.length > 0) {
              var f = jT(p.body[0], "textord");
              h = xya[Number(f.text)];
            }
          } else p = jT(p, "textord"), h = xya[Number(p.text)];
          return Iya({
            type: "genfrac",
            mode: n.mode,
            numer: i,
            denom: r,
            continued: !1,
            hasBarLine: u,
            barSize: d,
            leftDelim: o,
            rightDelim: l
          }, h);
        }
      }), sv({
        type: "infix",
        names: ["\\above"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          infix: !0
        },
        handler(t, e) {
          var {
            parser: n,
            funcName: i,
            token: r
          } = t;
          return {
            type: "infix",
            mode: n.mode,
            replaceWith: "\\\\abovefrac",
            size: jT(e[0], "size").value,
            token: r
          };
        }
      }), sv({
        type: "genfrac",
        names: ["\\\\abovefrac"],
        props: {
          numArgs: 3,
          argTypes: ["math", "size", "math"]
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0],
            s = jT(e[1], "infix").size;
          if (!s) throw new Error("\\\\abovefrac expected size, but got " + String(s));
          var o = e[2],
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
      }), Rya = (t, e) => {
        var n = e.style,
          i,
          r;
        t.type === "supsub" ? (i = t.sup ? bM(t.sup, e.havingStyle(n.sup()), e) : bM(t.sub, e.havingStyle(n.sub()), e), r = jT(t.base, "horizBrace")) : r = jT(t, "horizBrace");
        var s = bM(r.base, e.havingBaseStyle(J0.DISPLAY)),
          o = Gfi(r, e),
          a;
        if (r.isOver ? (a = _M({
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
        }), a.children[0].children[0].children[1].classes.push("svg-align")) : (a = _M({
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
          var l = Ap(["minner", r.isOver ? "mover" : "munder"], [a], e);
          r.isOver ? a = _M({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: l
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: i
            }]
          }) : a = _M({
            positionType: "bottom",
            positionData: l.depth + .2 + i.height + i.depth,
            children: [{
              type: "elem",
              elem: i
            }, {
              type: "kern",
              size: .2
            }, {
              type: "elem",
              elem: l
            }]
          });
        }
        return Ap(["minner", r.isOver ? "mover" : "munder"], [a], e);
      }, Tzh = (t, e) => {
        var n = Wfi(t.label);
        return new pm(t.isOver ? "mover" : "munder", [bO(t.base, e), n]);
      }, sv({
        type: "horizBrace",
        names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          var {
            parser: n,
            funcName: i
          } = t;
          return {
            type: "horizBrace",
            mode: n.mode,
            label: i,
            isOver: i.includes("\\over"),
            base: e[0]
          };
        },
        htmlBuilder: Rya,
        mathmlBuilder: Tzh
      }), sv({
        type: "href",
        names: ["\\href"],
        props: {
          numArgs: 2,
          argTypes: ["url", "original"],
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              parser: n
            } = t,
            i = e[1],
            r = jT(e[0], "url").url;
          return n.settings.isTrusted({
            command: "\\href",
            url: r
          }) ? {
            type: "href",
            mode: n.mode,
            href: r,
            body: KW(i)
          } : n.formatUnsupportedCmd("\\href");
        },
        htmlBuilder: (t, e) => {
          var n = qz(t.body, e, !1);
          return Gqh(t.href, [], n, e);
        },
        mathmlBuilder: (t, e) => {
          var n = Srt(t.body, e);
          return n instanceof pm || (n = new pm("mrow", [n])), n.setAttribute("href", t.href), n;
        }
      }), sv({
        type: "href",
        names: ["\\url"],
        props: {
          numArgs: 1,
          argTypes: ["url"],
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              parser: n
            } = t,
            i = jT(e[0], "url").url;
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
            body: KW(a)
          };
        }
      }), sv({
        type: "hbox",
        names: ["\\hbox"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInText: !0,
          primitive: !0
        },
        handler(t, e) {
          var {
            parser: n
          } = t;
          return {
            type: "hbox",
            mode: n.mode,
            body: KW(e[0])
          };
        },
        htmlBuilder(t, e) {
          var n = qz(t.body, e, !1);
          return jWe(n);
        },
        mathmlBuilder(t, e) {
          return new pm("mrow", b_e(t.body, e));
        }
      }), sv({
        type: "html",
        names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"],
        props: {
          numArgs: 2,
          argTypes: ["raw", "original"],
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i,
              token: r
            } = t,
            s = jT(e[0], "raw").string,
            o = e[1];
          n.settings.strict && n.settings.reportNonstrict("htmlExtension", "HTML extension is disabled on strict mode");
          var a,
            l = {};
          switch (i) {
            case "\\htmlClass":
              l.class = s, a = {
                command: "\\htmlClass",
                class: s
              };
              break;
            case "\\htmlId":
              l.id = s, a = {
                command: "\\htmlId",
                id: s
              };
              break;
            case "\\htmlStyle":
              l.style = s, a = {
                command: "\\htmlStyle",
                style: s
              };
              break;
            case "\\htmlData":
              {
                for (var c = s.split(","), u = 0; u < c.length; u++) {
                  var d = c[u],
                    h = d.indexOf("=");
                  if (h < 0) throw new Lm("\\htmlData key/value '" + d + "' missing equals sign");
                  var p = d.slice(0, h),
                    f = d.slice(h + 1);
                  l["data-" + p.trim()] = f;
                }
                a = {
                  command: "\\htmlData",
                  attributes: l
                };
                break;
              }
            default:
              throw new Error("Unrecognized html command");
          }
          return n.settings.isTrusted(a) ? {
            type: "html",
            mode: n.mode,
            attributes: l,
            body: KW(o)
          } : n.formatUnsupportedCmd(i);
        },
        htmlBuilder: (t, e) => {
          var n = qz(t.body, e, !1),
            i = ["enclosing"];
          t.attributes.class && i.push(...t.attributes.class.trim().split(/\s+/));
          var r = Ap(i, n, e);
          for (var s in t.attributes) s !== "class" && t.attributes.hasOwnProperty(s) && r.setAttribute(s, t.attributes[s]);
          return r;
        },
        mathmlBuilder: (t, e) => Srt(t.body, e)
      }), sv({
        type: "htmlmathml",
        names: ["\\html@mathml"],
        props: {
          numArgs: 2,
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
            parser: n
          } = t;
          return {
            type: "htmlmathml",
            mode: n.mode,
            html: KW(e[0]),
            mathml: KW(e[1])
          };
        },
        htmlBuilder: (t, e) => {
          var n = qz(t.html, e, !1);
          return jWe(n);
        },
        mathmlBuilder: (t, e) => Srt(t.mathml, e)
      }), G4r = function (e) {
        if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e)) return {
          number: +e,
          unit: "bp"
        };
        var n = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
        if (!n) throw new Lm("Invalid size: '" + e + "' in \\includegraphics");
        var i = {
          number: +(n[1] + n[2]),
          unit: n[3]
        };
        if (!Nba(i)) throw new Lm("Invalid unit: '" + i.unit + "' in \\includegraphics.");
        return i;
      }, sv({
        type: "includegraphics",
        names: ["\\includegraphics"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          argTypes: ["raw", "url"],
          allowedInText: !1
        },
        handler: (t, e, n) => {
          var {
              parser: i
            } = t,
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
          if (n[0]) for (var l = jT(n[0], "raw").string, c = l.split(","), u = 0; u < c.length; u++) {
            var d = c[u].split("=");
            if (d.length === 2) {
              var h = d[1].trim();
              switch (d[0].trim()) {
                case "alt":
                  a = h;
                  break;
                case "width":
                  r = G4r(h);
                  break;
                case "height":
                  s = G4r(h);
                  break;
                case "totalheight":
                  o = G4r(h);
                  break;
                default:
                  throw new Lm("Invalid key: '" + d[0] + "' in \\includegraphics.");
              }
            }
          }
          var p = jT(e[0], "url").url;
          return a === "" && (a = p, a = a.replace(/^.*[\\/]/, ""), a = a.substring(0, a.lastIndexOf("."))), i.settings.isTrusted({
            command: "\\includegraphics",
            url: p
          }) ? {
            type: "includegraphics",
            mode: i.mode,
            alt: a,
            width: r,
            height: s,
            totalheight: o,
            src: p
          } : i.formatUnsupportedCmd("\\includegraphics");
        },
        htmlBuilder: (t, e) => {
          var n = bB(t.height, e),
            i = 0;
          t.totalheight.number > 0 && (i = bB(t.totalheight, e) - n);
          var r = 0;
          t.width.number > 0 && (r = bB(t.width, e));
          var s = {
            height: Jm(n + i)
          };
          r > 0 && (s.width = Jm(r)), i > 0 && (s.verticalAlign = Jm(-i));
          var o = new Oqh(t.src, t.alt, s);
          return o.height = n, o.depth = i, o;
        },
        mathmlBuilder: (t, e) => {
          var n = new pm("mglyph", []);
          n.setAttribute("alt", t.alt);
          var i = bB(t.height, e),
            r = 0;
          if (t.totalheight.number > 0 && (r = bB(t.totalheight, e) - i, n.setAttribute("valign", Jm(-r))), n.setAttribute("height", Jm(i + r)), t.width.number > 0) {
            var s = bB(t.width, e);
            n.setAttribute("width", Jm(s));
          }
          return n.setAttribute("src", t.src), n;
        }
      }), sv({
        type: "kern",
        names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          primitive: !0,
          allowedInText: !0
        },
        handler(t, e) {
          var {
              parser: n,
              funcName: i
            } = t,
            r = jT(e[0], "size");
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
        htmlBuilder(t, e) {
          return zba(t.dimension, e);
        },
        mathmlBuilder(t, e) {
          var n = bB(t.dimension, e);
          return new Qba(n);
        }
      }), sv({
        type: "lap",
        names: ["\\mathllap", "\\mathrlap", "\\mathclap"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i
            } = t,
            r = e[0];
          return {
            type: "lap",
            mode: n.mode,
            alignment: i.slice(5),
            body: r
          };
        },
        htmlBuilder: (t, e) => {
          var n;
          t.alignment === "clap" ? (n = Ap([], [bM(t.body, e)]), n = Ap(["inner"], [n], e)) : n = Ap(["inner"], [bM(t.body, e)]);
          var i = Ap(["fix"], []),
            r = Ap([t.alignment], [n, i], e),
            s = Ap(["strut"]);
          return s.style.height = Jm(r.height + r.depth), r.depth && (s.style.verticalAlign = Jm(-r.depth)), r.children.unshift(s), r = Ap(["thinbox"], [r], e), Ap(["mord", "vbox"], [r], e);
        },
        mathmlBuilder: (t, e) => {
          var n = new pm("mpadded", [bO(t.body, e)]);
          if (t.alignment !== "rlap") {
            var i = t.alignment === "llap" ? "-1" : "-0.5";
            n.setAttribute("lspace", i + "width");
          }
          return n.setAttribute("width", "0px"), n;
        }
      }), sv({
        type: "styling",
        names: ["\\(", "$"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(t, e) {
          var {
              funcName: n,
              parser: i
            } = t,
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
      }), sv({
        type: "text",
        names: ["\\)", "\\]"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(t, e) {
          throw new Lm("Mismatched " + t.funcName);
        }
      }), Pya = (t, e) => {
        switch (e.style.size) {
          case J0.DISPLAY.size:
            return t.display;
          case J0.TEXT.size:
            return t.text;
          case J0.SCRIPT.size:
            return t.script;
          case J0.SCRIPTSCRIPT.size:
            return t.scriptscript;
          default:
            return t.text;
        }
      }, sv({
        type: "mathchoice",
        names: ["\\mathchoice"],
        props: {
          numArgs: 4,
          primitive: !0
        },
        handler: (t, e) => {
          var {
            parser: n
          } = t;
          return {
            type: "mathchoice",
            mode: n.mode,
            display: KW(e[0]),
            text: KW(e[1]),
            script: KW(e[2]),
            scriptscript: KW(e[3])
          };
        },
        htmlBuilder: (t, e) => {
          var n = Pya(t, e),
            i = qz(n, e, !1);
          return jWe(i);
        },
        mathmlBuilder: (t, e) => {
          var n = Pya(t, e);
          return Srt(n, e);
        }
      }), Mya = (t, e, n, i, r, s, o) => {
        t = Ap([], [t]);
        var a = n && OWe(n),
          l,
          c;
        if (e) {
          var u = bM(e, i.havingStyle(r.sup()), i);
          c = {
            elem: u,
            kern: Math.max(i.fontMetrics().bigOpSpacing1, i.fontMetrics().bigOpSpacing3 - u.depth)
          };
        }
        if (n) {
          var d = bM(n, i.havingStyle(r.sub()), i);
          l = {
            elem: d,
            kern: Math.max(i.fontMetrics().bigOpSpacing2, i.fontMetrics().bigOpSpacing4 - d.height)
          };
        }
        var h;
        if (c && l) {
          var p = i.fontMetrics().bigOpSpacing5 + l.elem.height + l.elem.depth + l.kern + t.depth + o;
          h = _M({
            positionType: "bottom",
            positionData: p,
            children: [{
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: l.elem,
              marginLeft: Jm(-s)
            }, {
              type: "kern",
              size: l.kern
            }, {
              type: "elem",
              elem: t
            }, {
              type: "kern",
              size: c.kern
            }, {
              type: "elem",
              elem: c.elem,
              marginLeft: Jm(s)
            }, {
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }]
          });
        } else if (l) {
          var f = t.height - o;
          h = _M({
            positionType: "top",
            positionData: f,
            children: [{
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }, {
              type: "elem",
              elem: l.elem,
              marginLeft: Jm(-s)
            }, {
              type: "kern",
              size: l.kern
            }, {
              type: "elem",
              elem: t
            }]
          });
        } else if (c) {
          var g = t.depth + o;
          h = _M({
            positionType: "bottom",
            positionData: g,
            children: [{
              type: "elem",
              elem: t
            }, {
              type: "kern",
              size: c.kern
            }, {
              type: "elem",
              elem: c.elem,
              marginLeft: Jm(s)
            }, {
              type: "kern",
              size: i.fontMetrics().bigOpSpacing5
            }]
          });
        } else return t;
        var _ = [h];
        if (l && s !== 0 && !a) {
          var b = Ap(["mspace"], [], i);
          b.style.marginRight = Jm(s), _.unshift(b);
        }
        return Ap(["mop", "op-limits"], _, i);
      }, Dya = new Set(["\\smallint"]), y$t = (t, e) => {
        var n,
          i,
          r = !1,
          s;
        t.type === "supsub" ? (n = t.sup, i = t.sub, s = jT(t.base, "op"), r = !0) : s = jT(t, "op");
        var o = e.style,
          a = !1;
        o.size === J0.DISPLAY.size && s.symbol && !Dya.has(s.name) && (a = !0);
        var l;
        if (s.symbol) {
          var c = a ? "Size2-Regular" : "Size1-Regular",
            u = "";
          if ((s.name === "\\oiint" || s.name === "\\oiiint") && (u = s.name.slice(1), s.name = u === "oiint" ? "\\iint" : "\\iiint"), l = tae(s.name, c, "math", e, ["mop", "op-symbol", a ? "large-op" : "small-op"]), u.length > 0) {
            var d = l.italic,
              h = Kba(u + "Size" + (a ? "2" : "1"), e);
            l = _M({
              positionType: "individualShift",
              children: [{
                type: "elem",
                elem: l,
                shift: 0
              }, {
                type: "elem",
                elem: h,
                shift: a ? .08 : 0
              }]
            }), s.name = "\\" + u, l.classes.unshift("mop"), l.italic = d;
          }
        } else if (s.body) {
          var p = qz(s.body, e, !0);
          p.length === 1 && p[0] instanceof v_e ? (l = p[0], l.classes[0] = "mop") : l = Ap(["mop"], p, e);
        } else {
          for (var f = [], g = 1; g < s.name.length; g++) f.push(T4r(s.name[g], s.mode, e));
          l = Ap(["mop"], f, e);
        }
        var _ = 0,
          b = 0;
        return (l instanceof v_e || s.name === "\\oiint" || s.name === "\\oiiint") && !s.suppressBaseShift && (_ = (l.height - l.depth) / 2 - e.fontMetrics().axisHeight, b = l.italic || 0), r ? Mya(l, n, i, e, o, b, _) : (_ && (l.style.position = "relative", l.style.top = Jm(_)), l);
      }, hkn = (t, e) => {
        var n;
        if (t.symbol) n = new pm("mo", [X0e(t.name, t.mode)]), Dya.has(t.name) && n.setAttribute("largeop", "false");else if (t.body) n = new pm("mo", b_e(t.body, e));else {
          n = new pm("mi", [new YW(t.name.slice(1))]);
          var i = new pm("mo", [X0e("\u2061", "text")]);
          t.parentIsSupSub ? n = new pm("mrow", [n, i]) : n = oqh([n, i]);
        }
        return n;
      }, Ezh = {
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
      }, sv({
        type: "op",
        names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "\u220F", "\u2210", "\u2211", "\u22C0", "\u22C1", "\u22C2", "\u22C3", "\u2A00", "\u2A01", "\u2A02", "\u2A04", "\u2A06"],
        props: {
          numArgs: 0
        },
        handler: (t, e) => {
          var {
              parser: n,
              funcName: i
            } = t,
            r = i;
          return r.length === 1 && (r = Ezh[r]), {
            type: "op",
            mode: n.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !0,
            name: r
          };
        },
        htmlBuilder: y$t,
        mathmlBuilder: hkn
      }), sv({
        type: "op",
        names: ["\\mathop"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          var {
              parser: n
            } = t,
            i = e[0];
          return {
            type: "op",
            mode: n.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            body: KW(i)
          };
        },
        htmlBuilder: y$t,
        mathmlBuilder: hkn
      }), Izh = {
        "\u222B": "\\int",
        "\u222C": "\\iint",
        "\u222D": "\\iiint",
        "\u222E": "\\oint",
        "\u222F": "\\oiint",
        "\u2230": "\\oiiint"
      }, sv({
        type: "op",
        names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"],
        props: {
          numArgs: 0
        },
        handler(t) {
          var {
            parser: e,
            funcName: n
          } = t;
          return {
            type: "op",
            mode: e.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            name: n
          };
        },
        htmlBuilder: y$t,
        mathmlBuilder: hkn
      }), sv({
        type: "op",
        names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"],
        props: {
          numArgs: 0
        },
        handler(t) {
          var {
            parser: e,
            funcName: n
          } = t;
          return {
            type: "op",
            mode: e.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !1,
            name: n
          };
        },
        htmlBuilder: y$t,
        mathmlBuilder: hkn
      }), sv({
        type: "op",
        names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "\u222B", "\u222C", "\u222D", "\u222E", "\u222F", "\u2230"],
        props: {
          numArgs: 0,
          allowedInArgument: !0
        },
        handler(t) {
          var {
              parser: e,
              funcName: n
            } = t,
            i = n;
          return i.length === 1 && (i = Izh[i]), {
            type: "op",
            mode: e.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !0,
            name: i
          };
        },
        htmlBuilder: y$t,
        mathmlBuilder: hkn
      }), Nya = (t, e) => {
        var n,
          i,
          r = !1,
          s;
        t.type === "supsub" ? (n = t.sup, i = t.sub, s = jT(t.base, "operatorname"), r = !0) : s = jT(t, "operatorname");
        var o;
        if (s.body.length > 0) {
          for (var a = s.body.map(d => {
              var h = "text" in d ? d.text : void 0;
              return typeof h == "string" ? {
                type: "textord",
                mode: d.mode,
                text: h
              } : d;
            }), l = qz(a, e.withFont("mathrm"), !0), c = 0; c < l.length; c++) {
            var u = l[c];
            u instanceof v_e && (u.text = u.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
          }
          o = Ap(["mop"], l, e);
        } else o = Ap(["mop"], [], e);
        return r ? Mya(o, n, i, e, e.style, 0, 0) : o;
      }, xzh = (t, e) => {
        for (var n = b_e(t.body, e.withFont("mathrm")), i = !0, r = 0; r < n.length; r++) {
          var s = n[r];
          if (!(s instanceof Qba)) if (s instanceof pm) switch (s.type) {
            case "mi":
            case "mn":
            case "mspace":
            case "mtext":
              break;
            case "mo":
              {
                var o = s.children[0];
                s.children.length === 1 && o instanceof YW ? o.text = o.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : i = !1;
                break;
              }
            default:
              i = !1;
          } else i = !1;
        }
        if (i) {
          var a = n.map(u => u.toText()).join("");
          n = [new YW(a)];
        }
        var l = new pm("mi", n);
        l.setAttribute("mathvariant", "normal");
        var c = new pm("mo", [X0e("\u2061", "text")]);
        return t.parentIsSupSub ? new pm("mrow", [l, c]) : oqh([l, c]);
      }, sv({
        type: "operatorname",
        names: ["\\operatorname@", "\\operatornamewithlimits"],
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
            type: "operatorname",
            mode: n.mode,
            body: KW(r),
            alwaysHandleSupSub: i === "\\operatornamewithlimits",
            limits: !1,
            parentIsSupSub: !1
          };
        },
        htmlBuilder: Nya,
        mathmlBuilder: xzh
      }), Nr("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@"), d$t({
        type: "ordgroup",
        htmlBuilder(t, e) {
          return t.semisimple ? jWe(qz(t.body, e, !1)) : Ap(["mord"], qz(t.body, e, !0), e);
        },
        mathmlBuilder(t, e) {
          return Srt(t.body, e, !0);
        }
      }), sv({
        type: "overline",
        names: ["\\overline"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          var {
              parser: n
            } = t,
            i = e[0];
          return {
            type: "overline",
            mode: n.mode,
            body: i
          };
        },
        htmlBuilder(t, e) {
          var n = bM(t.body, e.havingCrampedStyle()),
            i = _$t("overline-line", e),
            r = e.fontMetrics().defaultRuleThickness,
            s = _M({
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
          return Ap(["mord", "overline"], [s], e);
        },
        mathmlBuilder(t, e) {
          var n = new pm("mo", [new YW("\u203E")]);
          n.setAttribute("stretchy", "true");
          var i = new pm("mover", [bO(t.body, e), n]);
          return i.setAttribute("accent", "true"), i;
        }
      }), sv({
        type: "phantom",
        names: ["\\phantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              parser: n
            } = t,
            i = e[0];
          return {
            type: "phantom",
            mode: n.mode,
            body: KW(i)
          };
        },
        htmlBuilder: (t, e) => {
          var n = qz(t.body, e.withPhantom(), !1);
          return jWe(n);
        },
        mathmlBuilder: (t, e) => {
          var n = b_e(t.body, e);
          return new pm("mphantom", n);
        }
      }), Nr("\\hphantom", "\\smash{\\phantom{#1}}"), sv({
        type: "vphantom",
        names: ["\\vphantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (t, e) => {
          var {
              parser: n
            } = t,
            i = e[0];
          return {
            type: "vphantom",
            mode: n.mode,
            body: i
          };
        },
        htmlBuilder: (t, e) => {
          var n = Ap(["inner"], [bM(t.body, e.withPhantom())]),
            i = Ap(["fix"], []);
          return Ap(["mord", "rlap"], [n, i], e);
        },
        mathmlBuilder: (t, e) => {
          var n = b_e(KW(t.body), e),
            i = new pm("mphantom", n),
            r = new pm("mpadded", [i]);
          return r.setAttribute("width", "0px"), r;
        }
      }), sv({
        type: "raisebox",
        names: ["\\raisebox"],
        props: {
          numArgs: 2,
          argTypes: ["size", "hbox"],
          allowedInText: !0
        },
        handler(t, e) {
          var {
              parser: n
            } = t,
            i = jT(e[0], "size").value,
            r = e[1];
          return {
            type: "raisebox",
            mode: n.mode,
            dy: i,
            body: r
          };
        },
        htmlBuilder(t, e) {
          var n = bM(t.body, e),
            i = bB(t.dy, e);
          return _M({
            positionType: "shift",
            positionData: -i,
            children: [{
              type: "elem",
              elem: n
            }]
          });
        },
        mathmlBuilder(t, e) {
          var n = new pm("mpadded", [bO(t.body, e)]),
            i = t.dy.number + t.dy.unit;
          return n.setAttribute("voffset", i), n;
        }
      }), sv({
        type: "internal",
        names: ["\\relax"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInArgument: !0
        },
        handler(t) {
          var {
            parser: e
          } = t;
          return {
            type: "internal",
            mode: e.mode
          };
        }
      }), sv({
        type: "rule",
        names: ["\\rule"],
        props: {
          numArgs: 2,
          numOptionalArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["size", "size", "size"]
        },
        handler(t, e, n) {
          var {
              parser: i
            } = t,
            r = n[0],
            s = jT(e[0], "size"),
            o = jT(e[1], "size");
          return {
            type: "rule",
            mode: i.mode,
            shift: r && jT(r, "size").value,
            width: s.value,
            height: o.value
          };
        },
        htmlBuilder(t, e) {
          var n = Ap(["mord", "rule"], [], e),
            i = bB(t.width, e),
            r = bB(t.height, e),
            s = t.shift ? bB(t.shift, e) : 0;
          return n.style.borderRightWidth = Jm(i), n.style.borderTopWidth = Jm(r), n.style.bottom = Jm(s), n.width = i, n.height = r + s, n.depth = -s, n.maxFontSize = r * 1.125 * e.sizeMultiplier, n;
        },
        mathmlBuilder(t, e) {
          var n = bB(t.width, e),
            i = bB(t.height, e),
            r = t.shift ? bB(t.shift, e) : 0,
            s = e.color && e.getColor() || "black",
            o = new pm("mspace");
          o.setAttribute("mathbackground", s), o.setAttribute("width", Jm(n)), o.setAttribute("height", Jm(i));
          var a = new pm("mpadded", [o]);
          return r >= 0 ? a.setAttribute("height", Jm(r)) : (a.setAttribute("height", Jm(r)), a.setAttribute("depth", Jm(-r))), a.setAttribute("voffset", Jm(r)), a;
        }
      }), Lya = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], Azh = (t, e) => {
        var n = e.havingSize(t.size);
        return hqh(t.body, n, e);
      }