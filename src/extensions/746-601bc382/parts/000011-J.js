class J extends T {
      _parse(e) {
        this._def.coerce && (e.data = String(e.data));
        if (this._getType(e) !== r.string) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.string,
            received: t.parsedType
          }), _;
        }
        const t = new f();
        let s;
        for (const r of this._def.checks) if ("min" === r.kind) e.data.length < r.value && (s = this._getOrReturnCtx(e, s), m(s, {
          code: d.too_small,
          minimum: r.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: r.message
        }), t.dirty());else if ("max" === r.kind) e.data.length > r.value && (s = this._getOrReturnCtx(e, s), m(s, {
          code: d.too_big,
          maximum: r.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: r.message
        }), t.dirty());else if ("length" === r.kind) {
          const a = e.data.length > r.value,
            n = e.data.length < r.value;
          (a || n) && (s = this._getOrReturnCtx(e, s), a ? m(s, {
            code: d.too_big,
            maximum: r.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: r.message
          }) : n && m(s, {
            code: d.too_small,
            minimum: r.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: r.message
          }), t.dirty());
        } else if ("email" === r.kind) R.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "email",
          code: d.invalid_string,
          message: r.message
        }), t.dirty());else if ("emoji" === r.kind) $ || ($ = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), $.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "emoji",
          code: d.invalid_string,
          message: r.message
        }), t.dirty());else if ("uuid" === r.kind) S.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "uuid",
          code: d.invalid_string,
          message: r.message
        }), t.dirty());else if ("nanoid" === r.kind) j.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "nanoid",
          code: d.invalid_string,
          message: r.message
        }), t.dirty());else if ("cuid" === r.kind) C.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "cuid",
          code: d.invalid_string,
          message: r.message
        }), t.dirty());else if ("cuid2" === r.kind) N.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "cuid2",
          code: d.invalid_string,
          message: r.message
        }), t.dirty());else if ("ulid" === r.kind) A.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "ulid",
          code: d.invalid_string,
          message: r.message
        }), t.dirty());else if ("url" === r.kind) try {
          new URL(e.data);
        } catch {
          s = this._getOrReturnCtx(e, s), m(s, {
            validation: "url",
            code: d.invalid_string,
            message: r.message
          }), t.dirty();
        } else if ("regex" === r.kind) {
          r.regex.lastIndex = 0;
          r.regex.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
            validation: "regex",
            code: d.invalid_string,
            message: r.message
          }), t.dirty());
        } else if ("trim" === r.kind) e.data = e.data.trim();else if ("includes" === r.kind) e.data.includes(r.value, r.position) || (s = this._getOrReturnCtx(e, s), m(s, {
          code: d.invalid_string,
          validation: {
            includes: r.value,
            position: r.position
          },
          message: r.message
        }), t.dirty());else if ("toLowerCase" === r.kind) e.data = e.data.toLowerCase();else if ("toUpperCase" === r.kind) e.data = e.data.toUpperCase();else if ("startsWith" === r.kind) e.data.startsWith(r.value) || (s = this._getOrReturnCtx(e, s), m(s, {
          code: d.invalid_string,
          validation: {
            startsWith: r.value
          },
          message: r.message
        }), t.dirty());else if ("endsWith" === r.kind) e.data.endsWith(r.value) || (s = this._getOrReturnCtx(e, s), m(s, {
          code: d.invalid_string,
          validation: {
            endsWith: r.value
          },
          message: r.message
        }), t.dirty());else if ("datetime" === r.kind) {
          B(r).test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
            code: d.invalid_string,
            validation: "datetime",
            message: r.message
          }), t.dirty());
        } else if ("date" === r.kind) {
          K.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
            code: d.invalid_string,
            validation: "date",
            message: r.message
          }), t.dirty());
        } else if ("time" === r.kind) {
          new RegExp(`^${U(r)}$`).test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
            code: d.invalid_string,
            validation: "time",
            message: r.message
          }), t.dirty());
        } else "duration" === r.kind ? E.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "duration",
          code: d.invalid_string,
          message: r.message
        }), t.dirty()) : "ip" === r.kind ? (n = e.data, ("v4" !== (i = r.version) && i || !P.test(n)) && ("v6" !== i && i || !L.test(n)) && (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "ip",
          code: d.invalid_string,
          message: r.message
        }), t.dirty())) : "jwt" === r.kind ? W(e.data, r.alg) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "jwt",
          code: d.invalid_string,
          message: r.message
        }), t.dirty()) : "cidr" === r.kind ? q(e.data, r.version) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "cidr",
          code: d.invalid_string,
          message: r.message
        }), t.dirty()) : "base64" === r.kind ? M.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "base64",
          code: d.invalid_string,
          message: r.message
        }), t.dirty()) : "base64url" === r.kind ? D.test(e.data) || (s = this._getOrReturnCtx(e, s), m(s, {
          validation: "base64url",
          code: d.invalid_string,
          message: r.message
        }), t.dirty()) : a.assertNever(r);
        var n, i;
        return {
          status: t.value,
          value: e.data
        };
      }
      _regex(e, t, s) {
        return this.refinement(t => e.test(t), {
          validation: t,
          code: d.invalid_string,
          ...h.errToObj(s)
        });
      }
      _addCheck(e) {
        return new J({
          ...this._def,
          checks: [...this._def.checks, e]
        });
      }
      email(e) {
        return this._addCheck({
          kind: "email",
          ...h.errToObj(e)
        });
      }
      url(e) {
        return this._addCheck({
          kind: "url",
          ...h.errToObj(e)
        });
      }
      emoji(e) {
        return this._addCheck({
          kind: "emoji",
          ...h.errToObj(e)
        });
      }
      uuid(e) {
        return this._addCheck({
          kind: "uuid",
          ...h.errToObj(e)
        });
      }
      nanoid(e) {
        return this._addCheck({
          kind: "nanoid",
          ...h.errToObj(e)
        });
      }
      cuid(e) {
        return this._addCheck({
          kind: "cuid",
          ...h.errToObj(e)
        });
      }
      cuid2(e) {
        return this._addCheck({
          kind: "cuid2",
          ...h.errToObj(e)
        });
      }
      ulid(e) {
        return this._addCheck({
          kind: "ulid",
          ...h.errToObj(e)
        });
      }
      base64(e) {
        return this._addCheck({
          kind: "base64",
          ...h.errToObj(e)
        });
      }
      base64url(e) {
        return this._addCheck({
          kind: "base64url",
          ...h.errToObj(e)
        });
      }
      jwt(e) {
        return this._addCheck({
          kind: "jwt",
          ...h.errToObj(e)
        });
      }
      ip(e) {
        return this._addCheck({
          kind: "ip",
          ...h.errToObj(e)
        });
      }
      cidr(e) {
        return this._addCheck({
          kind: "cidr",
          ...h.errToObj(e)
        });
      }
      datetime(e) {
        return "string" == typeof e ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: e
        }) : this._addCheck({
          kind: "datetime",
          precision: void 0 === e?.precision ? null : e?.precision,
          offset: e?.offset ?? !1,
          local: e?.local ?? !1,
          ...h.errToObj(e?.message)
        });
      }
      date(e) {
        return this._addCheck({
          kind: "date",
          message: e
        });
      }
      time(e) {
        return "string" == typeof e ? this._addCheck({
          kind: "time",
          precision: null,
          message: e
        }) : this._addCheck({
          kind: "time",
          precision: void 0 === e?.precision ? null : e?.precision,
          ...h.errToObj(e?.message)
        });
      }
      duration(e) {
        return this._addCheck({
          kind: "duration",
          ...h.errToObj(e)
        });
      }
      regex(e, t) {
        return this._addCheck({
          kind: "regex",
          regex: e,
          ...h.errToObj(t)
        });
      }
      includes(e, t) {
        return this._addCheck({
          kind: "includes",
          value: e,
          position: t?.position,
          ...h.errToObj(t?.message)
        });
      }
      startsWith(e, t) {
        return this._addCheck({
          kind: "startsWith",
          value: e,
          ...h.errToObj(t)
        });
      }
      endsWith(e, t) {
        return this._addCheck({
          kind: "endsWith",
          value: e,
          ...h.errToObj(t)
        });
      }
      min(e, t) {
        return this._addCheck({
          kind: "min",
          value: e,
          ...h.errToObj(t)
        });
      }
      max(e, t) {
        return this._addCheck({
          kind: "max",
          value: e,
          ...h.errToObj(t)
        });
      }
      length(e, t) {
        return this._addCheck({
          kind: "length",
          value: e,
          ...h.errToObj(t)
        });
      }
      nonempty(e) {
        return this.min(1, h.errToObj(e));
      }
      trim() {
        return new J({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        });
      }
      toLowerCase() {
        return new J({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        });
      }
      toUpperCase() {
        return new J({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        });
      }
      get isDatetime() {
        return !!this._def.checks.find(e => "datetime" === e.kind);
      }
      get isDate() {
        return !!this._def.checks.find(e => "date" === e.kind);
      }
      get isTime() {
        return !!this._def.checks.find(e => "time" === e.kind);
      }
      get isDuration() {
        return !!this._def.checks.find(e => "duration" === e.kind);
      }
      get isEmail() {
        return !!this._def.checks.find(e => "email" === e.kind);
      }
      get isURL() {
        return !!this._def.checks.find(e => "url" === e.kind);
      }
      get isEmoji() {
        return !!this._def.checks.find(e => "emoji" === e.kind);
      }
      get isUUID() {
        return !!this._def.checks.find(e => "uuid" === e.kind);
      }
      get isNANOID() {
        return !!this._def.checks.find(e => "nanoid" === e.kind);
      }
      get isCUID() {
        return !!this._def.checks.find(e => "cuid" === e.kind);
      }
      get isCUID2() {
        return !!this._def.checks.find(e => "cuid2" === e.kind);
      }
      get isULID() {
        return !!this._def.checks.find(e => "ulid" === e.kind);
      }
      get isIP() {
        return !!this._def.checks.find(e => "ip" === e.kind);
      }
      get isCIDR() {
        return !!this._def.checks.find(e => "cidr" === e.kind);
      }
      get isBase64() {
        return !!this._def.checks.find(e => "base64" === e.kind);
      }
      get isBase64url() {
        return !!this._def.checks.find(e => "base64url" === e.kind);
      }
      get minLength() {
        let e = null;
        for (const t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return e;
      }
      get maxLength() {
        let e = null;
        for (const t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return e;
      }
    }
    function H(e, t) {
      const s = (e.toString().split(".")[1] || "").length,
        a = (t.toString().split(".")[1] || "").length,
        n = s > a ? s : a;
      return Number.parseInt(e.toFixed(n).replace(".", "")) % Number.parseInt(t.toFixed(n).replace(".", "")) / 10 ** n;
    }
    J.create = e => new J({
      checks: [],
      typeName: Ie.ZodString,
      coerce: e?.coerce ?? !1,
      ...O(e)
    });
    class Y extends T {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
      }
      _parse(e) {
        this._def.coerce && (e.data = Number(e.data));
        if (this._getType(e) !== r.number) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.number,
            received: t.parsedType
          }), _;
        }
        let t;
        const s = new f();
        for (const n of this._def.checks) if ("int" === n.kind) a.isInteger(e.data) || (t = this._getOrReturnCtx(e, t), m(t, {
          code: d.invalid_type,
          expected: "integer",
          received: "float",
          message: n.message
        }), s.dirty());else if ("min" === n.kind) {
          (n.inclusive ? e.data < n.value : e.data <= n.value) && (t = this._getOrReturnCtx(e, t), m(t, {
            code: d.too_small,
            minimum: n.value,
            type: "number",
            inclusive: n.inclusive,
            exact: !1,
            message: n.message
          }), s.dirty());
        } else if ("max" === n.kind) {
          (n.inclusive ? e.data > n.value : e.data >= n.value) && (t = this._getOrReturnCtx(e, t), m(t, {
            code: d.too_big,
            maximum: n.value,
            type: "number",
            inclusive: n.inclusive,
            exact: !1,
            message: n.message
          }), s.dirty());
        } else "multipleOf" === n.kind ? 0 !== H(e.data, n.value) && (t = this._getOrReturnCtx(e, t), m(t, {
          code: d.not_multiple_of,
          multipleOf: n.value,
          message: n.message
        }), s.dirty()) : "finite" === n.kind ? Number.isFinite(e.data) || (t = this._getOrReturnCtx(e, t), m(t, {
          code: d.not_finite,
          message: n.message
        }), s.dirty()) : a.assertNever(n);
        return {
          status: s.value,
          value: e.data
        };
      }
      gte(e, t) {
        return this.setLimit("min", e, !0, h.toString(t));
      }
      gt(e, t) {
        return this.setLimit("min", e, !1, h.toString(t));
      }
      lte(e, t) {
        return this.setLimit("max", e, !0, h.toString(t));
      }
      lt(e, t) {
        return this.setLimit("max", e, !1, h.toString(t));
      }
      setLimit(e, t, s, a) {
        return new Y({
          ...this._def,
          checks: [...this._def.checks, {
            kind: e,
            value: t,
            inclusive: s,
            message: h.toString(a)
          }]
        });
      }
      _addCheck(e) {
        return new Y({
          ...this._def,
          checks: [...this._def.checks, e]
        });
      }
      int(e) {
        return this._addCheck({
          kind: "int",
          message: h.toString(e)
        });
      }
      positive(e) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: h.toString(e)
        });
      }
      negative(e) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: h.toString(e)
        });
      }
      nonpositive(e) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: h.toString(e)
        });
      }
      nonnegative(e) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: h.toString(e)
        });
      }
      multipleOf(e, t) {
        return this._addCheck({
          kind: "multipleOf",
          value: e,
          message: h.toString(t)
        });
      }
      finite(e) {
        return this._addCheck({
          kind: "finite",
          message: h.toString(e)
        });
      }
      safe(e) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: h.toString(e)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: h.toString(e)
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
        return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && a.isInteger(e.value));
      }
      get isFinite() {
        let e = null,
          t = null;
        for (const s of this._def.checks) {
          if ("finite" === s.kind || "int" === s.kind || "multipleOf" === s.kind) return !0;
          "min" === s.kind ? (null === t || s.value > t) && (t = s.value) : "max" === s.kind && (null === e || s.value < e) && (e = s.value);
        }
        return Number.isFinite(t) && Number.isFinite(e);
      }
    }
    Y.create = e => new Y({
      checks: [],
      typeName: Ie.ZodNumber,
      coerce: e?.coerce || !1,
      ...O(e)
    });
    class G extends T {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte;
      }
      _parse(e) {
        if (this._def.coerce) try {
          e.data = BigInt(e.data);
        } catch {
          return this._getInvalidInput(e);
        }
        if (this._getType(e) !== r.bigint) return this._getInvalidInput(e);
        let t;
        const s = new f();
        for (const n of this._def.checks) if ("min" === n.kind) {
          (n.inclusive ? e.data < n.value : e.data <= n.value) && (t = this._getOrReturnCtx(e, t), m(t, {
            code: d.too_small,
            type: "bigint",
            minimum: n.value,
            inclusive: n.inclusive,
            message: n.message
          }), s.dirty());
        } else if ("max" === n.kind) {
          (n.inclusive ? e.data > n.value : e.data >= n.value) && (t = this._getOrReturnCtx(e, t), m(t, {
            code: d.too_big,
            type: "bigint",
            maximum: n.value,
            inclusive: n.inclusive,
            message: n.message
          }), s.dirty());
        } else "multipleOf" === n.kind ? e.data % n.value !== BigInt(0) && (t = this._getOrReturnCtx(e, t), m(t, {
          code: d.not_multiple_of,
          multipleOf: n.value,
          message: n.message
        }), s.dirty()) : a.assertNever(n);
        return {
          status: s.value,
          value: e.data
        };
      }
      _getInvalidInput(e) {
        const t = this._getOrReturnCtx(e);
        return m(t, {
          code: d.invalid_type,
          expected: r.bigint,
          received: t.parsedType
        }), _;
      }
      gte(e, t) {
        return this.setLimit("min", e, !0, h.toString(t));
      }
      gt(e, t) {
        return this.setLimit("min", e, !1, h.toString(t));
      }
      lte(e, t) {
        return this.setLimit("max", e, !0, h.toString(t));
      }
      lt(e, t) {
        return this.setLimit("max", e, !1, h.toString(t));
      }
      setLimit(e, t, s, a) {
        return new G({
          ...this._def,
          checks: [...this._def.checks, {
            kind: e,
            value: t,
            inclusive: s,
            message: h.toString(a)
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
          message: h.toString(e)
        });
      }
      negative(e) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: h.toString(e)
        });
      }
      nonpositive(e) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: h.toString(e)
        });
      }
      nonnegative(e) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: h.toString(e)
        });
      }
      multipleOf(e, t) {
        return this._addCheck({
          kind: "multipleOf",
          value: e,
          message: h.toString(t)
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
      typeName: Ie.ZodBigInt,
      coerce: e?.coerce ?? !1,
      ...O(e)
    });
    class X extends T {
      _parse(e) {
        this._def.coerce && (e.data = Boolean(e.data));
        if (this._getType(e) !== r.boolean) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.boolean,
            received: t.parsedType
          }), _;
        }
        return g(e.data);
      }
    }
    X.create = e => new X({
      typeName: Ie.ZodBoolean,
      coerce: e?.coerce || !1,
      ...O(e)
    });
    class Q extends T {
      _parse(e) {
        this._def.coerce && (e.data = new Date(e.data));
        if (this._getType(e) !== r.date) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.date,
            received: t.parsedType
          }), _;
        }
        if (Number.isNaN(e.data.getTime())) {
          return m(this._getOrReturnCtx(e), {
            code: d.invalid_date
          }), _;
        }
        const t = new f();
        let s;
        for (const n of this._def.checks) "min" === n.kind ? e.data.getTime() < n.value && (s = this._getOrReturnCtx(e, s), m(s, {
          code: d.too_small,
          message: n.message,
          inclusive: !0,
          exact: !1,
          minimum: n.value,
          type: "date"
        }), t.dirty()) : "max" === n.kind ? e.data.getTime() > n.value && (s = this._getOrReturnCtx(e, s), m(s, {
          code: d.too_big,
          message: n.message,
          inclusive: !0,
          exact: !1,
          maximum: n.value,
          type: "date"
        }), t.dirty()) : a.assertNever(n);
        return {
          status: t.value,
          value: new Date(e.data.getTime())
        };
      }
      _addCheck(e) {
        return new Q({
          ...this._def,
          checks: [...this._def.checks, e]
        });
      }
      min(e, t) {
        return this._addCheck({
          kind: "min",
          value: e.getTime(),
          message: h.toString(t)
        });
      }
      max(e, t) {
        return this._addCheck({
          kind: "max",
          value: e.getTime(),
          message: h.toString(t)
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
    Q.create = e => new Q({
      checks: [],
      coerce: e?.coerce || !1,
      typeName: Ie.ZodDate,
      ...O(e)
    });
    class ee extends T {
      _parse(e) {
        if (this._getType(e) !== r.symbol) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.symbol,
            received: t.parsedType
          }), _;
        }
        return g(e.data);
      }
    }
    ee.create = e => new ee({
      typeName: Ie.ZodSymbol,
      ...O(e)
    });
    class te extends T {
      _parse(e) {
        if (this._getType(e) !== r.undefined) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.undefined,
            received: t.parsedType
          }), _;
        }
        return g(e.data);
      }
    }
    te.create = e => new te({
      typeName: Ie.ZodUndefined,
      ...O(e)
    });
    class se extends T {
      _parse(e) {
        if (this._getType(e) !== r.null) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.null,
            received: t.parsedType
          }), _;
        }
        return g(e.data);
      }
    }
    se.create = e => new se({
      typeName: Ie.ZodNull,
      ...O(e)
    });
    class ae extends T {
      constructor() {
        super(...arguments), this._any = !0;
      }
      _parse(e) {
        return g(e.data);
      }
    }
    ae.create = e => new ae({
      typeName: Ie.ZodAny,
      ...O(e)
    });
    class ne extends T {
      constructor() {
        super(...arguments), this._unknown = !0;
      }
      _parse(e) {
        return g(e.data);
      }
    }
    ne.create = e => new ne({
      typeName: Ie.ZodUnknown,
      ...O(e)
    });
    class re extends T {
      _parse(e) {
        const t = this._getOrReturnCtx(e);
        return m(t, {
          code: d.invalid_type,
          expected: r.never,
          received: t.parsedType
        }), _;
      }
    }
    re.create = e => new re({
      typeName: Ie.ZodNever,
      ...O(e)
    });
    class ie extends T {
      _parse(e) {
        if (this._getType(e) !== r.undefined) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.void,
            received: t.parsedType
          }), _;
        }
        return g(e.data);
      }
    }
    ie.create = e => new ie({
      typeName: Ie.ZodVoid,
      ...O(e)
    });
    class de extends T {
      _parse(e) {
        const {
            ctx: t,
            status: s
          } = this._processInputParams(e),
          a = this._def;
        if (t.parsedType !== r.array) return m(t, {
          code: d.invalid_type,
          expected: r.array,
          received: t.parsedType
        }), _;
        if (null !== a.exactLength) {
          const e = t.data.length > a.exactLength.value,
            n = t.data.length < a.exactLength.value;
          (e || n) && (m(t, {
            code: e ? d.too_big : d.too_small,
            minimum: n ? a.exactLength.value : void 0,
            maximum: e ? a.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: a.exactLength.message
          }), s.dirty());
        }
        if (null !== a.minLength && t.data.length < a.minLength.value && (m(t, {
          code: d.too_small,
          minimum: a.minLength.value,
          type: "array",
          inclusive: !0,
          exact: !1,
          message: a.minLength.message
        }), s.dirty()), null !== a.maxLength && t.data.length > a.maxLength.value && (m(t, {
          code: d.too_big,
          maximum: a.maxLength.value,
          type: "array",
          inclusive: !0,
          exact: !1,
          message: a.maxLength.message
        }), s.dirty()), t.common.async) return Promise.all([...t.data].map((e, s) => a.type._parseAsync(new w(t, e, t.path, s)))).then(e => f.mergeArray(s, e));
        const n = [...t.data].map((e, s) => a.type._parseSync(new w(t, e, t.path, s)));
        return f.mergeArray(s, n);
      }
      get element() {
        return this._def.type;
      }
      min(e, t) {
        return new de({
          ...this._def,
          minLength: {
            value: e,
            message: h.toString(t)
          }
        });
      }
      max(e, t) {
        return new de({
          ...this._def,
          maxLength: {
            value: e,
            message: h.toString(t)
          }
        });
      }
      length(e, t) {
        return new de({
          ...this._def,
          exactLength: {
            value: e,
            message: h.toString(t)
          }
        });
      }
      nonempty(e) {
        return this.min(1, e);
      }
    }
    function oe(e) {
      if (e instanceof ue) {
        const t = {};
        for (const s in e.shape) {
          const a = e.shape[s];
          t[s] = we.create(oe(a));
        }
        return new ue({
          ...e._def,
          shape: () => t
        });
      }
      return e instanceof de ? new de({
        ...e._def,
        type: oe(e.element)
      }) : e instanceof we ? we.create(oe(e.unwrap())) : e instanceof Ze ? Ze.create(oe(e.unwrap())) : e instanceof pe ? pe.create(e.items.map(e => oe(e))) : e;
    }
    de.create = (e, t) => new de({
      type: e,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Ie.ZodArray,
      ...O(t)
    });
    class ue extends T {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const e = this._def.shape(),
          t = a.objectKeys(e);
        return this._cached = {
          shape: e,
          keys: t
        }, this._cached;
      }
      _parse(e) {
        if (this._getType(e) !== r.object) {
          const t = this._getOrReturnCtx(e);
          return m(t, {
            code: d.invalid_type,
            expected: r.object,
            received: t.parsedType
          }), _;
        }
        const {
            status: t,
            ctx: s
          } = this._processInputParams(e),
          {
            shape: a,
            keys: n
          } = this._getCached(),
          i = [];
        if (!(this._def.catchall instanceof re && "strip" === this._def.unknownKeys)) for (const e in s.data) n.includes(e) || i.push(e);
        const o = [];
        for (const e of n) {
          const t = a[e],
            n = s.data[e];
          o.push({
            key: {
              status: "valid",
              value: e
            },
            value: t._parse(new w(s, n, s.path, e)),
            alwaysSet: e in s.data
          });
        }
        if (this._def.catchall instanceof re) {
          const e = this._def.unknownKeys;
          if ("passthrough" === e) for (const e of i) o.push({
            key: {
              status: "valid",
              value: e
            },
            value: {
              status: "valid",
              value: s.data[e]
            }
          });else if ("strict" === e) i.length > 0 && (m(s, {
            code: d.unrecognized_keys,
            keys: i
          }), t.dirty());else if ("strip" !== e) throw new Error("Internal ZodObject error: invalid unknownKeys value.");
        } else {
          const e = this._def.catchall;
          for (const t of i) {
            const a = s.data[t];
            o.push({
              key: {
                status: "valid",
                value: t
              },
              value: e._parse(new w(s, a, s.path, t)),
              alwaysSet: t in s.data
            });
          }
        }
        return s.common.async ? Promise.resolve().then(async () => {
          const e = [];
          for (const t of o) {
            const s = await t.key,
              a = await t.value;
            e.push({
              key: s,
              value: a,
              alwaysSet: t.alwaysSet
            });
          }
          return e;
        }).then(e => f.mergeObjectSync(t, e)) : f.mergeObjectSync(t, o);
      }
      get shape() {
        return this._def.shape();
      }
      strict(e) {
        return h.errToObj, new ue({
          ...this._def,
          unknownKeys: "strict",
          ...(void 0 !== e ? {
            errorMap: (t, s) => {
              const a = this._def.errorMap?.(t, s).message ?? s.defaultError;
              return "unrecognized_keys" === t.code ? {
                message: h.errToObj(e).message ?? a
              } : {
                message: a
              };
            }
          } : {})
        });
      }
      strip() {
        return new ue({
          ...this._def,
          unknownKeys: "strip"
        });
      }
      passthrough() {
        return new ue({
          ...this._def,
          unknownKeys: "passthrough"
        });
      }
      extend(e) {
        return new ue({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...e
          })
        });
      }
      merge(e) {
        return new ue({
          unknownKeys: e._def.unknownKeys,
          catchall: e._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...e._def.shape()
          }),
          typeName: Ie.ZodObject
        });
      }
      setKey(e, t) {
        return this.augment({
          [e]: t
        });
      }
      catchall(e) {
        return new ue({
          ...this._def,
          catchall: e
        });
      }
      pick(e) {
        const t = {};
        for (const s of a.objectKeys(e)) e[s] && this.shape[s] && (t[s] = this.shape[s]);
        return new ue({
          ...this._def,
          shape: () => t
        });
      }
      omit(e) {
        const t = {};
        for (const s of a.objectKeys(this.shape)) e[s] || (t[s] = this.shape[s]);
        return new ue({
          ...this._def,
          shape: () => t
        });
      }
      deepPartial() {
        return oe(this);
      }
      partial(e) {
        const t = {};
        for (const s of a.objectKeys(this.shape)) {
          const a = this.shape[s];
          e && !e[s] ? t[s] = a : t[s] = a.optional();
        }
        return new ue({
          ...this._def,
          shape: () => t
        });
      }
      required(e) {
        const t = {};
        for (const s of a.objectKeys(this.shape)) if (e && !e[s]) t[s] = this.shape[s];else {
          let e = this.shape[s];
          for (; e instanceof we;) e = e._def.innerType;
          t[s] = e;
        }
        return new ue({
          ...this._def,
          shape: () => t
        });
      }
      keyof() {
        return ge(a.objectKeys(this.shape));
      }
    }
    ue.create = (e, t) => new ue({
      shape: () => e,
      unknownKeys: "strip",
      catchall: re.create(),
      typeName: Ie.ZodObject,
      ...O(t)
    }), ue.strictCreate = (e, t) => new ue({
      shape: () => e,
      unknownKeys: "strict",
      catchall: re.create(),
      typeName: Ie.ZodObject,
      ...O(t)
    }), ue.lazycreate = (e, t) => new ue({
      shape: e,
      unknownKeys: "strip",
      catchall: re.create(),
      typeName: Ie.ZodObject,
      ...O(t)
    });