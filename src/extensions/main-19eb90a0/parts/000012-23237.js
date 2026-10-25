23237(e, t, r) {
      "use strict";

      t.getSchemaRefs = t.resolveUrl = t.normalizeId = t._getFullPath = t.getFullPath = t.inlineRef = void 0;
      const n = r(79657),
        s = r(66042),
        o = r(25700),
        i = new Set(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum", "const"]);
      t.inlineRef = function (e, t = !0) {
        return "boolean" == typeof e || (!0 === t ? !c(e) : !!t && l(e) <= t);
      };
      const a = new Set(["$ref", "$recursiveRef", "$recursiveAnchor", "$dynamicRef", "$dynamicAnchor"]);
      function c(e) {
        for (const t in e) {
          if (a.has(t)) return !0;
          const r = e[t];
          if (Array.isArray(r) && r.some(c)) return !0;
          if ("object" == typeof r && c(r)) return !0;
        }
        return !1;
      }
      function l(e) {
        let t = 0;
        for (const r in e) {
          if ("$ref" === r) return 1 / 0;
          if (t++, !i.has(r) && ("object" == typeof e[r] && (0, n.eachItem)(e[r], e => t += l(e)), t === 1 / 0)) return 1 / 0;
        }
        return t;
      }
      function u(e, t = "", r) {
        !1 !== r && (t = m(t));
        const n = e.parse(t);
        return d(e, n);
      }
      function d(e, t) {
        return e.serialize(t).split("#")[0] + "#";
      }
      t.getFullPath = u, t._getFullPath = d;
      const p = /#\/?$/;
      function m(e) {
        return e ? e.replace(p, "") : "";
      }
      t.normalizeId = m, t.resolveUrl = function (e, t, r) {
        return r = m(r), e.resolve(t, r);
      };
      const h = /^[a-z_][-a-z0-9._]*$/i;
      t.getSchemaRefs = function (e, t) {
        if ("boolean" == typeof e) return {};
        const {
            schemaId: r,
            uriResolver: n
          } = this.opts,
          i = m(e[r] || t),
          a = {
            "": i
          },
          c = u(n, i, !1),
          l = {},
          d = new Set();
        return o(e, {
          allKeys: !0
        }, (e, t, n, s) => {
          if (void 0 === s) return;
          const o = c + t;
          let i = a[s];
          function u(t) {
            const r = this.opts.uriResolver.resolve;
            if (t = m(i ? r(i, t) : t), d.has(t)) throw f(t);
            d.add(t);
            let n = this.refs[t];
            return "string" == typeof n && (n = this.refs[n]), "object" == typeof n ? p(e, n.schema, t) : t !== m(o) && ("#" === t[0] ? (p(e, l[t], t), l[t] = e) : this.refs[t] = o), t;
          }
          function g(e) {
            if ("string" == typeof e) {
              if (!h.test(e)) throw new Error(`invalid anchor "${e}"`);
              u.call(this, `#${e}`);
            }
          }
          "string" == typeof e[r] && (i = u.call(this, e[r])), g.call(this, e.$anchor), g.call(this, e.$dynamicAnchor), a[t] = i;
        }), l;
        function p(e, t, r) {
          if (void 0 !== t && !s(e, t)) throw f(r);
        }
        function f(e) {
          return new Error(`reference "${e}" resolves to more than one schema`);
        }
      };
    },
    28758(e, t) {
      "use strict";

      t.getRules = t.isJSONType = void 0;
      const r = new Set(["string", "number", "integer", "boolean", "null", "object", "array"]);
      t.isJSONType = function (e) {
        return "string" == typeof e && r.has(e);
      }, t.getRules = function () {
        const e = {
          number: {
            type: "number",
            rules: []
          },
          string: {
            type: "string",
            rules: []
          },
          array: {
            type: "array",
            rules: []
          },
          object: {
            type: "object",
            rules: []
          }
        };
        return {
          types: {
            ...e,
            integer: !0,
            boolean: !0,
            null: !0
          },
          rules: [{
            rules: []
          }, e.number, e.string, e.array, e.object],
          post: {
            rules: []
          },
          all: {},
          keywords: {}
        };
      };
    },
    79657(e, t, r) {
      "use strict";

      t.checkStrictMode = t.getErrorPath = t.Type = t.useFunc = t.evaluatedPropsToName = t.mergeEvaluated = t.eachItem = t.unescapeJsonPointer = t.escapeFragment = t.unescapeFragment = t.schemaRefOrVal = t.schemaHasRulesButRef = t.checkUnknownRules = t.alwaysValidSchema = t.toHash = void 0;
      const n = r(95183),
        s = r(77442);
      function o(e, t = e.schema) {
        const {
          opts: r,
          self: n
        } = e;
        if (!r.strictSchema) return;
        if ("boolean" == typeof t) return;
        const s = n.RULES.keywords;
        for (const r in t) s[r] || h(e, `unknown keyword: "${r}"`);
      }
      function i(e, t) {
        if ("boolean" == typeof e) return !e;
        for (const r in e) if (t[r]) return !0;
        return !1;
      }
      function a(e) {
        return "number" == typeof e ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
      }
      function c(e) {
        return e.replace(/~1/g, "/").replace(/~0/g, "~");
      }
      function l({
        mergeNames: e,
        mergeToName: t,
        mergeValues: r,
        resultToName: s
      }) {
        return (o, i, a, c) => {
          const l = void 0 === a ? i : a instanceof n.Name ? (i instanceof n.Name ? e(o, i, a) : t(o, i, a), a) : i instanceof n.Name ? (t(o, a, i), i) : r(i, a);
          return c !== n.Name || l instanceof n.Name ? l : s(o, l);
        };
      }
      function u(e, t) {
        if (!0 === t) return e.var("props", !0);
        const r = e.var("props", n._`{}`);
        return void 0 !== t && d(e, r, t), r;
      }
      function d(e, t, r) {
        Object.keys(r).forEach(r => e.assign(n._`${t}${(0, n.getProperty)(r)}`, !0));
      }
      t.toHash = function (e) {
        const t = {};
        for (const r of e) t[r] = !0;
        return t;
      }, t.alwaysValidSchema = function (e, t) {
        return "boolean" == typeof t ? t : 0 === Object.keys(t).length || (o(e, t), !i(t, e.self.RULES.all));
      }, t.checkUnknownRules = o, t.schemaHasRulesButRef = function (e, t) {
        if ("boolean" == typeof e) return !e;
        for (const r in e) if ("$ref" !== r && t.all[r]) return !0;
        return !1;
      }, t.schemaRefOrVal = function ({
        topSchemaRef: e,
        schemaPath: t
      }, r, s, o) {
        if (!o) {
          if ("number" == typeof r || "boolean" == typeof r) return r;
          if ("string" == typeof r) return n._`${r}`;
        }
        return n._`${e}${t}${(0, n.getProperty)(s)}`;
      }, t.unescapeFragment = function (e) {
        return c(decodeURIComponent(e));
      }, t.escapeFragment = function (e) {
        return encodeURIComponent(a(e));
      }, t.unescapeJsonPointer = c, t.eachItem = function (e, t) {
        if (Array.isArray(e)) for (const r of e) t(r);else t(e);
      }, t.mergeEvaluated = {
        props: l({
          mergeNames: (e, t, r) => e.if(n._`${r} !== true && ${t} !== undefined`, () => {
            e.if(n._`${t} === true`, () => e.assign(r, !0), () => e.assign(r, n._`${r} || {}`).code(n._`Object.assign(${r}, ${t})`));
          }),
          mergeToName: (e, t, r) => e.if(n._`${r} !== true`, () => {
            !0 === t ? e.assign(r, !0) : (e.assign(r, n._`${r} || {}`), d(e, r, t));
          }),
          mergeValues: (e, t) => !0 === e || {
            ...e,
            ...t
          },
          resultToName: u
        }),
        items: l({
          mergeNames: (e, t, r) => e.if(n._`${r} !== true && ${t} !== undefined`, () => e.assign(r, n._`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
          mergeToName: (e, t, r) => e.if(n._`${r} !== true`, () => e.assign(r, !0 === t || n._`${r} > ${t} ? ${r} : ${t}`)),
          mergeValues: (e, t) => !0 === e || Math.max(e, t),
          resultToName: (e, t) => e.var("items", t)
        })
      }, t.evaluatedPropsToName = u;
      const p = {};
      var m;
      function h(e, t, r = e.opts.strictSchema) {
        if (r) {
          if (t = `strict mode: ${t}`, !0 === r) throw new Error(t);
          e.self.logger.warn(t);
        }
      }
      t.useFunc = function (e, t) {
        return e.scopeValue("func", {
          ref: t,
          code: p[t.code] || (p[t.code] = new s._Code(t.code))
        });
      }, function (e) {
        e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
      }(m || (t.Type = m = {})), t.getErrorPath = function (e, t, r) {
        if (e instanceof n.Name) {
          const s = t === m.Num;
          return r ? s ? n._`"[" + ${e} + "]"` : n._`"['" + ${e} + "']"` : s ? n._`"/" + ${e}` : n._`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
        }
        return r ? (0, n.getProperty)(e).toString() : "/" + a(e);
      }, t.checkStrictMode = h;
    },
    12173(e, t) {
      "use strict";

      function r(e, t) {
        return t.rules.some(t => n(e, t));
      }
      function n(e, t) {
        var r;
        return void 0 !== e[t.keyword] || (null === (r = t.definition.implements) || void 0 === r ? void 0 : r.some(t => void 0 !== e[t]));
      }
      t.shouldUseRule = t.shouldUseGroup = t.schemaHasRulesForType = void 0, t.schemaHasRulesForType = function ({
        schema: e,
        self: t
      }, n) {
        const s = t.RULES.types[n];
        return s && !0 !== s && r(e, s);
      }, t.shouldUseGroup = r, t.shouldUseRule = n;
    },
    82989(e, t, r) {
      "use strict";

      t.boolOrEmptySchema = t.topBoolOrEmptySchema = void 0;
      const n = r(34006),
        s = r(95183),
        o = r(44489),
        i = {
          message: "boolean schema is false"
        };
      function a(e, t) {
        const {
            gen: r,
            data: s
          } = e,
          o = {
            gen: r,
            keyword: "false schema",
            data: s,
            schema: !1,
            schemaCode: !1,
            schemaValue: !1,
            params: {},
            it: e
          };
        (0, n.reportError)(o, i, void 0, t);
      }
      t.topBoolOrEmptySchema = function (e) {
        const {
          gen: t,
          schema: r,
          validateName: n
        } = e;
        !1 === r ? a(e, !1) : "object" == typeof r && !0 === r.$async ? t.return(o.default.data) : (t.assign(s._`${n}.errors`, null), t.return(!0));
      }, t.boolOrEmptySchema = function (e, t) {
        const {
          gen: r,
          schema: n
        } = e;
        !1 === n ? (r.var(t, !1), a(e)) : r.var(t, !0);
      };
    },
    98018(e, t, r) {
      "use strict";

      t.reportTypeError = t.checkDataTypes = t.checkDataType = t.coerceAndCheckDataType = t.getJSONTypes = t.getSchemaTypes = t.DataType = void 0;
      const n = r(28758),
        s = r(12173),
        o = r(34006),
        i = r(95183),
        a = r(79657);
      var c;
      function l(e) {
        const t = Array.isArray(e) ? e : e ? [e] : [];
        if (t.every(n.isJSONType)) return t;
        throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
      }
      !function (e) {
        e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
      }(c || (t.DataType = c = {})), t.getSchemaTypes = function (e) {
        const t = l(e.type);
        if (t.includes("null")) {
          if (!1 === e.nullable) throw new Error("type: null contradicts nullable: false");
        } else {
          if (!t.length && void 0 !== e.nullable) throw new Error('"nullable" cannot be used without "type"');
          !0 === e.nullable && t.push("null");
        }
        return t;
      }, t.getJSONTypes = l, t.coerceAndCheckDataType = function (e, t) {
        const {
            gen: r,
            data: n,
            opts: o
          } = e,
          a = function (e, t) {
            return t ? e.filter(e => u.has(e) || "array" === t && "array" === e) : [];
          }(t, o.coerceTypes),
          l = t.length > 0 && !(0 === a.length && 1 === t.length && (0, s.schemaHasRulesForType)(e, t[0]));
        if (l) {
          const s = p(t, n, o.strictNumbers, c.Wrong);
          r.if(s, () => {
            a.length ? function (e, t, r) {
              const {
                  gen: n,
                  data: s,
                  opts: o
                } = e,
                a = n.let("dataType", i._`typeof ${s}`),
                c = n.let("coerced", i._`undefined`);
              "array" === o.coerceTypes && n.if(i._`${a} == 'object' && Array.isArray(${s}) && ${s}.length == 1`, () => n.assign(s, i._`${s}[0]`).assign(a, i._`typeof ${s}`).if(p(t, s, o.strictNumbers), () => n.assign(c, s)));
              n.if(i._`${c} !== undefined`);
              for (const e of r) (u.has(e) || "array" === e && "array" === o.coerceTypes) && l(e);
              function l(e) {
                switch (e) {
                  case "string":
                    return void n.elseIf(i._`${a} == "number" || ${a} == "boolean"`).assign(c, i._`"" + ${s}`).elseIf(i._`${s} === null`).assign(c, i._`""`);
                  case "number":
                    return void n.elseIf(i._`${a} == "boolean" || ${s} === null
              || (${a} == "string" && ${s} && ${s} == +${s})`).assign(c, i._`+${s}`);
                  case "integer":
                    return void n.elseIf(i._`${a} === "boolean" || ${s} === null
              || (${a} === "string" && ${s} && ${s} == +${s} && !(${s} % 1))`).assign(c, i._`+${s}`);
                  case "boolean":
                    return void n.elseIf(i._`${s} === "false" || ${s} === 0 || ${s} === null`).assign(c, !1).elseIf(i._`${s} === "true" || ${s} === 1`).assign(c, !0);
                  case "null":
                    return n.elseIf(i._`${s} === "" || ${s} === 0 || ${s} === false`), void n.assign(c, null);
                  case "array":
                    n.elseIf(i._`${a} === "string" || ${a} === "number"
              || ${a} === "boolean" || ${s} === null`).assign(c, i._`[${s}]`);
                }
              }
              n.else(), h(e), n.endIf(), n.if(i._`${c} !== undefined`, () => {
                n.assign(s, c), function ({
                  gen: e,
                  parentData: t,
                  parentDataProperty: r
                }, n) {
                  e.if(i._`${t} !== undefined`, () => e.assign(i._`${t}[${r}]`, n));
                }(e, c);
              });
            }(e, t, a) : h(e);
          });
        }
        return l;
      };
      const u = new Set(["string", "number", "integer", "boolean", "null"]);
      function d(e, t, r, n = c.Correct) {
        const s = n === c.Correct ? i.operators.EQ : i.operators.NEQ;
        let o;
        switch (e) {
          case "null":
            return i._`${t} ${s} null`;
          case "array":
            o = i._`Array.isArray(${t})`;
            break;
          case "object":
            o = i._`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
            break;
          case "integer":
            o = a(i._`!(${t} % 1) && !isNaN(${t})`);
            break;
          case "number":
            o = a();
            break;
          default:
            return i._`typeof ${t} ${s} ${e}`;
        }
        return n === c.Correct ? o : (0, i.not)(o);
        function a(e = i.nil) {
          return (0, i.and)(i._`typeof ${t} == "number"`, e, r ? i._`isFinite(${t})` : i.nil);
        }
      }
      function p(e, t, r, n) {
        if (1 === e.length) return d(e[0], t, r, n);
        let s;
        const o = (0, a.toHash)(e);
        if (o.array && o.object) {
          const e = i._`typeof ${t} != "object"`;
          s = o.null ? e : i._`!${t} || ${e}`, delete o.null, delete o.array, delete o.object;
        } else s = i.nil;
        o.number && delete o.integer;
        for (const e in o) s = (0, i.and)(s, d(e, t, r, n));
        return s;
      }
      t.checkDataType = d, t.checkDataTypes = p;
      const m = {
        message: ({
          schema: e
        }) => `must be ${e}`,
        params: ({
          schema: e,
          schemaValue: t
        }) => "string" == typeof e ? i._`{type: ${e}}` : i._`{type: ${t}}`
      };
      function h(e) {
        const t = function (e) {
          const {
              gen: t,
              data: r,
              schema: n
            } = e,
            s = (0, a.schemaRefOrVal)(e, n, "type");
          return {
            gen: t,
            keyword: "type",
            data: r,
            schema: n.type,
            schemaCode: s,
            schemaValue: s,
            parentSchema: n,
            params: {},
            it: e
          };
        }(e);
        (0, o.reportError)(t, m);
      }
      t.reportTypeError = h;
    },
    48008(e, t, r) {
      "use strict";

      t.assignDefaults = void 0;
      const n = r(95183),
        s = r(79657);
      function o(e, t, r) {
        const {
          gen: o,
          compositeRule: i,
          data: a,
          opts: c
        } = e;
        if (void 0 === r) return;
        const l = n._`${a}${(0, n.getProperty)(t)}`;
        if (i) return void (0, s.checkStrictMode)(e, `default is ignored for: ${l}`);
        let u = n._`${l} === undefined`;
        "empty" === c.useDefaults && (u = n._`${u} || ${l} === null || ${l} === ""`), o.if(u, n._`${l} = ${(0, n.stringify)(r)}`);
      }
      t.assignDefaults = function (e, t) {
        const {
          properties: r,
          items: n
        } = e.schema;
        if ("object" === t && r) for (const t in r) o(e, t, r[t].default);else "array" === t && Array.isArray(n) && n.forEach((t, r) => o(e, r, t.default));
      };
    },
    21188(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.getData = t.KeywordCxt = t.validateFunctionCode = void 0;
      const n = r(82989),
        s = r(98018),
        o = r(12173),
        i = r(98018),
        a = r(48008),
        c = r(27695),
        l = r(69861),
        u = r(95183),
        d = r(44489),
        p = r(23237),
        m = r(79657),
        h = r(34006);
      function f({
        gen: e,
        validateName: t,
        schema: r,
        schemaEnv: n,
        opts: s
      }, o) {
        s.code.es5 ? e.func(t, u._`${d.default.data}, ${d.default.valCxt}`, n.$async, () => {
          e.code(u._`"use strict"; ${g(r, s)}`), function (e, t) {
            e.if(d.default.valCxt, () => {
              e.var(d.default.instancePath, u._`${d.default.valCxt}.${d.default.instancePath}`), e.var(d.default.parentData, u._`${d.default.valCxt}.${d.default.parentData}`), e.var(d.default.parentDataProperty, u._`${d.default.valCxt}.${d.default.parentDataProperty}`), e.var(d.default.rootData, u._`${d.default.valCxt}.${d.default.rootData}`), t.dynamicRef && e.var(d.default.dynamicAnchors, u._`${d.default.valCxt}.${d.default.dynamicAnchors}`);
            }, () => {
              e.var(d.default.instancePath, u._`""`), e.var(d.default.parentData, u._`undefined`), e.var(d.default.parentDataProperty, u._`undefined`), e.var(d.default.rootData, d.default.data), t.dynamicRef && e.var(d.default.dynamicAnchors, u._`{}`);
            });
          }(e, s), e.code(o);
        }) : e.func(t, u._`${d.default.data}, ${function (e) {
          return u._`{${d.default.instancePath}="", ${d.default.parentData}, ${d.default.parentDataProperty}, ${d.default.rootData}=${d.default.data}${e.dynamicRef ? u._`, ${d.default.dynamicAnchors}={}` : u.nil}}={}`;
        }(s)}`, n.$async, () => e.code(g(r, s)).code(o));
      }
      function g(e, t) {
        const r = "object" == typeof e && e[t.schemaId];
        return r && (t.code.source || t.code.process) ? u._`/*# sourceURL=${r} */` : u.nil;
      }
      function y(e, t) {
        v(e) && (_(e), w(e)) ? function (e, t) {
          const {
            schema: r,
            gen: n,
            opts: s
          } = e;
          s.$comment && r.$comment && S(e);
          (function (e) {
            const t = e.schema[e.opts.schemaId];
            t && (e.baseId = (0, p.resolveUrl)(e.opts.uriResolver, e.baseId, t));
          })(e), function (e) {
            if (e.schema.$async && !e.schemaEnv.$async) throw new Error("async schema in sync schema");
          }(e);
          const o = n.const("_errs", d.default.errors);
          b(e, o), n.var(t, u._`${o} === ${d.default.errors}`);
        }(e, t) : (0, n.boolOrEmptySchema)(e, t);
      }
      function w({
        schema: e,
        self: t
      }) {
        if ("boolean" == typeof e) return !e;
        for (const r in e) if (t.RULES.all[r]) return !0;
        return !1;
      }
      function v(e) {
        return "boolean" != typeof e.schema;
      }
      function _(e) {
        (0, m.checkUnknownRules)(e), function (e) {
          const {
            schema: t,
            errSchemaPath: r,
            opts: n,
            self: s
          } = e;
          t.$ref && n.ignoreKeywordsWithRef && (0, m.schemaHasRulesButRef)(t, s.RULES) && s.logger.warn(`$ref: keywords ignored in schema at path "${r}"`);
        }(e);
      }
      function b(e, t) {
        if (e.opts.jtd) return k(e, [], !1, t);
        const r = (0, s.getSchemaTypes)(e.schema);
        k(e, r, !(0, s.coerceAndCheckDataType)(e, r), t);
      }
      function S({
        gen: e,
        schemaEnv: t,
        schema: r,
        errSchemaPath: n,
        opts: s
      }) {
        const o = r.$comment;
        if (!0 === s.$comment) e.code(u._`${d.default.self}.logger.log(${o})`);else if ("function" == typeof s.$comment) {
          const r = u.str`${n}/$comment`,
            s = e.scopeValue("root", {
              ref: t.root
            });
          e.code(u._`${d.default.self}.opts.$comment(${o}, ${r}, ${s}.schema)`);
        }
      }
      function k(e, t, r, n) {
        const {
            gen: s,
            schema: a,
            data: c,
            allErrors: l,
            opts: p,
            self: h
          } = e,
          {
            RULES: f
          } = h;
        function g(m) {
          (0, o.shouldUseGroup)(a, m) && (m.type ? (s.if((0, i.checkDataType)(m.type, c, p.strictNumbers)), I(e, m), 1 === t.length && t[0] === m.type && r && (s.else(), (0, i.reportTypeError)(e)), s.endIf()) : I(e, m), l || s.if(u._`${d.default.errors} === ${n || 0}`));
        }
        !a.$ref || !p.ignoreKeywordsWithRef && (0, m.schemaHasRulesButRef)(a, f) ? (p.jtd || function (e, t) {
          if (e.schemaEnv.meta || !e.opts.strictTypes) return;
          (function (e, t) {
            if (!t.length) return;
            if (!e.dataTypes.length) return void (e.dataTypes = t);
            t.forEach(t => {
              E(e.dataTypes, t) || C(e, `type "${t}" not allowed by context "${e.dataTypes.join(",")}"`);
            }), function (e, t) {
              const r = [];
              for (const n of e.dataTypes) E(t, n) ? r.push(n) : t.includes("integer") && "number" === n && r.push("integer");
              e.dataTypes = r;
            }(e, t);
          })(e, t), e.opts.allowUnionTypes || function (e, t) {
            t.length > 1 && (2 !== t.length || !t.includes("null")) && C(e, "use allowUnionTypes to allow union type keyword");
          }(e, t);
          !function (e, t) {
            const r = e.self.RULES.all;
            for (const n in r) {
              const s = r[n];
              if ("object" == typeof s && (0, o.shouldUseRule)(e.schema, s)) {
                const {
                  type: r
                } = s.definition;
                r.length && !r.some(e => x(t, e)) && C(e, `missing type "${r.join(",")}" for keyword "${n}"`);
              }
            }
          }(e, e.dataTypes);
        }(e, t), s.block(() => {
          for (const e of f.rules) g(e);
          g(f.post);
        })) : s.block(() => P(e, "$ref", f.all.$ref.definition));
      }
      function I(e, t) {
        const {
          gen: r,
          schema: n,
          opts: {
            useDefaults: s
          }
        } = e;
        s && (0, a.assignDefaults)(e, t.type), r.block(() => {
          for (const r of t.rules) (0, o.shouldUseRule)(n, r) && P(e, r.keyword, r.definition, t.type);
        });
      }
      function x(e, t) {
        return e.includes(t) || "number" === t && e.includes("integer");
      }
      function E(e, t) {
        return e.includes(t) || "integer" === t && e.includes("number");
      }
      function C(e, t) {
        t += ` at "${e.schemaEnv.baseId + e.errSchemaPath}" (strictTypes)`, (0, m.checkStrictMode)(e, t, e.opts.strictTypes);
      }
      t.validateFunctionCode = function (e) {
        v(e) && (_(e), w(e)) ? function (e) {
          const {
            schema: t,
            opts: r,
            gen: n
          } = e;
          f(e, () => {
            r.$comment && t.$comment && S(e), function (e) {
              const {
                schema: t,
                opts: r
              } = e;
              void 0 !== t.default && r.useDefaults && r.strictSchema && (0, m.checkStrictMode)(e, "default is ignored in the schema root");
            }(e), n.let(d.default.vErrors, null), n.let(d.default.errors, 0), r.unevaluated && function (e) {
              const {
                gen: t,
                validateName: r
              } = e;
              e.evaluated = t.const("evaluated", u._`${r}.evaluated`), t.if(u._`${e.evaluated}.dynamicProps`, () => t.assign(u._`${e.evaluated}.props`, u._`undefined`)), t.if(u._`${e.evaluated}.dynamicItems`, () => t.assign(u._`${e.evaluated}.items`, u._`undefined`));
            }(e), b(e), function (e) {
              const {
                gen: t,
                schemaEnv: r,
                validateName: n,
                ValidationError: s,
                opts: o
              } = e;
              r.$async ? t.if(u._`${d.default.errors} === 0`, () => t.return(d.default.data), () => t.throw(u._`new ${s}(${d.default.vErrors})`)) : (t.assign(u._`${n}.errors`, d.default.vErrors), o.unevaluated && function ({
                gen: e,
                evaluated: t,
                props: r,
                items: n
              }) {
                r instanceof u.Name && e.assign(u._`${t}.props`, r);
                n instanceof u.Name && e.assign(u._`${t}.items`, n);
              }(e), t.return(u._`${d.default.errors} === 0`));
            }(e);
          });
        }(e) : f(e, () => (0, n.topBoolOrEmptySchema)(e));
      };
      class T {
        constructor(e, t, r) {
          if ((0, c.validateKeywordUsage)(e, t, r), this.gen = e.gen, this.allErrors = e.allErrors, this.keyword = r, this.data = e.data, this.schema = e.schema[r], this.$data = t.$data && e.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, m.schemaRefOrVal)(e, this.schema, r, this.$data), this.schemaType = t.schemaType, this.parentSchema = e.schema, this.params = {}, this.it = e, this.def = t, this.$data) this.schemaCode = e.gen.const("vSchema", R(this.$data, e));else if (this.schemaCode = this.schemaValue, !(0, c.validSchemaType)(this.schema, t.schemaType, t.allowUndefined)) throw new Error(`${r} value must be ${JSON.stringify(t.schemaType)}`);
          ("code" in t ? t.trackErrors : !1 !== t.errors) && (this.errsCount = e.gen.const("_errs", d.default.errors));
        }
        result(e, t, r) {
          this.failResult((0, u.not)(e), t, r);
        }
        failResult(e, t, r) {
          this.gen.if(e), r ? r() : this.error(), t ? (this.gen.else(), t(), this.allErrors && this.gen.endIf()) : this.allErrors ? this.gen.endIf() : this.gen.else();
        }
        pass(e, t) {
          this.failResult((0, u.not)(e), void 0, t);
        }
        fail(e) {
          if (void 0 === e) return this.error(), void (this.allErrors || this.gen.if(!1));
          this.gen.if(e), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else();
        }
        fail$data(e) {
          if (!this.$data) return this.fail(e);
          const {
            schemaCode: t
          } = this;
          this.fail(u._`${t} !== undefined && (${(0, u.or)(this.invalid$data(), e)})`);
        }
        error(e, t, r) {
          if (t) return this.setParams(t), this._error(e, r), void this.setParams({});
          this._error(e, r);
        }
        _error(e, t) {
          (e ? h.reportExtraError : h.reportError)(this, this.def.error, t);
        }
        $dataError() {
          (0, h.reportError)(this, this.def.$dataError || h.keyword$DataError);
        }
        reset() {
          if (void 0 === this.errsCount) throw new Error('add "trackErrors" to keyword definition');
          (0, h.resetErrorsCount)(this.gen, this.errsCount);
        }
        ok(e) {
          this.allErrors || this.gen.if(e);
        }
        setParams(e, t) {
          t ? Object.assign(this.params, e) : this.params = e;
        }
        block$data(e, t, r = u.nil) {
          this.gen.block(() => {
            this.check$data(e, r), t();
          });
        }
        check$data(e = u.nil, t = u.nil) {
          if (!this.$data) return;
          const {
            gen: r,
            schemaCode: n,
            schemaType: s,
            def: o
          } = this;
          r.if((0, u.or)(u._`${n} === undefined`, t)), e !== u.nil && r.assign(e, !0), (s.length || o.validateSchema) && (r.elseIf(this.invalid$data()), this.$dataError(), e !== u.nil && r.assign(e, !1)), r.else();
        }
        invalid$data() {
          const {
            gen: e,
            schemaCode: t,
            schemaType: r,
            def: n,
            it: s
          } = this;
          return (0, u.or)(function () {
            if (r.length) {
              if (!(t instanceof u.Name)) throw new Error("ajv implementation error");
              const e = Array.isArray(r) ? r : [r];
              return u._`${(0, i.checkDataTypes)(e, t, s.opts.strictNumbers, i.DataType.Wrong)}`;
            }
            return u.nil;
          }(), function () {
            if (n.validateSchema) {
              const r = e.scopeValue("validate$data", {
                ref: n.validateSchema
              });
              return u._`!${r}(${t})`;
            }
            return u.nil;
          }());
        }
        subschema(e, t) {
          const r = (0, l.getSubschema)(this.it, e);
          (0, l.extendSubschemaData)(r, this.it, e), (0, l.extendSubschemaMode)(r, e);
          const n = {
            ...this.it,
            ...r,
            items: void 0,
            props: void 0
          };
          return y(n, t), n;
        }
        mergeEvaluated(e, t) {
          const {
            it: r,
            gen: n
          } = this;
          r.opts.unevaluated && (!0 !== r.props && void 0 !== e.props && (r.props = m.mergeEvaluated.props(n, e.props, r.props, t)), !0 !== r.items && void 0 !== e.items && (r.items = m.mergeEvaluated.items(n, e.items, r.items, t)));
        }
        mergeValidEvaluated(e, t) {
          const {
            it: r,
            gen: n
          } = this;
          if (r.opts.unevaluated && (!0 !== r.props || !0 !== r.items)) return n.if(t, () => this.mergeEvaluated(e, u.Name)), !0;
        }
      }
      function P(e, t, r, n) {
        const s = new T(e, r, t);
        "code" in r ? r.code(s, n) : s.$data && r.validate ? (0, c.funcKeywordCode)(s, r) : "macro" in r ? (0, c.macroKeywordCode)(s, r) : (r.compile || r.validate) && (0, c.funcKeywordCode)(s, r);
      }
      t.KeywordCxt = T;
      const A = /^\/(?:[^~]|~0|~1)*$/,
        J = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
      function R(e, {
        dataLevel: t,
        dataNames: r,
        dataPathArr: n
      }) {
        let s, o;
        if ("" === e) return d.default.rootData;
        if ("/" === e[0]) {
          if (!A.test(e)) throw new Error(`Invalid JSON-pointer: ${e}`);
          s = e, o = d.default.rootData;
        } else {
          const i = J.exec(e);
          if (!i) throw new Error(`Invalid JSON-pointer: ${e}`);
          const a = +i[1];
          if (s = i[2], "#" === s) {
            if (a >= t) throw new Error(c("property/index", a));
            return n[t - a];
          }
          if (a > t) throw new Error(c("data", a));
          if (o = r[t - a], !s) return o;
        }
        let i = o;
        const a = s.split("/");
        for (const e of a) e && (o = u._`${o}${(0, u.getProperty)((0, m.unescapeJsonPointer)(e))}`, i = u._`${i} && ${o}`);
        return i;
        function c(e, r) {
          return `Cannot access ${e} ${r} levels up, current level is ${t}`;
        }
      }
      t.getData = R;
    }