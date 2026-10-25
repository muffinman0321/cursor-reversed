class ys extends Vn {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte;
      }
      _parse(e) {
        if (this._def.coerce) try {
          e.data = BigInt(e.data);
        } catch {
          return this._getInvalidInput(e);
        }
        if (this._getType(e) !== En.bigint) return this._getInvalidInput(e);
        let t;
        const r = new Nn();
        for (const n of this._def.checks) if ("min" === n.kind) {
          (n.inclusive ? e.data < n.value : e.data <= n.value) && (t = this._getOrReturnCtx(e, t), $n(t, {
            code: Tn.too_small,
            type: "bigint",
            minimum: n.value,
            inclusive: n.inclusive,
            message: n.message
          }), r.dirty());
        } else if ("max" === n.kind) {
          (n.inclusive ? e.data > n.value : e.data >= n.value) && (t = this._getOrReturnCtx(e, t), $n(t, {
            code: Tn.too_big,
            type: "bigint",
            maximum: n.value,
            inclusive: n.inclusive,
            message: n.message
          }), r.dirty());
        } else "multipleOf" === n.kind ? e.data % n.value !== BigInt(0) && (t = this._getOrReturnCtx(e, t), $n(t, {
          code: Tn.not_multiple_of,
          multipleOf: n.value,
          message: n.message
        }), r.dirty()) : vn.assertNever(n);
        return {
          status: r.value,
          value: e.data
        };
      }
      _getInvalidInput(e) {
        const t = this._getOrReturnCtx(e);
        return $n(t, {
          code: Tn.invalid_type,
          expected: En.bigint,
          received: t.parsedType
        }), Mn;
      }
      gte(e, t) {
        return this.setLimit("min", e, !0, An.toString(t));
      }
      gt(e, t) {
        return this.setLimit("min", e, !1, An.toString(t));
      }
      lte(e, t) {
        return this.setLimit("max", e, !0, An.toString(t));
      }
      lt(e, t) {
        return this.setLimit("max", e, !1, An.toString(t));
      }
      setLimit(e, t, r, n) {
        return new ys({
          ...this._def,
          checks: [...this._def.checks, {
            kind: e,
            value: t,
            inclusive: r,
            message: An.toString(n)
          }]
        });
      }
      _addCheck(e) {
        return new ys({
          ...this._def,
          checks: [...this._def.checks, e]
        });
      }
      positive(e) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: An.toString(e)
        });
      }
      negative(e) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: An.toString(e)
        });
      }
      nonpositive(e) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: An.toString(e)
        });
      }
      nonnegative(e) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: An.toString(e)
        });
      }
      multipleOf(e, t) {
        return this._addCheck({
          kind: "multipleOf",
          value: e,
          message: An.toString(t)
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
    ys.create = e => new ys({
      checks: [],
      typeName: Xs.ZodBigInt,
      coerce: e?.coerce ?? !1,
      ...Ln(e)
    });
    class _s extends Vn {
      _parse(e) {
        this._def.coerce && (e.data = Boolean(e.data));
        if (this._getType(e) !== En.boolean) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.boolean,
            received: t.parsedType
          }), Mn;
        }
        return jn(e.data);
      }
    }
    _s.create = e => new _s({
      typeName: Xs.ZodBoolean,
      coerce: e?.coerce || !1,
      ...Ln(e)
    });
    class vs extends Vn {
      _parse(e) {
        this._def.coerce && (e.data = new Date(e.data));
        if (this._getType(e) !== En.date) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.date,
            received: t.parsedType
          }), Mn;
        }
        if (Number.isNaN(e.data.getTime())) {
          return $n(this._getOrReturnCtx(e), {
            code: Tn.invalid_date
          }), Mn;
        }
        const t = new Nn();
        let r;
        for (const n of this._def.checks) "min" === n.kind ? e.data.getTime() < n.value && (r = this._getOrReturnCtx(e, r), $n(r, {
          code: Tn.too_small,
          message: n.message,
          inclusive: !0,
          exact: !1,
          minimum: n.value,
          type: "date"
        }), t.dirty()) : "max" === n.kind ? e.data.getTime() > n.value && (r = this._getOrReturnCtx(e, r), $n(r, {
          code: Tn.too_big,
          message: n.message,
          inclusive: !0,
          exact: !1,
          maximum: n.value,
          type: "date"
        }), t.dirty()) : vn.assertNever(n);
        return {
          status: t.value,
          value: new Date(e.data.getTime())
        };
      }
      _addCheck(e) {
        return new vs({
          ...this._def,
          checks: [...this._def.checks, e]
        });
      }
      min(e, t) {
        return this._addCheck({
          kind: "min",
          value: e.getTime(),
          message: An.toString(t)
        });
      }
      max(e, t) {
        return this._addCheck({
          kind: "max",
          value: e.getTime(),
          message: An.toString(t)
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
    vs.create = e => new vs({
      checks: [],
      coerce: e?.coerce || !1,
      typeName: Xs.ZodDate,
      ...Ln(e)
    });
    class ws extends Vn {
      _parse(e) {
        if (this._getType(e) !== En.symbol) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.symbol,
            received: t.parsedType
          }), Mn;
        }
        return jn(e.data);
      }
    }
    ws.create = e => new ws({
      typeName: Xs.ZodSymbol,
      ...Ln(e)
    });
    class bs extends Vn {
      _parse(e) {
        if (this._getType(e) !== En.undefined) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.undefined,
            received: t.parsedType
          }), Mn;
        }
        return jn(e.data);
      }
    }
    bs.create = e => new bs({
      typeName: Xs.ZodUndefined,
      ...Ln(e)
    });
    class Ss extends Vn {
      _parse(e) {
        if (this._getType(e) !== En.null) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.null,
            received: t.parsedType
          }), Mn;
        }
        return jn(e.data);
      }
    }
    Ss.create = e => new Ss({
      typeName: Xs.ZodNull,
      ...Ln(e)
    });
    class ks extends Vn {
      constructor() {
        super(...arguments), this._any = !0;
      }
      _parse(e) {
        return jn(e.data);
      }
    }
    ks.create = e => new ks({
      typeName: Xs.ZodAny,
      ...Ln(e)
    });
    class Es extends Vn {
      constructor() {
        super(...arguments), this._unknown = !0;
      }
      _parse(e) {
        return jn(e.data);
      }
    }
    Es.create = e => new Es({
      typeName: Xs.ZodUnknown,
      ...Ln(e)
    });
    class xs extends Vn {
      _parse(e) {
        const t = this._getOrReturnCtx(e);
        return $n(t, {
          code: Tn.invalid_type,
          expected: En.never,
          received: t.parsedType
        }), Mn;
      }
    }
    xs.create = e => new xs({
      typeName: Xs.ZodNever,
      ...Ln(e)
    });
    class Ts extends Vn {
      _parse(e) {
        if (this._getType(e) !== En.undefined) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.void,
            received: t.parsedType
          }), Mn;
        }
        return jn(e.data);
      }
    }
    Ts.create = e => new Ts({
      typeName: Xs.ZodVoid,
      ...Ln(e)
    });
    class Is extends Vn {
      _parse(e) {
        const {
            ctx: t,
            status: r
          } = this._processInputParams(e),
          n = this._def;
        if (t.parsedType !== En.array) return $n(t, {
          code: Tn.invalid_type,
          expected: En.array,
          received: t.parsedType
        }), Mn;
        if (null !== n.exactLength) {
          const e = t.data.length > n.exactLength.value,
            s = t.data.length < n.exactLength.value;
          (e || s) && ($n(t, {
            code: e ? Tn.too_big : Tn.too_small,
            minimum: s ? n.exactLength.value : void 0,
            maximum: e ? n.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: n.exactLength.message
          }), r.dirty());
        }
        if (null !== n.minLength && t.data.length < n.minLength.value && ($n(t, {
          code: Tn.too_small,
          minimum: n.minLength.value,
          type: "array",
          inclusive: !0,
          exact: !1,
          message: n.minLength.message
        }), r.dirty()), null !== n.maxLength && t.data.length > n.maxLength.value && ($n(t, {
          code: Tn.too_big,
          maximum: n.maxLength.value,
          type: "array",
          inclusive: !0,
          exact: !1,
          message: n.maxLength.message
        }), r.dirty()), t.common.async) return Promise.all([...t.data].map((e, r) => n.type._parseAsync(new Bn(t, e, t.path, r)))).then(e => Nn.mergeArray(r, e));
        const s = [...t.data].map((e, r) => n.type._parseSync(new Bn(t, e, t.path, r)));
        return Nn.mergeArray(r, s);
      }
      get element() {
        return this._def.type;
      }
      min(e, t) {
        return new Is({
          ...this._def,
          minLength: {
            value: e,
            message: An.toString(t)
          }
        });
      }
      max(e, t) {
        return new Is({
          ...this._def,
          maxLength: {
            value: e,
            message: An.toString(t)
          }
        });
      }
      length(e, t) {
        return new Is({
          ...this._def,
          exactLength: {
            value: e,
            message: An.toString(t)
          }
        });
      }
      nonempty(e) {
        return this.min(1, e);
      }
    }
    function Ps(e) {
      if (e instanceof Os) {
        const t = {};
        for (const r in e.shape) {
          const n = e.shape[r];
          t[r] = Ls.create(Ps(n));
        }
        return new Os({
          ...e._def,
          shape: () => t
        });
      }
      return e instanceof Is ? new Is({
        ...e._def,
        type: Ps(e.element)
      }) : e instanceof Ls ? Ls.create(Ps(e.unwrap())) : e instanceof Vs ? Vs.create(Ps(e.unwrap())) : e instanceof $s ? $s.create(e.items.map(e => Ps(e))) : e;
    }
    Is.create = (e, t) => new Is({
      type: e,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Xs.ZodArray,
      ...Ln(t)
    });
    class Os extends Vn {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const e = this._def.shape(),
          t = vn.objectKeys(e);
        return this._cached = {
          shape: e,
          keys: t
        }, this._cached;
      }
      _parse(e) {
        if (this._getType(e) !== En.object) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.object,
            received: t.parsedType
          }), Mn;
        }
        const {
            status: t,
            ctx: r
          } = this._processInputParams(e),
          {
            shape: n,
            keys: s
          } = this._getCached(),
          o = [];
        if (!(this._def.catchall instanceof xs && "strip" === this._def.unknownKeys)) for (const e in r.data) s.includes(e) || o.push(e);
        const i = [];
        for (const e of s) {
          const t = n[e],
            s = r.data[e];
          i.push({
            key: {
              status: "valid",
              value: e
            },
            value: t._parse(new Bn(r, s, r.path, e)),
            alwaysSet: e in r.data
          });
        }
        if (this._def.catchall instanceof xs) {
          const e = this._def.unknownKeys;
          if ("passthrough" === e) for (const e of o) i.push({
            key: {
              status: "valid",
              value: e
            },
            value: {
              status: "valid",
              value: r.data[e]
            }
          });else if ("strict" === e) o.length > 0 && ($n(r, {
            code: Tn.unrecognized_keys,
            keys: o
          }), t.dirty());else if ("strip" !== e) throw new Error("Internal ZodObject error: invalid unknownKeys value.");
        } else {
          const e = this._def.catchall;
          for (const t of o) {
            const n = r.data[t];
            i.push({
              key: {
                status: "valid",
                value: t
              },
              value: e._parse(new Bn(r, n, r.path, t)),
              alwaysSet: t in r.data
            });
          }
        }
        return r.common.async ? Promise.resolve().then(async () => {
          const e = [];
          for (const t of i) {
            const r = await t.key,
              n = await t.value;
            e.push({
              key: r,
              value: n,
              alwaysSet: t.alwaysSet
            });
          }
          return e;
        }).then(e => Nn.mergeObjectSync(t, e)) : Nn.mergeObjectSync(t, i);
      }
      get shape() {
        return this._def.shape();
      }
      strict(e) {
        return An.errToObj, new Os({
          ...this._def,
          unknownKeys: "strict",
          ...(void 0 !== e ? {
            errorMap: (t, r) => {
              const n = this._def.errorMap?.(t, r).message ?? r.defaultError;
              return "unrecognized_keys" === t.code ? {
                message: An.errToObj(e).message ?? n
              } : {
                message: n
              };
            }
          } : {})
        });
      }
      strip() {
        return new Os({
          ...this._def,
          unknownKeys: "strip"
        });
      }
      passthrough() {
        return new Os({
          ...this._def,
          unknownKeys: "passthrough"
        });
      }
      extend(e) {
        return new Os({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...e
          })
        });
      }
      merge(e) {
        return new Os({
          unknownKeys: e._def.unknownKeys,
          catchall: e._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...e._def.shape()
          }),
          typeName: Xs.ZodObject
        });
      }
      setKey(e, t) {
        return this.augment({
          [e]: t
        });
      }
      catchall(e) {
        return new Os({
          ...this._def,
          catchall: e
        });
      }
      pick(e) {
        const t = {};
        for (const r of vn.objectKeys(e)) e[r] && this.shape[r] && (t[r] = this.shape[r]);
        return new Os({
          ...this._def,
          shape: () => t
        });
      }
      omit(e) {
        const t = {};
        for (const r of vn.objectKeys(this.shape)) e[r] || (t[r] = this.shape[r]);
        return new Os({
          ...this._def,
          shape: () => t
        });
      }
      deepPartial() {
        return Ps(this);
      }
      partial(e) {
        const t = {};
        for (const r of vn.objectKeys(this.shape)) {
          const n = this.shape[r];
          e && !e[r] ? t[r] = n : t[r] = n.optional();
        }
        return new Os({
          ...this._def,
          shape: () => t
        });
      }
      required(e) {
        const t = {};
        for (const r of vn.objectKeys(this.shape)) if (e && !e[r]) t[r] = this.shape[r];else {
          let e = this.shape[r];
          for (; e instanceof Ls;) e = e._def.innerType;
          t[r] = e;
        }
        return new Os({
          ...this._def,
          shape: () => t
        });
      }
      keyof() {
        return Fs(vn.objectKeys(this.shape));
      }
    }
    Os.create = (e, t) => new Os({
      shape: () => e,
      unknownKeys: "strip",
      catchall: xs.create(),
      typeName: Xs.ZodObject,
      ...Ln(t)
    }), Os.strictCreate = (e, t) => new Os({
      shape: () => e,
      unknownKeys: "strict",
      catchall: xs.create(),
      typeName: Xs.ZodObject,
      ...Ln(t)
    }), Os.lazycreate = (e, t) => new Os({
      shape: e,
      unknownKeys: "strip",
      catchall: xs.create(),
      typeName: Xs.ZodObject,
      ...Ln(t)
    });
    class Cs extends Vn {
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
          const r = e.map(e => new In(e.ctx.common.issues));
          return $n(t, {
            code: Tn.invalid_union,
            unionErrors: r
          }), Mn;
        }));
        {
          let e;
          const n = [];
          for (const s of r) {
            const r = {
                ...t,
                common: {
                  ...t.common,
                  issues: []
                },
                parent: null
              },
              o = s._parseSync({
                data: t.data,
                path: t.path,
                parent: r
              });
            if ("valid" === o.status) return o;
            "dirty" !== o.status || e || (e = {
              result: o,
              ctx: r
            }), r.common.issues.length && n.push(r.common.issues);
          }
          if (e) return t.common.issues.push(...e.ctx.common.issues), e.result;
          const s = n.map(e => new In(e));
          return $n(t, {
            code: Tn.invalid_union,
            unionErrors: s
          }), Mn;
        }
      }
      get options() {
        return this._def.options;
      }
    }
    Cs.create = (e, t) => new Cs({
      options: e,
      typeName: Xs.ZodUnion,
      ...Ln(t)
    });
    function As(e, t) {
      const r = xn(e),
        n = xn(t);
      if (e === t) return {
        valid: !0,
        data: e
      };
      if (r === En.object && n === En.object) {
        const r = vn.objectKeys(t),
          n = vn.objectKeys(e).filter(e => -1 !== r.indexOf(e)),
          s = {
            ...e,
            ...t
          };
        for (const r of n) {
          const n = As(e[r], t[r]);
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
      if (r === En.array && n === En.array) {
        if (e.length !== t.length) return {
          valid: !1
        };
        const r = [];
        for (let n = 0; n < e.length; n++) {
          const s = As(e[n], t[n]);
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
      return r === En.date && n === En.date && +e == +t ? {
        valid: !0,
        data: e
      } : {
        valid: !1
      };
    }
    class Rs extends Vn {
      _parse(e) {
        const {
            status: t,
            ctx: r
          } = this._processInputParams(e),
          n = (e, n) => {
            if (Dn(e) || Dn(n)) return Mn;
            const s = As(e.value, n.value);
            return s.valid ? ((Fn(e) || Fn(n)) && t.dirty(), {
              status: t.value,
              value: s.data
            }) : ($n(r, {
              code: Tn.invalid_intersection_types
            }), Mn);
          };
        return r.common.async ? Promise.all([this._def.left._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        }), this._def.right._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        })]).then(([e, t]) => n(e, t)) : n(this._def.left._parseSync({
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
    Rs.create = (e, t, r) => new Rs({
      left: e,
      right: t,
      typeName: Xs.ZodIntersection,
      ...Ln(r)
    });
    class $s extends Vn {
      _parse(e) {
        const {
          status: t,
          ctx: r
        } = this._processInputParams(e);
        if (r.parsedType !== En.array) return $n(r, {
          code: Tn.invalid_type,
          expected: En.array,
          received: r.parsedType
        }), Mn;
        if (r.data.length < this._def.items.length) return $n(r, {
          code: Tn.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Mn;
        !this._def.rest && r.data.length > this._def.items.length && ($n(r, {
          code: Tn.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), t.dirty());
        const n = [...r.data].map((e, t) => {
          const n = this._def.items[t] || this._def.rest;
          return n ? n._parse(new Bn(r, e, r.path, t)) : null;
        }).filter(e => !!e);
        return r.common.async ? Promise.all(n).then(e => Nn.mergeArray(t, e)) : Nn.mergeArray(t, n);
      }
      get items() {
        return this._def.items;
      }
      rest(e) {
        return new $s({
          ...this._def,
          rest: e
        });
      }
    }
    $s.create = (e, t) => {
      if (!Array.isArray(e)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new $s({
        items: e,
        typeName: Xs.ZodTuple,
        rest: null,
        ...Ln(t)
      });
    };
    class Ns extends Vn {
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
        if (r.parsedType !== En.object) return $n(r, {
          code: Tn.invalid_type,
          expected: En.object,
          received: r.parsedType
        }), Mn;
        const n = [],
          s = this._def.keyType,
          o = this._def.valueType;
        for (const e in r.data) n.push({
          key: s._parse(new Bn(r, e, r.path, e)),
          value: o._parse(new Bn(r, r.data[e], r.path, e)),
          alwaysSet: e in r.data
        });
        return r.common.async ? Nn.mergeObjectAsync(t, n) : Nn.mergeObjectSync(t, n);
      }
      get element() {
        return this._def.valueType;
      }
      static create(e, t, r) {
        return new Ns(t instanceof Vn ? {
          keyType: e,
          valueType: t,
          typeName: Xs.ZodRecord,
          ...Ln(r)
        } : {
          keyType: hs.create(),
          valueType: e,
          typeName: Xs.ZodRecord,
          ...Ln(t)
        });
      }
    }
    class Ms extends Vn {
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
        if (r.parsedType !== En.map) return $n(r, {
          code: Tn.invalid_type,
          expected: En.map,
          received: r.parsedType
        }), Mn;
        const n = this._def.keyType,
          s = this._def.valueType,
          o = [...r.data.entries()].map(([e, t], o) => ({
            key: n._parse(new Bn(r, e, r.path, [o, "key"])),
            value: s._parse(new Bn(r, t, r.path, [o, "value"]))
          }));
        if (r.common.async) {
          const e = new Map();
          return Promise.resolve().then(async () => {
            for (const r of o) {
              const n = await r.key,
                s = await r.value;
              if ("aborted" === n.status || "aborted" === s.status) return Mn;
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
          for (const r of o) {
            const n = r.key,
              s = r.value;
            if ("aborted" === n.status || "aborted" === s.status) return Mn;
            "dirty" !== n.status && "dirty" !== s.status || t.dirty(), e.set(n.value, s.value);
          }
          return {
            status: t.value,
            value: e
          };
        }
      }
    }
    Ms.create = (e, t, r) => new Ms({
      valueType: t,
      keyType: e,
      typeName: Xs.ZodMap,
      ...Ln(r)
    });
    class Js extends Vn {
      _parse(e) {
        const {
          status: t,
          ctx: r
        } = this._processInputParams(e);
        if (r.parsedType !== En.set) return $n(r, {
          code: Tn.invalid_type,
          expected: En.set,
          received: r.parsedType
        }), Mn;
        const n = this._def;
        null !== n.minSize && r.data.size < n.minSize.value && ($n(r, {
          code: Tn.too_small,
          minimum: n.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: n.minSize.message
        }), t.dirty()), null !== n.maxSize && r.data.size > n.maxSize.value && ($n(r, {
          code: Tn.too_big,
          maximum: n.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: n.maxSize.message
        }), t.dirty());
        const s = this._def.valueType;
        function o(e) {
          const r = new Set();
          for (const n of e) {
            if ("aborted" === n.status) return Mn;
            "dirty" === n.status && t.dirty(), r.add(n.value);
          }
          return {
            status: t.value,
            value: r
          };
        }
        const i = [...r.data.values()].map((e, t) => s._parse(new Bn(r, e, r.path, t)));
        return r.common.async ? Promise.all(i).then(e => o(e)) : o(i);
      }
      min(e, t) {
        return new Js({
          ...this._def,
          minSize: {
            value: e,
            message: An.toString(t)
          }
        });
      }
      max(e, t) {
        return new Js({
          ...this._def,
          maxSize: {
            value: e,
            message: An.toString(t)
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
    Js.create = (e, t) => new Js({
      valueType: e,
      minSize: null,
      maxSize: null,
      typeName: Xs.ZodSet,
      ...Ln(t)
    });
    class js extends Vn {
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
    js.create = (e, t) => new js({
      getter: e,
      typeName: Xs.ZodLazy,
      ...Ln(t)
    });
    class Ds extends Vn {
      _parse(e) {
        if (e.data !== this._def.value) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            received: t.data,
            code: Tn.invalid_literal,
            expected: this._def.value
          }), Mn;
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
    function Fs(e, t) {
      return new qs({
        values: e,
        typeName: Xs.ZodEnum,
        ...Ln(t)
      });
    }
    Ds.create = (e, t) => new Ds({
      value: e,
      typeName: Xs.ZodLiteral,
      ...Ln(t)
    });
    class qs extends Vn {
      _parse(e) {
        if ("string" != typeof e.data) {
          const t = this._getOrReturnCtx(e),
            r = this._def.values;
          return $n(t, {
            expected: vn.joinValues(r),
            received: t.parsedType,
            code: Tn.invalid_type
          }), Mn;
        }
        if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
          const t = this._getOrReturnCtx(e),
            r = this._def.values;
          return $n(t, {
            received: t.data,
            code: Tn.invalid_enum_value,
            options: r
          }), Mn;
        }
        return jn(e.data);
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
        return qs.create(e, {
          ...this._def,
          ...t
        });
      }
      exclude(e, t = this._def) {
        return qs.create(this.options.filter(t => !e.includes(t)), {
          ...this._def,
          ...t
        });
      }
    }
    qs.create = Fs;
    class Us extends Vn {
      _parse(e) {
        const t = vn.getValidEnumValues(this._def.values),
          r = this._getOrReturnCtx(e);
        if (r.parsedType !== En.string && r.parsedType !== En.number) {
          const e = vn.objectValues(t);
          return $n(r, {
            expected: vn.joinValues(e),
            received: r.parsedType,
            code: Tn.invalid_type
          }), Mn;
        }
        if (this._cache || (this._cache = new Set(vn.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
          const e = vn.objectValues(t);
          return $n(r, {
            received: r.data,
            code: Tn.invalid_enum_value,
            options: e
          }), Mn;
        }
        return jn(e.data);
      }
      get enum() {
        return this._def.values;
      }
    }
    Us.create = (e, t) => new Us({
      values: e,
      typeName: Xs.ZodNativeEnum,
      ...Ln(t)
    });
    class Bs extends Vn {
      unwrap() {
        return this._def.type;
      }
      _parse(e) {
        const {
          ctx: t
        } = this._processInputParams(e);
        if (t.parsedType !== En.promise && !1 === t.common.async) return $n(t, {
          code: Tn.invalid_type,
          expected: En.promise,
          received: t.parsedType
        }), Mn;
        const r = t.parsedType === En.promise ? t.data : Promise.resolve(t.data);
        return jn(r.then(e => this._def.type.parseAsync(e, {
          path: t.path,
          errorMap: t.common.contextualErrorMap
        })));
      }
    }
    Bs.create = (e, t) => new Bs({
      type: e,
      typeName: Xs.ZodPromise,
      ...Ln(t)
    });
    class zs extends Vn {
      innerType() {
        return this._def.schema;
      }
      sourceType() {
        return this._def.schema._def.typeName === Xs.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
      }
      _parse(e) {
        const {
            status: t,
            ctx: r
          } = this._processInputParams(e),
          n = this._def.effect || null,
          s = {
            addIssue: e => {
              $n(r, e), e.fatal ? t.abort() : t.dirty();
            },
            get path() {
              return r.path;
            }
          };
        if (s.addIssue = s.addIssue.bind(s), "preprocess" === n.type) {
          const e = n.transform(r.data, s);
          if (r.common.async) return Promise.resolve(e).then(async e => {
            if ("aborted" === t.value) return Mn;
            const n = await this._def.schema._parseAsync({
              data: e,
              path: r.path,
              parent: r
            });
            return "aborted" === n.status ? Mn : "dirty" === n.status || "dirty" === t.value ? Jn(n.value) : n;
          });
          {
            if ("aborted" === t.value) return Mn;
            const n = this._def.schema._parseSync({
              data: e,
              path: r.path,
              parent: r
            });
            return "aborted" === n.status ? Mn : "dirty" === n.status || "dirty" === t.value ? Jn(n.value) : n;
          }
        }
        if ("refinement" === n.type) {
          const e = e => {
            const t = n.refinement(e, s);
            if (r.common.async) return Promise.resolve(t);
            if (t instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return e;
          };
          if (!1 === r.common.async) {
            const n = this._def.schema._parseSync({
              data: r.data,
              path: r.path,
              parent: r
            });
            return "aborted" === n.status ? Mn : ("dirty" === n.status && t.dirty(), e(n.value), {
              status: t.value,
              value: n.value
            });
          }
          return this._def.schema._parseAsync({
            data: r.data,
            path: r.path,
            parent: r
          }).then(r => "aborted" === r.status ? Mn : ("dirty" === r.status && t.dirty(), e(r.value).then(() => ({
            status: t.value,
            value: r.value
          }))));
        }
        if ("transform" === n.type) {
          if (!1 === r.common.async) {
            const e = this._def.schema._parseSync({
              data: r.data,
              path: r.path,
              parent: r
            });
            if (!qn(e)) return Mn;
            const o = n.transform(e.value, s);
            if (o instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: t.value,
              value: o
            };
          }
          return this._def.schema._parseAsync({
            data: r.data,
            path: r.path,
            parent: r
          }).then(e => qn(e) ? Promise.resolve(n.transform(e.value, s)).then(e => ({
            status: t.value,
            value: e
          })) : Mn);
        }
        vn.assertNever(n);
      }
    }
    zs.create = (e, t, r) => new zs({
      schema: e,
      typeName: Xs.ZodEffects,
      effect: t,
      ...Ln(r)
    }), zs.createWithPreprocess = (e, t, r) => new zs({
      schema: t,
      effect: {
        type: "preprocess",
        transform: e
      },
      typeName: Xs.ZodEffects,
      ...Ln(r)
    });
    class Ls extends Vn {
      _parse(e) {
        return this._getType(e) === En.undefined ? jn(void 0) : this._def.innerType._parse(e);
      }
      unwrap() {
        return this._def.innerType;
      }
    }