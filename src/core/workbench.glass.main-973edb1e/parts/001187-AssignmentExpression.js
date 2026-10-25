Zya = class Vuy {
        constructor(e, n) {
          this.mode = "math", this.gullet = new $zh(e, n, this.mode), this.settings = n, this.leftrightDepth = 0, this.nextToken = null;
        }
        expect(e, n) {
          if (n === void 0 && (n = !0), this.fetch().text !== e) throw new Lm("Expected '" + e + "', got '" + this.fetch().text + "'", this.fetch());
          n && this.consume();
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
          var n = this.nextToken;
          this.consume(), this.gullet.pushToken(new c2e("}")), this.gullet.pushTokens(e);
          var i = this.parseExpression(!1);
          return this.expect("}"), this.nextToken = n, i;
        }
        parseExpression(e, n) {
          for (var i = [];;) {
            this.mode === "math" && this.consumeSpaces();
            var r = this.fetch();
            if (Vuy.endOfExpression.has(r.text) || n && r.text === n || e && krt[r.text] && krt[r.text].infix) break;
            var s = this.parseAtom(n);
            if (s) {
              if (s.type === "internal") continue;
            } else break;
            i.push(s);
          }
          return this.mode === "text" && this.formLigatures(i), this.handleInfixNodes(i);
        }
        handleInfixNodes(e) {
          for (var n = -1, i, r = 0; r < e.length; r++) {
            var s = e[r];
            if (s.type === "infix") {
              if (n !== -1) throw new Lm("only one infix operator per group", s.token);
              n = r, i = s.replaceWith;
            }
          }
          if (n !== -1 && i) {
            var o,
              a,
              l = e.slice(0, n),
              c = e.slice(n + 1);
            l.length === 1 && l[0].type === "ordgroup" ? o = l[0] : o = {
              type: "ordgroup",
              mode: this.mode,
              body: l
            }, c.length === 1 && c[0].type === "ordgroup" ? a = c[0] : a = {
              type: "ordgroup",
              mode: this.mode,
              body: c
            };
            var u;
            return i === "\\\\abovefrac" ? u = this.callFunction(i, [o, e[n], a], []) : u = this.callFunction(i, [o, a], []), [u];
          } else return e;
        }
        handleSupSubscript(e) {
          var n = this.fetch(),
            i = n.text;
          this.consume(), this.consumeSpaces();
          var r;
          do {
            var s;
            r = this.parseGroup(e);
          } while (((s = r) == null ? void 0 : s.type) === "internal");
          if (!r) throw new Lm("Expected group after '" + i + "'", n);
          return r;
        }
        formatUnsupportedCmd(e) {
          for (var n = [], i = 0; i < e.length; i++) n.push({
            type: "textord",
            mode: "text",
            text: e[i]
          });
          var r = {
              type: "text",
              mode: this.mode,
              body: n
            },
            s = {
              type: "color",
              mode: this.mode,
              color: this.settings.errorColor,
              body: [r]
            };
          return s;
        }
        parseAtom(e) {
          var n = this.parseGroup("atom", e);
          if (n?.type === "internal" || this.mode === "text") return n;
          for (var i, r;;) {
            this.consumeSpaces();
            var s = this.fetch();
            if (s.text === "\\limits" || s.text === "\\nolimits") {
              if (n && n.type === "op") {
                var o = s.text === "\\limits";
                n.limits = o, n.alwaysHandleSupSub = !0;
              } else if (n && n.type === "operatorname") n.alwaysHandleSupSub && (n.limits = s.text === "\\limits");else throw new Lm("Limit controls must follow a math operator", s);
              this.consume();
            } else if (s.text === "^") {
              if (i) throw new Lm("Double superscript", s);
              i = this.handleSupSubscript("superscript");
            } else if (s.text === "_") {
              if (r) throw new Lm("Double subscript", s);
              r = this.handleSupSubscript("subscript");
            } else if (s.text === "'") {
              if (i) throw new Lm("Double superscript", s);
              var a = {
                  type: "textord",
                  mode: this.mode,
                  text: "\\prime"
                },
                l = [a];
              for (this.consume(); this.fetch().text === "'";) l.push(a), this.consume();
              this.fetch().text === "^" && l.push(this.handleSupSubscript("superscript")), i = {
                type: "ordgroup",
                mode: this.mode,
                body: l
              };
            } else if (Qfi[s.text]) {
              var c = Xya.test(s.text),
                u = [];
              for (u.push(new c2e(Qfi[s.text])), this.consume();;) {
                var d = this.fetch().text;
                if (!Qfi[d] || Xya.test(d) !== c) break;
                u.unshift(new c2e(Qfi[d])), this.consume();
              }
              var h = this.subparse(u);
              c ? r = {
                type: "ordgroup",
                mode: "math",
                body: h
              } : i = {
                type: "ordgroup",
                mode: "math",
                body: h
              };
            } else break;
          }
          return i || r ? {
            type: "supsub",
            mode: this.mode,
            base: n,
            sup: i,
            sub: r
          } : n;
        }
        parseFunction(e, n) {
          var i = this.fetch(),
            r = i.text,
            s = krt[r];
          if (!s) return null;
          if (this.consume(), n && n !== "atom" && !s.allowedInArgument) throw new Lm("Got function '" + r + "' with no arguments" + (n ? " as " + n : ""), i);
          if (this.mode === "text" && !s.allowedInText) throw new Lm("Can't use function '" + r + "' in text mode", i);
          if (this.mode === "math" && s.allowedInMath === !1) throw new Lm("Can't use function '" + r + "' in math mode", i);
          var {
            args: o,
            optArgs: a
          } = this.parseArguments(r, s);
          return this.callFunction(r, o, a, i, e);
        }
        callFunction(e, n, i, r, s) {
          var o = {
              funcName: e,
              parser: this,
              token: r,
              breakOnTokenText: s
            },
            a = krt[e];
          if (a && a.handler) return a.handler(o, n, i);
          throw new Lm("No function handler for " + e);
        }
        parseArguments(e, n) {
          var i = n.numArgs + n.numOptionalArgs;
          if (i === 0) return {
            args: [],
            optArgs: []
          };
          for (var r = [], s = [], o = 0; o < i; o++) {
            var a = n.argTypes && n.argTypes[o],
              l = o < n.numOptionalArgs;
            ("primitive" in n && n.primitive && a == null || n.type === "sqrt" && o === 1 && s[0] == null) && (a = "primitive");
            var c = this.parseGroupOfType("argument to '" + e + "'", a, l);
            if (l) s.push(c);else if (c != null) r.push(c);else throw new Lm("Null argument, please report this as a bug");
          }
          return {
            args: r,
            optArgs: s
          };
        }
        parseGroupOfType(e, n, i) {
          switch (n) {
            case "color":
              return this.parseColorGroup(i);
            case "size":
              return this.parseSizeGroup(i);
            case "url":
              return this.parseUrlGroup(i);
            case "math":
            case "text":
              return this.parseArgumentGroup(i, n);
            case "hbox":
              {
                var r = this.parseArgumentGroup(i, "text");
                return r != null ? {
                  type: "styling",
                  mode: r.mode,
                  body: [r],
                  style: "text"
                } : null;
              }
            case "raw":
              {
                var s = this.parseStringGroup("raw", i);
                return s != null ? {
                  type: "raw",
                  mode: "text",
                  string: s.text
                } : null;
              }
            case "primitive":
              {
                if (i) throw new Lm("A primitive argument cannot be optional");
                var o = this.parseGroup(e);
                if (o == null) throw new Lm("Expected group as " + e, this.fetch());
                return o;
              }
            case "original":
            case null:
            case void 0:
              return this.parseArgumentGroup(i);
            default:
              throw new Lm("Unknown group type as " + e, this.fetch());
          }
        }
        consumeSpaces() {
          for (; this.fetch().text === " ";) this.consume();
        }
        parseStringGroup(e, n) {
          var i = this.gullet.scanArgument(n);
          if (i == null) return null;
          for (var r = "", s; (s = this.fetch()).text !== "EOF";) r += s.text, this.consume();
          return this.consume(), i.text = r, i;
        }
        parseRegexGroup(e, n) {
          for (var i = this.fetch(), r = i, s = "", o; (o = this.fetch()).text !== "EOF" && e.test(s + o.text);) r = o, s += r.text, this.consume();
          if (s === "") throw new Lm("Invalid " + n + ": '" + i.text + "'", i);
          return i.range(r, s);
        }
        parseColorGroup(e) {
          var n = this.parseStringGroup("color", e);
          if (n == null) return null;
          var i = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);
          if (!i) throw new Lm("Invalid color: '" + n.text + "'", n);
          var r = i[0];
          return /^[0-9a-f]{6}$/i.test(r) && (r = "#" + r), {
            type: "color-token",
            mode: this.mode,
            color: r
          };
        }
        parseSizeGroup(e) {
          var n,
            i = !1;
          if (this.gullet.consumeSpaces(), !e && this.gullet.future().text !== "{" ? n = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : n = this.parseStringGroup("size", e), !n) return null;
          !e && n.text.length === 0 && (n.text = "0pt", i = !0);
          var r = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);
          if (!r) throw new Lm("Invalid size: '" + n.text + "'", n);
          var s = {
            number: +(r[1] + r[2]),
            unit: r[3]
          };
          if (!Nba(s)) throw new Lm("Invalid unit: '" + s.unit + "'", n);
          return {
            type: "size",
            mode: this.mode,
            value: s,
            isBlank: i
          };
        }
        parseUrlGroup(e) {
          this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
          var n = this.parseStringGroup("url", e);
          if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), n == null) return null;
          var i = n.text.replace(/\\([#$%&~_^{}])/g, "$1");
          return {
            type: "url",
            mode: this.mode,
            url: i
          };
        }
        parseArgumentGroup(e, n) {
          var i = this.gullet.scanArgument(e);
          if (i == null) return null;
          var r = this.mode;
          n && this.switchMode(n), this.gullet.beginGroup();
          var s = this.parseExpression(!1, "EOF");
          this.expect("EOF"), this.gullet.endGroup();
          var o = {
            type: "ordgroup",
            mode: this.mode,
            loc: i.loc,
            body: s
          };
          return n && this.switchMode(r), o;
        }
        parseGroup(e, n) {
          var i = this.fetch(),
            r = i.text,
            s;
          if (r === "{" || r === "\\begingroup") {
            this.consume();
            var o = r === "{" ? "}" : "\\endgroup";
            this.gullet.beginGroup();
            var a = this.parseExpression(!1, o),
              l = this.fetch();
            this.expect(o), this.gullet.endGroup(), s = {
              type: "ordgroup",
              mode: this.mode,
              loc: Q0e.range(i, l),
              body: a,
              semisimple: r === "\\begingroup" || void 0
            };
          } else if (s = this.parseFunction(n, e) || this.parseSymbol(), s == null && r[0] === "\\" && !Yya.hasOwnProperty(r)) {
            if (this.settings.throwOnError) throw new Lm("Undefined control sequence: " + r, i);
            s = this.formatUnsupportedCmd(r), this.consume();
          }
          return s;
        }
        formLigatures(e) {
          for (var n = e.length - 1, i = 0; i < n; ++i) {
            var r = e[i];
            if (r.type === "textord") {
              var s = r.text,
                o = e[i + 1];
              if (!(!o || o.type !== "textord")) {
                if (s === "-" && o.text === "-") {
                  var a = e[i + 2];
                  i + 1 < n && a && a.type === "textord" && a.text === "-" ? (e.splice(i, 3, {
                    type: "textord",
                    mode: "text",
                    loc: Q0e.range(r, a),
                    text: "---"
                  }), n -= 2) : (e.splice(i, 2, {
                    type: "textord",
                    mode: "text",
                    loc: Q0e.range(r, o),
                    text: "--"
                  }), n -= 1);
                }
                (s === "'" || s === "`") && o.text === s && (e.splice(i, 2, {
                  type: "textord",
                  mode: "text",
                  loc: Q0e.range(r, o),
                  text: s + s
                }), n -= 1);
              }
            }
          }
        }
        parseSymbol() {
          var e = this.fetch(),
            n = e.text;
          if (/^\\verb[^a-zA-Z]/.test(n)) {
            this.consume();
            var i = n.slice(5),
              r = i.charAt(0) === "*";
            if (r && (i = i.slice(1)), i.length < 2 || i.charAt(0) !== i.slice(-1)) throw new Lm(`\\verb assertion failed --
                    please report what input caused this bug`);
            return i = i.slice(1, -1), {
              type: "verb",
              mode: "text",
              body: i,
              star: r
            };
          }
          Qya.hasOwnProperty(n[0]) && !A4[this.mode][n[0]] && (this.settings.strict && this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Accented Unicode text character "' + n[0] + '" used in math mode', e), n = Qya[n[0]] + n.slice(1));
          var s = Ozh.exec(n);
          s && (n = n.substring(0, s.index), n === "i" ? n = "\u0131" : n === "j" && (n = "\u0237"));
          var o;
          if (A4[this.mode][n]) {
            this.settings.strict && this.mode === "math" && w4r.includes(n) && this.settings.reportNonstrict("unicodeTextInMathMode", 'Latin-1/Unicode text character "' + n[0] + '" used in math mode', e);
            var a = A4[this.mode][n].group,
              l = Q0e.range(e),
              c;
            if (Uqh.hasOwnProperty(a)) {
              var u = a;
              c = {
                type: "atom",
                mode: this.mode,
                family: u,
                loc: l,
                text: n
              };
            } else c = {
              type: a,
              mode: this.mode,
              loc: l,
              text: n
            };
            o = c;
          } else if (n.charCodeAt(0) >= 128) this.settings.strict && (sqh(n.charCodeAt(0)) ? this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Unicode text character "' + n[0] + '" used in math mode', e) : this.settings.reportNonstrict("unknownSymbol", 'Unrecognized Unicode character "' + n[0] + '"' + (" (" + n.charCodeAt(0) + ")"), e)), o = {
            type: "textord",
            mode: "text",
            loc: Q0e.range(e),
            text: n
          };else return null;
          if (this.consume(), s) for (var d = 0; d < s[0].length; d++) {
            var h = s[0][d];
            if (!X4r[h]) throw new Lm("Unknown accent ' " + h + "'", e);
            var p = X4r[h][this.mode] || X4r[h].text;
            if (!p) throw new Lm("Accent " + h + " unsupported in " + this.mode + " mode", e);
            o = {
              type: "accent",
              mode: this.mode,
              loc: Q0e.range(e),
              label: p,
              isStretchy: !1,
              isShifty: !0,
              base: o
            };
          }
          return o;
        }
      }, Zya.endOfExpression = new Set(["}", "\\endgroup", "\\end", "\\right", "&"]), Q4r = function (e, n) {
        if (!(typeof e == "string" || e instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
        var i = new Zya(e, n);
        delete i.gullet.macros.current["\\df@tag"];
        var r = i.parse();
        if (delete i.gullet.macros.current["\\current@color"], delete i.gullet.macros.current["\\color"], i.gullet.macros.get("\\df@tag")) {
          if (!n.displayMode) throw new Lm("\\tag works only in display equations");
          r = [{
            type: "tag",
            mode: "text",
            body: r,
            tag: i.subparse([new c2e("\\df@tag")])
          }];
        }
        return r;
      }, Jya = function (e, n, i) {
        n.textContent = "";
        var r = Z4r(e, i).toNode();
        n.appendChild(r);
      }, typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), Jya = function () {
        throw new Lm("KaTeX doesn't work in quirks mode.");
      }), Hzh = function (e, n) {
        var i = Z4r(e, n).toMarkup();
        return i;
      }, Wzh = function (e, n) {
        var i = new v4r(n);
        return Q4r(e, i);
      }, e1a = function (e, n, i) {
        if (i.throwOnError || !(e instanceof Lm)) throw e;
        var r = Ap(["katex-error"], [new v_e(n)]);
        return r.setAttribute("title", e.toString()), r.setAttribute("style", "color:" + i.errorColor), r;
      }, Z4r = function (e, n) {
        var i = new v4r(n);
        try {
          var r = Q4r(e, i);
          return tzh(r, e, i);
        } catch (s) {
          return e1a(s, e, i);
        }
      }, Gzh = function (e, n) {
        var i = new v4r(n);
        try {
          var r = Q4r(e, i);
          return nzh(r, e, i);
        } catch (s) {
          return e1a(s, e, i);
        }
      }, qzh = "0.16.45", zzh = {
        Span: g$t,
        Anchor: Pfi,
        SymbolNode: v_e,
        SvgNode: BWe,
        PathNode: _rt,
        LineNode: S4r
      }, pkn = {
        version: qzh,
        render: Jya,
        renderToString: Hzh,
        ParseError: Lm,
        SETTINGS_SCHEMA: g4r,
        __parse: Wzh,
        __renderToDomTree: Z4r,
        __renderToHTMLTree: Gzh,
        __setFontMetrics: tG1,
        __defineSymbol: En,
        __defineFunction: sv,
        __defineMacro: Nr,
        __domTree: zzh
      }