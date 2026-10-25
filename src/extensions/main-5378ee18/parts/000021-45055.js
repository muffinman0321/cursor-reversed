45055(e, t, r) {
      "use strict";

      t.z3 = void 0;
      const n = r(95183),
        o = r(79657),
        s = r(68255);
      t.z3 = {
        message: ({
          params: {
            property: e,
            depsCount: t,
            deps: r
          }
        }) => {
          const o = 1 === t ? "property" : "properties";
          return n.str`must have ${o} ${r} when property ${e} is present`;
        },
        params: ({
          params: {
            property: e,
            depsCount: t,
            deps: r,
            missingProperty: o
          }
        }) => n._`{property: ${e},
    missingProperty: ${o},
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
          a(e, t), l(e, r);
        }
      };
      function a(e, t = e.schema) {
        const {
          gen: r,
          data: o,
          it: i
        } = e;
        if (0 === Object.keys(t).length) return;
        const a = r.let("missing");
        for (const l in t) {
          const c = t[l];
          if (0 === c.length) continue;
          const u = (0, s.propertyInData)(r, o, l, i.opts.ownProperties);
          e.setParams({
            property: l,
            depsCount: c.length,
            deps: c.join(", ")
          }), i.allErrors ? r.if(u, () => {
            for (const t of c) (0, s.checkReportMissingProp)(e, t);
          }) : (r.if(n._`${u} && (${(0, s.checkMissingProp)(e, c, a)})`), (0, s.reportMissingProp)(e, a), r.else());
        }
      }
      function l(e, t = e.schema) {
        const {
            gen: r,
            data: n,
            keyword: i,
            it: a
          } = e,
          l = r.name("valid");
        for (const c in t) (0, o.alwaysValidSchema)(a, t[c]) || (r.if((0, s.propertyInData)(r, n, c, a.opts.ownProperties), () => {
          const t = e.subschema({
            keyword: i,
            schemaProp: c
          }, l);
          e.mergeValidEvaluated(t, l);
        }, () => r.var(l, !0)), e.ok(l));
      }
      t.default = i;
    },
    35801(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = {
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
              it: s
            } = e;
            void 0 === r.then && void 0 === r.else && (0, o.checkStrictMode)(s, '"if" without "then" and "else" is ignored');
            const a = i(s, "then"),
              l = i(s, "else");
            if (!a && !l) return;
            const c = t.let("valid", !0),
              u = t.name("_valid");
            if (function () {
              const t = e.subschema({
                keyword: "if",
                compositeRule: !0,
                createErrors: !1,
                allErrors: !1
              }, u);
              e.mergeEvaluated(t);
            }(), e.reset(), a && l) {
              const r = t.let("ifClause");
              e.setParams({
                ifClause: r
              }), t.if(u, d("then", r), d("else", r));
            } else a ? t.if(u, d("then")) : t.if((0, n.not)(u), d("else"));
            function d(r, o) {
              return () => {
                const s = e.subschema({
                  keyword: r
                }, u);
                t.assign(c, u), e.mergeValidEvaluated(s, c), o ? t.assign(o, n._`${r}`) : e.setParams({
                  ifClause: r
                });
              };
            }
            e.pass(c, () => e.error(!0));
          }
        };
      function i(e, t) {
        const r = e.schema[t];
        return void 0 !== r && !(0, o.alwaysValidSchema)(e, r);
      }
      t.default = s;
    },
    73712(e, t, r) {
      "use strict";

      const n = r(98063),
        o = r(75064),
        s = r(40028),
        i = r(86876),
        a = r(35383),
        l = r(45055),
        c = r(60591),
        u = r(99530),
        d = r(24979),
        p = r(64967),
        h = r(45037),
        m = r(55839),
        f = r(56805),
        g = r(3838),
        y = r(35801),
        v = r(66824);
      t.default = function (e = !1) {
        const t = [h.default, m.default, f.default, g.default, y.default, v.default, c.default, u.default, l.default, d.default, p.default];
        return e ? t.push(o.default, i.default) : t.push(n.default, s.default), t.push(a.default), t;
      };
    },
    40028(e, t, r) {
      "use strict";

      t.validateTuple = void 0;
      const n = r(95183),
        o = r(79657),
        s = r(68255),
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
            r.items = !0, (0, o.alwaysValidSchema)(r, t) || e.ok((0, s.validateArray)(e));
          }
        };
      function a(e, t, r = e.schema) {
        const {
          gen: s,
          parentSchema: i,
          data: a,
          keyword: l,
          it: c
        } = e;
        !function (e) {
          const {
              opts: n,
              errSchemaPath: s
            } = c,
            i = r.length,
            a = i === e.minItems && (i === e.maxItems || !1 === e[t]);
          if (n.strictTuples && !a) {
            const e = `"${l}" is ${i}-tuple, but minItems or maxItems/${t} are not specified or different at path "${s}"`;
            (0, o.checkStrictMode)(c, e, n.strictTuples);
          }
        }(i), c.opts.unevaluated && r.length && !0 !== c.items && (c.items = o.mergeEvaluated.items(s, r.length, c.items));
        const u = s.name("valid"),
          d = s.const("len", n._`${a}.length`);
        r.forEach((t, r) => {
          (0, o.alwaysValidSchema)(c, t) || (s.if(n._`${d} > ${r}`, () => e.subschema({
            keyword: l,
            schemaProp: r,
            dataProp: r
          }, u)), e.ok(u));
        });
      }
      t.validateTuple = a, t.default = i;
    },
    86876(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = r(68255),
        i = r(98063),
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
            n.items = !0, (0, o.alwaysValidSchema)(n, t) || (a ? (0, i.validateAdditionalItems)(e, a) : e.ok((0, s.validateArray)(e)));
          }
        };
      t.default = a;
    },
    45037(e, t, r) {
      "use strict";

      const n = r(79657),
        o = {
          keyword: "not",
          schemaType: ["object", "boolean"],
          trackErrors: !0,
          code(e) {
            const {
              gen: t,
              schema: r,
              it: o
            } = e;
            if ((0, n.alwaysValidSchema)(o, r)) return void e.fail();
            const s = t.name("valid");
            e.subschema({
              keyword: "not",
              compositeRule: !0,
              createErrors: !1,
              allErrors: !1
            }, s), e.failResult(s, () => e.reset(), () => e.error());
          },
          error: {
            message: "must NOT be valid"
          }
        };
      t.default = o;
    },
    56805(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = {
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
              parentSchema: s,
              it: i
            } = e;
            if (!Array.isArray(r)) throw new Error("ajv implementation error");
            if (i.opts.discriminator && s.discriminator) return;
            const a = r,
              l = t.let("valid", !1),
              c = t.let("passing", null),
              u = t.name("_valid");
            e.setParams({
              passing: c
            }), t.block((function () {
              a.forEach((r, s) => {
                let a;
                (0, o.alwaysValidSchema)(i, r) ? t.var(u, !0) : a = e.subschema({
                  keyword: "oneOf",
                  schemaProp: s,
                  compositeRule: !0
                }, u), s > 0 && t.if(n._`${u} && ${l}`).assign(l, !1).assign(c, n._`[${c}, ${s}]`).else(), t.if(u, () => {
                  t.assign(l, !0), t.assign(c, s), a && e.mergeEvaluated(a, n.Name);
                });
              });
            })), e.result(l, () => e.reset(), () => e.error(!0));
          }
        };
      t.default = s;
    },
    64967(e, t, r) {
      "use strict";

      const n = r(68255),
        o = r(95183),
        s = r(79657),
        i = r(79657),
        a = {
          keyword: "patternProperties",
          type: "object",
          schemaType: "object",
          code(e) {
            const {
                gen: t,
                schema: r,
                data: a,
                parentSchema: l,
                it: c
              } = e,
              {
                opts: u
              } = c,
              d = (0, n.allSchemaProperties)(r),
              p = d.filter(e => (0, s.alwaysValidSchema)(c, r[e]));
            if (0 === d.length || p.length === d.length && (!c.opts.unevaluated || !0 === c.props)) return;
            const h = u.strictSchema && !u.allowMatchingProperties && l.properties,
              m = t.name("valid");
            !0 === c.props || c.props instanceof o.Name || (c.props = (0, i.evaluatedPropsToName)(t, c.props));
            const {
              props: f
            } = c;
            function g(e) {
              for (const t in h) new RegExp(e).test(t) && (0, s.checkStrictMode)(c, `property ${t} matches pattern ${e} (use allowMatchingProperties)`);
            }
            function y(r) {
              t.forIn("key", a, s => {
                t.if(o._`${(0, n.usePattern)(e, r)}.test(${s})`, () => {
                  const n = p.includes(r);
                  n || e.subschema({
                    keyword: "patternProperties",
                    schemaProp: r,
                    dataProp: s,
                    dataPropType: i.Type.Str
                  }, m), c.opts.unevaluated && !0 !== f ? t.assign(o._`${f}[${s}]`, !0) : n || c.allErrors || t.if((0, o.not)(m), () => t.break());
                });
              });
            }
            !function () {
              for (const e of d) h && g(e), c.allErrors ? y(e) : (t.var(m, !0), y(e), t.if(m));
            }();
          }
        };
      t.default = a;
    },
    75064(e, t, r) {
      "use strict";

      const n = r(40028),
        o = {
          keyword: "prefixItems",
          type: "array",
          schemaType: ["array"],
          before: "uniqueItems",
          code: e => (0, n.validateTuple)(e, "items")
        };
      t.default = o;
    },
    24979(e, t, r) {
      "use strict";

      const n = r(21188),
        o = r(68255),
        s = r(79657),
        i = r(99530),
        a = {
          keyword: "properties",
          type: "object",
          schemaType: "object",
          code(e) {
            const {
              gen: t,
              schema: r,
              parentSchema: a,
              data: l,
              it: c
            } = e;
            "all" === c.opts.removeAdditional && void 0 === a.additionalProperties && i.default.code(new n.KeywordCxt(c, i.default, "additionalProperties"));
            const u = (0, o.allSchemaProperties)(r);
            for (const e of u) c.definedProperties.add(e);
            c.opts.unevaluated && u.length && !0 !== c.props && (c.props = s.mergeEvaluated.props(t, (0, s.toHash)(u), c.props));
            const d = u.filter(e => !(0, s.alwaysValidSchema)(c, r[e]));
            if (0 === d.length) return;
            const p = t.name("valid");
            for (const r of d) h(r) ? m(r) : (t.if((0, o.propertyInData)(t, l, r, c.opts.ownProperties)), m(r), c.allErrors || t.else().var(p, !0), t.endIf()), e.it.definedProperties.add(r), e.ok(p);
            function h(e) {
              return c.opts.useDefaults && !c.compositeRule && void 0 !== r[e].default;
            }
            function m(t) {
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
    60591(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = {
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
              data: s,
              it: i
            } = e;
            if ((0, o.alwaysValidSchema)(i, r)) return;
            const a = t.name("valid");
            t.forIn("key", s, r => {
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
      t.default = s;
    },
    66824(e, t, r) {
      "use strict";

      const n = r(79657),
        o = {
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
      t.default = o;
    },
    68255(e, t, r) {
      "use strict";

      t.validateUnion = t.validateArray = t.usePattern = t.callValidateCode = t.allSchemaProperties = t.noPropertyInData = t.propertyInData = t.isOwnProperty = t.reportMissingProp = t.checkMissingProp = t.checkReportMissingProp = void 0;
      const n = r(95183),
        o = r(79657),
        s = r(44489),
        i = r(79657);
      function a(e) {
        return e.scopeValue("func", {
          ref: Object.prototype.hasOwnProperty,
          code: n._`Object.prototype.hasOwnProperty`
        });
      }
      function l(e, t, r) {
        return n._`${a(e)}.call(${t}, ${r})`;
      }
      function c(e, t, r, o) {
        const s = n._`${t}${(0, n.getProperty)(r)} === undefined`;
        return o ? (0, n.or)(s, (0, n.not)(l(e, t, r))) : s;
      }
      function u(e) {
        return e ? Object.keys(e).filter(e => "__proto__" !== e) : [];
      }
      t.checkReportMissingProp = function (e, t) {
        const {
          gen: r,
          data: o,
          it: s
        } = e;
        r.if(c(r, o, t, s.opts.ownProperties), () => {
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
      }, o, s) {
        return (0, n.or)(...o.map(o => (0, n.and)(c(e, t, o, r.ownProperties), n._`${s} = ${o}`)));
      }, t.reportMissingProp = function (e, t) {
        e.setParams({
          missingProperty: t
        }, !0), e.error();
      }, t.isOwnProperty = l, t.propertyInData = function (e, t, r, o) {
        const s = n._`${t}${(0, n.getProperty)(r)} !== undefined`;
        return o ? n._`${s} && ${l(e, t, r)}` : s;
      }, t.noPropertyInData = c, t.allSchemaProperties = u, t.callValidateCode = function ({
        schemaCode: e,
        data: t,
        it: {
          gen: r,
          topSchemaRef: o,
          schemaPath: i,
          errorPath: a
        },
        it: l
      }, c, u, d) {
        const p = d ? n._`${e}, ${t}, ${o}${i}` : t,
          h = [[s.default.instancePath, (0, n.strConcat)(s.default.instancePath, a)], [s.default.parentData, l.parentData], [s.default.parentDataProperty, l.parentDataProperty], [s.default.rootData, s.default.rootData]];
        l.opts.dynamicRef && h.push([s.default.dynamicAnchors, s.default.dynamicAnchors]);
        const m = n._`${p}, ${r.object(...h)}`;
        return u !== n.nil ? n._`${c}.call(${u}, ${m})` : n._`${c}(${m})`;
      };
      const d = n._`new RegExp`;
      t.usePattern = function ({
        gen: e,
        it: {
          opts: t
        }
      }, r) {
        const o = t.unicodeRegExp ? "u" : "",
          {
            regExp: s
          } = t.code,
          a = s(r, o);
        return e.scopeValue("pattern", {
          key: a.toString(),
          ref: a,
          code: n._`${"new RegExp" === s.code ? d : (0, i.useFunc)(e, s)}(${r}, ${o})`
        });
      }, t.validateArray = function (e) {
        const {
            gen: t,
            data: r,
            keyword: s,
            it: i
          } = e,
          a = t.name("valid");
        if (i.allErrors) {
          const e = t.let("valid", !0);
          return l(() => t.assign(e, !1)), e;
        }
        return t.var(a, !0), l(() => t.break()), a;
        function l(i) {
          const l = t.const("len", n._`${r}.length`);
          t.forRange("i", 0, l, r => {
            e.subschema({
              keyword: s,
              dataProp: r,
              dataPropType: o.Type.Num
            }, a), t.if((0, n.not)(a), i);
          });
        }
      }, t.validateUnion = function (e) {
        const {
          gen: t,
          schema: r,
          keyword: s,
          it: i
        } = e;
        if (!Array.isArray(r)) throw new Error("ajv implementation error");
        if (r.some(e => (0, o.alwaysValidSchema)(i, e)) && !i.opts.unevaluated) return;
        const a = t.let("valid", !1),
          l = t.name("_valid");
        t.block(() => r.forEach((r, o) => {
          const i = e.subschema({
            keyword: s,
            schemaProp: o,
            compositeRule: !0
          }, l);
          t.assign(a, n._`${a} || ${l}`);
          e.mergeValidEvaluated(i, l) || t.if((0, n.not)(a));
        })), e.result(a, () => e.reset(), () => e.error(!0));
      };
    },
    98509(e, t) {
      "use strict";

      const r = {
        keyword: "id",
        code() {
          throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
        }
      };
      t.default = r;
    },
    36790(e, t, r) {
      "use strict";

      const n = r(98509),
        o = r(55319),
        s = ["$schema", "$id", "$defs", "$vocabulary", {
          keyword: "$comment"
        }, "definitions", n.default, o.default];
      t.default = s;
    },
    55319(e, t, r) {
      "use strict";

      const n = r(4989),
        o = r(68255),
        s = r(95183),
        i = r(44489),
        a = r(76257),
        l = r(79657),
        c = {
          keyword: "$ref",
          schemaType: "string",
          code(e) {
            const {
                gen: t,
                schema: r,
                it: o
              } = e,
              {
                baseId: i,
                schemaEnv: l,
                validateName: c,
                opts: p,
                self: h
              } = o,
              {
                root: m
              } = l;
            if (("#" === r || "#/" === r) && i === m.baseId) return function () {
              if (l === m) return d(e, c, l, l.$async);
              const r = t.scopeValue("root", {
                ref: m
              });
              return d(e, s._`${r}.validate`, m, m.$async);
            }();
            const f = a.resolveRef.call(h, m, i, r);
            if (void 0 === f) throw new n.default(o.opts.uriResolver, i, r);
            return f instanceof a.SchemaEnv ? function (t) {
              const r = u(e, t);
              d(e, r, t, t.$async);
            }(f) : function (n) {
              const o = t.scopeValue("schema", !0 === p.code.source ? {
                  ref: n,
                  code: (0, s.stringify)(n)
                } : {
                  ref: n
                }),
                i = t.name("valid"),
                a = e.subschema({
                  schema: n,
                  dataTypes: [],
                  schemaPath: s.nil,
                  topSchemaRef: o,
                  errSchemaPath: r
                }, i);
              e.mergeEvaluated(a), e.ok(i);
            }(f);
          }
        };
      function u(e, t) {
        const {
          gen: r
        } = e;
        return t.validate ? r.scopeValue("validate", {
          ref: t.validate
        }) : s._`${r.scopeValue("wrapper", {
          ref: t
        })}.validate`;
      }
      function d(e, t, r, n) {
        const {
            gen: a,
            it: c
          } = e,
          {
            allErrors: u,
            schemaEnv: d,
            opts: p
          } = c,
          h = p.passContext ? i.default.this : s.nil;
        function m(e) {
          const t = s._`${e}.errors`;
          a.assign(i.default.vErrors, s._`${i.default.vErrors} === null ? ${t} : ${i.default.vErrors}.concat(${t})`), a.assign(i.default.errors, s._`${i.default.vErrors}.length`);
        }
        function f(e) {
          var t;
          if (!c.opts.unevaluated) return;
          const n = null === (t = null == r ? void 0 : r.validate) || void 0 === t ? void 0 : t.evaluated;
          if (!0 !== c.props) if (n && !n.dynamicProps) void 0 !== n.props && (c.props = l.mergeEvaluated.props(a, n.props, c.props));else {
            const t = a.var("props", s._`${e}.evaluated.props`);
            c.props = l.mergeEvaluated.props(a, t, c.props, s.Name);
          }
          if (!0 !== c.items) if (n && !n.dynamicItems) void 0 !== n.items && (c.items = l.mergeEvaluated.items(a, n.items, c.items));else {
            const t = a.var("items", s._`${e}.evaluated.items`);
            c.items = l.mergeEvaluated.items(a, t, c.items, s.Name);
          }
        }
        n ? function () {
          if (!d.$async) throw new Error("async schema referenced by sync schema");
          const r = a.let("valid");
          a.try(() => {
            a.code(s._`await ${(0, o.callValidateCode)(e, t, h)}`), f(t), u || a.assign(r, !0);
          }, e => {
            a.if(s._`!(${e} instanceof ${c.ValidationError})`, () => a.throw(e)), m(e), u || a.assign(r, !1);
          }), e.ok(r);
        }() : e.result((0, o.callValidateCode)(e, t, h), () => f(t), () => m(t));
      }
      t.default = c;
    },
    93819(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(83770),
        s = r(76257),
        i = r(4989),
        a = r(79657),
        l = {
          keyword: "discriminator",
          type: "object",
          schemaType: "object",
          error: {
            message: ({
              params: {
                discrError: e,
                tagName: t
              }
            }) => e === o.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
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
                schema: l,
                parentSchema: c,
                it: u
              } = e,
              {
                oneOf: d
              } = c;
            if (!u.opts.discriminator) throw new Error("discriminator: requires discriminator option");
            const p = l.propertyName;
            if ("string" != typeof p) throw new Error("discriminator: requires propertyName");
            if (l.mapping) throw new Error("discriminator: mapping is not supported");
            if (!d) throw new Error("discriminator: requires oneOf keyword");
            const h = t.let("valid", !1),
              m = t.const("tag", n._`${r}${(0, n.getProperty)(p)}`);
            function f(r) {
              const o = t.name("valid"),
                s = e.subschema({
                  keyword: "oneOf",
                  schemaProp: r
                }, o);
              return e.mergeEvaluated(s, n.Name), o;
            }
            t.if(n._`typeof ${m} == "string"`, () => function () {
              const r = function () {
                var e;
                const t = {},
                  r = o(c);
                let n = !0;
                for (let t = 0; t < d.length; t++) {
                  let c = d[t];
                  if ((null == c ? void 0 : c.$ref) && !(0, a.schemaHasRulesButRef)(c, u.self.RULES)) {
                    const e = c.$ref;
                    if (c = s.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e), c instanceof s.SchemaEnv && (c = c.schema), void 0 === c) throw new i.default(u.opts.uriResolver, u.baseId, e);
                  }
                  const h = null === (e = null == c ? void 0 : c.properties) || void 0 === e ? void 0 : e[p];
                  if ("object" != typeof h) throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${p}"`);
                  n = n && (r || o(c)), l(h, t);
                }
                if (!n) throw new Error(`discriminator: "${p}" must be required`);
                return t;
                function o({
                  required: e
                }) {
                  return Array.isArray(e) && e.includes(p);
                }
                function l(e, t) {
                  if (e.const) h(e.const, t);else {
                    if (!e.enum) throw new Error(`discriminator: "properties/${p}" must have "const" or "enum"`);
                    for (const r of e.enum) h(r, t);
                  }
                }
                function h(e, r) {
                  if ("string" != typeof e || e in t) throw new Error(`discriminator: "${p}" values must be unique strings`);
                  t[e] = r;
                }
              }();
              t.if(!1);
              for (const e in r) t.elseIf(n._`${m} === ${e}`), t.assign(h, f(r[e]));
              t.else(), e.error(!1, {
                discrError: o.DiscrError.Mapping,
                tag: m,
                tagName: p
              }), t.endIf();
            }(), () => e.error(!1, {
              discrError: o.DiscrError.Tag,
              tag: m,
              tagName: p
            })), e.ok(h);
          }
        };
      t.default = l;
    },
    83770(e, t) {
      "use strict";

      var r;
      t.DiscrError = void 0, function (e) {
        e.Tag = "tag", e.Mapping = "mapping";
      }(r || (t.DiscrError = r = {}));
    },
    90414(e, t, r) {
      "use strict";

      const n = r(36790),
        o = r(42074),
        s = r(73712),
        i = r(96066),
        a = r(63475),
        l = [n.default, o.default, (0, s.default)(), i.default, a.metadataVocabulary, a.contentVocabulary];
      t.default = l;
    },
    2739(e, t, r) {
      "use strict";

      const n = r(95183),
        o = {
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
                data: o,
                $data: s,
                schema: i,
                schemaCode: a,
                it: l
              } = e,
              {
                opts: c,
                errSchemaPath: u,
                schemaEnv: d,
                self: p
              } = l;
            c.validateFormats && (s ? function () {
              const s = r.scopeValue("formats", {
                  ref: p.formats,
                  code: c.code.formats
                }),
                i = r.const("fDef", n._`${s}[${a}]`),
                l = r.let("fType"),
                u = r.let("format");
              r.if(n._`typeof ${i} == "object" && !(${i} instanceof RegExp)`, () => r.assign(l, n._`${i}.type || "string"`).assign(u, n._`${i}.validate`), () => r.assign(l, n._`"string"`).assign(u, i)), e.fail$data((0, n.or)(!1 === c.strictSchema ? n.nil : n._`${a} && !${u}`, function () {
                const e = d.$async ? n._`(${i}.async ? await ${u}(${o}) : ${u}(${o}))` : n._`${u}(${o})`,
                  r = n._`(typeof ${u} == "function" ? ${e} : ${u}.test(${o}))`;
                return n._`${u} && ${u} !== true && ${l} === ${t} && !${r}`;
              }()));
            }() : function () {
              const s = p.formats[i];
              if (!s) return void function () {
                if (!1 === c.strictSchema) return void p.logger.warn(e());
                throw new Error(e());
                function e() {
                  return `unknown format "${i}" ignored in schema at path "${u}"`;
                }
              }();
              if (!0 === s) return;
              const [a, l, h] = function (e) {
                const t = e instanceof RegExp ? (0, n.regexpCode)(e) : c.code.formats ? n._`${c.code.formats}${(0, n.getProperty)(i)}` : void 0,
                  o = r.scopeValue("formats", {
                    key: i,
                    ref: e,
                    code: t
                  });
                if ("object" == typeof e && !(e instanceof RegExp)) return [e.type || "string", e.validate, n._`${o}.validate`];
                return ["string", e, o];
              }(s);
              a === t && e.pass(function () {
                if ("object" == typeof s && !(s instanceof RegExp) && s.async) {
                  if (!d.$async) throw new Error("async format in sync schema");
                  return n._`await ${h}(${o})`;
                }
                return "function" == typeof l ? n._`${h}(${o})` : n._`${h}.test(${o})`;
              }());
            }());
          }
        };
      t.default = o;
    },
    96066(e, t, r) {
      "use strict";

      const n = [r(2739).default];
      t.default = n;
    },
    63475(e, t) {
      "use strict";

      t.contentVocabulary = t.metadataVocabulary = void 0, t.metadataVocabulary = ["title", "description", "default", "deprecated", "readOnly", "writeOnly", "examples"], t.contentVocabulary = ["contentMediaType", "contentEncoding", "contentSchema"];
    },
    89633(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = r(79244),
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
              schema: l
            } = e;
            i || l && "object" == typeof l ? e.fail$data(n._`!${(0, o.useFunc)(t, s.default)}(${r}, ${a})`) : e.fail(n._`${l} !== ${r}`);
          }
        };
      t.default = i;
    },
    69925(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = r(79244),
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
              schemaCode: l,
              it: c
            } = e;
            if (!i && 0 === a.length) throw new Error("enum must have non-empty array");
            const u = a.length >= c.opts.loopEnum;
            let d;
            const p = () => null != d ? d : d = (0, o.useFunc)(t, s.default);
            let h;
            if (u || i) h = t.let("valid"), e.block$data(h, (function () {
              t.assign(h, !1), t.forOf("v", l, e => t.if(n._`${p()}(${r}, ${e})`, () => t.assign(h, !0).break()));
            }));else {
              if (!Array.isArray(a)) throw new Error("ajv implementation error");
              const e = t.const("vSchema", l);
              h = (0, n.or)(...a.map((t, o) => function (e, t) {
                const o = a[t];
                return "object" == typeof o && null !== o ? n._`${p()}(${r}, ${e}[${t}])` : n._`${r} === ${o}`;
              }(e, o)));
            }
            e.pass(h);
          }
        };
      t.default = i;
    },
    42074(e, t, r) {
      "use strict";

      const n = r(8408),
        o = r(14493),
        s = r(54573),
        i = r(7e4),
        a = r(23640),
        l = r(88241),
        c = r(93589),
        u = r(64627),
        d = r(89633),
        p = r(69925),
        h = [n.default, o.default, s.default, i.default, a.default, l.default, c.default, u.default, {
          keyword: "type",
          schemaType: ["string", "array"]
        }, {
          keyword: "nullable",
          schemaType: "boolean"
        }, d.default, p.default];
      t.default = h;
    },
    93589(e, t, r) {
      "use strict";

      const n = r(95183),
        o = {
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
                schemaCode: o
              } = e,
              s = "maxItems" === t ? n.operators.GT : n.operators.LT;
            e.fail$data(n._`${r}.length ${s} ${o}`);
          }
        };
      t.default = o;
    }