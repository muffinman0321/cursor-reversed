class W extends S {
        constructor() {
          super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
        }
        _parse(e) {
          this._def.coerce && (e.data = Number(e.data));
          if (this._getType(e) !== o.Zp.number) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.number,
              received: t.parsedType
            }), p;
          }
          let t;
          const r = new d();
          for (const s of this._def.checks) if ("int" === s.kind) o.ZS.isInteger(e.data) || (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.invalid_type,
            expected: "integer",
            received: "float",
            message: s.message
          }), r.dirty());else if ("min" === s.kind) {
            (s.inclusive ? e.data < s.value : e.data <= s.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_small,
              minimum: s.value,
              type: "number",
              inclusive: s.inclusive,
              exact: !1,
              message: s.message
            }), r.dirty());
          } else if ("max" === s.kind) {
            (s.inclusive ? e.data > s.value : e.data >= s.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_big,
              maximum: s.value,
              type: "number",
              inclusive: s.inclusive,
              exact: !1,
              message: s.message
            }), r.dirty());
          } else "multipleOf" === s.kind ? 0 !== H(e.data, s.value) && (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.not_multiple_of,
            multipleOf: s.value,
            message: s.message
          }), r.dirty()) : "finite" === s.kind ? Number.isFinite(e.data) || (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.not_finite,
            message: s.message
          }), r.dirty()) : o.ZS.assertNever(s);
          return {
            status: r.value,
            value: e.data
          };
        }
        gte(e, t) {
          return this.setLimit("min", e, !0, l.toString(t));
        }
        gt(e, t) {
          return this.setLimit("min", e, !1, l.toString(t));
        }
        lte(e, t) {
          return this.setLimit("max", e, !0, l.toString(t));
        }
        lt(e, t) {
          return this.setLimit("max", e, !1, l.toString(t));
        }
        setLimit(e, t, r, n) {
          return new W({
            ...this._def,
            checks: [...this._def.checks, {
              kind: e,
              value: t,
              inclusive: r,
              message: l.toString(n)
            }]
          });
        }
        _addCheck(e) {
          return new W({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        int(e) {
          return this._addCheck({
            kind: "int",
            message: l.toString(e)
          });
        }
        positive(e) {
          return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !1,
            message: l.toString(e)
          });
        }
        negative(e) {
          return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !1,
            message: l.toString(e)
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !0,
            message: l.toString(e)
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !0,
            message: l.toString(e)
          });
        }
        multipleOf(e, t) {
          return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: l.toString(t)
          });
        }
        finite(e) {
          return this._addCheck({
            kind: "finite",
            message: l.toString(e)
          });
        }
        safe(e) {
          return this._addCheck({
            kind: "min",
            inclusive: !0,
            value: Number.MIN_SAFE_INTEGER,
            message: l.toString(e)
          })._addCheck({
            kind: "max",
            inclusive: !0,
            value: Number.MAX_SAFE_INTEGER,
            message: l.toString(e)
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
          return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && o.ZS.isInteger(e.value));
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
      W.create = e => new W({
        checks: [],
        typeName: Re.ZodNumber,
        coerce: e?.coerce || !1,
        ..._(e)
      });
      class G extends S {
        constructor() {
          super(...arguments), this.min = this.gte, this.max = this.lte;
        }
        _parse(e) {
          if (this._def.coerce) try {
            e.data = BigInt(e.data);
          } catch {
            return this._getInvalidInput(e);
          }
          if (this._getType(e) !== o.Zp.bigint) return this._getInvalidInput(e);
          let t;
          const r = new d();
          for (const s of this._def.checks) if ("min" === s.kind) {
            (s.inclusive ? e.data < s.value : e.data <= s.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_small,
              type: "bigint",
              minimum: s.value,
              inclusive: s.inclusive,
              message: s.message
            }), r.dirty());
          } else if ("max" === s.kind) {
            (s.inclusive ? e.data > s.value : e.data >= s.value) && (t = this._getOrReturnCtx(e, t), u(t, {
              code: n.eq.too_big,
              type: "bigint",
              maximum: s.value,
              inclusive: s.inclusive,
              message: s.message
            }), r.dirty());
          } else "multipleOf" === s.kind ? e.data % s.value !== BigInt(0) && (t = this._getOrReturnCtx(e, t), u(t, {
            code: n.eq.not_multiple_of,
            multipleOf: s.value,
            message: s.message
          }), r.dirty()) : o.ZS.assertNever(s);
          return {
            status: r.value,
            value: e.data
          };
        }
        _getInvalidInput(e) {
          const t = this._getOrReturnCtx(e);
          return u(t, {
            code: n.eq.invalid_type,
            expected: o.Zp.bigint,
            received: t.parsedType
          }), p;
        }
        gte(e, t) {
          return this.setLimit("min", e, !0, l.toString(t));
        }
        gt(e, t) {
          return this.setLimit("min", e, !1, l.toString(t));
        }
        lte(e, t) {
          return this.setLimit("max", e, !0, l.toString(t));
        }
        lt(e, t) {
          return this.setLimit("max", e, !1, l.toString(t));
        }
        setLimit(e, t, r, n) {
          return new G({
            ...this._def,
            checks: [...this._def.checks, {
              kind: e,
              value: t,
              inclusive: r,
              message: l.toString(n)
            }]
          });
        }
        _addCheck(e) {
          return new G({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        positive(e) {
          return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !1,
            message: l.toString(e)
          });
        }
        negative(e) {
          return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !1,
            message: l.toString(e)
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !0,
            message: l.toString(e)
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !0,
            message: l.toString(e)
          });
        }
        multipleOf(e, t) {
          return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: l.toString(t)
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
      G.create = e => new G({
        checks: [],
        typeName: Re.ZodBigInt,
        coerce: e?.coerce ?? !1,
        ..._(e)
      });
      class Y extends S {
        _parse(e) {
          this._def.coerce && (e.data = Boolean(e.data));
          if (this._getType(e) !== o.Zp.boolean) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.boolean,
              received: t.parsedType
            }), p;
          }
          return m(e.data);
        }
      }
      Y.create = e => new Y({
        typeName: Re.ZodBoolean,
        coerce: e?.coerce || !1,
        ..._(e)
      });
      class V extends S {
        _parse(e) {
          this._def.coerce && (e.data = new Date(e.data));
          if (this._getType(e) !== o.Zp.date) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.date,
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
          for (const s of this._def.checks) "min" === s.kind ? e.data.getTime() < s.value && (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.too_small,
            message: s.message,
            inclusive: !0,
            exact: !1,
            minimum: s.value,
            type: "date"
          }), t.dirty()) : "max" === s.kind ? e.data.getTime() > s.value && (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.too_big,
            message: s.message,
            inclusive: !0,
            exact: !1,
            maximum: s.value,
            type: "date"
          }), t.dirty()) : o.ZS.assertNever(s);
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
            message: l.toString(t)
          });
        }
        max(e, t) {
          return this._addCheck({
            kind: "max",
            value: e.getTime(),
            message: l.toString(t)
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
        ..._(e)
      });
      class K extends S {
        _parse(e) {
          if (this._getType(e) !== o.Zp.symbol) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.symbol,
              received: t.parsedType
            }), p;
          }
          return m(e.data);
        }
      }
      K.create = e => new K({
        typeName: Re.ZodSymbol,
        ..._(e)
      });
      class Z extends S {
        _parse(e) {
          if (this._getType(e) !== o.Zp.undefined) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.undefined,
              received: t.parsedType
            }), p;
          }
          return m(e.data);
        }
      }
      Z.create = e => new Z({
        typeName: Re.ZodUndefined,
        ..._(e)
      });
      class X extends S {
        _parse(e) {
          if (this._getType(e) !== o.Zp.null) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.null,
              received: t.parsedType
            }), p;
          }
          return m(e.data);
        }
      }
      X.create = e => new X({
        typeName: Re.ZodNull,
        ..._(e)
      });
      class Q extends S {
        constructor() {
          super(...arguments), this._any = !0;
        }
        _parse(e) {
          return m(e.data);
        }
      }
      Q.create = e => new Q({
        typeName: Re.ZodAny,
        ..._(e)
      });
      class ee extends S {
        constructor() {
          super(...arguments), this._unknown = !0;
        }
        _parse(e) {
          return m(e.data);
        }
      }
      ee.create = e => new ee({
        typeName: Re.ZodUnknown,
        ..._(e)
      });
      class te extends S {
        _parse(e) {
          const t = this._getOrReturnCtx(e);
          return u(t, {
            code: n.eq.invalid_type,
            expected: o.Zp.never,
            received: t.parsedType
          }), p;
        }
      }
      te.create = e => new te({
        typeName: Re.ZodNever,
        ..._(e)
      });
      class re extends S {
        _parse(e) {
          if (this._getType(e) !== o.Zp.undefined) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.void,
              received: t.parsedType
            }), p;
          }
          return m(e.data);
        }
      }
      re.create = e => new re({
        typeName: Re.ZodVoid,
        ..._(e)
      });
      class ne extends S {
        _parse(e) {
          const {
              ctx: t,
              status: r
            } = this._processInputParams(e),
            s = this._def;
          if (t.parsedType !== o.Zp.array) return u(t, {
            code: n.eq.invalid_type,
            expected: o.Zp.array,
            received: t.parsedType
          }), p;
          if (null !== s.exactLength) {
            const e = t.data.length > s.exactLength.value,
              o = t.data.length < s.exactLength.value;
            (e || o) && (u(t, {
              code: e ? n.eq.too_big : n.eq.too_small,
              minimum: o ? s.exactLength.value : void 0,
              maximum: e ? s.exactLength.value : void 0,
              type: "array",
              inclusive: !0,
              exact: !0,
              message: s.exactLength.message
            }), r.dirty());
          }
          if (null !== s.minLength && t.data.length < s.minLength.value && (u(t, {
            code: n.eq.too_small,
            minimum: s.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: s.minLength.message
          }), r.dirty()), null !== s.maxLength && t.data.length > s.maxLength.value && (u(t, {
            code: n.eq.too_big,
            maximum: s.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: s.maxLength.message
          }), r.dirty()), t.common.async) return Promise.all([...t.data].map((e, r) => s.type._parseAsync(new w(t, e, t.path, r)))).then(e => d.mergeArray(r, e));
          const i = [...t.data].map((e, r) => s.type._parseSync(new w(t, e, t.path, r)));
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
              message: l.toString(t)
            }
          });
        }
        max(e, t) {
          return new ne({
            ...this._def,
            maxLength: {
              value: e,
              message: l.toString(t)
            }
          });
        }
        length(e, t) {
          return new ne({
            ...this._def,
            exactLength: {
              value: e,
              message: l.toString(t)
            }
          });
        }
        nonempty(e) {
          return this.min(1, e);
        }
      }
      function oe(e) {
        if (e instanceof se) {
          const t = {};
          for (const r in e.shape) {
            const n = e.shape[r];
            t[r] = Se.create(oe(n));
          }
          return new se({
            ...e._def,
            shape: () => t
          });
        }
        return e instanceof ne ? new ne({
          ...e._def,
          type: oe(e.element)
        }) : e instanceof Se ? Se.create(oe(e.unwrap())) : e instanceof xe ? xe.create(oe(e.unwrap())) : e instanceof de ? de.create(e.items.map(e => oe(e))) : e;
      }
      ne.create = (e, t) => new ne({
        type: e,
        minLength: null,
        maxLength: null,
        exactLength: null,
        typeName: Re.ZodArray,
        ..._(t)
      });
      class se extends S {
        constructor() {
          super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
        }
        _getCached() {
          if (null !== this._cached) return this._cached;
          const e = this._def.shape(),
            t = o.ZS.objectKeys(e);
          return this._cached = {
            shape: e,
            keys: t
          }, this._cached;
        }
        _parse(e) {
          if (this._getType(e) !== o.Zp.object) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.object,
              received: t.parsedType
            }), p;
          }
          const {
              status: t,
              ctx: r
            } = this._processInputParams(e),
            {
              shape: s,
              keys: i
            } = this._getCached(),
            a = [];
          if (!(this._def.catchall instanceof te && "strip" === this._def.unknownKeys)) for (const e in r.data) i.includes(e) || a.push(e);
          const l = [];
          for (const e of i) {
            const t = s[e],
              n = r.data[e];
            l.push({
              key: {
                status: "valid",
                value: e
              },
              value: t._parse(new w(r, n, r.path, e)),
              alwaysSet: e in r.data
            });
          }
          if (this._def.catchall instanceof te) {
            const e = this._def.unknownKeys;
            if ("passthrough" === e) for (const e of a) l.push({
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
              l.push({
                key: {
                  status: "valid",
                  value: t
                },
                value: e._parse(new w(r, n, r.path, t)),
                alwaysSet: t in r.data
              });
            }
          }
          return r.common.async ? Promise.resolve().then(async () => {
            const e = [];
            for (const t of l) {
              const r = await t.key,
                n = await t.value;
              e.push({
                key: r,
                value: n,
                alwaysSet: t.alwaysSet
              });
            }
            return e;
          }).then(e => d.mergeObjectSync(t, e)) : d.mergeObjectSync(t, l);
        }
        get shape() {
          return this._def.shape();
        }
        strict(e) {
          return l.errToObj, new se({
            ...this._def,
            unknownKeys: "strict",
            ...(void 0 !== e ? {
              errorMap: (t, r) => {
                const n = this._def.errorMap?.(t, r).message ?? r.defaultError;
                return "unrecognized_keys" === t.code ? {
                  message: l.errToObj(e).message ?? n
                } : {
                  message: n
                };
              }
            } : {})
          });
        }
        strip() {
          return new se({
            ...this._def,
            unknownKeys: "strip"
          });
        }
        passthrough() {
          return new se({
            ...this._def,
            unknownKeys: "passthrough"
          });
        }
        extend(e) {
          return new se({
            ...this._def,
            shape: () => ({
              ...this._def.shape(),
              ...e
            })
          });
        }
        merge(e) {
          return new se({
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
          return new se({
            ...this._def,
            catchall: e
          });
        }
        pick(e) {
          const t = {};
          for (const r of o.ZS.objectKeys(e)) e[r] && this.shape[r] && (t[r] = this.shape[r]);
          return new se({
            ...this._def,
            shape: () => t
          });
        }
        omit(e) {
          const t = {};
          for (const r of o.ZS.objectKeys(this.shape)) e[r] || (t[r] = this.shape[r]);
          return new se({
            ...this._def,
            shape: () => t
          });
        }
        deepPartial() {
          return oe(this);
        }
        partial(e) {
          const t = {};
          for (const r of o.ZS.objectKeys(this.shape)) {
            const n = this.shape[r];
            e && !e[r] ? t[r] = n : t[r] = n.optional();
          }
          return new se({
            ...this._def,
            shape: () => t
          });
        }
        required(e) {
          const t = {};
          for (const r of o.ZS.objectKeys(this.shape)) if (e && !e[r]) t[r] = this.shape[r];else {
            let e = this.shape[r];
            for (; e instanceof Se;) e = e._def.innerType;
            t[r] = e;
          }
          return new se({
            ...this._def,
            shape: () => t
          });
        }
        keyof() {
          return ye(o.ZS.objectKeys(this.shape));
        }
      }
      se.create = (e, t) => new se({
        shape: () => e,
        unknownKeys: "strip",
        catchall: te.create(),
        typeName: Re.ZodObject,
        ..._(t)
      }), se.strictCreate = (e, t) => new se({
        shape: () => e,
        unknownKeys: "strict",
        catchall: te.create(),
        typeName: Re.ZodObject,
        ..._(t)
      }), se.lazycreate = (e, t) => new se({
        shape: e,
        unknownKeys: "strip",
        catchall: te.create(),
        typeName: Re.ZodObject,
        ..._(t)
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
            const o = [];
            for (const n of r) {
              const r = {
                  ...t,
                  common: {
                    ...t.common,
                    issues: []
                  },
                  parent: null
                },
                s = n._parseSync({
                  data: t.data,
                  path: t.path,
                  parent: r
                });
              if ("valid" === s.status) return s;
              "dirty" !== s.status || e || (e = {
                result: s,
                ctx: r
              }), r.common.issues.length && o.push(r.common.issues);
            }
            if (e) return t.common.issues.push(...e.ctx.common.issues), e.result;
            const s = o.map(e => new n.G(e));
            return u(t, {
              code: n.eq.invalid_union,
              unionErrors: s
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
        ..._(t)
      });
      const ae = e => e instanceof fe ? ae(e.schema) : e instanceof _e ? ae(e.innerType()) : e instanceof ge ? [e.value] : e instanceof ve ? e.options : e instanceof we ? o.ZS.objectValues(e.enum) : e instanceof ke ? ae(e._def.innerType) : e instanceof Z ? [void 0] : e instanceof X ? [null] : e instanceof Se ? [void 0, ...ae(e.unwrap())] : e instanceof xe ? [null, ...ae(e.unwrap())] : e instanceof Ce || e instanceof Ae ? ae(e.unwrap()) : e instanceof Te ? ae(e._def.innerType) : [];
      class le extends S {
        _parse(e) {
          const {
            ctx: t
          } = this._processInputParams(e);
          if (t.parsedType !== o.Zp.object) return u(t, {
            code: n.eq.invalid_type,
            expected: o.Zp.object,
            received: t.parsedType
          }), p;
          const r = this.discriminator,
            s = t.data[r],
            i = this.optionsMap.get(s);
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
            for (const o of t) {
              if (n.has(o)) throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);
              n.set(o, r);
            }
          }
          return new le({
            typeName: Re.ZodDiscriminatedUnion,
            discriminator: e,
            options: t,
            optionsMap: n,
            ..._(r)
          });
        }
      }
      function ce(e, t) {
        const r = (0, o.CR)(e),
          n = (0, o.CR)(t);
        if (e === t) return {
          valid: !0,
          data: e
        };
        if (r === o.Zp.object && n === o.Zp.object) {
          const r = o.ZS.objectKeys(t),
            n = o.ZS.objectKeys(e).filter(e => -1 !== r.indexOf(e)),
            s = {
              ...e,
              ...t
            };
          for (const r of n) {
            const n = ce(e[r], t[r]);
            if (!n.valid) return {
              valid: !1
            };
            s[r] = n.data;
          }
          return {
            valid: !0,
            data: s
          };
        }
        if (r === o.Zp.array && n === o.Zp.array) {
          if (e.length !== t.length) return {
            valid: !1
          };
          const r = [];
          for (let n = 0; n < e.length; n++) {
            const o = ce(e[n], t[n]);
            if (!o.valid) return {
              valid: !1
            };
            r.push(o.data);
          }
          return {
            valid: !0,
            data: r
          };
        }
        return r === o.Zp.date && n === o.Zp.date && +e == +t ? {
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
            o = (e, o) => {
              if (f(e) || f(o)) return p;
              const s = ce(e.value, o.value);
              return s.valid ? ((g(e) || g(o)) && t.dirty(), {
                status: t.value,
                value: s.data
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
          })]).then(([e, t]) => o(e, t)) : o(this._def.left._parseSync({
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
        ..._(r)
      });
      class de extends S {
        _parse(e) {
          const {
            status: t,
            ctx: r
          } = this._processInputParams(e);
          if (r.parsedType !== o.Zp.array) return u(r, {
            code: n.eq.invalid_type,
            expected: o.Zp.array,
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
          const s = [...r.data].map((e, t) => {
            const n = this._def.items[t] || this._def.rest;
            return n ? n._parse(new w(r, e, r.path, t)) : null;
          }).filter(e => !!e);
          return r.common.async ? Promise.all(s).then(e => d.mergeArray(t, e)) : d.mergeArray(t, s);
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
          ..._(t)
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
          if (r.parsedType !== o.Zp.object) return u(r, {
            code: n.eq.invalid_type,
            expected: o.Zp.object,
            received: r.parsedType
          }), p;
          const s = [],
            i = this._def.keyType,
            a = this._def.valueType;
          for (const e in r.data) s.push({
            key: i._parse(new w(r, e, r.path, e)),
            value: a._parse(new w(r, r.data[e], r.path, e)),
            alwaysSet: e in r.data
          });
          return r.common.async ? d.mergeObjectAsync(t, s) : d.mergeObjectSync(t, s);
        }
        get element() {
          return this._def.valueType;
        }
        static create(e, t, r) {
          return new pe(t instanceof S ? {
            keyType: e,
            valueType: t,
            typeName: Re.ZodRecord,
            ..._(r)
          } : {
            keyType: z.create(),
            valueType: e,
            typeName: Re.ZodRecord,
            ..._(t)
          });
        }
      }
      class he extends S {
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
          if (r.parsedType !== o.Zp.map) return u(r, {
            code: n.eq.invalid_type,
            expected: o.Zp.map,
            received: r.parsedType
          }), p;
          const s = this._def.keyType,
            i = this._def.valueType,
            a = [...r.data.entries()].map(([e, t], n) => ({
              key: s._parse(new w(r, e, r.path, [n, "key"])),
              value: i._parse(new w(r, t, r.path, [n, "value"]))
            }));
          if (r.common.async) {
            const e = new Map();
            return Promise.resolve().then(async () => {
              for (const r of a) {
                const n = await r.key,
                  o = await r.value;
                if ("aborted" === n.status || "aborted" === o.status) return p;
                "dirty" !== n.status && "dirty" !== o.status || t.dirty(), e.set(n.value, o.value);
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
                o = r.value;
              if ("aborted" === n.status || "aborted" === o.status) return p;
              "dirty" !== n.status && "dirty" !== o.status || t.dirty(), e.set(n.value, o.value);
            }
            return {
              status: t.value,
              value: e
            };
          }
        }
      }
      he.create = (e, t, r) => new he({
        valueType: t,
        keyType: e,
        typeName: Re.ZodMap,
        ..._(r)
      });