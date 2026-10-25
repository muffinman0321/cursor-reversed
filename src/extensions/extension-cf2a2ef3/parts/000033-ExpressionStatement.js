C({
        type: "horizBrace",
        names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          let {
            parser: r,
            funcName: n
          } = t;
          return {
            type: "horizBrace",
            mode: r.mode,
            label: n,
            isOver: n.includes("\\over"),
            base: e[0]
          };
        },
        htmlBuilder: Gr,
        mathmlBuilder: (t, e) => {
          let r = Le(t.label);
          return new z(t.isOver ? "mover" : "munder", [Z(t.base, e), r]);
        }
      }), C({
        type: "href",
        names: ["\\href"],
        props: {
          numArgs: 2,
          argTypes: ["url", "original"],
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              parser: r
            } = t,
            n = e[1],
            s = _(e[0], "url").url;
          return r.settings.isTrusted({
            command: "\\href",
            url: s
          }) ? {
            type: "href",
            mode: r.mode,
            href: s,
            body: c0(n)
          } : r.formatUnsupportedCmd("\\href");
        },
        htmlBuilder: (t, e) => {
          let r = p0(t.body, e, !1);
          return e1(t.href, [], r, e);
        },
        mathmlBuilder: (t, e) => {
          let r = K0(t.body, e);
          return r instanceof z || (r = new z("mrow", [r])), r.setAttribute("href", t.href), r;
        }
      }), C({
        type: "href",
        names: ["\\url"],
        props: {
          numArgs: 1,
          argTypes: ["url"],
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              parser: r
            } = t,
            n = _(e[0], "url").url;
          if (!r.settings.isTrusted({
            command: "\\url",
            url: n
          })) return r.formatUnsupportedCmd("\\url");
          let s = [];
          for (let a = 0; a < n.length; a++) {
            let u = n[a];
            u === "~" && (u = "\\textasciitilde"), s.push({
              type: "textord",
              mode: "text",
              text: u
            });
          }
          let o = {
            type: "text",
            mode: r.mode,
            font: "\\texttt",
            body: s
          };
          return {
            type: "href",
            mode: r.mode,
            href: n,
            body: c0(o)
          };
        }
      }), C({
        type: "hbox",
        names: ["\\hbox"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInText: !0,
          primitive: !0
        },
        handler(t, e) {
          let {
            parser: r
          } = t;
          return {
            type: "hbox",
            mode: r.mode,
            body: c0(e[0])
          };
        },
        htmlBuilder(t, e) {
          let r = p0(t.body, e, !1);
          return $0(r);
        },
        mathmlBuilder(t, e) {
          return new z("mrow", T0(t.body, e));
        }
      }), C({
        type: "html",
        names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"],
        props: {
          numArgs: 2,
          argTypes: ["raw", "original"],
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n,
              token: s
            } = t,
            o = _(e[0], "raw").string,
            a = e[1];
          r.settings.strict && r.settings.reportNonstrict("htmlExtension", "HTML extension is disabled on strict mode");
          let u,
            m = {};
          switch (n) {
            case "\\htmlClass":
              m.class = o, u = {
                command: "\\htmlClass",
                class: o
              };
              break;
            case "\\htmlId":
              m.id = o, u = {
                command: "\\htmlId",
                id: o
              };
              break;
            case "\\htmlStyle":
              m.style = o, u = {
                command: "\\htmlStyle",
                style: o
              };
              break;
            case "\\htmlData":
              {
                let p = o.split(",");
                for (let b = 0; b < p.length; b++) {
                  let y = p[b],
                    w = y.indexOf("=");
                  if (w < 0) throw new k("\\htmlData key/value '" + y + "' missing equals sign");
                  let v = y.slice(0, w),
                    B = y.slice(w + 1);
                  m["data-" + v.trim()] = B;
                }
                u = {
                  command: "\\htmlData",
                  attributes: m
                };
                break;
              }
            default:
              throw new Error("Unrecognized html command");
          }
          return r.settings.isTrusted(u) ? {
            type: "html",
            mode: r.mode,
            attributes: m,
            body: c0(a)
          } : r.formatUnsupportedCmd(n);
        },
        htmlBuilder: (t, e) => {
          let r = p0(t.body, e, !1),
            n = ["enclosing"];
          t.attributes.class && n.push(...t.attributes.class.trim().split(/\s+/));
          let s = M(n, r, e);
          for (let o in t.attributes) o !== "class" && t.attributes.hasOwnProperty(o) && s.setAttribute(o, t.attributes[o]);
          return s;
        },
        mathmlBuilder: (t, e) => K0(t.body, e)
      }), C({
        type: "htmlmathml",
        names: ["\\html@mathml"],
        props: {
          numArgs: 2,
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
            parser: r
          } = t;
          return {
            type: "htmlmathml",
            mode: r.mode,
            html: c0(e[0]),
            mathml: c0(e[1])
          };
        },
        htmlBuilder: (t, e) => {
          let r = p0(t.html, e, !1);
          return $0(r);
        },
        mathmlBuilder: (t, e) => K0(t.mathml, e)
      });
      let qt = function (t) {
        if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(t)) return {
          number: +t,
          unit: "bp"
        };
        {
          let e = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t);
          if (!e) throw new k("Invalid size: '" + t + "' in \\includegraphics");
          let r = {
            number: +(e[1] + e[2]),
            unit: e[3]
          };
          if (!$t(r)) throw new k("Invalid unit: '" + r.unit + "' in \\includegraphics.");
          return r;
        }
      };
      C({
        type: "includegraphics",
        names: ["\\includegraphics"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          argTypes: ["raw", "url"],
          allowedInText: !1
        },
        handler: (t, e, r) => {
          let {
              parser: n
            } = t,
            s = {
              number: 0,
              unit: "em"
            },
            o = {
              number: .9,
              unit: "em"
            },
            a = {
              number: 0,
              unit: "em"
            },
            u = "";
          if (r[0]) {
            let b = _(r[0], "raw").string.split(",");
            for (let y = 0; y < b.length; y++) {
              let w = b[y].split("=");
              if (w.length === 2) {
                let v = w[1].trim();
                switch (w[0].trim()) {
                  case "alt":
                    u = v;
                    break;
                  case "width":
                    s = qt(v);
                    break;
                  case "height":
                    o = qt(v);
                    break;
                  case "totalheight":
                    a = qt(v);
                    break;
                  default:
                    throw new k("Invalid key: '" + w[0] + "' in \\includegraphics.");
                }
              }
            }
          }
          let m = _(e[0], "url").url;
          return u === "" && (u = m, u = u.replace(/^.*[\\/]/, ""), u = u.substring(0, u.lastIndexOf("."))), n.settings.isTrusted({
            command: "\\includegraphics",
            url: m
          }) ? {
            type: "includegraphics",
            mode: n.mode,
            alt: u,
            width: s,
            height: o,
            totalheight: a,
            src: m
          } : n.formatUnsupportedCmd("\\includegraphics");
        },
        htmlBuilder: (t, e) => {
          let r = n0(t.height, e),
            n = 0;
          t.totalheight.number > 0 && (n = n0(t.totalheight, e) - r);
          let s = 0;
          t.width.number > 0 && (s = n0(t.width, e));
          let o = {
            height: A(r + n)
          };
          s > 0 && (o.width = A(s)), n > 0 && (o.verticalAlign = A(-n));
          let a = new Gn(t.src, t.alt, o);
          return a.height = r, a.depth = n, a;
        },
        mathmlBuilder: (t, e) => {
          let r = new z("mglyph", []);
          r.setAttribute("alt", t.alt);
          let n = n0(t.height, e),
            s = 0;
          if (t.totalheight.number > 0 && (s = n0(t.totalheight, e) - n, r.setAttribute("valign", A(-s))), r.setAttribute("height", A(n + s)), t.width.number > 0) {
            let o = n0(t.width, e);
            r.setAttribute("width", A(o));
          }
          return r.setAttribute("src", t.src), r;
        }
      }), C({
        type: "kern",
        names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"],
        props: {
          numArgs: 1,
          argTypes: ["size"],
          primitive: !0,
          allowedInText: !0
        },
        handler(t, e) {
          let {
              parser: r,
              funcName: n
            } = t,
            s = _(e[0], "size");
          if (r.settings.strict) {
            let o = n[1] === "m",
              a = s.value.unit === "mu";
            o ? (a || r.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " supports only mu units, " + ("not " + s.value.unit + " units")), r.mode !== "math" && r.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " works only in math mode")) : a && r.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " doesn't support mu units");
          }
          return {
            type: "kern",
            mode: r.mode,
            dimension: s.value
          };
        },
        htmlBuilder(t, e) {
          return Qt(t.dimension, e);
        },
        mathmlBuilder(t, e) {
          let r = n0(t.dimension, e);
          return new lr(r);
        }
      }), C({
        type: "lap",
        names: ["\\mathllap", "\\mathrlap", "\\mathclap"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n
            } = t,
            s = e[0];
          return {
            type: "lap",
            mode: r.mode,
            alignment: n.slice(5),
            body: s
          };
        },
        htmlBuilder: (t, e) => {
          let r;
          t.alignment === "clap" ? (r = M([], [W(t.body, e)]), r = M(["inner"], [r], e)) : r = M(["inner"], [W(t.body, e)]);
          let n = M(["fix"], []),
            s = M([t.alignment], [r, n], e),
            o = M(["strut"]);
          return o.style.height = A(s.height + s.depth), s.depth && (o.style.verticalAlign = A(-s.depth)), s.children.unshift(o), s = M(["thinbox"], [s], e), M(["mord", "vbox"], [s], e);
        },
        mathmlBuilder: (t, e) => {
          let r = new z("mpadded", [Z(t.body, e)]);
          if (t.alignment !== "rlap") {
            let n = t.alignment === "llap" ? "-1" : "-0.5";
            r.setAttribute("lspace", n + "width");
          }
          return r.setAttribute("width", "0px"), r;
        }
      }), C({
        type: "styling",
        names: ["\\(", "$"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(t, e) {
          let {
              funcName: r,
              parser: n
            } = t,
            s = n.mode;
          n.switchMode("math");
          let o = r === "\\(" ? "\\)" : "$",
            a = n.parseExpression(!1, o);
          return n.expect(o), n.switchMode(s), {
            type: "styling",
            mode: n.mode,
            style: "text",
            body: a
          };
        }
      }), C({
        type: "text",
        names: ["\\)", "\\]"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInMath: !1
        },
        handler(t, e) {
          throw new k("Mismatched " + t.funcName);
        }
      });
      let $r = (t, e) => {
        switch (e.style.size) {
          case L.DISPLAY.size:
            return t.display;
          case L.TEXT.size:
            return t.text;
          case L.SCRIPT.size:
            return t.script;
          case L.SCRIPTSCRIPT.size:
            return t.scriptscript;
          default:
            return t.text;
        }
      };
      C({
        type: "mathchoice",
        names: ["\\mathchoice"],
        props: {
          numArgs: 4,
          primitive: !0
        },
        handler: (t, e) => {
          let {
            parser: r
          } = t;
          return {
            type: "mathchoice",
            mode: r.mode,
            display: c0(e[0]),
            text: c0(e[1]),
            script: c0(e[2]),
            scriptscript: c0(e[3])
          };
        },
        htmlBuilder: (t, e) => {
          let r = $r(t, e),
            n = p0(r, e, !1);
          return $0(n);
        },
        mathmlBuilder: (t, e) => {
          let r = $r(t, e);
          return K0(r, e);
        }
      });
      let Ur = (t, e, r, n, s, o, a) => {
          t = M([], [t]);
          let u = r && t0(r),
            m,
            p;
          if (e) {
            let w = W(e, n.havingStyle(s.sup()), n);
            p = {
              elem: w,
              kern: Math.max(n.fontMetrics().bigOpSpacing1, n.fontMetrics().bigOpSpacing3 - w.depth)
            };
          }
          if (r) {
            let w = W(r, n.havingStyle(s.sub()), n);
            m = {
              elem: w,
              kern: Math.max(n.fontMetrics().bigOpSpacing2, n.fontMetrics().bigOpSpacing4 - w.height)
            };
          }
          let b;
          if (p && m) {
            let w = n.fontMetrics().bigOpSpacing5 + m.elem.height + m.elem.depth + m.kern + t.depth + a;
            b = U({
              positionType: "bottom",
              positionData: w,
              children: [{
                type: "kern",
                size: n.fontMetrics().bigOpSpacing5
              }, {
                type: "elem",
                elem: m.elem,
                marginLeft: A(-o)
              }, {
                type: "kern",
                size: m.kern
              }, {
                type: "elem",
                elem: t
              }, {
                type: "kern",
                size: p.kern
              }, {
                type: "elem",
                elem: p.elem,
                marginLeft: A(o)
              }, {
                type: "kern",
                size: n.fontMetrics().bigOpSpacing5
              }]
            }, n);
          } else if (m) {
            let w = t.height - a;
            b = U({
              positionType: "top",
              positionData: w,
              children: [{
                type: "kern",
                size: n.fontMetrics().bigOpSpacing5
              }, {
                type: "elem",
                elem: m.elem,
                marginLeft: A(-o)
              }, {
                type: "kern",
                size: m.kern
              }, {
                type: "elem",
                elem: t
              }]
            }, n);
          } else if (p) {
            let w = t.depth + a;
            b = U({
              positionType: "bottom",
              positionData: w,
              children: [{
                type: "elem",
                elem: t
              }, {
                type: "kern",
                size: p.kern
              }, {
                type: "elem",
                elem: p.elem,
                marginLeft: A(o)
              }, {
                type: "kern",
                size: n.fontMetrics().bigOpSpacing5
              }]
            }, n);
          } else return t;
          let y = [b];
          if (m && o !== 0 && !u) {
            let w = M(["mspace"], [], n);
            w.style.marginRight = A(o), y.unshift(w);
          }
          return M(["mop", "op-limits"], y, n);
        },
        Wr = new Set(["\\smallint"]),
        he = (t, e) => {
          let r,
            n,
            s = !1,
            o;
          t.type === "supsub" ? (r = t.sup, n = t.sub, o = _(t.base, "op"), s = !0) : o = _(t, "op");
          let a = e.style,
            u = !1;
          a.size === L.DISPLAY.size && o.symbol && !Wr.has(o.name) && (u = !0);
          let m;
          if (o.symbol) {
            let y = u ? "Size2-Regular" : "Size1-Regular",
              w = "";
            if ((o.name === "\\oiint" || o.name === "\\oiiint") && (w = o.name.slice(1), o.name = w === "oiint" ? "\\iint" : "\\iiint"), m = v0(o.name, y, "math", e, ["mop", "op-symbol", u ? "large-op" : "small-op"]), w.length > 0) {
              let v = m.italic,
                B = tr(w + "Size" + (u ? "2" : "1"), e);
              m = U({
                positionType: "individualShift",
                children: [{
                  type: "elem",
                  elem: m,
                  shift: 0
                }, {
                  type: "elem",
                  elem: B,
                  shift: u ? .08 : 0
                }]
              }, e), o.name = "\\" + w, m.classes.unshift("mop"), m.italic = v;
            }
          } else if (o.body) {
            let y = p0(o.body, e, !0);
            y.length === 1 && y[0] instanceof z0 ? (m = y[0], m.classes[0] = "mop") : m = M(["mop"], y, e);
          } else {
            let y = [];
            for (let w = 1; w < o.name.length; w++) y.push(at(o.name[w], o.mode, e));
            m = M(["mop"], y, e);
          }
          let p = 0,
            b = 0;
          return (m instanceof z0 || o.name === "\\oiint" || o.name === "\\oiiint") && !o.suppressBaseShift && (p = (m.height - m.depth) / 2 - e.fontMetrics().axisHeight, b = m.italic || 0), s ? Ur(m, r, n, e, a, b, p) : (p && (m.style.position = "relative", m.style.top = A(p)), m);
        },
        ke = (t, e) => {
          let r;
          if (t.symbol) r = new z("mo", [q0(t.name, t.mode)]), Wr.has(t.name) && r.setAttribute("largeop", "false");else if (t.body) r = new z("mo", T0(t.body, e));else {
            r = new z("mi", [new u0(t.name.slice(1))]);
            let n = new z("mo", [q0("\u2061", "text")]);
            t.parentIsSupSub ? r = new z("mrow", [r, n]) : r = sr([r, n]);
          }
          return r;
        },
        L1 = {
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
        };
      C({
        type: "op",
        names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "\u220F", "\u2210", "\u2211", "\u22C0", "\u22C1", "\u22C2", "\u22C3", "\u2A00", "\u2A01", "\u2A02", "\u2A04", "\u2A06"],
        props: {
          numArgs: 0
        },
        handler: (t, e) => {
          let {
              parser: r,
              funcName: n
            } = t,
            s = n;
          return s.length === 1 && (s = L1[s]), {
            type: "op",
            mode: r.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !0,
            name: s
          };
        },
        htmlBuilder: he,
        mathmlBuilder: ke
      }), C({
        type: "op",
        names: ["\\mathop"],
        props: {
          numArgs: 1,
          primitive: !0
        },
        handler: (t, e) => {
          let {
              parser: r
            } = t,
            n = e[0];
          return {
            type: "op",
            mode: r.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            body: c0(n)
          };
        },
        htmlBuilder: he,
        mathmlBuilder: ke
      });
      let F1 = {
        "\u222B": "\\int",
        "\u222C": "\\iint",
        "\u222D": "\\iiint",
        "\u222E": "\\oint",
        "\u222F": "\\oiint",
        "\u2230": "\\oiiint"
      };
      C({
        type: "op",
        names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"],
        props: {
          numArgs: 0
        },
        handler(t) {
          let {
            parser: e,
            funcName: r
          } = t;
          return {
            type: "op",
            mode: e.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            name: r
          };
        },
        htmlBuilder: he,
        mathmlBuilder: ke
      }), C({
        type: "op",
        names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"],
        props: {
          numArgs: 0
        },
        handler(t) {
          let {
            parser: e,
            funcName: r
          } = t;
          return {
            type: "op",
            mode: e.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !1,
            name: r
          };
        },
        htmlBuilder: he,
        mathmlBuilder: ke
      }), C({
        type: "op",
        names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "\u222B", "\u222C", "\u222D", "\u222E", "\u222F", "\u2230"],
        props: {
          numArgs: 0,
          allowedInArgument: !0
        },
        handler(t) {
          let {
              parser: e,
              funcName: r
            } = t,
            n = r;
          return n.length === 1 && (n = F1[n]), {
            type: "op",
            mode: e.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !0,
            name: n
          };
        },
        htmlBuilder: he,
        mathmlBuilder: ke
      });
      let Vr = (t, e) => {
        let r,
          n,
          s = !1,
          o;
        t.type === "supsub" ? (r = t.sup, n = t.sub, o = _(t.base, "operatorname"), s = !0) : o = _(t, "operatorname");
        let a;
        if (o.body.length > 0) {
          let u = o.body.map(p => {
              let b = "text" in p ? p.text : void 0;
              return typeof b == "string" ? {
                type: "textord",
                mode: p.mode,
                text: b
              } : p;
            }),
            m = p0(u, e.withFont("mathrm"), !0);
          for (let p = 0; p < m.length; p++) {
            let b = m[p];
            b instanceof z0 && (b.text = b.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
          }
          a = M(["mop"], m, e);
        } else a = M(["mop"], [], e);
        return s ? Ur(a, r, n, e, e.style, 0, 0) : a;
      };
      C({
        type: "operatorname",
        names: ["\\operatorname@", "\\operatornamewithlimits"],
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
            type: "operatorname",
            mode: r.mode,
            body: c0(s),
            alwaysHandleSupSub: n === "\\operatornamewithlimits",
            limits: !1,
            parentIsSupSub: !1
          };
        },
        htmlBuilder: Vr,
        mathmlBuilder: (t, e) => {
          let r = T0(t.body, e.withFont("mathrm")),
            n = !0;
          for (let a = 0; a < r.length; a++) {
            let u = r[a];
            if (!(u instanceof lr)) if (u instanceof z) switch (u.type) {
              case "mi":
              case "mn":
              case "mspace":
              case "mtext":
                break;
              case "mo":
                {
                  let m = u.children[0];
                  u.children.length === 1 && m instanceof u0 ? m.text = m.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : n = !1;
                  break;
                }
              default:
                n = !1;
            } else n = !1;
          }
          if (n) {
            let a = r.map(u => u.toText()).join("");
            r = [new u0(a)];
          }
          let s = new z("mi", r);
          s.setAttribute("mathvariant", "normal");
          let o = new z("mo", [q0("\u2061", "text")]);
          return t.parentIsSupSub ? new z("mrow", [s, o]) : sr([s, o]);
        }
      }), h("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@"), re({
        type: "ordgroup",
        htmlBuilder(t, e) {
          return t.semisimple ? $0(p0(t.body, e, !1)) : M(["mord"], p0(t.body, e, !0), e);
        },
        mathmlBuilder(t, e) {
          return K0(t.body, e, !0);
        }
      }), C({
        type: "overline",
        names: ["\\overline"],
        props: {
          numArgs: 1
        },
        handler(t, e) {
          let {
              parser: r
            } = t,
            n = e[0];
          return {
            type: "overline",
            mode: r.mode,
            body: n
          };
        },
        htmlBuilder(t, e) {
          let r = W(t.body, e.havingCrampedStyle()),
            n = ce("overline-line", e),
            s = e.fontMetrics().defaultRuleThickness,
            o = U({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: r
              }, {
                type: "kern",
                size: 3 * s
              }, {
                type: "elem",
                elem: n
              }, {
                type: "kern",
                size: s
              }]
            }, e);
          return M(["mord", "overline"], [o], e);
        },
        mathmlBuilder(t, e) {
          let r = new z("mo", [new u0("\u203E")]);
          r.setAttribute("stretchy", "true");
          let n = new z("mover", [Z(t.body, e), r]);
          return n.setAttribute("accent", "true"), n;
        }
      }), C({
        type: "phantom",
        names: ["\\phantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              parser: r
            } = t,
            n = e[0];
          return {
            type: "phantom",
            mode: r.mode,
            body: c0(n)
          };
        },
        htmlBuilder: (t, e) => {
          let r = p0(t.body, e.withPhantom(), !1);
          return $0(r);
        },
        mathmlBuilder: (t, e) => {
          let r = T0(t.body, e);
          return new z("mphantom", r);
        }
      }), h("\\hphantom", "\\smash{\\phantom{#1}}"), C({
        type: "vphantom",
        names: ["\\vphantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              parser: r
            } = t,
            n = e[0];
          return {
            type: "vphantom",
            mode: r.mode,
            body: n
          };
        },
        htmlBuilder: (t, e) => {
          let r = M(["inner"], [W(t.body, e.withPhantom())]),
            n = M(["fix"], []);
          return M(["mord", "rlap"], [r, n], e);
        },
        mathmlBuilder: (t, e) => {
          let r = T0(c0(t.body), e),
            n = new z("mphantom", r),
            s = new z("mpadded", [n]);
          return s.setAttribute("width", "0px"), s;
        }
      }), C({
        type: "raisebox",
        names: ["\\raisebox"],
        props: {
          numArgs: 2,
          argTypes: ["size", "hbox"],
          allowedInText: !0
        },
        handler(t, e) {
          let {
              parser: r
            } = t,
            n = _(e[0], "size").value,
            s = e[1];
          return {
            type: "raisebox",
            mode: r.mode,
            dy: n,
            body: s
          };
        },
        htmlBuilder(t, e) {
          let r = W(t.body, e),
            n = n0(t.dy, e);
          return U({
            positionType: "shift",
            positionData: -n,
            children: [{
              type: "elem",
              elem: r
            }]
          }, e);
        },
        mathmlBuilder(t, e) {
          let r = new z("mpadded", [Z(t.body, e)]),
            n = t.dy.number + t.dy.unit;
          return r.setAttribute("voffset", n), r;
        }
      }), C({
        type: "internal",
        names: ["\\relax"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInArgument: !0
        },
        handler(t) {
          let {
            parser: e
          } = t;
          return {
            type: "internal",
            mode: e.mode
          };
        }
      }), C({
        type: "rule",
        names: ["\\rule"],
        props: {
          numArgs: 2,
          numOptionalArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["size", "size", "size"]
        },
        handler(t, e, r) {
          let {
              parser: n
            } = t,
            s = r[0],
            o = _(e[0], "size"),
            a = _(e[1], "size");
          return {
            type: "rule",
            mode: n.mode,
            shift: s && _(s, "size").value,
            width: o.value,
            height: a.value
          };
        },
        htmlBuilder(t, e) {
          let r = M(["mord", "rule"], [], e),
            n = n0(t.width, e),
            s = n0(t.height, e),
            o = t.shift ? n0(t.shift, e) : 0;
          return r.style.borderRightWidth = A(n), r.style.borderTopWidth = A(s), r.style.bottom = A(o), r.width = n, r.height = s + o, r.depth = -o, r.maxFontSize = s * 1.125 * e.sizeMultiplier, r;
        },
        mathmlBuilder(t, e) {
          let r = n0(t.width, e),
            n = n0(t.height, e),
            s = t.shift ? n0(t.shift, e) : 0,
            o = e.color && e.getColor() || "black",
            a = new z("mspace");
          a.setAttribute("mathbackground", o), a.setAttribute("width", A(r)), a.setAttribute("height", A(n));
          let u = new z("mpadded", [a]);
          return s >= 0 ? u.setAttribute("height", A(s)) : (u.setAttribute("height", A(s)), u.setAttribute("depth", A(-s))), u.setAttribute("voffset", A(s)), u;
        }
      });
      function jr(t, e, r) {
        let n = p0(t, e, !1),
          s = e.sizeMultiplier / r.sizeMultiplier;
        for (let o = 0; o < n.length; o++) {
          let a = n[o].classes.indexOf("sizing");
          a < 0 ? Array.prototype.push.apply(n[o].classes, e.sizingClasses(r)) : n[o].classes[a + 1] === "reset-size" + e.size && (n[o].classes[a + 1] = "reset-size" + r.size), n[o].height *= s, n[o].depth *= s;
        }
        return $0(n);
      }
      let Xr = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"];
      C({
        type: "sizing",
        names: Xr,
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: (t, e) => {
          let {
              breakOnTokenText: r,
              funcName: n,
              parser: s
            } = t,
            o = s.parseExpression(!1, r);
          return {
            type: "sizing",
            mode: s.mode,
            size: Xr.indexOf(n) + 1,
            body: o
          };
        },
        htmlBuilder: (t, e) => {
          let r = e.havingSize(t.size);
          return jr(t.body, r, e);
        },
        mathmlBuilder: (t, e) => {
          let r = e.havingSize(t.size),
            n = T0(t.body, r),
            s = new z("mstyle", n);
          return s.setAttribute("mathsize", A(r.sizeMultiplier)), s;
        }
      }), C({
        type: "smash",
        names: ["\\smash"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          allowedInText: !0
        },
        handler: (t, e, r) => {
          let {
              parser: n
            } = t,
            s = !1,
            o = !1,
            a = r[0] && _(r[0], "ordgroup");
          if (a) {
            let m = "";
            for (let p = 0; p < a.body.length; ++p) {
              let b = a.body[p];
              if (m = _e(b).text, m === "t") s = !0;else if (m === "b") o = !0;else {
                s = !1, o = !1;
                break;
              }
            }
          } else s = !0, o = !0;
          let u = e[0];
          return {
            type: "smash",
            mode: n.mode,
            body: u,
            smashHeight: s,
            smashDepth: o
          };
        },
        htmlBuilder: (t, e) => {
          let r = M([], [W(t.body, e)]);
          if (!t.smashHeight && !t.smashDepth) return r;
          if (t.smashHeight && (r.height = 0), t.smashDepth && (r.depth = 0), t.smashHeight && t.smashDepth) return M(["mord", "smash"], [r], e);
          if (r.children) for (let s = 0; s < r.children.length; s++) t.smashHeight && (r.children[s].height = 0), t.smashDepth && (r.children[s].depth = 0);
          let n = U({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: r
            }]
          }, e);
          return M(["mord"], [n], e);
        },
        mathmlBuilder: (t, e) => {
          let r = new z("mpadded", [Z(t.body, e)]);
          return t.smashHeight && r.setAttribute("height", "0px"), t.smashDepth && r.setAttribute("depth", "0px"), r;
        }
      }), C({
        type: "sqrt",
        names: ["\\sqrt"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(t, e, r) {
          let {
              parser: n
            } = t,
            s = r[0],
            o = e[0];
          return {
            type: "sqrt",
            mode: n.mode,
            body: o,
            index: s
          };
        },
        htmlBuilder(t, e) {
          let r = W(t.body, e.havingCrampedStyle());
          r.height === 0 && (r.height = e.fontMetrics().xHeight), r = ue(r, e);
          let s = e.fontMetrics().defaultRuleThickness,
            o = s;
          e.style.id < L.TEXT.id && (o = e.fontMetrics().xHeight);
          let a = s + o / 4,
            u = r.height + r.depth + a + s,
            {
              span: m,
              ruleWidth: p,
              advanceWidth: b
            } = B1(u, e),
            y = m.height - p;
          y > r.height + r.depth + a && (a = (a + y - r.height - r.depth) / 2);
          let w = m.height - r.height - a - p;
          r.style.paddingLeft = A(b);
          let v = U({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: r,
              wrapperClasses: ["svg-align"]
            }, {
              type: "kern",
              size: -(r.height + w)
            }, {
              type: "elem",
              elem: m
            }, {
              type: "kern",
              size: p
            }]
          }, e);
          if (t.index) {
            let B = e.havingStyle(L.SCRIPTSCRIPT),
              q = W(t.index, B, e),
              P = .6 * (v.height - v.depth),
              H = U({
                positionType: "shift",
                positionData: -P,
                children: [{
                  type: "elem",
                  elem: q
                }]
              }, e),
              G = M(["root"], [H]);
            return M(["mord", "sqrt"], [G, v], e);
          } else return M(["mord", "sqrt"], [v], e);
        },
        mathmlBuilder(t, e) {
          let {
            body: r,
            index: n
          } = t;
          return n ? new z("mroot", [Z(r, e), Z(n, e)]) : new z("msqrt", [Z(r, e)]);
        }
      });
      let Yr = {
        display: L.DISPLAY,
        text: L.TEXT,
        script: L.SCRIPT,
        scriptscript: L.SCRIPTSCRIPT
      };