Sqt = class Ddi {
        constructor(e, a) {
          this.mode = "math", this.gullet = new N9r(e, a, this.mode), this.settings = a, this.leftrightDepth = 0, this.nextToken = null;
        }
        expect(e, a) {
          if (a === void 0 && (a = !0), this.fetch().text !== e) throw new Fi("Expected '" + e + "', got '" + this.fetch().text + "'", this.fetch());
          a && this.consume();
        }
        consume() {
          this.nextToken = null;
        }
        fetch() {
          return this.nextToken == null && (this.nextToken = this.gullet.expandNextToken()), this.nextToken;
        }
        switchMode(e) {
          this.mode = e, this.gullet.switchMode(e);
        }
        parse() {
          this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
          try {
            var e = this.parseExpression(!1);
            return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), e;
          } finally {
            this.gullet.endGroups();
          }
        }
        subparse(e) {
          var a = this.nextToken;
          this.consume(), this.gullet.pushToken(new J4("}")), this.gullet.pushTokens(e);
          var s = this.parseExpression(!1);
          return this.expect("}"), this.nextToken = a, s;
        }
        parseExpression(e, a) {
          for (var s = [];;) {
            this.mode === "math" && this.consumeSpaces();
            var l = this.fetch();
            if (Ddi.endOfExpression.has(l.text) || a && l.text === a || e && w$[l.text] && w$[l.text].infix) break;
            var u = this.parseAtom(a);
            if (u) {
              if (u.type === "internal") continue;
            } else break;
            s.push(u);
          }
          return this.mode === "text" && this.formLigatures(s), this.handleInfixNodes(s);
        }
        handleInfixNodes(e) {
          for (var a = -1, s, l = 0; l < e.length; l++) {
            var u = e[l];
            if (u.type === "infix") {
              if (a !== -1) throw new Fi("only one infix operator per group", u.token);
              a = l, s = u.replaceWith;
            }
          }
          if (a !== -1 && s) {
            var p,
              m,
              b = e.slice(0, a),
              g = e.slice(a + 1);
            b.length === 1 && b[0].type === "ordgroup" ? p = b[0] : p = {
              type: "ordgroup",
              mode: this.mode,
              body: b
            }, g.length === 1 && g[0].type === "ordgroup" ? m = g[0] : m = {
              type: "ordgroup",
              mode: this.mode,
              body: g
            };
            var _;
            return s === "\\\\abovefrac" ? _ = this.callFunction(s, [p, e[a], m], []) : _ = this.callFunction(s, [p, m], []), [_];
          } else return e;
        }
        handleSupSubscript(e) {
          var a = this.fetch(),
            s = a.text;
          this.consume(), this.consumeSpaces();
          var l;
          do {
            var u;
            l = this.parseGroup(e);
          } while (((u = l) == null ? void 0 : u.type) === "internal");
          if (!l) throw new Fi("Expected group after '" + s + "'", a);
          return l;
        }
        formatUnsupportedCmd(e) {
          for (var a = [], s = 0; s < e.length; s++) a.push({
            type: "textord",
            mode: "text",
            text: e[s]
          });
          var l = {
              type: "text",
              mode: this.mode,
              body: a
            },
            u = {
              type: "color",
              mode: this.mode,
              color: this.settings.errorColor,
              body: [l]
            };
          return u;
        }
        parseAtom(e) {
          var a = this.parseGroup("atom", e);
          if (a?.type === "internal" || this.mode === "text") return a;
          for (var s, l;;) {
            this.consumeSpaces();
            var u = this.fetch();
            if (u.text === "\\limits" || u.text === "\\nolimits") {
              if (a && a.type === "op") {
                var p = u.text === "\\limits";
                a.limits = p, a.alwaysHandleSupSub = !0;
              } else if (a && a.type === "operatorname") a.alwaysHandleSupSub && (a.limits = u.text === "\\limits");else throw new Fi("Limit controls must follow a math operator", u);
              this.consume();
            } else if (u.text === "^") {
              if (s) throw new Fi("Double superscript", u);
              s = this.handleSupSubscript("superscript");
            } else if (u.text === "_") {
              if (l) throw new Fi("Double subscript", u);
              l = this.handleSupSubscript("subscript");
            } else if (u.text === "'") {
              if (s) throw new Fi("Double superscript", u);
              var m = {
                  type: "textord",
                  mode: this.mode,
                  text: "\\prime"
                },
                b = [m];
              for (this.consume(); this.fetch().text === "'";) b.push(m), this.consume();
              this.fetch().text === "^" && b.push(this.handleSupSubscript("superscript")), s = {
                type: "ordgroup",
                mode: this.mode,
                body: b
              };
            } else if (Fge[u.text]) {
              var g = xqt.test(u.text),
                _ = [];
              for (_.push(new J4(Fge[u.text])), this.consume();;) {
                var k = this.fetch().text;
                if (!Fge[k] || xqt.test(k) !== g) break;
                _.unshift(new J4(Fge[k])), this.consume();
              }
              var x = this.subparse(_);
              g ? l = {
                type: "ordgroup",
                mode: "math",
                body: x
              } : s = {
                type: "ordgroup",
                mode: "math",
                body: x
              };
            } else break;
          }
          return s || l ? {
            type: "supsub",
            mode: this.mode,
            base: a,
            sup: s,
            sub: l
          } : a;
        }
        parseFunction(e, a) {
          var s = this.fetch(),
            l = s.text,
            u = w$[l];
          if (!u) return null;
          if (this.consume(), a && a !== "atom" && !u.allowedInArgument) throw new Fi("Got function '" + l + "' with no arguments" + (a ? " as " + a : ""), s);
          if (this.mode === "text" && !u.allowedInText) throw new Fi("Can't use function '" + l + "' in text mode", s);
          if (this.mode === "math" && u.allowedInMath === !1) throw new Fi("Can't use function '" + l + "' in math mode", s);
          var {
            args: p,
            optArgs: m
          } = this.parseArguments(l, u);
          return this.callFunction(l, p, m, s, e);
        }
        callFunction(e, a, s, l, u) {
          var p = {
              funcName: e,
              parser: this,
              token: l,
              breakOnTokenText: u
            },
            m = w$[e];
          if (m && m.handler) return m.handler(p, a, s);
          throw new Fi("No function handler for " + e);
        }
        parseArguments(e, a) {
          var s = a.numArgs + a.numOptionalArgs;
          if (s === 0) return {
            args: [],
            optArgs: []
          };
          for (var l = [], u = [], p = 0; p < s; p++) {
            var m = a.argTypes && a.argTypes[p],
              b = p < a.numOptionalArgs;
            ("primitive" in a && a.primitive && m == null || a.type === "sqrt" && p === 1 && u[0] == null) && (m = "primitive");
            var g = this.parseGroupOfType("argument to '" + e + "'", m, b);
            if (b) u.push(g);else if (g != null) l.push(g);else throw new Fi("Null argument, please report this as a bug");
          }
          return {
            args: l,
            optArgs: u
          };
        }
        parseGroupOfType(e, a, s) {
          switch (a) {
            case "color":
              return this.parseColorGroup(s);
            case "size":
              return this.parseSizeGroup(s);
            case "url":
              return this.parseUrlGroup(s);
            case "math":
            case "text":
              return this.parseArgumentGroup(s, a);
            case "hbox":
              {
                var l = this.parseArgumentGroup(s, "text");
                return l != null ? {
                  type: "styling",
                  mode: l.mode,
                  body: [l],
                  style: "text"
                } : null;
              }
            case "raw":
              {
                var u = this.parseStringGroup("raw", s);
                return u != null ? {
                  type: "raw",
                  mode: "text",
                  string: u.text
                } : null;
              }
            case "primitive":
              {
                if (s) throw new Fi("A primitive argument cannot be optional");
                var p = this.parseGroup(e);
                if (p == null) throw new Fi("Expected group as " + e, this.fetch());
                return p;
              }
            case "original":
            case null:
            case void 0:
              return this.parseArgumentGroup(s);
            default:
              throw new Fi("Unknown group type as " + e, this.fetch());
          }
        }
        consumeSpaces() {
          for (; this.fetch().text === " ";) this.consume();
        }
        parseStringGroup(e, a) {
          var s = this.gullet.scanArgument(a);
          if (s == null) return null;
          for (var l = "", u; (u = this.fetch()).text !== "EOF";) l += u.text, this.consume();
          return this.consume(), s.text = l, s;
        }
        parseRegexGroup(e, a) {
          for (var s = this.fetch(), l = s, u = "", p; (p = this.fetch()).text !== "EOF" && e.test(u + p.text);) l = p, u += l.text, this.consume();
          if (u === "") throw new Fi("Invalid " + a + ": '" + s.text + "'", s);
          return s.range(l, u);
        }
        parseColorGroup(e) {
          var a = this.parseStringGroup("color", e);
          if (a == null) return null;
          var s = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(a.text);
          if (!s) throw new Fi("Invalid color: '" + a.text + "'", a);
          var l = s[0];
          return /^[0-9a-f]{6}$/i.test(l) && (l = "#" + l), {
            type: "color-token",
            mode: this.mode,
            color: l
          };
        }
        parseSizeGroup(e) {
          var a,
            s = !1;
          if (this.gullet.consumeSpaces(), !e && this.gullet.future().text !== "{" ? a = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : a = this.parseStringGroup("size", e), !a) return null;
          !e && a.text.length === 0 && (a.text = "0pt", s = !0);
          var l = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(a.text);
          if (!l) throw new Fi("Invalid size: '" + a.text + "'", a);
          var u = {
            number: +(l[1] + l[2]),
            unit: l[3]
          };
          if (!Wzt(u)) throw new Fi("Invalid unit: '" + u.unit + "'", a);
          return {
            type: "size",
            mode: this.mode,
            value: u,
            isBlank: s
          };
        }
        parseUrlGroup(e) {
          this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
          var a = this.parseStringGroup("url", e);
          if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), a == null) return null;
          var s = a.text.replace(/\\([#$%&~_^{}])/g, "$1");
          return {
            type: "url",
            mode: this.mode,
            url: s
          };
        }
        parseArgumentGroup(e, a) {
          var s = this.gullet.scanArgument(e);
          if (s == null) return null;
          var l = this.mode;
          a && this.switchMode(a), this.gullet.beginGroup();
          var u = this.parseExpression(!1, "EOF");
          this.expect("EOF"), this.gullet.endGroup();
          var p = {
            type: "ordgroup",
            mode: this.mode,
            loc: s.loc,
            body: u
          };
          return a && this.switchMode(l), p;
        }
        parseGroup(e, a) {
          var s = this.fetch(),
            l = s.text,
            u;
          if (l === "{" || l === "\\begingroup") {
            this.consume();
            var p = l === "{" ? "}" : "\\endgroup";
            this.gullet.beginGroup();
            var m = this.parseExpression(!1, p),
              b = this.fetch();
            this.expect(p), this.gullet.endGroup(), u = {
              type: "ordgroup",
              mode: this.mode,
              loc: w3.range(s, b),
              body: m,
              semisimple: l === "\\begingroup" || void 0
            };
          } else if (u = this.parseFunction(a, e) || this.parseSymbol(), u == null && l[0] === "\\" && !vqt.hasOwnProperty(l)) {
            if (this.settings.throwOnError) throw new Fi("Undefined control sequence: " + l, s);
            u = this.formatUnsupportedCmd(l), this.consume();
          }
          return u;
        }
        formLigatures(e) {
          for (var a = e.length - 1, s = 0; s < a; ++s) {
            var l = e[s];
            if (l.type === "textord") {
              var u = l.text,
                p = e[s + 1];
              if (!(!p || p.type !== "textord")) {
                if (u === "-" && p.text === "-") {
                  var m = e[s + 2];
                  s + 1 < a && m && m.type === "textord" && m.text === "-" ? (e.splice(s, 3, {
                    type: "textord",
                    mode: "text",
                    loc: w3.range(l, m),
                    text: "---"
                  }), a -= 2) : (e.splice(s, 2, {
                    type: "textord",
                    mode: "text",
                    loc: w3.range(l, p),
                    text: "--"
                  }), a -= 1);
                }
                (u === "'" || u === "`") && p.text === u && (e.splice(s, 2, {
                  type: "textord",
                  mode: "text",
                  loc: w3.range(l, p),
                  text: u + u
                }), a -= 1);
              }
            }
          }
        }
        parseSymbol() {
          var e = this.fetch(),
            a = e.text;
          if (/^\\verb[^a-zA-Z]/.test(a)) {
            this.consume();
            var s = a.slice(5),
              l = s.charAt(0) === "*";
            if (l && (s = s.slice(1)), s.length < 2 || s.charAt(0) !== s.slice(-1)) throw new Fi(`\\verb assertion failed --
                    please report what input caused this bug`);
            return s = s.slice(1, -1), {
              type: "verb",
              mode: "text",
              body: s,
              star: l
            };
          }
          Cqt.hasOwnProperty(a[0]) && !mm[this.mode][a[0]] && (this.settings.strict && this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Accented Unicode text character "' + a[0] + '" used in math mode', e), a = Cqt[a[0]] + a.slice(1));
          var u = E9r.exec(a);
          u && (a = a.substring(0, u.index), a === "i" ? a = "\u0131" : a === "j" && (a = "\u0237"));
          var p;
          if (mm[this.mode][a]) {
            this.settings.strict && this.mode === "math" && oje.includes(a) && this.settings.reportNonstrict("unicodeTextInMathMode", 'Latin-1/Unicode text character "' + a[0] + '" used in math mode', e);
            var m = mm[this.mode][a].group,
              b = w3.range(e),
              g;
            if ($7r.hasOwnProperty(m)) {
              var _ = m;
              g = {
                type: "atom",
                mode: this.mode,
                family: _,
                loc: b,
                text: a
              };
            } else g = {
              type: m,
              mode: this.mode,
              loc: b,
              text: a
            };
            p = g;
          } else if (a.charCodeAt(0) >= 128) this.settings.strict && (Rzt(a.charCodeAt(0)) ? this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Unicode text character "' + a[0] + '" used in math mode', e) : this.settings.reportNonstrict("unknownSymbol", 'Unrecognized Unicode character "' + a[0] + '"' + (" (" + a.charCodeAt(0) + ")"), e)), p = {
            type: "textord",
            mode: "text",
            loc: w3.range(e),
            text: a
          };else return null;
          if (this.consume(), u) for (var k = 0; k < u[0].length; k++) {
            var x = u[0][k];
            if (!Mje[x]) throw new Fi("Unknown accent ' " + x + "'", e);
            var C = Mje[x][this.mode] || Mje[x].text;
            if (!C) throw new Fi("Accent " + x + " unsupported in " + this.mode + " mode", e);
            p = {
              type: "accent",
              mode: this.mode,
              loc: w3.range(e),
              label: C,
              isStretchy: !1,
              isShifty: !0,
              base: p
            };
          }
          return p;
        }
      }, i(Sqt, "Parser"), Eqt = Sqt, Eqt.endOfExpression = new Set(["}", "\\endgroup", "\\end", "\\right", "&"]), Pje = i(function (e, a) {
        if (!(typeof e == "string" || e instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
        var s = new Eqt(e, a);
        delete s.gullet.macros.current["\\df@tag"];
        var l = s.parse();
        if (delete s.gullet.macros.current["\\current@color"], delete s.gullet.macros.current["\\color"], s.gullet.macros.get("\\df@tag")) {
          if (!a.displayMode) throw new Fi("\\tag works only in display equations");
          l = [{
            type: "tag",
            mode: "text",
            body: l,
            tag: s.subparse([new J4("\\df@tag")])
          }];
        }
        return l;
      }, "parseTree"), Aqt = i(function (e, a, s) {
        a.textContent = "";
        var l = jje(e, s).toNode();
        a.appendChild(l);
      }, "render"), typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), Aqt = i(function () {
        throw new Fi("KaTeX doesn't work in quirks mode.");
      }, "render")), R9r = i(function (e, a) {
        var s = jje(e, a).toMarkup();
        return s;
      }, "renderToString"), M9r = i(function (e, a) {
        var s = new YPe(a);
        return Pje(e, s);
      }, "generateParseTree"), Tqt = i(function (e, a, s) {
        if (s.throwOnError || !(e instanceof Fi)) throw e;
        var l = _i(["katex-error"], [new ov(a)]);
        return l.setAttribute("title", e.toString()), l.setAttribute("style", "color:" + s.errorColor), l;
      }, "renderError"), jje = i(function (e, a) {
        var s = new YPe(a);
        try {
          var l = Pje(e, s);
          return W7r(l, e, s);
        } catch (u) {
          return Tqt(u, e, s);
        }
      }, "renderToDomTree"), P9r = i(function (e, a) {
        var s = new YPe(a);
        try {
          var l = Pje(e, s);
          return H7r(l, e, s);
        } catch (u) {
          return Tqt(u, e, s);
        }
      }, "renderToHTMLTree"), j9r = "0.16.45", L9r = {
        Span: dq,
        Anchor: yge,
        SymbolNode: ov,
        SvgNode: r8,
        PathNode: h$,
        LineNode: tje
      }, Lje = {
        version: j9r,
        render: Aqt,
        renderToString: R9r,
        ParseError: Fi,
        SETTINGS_SCHEMA: XPe,
        __parse: M9r,
        __renderToDomTree: jje,
        __renderToHTMLTree: P9r,
        __setFontMetrics: QCr,
        __defineSymbol: Ee,
        __defineFunction: ka,
        __defineMacro: gt,
        __domTree: L9r
      }