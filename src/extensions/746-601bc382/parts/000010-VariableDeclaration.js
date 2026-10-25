var a, n;
    s.d(t, {
      Nl: () => Ee,
      fc: () => Fe,
      ai: () => Re,
      Ik: () => $e,
      KC: () => Pe
    }), function (e) {
      e.assertEqual = e => {}, e.assertIs = function (e) {}, e.assertNever = function (e) {
        throw new Error();
      }, e.arrayToEnum = e => {
        const t = {};
        for (const s of e) t[s] = s;
        return t;
      }, e.getValidEnumValues = t => {
        const s = e.objectKeys(t).filter(e => "number" != typeof t[t[e]]),
          a = {};
        for (const e of s) a[e] = t[e];
        return e.objectValues(a);
      }, e.objectValues = t => e.objectKeys(t).map((function (e) {
        return t[e];
      })), e.objectKeys = "function" == typeof Object.keys ? e => Object.keys(e) : e => {
        const t = [];
        for (const s in e) Object.prototype.hasOwnProperty.call(e, s) && t.push(s);
        return t;
      }, e.find = (e, t) => {
        for (const s of e) if (t(s)) return s;
      }, e.isInteger = "function" == typeof Number.isInteger ? e => Number.isInteger(e) : e => "number" == typeof e && Number.isFinite(e) && Math.floor(e) === e, e.joinValues = function (e, t = " | ") {
        return e.map(e => "string" == typeof e ? `'${e}'` : e).join(t);
      }, e.jsonStringifyReplacer = (e, t) => "bigint" == typeof t ? t.toString() : t;
    }(a || (a = {})), function (e) {
      e.mergeShapes = (e, t) => ({
        ...e,
        ...t
      });
    }(n || (n = {}));
    const r = a.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      i = e => {
        switch (typeof e) {
          case "undefined":
            return r.undefined;
          case "string":
            return r.string;
          case "number":
            return Number.isNaN(e) ? r.nan : r.number;
          case "boolean":
            return r.boolean;
          case "function":
            return r.function;
          case "bigint":
            return r.bigint;
          case "symbol":
            return r.symbol;
          case "object":
            return Array.isArray(e) ? r.array : null === e ? r.null : e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch ? r.promise : "undefined" != typeof Map && e instanceof Map ? r.map : "undefined" != typeof Set && e instanceof Set ? r.set : "undefined" != typeof Date && e instanceof Date ? r.date : r.object;
          default:
            return r.unknown;
        }
      },
      d = a.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class o extends Error {
      get errors() {
        return this.issues;
      }
      constructor(e) {
        super(), this.issues = [], this.addIssue = e => {
          this.issues = [...this.issues, e];
        }, this.addIssues = (e = []) => {
          this.issues = [...this.issues, ...e];
        };
        const t = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e;
      }
      format(e) {
        const t = e || function (e) {
            return e.message;
          },
          s = {
            _errors: []
          },
          a = e => {
            for (const n of e.issues) if ("invalid_union" === n.code) n.unionErrors.map(a);else if ("invalid_return_type" === n.code) a(n.returnTypeError);else if ("invalid_arguments" === n.code) a(n.argumentsError);else if (0 === n.path.length) s._errors.push(t(n));else {
              let e = s,
                a = 0;
              for (; a < n.path.length;) {
                const s = n.path[a];
                a === n.path.length - 1 ? (e[s] = e[s] || {
                  _errors: []
                }, e[s]._errors.push(t(n))) : e[s] = e[s] || {
                  _errors: []
                }, e = e[s], a++;
              }
            }
          };
        return a(this), s;
      }
      static assert(e) {
        if (!(e instanceof o)) throw new Error(`Not a ZodError: ${e}`);
      }
      toString() {
        return this.message;
      }
      get message() {
        return JSON.stringify(this.issues, a.jsonStringifyReplacer, 2);
      }
      get isEmpty() {
        return 0 === this.issues.length;
      }
      flatten(e = e => e.message) {
        const t = {},
          s = [];
        for (const a of this.issues) if (a.path.length > 0) {
          const s = a.path[0];
          t[s] = t[s] || [], t[s].push(e(a));
        } else s.push(e(a));
        return {
          formErrors: s,
          fieldErrors: t
        };
      }
      get formErrors() {
        return this.flatten();
      }
    }
    o.create = e => new o(e);
    const u = (e, t) => {
      let s;
      switch (e.code) {
        case d.invalid_type:
          s = e.received === r.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
          break;
        case d.invalid_literal:
          s = `Invalid literal value, expected ${JSON.stringify(e.expected, a.jsonStringifyReplacer)}`;
          break;
        case d.unrecognized_keys:
          s = `Unrecognized key(s) in object: ${a.joinValues(e.keys, ", ")}`;
          break;
        case d.invalid_union:
          s = "Invalid input";
          break;
        case d.invalid_union_discriminator:
          s = `Invalid discriminator value. Expected ${a.joinValues(e.options)}`;
          break;
        case d.invalid_enum_value:
          s = `Invalid enum value. Expected ${a.joinValues(e.options)}, received '${e.received}'`;
          break;
        case d.invalid_arguments:
          s = "Invalid function arguments";
          break;
        case d.invalid_return_type:
          s = "Invalid function return type";
          break;
        case d.invalid_date:
          s = "Invalid date";
          break;
        case d.invalid_string:
          "object" == typeof e.validation ? "includes" in e.validation ? (s = `Invalid input: must include "${e.validation.includes}"`, "number" == typeof e.validation.position && (s = `${s} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? s = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? s = `Invalid input: must end with "${e.validation.endsWith}"` : a.assertNever(e.validation) : s = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
          break;
        case d.too_small:
          s = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : "number" === e.type || "bigint" === e.type ? `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : "Invalid input";
          break;
        case d.too_big:
          s = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : "number" === e.type ? `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "bigint" === e.type ? `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : "Invalid input";
          break;
        case d.custom:
          s = "Invalid input";
          break;
        case d.invalid_intersection_types:
          s = "Intersection results could not be merged";
          break;
        case d.not_multiple_of:
          s = `Number must be a multiple of ${e.multipleOf}`;
          break;
        case d.not_finite:
          s = "Number must be finite";
          break;
        default:
          s = t.defaultError, a.assertNever(e);
      }
      return {
        message: s
      };
    };
    let c = u;
    function l() {
      return c;
    }
    var h;
    !function (e) {
      e.errToObj = e => "string" == typeof e ? {
        message: e
      } : e || {}, e.toString = e => "string" == typeof e ? e : e?.message;
    }(h || (h = {}));
    const p = e => {
      const {
          data: t,
          path: s,
          errorMaps: a,
          issueData: n
        } = e,
        r = [...s, ...(n.path || [])],
        i = {
          ...n,
          path: r
        };
      if (void 0 !== n.message) return {
        ...n,
        path: r,
        message: n.message
      };
      let d = "";
      const o = a.filter(e => !!e).slice().reverse();
      for (const e of o) d = e(i, {
        data: t,
        defaultError: d
      }).message;
      return {
        ...n,
        path: r,
        message: d
      };
    };
    function m(e, t) {
      const s = l(),
        a = p({
          issueData: t,
          data: e.data,
          path: e.path,
          errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, s, s === u ? void 0 : u].filter(e => !!e)
        });
      e.common.issues.push(a);
    }
    class f {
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
        const s = [];
        for (const a of t) {
          if ("aborted" === a.status) return _;
          "dirty" === a.status && e.dirty(), s.push(a.value);
        }
        return {
          status: e.value,
          value: s
        };
      }
      static async mergeObjectAsync(e, t) {
        const s = [];
        for (const e of t) {
          const t = await e.key,
            a = await e.value;
          s.push({
            key: t,
            value: a
          });
        }
        return f.mergeObjectSync(e, s);
      }
      static mergeObjectSync(e, t) {
        const s = {};
        for (const a of t) {
          const {
            key: t,
            value: n
          } = a;
          if ("aborted" === t.status) return _;
          if ("aborted" === n.status) return _;
          "dirty" === t.status && e.dirty(), "dirty" === n.status && e.dirty(), "__proto__" === t.value || void 0 === n.value && !a.alwaysSet || (s[t.value] = n.value);
        }
        return {
          status: e.value,
          value: s
        };
      }
    }
    const _ = Object.freeze({
        status: "aborted"
      }),
      y = e => ({
        status: "dirty",
        value: e
      }),
      g = e => ({
        status: "valid",
        value: e
      }),
      v = e => "aborted" === e.status,
      k = e => "dirty" === e.status,
      x = e => "valid" === e.status,
      b = e => "undefined" != typeof Promise && e instanceof Promise;
    class w {
      constructor(e, t, s, a) {
        this._cachedPath = [], this.parent = e, this.data = t, this._path = s, this._key = a;
      }
      get path() {
        return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
      }
    }
    const Z = (e, t) => {
      if (x(t)) return {
        success: !0,
        data: t.value
      };
      if (!e.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const t = new o(e.common.issues);
          return this._error = t, this._error;
        }
      };
    };
    function O(e) {
      if (!e) return {};
      const {
        errorMap: t,
        invalid_type_error: s,
        required_error: a,
        description: n
      } = e;
      if (t && (s || a)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (t) return {
        errorMap: t,
        description: n
      };
      return {
        errorMap: (t, n) => {
          const {
            message: r
          } = e;
          return "invalid_enum_value" === t.code ? {
            message: r ?? n.defaultError
          } : void 0 === n.data ? {
            message: r ?? a ?? n.defaultError
          } : "invalid_type" !== t.code ? {
            message: n.defaultError
          } : {
            message: r ?? s ?? n.defaultError
          };
        },
        description: n
      };
    }
    class T {
      get description() {
        return this._def.description;
      }
      _getType(e) {
        return i(e.data);
      }
      _getOrReturnCtx(e, t) {
        return t || {
          common: e.parent.common,
          data: e.data,
          parsedType: i(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent
        };
      }
      _processInputParams(e) {
        return {
          status: new f(),
          ctx: {
            common: e.parent.common,
            data: e.data,
            parsedType: i(e.data),
            schemaErrorMap: this._def.errorMap,
            path: e.path,
            parent: e.parent
          }
        };
      }
      _parseSync(e) {
        const t = this._parse(e);
        if (b(t)) throw new Error("Synchronous parse encountered promise.");
        return t;
      }
      _parseAsync(e) {
        const t = this._parse(e);
        return Promise.resolve(t);
      }
      parse(e, t) {
        const s = this.safeParse(e, t);
        if (s.success) return s.data;
        throw s.error;
      }
      safeParse(e, t) {
        const s = {
            common: {
              issues: [],
              async: t?.async ?? !1,
              contextualErrorMap: t?.errorMap
            },
            path: t?.path || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: i(e)
          },
          a = this._parseSync({
            data: e,
            path: s.path,
            parent: s
          });
        return Z(s, a);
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
          parsedType: i(e)
        };
        if (!this["~standard"].async) try {
          const s = this._parseSync({
            data: e,
            path: [],
            parent: t
          });
          return x(s) ? {
            value: s.value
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
        }).then(e => x(e) ? {
          value: e.value
        } : {
          issues: t.common.issues
        });
      }
      async parseAsync(e, t) {
        const s = await this.safeParseAsync(e, t);
        if (s.success) return s.data;
        throw s.error;
      }
      async safeParseAsync(e, t) {
        const s = {
            common: {
              issues: [],
              contextualErrorMap: t?.errorMap,
              async: !0
            },
            path: t?.path || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: i(e)
          },
          a = this._parse({
            data: e,
            path: s.path,
            parent: s
          }),
          n = await (b(a) ? a : Promise.resolve(a));
        return Z(s, n);
      }
      refine(e, t) {
        const s = e => "string" == typeof t || void 0 === t ? {
          message: t
        } : "function" == typeof t ? t(e) : t;
        return this._refinement((t, a) => {
          const n = e(t),
            r = () => a.addIssue({
              code: d.custom,
              ...s(t)
            });
          return "undefined" != typeof Promise && n instanceof Promise ? n.then(e => !!e || (r(), !1)) : !!n || (r(), !1);
        });
      }
      refinement(e, t) {
        return this._refinement((s, a) => !!e(s) || (a.addIssue("function" == typeof t ? t(s, a) : t), !1));
      }
      _refinement(e) {
        return new be({
          schema: this,
          typeName: Ie.ZodEffects,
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
        return we.create(this, this._def);
      }
      nullable() {
        return Ze.create(this, this._def);
      }
      nullish() {
        return this.nullable().optional();
      }
      array() {
        return de.create(this);
      }
      promise() {
        return xe.create(this, this._def);
      }
      or(e) {
        return ce.create([this, e], this._def);
      }
      and(e) {
        return he.create(this, e, this._def);
      }
      transform(e) {
        return new be({
          ...O(this._def),
          schema: this,
          typeName: Ie.ZodEffects,
          effect: {
            type: "transform",
            transform: e
          }
        });
      }
      default(e) {
        const t = "function" == typeof e ? e : () => e;
        return new Oe({
          ...O(this._def),
          innerType: this,
          defaultValue: t,
          typeName: Ie.ZodDefault
        });
      }
      brand() {
        return new Ne({
          typeName: Ie.ZodBranded,
          type: this,
          ...O(this._def)
        });
      }
      catch(e) {
        const t = "function" == typeof e ? e : () => e;
        return new Te({
          ...O(this._def),
          innerType: this,
          catchValue: t,
          typeName: Ie.ZodCatch
        });
      }
      describe(e) {
        return new (0, this.constructor)({
          ...this._def,
          description: e
        });
      }
      pipe(e) {
        return Ae.create(this, e);
      }
      readonly() {
        return Se.create(this);
      }
      isOptional() {
        return this.safeParse(void 0).success;
      }
      isNullable() {
        return this.safeParse(null).success;
      }
    }
    const C = /^c[^\s-]{8,}$/i,
      N = /^[0-9a-z]+$/,
      A = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
      S = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      j = /^[a-z0-9_-]{21}$/i,
      I = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
      E = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      R = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let $;
    const P = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      F = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
      L = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
      z = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
      M = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      D = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
      V = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      K = new RegExp(`^${V}$`);
    function U(e) {
      let t = "[0-5]\\d";
      e.precision ? t = `${t}\\.\\d{${e.precision}}` : null == e.precision && (t = `${t}(\\.\\d+)?`);
      return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${e.precision ? "+" : "?"}`;
    }
    function B(e) {
      let t = `${V}T${U(e)}`;
      const s = [];
      return s.push(e.local ? "Z?" : "Z"), e.offset && s.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${s.join("|")})`, new RegExp(`^${t}$`);
    }
    function W(e, t) {
      if (!I.test(e)) return !1;
      try {
        const [s] = e.split(".");
        if (!s) return !1;
        const a = s.replace(/-/g, "+").replace(/_/g, "/").padEnd(s.length + (4 - s.length % 4) % 4, "="),
          n = JSON.parse(atob(a));
        return "object" == typeof n && null !== n && (!("typ" in n) || "JWT" === n?.typ) && !!n.alg && (!t || n.alg === t);
      } catch {
        return !1;
      }
    }
    function q(e, t) {
      return !("v4" !== t && t || !F.test(e)) || !("v6" !== t && t || !z.test(e));
    }