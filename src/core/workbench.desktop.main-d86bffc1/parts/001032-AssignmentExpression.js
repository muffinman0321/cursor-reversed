ZRs = class kXm {
        constructor(t, n) {
          this.mode = "math", this.gullet = new wWl(t, n, this.mode), this.settings = n, this.leftrightDepth = 0, this.nextToken = null;
        }
        expect(t, n) {
          if (n === void 0 && (n = !0), this.fetch().text !== t) throw new Wh("Expected '" + t + "', got '" + this.fetch().text + "'", this.fetch());
          n && this.consume();
        }
        consume() {
          this.nextToken = null;
        }
        fetch() {
          return this.nextToken == null && (this.nextToken = this.gullet.expandNextToken()), this.nextToken;
        }
        switchMode(t) {
          this.mode = t, this.gullet.switchMode(t);
        }
        parse() {
          this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
          try {
            var t = this.parseExpression(!1);
            return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), t;
          } finally {
            this.gullet.endGroups();
          }
        }
        subparse(t) {
          var n = this.nextToken;
          this.consume(), this.gullet.pushToken(new w_e("}")), this.gullet.pushTokens(t);
          var i = this.parseExpression(!1);
          return this.expect("}"), this.nextToken = n, i;
        }
        parseExpression(t, n) {
          for (var i = [];;) {
            this.mode === "math" && this.consumeSpaces();
            var r = this.fetch();
            if (kXm.endOfExpression.has(r.text) || n && r.text === n || t && F4e[r.text] && F4e[r.text].infix) break;
            var s = this.parseAtom(n);
            if (s) {
              if (s.type === "internal") continue;
            } else break;
            i.push(s);
          }
          return this.mode === "text" && this.formLigatures(i), this.handleInfixNodes(i);
        }
        handleInfixNodes(t) {
          for (var n = -1, i, r = 0; r < t.length; r++) {
            var s = t[r];
            if (s.type === "infix") {
              if (n !== -1) throw new Wh("only one infix operator per group", s.token);
              n = r, i = s.replaceWith;
            }
          }
          if (n !== -1 && i) {
            var o,
              a,
              c = t.slice(0, n),
              l = t.slice(n + 1);
            c.length === 1 && c[0].type === "ordgroup" ? o = c[0] : o = {
              type: "ordgroup",
              mode: this.mode,
              body: c
            }, l.length === 1 && l[0].type === "ordgroup" ? a = l[0] : a = {
              type: "ordgroup",
              mode: this.mode,
              body: l
            };
            var u;
            return i === "\\\\abovefrac" ? u = this.callFunction(i, [o, t[n], a], []) : u = this.callFunction(i, [o, a], []), [u];
          } else return t;
        }
        handleSupSubscript(t) {
          var n = this.fetch(),
            i = n.text;
          this.consume(), this.consumeSpaces();
          var r;
          do {
            var s;
            r = this.parseGroup(t);
          } while (((s = r) == null ? void 0 : s.type) === "internal");
          if (!r) throw new Wh("Expected group after '" + i + "'", n);
          return r;
        }
        formatUnsupportedCmd(t) {
          for (var n = [], i = 0; i < t.length; i++) n.push({
            type: "textord",
            mode: "text",
            text: t[i]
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
        parseAtom(t) {
          var n = this.parseGroup("atom", t);
          if (n?.type === "internal" || this.mode === "text") return n;
          for (var i, r;;) {
            this.consumeSpaces();
            var s = this.fetch();
            if (s.text === "\\limits" || s.text === "\\nolimits") {
              if (n && n.type === "op") {
                var o = s.text === "\\limits";
                n.limits = o, n.alwaysHandleSupSub = !0;
              } else if (n && n.type === "operatorname") n.alwaysHandleSupSub && (n.limits = s.text === "\\limits");else throw new Wh("Limit controls must follow a math operator", s);
              this.consume();
            } else if (s.text === "^") {
              if (i) throw new Wh("Double superscript", s);
              i = this.handleSupSubscript("superscript");
            } else if (s.text === "_") {
              if (r) throw new Wh("Double subscript", s);
              r = this.handleSupSubscript("subscript");
            } else if (s.text === "'") {
              if (i) throw new Wh("Double superscript", s);
              var a = {
                  type: "textord",
                  mode: this.mode,
                  text: "\\prime"
                },
                c = [a];
              for (this.consume(); this.fetch().text === "'";) c.push(a), this.consume();
              this.fetch().text === "^" && c.push(this.handleSupSubscript("superscript")), i = {
                type: "ordgroup",
                mode: this.mode,
                body: c
              };
            } else if (gIn[s.text]) {
              var l = YRs.test(s.text),
                u = [];
              for (u.push(new w_e(gIn[s.text])), this.consume();;) {
                var h = this.fetch().text;
                if (!gIn[h] || YRs.test(h) !== l) break;
                u.unshift(new w_e(gIn[h])), this.consume();
              }
              var p = this.subparse(u);
              l ? r = {
                type: "ordgroup",
                mode: "math",
                body: p
              } : i = {
                type: "ordgroup",
                mode: "math",
                body: p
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
        parseFunction(t, n) {
          var i = this.fetch(),
            r = i.text,
            s = F4e[r];
          if (!s) return null;
          if (this.consume(), n && n !== "atom" && !s.allowedInArgument) throw new Wh("Got function '" + r + "' with no arguments" + (n ? " as " + n : ""), i);
          if (this.mode === "text" && !s.allowedInText) throw new Wh("Can't use function '" + r + "' in text mode", i);
          if (this.mode === "math" && s.allowedInMath === !1) throw new Wh("Can't use function '" + r + "' in math mode", i);
          var {
            args: o,
            optArgs: a
          } = this.parseArguments(r, s);
          return this.callFunction(r, o, a, i, t);
        }
        callFunction(t, n, i, r, s) {
          var o = {
              funcName: t,
              parser: this,
              token: r,
              breakOnTokenText: s
            },
            a = F4e[t];
          if (a && a.handler) return a.handler(o, n, i);
          throw new Wh("No function handler for " + t);
        }
        parseArguments(t, n) {
          var i = n.numArgs + n.numOptionalArgs;
          if (i === 0) return {
            args: [],
            optArgs: []
          };
          for (var r = [], s = [], o = 0; o < i; o++) {
            var a = n.argTypes && n.argTypes[o],
              c = o < n.numOptionalArgs;
            ("primitive" in n && n.primitive && a == null || n.type === "sqrt" && o === 1 && s[0] == null) && (a = "primitive");
            var l = this.parseGroupOfType("argument to '" + t + "'", a, c);
            if (c) s.push(l);else if (l != null) r.push(l);else throw new Wh("Null argument, please report this as a bug");
          }
          return {
            args: r,
            optArgs: s
          };
        }
        parseGroupOfType(t, n, i) {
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
                if (i) throw new Wh("A primitive argument cannot be optional");
                var o = this.parseGroup(t);
                if (o == null) throw new Wh("Expected group as " + t, this.fetch());
                return o;
              }
            case "original":
            case null:
            case void 0:
              return this.parseArgumentGroup(i);
            default:
              throw new Wh("Unknown group type as " + t, this.fetch());
          }
        }
        consumeSpaces() {
          for (; this.fetch().text === " ";) this.consume();
        }
        parseStringGroup(t, n) {
          var i = this.gullet.scanArgument(n);
          if (i == null) return null;
          for (var r = "", s; (s = this.fetch()).text !== "EOF";) r += s.text, this.consume();
          return this.consume(), i.text = r, i;
        }
        parseRegexGroup(t, n) {
          for (var i = this.fetch(), r = i, s = "", o; (o = this.fetch()).text !== "EOF" && t.test(s + o.text);) r = o, s += r.text, this.consume();
          if (s === "") throw new Wh("Invalid " + n + ": '" + i.text + "'", i);
          return i.range(r, s);
        }
        parseColorGroup(t) {
          var n = this.parseStringGroup("color", t);
          if (n == null) return null;
          var i = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);
          if (!i) throw new Wh("Invalid color: '" + n.text + "'", n);
          var r = i[0];
          return /^[0-9a-f]{6}$/i.test(r) && (r = "#" + r), {
            type: "color-token",
            mode: this.mode,
            color: r
          };
        }
        parseSizeGroup(t) {
          var n,
            i = !1;
          if (this.gullet.consumeSpaces(), !t && this.gullet.future().text !== "{" ? n = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : n = this.parseStringGroup("size", t), !n) return null;
          !t && n.text.length === 0 && (n.text = "0pt", i = !0);
          var r = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);
          if (!r) throw new Wh("Invalid size: '" + n.text + "'", n);
          var s = {
            number: +(r[1] + r[2]),
            unit: r[3]
          };
          if (!PAs(s)) throw new Wh("Invalid unit: '" + s.unit + "'", n);
          return {
            type: "size",
            mode: this.mode,
            value: s,
            isBlank: i
          };
        }
        parseUrlGroup(t) {
          this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
          var n = this.parseStringGroup("url", t);
          if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), n == null) return null;
          var i = n.text.replace(/\\([#$%&~_^{}])/g, "$1");
          return {
            type: "url",
            mode: this.mode,
            url: i
          };
        }
        parseArgumentGroup(t, n) {
          var i = this.gullet.scanArgument(t);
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
        parseGroup(t, n) {
          var i = this.fetch(),
            r = i.text,
            s;
          if (r === "{" || r === "\\begingroup") {
            this.consume();
            var o = r === "{" ? "}" : "\\endgroup";
            this.gullet.beginGroup();
            var a = this.parseExpression(!1, o),
              c = this.fetch();
            this.expect(o), this.gullet.endGroup(), s = {
              type: "ordgroup",
              mode: this.mode,
              loc: mde.range(i, c),
              body: a,
              semisimple: r === "\\begingroup" || void 0
            };
          } else if (s = this.parseFunction(n, t) || this.parseSymbol(), s == null && r[0] === "\\" && !KRs.hasOwnProperty(r)) {
            if (this.settings.throwOnError) throw new Wh("Undefined control sequence: " + r, i);
            s = this.formatUnsupportedCmd(r), this.consume();
          }
          return s;
        }
        formLigatures(t) {
          for (var n = t.length - 1, i = 0; i < n; ++i) {
            var r = t[i];
            if (r.type === "textord") {
              var s = r.text,
                o = t[i + 1];
              if (!(!o || o.type !== "textord")) {
                if (s === "-" && o.text === "-") {
                  var a = t[i + 2];
                  i + 1 < n && a && a.type === "textord" && a.text === "-" ? (t.splice(i, 3, {
                    type: "textord",
                    mode: "text",
                    loc: mde.range(r, a),
                    text: "---"
                  }), n -= 2) : (t.splice(i, 2, {
                    type: "textord",
                    mode: "text",
                    loc: mde.range(r, o),
                    text: "--"
                  }), n -= 1);
                }
                (s === "'" || s === "`") && o.text === s && (t.splice(i, 2, {
                  type: "textord",
                  mode: "text",
                  loc: mde.range(r, o),
                  text: s + s
                }), n -= 1);
              }
            }
          }
        }
        parseSymbol() {
          var t = this.fetch(),
            n = t.text;
          if (/^\\verb[^a-zA-Z]/.test(n)) {
            this.consume();
            var i = n.slice(5),
              r = i.charAt(0) === "*";
            if (r && (i = i.slice(1)), i.length < 2 || i.charAt(0) !== i.slice(-1)) throw new Wh(`\\verb assertion failed --
                    please report what input caused this bug`);
            return i = i.slice(1, -1), {
              type: "verb",
              mode: "text",
              body: i,
              star: r
            };
          }
          XRs.hasOwnProperty(n[0]) && !x2[this.mode][n[0]] && (this.settings.strict && this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Accented Unicode text character "' + n[0] + '" used in math mode', t), n = XRs[n[0]] + n.slice(1));
          var s = _Wl.exec(n);
          s && (n = n.substring(0, s.index), n === "i" ? n = "\u0131" : n === "j" && (n = "\u0237"));
          var o;
          if (x2[this.mode][n]) {
            this.settings.strict && this.mode === "math" && FNi.includes(n) && this.settings.reportNonstrict("unicodeTextInMathMode", 'Latin-1/Unicode text character "' + n[0] + '" used in math mode', t);
            var a = x2[this.mode][n].group,
              c = mde.range(t),
              l;
            if (SHl.hasOwnProperty(a)) {
              var u = a;
              l = {
                type: "atom",
                mode: this.mode,
                family: u,
                loc: c,
                text: n
              };
            } else l = {
              type: a,
              mode: this.mode,
              loc: c,
              text: n
            };
            o = l;
          } else if (n.charCodeAt(0) >= 128) this.settings.strict && (H$l(n.charCodeAt(0)) ? this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Unicode text character "' + n[0] + '" used in math mode', t) : this.settings.reportNonstrict("unknownSymbol", 'Unrecognized Unicode character "' + n[0] + '"' + (" (" + n.charCodeAt(0) + ")"), t)), o = {
            type: "textord",
            mode: "text",
            loc: mde.range(t),
            text: n
          };else return null;
          if (this.consume(), s) for (var h = 0; h < s[0].length; h++) {
            var p = s[0][h];
            if (!u2i[p]) throw new Wh("Unknown accent ' " + p + "'", t);
            var g = u2i[p][this.mode] || u2i[p].text;
            if (!g) throw new Wh("Accent " + p + " unsupported in " + this.mode + " mode", t);
            o = {
              type: "accent",
              mode: this.mode,
              loc: mde.range(t),
              label: g,
              isStretchy: !1,
              isShifty: !0,
              base: o
            };
          }
          return o;
        }
      }, ZRs.endOfExpression = new Set(["}", "\\endgroup", "\\end", "\\right", "&"]), d2i = function (t, n) {
        if (!(typeof t == "string" || t instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
        var i = new ZRs(t, n);
        delete i.gullet.macros.current["\\df@tag"];
        var r = i.parse();
        if (delete i.gullet.macros.current["\\current@color"], delete i.gullet.macros.current["\\color"], i.gullet.macros.get("\\df@tag")) {
          if (!n.displayMode) throw new Wh("\\tag works only in display equations");
          r = [{
            type: "tag",
            mode: "text",
            body: r,
            tag: i.subparse([new w_e("\\df@tag")])
          }];
        }
        return r;
      }, QRs = function (t, n, i) {
        n.textContent = "";
        var r = h2i(t, i).toNode();
        n.appendChild(r);
      }, typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), QRs = function () {
        throw new Wh("KaTeX doesn't work in quirks mode.");
      }), CWl = function (t, n) {
        var i = h2i(t, n).toMarkup();
        return i;
      }, TWl = function (t, n) {
        var i = new ANi(n);
        return d2i(t, i);
      }, JRs = function (t, n, i) {
        if (i.throwOnError || !(t instanceof Wh)) throw t;
        var r = Vd(["katex-error"], [new $se(n)]);
        return r.setAttribute("title", t.toString()), r.setAttribute("style", "color:" + i.errorColor), r;
      }, h2i = function (t, n) {
        var i = new ANi(n);
        try {
          var r = d2i(t, i);
          return FHl(r, t, i);
        } catch (s) {
          return JRs(s, t, i);
        }
      }, EWl = function (t, n) {
        var i = new ANi(n);
        try {
          var r = d2i(t, i);
          return BHl(r, t, i);
        } catch (s) {
          return JRs(s, t, i);
        }
      }, IWl = "0.16.45", xWl = {
        Span: jbt,
        Anchor: YEn,
        SymbolNode: $se,
        SvgNode: QDe,
        PathNode: P4e,
        LineNode: PNi
      }, o8t = {
        version: IWl,
        render: QRs,
        renderToString: CWl,
        ParseError: Wh,
        SETTINGS_SCHEMA: xNi,
        __parse: TWl,
        __renderToDomTree: h2i,
        __renderToHTMLTree: EWl,
        __setFontMetrics: _Pf,
        __defineSymbol: Zt,
        __defineFunction: jm,
        __defineMacro: Li,
        __domTree: xWl
      }