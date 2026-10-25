(zlr = globalThis).__zod_globalRegistry ?? (zlr.__zod_globalRegistry = new Klr());
    const jlr = globalThis.__zod_globalRegistry;
    function Vlr(t, r) {
      return new t({
        type: "string",
        format: "email",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function Hlr(t, r) {
      return new t({
        type: "string",
        format: "guid",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function Wlr(t, r) {
      return new t({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function Qlr(t, r) {
      return new t({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v4",
        ...jor(r)
      });
    }
    function Ylr(t, r) {
      return new t({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v6",
        ...jor(r)
      });
    }
    function Xlr(t, r) {
      return new t({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v7",
        ...jor(r)
      });
    }
    function Zlr(t, r) {
      return new t({
        type: "string",
        format: "url",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function tmr(t, r) {
      return new t({
        type: "string",
        format: "emoji",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function rmr(t, r) {
      return new t({
        type: "string",
        format: "nanoid",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function emr(t, r) {
      return new t({
        type: "string",
        format: "cuid",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function nmr(t, r) {
      return new t({
        type: "string",
        format: "cuid2",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function smr(t, r) {
      return new t({
        type: "string",
        format: "ulid",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function imr(t, r) {
      return new t({
        type: "string",
        format: "xid",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function omr(t, r) {
      return new t({
        type: "string",
        format: "ksuid",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function amr(t, r) {
      return new t({
        type: "string",
        format: "ipv4",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function umr(t, r) {
      return new t({
        type: "string",
        format: "ipv6",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function cmr(t, r) {
      return new t({
        type: "string",
        format: "cidrv4",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function lmr(t, r) {
      return new t({
        type: "string",
        format: "cidrv6",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function mmr(t, r) {
      return new t({
        type: "string",
        format: "base64",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function dmr(t, r) {
      return new t({
        type: "string",
        format: "base64url",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function fmr(t, r) {
      return new t({
        type: "string",
        format: "e164",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function pmr(t, r) {
      return new t({
        type: "string",
        format: "jwt",
        check: "string_format",
        abort: !1,
        ...jor(r)
      });
    }
    function hmr(t, r) {
      return new Uur({
        check: "less_than",
        ...jor(r),
        value: t,
        inclusive: !1
      });
    }
    function gmr(t, r) {
      return new Uur({
        check: "less_than",
        ...jor(r),
        value: t,
        inclusive: !0
      });
    }
    function _mr(t, r) {
      return new Aur({
        check: "greater_than",
        ...jor(r),
        value: t,
        inclusive: !1
      });
    }
    function ymr(t, r) {
      return new Aur({
        check: "greater_than",
        ...jor(r),
        value: t,
        inclusive: !0
      });
    }
    function wmr(t) {
      return _mr(0, t);
    }
    function Jmr(t) {
      return hmr(0, t);
    }
    function Smr(t) {
      return gmr(0, t);
    }
    function Bmr(t) {
      return ymr(0, t);
    }
    function qmr(t, r) {
      return new Our({
        check: "multiple_of",
        ...jor(r),
        value: t
      });
    }
    function bmr(t, r) {
      return new $ur({
        check: "max_size",
        ...jor(r),
        maximum: t
      });
    }
    function vmr(t, r) {
      return new Dur({
        check: "min_size",
        ...jor(r),
        minimum: t
      });
    }
    function kmr(t, r) {
      return new Fur({
        check: "size_equals",
        ...jor(r),
        size: t
      });
    }
    function Pmr(t, r) {
      return new Lur({
        check: "max_length",
        ...jor(r),
        maximum: t
      });
    }
    function Imr(t, r) {
      return new Gur({
        check: "min_length",
        ...jor(r),
        minimum: t
      });
    }
    function Tmr(t, r) {
      return new zur({
        check: "length_equals",
        ...jor(r),
        length: t
      });
    }
    function xmr(t, r) {
      return new jur({
        check: "string_format",
        format: "regex",
        ...jor(r),
        pattern: t
      });
    }
    function Emr(t) {
      return new Vur({
        check: "string_format",
        format: "lowercase",
        ...jor(t)
      });
    }
    function Rmr(t) {
      return new Hur({
        check: "string_format",
        format: "uppercase",
        ...jor(t)
      });
    }
    function Cmr(t, r) {
      return new Wur({
        check: "string_format",
        format: "includes",
        ...jor(r),
        includes: t
      });
    }
    function Umr(t, r) {
      return new Qur({
        check: "string_format",
        format: "starts_with",
        ...jor(r),
        prefix: t
      });
    }
    function Amr(t, r) {
      return new Yur({
        check: "string_format",
        format: "ends_with",
        ...jor(r),
        suffix: t
      });
    }
    function Omr(t, r, e) {
      return new Zur({
        check: "property",
        property: t,
        schema: r,
        ...jor(e)
      });
    }
    function Nmr(t, r) {
      return new tcr({
        check: "mime_type",
        mime: t,
        ...jor(r)
      });
    }
    function Mmr(t) {
      return new rcr({
        check: "overwrite",
        tx: t
      });
    }
    function $mr(t) {
      return Mmr(r => r.normalize(t));
    }
    function Dmr() {
      return Mmr(t => t.trim());
    }
    function Fmr() {
      return Mmr(t => t.toLowerCase());
    }
    function Lmr() {
      return Mmr(t => t.toUpperCase());
    }
    function Gmr() {
      return Mmr(t => function (t) {
        return t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
      }(t));
    }
    function zmr(t) {
      const r = function (t, r) {
        const e = new Rur({
          check: "custom",
          ...jor(r)
        });
        return e._zod.check = t, e;
      }(e => (e.addIssue = t => {
        if ("string" == typeof t) e.issues.push(ear(t, e.value, r._zod.def));else {
          const n = t;
          n.fatal && (n.continue = !1), n.code ?? (n.code = "custom"), n.input ?? (n.input = e.value), n.inst ?? (n.inst = r), n.continue ?? (n.continue = !r._zod.def.abort), e.issues.push(ear(n));
        }
      }, t(e.value, e)));
      return r;
    }
    function Kmr(t, r, e, n = {}) {
      const s = jor(n),
        i = {
          ...jor(n),
          check: "string_format",
          type: "string",
          format: r,
          fn: "function" == typeof e ? e : t => e.test(t),
          ...s
        };
      e instanceof RegExp && (i.pattern = e);
      return new t(i);
    }
    function jmr(t) {
      let r = t?.target ?? "draft-2020-12";
      return "draft-4" === r && (r = "draft-04"), "draft-7" === r && (r = "draft-07"), {
        processors: t.processors ?? {},
        metadataRegistry: t?.metadata ?? jlr,
        target: r,
        unrepresentable: t?.unrepresentable ?? "throw",
        override: t?.override ?? (() => {}),
        io: t?.io ?? "output",
        counter: 0,
        seen: new Map(),
        cycles: t?.cycles ?? "ref",
        reused: t?.reused ?? "inline",
        external: t?.external ?? void 0
      };
    }
    function Vmr(t, r, e = {
      path: [],
      schemaPath: []
    }) {
      var n;
      const s = t._zod.def,
        i = r.seen.get(t);
      if (i) {
        i.count++;
        return e.schemaPath.includes(t) && (i.cycle = e.path), i.schema;
      }
      const o = {
        schema: {},
        count: 1,
        cycle: void 0,
        path: e.path
      };
      r.seen.set(t, o);
      const a = t._zod.toJSONSchema?.();
      if (a) o.schema = a;else {
        const n = {
          ...e,
          schemaPath: [...e.schemaPath, t],
          path: e.path
        };
        if (t._zod.processJSONSchema) t._zod.processJSONSchema(r, o.schema, n);else {
          const e = o.schema,
            i = r.processors[s.type];
          if (!i) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);
          i(t, r, e, n);
        }
        const i = t._zod.parent;
        i && (o.ref || (o.ref = i), Vmr(i, r, n), r.seen.get(i).isParent = !0);
      }
      const u = r.metadataRegistry.get(t);
      u && Object.assign(o.schema, u), "input" === r.io && Qmr(t) && (delete o.schema.examples, delete o.schema.default), "input" === r.io && o.schema._prefault && ((n = o.schema).default ?? (n.default = o.schema._prefault)), delete o.schema._prefault;
      return r.seen.get(t).schema;
    }
    function Hmr(t, r) {
      const e = t.seen.get(r);
      if (!e) throw new Error("Unprocessed schema. This is a bug in Zod.");
      const n = new Map();
      for (const r of t.seen.entries()) {
        const e = t.metadataRegistry.get(r[0])?.id;
        if (e) {
          const t = n.get(e);
          if (t && t !== r[0]) throw new Error(`Duplicate schema id "${e}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
          n.set(e, r[0]);
        }
      }
      const s = r => {
        if (r[1].schema.$ref) return;
        const n = r[1],
          {
            ref: s,
            defId: i
          } = (r => {
            const n = "draft-2020-12" === t.target ? "$defs" : "definitions";
            if (t.external) {
              const e = t.external.registry.get(r[0])?.id,
                s = t.external.uri ?? (t => t);
              if (e) return {
                ref: s(e)
              };
              const i = r[1].defId ?? r[1].schema.id ?? "schema" + t.counter++;
              return r[1].defId = i, {
                defId: i,
                ref: `${s("__shared")}#/${n}/${i}`
              };
            }
            if (r[1] === e) return {
              ref: "#"
            };
            const s = `#/${n}/`,
              i = r[1].schema.id ?? "__schema" + t.counter++;
            return {
              defId: i,
              ref: s + i
            };
          })(r);
        n.def = {
          ...n.schema
        }, i && (n.defId = i);
        const o = n.schema;
        for (const t in o) delete o[t];
        o.$ref = s;
      };
      if ("throw" === t.cycles) for (const r of t.seen.entries()) {
        const t = r[1];
        if (t.cycle) throw new Error(`Cycle detected: #/${t.cycle?.join("/")}/<root>\n\nSet the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
      for (const e of t.seen.entries()) {
        const n = e[1];
        if (r === e[0]) {
          s(e);
          continue;
        }
        if (t.external) {
          const n = t.external.registry.get(e[0])?.id;
          if (r !== e[0] && n) {
            s(e);
            continue;
          }
        }
        const i = t.metadataRegistry.get(e[0])?.id;
        i ? s(e) : (n.cycle || n.count > 1 && "ref" === t.reused) && s(e);
      }
    }
    function Wmr(t, r) {
      const e = t.seen.get(r);
      if (!e) throw new Error("Unprocessed schema. This is a bug in Zod.");
      const n = r => {
        const e = t.seen.get(r);
        if (null === e.ref) return;
        const s = e.def ?? e.schema,
          i = {
            ...s
          },
          o = e.ref;
        if (e.ref = null, o) {
          n(o);
          const e = t.seen.get(o),
            a = e.schema;
          !a.$ref || "draft-07" !== t.target && "draft-04" !== t.target && "openapi-3.0" !== t.target ? Object.assign(s, a) : (s.allOf = s.allOf ?? [], s.allOf.push(a)), Object.assign(s, i);
          if (r._zod.parent === o) for (const t in s) "$ref" !== t && "allOf" !== t && (t in i || delete s[t]);
          if (a.$ref && e.def) for (const t in s) "$ref" !== t && "allOf" !== t && t in e.def && JSON.stringify(s[t]) === JSON.stringify(e.def[t]) && delete s[t];
        }
        const a = r._zod.parent;
        if (a && a !== o) {
          n(a);
          const r = t.seen.get(a);
          if (r?.schema.$ref && (s.$ref = r.schema.$ref, r.def)) for (const t in s) "$ref" !== t && "allOf" !== t && t in r.def && JSON.stringify(s[t]) === JSON.stringify(r.def[t]) && delete s[t];
        }
        t.override({
          zodSchema: r,
          jsonSchema: s,
          path: e.path ?? []
        });
      };
      for (const r of [...t.seen.entries()].reverse()) n(r[0]);
      const s = {};
      if ("draft-2020-12" === t.target ? s.$schema = "https://json-schema.org/draft/2020-12/schema" : "draft-07" === t.target ? s.$schema = "http://json-schema.org/draft-07/schema#" : "draft-04" === t.target ? s.$schema = "http://json-schema.org/draft-04/schema#" : t.target, t.external?.uri) {
        const e = t.external.registry.get(r)?.id;
        if (!e) throw new Error("Schema is missing an `id` property");
        s.$id = t.external.uri(e);
      }
      Object.assign(s, e.def ?? e.schema);
      const i = t.external?.defs ?? {};
      for (const r of t.seen.entries()) {
        const t = r[1];
        t.def && t.defId && (i[t.defId] = t.def);
      }
      t.external || Object.keys(i).length > 0 && ("draft-2020-12" === t.target ? s.$defs = i : s.definitions = i);
      try {
        const e = JSON.parse(JSON.stringify(s));
        return Object.defineProperty(e, "~standard", {
          value: {
            ...r["~standard"],
            jsonSchema: {
              input: Ymr(r, "input", t.processors),
              output: Ymr(r, "output", t.processors)
            }
          },
          enumerable: !1,
          writable: !1
        }), e;
      } catch (t) {
        throw new Error("Error converting schema to JSON.");
      }
    }
    function Qmr(t, r) {
      const e = r ?? {
        seen: new Set()
      };
      if (e.seen.has(t)) return !1;
      e.seen.add(t);
      const n = t._zod.def;
      if ("transform" === n.type) return !0;
      if ("array" === n.type) return Qmr(n.element, e);
      if ("set" === n.type) return Qmr(n.valueType, e);
      if ("lazy" === n.type) return Qmr(n.getter(), e);
      if ("promise" === n.type || "optional" === n.type || "nonoptional" === n.type || "nullable" === n.type || "readonly" === n.type || "default" === n.type || "prefault" === n.type) return Qmr(n.innerType, e);
      if ("intersection" === n.type) return Qmr(n.left, e) || Qmr(n.right, e);
      if ("record" === n.type || "map" === n.type) return Qmr(n.keyType, e) || Qmr(n.valueType, e);
      if ("pipe" === n.type) return Qmr(n.in, e) || Qmr(n.out, e);
      if ("object" === n.type) {
        for (const t in n.shape) if (Qmr(n.shape[t], e)) return !0;
        return !1;
      }
      if ("union" === n.type) {
        for (const t of n.options) if (Qmr(t, e)) return !0;
        return !1;
      }
      if ("tuple" === n.type) {
        for (const t of n.items) if (Qmr(t, e)) return !0;
        return !(!n.rest || !Qmr(n.rest, e));
      }
      return !1;
    }
    const Ymr = (t, r, e = {}) => n => {
      const {
          libraryOptions: s,
          target: i
        } = n ?? {},
        o = jmr({
          ...(s ?? {}),
          target: i,
          io: r,
          processors: e
        });
      return Vmr(t, o), Hmr(o, t), Wmr(o, t);
    };
    const Xmr = {
        guid: "uuid",
        url: "uri",
        datetime: "date-time",
        json_string: "json-string",
        regex: ""
      },
      Zmr = (t, r, e, n) => {
        const s = e;
        s.type = "string";
        const {
          minimum: i,
          maximum: o,
          format: a,
          patterns: u,
          contentEncoding: c
        } = t._zod.bag;
        if ("number" == typeof i && (s.minLength = i), "number" == typeof o && (s.maxLength = o), a && (s.format = Xmr[a] ?? a, "" === s.format && delete s.format, "time" === a && delete s.format), c && (s.contentEncoding = c), u && u.size > 0) {
          const t = [...u];
          1 === t.length ? s.pattern = t[0].source : t.length > 1 && (s.allOf = [...t.map(t => ({
            ...("draft-07" === r.target || "draft-04" === r.target || "openapi-3.0" === r.target ? {
              type: "string"
            } : {}),
            pattern: t.source
          }))]);
        }
      },
      tdr = (t, r, e, n) => {
        const s = e,
          {
            minimum: i,
            maximum: o,
            format: a,
            multipleOf: u,
            exclusiveMaximum: c,
            exclusiveMinimum: l
          } = t._zod.bag;
        "string" == typeof a && a.includes("int") ? s.type = "integer" : s.type = "number", "number" == typeof l && ("draft-04" === r.target || "openapi-3.0" === r.target ? (s.minimum = l, s.exclusiveMinimum = !0) : s.exclusiveMinimum = l), "number" == typeof i && (s.minimum = i, "number" == typeof l && "draft-04" !== r.target && (l >= i ? delete s.minimum : delete s.exclusiveMinimum)), "number" == typeof c && ("draft-04" === r.target || "openapi-3.0" === r.target ? (s.maximum = c, s.exclusiveMaximum = !0) : s.exclusiveMaximum = c), "number" == typeof o && (s.maximum = o, "number" == typeof c && "draft-04" !== r.target && (c <= o ? delete s.maximum : delete s.exclusiveMaximum)), "number" == typeof u && (s.multipleOf = u);
      },
      rdr = (t, r, e, n) => {
        e.type = "boolean";
      },
      edr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("BigInt cannot be represented in JSON Schema");
      },
      ndr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Symbols cannot be represented in JSON Schema");
      },
      sdr = (t, r, e, n) => {
        "openapi-3.0" === r.target ? (e.type = "string", e.nullable = !0, e.enum = [null]) : e.type = "null";
      },
      idr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Undefined cannot be represented in JSON Schema");
      },
      odr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Void cannot be represented in JSON Schema");
      },
      adr = (t, r, e, n) => {
        e.not = {};
      },
      udr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Date cannot be represented in JSON Schema");
      },
      cdr = (t, r, e, n) => {
        const s = kor(t._zod.def.entries);
        s.every(t => "number" == typeof t) && (e.type = "number"), s.every(t => "string" == typeof t) && (e.type = "string"), e.enum = s;
      },
      ldr = (t, r, e, n) => {
        const s = t._zod.def,
          i = [];
        for (const t of s.values) if (void 0 === t) {
          if ("throw" === r.unrepresentable) throw new Error("Literal `undefined` cannot be represented in JSON Schema");
        } else if ("bigint" == typeof t) {
          if ("throw" === r.unrepresentable) throw new Error("BigInt literals cannot be represented in JSON Schema");
          i.push(Number(t));
        } else i.push(t);
        if (0 === i.length) ;else if (1 === i.length) {
          const t = i[0];
          e.type = null === t ? "null" : typeof t, "draft-04" === r.target || "openapi-3.0" === r.target ? e.enum = [t] : e.const = t;
        } else i.every(t => "number" == typeof t) && (e.type = "number"), i.every(t => "string" == typeof t) && (e.type = "string"), i.every(t => "boolean" == typeof t) && (e.type = "boolean"), i.every(t => null === t) && (e.type = "null"), e.enum = i;
      },
      mdr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("NaN cannot be represented in JSON Schema");
      },
      ddr = (t, r, e, n) => {
        const s = e,
          i = t._zod.pattern;
        if (!i) throw new Error("Pattern not found in template literal");
        s.type = "string", s.pattern = i.source;
      },
      fdr = (t, r, e, n) => {
        const s = e,
          i = {
            type: "string",
            format: "binary",
            contentEncoding: "binary"
          },
          {
            minimum: o,
            maximum: a,
            mime: u
          } = t._zod.bag;
        void 0 !== o && (i.minLength = o), void 0 !== a && (i.maxLength = a), u ? 1 === u.length ? (i.contentMediaType = u[0], Object.assign(s, i)) : (Object.assign(s, i), s.anyOf = u.map(t => ({
          contentMediaType: t
        }))) : Object.assign(s, i);
      },
      pdr = (t, r, e, n) => {
        e.type = "boolean";
      },
      hdr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Custom types cannot be represented in JSON Schema");
      },
      gdr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Function types cannot be represented in JSON Schema");
      },
      _dr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Transforms cannot be represented in JSON Schema");
      },
      ydr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Map cannot be represented in JSON Schema");
      },
      wdr = (t, r, e, n) => {
        if ("throw" === r.unrepresentable) throw new Error("Set cannot be represented in JSON Schema");
      },
      Jdr = (t, r, e, n) => {
        const s = e,
          i = t._zod.def,
          {
            minimum: o,
            maximum: a
          } = t._zod.bag;
        "number" == typeof o && (s.minItems = o), "number" == typeof a && (s.maxItems = a), s.type = "array", s.items = Vmr(i.element, r, {
          ...n,
          path: [...n.path, "items"]
        });
      },
      Sdr = (t, r, e, n) => {
        const s = e,
          i = t._zod.def;
        s.type = "object", s.properties = {};
        const o = i.shape;
        for (const t in o) s.properties[t] = Vmr(o[t], r, {
          ...n,
          path: [...n.path, "properties", t]
        });
        const a = new Set(Object.keys(o)),
          u = new Set([...a].filter(t => {
            const e = i.shape[t]._zod;
            return "input" === r.io ? void 0 === e.optin : void 0 === e.optout;
          }));
        u.size > 0 && (s.required = Array.from(u)), "never" === i.catchall?._zod.def.type ? s.additionalProperties = !1 : i.catchall ? i.catchall && (s.additionalProperties = Vmr(i.catchall, r, {
          ...n,
          path: [...n.path, "additionalProperties"]
        })) : "output" === r.io && (s.additionalProperties = !1);
      },
      Bdr = (t, r, e, n) => {
        const s = t._zod.def,
          i = !1 === s.inclusive,
          o = s.options.map((t, e) => Vmr(t, r, {
            ...n,
            path: [...n.path, i ? "oneOf" : "anyOf", e]
          }));
        i ? e.oneOf = o : e.anyOf = o;
      },
      qdr = (t, r, e, n) => {
        const s = t._zod.def,
          i = Vmr(s.left, r, {
            ...n,
            path: [...n.path, "allOf", 0]
          }),
          o = Vmr(s.right, r, {
            ...n,
            path: [...n.path, "allOf", 1]
          }),
          a = t => "allOf" in t && 1 === Object.keys(t).length,
          u = [...(a(i) ? i.allOf : [i]), ...(a(o) ? o.allOf : [o])];
        e.allOf = u;
      },
      bdr = (t, r, e, n) => {
        const s = e,
          i = t._zod.def;
        s.type = "array";
        const o = "draft-2020-12" === r.target ? "prefixItems" : "items",
          a = "draft-2020-12" === r.target || "openapi-3.0" === r.target ? "items" : "additionalItems",
          u = i.items.map((t, e) => Vmr(t, r, {
            ...n,
            path: [...n.path, o, e]
          })),
          c = i.rest ? Vmr(i.rest, r, {
            ...n,
            path: [...n.path, a, ...("openapi-3.0" === r.target ? [i.items.length] : [])]
          }) : null;
        "draft-2020-12" === r.target ? (s.prefixItems = u, c && (s.items = c)) : "openapi-3.0" === r.target ? (s.items = {
          anyOf: u
        }, c && s.items.anyOf.push(c), s.minItems = u.length, c || (s.maxItems = u.length)) : (s.items = u, c && (s.additionalItems = c));
        const {
          minimum: l,
          maximum: m
        } = t._zod.bag;
        "number" == typeof l && (s.minItems = l), "number" == typeof m && (s.maxItems = m);
      },
      vdr = (t, r, e, n) => {
        const s = e,
          i = t._zod.def;
        s.type = "object";
        const o = i.keyType,
          a = o._zod.bag,
          u = a?.patterns;
        if ("loose" === i.mode && u && u.size > 0) {
          const t = Vmr(i.valueType, r, {
            ...n,
            path: [...n.path, "patternProperties", "*"]
          });
          s.patternProperties = {};
          for (const r of u) s.patternProperties[r.source] = t;
        } else "draft-07" !== r.target && "draft-2020-12" !== r.target || (s.propertyNames = Vmr(i.keyType, r, {
          ...n,
          path: [...n.path, "propertyNames"]
        })), s.additionalProperties = Vmr(i.valueType, r, {
          ...n,
          path: [...n.path, "additionalProperties"]
        });
        const c = o._zod.values;
        if (c) {
          const t = [...c].filter(t => "string" == typeof t || "number" == typeof t);
          t.length > 0 && (s.required = t);
        }
      },
      kdr = (t, r, e, n) => {
        const s = t._zod.def,
          i = Vmr(s.innerType, r, n),
          o = r.seen.get(t);
        "openapi-3.0" === r.target ? (o.ref = s.innerType, e.nullable = !0) : e.anyOf = [i, {
          type: "null"
        }];
      },
      Pdr = (t, r, e, n) => {
        const s = t._zod.def;
        Vmr(s.innerType, r, n);
        r.seen.get(t).ref = s.innerType;
      },
      Idr = (t, r, e, n) => {
        const s = t._zod.def;
        Vmr(s.innerType, r, n);
        r.seen.get(t).ref = s.innerType, e.default = JSON.parse(JSON.stringify(s.defaultValue));
      },
      Tdr = (t, r, e, n) => {
        const s = t._zod.def;
        Vmr(s.innerType, r, n);
        r.seen.get(t).ref = s.innerType, "input" === r.io && (e._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
      },
      xdr = (t, r, e, n) => {
        const s = t._zod.def;
        Vmr(s.innerType, r, n);
        let i;
        r.seen.get(t).ref = s.innerType;
        try {
          i = s.catchValue(void 0);
        } catch {
          throw new Error("Dynamic catch values are not supported in JSON Schema");
        }
        e.default = i;
      },
      Edr = (t, r, e, n) => {
        const s = t._zod.def,
          i = "input" === r.io ? "transform" === s.in._zod.def.type ? s.out : s.in : s.out;
        Vmr(i, r, n);
        r.seen.get(t).ref = i;
      },
      Rdr = (t, r, e, n) => {
        const s = t._zod.def;
        Vmr(s.innerType, r, n);
        r.seen.get(t).ref = s.innerType, e.readOnly = !0;
      },
      Cdr = (t, r, e, n) => {
        const s = t._zod.def;
        Vmr(s.innerType, r, n);
        r.seen.get(t).ref = s.innerType;
      },
      Udr = (t, r, e, n) => {
        const s = t._zod.def;
        Vmr(s.innerType, r, n);
        r.seen.get(t).ref = s.innerType;
      },
      Adr = (t, r, e, n) => {
        const s = t._zod.innerType;
        Vmr(s, r, n);
        r.seen.get(t).ref = s;
      };
    const Odr = Sor("ZodISODateTime", (t, r) => {
      ycr.init(t, r), ufr.init(t, r);
    });
    function Ndr(t) {
      return function (t, r) {
        return new t({
          type: "string",
          format: "datetime",
          check: "string_format",
          offset: !1,
          local: !1,
          precision: null,
          ...jor(r)
        });
      }(Odr, t);
    }
    const Mdr = Sor("ZodISODate", (t, r) => {
      wcr.init(t, r), ufr.init(t, r);
    });
    function $dr(t) {
      return function (t, r) {
        return new t({
          type: "string",
          format: "date",
          check: "string_format",
          ...jor(r)
        });
      }(Mdr, t);
    }
    const Ddr = Sor("ZodISOTime", (t, r) => {
      Jcr.init(t, r), ufr.init(t, r);
    });
    function Fdr(t) {
      return function (t, r) {
        return new t({
          type: "string",
          format: "time",
          check: "string_format",
          precision: null,
          ...jor(r)
        });
      }(Ddr, t);
    }
    const Ldr = Sor("ZodISODuration", (t, r) => {
      Scr.init(t, r), ufr.init(t, r);
    });
    function Gdr(t) {
      return function (t, r) {
        return new t({
          type: "string",
          format: "duration",
          check: "string_format",
          ...jor(r)
        });
      }(Ldr, t);
    }