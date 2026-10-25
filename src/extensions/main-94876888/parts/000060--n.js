function $n(e, t) {
      const r = Cn(),
        n = Rn({
          issueData: t,
          data: e.data,
          path: e.path,
          errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, r, r === Pn ? void 0 : Pn].filter(e => !!e)
        });
      e.common.issues.push(n);
    }
    class Nn {
      constructor() {
        this.value = "valid";
      }
      dirty() {
        "valid" === this.value && (this.value = "dirty");
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted");
      }
      static mergeArray(e, t) {
        const r = [];
        for (const n of t) {
          if ("aborted" === n.status) return Mn;
          "dirty" === n.status && e.dirty(), r.push(n.value);
        }
        return {
          status: e.value,
          value: r
        };
      }
      static async mergeObjectAsync(e, t) {
        const r = [];
        for (const e of t) {
          const t = await e.key,
            n = await e.value;
          r.push({
            key: t,
            value: n
          });
        }
        return Nn.mergeObjectSync(e, r);
      }
      static mergeObjectSync(e, t) {
        const r = {};
        for (const n of t) {
          const {
            key: t,
            value: s
          } = n;
          if ("aborted" === t.status) return Mn;
          if ("aborted" === s.status) return Mn;
          "dirty" === t.status && e.dirty(), "dirty" === s.status && e.dirty(), "__proto__" === t.value || void 0 === s.value && !n.alwaysSet || (r[t.value] = s.value);
        }
        return {
          status: e.value,
          value: r
        };
      }
    }
    const Mn = Object.freeze({
        status: "aborted"
      }),
      Jn = e => ({
        status: "dirty",
        value: e
      }),
      jn = e => ({
        status: "valid",
        value: e
      }),
      Dn = e => "aborted" === e.status,
      Fn = e => "dirty" === e.status,
      qn = e => "valid" === e.status,
      Un = e => "undefined" != typeof Promise && e instanceof Promise;
    class Bn {
      constructor(e, t, r, n) {
        this._cachedPath = [], this.parent = e, this.data = t, this._path = r, this._key = n;
      }
      get path() {
        return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
      }
    }
    const zn = (e, t) => {
      if (qn(t)) return {
        success: !0,
        data: t.value
      };
      if (!e.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const t = new In(e.common.issues);
          return this._error = t, this._error;
        }
      };
    };
    function Ln(e) {
      if (!e) return {};
      const {
        errorMap: t,
        invalid_type_error: r,
        required_error: n,
        description: s
      } = e;
      if (t && (r || n)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (t) return {
        errorMap: t,
        description: s
      };
      return {
        errorMap: (t, s) => {
          const {
            message: o
          } = e;
          return "invalid_enum_value" === t.code ? {
            message: o ?? s.defaultError
          } : void 0 === s.data ? {
            message: o ?? n ?? s.defaultError
          } : "invalid_type" !== t.code ? {
            message: s.defaultError
          } : {
            message: o ?? r ?? s.defaultError
          };
        },
        description: s
      };
    }
    class Vn {
      get description() {
        return this._def.description;
      }
      _getType(e) {
        return xn(e.data);
      }
      _getOrReturnCtx(e, t) {
        return t || {
          common: e.parent.common,
          data: e.data,
          parsedType: xn(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent
        };
      }
      _processInputParams(e) {
        return {
          status: new Nn(),
          ctx: {
            common: e.parent.common,
            data: e.data,
            parsedType: xn(e.data),
            schemaErrorMap: this._def.errorMap,
            path: e.path,
            parent: e.parent
          }
        };
      }
      _parseSync(e) {
        const t = this._parse(e);
        if (Un(t)) throw new Error("Synchronous parse encountered promise.");
        return t;
      }
      _parseAsync(e) {
        const t = this._parse(e);
        return Promise.resolve(t);
      }
      parse(e, t) {
        const r = this.safeParse(e, t);
        if (r.success) return r.data;
        throw r.error;
      }
      safeParse(e, t) {
        const r = {
            common: {
              issues: [],
              async: t?.async ?? !1,
              contextualErrorMap: t?.errorMap
            },
            path: t?.path || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: xn(e)
          },
          n = this._parseSync({
            data: e,
            path: r.path,
            parent: r
          });
        return zn(r, n);
      }
      "~validate"(e) {
        const t = {
          common: {
            issues: [],
            async: !!this["~standard"].async
          },
          path: [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data: e,
          parsedType: xn(e)
        };
        if (!this["~standard"].async) try {
          const r = this._parseSync({
            data: e,
            path: [],
            parent: t
          });
          return qn(r) ? {
            value: r.value
          } : {
            issues: t.common.issues
          };
        } catch (e) {
          e?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), t.common = {
            issues: [],
            async: !0
          };
        }
        return this._parseAsync({
          data: e,
          path: [],
          parent: t
        }).then(e => qn(e) ? {
          value: e.value
        } : {
          issues: t.common.issues
        });
      }
      async parseAsync(e, t) {
        const r = await this.safeParseAsync(e, t);
        if (r.success) return r.data;
        throw r.error;
      }
      async safeParseAsync(e, t) {
        const r = {
            common: {
              issues: [],
              contextualErrorMap: t?.errorMap,
              async: !0
            },
            path: t?.path || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: xn(e)
          },
          n = this._parse({
            data: e,
            path: r.path,
            parent: r
          }),
          s = await (Un(n) ? n : Promise.resolve(n));
        return zn(r, s);
      }
      refine(e, t) {
        const r = e => "string" == typeof t || void 0 === t ? {
          message: t
        } : "function" == typeof t ? t(e) : t;
        return this._refinement((t, n) => {
          const s = e(t),
            o = () => n.addIssue({
              code: Tn.custom,
              ...r(t)
            });
          return "undefined" != typeof Promise && s instanceof Promise ? s.then(e => !!e || (o(), !1)) : !!s || (o(), !1);
        });
      }
      refinement(e, t) {
        return this._refinement((r, n) => !!e(r) || (n.addIssue("function" == typeof t ? t(r, n) : t), !1));
      }
      _refinement(e) {
        return new zs({
          schema: this,
          typeName: Xs.ZodEffects,
          effect: {
            type: "refinement",
            refinement: e
          }
        });
      }
      superRefine(e) {
        return this._refinement(e);
      }
      constructor(e) {
        this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
          version: 1,
          vendor: "zod",
          validate: e => this["~validate"](e)
        };
      }
      optional() {
        return Ls.create(this, this._def);
      }
      nullable() {
        return Vs.create(this, this._def);
      }
      nullish() {
        return this.nullable().optional();
      }
      array() {
        return Is.create(this);
      }
      promise() {
        return Bs.create(this, this._def);
      }
      or(e) {
        return Cs.create([this, e], this._def);
      }
      and(e) {
        return Rs.create(this, e, this._def);
      }
      transform(e) {
        return new zs({
          ...Ln(this._def),
          schema: this,
          typeName: Xs.ZodEffects,
          effect: {
            type: "transform",
            transform: e
          }
        });
      }
      default(e) {
        const t = "function" == typeof e ? e : () => e;
        return new Ks({
          ...Ln(this._def),
          innerType: this,
          defaultValue: t,
          typeName: Xs.ZodDefault
        });
      }
      brand() {
        return new Ys({
          typeName: Xs.ZodBranded,
          type: this,
          ...Ln(this._def)
        });
      }
      catch(e) {
        const t = "function" == typeof e ? e : () => e;
        return new Ws({
          ...Ln(this._def),
          innerType: this,
          catchValue: t,
          typeName: Xs.ZodCatch
        });
      }
      describe(e) {
        return new (0, this.constructor)({
          ...this._def,
          description: e
        });
      }
      pipe(e) {
        return Zs.create(this, e);
      }
      readonly() {
        return Gs.create(this);
      }
      isOptional() {
        return this.safeParse(void 0).success;
      }
      isNullable() {
        return this.safeParse(null).success;
      }
    }
    const Kn = /^c[^\s-]{8,}$/i,
      Wn = /^[0-9a-z]+$/,
      Hn = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
      Yn = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Zn = /^[a-z0-9_-]{21}$/i,
      Gn = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
      Xn = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Qn = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let es;
    const ts = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      rs = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
      ns = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
      ss = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
      os = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      is = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
      as = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      cs = new RegExp(`^${as}$`);
    function us(e) {
      let t = "[0-5]\\d";
      e.precision ? t = `${t}\\.\\d{${e.precision}}` : null == e.precision && (t = `${t}(\\.\\d+)?`);
      return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${e.precision ? "+" : "?"}`;
    }
    function ls(e) {
      let t = `${as}T${us(e)}`;
      const r = [];
      return r.push(e.local ? "Z?" : "Z"), e.offset && r.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${r.join("|")})`, new RegExp(`^${t}$`);
    }
    function ds(e, t) {
      return !("v4" !== t && t || !ts.test(e)) || !("v6" !== t && t || !ns.test(e));
    }
    function ps(e, t) {
      if (!Gn.test(e)) return !1;
      try {
        const [r] = e.split(".");
        if (!r) return !1;
        const n = r.replace(/-/g, "+").replace(/_/g, "/").padEnd(r.length + (4 - r.length % 4) % 4, "="),
          s = JSON.parse(atob(n));
        return "object" == typeof s && null !== s && (!("typ" in s) || "JWT" === s?.typ) && !!s.alg && (!t || s.alg === t);
      } catch {
        return !1;
      }
    }
    function fs(e, t) {
      return !("v4" !== t && t || !rs.test(e)) || !("v6" !== t && t || !ss.test(e));
    }
    class hs extends Vn {
      _parse(e) {
        this._def.coerce && (e.data = String(e.data));
        if (this._getType(e) !== En.string) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.string,
            received: t.parsedType
          }), Mn;
        }
        const t = new Nn();
        let r;
        for (const n of this._def.checks) if ("min" === n.kind) e.data.length < n.value && (r = this._getOrReturnCtx(e, r), $n(r, {
          code: Tn.too_small,
          minimum: n.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: n.message
        }), t.dirty());else if ("max" === n.kind) e.data.length > n.value && (r = this._getOrReturnCtx(e, r), $n(r, {
          code: Tn.too_big,
          maximum: n.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: n.message
        }), t.dirty());else if ("length" === n.kind) {
          const s = e.data.length > n.value,
            o = e.data.length < n.value;
          (s || o) && (r = this._getOrReturnCtx(e, r), s ? $n(r, {
            code: Tn.too_big,
            maximum: n.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: n.message
          }) : o && $n(r, {
            code: Tn.too_small,
            minimum: n.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: n.message
          }), t.dirty());
        } else if ("email" === n.kind) Qn.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "email",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty());else if ("emoji" === n.kind) es || (es = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), es.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "emoji",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty());else if ("uuid" === n.kind) Yn.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "uuid",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty());else if ("nanoid" === n.kind) Zn.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "nanoid",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty());else if ("cuid" === n.kind) Kn.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "cuid",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty());else if ("cuid2" === n.kind) Wn.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "cuid2",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty());else if ("ulid" === n.kind) Hn.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "ulid",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty());else if ("url" === n.kind) try {
          new URL(e.data);
        } catch {
          r = this._getOrReturnCtx(e, r), $n(r, {
            validation: "url",
            code: Tn.invalid_string,
            message: n.message
          }), t.dirty();
        } else if ("regex" === n.kind) {
          n.regex.lastIndex = 0;
          n.regex.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
            validation: "regex",
            code: Tn.invalid_string,
            message: n.message
          }), t.dirty());
        } else if ("trim" === n.kind) e.data = e.data.trim();else if ("includes" === n.kind) e.data.includes(n.value, n.position) || (r = this._getOrReturnCtx(e, r), $n(r, {
          code: Tn.invalid_string,
          validation: {
            includes: n.value,
            position: n.position
          },
          message: n.message
        }), t.dirty());else if ("toLowerCase" === n.kind) e.data = e.data.toLowerCase();else if ("toUpperCase" === n.kind) e.data = e.data.toUpperCase();else if ("startsWith" === n.kind) e.data.startsWith(n.value) || (r = this._getOrReturnCtx(e, r), $n(r, {
          code: Tn.invalid_string,
          validation: {
            startsWith: n.value
          },
          message: n.message
        }), t.dirty());else if ("endsWith" === n.kind) e.data.endsWith(n.value) || (r = this._getOrReturnCtx(e, r), $n(r, {
          code: Tn.invalid_string,
          validation: {
            endsWith: n.value
          },
          message: n.message
        }), t.dirty());else if ("datetime" === n.kind) {
          ls(n).test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
            code: Tn.invalid_string,
            validation: "datetime",
            message: n.message
          }), t.dirty());
        } else if ("date" === n.kind) {
          cs.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
            code: Tn.invalid_string,
            validation: "date",
            message: n.message
          }), t.dirty());
        } else if ("time" === n.kind) {
          new RegExp(`^${us(n)}$`).test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
            code: Tn.invalid_string,
            validation: "time",
            message: n.message
          }), t.dirty());
        } else "duration" === n.kind ? Xn.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "duration",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty()) : "ip" === n.kind ? ds(e.data, n.version) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "ip",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty()) : "jwt" === n.kind ? ps(e.data, n.alg) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "jwt",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty()) : "cidr" === n.kind ? fs(e.data, n.version) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "cidr",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty()) : "base64" === n.kind ? os.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "base64",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty()) : "base64url" === n.kind ? is.test(e.data) || (r = this._getOrReturnCtx(e, r), $n(r, {
          validation: "base64url",
          code: Tn.invalid_string,
          message: n.message
        }), t.dirty()) : vn.assertNever(n);
        return {
          status: t.value,
          value: e.data
        };
      }
      _regex(e, t, r) {
        return this.refinement(t => e.test(t), {
          validation: t,
          code: Tn.invalid_string,
          ...An.errToObj(r)
        });
      }
      _addCheck(e) {
        return new hs({
          ...this._def,
          checks: [...this._def.checks, e]
        });
      }
      email(e) {
        return this._addCheck({
          kind: "email",
          ...An.errToObj(e)
        });
      }
      url(e) {
        return this._addCheck({
          kind: "url",
          ...An.errToObj(e)
        });
      }
      emoji(e) {
        return this._addCheck({
          kind: "emoji",
          ...An.errToObj(e)
        });
      }
      uuid(e) {
        return this._addCheck({
          kind: "uuid",
          ...An.errToObj(e)
        });
      }
      nanoid(e) {
        return this._addCheck({
          kind: "nanoid",
          ...An.errToObj(e)
        });
      }
      cuid(e) {
        return this._addCheck({
          kind: "cuid",
          ...An.errToObj(e)
        });
      }
      cuid2(e) {
        return this._addCheck({
          kind: "cuid2",
          ...An.errToObj(e)
        });
      }
      ulid(e) {
        return this._addCheck({
          kind: "ulid",
          ...An.errToObj(e)
        });
      }
      base64(e) {
        return this._addCheck({
          kind: "base64",
          ...An.errToObj(e)
        });
      }
      base64url(e) {
        return this._addCheck({
          kind: "base64url",
          ...An.errToObj(e)
        });
      }
      jwt(e) {
        return this._addCheck({
          kind: "jwt",
          ...An.errToObj(e)
        });
      }
      ip(e) {
        return this._addCheck({
          kind: "ip",
          ...An.errToObj(e)
        });
      }
      cidr(e) {
        return this._addCheck({
          kind: "cidr",
          ...An.errToObj(e)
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
          ...An.errToObj(e?.message)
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
          ...An.errToObj(e?.message)
        });
      }
      duration(e) {
        return this._addCheck({
          kind: "duration",
          ...An.errToObj(e)
        });
      }
      regex(e, t) {
        return this._addCheck({
          kind: "regex",
          regex: e,
          ...An.errToObj(t)
        });
      }
      includes(e, t) {
        return this._addCheck({
          kind: "includes",
          value: e,
          position: t?.position,
          ...An.errToObj(t?.message)
        });
      }
      startsWith(e, t) {
        return this._addCheck({
          kind: "startsWith",
          value: e,
          ...An.errToObj(t)
        });
      }
      endsWith(e, t) {
        return this._addCheck({
          kind: "endsWith",
          value: e,
          ...An.errToObj(t)
        });
      }
      min(e, t) {
        return this._addCheck({
          kind: "min",
          value: e,
          ...An.errToObj(t)
        });
      }
      max(e, t) {
        return this._addCheck({
          kind: "max",
          value: e,
          ...An.errToObj(t)
        });
      }
      length(e, t) {
        return this._addCheck({
          kind: "length",
          value: e,
          ...An.errToObj(t)
        });
      }
      nonempty(e) {
        return this.min(1, An.errToObj(e));
      }
      trim() {
        return new hs({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        });
      }
      toLowerCase() {
        return new hs({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        });
      }
      toUpperCase() {
        return new hs({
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
    function ms(e, t) {
      const r = (e.toString().split(".")[1] || "").length,
        n = (t.toString().split(".")[1] || "").length,
        s = r > n ? r : n;
      return Number.parseInt(e.toFixed(s).replace(".", "")) % Number.parseInt(t.toFixed(s).replace(".", "")) / 10 ** s;
    }
    hs.create = e => new hs({
      checks: [],
      typeName: Xs.ZodString,
      coerce: e?.coerce ?? !1,
      ...Ln(e)
    });
    class gs extends Vn {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
      }
      _parse(e) {
        this._def.coerce && (e.data = Number(e.data));
        if (this._getType(e) !== En.number) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.number,
            received: t.parsedType
          }), Mn;
        }
        let t;
        const r = new Nn();
        for (const n of this._def.checks) if ("int" === n.kind) vn.isInteger(e.data) || (t = this._getOrReturnCtx(e, t), $n(t, {
          code: Tn.invalid_type,
          expected: "integer",
          received: "float",
          message: n.message
        }), r.dirty());else if ("min" === n.kind) {
          (n.inclusive ? e.data < n.value : e.data <= n.value) && (t = this._getOrReturnCtx(e, t), $n(t, {
            code: Tn.too_small,
            minimum: n.value,
            type: "number",
            inclusive: n.inclusive,
            exact: !1,
            message: n.message
          }), r.dirty());
        } else if ("max" === n.kind) {
          (n.inclusive ? e.data > n.value : e.data >= n.value) && (t = this._getOrReturnCtx(e, t), $n(t, {
            code: Tn.too_big,
            maximum: n.value,
            type: "number",
            inclusive: n.inclusive,
            exact: !1,
            message: n.message
          }), r.dirty());
        } else "multipleOf" === n.kind ? 0 !== ms(e.data, n.value) && (t = this._getOrReturnCtx(e, t), $n(t, {
          code: Tn.not_multiple_of,
          multipleOf: n.value,
          message: n.message
        }), r.dirty()) : "finite" === n.kind ? Number.isFinite(e.data) || (t = this._getOrReturnCtx(e, t), $n(t, {
          code: Tn.not_finite,
          message: n.message
        }), r.dirty()) : vn.assertNever(n);
        return {
          status: r.value,
          value: e.data
        };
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
        return new gs({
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
        return new gs({
          ...this._def,
          checks: [...this._def.checks, e]
        });
      }
      int(e) {
        return this._addCheck({
          kind: "int",
          message: An.toString(e)
        });
      }
      positive(e) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: An.toString(e)
        });
      }
      negative(e) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: An.toString(e)
        });
      }
      nonpositive(e) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: An.toString(e)
        });
      }
      nonnegative(e) {
        return this._addCheck({
          kind: "min",
          value: 0,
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
      finite(e) {
        return this._addCheck({
          kind: "finite",
          message: An.toString(e)
        });
      }
      safe(e) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: An.toString(e)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: An.toString(e)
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
        return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && vn.isInteger(e.value));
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
    gs.create = e => new gs({
      checks: [],
      typeName: Xs.ZodNumber,
      coerce: e?.coerce || !1,
      ...Ln(e)
    });