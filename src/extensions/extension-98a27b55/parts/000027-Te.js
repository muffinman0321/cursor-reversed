class Te extends E {
        _parse(e) {
          const {
            status: n,
            ctx: a
          } = this._processInputParams(e);
          if (a.parsedType !== s.Zp.set) return c(a, {
            code: t.eq.invalid_type,
            expected: s.Zp.set,
            received: a.parsedType
          }), u;
          const o = this._def;
          null !== o.minSize && a.data.size < o.minSize.value && (c(a, {
            code: t.eq.too_small,
            minimum: o.minSize.value,
            type: "set",
            inclusive: !0,
            exact: !1,
            message: o.minSize.message
          }), n.dirty()), null !== o.maxSize && a.data.size > o.maxSize.value && (c(a, {
            code: t.eq.too_big,
            maximum: o.maxSize.value,
            type: "set",
            inclusive: !0,
            exact: !1,
            message: o.maxSize.message
          }), n.dirty());
          const r = this._def.valueType;
          function i(e) {
            const a = new Set();
            for (const t of e) {
              if ("aborted" === t.status) return u;
              "dirty" === t.status && n.dirty(), a.add(t.value);
            }
            return {
              status: n.value,
              value: a
            };
          }
          const m = [...a.data.values()].map((e, n) => r._parse(new h(a, e, a.path, n)));
          return a.common.async ? Promise.all(m).then(e => i(e)) : i(m);
        }
        min(e, n) {
          return new Te({
            ...this._def,
            minSize: {
              value: e,
              message: m.toString(n)
            }
          });
        }
        max(e, n) {
          return new Te({
            ...this._def,
            maxSize: {
              value: e,
              message: m.toString(n)
            }
          });
        }
        size(e, n) {
          return this.min(e, n).max(e, n);
        }
        nonempty(e) {
          return this.min(1, e);
        }
      }
      Te.create = (e, n) => new Te({
        valueType: e,
        minSize: null,
        maxSize: null,
        typeName: Me.ZodSet,
        ...y(n)
      });
      class _e extends E {
        get schema() {
          return this._def.getter();
        }
        _parse(e) {
          const {
            ctx: n
          } = this._processInputParams(e);
          return this._def.getter()._parse({
            data: n.data,
            path: n.path,
            parent: n
          });
        }
      }
      _e.create = (e, n) => new _e({
        getter: e,
        typeName: Me.ZodLazy,
        ...y(n)
      });
      class ge extends E {
        _parse(e) {
          if (e.data !== this._def.value) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              received: n.data,
              code: t.eq.invalid_literal,
              expected: this._def.value
            }), u;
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
      function ke(e, n) {
        return new fe({
          values: e,
          typeName: Me.ZodEnum,
          ...y(n)
        });
      }
      ge.create = (e, n) => new ge({
        value: e,
        typeName: Me.ZodLiteral,
        ...y(n)
      });
      class fe extends E {
        _parse(e) {
          if ("string" != typeof e.data) {
            const n = this._getOrReturnCtx(e),
              a = this._def.values;
            return c(n, {
              expected: s.ZS.joinValues(a),
              received: n.parsedType,
              code: t.eq.invalid_type
            }), u;
          }
          if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
            const n = this._getOrReturnCtx(e),
              a = this._def.values;
            return c(n, {
              received: n.data,
              code: t.eq.invalid_enum_value,
              options: a
            }), u;
          }
          return T(e.data);
        }
        get options() {
          return this._def.values;
        }
        get enum() {
          const e = {};
          for (const n of this._def.values) e[n] = n;
          return e;
        }
        get Values() {
          const e = {};
          for (const n of this._def.values) e[n] = n;
          return e;
        }
        get Enum() {
          const e = {};
          for (const n of this._def.values) e[n] = n;
          return e;
        }
        extract(e, n = this._def) {
          return fe.create(e, {
            ...this._def,
            ...n
          });
        }
        exclude(e, n = this._def) {
          return fe.create(this.options.filter(n => !e.includes(n)), {
            ...this._def,
            ...n
          });
        }
      }
      fe.create = ke;
      class he extends E {
        _parse(e) {
          const n = s.ZS.getValidEnumValues(this._def.values),
            a = this._getOrReturnCtx(e);
          if (a.parsedType !== s.Zp.string && a.parsedType !== s.Zp.number) {
            const e = s.ZS.objectValues(n);
            return c(a, {
              expected: s.ZS.joinValues(e),
              received: a.parsedType,
              code: t.eq.invalid_type
            }), u;
          }
          if (this._cache || (this._cache = new Set(s.ZS.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
            const e = s.ZS.objectValues(n);
            return c(a, {
              received: a.data,
              code: t.eq.invalid_enum_value,
              options: e
            }), u;
          }
          return T(e.data);
        }
        get enum() {
          return this._def.values;
        }
      }
      he.create = (e, n) => new he({
        values: e,
        typeName: Me.ZodNativeEnum,
        ...y(n)
      });
      class ve extends E {
        unwrap() {
          return this._def.type;
        }
        _parse(e) {
          const {
            ctx: n
          } = this._processInputParams(e);
          if (n.parsedType !== s.Zp.promise && !1 === n.common.async) return c(n, {
            code: t.eq.invalid_type,
            expected: s.Zp.promise,
            received: n.parsedType
          }), u;
          const a = n.parsedType === s.Zp.promise ? n.data : Promise.resolve(n.data);
          return T(a.then(e => this._def.type.parseAsync(e, {
            path: n.path,
            errorMap: n.common.contextualErrorMap
          })));
        }
      }
      ve.create = (e, n) => new ve({
        type: e,
        typeName: Me.ZodPromise,
        ...y(n)
      });
      class ye extends E {
        innerType() {
          return this._def.schema;
        }
        sourceType() {
          return this._def.schema._def.typeName === Me.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
        }
        _parse(e) {
          const {
              status: n,
              ctx: a
            } = this._processInputParams(e),
            t = this._def.effect || null,
            o = {
              addIssue: e => {
                c(a, e), e.fatal ? n.abort() : n.dirty();
              },
              get path() {
                return a.path;
              }
            };
          if (o.addIssue = o.addIssue.bind(o), "preprocess" === t.type) {
            const e = t.transform(a.data, o);
            if (a.common.async) return Promise.resolve(e).then(async e => {
              if ("aborted" === n.value) return u;
              const t = await this._def.schema._parseAsync({
                data: e,
                path: a.path,
                parent: a
              });
              return "aborted" === t.status ? u : "dirty" === t.status || "dirty" === n.value ? p(t.value) : t;
            });
            {
              if ("aborted" === n.value) return u;
              const t = this._def.schema._parseSync({
                data: e,
                path: a.path,
                parent: a
              });
              return "aborted" === t.status ? u : "dirty" === t.status || "dirty" === n.value ? p(t.value) : t;
            }
          }
          if ("refinement" === t.type) {
            const e = e => {
              const n = t.refinement(e, o);
              if (a.common.async) return Promise.resolve(n);
              if (n instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
              return e;
            };
            if (!1 === a.common.async) {
              const t = this._def.schema._parseSync({
                data: a.data,
                path: a.path,
                parent: a
              });
              return "aborted" === t.status ? u : ("dirty" === t.status && n.dirty(), e(t.value), {
                status: n.value,
                value: t.value
              });
            }
            return this._def.schema._parseAsync({
              data: a.data,
              path: a.path,
              parent: a
            }).then(a => "aborted" === a.status ? u : ("dirty" === a.status && n.dirty(), e(a.value).then(() => ({
              status: n.value,
              value: a.value
            }))));
          }
          if ("transform" === t.type) {
            if (!1 === a.common.async) {
              const e = this._def.schema._parseSync({
                data: a.data,
                path: a.path,
                parent: a
              });
              if (!k(e)) return u;
              const s = t.transform(e.value, o);
              if (s instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
              return {
                status: n.value,
                value: s
              };
            }
            return this._def.schema._parseAsync({
              data: a.data,
              path: a.path,
              parent: a
            }).then(e => k(e) ? Promise.resolve(t.transform(e.value, o)).then(e => ({
              status: n.value,
              value: e
            })) : u);
          }
          s.ZS.assertNever(t);
        }
      }
      ye.create = (e, n, a) => new ye({
        schema: e,
        typeName: Me.ZodEffects,
        effect: n,
        ...y(a)
      }), ye.createWithPreprocess = (e, n, a) => new ye({
        schema: n,
        effect: {
          type: "preprocess",
          transform: e
        },
        typeName: Me.ZodEffects,
        ...y(a)
      });
      class Ee extends E {
        _parse(e) {
          return this._getType(e) === s.Zp.undefined ? T(void 0) : this._def.innerType._parse(e);
        }
        unwrap() {
          return this._def.innerType;
        }
      }
      Ee.create = (e, n) => new Ee({
        innerType: e,
        typeName: Me.ZodOptional,
        ...y(n)
      });
      class Se extends E {
        _parse(e) {
          return this._getType(e) === s.Zp.null ? T(null) : this._def.innerType._parse(e);
        }
        unwrap() {
          return this._def.innerType;
        }
      }
      Se.create = (e, n) => new Se({
        innerType: e,
        typeName: Me.ZodNullable,
        ...y(n)
      });
      class Ne extends E {
        _parse(e) {
          const {
            ctx: n
          } = this._processInputParams(e);
          let a = n.data;
          return n.parsedType === s.Zp.undefined && (a = this._def.defaultValue()), this._def.innerType._parse({
            data: a,
            path: n.path,
            parent: n
          });
        }
        removeDefault() {
          return this._def.innerType;
        }
      }
      Ne.create = (e, n) => new Ne({
        innerType: e,
        typeName: Me.ZodDefault,
        defaultValue: "function" == typeof n.default ? n.default : () => n.default,
        ...y(n)
      });
      class Ie extends E {
        _parse(e) {
          const {
              ctx: n
            } = this._processInputParams(e),
            a = {
              ...n,
              common: {
                ...n.common,
                issues: []
              }
            },
            s = this._def.innerType._parse({
              data: a.data,
              path: a.path,
              parent: {
                ...a
              }
            });
          return f(s) ? s.then(e => ({
            status: "valid",
            value: "valid" === e.status ? e.value : this._def.catchValue({
              get error() {
                return new t.G(a.common.issues);
              },
              input: a.data
            })
          })) : {
            status: "valid",
            value: "valid" === s.status ? s.value : this._def.catchValue({
              get error() {
                return new t.G(a.common.issues);
              },
              input: a.data
            })
          };
        }
        removeCatch() {
          return this._def.innerType;
        }
      }
      Ie.create = (e, n) => new Ie({
        innerType: e,
        typeName: Me.ZodCatch,
        catchValue: "function" == typeof n.catch ? n.catch : () => n.catch,
        ...y(n)
      });
      class Re extends E {
        _parse(e) {
          if (this._getType(e) !== s.Zp.nan) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.nan,
              received: n.parsedType
            }), u;
          }
          return {
            status: "valid",
            value: e.data
          };
        }
      }
      Re.create = e => new Re({
        typeName: Me.ZodNaN,
        ...y(e)
      });
      Symbol("zod_brand");
      class we extends E {
        _parse(e) {
          const {
              ctx: n
            } = this._processInputParams(e),
            a = n.data;
          return this._def.type._parse({
            data: a,
            path: n.path,
            parent: n
          });
        }
        unwrap() {
          return this._def.type;
        }
      }
      class be extends E {
        _parse(e) {
          const {
            status: n,
            ctx: a
          } = this._processInputParams(e);
          if (a.common.async) {
            return (async () => {
              const e = await this._def.in._parseAsync({
                data: a.data,
                path: a.path,
                parent: a
              });
              return "aborted" === e.status ? u : "dirty" === e.status ? (n.dirty(), p(e.value)) : this._def.out._parseAsync({
                data: e.value,
                path: a.path,
                parent: a
              });
            })();
          }
          {
            const e = this._def.in._parseSync({
              data: a.data,
              path: a.path,
              parent: a
            });
            return "aborted" === e.status ? u : "dirty" === e.status ? (n.dirty(), {
              status: "dirty",
              value: e.value
            }) : this._def.out._parseSync({
              data: e.value,
              path: a.path,
              parent: a
            });
          }
        }
        static create(e, n) {
          return new be({
            in: e,
            out: n,
            typeName: Me.ZodPipeline
          });
        }
      }
      class Ce extends E {
        _parse(e) {
          const n = this._def.innerType._parse(e),
            a = e => (k(e) && (e.value = Object.freeze(e.value)), e);
          return f(n) ? n.then(e => a(e)) : a(n);
        }
        unwrap() {
          return this._def.innerType;
        }
      }
      function Oe(e, n) {
        const a = "function" == typeof e ? e(n) : "string" == typeof e ? {
          message: e
        } : e;
        return "string" == typeof a ? {
          message: a
        } : a;
      }
      Ce.create = (e, n) => new Ce({
        innerType: e,
        typeName: Me.ZodReadonly,
        ...y(n)
      });
      oe.lazycreate;
      var Me;
      !function (e) {
        e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
      }(Me || (Me = {}));
      const Pe = (e, n = {
          message: `Input not instance of ${e.name}`
        }) => function (e, n = {}, a) {
          return e ? Q.create().superRefine((t, s) => {
            const o = e(t);
            if (o instanceof Promise) return o.then(e => {
              if (!e) {
                const e = Oe(n, t),
                  o = e.fatal ?? a ?? !0;
                s.addIssue({
                  code: "custom",
                  ...e,
                  fatal: o
                });
              }
            });
            if (!o) {
              const e = Oe(n, t),
                o = e.fatal ?? a ?? !0;
              s.addIssue({
                code: "custom",
                ...e,
                fatal: o
              });
            }
          }) : Q.create();
        }(n => n instanceof e, n),
        Ae = Y.create,
        De = J.create,
        xe = (Re.create, K.create, W.create),
        Ue = (H.create, z.create, Z.create, X.create),
        Fe = (Q.create, ee.create),
        Le = ne.create,
        Be = (ae.create, te.create),
        Ge = oe.create,
        qe = oe.strictCreate,
        je = re.create,
        $e = me.create,
        Ye = (ce.create, de.create),
        Ve = ue.create,
        Je = (pe.create, Te.create, _e.create),
        Ke = ge.create,
        We = fe.create,
        He = he.create;
      ve.create, ye.create, Ee.create, Se.create, ye.createWithPreprocess, be.create;