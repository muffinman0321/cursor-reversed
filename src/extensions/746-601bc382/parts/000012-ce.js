class ce extends T {
      _parse(e) {
        const {
            ctx: t
          } = this._processInputParams(e),
          s = this._def.options;
        if (t.common.async) return Promise.all(s.map(async e => {
          const s = {
            ...t,
            common: {
              ...t.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await e._parseAsync({
              data: t.data,
              path: t.path,
              parent: s
            }),
            ctx: s
          };
        })).then((function (e) {
          for (const t of e) if ("valid" === t.result.status) return t.result;
          for (const s of e) if ("dirty" === s.result.status) return t.common.issues.push(...s.ctx.common.issues), s.result;
          const s = e.map(e => new o(e.ctx.common.issues));
          return m(t, {
            code: d.invalid_union,
            unionErrors: s
          }), _;
        }));
        {
          let e;
          const a = [];
          for (const n of s) {
            const s = {
                ...t,
                common: {
                  ...t.common,
                  issues: []
                },
                parent: null
              },
              r = n._parseSync({
                data: t.data,
                path: t.path,
                parent: s
              });
            if ("valid" === r.status) return r;
            "dirty" !== r.status || e || (e = {
              result: r,
              ctx: s
            }), s.common.issues.length && a.push(s.common.issues);
          }
          if (e) return t.common.issues.push(...e.ctx.common.issues), e.result;
          const n = a.map(e => new o(e));
          return m(t, {
            code: d.invalid_union,
            unionErrors: n
          }), _;
        }
      }
      get options() {
        return this._def.options;
      }
    }
    ce.create = (e, t) => new ce({
      options: e,
      typeName: Ie.ZodUnion,
      ...O(t)
    });
    function le(e, t) {
      const s = i(e),
        n = i(t);
      if (e === t) return {
        valid: !0,
        data: e
      };
      if (s === r.object && n === r.object) {
        const s = a.objectKeys(t),
          n = a.objectKeys(e).filter(e => -1 !== s.indexOf(e)),
          r = {
            ...e,
            ...t
          };
        for (const s of n) {
          const a = le(e[s], t[s]);
          if (!a.valid) return {
            valid: !1
          };
          r[s] = a.data;
        }
        return {
          valid: !0,
          data: r
        };
      }
      if (s === r.array && n === r.array) {
        if (e.length !== t.length) return {
          valid: !1
        };
        const s = [];
        for (let a = 0; a < e.length; a++) {
          const n = le(e[a], t[a]);
          if (!n.valid) return {
            valid: !1
          };
          s.push(n.data);
        }
        return {
          valid: !0,
          data: s
        };
      }
      return s === r.date && n === r.date && +e == +t ? {
        valid: !0,
        data: e
      } : {
        valid: !1
      };
    }
    class he extends T {
      _parse(e) {
        const {
            status: t,
            ctx: s
          } = this._processInputParams(e),
          a = (e, a) => {
            if (v(e) || v(a)) return _;
            const n = le(e.value, a.value);
            return n.valid ? ((k(e) || k(a)) && t.dirty(), {
              status: t.value,
              value: n.data
            }) : (m(s, {
              code: d.invalid_intersection_types
            }), _);
          };
        return s.common.async ? Promise.all([this._def.left._parseAsync({
          data: s.data,
          path: s.path,
          parent: s
        }), this._def.right._parseAsync({
          data: s.data,
          path: s.path,
          parent: s
        })]).then(([e, t]) => a(e, t)) : a(this._def.left._parseSync({
          data: s.data,
          path: s.path,
          parent: s
        }), this._def.right._parseSync({
          data: s.data,
          path: s.path,
          parent: s
        }));
      }
    }
    he.create = (e, t, s) => new he({
      left: e,
      right: t,
      typeName: Ie.ZodIntersection,
      ...O(s)
    });
    class pe extends T {
      _parse(e) {
        const {
          status: t,
          ctx: s
        } = this._processInputParams(e);
        if (s.parsedType !== r.array) return m(s, {
          code: d.invalid_type,
          expected: r.array,
          received: s.parsedType
        }), _;
        if (s.data.length < this._def.items.length) return m(s, {
          code: d.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), _;
        !this._def.rest && s.data.length > this._def.items.length && (m(s, {
          code: d.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), t.dirty());
        const a = [...s.data].map((e, t) => {
          const a = this._def.items[t] || this._def.rest;
          return a ? a._parse(new w(s, e, s.path, t)) : null;
        }).filter(e => !!e);
        return s.common.async ? Promise.all(a).then(e => f.mergeArray(t, e)) : f.mergeArray(t, a);
      }
      get items() {
        return this._def.items;
      }
      rest(e) {
        return new pe({
          ...this._def,
          rest: e
        });
      }
    }
    pe.create = (e, t) => {
      if (!Array.isArray(e)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new pe({
        items: e,
        typeName: Ie.ZodTuple,
        rest: null,
        ...O(t)
      });
    };
    class me extends T {
      get keySchema() {
        return this._def.keyType;
      }
      get valueSchema() {
        return this._def.valueType;
      }
      _parse(e) {
        const {
          status: t,
          ctx: s
        } = this._processInputParams(e);
        if (s.parsedType !== r.map) return m(s, {
          code: d.invalid_type,
          expected: r.map,
          received: s.parsedType
        }), _;
        const a = this._def.keyType,
          n = this._def.valueType,
          i = [...s.data.entries()].map(([e, t], r) => ({
            key: a._parse(new w(s, e, s.path, [r, "key"])),
            value: n._parse(new w(s, t, s.path, [r, "value"]))
          }));
        if (s.common.async) {
          const e = new Map();
          return Promise.resolve().then(async () => {
            for (const s of i) {
              const a = await s.key,
                n = await s.value;
              if ("aborted" === a.status || "aborted" === n.status) return _;
              "dirty" !== a.status && "dirty" !== n.status || t.dirty(), e.set(a.value, n.value);
            }
            return {
              status: t.value,
              value: e
            };
          });
        }
        {
          const e = new Map();
          for (const s of i) {
            const a = s.key,
              n = s.value;
            if ("aborted" === a.status || "aborted" === n.status) return _;
            "dirty" !== a.status && "dirty" !== n.status || t.dirty(), e.set(a.value, n.value);
          }
          return {
            status: t.value,
            value: e
          };
        }
      }
    }
    me.create = (e, t, s) => new me({
      valueType: t,
      keyType: e,
      typeName: Ie.ZodMap,
      ...O(s)
    });
    class fe extends T {
      _parse(e) {
        const {
          status: t,
          ctx: s
        } = this._processInputParams(e);
        if (s.parsedType !== r.set) return m(s, {
          code: d.invalid_type,
          expected: r.set,
          received: s.parsedType
        }), _;
        const a = this._def;
        null !== a.minSize && s.data.size < a.minSize.value && (m(s, {
          code: d.too_small,
          minimum: a.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: a.minSize.message
        }), t.dirty()), null !== a.maxSize && s.data.size > a.maxSize.value && (m(s, {
          code: d.too_big,
          maximum: a.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: a.maxSize.message
        }), t.dirty());
        const n = this._def.valueType;
        function i(e) {
          const s = new Set();
          for (const a of e) {
            if ("aborted" === a.status) return _;
            "dirty" === a.status && t.dirty(), s.add(a.value);
          }
          return {
            status: t.value,
            value: s
          };
        }
        const o = [...s.data.values()].map((e, t) => n._parse(new w(s, e, s.path, t)));
        return s.common.async ? Promise.all(o).then(e => i(e)) : i(o);
      }
      min(e, t) {
        return new fe({
          ...this._def,
          minSize: {
            value: e,
            message: h.toString(t)
          }
        });
      }
      max(e, t) {
        return new fe({
          ...this._def,
          maxSize: {
            value: e,
            message: h.toString(t)
          }
        });
      }
      size(e, t) {
        return this.min(e, t).max(e, t);
      }
      nonempty(e) {
        return this.min(1, e);
      }
    }
    fe.create = (e, t) => new fe({
      valueType: e,
      minSize: null,
      maxSize: null,
      typeName: Ie.ZodSet,
      ...O(t)
    });
    class _e extends T {
      get schema() {
        return this._def.getter();
      }
      _parse(e) {
        const {
          ctx: t
        } = this._processInputParams(e);
        return this._def.getter()._parse({
          data: t.data,
          path: t.path,
          parent: t
        });
      }
    }
    _e.create = (e, t) => new _e({
      getter: e,
      typeName: Ie.ZodLazy,
      ...O(t)
    });
    class ye extends T {
      _parse(e) {
        if (e.data !== this._def.value) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            received: t.data,
            code: d.invalid_literal,
            expected: this._def.value
          }), _;
        }
        return {
          status: "valid",
          value: e.data
        };
      }
      get value() {
        return this._def.value;
      }
    }
    function ge(e, t) {
      return new ve({
        values: e,
        typeName: Ie.ZodEnum,
        ...O(t)
      });
    }
    ye.create = (e, t) => new ye({
      value: e,
      typeName: Ie.ZodLiteral,
      ...O(t)
    });
    class ve extends T {
      _parse(e) {
        if ("string" != typeof e.data) {
          const t = this._getOrReturnCtx(e),
            s = this._def.values;
          return m(t, {
            expected: a.joinValues(s),
            received: t.parsedType,
            code: d.invalid_type
          }), _;
        }
        if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
          const t = this._getOrReturnCtx(e),
            s = this._def.values;
          return m(t, {
            received: t.data,
            code: d.invalid_enum_value,
            options: s
          }), _;
        }
        return g(e.data);
      }
      get options() {
        return this._def.values;
      }
      get enum() {
        const e = {};
        for (const t of this._def.values) e[t] = t;
        return e;
      }
      get Values() {
        const e = {};
        for (const t of this._def.values) e[t] = t;
        return e;
      }
      get Enum() {
        const e = {};
        for (const t of this._def.values) e[t] = t;
        return e;
      }
      extract(e, t = this._def) {
        return ve.create(e, {
          ...this._def,
          ...t
        });
      }
      exclude(e, t = this._def) {
        return ve.create(this.options.filter(t => !e.includes(t)), {
          ...this._def,
          ...t
        });
      }
    }
    ve.create = ge;
    class ke extends T {
      _parse(e) {
        const t = a.getValidEnumValues(this._def.values),
          s = this._getOrReturnCtx(e);
        if (s.parsedType !== r.string && s.parsedType !== r.number) {
          const e = a.objectValues(t);
          return m(s, {
            expected: a.joinValues(e),
            received: s.parsedType,
            code: d.invalid_type
          }), _;
        }
        if (this._cache || (this._cache = new Set(a.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
          const e = a.objectValues(t);
          return m(s, {
            received: s.data,
            code: d.invalid_enum_value,
            options: e
          }), _;
        }
        return g(e.data);
      }
      get enum() {
        return this._def.values;
      }
    }
    ke.create = (e, t) => new ke({
      values: e,
      typeName: Ie.ZodNativeEnum,
      ...O(t)
    });
    class xe extends T {
      unwrap() {
        return this._def.type;
      }
      _parse(e) {
        const {
          ctx: t
        } = this._processInputParams(e);
        if (t.parsedType !== r.promise && !1 === t.common.async) return m(t, {
          code: d.invalid_type,
          expected: r.promise,
          received: t.parsedType
        }), _;
        const s = t.parsedType === r.promise ? t.data : Promise.resolve(t.data);
        return g(s.then(e => this._def.type.parseAsync(e, {
          path: t.path,
          errorMap: t.common.contextualErrorMap
        })));
      }
    }
    xe.create = (e, t) => new xe({
      type: e,
      typeName: Ie.ZodPromise,
      ...O(t)
    });
    class be extends T {
      innerType() {
        return this._def.schema;
      }
      sourceType() {
        return this._def.schema._def.typeName === Ie.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
      }
      _parse(e) {
        const {
            status: t,
            ctx: s
          } = this._processInputParams(e),
          n = this._def.effect || null,
          r = {
            addIssue: e => {
              m(s, e), e.fatal ? t.abort() : t.dirty();
            },
            get path() {
              return s.path;
            }
          };
        if (r.addIssue = r.addIssue.bind(r), "preprocess" === n.type) {
          const e = n.transform(s.data, r);
          if (s.common.async) return Promise.resolve(e).then(async e => {
            if ("aborted" === t.value) return _;
            const a = await this._def.schema._parseAsync({
              data: e,
              path: s.path,
              parent: s
            });
            return "aborted" === a.status ? _ : "dirty" === a.status || "dirty" === t.value ? y(a.value) : a;
          });
          {
            if ("aborted" === t.value) return _;
            const a = this._def.schema._parseSync({
              data: e,
              path: s.path,
              parent: s
            });
            return "aborted" === a.status ? _ : "dirty" === a.status || "dirty" === t.value ? y(a.value) : a;
          }
        }
        if ("refinement" === n.type) {
          const e = e => {
            const t = n.refinement(e, r);
            if (s.common.async) return Promise.resolve(t);
            if (t instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return e;
          };
          if (!1 === s.common.async) {
            const a = this._def.schema._parseSync({
              data: s.data,
              path: s.path,
              parent: s
            });
            return "aborted" === a.status ? _ : ("dirty" === a.status && t.dirty(), e(a.value), {
              status: t.value,
              value: a.value
            });
          }
          return this._def.schema._parseAsync({
            data: s.data,
            path: s.path,
            parent: s
          }).then(s => "aborted" === s.status ? _ : ("dirty" === s.status && t.dirty(), e(s.value).then(() => ({
            status: t.value,
            value: s.value
          }))));
        }
        if ("transform" === n.type) {
          if (!1 === s.common.async) {
            const e = this._def.schema._parseSync({
              data: s.data,
              path: s.path,
              parent: s
            });
            if (!x(e)) return _;
            const a = n.transform(e.value, r);
            if (a instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: t.value,
              value: a
            };
          }
          return this._def.schema._parseAsync({
            data: s.data,
            path: s.path,
            parent: s
          }).then(e => x(e) ? Promise.resolve(n.transform(e.value, r)).then(e => ({
            status: t.value,
            value: e
          })) : _);
        }
        a.assertNever(n);
      }
    }
    be.create = (e, t, s) => new be({
      schema: e,
      typeName: Ie.ZodEffects,
      effect: t,
      ...O(s)
    }), be.createWithPreprocess = (e, t, s) => new be({
      schema: t,
      effect: {
        type: "preprocess",
        transform: e
      },
      typeName: Ie.ZodEffects,
      ...O(s)
    });
    class we extends T {
      _parse(e) {
        return this._getType(e) === r.undefined ? g(void 0) : this._def.innerType._parse(e);
      }
      unwrap() {
        return this._def.innerType;
      }
    }
    we.create = (e, t) => new we({
      innerType: e,
      typeName: Ie.ZodOptional,
      ...O(t)
    });
    class Ze extends T {
      _parse(e) {
        return this._getType(e) === r.null ? g(null) : this._def.innerType._parse(e);
      }
      unwrap() {
        return this._def.innerType;
      }
    }
    Ze.create = (e, t) => new Ze({
      innerType: e,
      typeName: Ie.ZodNullable,
      ...O(t)
    });
    class Oe extends T {
      _parse(e) {
        const {
          ctx: t
        } = this._processInputParams(e);
        let s = t.data;
        return t.parsedType === r.undefined && (s = this._def.defaultValue()), this._def.innerType._parse({
          data: s,
          path: t.path,
          parent: t
        });
      }
      removeDefault() {
        return this._def.innerType;
      }
    }
    Oe.create = (e, t) => new Oe({
      innerType: e,
      typeName: Ie.ZodDefault,
      defaultValue: "function" == typeof t.default ? t.default : () => t.default,
      ...O(t)
    });
    class Te extends T {
      _parse(e) {
        const {
            ctx: t
          } = this._processInputParams(e),
          s = {
            ...t,
            common: {
              ...t.common,
              issues: []
            }
          },
          a = this._def.innerType._parse({
            data: s.data,
            path: s.path,
            parent: {
              ...s
            }
          });
        return b(a) ? a.then(e => ({
          status: "valid",
          value: "valid" === e.status ? e.value : this._def.catchValue({
            get error() {
              return new o(s.common.issues);
            },
            input: s.data
          })
        })) : {
          status: "valid",
          value: "valid" === a.status ? a.value : this._def.catchValue({
            get error() {
              return new o(s.common.issues);
            },
            input: s.data
          })
        };
      }
      removeCatch() {
        return this._def.innerType;
      }
    }
    Te.create = (e, t) => new Te({
      innerType: e,
      typeName: Ie.ZodCatch,
      catchValue: "function" == typeof t.catch ? t.catch : () => t.catch,
      ...O(t)
    });
    class Ce extends T {
      _parse(e) {
        if (this._getType(e) !== r.nan) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.nan,
            received: t.parsedType
          }), _;
        }
        return {
          status: "valid",
          value: e.data
        };
      }
    }
    Ce.create = e => new Ce({
      typeName: Ie.ZodNaN,
      ...O(e)
    });
    Symbol("zod_brand");
    class Ne extends T {
      _parse(e) {
        const {
            ctx: t
          } = this._processInputParams(e),
          s = t.data;
        return this._def.type._parse({
          data: s,
          path: t.path,
          parent: t
        });
      }
      unwrap() {
        return this._def.type;
      }
    }
    class Ae extends T {
      _parse(e) {
        const {
          status: t,
          ctx: s
        } = this._processInputParams(e);
        if (s.common.async) {
          return (async () => {
            const e = await this._def.in._parseAsync({
              data: s.data,
              path: s.path,
              parent: s
            });
            return "aborted" === e.status ? _ : "dirty" === e.status ? (t.dirty(), y(e.value)) : this._def.out._parseAsync({
              data: e.value,
              path: s.path,
              parent: s
            });
          })();
        }
        {
          const e = this._def.in._parseSync({
            data: s.data,
            path: s.path,
            parent: s
          });
          return "aborted" === e.status ? _ : "dirty" === e.status ? (t.dirty(), {
            status: "dirty",
            value: e.value
          }) : this._def.out._parseSync({
            data: e.value,
            path: s.path,
            parent: s
          });
        }
      }
      static create(e, t) {
        return new Ae({
          in: e,
          out: t,
          typeName: Ie.ZodPipeline
        });
      }
    }
    class Se extends T {
      _parse(e) {
        const t = this._def.innerType._parse(e),
          s = e => (x(e) && (e.value = Object.freeze(e.value)), e);
        return b(t) ? t.then(e => s(e)) : s(t);
      }
      unwrap() {
        return this._def.innerType;
      }
    }
    function je(e, t) {
      const s = "function" == typeof e ? e(t) : "string" == typeof e ? {
        message: e
      } : e;
      return "string" == typeof s ? {
        message: s
      } : s;
    }
    Se.create = (e, t) => new Se({
      innerType: e,
      typeName: Ie.ZodReadonly,
      ...O(t)
    });
    ue.lazycreate;
    var Ie;
    !function (e) {
      e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
    }(Ie || (Ie = {}));
    const Ee = (e, t = {
        message: `Input not instance of ${e.name}`
      }) => function (e, t = {}, s) {
        return e ? ae.create().superRefine((a, n) => {
          const r = e(a);
          if (r instanceof Promise) return r.then(e => {
            if (!e) {
              const e = je(t, a),
                r = e.fatal ?? s ?? !0;
              n.addIssue({
                code: "custom",
                ...e,
                fatal: r
              });
            }
          });
          if (!r) {
            const e = je(t, a),
              r = e.fatal ?? s ?? !0;
            n.addIssue({
              code: "custom",
              ...e,
              fatal: r
            });
          }
        }) : ae.create();
      }(t => t instanceof e, t),
      Re = (J.create, Y.create),
      $e = (Ce.create, G.create, X.create, Q.create, ee.create, te.create, se.create, ae.create, ne.create, re.create, ie.create, de.create, ue.create),
      Pe = (ue.strictCreate, ce.create),
      Fe = (he.create, pe.create, me.create, fe.create, _e.create, ye.create, ve.create, ke.create);
    xe.create, be.create, we.create, Ze.create, be.createWithPreprocess, Ae.create;