54573(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = r(90247),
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
              l = "maxLength" === t ? n.operators.GT : n.operators.LT,
              c = !1 === a.opts.unicode ? n._`${r}.length` : n._`${(0, o.useFunc)(e.gen, s.default)}(${r})`;
            e.fail$data(n._`${c} ${l} ${i}`);
          }
        };
      t.default = i;
    },
    8408(e, t, r) {
      "use strict";

      const n = r(95183),
        o = n.operators,
        s = {
          maximum: {
            okStr: "<=",
            ok: o.LTE,
            fail: o.GT
          },
          minimum: {
            okStr: ">=",
            ok: o.GTE,
            fail: o.LT
          },
          exclusiveMaximum: {
            okStr: "<",
            ok: o.LT,
            fail: o.GTE
          },
          exclusiveMinimum: {
            okStr: ">",
            ok: o.GT,
            fail: o.LTE
          }
        },
        i = {
          message: ({
            keyword: e,
            schemaCode: t
          }) => n.str`must be ${s[e].okStr} ${t}`,
          params: ({
            keyword: e,
            schemaCode: t
          }) => n._`{comparison: ${s[e].okStr}, limit: ${t}}`
        },
        a = {
          keyword: Object.keys(s),
          type: "number",
          schemaType: "number",
          $data: !0,
          error: i,
          code(e) {
            const {
              keyword: t,
              data: r,
              schemaCode: o
            } = e;
            e.fail$data(n._`${r} ${s[t].fail} ${o} || isNaN(${r})`);
          }
        };
      t.default = a;
    },
    23640(e, t, r) {
      "use strict";

      const n = r(95183),
        o = {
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
                schemaCode: o
              } = e,
              s = "maxProperties" === t ? n.operators.GT : n.operators.LT;
            e.fail$data(n._`Object.keys(${r}).length ${s} ${o}`);
          }
        };
      t.default = o;
    },
    14493(e, t, r) {
      "use strict";

      const n = r(95183),
        o = {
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
                schemaCode: o,
                it: s
              } = e,
              i = s.opts.multipleOfPrecision,
              a = t.let("res"),
              l = i ? n._`Math.abs(Math.round(${a}) - ${a}) > 1e-${i}` : n._`${a} !== parseInt(${a})`;
            e.fail$data(n._`(${o} === 0 || (${a} = ${r}/${o}, ${l}))`);
          }
        };
      t.default = o;
    },
    7e4(e, t, r) {
      "use strict";

      const n = r(68255),
        o = r(79657),
        s = r(95183),
        i = {
          keyword: "pattern",
          type: "string",
          schemaType: "string",
          $data: !0,
          error: {
            message: ({
              schemaCode: e
            }) => s.str`must match pattern "${e}"`,
            params: ({
              schemaCode: e
            }) => s._`{pattern: ${e}}`
          },
          code(e) {
            const {
                gen: t,
                data: r,
                $data: i,
                schema: a,
                schemaCode: l,
                it: c
              } = e,
              u = c.opts.unicodeRegExp ? "u" : "";
            if (i) {
              const {
                  regExp: n
                } = c.opts.code,
                i = "new RegExp" === n.code ? s._`new RegExp` : (0, o.useFunc)(t, n),
                a = t.let("valid");
              t.try(() => t.assign(a, s._`${i}(${l}, ${u}).test(${r})`), () => t.assign(a, !1)), e.fail$data(s._`!${a}`);
            } else {
              const t = (0, n.usePattern)(e, a);
              e.fail$data(s._`!${t}.test(${r})`);
            }
          }
        };
      t.default = i;
    },
    88241(e, t, r) {
      "use strict";

      const n = r(68255),
        o = r(95183),
        s = r(79657),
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
            }) => o.str`must have required property '${e}'`,
            params: ({
              params: {
                missingProperty: e
              }
            }) => o._`{missingProperty: ${e}}`
          },
          code(e) {
            const {
                gen: t,
                schema: r,
                schemaCode: i,
                data: a,
                $data: l,
                it: c
              } = e,
              {
                opts: u
              } = c;
            if (!l && 0 === r.length) return;
            const d = r.length >= u.loopRequired;
            if (c.allErrors ? function () {
              if (d || l) e.block$data(o.nil, p);else for (const t of r) (0, n.checkReportMissingProp)(e, t);
            }() : function () {
              const s = t.let("missing");
              if (d || l) {
                const r = t.let("valid", !0);
                e.block$data(r, () => function (r, s) {
                  e.setParams({
                    missingProperty: r
                  }), t.forOf(r, i, () => {
                    t.assign(s, (0, n.propertyInData)(t, a, r, u.ownProperties)), t.if((0, o.not)(s), () => {
                      e.error(), t.break();
                    });
                  }, o.nil);
                }(s, r)), e.ok(r);
              } else t.if((0, n.checkMissingProp)(e, r, s)), (0, n.reportMissingProp)(e, s), t.else();
            }(), u.strictRequired) {
              const t = e.parentSchema.properties,
                {
                  definedProperties: n
                } = e.it;
              for (const e of r) if (void 0 === (null == t ? void 0 : t[e]) && !n.has(e)) {
                const t = `required property "${e}" is not defined at "${c.schemaEnv.baseId + c.errSchemaPath}" (strictRequired)`;
                (0, s.checkStrictMode)(c, t, c.opts.strictRequired);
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
        o = r(95183),
        s = r(79657),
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
            }) => o.str`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
            params: ({
              params: {
                i: e,
                j: t
              }
            }) => o._`{i: ${e}, j: ${t}}`
          },
          code(e) {
            const {
              gen: t,
              data: r,
              $data: a,
              schema: l,
              parentSchema: c,
              schemaCode: u,
              it: d
            } = e;
            if (!a && !l) return;
            const p = t.let("valid"),
              h = c.items ? (0, n.getSchemaTypes)(c.items) : [];
            function m(s, i) {
              const a = t.name("item"),
                l = (0, n.checkDataTypes)(h, a, d.opts.strictNumbers, n.DataType.Wrong),
                c = t.const("indices", o._`{}`);
              t.for(o._`;${s}--;`, () => {
                t.let(a, o._`${r}[${s}]`), t.if(l, o._`continue`), h.length > 1 && t.if(o._`typeof ${a} == "string"`, o._`${a} += "_"`), t.if(o._`typeof ${c}[${a}] == "number"`, () => {
                  t.assign(i, o._`${c}[${a}]`), e.error(), t.assign(p, !1).break();
                }).code(o._`${c}[${a}] = ${s}`);
              });
            }
            function f(n, a) {
              const l = (0, s.useFunc)(t, i.default),
                c = t.name("outer");
              t.label(c).for(o._`;${n}--;`, () => t.for(o._`${a} = ${n}; ${a}--;`, () => t.if(o._`${l}(${r}[${n}], ${r}[${a}])`, () => {
                e.error(), t.assign(p, !1).break(c);
              })));
            }
            e.block$data(p, (function () {
              const n = t.let("i", o._`${r}.length`),
                s = t.let("j");
              e.setParams({
                i: n,
                j: s
              }), t.assign(p, !0), t.if(o._`${n} > 1`, () => (h.length > 0 && !h.some(e => "object" === e || "array" === e) ? m : f)(n, s));
            }), o._`${u} === false`), e.ok(p);
          }
        };
      t.default = a;
    }