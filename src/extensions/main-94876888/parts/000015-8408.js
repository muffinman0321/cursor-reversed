8408(e, t, r) {
      "use strict";

      const n = r(5183),
        s = n.operators,
        o = {
          maximum: {
            okStr: "<=",
            ok: s.LTE,
            fail: s.GT
          },
          minimum: {
            okStr: ">=",
            ok: s.GTE,
            fail: s.LT
          },
          exclusiveMaximum: {
            okStr: "<",
            ok: s.LT,
            fail: s.GTE
          },
          exclusiveMinimum: {
            okStr: ">",
            ok: s.GT,
            fail: s.LTE
          }
        },
        i = {
          message: ({
            keyword: e,
            schemaCode: t
          }) => n.str`must be ${o[e].okStr} ${t}`,
          params: ({
            keyword: e,
            schemaCode: t
          }) => n._`{comparison: ${o[e].okStr}, limit: ${t}}`
        },
        a = {
          keyword: Object.keys(o),
          type: "number",
          schemaType: "number",
          $data: !0,
          error: i,
          code(e) {
            const {
              keyword: t,
              data: r,
              schemaCode: s
            } = e;
            e.fail$data(n._`${r} ${o[t].fail} ${s} || isNaN(${r})`);
          }
        };
      t.default = a;
    },
    3640(e, t, r) {
      "use strict";

      const n = r(5183),
        s = {
          keyword: ["maxProperties", "minProperties"],
          type: "object",
          schemaType: "number",
          $data: !0,
          error: {
            message({
              keyword: e,
              schemaCode: t
            }) {
              const r = "maxProperties" === e ? "more" : "fewer";
              return n.str`must NOT have ${r} than ${t} properties`;
            },
            params: ({
              schemaCode: e
            }) => n._`{limit: ${e}}`
          },
          code(e) {
            const {
                keyword: t,
                data: r,
                schemaCode: s
              } = e,
              o = "maxProperties" === t ? n.operators.GT : n.operators.LT;
            e.fail$data(n._`Object.keys(${r}).length ${o} ${s}`);
          }
        };
      t.default = s;
    },
    4493(e, t, r) {
      "use strict";

      const n = r(5183),
        s = {
          keyword: "multipleOf",
          type: "number",
          schemaType: "number",
          $data: !0,
          error: {
            message: ({
              schemaCode: e
            }) => n.str`must be multiple of ${e}`,
            params: ({
              schemaCode: e
            }) => n._`{multipleOf: ${e}}`
          },
          code(e) {
            const {
                gen: t,
                data: r,
                schemaCode: s,
                it: o
              } = e,
              i = o.opts.multipleOfPrecision,
              a = t.let("res"),
              c = i ? n._`Math.abs(Math.round(${a}) - ${a}) > 1e-${i}` : n._`${a} !== parseInt(${a})`;
            e.fail$data(n._`(${s} === 0 || (${a} = ${r}/${s}, ${c}))`);
          }
        };
      t.default = s;
    },
    0(e, t, r) {
      "use strict";

      const n = r(8255),
        s = r(9657),
        o = r(5183),
        i = {
          keyword: "pattern",
          type: "string",
          schemaType: "string",
          $data: !0,
          error: {
            message: ({
              schemaCode: e
            }) => o.str`must match pattern "${e}"`,
            params: ({
              schemaCode: e
            }) => o._`{pattern: ${e}}`
          },
          code(e) {
            const {
                gen: t,
                data: r,
                $data: i,
                schema: a,
                schemaCode: c,
                it: u
              } = e,
              l = u.opts.unicodeRegExp ? "u" : "";
            if (i) {
              const {
                  regExp: n
                } = u.opts.code,
                i = "new RegExp" === n.code ? o._`new RegExp` : (0, s.useFunc)(t, n),
                a = t.let("valid");
              t.try(() => t.assign(a, o._`${i}(${c}, ${l}).test(${r})`), () => t.assign(a, !1)), e.fail$data(o._`!${a}`);
            } else {
              const t = (0, n.usePattern)(e, a);
              e.fail$data(o._`!${t}.test(${r})`);
            }
          }
        };
      t.default = i;
    },
    8241(e, t, r) {
      "use strict";

      const n = r(8255),
        s = r(5183),
        o = r(9657),
        i = {
          keyword: "required",
          type: "object",
          schemaType: "array",
          $data: !0,
          error: {
            message: ({
              params: {
                missingProperty: e
              }
            }) => s.str`must have required property '${e}'`,
            params: ({
              params: {
                missingProperty: e
              }
            }) => s._`{missingProperty: ${e}}`
          },
          code(e) {
            const {
                gen: t,
                schema: r,
                schemaCode: i,
                data: a,
                $data: c,
                it: u
              } = e,
              {
                opts: l
              } = u;
            if (!c && 0 === r.length) return;
            const d = r.length >= l.loopRequired;
            if (u.allErrors ? function () {
              if (d || c) e.block$data(s.nil, p);else for (const t of r) (0, n.checkReportMissingProp)(e, t);
            }() : function () {
              const o = t.let("missing");
              if (d || c) {
                const r = t.let("valid", !0);
                e.block$data(r, () => function (r, o) {
                  e.setParams({
                    missingProperty: r
                  }), t.forOf(r, i, () => {
                    t.assign(o, (0, n.propertyInData)(t, a, r, l.ownProperties)), t.if((0, s.not)(o), () => {
                      e.error(), t.break();
                    });
                  }, s.nil);
                }(o, r)), e.ok(r);
              } else t.if((0, n.checkMissingProp)(e, r, o)), (0, n.reportMissingProp)(e, o), t.else();
            }(), l.strictRequired) {
              const t = e.parentSchema.properties,
                {
                  definedProperties: n
                } = e.it;
              for (const e of r) if (void 0 === (null == t ? void 0 : t[e]) && !n.has(e)) {
                const t = `required property "${e}" is not defined at "${u.schemaEnv.baseId + u.errSchemaPath}" (strictRequired)`;
                (0, o.checkStrictMode)(u, t, u.opts.strictRequired);
              }
            }
            function p() {
              t.forOf("prop", i, r => {
                e.setParams({
                  missingProperty: r
                }), t.if((0, n.noPropertyInData)(t, a, r, l.ownProperties), () => e.error());
              });
            }
          }
        };
      t.default = i;
    },
    4627(e, t, r) {
      "use strict";

      const n = r(8018),
        s = r(5183),
        o = r(9657),
        i = r(9244),
        a = {
          keyword: "uniqueItems",
          type: "array",
          schemaType: "boolean",
          $data: !0,
          error: {
            message: ({
              params: {
                i: e,
                j: t
              }
            }) => s.str`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
            params: ({
              params: {
                i: e,
                j: t
              }
            }) => s._`{i: ${e}, j: ${t}}`
          },
          code(e) {
            const {
              gen: t,
              data: r,
              $data: a,
              schema: c,
              parentSchema: u,
              schemaCode: l,
              it: d
            } = e;
            if (!a && !c) return;
            const p = t.let("valid"),
              f = u.items ? (0, n.getSchemaTypes)(u.items) : [];
            function h(o, i) {
              const a = t.name("item"),
                c = (0, n.checkDataTypes)(f, a, d.opts.strictNumbers, n.DataType.Wrong),
                u = t.const("indices", s._`{}`);
              t.for(s._`;${o}--;`, () => {
                t.let(a, s._`${r}[${o}]`), t.if(c, s._`continue`), f.length > 1 && t.if(s._`typeof ${a} == "string"`, s._`${a} += "_"`), t.if(s._`typeof ${u}[${a}] == "number"`, () => {
                  t.assign(i, s._`${u}[${a}]`), e.error(), t.assign(p, !1).break();
                }).code(s._`${u}[${a}] = ${o}`);
              });
            }
            function m(n, a) {
              const c = (0, o.useFunc)(t, i.default),
                u = t.name("outer");
              t.label(u).for(s._`;${n}--;`, () => t.for(s._`${a} = ${n}; ${a}--;`, () => t.if(s._`${c}(${r}[${n}], ${r}[${a}])`, () => {
                e.error(), t.assign(p, !1).break(u);
              })));
            }
            e.block$data(p, (function () {
              const n = t.let("i", s._`${r}.length`),
                o = t.let("j");
              e.setParams({
                i: n,
                j: o
              }), t.assign(p, !0), t.if(s._`${n} > 1`, () => (f.length > 0 && !f.some(e => "object" === e || "array" === e) ? h : m)(n, o));
            }), s._`${l} === false`), e.ok(p);
          }
        };
      t.default = a;
    },
    1762(e, t, r) {
      "use strict";

      const n = r(5317),
        s = r(9797),
        o = r(5269);
      function i(e, t, r) {
        const i = s(e, t, r),
          a = n.spawn(i.command, i.args, i.options);
        return o.hookChildProcess(a, i), a;
      }
      e.exports = i, e.exports.spawn = i, e.exports.sync = function (e, t, r) {
        const i = s(e, t, r),
          a = n.spawnSync(i.command, i.args, i.options);
        return a.error = a.error || o.verifyENOENTSync(a.status, i), a;
      }, e.exports._parse = s, e.exports._enoent = o;
    },
    5269(e) {
      "use strict";

      const t = "win32" === process.platform;
      function r(e, t) {
        return Object.assign(new Error(`${t} ${e.command} ENOENT`), {
          code: "ENOENT",
          errno: "ENOENT",
          syscall: `${t} ${e.command}`,
          path: e.command,
          spawnargs: e.args
        });
      }
      function n(e, n) {
        return t && 1 === e && !n.file ? r(n.original, "spawn") : null;
      }
      e.exports = {
        hookChildProcess: function (e, r) {
          if (!t) return;
          const s = e.emit;
          e.emit = function (t, o) {
            if ("exit" === t) {
              const t = n(o, r);
              if (t) return s.call(e, "error", t);
            }
            return s.apply(e, arguments);
          };
        },
        verifyENOENT: n,
        verifyENOENTSync: function (e, n) {
          return t && 1 === e && !n.file ? r(n.original, "spawnSync") : null;
        },
        notFoundError: r
      };
    },
    9797(e, t, r) {
      "use strict";

      const n = r(6928),
        s = r(5538),
        o = r(68),
        i = r(2151),
        a = "win32" === process.platform,
        c = /\.(?:com|exe)$/i,
        u = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
      function l(e) {
        if (!a) return e;
        const t = function (e) {
            e.file = s(e);
            const t = e.file && i(e.file);
            return t ? (e.args.unshift(e.file), e.command = t, s(e)) : e.file;
          }(e),
          r = !c.test(t);
        if (e.options.forceShell || r) {
          const r = u.test(t);
          e.command = n.normalize(e.command), e.command = o.command(e.command), e.args = e.args.map(e => o.argument(e, r));
          const s = [e.command].concat(e.args).join(" ");
          e.args = ["/d", "/s", "/c", `"${s}"`], e.command = process.env.comspec || "cmd.exe", e.options.windowsVerbatimArguments = !0;
        }
        return e;
      }
      e.exports = function (e, t, r) {
        t && !Array.isArray(t) && (r = t, t = null);
        const n = {
          command: e,
          args: t = t ? t.slice(0) : [],
          options: r = Object.assign({}, r),
          file: void 0,
          original: {
            command: e,
            args: t
          }
        };
        return r.shell ? n : l(n);
      };
    },
    68(e) {
      "use strict";

      const t = /([()\][%!^"`<>&|;, *?])/g;
      e.exports.command = function (e) {
        return e = e.replace(t, "^$1");
      }, e.exports.argument = function (e, r) {
        return e = (e = `"${e = (e = (e = `${e}`).replace(/(?=(\\+?)?)\1"/g, '$1$1\\"')).replace(/(?=(\\+?)?)\1$/, "$1$1")}"`).replace(t, "^$1"), r && (e = e.replace(t, "^$1")), e;
      };
    },
    2151(e, t, r) {
      "use strict";

      const n = r(9896),
        s = r(597);
      e.exports = function (e) {
        const t = Buffer.alloc(150);
        let r;
        try {
          r = n.openSync(e, "r"), n.readSync(r, t, 0, 150, 0), n.closeSync(r);
        } catch (e) {}
        return s(t.toString());
      };
    },
    5538(e, t, r) {
      "use strict";

      const n = r(6928),
        s = r(8796),
        o = r(4234);
      function i(e, t) {
        const r = e.options.env || process.env,
          i = process.cwd(),
          a = null != e.options.cwd,
          c = a && void 0 !== process.chdir && !process.chdir.disabled;
        if (c) try {
          process.chdir(e.options.cwd);
        } catch (e) {}
        let u;
        try {
          u = s.sync(e.command, {
            path: r[o({
              env: r
            })],
            pathExt: t ? n.delimiter : void 0
          });
        } catch (e) {} finally {
          c && process.chdir(i);
        }
        return u && (u = n.resolve(a ? e.options.cwd : "", u)), u;
      }
      e.exports = function (e) {
        return i(e) || i(e, !0);
      };
    },
    6042(e) {
      "use strict";

      e.exports = function e(t, r) {
        if (t === r) return !0;
        if (t && r && "object" == typeof t && "object" == typeof r) {
          if (t.constructor !== r.constructor) return !1;
          var n, s, o;
          if (Array.isArray(t)) {
            if ((n = t.length) != r.length) return !1;
            for (s = n; 0 != s--;) if (!e(t[s], r[s])) return !1;
            return !0;
          }
          if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
          if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
          if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
          if ((n = (o = Object.keys(t)).length) !== Object.keys(r).length) return !1;
          for (s = n; 0 != s--;) if (!Object.prototype.hasOwnProperty.call(r, o[s])) return !1;
          for (s = n; 0 != s--;) {
            var i = o[s];
            if (!e(t[i], r[i])) return !1;
          }
          return !0;
        }
        return t != t && r != r;
      };
    },
    6613(e) {
      function t(e) {
        return Array.isArray(e) ? e : [e];
      }
      const r = /^\s+$/,
        n = /(?:[^\\]|^)\\$/,
        s = /^\\!/,
        o = /^\\#/,
        i = /\r?\n/g,
        a = /^\.{0,2}\/|^\.{1,2}$/,
        c = /\/$/,
        u = "/";
      let l = "node-ignore";
      "undefined" != typeof Symbol && (l = Symbol.for("node-ignore"));
      const d = l,
        p = (e, t, r) => (Object.defineProperty(e, t, {
          value: r
        }), r),
        f = /([0-z])-([0-z])/g,
        h = () => !1,
        m = [[/^\uFEFF/, () => ""], [/((?:\\\\)*?)(\\?\s+)$/, (e, t, r) => t + (0 === r.indexOf("\\") ? " " : "")], [/(\\+?)\s/g, (e, t) => {
          const {
            length: r
          } = t;
          return t.slice(0, r - r % 2) + " ";
        }], [/[\\$.|*+(){^]/g, e => `\\${e}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function () {
          return /\/(?!$)/.test(this) ? "^" : "(?:^|\\/)";
        }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (e, t, r) => t + 6 < r.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (e, t, r) => t + r.replace(/\\\*/g, "[^\\/]*")], [/\\\\\\(?=[$.|*+(){^])/g, () => "\\"], [/\\\\/g, () => "\\"], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (e, t, r, n, s) => "\\" === t ? `\\[${r}${(e => {
          const {
            length: t
          } = e;
          return e.slice(0, t - t % 2);
        })(n)}${s}` : "]" === s && n.length % 2 == 0 ? `[${(e => e.replace(f, (e, t, r) => t.charCodeAt(0) <= r.charCodeAt(0) ? e : ""))(r)}${n}]` : "[]"], [/(?:[^*])$/, e => /\/$/.test(e) ? `${e}$` : `${e}(?=$|\\/$)`]],
        g = /(^|\\\/)?\\\*$/,
        y = "regex",
        _ = "checkRegex",
        v = {
          [y]: (e, t) => `${t ? `${t}[^/]+` : "[^/]*"}(?=$|\\/$)`,
          [_]: (e, t) => `${t ? `${t}[^/]*` : "[^/]*"}(?=$|\\/$)`
        },
        w = e => "string" == typeof e;
      class b {
        constructor(e, t, r, n, s, o) {
          this.pattern = e, this.mark = t, this.negative = s, p(this, "body", r), p(this, "ignoreCase", n), p(this, "regexPrefix", o);
        }
        get regex() {
          const e = "_" + y;
          return this[e] ? this[e] : this._make(y, e);
        }
        get checkRegex() {
          const e = "_" + _;
          return this[e] ? this[e] : this._make(_, e);
        }
        _make(e, t) {
          const r = this.regexPrefix.replace(g, v[e]),
            n = this.ignoreCase ? new RegExp(r, "i") : new RegExp(r);
          return p(this, t, n);
        }
      }
      const S = ({
        pattern: e,
        mark: t
      }, r) => {
        let n = !1,
          i = e;
        0 === i.indexOf("!") && (n = !0, i = i.substr(1)), i = i.replace(s, "!").replace(o, "#");
        const a = (e => m.reduce((t, [r, n]) => t.replace(r, n.bind(e)), e))(i);
        return new b(e, t, i, r, n, a);
      };
      class k {
        constructor(e) {
          this._ignoreCase = e, this._rules = [];
        }
        _add(e) {
          if (e && e[d]) return this._rules = this._rules.concat(e._rules._rules), void (this._added = !0);
          if (w(e) && (e = {
            pattern: e
          }), (e => e && w(e) && !r.test(e) && !n.test(e) && 0 !== e.indexOf("#"))(e.pattern)) {
            const t = S(e, this._ignoreCase);
            this._added = !0, this._rules.push(t);
          }
        }
        add(e) {
          return this._added = !1, t(w(e) ? (e => e.split(i).filter(Boolean))(e) : e).forEach(this._add, this), this._added;
        }
        test(e, t, r) {
          let n,
            s = !1,
            o = !1;
          this._rules.forEach(i => {
            const {
              negative: a
            } = i;
            if (o === a && s !== o || a && !s && !o && !t) return;
            i[r].test(e) && (s = !a, o = a, n = a ? undefined : i);
          });
          const i = {
            ignored: s,
            unignored: o
          };
          return n && (i.rule = n), i;
        }
      }
      const E = (e, t) => {
          throw new t(e);
        },
        x = (e, t, r) => {
          if (!w(e)) return r(`path must be a string, but got \`${t}\``, TypeError);
          if (!e) return r("path must not be empty", TypeError);
          if (x.isNotRelative(e)) {
            return r(`path should be a ${"`path.relative()`d"} string, but got "${t}"`, RangeError);
          }
          return !0;
        },
        T = e => a.test(e);
      x.isNotRelative = T, x.convert = e => e;
      class I {
        constructor({
          ignorecase: e = !0,
          ignoreCase: t = e,
          allowRelativePaths: r = !1
        } = {}) {
          p(this, d, !0), this._rules = new k(t), this._strictPathCheck = !r, this._initCache();
        }
        _initCache() {
          this._ignoreCache = Object.create(null), this._testCache = Object.create(null);
        }
        add(e) {
          return this._rules.add(e) && this._initCache(), this;
        }
        addPattern(e) {
          return this.add(e);
        }
        _test(e, t, r, n) {
          const s = e && x.convert(e);
          return x(s, e, this._strictPathCheck ? E : h), this._t(s, t, r, n);
        }
        checkIgnore(e) {
          if (!c.test(e)) return this.test(e);
          const t = e.split(u).filter(Boolean);
          if (t.pop(), t.length) {
            const e = this._t(t.join(u) + u, this._testCache, !0, t);
            if (e.ignored) return e;
          }
          return this._rules.test(e, !1, _);
        }
        _t(e, t, r, n) {
          if (e in t) return t[e];
          if (n || (n = e.split(u).filter(Boolean)), n.pop(), !n.length) return t[e] = this._rules.test(e, r, y);
          const s = this._t(n.join(u) + u, t, r, n);
          return t[e] = s.ignored ? s : this._rules.test(e, r, y);
        }
        ignores(e) {
          return this._test(e, this._ignoreCache, !1).ignored;
        }
        createFilter() {
          return e => !this.ignores(e);
        }
        filter(e) {
          return t(e).filter(this.createFilter());
        }
        test(e) {
          return this._test(e, this._testCache, !0);
        }
      }
      const P = e => new I(e),
        O = () => {
          x.convert = e => /^\\\\\?\\/.test(e) || /["<>|\u0000-\u001F]+/u.test(e) ? e : e.replace(/\\/g, "/");
          const e = /^[a-z]:\//i;
          x.isNotRelative = t => e.test(t) || T(t);
        };
      "undefined" != typeof process && "win32" === process.platform && O(), e.exports = P, P.default = P, e.exports.isPathValid = e => x(e && x.convert(e), e, h), p(e.exports, Symbol.for("setupWindows"), O);
    },
    6181(e, t, r) {
      var n;
      r(9896);
      function s(e, t, r) {
        if ("function" == typeof t && (r = t, t = {}), !r) {
          if ("function" != typeof Promise) throw new TypeError("callback not provided");
          return new Promise((function (r, n) {
            s(e, t || {}, (function (e, t) {
              e ? n(e) : r(t);
            }));
          }));
        }
        n(e, t || {}, (function (e, n) {
          e && ("EACCES" === e.code || t && t.ignoreErrors) && (e = null, n = !1), r(e, n);
        }));
      }
      n = "win32" === process.platform || global.TESTING_WINDOWS ? r(1992) : r(6198), e.exports = s, s.sync = function (e, t) {
        try {
          return n.sync(e, t || {});
        } catch (e) {
          if (t && t.ignoreErrors || "EACCES" === e.code) return !1;
          throw e;
        }
      };
    },
    6198(e, t, r) {
      e.exports = s, s.sync = function (e, t) {
        return o(n.statSync(e), t);
      };
      var n = r(9896);
      function s(e, t, r) {
        n.stat(e, (function (e, n) {
          r(e, !e && o(n, t));
        }));
      }
      function o(e, t) {
        return e.isFile() && function (e, t) {
          var r = e.mode,
            n = e.uid,
            s = e.gid,
            o = void 0 !== t.uid ? t.uid : process.getuid && process.getuid(),
            i = void 0 !== t.gid ? t.gid : process.getgid && process.getgid(),
            a = parseInt("100", 8),
            c = parseInt("010", 8),
            u = parseInt("001", 8),
            l = a | c;
          return r & u || r & c && s === i || r & a && n === o || r & l && 0 === o;
        }(e, t);
      }
    },
    1992(e, t, r) {
      e.exports = o, o.sync = function (e, t) {
        return s(n.statSync(e), e, t);
      };
      var n = r(9896);
      function s(e, t, r) {
        return !(!e.isSymbolicLink() && !e.isFile()) && function (e, t) {
          var r = void 0 !== t.pathExt ? t.pathExt : process.env.PATHEXT;
          if (!r) return !0;
          if (-1 !== (r = r.split(";")).indexOf("")) return !0;
          for (var n = 0; n < r.length; n++) {
            var s = r[n].toLowerCase();
            if (s && e.substr(-s.length).toLowerCase() === s) return !0;
          }
          return !1;
        }(t, r);
      }
      function o(e, t, r) {
        n.stat(e, (function (n, o) {
          r(n, !n && s(o, e, t));
        }));
      }
    },
    5700(e) {
      "use strict";

      var t = e.exports = function (e, t, n) {
        "function" == typeof t && (n = t, t = {}), r(t, "function" == typeof (n = t.cb || n) ? n : n.pre || function () {}, n.post || function () {}, e, "", e);
      };
      function r(e, n, s, o, i, a, c, u, l, d) {
        if (o && "object" == typeof o && !Array.isArray(o)) {
          for (var p in n(o, i, a, c, u, l, d), o) {
            var f = o[p];
            if (Array.isArray(f)) {
              if (p in t.arrayKeywords) for (var h = 0; h < f.length; h++) r(e, n, s, f[h], i + "/" + p + "/" + h, a, i, p, o, h);
            } else if (p in t.propsKeywords) {
              if (f && "object" == typeof f) for (var m in f) r(e, n, s, f[m], i + "/" + p + "/" + m.replace(/~/g, "~0").replace(/\//g, "~1"), a, i, p, o, m);
            } else (p in t.keywords || e.allKeys && !(p in t.skipKeywords)) && r(e, n, s, f, i + "/" + p, a, i, p, o);
          }
          s(o, i, a, c, u, l, d);
        }
      }
      t.keywords = {
        additionalItems: !0,
        items: !0,
        contains: !0,
        additionalProperties: !0,
        propertyNames: !0,
        not: !0,
        if: !0,
        then: !0,
        else: !0
      }, t.arrayKeywords = {
        items: !0,
        allOf: !0,
        anyOf: !0,
        oneOf: !0
      }, t.propsKeywords = {
        $defs: !0,
        definitions: !0,
        properties: !0,
        patternProperties: !0,
        dependencies: !0
      }, t.skipKeywords = {
        default: !0,
        enum: !0,
        const: !0,
        required: !0,
        maximum: !0,
        minimum: !0,
        exclusiveMaximum: !0,
        exclusiveMinimum: !0,
        multipleOf: !0,
        maxLength: !0,
        minLength: !0,
        pattern: !0,
        format: !0,
        maxItems: !0,
        minItems: !0,
        uniqueItems: !0,
        maxProperties: !0,
        minProperties: !0
      };
    },
    4234(e) {
      "use strict";

      const t = (e = {}) => {
        const t = e.env || process.env;
        return "win32" !== (e.platform || process.platform) ? "PATH" : Object.keys(t).reverse().find(e => "PATH" === e.toUpperCase()) || "Path";
      };
      e.exports = t, e.exports.default = t;
    }