27695(e, t, r) {
      "use strict";

      t.validateKeywordUsage = t.validSchemaType = t.funcKeywordCode = t.macroKeywordCode = void 0;
      const n = r(95183),
        o = r(44489),
        s = r(68255),
        i = r(34006);
      function a(e) {
        const {
          gen: t,
          data: r,
          it: o
        } = e;
        t.if(o.parentData, () => t.assign(r, n._`${o.parentData}[${o.parentDataProperty}]`));
      }
      function l(e, t, r) {
        if (void 0 === r) throw new Error(`keyword "${t}" failed to compile`);
        return e.scopeValue("keyword", "function" == typeof r ? {
          ref: r
        } : {
          ref: r,
          code: (0, n.stringify)(r)
        });
      }
      t.macroKeywordCode = function (e, t) {
        const {
            gen: r,
            keyword: o,
            schema: s,
            parentSchema: i,
            it: a
          } = e,
          c = t.macro.call(a.self, s, i, a),
          u = l(r, o, c);
        !1 !== a.opts.validateSchema && a.self.validateSchema(c, !0);
        const d = r.name("valid");
        e.subschema({
          schema: c,
          schemaPath: n.nil,
          errSchemaPath: `${a.errSchemaPath}/${o}`,
          topSchemaRef: u,
          compositeRule: !0
        }, d), e.pass(d, () => e.error(!0));
      }, t.funcKeywordCode = function (e, t) {
        var r;
        const {
          gen: c,
          keyword: u,
          schema: d,
          parentSchema: p,
          $data: h,
          it: m
        } = e;
        !function ({
          schemaEnv: e
        }, t) {
          if (t.async && !e.$async) throw new Error("async keyword in sync schema");
        }(m, t);
        const f = !h && t.compile ? t.compile.call(m.self, d, p, m) : t.validate,
          g = l(c, u, f),
          y = c.let("valid");
        function v(r = t.async ? n._`await ` : n.nil) {
          const i = m.opts.passContext ? o.default.this : o.default.self,
            a = !("compile" in t && !h || !1 === t.schema);
          c.assign(y, n._`${r}${(0, s.callValidateCode)(e, g, i, a)}`, t.modifying);
        }
        function w(e) {
          var r;
          c.if((0, n.not)(null !== (r = t.valid) && void 0 !== r ? r : y), e);
        }
        e.block$data(y, (function () {
          if (!1 === t.errors) v(), t.modifying && a(e), w(() => e.error());else {
            const r = t.async ? function () {
              const e = c.let("ruleErrs", null);
              return c.try(() => v(n._`await `), t => c.assign(y, !1).if(n._`${t} instanceof ${m.ValidationError}`, () => c.assign(e, n._`${t}.errors`), () => c.throw(t))), e;
            }() : function () {
              const e = n._`${g}.errors`;
              return c.assign(e, null), v(n.nil), e;
            }();
            t.modifying && a(e), w(() => function (e, t) {
              const {
                gen: r
              } = e;
              r.if(n._`Array.isArray(${t})`, () => {
                r.assign(o.default.vErrors, n._`${o.default.vErrors} === null ? ${t} : ${o.default.vErrors}.concat(${t})`).assign(o.default.errors, n._`${o.default.vErrors}.length`), (0, i.extendErrors)(e);
              }, () => e.error());
            }(e, r));
          }
        })), e.ok(null !== (r = t.valid) && void 0 !== r ? r : y);
      }, t.validSchemaType = function (e, t, r = !1) {
        return !t.length || t.some(t => "array" === t ? Array.isArray(e) : "object" === t ? e && "object" == typeof e && !Array.isArray(e) : typeof e == t || r && void 0 === e);
      }, t.validateKeywordUsage = function ({
        schema: e,
        opts: t,
        self: r,
        errSchemaPath: n
      }, o, s) {
        if (Array.isArray(o.keyword) ? !o.keyword.includes(s) : o.keyword !== s) throw new Error("ajv implementation error");
        const i = o.dependencies;
        if (null == i ? void 0 : i.some(t => !Object.prototype.hasOwnProperty.call(e, t))) throw new Error(`parent schema must have dependencies of ${s}: ${i.join(",")}`);
        if (o.validateSchema) {
          if (!o.validateSchema(e[s])) {
            const e = `keyword "${s}" value is invalid at path "${n}": ` + r.errorsText(o.validateSchema.errors);
            if ("log" !== t.validateSchema) throw new Error(e);
            r.logger.error(e);
          }
        }
      };
    },
    69861(e, t, r) {
      "use strict";

      t.extendSubschemaMode = t.extendSubschemaData = t.getSubschema = void 0;
      const n = r(95183),
        o = r(79657);
      t.getSubschema = function (e, {
        keyword: t,
        schemaProp: r,
        schema: s,
        schemaPath: i,
        errSchemaPath: a,
        topSchemaRef: l
      }) {
        if (void 0 !== t && void 0 !== s) throw new Error('both "keyword" and "schema" passed, only one allowed');
        if (void 0 !== t) {
          const s = e.schema[t];
          return void 0 === r ? {
            schema: s,
            schemaPath: n._`${e.schemaPath}${(0, n.getProperty)(t)}`,
            errSchemaPath: `${e.errSchemaPath}/${t}`
          } : {
            schema: s[r],
            schemaPath: n._`${e.schemaPath}${(0, n.getProperty)(t)}${(0, n.getProperty)(r)}`,
            errSchemaPath: `${e.errSchemaPath}/${t}/${(0, o.escapeFragment)(r)}`
          };
        }
        if (void 0 !== s) {
          if (void 0 === i || void 0 === a || void 0 === l) throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
          return {
            schema: s,
            schemaPath: i,
            topSchemaRef: l,
            errSchemaPath: a
          };
        }
        throw new Error('either "keyword" or "schema" must be passed');
      }, t.extendSubschemaData = function (e, t, {
        dataProp: r,
        dataPropType: s,
        data: i,
        dataTypes: a,
        propertyName: l
      }) {
        if (void 0 !== i && void 0 !== r) throw new Error('both "data" and "dataProp" passed, only one allowed');
        const {
          gen: c
        } = t;
        if (void 0 !== r) {
          const {
            errorPath: i,
            dataPathArr: a,
            opts: l
          } = t;
          u(c.let("data", n._`${t.data}${(0, n.getProperty)(r)}`, !0)), e.errorPath = n.str`${i}${(0, o.getErrorPath)(r, s, l.jsPropertySyntax)}`, e.parentDataProperty = n._`${r}`, e.dataPathArr = [...a, e.parentDataProperty];
        }
        if (void 0 !== i) {
          u(i instanceof n.Name ? i : c.let("data", i, !0)), void 0 !== l && (e.propertyName = l);
        }
        function u(r) {
          e.data = r, e.dataLevel = t.dataLevel + 1, e.dataTypes = [], t.definedProperties = new Set(), e.parentData = t.data, e.dataNames = [...t.dataNames, r];
        }
        a && (e.dataTypes = a);
      }, t.extendSubschemaMode = function (e, {
        jtdDiscriminator: t,
        jtdMetadata: r,
        compositeRule: n,
        createErrors: o,
        allErrors: s
      }) {
        void 0 !== n && (e.compositeRule = n), void 0 !== o && (e.createErrors = o), void 0 !== s && (e.allErrors = s), e.jtdDiscriminator = t, e.jtdMetadata = r;
      };
    },
    44968(e, t, r) {
      "use strict";

      var n = r(21188);
      var o = r(95183);
      const s = r(98532),
        i = r(4989),
        a = r(28758),
        l = r(76257),
        c = r(95183),
        u = r(23237),
        d = r(98018),
        p = r(79657),
        h = r(43411),
        m = r(17902),
        f = (e, t) => new RegExp(e, t);
      f.code = "new RegExp";
      const g = ["removeAdditional", "useDefaults", "coerceTypes"],
        y = new Set(["validate", "serialize", "parse", "wrapper", "root", "schema", "keyword", "pattern", "formats", "validate$data", "func", "obj", "Error"]),
        v = {
          errorDataPath: "",
          format: "`validateFormats: false` can be used instead.",
          nullable: '"nullable" keyword is supported by default.',
          jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
          extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
          missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
          processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
          sourceCode: "Use option `code: {source: true}`",
          strictDefaults: "It is default now, see option `strict`.",
          strictKeywords: "It is default now, see option `strict`.",
          uniqueItems: '"uniqueItems" keyword is always validated.',
          unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
          cache: "Map is used as cache, schema object as key.",
          serialize: "Map is used as cache, schema object as key.",
          ajvErrors: "It is default now."
        },
        w = {
          ignoreKeywordsWithRef: "",
          jsPropertySyntax: "",
          unicode: '"minLength"/"maxLength" account for unicode characters by default.'
        };
      function b(e) {
        var t, r, n, o, s, i, a, l, c, u, d, p, h, g, y, v, w, b, _, S, x, k, T, E, C;
        const I = e.strict,
          A = null === (t = e.code) || void 0 === t ? void 0 : t.optimize,
          P = !0 === A || void 0 === A ? 1 : A || 0,
          M = null !== (n = null === (r = e.code) || void 0 === r ? void 0 : r.regExp) && void 0 !== n ? n : f,
          R = null !== (o = e.uriResolver) && void 0 !== o ? o : m.default;
        return {
          strictSchema: null === (i = null !== (s = e.strictSchema) && void 0 !== s ? s : I) || void 0 === i || i,
          strictNumbers: null === (l = null !== (a = e.strictNumbers) && void 0 !== a ? a : I) || void 0 === l || l,
          strictTypes: null !== (u = null !== (c = e.strictTypes) && void 0 !== c ? c : I) && void 0 !== u ? u : "log",
          strictTuples: null !== (p = null !== (d = e.strictTuples) && void 0 !== d ? d : I) && void 0 !== p ? p : "log",
          strictRequired: null !== (g = null !== (h = e.strictRequired) && void 0 !== h ? h : I) && void 0 !== g && g,
          code: e.code ? {
            ...e.code,
            optimize: P,
            regExp: M
          } : {
            optimize: P,
            regExp: M
          },
          loopRequired: null !== (y = e.loopRequired) && void 0 !== y ? y : 200,
          loopEnum: null !== (v = e.loopEnum) && void 0 !== v ? v : 200,
          meta: null === (w = e.meta) || void 0 === w || w,
          messages: null === (b = e.messages) || void 0 === b || b,
          inlineRefs: null === (_ = e.inlineRefs) || void 0 === _ || _,
          schemaId: null !== (S = e.schemaId) && void 0 !== S ? S : "$id",
          addUsedSchema: null === (x = e.addUsedSchema) || void 0 === x || x,
          validateSchema: null === (k = e.validateSchema) || void 0 === k || k,
          validateFormats: null === (T = e.validateFormats) || void 0 === T || T,
          unicodeRegExp: null === (E = e.unicodeRegExp) || void 0 === E || E,
          int32range: null === (C = e.int32range) || void 0 === C || C,
          uriResolver: R
        };
      }
      class _ {
        constructor(e = {}) {
          this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = new Set(), this._loading = {}, this._cache = new Map(), e = this.opts = {
            ...e,
            ...b(e)
          };
          const {
            es5: t,
            lines: r
          } = this.opts.code;
          this.scope = new c.ValueScope({
            scope: {},
            prefixes: y,
            es5: t,
            lines: r
          }), this.logger = function (e) {
            if (!1 === e) return I;
            if (void 0 === e) return console;
            if (e.log && e.warn && e.error) return e;
            throw new Error("logger must implement log, warn and error methods");
          }(e.logger);
          const n = e.validateFormats;
          e.validateFormats = !1, this.RULES = (0, a.getRules)(), S.call(this, v, e, "NOT SUPPORTED"), S.call(this, w, e, "DEPRECATED", "warn"), this._metaOpts = C.call(this), e.formats && T.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), e.keywords && E.call(this, e.keywords), "object" == typeof e.meta && this.addMetaSchema(e.meta), k.call(this), e.validateFormats = n;
        }
        _addVocabularies() {
          this.addKeyword("$async");
        }
        _addDefaultMetaSchema() {
          const {
            $data: e,
            meta: t,
            schemaId: r
          } = this.opts;
          let n = h;
          "id" === r && (n = {
            ...h
          }, n.id = n.$id, delete n.$id), t && e && this.addMetaSchema(n, n[r], !1);
        }
        defaultMeta() {
          const {
            meta: e,
            schemaId: t
          } = this.opts;
          return this.opts.defaultMeta = "object" == typeof e ? e[t] || e : void 0;
        }
        validate(e, t) {
          let r;
          if ("string" == typeof e) {
            if (r = this.getSchema(e), !r) throw new Error(`no schema with key or ref "${e}"`);
          } else r = this.compile(e);
          const n = r(t);
          return "$async" in r || (this.errors = r.errors), n;
        }
        compile(e, t) {
          const r = this._addSchema(e, t);
          return r.validate || this._compileSchemaEnv(r);
        }
        compileAsync(e, t) {
          if ("function" != typeof this.opts.loadSchema) throw new Error("options.loadSchema should be a function");
          const {
            loadSchema: r
          } = this.opts;
          return n.call(this, e, t);
          async function n(e, t) {
            await o.call(this, e.$schema);
            const r = this._addSchema(e, t);
            return r.validate || s.call(this, r);
          }
          async function o(e) {
            e && !this.getSchema(e) && (await n.call(this, {
              $ref: e
            }, !0));
          }
          async function s(e) {
            try {
              return this._compileSchemaEnv(e);
            } catch (t) {
              if (!(t instanceof i.default)) throw t;
              return a.call(this, t), await l.call(this, t.missingSchema), s.call(this, e);
            }
          }
          function a({
            missingSchema: e,
            missingRef: t
          }) {
            if (this.refs[e]) throw new Error(`AnySchema ${e} is loaded but ${t} cannot be resolved`);
          }
          async function l(e) {
            const r = await c.call(this, e);
            this.refs[e] || (await o.call(this, r.$schema)), this.refs[e] || this.addSchema(r, e, t);
          }
          async function c(e) {
            const t = this._loading[e];
            if (t) return t;
            try {
              return await (this._loading[e] = r(e));
            } finally {
              delete this._loading[e];
            }
          }
        }
        addSchema(e, t, r, n = this.opts.validateSchema) {
          if (Array.isArray(e)) {
            for (const t of e) this.addSchema(t, void 0, r, n);
            return this;
          }
          let o;
          if ("object" == typeof e) {
            const {
              schemaId: t
            } = this.opts;
            if (o = e[t], void 0 !== o && "string" != typeof o) throw new Error(`schema ${t} must be string`);
          }
          return t = (0, u.normalizeId)(t || o), this._checkUnique(t), this.schemas[t] = this._addSchema(e, r, t, n, !0), this;
        }
        addMetaSchema(e, t, r = this.opts.validateSchema) {
          return this.addSchema(e, t, !0, r), this;
        }
        validateSchema(e, t) {
          if ("boolean" == typeof e) return !0;
          let r;
          if (r = e.$schema, void 0 !== r && "string" != typeof r) throw new Error("$schema must be a string");
          if (r = r || this.opts.defaultMeta || this.defaultMeta(), !r) return this.logger.warn("meta-schema not available"), this.errors = null, !0;
          const n = this.validate(r, e);
          if (!n && t) {
            const e = "schema is invalid: " + this.errorsText();
            if ("log" !== this.opts.validateSchema) throw new Error(e);
            this.logger.error(e);
          }
          return n;
        }
        getSchema(e) {
          let t;
          for (; "string" == typeof (t = x.call(this, e));) e = t;
          if (void 0 === t) {
            const {
                schemaId: r
              } = this.opts,
              n = new l.SchemaEnv({
                schema: {},
                schemaId: r
              });
            if (t = l.resolveSchema.call(this, n, e), !t) return;
            this.refs[e] = t;
          }
          return t.validate || this._compileSchemaEnv(t);
        }
        removeSchema(e) {
          if (e instanceof RegExp) return this._removeAllSchemas(this.schemas, e), this._removeAllSchemas(this.refs, e), this;
          switch (typeof e) {
            case "undefined":
              return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
            case "string":
              {
                const t = x.call(this, e);
                return "object" == typeof t && this._cache.delete(t.schema), delete this.schemas[e], delete this.refs[e], this;
              }
            case "object":
              {
                const t = e;
                this._cache.delete(t);
                let r = e[this.opts.schemaId];
                return r && (r = (0, u.normalizeId)(r), delete this.schemas[r], delete this.refs[r]), this;
              }
            default:
              throw new Error("ajv.removeSchema: invalid parameter");
          }
        }
        addVocabulary(e) {
          for (const t of e) this.addKeyword(t);
          return this;
        }
        addKeyword(e, t) {
          let r;
          if ("string" == typeof e) r = e, "object" == typeof t && (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), t.keyword = r);else {
            if ("object" != typeof e || void 0 !== t) throw new Error("invalid addKeywords parameters");
            if (r = (t = e).keyword, Array.isArray(r) && !r.length) throw new Error("addKeywords: keyword must be string or non-empty array");
          }
          if (P.call(this, r, t), !t) return (0, p.eachItem)(r, e => M.call(this, e)), this;
          O.call(this, t);
          const n = {
            ...t,
            type: (0, d.getJSONTypes)(t.type),
            schemaType: (0, d.getJSONTypes)(t.schemaType)
          };
          return (0, p.eachItem)(r, 0 === n.type.length ? e => M.call(this, e, n) : e => n.type.forEach(t => M.call(this, e, n, t))), this;
        }
        getKeyword(e) {
          const t = this.RULES.all[e];
          return "object" == typeof t ? t.definition : !!t;
        }
        removeKeyword(e) {
          const {
            RULES: t
          } = this;
          delete t.keywords[e], delete t.all[e];
          for (const r of t.rules) {
            const t = r.rules.findIndex(t => t.keyword === e);
            t >= 0 && r.rules.splice(t, 1);
          }
          return this;
        }
        addFormat(e, t) {
          return "string" == typeof t && (t = new RegExp(t)), this.formats[e] = t, this;
        }
        errorsText(e = this.errors, {
          separator: t = ", ",
          dataVar: r = "data"
        } = {}) {
          return e && 0 !== e.length ? e.map(e => `${r}${e.instancePath} ${e.message}`).reduce((e, r) => e + t + r) : "No errors";
        }
        $dataMetaSchema(e, t) {
          const r = this.RULES.all;
          e = JSON.parse(JSON.stringify(e));
          for (const n of t) {
            const t = n.split("/").slice(1);
            let o = e;
            for (const e of t) o = o[e];
            for (const e in r) {
              const t = r[e];
              if ("object" != typeof t) continue;
              const {
                  $data: n
                } = t.definition,
                s = o[e];
              n && s && (o[e] = N(s));
            }
          }
          return e;
        }
        _removeAllSchemas(e, t) {
          for (const r in e) {
            const n = e[r];
            t && !t.test(r) || ("string" == typeof n ? delete e[r] : n && !n.meta && (this._cache.delete(n.schema), delete e[r]));
          }
        }
        _addSchema(e, t, r, n = this.opts.validateSchema, o = this.opts.addUsedSchema) {
          let s;
          const {
            schemaId: i
          } = this.opts;
          if ("object" == typeof e) s = e[i];else {
            if (this.opts.jtd) throw new Error("schema must be object");
            if ("boolean" != typeof e) throw new Error("schema must be object or boolean");
          }
          let a = this._cache.get(e);
          if (void 0 !== a) return a;
          r = (0, u.normalizeId)(s || r);
          const c = u.getSchemaRefs.call(this, e, r);
          return a = new l.SchemaEnv({
            schema: e,
            schemaId: i,
            meta: t,
            baseId: r,
            localRefs: c
          }), this._cache.set(a.schema, a), o && !r.startsWith("#") && (r && this._checkUnique(r), this.refs[r] = a), n && this.validateSchema(e, !0), a;
        }
        _checkUnique(e) {
          if (this.schemas[e] || this.refs[e]) throw new Error(`schema with key or id "${e}" already exists`);
        }
        _compileSchemaEnv(e) {
          if (e.meta ? this._compileMetaSchema(e) : l.compileSchema.call(this, e), !e.validate) throw new Error("ajv implementation error");
          return e.validate;
        }
        _compileMetaSchema(e) {
          const t = this.opts;
          this.opts = this._metaOpts;
          try {
            l.compileSchema.call(this, e);
          } finally {
            this.opts = t;
          }
        }
      }
      function S(e, t, r, n = "error") {
        for (const o in e) {
          const s = o;
          s in t && this.logger[n](`${r}: option ${o}. ${e[s]}`);
        }
      }
      function x(e) {
        return e = (0, u.normalizeId)(e), this.schemas[e] || this.refs[e];
      }
      function k() {
        const e = this.opts.schemas;
        if (e) if (Array.isArray(e)) this.addSchema(e);else for (const t in e) this.addSchema(e[t], t);
      }
      function T() {
        for (const e in this.opts.formats) {
          const t = this.opts.formats[e];
          t && this.addFormat(e, t);
        }
      }
      function E(e) {
        if (Array.isArray(e)) this.addVocabulary(e);else {
          this.logger.warn("keywords option as map is deprecated, pass array");
          for (const t in e) {
            const r = e[t];
            r.keyword || (r.keyword = t), this.addKeyword(r);
          }
        }
      }
      function C() {
        const e = {
          ...this.opts
        };
        for (const t of g) delete e[t];
        return e;
      }
      _.ValidationError = s.default, _.MissingRefError = i.default, t.default = _;
      const I = {
        log() {},
        warn() {},
        error() {}
      };
      const A = /^[a-z_$][a-z0-9_$:-]*$/i;
      function P(e, t) {
        const {
          RULES: r
        } = this;
        if ((0, p.eachItem)(e, e => {
          if (r.keywords[e]) throw new Error(`Keyword ${e} is already defined`);
          if (!A.test(e)) throw new Error(`Keyword ${e} has invalid name`);
        }), t && t.$data && !("code" in t) && !("validate" in t)) throw new Error('$data keyword must have "code" or "validate" function');
      }
      function M(e, t, r) {
        var n;
        const o = null == t ? void 0 : t.post;
        if (r && o) throw new Error('keyword with "post" flag cannot have "type"');
        const {
          RULES: s
        } = this;
        let i = o ? s.post : s.rules.find(({
          type: e
        }) => e === r);
        if (i || (i = {
          type: r,
          rules: []
        }, s.rules.push(i)), s.keywords[e] = !0, !t) return;
        const a = {
          keyword: e,
          definition: {
            ...t,
            type: (0, d.getJSONTypes)(t.type),
            schemaType: (0, d.getJSONTypes)(t.schemaType)
          }
        };
        t.before ? R.call(this, i, a, t.before) : i.rules.push(a), s.all[e] = a, null === (n = t.implements) || void 0 === n || n.forEach(e => this.addKeyword(e));
      }
      function R(e, t, r) {
        const n = e.rules.findIndex(e => e.keyword === r);
        n >= 0 ? e.rules.splice(n, 0, t) : (e.rules.push(t), this.logger.warn(`rule ${r} is not defined`));
      }
      function O(e) {
        let {
          metaSchema: t
        } = e;
        void 0 !== t && (e.$data && this.opts.$data && (t = N(t)), e.validateSchema = this.compile(t, !0));
      }
      const D = {
        $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
      };
      function N(e) {
        return {
          anyOf: [e, D]
        };
      }
    },
    79244(e, t, r) {
      "use strict";

      const n = r(66042);
      n.code = 'require("ajv/dist/runtime/equal").default', t.default = n;
    },
    90247(e, t) {
      "use strict";

      function r(e) {
        const t = e.length;
        let r,
          n = 0,
          o = 0;
        for (; o < t;) n++, r = e.charCodeAt(o++), r >= 55296 && r <= 56319 && o < t && (r = e.charCodeAt(o), 56320 == (64512 & r) && o++);
        return n;
      }
      t.default = r, r.code = 'require("ajv/dist/runtime/ucs2length").default';
    },
    17902(e, t, r) {
      "use strict";

      const n = r(41248);
      n.code = 'require("ajv/dist/runtime/uri").default', t.default = n;
    },
    98532(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      class r extends Error {
        constructor(e) {
          super("validation failed"), this.errors = e, this.ajv = this.validation = !0;
        }
      }
      t.default = r;
    },
    98063(e, t, r) {
      "use strict";

      t.validateAdditionalItems = void 0;
      const n = r(95183),
        o = r(79657),
        s = {
          keyword: "additionalItems",
          type: "array",
          schemaType: ["boolean", "object"],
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
                parentSchema: t,
                it: r
              } = e,
              {
                items: n
              } = t;
            Array.isArray(n) ? i(e, n) : (0, o.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
          }
        };
      function i(e, t) {
        const {
          gen: r,
          schema: s,
          data: i,
          keyword: a,
          it: l
        } = e;
        l.items = !0;
        const c = r.const("len", n._`${i}.length`);
        if (!1 === s) e.setParams({
          len: t.length
        }), e.pass(n._`${c} <= ${t.length}`);else if ("object" == typeof s && !(0, o.alwaysValidSchema)(l, s)) {
          const s = r.var("valid", n._`${c} <= ${t.length}`);
          r.if((0, n.not)(s), () => function (s) {
            r.forRange("i", t.length, c, t => {
              e.subschema({
                keyword: a,
                dataProp: t,
                dataPropType: o.Type.Num
              }, s), l.allErrors || r.if((0, n.not)(s), () => r.break());
            });
          }(s)), e.ok(s);
        }
      }
      t.validateAdditionalItems = i, t.default = s;
    },
    99530(e, t, r) {
      "use strict";

      const n = r(68255),
        o = r(95183),
        s = r(44489),
        i = r(79657),
        a = {
          keyword: "additionalProperties",
          type: ["object"],
          schemaType: ["boolean", "object"],
          allowUndefined: !0,
          trackErrors: !0,
          error: {
            message: "must NOT have additional properties",
            params: ({
              params: e
            }) => o._`{additionalProperty: ${e.additionalProperty}}`
          },
          code(e) {
            const {
              gen: t,
              schema: r,
              parentSchema: a,
              data: l,
              errsCount: c,
              it: u
            } = e;
            if (!c) throw new Error("ajv implementation error");
            const {
              allErrors: d,
              opts: p
            } = u;
            if (u.props = !0, "all" !== p.removeAdditional && (0, i.alwaysValidSchema)(u, r)) return;
            const h = (0, n.allSchemaProperties)(a.properties),
              m = (0, n.allSchemaProperties)(a.patternProperties);
            function f(e) {
              t.code(o._`delete ${l}[${e}]`);
            }
            function g(n) {
              if ("all" === p.removeAdditional || p.removeAdditional && !1 === r) f(n);else {
                if (!1 === r) return e.setParams({
                  additionalProperty: n
                }), e.error(), void (d || t.break());
                if ("object" == typeof r && !(0, i.alwaysValidSchema)(u, r)) {
                  const r = t.name("valid");
                  "failing" === p.removeAdditional ? (y(n, r, !1), t.if((0, o.not)(r), () => {
                    e.reset(), f(n);
                  })) : (y(n, r), d || t.if((0, o.not)(r), () => t.break()));
                }
              }
            }
            function y(t, r, n) {
              const o = {
                keyword: "additionalProperties",
                dataProp: t,
                dataPropType: i.Type.Str
              };
              !1 === n && Object.assign(o, {
                compositeRule: !0,
                createErrors: !1,
                allErrors: !1
              }), e.subschema(o, r);
            }
            t.forIn("key", l, r => {
              h.length || m.length ? t.if(function (r) {
                let s;
                if (h.length > 8) {
                  const e = (0, i.schemaRefOrVal)(u, a.properties, "properties");
                  s = (0, n.isOwnProperty)(t, e, r);
                } else s = h.length ? (0, o.or)(...h.map(e => o._`${r} === ${e}`)) : o.nil;
                return m.length && (s = (0, o.or)(s, ...m.map(t => o._`${(0, n.usePattern)(e, t)}.test(${r})`))), (0, o.not)(s);
              }(r), () => g(r)) : g(r);
            }), e.ok(o._`${c} === ${s.default.errors}`);
          }
        };
      t.default = a;
    },
    3838(e, t, r) {
      "use strict";

      const n = r(79657),
        o = {
          keyword: "allOf",
          schemaType: "array",
          code(e) {
            const {
              gen: t,
              schema: r,
              it: o
            } = e;
            if (!Array.isArray(r)) throw new Error("ajv implementation error");
            const s = t.name("valid");
            r.forEach((t, r) => {
              if ((0, n.alwaysValidSchema)(o, t)) return;
              const i = e.subschema({
                keyword: "allOf",
                schemaProp: r
              }, s);
              e.ok(s), e.mergeEvaluated(i);
            });
          }
        };
      t.default = o;
    },
    55839(e, t, r) {
      "use strict";

      const n = {
        keyword: "anyOf",
        schemaType: "array",
        trackErrors: !0,
        code: r(68255).validateUnion,
        error: {
          message: "must match a schema in anyOf"
        }
      };
      t.default = n;
    },
    35383(e, t, r) {
      "use strict";

      const n = r(95183),
        o = r(79657),
        s = {
          keyword: "contains",
          type: "array",
          schemaType: ["object", "boolean"],
          before: "uniqueItems",
          trackErrors: !0,
          error: {
            message: ({
              params: {
                min: e,
                max: t
              }
            }) => void 0 === t ? n.str`must contain at least ${e} valid item(s)` : n.str`must contain at least ${e} and no more than ${t} valid item(s)`,
            params: ({
              params: {
                min: e,
                max: t
              }
            }) => void 0 === t ? n._`{minContains: ${e}}` : n._`{minContains: ${e}, maxContains: ${t}}`
          },
          code(e) {
            const {
              gen: t,
              schema: r,
              parentSchema: s,
              data: i,
              it: a
            } = e;
            let l, c;
            const {
              minContains: u,
              maxContains: d
            } = s;
            a.opts.next ? (l = void 0 === u ? 1 : u, c = d) : l = 1;
            const p = t.const("len", n._`${i}.length`);
            if (e.setParams({
              min: l,
              max: c
            }), void 0 === c && 0 === l) return void (0, o.checkStrictMode)(a, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
            if (void 0 !== c && l > c) return (0, o.checkStrictMode)(a, '"minContains" > "maxContains" is always invalid'), void e.fail();
            if ((0, o.alwaysValidSchema)(a, r)) {
              let t = n._`${p} >= ${l}`;
              return void 0 !== c && (t = n._`${t} && ${p} <= ${c}`), void e.pass(t);
            }
            a.items = !0;
            const h = t.name("valid");
            function m() {
              const e = t.name("_valid"),
                r = t.let("count", 0);
              f(e, () => t.if(e, () => function (e) {
                t.code(n._`${e}++`), void 0 === c ? t.if(n._`${e} >= ${l}`, () => t.assign(h, !0).break()) : (t.if(n._`${e} > ${c}`, () => t.assign(h, !1).break()), 1 === l ? t.assign(h, !0) : t.if(n._`${e} >= ${l}`, () => t.assign(h, !0)));
              }(r)));
            }
            function f(r, n) {
              t.forRange("i", 0, p, t => {
                e.subschema({
                  keyword: "contains",
                  dataProp: t,
                  dataPropType: o.Type.Num,
                  compositeRule: !0
                }, r), n();
              });
            }
            void 0 === c && 1 === l ? f(h, () => t.if(h, () => t.break())) : 0 === l ? (t.let(h, !0), void 0 !== c && t.if(n._`${i}.length > 0`, m)) : (t.let(h, !1), m()), e.result(h, () => e.reset());
          }
        };
      t.default = s;
    }