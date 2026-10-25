45055(e, t, r) {
      "use strict";

      t.z3 = void 0;
      const n = r(95183),
        s = r(79657),
        o = r(68255);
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
          const l = t[c];
          if (0 === l.length) continue;
          const u = (0, o.propertyInData)(r, s, c, i.opts.ownProperties);
          e.setParams({
            property: c,
            depsCount: l.length,
            deps: l.join(", ")
          }), i.allErrors ? r.if(u, () => {
            for (const t of l) (0, o.checkReportMissingProp)(e, t);
          }) : (r.if(n._`${u} && (${(0, o.checkMissingProp)(e, l, a)})`), (0, o.reportMissingProp)(e, a), r.else());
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
        for (const l in t) (0, s.alwaysValidSchema)(a, t[l]) || (r.if((0, o.propertyInData)(r, n, l, a.opts.ownProperties), () => {
          const t = e.subschema({
            keyword: i,
            schemaProp: l
          }, c);
          e.mergeValidEvaluated(t, c);
        }, () => r.var(c, !0)), e.ok(c));
      }
      t.default = i;
    },
    35801(e, t, r) {
      "use strict";

      const n = r(95183),
        s = r(79657),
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
            const l = t.let("valid", !0),
              u = t.name("_valid");
            if (function () {
              const t = e.subschema({
                keyword: "if",
                compositeRule: !0,
                createErrors: !1,
                allErrors: !1
              }, u);
              e.mergeEvaluated(t);
            }(), e.reset(), a && c) {
              const r = t.let("ifClause");
              e.setParams({
                ifClause: r
              }), t.if(u, d("then", r), d("else", r));
            } else a ? t.if(u, d("then")) : t.if((0, n.not)(u), d("else"));
            function d(r, s) {
              return () => {
                const o = e.subschema({
                  keyword: r
                }, u);
                t.assign(l, u), e.mergeValidEvaluated(o, l), s ? t.assign(s, n._`${r}`) : e.setParams({
                  ifClause: r
                });
              };
            }
            e.pass(l, () => e.error(!0));
          }
        };
      function i(e, t) {
        const r = e.schema[t];
        return void 0 !== r && !(0, s.alwaysValidSchema)(e, r);
      }
      t.default = o;
    },
    73712(e, t, r) {
      "use strict";

      const n = r(98063),
        s = r(75064),
        o = r(40028),
        i = r(86876),
        a = r(35383),
        c = r(45055),
        l = r(60591),
        u = r(99530),
        d = r(24979),
        p = r(64967),
        m = r(45037),
        h = r(55839),
        f = r(56805),
        g = r(3838),
        y = r(35801),
        w = r(66824);
      t.default = function (e = !1) {
        const t = [m.default, h.default, f.default, g.default, y.default, w.default, l.default, u.default, c.default, d.default, p.default];
        return e ? t.push(s.default, i.default) : t.push(n.default, o.default), t.push(a.default), t;
      };
    },
    40028(e, t, r) {
      "use strict";

      t.validateTuple = void 0;
      const n = r(95183),
        s = r(79657),
        o = r(68255),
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
          it: l
        } = e;
        !function (e) {
          const {
              opts: n,
              errSchemaPath: o
            } = l,
            i = r.length,
            a = i === e.minItems && (i === e.maxItems || !1 === e[t]);
          if (n.strictTuples && !a) {
            const e = `"${c}" is ${i}-tuple, but minItems or maxItems/${t} are not specified or different at path "${o}"`;
            (0, s.checkStrictMode)(l, e, n.strictTuples);
          }
        }(i), l.opts.unevaluated && r.length && !0 !== l.items && (l.items = s.mergeEvaluated.items(o, r.length, l.items));
        const u = o.name("valid"),
          d = o.const("len", n._`${a}.length`);
        r.forEach((t, r) => {
          (0, s.alwaysValidSchema)(l, t) || (o.if(n._`${d} > ${r}`, () => e.subschema({
            keyword: c,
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
        s = r(79657),
        o = r(68255),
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
            n.items = !0, (0, s.alwaysValidSchema)(n, t) || (a ? (0, i.validateAdditionalItems)(e, a) : e.ok((0, o.validateArray)(e)));
          }
        };
      t.default = a;
    },
    45037(e, t, r) {
      "use strict";

      const n = r(79657),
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
    56805(e, t, r) {
      "use strict";

      const n = r(95183),
        s = r(79657),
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
              l = t.let("passing", null),
              u = t.name("_valid");
            e.setParams({
              passing: l
            }), t.block((function () {
              a.forEach((r, o) => {
                let a;
                (0, s.alwaysValidSchema)(i, r) ? t.var(u, !0) : a = e.subschema({
                  keyword: "oneOf",
                  schemaProp: o,
                  compositeRule: !0
                }, u), o > 0 && t.if(n._`${u} && ${c}`).assign(c, !1).assign(l, n._`[${l}, ${o}]`).else(), t.if(u, () => {
                  t.assign(c, !0), t.assign(l, o), a && e.mergeEvaluated(a, n.Name);
                });
              });
            })), e.result(c, () => e.reset(), () => e.error(!0));
          }
        };
      t.default = o;
    },
    64967(e, t, r) {
      "use strict";

      const n = r(68255),
        s = r(95183),
        o = r(79657),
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
                parentSchema: c,
                it: l
              } = e,
              {
                opts: u
              } = l,
              d = (0, n.allSchemaProperties)(r),
              p = d.filter(e => (0, o.alwaysValidSchema)(l, r[e]));
            if (0 === d.length || p.length === d.length && (!l.opts.unevaluated || !0 === l.props)) return;
            const m = u.strictSchema && !u.allowMatchingProperties && c.properties,
              h = t.name("valid");
            !0 === l.props || l.props instanceof s.Name || (l.props = (0, i.evaluatedPropsToName)(t, l.props));
            const {
              props: f
            } = l;
            function g(e) {
              for (const t in m) new RegExp(e).test(t) && (0, o.checkStrictMode)(l, `property ${t} matches pattern ${e} (use allowMatchingProperties)`);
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
                  }, h), l.opts.unevaluated && !0 !== f ? t.assign(s._`${f}[${o}]`, !0) : n || l.allErrors || t.if((0, s.not)(h), () => t.break());
                });
              });
            }
            !function () {
              for (const e of d) m && g(e), l.allErrors ? y(e) : (t.var(h, !0), y(e), t.if(h));
            }();
          }
        };
      t.default = a;
    },
    75064(e, t, r) {
      "use strict";

      const n = r(40028),
        s = {
          keyword: "prefixItems",
          type: "array",
          schemaType: ["array"],
          before: "uniqueItems",
          code: e => (0, n.validateTuple)(e, "items")
        };
      t.default = s;
    },
    24979(e, t, r) {
      "use strict";

      const n = r(21188),
        s = r(68255),
        o = r(79657),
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
              data: c,
              it: l
            } = e;
            "all" === l.opts.removeAdditional && void 0 === a.additionalProperties && i.default.code(new n.KeywordCxt(l, i.default, "additionalProperties"));
            const u = (0, s.allSchemaProperties)(r);
            for (const e of u) l.definedProperties.add(e);
            l.opts.unevaluated && u.length && !0 !== l.props && (l.props = o.mergeEvaluated.props(t, (0, o.toHash)(u), l.props));
            const d = u.filter(e => !(0, o.alwaysValidSchema)(l, r[e]));
            if (0 === d.length) return;
            const p = t.name("valid");
            for (const r of d) m(r) ? h(r) : (t.if((0, s.propertyInData)(t, c, r, l.opts.ownProperties)), h(r), l.allErrors || t.else().var(p, !0), t.endIf()), e.it.definedProperties.add(r), e.ok(p);
            function m(e) {
              return l.opts.useDefaults && !l.compositeRule && void 0 !== r[e].default;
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
    60591(e, t, r) {
      "use strict";

      const n = r(95183),
        s = r(79657),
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
    66824(e, t, r) {
      "use strict";

      const n = r(79657),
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
    68255(e, t, r) {
      "use strict";

      t.validateUnion = t.validateArray = t.usePattern = t.callValidateCode = t.allSchemaProperties = t.noPropertyInData = t.propertyInData = t.isOwnProperty = t.reportMissingProp = t.checkMissingProp = t.checkReportMissingProp = void 0;
      const n = r(95183),
        s = r(79657),
        o = r(44489),
        i = r(79657);
      function a(e) {
        return e.scopeValue("func", {
          ref: Object.prototype.hasOwnProperty,
          code: n._`Object.prototype.hasOwnProperty`
        });
      }
      function c(e, t, r) {
        return n._`${a(e)}.call(${t}, ${r})`;
      }
      function l(e, t, r, s) {
        const o = n._`${t}${(0, n.getProperty)(r)} === undefined`;
        return s ? (0, n.or)(o, (0, n.not)(c(e, t, r))) : o;
      }
      function u(e) {
        return e ? Object.keys(e).filter(e => "__proto__" !== e) : [];
      }
      t.checkReportMissingProp = function (e, t) {
        const {
          gen: r,
          data: s,
          it: o
        } = e;
        r.if(l(r, s, t, o.opts.ownProperties), () => {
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
        return (0, n.or)(...s.map(s => (0, n.and)(l(e, t, s, r.ownProperties), n._`${o} = ${s}`)));
      }, t.reportMissingProp = function (e, t) {
        e.setParams({
          missingProperty: t
        }, !0), e.error();
      }, t.isOwnProperty = c, t.propertyInData = function (e, t, r, s) {
        const o = n._`${t}${(0, n.getProperty)(r)} !== undefined`;
        return s ? n._`${o} && ${c(e, t, r)}` : o;
      }, t.noPropertyInData = l, t.allSchemaProperties = u, t.callValidateCode = function ({
        schemaCode: e,
        data: t,
        it: {
          gen: r,
          topSchemaRef: s,
          schemaPath: i,
          errorPath: a
        },
        it: c
      }, l, u, d) {
        const p = d ? n._`${e}, ${t}, ${s}${i}` : t,
          m = [[o.default.instancePath, (0, n.strConcat)(o.default.instancePath, a)], [o.default.parentData, c.parentData], [o.default.parentDataProperty, c.parentDataProperty], [o.default.rootData, o.default.rootData]];
        c.opts.dynamicRef && m.push([o.default.dynamicAnchors, o.default.dynamicAnchors]);
        const h = n._`${p}, ${r.object(...m)}`;
        return u !== n.nil ? n._`${l}.call(${u}, ${h})` : n._`${l}(${h})`;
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
        s = r(55319),
        o = ["$schema", "$id", "$defs", "$vocabulary", {
          keyword: "$comment"
        }, "definitions", n.default, s.default];
      t.default = o;
    },
    55319(e, t, r) {
      "use strict";

      const n = r(4989),
        s = r(68255),
        o = r(95183),
        i = r(44489),
        a = r(76257),
        c = r(79657),
        l = {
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
                validateName: l,
                opts: p,
                self: m
              } = s,
              {
                root: h
              } = c;
            if (("#" === r || "#/" === r) && i === h.baseId) return function () {
              if (c === h) return d(e, l, c, c.$async);
              const r = t.scopeValue("root", {
                ref: h
              });
              return d(e, o._`${r}.validate`, h, h.$async);
            }();
            const f = a.resolveRef.call(m, h, i, r);
            if (void 0 === f) throw new n.default(s.opts.uriResolver, i, r);
            return f instanceof a.SchemaEnv ? function (t) {
              const r = u(e, t);
              d(e, r, t, t.$async);
            }(f) : function (n) {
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
            }(f);
          }
        };
      function u(e, t) {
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
            it: l
          } = e,
          {
            allErrors: u,
            schemaEnv: d,
            opts: p
          } = l,
          m = p.passContext ? i.default.this : o.nil;
        function h(e) {
          const t = o._`${e}.errors`;
          a.assign(i.default.vErrors, o._`${i.default.vErrors} === null ? ${t} : ${i.default.vErrors}.concat(${t})`), a.assign(i.default.errors, o._`${i.default.vErrors}.length`);
        }
        function f(e) {
          var t;
          if (!l.opts.unevaluated) return;
          const n = null === (t = null == r ? void 0 : r.validate) || void 0 === t ? void 0 : t.evaluated;
          if (!0 !== l.props) if (n && !n.dynamicProps) void 0 !== n.props && (l.props = c.mergeEvaluated.props(a, n.props, l.props));else {
            const t = a.var("props", o._`${e}.evaluated.props`);
            l.props = c.mergeEvaluated.props(a, t, l.props, o.Name);
          }
          if (!0 !== l.items) if (n && !n.dynamicItems) void 0 !== n.items && (l.items = c.mergeEvaluated.items(a, n.items, l.items));else {
            const t = a.var("items", o._`${e}.evaluated.items`);
            l.items = c.mergeEvaluated.items(a, t, l.items, o.Name);
          }
        }
        n ? function () {
          if (!d.$async) throw new Error("async schema referenced by sync schema");
          const r = a.let("valid");
          a.try(() => {
            a.code(o._`await ${(0, s.callValidateCode)(e, t, m)}`), f(t), u || a.assign(r, !0);
          }, e => {
            a.if(o._`!(${e} instanceof ${l.ValidationError})`, () => a.throw(e)), h(e), u || a.assign(r, !1);
          }), e.ok(r);
        }() : e.result((0, s.callValidateCode)(e, t, m), () => f(t), () => h(t));
      }
      t.default = l;
    },
    93819(e, t, r) {
      "use strict";

      const n = r(95183),
        s = r(83770),
        o = r(76257),
        i = r(4989),
        a = r(79657),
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
                parentSchema: l,
                it: u
              } = e,
              {
                oneOf: d
              } = l;
            if (!u.opts.discriminator) throw new Error("discriminator: requires discriminator option");
            const p = c.propertyName;
            if ("string" != typeof p) throw new Error("discriminator: requires propertyName");
            if (c.mapping) throw new Error("discriminator: mapping is not supported");
            if (!d) throw new Error("discriminator: requires oneOf keyword");
            const m = t.let("valid", !1),
              h = t.const("tag", n._`${r}${(0, n.getProperty)(p)}`);
            function f(r) {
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
                  r = s(l);
                let n = !0;
                for (let t = 0; t < d.length; t++) {
                  let l = d[t];
                  if ((null == l ? void 0 : l.$ref) && !(0, a.schemaHasRulesButRef)(l, u.self.RULES)) {
                    const e = l.$ref;
                    if (l = o.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e), l instanceof o.SchemaEnv && (l = l.schema), void 0 === l) throw new i.default(u.opts.uriResolver, u.baseId, e);
                  }
                  const m = null === (e = null == l ? void 0 : l.properties) || void 0 === e ? void 0 : e[p];
                  if ("object" != typeof m) throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${p}"`);
                  n = n && (r || s(l)), c(m, t);
                }
                if (!n) throw new Error(`discriminator: "${p}" must be required`);
                return t;
                function s({
                  required: e
                }) {
                  return Array.isArray(e) && e.includes(p);
                }
                function c(e, t) {
                  if (e.const) m(e.const, t);else {
                    if (!e.enum) throw new Error(`discriminator: "properties/${p}" must have "const" or "enum"`);
                    for (const r of e.enum) m(r, t);
                  }
                }
                function m(e, r) {
                  if ("string" != typeof e || e in t) throw new Error(`discriminator: "${p}" values must be unique strings`);
                  t[e] = r;
                }
              }();
              t.if(!1);
              for (const e in r) t.elseIf(n._`${h} === ${e}`), t.assign(m, f(r[e]));
              t.else(), e.error(!1, {
                discrError: s.DiscrError.Mapping,
                tag: h,
                tagName: p
              }), t.endIf();
            }(), () => e.error(!1, {
              discrError: s.DiscrError.Tag,
              tag: h,
              tagName: p
            })), e.ok(m);
          }
        };
      t.default = c;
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
        s = r(42074),
        o = r(73712),
        i = r(96066),
        a = r(63475),
        c = [n.default, s.default, (0, o.default)(), i.default, a.metadataVocabulary, a.contentVocabulary];
      t.default = c;
    },
    2739(e, t, r) {
      "use strict";

      const n = r(95183),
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
                opts: l,
                errSchemaPath: u,
                schemaEnv: d,
                self: p
              } = c;
            l.validateFormats && (o ? function () {
              const o = r.scopeValue("formats", {
                  ref: p.formats,
                  code: l.code.formats
                }),
                i = r.const("fDef", n._`${o}[${a}]`),
                c = r.let("fType"),
                u = r.let("format");
              r.if(n._`typeof ${i} == "object" && !(${i} instanceof RegExp)`, () => r.assign(c, n._`${i}.type || "string"`).assign(u, n._`${i}.validate`), () => r.assign(c, n._`"string"`).assign(u, i)), e.fail$data((0, n.or)(!1 === l.strictSchema ? n.nil : n._`${a} && !${u}`, function () {
                const e = d.$async ? n._`(${i}.async ? await ${u}(${s}) : ${u}(${s}))` : n._`${u}(${s})`,
                  r = n._`(typeof ${u} == "function" ? ${e} : ${u}.test(${s}))`;
                return n._`${u} && ${u} !== true && ${c} === ${t} && !${r}`;
              }()));
            }() : function () {
              const o = p.formats[i];
              if (!o) return void function () {
                if (!1 === l.strictSchema) return void p.logger.warn(e());
                throw new Error(e());
                function e() {
                  return `unknown format "${i}" ignored in schema at path "${u}"`;
                }
              }();
              if (!0 === o) return;
              const [a, c, m] = function (e) {
                const t = e instanceof RegExp ? (0, n.regexpCode)(e) : l.code.formats ? n._`${l.code.formats}${(0, n.getProperty)(i)}` : void 0,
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
                  return n._`await ${m}(${s})`;
                }
                return "function" == typeof c ? n._`${m}(${s})` : n._`${m}.test(${s})`;
              }());
            }());
          }
        };
      t.default = s;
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
        s = r(79657),
        o = r(79244),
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
    69925(e, t, r) {
      "use strict";

      const n = r(95183),
        s = r(79657),
        o = r(79244),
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
              it: l
            } = e;
            if (!i && 0 === a.length) throw new Error("enum must have non-empty array");
            const u = a.length >= l.opts.loopEnum;
            let d;
            const p = () => null != d ? d : d = (0, s.useFunc)(t, o.default);
            let m;
            if (u || i) m = t.let("valid"), e.block$data(m, (function () {
              t.assign(m, !1), t.forOf("v", c, e => t.if(n._`${p()}(${r}, ${e})`, () => t.assign(m, !0).break()));
            }));else {
              if (!Array.isArray(a)) throw new Error("ajv implementation error");
              const e = t.const("vSchema", c);
              m = (0, n.or)(...a.map((t, s) => function (e, t) {
                const s = a[t];
                return "object" == typeof s && null !== s ? n._`${p()}(${r}, ${e}[${t}])` : n._`${r} === ${s}`;
              }(e, s)));
            }
            e.pass(m);
          }
        };
      t.default = i;
    },
    42074(e, t, r) {
      "use strict";

      const n = r(8408),
        s = r(14493),
        o = r(54573),
        i = r(7e4),
        a = r(23640),
        c = r(88241),
        l = r(93589),
        u = r(64627),
        d = r(89633),
        p = r(69925),
        m = [n.default, s.default, o.default, i.default, a.default, c.default, l.default, u.default, {
          keyword: "type",
          schemaType: ["string", "array"]
        }, {
          keyword: "nullable",
          schemaType: "boolean"
        }, d.default, p.default];
      t.default = m;
    },
    93589(e, t, r) {
      "use strict";

      const n = r(95183),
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
    }