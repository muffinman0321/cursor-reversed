ka({
        type: "overline",
        names: ["\\overline"],
        props: {
          numArgs: 1
        },
        handler(r, e) {
          var {
              parser: a
            } = r,
            s = e[0];
          return {
            type: "overline",
            mode: a.mode,
            body: s
          };
        },
        htmlBuilder(r, e) {
          var a = qu(r.body, e.havingCrampedStyle()),
            s = mq("overline-line", e),
            l = e.fontMetrics().defaultRuleThickness,
            u = Bu({
              positionType: "firstBaseline",
              children: [{
                type: "elem",
                elem: a
              }, {
                type: "kern",
                size: 3 * l
              }, {
                type: "elem",
                elem: s
              }, {
                type: "kern",
                size: l
              }]
            });
          return _i(["mord", "overline"], [u], e);
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mo", [new tg("\u203E")]);
          a.setAttribute("stretchy", "true");
          var s = new Ri("mover", [ap(r.body, e), a]);
          return s.setAttribute("accent", "true"), s;
        }
      }), ka({
        type: "phantom",
        names: ["\\phantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              parser: a
            } = r,
            s = e[0];
          return {
            type: "phantom",
            mode: a.mode,
            body: eg(s)
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = Dg(r.body, e.withPhantom(), !1);
          return a8(a);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = cv(r.body, e);
          return new Ri("mphantom", a);
        }, "mathmlBuilder")
      }), gt("\\hphantom", "\\smash{\\phantom{#1}}"), ka({
        type: "vphantom",
        names: ["\\vphantom"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              parser: a
            } = r,
            s = e[0];
          return {
            type: "vphantom",
            mode: a.mode,
            body: s
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = _i(["inner"], [qu(r.body, e.withPhantom())]),
            s = _i(["fix"], []);
          return _i(["mord", "rlap"], [a, s], e);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = cv(eg(r.body), e),
            s = new Ri("mphantom", a),
            l = new Ri("mpadded", [s]);
          return l.setAttribute("width", "0px"), l;
        }, "mathmlBuilder")
      }), ka({
        type: "raisebox",
        names: ["\\raisebox"],
        props: {
          numArgs: 2,
          argTypes: ["size", "hbox"],
          allowedInText: !0
        },
        handler(r, e) {
          var {
              parser: a
            } = r,
            s = jc(e[0], "size").value,
            l = e[1];
          return {
            type: "raisebox",
            mode: a.mode,
            dy: s,
            body: l
          };
        },
        htmlBuilder(r, e) {
          var a = qu(r.body, e),
            s = Ym(r.dy, e);
          return Bu({
            positionType: "shift",
            positionData: -s,
            children: [{
              type: "elem",
              elem: a
            }]
          });
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mpadded", [ap(r.body, e)]),
            s = r.dy.number + r.dy.unit;
          return a.setAttribute("voffset", s), a;
        }
      }), ka({
        type: "internal",
        names: ["\\relax"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          allowedInArgument: !0
        },
        handler(r) {
          var {
            parser: e
          } = r;
          return {
            type: "internal",
            mode: e.mode
          };
        }
      }), ka({
        type: "rule",
        names: ["\\rule"],
        props: {
          numArgs: 2,
          numOptionalArgs: 1,
          allowedInText: !0,
          allowedInMath: !0,
          argTypes: ["size", "size", "size"]
        },
        handler(r, e, a) {
          var {
              parser: s
            } = r,
            l = a[0],
            u = jc(e[0], "size"),
            p = jc(e[1], "size");
          return {
            type: "rule",
            mode: s.mode,
            shift: l && jc(l, "size").value,
            width: u.value,
            height: p.value
          };
        },
        htmlBuilder(r, e) {
          var a = _i(["mord", "rule"], [], e),
            s = Ym(r.width, e),
            l = Ym(r.height, e),
            u = r.shift ? Ym(r.shift, e) : 0;
          return a.style.borderRightWidth = Wi(s), a.style.borderTopWidth = Wi(l), a.style.bottom = Wi(u), a.width = s, a.height = l + u, a.depth = -u, a.maxFontSize = l * 1.125 * e.sizeMultiplier, a;
        },
        mathmlBuilder(r, e) {
          var a = Ym(r.width, e),
            s = Ym(r.height, e),
            l = r.shift ? Ym(r.shift, e) : 0,
            u = e.color && e.getColor() || "black",
            p = new Ri("mspace");
          p.setAttribute("mathbackground", u), p.setAttribute("width", Wi(a)), p.setAttribute("height", Wi(s));
          var m = new Ri("mpadded", [p]);
          return l >= 0 ? m.setAttribute("height", Wi(l)) : (m.setAttribute("height", Wi(l)), m.setAttribute("depth", Wi(-l))), m.setAttribute("voffset", Wi(l)), m;
        }
      }), i(Ozt, "sizingGroup"), aqt = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], w9r = i((r, e) => {
        var a = e.havingSize(r.size);
        return Ozt(r.body, a, e);
      }, "htmlBuilder"), ka({
        type: "sizing",
        names: aqt,
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler: i((r, e) => {
          var {
              breakOnTokenText: a,
              funcName: s,
              parser: l
            } = r,
            u = l.parseExpression(!1, a);
          return {
            type: "sizing",
            mode: l.mode,
            size: aqt.indexOf(s) + 1,
            body: u
          };
        }, "handler"),
        htmlBuilder: w9r,
        mathmlBuilder: i((r, e) => {
          var a = e.havingSize(r.size),
            s = cv(r.body, a),
            l = new Ri("mstyle", s);
          return l.setAttribute("mathsize", Wi(a.sizeMultiplier)), l;
        }, "mathmlBuilder")
      }), ka({
        type: "smash",
        names: ["\\smash"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1,
          allowedInText: !0
        },
        handler: i((r, e, a) => {
          var {
              parser: s
            } = r,
            l = !1,
            u = !1,
            p = a[0] && jc(a[0], "ordgroup");
          if (p) for (var m = "", b = 0; b < p.body.length; ++b) {
            var g = p.body[b];
            if (m = pge(g).text, m === "t") l = !0;else if (m === "b") u = !0;else {
              l = !1, u = !1;
              break;
            }
          } else l = !0, u = !0;
          var _ = e[0];
          return {
            type: "smash",
            mode: s.mode,
            body: _,
            smashHeight: l,
            smashDepth: u
          };
        }, "handler"),
        htmlBuilder: i((r, e) => {
          var a = _i([], [qu(r.body, e)]);
          if (!r.smashHeight && !r.smashDepth) return a;
          if (r.smashHeight && (a.height = 0), r.smashDepth && (a.depth = 0), r.smashHeight && r.smashDepth) return _i(["mord", "smash"], [a], e);
          if (a.children) for (var s = 0; s < a.children.length; s++) r.smashHeight && (a.children[s].height = 0), r.smashDepth && (a.children[s].depth = 0);
          var l = Bu({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: a
            }]
          });
          return _i(["mord"], [l], e);
        }, "htmlBuilder"),
        mathmlBuilder: i((r, e) => {
          var a = new Ri("mpadded", [ap(r.body, e)]);
          return r.smashHeight && a.setAttribute("height", "0px"), r.smashDepth && a.setAttribute("depth", "0px"), a;
        }, "mathmlBuilder")
      }), ka({
        type: "sqrt",
        names: ["\\sqrt"],
        props: {
          numArgs: 1,
          numOptionalArgs: 1
        },
        handler(r, e, a) {
          var {
              parser: s
            } = r,
            l = a[0],
            u = e[0];
          return {
            type: "sqrt",
            mode: s.mode,
            body: u,
            index: l
          };
        },
        htmlBuilder(r, e) {
          var a = qu(r.body, e.havingCrampedStyle());
          a.height === 0 && (a.height = e.fontMetrics().xHeight), a = fq(a, e);
          var s = e.fontMetrics(),
            l = s.defaultRuleThickness,
            u = l;
          e.style.id < nc.TEXT.id && (u = e.fontMetrics().xHeight);
          var p = l + u / 4,
            m = a.height + a.depth + p + l,
            {
              span: b,
              ruleWidth: g,
              advanceWidth: _
            } = a9r(m, e),
            k = b.height - g;
          k > a.height + a.depth + p && (p = (p + k - a.height - a.depth) / 2);
          var x = b.height - a.height - p - g;
          a.style.paddingLeft = Wi(_);
          var C = Bu({
            positionType: "firstBaseline",
            children: [{
              type: "elem",
              elem: a,
              wrapperClasses: ["svg-align"]
            }, {
              type: "kern",
              size: -(a.height + x)
            }, {
              type: "elem",
              elem: b
            }, {
              type: "kern",
              size: g
            }]
          });
          if (r.index) {
            var E = e.havingStyle(nc.SCRIPTSCRIPT),
              A = qu(r.index, E, e),
              $ = .6 * (C.height - C.depth),
              I = Bu({
                positionType: "shift",
                positionData: -$,
                children: [{
                  type: "elem",
                  elem: A
                }]
              }),
              R = _i(["root"], [I]);
            return _i(["mord", "sqrt"], [R, C], e);
          } else return _i(["mord", "sqrt"], [C], e);
        },
        mathmlBuilder(r, e) {
          var {
            body: a,
            index: s
          } = r;
          return s ? new Ri("mroot", [ap(a, e), ap(s, e)]) : new Ri("msqrt", [ap(a, e)]);
        }
      }), oqt = {
        display: nc.DISPLAY,
        text: nc.TEXT,
        script: nc.SCRIPT,
        scriptscript: nc.SCRIPTSCRIPT
      }, ka({
        type: "styling",
        names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
        props: {
          numArgs: 0,
          allowedInText: !0,
          primitive: !0
        },
        handler(r, e) {
          var {
              breakOnTokenText: a,
              funcName: s,
              parser: l
            } = r,
            u = l.parseExpression(!0, a),
            p = s.slice(1, s.length - 5);
          return {
            type: "styling",
            mode: l.mode,
            style: p,
            body: u
          };
        },
        htmlBuilder(r, e) {
          var a = oqt[r.style],
            s = e.havingStyle(a).withFont("");
          return Ozt(r.body, s, e);
        },
        mathmlBuilder(r, e) {
          var a = oqt[r.style],
            s = e.havingStyle(a),
            l = cv(r.body, s),
            u = new Ri("mstyle", l),
            p = {
              display: ["0", "true"],
              text: ["0", "false"],
              script: ["1", "false"],
              scriptscript: ["2", "false"]
            },
            m = p[r.style];
          return u.setAttribute("scriptlevel", m[0]), u.setAttribute("displaystyle", m[1]), u;
        }
      }), _9r = i(function (e, a) {
        var s = e.base;
        if (s) {
          if (s.type === "op") {
            var l = s.limits && (a.style.size === nc.DISPLAY.size || s.alwaysHandleSupSub);
            return l ? hq : null;
          } else if (s.type === "operatorname") {
            var u = s.alwaysHandleSupSub && (a.style.size === nc.DISPLAY.size || s.limits);
            return u ? iqt : null;
          } else {
            if (s.type === "accent") return t8(s.base) ? gje : null;
            if (s.type === "horizBrace") {
              var p = !e.sub;
              return p === s.isOver ? eqt : null;
            } else return null;
          }
        } else return null;
      }, "htmlBuilderDelegate"), PP({
        type: "supsub",
        htmlBuilder(r, e) {
          var a = _9r(r, e);
          if (a) return a(r, e);
          var {
              base: s,
              sup: l,
              sub: u
            } = r,
            p = qu(s, e),
            m,
            b,
            g = e.fontMetrics(),
            _ = 0,
            k = 0,
            x = s && t8(s);
          if (l) {
            var C = e.havingStyle(e.style.sup());
            m = qu(l, C, e), x || (_ = p.height - C.fontMetrics().supDrop * C.sizeMultiplier / e.sizeMultiplier);
          }
          if (u) {
            var E = e.havingStyle(e.style.sub());
            b = qu(u, E, e), x || (k = p.depth + E.fontMetrics().subDrop * E.sizeMultiplier / e.sizeMultiplier);
          }
          var A;
          e.style === nc.DISPLAY ? A = g.sup1 : e.style.cramped ? A = g.sup3 : A = g.sup2;
          var $ = e.sizeMultiplier,
            I = Wi(.5 / g.ptPerEm / $),
            R = null;
          if (b) {
            var M = r.base && r.base.type === "op" && r.base.name && (r.base.name === "\\oiint" || r.base.name === "\\oiiint");
            (p instanceof ov || M) && (R = Wi(-p.italic));
          }
          var P;
          if (m && b) {
            _ = Math.max(_, A, m.depth + .25 * g.xHeight), k = Math.max(k, g.sub2);
            var j = g.defaultRuleThickness,
              L = 4 * j;
            if (_ - m.depth - (b.height - k) < L) {
              k = L - (_ - m.depth) + b.height;
              var z = .8 * g.xHeight - (_ - m.depth);
              z > 0 && (_ += z, k -= z);
            }
            var B = [{
              type: "elem",
              elem: b,
              shift: k,
              marginRight: I,
              marginLeft: R
            }, {
              type: "elem",
              elem: m,
              shift: -_,
              marginRight: I
            }];
            P = Bu({
              positionType: "individualShift",
              children: B
            });
          } else if (b) {
            k = Math.max(k, g.sub1, b.height - .8 * g.xHeight);
            var F = [{
              type: "elem",
              elem: b,
              marginLeft: R,
              marginRight: I
            }];
            P = Bu({
              positionType: "shift",
              positionData: k,
              children: F
            });
          } else if (m) _ = Math.max(_, A, m.depth + .25 * g.xHeight), P = Bu({
            positionType: "shift",
            positionData: -_,
            children: [{
              type: "elem",
              elem: m,
              marginRight: I
            }]
          });else throw new Error("supsub must have either sup or sub.");
          var q = mje(p, "right") || "mord";
          return _i([q], [p, _i(["msupsub"], [P])], e);
        },
        mathmlBuilder(r, e) {
          var a = !1,
            s,
            l;
          r.base && r.base.type === "horizBrace" && (l = !!r.sup, l === r.base.isOver && (a = !0, s = r.base.isOver)), r.base && (r.base.type === "op" || r.base.type === "operatorname") && (r.base.parentIsSupSub = !0);
          var u = [ap(r.base, e)];
          r.sub && u.push(ap(r.sub, e)), r.sup && u.push(ap(r.sup, e));
          var p;
          if (a) p = s ? "mover" : "munder";else if (r.sub) {
            if (r.sup) {
              var g = r.base;
              g && g.type === "op" && g.limits && e.style === nc.DISPLAY || g && g.type === "operatorname" && g.alwaysHandleSupSub && (e.style === nc.DISPLAY || g.limits) ? p = "munderover" : p = "msubsup";
            } else {
              var b = r.base;
              b && b.type === "op" && b.limits && (e.style === nc.DISPLAY || b.alwaysHandleSupSub) || b && b.type === "operatorname" && b.alwaysHandleSupSub && (b.limits || e.style === nc.DISPLAY) ? p = "munder" : p = "msub";
            }
          } else {
            var m = r.base;
            m && m.type === "op" && m.limits && (e.style === nc.DISPLAY || m.alwaysHandleSupSub) || m && m.type === "operatorname" && m.alwaysHandleSupSub && (m.limits || e.style === nc.DISPLAY) ? p = "mover" : p = "msup";
          }
          return new Ri(p, u);
        }
      }), PP({
        type: "atom",
        htmlBuilder(r, e) {
          return cje(r.text, r.mode, e, ["m" + r.family]);
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mo", [y3(r.text, r.mode)]);
          if (r.family === "bin") {
            var s = hje(r, e);
            s === "bold-italic" && a.setAttribute("mathvariant", s);
          } else r.family === "punct" ? a.setAttribute("separator", "true") : (r.family === "open" || r.family === "close") && a.setAttribute("stretchy", "false");
          return a;
        }
      }), sqt = {
        mi: "italic",
        mn: "normal",
        mtext: "normal"
      }, PP({
        type: "mathord",
        htmlBuilder(r, e) {
          return Sge(r, e, "mathord");
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mi", [y3(r.text, r.mode, e)]),
            s = hje(r, e) || "italic";
          return s !== sqt[a.type] && a.setAttribute("mathvariant", s), a;
        }
      }), PP({
        type: "textord",
        htmlBuilder(r, e) {
          return Sge(r, e, "textord");
        },
        mathmlBuilder(r, e) {
          var a = y3(r.text, r.mode, e),
            s = hje(r, e) || "normal",
            l;
          return r.mode === "text" ? l = new Ri("mtext", [a]) : /[0-9]/.test(r.text) ? l = new Ri("mn", [a]) : r.text === "\\prime" ? l = new Ri("mo", [a]) : l = new Ri("mi", [a]), s !== sqt[l.type] && l.setAttribute("mathvariant", s), l;
        }
      }), Tje = {
        "\\nobreak": "nobreak",
        "\\allowbreak": "allowbreak"
      }, $je = {
        " ": {},
        "\\ ": {},
        "~": {
          className: "nobreak"
        },
        "\\space": {},
        "\\nobreakspace": {
          className: "nobreak"
        }
      }, PP({
        type: "spacing",
        htmlBuilder(r, e) {
          if ($je.hasOwnProperty(r.text)) {
            var a = $je[r.text].className || "";
            if (r.mode === "text") {
              var s = Sge(r, e, "textord");
              return s.classes.push(a), s;
            } else return _i(["mspace", a], [cje(r.text, r.mode, e)], e);
          } else {
            if (Tje.hasOwnProperty(r.text)) return _i(["mspace", Tje[r.text]], [], e);
            throw new Fi('Unknown type of space "' + r.text + '"');
          }
        },
        mathmlBuilder(r, e) {
          var a;
          if ($je.hasOwnProperty(r.text)) a = new Ri("mtext", [new tg("\xA0")]);else {
            if (Tje.hasOwnProperty(r.text)) return new Ri("mspace");
            throw new Fi('Unknown type of space "' + r.text + '"');
          }
          return a;
        }
      }), cqt = i(() => {
        var r = new Ri("mtd", []);
        return r.setAttribute("width", "50%"), r;
      }, "pad"), PP({
        type: "tag",
        mathmlBuilder(r, e) {
          var a = new Ri("mtable", [new Ri("mtr", [cqt(), new Ri("mtd", [y$(r.body, e)]), cqt(), new Ri("mtd", [y$(r.tag, e)])])]);
          return a.setAttribute("width", "100%"), a;
        }
      }), lqt = {
        "\\text": void 0,
        "\\textrm": "textrm",
        "\\textsf": "textsf",
        "\\texttt": "texttt",
        "\\textnormal": "textrm"
      }, uqt = {
        "\\textbf": "textbf",
        "\\textmd": "textmd"
      }, v9r = {
        "\\textit": "textit",
        "\\textup": "textup"
      }, dqt = i((r, e) => {
        var a = r.font;
        if (a) {
          if (lqt[a]) return e.withTextFontFamily(lqt[a]);
          if (uqt[a]) return e.withTextFontWeight(uqt[a]);
          if (a === "\\emph") return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
        } else return e;
        return e.withTextFontShape(v9r[a]);
      }, "optionsWithFont"), ka({
        type: "text",
        names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"],
        props: {
          numArgs: 1,
          argTypes: ["text"],
          allowedInArgument: !0,
          allowedInText: !0
        },
        handler(r, e) {
          var {
              parser: a,
              funcName: s
            } = r,
            l = e[0];
          return {
            type: "text",
            mode: a.mode,
            body: eg(l),
            font: s
          };
        },
        htmlBuilder(r, e) {
          var a = dqt(r, e),
            s = Dg(r.body, a, !0);
          return _i(["mord", "text"], s, a);
        },
        mathmlBuilder(r, e) {
          var a = dqt(r, e);
          return y$(r.body, a);
        }
      }), ka({
        type: "underline",
        names: ["\\underline"],
        props: {
          numArgs: 1,
          allowedInText: !0
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "underline",
            mode: a.mode,
            body: e[0]
          };
        },
        htmlBuilder(r, e) {
          var a = qu(r.body, e),
            s = mq("underline-line", e),
            l = e.fontMetrics().defaultRuleThickness,
            u = Bu({
              positionType: "top",
              positionData: a.height,
              children: [{
                type: "kern",
                size: l
              }, {
                type: "elem",
                elem: s
              }, {
                type: "kern",
                size: 3 * l
              }, {
                type: "elem",
                elem: a
              }]
            });
          return _i(["mord", "underline"], [u], e);
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mo", [new tg("\u203E")]);
          a.setAttribute("stretchy", "true");
          var s = new Ri("munder", [ap(r.body, e), a]);
          return s.setAttribute("accentunder", "true"), s;
        }
      }), ka({
        type: "vcenter",
        names: ["\\vcenter"],
        props: {
          numArgs: 1,
          argTypes: ["original"],
          allowedInText: !1
        },
        handler(r, e) {
          var {
            parser: a
          } = r;
          return {
            type: "vcenter",
            mode: a.mode,
            body: e[0]
          };
        },
        htmlBuilder(r, e) {
          var a = qu(r.body, e),
            s = e.fontMetrics().axisHeight,
            l = .5 * (a.height - s - (a.depth + s));
          return Bu({
            positionType: "shift",
            positionData: l,
            children: [{
              type: "elem",
              elem: a
            }]
          });
        },
        mathmlBuilder(r, e) {
          var a = new Ri("mpadded", [ap(r.body, e)], ["vcenter"]);
          return new Ri("mrow", [a]);
        }
      }), ka({
        type: "verb",
        names: ["\\verb"],
        props: {
          numArgs: 0,
          allowedInText: !0
        },
        handler(r, e, a) {
          throw new Fi("\\verb ended by end of line instead of matching delimiter");
        },
        htmlBuilder(r, e) {
          for (var a = pqt(r), s = [], l = e.havingStyle(e.style.text()), u = 0; u < a.length; u++) {
            var p = a[u];
            p === "~" && (p = "\\textasciitilde"), s.push(Zy(p, "Typewriter-Regular", r.mode, l, ["mord", "texttt"]));
          }
          return _i(["mord", "text"].concat(l.sizingClasses(e)), lBt(s), l);
        },
        mathmlBuilder(r, e) {
          var a = new tg(pqt(r)),
            s = new Ri("mtext", [a]);
          return s.setAttribute("mathvariant", "monospace"), s;
        }
      }), pqt = i(r => r.body.replace(/ /g, r.star ? "\u2423" : "\xA0"), "makeVerb"), w$ = mBt, mqt = `[ \r
	]`, k9r = "\\\\[a-zA-Z@]+", x9r = "\\\\[^\uD800-\uDFFF]", C9r = "(" + k9r + ")" + mqt + "*", S9r = `\\\\(
|[ \r	]+
?)[ \r	]*`, Ije = "[\u0300-\u036F]", E9r = new RegExp(Ije + "+$"), A9r = "(" + mqt + "+)|" + (S9r + "|") + "([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]" + (Ije + "*") + "|[\uD800-\uDBFF][\uDC00-\uDFFF]" + (Ije + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + C9r) + ("|" + x9r + ")"), fqt = class {
        constructor(e, a) {
          this.input = e, this.settings = a, this.tokenRegex = new RegExp(A9r, "g"), this.catcodes = {
            "%": 14,
            "~": 13
          };
        }
        setCatcode(e, a) {
          this.catcodes[e] = a;
        }
        lex() {
          var e = this.input,
            a = this.tokenRegex.lastIndex;
          if (a === e.length) return new J4("EOF", new w3(this, a, a));
          var s = this.tokenRegex.exec(e);
          if (s === null || s.index !== a) throw new Fi("Unexpected character: '" + e[a] + "'", new J4(e[a], new w3(this, a, a + 1)));
          var l = s[6] || s[3] || (s[2] ? "\\ " : " ");
          if (this.catcodes[l] === 14) {
            var u = e.indexOf(`
`, this.tokenRegex.lastIndex);
            return u === -1 ? (this.tokenRegex.lastIndex = e.length, this.settings.reportNonstrict("commentAtEnd", "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")) : this.tokenRegex.lastIndex = u + 1, this.lex();
          }
          return new J4(l, new w3(this, a, this.tokenRegex.lastIndex));
        }
      }, i(fqt, "Lexer"), hqt = fqt, gqt = class {
        constructor(e, a) {
          e === void 0 && (e = {}), a === void 0 && (a = {}), this.current = a, this.builtins = e, this.undefStack = [];
        }
        beginGroup() {
          this.undefStack.push({});
        }
        endGroup() {
          if (this.undefStack.length === 0) throw new Fi("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
          var e = this.undefStack.pop();
          for (var a in e) e.hasOwnProperty(a) && (e[a] == null ? delete this.current[a] : this.current[a] = e[a]);
        }
        endGroups() {
          for (; this.undefStack.length > 0;) this.endGroup();
        }
        has(e) {
          return this.current.hasOwnProperty(e) || this.builtins.hasOwnProperty(e);
        }
        get(e) {
          return this.current.hasOwnProperty(e) ? this.current[e] : this.builtins[e];
        }
        set(e, a, s) {
          if (s === void 0 && (s = !1), s) {
            for (var l = 0; l < this.undefStack.length; l++) delete this.undefStack[l][e];
            this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = a);
          } else {
            var u = this.undefStack[this.undefStack.length - 1];
            u && !u.hasOwnProperty(e) && (u[e] = this.current[e]);
          }
          a == null ? delete this.current[e] : this.current[e] = a;
        }
      }, i(gqt, "Namespace"), T9r = gqt, $9r = UBt, gt("\\noexpand", function (r) {
        var e = r.popToken();
        return r.isExpandable(e.text) && (e.noexpand = !0, e.treatAsRelax = !0), {
          tokens: [e],
          numArgs: 0
        };
      }), gt("\\expandafter", function (r) {
        var e = r.popToken();
        return r.expandOnce(!0), {
          tokens: [e],
          numArgs: 0
        };
      }), gt("\\@firstoftwo", function (r) {
        var e = r.consumeArgs(2);
        return {
          tokens: e[0],
          numArgs: 0
        };
      }), gt("\\@secondoftwo", function (r) {
        var e = r.consumeArgs(2);
        return {
          tokens: e[1],
          numArgs: 0
        };
      }), gt("\\@ifnextchar", function (r) {
        var e = r.consumeArgs(3);
        r.consumeSpaces();
        var a = r.future();
        return e[0].length === 1 && e[0][0].text === a.text ? {
          tokens: e[1],
          numArgs: 0
        } : {
          tokens: e[2],
          numArgs: 0
        };
      }), gt("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}"), gt("\\TextOrMath", function (r) {
        var e = r.consumeArgs(2);
        return r.mode === "text" ? {
          tokens: e[0],
          numArgs: 0
        } : {
          tokens: e[1],
          numArgs: 0
        };
      }), bqt = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9,
        a: 10,
        A: 10,
        b: 11,
        B: 11,
        c: 12,
        C: 12,
        d: 13,
        D: 13,
        e: 14,
        E: 14,
        f: 15,
        F: 15
      }, gt("\\char", function (r) {
        var e = r.popToken(),
          a,
          s = 0;
        if (e.text === "'") a = 8, e = r.popToken();else if (e.text === '"') a = 16, e = r.popToken();else if (e.text === "`") {
          if (e = r.popToken(), e.text[0] === "\\") s = e.text.charCodeAt(1);else {
            if (e.text === "EOF") throw new Fi("\\char` missing argument");
            s = e.text.charCodeAt(0);
          }
        } else a = 10;
        if (a) {
          if (s = bqt[e.text], s == null || s >= a) throw new Fi("Invalid base-" + a + " digit " + e.text);
          for (var l; (l = bqt[r.future().text]) != null && l < a;) s *= a, s += l, r.popToken();
        }
        return "\\@char{" + s + "}";
      }), Nje = i((r, e, a, s) => {
        var l = r.consumeArg().tokens;
        if (l.length !== 1) throw new Fi("\\newcommand's first argument must be a macro name");
        var u = l[0].text,
          p = r.isDefined(u);
        if (p && !e) throw new Fi("\\newcommand{" + u + "} attempting to redefine " + (u + "; use \\renewcommand"));
        if (!p && !a) throw new Fi("\\renewcommand{" + u + "} when command " + u + " does not yet exist; use \\newcommand");
        var m = 0;
        if (l = r.consumeArg().tokens, l.length === 1 && l[0].text === "[") {
          for (var b = "", g = r.expandNextToken(); g.text !== "]" && g.text !== "EOF";) b += g.text, g = r.expandNextToken();
          if (!b.match(/^\s*[0-9]+\s*$/)) throw new Fi("Invalid number of arguments: " + b);
          m = parseInt(b), l = r.consumeArg().tokens;
        }
        return p && s || r.macros.set(u, {
          tokens: l,
          numArgs: m
        }), "";
      }, "newcommand"), gt("\\newcommand", r => Nje(r, !1, !0, !1)), gt("\\renewcommand", r => Nje(r, !0, !1, !1)), gt("\\providecommand", r => Nje(r, !0, !0, !0)), gt("\\message", r => {
        var e = r.consumeArgs(1)[0];
        return console.log(e.reverse().map(a => a.text).join("")), "";
      }), gt("\\errmessage", r => {
        var e = r.consumeArgs(1)[0];
        return console.error(e.reverse().map(a => a.text).join("")), "";
      }), gt("\\show", r => {
        var e = r.popToken(),
          a = e.text;
        return console.log(e, r.macros.get(a), w$[a], mm.math[a], mm.text[a]), "";
      }), gt("\\bgroup", "{"), gt("\\egroup", "}"), gt("~", "\\nobreakspace"), gt("\\lq", "`"), gt("\\rq", "'"), gt("\\aa", "\\r a"), gt("\\AA", "\\r A"), gt("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`\xA9}"), gt("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"), gt("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}"), gt("\u212C", "\\mathscr{B}"), gt("\u2130", "\\mathscr{E}"), gt("\u2131", "\\mathscr{F}"), gt("\u210B", "\\mathscr{H}"), gt("\u2110", "\\mathscr{I}"), gt("\u2112", "\\mathscr{L}"), gt("\u2133", "\\mathscr{M}"), gt("\u211B", "\\mathscr{R}"), gt("\u212D", "\\mathfrak{C}"), gt("\u210C", "\\mathfrak{H}"), gt("\u2128", "\\mathfrak{Z}"), gt("\\Bbbk", "\\Bbb{k}"), gt("\\llap", "\\mathllap{\\textrm{#1}}"), gt("\\rlap", "\\mathrlap{\\textrm{#1}}"), gt("\\clap", "\\mathclap{\\textrm{#1}}"), gt("\\mathstrut", "\\vphantom{(}"), gt("\\underbar", "\\underline{\\text{#1}}"), gt("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}'), gt("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}"), gt("\\ne", "\\neq"), gt("\u2260", "\\neq"), gt("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}"), gt("\u2209", "\\notin"), gt("\u2258", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}"), gt("\u2259", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}"), gt("\u225A", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}"), gt("\u225B", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}"), gt("\u225D", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}"), gt("\u225E", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}"), gt("\u225F", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}"), gt("\u27C2", "\\perp"), gt("\u203C", "\\mathclose{!\\mkern-0.8mu!}"), gt("\u220C", "\\notni"), gt("\u231C", "\\ulcorner"), gt("\u231D", "\\urcorner"), gt("\u231E", "\\llcorner"), gt("\u231F", "\\lrcorner"), gt("\xA9", "\\copyright"), gt("\xAE", "\\textregistered"), gt("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}'), gt("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}'), gt("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}'), gt("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}'), gt("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}"), gt("\u22EE", "\\vdots"), gt("\\varGamma", "\\mathit{\\Gamma}"), gt("\\varDelta", "\\mathit{\\Delta}"), gt("\\varTheta", "\\mathit{\\Theta}"), gt("\\varLambda", "\\mathit{\\Lambda}"), gt("\\varXi", "\\mathit{\\Xi}"), gt("\\varPi", "\\mathit{\\Pi}"), gt("\\varSigma", "\\mathit{\\Sigma}"), gt("\\varUpsilon", "\\mathit{\\Upsilon}"), gt("\\varPhi", "\\mathit{\\Phi}"), gt("\\varPsi", "\\mathit{\\Psi}"), gt("\\varOmega", "\\mathit{\\Omega}"), gt("\\substack", "\\begin{subarray}{c}#1\\end{subarray}"), gt("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"), gt("\\boxed", "\\fbox{$\\displaystyle{#1}$}"), gt("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;"), gt("\\implies", "\\DOTSB\\;\\Longrightarrow\\;"), gt("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;"), gt("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"), gt("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}"), yqt = {
        ",": "\\dotsc",
        "\\not": "\\dotsb",
        "+": "\\dotsb",
        "=": "\\dotsb",
        "<": "\\dotsb",
        ">": "\\dotsb",
        "-": "\\dotsb",
        "*": "\\dotsb",
        ":": "\\dotsb",
        "\\DOTSB": "\\dotsb",
        "\\coprod": "\\dotsb",
        "\\bigvee": "\\dotsb",
        "\\bigwedge": "\\dotsb",
        "\\biguplus": "\\dotsb",
        "\\bigcap": "\\dotsb",
        "\\bigcup": "\\dotsb",
        "\\prod": "\\dotsb",
        "\\sum": "\\dotsb",
        "\\bigotimes": "\\dotsb",
        "\\bigoplus": "\\dotsb",
        "\\bigodot": "\\dotsb",
        "\\bigsqcup": "\\dotsb",
        "\\And": "\\dotsb",
        "\\longrightarrow": "\\dotsb",
        "\\Longrightarrow": "\\dotsb",
        "\\longleftarrow": "\\dotsb",
        "\\Longleftarrow": "\\dotsb",
        "\\longleftrightarrow": "\\dotsb",
        "\\Longleftrightarrow": "\\dotsb",
        "\\mapsto": "\\dotsb",
        "\\longmapsto": "\\dotsb",
        "\\hookrightarrow": "\\dotsb",
        "\\doteq": "\\dotsb",
        "\\mathbin": "\\dotsb",
        "\\mathrel": "\\dotsb",
        "\\relbar": "\\dotsb",
        "\\Relbar": "\\dotsb",
        "\\xrightarrow": "\\dotsb",
        "\\xleftarrow": "\\dotsb",
        "\\DOTSI": "\\dotsi",
        "\\int": "\\dotsi",
        "\\oint": "\\dotsi",
        "\\iint": "\\dotsi",
        "\\iiint": "\\dotsi",
        "\\iiiint": "\\dotsi",
        "\\idotsint": "\\dotsi",
        "\\DOTSX": "\\dotsx"
      }, I9r = new Set(["bin", "rel"]), gt("\\dots", function (r) {
        var e = "\\dotso",
          a = r.expandAfterFuture().text;
        return a in yqt ? e = yqt[a] : (a.slice(0, 4) === "\\not" || a in mm.math && I9r.has(mm.math[a].group)) && (e = "\\dotsb"), e;
      })