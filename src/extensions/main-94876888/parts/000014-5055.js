5055(e, t, r) {
      "use strict";

      t.z3 = void 0;
      const n = r(5183),
        s = r(9657),
        o = r(8255);
      t.z3 = {
        message: ({
          params: {
            property: e,
            depsCount: t,
            deps: r
          }
        }) => {
          const s = 1 === t ? "property" : "properties";
          return n.str`must have ${s} ${r} when property ${e} is present`;
        },
        params: ({
          params: {
            property: e,
            depsCount: t,
            deps: r,
            missingProperty: s
          }
        }) => n._`{property: ${e},
    missingProperty: ${s},
    depsCount: ${t},
    deps: ${r}}`
      };
      const i = {
        keyword: "dependencies",
        type: "object",
        schemaType: "object",
        error: t.z3,
        code(e) {
          const [t, r] = function ({
            schema: e
          }) {
            const t = {},
              r = {};
            for (const n in e) {
              if ("__proto__" === n) continue;
              (Array.isArray(e[n]) ? t : r)[n] = e[n];
            }
            return [t, r];
          }(e);
          a(e, t), c(e, r);
        }
      };
      function a(e, t = e.schema) {
        const {
          gen: r,
          data: s,
          it: i
        } = e;
        if (0 === Object.keys(t).length) return;
        const a = r.let("missing");
        for (const c in t) {
          const u = t[c];
          if (0 === u.length) continue;
          const l = (0, o.propertyInData)(r, s, c, i.opts.ownProperties);
          e.setParams({
            property: c,
            depsCount: u.length,
            deps: u.join(", ")
          }), i.allErrors ? r.if(l, () => {
            for (const t of u) (0, o.checkReportMissingProp)(e, t);
          }) : (r.if(n._`${l} && (${(0, o.checkMissingProp)(e, u, a)})`), (0, o.reportMissingProp)(e, a), r.else());
        }
      }
      function c(e, t = e.schema) {
        const {
            gen: r,
            data: n,
            keyword: i,
            it: a
          } = e,
          c = r.name("valid");
        for (const u in t) (0, s.alwaysValidSchema)(a, t[u]) || (r.if((0, o.propertyInData)(r, n, u, a.opts.ownProperties), () => {
          const t = e.subschema({
            keyword: i,
            schemaProp: u
          }, c);
          e.mergeValidEvaluated(t, c);
        }, () => r.var(c, !0)), e.ok(c));
      }
      t.default = i;
    },
    5801(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(9657),
        o = {
          keyword: "if",
          schemaType: ["object", "boolean"],
          trackErrors: !0,
          error: {
            message: ({
              params: e
            }) => n.str`must match "${e.ifClause}" schema`,
            params: ({
              params: e
            }) => n._`{failingKeyword: ${e.ifClause}}`
          },
          code(e) {
            const {
              gen: t,
              parentSchema: r,
              it: o
            } = e;
            void 0 === r.then && void 0 === r.else && (0, s.checkStrictMode)(o, '"if" without "then" and "else" is ignored');
            const a = i(o, "then"),
              c = i(o, "else");
            if (!a && !c) return;
            const u = t.let("valid", !0),
              l = t.name("_valid");
            if (function () {
              const t = e.subschema({
                keyword: "if",
                compositeRule: !0,
                createErrors: !1,
                allErrors: !1
              }, l);
              e.mergeEvaluated(t);
            }(), e.reset(), a && c) {
              const r = t.let("ifClause");
              e.setParams({
                ifClause: r
              }), t.if(l, d("then", r), d("else", r));
            } else a ? t.if(l, d("then")) : t.if((0, n.not)(l), d("else"));
            function d(r, s) {
              return () => {
                const o = e.subschema({
                  keyword: r
                }, l);
                t.assign(u, l), e.mergeValidEvaluated(o, u), s ? t.assign(s, n._`${r}`) : e.setParams({
                  ifClause: r
                });
              };
            }
            e.pass(u, () => e.error(!0));
          }
        };
      function i(e, t) {
        const r = e.schema[t];
        return void 0 !== r && !(0, s.alwaysValidSchema)(e, r);
      }
      t.default = o;
    },
    3712(e, t, r) {
      "use strict";

      const n = r(8063),
        s = r(5064),
        o = r(28),
        i = r(6876),
        a = r(5383),
        c = r(5055),
        u = r(591),
        l = r(9530),
        d = r(4979),
        p = r(4967),
        f = r(5037),
        h = r(5839),
        m = r(6805),
        g = r(3838),
        y = r(5801),
        _ = r(4443);
      t.default = function (e = !1) {
        const t = [f.default, h.default, m.default, g.default, y.default, _.default, u.default, l.default, c.default, d.default, p.default];
        return e ? t.push(s.default, i.default) : t.push(n.default, o.default), t.push(a.default), t;
      };
    },
    28(e, t, r) {
      "use strict";

      t.validateTuple = void 0;
      const n = r(5183),
        s = r(9657),
        o = r(8255),
        i = {
          keyword: "items",
          type: "array",
          schemaType: ["object", "array", "boolean"],
          before: "uniqueItems",
          code(e) {
            const {
              schema: t,
              it: r
            } = e;
            if (Array.isArray(t)) return a(e, "additionalItems", t);
            r.items = !0, (0, s.alwaysValidSchema)(r, t) || e.ok((0, o.validateArray)(e));
          }
        };
      function a(e, t, r = e.schema) {
        const {
          gen: o,
          parentSchema: i,
          data: a,
          keyword: c,
          it: u
        } = e;
        !function (e) {
          const {
              opts: n,
              errSchemaPath: o
            } = u,
            i = r.length,
            a = i === e.minItems && (i === e.maxItems || !1 === e[t]);
          if (n.strictTuples && !a) {
            const e = `"${c}" is ${i}-tuple, but minItems or maxItems/${t} are not specified or different at path "${o}"`;
            (0, s.checkStrictMode)(u, e, n.strictTuples);
          }
        }(i), u.opts.unevaluated && r.length && !0 !== u.items && (u.items = s.mergeEvaluated.items(o, r.length, u.items));
        const l = o.name("valid"),
          d = o.const("len", n._`${a}.length`);
        r.forEach((t, r) => {
          (0, s.alwaysValidSchema)(u, t) || (o.if(n._`${d} > ${r}`, () => e.subschema({
            keyword: c,
            schemaProp: r,
            dataProp: r
          }, l)), e.ok(l));
        });
      }
      t.validateTuple = a, t.default = i;
    },
    6876(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(9657),
        o = r(8255),
        i = r(8063),
        a = {
          keyword: "items",
          type: "array",
          schemaType: ["object", "boolean"],
          before: "uniqueItems",
          error: {
            message: ({
              params: {
                len: e
              }
            }) => n.str`must NOT have more than ${e} items`,
            params: ({
              params: {
                len: e
              }
            }) => n._`{limit: ${e}}`
          },
          code(e) {
            const {
                schema: t,
                parentSchema: r,
                it: n
              } = e,
              {
                prefixItems: a
              } = r;
            n.items = !0, (0, s.alwaysValidSchema)(n, t) || (a ? (0, i.validateAdditionalItems)(e, a) : e.ok((0, o.validateArray)(e)));
          }
        };
      t.default = a;
    },
    5037(e, t, r) {
      "use strict";

      const n = r(9657),
        s = {
          keyword: "not",
          schemaType: ["object", "boolean"],
          trackErrors: !0,
          code(e) {
            const {
              gen: t,
              schema: r,
              it: s
            } = e;
            if ((0, n.alwaysValidSchema)(s, r)) return void e.fail();
            const o = t.name("valid");
            e.subschema({
              keyword: "not",
              compositeRule: !0,
              createErrors: !1,
              allErrors: !1
            }, o), e.failResult(o, () => e.reset(), () => e.error());
          },
          error: {
            message: "must NOT be valid"
          }
        };
      t.default = s;
    },
    6805(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(9657),
        o = {
          keyword: "oneOf",
          schemaType: "array",
          trackErrors: !0,
          error: {
            message: "must match exactly one schema in oneOf",
            params: ({
              params: e
            }) => n._`{passingSchemas: ${e.passing}}`
          },
          code(e) {
            const {
              gen: t,
              schema: r,
              parentSchema: o,
              it: i
            } = e;
            if (!Array.isArray(r)) throw new Error("ajv implementation error");
            if (i.opts.discriminator && o.discriminator) return;
            const a = r,
              c = t.let("valid", !1),
              u = t.let("passing", null),
              l = t.name("_valid");
            e.setParams({
              passing: u
            }), t.block((function () {
              a.forEach((r, o) => {
                let a;
                (0, s.alwaysValidSchema)(i, r) ? t.var(l, !0) : a = e.subschema({
                  keyword: "oneOf",
                  schemaProp: o,
                  compositeRule: !0
                }, l), o > 0 && t.if(n._`${l} && ${c}`).assign(c, !1).assign(u, n._`[${u}, ${o}]`).else(), t.if(l, () => {
                  t.assign(c, !0), t.assign(u, o), a && e.mergeEvaluated(a, n.Name);
                });
              });
            })), e.result(c, () => e.reset(), () => e.error(!0));
          }
        };
      t.default = o;
    },
    4967(e, t, r) {
      "use strict";

      const n = r(8255),
        s = r(5183),
        o = r(9657),
        i = r(9657),
        a = {
          keyword: "patternProperties",
          type: "object",
          schemaType: "object",
          code(e) {
            const {
                gen: t,
                schema: r,
                data: a,
                parentSchema: c,
                it: u
              } = e,
              {
                opts: l
              } = u,
              d = (0, n.allSchemaProperties)(r),
              p = d.filter(e => (0, o.alwaysValidSchema)(u, r[e]));
            if (0 === d.length || p.length === d.length && (!u.opts.unevaluated || !0 === u.props)) return;
            const f = l.strictSchema && !l.allowMatchingProperties && c.properties,
              h = t.name("valid");
            !0 === u.props || u.props instanceof s.Name || (u.props = (0, i.evaluatedPropsToName)(t, u.props));
            const {
              props: m
            } = u;
            function g(e) {
              for (const t in f) new RegExp(e).test(t) && (0, o.checkStrictMode)(u, `property ${t} matches pattern ${e} (use allowMatchingProperties)`);
            }
            function y(r) {
              t.forIn("key", a, o => {
                t.if(s._`${(0, n.usePattern)(e, r)}.test(${o})`, () => {
                  const n = p.includes(r);
                  n || e.subschema({
                    keyword: "patternProperties",
                    schemaProp: r,
                    dataProp: o,
                    dataPropType: i.Type.Str
                  }, h), u.opts.unevaluated && !0 !== m ? t.assign(s._`${m}[${o}]`, !0) : n || u.allErrors || t.if((0, s.not)(h), () => t.break());
                });
              });
            }
            !function () {
              for (const e of d) f && g(e), u.allErrors ? y(e) : (t.var(h, !0), y(e), t.if(h));
            }();
          }
        };
      t.default = a;
    },
    5064(e, t, r) {
      "use strict";

      const n = r(28),
        s = {
          keyword: "prefixItems",
          type: "array",
          schemaType: ["array"],
          before: "uniqueItems",
          code: e => (0, n.validateTuple)(e, "items")
        };
      t.default = s;
    },
    4979(e, t, r) {
      "use strict";

      const n = r(1188),
        s = r(8255),
        o = r(9657),
        i = r(9530),
        a = {
          keyword: "properties",
          type: "object",
          schemaType: "object",
          code(e) {
            const {
              gen: t,
              schema: r,
              parentSchema: a,
              data: c,
              it: u
            } = e;
            "all" === u.opts.removeAdditional && void 0 === a.additionalProperties && i.default.code(new n.KeywordCxt(u, i.default, "additionalProperties"));
            const l = (0, s.allSchemaProperties)(r);
            for (const e of l) u.definedProperties.add(e);
            u.opts.unevaluated && l.length && !0 !== u.props && (u.props = o.mergeEvaluated.props(t, (0, o.toHash)(l), u.props));
            const d = l.filter(e => !(0, o.alwaysValidSchema)(u, r[e]));
            if (0 === d.length) return;
            const p = t.name("valid");
            for (const r of d) f(r) ? h(r) : (t.if((0, s.propertyInData)(t, c, r, u.opts.ownProperties)), h(r), u.allErrors || t.else().var(p, !0), t.endIf()), e.it.definedProperties.add(r), e.ok(p);
            function f(e) {
              return u.opts.useDefaults && !u.compositeRule && void 0 !== r[e].default;
            }
            function h(t) {
              e.subschema({
                keyword: "properties",
                schemaProp: t,
                dataProp: t
              }, p);
            }
          }
        };
      t.default = a;
    },
    591(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(9657),
        o = {
          keyword: "propertyNames",
          type: "object",
          schemaType: ["object", "boolean"],
          error: {
            message: "property name must be valid",
            params: ({
              params: e
            }) => n._`{propertyName: ${e.propertyName}}`
          },
          code(e) {
            const {
              gen: t,
              schema: r,
              data: o,
              it: i
            } = e;
            if ((0, s.alwaysValidSchema)(i, r)) return;
            const a = t.name("valid");
            t.forIn("key", o, r => {
              e.setParams({
                propertyName: r
              }), e.subschema({
                keyword: "propertyNames",
                data: r,
                dataTypes: ["string"],
                propertyName: r,
                compositeRule: !0
              }, a), t.if((0, n.not)(a), () => {
                e.error(!0), i.allErrors || t.break();
              });
            }), e.ok(a);
          }
        };
      t.default = o;
    },
    4443(e, t, r) {
      "use strict";

      const n = r(9657),
        s = {
          keyword: ["then", "else"],
          schemaType: ["object", "boolean"],
          code({
            keyword: e,
            parentSchema: t,
            it: r
          }) {
            void 0 === t.if && (0, n.checkStrictMode)(r, `"${e}" without "if" is ignored`);
          }
        };
      t.default = s;
    },
    8255(e, t, r) {
      "use strict";

      t.validateUnion = t.validateArray = t.usePattern = t.callValidateCode = t.allSchemaProperties = t.noPropertyInData = t.propertyInData = t.isOwnProperty = t.reportMissingProp = t.checkMissingProp = t.checkReportMissingProp = void 0;
      const n = r(5183),
        s = r(9657),
        o = r(4489),
        i = r(9657);
      function a(e) {
        return e.scopeValue("func", {
          ref: Object.prototype.hasOwnProperty,
          code: n._`Object.prototype.hasOwnProperty`
        });
      }
      function c(e, t, r) {
        return n._`${a(e)}.call(${t}, ${r})`;
      }
      function u(e, t, r, s) {
        const o = n._`${t}${(0, n.getProperty)(r)} === undefined`;
        return s ? (0, n.or)(o, (0, n.not)(c(e, t, r))) : o;
      }
      function l(e) {
        return e ? Object.keys(e).filter(e => "__proto__" !== e) : [];
      }
      t.checkReportMissingProp = function (e, t) {
        const {
          gen: r,
          data: s,
          it: o
        } = e;
        r.if(u(r, s, t, o.opts.ownProperties), () => {
          e.setParams({
            missingProperty: n._`${t}`
          }, !0), e.error();
        });
      }, t.checkMissingProp = function ({
        gen: e,
        data: t,
        it: {
          opts: r
        }
      }, s, o) {
        return (0, n.or)(...s.map(s => (0, n.and)(u(e, t, s, r.ownProperties), n._`${o} = ${s}`)));
      }, t.reportMissingProp = function (e, t) {
        e.setParams({
          missingProperty: t
        }, !0), e.error();
      }, t.isOwnProperty = c, t.propertyInData = function (e, t, r, s) {
        const o = n._`${t}${(0, n.getProperty)(r)} !== undefined`;
        return s ? n._`${o} && ${c(e, t, r)}` : o;
      }, t.noPropertyInData = u, t.allSchemaProperties = l, t.callValidateCode = function ({
        schemaCode: e,
        data: t,
        it: {
          gen: r,
          topSchemaRef: s,
          schemaPath: i,
          errorPath: a
        },
        it: c
      }, u, l, d) {
        const p = d ? n._`${e}, ${t}, ${s}${i}` : t,
          f = [[o.default.instancePath, (0, n.strConcat)(o.default.instancePath, a)], [o.default.parentData, c.parentData], [o.default.parentDataProperty, c.parentDataProperty], [o.default.rootData, o.default.rootData]];
        c.opts.dynamicRef && f.push([o.default.dynamicAnchors, o.default.dynamicAnchors]);
        const h = n._`${p}, ${r.object(...f)}`;
        return l !== n.nil ? n._`${u}.call(${l}, ${h})` : n._`${u}(${h})`;
      };
      const d = n._`new RegExp`;
      t.usePattern = function ({
        gen: e,
        it: {
          opts: t
        }
      }, r) {
        const s = t.unicodeRegExp ? "u" : "",
          {
            regExp: o
          } = t.code,
          a = o(r, s);
        return e.scopeValue("pattern", {
          key: a.toString(),
          ref: a,
          code: n._`${"new RegExp" === o.code ? d : (0, i.useFunc)(e, o)}(${r}, ${s})`
        });
      }, t.validateArray = function (e) {
        const {
            gen: t,
            data: r,
            keyword: o,
            it: i
          } = e,
          a = t.name("valid");
        if (i.allErrors) {
          const e = t.let("valid", !0);
          return c(() => t.assign(e, !1)), e;
        }
        return t.var(a, !0), c(() => t.break()), a;
        function c(i) {
          const c = t.const("len", n._`${r}.length`);
          t.forRange("i", 0, c, r => {
            e.subschema({
              keyword: o,
              dataProp: r,
              dataPropType: s.Type.Num
            }, a), t.if((0, n.not)(a), i);
          });
        }
      }, t.validateUnion = function (e) {
        const {
          gen: t,
          schema: r,
          keyword: o,
          it: i
        } = e;
        if (!Array.isArray(r)) throw new Error("ajv implementation error");
        if (r.some(e => (0, s.alwaysValidSchema)(i, e)) && !i.opts.unevaluated) return;
        const a = t.let("valid", !1),
          c = t.name("_valid");
        t.block(() => r.forEach((r, s) => {
          const i = e.subschema({
            keyword: o,
            schemaProp: s,
            compositeRule: !0
          }, c);
          t.assign(a, n._`${a} || ${c}`);
          e.mergeValidEvaluated(i, c) || t.if((0, n.not)(a));
        })), e.result(a, () => e.reset(), () => e.error(!0));
      };
    },
    8509(e, t) {
      "use strict";

      const r = {
        keyword: "id",
        code() {
          throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
        }
      };
      t.default = r;
    },
    6790(e, t, r) {
      "use strict";

      const n = r(8509),
        s = r(5319),
        o = ["$schema", "$id", "$defs", "$vocabulary", {
          keyword: "$comment"
        }, "definitions", n.default, s.default];
      t.default = o;
    },
    5319(e, t, r) {
      "use strict";

      const n = r(4989),
        s = r(8255),
        o = r(5183),
        i = r(4489),
        a = r(6257),
        c = r(9657),
        u = {
          keyword: "$ref",
          schemaType: "string",
          code(e) {
            const {
                gen: t,
                schema: r,
                it: s
              } = e,
              {
                baseId: i,
                schemaEnv: c,
                validateName: u,
                opts: p,
                self: f
              } = s,
              {
                root: h
              } = c;
            if (("#" === r || "#/" === r) && i === h.baseId) return function () {
              if (c === h) return d(e, u, c, c.$async);
              const r = t.scopeValue("root", {
                ref: h
              });
              return d(e, o._`${r}.validate`, h, h.$async);
            }();
            const m = a.resolveRef.call(f, h, i, r);
            if (void 0 === m) throw new n.default(s.opts.uriResolver, i, r);
            return m instanceof a.SchemaEnv ? function (t) {
              const r = l(e, t);
              d(e, r, t, t.$async);
            }(m) : function (n) {
              const s = t.scopeValue("schema", !0 === p.code.source ? {
                  ref: n,
                  code: (0, o.stringify)(n)
                } : {
                  ref: n
                }),
                i = t.name("valid"),
                a = e.subschema({
                  schema: n,
                  dataTypes: [],
                  schemaPath: o.nil,
                  topSchemaRef: s,
                  errSchemaPath: r
                }, i);
              e.mergeEvaluated(a), e.ok(i);
            }(m);
          }
        };
      function l(e, t) {
        const {
          gen: r
        } = e;
        return t.validate ? r.scopeValue("validate", {
          ref: t.validate
        }) : o._`${r.scopeValue("wrapper", {
          ref: t
        })}.validate`;
      }
      function d(e, t, r, n) {
        const {
            gen: a,
            it: u
          } = e,
          {
            allErrors: l,
            schemaEnv: d,
            opts: p
          } = u,
          f = p.passContext ? i.default.this : o.nil;
        function h(e) {
          const t = o._`${e}.errors`;
          a.assign(i.default.vErrors, o._`${i.default.vErrors} === null ? ${t} : ${i.default.vErrors}.concat(${t})`), a.assign(i.default.errors, o._`${i.default.vErrors}.length`);
        }
        function m(e) {
          var t;
          if (!u.opts.unevaluated) return;
          const n = null === (t = null == r ? void 0 : r.validate) || void 0 === t ? void 0 : t.evaluated;
          if (!0 !== u.props) if (n && !n.dynamicProps) void 0 !== n.props && (u.props = c.mergeEvaluated.props(a, n.props, u.props));else {
            const t = a.var("props", o._`${e}.evaluated.props`);
            u.props = c.mergeEvaluated.props(a, t, u.props, o.Name);
          }
          if (!0 !== u.items) if (n && !n.dynamicItems) void 0 !== n.items && (u.items = c.mergeEvaluated.items(a, n.items, u.items));else {
            const t = a.var("items", o._`${e}.evaluated.items`);
            u.items = c.mergeEvaluated.items(a, t, u.items, o.Name);
          }
        }
        n ? function () {
          if (!d.$async) throw new Error("async schema referenced by sync schema");
          const r = a.let("valid");
          a.try(() => {
            a.code(o._`await ${(0, s.callValidateCode)(e, t, f)}`), m(t), l || a.assign(r, !0);
          }, e => {
            a.if(o._`!(${e} instanceof ${u.ValidationError})`, () => a.throw(e)), h(e), l || a.assign(r, !1);
          }), e.ok(r);
        }() : e.result((0, s.callValidateCode)(e, t, f), () => m(t), () => h(t));
      }
      t.default = u;
    },
    3819(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(3770),
        o = r(6257),
        i = r(4989),
        a = r(9657),
        c = {
          keyword: "discriminator",
          type: "object",
          schemaType: "object",
          error: {
            message: ({
              params: {
                discrError: e,
                tagName: t
              }
            }) => e === s.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
            params: ({
              params: {
                discrError: e,
                tag: t,
                tagName: r
              }
            }) => n._`{error: ${e}, tag: ${r}, tagValue: ${t}}`
          },
          code(e) {
            const {
                gen: t,
                data: r,
                schema: c,
                parentSchema: u,
                it: l
              } = e,
              {
                oneOf: d
              } = u;
            if (!l.opts.discriminator) throw new Error("discriminator: requires discriminator option");
            const p = c.propertyName;
            if ("string" != typeof p) throw new Error("discriminator: requires propertyName");
            if (c.mapping) throw new Error("discriminator: mapping is not supported");
            if (!d) throw new Error("discriminator: requires oneOf keyword");
            const f = t.let("valid", !1),
              h = t.const("tag", n._`${r}${(0, n.getProperty)(p)}`);
            function m(r) {
              const s = t.name("valid"),
                o = e.subschema({
                  keyword: "oneOf",
                  schemaProp: r
                }, s);
              return e.mergeEvaluated(o, n.Name), s;
            }
            t.if(n._`typeof ${h} == "string"`, () => function () {
              const r = function () {
                var e;
                const t = {},
                  r = s(u);
                let n = !0;
                for (let t = 0; t < d.length; t++) {
                  let u = d[t];
                  if ((null == u ? void 0 : u.$ref) && !(0, a.schemaHasRulesButRef)(u, l.self.RULES)) {
                    const e = u.$ref;
                    if (u = o.resolveRef.call(l.self, l.schemaEnv.root, l.baseId, e), u instanceof o.SchemaEnv && (u = u.schema), void 0 === u) throw new i.default(l.opts.uriResolver, l.baseId, e);
                  }
                  const f = null === (e = null == u ? void 0 : u.properties) || void 0 === e ? void 0 : e[p];
                  if ("object" != typeof f) throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${p}"`);
                  n = n && (r || s(u)), c(f, t);
                }
                if (!n) throw new Error(`discriminator: "${p}" must be required`);
                return t;
                function s({
                  required: e
                }) {
                  return Array.isArray(e) && e.includes(p);
                }
                function c(e, t) {
                  if (e.const) f(e.const, t);else {
                    if (!e.enum) throw new Error(`discriminator: "properties/${p}" must have "const" or "enum"`);
                    for (const r of e.enum) f(r, t);
                  }
                }
                function f(e, r) {
                  if ("string" != typeof e || e in t) throw new Error(`discriminator: "${p}" values must be unique strings`);
                  t[e] = r;
                }
              }();
              t.if(!1);
              for (const e in r) t.elseIf(n._`${h} === ${e}`), t.assign(f, m(r[e]));
              t.else(), e.error(!1, {
                discrError: s.DiscrError.Mapping,
                tag: h,
                tagName: p
              }), t.endIf();
            }(), () => e.error(!1, {
              discrError: s.DiscrError.Tag,
              tag: h,
              tagName: p
            })), e.ok(f);
          }
        };
      t.default = c;
    },
    3770(e, t) {
      "use strict";

      var r;
      t.DiscrError = void 0, function (e) {
        e.Tag = "tag", e.Mapping = "mapping";
      }(r || (t.DiscrError = r = {}));
    },
    414(e, t, r) {
      "use strict";

      const n = r(6790),
        s = r(2074),
        o = r(3712),
        i = r(6066),
        a = r(3475),
        c = [n.default, s.default, (0, o.default)(), i.default, a.metadataVocabulary, a.contentVocabulary];
      t.default = c;
    },
    5120(e, t, r) {
      "use strict";

      const n = r(5183),
        s = {
          keyword: "format",
          type: ["number", "string"],
          schemaType: "string",
          $data: !0,
          error: {
            message: ({
              schemaCode: e
            }) => n.str`must match format "${e}"`,
            params: ({
              schemaCode: e
            }) => n._`{format: ${e}}`
          },
          code(e, t) {
            const {
                gen: r,
                data: s,
                $data: o,
                schema: i,
                schemaCode: a,
                it: c
              } = e,
              {
                opts: u,
                errSchemaPath: l,
                schemaEnv: d,
                self: p
              } = c;
            u.validateFormats && (o ? function () {
              const o = r.scopeValue("formats", {
                  ref: p.formats,
                  code: u.code.formats
                }),
                i = r.const("fDef", n._`${o}[${a}]`),
                c = r.let("fType"),
                l = r.let("format");
              r.if(n._`typeof ${i} == "object" && !(${i} instanceof RegExp)`, () => r.assign(c, n._`${i}.type || "string"`).assign(l, n._`${i}.validate`), () => r.assign(c, n._`"string"`).assign(l, i)), e.fail$data((0, n.or)(!1 === u.strictSchema ? n.nil : n._`${a} && !${l}`, function () {
                const e = d.$async ? n._`(${i}.async ? await ${l}(${s}) : ${l}(${s}))` : n._`${l}(${s})`,
                  r = n._`(typeof ${l} == "function" ? ${e} : ${l}.test(${s}))`;
                return n._`${l} && ${l} !== true && ${c} === ${t} && !${r}`;
              }()));
            }() : function () {
              const o = p.formats[i];
              if (!o) return void function () {
                if (!1 === u.strictSchema) return void p.logger.warn(e());
                throw new Error(e());
                function e() {
                  return `unknown format "${i}" ignored in schema at path "${l}"`;
                }
              }();
              if (!0 === o) return;
              const [a, c, f] = function (e) {
                const t = e instanceof RegExp ? (0, n.regexpCode)(e) : u.code.formats ? n._`${u.code.formats}${(0, n.getProperty)(i)}` : void 0,
                  s = r.scopeValue("formats", {
                    key: i,
                    ref: e,
                    code: t
                  });
                if ("object" == typeof e && !(e instanceof RegExp)) return [e.type || "string", e.validate, n._`${s}.validate`];
                return ["string", e, s];
              }(o);
              a === t && e.pass(function () {
                if ("object" == typeof o && !(o instanceof RegExp) && o.async) {
                  if (!d.$async) throw new Error("async format in sync schema");
                  return n._`await ${f}(${s})`;
                }
                return "function" == typeof c ? n._`${f}(${s})` : n._`${f}.test(${s})`;
              }());
            }());
          }
        };
      t.default = s;
    },
    6066(e, t, r) {
      "use strict";

      const n = [r(5120).default];
      t.default = n;
    },
    3475(e, t) {
      "use strict";

      t.contentVocabulary = t.metadataVocabulary = void 0, t.metadataVocabulary = ["title", "description", "default", "deprecated", "readOnly", "writeOnly", "examples"], t.contentVocabulary = ["contentMediaType", "contentEncoding", "contentSchema"];
    },
    9633(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(9657),
        o = r(9244),
        i = {
          keyword: "const",
          $data: !0,
          error: {
            message: "must be equal to constant",
            params: ({
              schemaCode: e
            }) => n._`{allowedValue: ${e}}`
          },
          code(e) {
            const {
              gen: t,
              data: r,
              $data: i,
              schemaCode: a,
              schema: c
            } = e;
            i || c && "object" == typeof c ? e.fail$data(n._`!${(0, s.useFunc)(t, o.default)}(${r}, ${a})`) : e.fail(n._`${c} !== ${r}`);
          }
        };
      t.default = i;
    },
    9925(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(9657),
        o = r(9244),
        i = {
          keyword: "enum",
          schemaType: "array",
          $data: !0,
          error: {
            message: "must be equal to one of the allowed values",
            params: ({
              schemaCode: e
            }) => n._`{allowedValues: ${e}}`
          },
          code(e) {
            const {
              gen: t,
              data: r,
              $data: i,
              schema: a,
              schemaCode: c,
              it: u
            } = e;
            if (!i && 0 === a.length) throw new Error("enum must have non-empty array");
            const l = a.length >= u.opts.loopEnum;
            let d;
            const p = () => null != d ? d : d = (0, s.useFunc)(t, o.default);
            let f;
            if (l || i) f = t.let("valid"), e.block$data(f, (function () {
              t.assign(f, !1), t.forOf("v", c, e => t.if(n._`${p()}(${r}, ${e})`, () => t.assign(f, !0).break()));
            }));else {
              if (!Array.isArray(a)) throw new Error("ajv implementation error");
              const e = t.const("vSchema", c);
              f = (0, n.or)(...a.map((t, s) => function (e, t) {
                const s = a[t];
                return "object" == typeof s && null !== s ? n._`${p()}(${r}, ${e}[${t}])` : n._`${r} === ${s}`;
              }(e, s)));
            }
            e.pass(f);
          }
        };
      t.default = i;
    },
    2074(e, t, r) {
      "use strict";

      const n = r(8408),
        s = r(4493),
        o = r(4573),
        i = r(0),
        a = r(3640),
        c = r(8241),
        u = r(3589),
        l = r(4627),
        d = r(9633),
        p = r(9925),
        f = [n.default, s.default, o.default, i.default, a.default, c.default, u.default, l.default, {
          keyword: "type",
          schemaType: ["string", "array"]
        }, {
          keyword: "nullable",
          schemaType: "boolean"
        }, d.default, p.default];
      t.default = f;
    },
    3589(e, t, r) {
      "use strict";

      const n = r(5183),
        s = {
          keyword: ["maxItems", "minItems"],
          type: "array",
          schemaType: "number",
          $data: !0,
          error: {
            message({
              keyword: e,
              schemaCode: t
            }) {
              const r = "maxItems" === e ? "more" : "fewer";
              return n.str`must NOT have ${r} than ${t} items`;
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
              o = "maxItems" === t ? n.operators.GT : n.operators.LT;
            e.fail$data(n._`${r}.length ${o} ${s}`);
          }
        };
      t.default = s;
    },
    4573(e, t, r) {
      "use strict";

      const n = r(5183),
        s = r(9657),
        o = r(247),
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
              u = !1 === a.opts.unicode ? n._`${r}.length` : n._`${(0, s.useFunc)(e.gen, o.default)}(${r})`;
            e.fail$data(n._`${u} ${c} ${i}`);
          }
        };
      t.default = i;
    }