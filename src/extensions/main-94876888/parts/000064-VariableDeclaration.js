const bc = Ao("$ZodPrefault", (e, t) => {
        _a.init(e, t), e._zod.optin = "optional", mi(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, r) => ("backward" === r.direction || void 0 === e.value && (e.value = t.defaultValue), t.innerType._zod.run(e, r));
      }),
      Sc = Ao("$ZodNonOptional", (e, t) => {
        _a.init(e, t), mi(e._zod, "values", () => {
          const e = t.innerType._zod.values;
          return e ? new Set([...e].filter(e => void 0 !== e)) : void 0;
        }), e._zod.parse = (r, n) => {
          const s = t.innerType._zod.run(r, n);
          return s instanceof Promise ? s.then(t => kc(t, e)) : kc(s, e);
        };
      });
    function kc(e, t) {
      return e.issues.length || void 0 !== e.value || e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: t
      }), e;
    }
    const Ec = Ao("$ZodCatch", (e, t) => {
        _a.init(e, t), e._zod.optin = "optional", mi(e._zod, "optout", () => t.innerType._zod.optout), mi(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) return t.innerType._zod.run(e, r);
          const n = t.innerType._zod.run(e, r);
          return n instanceof Promise ? n.then(n => (e.value = n.value, n.issues.length && (e.value = t.catchValue({
            ...e,
            error: {
              issues: n.issues.map(e => $i(e, r, Mo()))
            },
            input: e.value
          }), e.issues = [], e.fallback = !0), e)) : (e.value = n.value, n.issues.length && (e.value = t.catchValue({
            ...e,
            error: {
              issues: n.issues.map(e => $i(e, r, Mo()))
            },
            input: e.value
          }), e.issues = [], e.fallback = !0), e);
        };
      }),
      xc = Ao("$ZodPipe", (e, t) => {
        _a.init(e, t), mi(e._zod, "values", () => t.in._zod.values), mi(e._zod, "optin", () => t.in._zod.optin), mi(e._zod, "optout", () => t.out._zod.optout), mi(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) {
            const n = t.out._zod.run(e, r);
            return n instanceof Promise ? n.then(e => Tc(e, t.in, r)) : Tc(n, t.in, r);
          }
          const n = t.in._zod.run(e, r);
          return n instanceof Promise ? n.then(e => Tc(e, t.out, r)) : Tc(n, t.out, r);
        };
      });
    function Tc(e, t, r) {
      return e.issues.length ? (e.aborted = !0, e) : t._zod.run({
        value: e.value,
        issues: e.issues,
        fallback: e.fallback
      }, r);
    }
    const Ic = Ao("$ZodPreprocess", (e, t) => {
        xc.init(e, t);
      }),
      Pc = Ao("$ZodReadonly", (e, t) => {
        _a.init(e, t), mi(e._zod, "propValues", () => t.innerType._zod.propValues), mi(e._zod, "values", () => t.innerType._zod.values), mi(e._zod, "optin", () => t.innerType?._zod?.optin), mi(e._zod, "optout", () => t.innerType?._zod?.optout), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) return t.innerType._zod.run(e, r);
          const n = t.innerType._zod.run(e, r);
          return n instanceof Promise ? n.then(Oc) : Oc(n);
        };
      });
    function Oc(e) {
      return e.value = Object.freeze(e.value), e;
    }
    const Cc = Ao("$ZodCustom", (e, t) => {
      Ji.init(e, t), _a.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = r => {
        const n = r.value,
          s = t.fn(n);
        if (s instanceof Promise) return s.then(t => Ac(t, r, n, e));
        Ac(s, r, n, e);
      };
    });
    function Ac(e, t, r, n) {
      if (!e) {
        const e = {
          code: "custom",
          input: r,
          inst: n,
          path: [...(n._zod.def.path ?? [])],
          continue: !n._zod.def.abort
        };
        n._zod.def.params && (e.params = n._zod.def.params), t.issues.push(Mi(e));
      }
    }
    var Rc;
    Symbol("ZodOutput"), Symbol("ZodInput");
    class $c {
      constructor() {
        this._map = new WeakMap(), this._idmap = new Map();
      }
      add(e, ...t) {
        const r = t[0];
        return this._map.set(e, r), r && "object" == typeof r && "id" in r && this._idmap.set(r.id, e), this;
      }
      clear() {
        return this._map = new WeakMap(), this._idmap = new Map(), this;
      }
      remove(e) {
        const t = this._map.get(e);
        return t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
      }
      get(e) {
        const t = e._zod.parent;
        if (t) {
          const r = {
            ...(this.get(t) ?? {})
          };
          delete r.id;
          const n = {
            ...r,
            ...this._map.get(e)
          };
          return Object.keys(n).length ? n : void 0;
        }
        return this._map.get(e);
      }
      has(e) {
        return this._map.has(e);
      }
    }
    (Rc = globalThis).__zod_globalRegistry ?? (Rc.__zod_globalRegistry = new $c());
    const Nc = globalThis.__zod_globalRegistry;
    function Mc(e, t) {
      return new e({
        type: "string",
        format: "guid",
        check: "string_format",
        abort: !1,
        ...Ii(t)
      });
    }
    function Jc(e, t) {
      return new e({
        type: "string",
        format: "url",
        check: "string_format",
        abort: !1,
        ...Ii(t)
      });
    }
    function jc(e, t) {
      return new Di({
        check: "less_than",
        ...Ii(t),
        value: e,
        inclusive: !1
      });
    }
    function Dc(e, t) {
      return new Di({
        check: "less_than",
        ...Ii(t),
        value: e,
        inclusive: !0
      });
    }
    function Fc(e, t) {
      return new Fi({
        check: "greater_than",
        ...Ii(t),
        value: e,
        inclusive: !1
      });
    }
    function qc(e, t) {
      return new Fi({
        check: "greater_than",
        ...Ii(t),
        value: e,
        inclusive: !0
      });
    }
    function Uc(e, t) {
      return new qi({
        check: "multiple_of",
        ...Ii(t),
        value: e
      });
    }
    function Bc(e, t) {
      return new Bi({
        check: "max_length",
        ...Ii(t),
        maximum: e
      });
    }
    function zc(e, t) {
      return new zi({
        check: "min_length",
        ...Ii(t),
        minimum: e
      });
    }
    function Lc(e, t) {
      return new Li({
        check: "length_equals",
        ...Ii(t),
        length: e
      });
    }
    function Vc(e) {
      return new Xi({
        check: "overwrite",
        tx: e
      });
    }
    function Kc(e, t) {
      const r = function (e, t) {
        const r = new Ji({
          check: "custom",
          ...Ii(t)
        });
        return r._zod.check = e, r;
      }(t => (t.addIssue = e => {
        if ("string" == typeof e) t.issues.push(Mi(e, t.value, r._zod.def));else {
          const n = e;
          n.fatal && (n.continue = !1), n.code ?? (n.code = "custom"), n.input ?? (n.input = t.value), n.inst ?? (n.inst = r), n.continue ?? (n.continue = !r._zod.def.abort), t.issues.push(Mi(n));
        }
      }, e(t.value, t)), t);
      return r;
    }
    function Wc(e) {
      let t = e?.target ?? "draft-2020-12";
      return "draft-4" === t && (t = "draft-04"), "draft-7" === t && (t = "draft-07"), {
        processors: e.processors ?? {},
        metadataRegistry: e?.metadata ?? Nc,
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
    function Hc(e, t, r = {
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
        o && (i.ref || (i.ref = o), Hc(o, t, n), t.seen.get(o).isParent = !0);
      }
      const c = t.metadataRegistry.get(e);
      c && Object.assign(i.schema, c), "input" === t.io && Gc(e) && (delete i.schema.examples, delete i.schema.default), "input" === t.io && "_prefault" in i.schema && ((n = i.schema).default ?? (n.default = i.schema._prefault)), delete i.schema._prefault;
      return t.seen.get(e).schema;
    }
    function Yc(e, t) {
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
    function Zc(e, t) {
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
      const o = e.metadataRegistry.get(t)?.id;
      void 0 !== o && s.id === o && delete s.id;
      const i = e.external?.defs ?? {};
      for (const t of e.seen.entries()) {
        const e = t[1];
        e.def && e.defId && (e.def.id === e.defId && delete e.def.id, i[e.defId] = e.def);
      }
      e.external || Object.keys(i).length > 0 && ("draft-2020-12" === e.target ? s.$defs = i : s.definitions = i);
      try {
        const r = JSON.parse(JSON.stringify(s));
        return Object.defineProperty(r, "~standard", {
          value: {
            ...t["~standard"],
            jsonSchema: {
              input: Xc(t, "input", e.processors),
              output: Xc(t, "output", e.processors)
            }
          },
          enumerable: !1,
          writable: !1
        }), r;
      } catch (e) {
        throw new Error("Error converting schema to JSON.");
      }
    }
    function Gc(e, t) {
      const r = t ?? {
        seen: new Set()
      };
      if (r.seen.has(e)) return !1;
      r.seen.add(e);
      const n = e._zod.def;
      if ("transform" === n.type) return !0;
      if ("array" === n.type) return Gc(n.element, r);
      if ("set" === n.type) return Gc(n.valueType, r);
      if ("lazy" === n.type) return Gc(n.getter(), r);
      if ("promise" === n.type || "optional" === n.type || "nonoptional" === n.type || "nullable" === n.type || "readonly" === n.type || "default" === n.type || "prefault" === n.type) return Gc(n.innerType, r);
      if ("intersection" === n.type) return Gc(n.left, r) || Gc(n.right, r);
      if ("record" === n.type || "map" === n.type) return Gc(n.keyType, r) || Gc(n.valueType, r);
      if ("pipe" === n.type) return !!e._zod.traits.has("$ZodCodec") || Gc(n.in, r) || Gc(n.out, r);
      if ("object" === n.type) {
        for (const e in n.shape) if (Gc(n.shape[e], r)) return !0;
        return !1;
      }
      if ("union" === n.type) {
        for (const e of n.options) if (Gc(e, r)) return !0;
        return !1;
      }
      if ("tuple" === n.type) {
        for (const e of n.items) if (Gc(e, r)) return !0;
        return !(!n.rest || !Gc(n.rest, r));
      }
      return !1;
    }
    const Xc = (e, t, r = {}) => n => {
      const {
          libraryOptions: s,
          target: o
        } = n ?? {},
        i = Wc({
          ...(s ?? {}),
          target: o,
          io: t,
          processors: r
        });
      return Hc(e, i), Yc(i, e), Zc(i, e);
    };
    const Qc = {
        guid: "uuid",
        url: "uri",
        datetime: "date-time",
        json_string: "json-string",
        regex: ""
      },
      eu = (e, t, r, n) => {
        const s = r;
        s.type = "string";
        const {
          minimum: o,
          maximum: i,
          format: a,
          patterns: c,
          contentEncoding: u
        } = e._zod.bag;
        if ("number" == typeof o && (s.minLength = o), "number" == typeof i && (s.maxLength = i), a && (s.format = Qc[a] ?? a, "" === s.format && delete s.format, "time" === a && delete s.format), u && (s.contentEncoding = u), c && c.size > 0) {
          const e = [...c];
          1 === e.length ? s.pattern = e[0].source : e.length > 1 && (s.allOf = [...e.map(e => ({
            ...("draft-07" === t.target || "draft-04" === t.target || "openapi-3.0" === t.target ? {
              type: "string"
            } : {}),
            pattern: e.source
          }))]);
        }
      },
      tu = (e, t, r, n) => {
        const s = r,
          {
            minimum: o,
            maximum: i,
            format: a,
            multipleOf: c,
            exclusiveMaximum: u,
            exclusiveMinimum: l
          } = e._zod.bag;
        "string" == typeof a && a.includes("int") ? s.type = "integer" : s.type = "number";
        const d = "number" == typeof l && l >= (o ?? Number.NEGATIVE_INFINITY),
          p = "number" == typeof u && u <= (i ?? Number.POSITIVE_INFINITY),
          f = "draft-04" === t.target || "openapi-3.0" === t.target;
        d ? f ? (s.minimum = l, s.exclusiveMinimum = !0) : s.exclusiveMinimum = l : "number" == typeof o && (s.minimum = o), p ? f ? (s.maximum = u, s.exclusiveMaximum = !0) : s.exclusiveMaximum = u : "number" == typeof i && (s.maximum = i), "number" == typeof c && (s.multipleOf = c);
      },
      ru = (e, t, r, n) => {
        r.type = "boolean";
      },
      nu = (e, t, r, n) => {
        "openapi-3.0" === t.target ? (r.type = "string", r.nullable = !0, r.enum = [null]) : r.type = "null";
      },
      su = (e, t, r, n) => {
        r.not = {};
      },
      ou = (e, t, r, n) => {
        const s = ui(e._zod.def.entries);
        s.every(e => "number" == typeof e) && (r.type = "number"), s.every(e => "string" == typeof e) && (r.type = "string"), r.enum = s;
      },
      iu = (e, t, r, n) => {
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
      au = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Custom types cannot be represented in JSON Schema");
      },
      cu = (e, t, r, n) => {
        if ("throw" === t.unrepresentable) throw new Error("Transforms cannot be represented in JSON Schema");
      },
      uu = (e, t, r, n) => {
        const s = r,
          o = e._zod.def,
          {
            minimum: i,
            maximum: a
          } = e._zod.bag;
        "number" == typeof i && (s.minItems = i), "number" == typeof a && (s.maxItems = a), s.type = "array", s.items = Hc(o.element, t, {
          ...n,
          path: [...n.path, "items"]
        });
      },
      lu = (e, t, r, n) => {
        const s = r,
          o = e._zod.def;
        s.type = "object", s.properties = {};
        const i = o.shape;
        for (const e in i) s.properties[e] = Hc(i[e], t, {
          ...n,
          path: [...n.path, "properties", e]
        });
        const a = new Set(Object.keys(i)),
          c = new Set([...a].filter(e => {
            const r = o.shape[e]._zod;
            return "input" === t.io ? void 0 === r.optin : void 0 === r.optout;
          }));
        c.size > 0 && (s.required = Array.from(c)), "never" === o.catchall?._zod.def.type ? s.additionalProperties = !1 : o.catchall ? o.catchall && (s.additionalProperties = Hc(o.catchall, t, {
          ...n,
          path: [...n.path, "additionalProperties"]
        })) : "output" === t.io && (s.additionalProperties = !1);
      },
      du = (e, t, r, n) => {
        const s = e._zod.def,
          o = !1 === s.inclusive,
          i = s.options.map((e, r) => Hc(e, t, {
            ...n,
            path: [...n.path, o ? "oneOf" : "anyOf", r]
          }));
        o ? r.oneOf = i : r.anyOf = i;
      },
      pu = (e, t, r, n) => {
        const s = e._zod.def,
          o = Hc(s.left, t, {
            ...n,
            path: [...n.path, "allOf", 0]
          }),
          i = Hc(s.right, t, {
            ...n,
            path: [...n.path, "allOf", 1]
          }),
          a = e => "allOf" in e && 1 === Object.keys(e).length,
          c = [...(a(o) ? o.allOf : [o]), ...(a(i) ? i.allOf : [i])];
        r.allOf = c;
      },
      fu = (e, t, r, n) => {
        const s = r,
          o = e._zod.def;
        s.type = "object";
        const i = o.keyType,
          a = i._zod.bag,
          c = a?.patterns;
        if ("loose" === o.mode && c && c.size > 0) {
          const e = Hc(o.valueType, t, {
            ...n,
            path: [...n.path, "patternProperties", "*"]
          });
          s.patternProperties = {};
          for (const t of c) s.patternProperties[t.source] = e;
        } else "draft-07" !== t.target && "draft-2020-12" !== t.target || (s.propertyNames = Hc(o.keyType, t, {
          ...n,
          path: [...n.path, "propertyNames"]
        })), s.additionalProperties = Hc(o.valueType, t, {
          ...n,
          path: [...n.path, "additionalProperties"]
        });
        const u = i._zod.values;
        if (u) {
          const e = [...u].filter(e => "string" == typeof e || "number" == typeof e);
          e.length > 0 && (s.required = e);
        }
      },
      hu = (e, t, r, n) => {
        const s = e._zod.def,
          o = Hc(s.innerType, t, n),
          i = t.seen.get(e);
        "openapi-3.0" === t.target ? (i.ref = s.innerType, r.nullable = !0) : r.anyOf = [o, {
          type: "null"
        }];
      },
      mu = (e, t, r, n) => {
        const s = e._zod.def;
        Hc(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType;
      },
      gu = (e, t, r, n) => {
        const s = e._zod.def;
        Hc(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType, r.default = JSON.parse(JSON.stringify(s.defaultValue));
      },
      yu = (e, t, r, n) => {
        const s = e._zod.def;
        Hc(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType, "input" === t.io && (r._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
      },
      _u = (e, t, r, n) => {
        const s = e._zod.def;
        Hc(s.innerType, t, n);
        let o;
        t.seen.get(e).ref = s.innerType;
        try {
          o = s.catchValue(void 0);
        } catch {
          throw new Error("Dynamic catch values are not supported in JSON Schema");
        }
        r.default = o;
      },
      vu = (e, t, r, n) => {
        const s = e._zod.def,
          o = s.in._zod.traits.has("$ZodTransform"),
          i = "input" === t.io ? o ? s.out : s.in : s.out;
        Hc(i, t, n);
        t.seen.get(e).ref = i;
      },
      wu = (e, t, r, n) => {
        const s = e._zod.def;
        Hc(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType, r.readOnly = !0;
      },
      bu = (e, t, r, n) => {
        const s = e._zod.def;
        Hc(s.innerType, t, n);
        t.seen.get(e).ref = s.innerType;
      };
    const Su = Ao("ZodISODateTime", (e, t) => {
      Ra.init(e, t), Zu.init(e, t);
    });
    function ku(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "datetime",
          check: "string_format",
          offset: !1,
          local: !1,
          precision: null,
          ...Ii(t)
        });
      }(Su, e);
    }
    const Eu = Ao("ZodISODate", (e, t) => {
      $a.init(e, t), Zu.init(e, t);
    });
    function xu(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "date",
          check: "string_format",
          ...Ii(t)
        });
      }(Eu, e);
    }
    const Tu = Ao("ZodISOTime", (e, t) => {
      Na.init(e, t), Zu.init(e, t);
    });
    function Iu(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "time",
          check: "string_format",
          precision: null,
          ...Ii(t)
        });
      }(Tu, e);
    }
    const Pu = Ao("ZodISODuration", (e, t) => {
      Ma.init(e, t), Zu.init(e, t);
    });
    function Ou(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "duration",
          check: "string_format",
          ...Ii(t)
        });
      }(Pu, e);
    }
    const Cu = (e, t) => {
        ta.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
          format: {
            value: t => function (e, t = e => e.message) {
              const r = {
                  _errors: []
                },
                n = (e, s = []) => {
                  for (const o of e.issues) if ("invalid_union" === o.code && o.errors.length) o.errors.map(e => n({
                    issues: e
                  }, [...s, ...o.path]));else if ("invalid_key" === o.code) n({
                    issues: o.issues
                  }, [...s, ...o.path]);else if ("invalid_element" === o.code) n({
                    issues: o.issues
                  }, [...s, ...o.path]);else {
                    const e = [...s, ...o.path];
                    if (0 === e.length) r._errors.push(t(o));else {
                      let n = r,
                        s = 0;
                      for (; s < e.length;) {
                        const r = e[s];
                        s === e.length - 1 ? (n[r] = n[r] || {
                          _errors: []
                        }, n[r]._errors.push(t(o))) : n[r] = n[r] || {
                          _errors: []
                        }, n = n[r], s++;
                      }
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
              e.issues.push(t), e.message = JSON.stringify(e.issues, li, 2);
            }
          },
          addIssues: {
            value: t => {
              e.issues.push(...t), e.message = JSON.stringify(e.issues, li, 2);
            }
          },
          isEmpty: {
            get: () => 0 === e.issues.length
          }
        });
      },
      Au = Ao("ZodError", Cu, {
        Parent: Error
      }),
      Ru = na(Au),
      $u = sa(Au),
      Nu = oa(Au),
      Mu = aa(Au),
      Ju = ua(Au),
      ju = la(Au),
      Du = da(Au),
      Fu = pa(Au),
      qu = fa(Au),
      Uu = ha(Au),
      Bu = ma(Au),
      zu = ga(Au);
    const Lu = new WeakMap();
    function Vu(e, t, r) {
      const n = Object.getPrototypeOf(e);
      let s = Lu.get(n);
      if (s || (s = new Set(), Lu.set(n, s)), !s.has(t)) {
        s.add(t);
        for (const e in r) {
          const t = r[e];
          Object.defineProperty(n, e, {
            configurable: !0,
            enumerable: !1,
            get() {
              const r = t.bind(this);
              return Object.defineProperty(this, e, {
                configurable: !0,
                writable: !0,
                enumerable: !0,
                value: r
              }), r;
            },
            set(t) {
              Object.defineProperty(this, e, {
                configurable: !0,
                writable: !0,
                enumerable: !0,
                value: t
              });
            }
          });
        }
      }
    }