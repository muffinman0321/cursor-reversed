23237(e, t, r) {
      "use strict";

      t.getSchemaRefs = t.resolveUrl = t.normalizeId = t._getFullPath = t.getFullPath = t.inlineRef = void 0;
      const n = r(79657),
        o = r(66042),
        s = r(25700),
        i = new Set(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum", "const"]);
      t.inlineRef = function (e, t = !0) {
        return "boolean" == typeof e || (!0 === t ? !l(e) : !!t && c(e) <= t);
      };
      const a = new Set(["$ref", "$recursiveRef", "$recursiveAnchor", "$dynamicRef", "$dynamicAnchor"]);
      function l(e) {
        for (const t in e) {
          if (a.has(t)) return !0;
          const r = e[t];
          if (Array.isArray(r) && r.some(l)) return !0;
          if ("object" == typeof r && l(r)) return !0;
        }
        return !1;
      }
      function c(e) {
        let t = 0;
        for (const r in e) {
          if ("$ref" === r) return 1 / 0;
          if (t++, !i.has(r) && ("object" == typeof e[r] && (0, n.eachItem)(e[r], e => t += c(e)), t === 1 / 0)) return 1 / 0;
        }
        return t;
      }
      function u(e, t = "", r) {
        !1 !== r && (t = h(t));
        const n = e.parse(t);
        return d(e, n);
      }
      function d(e, t) {
        return e.serialize(t).split("#")[0] + "#";
      }
      t.getFullPath = u, t._getFullPath = d;
      const p = /#\/?$/;
      function h(e) {
        return e ? e.replace(p, "") : "";
      }
      t.normalizeId = h, t.resolveUrl = function (e, t, r) {
        return r = h(r), e.resolve(t, r);
      };
      const m = /^[a-z_][-a-z0-9._]*$/i;
      t.getSchemaRefs = function (e, t) {
        if ("boolean" == typeof e) return {};
        const {
            schemaId: r,
            uriResolver: n
          } = this.opts,
          i = h(e[r] || t),
          a = {
            "": i
          },
          l = u(n, i, !1),
          c = {},
          d = new Set();
        return s(e, {
          allKeys: !0
        }, (e, t, n, o) => {
          if (void 0 === o) return;
          const s = l + t;
          let i = a[o];
          function u(t) {
            const r = this.opts.uriResolver.resolve;
            if (t = h(i ? r(i, t) : t), d.has(t)) throw f(t);
            d.add(t);
            let n = this.refs[t];
            return "string" == typeof n && (n = this.refs[n]), "object" == typeof n ? p(e, n.schema, t) : t !== h(s) && ("#" === t[0] ? (p(e, c[t], t), c[t] = e) : this.refs[t] = s), t;
          }
          function g(e) {
            if ("string" == typeof e) {
              if (!m.test(e)) throw new Error(`invalid anchor "${e}"`);
              u.call(this, `#${e}`);
            }
          }
          "string" == typeof e[r] && (i = u.call(this, e[r])), g.call(this, e.$anchor), g.call(this, e.$dynamicAnchor), a[t] = i;
        }), c;
        function p(e, t, r) {
          if (void 0 !== t && !o(e, t)) throw f(r);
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
        o = r(77442);
      function s(e, t = e.schema) {
        const {
          opts: r,
          self: n
        } = e;
        if (!r.strictSchema) return;
        if ("boolean" == typeof t) return;
        const o = n.RULES.keywords;
        for (const r in t) o[r] || m(e, `unknown keyword: "${r}"`);
      }
      function i(e, t) {
        if ("boolean" == typeof e) return !e;
        for (const r in e) if (t[r]) return !0;
        return !1;
      }
      function a(e) {
        return "number" == typeof e ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1");
      }
      function l(e) {
        return e.replace(/~1/g, "/").replace(/~0/g, "~");
      }
      function c({
        mergeNames: e,
        mergeToName: t,
        mergeValues: r,
        resultToName: o
      }) {
        return (s, i, a, l) => {
          const c = void 0 === a ? i : a instanceof n.Name ? (i instanceof n.Name ? e(s, i, a) : t(s, i, a), a) : i instanceof n.Name ? (t(s, a, i), i) : r(i, a);
          return l !== n.Name || c instanceof n.Name ? c : o(s, c);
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
        return "boolean" == typeof t ? t : 0 === Object.keys(t).length || (s(e, t), !i(t, e.self.RULES.all));
      }, t.checkUnknownRules = s, t.schemaHasRulesButRef = function (e, t) {
        if ("boolean" == typeof e) return !e;
        for (const r in e) if ("$ref" !== r && t.all[r]) return !0;
        return !1;
      }, t.schemaRefOrVal = function ({
        topSchemaRef: e,
        schemaPath: t
      }, r, o, s) {
        if (!s) {
          if ("number" == typeof r || "boolean" == typeof r) return r;
          if ("string" == typeof r) return n._`${r}`;
        }
        return n._`${e}${t}${(0, n.getProperty)(o)}`;
      }, t.unescapeFragment = function (e) {
        return l(decodeURIComponent(e));
      }, t.escapeFragment = function (e) {
        return encodeURIComponent(a(e));
      }, t.unescapeJsonPointer = l, t.eachItem = function (e, t) {
        if (Array.isArray(e)) for (const r of e) t(r);else t(e);
      }, t.mergeEvaluated = {
        props: c({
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
        items: c({
          mergeNames: (e, t, r) => e.if(n._`${r} !== true && ${t} !== undefined`, () => e.assign(r, n._`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`)),
          mergeToName: (e, t, r) => e.if(n._`${r} !== true`, () => e.assign(r, !0 === t || n._`${r} > ${t} ? ${r} : ${t}`)),
          mergeValues: (e, t) => !0 === e || Math.max(e, t),
          resultToName: (e, t) => e.var("items", t)
        })
      }, t.evaluatedPropsToName = u;
      const p = {};
      var h;
      function m(e, t, r = e.opts.strictSchema) {
        if (r) {
          if (t = `strict mode: ${t}`, !0 === r) throw new Error(t);
          e.self.logger.warn(t);
        }
      }
      t.useFunc = function (e, t) {
        return e.scopeValue("func", {
          ref: t,
          code: p[t.code] || (p[t.code] = new o._Code(t.code))
        });
      }, function (e) {
        e[e.Num = 0] = "Num", e[e.Str = 1] = "Str";
      }(h || (t.Type = h = {})), t.getErrorPath = function (e, t, r) {
        if (e instanceof n.Name) {
          const o = t === h.Num;
          return r ? o ? n._`"[" + ${e} + "]"` : n._`"['" + ${e} + "']"` : o ? n._`"/" + ${e}` : n._`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
        }
        return r ? (0, n.getProperty)(e).toString() : "/" + a(e);
      }, t.checkStrictMode = m;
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
        const o = t.RULES.types[n];
        return o && !0 !== o && r(e, o);
      }, t.shouldUseGroup = r, t.shouldUseRule = n;
    },
    82989(e, t, r) {
      "use strict";

      t.boolOrEmptySchema = t.topBoolOrEmptySchema = void 0;
      const n = r(34006),
        o = r(95183),
        s = r(44489),
        i = {
          message: "boolean schema is false"
        };
      function a(e, t) {
        const {
            gen: r,
            data: o
          } = e,
          s = {
            gen: r,
            keyword: "false schema",
            data: o,
            schema: !1,
            schemaCode: !1,
            schemaValue: !1,
            params: {},
            it: e
          };
        (0, n.reportError)(s, i, void 0, t);
      }
      t.topBoolOrEmptySchema = function (e) {
        const {
          gen: t,
          schema: r,
          validateName: n
        } = e;
        !1 === r ? a(e, !1) : "object" == typeof r && !0 === r.$async ? t.return(s.default.data) : (t.assign(o._`${n}.errors`, null), t.return(!0));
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
        o = r(12173),
        s = r(34006),
        i = r(95183),
        a = r(79657);
      var l;
      function c(e) {
        const t = Array.isArray(e) ? e : e ? [e] : [];
        if (t.every(n.isJSONType)) return t;
        throw new Error("type must be JSONType or JSONType[]: " + t.join(","));
      }
      !function (e) {
        e[e.Correct = 0] = "Correct", e[e.Wrong = 1] = "Wrong";
      }(l || (t.DataType = l = {})), t.getSchemaTypes = function (e) {
        const t = c(e.type);
        if (t.includes("null")) {
          if (!1 === e.nullable) throw new Error("type: null contradicts nullable: false");
        } else {
          if (!t.length && void 0 !== e.nullable) throw new Error('"nullable" cannot be used without "type"');
          !0 === e.nullable && t.push("null");
        }
        return t;
      }, t.getJSONTypes = c, t.coerceAndCheckDataType = function (e, t) {
        const {
            gen: r,
            data: n,
            opts: s
          } = e,
          a = function (e, t) {
            return t ? e.filter(e => u.has(e) || "array" === t && "array" === e) : [];
          }(t, s.coerceTypes),
          c = t.length > 0 && !(0 === a.length && 1 === t.length && (0, o.schemaHasRulesForType)(e, t[0]));
        if (c) {
          const o = p(t, n, s.strictNumbers, l.Wrong);
          r.if(o, () => {
            a.length ? function (e, t, r) {
              const {
                  gen: n,
                  data: o,
                  opts: s
                } = e,
                a = n.let("dataType", i._`typeof ${o}`),
                l = n.let("coerced", i._`undefined`);
              "array" === s.coerceTypes && n.if(i._`${a} == 'object' && Array.isArray(${o}) && ${o}.length == 1`, () => n.assign(o, i._`${o}[0]`).assign(a, i._`typeof ${o}`).if(p(t, o, s.strictNumbers), () => n.assign(l, o)));
              n.if(i._`${l} !== undefined`);
              for (const e of r) (u.has(e) || "array" === e && "array" === s.coerceTypes) && c(e);
              function c(e) {
                switch (e) {
                  case "string":
                    return void n.elseIf(i._`${a} == "number" || ${a} == "boolean"`).assign(l, i._`"" + ${o}`).elseIf(i._`${o} === null`).assign(l, i._`""`);
                  case "number":
                    return void n.elseIf(i._`${a} == "boolean" || ${o} === null
              || (${a} == "string" && ${o} && ${o} == +${o})`).assign(l, i._`+${o}`);
                  case "integer":
                    return void n.elseIf(i._`${a} === "boolean" || ${o} === null
              || (${a} === "string" && ${o} && ${o} == +${o} && !(${o} % 1))`).assign(l, i._`+${o}`);
                  case "boolean":
                    return void n.elseIf(i._`${o} === "false" || ${o} === 0 || ${o} === null`).assign(l, !1).elseIf(i._`${o} === "true" || ${o} === 1`).assign(l, !0);
                  case "null":
                    return n.elseIf(i._`${o} === "" || ${o} === 0 || ${o} === false`), void n.assign(l, null);
                  case "array":
                    n.elseIf(i._`${a} === "string" || ${a} === "number"
              || ${a} === "boolean" || ${o} === null`).assign(l, i._`[${o}]`);
                }
              }
              n.else(), m(e), n.endIf(), n.if(i._`${l} !== undefined`, () => {
                n.assign(o, l), function ({
                  gen: e,
                  parentData: t,
                  parentDataProperty: r
                }, n) {
                  e.if(i._`${t} !== undefined`, () => e.assign(i._`${t}[${r}]`, n));
                }(e, l);
              });
            }(e, t, a) : m(e);
          });
        }
        return c;
      };
      const u = new Set(["string", "number", "integer", "boolean", "null"]);
      function d(e, t, r, n = l.Correct) {
        const o = n === l.Correct ? i.operators.EQ : i.operators.NEQ;
        let s;
        switch (e) {
          case "null":
            return i._`${t} ${o} null`;
          case "array":
            s = i._`Array.isArray(${t})`;
            break;
          case "object":
            s = i._`${t} && typeof ${t} == "object" && !Array.isArray(${t})`;
            break;
          case "integer":
            s = a(i._`!(${t} % 1) && !isNaN(${t})`);
            break;
          case "number":
            s = a();
            break;
          default:
            return i._`typeof ${t} ${o} ${e}`;
        }
        return n === l.Correct ? s : (0, i.not)(s);
        function a(e = i.nil) {
          return (0, i.and)(i._`typeof ${t} == "number"`, e, r ? i._`isFinite(${t})` : i.nil);
        }
      }
      function p(e, t, r, n) {
        if (1 === e.length) return d(e[0], t, r, n);
        let o;
        const s = (0, a.toHash)(e);
        if (s.array && s.object) {
          const e = i._`typeof ${t} != "object"`;
          o = s.null ? e : i._`!${t} || ${e}`, delete s.null, delete s.array, delete s.object;
        } else o = i.nil;
        s.number && delete s.integer;
        for (const e in s) o = (0, i.and)(o, d(e, t, r, n));
        return o;
      }
      t.checkDataType = d, t.checkDataTypes = p;
      const h = {
        message: ({
          schema: e
        }) => `must be ${e}`,
        params: ({
          schema: e,
          schemaValue: t
        }) => "string" == typeof e ? i._`{type: ${e}}` : i._`{type: ${t}}`
      };
      function m(e) {
        const t = function (e) {
          const {
              gen: t,
              data: r,
              schema: n
            } = e,
            o = (0, a.schemaRefOrVal)(e, n, "type");
          return {
            gen: t,
            keyword: "type",
            data: r,
            schema: n.type,
            schemaCode: o,
            schemaValue: o,
            parentSchema: n,
            params: {},
            it: e
          };
        }(e);
        (0, s.reportError)(t, h);
      }
      t.reportTypeError = m;
    },
    48008(e, t, r) {
      "use strict";

      t.assignDefaults = void 0;
      const n = r(95183),
        o = r(79657);
      function s(e, t, r) {
        const {
          gen: s,
          compositeRule: i,
          data: a,
          opts: l
        } = e;
        if (void 0 === r) return;
        const c = n._`${a}${(0, n.getProperty)(t)}`;
        if (i) return void (0, o.checkStrictMode)(e, `default is ignored for: ${c}`);
        let u = n._`${c} === undefined`;
        "empty" === l.useDefaults && (u = n._`${u} || ${c} === null || ${c} === ""`), s.if(u, n._`${c} = ${(0, n.stringify)(r)}`);
      }
      t.assignDefaults = function (e, t) {
        const {
          properties: r,
          items: n
        } = e.schema;
        if ("object" === t && r) for (const t in r) s(e, t, r[t].default);else "array" === t && Array.isArray(n) && n.forEach((t, r) => s(e, r, t.default));
      };
    },
    21188(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.getData = t.KeywordCxt = t.validateFunctionCode = void 0;
      const n = r(82989),
        o = r(98018),
        s = r(12173),
        i = r(98018),
        a = r(48008),
        l = r(27695),
        c = r(69861),
        u = r(95183),
        d = r(44489),
        p = r(23237),
        h = r(79657),
        m = r(34006);
      function f({
        gen: e,
        validateName: t,
        schema: r,
        schemaEnv: n,
        opts: o
      }, s) {
        o.code.es5 ? e.func(t, u._`${d.default.data}, ${d.default.valCxt}`, n.$async, () => {
          e.code(u._`"use strict"; ${g(r, o)}`), function (e, t) {
            e.if(d.default.valCxt, () => {
              e.var(d.default.instancePath, u._`${d.default.valCxt}.${d.default.instancePath}`), e.var(d.default.parentData, u._`${d.default.valCxt}.${d.default.parentData}`), e.var(d.default.parentDataProperty, u._`${d.default.valCxt}.${d.default.parentDataProperty}`), e.var(d.default.rootData, u._`${d.default.valCxt}.${d.default.rootData}`), t.dynamicRef && e.var(d.default.dynamicAnchors, u._`${d.default.valCxt}.${d.default.dynamicAnchors}`);
            }, () => {
              e.var(d.default.instancePath, u._`""`), e.var(d.default.parentData, u._`undefined`), e.var(d.default.parentDataProperty, u._`undefined`), e.var(d.default.rootData, d.default.data), t.dynamicRef && e.var(d.default.dynamicAnchors, u._`{}`);
            });
          }(e, o), e.code(s);
        }) : e.func(t, u._`${d.default.data}, ${function (e) {
          return u._`{${d.default.instancePath}="", ${d.default.parentData}, ${d.default.parentDataProperty}, ${d.default.rootData}=${d.default.data}${e.dynamicRef ? u._`, ${d.default.dynamicAnchors}={}` : u.nil}}={}`;
        }(o)}`, n.$async, () => e.code(g(r, o)).code(s));
      }
      function g(e, t) {
        const r = "object" == typeof e && e[t.schemaId];
        return r && (t.code.source || t.code.process) ? u._`/*# sourceURL=${r} */` : u.nil;
      }
      function y(e, t) {
        w(e) && (b(e), v(e)) ? function (e, t) {
          const {
            schema: r,
            gen: n,
            opts: o
          } = e;
          o.$comment && r.$comment && S(e);
          (function (e) {
            const t = e.schema[e.opts.schemaId];
            t && (e.baseId = (0, p.resolveUrl)(e.opts.uriResolver, e.baseId, t));
          })(e), function (e) {
            if (e.schema.$async && !e.schemaEnv.$async) throw new Error("async schema in sync schema");
          }(e);
          const s = n.const("_errs", d.default.errors);
          _(e, s), n.var(t, u._`${s} === ${d.default.errors}`);
        }(e, t) : (0, n.boolOrEmptySchema)(e, t);
      }
      function v({
        schema: e,
        self: t
      }) {
        if ("boolean" == typeof e) return !e;
        for (const r in e) if (t.RULES.all[r]) return !0;
        return !1;
      }
      function w(e) {
        return "boolean" != typeof e.schema;
      }
      function b(e) {
        (0, h.checkUnknownRules)(e), function (e) {
          const {
            schema: t,
            errSchemaPath: r,
            opts: n,
            self: o
          } = e;
          t.$ref && n.ignoreKeywordsWithRef && (0, h.schemaHasRulesButRef)(t, o.RULES) && o.logger.warn(`$ref: keywords ignored in schema at path "${r}"`);
        }(e);
      }
      function _(e, t) {
        if (e.opts.jtd) return x(e, [], !1, t);
        const r = (0, o.getSchemaTypes)(e.schema);
        x(e, r, !(0, o.coerceAndCheckDataType)(e, r), t);
      }
      function S({
        gen: e,
        schemaEnv: t,
        schema: r,
        errSchemaPath: n,
        opts: o
      }) {
        const s = r.$comment;
        if (!0 === o.$comment) e.code(u._`${d.default.self}.logger.log(${s})`);else if ("function" == typeof o.$comment) {
          const r = u.str`${n}/$comment`,
            o = e.scopeValue("root", {
              ref: t.root
            });
          e.code(u._`${d.default.self}.opts.$comment(${s}, ${r}, ${o}.schema)`);
        }
      }
      function x(e, t, r, n) {
        const {
            gen: o,
            schema: a,
            data: l,
            allErrors: c,
            opts: p,
            self: m
          } = e,
          {
            RULES: f
          } = m;
        function g(h) {
          (0, s.shouldUseGroup)(a, h) && (h.type ? (o.if((0, i.checkDataType)(h.type, l, p.strictNumbers)), k(e, h), 1 === t.length && t[0] === h.type && r && (o.else(), (0, i.reportTypeError)(e)), o.endIf()) : k(e, h), c || o.if(u._`${d.default.errors} === ${n || 0}`));
        }
        !a.$ref || !p.ignoreKeywordsWithRef && (0, h.schemaHasRulesButRef)(a, f) ? (p.jtd || function (e, t) {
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
              const o = r[n];
              if ("object" == typeof o && (0, s.shouldUseRule)(e.schema, o)) {
                const {
                  type: r
                } = o.definition;
                r.length && !r.some(e => T(t, e)) && C(e, `missing type "${r.join(",")}" for keyword "${n}"`);
              }
            }
          }(e, e.dataTypes);
        }(e, t), o.block(() => {
          for (const e of f.rules) g(e);
          g(f.post);
        })) : o.block(() => A(e, "$ref", f.all.$ref.definition));
      }
      function k(e, t) {
        const {
          gen: r,
          schema: n,
          opts: {
            useDefaults: o
          }
        } = e;
        o && (0, a.assignDefaults)(e, t.type), r.block(() => {
          for (const r of t.rules) (0, s.shouldUseRule)(n, r) && A(e, r.keyword, r.definition, t.type);
        });
      }
      function T(e, t) {
        return e.includes(t) || "number" === t && e.includes("integer");
      }
      function E(e, t) {
        return e.includes(t) || "integer" === t && e.includes("number");
      }
      function C(e, t) {
        t += ` at "${e.schemaEnv.baseId + e.errSchemaPath}" (strictTypes)`, (0, h.checkStrictMode)(e, t, e.opts.strictTypes);
      }
      t.validateFunctionCode = function (e) {
        w(e) && (b(e), v(e)) ? function (e) {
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
              void 0 !== t.default && r.useDefaults && r.strictSchema && (0, h.checkStrictMode)(e, "default is ignored in the schema root");
            }(e), n.let(d.default.vErrors, null), n.let(d.default.errors, 0), r.unevaluated && function (e) {
              const {
                gen: t,
                validateName: r
              } = e;
              e.evaluated = t.const("evaluated", u._`${r}.evaluated`), t.if(u._`${e.evaluated}.dynamicProps`, () => t.assign(u._`${e.evaluated}.props`, u._`undefined`)), t.if(u._`${e.evaluated}.dynamicItems`, () => t.assign(u._`${e.evaluated}.items`, u._`undefined`));
            }(e), _(e), function (e) {
              const {
                gen: t,
                schemaEnv: r,
                validateName: n,
                ValidationError: o,
                opts: s
              } = e;
              r.$async ? t.if(u._`${d.default.errors} === 0`, () => t.return(d.default.data), () => t.throw(u._`new ${o}(${d.default.vErrors})`)) : (t.assign(u._`${n}.errors`, d.default.vErrors), s.unevaluated && function ({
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
      class I {
        constructor(e, t, r) {
          if ((0, l.validateKeywordUsage)(e, t, r), this.gen = e.gen, this.allErrors = e.allErrors, this.keyword = r, this.data = e.data, this.schema = e.schema[r], this.$data = t.$data && e.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, h.schemaRefOrVal)(e, this.schema, r, this.$data), this.schemaType = t.schemaType, this.parentSchema = e.schema, this.params = {}, this.it = e, this.def = t, this.$data) this.schemaCode = e.gen.const("vSchema", R(this.$data, e));else if (this.schemaCode = this.schemaValue, !(0, l.validSchemaType)(this.schema, t.schemaType, t.allowUndefined)) throw new Error(`${r} value must be ${JSON.stringify(t.schemaType)}`);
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
          (e ? m.reportExtraError : m.reportError)(this, this.def.error, t);
        }
        $dataError() {
          (0, m.reportError)(this, this.def.$dataError || m.keyword$DataError);
        }
        reset() {
          if (void 0 === this.errsCount) throw new Error('add "trackErrors" to keyword definition');
          (0, m.resetErrorsCount)(this.gen, this.errsCount);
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
            schemaType: o,
            def: s
          } = this;
          r.if((0, u.or)(u._`${n} === undefined`, t)), e !== u.nil && r.assign(e, !0), (o.length || s.validateSchema) && (r.elseIf(this.invalid$data()), this.$dataError(), e !== u.nil && r.assign(e, !1)), r.else();
        }
        invalid$data() {
          const {
            gen: e,
            schemaCode: t,
            schemaType: r,
            def: n,
            it: o
          } = this;
          return (0, u.or)(function () {
            if (r.length) {
              if (!(t instanceof u.Name)) throw new Error("ajv implementation error");
              const e = Array.isArray(r) ? r : [r];
              return u._`${(0, i.checkDataTypes)(e, t, o.opts.strictNumbers, i.DataType.Wrong)}`;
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
          const r = (0, c.getSubschema)(this.it, e);
          (0, c.extendSubschemaData)(r, this.it, e), (0, c.extendSubschemaMode)(r, e);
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
          r.opts.unevaluated && (!0 !== r.props && void 0 !== e.props && (r.props = h.mergeEvaluated.props(n, e.props, r.props, t)), !0 !== r.items && void 0 !== e.items && (r.items = h.mergeEvaluated.items(n, e.items, r.items, t)));
        }
        mergeValidEvaluated(e, t) {
          const {
            it: r,
            gen: n
          } = this;
          if (r.opts.unevaluated && (!0 !== r.props || !0 !== r.items)) return n.if(t, () => this.mergeEvaluated(e, u.Name)), !0;
        }
      }
      function A(e, t, r, n) {
        const o = new I(e, r, t);
        "code" in r ? r.code(o, n) : o.$data && r.validate ? (0, l.funcKeywordCode)(o, r) : "macro" in r ? (0, l.macroKeywordCode)(o, r) : (r.compile || r.validate) && (0, l.funcKeywordCode)(o, r);
      }
      t.KeywordCxt = I;
      const P = /^\/(?:[^~]|~0|~1)*$/,
        M = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
      function R(e, {
        dataLevel: t,
        dataNames: r,
        dataPathArr: n
      }) {
        let o, s;
        if ("" === e) return d.default.rootData;
        if ("/" === e[0]) {
          if (!P.test(e)) throw new Error(`Invalid JSON-pointer: ${e}`);
          o = e, s = d.default.rootData;
        } else {
          const i = M.exec(e);
          if (!i) throw new Error(`Invalid JSON-pointer: ${e}`);
          const a = +i[1];
          if (o = i[2], "#" === o) {
            if (a >= t) throw new Error(l("property/index", a));
            return n[t - a];
          }
          if (a > t) throw new Error(l("data", a));
          if (s = r[t - a], !o) return s;
        }
        let i = s;
        const a = o.split("/");
        for (const e of a) e && (s = u._`${s}${(0, u.getProperty)((0, h.unescapeJsonPointer)(e))}`, i = u._`${i} && ${s}`);
        return i;
        function l(e, r) {
          return `Cannot access ${e} ${r} levels up, current level is ${t}`;
        }
      }
      t.getData = R;
    }