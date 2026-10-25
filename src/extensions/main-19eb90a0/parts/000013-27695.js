27695(e, t, r) {
      "use strict";

      t.validateKeywordUsage = t.validSchemaType = t.funcKeywordCode = t.macroKeywordCode = void 0;
      const n = r(95183),
        s = r(44489),
        o = r(68255),
        i = r(34006);
      function a(e) {
        const {
          gen: t,
          data: r,
          it: s
        } = e;
        t.if(s.parentData, () => t.assign(r, n._`${s.parentData}[${s.parentDataProperty}]`));
      }
      function c(e, t, r) {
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
            keyword: s,
            schema: o,
            parentSchema: i,
            it: a
          } = e,
          l = t.macro.call(a.self, o, i, a),
          u = c(r, s, l);
        !1 !== a.opts.validateSchema && a.self.validateSchema(l, !0);
        const d = r.name("valid");
        e.subschema({
          schema: l,
          schemaPath: n.nil,
          errSchemaPath: `${a.errSchemaPath}/${s}`,
          topSchemaRef: u,
          compositeRule: !0
        }, d), e.pass(d, () => e.error(!0));
      }, t.funcKeywordCode = function (e, t) {
        var r;
        const {
          gen: l,
          keyword: u,
          schema: d,
          parentSchema: p,
          $data: m,
          it: h
        } = e;
        !function ({
          schemaEnv: e
        }, t) {
          if (t.async && !e.$async) throw new Error("async keyword in sync schema");
        }(h, t);
        const f = !m && t.compile ? t.compile.call(h.self, d, p, h) : t.validate,
          g = c(l, u, f),
          y = l.let("valid");
        function w(r = t.async ? n._`await ` : n.nil) {
          const i = h.opts.passContext ? s.default.this : s.default.self,
            a = !("compile" in t && !m || !1 === t.schema);
          l.assign(y, n._`${r}${(0, o.callValidateCode)(e, g, i, a)}`, t.modifying);
        }
        function v(e) {
          var r;
          l.if((0, n.not)(null !== (r = t.valid) && void 0 !== r ? r : y), e);
        }
        e.block$data(y, (function () {
          if (!1 === t.errors) w(), t.modifying && a(e), v(() => e.error());else {
            const r = t.async ? function () {
              const e = l.let("ruleErrs", null);
              return l.try(() => w(n._`await `), t => l.assign(y, !1).if(n._`${t} instanceof ${h.ValidationError}`, () => l.assign(e, n._`${t}.errors`), () => l.throw(t))), e;
            }() : function () {
              const e = n._`${g}.errors`;
              return l.assign(e, null), w(n.nil), e;
            }();
            t.modifying && a(e), v(() => function (e, t) {
              const {
                gen: r
              } = e;
              r.if(n._`Array.isArray(${t})`, () => {
                r.assign(s.default.vErrors, n._`${s.default.vErrors} === null ? ${t} : ${s.default.vErrors}.concat(${t})`).assign(s.default.errors, n._`${s.default.vErrors}.length`), (0, i.extendErrors)(e);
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
      }, s, o) {
        if (Array.isArray(s.keyword) ? !s.keyword.includes(o) : s.keyword !== o) throw new Error("ajv implementation error");
        const i = s.dependencies;
        if (null == i ? void 0 : i.some(t => !Object.prototype.hasOwnProperty.call(e, t))) throw new Error(`parent schema must have dependencies of ${o}: ${i.join(",")}`);
        if (s.validateSchema) {
          if (!s.validateSchema(e[o])) {
            const e = `keyword "${o}" value is invalid at path "${n}": ` + r.errorsText(s.validateSchema.errors);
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
        s = r(79657);
      t.getSubschema = function (e, {
        keyword: t,
        schemaProp: r,
        schema: o,
        schemaPath: i,
        errSchemaPath: a,
        topSchemaRef: c
      }) {
        if (void 0 !== t && void 0 !== o) throw new Error('both "keyword" and "schema" passed, only one allowed');
        if (void 0 !== t) {
          const o = e.schema[t];
          return void 0 === r ? {
            schema: o,
            schemaPath: n._`${e.schemaPath}${(0, n.getProperty)(t)}`,
            errSchemaPath: `${e.errSchemaPath}/${t}`
          } : {
            schema: o[r],
            schemaPath: n._`${e.schemaPath}${(0, n.getProperty)(t)}${(0, n.getProperty)(r)}`,
            errSchemaPath: `${e.errSchemaPath}/${t}/${(0, s.escapeFragment)(r)}`
          };
        }
        if (void 0 !== o) {
          if (void 0 === i || void 0 === a || void 0 === c) throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
          return {
            schema: o,
            schemaPath: i,
            topSchemaRef: c,
            errSchemaPath: a
          };
        }
        throw new Error('either "keyword" or "schema" must be passed');
      }, t.extendSubschemaData = function (e, t, {
        dataProp: r,
        dataPropType: o,
        data: i,
        dataTypes: a,
        propertyName: c
      }) {
        if (void 0 !== i && void 0 !== r) throw new Error('both "data" and "dataProp" passed, only one allowed');
        const {
          gen: l
        } = t;
        if (void 0 !== r) {
          const {
            errorPath: i,
            dataPathArr: a,
            opts: c
          } = t;
          u(l.let("data", n._`${t.data}${(0, n.getProperty)(r)}`, !0)), e.errorPath = n.str`${i}${(0, s.getErrorPath)(r, o, c.jsPropertySyntax)}`, e.parentDataProperty = n._`${r}`, e.dataPathArr = [...a, e.parentDataProperty];
        }
        if (void 0 !== i) {
          u(i instanceof n.Name ? i : l.let("data", i, !0)), void 0 !== c && (e.propertyName = c);
        }
        function u(r) {
          e.data = r, e.dataLevel = t.dataLevel + 1, e.dataTypes = [], t.definedProperties = new Set(), e.parentData = t.data, e.dataNames = [...t.dataNames, r];
        }
        a && (e.dataTypes = a);
      }, t.extendSubschemaMode = function (e, {
        jtdDiscriminator: t,
        jtdMetadata: r,
        compositeRule: n,
        createErrors: s,
        allErrors: o
      }) {
        void 0 !== n && (e.compositeRule = n), void 0 !== s && (e.createErrors = s), void 0 !== o && (e.allErrors = o), e.jtdDiscriminator = t, e.jtdMetadata = r;
      };
    },
    44968(e, t, r) {
      "use strict";

      var n = r(21188);
      var s = r(95183);
      const o = r(98532),
        i = r(4989),
        a = r(28758),
        c = r(76257),
        l = r(95183),
        u = r(23237),
        d = r(98018),
        p = r(79657),
        m = r(43411),
        h = r(17902),
        f = (e, t) => new RegExp(e, t);
      f.code = "new RegExp";
      const g = ["removeAdditional", "useDefaults", "coerceTypes"],
        y = new Set(["validate", "serialize", "parse", "wrapper", "root", "schema", "keyword", "pattern", "formats", "validate$data", "func", "obj", "Error"]),
        w = {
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
        v = {
          ignoreKeywordsWithRef: "",
          jsPropertySyntax: "",
          unicode: '"minLength"/"maxLength" account for unicode characters by default.'
        };
      function _(e) {
        var t, r, n, s, o, i, a, c, l, u, d, p, m, g, y, w, v, _, b, S, k, I, x, E, C;
        const T = e.strict,
          P = null === (t = e.code) || void 0 === t ? void 0 : t.optimize,
          A = !0 === P || void 0 === P ? 1 : P || 0,
          J = null !== (n = null === (r = e.code) || void 0 === r ? void 0 : r.regExp) && void 0 !== n ? n : f,
          R = null !== (s = e.uriResolver) && void 0 !== s ? s : h.default;
        return {
          strictSchema: null === (i = null !== (o = e.strictSchema) && void 0 !== o ? o : T) || void 0 === i || i,
          strictNumbers: null === (c = null !== (a = e.strictNumbers) && void 0 !== a ? a : T) || void 0 === c || c,
          strictTypes: null !== (u = null !== (l = e.strictTypes) && void 0 !== l ? l : T) && void 0 !== u ? u : "log",
          strictTuples: null !== (p = null !== (d = e.strictTuples) && void 0 !== d ? d : T) && void 0 !== p ? p : "log",
          strictRequired: null !== (g = null !== (m = e.strictRequired) && void 0 !== m ? m : T) && void 0 !== g && g,
          code: e.code ? {
            ...e.code,
            optimize: A,
            regExp: J
          } : {
            optimize: A,
            regExp: J
          },
          loopRequired: null !== (y = e.loopRequired) && void 0 !== y ? y : 200,
          loopEnum: null !== (w = e.loopEnum) && void 0 !== w ? w : 200,
          meta: null === (v = e.meta) || void 0 === v || v,
          messages: null === (_ = e.messages) || void 0 === _ || _,
          inlineRefs: null === (b = e.inlineRefs) || void 0 === b || b,
          schemaId: null !== (S = e.schemaId) && void 0 !== S ? S : "$id",
          addUsedSchema: null === (k = e.addUsedSchema) || void 0 === k || k,
          validateSchema: null === (I = e.validateSchema) || void 0 === I || I,
          validateFormats: null === (x = e.validateFormats) || void 0 === x || x,
          unicodeRegExp: null === (E = e.unicodeRegExp) || void 0 === E || E,
          int32range: null === (C = e.int32range) || void 0 === C || C,
          uriResolver: R
        };
      }
      class b {
        constructor(e = {}) {
          this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = new Set(), this._loading = {}, this._cache = new Map(), e = this.opts = {
            ...e,
            ..._(e)
          };
          const {
            es5: t,
            lines: r
          } = this.opts.code;
          this.scope = new l.ValueScope({
            scope: {},
            prefixes: y,
            es5: t,
            lines: r
          }), this.logger = function (e) {
            if (!1 === e) return T;
            if (void 0 === e) return console;
            if (e.log && e.warn && e.error) return e;
            throw new Error("logger must implement log, warn and error methods");
          }(e.logger);
          const n = e.validateFormats;
          e.validateFormats = !1, this.RULES = (0, a.getRules)(), S.call(this, w, e, "NOT SUPPORTED"), S.call(this, v, e, "DEPRECATED", "warn"), this._metaOpts = C.call(this), e.formats && x.call(this), this._addVocabularies(), this._addDefaultMetaSchema(), e.keywords && E.call(this, e.keywords), "object" == typeof e.meta && this.addMetaSchema(e.meta), I.call(this), e.validateFormats = n;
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
          let n = m;
          "id" === r && (n = {
            ...m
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
            await s.call(this, e.$schema);
            const r = this._addSchema(e, t);
            return r.validate || o.call(this, r);
          }
          async function s(e) {
            e && !this.getSchema(e) && (await n.call(this, {
              $ref: e
            }, !0));
          }
          async function o(e) {
            try {
              return this._compileSchemaEnv(e);
            } catch (t) {
              if (!(t instanceof i.default)) throw t;
              return a.call(this, t), await c.call(this, t.missingSchema), o.call(this, e);
            }
          }
          function a({
            missingSchema: e,
            missingRef: t
          }) {
            if (this.refs[e]) throw new Error(`AnySchema ${e} is loaded but ${t} cannot be resolved`);
          }
          async function c(e) {
            const r = await l.call(this, e);
            this.refs[e] || (await s.call(this, r.$schema)), this.refs[e] || this.addSchema(r, e, t);
          }
          async function l(e) {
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
          let s;
          if ("object" == typeof e) {
            const {
              schemaId: t
            } = this.opts;
            if (s = e[t], void 0 !== s && "string" != typeof s) throw new Error(`schema ${t} must be string`);
          }
          return t = (0, u.normalizeId)(t || s), this._checkUnique(t), this.schemas[t] = this._addSchema(e, r, t, n, !0), this;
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
          for (; "string" == typeof (t = k.call(this, e));) e = t;
          if (void 0 === t) {
            const {
                schemaId: r
              } = this.opts,
              n = new c.SchemaEnv({
                schema: {},
                schemaId: r
              });
            if (t = c.resolveSchema.call(this, n, e), !t) return;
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
                const t = k.call(this, e);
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
          if (A.call(this, r, t), !t) return (0, p.eachItem)(r, e => J.call(this, e)), this;
          B.call(this, t);
          const n = {
            ...t,
            type: (0, d.getJSONTypes)(t.type),
            schemaType: (0, d.getJSONTypes)(t.schemaType)
          };
          return (0, p.eachItem)(r, 0 === n.type.length ? e => J.call(this, e, n) : e => n.type.forEach(t => J.call(this, e, n, t))), this;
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
            let s = e;
            for (const e of t) s = s[e];
            for (const e in r) {
              const t = r[e];
              if ("object" != typeof t) continue;
              const {
                  $data: n
                } = t.definition,
                o = s[e];
              n && o && (s[e] = q(o));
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
        _addSchema(e, t, r, n = this.opts.validateSchema, s = this.opts.addUsedSchema) {
          let o;
          const {
            schemaId: i
          } = this.opts;
          if ("object" == typeof e) o = e[i];else {
            if (this.opts.jtd) throw new Error("schema must be object");
            if ("boolean" != typeof e) throw new Error("schema must be object or boolean");
          }
          let a = this._cache.get(e);
          if (void 0 !== a) return a;
          r = (0, u.normalizeId)(o || r);
          const l = u.getSchemaRefs.call(this, e, r);
          return a = new c.SchemaEnv({
            schema: e,
            schemaId: i,
            meta: t,
            baseId: r,
            localRefs: l
          }), this._cache.set(a.schema, a), s && !r.startsWith("#") && (r && this._checkUnique(r), this.refs[r] = a), n && this.validateSchema(e, !0), a;
        }
        _checkUnique(e) {
          if (this.schemas[e] || this.refs[e]) throw new Error(`schema with key or id "${e}" already exists`);
        }
        _compileSchemaEnv(e) {
          if (e.meta ? this._compileMetaSchema(e) : c.compileSchema.call(this, e), !e.validate) throw new Error("ajv implementation error");
          return e.validate;
        }
        _compileMetaSchema(e) {
          const t = this.opts;
          this.opts = this._metaOpts;
          try {
            c.compileSchema.call(this, e);
          } finally {
            this.opts = t;
          }
        }
      }
      function S(e, t, r, n = "error") {
        for (const s in e) {
          const o = s;
          o in t && this.logger[n](`${r}: option ${s}. ${e[o]}`);
        }
      }
      function k(e) {
        return e = (0, u.normalizeId)(e), this.schemas[e] || this.refs[e];
      }
      function I() {
        const e = this.opts.schemas;
        if (e) if (Array.isArray(e)) this.addSchema(e);else for (const t in e) this.addSchema(e[t], t);
      }
      function x() {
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
      b.ValidationError = o.default, b.MissingRefError = i.default, t.default = b;
      const T = {
        log() {},
        warn() {},
        error() {}
      };
      const P = /^[a-z_$][a-z0-9_$:-]*$/i;
      function A(e, t) {
        const {
          RULES: r
        } = this;
        if ((0, p.eachItem)(e, e => {
          if (r.keywords[e]) throw new Error(`Keyword ${e} is already defined`);
          if (!P.test(e)) throw new Error(`Keyword ${e} has invalid name`);
        }), t && t.$data && !("code" in t) && !("validate" in t)) throw new Error('$data keyword must have "code" or "validate" function');
      }
      function J(e, t, r) {
        var n;
        const s = null == t ? void 0 : t.post;
        if (r && s) throw new Error('keyword with "post" flag cannot have "type"');
        const {
          RULES: o
        } = this;
        let i = s ? o.post : o.rules.find(({
          type: e
        }) => e === r);
        if (i || (i = {
          type: r,
          rules: []
        }, o.rules.push(i)), o.keywords[e] = !0, !t) return;
        const a = {
          keyword: e,
          definition: {
            ...t,
            type: (0, d.getJSONTypes)(t.type),
            schemaType: (0, d.getJSONTypes)(t.schemaType)
          }
        };
        t.before ? R.call(this, i, a, t.before) : i.rules.push(a), o.all[e] = a, null === (n = t.implements) || void 0 === n || n.forEach(e => this.addKeyword(e));
      }
      function R(e, t, r) {
        const n = e.rules.findIndex(e => e.keyword === r);
        n >= 0 ? e.rules.splice(n, 0, t) : (e.rules.push(t), this.logger.warn(`rule ${r} is not defined`));
      }
      function B(e) {
        let {
          metaSchema: t
        } = e;
        void 0 !== t && (e.$data && this.opts.$data && (t = q(t)), e.validateSchema = this.compile(t, !0));
      }
      const M = {
        $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
      };
      function q(e) {
        return {
          anyOf: [e, M]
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
          s = 0;
        for (; s < t;) n++, r = e.charCodeAt(s++), r >= 55296 && r <= 56319 && s < t && (r = e.charCodeAt(s), 56320 == (64512 & r) && s++);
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
        s = r(79657),
        o = {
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
            Array.isArray(n) ? i(e, n) : (0, s.checkStrictMode)(r, '"additionalItems" is ignored when "items" is not an array of schemas');
          }
        };
      function i(e, t) {
        const {
          gen: r,
          schema: o,
          data: i,
          keyword: a,
          it: c
        } = e;
        c.items = !0;
        const l = r.const("len", n._`${i}.length`);
        if (!1 === o) e.setParams({
          len: t.length
        }), e.pass(n._`${l} <= ${t.length}`);else if ("object" == typeof o && !(0, s.alwaysValidSchema)(c, o)) {
          const o = r.var("valid", n._`${l} <= ${t.length}`);
          r.if((0, n.not)(o), () => function (o) {
            r.forRange("i", t.length, l, t => {
              e.subschema({
                keyword: a,
                dataProp: t,
                dataPropType: s.Type.Num
              }, o), c.allErrors || r.if((0, n.not)(o), () => r.break());
            });
          }(o)), e.ok(o);
        }
      }
      t.validateAdditionalItems = i, t.default = o;
    },
    99530(e, t, r) {
      "use strict";

      const n = r(68255),
        s = r(95183),
        o = r(44489),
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
            }) => s._`{additionalProperty: ${e.additionalProperty}}`
          },
          code(e) {
            const {
              gen: t,
              schema: r,
              parentSchema: a,
              data: c,
              errsCount: l,
              it: u
            } = e;
            if (!l) throw new Error("ajv implementation error");
            const {
              allErrors: d,
              opts: p
            } = u;
            if (u.props = !0, "all" !== p.removeAdditional && (0, i.alwaysValidSchema)(u, r)) return;
            const m = (0, n.allSchemaProperties)(a.properties),
              h = (0, n.allSchemaProperties)(a.patternProperties);
            function f(e) {
              t.code(s._`delete ${c}[${e}]`);
            }
            function g(n) {
              if ("all" === p.removeAdditional || p.removeAdditional && !1 === r) f(n);else {
                if (!1 === r) return e.setParams({
                  additionalProperty: n
                }), e.error(), void (d || t.break());
                if ("object" == typeof r && !(0, i.alwaysValidSchema)(u, r)) {
                  const r = t.name("valid");
                  "failing" === p.removeAdditional ? (y(n, r, !1), t.if((0, s.not)(r), () => {
                    e.reset(), f(n);
                  })) : (y(n, r), d || t.if((0, s.not)(r), () => t.break()));
                }
              }
            }
            function y(t, r, n) {
              const s = {
                keyword: "additionalProperties",
                dataProp: t,
                dataPropType: i.Type.Str
              };
              !1 === n && Object.assign(s, {
                compositeRule: !0,
                createErrors: !1,
                allErrors: !1
              }), e.subschema(s, r);
            }
            t.forIn("key", c, r => {
              m.length || h.length ? t.if(function (r) {
                let o;
                if (m.length > 8) {
                  const e = (0, i.schemaRefOrVal)(u, a.properties, "properties");
                  o = (0, n.isOwnProperty)(t, e, r);
                } else o = m.length ? (0, s.or)(...m.map(e => s._`${r} === ${e}`)) : s.nil;
                return h.length && (o = (0, s.or)(o, ...h.map(t => s._`${(0, n.usePattern)(e, t)}.test(${r})`))), (0, s.not)(o);
              }(r), () => g(r)) : g(r);
            }), e.ok(s._`${l} === ${o.default.errors}`);
          }
        };
      t.default = a;
    },
    3838(e, t, r) {
      "use strict";

      const n = r(79657),
        s = {
          keyword: "allOf",
          schemaType: "array",
          code(e) {
            const {
              gen: t,
              schema: r,
              it: s
            } = e;
            if (!Array.isArray(r)) throw new Error("ajv implementation error");
            const o = t.name("valid");
            r.forEach((t, r) => {
              if ((0, n.alwaysValidSchema)(s, t)) return;
              const i = e.subschema({
                keyword: "allOf",
                schemaProp: r
              }, o);
              e.ok(o), e.mergeEvaluated(i);
            });
          }
        };
      t.default = s;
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
        s = r(79657),
        o = {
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
              parentSchema: o,
              data: i,
              it: a
            } = e;
            let c, l;
            const {
              minContains: u,
              maxContains: d
            } = o;
            a.opts.next ? (c = void 0 === u ? 1 : u, l = d) : c = 1;
            const p = t.const("len", n._`${i}.length`);
            if (e.setParams({
              min: c,
              max: l
            }), void 0 === l && 0 === c) return void (0, s.checkStrictMode)(a, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
            if (void 0 !== l && c > l) return (0, s.checkStrictMode)(a, '"minContains" > "maxContains" is always invalid'), void e.fail();
            if ((0, s.alwaysValidSchema)(a, r)) {
              let t = n._`${p} >= ${c}`;
              return void 0 !== l && (t = n._`${t} && ${p} <= ${l}`), void e.pass(t);
            }
            a.items = !0;
            const m = t.name("valid");
            function h() {
              const e = t.name("_valid"),
                r = t.let("count", 0);
              f(e, () => t.if(e, () => function (e) {
                t.code(n._`${e}++`), void 0 === l ? t.if(n._`${e} >= ${c}`, () => t.assign(m, !0).break()) : (t.if(n._`${e} > ${l}`, () => t.assign(m, !1).break()), 1 === c ? t.assign(m, !0) : t.if(n._`${e} >= ${c}`, () => t.assign(m, !0)));
              }(r)));
            }
            function f(r, n) {
              t.forRange("i", 0, p, t => {
                e.subschema({
                  keyword: "contains",
                  dataProp: t,
                  dataPropType: s.Type.Num,
                  compositeRule: !0
                }, r), n();
              });
            }
            void 0 === l && 1 === c ? f(m, () => t.if(m, () => t.break())) : 0 === c ? (t.let(m, !0), void 0 !== l && t.if(n._`${i}.length > 0`, h)) : (t.let(m, !1), h()), e.result(m, () => e.reset());
          }
        };
      t.default = o;
    }