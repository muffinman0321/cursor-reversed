54573(e, t, r) {
      "use strict";

      const n = r(95183),
        s = r(79657),
        o = r(90247),
        i = {
          keyword: ["maxLength", "minLength"],
          type: "string",
          schemaType: "number",
          $data: !0,
          error: {
            message({
              keyword: e,
              schemaCode: t
            }) {
              const r = "maxLength" === e ? "more" : "fewer";
              return n.str`must NOT have ${r} than ${t} characters`;
            },
            params: ({
              schemaCode: e
            }) => n._`{limit: ${e}}`
          },
          code(e) {
            const {
                keyword: t,
                data: r,
                schemaCode: i,
                it: a
              } = e,
              c = "maxLength" === t ? n.operators.GT : n.operators.LT,
              l = !1 === a.opts.unicode ? n._`${r}.length` : n._`${(0, s.useFunc)(e.gen, o.default)}(${r})`;
            e.fail$data(n._`${l} ${c} ${i}`);
          }
        };
      t.default = i;
    },
    8408(e, t, r) {
      "use strict";

      const n = r(95183),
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
    23640(e, t, r) {
      "use strict";

      const n = r(95183),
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
    14493(e, t, r) {
      "use strict";

      const n = r(95183),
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
    7e4(e, t, r) {
      "use strict";

      const n = r(68255),
        s = r(79657),
        o = r(95183),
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
                it: l
              } = e,
              u = l.opts.unicodeRegExp ? "u" : "";
            if (i) {
              const {
                  regExp: n
                } = l.opts.code,
                i = "new RegExp" === n.code ? o._`new RegExp` : (0, s.useFunc)(t, n),
                a = t.let("valid");
              t.try(() => t.assign(a, o._`${i}(${c}, ${u}).test(${r})`), () => t.assign(a, !1)), e.fail$data(o._`!${a}`);
            } else {
              const t = (0, n.usePattern)(e, a);
              e.fail$data(o._`!${t}.test(${r})`);
            }
          }
        };
      t.default = i;
    },
    88241(e, t, r) {
      "use strict";

      const n = r(68255),
        s = r(95183),
        o = r(79657),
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
                it: l
              } = e,
              {
                opts: u
              } = l;
            if (!c && 0 === r.length) return;
            const d = r.length >= u.loopRequired;
            if (l.allErrors ? function () {
              if (d || c) e.block$data(s.nil, p);else for (const t of r) (0, n.checkReportMissingProp)(e, t);
            }() : function () {
              const o = t.let("missing");
              if (d || c) {
                const r = t.let("valid", !0);
                e.block$data(r, () => function (r, o) {
                  e.setParams({
                    missingProperty: r
                  }), t.forOf(r, i, () => {
                    t.assign(o, (0, n.propertyInData)(t, a, r, u.ownProperties)), t.if((0, s.not)(o), () => {
                      e.error(), t.break();
                    });
                  }, s.nil);
                }(o, r)), e.ok(r);
              } else t.if((0, n.checkMissingProp)(e, r, o)), (0, n.reportMissingProp)(e, o), t.else();
            }(), u.strictRequired) {
              const t = e.parentSchema.properties,
                {
                  definedProperties: n
                } = e.it;
              for (const e of r) if (void 0 === (null == t ? void 0 : t[e]) && !n.has(e)) {
                const t = `required property "${e}" is not defined at "${l.schemaEnv.baseId + l.errSchemaPath}" (strictRequired)`;
                (0, o.checkStrictMode)(l, t, l.opts.strictRequired);
              }
            }
            function p() {
              t.forOf("prop", i, r => {
                e.setParams({
                  missingProperty: r
                }), t.if((0, n.noPropertyInData)(t, a, r, u.ownProperties), () => e.error());
              });
            }
          }
        };
      t.default = i;
    },
    64627(e, t, r) {
      "use strict";

      const n = r(98018),
        s = r(95183),
        o = r(79657),
        i = r(79244),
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
              parentSchema: l,
              schemaCode: u,
              it: d
            } = e;
            if (!a && !c) return;
            const p = t.let("valid"),
              m = l.items ? (0, n.getSchemaTypes)(l.items) : [];
            function h(o, i) {
              const a = t.name("item"),
                c = (0, n.checkDataTypes)(m, a, d.opts.strictNumbers, n.DataType.Wrong),
                l = t.const("indices", s._`{}`);
              t.for(s._`;${o}--;`, () => {
                t.let(a, s._`${r}[${o}]`), t.if(c, s._`continue`), m.length > 1 && t.if(s._`typeof ${a} == "string"`, s._`${a} += "_"`), t.if(s._`typeof ${l}[${a}] == "number"`, () => {
                  t.assign(i, s._`${l}[${a}]`), e.error(), t.assign(p, !1).break();
                }).code(s._`${l}[${a}] = ${o}`);
              });
            }
            function f(n, a) {
              const c = (0, o.useFunc)(t, i.default),
                l = t.name("outer");
              t.label(l).for(s._`;${n}--;`, () => t.for(s._`${a} = ${n}; ${a}--;`, () => t.if(s._`${c}(${r}[${n}], ${r}[${a}])`, () => {
                e.error(), t.assign(p, !1).break(l);
              })));
            }
            e.block$data(p, (function () {
              const n = t.let("i", s._`${r}.length`),
                o = t.let("j");
              e.setParams({
                i: n,
                j: o
              }), t.assign(p, !0), t.if(s._`${n} > 1`, () => (m.length > 0 && !m.some(e => "object" === e || "array" === e) ? h : f)(n, o));
            }), s._`${u} === false`), e.ok(p);
          }
        };
      t.default = a;
    },
    31762(e, t, r) {
      "use strict";

      const n = r(35317),
        s = r(69797),
        o = r(95269);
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
    95269(e) {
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
    69797(e, t, r) {
      "use strict";

      const n = r(16928),
        s = r(15538),
        o = r(20068),
        i = r(32151),
        a = "win32" === process.platform,
        c = /\.(?:com|exe)$/i,
        l = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
      function u(e) {
        if (!a) return e;
        const t = function (e) {
            e.file = s(e);
            const t = e.file && i(e.file);
            return t ? (e.args.unshift(e.file), e.command = t, s(e)) : e.file;
          }(e),
          r = !c.test(t);
        if (e.options.forceShell || r) {
          const r = l.test(t);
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
        return r.shell ? n : u(n);
      };
    },
    20068(e) {
      "use strict";

      const t = /([()\][%!^"`<>&|;, *?])/g;
      e.exports.command = function (e) {
        return e = e.replace(t, "^$1");
      }, e.exports.argument = function (e, r) {
        return e = (e = `"${e = (e = (e = `${e}`).replace(/(?=(\\+?)?)\1"/g, '$1$1\\"')).replace(/(?=(\\+?)?)\1$/, "$1$1")}"`).replace(t, "^$1"), r && (e = e.replace(t, "^$1")), e;
      };
    },
    32151(e, t, r) {
      "use strict";

      const n = r(79896),
        s = r(70597);
      e.exports = function (e) {
        const t = Buffer.alloc(150);
        let r;
        try {
          r = n.openSync(e, "r"), n.readSync(r, t, 0, 150, 0), n.closeSync(r);
        } catch (e) {}
        return s(t.toString());
      };
    },
    15538(e, t, r) {
      "use strict";

      const n = r(16928),
        s = r(58796),
        o = r(84234);
      function i(e, t) {
        const r = e.options.env || process.env,
          i = process.cwd(),
          a = null != e.options.cwd,
          c = a && void 0 !== process.chdir && !process.chdir.disabled;
        if (c) try {
          process.chdir(e.options.cwd);
        } catch (e) {}
        let l;
        try {
          l = s.sync(e.command, {
            path: r[o({
              env: r
            })],
            pathExt: t ? n.delimiter : void 0
          });
        } catch (e) {} finally {
          c && process.chdir(i);
        }
        return l && (l = n.resolve(a ? e.options.cwd : "", l)), l;
      }
      e.exports = function (e) {
        return i(e) || i(e, !0);
      };
    }