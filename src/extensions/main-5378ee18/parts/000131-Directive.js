"use strict";

      r.d(t, {
        kY: () => Re,
        bv: () => se,
        Ii: () => Se,
        ND: () => z,
        bz: () => Ue,
        YO: () => qe,
        zM: () => Fe,
        Ie: () => Me,
        gM: () => ze,
        k5: () => Ve,
        Nl: () => Oe,
        RZ: () => Ge,
        eu: () => Ye,
        fc: () => Ke,
        Zm: () => $e,
        ch: () => Le,
        ai: () => Ne,
        Ik: () => je,
        lq: () => Ze,
        vk: () => Xe,
        g1: () => We,
        Yj: () => De,
        PV: () => He,
        KC: () => Je,
        L5: () => Be
      });
      var n = r(82590),
        o = r(98517);
      const s = (e, t) => {
        let r;
        switch (e.code) {
          case n.eq.invalid_type:
            r = e.received === o.Zp.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
            break;
          case n.eq.invalid_literal:
            r = `Invalid literal value, expected ${JSON.stringify(e.expected, o.ZS.jsonStringifyReplacer)}`;
            break;
          case n.eq.unrecognized_keys:
            r = `Unrecognized key(s) in object: ${o.ZS.joinValues(e.keys, ", ")}`;
            break;
          case n.eq.invalid_union:
            r = "Invalid input";
            break;
          case n.eq.invalid_union_discriminator:
            r = `Invalid discriminator value. Expected ${o.ZS.joinValues(e.options)}`;
            break;
          case n.eq.invalid_enum_value:
            r = `Invalid enum value. Expected ${o.ZS.joinValues(e.options)}, received '${e.received}'`;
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
            "object" == typeof e.validation ? "includes" in e.validation ? (r = `Invalid input: must include "${e.validation.includes}"`, "number" == typeof e.validation.position && (r = `${r} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? r = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? r = `Invalid input: must end with "${e.validation.endsWith}"` : o.ZS.assertNever(e.validation) : r = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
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
            r = t.defaultError, o.ZS.assertNever(e);
        }
        return {
          message: r
        };
      };
      let i = s;
      function a() {
        return i;
      }
      var l;
      !function (e) {
        e.errToObj = e => "string" == typeof e ? {
          message: e
        } : e || {}, e.toString = e => "string" == typeof e ? e : e?.message;
      }(l || (l = {}));
      const c = e => {
        const {
            data: t,
            path: r,
            errorMaps: n,
            issueData: o
          } = e,
          s = [...r, ...(o.path || [])],
          i = {
            ...o,
            path: s
          };
        if (void 0 !== o.message) return {
          ...o,
          path: s,
          message: o.message
        };
        let a = "";
        const l = n.filter(e => !!e).slice().reverse();
        for (const e of l) a = e(i, {
          data: t,
          defaultError: a
        }).message;
        return {
          ...o,
          path: s,
          message: a
        };
      };
      function u(e, t) {
        const r = a(),
          n = c({
            issueData: t,
            data: e.data,
            path: e.path,
            errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, r, r === s ? void 0 : s].filter(e => !!e)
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
              value: o
            } = n;
            if ("aborted" === t.status) return p;
            if ("aborted" === o.status) return p;
            "dirty" === t.status && e.dirty(), "dirty" === o.status && e.dirty(), "__proto__" === t.value || void 0 === o.value && !n.alwaysSet || (r[t.value] = o.value);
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
        h = e => ({
          status: "dirty",
          value: e
        }),
        m = e => ({
          status: "valid",
          value: e
        }),
        f = e => "aborted" === e.status,
        g = e => "dirty" === e.status,
        y = e => "valid" === e.status,
        v = e => "undefined" != typeof Promise && e instanceof Promise;
      class w {
        constructor(e, t, r, n) {
          this._cachedPath = [], this.parent = e, this.data = t, this._path = r, this._key = n;
        }
        get path() {
          return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
        }
      }
      const b = (e, t) => {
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
      function _(e) {
        if (!e) return {};
        const {
          errorMap: t,
          invalid_type_error: r,
          required_error: n,
          description: o
        } = e;
        if (t && (r || n)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
        if (t) return {
          errorMap: t,
          description: o
        };
        return {
          errorMap: (t, o) => {
            const {
              message: s
            } = e;
            return "invalid_enum_value" === t.code ? {
              message: s ?? o.defaultError
            } : void 0 === o.data ? {
              message: s ?? n ?? o.defaultError
            } : "invalid_type" !== t.code ? {
              message: o.defaultError
            } : {
              message: s ?? r ?? o.defaultError
            };
          },
          description: o
        };
      }
      class S {
        get description() {
          return this._def.description;
        }
        _getType(e) {
          return (0, o.CR)(e.data);
        }
        _getOrReturnCtx(e, t) {
          return t || {
            common: e.parent.common,
            data: e.data,
            parsedType: (0, o.CR)(e.data),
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
              parsedType: (0, o.CR)(e.data),
              schemaErrorMap: this._def.errorMap,
              path: e.path,
              parent: e.parent
            }
          };
        }
        _parseSync(e) {
          const t = this._parse(e);
          if (v(t)) throw new Error("Synchronous parse encountered promise.");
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
              parsedType: (0, o.CR)(e)
            },
            n = this._parseSync({
              data: e,
              path: r.path,
              parent: r
            });
          return b(r, n);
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
            parsedType: (0, o.CR)(e)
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
              parsedType: (0, o.CR)(e)
            },
            n = this._parse({
              data: e,
              path: r.path,
              parent: r
            }),
            s = await (v(n) ? n : Promise.resolve(n));
          return b(r, s);
        }
        refine(e, t) {
          const r = e => "string" == typeof t || void 0 === t ? {
            message: t
          } : "function" == typeof t ? t(e) : t;
          return this._refinement((t, o) => {
            const s = e(t),
              i = () => o.addIssue({
                code: n.eq.custom,
                ...r(t)
              });
            return "undefined" != typeof Promise && s instanceof Promise ? s.then(e => !!e || (i(), !1)) : !!s || (i(), !1);
          });
        }
        refinement(e, t) {
          return this._refinement((r, n) => !!e(r) || (n.addIssue("function" == typeof t ? t(r, n) : t), !1));
        }
        _refinement(e) {
          return new _e({
            schema: this,
            typeName: Re.ZodEffects,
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
          return xe.create(this, this._def);
        }
        nullish() {
          return this.nullable().optional();
        }
        array() {
          return ne.create(this);
        }
        promise() {
          return be.create(this, this._def);
        }
        or(e) {
          return ie.create([this, e], this._def);
        }
        and(e) {
          return ue.create(this, e, this._def);
        }
        transform(e) {
          return new _e({
            ..._(this._def),
            schema: this,
            typeName: Re.ZodEffects,
            effect: {
              type: "transform",
              transform: e
            }
          });
        }
        default(e) {
          const t = "function" == typeof e ? e : () => e;
          return new ke({
            ..._(this._def),
            innerType: this,
            defaultValue: t,
            typeName: Re.ZodDefault
          });
        }
        brand() {
          return new Ce({
            typeName: Re.ZodBranded,
            type: this,
            ..._(this._def)
          });
        }
        catch(e) {
          const t = "function" == typeof e ? e : () => e;
          return new Te({
            ..._(this._def),
            innerType: this,
            catchValue: t,
            typeName: Re.ZodCatch
          });
        }
        describe(e) {
          return new (0, this.constructor)({
            ...this._def,
            description: e
          });
        }
        pipe(e) {
          return Ie.create(this, e);
        }
        readonly() {
          return Ae.create(this);
        }
        isOptional() {
          return this.safeParse(void 0).success;
        }
        isNullable() {
          return this.safeParse(null).success;
        }
      }
      const x = /^c[^\s-]{8,}$/i,
        k = /^[0-9a-z]+$/,
        T = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
        E = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
        C = /^[a-z0-9_-]{21}$/i,
        I = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
        A = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
        P = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
      let M;
      const R = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        O = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
        D = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
        N = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
        F = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
        L = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
        U = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
        B = new RegExp(`^${U}$`);
      function $(e) {
        let t = "[0-5]\\d";
        e.precision ? t = `${t}\\.\\d{${e.precision}}` : null == e.precision && (t = `${t}(\\.\\d+)?`);
        return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${e.precision ? "+" : "?"}`;
      }
      function q(e) {
        let t = `${U}T${$(e)}`;
        const r = [];
        return r.push(e.local ? "Z?" : "Z"), e.offset && r.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${r.join("|")})`, new RegExp(`^${t}$`);
      }
      function j(e, t) {
        if (!I.test(e)) return !1;
        try {
          const [r] = e.split(".");
          if (!r) return !1;
          const n = r.replace(/-/g, "+").replace(/_/g, "/").padEnd(r.length + (4 - r.length % 4) % 4, "="),
            o = JSON.parse(atob(n));
          return "object" == typeof o && null !== o && (!("typ" in o) || "JWT" === o?.typ) && !!o.alg && (!t || o.alg === t);
        } catch {
          return !1;
        }
      }
      function J(e, t) {
        return !("v4" !== t && t || !O.test(e)) || !("v6" !== t && t || !N.test(e));
      }
      class z extends S {
        _parse(e) {
          this._def.coerce && (e.data = String(e.data));
          if (this._getType(e) !== o.Zp.string) {
            const t = this._getOrReturnCtx(e);
            return u(t, {
              code: n.eq.invalid_type,
              expected: o.Zp.string,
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
            const o = e.data.length > a.value,
              s = e.data.length < a.value;
            (o || s) && (r = this._getOrReturnCtx(e, r), o ? u(r, {
              code: n.eq.too_big,
              maximum: a.value,
              type: "string",
              inclusive: !0,
              exact: !0,
              message: a.message
            }) : s && u(r, {
              code: n.eq.too_small,
              minimum: a.value,
              type: "string",
              inclusive: !0,
              exact: !0,
              message: a.message
            }), t.dirty());
          } else if ("email" === a.kind) P.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "email",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("emoji" === a.kind) M || (M = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), M.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "emoji",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("uuid" === a.kind) E.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "uuid",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("nanoid" === a.kind) C.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "nanoid",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("cuid" === a.kind) x.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "cuid",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("cuid2" === a.kind) k.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "cuid2",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty());else if ("ulid" === a.kind) T.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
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
            q(a).test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
              code: n.eq.invalid_string,
              validation: "datetime",
              message: a.message
            }), t.dirty());
          } else if ("date" === a.kind) {
            B.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
              code: n.eq.invalid_string,
              validation: "date",
              message: a.message
            }), t.dirty());
          } else if ("time" === a.kind) {
            new RegExp(`^${$(a)}$`).test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
              code: n.eq.invalid_string,
              validation: "time",
              message: a.message
            }), t.dirty());
          } else "duration" === a.kind ? A.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "duration",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "ip" === a.kind ? (s = e.data, ("v4" !== (i = a.version) && i || !R.test(s)) && ("v6" !== i && i || !D.test(s)) && (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "ip",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty())) : "jwt" === a.kind ? j(e.data, a.alg) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "jwt",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "cidr" === a.kind ? J(e.data, a.version) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "cidr",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "base64" === a.kind ? F.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "base64",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : "base64url" === a.kind ? L.test(e.data) || (r = this._getOrReturnCtx(e, r), u(r, {
            validation: "base64url",
            code: n.eq.invalid_string,
            message: a.message
          }), t.dirty()) : o.ZS.assertNever(a);
          var s, i;
          return {
            status: t.value,
            value: e.data
          };
        }
        _regex(e, t, r) {
          return this.refinement(t => e.test(t), {
            validation: t,
            code: n.eq.invalid_string,
            ...l.errToObj(r)
          });
        }
        _addCheck(e) {
          return new z({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        email(e) {
          return this._addCheck({
            kind: "email",
            ...l.errToObj(e)
          });
        }
        url(e) {
          return this._addCheck({
            kind: "url",
            ...l.errToObj(e)
          });
        }
        emoji(e) {
          return this._addCheck({
            kind: "emoji",
            ...l.errToObj(e)
          });
        }
        uuid(e) {
          return this._addCheck({
            kind: "uuid",
            ...l.errToObj(e)
          });
        }
        nanoid(e) {
          return this._addCheck({
            kind: "nanoid",
            ...l.errToObj(e)
          });
        }
        cuid(e) {
          return this._addCheck({
            kind: "cuid",
            ...l.errToObj(e)
          });
        }
        cuid2(e) {
          return this._addCheck({
            kind: "cuid2",
            ...l.errToObj(e)
          });
        }
        ulid(e) {
          return this._addCheck({
            kind: "ulid",
            ...l.errToObj(e)
          });
        }
        base64(e) {
          return this._addCheck({
            kind: "base64",
            ...l.errToObj(e)
          });
        }
        base64url(e) {
          return this._addCheck({
            kind: "base64url",
            ...l.errToObj(e)
          });
        }
        jwt(e) {
          return this._addCheck({
            kind: "jwt",
            ...l.errToObj(e)
          });
        }
        ip(e) {
          return this._addCheck({
            kind: "ip",
            ...l.errToObj(e)
          });
        }
        cidr(e) {
          return this._addCheck({
            kind: "cidr",
            ...l.errToObj(e)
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
            ...l.errToObj(e?.message)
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
            ...l.errToObj(e?.message)
          });
        }
        duration(e) {
          return this._addCheck({
            kind: "duration",
            ...l.errToObj(e)
          });
        }
        regex(e, t) {
          return this._addCheck({
            kind: "regex",
            regex: e,
            ...l.errToObj(t)
          });
        }
        includes(e, t) {
          return this._addCheck({
            kind: "includes",
            value: e,
            position: t?.position,
            ...l.errToObj(t?.message)
          });
        }
        startsWith(e, t) {
          return this._addCheck({
            kind: "startsWith",
            value: e,
            ...l.errToObj(t)
          });
        }
        endsWith(e, t) {
          return this._addCheck({
            kind: "endsWith",
            value: e,
            ...l.errToObj(t)
          });
        }
        min(e, t) {
          return this._addCheck({
            kind: "min",
            value: e,
            ...l.errToObj(t)
          });
        }
        max(e, t) {
          return this._addCheck({
            kind: "max",
            value: e,
            ...l.errToObj(t)
          });
        }
        length(e, t) {
          return this._addCheck({
            kind: "length",
            value: e,
            ...l.errToObj(t)
          });
        }
        nonempty(e) {
          return this.min(1, l.errToObj(e));
        }
        trim() {
          return new z({
            ...this._def,
            checks: [...this._def.checks, {
              kind: "trim"
            }]
          });
        }
        toLowerCase() {
          return new z({
            ...this._def,
            checks: [...this._def.checks, {
              kind: "toLowerCase"
            }]
          });
        }
        toUpperCase() {
          return new z({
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
        const r = (e.toString().split(".")[1] || "").length,
          n = (t.toString().split(".")[1] || "").length,
          o = r > n ? r : n;
        return Number.parseInt(e.toFixed(o).replace(".", "")) % Number.parseInt(t.toFixed(o).replace(".", "")) / 10 ** o;
      }
      z.create = e => new z({
        checks: [],
        typeName: Re.ZodString,
        coerce: e?.coerce ?? !1,
        ..._(e)
      });