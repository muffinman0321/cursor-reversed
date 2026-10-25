"use strict";

      a.d(n, {
        YO: () => Be,
        zM: () => xe,
        gM: () => $e,
        k5: () => We,
        Nl: () => Pe,
        RZ: () => Je,
        eu: () => Ke,
        fc: () => He,
        Zm: () => Le,
        ch: () => Ue,
        ai: () => De,
        Ik: () => Ge,
        g1: () => Ve,
        re: () => qe,
        Yj: () => Ae,
        PV: () => Ye,
        KC: () => je,
        L5: () => Fe
      });
      var t = a(2590),
        s = a(8517);
      const o = (e, n) => {
        let a;
        switch (e.code) {
          case t.eq.invalid_type:
            a = e.received === s.Zp.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
            break;
          case t.eq.invalid_literal:
            a = `Invalid literal value, expected ${JSON.stringify(e.expected, s.ZS.jsonStringifyReplacer)}`;
            break;
          case t.eq.unrecognized_keys:
            a = `Unrecognized key(s) in object: ${s.ZS.joinValues(e.keys, ", ")}`;
            break;
          case t.eq.invalid_union:
            a = "Invalid input";
            break;
          case t.eq.invalid_union_discriminator:
            a = `Invalid discriminator value. Expected ${s.ZS.joinValues(e.options)}`;
            break;
          case t.eq.invalid_enum_value:
            a = `Invalid enum value. Expected ${s.ZS.joinValues(e.options)}, received '${e.received}'`;
            break;
          case t.eq.invalid_arguments:
            a = "Invalid function arguments";
            break;
          case t.eq.invalid_return_type:
            a = "Invalid function return type";
            break;
          case t.eq.invalid_date:
            a = "Invalid date";
            break;
          case t.eq.invalid_string:
            "object" == typeof e.validation ? "includes" in e.validation ? (a = `Invalid input: must include "${e.validation.includes}"`, "number" == typeof e.validation.position && (a = `${a} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? a = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? a = `Invalid input: must end with "${e.validation.endsWith}"` : s.ZS.assertNever(e.validation) : a = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
            break;
          case t.eq.too_small:
            a = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : "number" === e.type || "bigint" === e.type ? `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : "Invalid input";
            break;
          case t.eq.too_big:
            a = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : "number" === e.type ? `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "bigint" === e.type ? `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : "Invalid input";
            break;
          case t.eq.custom:
            a = "Invalid input";
            break;
          case t.eq.invalid_intersection_types:
            a = "Intersection results could not be merged";
            break;
          case t.eq.not_multiple_of:
            a = `Number must be a multiple of ${e.multipleOf}`;
            break;
          case t.eq.not_finite:
            a = "Number must be finite";
            break;
          default:
            a = n.defaultError, s.ZS.assertNever(e);
        }
        return {
          message: a
        };
      };
      let r = o;
      function i() {
        return r;
      }
      var m;
      !function (e) {
        e.errToObj = e => "string" == typeof e ? {
          message: e
        } : e || {}, e.toString = e => "string" == typeof e ? e : e?.message;
      }(m || (m = {}));
      const l = e => {
        const {
            data: n,
            path: a,
            errorMaps: t,
            issueData: s
          } = e,
          o = [...a, ...(s.path || [])],
          r = {
            ...s,
            path: o
          };
        if (void 0 !== s.message) return {
          ...s,
          path: o,
          message: s.message
        };
        let i = "";
        const m = t.filter(e => !!e).slice().reverse();
        for (const e of m) i = e(r, {
          data: n,
          defaultError: i
        }).message;
        return {
          ...s,
          path: o,
          message: i
        };
      };
      function c(e, n) {
        const a = i(),
          t = l({
            issueData: n,
            data: e.data,
            path: e.path,
            errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, a, a === o ? void 0 : o].filter(e => !!e)
          });
        e.common.issues.push(t);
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
        static mergeArray(e, n) {
          const a = [];
          for (const t of n) {
            if ("aborted" === t.status) return u;
            "dirty" === t.status && e.dirty(), a.push(t.value);
          }
          return {
            status: e.value,
            value: a
          };
        }
        static async mergeObjectAsync(e, n) {
          const a = [];
          for (const e of n) {
            const n = await e.key,
              t = await e.value;
            a.push({
              key: n,
              value: t
            });
          }
          return d.mergeObjectSync(e, a);
        }
        static mergeObjectSync(e, n) {
          const a = {};
          for (const t of n) {
            const {
              key: n,
              value: s
            } = t;
            if ("aborted" === n.status) return u;
            if ("aborted" === s.status) return u;
            "dirty" === n.status && e.dirty(), "dirty" === s.status && e.dirty(), "__proto__" === n.value || void 0 === s.value && !t.alwaysSet || (a[n.value] = s.value);
          }
          return {
            status: e.value,
            value: a
          };
        }
      }
      const u = Object.freeze({
          status: "aborted"
        }),
        p = e => ({
          status: "dirty",
          value: e
        }),
        T = e => ({
          status: "valid",
          value: e
        }),
        _ = e => "aborted" === e.status,
        g = e => "dirty" === e.status,
        k = e => "valid" === e.status,
        f = e => "undefined" != typeof Promise && e instanceof Promise;
      class h {
        constructor(e, n, a, t) {
          this._cachedPath = [], this.parent = e, this.data = n, this._path = a, this._key = t;
        }
        get path() {
          return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
        }
      }
      const v = (e, n) => {
        if (k(n)) return {
          success: !0,
          data: n.value
        };
        if (!e.common.issues.length) throw new Error("Validation failed but no issues detected.");
        return {
          success: !1,
          get error() {
            if (this._error) return this._error;
            const n = new t.G(e.common.issues);
            return this._error = n, this._error;
          }
        };
      };
      function y(e) {
        if (!e) return {};
        const {
          errorMap: n,
          invalid_type_error: a,
          required_error: t,
          description: s
        } = e;
        if (n && (a || t)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
        if (n) return {
          errorMap: n,
          description: s
        };
        return {
          errorMap: (n, s) => {
            const {
              message: o
            } = e;
            return "invalid_enum_value" === n.code ? {
              message: o ?? s.defaultError
            } : void 0 === s.data ? {
              message: o ?? t ?? s.defaultError
            } : "invalid_type" !== n.code ? {
              message: s.defaultError
            } : {
              message: o ?? a ?? s.defaultError
            };
          },
          description: s
        };
      }
      class E {
        get description() {
          return this._def.description;
        }
        _getType(e) {
          return (0, s.CR)(e.data);
        }
        _getOrReturnCtx(e, n) {
          return n || {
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
          const n = this._parse(e);
          if (f(n)) throw new Error("Synchronous parse encountered promise.");
          return n;
        }
        _parseAsync(e) {
          const n = this._parse(e);
          return Promise.resolve(n);
        }
        parse(e, n) {
          const a = this.safeParse(e, n);
          if (a.success) return a.data;
          throw a.error;
        }
        safeParse(e, n) {
          const a = {
              common: {
                issues: [],
                async: n?.async ?? !1,
                contextualErrorMap: n?.errorMap
              },
              path: n?.path || [],
              schemaErrorMap: this._def.errorMap,
              parent: null,
              data: e,
              parsedType: (0, s.CR)(e)
            },
            t = this._parseSync({
              data: e,
              path: a.path,
              parent: a
            });
          return v(a, t);
        }
        "~validate"(e) {
          const n = {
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
            const a = this._parseSync({
              data: e,
              path: [],
              parent: n
            });
            return k(a) ? {
              value: a.value
            } : {
              issues: n.common.issues
            };
          } catch (e) {
            e?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), n.common = {
              issues: [],
              async: !0
            };
          }
          return this._parseAsync({
            data: e,
            path: [],
            parent: n
          }).then(e => k(e) ? {
            value: e.value
          } : {
            issues: n.common.issues
          });
        }
        async parseAsync(e, n) {
          const a = await this.safeParseAsync(e, n);
          if (a.success) return a.data;
          throw a.error;
        }
        async safeParseAsync(e, n) {
          const a = {
              common: {
                issues: [],
                contextualErrorMap: n?.errorMap,
                async: !0
              },
              path: n?.path || [],
              schemaErrorMap: this._def.errorMap,
              parent: null,
              data: e,
              parsedType: (0, s.CR)(e)
            },
            t = this._parse({
              data: e,
              path: a.path,
              parent: a
            }),
            o = await (f(t) ? t : Promise.resolve(t));
          return v(a, o);
        }
        refine(e, n) {
          const a = e => "string" == typeof n || void 0 === n ? {
            message: n
          } : "function" == typeof n ? n(e) : n;
          return this._refinement((n, s) => {
            const o = e(n),
              r = () => s.addIssue({
                code: t.eq.custom,
                ...a(n)
              });
            return "undefined" != typeof Promise && o instanceof Promise ? o.then(e => !!e || (r(), !1)) : !!o || (r(), !1);
          });
        }
        refinement(e, n) {
          return this._refinement((a, t) => !!e(a) || (t.addIssue("function" == typeof n ? n(a, t) : n), !1));
        }
        _refinement(e) {
          return new ye({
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
          return Ee.create(this, this._def);
        }
        nullable() {
          return Se.create(this, this._def);
        }
        nullish() {
          return this.nullable().optional();
        }
        array() {
          return te.create(this);
        }
        promise() {
          return ve.create(this, this._def);
        }
        or(e) {
          return re.create([this, e], this._def);
        }
        and(e) {
          return ce.create(this, e, this._def);
        }
        transform(e) {
          return new ye({
            ...y(this._def),
            schema: this,
            typeName: Me.ZodEffects,
            effect: {
              type: "transform",
              transform: e
            }
          });
        }
        default(e) {
          const n = "function" == typeof e ? e : () => e;
          return new Ne({
            ...y(this._def),
            innerType: this,
            defaultValue: n,
            typeName: Me.ZodDefault
          });
        }
        brand() {
          return new we({
            typeName: Me.ZodBranded,
            type: this,
            ...y(this._def)
          });
        }
        catch(e) {
          const n = "function" == typeof e ? e : () => e;
          return new Ie({
            ...y(this._def),
            innerType: this,
            catchValue: n,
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
          return be.create(this, e);
        }
        readonly() {
          return Ce.create(this);
        }
        isOptional() {
          return this.safeParse(void 0).success;
        }
        isNullable() {
          return this.safeParse(null).success;
        }
      }
      const S = /^c[^\s-]{8,}$/i,
        N = /^[0-9a-z]+$/,
        I = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
        R = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
        w = /^[a-z0-9_-]{21}$/i,
        b = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
        C = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
        O = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
      let M;
      const P = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        A = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
        D = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
        x = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
        U = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
        F = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
        L = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
        B = new RegExp(`^${L}$`);
      function G(e) {
        let n = "[0-5]\\d";
        e.precision ? n = `${n}\\.\\d{${e.precision}}` : null == e.precision && (n = `${n}(\\.\\d+)?`);
        return `([01]\\d|2[0-3]):[0-5]\\d(:${n})${e.precision ? "+" : "?"}`;
      }
      function q(e) {
        let n = `${L}T${G(e)}`;
        const a = [];
        return a.push(e.local ? "Z?" : "Z"), e.offset && a.push("([+-]\\d{2}:?\\d{2})"), n = `${n}(${a.join("|")})`, new RegExp(`^${n}$`);
      }
      function j(e, n) {
        if (!b.test(e)) return !1;
        try {
          const [a] = e.split(".");
          if (!a) return !1;
          const t = a.replace(/-/g, "+").replace(/_/g, "/").padEnd(a.length + (4 - a.length % 4) % 4, "="),
            s = JSON.parse(atob(t));
          return "object" == typeof s && null !== s && (!("typ" in s) || "JWT" === s?.typ) && !!s.alg && (!n || s.alg === n);
        } catch {
          return !1;
        }
      }
      function $(e, n) {
        return !("v4" !== n && n || !A.test(e)) || !("v6" !== n && n || !x.test(e));
      }
      class Y extends E {
        _parse(e) {
          this._def.coerce && (e.data = String(e.data));
          if (this._getType(e) !== s.Zp.string) {
            const n = this._getOrReturnCtx(e);
            return c(n, {
              code: t.eq.invalid_type,
              expected: s.Zp.string,
              received: n.parsedType
            }), u;
          }
          const n = new d();
          let a;
          for (const i of this._def.checks) if ("min" === i.kind) e.data.length < i.value && (a = this._getOrReturnCtx(e, a), c(a, {
            code: t.eq.too_small,
            minimum: i.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: i.message
          }), n.dirty());else if ("max" === i.kind) e.data.length > i.value && (a = this._getOrReturnCtx(e, a), c(a, {
            code: t.eq.too_big,
            maximum: i.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: i.message
          }), n.dirty());else if ("length" === i.kind) {
            const s = e.data.length > i.value,
              o = e.data.length < i.value;
            (s || o) && (a = this._getOrReturnCtx(e, a), s ? c(a, {
              code: t.eq.too_big,
              maximum: i.value,
              type: "string",
              inclusive: !0,
              exact: !0,
              message: i.message
            }) : o && c(a, {
              code: t.eq.too_small,
              minimum: i.value,
              type: "string",
              inclusive: !0,
              exact: !0,
              message: i.message
            }), n.dirty());
          } else if ("email" === i.kind) O.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "email",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty());else if ("emoji" === i.kind) M || (M = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), M.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "emoji",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty());else if ("uuid" === i.kind) R.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "uuid",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty());else if ("nanoid" === i.kind) w.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "nanoid",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty());else if ("cuid" === i.kind) S.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "cuid",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty());else if ("cuid2" === i.kind) N.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "cuid2",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty());else if ("ulid" === i.kind) I.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "ulid",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty());else if ("url" === i.kind) try {
            new URL(e.data);
          } catch {
            a = this._getOrReturnCtx(e, a), c(a, {
              validation: "url",
              code: t.eq.invalid_string,
              message: i.message
            }), n.dirty();
          } else if ("regex" === i.kind) {
            i.regex.lastIndex = 0;
            i.regex.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
              validation: "regex",
              code: t.eq.invalid_string,
              message: i.message
            }), n.dirty());
          } else if ("trim" === i.kind) e.data = e.data.trim();else if ("includes" === i.kind) e.data.includes(i.value, i.position) || (a = this._getOrReturnCtx(e, a), c(a, {
            code: t.eq.invalid_string,
            validation: {
              includes: i.value,
              position: i.position
            },
            message: i.message
          }), n.dirty());else if ("toLowerCase" === i.kind) e.data = e.data.toLowerCase();else if ("toUpperCase" === i.kind) e.data = e.data.toUpperCase();else if ("startsWith" === i.kind) e.data.startsWith(i.value) || (a = this._getOrReturnCtx(e, a), c(a, {
            code: t.eq.invalid_string,
            validation: {
              startsWith: i.value
            },
            message: i.message
          }), n.dirty());else if ("endsWith" === i.kind) e.data.endsWith(i.value) || (a = this._getOrReturnCtx(e, a), c(a, {
            code: t.eq.invalid_string,
            validation: {
              endsWith: i.value
            },
            message: i.message
          }), n.dirty());else if ("datetime" === i.kind) {
            q(i).test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
              code: t.eq.invalid_string,
              validation: "datetime",
              message: i.message
            }), n.dirty());
          } else if ("date" === i.kind) {
            B.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
              code: t.eq.invalid_string,
              validation: "date",
              message: i.message
            }), n.dirty());
          } else if ("time" === i.kind) {
            new RegExp(`^${G(i)}$`).test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
              code: t.eq.invalid_string,
              validation: "time",
              message: i.message
            }), n.dirty());
          } else "duration" === i.kind ? C.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "duration",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty()) : "ip" === i.kind ? (o = e.data, ("v4" !== (r = i.version) && r || !P.test(o)) && ("v6" !== r && r || !D.test(o)) && (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "ip",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty())) : "jwt" === i.kind ? j(e.data, i.alg) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "jwt",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty()) : "cidr" === i.kind ? $(e.data, i.version) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "cidr",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty()) : "base64" === i.kind ? U.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "base64",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty()) : "base64url" === i.kind ? F.test(e.data) || (a = this._getOrReturnCtx(e, a), c(a, {
            validation: "base64url",
            code: t.eq.invalid_string,
            message: i.message
          }), n.dirty()) : s.ZS.assertNever(i);
          var o, r;
          return {
            status: n.value,
            value: e.data
          };
        }
        _regex(e, n, a) {
          return this.refinement(n => e.test(n), {
            validation: n,
            code: t.eq.invalid_string,
            ...m.errToObj(a)
          });
        }
        _addCheck(e) {
          return new Y({
            ...this._def,
            checks: [...this._def.checks, e]
          });
        }
        email(e) {
          return this._addCheck({
            kind: "email",
            ...m.errToObj(e)
          });
        }
        url(e) {
          return this._addCheck({
            kind: "url",
            ...m.errToObj(e)
          });
        }
        emoji(e) {
          return this._addCheck({
            kind: "emoji",
            ...m.errToObj(e)
          });
        }
        uuid(e) {
          return this._addCheck({
            kind: "uuid",
            ...m.errToObj(e)
          });
        }
        nanoid(e) {
          return this._addCheck({
            kind: "nanoid",
            ...m.errToObj(e)
          });
        }
        cuid(e) {
          return this._addCheck({
            kind: "cuid",
            ...m.errToObj(e)
          });
        }
        cuid2(e) {
          return this._addCheck({
            kind: "cuid2",
            ...m.errToObj(e)
          });
        }
        ulid(e) {
          return this._addCheck({
            kind: "ulid",
            ...m.errToObj(e)
          });
        }
        base64(e) {
          return this._addCheck({
            kind: "base64",
            ...m.errToObj(e)
          });
        }
        base64url(e) {
          return this._addCheck({
            kind: "base64url",
            ...m.errToObj(e)
          });
        }
        jwt(e) {
          return this._addCheck({
            kind: "jwt",
            ...m.errToObj(e)
          });
        }
        ip(e) {
          return this._addCheck({
            kind: "ip",
            ...m.errToObj(e)
          });
        }
        cidr(e) {
          return this._addCheck({
            kind: "cidr",
            ...m.errToObj(e)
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
            ...m.errToObj(e?.message)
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
            ...m.errToObj(e?.message)
          });
        }
        duration(e) {
          return this._addCheck({
            kind: "duration",
            ...m.errToObj(e)
          });
        }
        regex(e, n) {
          return this._addCheck({
            kind: "regex",
            regex: e,
            ...m.errToObj(n)
          });
        }
        includes(e, n) {
          return this._addCheck({
            kind: "includes",
            value: e,
            position: n?.position,
            ...m.errToObj(n?.message)
          });
        }
        startsWith(e, n) {
          return this._addCheck({
            kind: "startsWith",
            value: e,
            ...m.errToObj(n)
          });
        }
        endsWith(e, n) {
          return this._addCheck({
            kind: "endsWith",
            value: e,
            ...m.errToObj(n)
          });
        }
        min(e, n) {
          return this._addCheck({
            kind: "min",
            value: e,
            ...m.errToObj(n)
          });
        }
        max(e, n) {
          return this._addCheck({
            kind: "max",
            value: e,
            ...m.errToObj(n)
          });
        }
        length(e, n) {
          return this._addCheck({
            kind: "length",
            value: e,
            ...m.errToObj(n)
          });
        }
        nonempty(e) {
          return this.min(1, m.errToObj(e));
        }
        trim() {
          return new Y({
            ...this._def,
            checks: [...this._def.checks, {
              kind: "trim"
            }]
          });
        }
        toLowerCase() {
          return new Y({
            ...this._def,
            checks: [...this._def.checks, {
              kind: "toLowerCase"
            }]
          });
        }
        toUpperCase() {
          return new Y({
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
          for (const n of this._def.checks) "min" === n.kind && (null === e || n.value > e) && (e = n.value);
          return e;
        }
        get maxLength() {
          let e = null;
          for (const n of this._def.checks) "max" === n.kind && (null === e || n.value < e) && (e = n.value);
          return e;
        }
      }
      function V(e, n) {
        const a = (e.toString().split(".")[1] || "").length,
          t = (n.toString().split(".")[1] || "").length,
          s = a > t ? a : t;
        return Number.parseInt(e.toFixed(s).replace(".", "")) % Number.parseInt(n.toFixed(s).replace(".", "")) / 10 ** s;
      }
      Y.create = e => new Y({
        checks: [],
        typeName: Me.ZodString,
        coerce: e?.coerce ?? !1,
        ...y(e)
      });