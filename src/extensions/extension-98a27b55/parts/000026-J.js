class J extends E {
        constructor() {
          super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
        }
        _parse(e) {
          this._def.coerce && (e.data = Number(e.data));
          if (this._getType(e) !== s.Zp.number) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.number,
              received: n.parsedType
            }), u;
          }
          let n;
          const a = new d();
          for (const o of this._def.checks) if ("int" === o.kind) s.ZS.isInteger(e.data) || (n = this._getOrReturnCtx(e, n), c(n, {
            code: t.eq.invalid_type,
            expected: "integer",
            received: "float",
            message: o.message
          }), a.dirty());else if ("min" === o.kind) {
            (o.inclusive ? e.data < o.value : e.data <= o.value) && (n = this._getOrReturnCtx(e, n), c(n, {
              code: t.eq.too_small,
              minimum: o.value,
              type: "number",
              inclusive: o.inclusive,
              exact: !1,
              message: o.message
            }), a.dirty());
          } else if ("max" === o.kind) {
            (o.inclusive ? e.data > o.value : e.data >= o.value) && (n = this._getOrReturnCtx(e, n), c(n, {
              code: t.eq.too_big,
              maximum: o.value,
              type: "number",
              inclusive: o.inclusive,
              exact: !1,
              message: o.message
            }), a.dirty());
          } else "multipleOf" === o.kind ? 0 !== V(e.data, o.value) && (n = this._getOrReturnCtx(e, n), c(n, {
            code: t.eq.not_multiple_of,
            multipleOf: o.value,
            message: o.message
          }), a.dirty()) : "finite" === o.kind ? Number.isFinite(e.data) || (n = this._getOrReturnCtx(e, n), c(n, {
            code: t.eq.not_finite,
            message: o.message
          }), a.dirty()) : s.ZS.assertNever(o);
          return {
            status: a.value,
            value: e.data
          };
        }
        gte(e, n) {
          return this.setLimit("min", e, !0, m.toString(n));
        }
        gt(e, n) {
          return this.setLimit("min", e, !1, m.toString(n));
        }
        lte(e, n) {
          return this.setLimit("max", e, !0, m.toString(n));
        }
        lt(e, n) {
          return this.setLimit("max", e, !1, m.toString(n));
        }
        setLimit(e, n, a, t) {
          return new J({
            ...this._def,
            checks: [...this._def.checks, {
              kind: e,
              value: n,
              inclusive: a,
              message: m.toString(t)
            }]
          });
        }
        _addCheck(e) {
          return new J({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        int(e) {
          return this._addCheck({
            kind: "int",
            message: m.toString(e)
          });
        }
        positive(e) {
          return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !1,
            message: m.toString(e)
          });
        }
        negative(e) {
          return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !1,
            message: m.toString(e)
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: "max",
            value: 0,
            inclusive: !0,
            message: m.toString(e)
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: "min",
            value: 0,
            inclusive: !0,
            message: m.toString(e)
          });
        }
        multipleOf(e, n) {
          return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: m.toString(n)
          });
        }
        finite(e) {
          return this._addCheck({
            kind: "finite",
            message: m.toString(e)
          });
        }
        safe(e) {
          return this._addCheck({
            kind: "min",
            inclusive: !0,
            value: Number.MIN_SAFE_INTEGER,
            message: m.toString(e)
          })._addCheck({
            kind: "max",
            inclusive: !0,
            value: Number.MAX_SAFE_INTEGER,
            message: m.toString(e)
          });
        }
        get minValue() {
          let e = null;
          for (const n of this._def.checks) "min" === n.kind && (null === e || n.value > e) && (e = n.value);
          return e;
        }
        get maxValue() {
          let e = null;
          for (const n of this._def.checks) "max" === n.kind && (null === e || n.value < e) && (e = n.value);
          return e;
        }
        get isInt() {
          return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && s.ZS.isInteger(e.value));
        }
        get isFinite() {
          let e = null,
            n = null;
          for (const a of this._def.checks) {
            if ("finite" === a.kind || "int" === a.kind || "multipleOf" === a.kind) return !0;
            "min" === a.kind ? (null === n || a.value > n) && (n = a.value) : "max" === a.kind && (null === e || a.value < e) && (e = a.value);
          }
          return Number.isFinite(n) && Number.isFinite(e);
        }
      }
      J.create = e => new J({
        checks: [],
        typeName: Me.ZodNumber,
        coerce: e?.coerce || !1,
        ...y(e)
      });
      class K extends E {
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
          let n;
          const a = new d();
          for (const o of this._def.checks) if ("min" === o.kind) {
            (o.inclusive ? e.data < o.value : e.data <= o.value) && (n = this._getOrReturnCtx(e, n), c(n, {
              code: t.eq.too_small,
              type: "bigint",
              minimum: o.value,
              inclusive: o.inclusive,
              message: o.message
            }), a.dirty());
          } else if ("max" === o.kind) {
            (o.inclusive ? e.data > o.value : e.data >= o.value) && (n = this._getOrReturnCtx(e, n), c(n, {
              code: t.eq.too_big,
              type: "bigint",
              maximum: o.value,
              inclusive: o.inclusive,
              message: o.message
            }), a.dirty());
          } else "multipleOf" === o.kind ? e.data % o.value !== BigInt(0) && (n = this._getOrReturnCtx(e, n), c(n, {
            code: t.eq.not_multiple_of,
            multipleOf: o.value,
            message: o.message
          }), a.dirty()) : s.ZS.assertNever(o);
          return {
            status: a.value,
            value: e.data
          };
        }
        _getInvalidInput(e) {
          const n = this._getOrReturnCtx(e);
          return c(n, {
            code: t.eq.invalid_type,
            expected: s.Zp.bigint,
            received: n.parsedType
          }), u;
        }
        gte(e, n) {
          return this.setLimit("min", e, !0, m.toString(n));
        }
        gt(e, n) {
          return this.setLimit("min", e, !1, m.toString(n));
        }
        lte(e, n) {
          return this.setLimit("max", e, !0, m.toString(n));
        }
        lt(e, n) {
          return this.setLimit("max", e, !1, m.toString(n));
        }
        setLimit(e, n, a, t) {
          return new K({
            ...this._def,
            checks: [...this._def.checks, {
              kind: e,
              value: n,
              inclusive: a,
              message: m.toString(t)
            }]
          });
        }
        _addCheck(e) {
          return new K({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        positive(e) {
          return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !1,
            message: m.toString(e)
          });
        }
        negative(e) {
          return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !1,
            message: m.toString(e)
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: "max",
            value: BigInt(0),
            inclusive: !0,
            message: m.toString(e)
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: "min",
            value: BigInt(0),
            inclusive: !0,
            message: m.toString(e)
          });
        }
        multipleOf(e, n) {
          return this._addCheck({
            kind: "multipleOf",
            value: e,
            message: m.toString(n)
          });
        }
        get minValue() {
          let e = null;
          for (const n of this._def.checks) "min" === n.kind && (null === e || n.value > e) && (e = n.value);
          return e;
        }
        get maxValue() {
          let e = null;
          for (const n of this._def.checks) "max" === n.kind && (null === e || n.value < e) && (e = n.value);
          return e;
        }
      }
      K.create = e => new K({
        checks: [],
        typeName: Me.ZodBigInt,
        coerce: e?.coerce ?? !1,
        ...y(e)
      });
      class W extends E {
        _parse(e) {
          this._def.coerce && (e.data = Boolean(e.data));
          if (this._getType(e) !== s.Zp.boolean) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.boolean,
              received: n.parsedType
            }), u;
          }
          return T(e.data);
        }
      }
      W.create = e => new W({
        typeName: Me.ZodBoolean,
        coerce: e?.coerce || !1,
        ...y(e)
      });
      class H extends E {
        _parse(e) {
          this._def.coerce && (e.data = new Date(e.data));
          if (this._getType(e) !== s.Zp.date) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.date,
              received: n.parsedType
            }), u;
          }
          if (Number.isNaN(e.data.getTime())) {
            return c(this._getOrReturnCtx(e), {
              code: t.eq.invalid_date
            }), u;
          }
          const n = new d();
          let a;
          for (const o of this._def.checks) "min" === o.kind ? e.data.getTime() < o.value && (a = this._getOrReturnCtx(e, a), c(a, {
            code: t.eq.too_small,
            message: o.message,
            inclusive: !0,
            exact: !1,
            minimum: o.value,
            type: "date"
          }), n.dirty()) : "max" === o.kind ? e.data.getTime() > o.value && (a = this._getOrReturnCtx(e, a), c(a, {
            code: t.eq.too_big,
            message: o.message,
            inclusive: !0,
            exact: !1,
            maximum: o.value,
            type: "date"
          }), n.dirty()) : s.ZS.assertNever(o);
          return {
            status: n.value,
            value: new Date(e.data.getTime())
          };
        }
        _addCheck(e) {
          return new H({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        min(e, n) {
          return this._addCheck({
            kind: "min",
            value: e.getTime(),
            message: m.toString(n)
          });
        }
        max(e, n) {
          return this._addCheck({
            kind: "max",
            value: e.getTime(),
            message: m.toString(n)
          });
        }
        get minDate() {
          let e = null;
          for (const n of this._def.checks) "min" === n.kind && (null === e || n.value > e) && (e = n.value);
          return null != e ? new Date(e) : null;
        }
        get maxDate() {
          let e = null;
          for (const n of this._def.checks) "max" === n.kind && (null === e || n.value < e) && (e = n.value);
          return null != e ? new Date(e) : null;
        }
      }
      H.create = e => new H({
        checks: [],
        coerce: e?.coerce || !1,
        typeName: Me.ZodDate,
        ...y(e)
      });
      class z extends E {
        _parse(e) {
          if (this._getType(e) !== s.Zp.symbol) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.symbol,
              received: n.parsedType
            }), u;
          }
          return T(e.data);
        }
      }
      z.create = e => new z({
        typeName: Me.ZodSymbol,
        ...y(e)
      });
      class Z extends E {
        _parse(e) {
          if (this._getType(e) !== s.Zp.undefined) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.undefined,
              received: n.parsedType
            }), u;
          }
          return T(e.data);
        }
      }
      Z.create = e => new Z({
        typeName: Me.ZodUndefined,
        ...y(e)
      });
      class X extends E {
        _parse(e) {
          if (this._getType(e) !== s.Zp.null) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.null,
              received: n.parsedType
            }), u;
          }
          return T(e.data);
        }
      }
      X.create = e => new X({
        typeName: Me.ZodNull,
        ...y(e)
      });
      class Q extends E {
        constructor() {
          super(...arguments), this._any = !0;
        }
        _parse(e) {
          return T(e.data);
        }
      }
      Q.create = e => new Q({
        typeName: Me.ZodAny,
        ...y(e)
      });
      class ee extends E {
        constructor() {
          super(...arguments), this._unknown = !0;
        }
        _parse(e) {
          return T(e.data);
        }
      }
      ee.create = e => new ee({
        typeName: Me.ZodUnknown,
        ...y(e)
      });
      class ne extends E {
        _parse(e) {
          const n = this._getOrReturnCtx(e);
          return c(n, {
            code: t.eq.invalid_type,
            expected: s.Zp.never,
            received: n.parsedType
          }), u;
        }
      }
      ne.create = e => new ne({
        typeName: Me.ZodNever,
        ...y(e)
      });
      class ae extends E {
        _parse(e) {
          if (this._getType(e) !== s.Zp.undefined) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.void,
              received: n.parsedType
            }), u;
          }
          return T(e.data);
        }
      }
      ae.create = e => new ae({
        typeName: Me.ZodVoid,
        ...y(e)
      });
      class te extends E {
        _parse(e) {
          const {
              ctx: n,
              status: a
            } = this._processInputParams(e),
            o = this._def;
          if (n.parsedType !== s.Zp.array) return c(n, {
            code: t.eq.invalid_type,
            expected: s.Zp.array,
            received: n.parsedType
          }), u;
          if (null !== o.exactLength) {
            const e = n.data.length > o.exactLength.value,
              s = n.data.length < o.exactLength.value;
            (e || s) && (c(n, {
              code: e ? t.eq.too_big : t.eq.too_small,
              minimum: s ? o.exactLength.value : void 0,
              maximum: e ? o.exactLength.value : void 0,
              type: "array",
              inclusive: !0,
              exact: !0,
              message: o.exactLength.message
            }), a.dirty());
          }
          if (null !== o.minLength && n.data.length < o.minLength.value && (c(n, {
            code: t.eq.too_small,
            minimum: o.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: o.minLength.message
          }), a.dirty()), null !== o.maxLength && n.data.length > o.maxLength.value && (c(n, {
            code: t.eq.too_big,
            maximum: o.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: o.maxLength.message
          }), a.dirty()), n.common.async) return Promise.all([...n.data].map((e, a) => o.type._parseAsync(new h(n, e, n.path, a)))).then(e => d.mergeArray(a, e));
          const r = [...n.data].map((e, a) => o.type._parseSync(new h(n, e, n.path, a)));
          return d.mergeArray(a, r);
        }
        get element() {
          return this._def.type;
        }
        min(e, n) {
          return new te({
            ...this._def,
            minLength: {
              value: e,
              message: m.toString(n)
            }
          });
        }
        max(e, n) {
          return new te({
            ...this._def,
            maxLength: {
              value: e,
              message: m.toString(n)
            }
          });
        }
        length(e, n) {
          return new te({
            ...this._def,
            exactLength: {
              value: e,
              message: m.toString(n)
            }
          });
        }
        nonempty(e) {
          return this.min(1, e);
        }
      }
      function se(e) {
        if (e instanceof oe) {
          const n = {};
          for (const a in e.shape) {
            const t = e.shape[a];
            n[a] = Ee.create(se(t));
          }
          return new oe({
            ...e._def,
            shape: () => n
          });
        }
        return e instanceof te ? new te({
          ...e._def,
          type: se(e.element)
        }) : e instanceof Ee ? Ee.create(se(e.unwrap())) : e instanceof Se ? Se.create(se(e.unwrap())) : e instanceof de ? de.create(e.items.map(e => se(e))) : e;
      }
      te.create = (e, n) => new te({
        type: e,
        minLength: null,
        maxLength: null,
        exactLength: null,
        typeName: Me.ZodArray,
        ...y(n)
      });
      class oe extends E {
        constructor() {
          super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
        }
        _getCached() {
          if (null !== this._cached) return this._cached;
          const e = this._def.shape(),
            n = s.ZS.objectKeys(e);
          return this._cached = {
            shape: e,
            keys: n
          }, this._cached;
        }
        _parse(e) {
          if (this._getType(e) !== s.Zp.object) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.object,
              received: n.parsedType
            }), u;
          }
          const {
              status: n,
              ctx: a
            } = this._processInputParams(e),
            {
              shape: o,
              keys: r
            } = this._getCached(),
            i = [];
          if (!(this._def.catchall instanceof ne && "strip" === this._def.unknownKeys)) for (const e in a.data) r.includes(e) || i.push(e);
          const m = [];
          for (const e of r) {
            const n = o[e],
              t = a.data[e];
            m.push({
              key: {
                status: "valid",
                value: e
              },
              value: n._parse(new h(a, t, a.path, e)),
              alwaysSet: e in a.data
            });
          }
          if (this._def.catchall instanceof ne) {
            const e = this._def.unknownKeys;
            if ("passthrough" === e) for (const e of i) m.push({
              key: {
                status: "valid",
                value: e
              },
              value: {
                status: "valid",
                value: a.data[e]
              }
            });else if ("strict" === e) i.length > 0 && (c(a, {
              code: t.eq.unrecognized_keys,
              keys: i
            }), n.dirty());else if ("strip" !== e) throw new Error("Internal ZodObject error: invalid unknownKeys value.");
          } else {
            const e = this._def.catchall;
            for (const n of i) {
              const t = a.data[n];
              m.push({
                key: {
                  status: "valid",
                  value: n
                },
                value: e._parse(new h(a, t, a.path, n)),
                alwaysSet: n in a.data
              });
            }
          }
          return a.common.async ? Promise.resolve().then(async () => {
            const e = [];
            for (const n of m) {
              const a = await n.key,
                t = await n.value;
              e.push({
                key: a,
                value: t,
                alwaysSet: n.alwaysSet
              });
            }
            return e;
          }).then(e => d.mergeObjectSync(n, e)) : d.mergeObjectSync(n, m);
        }
        get shape() {
          return this._def.shape();
        }
        strict(e) {
          return m.errToObj, new oe({
            ...this._def,
            unknownKeys: "strict",
            ...(void 0 !== e ? {
              errorMap: (n, a) => {
                const t = this._def.errorMap?.(n, a).message ?? a.defaultError;
                return "unrecognized_keys" === n.code ? {
                  message: m.errToObj(e).message ?? t
                } : {
                  message: t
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
            typeName: Me.ZodObject
          });
        }
        setKey(e, n) {
          return this.augment({
            [e]: n
          });
        }
        catchall(e) {
          return new oe({
            ...this._def,
            catchall: e
          });
        }
        pick(e) {
          const n = {};
          for (const a of s.ZS.objectKeys(e)) e[a] && this.shape[a] && (n[a] = this.shape[a]);
          return new oe({
            ...this._def,
            shape: () => n
          });
        }
        omit(e) {
          const n = {};
          for (const a of s.ZS.objectKeys(this.shape)) e[a] || (n[a] = this.shape[a]);
          return new oe({
            ...this._def,
            shape: () => n
          });
        }
        deepPartial() {
          return se(this);
        }
        partial(e) {
          const n = {};
          for (const a of s.ZS.objectKeys(this.shape)) {
            const t = this.shape[a];
            e && !e[a] ? n[a] = t : n[a] = t.optional();
          }
          return new oe({
            ...this._def,
            shape: () => n
          });
        }
        required(e) {
          const n = {};
          for (const a of s.ZS.objectKeys(this.shape)) if (e && !e[a]) n[a] = this.shape[a];else {
            let e = this.shape[a];
            for (; e instanceof Ee;) e = e._def.innerType;
            n[a] = e;
          }
          return new oe({
            ...this._def,
            shape: () => n
          });
        }
        keyof() {
          return ke(s.ZS.objectKeys(this.shape));
        }
      }
      oe.create = (e, n) => new oe({
        shape: () => e,
        unknownKeys: "strip",
        catchall: ne.create(),
        typeName: Me.ZodObject,
        ...y(n)
      }), oe.strictCreate = (e, n) => new oe({
        shape: () => e,
        unknownKeys: "strict",
        catchall: ne.create(),
        typeName: Me.ZodObject,
        ...y(n)
      }), oe.lazycreate = (e, n) => new oe({
        shape: e,
        unknownKeys: "strip",
        catchall: ne.create(),
        typeName: Me.ZodObject,
        ...y(n)
      });
      class re extends E {
        _parse(e) {
          const {
              ctx: n
            } = this._processInputParams(e),
            a = this._def.options;
          if (n.common.async) return Promise.all(a.map(async e => {
            const a = {
              ...n,
              common: {
                ...n.common,
                issues: []
              },
              parent: null
            };
            return {
              result: await e._parseAsync({
                data: n.data,
                path: n.path,
                parent: a
              }),
              ctx: a
            };
          })).then((function (e) {
            for (const n of e) if ("valid" === n.result.status) return n.result;
            for (const a of e) if ("dirty" === a.result.status) return n.common.issues.push(...a.ctx.common.issues), a.result;
            const a = e.map(e => new t.G(e.ctx.common.issues));
            return c(n, {
              code: t.eq.invalid_union,
              unionErrors: a
            }), u;
          }));
          {
            let e;
            const s = [];
            for (const t of a) {
              const a = {
                  ...n,
                  common: {
                    ...n.common,
                    issues: []
                  },
                  parent: null
                },
                o = t._parseSync({
                  data: n.data,
                  path: n.path,
                  parent: a
                });
              if ("valid" === o.status) return o;
              "dirty" !== o.status || e || (e = {
                result: o,
                ctx: a
              }), a.common.issues.length && s.push(a.common.issues);
            }
            if (e) return n.common.issues.push(...e.ctx.common.issues), e.result;
            const o = s.map(e => new t.G(e));
            return c(n, {
              code: t.eq.invalid_union,
              unionErrors: o
            }), u;
          }
        }
        get options() {
          return this._def.options;
        }
      }
      re.create = (e, n) => new re({
        options: e,
        typeName: Me.ZodUnion,
        ...y(n)
      });
      const ie = e => e instanceof _e ? ie(e.schema) : e instanceof ye ? ie(e.innerType()) : e instanceof ge ? [e.value] : e instanceof fe ? e.options : e instanceof he ? s.ZS.objectValues(e.enum) : e instanceof Ne ? ie(e._def.innerType) : e instanceof Z ? [void 0] : e instanceof X ? [null] : e instanceof Ee ? [void 0, ...ie(e.unwrap())] : e instanceof Se ? [null, ...ie(e.unwrap())] : e instanceof we || e instanceof Ce ? ie(e.unwrap()) : e instanceof Ie ? ie(e._def.innerType) : [];
      class me extends E {
        _parse(e) {
          const {
            ctx: n
          } = this._processInputParams(e);
          if (n.parsedType !== s.Zp.object) return c(n, {
            code: t.eq.invalid_type,
            expected: s.Zp.object,
            received: n.parsedType
          }), u;
          const a = this.discriminator,
            o = n.data[a],
            r = this.optionsMap.get(o);
          return r ? n.common.async ? r._parseAsync({
            data: n.data,
            path: n.path,
            parent: n
          }) : r._parseSync({
            data: n.data,
            path: n.path,
            parent: n
          }) : (c(n, {
            code: t.eq.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [a]
          }), u);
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
        static create(e, n, a) {
          const t = new Map();
          for (const a of n) {
            const n = ie(a.shape[e]);
            if (!n.length) throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
            for (const s of n) {
              if (t.has(s)) throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(s)}`);
              t.set(s, a);
            }
          }
          return new me({
            typeName: Me.ZodDiscriminatedUnion,
            discriminator: e,
            options: n,
            optionsMap: t,
            ...y(a)
          });
        }
      }
      function le(e, n) {
        const a = (0, s.CR)(e),
          t = (0, s.CR)(n);
        if (e === n) return {
          valid: !0,
          data: e
        };
        if (a === s.Zp.object && t === s.Zp.object) {
          const a = s.ZS.objectKeys(n),
            t = s.ZS.objectKeys(e).filter(e => -1 !== a.indexOf(e)),
            o = {
              ...e,
              ...n
            };
          for (const a of t) {
            const t = le(e[a], n[a]);
            if (!t.valid) return {
              valid: !1
            };
            o[a] = t.data;
          }
          return {
            valid: !0,
            data: o
          };
        }
        if (a === s.Zp.array && t === s.Zp.array) {
          if (e.length !== n.length) return {
            valid: !1
          };
          const a = [];
          for (let t = 0; t < e.length; t++) {
            const s = le(e[t], n[t]);
            if (!s.valid) return {
              valid: !1
            };
            a.push(s.data);
          }
          return {
            valid: !0,
            data: a
          };
        }
        return a === s.Zp.date && t === s.Zp.date && +e == +n ? {
          valid: !0,
          data: e
        } : {
          valid: !1
        };
      }
      class ce extends E {
        _parse(e) {
          const {
              status: n,
              ctx: a
            } = this._processInputParams(e),
            s = (e, s) => {
              if (_(e) || _(s)) return u;
              const o = le(e.value, s.value);
              return o.valid ? ((g(e) || g(s)) && n.dirty(), {
                status: n.value,
                value: o.data
              }) : (c(a, {
                code: t.eq.invalid_intersection_types
              }), u);
            };
          return a.common.async ? Promise.all([this._def.left._parseAsync({
            data: a.data,
            path: a.path,
            parent: a
          }), this._def.right._parseAsync({
            data: a.data,
            path: a.path,
            parent: a
          })]).then(([e, n]) => s(e, n)) : s(this._def.left._parseSync({
            data: a.data,
            path: a.path,
            parent: a
          }), this._def.right._parseSync({
            data: a.data,
            path: a.path,
            parent: a
          }));
        }
      }
      ce.create = (e, n, a) => new ce({
        left: e,
        right: n,
        typeName: Me.ZodIntersection,
        ...y(a)
      });
      class de extends E {
        _parse(e) {
          const {
            status: n,
            ctx: a
          } = this._processInputParams(e);
          if (a.parsedType !== s.Zp.array) return c(a, {
            code: t.eq.invalid_type,
            expected: s.Zp.array,
            received: a.parsedType
          }), u;
          if (a.data.length < this._def.items.length) return c(a, {
            code: t.eq.too_small,
            minimum: this._def.items.length,
            inclusive: !0,
            exact: !1,
            type: "array"
          }), u;
          !this._def.rest && a.data.length > this._def.items.length && (c(a, {
            code: t.eq.too_big,
            maximum: this._def.items.length,
            inclusive: !0,
            exact: !1,
            type: "array"
          }), n.dirty());
          const o = [...a.data].map((e, n) => {
            const t = this._def.items[n] || this._def.rest;
            return t ? t._parse(new h(a, e, a.path, n)) : null;
          }).filter(e => !!e);
          return a.common.async ? Promise.all(o).then(e => d.mergeArray(n, e)) : d.mergeArray(n, o);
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
      de.create = (e, n) => {
        if (!Array.isArray(e)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
        return new de({
          items: e,
          typeName: Me.ZodTuple,
          rest: null,
          ...y(n)
        });
      };
      class ue extends E {
        get keySchema() {
          return this._def.keyType;
        }
        get valueSchema() {
          return this._def.valueType;
        }
        _parse(e) {
          const {
            status: n,
            ctx: a
          } = this._processInputParams(e);
          if (a.parsedType !== s.Zp.object) return c(a, {
            code: t.eq.invalid_type,
            expected: s.Zp.object,
            received: a.parsedType
          }), u;
          const o = [],
            r = this._def.keyType,
            i = this._def.valueType;
          for (const e in a.data) o.push({
            key: r._parse(new h(a, e, a.path, e)),
            value: i._parse(new h(a, a.data[e], a.path, e)),
            alwaysSet: e in a.data
          });
          return a.common.async ? d.mergeObjectAsync(n, o) : d.mergeObjectSync(n, o);
        }
        get element() {
          return this._def.valueType;
        }
        static create(e, n, a) {
          return new ue(n instanceof E ? {
            keyType: e,
            valueType: n,
            typeName: Me.ZodRecord,
            ...y(a)
          } : {
            keyType: Y.create(),
            valueType: e,
            typeName: Me.ZodRecord,
            ...y(n)
          });
        }
      }
      class pe extends E {
        get keySchema() {
          return this._def.keyType;
        }
        get valueSchema() {
          return this._def.valueType;
        }
        _parse(e) {
          const {
            status: n,
            ctx: a
          } = this._processInputParams(e);
          if (a.parsedType !== s.Zp.map) return c(a, {
            code: t.eq.invalid_type,
            expected: s.Zp.map,
            received: a.parsedType
          }), u;
          const o = this._def.keyType,
            r = this._def.valueType,
            i = [...a.data.entries()].map(([e, n], t) => ({
              key: o._parse(new h(a, e, a.path, [t, "key"])),
              value: r._parse(new h(a, n, a.path, [t, "value"]))
            }));
          if (a.common.async) {
            const e = new Map();
            return Promise.resolve().then(async () => {
              for (const a of i) {
                const t = await a.key,
                  s = await a.value;
                if ("aborted" === t.status || "aborted" === s.status) return u;
                "dirty" !== t.status && "dirty" !== s.status || n.dirty(), e.set(t.value, s.value);
              }
              return {
                status: n.value,
                value: e
              };
            });
          }
          {
            const e = new Map();
            for (const a of i) {
              const t = a.key,
                s = a.value;
              if ("aborted" === t.status || "aborted" === s.status) return u;
              "dirty" !== t.status && "dirty" !== s.status || n.dirty(), e.set(t.value, s.value);
            }
            return {
              status: n.value,
              value: e
            };
          }
        }
      }
      pe.create = (e, n, a) => new pe({
        valueType: n,
        keyType: e,
        typeName: Me.ZodMap,
        ...y(a)
      });