"use strict";

      r.d(t, {
        kY: () => Me,
        bv: () => oe,
        Ii: () => Se,
        ND: () => G,
        bz: () => Ne,
        YO: () => Le,
        zM: () => De,
        Ie: () => Re,
        gM: () => Ge,
        k5: () => Ve,
        Nl: () => Je,
        RZ: () => He,
        eu: () => Ke,
        fc: () => Ye,
        Zm: () => Ue,
        ch: () => qe,
        ai: () => Be,
        Ik: () => $e,
        lq: () => Qe,
        vk: () => Xe,
        g1: () => We,
        Yj: () => Oe,
        PV: () => ze,
        KC: () => je,
        L5: () => Fe
      });
      var n = r(82590),
        s = r(98517);
      const o = (e, t) => {
        let r;
        switch (e.code) {
          case n.eq.invalid_type:
            r = e.received === s.Zp.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
            break;
          case n.eq.invalid_literal:
            r = `Invalid literal value, expected ${JSON.stringify(e.expected, s.ZS.jsonStringifyReplacer)}`;
            break;
          case n.eq.unrecognized_keys:
            r = `Unrecognized key(s) in object: ${s.ZS.joinValues(e.keys, ", ")}`;
            break;
          case n.eq.invalid_union:
            r = "Invalid input";
            break;
          case n.eq.invalid_union_discriminator:
            r = `Invalid discriminator value. Expected ${s.ZS.joinValues(e.options)}`;
            break;
          case n.eq.invalid_enum_value:
            r = `Invalid enum value. Expected ${s.ZS.joinValues(e.options)}, received '${e.received}'`;
            break;
          case n.eq.invalid_arguments:
            r = "Invalid function arguments";
            break;
          case n.eq.invalid_return_type:
            r = "Invalid function return type";
            break;
          case n.eq.invalid_date:
            r = "Invalid date";
            break;
          case n.eq.invalid_string:
            "object" == typeof e.validation ? "includes" in e.validation ? (r = `Invalid input: must include "${e.validation.includes}"`, "number" == typeof e.validation.position && (r = `${r} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? r = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? r = `Invalid input: must end with "${e.validation.endsWith}"` : s.ZS.assertNever(e.validation) : r = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
            break;
          case n.eq.too_small:
            r = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : "number" === e.type || "bigint" === e.type ? `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : "Invalid input";
            break;
          case n.eq.too_big:
            r = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : "number" === e.type ? `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "bigint" === e.type ? `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : "Invalid input";
            break;
          case n.eq.custom:
            r = "Invalid input";
            break;
          case n.eq.invalid_intersection_types:
            r = "Intersection results could not be merged";
            break;
          case n.eq.not_multiple_of:
            r = `Number must be a multiple of ${e.multipleOf}`;
            break;
          case n.eq.not_finite:
            r = "Number must be finite";
            break;
          default:
            r = t.defaultError, s.ZS.assertNever(e);
        }
        return {
          message: r
        };
      };
      let i = o;
      function a() {
        return i;
      }
      var c;
      !function (e) {
        e.errToObj = e => "string" == typeof e ? {
          message: e
        } : e || {}, e.toString = e => "string" == typeof e ? e : e?.message;
      }(c || (c = {}));
      const l = e => {
        const {
            data: t,
            path: r,
            errorMaps: n,
            issueData: s
          } = e,
          o = [...r, ...(s.path || [])],
          i = {
            ...s,
            path: o
          };
        if (void 0 !== s.message) return {
          ...s,
          path: o,
          message: s.message
        };
        let a = "";
        const c = n.filter(e => !!e).slice().reverse();
        for (const e of c) a = e(i, {
          data: t,
          defaultError: a
        }).message;
        return {
          ...s,
          path: o,
          message: a
        };
      };
      function u(e, t) {
        const r = a(),
          n = l({
            issueData: t,
            data: e.data,
            path: e.path,
            errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, r, r === o ? void 0 : o].filter(e => !!e)
          });
        e.common.issues.push(n);
      }
      class d {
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
            if ("aborted" === n.status) return p;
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
          return d.mergeObjectSync(e, r);
        }
        static mergeObjectSync(e, t) {
          const r = {};
          for (const n of t) {
            const {
              key: t,
              value: s
            } = n;
            if ("aborted" === t.status) return p;
            if ("aborted" === s.status) return p;
            "dirty" === t.status && e.dirty(), "dirty" === s.status && e.dirty(), "__proto__" === t.value || void 0 === s.value && !n.alwaysSet || (r[t.value] = s.value);
          }
          return {
            status: e.value,
            value: r
          };
        }
      }
      const p = Object.freeze({
          status: "aborted"
        }),
        m = e => ({
          status: "dirty",
          value: e
        }),
        h = e => ({
          status: "valid",
          value: e
        }),
        f = e => "aborted" === e.status,
        g = e => "dirty" === e.status,
        y = e => "valid" === e.status,
        w = e => "undefined" != typeof Promise && e instanceof Promise;
      class v {
        constructor(e, t, r, n) {
          this._cachedPath = [], this.parent = e, this.data = t, this._path = r, this._key = n;
        }
        get path() {
          return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
        }
      }
      const _ = (e, t) => {
        if (y(t)) return {
          success: !0,
          data: t.value
        };
        if (!e.common.issues.length) throw new Error("Validation failed but no issues detected.");
        return {
          success: !1,
          get error() {
            if (this._error) return this._error;
            const t = new n.G(e.common.issues);
            return this._error = t, this._error;
          }
        };
      };
      function b(e) {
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
      class S {
        get description() {
          return this._def.description;
        }
        _getType(e) {
          return (0, s.CR)(e.data);
        }
        _getOrReturnCtx(e, t) {
          return t || {
            common: e.parent.common,
            data: e.data,
            parsedType: (0, s.CR)(e.data),
            schemaErrorMap: this._def.errorMap,
            path: e.path,
            parent: e.parent
          };
        }
        _processInputParams(e) {
          return {
            status: new d(),
            ctx: {
              common: e.parent.common,
              data: e.data,
              parsedType: (0, s.CR)(e.data),
              schemaErrorMap: this._def.errorMap,
              path: e.path,
              parent: e.parent
            }
          };
        }
        _parseSync(e) {
          const t = this._parse(e);
          if (w(t)) throw new Error("Synchronous parse encountered promise.");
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
              parsedType: (0, s.CR)(e)
            },
            n = this._parseSync({
              data: e,
              path: r.path,
              parent: r
            });
          return _(r, n);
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
            parsedType: (0, s.CR)(e)
          };
          if (!this["~standard"].async) try {
            const r = this._parseSync({
              data: e,
              path: [],
              parent: t
            });
            return y(r) ? {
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
          }).then(e => y(e) ? {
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
              parsedType: (0, s.CR)(e)
            },
            n = this._parse({
              data: e,
              path: r.path,
              parent: r
            }),
            o = await (w(n) ? n : Promise.resolve(n));
          return _(r, o);
        }
        refine(e, t) {
          const r = e => "string" == typeof t || void 0 === t ? {
            message: t
          } : "function" == typeof t ? t(e) : t;
          return this._refinement((t, s) => {
            const o = e(t),
              i = () => s.addIssue({
                code: n.eq.custom,
                ...r(t)
              });
            return "undefined" != typeof Promise && o instanceof Promise ? o.then(e => !!e || (i(), !1)) : !!o || (i(), !1);
          });
        }
        refinement(e, t) {
          return this._refinement((r, n) => !!e(r) || (n.addIssue("function" == typeof t ? t(r, n) : t), !1));
        }
        _refinement(e) {
          return new be({
            schema: this,
            typeName: Me.ZodEffects,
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
          return Se.create(this, this._def);
        }
        nullable() {
          return ke.create(this, this._def);
        }
        nullish() {
          return this.nullable().optional();
        }
        array() {
          return ne.create(this);
        }
        promise() {
          return _e.create(this, this._def);
        }
        or(e) {
          return ie.create([this, e], this._def);
        }
        and(e) {
          return ue.create(this, e, this._def);
        }
        transform(e) {
          return new be({
            ...b(this._def),
            schema: this,
            typeName: Me.ZodEffects,
            effect: {
              type: "transform",
              transform: e
            }
          });
        }
        default(e) {
          const t = "function" == typeof e ? e : () => e;
          return new xe({
            ...b(this._def),
            innerType: this,
            defaultValue: t,
            typeName: Me.ZodDefault
          });
        }
        brand() {
          return new Te({
            typeName: Me.ZodBranded,
            type: this,
            ...b(this._def)
          });
        }
        catch(e) {
          const t = "function" == typeof e ? e : () => e;
          return new Ee({
            ...b(this._def),
            innerType: this,
            catchValue: t,
            typeName: Me.ZodCatch
          });
        }
        describe(e) {
          return new (0, this.constructor)({
            ...this._def,
            description: e
          });
        }
        pipe(e) {
          return Ce.create(this, e);
        }
        readonly() {
          return Pe.create(this);
        }
        isOptional() {
          return this.safeParse(void 0).success;
        }
        isNullable() {
          return this.safeParse(null).success;
        }
      }
      const k = /^c[^\s-]{8,}$/i,
        x = /^[0-9a-z]+$/,
        E = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
        I = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
        T = /^[a-z0-9_-]{21}$/i,
        C = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
        P = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
        A = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
      let R;
      const M = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        J = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
        O = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
        B = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
        D = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
        q = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
        N = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
        F = new RegExp(`^${N}$`);
      function U(e) {
        let t = "[0-5]\\d";
        e.precision ? t = `${t}\\.\\d{${e.precision}}` : null == e.precision && (t = `${t}(\\.\\d+)?`);
        return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${e.precision ? "+" : "?"}`;
      }
      function L(e) {
        let t = `${N}T${U(e)}`;
        const r = [];
        return r.push(e.local ? "Z?" : "Z"), e.offset && r.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${r.join("|")})`, new RegExp(`^${t}$`);
      }
      function $(e, t) {
        if (!C.test(e)) return !1;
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
      function j(e, t) {
        return !("v4" !== t && t || !J.test(e)) || !("v6" !== t && t || !B.test(e));
      }
      class G extends S {
        _parse(e) {
          this._def.coerce && (e.data = String(e.data));
          if (this._getType(e) !== s.Zp.string) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: s.Zp.string,
              received: t.parsedType
            }), p;
          }
          const t = new d();
          let r;
          for (const a of this._def.checks) if ("min" === a.kind) e.data.length < a.value && (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.too_small,
            minimum: a.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: a.message
          }), t.dirty());else if ("max" === a.kind) e.data.length > a.value && (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.too_big,
            maximum: a.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: a.message
          }), t.dirty());else if ("length" === a.kind) {
            const s = e.data.length > a.value,
              o = e.data.length < a.value;
            (s || o) && (r = this._getOrReturnCtx(e, r), s ? u(r, {
              code: n.eq.too_big,
              maximum: a.value,
              type: "string",
              inclusive: !0,
              exact: !0,
              message: a.message
            }) : o && u(r, {
              code: n.eq.too_small,
              minimum: a.value,
              type: "string",
              inclusive: !0,
              exact: !0,
              message: a.message
            }), t.dirty());
          } else if ("email" === a.kind) A.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "email",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("emoji" === a.kind) R || (R = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), R.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "emoji",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("uuid" === a.kind) I.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "uuid",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("nanoid" === a.kind) T.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "nanoid",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("cuid" === a.kind) k.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "cuid",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("cuid2" === a.kind) x.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "cuid2",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("ulid" === a.kind) E.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "ulid",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("url" === a.kind) try {
            new URL(e.data);
          } catch {
            r = this._getOrReturnCtx(e, r), u(r, {
              validation: "url",
              code: n.eq.invalid_string,
              message: a.message
            }), t.dirty();
          } else if ("regex" === a.kind) {
            a.regex.lastIndex = 0;
            a.regex.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
              validation: "regex",
              code: n.eq.invalid_string,
              message: a.message
            }), t.dirty());
          } else if ("trim" === a.kind) e.data = e.data.trim();else if ("includes" === a.kind) e.data.includes(a.value, a.position) || (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.invalid_string,
            validation: {
              includes: a.value,
              position: a.position
            },
            message: a.message
          }), t.dirty());else if ("toLowerCase" === a.kind) e.data = e.data.toLowerCase();else if ("toUpperCase" === a.kind) e.data = e.data.toUpperCase();else if ("startsWith" === a.kind) e.data.startsWith(a.value) || (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.invalid_string,
            validation: {
              startsWith: a.value
            },
            message: a.message
          }), t.dirty());else if ("endsWith" === a.kind) e.data.endsWith(a.value) || (r = this._getOrReturnCtx(e, r), u(r, {
            code: n.eq.invalid_string,
            validation: {
              endsWith: a.value
            },
            message: a.message
          }), t.dirty());else if ("datetime" === a.kind) {
            L(a).test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
              code: n.eq.invalid_string,
              validation: "datetime",
              message: a.message
            }), t.dirty());
          } else if ("date" === a.kind) {
            F.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
              code: n.eq.invalid_string,
              validation: "date",
              message: a.message
            }), t.dirty());
          } else if ("time" === a.kind) {
            new RegExp(`^${U(a)}$`).test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
              code: n.eq.invalid_string,
              validation: "time",
              message: a.message
            }), t.dirty());
          } else "duration" === a.kind ? P.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "duration",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "ip" === a.kind ? (o = e.data, ("v4" !== (i = a.version) && i || !M.test(o)) && ("v6" !== i && i || !O.test(o)) && (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "ip",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty())) : "jwt" === a.kind ? $(e.data, a.alg) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "jwt",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "cidr" === a.kind ? j(e.data, a.version) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "cidr",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "base64" === a.kind ? D.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "base64",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "base64url" === a.kind ? q.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "base64url",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : s.ZS.assertNever(a);
          var o, i;
          return {
            status: t.value,
            value: e.data
          };
        }
        _regex(e, t, r) {
          return this.refinement(t => e.test(t), {
            validation: t,
            code: n.eq.invalid_string,
            ...c.errToObj(r)
          });
        }
        _addCheck(e) {
          return new G({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        email(e) {
          return this._addCheck({
            kind: "email",
            ...c.errToObj(e)
          });
        }
        url(e) {
          return this._addCheck({
            kind: "url",
            ...c.errToObj(e)
          });
        }
        emoji(e) {
          return this._addCheck({
            kind: "emoji",
            ...c.errToObj(e)
          });
        }
        uuid(e) {
          return this._addCheck({
            kind: "uuid",
            ...c.errToObj(e)
          });
        }
        nanoid(e) {
          return this._addCheck({
            kind: "nanoid",
            ...c.errToObj(e)
          });
        }
        cuid(e) {
          return this._addCheck({
            kind: "cuid",
            ...c.errToObj(e)
          });
        }
        cuid2(e) {
          return this._addCheck({
            kind: "cuid2",
            ...c.errToObj(e)
          });
        }
        ulid(e) {
          return this._addCheck({
            kind: "ulid",
            ...c.errToObj(e)
          });
        }
        base64(e) {
          return this._addCheck({
            kind: "base64",
            ...c.errToObj(e)
          });
        }
        base64url(e) {
          return this._addCheck({
            kind: "base64url",
            ...c.errToObj(e)
          });
        }
        jwt(e) {
          return this._addCheck({
            kind: "jwt",
            ...c.errToObj(e)
          });
        }
        ip(e) {
          return this._addCheck({
            kind: "ip",
            ...c.errToObj(e)
          });
        }
        cidr(e) {
          return this._addCheck({
            kind: "cidr",
            ...c.errToObj(e)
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
            ...c.errToObj(e?.message)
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
            ...c.errToObj(e?.message)
          });
        }
        duration(e) {
          return this._addCheck({
            kind: "duration",
            ...c.errToObj(e)
          });
        }
        regex(e, t) {
          return this._addCheck({
            kind: "regex",
            regex: e,
            ...c.errToObj(t)
          });
        }
        includes(e, t) {
          return this._addCheck({
            kind: "includes",
            value: e,
            position: t?.position,
            ...c.errToObj(t?.message)
          });
        }
        startsWith(e, t) {
          return this._addCheck({
            kind: "startsWith",
            value: e,
            ...c.errToObj(t)
          });
        }
        endsWith(e, t) {
          return this._addCheck({
            kind: "endsWith",
            value: e,
            ...c.errToObj(t)
          });
        }
        min(e, t) {
          return this._addCheck({
            kind: "min",
            value: e,
            ...c.errToObj(t)
          });
        }
        max(e, t) {
          return this._addCheck({
            kind: "max",
            value: e,
            ...c.errToObj(t)
          });
        }
        length(e, t) {
          return this._addCheck({
            kind: "length",
            value: e,
            ...c.errToObj(t)
          });
        }
        nonempty(e) {
          return this.min(1, c.errToObj(e));
        }
        trim() {
          return new G({
            ...this._def,
            checks: [...this._def.checks, {
              kind: "trim"
            }]
          });
        }
        toLowerCase() {
          return new G({
            ...this._def,
            checks: [...this._def.checks, {
              kind: "toLowerCase"
            }]
          });
        }
        toUpperCase() {
          return new G({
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
      function z(e, t) {
        const r = (e.toString().split(".")[1] || "").length,
          n = (t.toString().split(".")[1] || "").length,
          s = r > n ? r : n;
        return Number.parseInt(e.toFixed(s).replace(".", "")) % Number.parseInt(t.toFixed(s).replace(".", "")) / 10 ** s;
      }
      G.create = e => new G({
        checks: [],
        typeName: Me.ZodString,
        coerce: e?.coerce ?? !1,
        ...b(e)
      });