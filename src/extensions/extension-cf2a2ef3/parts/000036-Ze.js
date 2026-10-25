class Ze {
        constructor(e, r) {
          this.mode = "math", this.gullet = new K1(e, r, this.mode), this.settings = r, this.leftrightDepth = 0, this.nextToken = null;
        }
        expect(e, r) {
          if (r === void 0 && (r = !0), this.fetch().text !== e) throw new k("Expected '" + e + "', got '" + this.fetch().text + "'", this.fetch());
          r && this.consume();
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
            let e = this.parseExpression(!1);
            return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), e;
          } finally {
            this.gullet.endGroups();
          }
        }
        subparse(e) {
          let r = this.nextToken;
          this.consume(), this.gullet.pushToken(new B0("}")), this.gullet.pushTokens(e);
          let n = this.parseExpression(!1);
          return this.expect("}"), this.nextToken = r, n;
        }
        parseExpression(e, r) {
          let n = [];
          for (;;) {
            this.mode === "math" && this.consumeSpaces();
            let s = this.fetch();
            if (Ze.endOfExpression.has(s.text) || r && s.text === r || e && Q0[s.text] && Q0[s.text].infix) break;
            let o = this.parseAtom(r);
            if (o) {
              if (o.type === "internal") continue;
            } else break;
            n.push(o);
          }
          return this.mode === "text" && this.formLigatures(n), this.handleInfixNodes(n);
        }
        handleInfixNodes(e) {
          let r = -1,
            n;
          for (let s = 0; s < e.length; s++) {
            let o = e[s];
            if (o.type === "infix") {
              if (r !== -1) throw new k("only one infix operator per group", o.token);
              r = s, n = o.replaceWith;
            }
          }
          if (r !== -1 && n) {
            let s,
              o,
              a = e.slice(0, r),
              u = e.slice(r + 1);
            a.length === 1 && a[0].type === "ordgroup" ? s = a[0] : s = {
              type: "ordgroup",
              mode: this.mode,
              body: a
            }, u.length === 1 && u[0].type === "ordgroup" ? o = u[0] : o = {
              type: "ordgroup",
              mode: this.mode,
              body: u
            };
            let m;
            return n === "\\\\abovefrac" ? m = this.callFunction(n, [s, e[r], o], []) : m = this.callFunction(n, [s, o], []), [m];
          } else return e;
        }
        handleSupSubscript(e) {
          let r = this.fetch(),
            n = r.text;
          this.consume(), this.consumeSpaces();
          let s;
          do {
            var o;
            s = this.parseGroup(e);
          } while (((o = s) == null ? void 0 : o.type) === "internal");
          if (!s) throw new k("Expected group after '" + n + "'", r);
          return s;
        }
        formatUnsupportedCmd(e) {
          let r = [];
          for (let o = 0; o < e.length; o++) r.push({
            type: "textord",
            mode: "text",
            text: e[o]
          });
          let n = {
            type: "text",
            mode: this.mode,
            body: r
          };
          return {
            type: "color",
            mode: this.mode,
            color: this.settings.errorColor,
            body: [n]
          };
        }
        parseAtom(e) {
          let r = this.parseGroup("atom", e);
          if (r?.type === "internal" || this.mode === "text") return r;
          let n, s;
          for (;;) {
            this.consumeSpaces();
            let o = this.fetch();
            if (o.text === "\\limits" || o.text === "\\nolimits") {
              if (r && r.type === "op") {
                let a = o.text === "\\limits";
                r.limits = a, r.alwaysHandleSupSub = !0;
              } else if (r && r.type === "operatorname") r.alwaysHandleSupSub && (r.limits = o.text === "\\limits");else throw new k("Limit controls must follow a math operator", o);
              this.consume();
            } else if (o.text === "^") {
              if (n) throw new k("Double superscript", o);
              n = this.handleSupSubscript("superscript");
            } else if (o.text === "_") {
              if (s) throw new k("Double subscript", o);
              s = this.handleSupSubscript("subscript");
            } else if (o.text === "'") {
              if (n) throw new k("Double superscript", o);
              let a = {
                  type: "textord",
                  mode: this.mode,
                  text: "\\prime"
                },
                u = [a];
              for (this.consume(); this.fetch().text === "'";) u.push(a), this.consume();
              this.fetch().text === "^" && u.push(this.handleSupSubscript("superscript")), n = {
                type: "ordgroup",
                mode: this.mode,
                body: u
              };
            } else if (Ye[o.text]) {
              let a = un.test(o.text),
                u = [];
              for (u.push(new B0(Ye[o.text])), this.consume();;) {
                let p = this.fetch().text;
                if (!Ye[p] || un.test(p) !== a) break;
                u.unshift(new B0(Ye[p])), this.consume();
              }
              let m = this.subparse(u);
              a ? s = {
                type: "ordgroup",
                mode: "math",
                body: m
              } : n = {
                type: "ordgroup",
                mode: "math",
                body: m
              };
            } else break;
          }
          return n || s ? {
            type: "supsub",
            mode: this.mode,
            base: r,
            sup: n,
            sub: s
          } : r;
        }
        parseFunction(e, r) {
          let n = this.fetch(),
            s = n.text,
            o = Q0[s];
          if (!o) return null;
          if (this.consume(), r && r !== "atom" && !o.allowedInArgument) throw new k("Got function '" + s + "' with no arguments" + (r ? " as " + r : ""), n);
          if (this.mode === "text" && !o.allowedInText) throw new k("Can't use function '" + s + "' in text mode", n);
          if (this.mode === "math" && o.allowedInMath === !1) throw new k("Can't use function '" + s + "' in math mode", n);
          let {
            args: a,
            optArgs: u
          } = this.parseArguments(s, o);
          return this.callFunction(s, a, u, n, e);
        }
        callFunction(e, r, n, s, o) {
          let a = {
              funcName: e,
              parser: this,
              token: s,
              breakOnTokenText: o
            },
            u = Q0[e];
          if (u && u.handler) return u.handler(a, r, n);
          throw new k("No function handler for " + e);
        }
        parseArguments(e, r) {
          let n = r.numArgs + r.numOptionalArgs;
          if (n === 0) return {
            args: [],
            optArgs: []
          };
          let s = [],
            o = [];
          for (let a = 0; a < n; a++) {
            let u = r.argTypes && r.argTypes[a],
              m = a < r.numOptionalArgs;
            ("primitive" in r && r.primitive && u == null || r.type === "sqrt" && a === 1 && o[0] == null) && (u = "primitive");
            let p = this.parseGroupOfType("argument to '" + e + "'", u, m);
            if (m) o.push(p);else if (p != null) s.push(p);else throw new k("Null argument, please report this as a bug");
          }
          return {
            args: s,
            optArgs: o
          };
        }
        parseGroupOfType(e, r, n) {
          switch (r) {
            case "color":
              return this.parseColorGroup(n);
            case "size":
              return this.parseSizeGroup(n);
            case "url":
              return this.parseUrlGroup(n);
            case "math":
            case "text":
              return this.parseArgumentGroup(n, r);
            case "hbox":
              {
                let s = this.parseArgumentGroup(n, "text");
                return s != null ? {
                  type: "styling",
                  mode: s.mode,
                  body: [s],
                  style: "text"
                } : null;
              }
            case "raw":
              {
                let s = this.parseStringGroup("raw", n);
                return s != null ? {
                  type: "raw",
                  mode: "text",
                  string: s.text
                } : null;
              }
            case "primitive":
              {
                if (n) throw new k("A primitive argument cannot be optional");
                let s = this.parseGroup(e);
                if (s == null) throw new k("Expected group as " + e, this.fetch());
                return s;
              }
            case "original":
            case null:
            case void 0:
              return this.parseArgumentGroup(n);
            default:
              throw new k("Unknown group type as " + e, this.fetch());
          }
        }
        consumeSpaces() {
          for (; this.fetch().text === " ";) this.consume();
        }
        parseStringGroup(e, r) {
          let n = this.gullet.scanArgument(r);
          if (n == null) return null;
          let s = "",
            o;
          for (; (o = this.fetch()).text !== "EOF";) s += o.text, this.consume();
          return this.consume(), n.text = s, n;
        }
        parseRegexGroup(e, r) {
          let n = this.fetch(),
            s = n,
            o = "",
            a;
          for (; (a = this.fetch()).text !== "EOF" && e.test(o + a.text);) s = a, o += s.text, this.consume();
          if (o === "") throw new k("Invalid " + r + ": '" + n.text + "'", n);
          return n.range(s, o);
        }
        parseColorGroup(e) {
          let r = this.parseStringGroup("color", e);
          if (r == null) return null;
          let n = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(r.text);
          if (!n) throw new k("Invalid color: '" + r.text + "'", r);
          let s = n[0];
          return /^[0-9a-f]{6}$/i.test(s) && (s = "#" + s), {
            type: "color-token",
            mode: this.mode,
            color: s
          };
        }
        parseSizeGroup(e) {
          let r,
            n = !1;
          if (this.gullet.consumeSpaces(), !e && this.gullet.future().text !== "{" ? r = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : r = this.parseStringGroup("size", e), !r) return null;
          !e && r.text.length === 0 && (r.text = "0pt", n = !0);
          let s = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(r.text);
          if (!s) throw new k("Invalid size: '" + r.text + "'", r);
          let o = {
            number: +(s[1] + s[2]),
            unit: s[3]
          };
          if (!$t(o)) throw new k("Invalid unit: '" + o.unit + "'", r);
          return {
            type: "size",
            mode: this.mode,
            value: o,
            isBlank: n
          };
        }
        parseUrlGroup(e) {
          this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
          let r = this.parseStringGroup("url", e);
          if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), r == null) return null;
          let n = r.text.replace(/\\([#$%&~_^{}])/g, "$1");
          return {
            type: "url",
            mode: this.mode,
            url: n
          };
        }
        parseArgumentGroup(e, r) {
          let n = this.gullet.scanArgument(e);
          if (n == null) return null;
          let s = this.mode;
          r && this.switchMode(r), this.gullet.beginGroup();
          let o = this.parseExpression(!1, "EOF");
          this.expect("EOF"), this.gullet.endGroup();
          let a = {
            type: "ordgroup",
            mode: this.mode,
            loc: n.loc,
            body: o
          };
          return r && this.switchMode(s), a;
        }
        parseGroup(e, r) {
          let n = this.fetch(),
            s = n.text,
            o;
          if (s === "{" || s === "\\begingroup") {
            this.consume();
            let a = s === "{" ? "}" : "\\endgroup";
            this.gullet.beginGroup();
            let u = this.parseExpression(!1, a),
              m = this.fetch();
            this.expect(a), this.gullet.endGroup(), o = {
              type: "ordgroup",
              mode: this.mode,
              loc: M0.range(n, m),
              body: u,
              semisimple: s === "\\begingroup" || void 0
            };
          } else if (o = this.parseFunction(r, e) || this.parseSymbol(), o == null && s[0] === "\\" && !cn.hasOwnProperty(s)) {
            if (this.settings.throwOnError) throw new k("Undefined control sequence: " + s, n);
            o = this.formatUnsupportedCmd(s), this.consume();
          }
          return o;
        }
        formLigatures(e) {
          let r = e.length - 1;
          for (let n = 0; n < r; ++n) {
            let s = e[n];
            if (s.type !== "textord") continue;
            let o = s.text,
              a = e[n + 1];
            if (!(!a || a.type !== "textord")) {
              if (o === "-" && a.text === "-") {
                let u = e[n + 2];
                n + 1 < r && u && u.type === "textord" && u.text === "-" ? (e.splice(n, 3, {
                  type: "textord",
                  mode: "text",
                  loc: M0.range(s, u),
                  text: "---"
                }), r -= 2) : (e.splice(n, 2, {
                  type: "textord",
                  mode: "text",
                  loc: M0.range(s, a),
                  text: "--"
                }), r -= 1);
              }
              (o === "'" || o === "`") && a.text === o && (e.splice(n, 2, {
                type: "textord",
                mode: "text",
                loc: M0.range(s, a),
                text: o + o
              }), r -= 1);
            }
          }
        }
        parseSymbol() {
          let e = this.fetch(),
            r = e.text;
          if (/^\\verb[^a-zA-Z]/.test(r)) {
            this.consume();
            let o = r.slice(5),
              a = o.charAt(0) === "*";
            if (a && (o = o.slice(1)), o.length < 2 || o.charAt(0) !== o.slice(-1)) throw new k(`\\verb assertion failed --
                    please report what input caused this bug`);
            return o = o.slice(1, -1), {
              type: "verb",
              mode: "text",
              body: o,
              star: a
            };
          }
          hn.hasOwnProperty(r[0]) && !i0[this.mode][r[0]] && (this.settings.strict && this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Accented Unicode text character "' + r[0] + '" used in math mode', e), r = hn[r[0]] + r.slice(1));
          let n = V1.exec(r);
          n && (r = r.substring(0, n.index), r === "i" ? r = "\u0131" : r === "j" && (r = "\u0237"));
          let s;
          if (i0[this.mode][r]) {
            this.settings.strict && this.mode === "math" && ot.includes(r) && this.settings.reportNonstrict("unicodeTextInMathMode", 'Latin-1/Unicode text character "' + r[0] + '" used in math mode', e);
            let o = i0[this.mode][r].group,
              a = M0.range(e),
              u;
            if (Yn.hasOwnProperty(o)) {
              let m = o;
              u = {
                type: "atom",
                mode: this.mode,
                family: m,
                loc: a,
                text: r
              };
            } else u = {
              type: o,
              mode: this.mode,
              loc: a,
              text: r
            };
            s = u;
          } else if (r.charCodeAt(0) >= 128) this.settings.strict && (Pt(r.charCodeAt(0)) ? this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Unicode text character "' + r[0] + '" used in math mode', e) : this.settings.reportNonstrict("unknownSymbol", 'Unrecognized Unicode character "' + r[0] + '"' + (" (" + r.charCodeAt(0) + ")"), e)), s = {
            type: "textord",
            mode: "text",
            loc: M0.range(e),
            text: r
          };else return null;
          if (this.consume(), n) for (let o = 0; o < n[0].length; o++) {
            let a = n[0][o];
            if (!Ht[a]) throw new k("Unknown accent ' " + a + "'", e);
            let u = Ht[a][this.mode] || Ht[a].text;
            if (!u) throw new k("Accent " + a + " unsupported in " + this.mode + " mode", e);
            s = {
              type: "accent",
              mode: this.mode,
              loc: M0.range(e),
              label: u,
              isStretchy: !1,
              isShifty: !0,
              base: s
            };
          }
          return s;
        }
      }
      Ze.endOfExpression = new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
      var Lt = function (t, e) {
        if (!(typeof t == "string" || t instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
        let r = new Ze(t, e);
        delete r.gullet.macros.current["\\df@tag"];
        let n = r.parse();
        if (delete r.gullet.macros.current["\\current@color"], delete r.gullet.macros.current["\\color"], r.gullet.macros.get("\\df@tag")) {
          if (!e.displayMode) throw new k("\\tag works only in display equations");
          n = [{
            type: "tag",
            mode: "text",
            body: n,
            tag: r.subparse([new B0("\\df@tag")])
          }];
        }
        return n;
      };
      let mn = function (t, e, r) {
        e.textContent = "";
        let n = Ft(t, r).toNode();
        e.appendChild(n);
      };
      typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), mn = function () {
        throw new k("KaTeX doesn't work in quirks mode.");
      });
      let J1 = function (t, e) {
          return Ft(t, e).toMarkup();
        },
        Q1 = function (t, e) {
          let r = new r0(e);
          return Lt(t, r);
        },
        dn = function (t, e, r) {
          if (r.throwOnError || !(t instanceof k)) throw t;
          let n = M(["katex-error"], [new z0(e)]);
          return n.setAttribute("title", t.toString()), n.setAttribute("style", "color:" + r.errorColor), n;
        },
        Ft = function (t, e) {
          let r = new r0(e);
          try {
            let n = Lt(t, r);
            return m1(n, t, r);
          } catch (n) {
            return dn(n, t, r);
          }
        };
      var es = {
          version: "0.16.45",
          render: mn,
          renderToString: J1,
          ParseError: k,
          SETTINGS_SCHEMA: Y,
          __parse: Q1,
          __renderToDomTree: Ft,
          __renderToHTMLTree: function (t, e) {
            let r = new r0(e);
            try {
              let n = Lt(t, r);
              return d1(n, t, r);
            } catch (n) {
              return dn(n, t, r);
            }
          },
          __setFontMetrics: jn,
          __defineSymbol: l,
          __defineFunction: C,
          __defineMacro: h,
          __domTree: {
            Span: oe,
            Anchor: Ae,
            SymbolNode: z0,
            SvgNode: P0,
            PathNode: Y0,
            LineNode: st
          }
        },
        ts = es;
      return T = T.default, T;