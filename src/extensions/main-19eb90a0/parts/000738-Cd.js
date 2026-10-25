function Cd(e, t) {
      return new e({
        type: "string",
        format: "email",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Td(e, t) {
      return new e({
        type: "string",
        format: "guid",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Pd(e, t) {
      return new e({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Ad(e, t) {
      return new e({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v4",
        ...Ca(t)
      });
    }
    function Jd(e, t) {
      return new e({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v6",
        ...Ca(t)
      });
    }
    function Rd(e, t) {
      return new e({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v7",
        ...Ca(t)
      });
    }
    function Bd(e, t) {
      return new e({
        type: "string",
        format: "url",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Md(e, t) {
      return new e({
        type: "string",
        format: "emoji",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function qd(e, t) {
      return new e({
        type: "string",
        format: "nanoid",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Od(e, t) {
      return new e({
        type: "string",
        format: "cuid",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Dd(e, t) {
      return new e({
        type: "string",
        format: "cuid2",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Nd(e, t) {
      return new e({
        type: "string",
        format: "ulid",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Ud(e, t) {
      return new e({
        type: "string",
        format: "xid",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Fd(e, t) {
      return new e({
        type: "string",
        format: "ksuid",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function $d(e, t) {
      return new e({
        type: "string",
        format: "ipv4",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Ld(e, t) {
      return new e({
        type: "string",
        format: "ipv6",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function jd(e, t) {
      return new e({
        type: "string",
        format: "cidrv4",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Gd(e, t) {
      return new e({
        type: "string",
        format: "cidrv6",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function zd(e, t) {
      return new e({
        type: "string",
        format: "base64",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Hd(e, t) {
      return new e({
        type: "string",
        format: "base64url",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Wd(e, t) {
      return new e({
        type: "string",
        format: "e164",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Kd(e, t) {
      return new e({
        type: "string",
        format: "jwt",
        check: "string_format",
        abort: !1,
        ...Ca(t)
      });
    }
    function Vd(e, t) {
      return new hl({
        check: "less_than",
        ...Ca(t),
        value: e,
        inclusive: !1
      });
    }
    function Yd(e, t) {
      return new hl({
        check: "less_than",
        ...Ca(t),
        value: e,
        inclusive: !0
      });
    }
    function Zd(e, t) {
      return new fl({
        check: "greater_than",
        ...Ca(t),
        value: e,
        inclusive: !1
      });
    }
    function Qd(e, t) {
      return new fl({
        check: "greater_than",
        ...Ca(t),
        value: e,
        inclusive: !0
      });
    }
    function Xd(e) {
      return Zd(0, e);
    }
    function ep(e) {
      return Vd(0, e);
    }
    function tp(e) {
      return Yd(0, e);
    }
    function rp(e) {
      return Qd(0, e);
    }
    function np(e, t) {
      return new gl({
        check: "multiple_of",
        ...Ca(t),
        value: e
      });
    }
    function sp(e, t) {
      return new vl({
        check: "max_size",
        ...Ca(t),
        maximum: e
      });
    }
    function op(e, t) {
      return new _l({
        check: "min_size",
        ...Ca(t),
        minimum: e
      });
    }
    function ip(e, t) {
      return new bl({
        check: "size_equals",
        ...Ca(t),
        size: e
      });
    }
    function ap(e, t) {
      return new Sl({
        check: "max_length",
        ...Ca(t),
        maximum: e
      });
    }
    function cp(e, t) {
      return new kl({
        check: "min_length",
        ...Ca(t),
        minimum: e
      });
    }
    function lp(e, t) {
      return new Il({
        check: "length_equals",
        ...Ca(t),
        length: e
      });
    }
    function up(e, t) {
      return new El({
        check: "string_format",
        format: "regex",
        ...Ca(t),
        pattern: e
      });
    }
    function dp(e) {
      return new Cl({
        check: "string_format",
        format: "lowercase",
        ...Ca(e)
      });
    }
    function pp(e) {
      return new Tl({
        check: "string_format",
        format: "uppercase",
        ...Ca(e)
      });
    }
    function mp(e, t) {
      return new Pl({
        check: "string_format",
        format: "includes",
        ...Ca(t),
        includes: e
      });
    }
    function hp(e, t) {
      return new Al({
        check: "string_format",
        format: "starts_with",
        ...Ca(t),
        prefix: e
      });
    }
    function fp(e, t) {
      return new Jl({
        check: "string_format",
        format: "ends_with",
        ...Ca(t),
        suffix: e
      });
    }
    function gp(e, t, r) {
      return new Bl({
        check: "property",
        property: e,
        schema: t,
        ...Ca(r)
      });
    }
    function yp(e, t) {
      return new Ml({
        check: "mime_type",
        mime: e,
        ...Ca(t)
      });
    }
    function wp(e) {
      return new ql({
        check: "overwrite",
        tx: e
      });
    }
    function vp(e) {
      return wp(t => t.normalize(e));
    }
    function _p() {
      return wp(e => e.trim());
    }
    function bp() {
      return wp(e => e.toLowerCase());
    }
    function Sp() {
      return wp(e => e.toUpperCase());
    }
    function kp() {
      return wp(e => function (e) {
        return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
      }(e));
    }
    function Ip(e) {
      const t = function (e, t) {
        const r = new pl({
          check: "custom",
          ...Ca(t)
        });
        return r._zod.check = e, r;
      }(r => (r.addIssue = e => {
        if ("string" == typeof e) r.issues.push(Da(e, r.value, t._zod.def));else {
          const n = e;
          n.fatal && (n.continue = !1), n.code ?? (n.code = "custom"), n.input ?? (n.input = r.value), n.inst ?? (n.inst = t), n.continue ?? (n.continue = !t._zod.def.abort), r.issues.push(Da(n));
        }
      }, e(r.value, r)));
      return t;
    }
    function xp(e, t, r, n = {}) {
      const s = Ca(n),
        o = {
          ...Ca(n),
          check: "string_format",
          type: "string",
          format: t,
          fn: "function" == typeof r ? r : e => r.test(e),
          ...s
        };
      r instanceof RegExp && (o.pattern = r);
      return new e(o);
    }
    function Ep(e) {
      let t = e?.target ?? "draft-2020-12";
      return "draft-4" === t && (t = "draft-04"), "draft-7" === t && (t = "draft-07"), {
        processors: e.processors ?? {},
        metadataRegistry: e?.metadata ?? Ed,
        target: t,
        unrepresentable: e?.unrepresentable ?? "throw",
        override: e?.override ?? (() => {}),
        io: e?.io ?? "output",
        counter: 0,
        seen: new Map(),
        cycles: e?.cycles ?? "ref",
        reused: e?.reused ?? "inline",
        external: e?.external ?? void 0
      };
    }
    function Cp(e, t, r = {
      path: [],
      schemaPath: []
    }) {
      var n;
      const s = e._zod.def,
        o = t.seen.get(e);
      if (o) {
        o.count++;
        return r.schemaPath.includes(e) && (o.cycle = r.path), o.schema;
      }
      const i = {
        schema: {},
        count: 1,
        cycle: void 0,
        path: r.path
      };
      t.seen.set(e, i);
      const a = e._zod.toJSONSchema?.();
      if (a) i.schema = a;else {
        const n = {
          ...r,
          schemaPath: [...r.schemaPath, e],
          path: r.path
        };
        if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, i.schema, n);else {
          const r = i.schema,
            o = t.processors[s.type];
          if (!o) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);
          o(e, t, r, n);
        }
        const o = e._zod.parent;
        o && (i.ref || (i.ref = o), Cp(o, t, n), t.seen.get(o).isParent = !0);
      }
      const c = t.metadataRegistry.get(e);
      c && Object.assign(i.schema, c), "input" === t.io && Ap(e) && (delete i.schema.examples, delete i.schema.default), "input" === t.io && i.schema._prefault && ((n = i.schema).default ?? (n.default = i.schema._prefault)), delete i.schema._prefault;
      return t.seen.get(e).schema;
    }
    function Tp(e, t) {
      const r = e.seen.get(t);
      if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
      const n = new Map();
      for (const t of e.seen.entries()) {
        const r = e.metadataRegistry.get(t[0])?.id;
        if (r) {
          const e = n.get(r);
          if (e && e !== t[0]) throw new Error(`Duplicate schema id "${r}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
          n.set(r, t[0]);
        }
      }
      const s = t => {
        if (t[1].schema.$ref) return;
        const n = t[1],
          {
            ref: s,
            defId: o
          } = (t => {
            const n = "draft-2020-12" === e.target ? "$defs" : "definitions";
            if (e.external) {
              const r = e.external.registry.get(t[0])?.id,
                s = e.external.uri ?? (e => e);
              if (r) return {
                ref: s(r)
              };
              const o = t[1].defId ?? t[1].schema.id ?? "schema" + e.counter++;
              return t[1].defId = o, {
                defId: o,
                ref: `${s("__shared")}#/${n}/${o}`
              };
            }
            if (t[1] === r) return {
              ref: "#"
            };
            const s = `#/${n}/`,
              o = t[1].schema.id ?? "__schema" + e.counter++;
            return {
              defId: o,
              ref: s + o
            };
          })(t);
        n.def = {
          ...n.schema
        }, o && (n.defId = o);
        const i = n.schema;
        for (const e in i) delete i[e];
        i.$ref = s;
      };
      if ("throw" === e.cycles) for (const t of e.seen.entries()) {
        const e = t[1];
        if (e.cycle) throw new Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>\n\nSet the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
      for (const r of e.seen.entries()) {
        const n = r[1];
        if (t === r[0]) {
          s(r);
          continue;
        }
        if (e.external) {
          const n = e.external.registry.get(r[0])?.id;
          if (t !== r[0] && n) {
            s(r);
            continue;
          }
        }
        const o = e.metadataRegistry.get(r[0])?.id;
        o ? s(r) : (n.cycle || n.count > 1 && "ref" === e.reused) && s(r);
      }
    }
    function Pp(e, t) {
      const r = e.seen.get(t);
      if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
      const n = t => {
        const r = e.seen.get(t);
        if (null === r.ref) return;
        const s = r.def ?? r.schema,
          o = {
            ...s
          },
          i = r.ref;
        if (r.ref = null, i) {
          n(i);
          const r = e.seen.get(i),
            a = r.schema;
          !a.$ref || "draft-07" !== e.target && "draft-04" !== e.target && "openapi-3.0" !== e.target ? Object.assign(s, a) : (s.allOf = s.allOf ?? [], s.allOf.push(a)), Object.assign(s, o);
          if (t._zod.parent === i) for (const e in s) "$ref" !== e && "allOf" !== e && (e in o || delete s[e]);
          if (a.$ref && r.def) for (const e in s) "$ref" !== e && "allOf" !== e && e in r.def && JSON.stringify(s[e]) === JSON.stringify(r.def[e]) && delete s[e];
        }
        const a = t._zod.parent;
        if (a && a !== i) {
          n(a);
          const t = e.seen.get(a);
          if (t?.schema.$ref && (s.$ref = t.schema.$ref, t.def)) for (const e in s) "$ref" !== e && "allOf" !== e && e in t.def && JSON.stringify(s[e]) === JSON.stringify(t.def[e]) && delete s[e];
        }
        e.override({
          zodSchema: t,
          jsonSchema: s,
          path: r.path ?? []
        });
      };
      for (const t of [...e.seen.entries()].reverse()) n(t[0]);
      const s = {};
      if ("draft-2020-12" === e.target ? s.$schema = "https://json-schema.org/draft/2020-12/schema" : "draft-07" === e.target ? s.$schema = "http://json-schema.org/draft-07/schema#" : "draft-04" === e.target ? s.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
        const r = e.external.registry.get(t)?.id;
        if (!r) throw new Error("Schema is missing an `id` property");
        s.$id = e.external.uri(r);
      }
      Object.assign(s, r.def ?? r.schema);
      const o = e.external?.defs ?? {};
      for (const t of e.seen.entries()) {
        const e = t[1];
        e.def && e.defId && (o[e.defId] = e.def);
      }
      e.external || Object.keys(o).length > 0 && ("draft-2020-12" === e.target ? s.$defs = o : s.definitions = o);
      try {
        const r = JSON.parse(JSON.stringify(s));
        return Object.defineProperty(r, "~standard", {
          value: {
            ...t["~standard"],
            jsonSchema: {
              input: Jp(t, "input", e.processors),
              output: Jp(t, "output", e.processors)
            }
          },
          enumerable: !1,
          writable: !1
        }), r;
      } catch (e) {
        throw new Error("Error converting schema to JSON.");
      }
    }
    function Ap(e, t) {
      const r = t ?? {
        seen: new Set()
      };
      if (r.seen.has(e)) return !1;
      r.seen.add(e);
      const n = e._zod.def;
      if ("transform" === n.type) return !0;
      if ("array" === n.type) return Ap(n.element, r);
      if ("set" === n.type) return Ap(n.valueType, r);
      if ("lazy" === n.type) return Ap(n.getter(), r);
      if ("promise" === n.type || "optional" === n.type || "nonoptional" === n.type || "nullable" === n.type || "readonly" === n.type || "default" === n.type || "prefault" === n.type) return Ap(n.innerType, r);
      if ("intersection" === n.type) return Ap(n.left, r) || Ap(n.right, r);
      if ("record" === n.type || "map" === n.type) return Ap(n.keyType, r) || Ap(n.valueType, r);
      if ("pipe" === n.type) return Ap(n.in, r) || Ap(n.out, r);
      if ("object" === n.type) {
        for (const e in n.shape) if (Ap(n.shape[e], r)) return !0;
        return !1;
      }
      if ("union" === n.type) {
        for (const e of n.options) if (Ap(e, r)) return !0;
        return !1;
      }
      if ("tuple" === n.type) {
        for (const e of n.items) if (Ap(e, r)) return !0;
        return !(!n.rest || !Ap(n.rest, r));
      }
      return !1;
    }
    const Jp = (e, t, r = {}) => n => {
      const {
          libraryOptions: s,
          target: o
        } = n ?? {},
        i = Ep({
          ...(s ?? {}),
          target: o,
          io: t,
          processors: r
        });
      return Cp(e, i), Tp(i, e), Pp(i, e);
    };
    const Rp = {
        guid: "uuid",
        url: "uri",
        datetime: "date-time",
        json_string: "json-string",
        regex: ""
      },
      Bp = (e, t, r, n) => {
        const s = r;
        s.type = "string";
        const {
          minimum: o,
          maximum: i,
          format: a,
          patterns: c,
          contentEncoding: l
        } = e._zod.bag;
        if ("number" == typeof o && (s.minLength = o), "number" == typeof i && (s.maxLength = i), a && (s.format = Rp[a] ?? a, "" === s.format && delete s.format, "time" === a && delete s.format), l && (s.contentEncoding = l), c && c.size > 0) {
          const e = [...c];
          1 === e.length ? s.pattern = e[0].source : e.length > 1 && (s.allOf = [...e.map(e => ({
            ...("draft-07" === t.target || "draft-04" === t.target || "openapi-3.0" === t.target ? {
              type: "string"
            } : {}),
            pattern: e.source
          }))]);
        }
      },
      Mp = (e, t, r, n) => {
        const s = r,
          {
            minimum: o,
            maximum: i,
            format: a,
            multipleOf: c,
            exclusiveMaximum: l,
            exclusiveMinimum: u
          } = e._zod.bag;
        "string" == typeof a && a.includes("int") ? s.type = "integer" : s.type = "number", "number" == typeof u && ("draft-04" === t.target || "openapi-3.0" === t.target ? (s.minimum = u, s.exclusiveMinimum = !0) : s.exclusiveMinimum = u), "number" == typeof o && (s.minimum = o, "number" == typeof u && "draft-04" !== t.target && (u >= o ? delete s.minimum : delete s.exclusiveMinimum)), "number" == typeof l && ("draft-04" === t.target || "openapi-3.0" === t.target ? (s.maximum = l, s.exclusiveMaximum = !0) : s.exclusiveMaximum = l), "number" == typeof i && (s.maximum = i, "number" == typeof l && "draft-04" !== t.target && (l <= i ? delete s.maximum : delete s.exclusiveMaximum)), "number" == typeof c && (s.multipleOf = c);
      },
      qp = (e, t, r, n) => {
        r.type = "boolean";
      },
      Op = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("BigInt cannot be represented in JSON Schema");
      },
      Dp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Symbols cannot be represented in JSON Schema");
      },
      Np = (e, t, r, n) => {
        "openapi-3.0" === t.target ? (r.type = "string", r.nullable = !0, r.enum = [null]) : r.type = "null";
      },
      Up = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Undefined cannot be represented in JSON Schema");
      },
      Fp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Void cannot be represented in JSON Schema");
      },
      $p = (e, t, r, n) => {
        r.not = {};
      },
      Lp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Date cannot be represented in JSON Schema");
      },
      jp = (e, t, r, n) => {
        const s = aa(e._zod.def.entries);
        s.every(e => "number" == typeof e) && (r.type = "number"), s.every(e => "string" == typeof e) && (r.type = "string"), r.enum = s;
      },
      Gp = (e, t, r, n) => {
        const s = e._zod.def,
          o = [];
        for (const e of s.values) if (void 0 === e) {
          if ("throw" === t.unrepresentable) throw new Error("Literal `undefined` cannot be represented in JSON Schema");
        } else if ("bigint" == typeof e) {
          if ("throw" === t.unrepresentable) throw new Error("BigInt literals cannot be represented in JSON Schema");
          o.push(Number(e));
        } else o.push(e);
        if (0 === o.length) ;else if (1 === o.length) {
          const e = o[0];
          r.type = null === e ? "null" : typeof e, "draft-04" === t.target || "openapi-3.0" === t.target ? r.enum = [e] : r.const = e;
        } else o.every(e => "number" == typeof e) && (r.type = "number"), o.every(e => "string" == typeof e) && (r.type = "string"), o.every(e => "boolean" == typeof e) && (r.type = "boolean"), o.every(e => null === e) && (r.type = "null"), r.enum = o;
      },
      zp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("NaN cannot be represented in JSON Schema");
      },
      Hp = (e, t, r, n) => {
        const s = r,
          o = e._zod.pattern;
        if (!o) throw new Error("Pattern not found in template literal");
        s.type = "string", s.pattern = o.source;
      },
      Wp = (e, t, r, n) => {
        const s = r,
          o = {
            type: "string",
            format: "binary",
            contentEncoding: "binary"
          },
          {
            minimum: i,
            maximum: a,
            mime: c
          } = e._zod.bag;
        void 0 !== i && (o.minLength = i), void 0 !== a && (o.maxLength = a), c ? 1 === c.length ? (o.contentMediaType = c[0], Object.assign(s, o)) : (Object.assign(s, o), s.anyOf = c.map(e => ({
          contentMediaType: e
        }))) : Object.assign(s, o);
      },
      Kp = (e, t, r, n) => {
        r.type = "boolean";
      },
      Vp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Custom types cannot be represented in JSON Schema");
      },
      Yp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Function types cannot be represented in JSON Schema");
      },
      Zp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Transforms cannot be represented in JSON Schema");
      },
      Qp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Map cannot be represented in JSON Schema");
      },
      Xp = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Set cannot be represented in JSON Schema");
      },
      em = (e, t, r, n) => {
        const s = r,
          o = e._zod.def,
          {
            minimum: i,
            maximum: a
          } = e._zod.bag;
        "number" == typeof i && (s.minItems = i), "number" == typeof a && (s.maxItems = a), s.type = "array", s.items = Cp(o.element, t, {
          ...n,
          path: [...n.path, "items"]
        });
      },
      tm = (e, t, r, n) => {
        const s = r,
          o = e._zod.def;
        s.type = "object", s.properties = {};
        const i = o.shape;
        for (const e in i) s.properties[e] = Cp(i[e], t, {
          ...n,
          path: [...n.path, "properties", e]
        });
        const a = new Set(Object.keys(i)),
          c = new Set([...a].filter(e => {
            const r = o.shape[e]._zod;
            return "input" === t.io ? void 0 === r.optin : void 0 === r.optout;
          }));
        c.size > 0 && (s.required = Array.from(c)), "never" === o.catchall?._zod.def.type ? s.additionalProperties = !1 : o.catchall ? o.catchall && (s.additionalProperties = Cp(o.catchall, t, {
          ...n,
          path: [...n.path, "additionalProperties"]
        })) : "output" === t.io && (s.additionalProperties = !1);
      },
      rm = (e, t, r, n) => {
        const s = e._zod.def,
          o = !1 === s.inclusive,
          i = s.options.map((e, r) => Cp(e, t, {
            ...n,
            path: [...n.path, o ? "oneOf" : "anyOf", r]
          }));
        o ? r.oneOf = i : r.anyOf = i;
      },
      nm = (e, t, r, n) => {
        const s = e._zod.def,
          o = Cp(s.left, t, {
            ...n,
            path: [...n.path, "allOf", 0]
          }),
          i = Cp(s.right, t, {
            ...n,
            path: [...n.path, "allOf", 1]
          }),
          a = e => "allOf" in e && 1 === Object.keys(e).length,
          c = [...(a(o) ? o.allOf : [o]), ...(a(i) ? i.allOf : [i])];
        r.allOf = c;
      },
      sm = (e, t, r, n) => {
        const s = r,
          o = e._zod.def;
        s.type = "array";
        const i = "draft-2020-12" === t.target ? "prefixItems" : "items",
          a = "draft-2020-12" === t.target || "openapi-3.0" === t.target ? "items" : "additionalItems",
          c = o.items.map((e, r) => Cp(e, t, {
            ...n,
            path: [...n.path, i, r]
          })),
          l = o.rest ? Cp(o.rest, t, {
            ...n,
            path: [...n.path, a, ...("openapi-3.0" === t.target ? [o.items.length] : [])]
          }) : null;
        "draft-2020-12" === t.target ? (s.prefixItems = c, l && (s.items = l)) : "openapi-3.0" === t.target ? (s.items = {
          anyOf: c
        }, l && s.items.anyOf.push(l), s.minItems = c.length, l || (s.maxItems = c.length)) : (s.items = c, l && (s.additionalItems = l));
        const {
          minimum: u,
          maximum: d
        } = e._zod.bag;
        "number" == typeof u && (s.minItems = u), "number" == typeof d && (s.maxItems = d);
      },
      om = (e, t, r, n) => {
        const s = r,
          o = e._zod.def;
        s.type = "object";
        const i = o.keyType,
          a = i._zod.bag,
          c = a?.patterns;
        if ("loose" === o.mode && c && c.size > 0) {
          const e = Cp(o.valueType, t, {
            ...n,
            path: [...n.path, "patternProperties", "*"]
          });
          s.patternProperties = {};
          for (const t of c) s.patternProperties[t.source] = e;
        } else "draft-07" !== t.target && "draft-2020-12" !== t.target || (s.propertyNames = Cp(o.keyType, t, {
          ...n,
          path: [...n.path, "propertyNames"]
        })), s.additionalProperties = Cp(o.valueType, t, {
          ...n,
          path: [...n.path, "additionalProperties"]
        });
        const l = i._zod.values;
        if (l) {
          const e = [...l].filter(e => "string" == typeof e || "number" == typeof e);
          e.length > 0 && (s.required = e);
        }
      },
      im = (e, t, r, n) => {
        const s = e._zod.def,
          o = Cp(s.innerType, t, n),
          i = t.seen.get(e);
        "openapi-3.0" === t.target ? (i.ref = s.innerType, r.nullable = !0) : r.anyOf = [o, {
          type: "null"
        }];
      },
      am = (e, t, r, n) => {
        const s = e._zod.def;
        Cp(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType;
      },
      cm = (e, t, r, n) => {
        const s = e._zod.def;
        Cp(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType, r.default = JSON.parse(JSON.stringify(s.defaultValue));
      },
      lm = (e, t, r, n) => {
        const s = e._zod.def;
        Cp(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType, "input" === t.io && (r._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
      },
      um = (e, t, r, n) => {
        const s = e._zod.def;
        Cp(s.innerType, t, n);
        let o;
        t.seen.get(e).ref = s.innerType;
        try {
          o = s.catchValue(void 0);
        } catch {
          throw new Error("Dynamic catch values are not supported in JSON Schema");
        }
        r.default = o;
      },
      dm = (e, t, r, n) => {
        const s = e._zod.def,
          o = "input" === t.io ? "transform" === s.in._zod.def.type ? s.out : s.in : s.out;
        Cp(o, t, n);
        t.seen.get(e).ref = o;
      },
      pm = (e, t, r, n) => {
        const s = e._zod.def;
        Cp(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType, r.readOnly = !0;
      },
      mm = (e, t, r, n) => {
        const s = e._zod.def;
        Cp(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType;
      },
      hm = (e, t, r, n) => {
        const s = e._zod.def;
        Cp(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType;
      },
      fm = (e, t, r, n) => {
        const s = e._zod.innerType;
        Cp(s, t, n);
        t.seen.get(e).ref = s;
      };
    const gm = ra("ZodISODateTime", (e, t) => {
      Ql.init(e, t), Lm.init(e, t);
    });
    function ym(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "datetime",
          check: "string_format",
          offset: !1,
          local: !1,
          precision: null,
          ...Ca(t)
        });
      }(gm, e);
    }
    const wm = ra("ZodISODate", (e, t) => {
      Xl.init(e, t), Lm.init(e, t);
    });
    function vm(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "date",
          check: "string_format",
          ...Ca(t)
        });
      }(wm, e);
    }
    const _m = ra("ZodISOTime", (e, t) => {
      eu.init(e, t), Lm.init(e, t);
    });
    function bm(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "time",
          check: "string_format",
          precision: null,
          ...Ca(t)
        });
      }(_m, e);
    }
    const Sm = ra("ZodISODuration", (e, t) => {
      tu.init(e, t), Lm.init(e, t);
    });
    function km(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "duration",
          check: "string_format",
          ...Ca(t)
        });
      }(Sm, e);
    }
    const Im = (e, t) => {
        Ua.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
          format: {
            value: t => function (e, t = e => e.message) {
              const r = {
                  _errors: []
                },
                n = e => {
                  for (const s of e.issues) if ("invalid_union" === s.code && s.errors.length) s.errors.map(e => n({
                    issues: e
                  }));else if ("invalid_key" === s.code) n({
                    issues: s.issues
                  });else if ("invalid_element" === s.code) n({
                    issues: s.issues
                  });else if (0 === s.path.length) r._errors.push(t(s));else {
                    let e = r,
                      n = 0;
                    for (; n < s.path.length;) {
                      const r = s.path[n];
                      n === s.path.length - 1 ? (e[r] = e[r] || {
                        _errors: []
                      }, e[r]._errors.push(t(s))) : e[r] = e[r] || {
                        _errors: []
                      }, e = e[r], n++;
                    }
                  }
                };
              return n(e), r;
            }(e, t)
          },
          flatten: {
            value: t => function (e, t = e => e.message) {
              const r = {},
                n = [];
              for (const s of e.issues) s.path.length > 0 ? (r[s.path[0]] = r[s.path[0]] || [], r[s.path[0]].push(t(s))) : n.push(t(s));
              return {
                formErrors: n,
                fieldErrors: r
              };
            }(e, t)
          },
          addIssue: {
            value: t => {
              e.issues.push(t), e.message = JSON.stringify(e.issues, la, 2);
            }
          },
          addIssues: {
            value: t => {
              e.issues.push(...t), e.message = JSON.stringify(e.issues, la, 2);
            }
          },
          isEmpty: {
            get: () => 0 === e.issues.length
          }
        });
      },
      xm = ra("ZodError", Im, {
        Parent: Error
      }),
      Em = $a(xm),
      Cm = ja(xm),
      Tm = za(xm),
      Pm = Wa(xm),
      Am = Va(xm),
      Jm = Ya(xm),
      Rm = Za(xm),
      Bm = Qa(xm),
      Mm = Xa(xm),
      qm = ec(xm),
      Om = tc(xm),
      Dm = rc(xm),
      Nm = ra("ZodType", (e, t) => (Nl.init(e, t), Object.assign(e["~standard"], {
        jsonSchema: {
          input: Jp(e, "input"),
          output: Jp(e, "output")
        }
      }), e.toJSONSchema = ((e, t = {}) => r => {
        const n = Ep({
          ...r,
          processors: t
        });
        return Cp(e, n), Tp(n, e), Pp(n, e);
      })(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", {
        value: t
      }), e.check = (...r) => e.clone(ga(t, {
        checks: [...(t.checks ?? []), ...r.map(e => "function" == typeof e ? {
          _zod: {
            check: e,
            def: {
              check: "custom"
            },
            onattach: []
          }
        } : e)]
      }), {
        parent: !0
      }), e.with = e.check, e.clone = (t, r) => Ea(e, t, r), e.brand = () => e, e.register = (t, r) => (t.add(e, r), e), e.parse = (t, r) => Em(e, t, r, {
        callee: e.parse
      }), e.safeParse = (t, r) => Tm(e, t, r), e.parseAsync = async (t, r) => Cm(e, t, r, {
        callee: e.parseAsync
      }), e.safeParseAsync = async (t, r) => Pm(e, t, r), e.spa = e.safeParseAsync, e.encode = (t, r) => Am(e, t, r), e.decode = (t, r) => Jm(e, t, r), e.encodeAsync = async (t, r) => Rm(e, t, r), e.decodeAsync = async (t, r) => Bm(e, t, r), e.safeEncode = (t, r) => Mm(e, t, r), e.safeDecode = (t, r) => qm(e, t, r), e.safeEncodeAsync = async (t, r) => Om(e, t, r), e.safeDecodeAsync = async (t, r) => Dm(e, t, r), e.refine = (t, r) => e.check(Rg(t, r)), e.superRefine = t => e.check(Bg(t)), e.overwrite = t => e.check(wp(t)), e.optional = () => Zf(e), e.exactOptional = () => Xf(e), e.nullable = () => tg(e), e.nullish = () => Zf(tg(e)), e.nonoptional = t => cg(e, t), e.array = () => yf(e), e.or = t => If([e, t]), e.and = t => Af(e, t), e.transform = t => gg(e, Vf(t)), e.default = t => sg(e, t), e.prefault = t => ig(e, t), e.catch = t => pg(e, t), e.pipe = t => gg(e, t), e.readonly = () => _g(e), e.describe = t => {
        const r = e.clone();
        return Ed.add(r, {
          description: t
        }), r;
      }, Object.defineProperty(e, "description", {
        get: () => Ed.get(e)?.description,
        configurable: !0
      }), e.meta = (...t) => {
        if (0 === t.length) return Ed.get(e);
        const r = e.clone();
        return Ed.add(r, t[0]), r;
      }, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e.apply = t => t(e), e)),
      Um = ra("_ZodString", (e, t) => {
        Ul.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => Bp(e, t, r);
        const r = e._zod.bag;
        e.format = r.format ?? null, e.minLength = r.minimum ?? null, e.maxLength = r.maximum ?? null, e.regex = (...t) => e.check(up(...t)), e.includes = (...t) => e.check(mp(...t)), e.startsWith = (...t) => e.check(hp(...t)), e.endsWith = (...t) => e.check(fp(...t)), e.min = (...t) => e.check(cp(...t)), e.max = (...t) => e.check(ap(...t)), e.length = (...t) => e.check(lp(...t)), e.nonempty = (...t) => e.check(cp(1, ...t)), e.lowercase = t => e.check(dp(t)), e.uppercase = t => e.check(pp(t)), e.trim = () => e.check(_p()), e.normalize = (...t) => e.check(vp(...t)), e.toLowerCase = () => e.check(bp()), e.toUpperCase = () => e.check(Sp()), e.slugify = () => e.check(kp());
      }),
      Fm = ra("ZodString", (e, t) => {
        Ul.init(e, t), Um.init(e, t), e.email = t => e.check(Cd(jm, t)), e.url = t => e.check(Bd(Qm, t)), e.jwt = t => e.check(Kd(Jh, t)), e.emoji = t => e.check(Md(th, t)), e.guid = t => e.check(Td(zm, t)), e.uuid = t => e.check(Pd(Wm, t)), e.uuidv4 = t => e.check(Ad(Wm, t)), e.uuidv6 = t => e.check(Jd(Wm, t)), e.uuidv7 = t => e.check(Rd(Wm, t)), e.nanoid = t => e.check(qd(nh, t)), e.guid = t => e.check(Td(zm, t)), e.cuid = t => e.check(Od(oh, t)), e.cuid2 = t => e.check(Dd(ah, t)), e.ulid = t => e.check(Nd(lh, t)), e.base64 = t => e.check(zd(xh, t)), e.base64url = t => e.check(Hd(Ch, t)), e.xid = t => e.check(Ud(dh, t)), e.ksuid = t => e.check(Fd(mh, t)), e.ipv4 = t => e.check($d(fh, t)), e.ipv6 = t => e.check(Ld(vh, t)), e.cidrv4 = t => e.check(jd(bh, t)), e.cidrv6 = t => e.check(Gd(kh, t)), e.e164 = t => e.check(Wd(Ph, t)), e.datetime = t => e.check(ym(t)), e.date = t => e.check(vm(t)), e.time = t => e.check(bm(t)), e.duration = t => e.check(km(t));
      });
    function $m(e) {
      return function (e, t) {
        return new e({
          type: "string",
          ...Ca(t)
        });
      }(Fm, e);
    }
    const Lm = ra("ZodStringFormat", (e, t) => {
        Fl.init(e, t), Um.init(e, t);
      }),
      jm = ra("ZodEmail", (e, t) => {
        jl.init(e, t), Lm.init(e, t);
      });
    function Gm(e) {
      return Cd(jm, e);
    }