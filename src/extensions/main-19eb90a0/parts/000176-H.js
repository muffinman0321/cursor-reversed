class H extends S {
        constructor() {
          super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
        }
        _parse(e) {
          this._def.coerce && (e.data = Number(e.data));
          if (this._getType(e) !== s.Zp.number) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.number,
              received: t.parsedType
            }), p;
          }
          let t;
          const r = new d();
          for (const o of this._def.checks) if ("int" === o.kind) s.ZS.isInteger(e.data) || (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.invalid_type,
            expected: "integer",
            received: "float",
            message: o.message
          }), r.dirty());else if ("min" === o.kind) {
            (o.inclusive ? e.data < o.value : e.data <= o.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_small,
              minimum: o.value,
              type: "number",
              inclusive: o.inclusive,
              exact: !1,
              message: o.message
            }), r.dirty());
          } else if ("max" === o.kind) {
            (o.inclusive ? e.data > o.value : e.data >= o.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_big,
              maximum: o.value,
              type: "number",
              inclusive: o.inclusive,
              exact: !1,
              message: o.message
            }), r.dirty());
          } else "multipleOf" === o.kind ? 0 !== z(e.data, o.value) && (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.not_multiple_of,
            multipleOf: o.value,
            message: o.message
          }), r.dirty()) : "finite" === o.kind ? Number.isFinite(e.data) || (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.not_finite,
            message: o.message
          }), r.dirty()) : s.ZS.assertNever(o);
          return {
            status: r.value,
            value: e.data
          };
        }
        gte(e, t) {
          return this.setLimit("min", e, !0, c.toString(t));
        }
        gt(e, t) {
          return this.setLimit("min", e, !1, c.toString(t));
        }
        lte(e, t) {
          return this.setLimit("max", e, !0, c.toString(t));
        }
        lt(e, t) {
          return this.setLimit("max", e, !1, c.toString(t));
        }
        setLimit(e, t, r, n) {
          return new H({
            ...this._def,
            checks: [...this._def.checks, {
              kind: e,
              value: t,
              inclusive: r,
              message: c.toString(n)
            }]
          });
        }
        _addCheck(e) {
          return new H({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        int(e) {
          return this._addCheck({
            kind: "int",
            message: c.toString(e)
          });
        }
        positive(e) {
          return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !1,
            message: c.toString(e)
          });
        }
        negative(e) {
          return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !1,
            message: c.toString(e)
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !0,
            message: c.toString(e)
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !0,
            message: c.toString(e)
          });
        }
        multipleOf(e, t) {
          return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: c.toString(t)
          });
        }
        finite(e) {
          return this._addCheck({
            kind: "finite",
            message: c.toString(e)
          });
        }
        safe(e) {
          return this._addCheck({
            kind: "min",
            inclusive: !0,
            value: Number.MIN_SAFE_INTEGER,
            message: c.toString(e)
          })._addCheck({
            kind: "max",
            inclusive: !0,
            value: Number.MAX_SAFE_INTEGER,
            message: c.toString(e)
          });
        }
        get minValue() {
          let e = null;
          for (const t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
          return e;
        }
        get maxValue() {
          let e = null;
          for (const t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
          return e;
        }
        get isInt() {
          return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && s.ZS.isInteger(e.value));
        }
        get isFinite() {
          let e = null,
            t = null;
          for (const r of this._def.checks) {
            if ("finite" === r.kind || "int" === r.kind || "multipleOf" === r.kind) return !0;
            "min" === r.kind ? (null === t || r.value > t) && (t = r.value) : "max" === r.kind && (null === e || r.value < e) && (e = r.value);
          }
          return Number.isFinite(t) && Number.isFinite(e);
        }
      }
      H.create = e => new H({
        checks: [],
        typeName: Re.ZodNumber,
        coerce: e?.coerce || !1,
        ...b(e)
      });
      class W extends S {
        constructor() {
          super(...arguments), this.min = this.gte, this.max = this.lte;
        }
        _parse(e) {
          if (this._def.coerce) try {
            e.data = BigInt(e.data);
          } catch {
            return this._getInvalidInput(e);
          }
          if (this._getType(e) !== s.Zp.bigint) return this._getInvalidInput(e);
          let t;
          const r = new d();
          for (const o of this._def.checks) if ("min" === o.kind) {
            (o.inclusive ? e.data < o.value : e.data <= o.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_small,
              type: "bigint",
              minimum: o.value,
              inclusive: o.inclusive,
              message: o.message
            }), r.dirty());
          } else if ("max" === o.kind) {
            (o.inclusive ? e.data > o.value : e.data >= o.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_big,
              type: "bigint",
              maximum: o.value,
              inclusive: o.inclusive,
              message: o.message
            }), r.dirty());
          } else "multipleOf" === o.kind ? e.data % o.value !== BigInt(0) && (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.not_multiple_of,
            multipleOf: o.value,
            message: o.message
          }), r.dirty()) : s.ZS.assertNever(o);
          return {
            status: r.value,
            value: e.data
          };
        }
        _getInvalidInput(e) {
          const t = this._getOrReturnCtx(e);
          return u(t, {
            code: n.eq.invalid_type,
            expected: s.Zp.bigint,
            received: t.parsedType
          }), p;
        }
        gte(e, t) {
          return this.setLimit("min", e, !0, c.toString(t));
        }
        gt(e, t) {
          return this.setLimit("min", e, !1, c.toString(t));
        }
        lte(e, t) {
          return this.setLimit("max", e, !0, c.toString(t));
        }
        lt(e, t) {
          return this.setLimit("max", e, !1, c.toString(t));
        }
        setLimit(e, t, r, n) {
          return new W({
            ...this._def,
            checks: [...this._def.checks, {
              kind: e,
              value: t,
              inclusive: r,
              message: c.toString(n)
            }]
          });
        }
        _addCheck(e) {
          return new W({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        positive(e) {
          return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !1,
            message: c.toString(e)
          });
        }
        negative(e) {
          return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !1,
            message: c.toString(e)
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !0,
            message: c.toString(e)
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !0,
            message: c.toString(e)
          });
        }
        multipleOf(e, t) {
          return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: c.toString(t)
          });
        }
        get minValue() {
          let e = null;
          for (const t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
          return e;
        }
        get maxValue() {
          let e = null;
          for (const t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
          return e;
        }
      }
      W.create = e => new W({
        checks: [],
        typeName: Re.ZodBigInt,
        coerce: e?.coerce ?? !1,
        ...b(e)
      });
      class K extends S {
        _parse(e) {
          this._def.coerce && (e.data = Boolean(e.data));
          if (this._getType(e) !== s.Zp.boolean) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.boolean,
              received: t.parsedType
            }), p;
          }
          return h(e.data);
        }
      }
      K.create = e => new K({
        typeName: Re.ZodBoolean,
        coerce: e?.coerce || !1,
        ...b(e)
      });
      class V extends S {
        _parse(e) {
          this._def.coerce && (e.data = new Date(e.data));
          if (this._getType(e) !== s.Zp.date) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.date,
              received: t.parsedType
            }), p;
          }
          if (Number.isNaN(e.data.getTime())) {
            return u(this._getOrReturnCtx(e), {
              code: n.eq.invalid_date
            }), p;
          }
          const t = new d();
          let r;
          for (const o of this._def.checks) "min" === o.kind ? e.data.getTime() < o.value && (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.too_small,
            message: o.message,
            inclusive: !0,
            exact: !1,
            minimum: o.value,
            type: "date"
          }), t.dirty()) : "max" === o.kind ? e.data.getTime() > o.value && (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.too_big,
            message: o.message,
            inclusive: !0,
            exact: !1,
            maximum: o.value,
            type: "date"
          }), t.dirty()) : s.ZS.assertNever(o);
          return {
            status: t.value,
            value: new Date(e.data.getTime())
          };
        }
        _addCheck(e) {
          return new V({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        min(e, t) {
          return this._addCheck({
            kind: "min",
            value: e.getTime(),
            message: c.toString(t)
          });
        }
        max(e, t) {
          return this._addCheck({
            kind: "max",
            value: e.getTime(),
            message: c.toString(t)
          });
        }
        get minDate() {
          let e = null;
          for (const t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
          return null != e ? new Date(e) : null;
        }
        get maxDate() {
          let e = null;
          for (const t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
          return null != e ? new Date(e) : null;
        }
      }
      V.create = e => new V({
        checks: [],
        coerce: e?.coerce || !1,
        typeName: Re.ZodDate,
        ...b(e)
      });
      class Y extends S {
        _parse(e) {
          if (this._getType(e) !== s.Zp.symbol) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.symbol,
              received: t.parsedType
            }), p;
          }
          return h(e.data);
        }
      }
      Y.create = e => new Y({
        typeName: Re.ZodSymbol,
        ...b(e)
      });
      class Z extends S {
        _parse(e) {
          if (this._getType(e) !== s.Zp.undefined) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.undefined,
              received: t.parsedType
            }), p;
          }
          return h(e.data);
        }
      }
      Z.create = e => new Z({
        typeName: Re.ZodUndefined,
        ...b(e)
      });
      class Q extends S {
        _parse(e) {
          if (this._getType(e) !== s.Zp.null) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.null,
              received: t.parsedType
            }), p;
          }
          return h(e.data);
        }
      }
      Q.create = e => new Q({
        typeName: Re.ZodNull,
        ...b(e)
      });
      class X extends S {
        constructor() {
          super(...arguments), this._any = !0;
        }
        _parse(e) {
          return h(e.data);
        }
      }
      X.create = e => new X({
        typeName: Re.ZodAny,
        ...b(e)
      });
      class ee extends S {
        constructor() {
          super(...arguments), this._unknown = !0;
        }
        _parse(e) {
          return h(e.data);
        }
      }
      ee.create = e => new ee({
        typeName: Re.ZodUnknown,
        ...b(e)
      });
      class te extends S {
        _parse(e) {
          const t = this._getOrReturnCtx(e);
          return u(t, {
            code: n.eq.invalid_type,
            expected: s.Zp.never,
            received: t.parsedType
          }), p;
        }
      }
      te.create = e => new te({
        typeName: Re.ZodNever,
        ...b(e)
      });
      class re extends S {
        _parse(e) {
          if (this._getType(e) !== s.Zp.undefined) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.void,
              received: t.parsedType
            }), p;
          }
          return h(e.data);
        }
      }
      re.create = e => new re({
        typeName: Re.ZodVoid,
        ...b(e)
      });
      class ne extends S {
        _parse(e) {
          const {
              ctx: t,
              status: r
            } = this._processInputParams(e),
            o = this._def;
          if (t.parsedType !== s.Zp.array) return u(t, {
            code: n.eq.invalid_type,
            expected: s.Zp.array,
            received: t.parsedType
          }), p;
          if (null !== o.exactLength) {
            const e = t.data.length > o.exactLength.value,
              s = t.data.length < o.exactLength.value;
            (e || s) && (u(t, {
              code: e ? n.eq.too_big : n.eq.too_small,
              minimum: s ? o.exactLength.value : void 0,
              maximum: e ? o.exactLength.value : void 0,
              type: "array",
              inclusive: !0,
              exact: !0,
              message: o.exactLength.message
            }), r.dirty());
          }
          if (null !== o.minLength && t.data.length < o.minLength.value && (u(t, {
            code: n.eq.too_small,
            minimum: o.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: o.minLength.message
          }), r.dirty()), null !== o.maxLength && t.data.length > o.maxLength.value && (u(t, {
            code: n.eq.too_big,
            maximum: o.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: o.maxLength.message
          }), r.dirty()), t.common.async) return Promise.all([...t.data].map((e, r) => o.type._parseAsync(new v(t, e, t.path, r)))).then(e => d.mergeArray(r, e));
          const i = [...t.data].map((e, r) => o.type._parseSync(new v(t, e, t.path, r)));
          return d.mergeArray(r, i);
        }
        get element() {
          return this._def.type;
        }
        min(e, t) {
          return new ne({
            ...this._def,
            minLength: {
              value: e,
              message: c.toString(t)
            }
          });
        }
        max(e, t) {
          return new ne({
            ...this._def,
            maxLength: {
              value: e,
              message: c.toString(t)
            }
          });
        }
        length(e, t) {
          return new ne({
            ...this._def,
            exactLength: {
              value: e,
              message: c.toString(t)
            }
          });
        }
        nonempty(e) {
          return this.min(1, e);
        }
      }
      function se(e) {
        if (e instanceof oe) {
          const t = {};
          for (const r in e.shape) {
            const n = e.shape[r];
            t[r] = Se.create(se(n));
          }
          return new oe({
            ...e._def,
            shape: () => t
          });
        }
        return e instanceof ne ? new ne({
          ...e._def,
          type: se(e.element)
        }) : e instanceof Se ? Se.create(se(e.unwrap())) : e instanceof ke ? ke.create(se(e.unwrap())) : e instanceof de ? de.create(e.items.map(e => se(e))) : e;
      }
      ne.create = (e, t) => new ne({
        type: e,
        minLength: null,
        maxLength: null,
        exactLength: null,
        typeName: Re.ZodArray,
        ...b(t)
      });
      class oe extends S {
        constructor() {
          super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
        }
        _getCached() {
          if (null !== this._cached) return this._cached;
          const e = this._def.shape(),
            t = s.ZS.objectKeys(e);
          return this._cached = {
            shape: e,
            keys: t
          }, this._cached;
        }
        _parse(e) {
          if (this._getType(e) !== s.Zp.object) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.object,
              received: t.parsedType
            }), p;
          }
          const {
              status: t,
              ctx: r
            } = this._processInputParams(e),
            {
              shape: o,
              keys: i
            } = this._getCached(),
            a = [];
          if (!(this._def.catchall instanceof te && "strip" === this._def.unknownKeys)) for (const e in r.data) i.includes(e) || a.push(e);
          const c = [];
          for (const e of i) {
            const t = o[e],
              n = r.data[e];
            c.push({
              key: {
                status: "valid",
                value: e
              },
              value: t._parse(new v(r, n, r.path, e)),
              alwaysSet: e in r.data
            });
          }
          if (this._def.catchall instanceof te) {
            const e = this._def.unknownKeys;
            if ("passthrough" === e) for (const e of a) c.push({
              key: {
                status: "valid",
                value: e
              },
              value: {
                status: "valid",
                value: r.data[e]
              }
            });else if ("strict" === e) a.length > 0 && (u(r, {
              code: n.eq.unrecognized_keys,
              keys: a
            }), t.dirty());else if ("strip" !== e) throw new Error("Internal ZodObject error: invalid unknownKeys value.");
          } else {
            const e = this._def.catchall;
            for (const t of a) {
              const n = r.data[t];
              c.push({
                key: {
                  status: "valid",
                  value: t
                },
                value: e._parse(new v(r, n, r.path, t)),
                alwaysSet: t in r.data
              });
            }
          }
          return r.common.async ? Promise.resolve().then(async () => {
            const e = [];
            for (const t of c) {
              const r = await t.key,
                n = await t.value;
              e.push({
                key: r,
                value: n,
                alwaysSet: t.alwaysSet
              });
            }
            return e;
          }).then(e => d.mergeObjectSync(t, e)) : d.mergeObjectSync(t, c);
        }
        get shape() {
          return this._def.shape();
        }
        strict(e) {
          return c.errToObj, new oe({
            ...this._def,
            unknownKeys: "strict",
            ...(void 0 !== e ? {
              errorMap: (t, r) => {
                const n = this._def.errorMap?.(t, r).message ?? r.defaultError;
                return "unrecognized_keys" === t.code ? {
                  message: c.errToObj(e).message ?? n
                } : {
                  message: n
                };
              }
            } : {})
          });
        }
        strip() {
          return new oe({
            ...this._def,
            unknownKeys: "strip"
          });
        }
        passthrough() {
          return new oe({
            ...this._def,
            unknownKeys: "passthrough"
          });
        }
        extend(e) {
          return new oe({
            ...this._def,
            shape: () => ({
              ...this._def.shape(),
              ...e
            })
          });
        }
        merge(e) {
          return new oe({
            unknownKeys: e._def.unknownKeys,
            catchall: e._def.catchall,
            shape: () => ({
              ...this._def.shape(),
              ...e._def.shape()
            }),
            typeName: Re.ZodObject
          });
        }
        setKey(e, t) {
          return this.augment({
            [e]: t
          });
        }
        catchall(e) {
          return new oe({
            ...this._def,
            catchall: e
          });
        }
        pick(e) {
          const t = {};
          for (const r of s.ZS.objectKeys(e)) e[r] && this.shape[r] && (t[r] = this.shape[r]);
          return new oe({
            ...this._def,
            shape: () => t
          });
        }
        omit(e) {
          const t = {};
          for (const r of s.ZS.objectKeys(this.shape)) e[r] || (t[r] = this.shape[r]);
          return new oe({
            ...this._def,
            shape: () => t
          });
        }
        deepPartial() {
          return se(this);
        }
        partial(e) {
          const t = {};
          for (const r of s.ZS.objectKeys(this.shape)) {
            const n = this.shape[r];
            e && !e[r] ? t[r] = n : t[r] = n.optional();
          }
          return new oe({
            ...this._def,
            shape: () => t
          });
        }
        required(e) {
          const t = {};
          for (const r of s.ZS.objectKeys(this.shape)) if (e && !e[r]) t[r] = this.shape[r];else {
            let e = this.shape[r];
            for (; e instanceof Se;) e = e._def.innerType;
            t[r] = e;
          }
          return new oe({
            ...this._def,
            shape: () => t
          });
        }
        keyof() {
          return ye(s.ZS.objectKeys(this.shape));
        }
      }
      oe.create = (e, t) => new oe({
        shape: () => e,
        unknownKeys: "strip",
        catchall: te.create(),
        typeName: Re.ZodObject,
        ...b(t)
      }), oe.strictCreate = (e, t) => new oe({
        shape: () => e,
        unknownKeys: "strict",
        catchall: te.create(),
        typeName: Re.ZodObject,
        ...b(t)
      }), oe.lazycreate = (e, t) => new oe({
        shape: e,
        unknownKeys: "strip",
        catchall: te.create(),
        typeName: Re.ZodObject,
        ...b(t)
      });
      class ie extends S {
        _parse(e) {
          const {
              ctx: t
            } = this._processInputParams(e),
            r = this._def.options;
          if (t.common.async) return Promise.all(r.map(async e => {
            const r = {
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
                parent: r
              }),
              ctx: r
            };
          })).then((function (e) {
            for (const t of e) if ("valid" === t.result.status) return t.result;
            for (const r of e) if ("dirty" === r.result.status) return t.common.issues.push(...r.ctx.common.issues), r.result;
            const r = e.map(e => new n.G(e.ctx.common.issues));
            return u(t, {
              code: n.eq.invalid_union,
              unionErrors: r
            }), p;
          }));
          {
            let e;
            const s = [];
            for (const n of r) {
              const r = {
                  ...t,
                  common: {
                    ...t.common,
                    issues: []
                  },
                  parent: null
                },
                o = n._parseSync({
                  data: t.data,
                  path: t.path,
                  parent: r
                });
              if ("valid" === o.status) return o;
              "dirty" !== o.status || e || (e = {
                result: o,
                ctx: r
              }), r.common.issues.length && s.push(r.common.issues);
            }
            if (e) return t.common.issues.push(...e.ctx.common.issues), e.result;
            const o = s.map(e => new n.G(e));
            return u(t, {
              code: n.eq.invalid_union,
              unionErrors: o
            }), p;
          }
        }
        get options() {
          return this._def.options;
        }
      }
      ie.create = (e, t) => new ie({
        options: e,
        typeName: Re.ZodUnion,
        ...b(t)
      });
      const ae = e => e instanceof fe ? ae(e.schema) : e instanceof be ? ae(e.innerType()) : e instanceof ge ? [e.value] : e instanceof we ? e.options : e instanceof ve ? s.ZS.objectValues(e.enum) : e instanceof Ie ? ae(e._def.innerType) : e instanceof Z ? [void 0] : e instanceof Q ? [null] : e instanceof Se ? [void 0, ...ae(e.unwrap())] : e instanceof ke ? [null, ...ae(e.unwrap())] : e instanceof Ce || e instanceof Pe ? ae(e.unwrap()) : e instanceof xe ? ae(e._def.innerType) : [];
      class ce extends S {
        _parse(e) {
          const {
            ctx: t
          } = this._processInputParams(e);
          if (t.parsedType !== s.Zp.object) return u(t, {
            code: n.eq.invalid_type,
            expected: s.Zp.object,
            received: t.parsedType
          }), p;
          const r = this.discriminator,
            o = t.data[r],
            i = this.optionsMap.get(o);
          return i ? t.common.async ? i._parseAsync({
            data: t.data,
            path: t.path,
            parent: t
          }) : i._parseSync({
            data: t.data,
            path: t.path,
            parent: t
          }) : (u(t, {
            code: n.eq.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [r]
          }), p);
        }
        get discriminator() {
          return this._def.discriminator;
        }
        get options() {
          return this._def.options;
        }
        get optionsMap() {
          return this._def.optionsMap;
        }
        static create(e, t, r) {
          const n = new Map();
          for (const r of t) {
            const t = ae(r.shape[e]);
            if (!t.length) throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
            for (const s of t) {
              if (n.has(s)) throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(s)}`);
              n.set(s, r);
            }
          }
          return new ce({
            typeName: Re.ZodDiscriminatedUnion,
            discriminator: e,
            options: t,
            optionsMap: n,
            ...b(r)
          });
        }
      }
      function le(e, t) {
        const r = (0, s.CR)(e),
          n = (0, s.CR)(t);
        if (e === t) return {
          valid: !0,
          data: e
        };
        if (r === s.Zp.object && n === s.Zp.object) {
          const r = s.ZS.objectKeys(t),
            n = s.ZS.objectKeys(e).filter(e => -1 !== r.indexOf(e)),
            o = {
              ...e,
              ...t
            };
          for (const r of n) {
            const n = le(e[r], t[r]);
            if (!n.valid) return {
              valid: !1
            };
            o[r] = n.data;
          }
          return {
            valid: !0,
            data: o
          };
        }
        if (r === s.Zp.array && n === s.Zp.array) {
          if (e.length !== t.length) return {
            valid: !1
          };
          const r = [];
          for (let n = 0; n < e.length; n++) {
            const s = le(e[n], t[n]);
            if (!s.valid) return {
              valid: !1
            };
            r.push(s.data);
          }
          return {
            valid: !0,
            data: r
          };
        }
        return r === s.Zp.date && n === s.Zp.date && +e == +t ? {
          valid: !0,
          data: e
        } : {
          valid: !1
        };
      }
      class ue extends S {
        _parse(e) {
          const {
              status: t,
              ctx: r
            } = this._processInputParams(e),
            s = (e, s) => {
              if (f(e) || f(s)) return p;
              const o = le(e.value, s.value);
              return o.valid ? ((g(e) || g(s)) && t.dirty(), {
                status: t.value,
                value: o.data
              }) : (u(r, {
                code: n.eq.invalid_intersection_types
              }), p);
            };
          return r.common.async ? Promise.all([this._def.left._parseAsync({
            data: r.data,
            path: r.path,
            parent: r
          }), this._def.right._parseAsync({
            data: r.data,
            path: r.path,
            parent: r
          })]).then(([e, t]) => s(e, t)) : s(this._def.left._parseSync({
            data: r.data,
            path: r.path,
            parent: r
          }), this._def.right._parseSync({
            data: r.data,
            path: r.path,
            parent: r
          }));
        }
      }
      ue.create = (e, t, r) => new ue({
        left: e,
        right: t,
        typeName: Re.ZodIntersection,
        ...b(r)
      });
      class de extends S {
        _parse(e) {
          const {
            status: t,
            ctx: r
          } = this._processInputParams(e);
          if (r.parsedType !== s.Zp.array) return u(r, {
            code: n.eq.invalid_type,
            expected: s.Zp.array,
            received: r.parsedType
          }), p;
          if (r.data.length < this._def.items.length) return u(r, {
            code: n.eq.too_small,
            minimum: this._def.items.length,
            inclusive: !0,
            exact: !1,
            type: "array"
          }), p;
          !this._def.rest && r.data.length > this._def.items.length && (u(r, {
            code: n.eq.too_big,
            maximum: this._def.items.length,
            inclusive: !0,
            exact: !1,
            type: "array"
          }), t.dirty());
          const o = [...r.data].map((e, t) => {
            const n = this._def.items[t] || this._def.rest;
            return n ? n._parse(new v(r, e, r.path, t)) : null;
          }).filter(e => !!e);
          return r.common.async ? Promise.all(o).then(e => d.mergeArray(t, e)) : d.mergeArray(t, o);
        }
        get items() {
          return this._def.items;
        }
        rest(e) {
          return new de({
            ...this._def,
            rest: e
          });
        }
      }
      de.create = (e, t) => {
        if (!Array.isArray(e)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
        return new de({
          items: e,
          typeName: Re.ZodTuple,
          rest: null,
          ...b(t)
        });
      };
      class pe extends S {
        get keySchema() {
          return this._def.keyType;
        }
        get valueSchema() {
          return this._def.valueType;
        }
        _parse(e) {
          const {
            status: t,
            ctx: r
          } = this._processInputParams(e);
          if (r.parsedType !== s.Zp.object) return u(r, {
            code: n.eq.invalid_type,
            expected: s.Zp.object,
            received: r.parsedType
          }), p;
          const o = [],
            i = this._def.keyType,
            a = this._def.valueType;
          for (const e in r.data) o.push({
            key: i._parse(new v(r, e, r.path, e)),
            value: a._parse(new v(r, r.data[e], r.path, e)),
            alwaysSet: e in r.data
          });
          return r.common.async ? d.mergeObjectAsync(t, o) : d.mergeObjectSync(t, o);
        }
        get element() {
          return this._def.valueType;
        }
        static create(e, t, r) {
          return new pe(t instanceof S ? {
            keyType: e,
            valueType: t,
            typeName: Re.ZodRecord,
            ...b(r)
          } : {
            keyType: G.create(),
            valueType: e,
            typeName: Re.ZodRecord,
            ...b(t)
          });
        }
      }
      class me extends S {
        get keySchema() {
          return this._def.keyType;
        }
        get valueSchema() {
          return this._def.valueType;
        }
        _parse(e) {
          const {
            status: t,
            ctx: r
          } = this._processInputParams(e);
          if (r.parsedType !== s.Zp.map) return u(r, {
            code: n.eq.invalid_type,
            expected: s.Zp.map,
            received: r.parsedType
          }), p;
          const o = this._def.keyType,
            i = this._def.valueType,
            a = [...r.data.entries()].map(([e, t], n) => ({
              key: o._parse(new v(r, e, r.path, [n, "key"])),
              value: i._parse(new v(r, t, r.path, [n, "value"]))
            }));
          if (r.common.async) {
            const e = new Map();
            return Promise.resolve().then(async () => {
              for (const r of a) {
                const n = await r.key,
                  s = await r.value;
                if ("aborted" === n.status || "aborted" === s.status) return p;
                "dirty" !== n.status && "dirty" !== s.status || t.dirty(), e.set(n.value, s.value);
              }
              return {
                status: t.value,
                value: e
              };
            });
          }
          {
            const e = new Map();
            for (const r of a) {
              const n = r.key,
                s = r.value;
              if ("aborted" === n.status || "aborted" === s.status) return p;
              "dirty" !== n.status && "dirty" !== s.status || t.dirty(), e.set(n.value, s.value);
            }
            return {
              status: t.value,
              value: e
            };
          }
        }
      }
      me.create = (e, t, r) => new me({
        valueType: t,
        keyType: e,
        typeName: Re.ZodMap,
        ...b(r)
      });