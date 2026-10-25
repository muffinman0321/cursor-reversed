function F0d(t, e) {
  return new t({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...Tp(e)
  });
}
function B0d(t, e) {
  return new t({
    type: "string",
    format: "date",
    check: "string_format",
    ...Tp(e)
  });
}
function U0d(t, e) {
  return new t({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Tp(e)
  });
}
function j0d(t, e) {
  return new t({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Tp(e)
  });
}
function q6o(t, e) {
  return new t({
    type: "number",
    checks: [],
    ...Tp(e)
  });
}
function $0d(t, e) {
  return new t({
    type: "number",
    coerce: !0,
    checks: [],
    ...Tp(e)
  });
}
function z6o(t, e) {
  return new t({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Tp(e)
  });
}
function H0d(t, e) {
  return new t({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "float32",
    ...Tp(e)
  });
}
function W0d(t, e) {
  return new t({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "float64",
    ...Tp(e)
  });
}
function G0d(t, e) {
  return new t({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "int32",
    ...Tp(e)
  });
}
function q0d(t, e) {
  return new t({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "uint32",
    ...Tp(e)
  });
}
function V6o(t, e) {
  return new t({
    type: "boolean",
    ...Tp(e)
  });
}
function z0d(t, e) {
  return new t({
    type: "boolean",
    coerce: !0,
    ...Tp(e)
  });
}
function V0d(t, e) {
  return new t({
    type: "bigint",
    ...Tp(e)
  });
}
function K0d(t, e) {
  return new t({
    type: "bigint",
    coerce: !0,
    ...Tp(e)
  });
}
function Y0d(t, e) {
  return new t({
    type: "bigint",
    check: "bigint_format",
    abort: !1,
    format: "int64",
    ...Tp(e)
  });
}
function X0d(t, e) {
  return new t({
    type: "bigint",
    check: "bigint_format",
    abort: !1,
    format: "uint64",
    ...Tp(e)
  });
}
function Q0d(t, e) {
  return new t({
    type: "symbol",
    ...Tp(e)
  });
}
function Z0d(t, e) {
  return new t({
    type: "undefined",
    ...Tp(e)
  });
}
function J0d(t, e) {
  return new t({
    type: "null",
    ...Tp(e)
  });
}
function ewd(t) {
  return new t({
    type: "any"
  });
}
function K6o(t) {
  return new t({
    type: "unknown"
  });
}
function Y6o(t, e) {
  return new t({
    type: "never",
    ...Tp(e)
  });
}
function twd(t, e) {
  return new t({
    type: "void",
    ...Tp(e)
  });
}
function nwd(t, e) {
  return new t({
    type: "date",
    ...Tp(e)
  });
}
function iwd(t, e) {
  return new t({
    type: "date",
    coerce: !0,
    ...Tp(e)
  });
}
function rwd(t, e) {
  return new t({
    type: "nan",
    ...Tp(e)
  });
}
function Ebt(t, e) {
  return new TSr({
    check: "less_than",
    ...Tp(e),
    value: t,
    inclusive: !1
  });
}
function TAe(t, e) {
  return new TSr({
    check: "less_than",
    ...Tp(e),
    value: t,
    inclusive: !0
  });
}
function Ibt(t, e) {
  return new ESr({
    check: "greater_than",
    ...Tp(e),
    value: t,
    inclusive: !1
  });
}
function mve(t, e) {
  return new ESr({
    check: "greater_than",
    ...Tp(e),
    value: t,
    inclusive: !0
  });
}
function JSr(t) {
  return Ibt(0, t);
}
function X6o(t) {
  return Ebt(0, t);
}
function Q6o(t) {
  return TAe(0, t);
}
function Bti(t) {
  return mve(0, t);
}
function Gmn(t, e) {
  return new tOo({
    check: "multiple_of",
    ...Tp(e),
    value: t
  });
}
function qmn(t, e) {
  return new rOo({
    check: "max_size",
    ...Tp(e),
    maximum: t
  });
}
function xbt(t, e) {
  return new sOo({
    check: "min_size",
    ...Tp(e),
    minimum: t
  });
}
function Uti(t, e) {
  return new oOo({
    check: "size_equals",
    ...Tp(e),
    size: t
  });
}
function jse(t, e) {
  return new aOo({
    check: "max_length",
    ...Tp(e),
    maximum: t
  });
}
function fve(t, e) {
  return new lOo({
    check: "min_length",
    ...Tp(e),
    minimum: t
  });
}
function jti(t, e) {
  return new cOo({
    check: "length_equals",
    ...Tp(e),
    length: t
  });
}
function ekr(t, e) {
  return new uOo({
    check: "string_format",
    format: "regex",
    ...Tp(e),
    pattern: t
  });
}
function tkr(t) {
  return new dOo({
    check: "string_format",
    format: "lowercase",
    ...Tp(t)
  });
}
function nkr(t) {
  return new hOo({
    check: "string_format",
    format: "uppercase",
    ...Tp(t)
  });
}
function ikr(t, e) {
  return new pOo({
    check: "string_format",
    format: "includes",
    ...Tp(e),
    includes: t
  });
}
function rkr(t, e) {
  return new mOo({
    check: "string_format",
    format: "starts_with",
    ...Tp(e),
    prefix: t
  });
}
function skr(t, e) {
  return new fOo({
    check: "string_format",
    format: "ends_with",
    ...Tp(e),
    suffix: t
  });
}
function Z6o(t, e, n) {
  return new gOo({
    check: "property",
    property: t,
    schema: e,
    ...Tp(n)
  });
}
function okr(t, e) {
  return new vOo({
    check: "mime_type",
    mime: t,
    ...Tp(e)
  });
}
function ptt(t) {
  return new _Oo({
    check: "overwrite",
    tx: t
  });
}
function akr(t) {
  return ptt(e => e.normalize(t));
}
function v$e() {
  return ptt(t => t.trim());
}
function lkr() {
  return ptt(t => t.toLowerCase());
}
function ckr() {
  return ptt(t => t.toUpperCase());
}
function ukr() {
  return ptt(t => fSd(t));
}
function swd(t, e, n) {
  return new t({
    type: "array",
    element: e,
    ...Tp(n)
  });
}
function jr1(t, e, n) {
  return new t({
    type: "union",
    options: e,
    ...Tp(n)
  });
}
function $r1(t, e, n) {
  return new t({
    type: "union",
    options: e,
    inclusive: !1,
    ...Tp(n)
  });
}
function Hr1(t, e, n, i) {
  return new t({
    type: "union",
    options: n,
    discriminator: e,
    ...Tp(i)
  });
}
function Wr1(t, e, n) {
  return new t({
    type: "intersection",
    left: e,
    right: n
  });
}
function Gr1(t, e, n, i) {
  const r = n instanceof z0,
    s = r ? i : n,
    o = r ? n : null;
  return new t({
    type: "tuple",
    items: e,
    rest: o,
    ...Tp(s)
  });
}
function qr1(t, e, n, i) {
  return new t({
    type: "record",
    keyType: e,
    valueType: n,
    ...Tp(i)
  });
}
function zr1(t, e, n, i) {
  return new t({
    type: "map",
    keyType: e,
    valueType: n,
    ...Tp(i)
  });
}
function Vr1(t, e, n) {
  return new t({
    type: "set",
    valueType: e,
    ...Tp(n)
  });
}
function Kr1(t, e, n) {
  const i = Array.isArray(e) ? Object.fromEntries(e.map(r => [r, r])) : e;
  return new t({
    type: "enum",
    entries: i,
    ...Tp(n)
  });
}
function Yr1(t, e, n) {
  return new t({
    type: "enum",
    entries: e,
    ...Tp(n)
  });
}
function Xr1(t, e, n) {
  return new t({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Tp(n)
  });
}
function owd(t, e) {
  return new t({
    type: "file",
    ...Tp(e)
  });
}
function Qr1(t, e) {
  return new t({
    type: "transform",
    transform: e
  });
}
function Zr1(t, e) {
  return new t({
    type: "optional",
    innerType: e
  });
}
function Jr1(t, e) {
  return new t({
    type: "nullable",
    innerType: e
  });
}
function es1(t, e, n) {
  return new t({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof n == "function" ? n() : gSd(n);
    }
  });
}
function ts1(t, e, n) {
  return new t({
    type: "nonoptional",
    innerType: e,
    ...Tp(n)
  });
}
function ns1(t, e) {
  return new t({
    type: "success",
    innerType: e
  });
}
function is1(t, e, n) {
  return new t({
    type: "catch",
    innerType: e,
    catchValue: typeof n == "function" ? n : () => n
  });
}
function rs1(t, e, n) {
  return new t({
    type: "pipe",
    in: e,
    out: n
  });
}
function ss1(t, e) {
  return new t({
    type: "readonly",
    innerType: e
  });
}
function os1(t, e, n) {
  return new t({
    type: "template_literal",
    parts: e,
    ...Tp(n)
  });
}
function as1(t, e) {
  return new t({
    type: "lazy",
    getter: e
  });
}
function ls1(t, e) {
  return new t({
    type: "promise",
    innerType: e
  });
}
function awd(t, e, n) {
  const i = Tp(n);
  return i.abort ?? (i.abort = !0), new t({
    type: "custom",
    check: "custom",
    fn: e,
    ...i
  });
}
function J6o(t, e, n) {
  return new t({
    type: "custom",
    check: "custom",
    fn: e,
    ...Tp(n)
  });
}
function lwd(t) {
  const e = cwd(n => (n.addIssue = i => {
    if (typeof i == "string") n.issues.push(dSr(i, n.value, e._zod.def));else {
      const r = i;
      r.fatal && (r.continue = !1), r.code ?? (r.code = "custom"), r.input ?? (r.input = n.value), r.inst ?? (r.inst = e), r.continue ?? (r.continue = !e._zod.def.abort), n.issues.push(dSr(r));
    }
  }, t(n.value, n)));
  return e;
}
function cwd(t, e) {
  const n = new f4({
    check: "custom",
    ...Tp(e)
  });
  return n._zod.check = t, n;
}
function uwd(t) {
  const e = new f4({
    check: "describe"
  });
  return e._zod.onattach = [n => {
    const i = Bke.get(n) ?? {};
    Bke.add(n, {
      ...i,
      description: t
    });
  }], e._zod.check = () => {}, e;
}
function dwd(t) {
  const e = new f4({
    check: "meta"
  });
  return e._zod.onattach = [n => {
    const i = Bke.get(n) ?? {};
    Bke.add(n, {
      ...i,
      ...t
    });
  }], e._zod.check = () => {}, e;
}
function hwd(t, e) {
  const n = Tp(e);
  let i = n.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
    r = n.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  n.case !== "sensitive" && (i = i.map(p => typeof p == "string" ? p.toLowerCase() : p), r = r.map(p => typeof p == "string" ? p.toLowerCase() : p));
  const s = new Set(i),
    o = new Set(r),
    a = t.Codec ?? KSr,
    l = t.Boolean ?? Oti,
    c = t.String ?? j9t,
    u = new c({
      type: "string",
      error: n.error
    }),
    d = new l({
      type: "boolean",
      error: n.error
    }),
    h = new a({
      type: "pipe",
      in: u,
      out: d,
      transform: (p, f) => {
        let g = p;
        return n.case !== "sensitive" && (g = g.toLowerCase()), s.has(g) ? !0 : o.has(g) ? !1 : (f.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...s, ...o],
          input: f.value,
          inst: h,
          continue: !1
        }), {});
      },
      reverseTransform: (p, f) => p === !0 ? i[0] || "true" : r[0] || "false",
      error: n.error
    });
  return h;
}
function $ti(t, e, n, i = {}) {
  const r = Tp(i),
    s = {
      ...Tp(i),
      check: "string_format",
      type: "string",
      format: e,
      fn: typeof n == "function" ? n : a => n.test(a),
      ...r
    };
  return n instanceof RegExp && (s.pattern = n), new t(s);
}
var e5o,
  cs1 = L({
    "api.js"() {
      E(), bOo(), XSr(), Rkd(), Sy(), e5o = {
        Any: null,
        Minute: -1,
        Second: 0,
        Millisecond: 3,
        Microsecond: 6
      };
    }
  });
function zmn(t) {
  let e = t?.target ?? "draft-2020-12";
  return e === "draft-4" && (e = "draft-04"), e === "draft-7" && (e = "draft-07"), {
    processors: t.processors ?? {},
    metadataRegistry: t?.metadata ?? Bke,
    target: e,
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
function tO(t, e, n = {
  path: [],
  schemaPath: []
}) {
  var i;
  const r = t._zod.def,
    s = e.seen.get(t);
  if (s) return s.count++, n.schemaPath.includes(t) && (s.cycle = n.path), s.schema;
  const o = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: n.path
  };
  e.seen.set(t, o);
  const a = t._zod.toJSONSchema?.();
  if (a) o.schema = a;else {
    const u = {
      ...n,
      schemaPath: [...n.schemaPath, t],
      path: n.path
    };
    if (t._zod.processJSONSchema) t._zod.processJSONSchema(e, o.schema, u);else {
      const h = o.schema,
        p = e.processors[r.type];
      if (!p) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);
      p(t, e, h, u);
    }
    const d = t._zod.parent;
    d && (o.ref || (o.ref = d), tO(d, e, u), e.seen.get(d).isParent = !0);
  }
  const l = e.metadataRegistry.get(t);
  return l && Object.assign(o.schema, l), e.io === "input" && Hde(t) && (delete o.schema.examples, delete o.schema.default), e.io === "input" && o.schema._prefault && ((i = o.schema).default ?? (i.default = o.schema._prefault)), delete o.schema._prefault, e.seen.get(t).schema;
}
function Vmn(t, e) {
  const n = t.seen.get(e);
  if (!n) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const i = new Map();
  for (const o of t.seen.entries()) {
    const a = t.metadataRegistry.get(o[0])?.id;
    if (a) {
      const l = i.get(a);
      if (l && l !== o[0]) throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      i.set(a, o[0]);
    }
  }
  const r = o => {
      const a = t.target === "draft-2020-12" ? "$defs" : "definitions";
      if (t.external) {
        const d = t.external.registry.get(o[0])?.id,
          h = t.external.uri ?? (f => f);
        if (d) return {
          ref: h(d)
        };
        const p = o[1].defId ?? o[1].schema.id ?? `schema${t.counter++}`;
        return o[1].defId = p, {
          defId: p,
          ref: `${h("__shared")}#/${a}/${p}`
        };
      }
      if (o[1] === n) return {
        ref: "#"
      };
      const c = `#/${a}/`,
        u = o[1].schema.id ?? `__schema${t.counter++}`;
      return {
        defId: u,
        ref: c + u
      };
    },
    s = o => {
      if (o[1].schema.$ref) return;
      const a = o[1],
        {
          ref: l,
          defId: c
        } = r(o);
      a.def = {
        ...a.schema
      }, c && (a.defId = c);
      const u = a.schema;
      for (const d in u) delete u[d];
      u.$ref = l;
    };
  if (t.cycles === "throw") for (const o of t.seen.entries()) {
    const a = o[1];
    if (a.cycle) throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const o of t.seen.entries()) {
    const a = o[1];
    if (e === o[0]) {
      s(o);
      continue;
    }
    if (t.external) {
      const c = t.external.registry.get(o[0])?.id;
      if (e !== o[0] && c) {
        s(o);
        continue;
      }
    }
    if (t.metadataRegistry.get(o[0])?.id) {
      s(o);
      continue;
    }
    if (a.cycle) {
      s(o);
      continue;
    }
    if (a.count > 1 && t.reused === "ref") {
      s(o);
      continue;
    }
  }
}
function Kmn(t, e) {
  const n = t.seen.get(e);
  if (!n) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const i = o => {
    const a = t.seen.get(o);
    if (a.ref === null) return;
    const l = a.def ?? a.schema,
      c = {
        ...l
      },
      u = a.ref;
    if (a.ref = null, u) {
      i(u);
      const h = t.seen.get(u),
        p = h.schema;
      if (p.$ref && (t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0") ? (l.allOf = l.allOf ?? [], l.allOf.push(p)) : Object.assign(l, p), Object.assign(l, c), o._zod.parent === u) for (const g in l) g === "$ref" || g === "allOf" || g in c || delete l[g];
      if (p.$ref && h.def) for (const g in l) g === "$ref" || g === "allOf" || g in h.def && JSON.stringify(l[g]) === JSON.stringify(h.def[g]) && delete l[g];
    }
    const d = o._zod.parent;
    if (d && d !== u) {
      i(d);
      const h = t.seen.get(d);
      if (h?.schema.$ref && (l.$ref = h.schema.$ref, h.def)) for (const p in l) p === "$ref" || p === "allOf" || p in h.def && JSON.stringify(l[p]) === JSON.stringify(h.def[p]) && delete l[p];
    }
    t.override({
      zodSchema: o,
      jsonSchema: l,
      path: a.path ?? []
    });
  };
  for (const o of [...t.seen.entries()].reverse()) i(o[0]);
  const r = {};
  if (t.target === "draft-2020-12" ? r.$schema = "https://json-schema.org/draft/2020-12/schema" : t.target === "draft-07" ? r.$schema = "http://json-schema.org/draft-07/schema#" : t.target === "draft-04" ? r.$schema = "http://json-schema.org/draft-04/schema#" : t.target, t.external?.uri) {
    const o = t.external.registry.get(e)?.id;
    if (!o) throw new Error("Schema is missing an `id` property");
    r.$id = t.external.uri(o);
  }
  Object.assign(r, n.def ?? n.schema);
  const s = t.external?.defs ?? {};
  for (const o of t.seen.entries()) {
    const a = o[1];
    a.def && a.defId && (s[a.defId] = a.def);
  }
  t.external || Object.keys(s).length > 0 && (t.target === "draft-2020-12" ? r.$defs = s : r.definitions = s);
  try {
    const o = JSON.parse(JSON.stringify(r));
    return Object.defineProperty(o, "~standard", {
      value: {
        ...e["~standard"],
        jsonSchema: {
          input: Ymn(e, "input", t.processors),
          output: Ymn(e, "output", t.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), o;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Hde(t, e) {
  const n = e ?? {
    seen: new Set()
  };
  if (n.seen.has(t)) return !1;
  n.seen.add(t);
  const i = t._zod.def;
  if (i.type === "transform") return !0;
  if (i.type === "array") return Hde(i.element, n);
  if (i.type === "set") return Hde(i.valueType, n);
  if (i.type === "lazy") return Hde(i.getter(), n);
  if (i.type === "promise" || i.type === "optional" || i.type === "nonoptional" || i.type === "nullable" || i.type === "readonly" || i.type === "default" || i.type === "prefault") return Hde(i.innerType, n);
  if (i.type === "intersection") return Hde(i.left, n) || Hde(i.right, n);
  if (i.type === "record" || i.type === "map") return Hde(i.keyType, n) || Hde(i.valueType, n);
  if (i.type === "pipe") return Hde(i.in, n) || Hde(i.out, n);
  if (i.type === "object") {
    for (const r in i.shape) if (Hde(i.shape[r], n)) return !0;
    return !1;
  }
  if (i.type === "union") {
    for (const r of i.options) if (Hde(r, n)) return !0;
    return !1;
  }
  if (i.type === "tuple") {
    for (const r of i.items) if (Hde(r, n)) return !0;
    return !!(i.rest && Hde(i.rest, n));
  }
  return !1;
}
var t5o,
  Ymn,
  dkr = L({
    "to-json-schema.js"() {
      E(), XSr(), t5o = (t, e = {}) => n => {
        const i = zmn({
          ...n,
          processors: e
        });
        return tO(t, i), Vmn(i, t), Kmn(i, t);
      }, Ymn = (t, e, n = {}) => i => {
        const {
            libraryOptions: r,
            target: s
          } = i ?? {},
          o = zmn({
            ...(r ?? {}),
            target: s,
            io: e,
            processors: n
          });
        return tO(t, o), Vmn(o, t), Kmn(o, t);
      };
    }
  });
function pwd(t, e) {
  if ("_idmap" in t) {
    const i = t,
      r = zmn({
        ...e,
        processors: mkr
      }),
      s = {};
    for (const l of i._idmap.entries()) {
      const [c, u] = l;
      tO(u, r);
    }
    const o = {},
      a = {
        registry: i,
        uri: e?.uri,
        defs: s
      };
    r.external = a;
    for (const l of i._idmap.entries()) {
      const [c, u] = l;
      Vmn(r, u), o[c] = Kmn(r, u);
    }
    if (Object.keys(s).length > 0) {
      const l = r.target === "draft-2020-12" ? "$defs" : "definitions";
      o.__shared = {
        [l]: s
      };
    }
    return {
      schemas: o
    };
  }
  const n = zmn({
    ...e,
    processors: mkr
  });
  return tO(t, n), Vmn(n, t), Kmn(n, t);
}
var mwd,
  n5o,
  i5o,
  r5o,
  s5o,
  o5o,
  a5o,
  l5o,
  c5o,
  u5o,
  d5o,
  h5o,
  p5o,
  m5o,
  f5o,
  g5o,
  v5o,
  _5o,
  b5o,
  y5o,
  S5o,
  k5o,
  w5o,
  C5o,
  T5o,
  E5o,
  hkr,
  I5o,
  x5o,
  A5o,
  R5o,
  P5o,
  M5o,
  D5o,
  N5o,
  L5o,
  O5o,
  F5o,
  pkr,
  B5o,
  mkr,
  Hti = L({
    "json-schema-processors.js"() {
      E(), dkr(), Sy(), mwd = {
        guid: "uuid",
        url: "uri",
        datetime: "date-time",
        json_string: "json-string",
        regex: ""
      }, n5o = (t, e, n, i) => {
        const r = n;
        r.type = "string";
        const {
          minimum: s,
          maximum: o,
          format: a,
          patterns: l,
          contentEncoding: c
        } = t._zod.bag;
        if (typeof s == "number" && (r.minLength = s), typeof o == "number" && (r.maxLength = o), a && (r.format = mwd[a] ?? a, r.format === "" && delete r.format, a === "time" && delete r.format), c && (r.contentEncoding = c), l && l.size > 0) {
          const u = [...l];
          u.length === 1 ? r.pattern = u[0].source : u.length > 1 && (r.allOf = [...u.map(d => ({
            ...(e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0" ? {
              type: "string"
            } : {}),
            pattern: d.source
          }))]);
        }
      }, i5o = (t, e, n, i) => {
        const r = n,
          {
            minimum: s,
            maximum: o,
            format: a,
            multipleOf: l,
            exclusiveMaximum: c,
            exclusiveMinimum: u
          } = t._zod.bag;
        typeof a == "string" && a.includes("int") ? r.type = "integer" : r.type = "number", typeof u == "number" && (e.target === "draft-04" || e.target === "openapi-3.0" ? (r.minimum = u, r.exclusiveMinimum = !0) : r.exclusiveMinimum = u), typeof s == "number" && (r.minimum = s, typeof u == "number" && e.target !== "draft-04" && (u >= s ? delete r.minimum : delete r.exclusiveMinimum)), typeof c == "number" && (e.target === "draft-04" || e.target === "openapi-3.0" ? (r.maximum = c, r.exclusiveMaximum = !0) : r.exclusiveMaximum = c), typeof o == "number" && (r.maximum = o, typeof c == "number" && e.target !== "draft-04" && (c <= o ? delete r.maximum : delete r.exclusiveMaximum)), typeof l == "number" && (r.multipleOf = l);
      }, r5o = (t, e, n, i) => {
        n.type = "boolean";
      }, s5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("BigInt cannot be represented in JSON Schema");
      }, o5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Symbols cannot be represented in JSON Schema");
      }, a5o = (t, e, n, i) => {
        e.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
      }, l5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Undefined cannot be represented in JSON Schema");
      }, c5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Void cannot be represented in JSON Schema");
      }, u5o = (t, e, n, i) => {
        n.not = {};
      }, d5o = (t, e, n, i) => {}, h5o = (t, e, n, i) => {}, p5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Date cannot be represented in JSON Schema");
      }, m5o = (t, e, n, i) => {
        const r = t._zod.def,
          s = gLo(r.entries);
        s.every(o => typeof o == "number") && (n.type = "number"), s.every(o => typeof o == "string") && (n.type = "string"), n.enum = s;
      }, f5o = (t, e, n, i) => {
        const r = t._zod.def,
          s = [];
        for (const o of r.values) if (o === void 0) {
          if (e.unrepresentable === "throw") throw new Error("Literal `undefined` cannot be represented in JSON Schema");
        } else if (typeof o == "bigint") {
          if (e.unrepresentable === "throw") throw new Error("BigInt literals cannot be represented in JSON Schema");
          s.push(Number(o));
        } else s.push(o);
        if (s.length !== 0) if (s.length === 1) {
          const o = s[0];
          n.type = o === null ? "null" : typeof o, e.target === "draft-04" || e.target === "openapi-3.0" ? n.enum = [o] : n.const = o;
        } else s.every(o => typeof o == "number") && (n.type = "number"), s.every(o => typeof o == "string") && (n.type = "string"), s.every(o => typeof o == "boolean") && (n.type = "boolean"), s.every(o => o === null) && (n.type = "null"), n.enum = s;
      }, g5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("NaN cannot be represented in JSON Schema");
      }, v5o = (t, e, n, i) => {
        const r = n,
          s = t._zod.pattern;
        if (!s) throw new Error("Pattern not found in template literal");
        r.type = "string", r.pattern = s.source;
      }, _5o = (t, e, n, i) => {
        const r = n,
          s = {
            type: "string",
            format: "binary",
            contentEncoding: "binary"
          },
          {
            minimum: o,
            maximum: a,
            mime: l
          } = t._zod.bag;
        o !== void 0 && (s.minLength = o), a !== void 0 && (s.maxLength = a), l ? l.length === 1 ? (s.contentMediaType = l[0], Object.assign(r, s)) : (Object.assign(r, s), r.anyOf = l.map(c => ({
          contentMediaType: c
        }))) : Object.assign(r, s);
      }, b5o = (t, e, n, i) => {
        n.type = "boolean";
      }, y5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Custom types cannot be represented in JSON Schema");
      }, S5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Function types cannot be represented in JSON Schema");
      }, k5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Transforms cannot be represented in JSON Schema");
      }, w5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Map cannot be represented in JSON Schema");
      }, C5o = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Set cannot be represented in JSON Schema");
      }, T5o = (t, e, n, i) => {
        const r = n,
          s = t._zod.def,
          {
            minimum: o,
            maximum: a
          } = t._zod.bag;
        typeof o == "number" && (r.minItems = o), typeof a == "number" && (r.maxItems = a), r.type = "array", r.items = tO(s.element, e, {
          ...i,
          path: [...i.path, "items"]
        });
      }, E5o = (t, e, n, i) => {
        const r = n,
          s = t._zod.def;
        r.type = "object", r.properties = {};
        const o = s.shape;
        for (const c in o) r.properties[c] = tO(o[c], e, {
          ...i,
          path: [...i.path, "properties", c]
        });
        const a = new Set(Object.keys(o)),
          l = new Set([...a].filter(c => {
            const u = s.shape[c]._zod;
            return e.io === "input" ? u.optin === void 0 : u.optout === void 0;
          }));
        l.size > 0 && (r.required = Array.from(l)), s.catchall?._zod.def.type === "never" ? r.additionalProperties = !1 : s.catchall ? s.catchall && (r.additionalProperties = tO(s.catchall, e, {
          ...i,
          path: [...i.path, "additionalProperties"]
        })) : e.io === "output" && (r.additionalProperties = !1);
      }, hkr = (t, e, n, i) => {
        const r = t._zod.def,
          s = r.inclusive === !1,
          o = r.options.map((a, l) => tO(a, e, {
            ...i,
            path: [...i.path, s ? "oneOf" : "anyOf", l]
          }));
        s ? n.oneOf = o : n.anyOf = o;
      }, I5o = (t, e, n, i) => {
        const r = t._zod.def,
          s = tO(r.left, e, {
            ...i,
            path: [...i.path, "allOf", 0]
          }),
          o = tO(r.right, e, {
            ...i,
            path: [...i.path, "allOf", 1]
          }),
          a = c => "allOf" in c && Object.keys(c).length === 1,
          l = [...(a(s) ? s.allOf : [s]), ...(a(o) ? o.allOf : [o])];
        n.allOf = l;
      }, x5o = (t, e, n, i) => {
        const r = n,
          s = t._zod.def;
        r.type = "array";
        const o = e.target === "draft-2020-12" ? "prefixItems" : "items",
          a = e.target === "draft-2020-12" || e.target === "openapi-3.0" ? "items" : "additionalItems",
          l = s.items.map((h, p) => tO(h, e, {
            ...i,
            path: [...i.path, o, p]
          })),
          c = s.rest ? tO(s.rest, e, {
            ...i,
            path: [...i.path, a, ...(e.target === "openapi-3.0" ? [s.items.length] : [])]
          }) : null;
        e.target === "draft-2020-12" ? (r.prefixItems = l, c && (r.items = c)) : e.target === "openapi-3.0" ? (r.items = {
          anyOf: l
        }, c && r.items.anyOf.push(c), r.minItems = l.length, c || (r.maxItems = l.length)) : (r.items = l, c && (r.additionalItems = c));
        const {
          minimum: u,
          maximum: d
        } = t._zod.bag;
        typeof u == "number" && (r.minItems = u), typeof d == "number" && (r.maxItems = d);
      }, A5o = (t, e, n, i) => {
        const r = n,
          s = t._zod.def;
        r.type = "object";
        const o = s.keyType,
          l = o._zod.bag?.patterns;
        if (s.mode === "loose" && l && l.size > 0) {
          const u = tO(s.valueType, e, {
            ...i,
            path: [...i.path, "patternProperties", "*"]
          });
          r.patternProperties = {};
          for (const d of l) r.patternProperties[d.source] = u;
        } else (e.target === "draft-07" || e.target === "draft-2020-12") && (r.propertyNames = tO(s.keyType, e, {
          ...i,
          path: [...i.path, "propertyNames"]
        })), r.additionalProperties = tO(s.valueType, e, {
          ...i,
          path: [...i.path, "additionalProperties"]
        });
        const c = o._zod.values;
        if (c) {
          const u = [...c].filter(d => typeof d == "string" || typeof d == "number");
          u.length > 0 && (r.required = u);
        }
      }, R5o = (t, e, n, i) => {
        const r = t._zod.def,
          s = tO(r.innerType, e, i),
          o = e.seen.get(t);
        e.target === "openapi-3.0" ? (o.ref = r.innerType, n.nullable = !0) : n.anyOf = [s, {
          type: "null"
        }];
      }, P5o = (t, e, n, i) => {
        const r = t._zod.def;
        tO(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType;
      }, M5o = (t, e, n, i) => {
        const r = t._zod.def;
        tO(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType, n.default = JSON.parse(JSON.stringify(r.defaultValue));
      }, D5o = (t, e, n, i) => {
        const r = t._zod.def;
        tO(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType, e.io === "input" && (n._prefault = JSON.parse(JSON.stringify(r.defaultValue)));
      }, N5o = (t, e, n, i) => {
        const r = t._zod.def;
        tO(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType;
        let o;
        try {
          o = r.catchValue(void 0);
        } catch {
          throw new Error("Dynamic catch values are not supported in JSON Schema");
        }
        n.default = o;
      }, L5o = (t, e, n, i) => {
        const r = t._zod.def,
          s = e.io === "input" ? r.in._zod.def.type === "transform" ? r.out : r.in : r.out;
        tO(s, e, i);
        const o = e.seen.get(t);
        o.ref = s;
      }, O5o = (t, e, n, i) => {
        const r = t._zod.def;
        tO(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType, n.readOnly = !0;
      }, F5o = (t, e, n, i) => {
        const r = t._zod.def;
        tO(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType;
      }, pkr = (t, e, n, i) => {
        const r = t._zod.def;
        tO(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType;
      }, B5o = (t, e, n, i) => {
        const r = t._zod.innerType;
        tO(r, e, i);
        const s = e.seen.get(t);
        s.ref = r;
      }, mkr = {
        string: n5o,
        number: i5o,
        boolean: r5o,
        bigint: s5o,
        symbol: o5o,
        null: a5o,
        undefined: l5o,
        void: c5o,
        never: u5o,
        any: d5o,
        unknown: h5o,
        date: p5o,
        enum: m5o,
        literal: f5o,
        nan: g5o,
        template_literal: v5o,
        file: _5o,
        success: b5o,
        custom: y5o,
        function: S5o,
        transform: k5o,
        map: w5o,
        set: C5o,
        array: T5o,
        object: E5o,
        union: hkr,
        intersection: I5o,
        tuple: x5o,
        record: A5o,
        nullable: R5o,
        nonoptional: P5o,
        default: M5o,
        prefault: D5o,
        catch: N5o,
        pipe: L5o,
        readonly: O5o,
        promise: F5o,
        optional: pkr,
        lazy: B5o
      };
    }
  }),
  fwd,
  us1 = L({
    "json-schema-generator.js"() {
      E(), Hti(), dkr(), fwd = class {
        get metadataRegistry() {
          return this.ctx.metadataRegistry;
        }
        get target() {
          return this.ctx.target;
        }
        get unrepresentable() {
          return this.ctx.unrepresentable;
        }
        get override() {
          return this.ctx.override;
        }
        get io() {
          return this.ctx.io;
        }
        get counter() {
          return this.ctx.counter;
        }
        set counter(t) {
          this.ctx.counter = t;
        }
        get seen() {
          return this.ctx.seen;
        }
        constructor(t) {
          let e = t?.target ?? "draft-2020-12";
          e === "draft-4" && (e = "draft-04"), e === "draft-7" && (e = "draft-07"), this.ctx = zmn({
            processors: mkr,
            target: e,
            ...(t?.metadata && {
              metadata: t.metadata
            }),
            ...(t?.unrepresentable && {
              unrepresentable: t.unrepresentable
            }),
            ...(t?.override && {
              override: t.override
            }),
            ...(t?.io && {
              io: t.io
            })
          });
        }
        process(t, e = {
          path: [],
          schemaPath: []
        }) {
          return tO(t, this.ctx, e);
        }
        emit(t, e) {
          e && (e.cycles && (this.ctx.cycles = e.cycles), e.reused && (this.ctx.reused = e.reused), e.external && (this.ctx.external = e.external)), Vmn(this.ctx, t);
          const n = Kmn(this.ctx, t),
            {
              "~standard": i,
              ...r
            } = n;
          return r;
        }
      };
    }
  }),
  ds1 = {},
  hs1 = L({
    "json-schema.js"() {
      E();
    }
  }),
  gwd = {};