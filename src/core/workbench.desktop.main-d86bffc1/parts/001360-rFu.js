function rFu(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...qd(t)
  });
}
function sFu(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...qd(t)
  });
}
function oFu(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...qd(t)
  });
}
function aFu(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...qd(t)
  });
}
function jzs(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...qd(t)
  });
}
function cFu(e, t) {
  return new e({
    type: "number",
    coerce: !0,
    checks: [],
    ...qd(t)
  });
}
function Vzs(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...qd(t)
  });
}
function lFu(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "float32",
    ...qd(t)
  });
}
function uFu(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "float64",
    ...qd(t)
  });
}
function dFu(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "int32",
    ...qd(t)
  });
}
function hFu(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "uint32",
    ...qd(t)
  });
}
function qzs(e, t) {
  return new e({
    type: "boolean",
    ...qd(t)
  });
}
function pFu(e, t) {
  return new e({
    type: "boolean",
    coerce: !0,
    ...qd(t)
  });
}
function mFu(e, t) {
  return new e({
    type: "bigint",
    ...qd(t)
  });
}
function gFu(e, t) {
  return new e({
    type: "bigint",
    coerce: !0,
    ...qd(t)
  });
}
function fFu(e, t) {
  return new e({
    type: "bigint",
    check: "bigint_format",
    abort: !1,
    format: "int64",
    ...qd(t)
  });
}
function vFu(e, t) {
  return new e({
    type: "bigint",
    check: "bigint_format",
    abort: !1,
    format: "uint64",
    ...qd(t)
  });
}
function _Fu(e, t) {
  return new e({
    type: "symbol",
    ...qd(t)
  });
}
function bFu(e, t) {
  return new e({
    type: "undefined",
    ...qd(t)
  });
}
function yFu(e, t) {
  return new e({
    type: "null",
    ...qd(t)
  });
}
function SFu(e) {
  return new e({
    type: "any"
  });
}
function zzs(e) {
  return new e({
    type: "unknown"
  });
}
function Kzs(e, t) {
  return new e({
    type: "never",
    ...qd(t)
  });
}
function kFu(e, t) {
  return new e({
    type: "void",
    ...qd(t)
  });
}
function wFu(e, t) {
  return new e({
    type: "date",
    ...qd(t)
  });
}
function CFu(e, t) {
  return new e({
    type: "date",
    coerce: !0,
    ...qd(t)
  });
}
function TFu(e, t) {
  return new e({
    type: "nan",
    ...qd(t)
  });
}
function Cet(e, t) {
  return new p7i({
    check: "less_than",
    ...qd(t),
    value: e,
    inclusive: !1
  });
}
function ibe(e, t) {
  return new p7i({
    check: "less_than",
    ...qd(t),
    value: e,
    inclusive: !0
  });
}
function Tet(e, t) {
  return new m7i({
    check: "greater_than",
    ...qd(t),
    value: e,
    inclusive: !1
  });
}
function hoe(e, t) {
  return new m7i({
    check: "greater_than",
    ...qd(t),
    value: e,
    inclusive: !0
  });
}
function H7i(e) {
  return Tet(0, e);
}
function Yzs(e) {
  return Cet(0, e);
}
function Xzs(e) {
  return ibe(0, e);
}
function kPn(e) {
  return hoe(0, e);
}
function XHt(e, t) {
  return new eqs({
    check: "multiple_of",
    ...qd(t),
    value: e
  });
}
function ZHt(e, t) {
  return new iqs({
    check: "max_size",
    ...qd(t),
    maximum: e
  });
}
function Eet(e, t) {
  return new rqs({
    check: "min_size",
    ...qd(t),
    minimum: e
  });
}
function wPn(e, t) {
  return new sqs({
    check: "size_equals",
    ...qd(t),
    size: e
  });
}
function tZ(e, t) {
  return new oqs({
    check: "max_length",
    ...qd(t),
    maximum: e
  });
}
function poe(e, t) {
  return new aqs({
    check: "min_length",
    ...qd(t),
    minimum: e
  });
}
function CPn(e, t) {
  return new cqs({
    check: "length_equals",
    ...qd(t),
    length: e
  });
}
function W7i(e, t) {
  return new lqs({
    check: "string_format",
    format: "regex",
    ...qd(t),
    pattern: e
  });
}
function G7i(e) {
  return new uqs({
    check: "string_format",
    format: "lowercase",
    ...qd(e)
  });
}
function j7i(e) {
  return new dqs({
    check: "string_format",
    format: "uppercase",
    ...qd(e)
  });
}
function V7i(e, t) {
  return new hqs({
    check: "string_format",
    format: "includes",
    ...qd(t),
    includes: e
  });
}
function q7i(e, t) {
  return new pqs({
    check: "string_format",
    format: "starts_with",
    ...qd(t),
    prefix: e
  });
}
function z7i(e, t) {
  return new mqs({
    check: "string_format",
    format: "ends_with",
    ...qd(t),
    suffix: e
  });
}
function Zzs(e, t, n) {
  return new gqs({
    check: "property",
    property: e,
    schema: t,
    ...qd(n)
  });
}
function K7i(e, t) {
  return new fqs({
    check: "mime_type",
    mime: e,
    ...qd(t)
  });
}
function t8e(e) {
  return new vqs({
    check: "overwrite",
    tx: e
  });
}
function Y7i(e) {
  return t8e(t => t.normalize(e));
}
function eLe() {
  return t8e(e => e.trim());
}
function X7i() {
  return t8e(e => e.toLowerCase());
}
function Z7i() {
  return t8e(e => e.toUpperCase());
}
function Q7i() {
  return t8e(e => ONu(e));
}
function EFu(e, t, n) {
  return new e({
    type: "array",
    element: t,
    ...qd(n)
  });
}
function t8v(e, t, n) {
  return new e({
    type: "union",
    options: t,
    ...qd(n)
  });
}
function n8v(e, t, n) {
  return new e({
    type: "union",
    options: t,
    inclusive: !1,
    ...qd(n)
  });
}
function i8v(e, t, n, i) {
  return new e({
    type: "union",
    options: n,
    discriminator: t,
    ...qd(i)
  });
}
function r8v(e, t, n) {
  return new e({
    type: "intersection",
    left: t,
    right: n
  });
}
function s8v(e, t, n, i) {
  const r = n instanceof wS,
    s = r ? i : n,
    o = r ? n : null;
  return new e({
    type: "tuple",
    items: t,
    rest: o,
    ...qd(s)
  });
}
function o8v(e, t, n, i) {
  return new e({
    type: "record",
    keyType: t,
    valueType: n,
    ...qd(i)
  });
}
function a8v(e, t, n, i) {
  return new e({
    type: "map",
    keyType: t,
    valueType: n,
    ...qd(i)
  });
}
function c8v(e, t, n) {
  return new e({
    type: "set",
    valueType: t,
    ...qd(n)
  });
}
function l8v(e, t, n) {
  const i = Array.isArray(t) ? Object.fromEntries(t.map(r => [r, r])) : t;
  return new e({
    type: "enum",
    entries: i,
    ...qd(n)
  });
}
function u8v(e, t, n) {
  return new e({
    type: "enum",
    entries: t,
    ...qd(n)
  });
}
function d8v(e, t, n) {
  return new e({
    type: "literal",
    values: Array.isArray(t) ? t : [t],
    ...qd(n)
  });
}
function IFu(e, t) {
  return new e({
    type: "file",
    ...qd(t)
  });
}
function h8v(e, t) {
  return new e({
    type: "transform",
    transform: t
  });
}
function p8v(e, t) {
  return new e({
    type: "optional",
    innerType: t
  });
}
function m8v(e, t) {
  return new e({
    type: "nullable",
    innerType: t
  });
}
function g8v(e, t, n) {
  return new e({
    type: "default",
    innerType: t,
    get defaultValue() {
      return typeof n == "function" ? n() : FNu(n);
    }
  });
}
function f8v(e, t, n) {
  return new e({
    type: "nonoptional",
    innerType: t,
    ...qd(n)
  });
}
function v8v(e, t) {
  return new e({
    type: "success",
    innerType: t
  });
}
function _8v(e, t, n) {
  return new e({
    type: "catch",
    innerType: t,
    catchValue: typeof n == "function" ? n : () => n
  });
}
function b8v(e, t, n) {
  return new e({
    type: "pipe",
    in: t,
    out: n
  });
}
function y8v(e, t) {
  return new e({
    type: "readonly",
    innerType: t
  });
}
function S8v(e, t, n) {
  return new e({
    type: "template_literal",
    parts: t,
    ...qd(n)
  });
}
function k8v(e, t) {
  return new e({
    type: "lazy",
    getter: t
  });
}
function w8v(e, t) {
  return new e({
    type: "promise",
    innerType: t
  });
}
function xFu(e, t, n) {
  const i = qd(n);
  return i.abort ?? (i.abort = !0), new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...i
  });
}
function Qzs(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...qd(n)
  });
}
function AFu(e) {
  const t = RFu(n => (n.addIssue = i => {
    if (typeof i == "string") n.issues.push(J8i(i, n.value, t._zod.def));else {
      const r = i;
      r.fatal && (r.continue = !1), r.code ?? (r.code = "custom"), r.input ?? (r.input = n.value), r.inst ?? (r.inst = t), r.continue ?? (r.continue = !t._zod.def.abort), n.issues.push(J8i(r));
    }
  }, e(n.value, n)));
  return t;
}
function RFu(e, t) {
  const n = new M2({
    check: "custom",
    ...qd(t)
  });
  return n._zod.check = e, n;
}
function MFu(e) {
  const t = new M2({
    check: "describe"
  });
  return t._zod.onattach = [n => {
    const i = che.get(n) ?? {};
    che.add(n, {
      ...i,
      description: e
    });
  }], t._zod.check = () => {}, t;
}
function DFu(e) {
  const t = new M2({
    check: "meta"
  });
  return t._zod.onattach = [n => {
    const i = che.get(n) ?? {};
    che.add(n, {
      ...i,
      ...e
    });
  }], t._zod.check = () => {}, t;
}
function PFu(e, t) {
  const n = qd(t);
  let i = n.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
    r = n.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  n.case !== "sensitive" && (i = i.map(g => typeof g == "string" ? g.toLowerCase() : g), r = r.map(g => typeof g == "string" ? g.toLowerCase() : g));
  const s = new Set(i),
    o = new Set(r),
    a = e.Codec ?? O7i,
    c = e.Boolean ?? yPn,
    l = e.String ?? Ukt,
    u = new l({
      type: "string",
      error: n.error
    }),
    h = new c({
      type: "boolean",
      error: n.error
    }),
    p = new a({
      type: "pipe",
      in: u,
      out: h,
      transform: (g, f) => {
        let v = g;
        return n.case !== "sensitive" && (v = v.toLowerCase()), s.has(v) ? !0 : o.has(v) ? !1 : (f.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...s, ...o],
          input: f.value,
          inst: p,
          continue: !1
        }), {});
      },
      reverseTransform: (g, f) => g === !0 ? i[0] || "true" : r[0] || "false",
      error: n.error
    });
  return p;
}
function TPn(e, t, n, i = {}) {
  const r = qd(i),
    s = {
      ...qd(i),
      check: "string_format",
      type: "string",
      format: t,
      fn: typeof n == "function" ? n : a => n.test(a),
      ...r
    };
  return n instanceof RegExp && (s.pattern = n), new e(s);
}
var Jzs,
  C8v = W({
    "api.js"() {
      I(), _qs(), B7i(), Z2u(), Pv(), Jzs = {
        Any: null,
        Minute: -1,
        Second: 0,
        Millisecond: 3,
        Microsecond: 6
      };
    }
  });
function QHt(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? che,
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
function GD(e, t, n = {
  path: [],
  schemaPath: []
}) {
  var i;
  const r = e._zod.def,
    s = t.seen.get(e);
  if (s) return s.count++, n.schemaPath.includes(e) && (s.cycle = n.path), s.schema;
  const o = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: n.path
  };
  t.seen.set(e, o);
  const a = e._zod.toJSONSchema?.();
  if (a) o.schema = a;else {
    const u = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, u);else {
      const p = o.schema,
        g = t.processors[r.type];
      if (!g) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);
      g(e, t, p, u);
    }
    const h = e._zod.parent;
    h && (o.ref || (o.ref = h), GD(h, t, u), t.seen.get(h).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Object.assign(o.schema, c), t.io === "input" && hte(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && o.schema._prefault && ((i = o.schema).default ?? (i.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function JHt(e, t) {
  const n = e.seen.get(t);
  if (!n) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const i = new Map();
  for (const o of e.seen.entries()) {
    const a = e.metadataRegistry.get(o[0])?.id;
    if (a) {
      const c = i.get(a);
      if (c && c !== o[0]) throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      i.set(a, o[0]);
    }
  }
  const r = o => {
      const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
      if (e.external) {
        const h = e.external.registry.get(o[0])?.id,
          p = e.external.uri ?? (f => f);
        if (h) return {
          ref: p(h)
        };
        const g = o[1].defId ?? o[1].schema.id ?? `schema${e.counter++}`;
        return o[1].defId = g, {
          defId: g,
          ref: `${p("__shared")}#/${a}/${g}`
        };
      }
      if (o[1] === n) return {
        ref: "#"
      };
      const l = `#/${a}/`,
        u = o[1].schema.id ?? `__schema${e.counter++}`;
      return {
        defId: u,
        ref: l + u
      };
    },
    s = o => {
      if (o[1].schema.$ref) return;
      const a = o[1],
        {
          ref: c,
          defId: l
        } = r(o);
      a.def = {
        ...a.schema
      }, l && (a.defId = l);
      const u = a.schema;
      for (const h in u) delete u[h];
      u.$ref = c;
    };
  if (e.cycles === "throw") for (const o of e.seen.entries()) {
    const a = o[1];
    if (a.cycle) throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
  }
  for (const o of e.seen.entries()) {
    const a = o[1];
    if (t === o[0]) {
      s(o);
      continue;
    }
    if (e.external) {
      const l = e.external.registry.get(o[0])?.id;
      if (t !== o[0] && l) {
        s(o);
        continue;
      }
    }
    if (e.metadataRegistry.get(o[0])?.id) {
      s(o);
      continue;
    }
    if (a.cycle) {
      s(o);
      continue;
    }
    if (a.count > 1 && e.reused === "ref") {
      s(o);
      continue;
    }
  }
}
function eWt(e, t) {
  const n = e.seen.get(t);
  if (!n) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const i = o => {
    const a = e.seen.get(o);
    if (a.ref === null) return;
    const c = a.def ?? a.schema,
      l = {
        ...c
      },
      u = a.ref;
    if (a.ref = null, u) {
      i(u);
      const p = e.seen.get(u),
        g = p.schema;
      if (g.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (c.allOf = c.allOf ?? [], c.allOf.push(g)) : Object.assign(c, g), Object.assign(c, l), o._zod.parent === u) for (const v in c) v === "$ref" || v === "allOf" || v in l || delete c[v];
      if (g.$ref && p.def) for (const v in c) v === "$ref" || v === "allOf" || v in p.def && JSON.stringify(c[v]) === JSON.stringify(p.def[v]) && delete c[v];
    }
    const h = o._zod.parent;
    if (h && h !== u) {
      i(h);
      const p = e.seen.get(h);
      if (p?.schema.$ref && (c.$ref = p.schema.$ref, p.def)) for (const g in c) g === "$ref" || g === "allOf" || g in p.def && JSON.stringify(c[g]) === JSON.stringify(p.def[g]) && delete c[g];
    }
    e.override({
      zodSchema: o,
      jsonSchema: c,
      path: a.path ?? []
    });
  };
  for (const o of [...e.seen.entries()].reverse()) i(o[0]);
  const r = {};
  if (e.target === "draft-2020-12" ? r.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? r.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? r.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const o = e.external.registry.get(t)?.id;
    if (!o) throw new Error("Schema is missing an `id` property");
    r.$id = e.external.uri(o);
  }
  Object.assign(r, n.def ?? n.schema);
  const s = e.external?.defs ?? {};
  for (const o of e.seen.entries()) {
    const a = o[1];
    a.def && a.defId && (s[a.defId] = a.def);
  }
  e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? r.$defs = s : r.definitions = s);
  try {
    const o = JSON.parse(JSON.stringify(r));
    return Object.defineProperty(o, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: tWt(t, "input", e.processors),
          output: tWt(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), o;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function hte(e, t) {
  const n = t ?? {
    seen: new Set()
  };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  const i = e._zod.def;
  if (i.type === "transform") return !0;
  if (i.type === "array") return hte(i.element, n);
  if (i.type === "set") return hte(i.valueType, n);
  if (i.type === "lazy") return hte(i.getter(), n);
  if (i.type === "promise" || i.type === "optional" || i.type === "nonoptional" || i.type === "nullable" || i.type === "readonly" || i.type === "default" || i.type === "prefault") return hte(i.innerType, n);
  if (i.type === "intersection") return hte(i.left, n) || hte(i.right, n);
  if (i.type === "record" || i.type === "map") return hte(i.keyType, n) || hte(i.valueType, n);
  if (i.type === "pipe") return hte(i.in, n) || hte(i.out, n);
  if (i.type === "object") {
    for (const r in i.shape) if (hte(i.shape[r], n)) return !0;
    return !1;
  }
  if (i.type === "union") {
    for (const r of i.options) if (hte(r, n)) return !0;
    return !1;
  }
  if (i.type === "tuple") {
    for (const r of i.items) if (hte(r, n)) return !0;
    return !!(i.rest && hte(i.rest, n));
  }
  return !1;
}
var eKs,
  tWt,
  J7i = W({
    "to-json-schema.js"() {
      I(), B7i(), eKs = (e, t = {}) => n => {
        const i = QHt({
          ...n,
          processors: t
        });
        return GD(e, i), JHt(i, e), eWt(i, e);
      }, tWt = (e, t, n = {}) => i => {
        const {
            libraryOptions: r,
            target: s
          } = i ?? {},
          o = QHt({
            ...(r ?? {}),
            target: s,
            io: t,
            processors: n
          });
        return GD(e, o), JHt(o, e), eWt(o, e);
      };
    }
  });
function LFu(e, t) {
  if ("_idmap" in e) {
    const i = e,
      r = QHt({
        ...t,
        processors: n$i
      }),
      s = {};
    for (const c of i._idmap.entries()) {
      const [l, u] = c;
      GD(u, r);
    }
    const o = {},
      a = {
        registry: i,
        uri: t?.uri,
        defs: s
      };
    r.external = a;
    for (const c of i._idmap.entries()) {
      const [l, u] = c;
      JHt(r, u), o[l] = eWt(r, u);
    }
    if (Object.keys(s).length > 0) {
      const c = r.target === "draft-2020-12" ? "$defs" : "definitions";
      o.__shared = {
        [c]: s
      };
    }
    return {
      schemas: o
    };
  }
  const n = QHt({
    ...t,
    processors: n$i
  });
  return GD(e, n), JHt(n, e), eWt(n, e);
}
var NFu,
  tKs,
  nKs,
  iKs,
  rKs,
  sKs,
  oKs,
  aKs,
  cKs,
  lKs,
  uKs,
  dKs,
  hKs,
  pKs,
  mKs,
  gKs,
  fKs,
  vKs,
  _Ks,
  bKs,
  yKs,
  SKs,
  kKs,
  wKs,
  CKs,
  TKs,
  e$i,
  EKs,
  IKs,
  xKs,
  AKs,
  RKs,
  MKs,
  DKs,
  PKs,
  LKs,
  NKs,
  OKs,
  t$i,
  FKs,
  n$i,
  EPn = W({
    "json-schema-processors.js"() {
      I(), J7i(), Pv(), NFu = {
        guid: "uuid",
        url: "uri",
        datetime: "date-time",
        json_string: "json-string",
        regex: ""
      }, tKs = (e, t, n, i) => {
        const r = n;
        r.type = "string";
        const {
          minimum: s,
          maximum: o,
          format: a,
          patterns: c,
          contentEncoding: l
        } = e._zod.bag;
        if (typeof s == "number" && (r.minLength = s), typeof o == "number" && (r.maxLength = o), a && (r.format = NFu[a] ?? a, r.format === "" && delete r.format, a === "time" && delete r.format), l && (r.contentEncoding = l), c && c.size > 0) {
          const u = [...c];
          u.length === 1 ? r.pattern = u[0].source : u.length > 1 && (r.allOf = [...u.map(h => ({
            ...(t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? {
              type: "string"
            } : {}),
            pattern: h.source
          }))]);
        }
      }, nKs = (e, t, n, i) => {
        const r = n,
          {
            minimum: s,
            maximum: o,
            format: a,
            multipleOf: c,
            exclusiveMaximum: l,
            exclusiveMinimum: u
          } = e._zod.bag;
        typeof a == "string" && a.includes("int") ? r.type = "integer" : r.type = "number", typeof u == "number" && (t.target === "draft-04" || t.target === "openapi-3.0" ? (r.minimum = u, r.exclusiveMinimum = !0) : r.exclusiveMinimum = u), typeof s == "number" && (r.minimum = s, typeof u == "number" && t.target !== "draft-04" && (u >= s ? delete r.minimum : delete r.exclusiveMinimum)), typeof l == "number" && (t.target === "draft-04" || t.target === "openapi-3.0" ? (r.maximum = l, r.exclusiveMaximum = !0) : r.exclusiveMaximum = l), typeof o == "number" && (r.maximum = o, typeof l == "number" && t.target !== "draft-04" && (l <= o ? delete r.maximum : delete r.exclusiveMaximum)), typeof c == "number" && (r.multipleOf = c);
      }, iKs = (e, t, n, i) => {
        n.type = "boolean";
      }, rKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("BigInt cannot be represented in JSON Schema");
      }, sKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Symbols cannot be represented in JSON Schema");
      }, oKs = (e, t, n, i) => {
        t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
      }, aKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Undefined cannot be represented in JSON Schema");
      }, cKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Void cannot be represented in JSON Schema");
      }, lKs = (e, t, n, i) => {
        n.not = {};
      }, uKs = (e, t, n, i) => {}, dKs = (e, t, n, i) => {}, hKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Date cannot be represented in JSON Schema");
      }, pKs = (e, t, n, i) => {
        const r = e._zod.def,
          s = gVs(r.entries);
        s.every(o => typeof o == "number") && (n.type = "number"), s.every(o => typeof o == "string") && (n.type = "string"), n.enum = s;
      }, mKs = (e, t, n, i) => {
        const r = e._zod.def,
          s = [];
        for (const o of r.values) if (o === void 0) {
          if (t.unrepresentable === "throw") throw new Error("Literal `undefined` cannot be represented in JSON Schema");
        } else if (typeof o == "bigint") {
          if (t.unrepresentable === "throw") throw new Error("BigInt literals cannot be represented in JSON Schema");
          s.push(Number(o));
        } else s.push(o);
        if (s.length !== 0) if (s.length === 1) {
          const o = s[0];
          n.type = o === null ? "null" : typeof o, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [o] : n.const = o;
        } else s.every(o => typeof o == "number") && (n.type = "number"), s.every(o => typeof o == "string") && (n.type = "string"), s.every(o => typeof o == "boolean") && (n.type = "boolean"), s.every(o => o === null) && (n.type = "null"), n.enum = s;
      }, gKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("NaN cannot be represented in JSON Schema");
      }, fKs = (e, t, n, i) => {
        const r = n,
          s = e._zod.pattern;
        if (!s) throw new Error("Pattern not found in template literal");
        r.type = "string", r.pattern = s.source;
      }, vKs = (e, t, n, i) => {
        const r = n,
          s = {
            type: "string",
            format: "binary",
            contentEncoding: "binary"
          },
          {
            minimum: o,
            maximum: a,
            mime: c
          } = e._zod.bag;
        o !== void 0 && (s.minLength = o), a !== void 0 && (s.maxLength = a), c ? c.length === 1 ? (s.contentMediaType = c[0], Object.assign(r, s)) : (Object.assign(r, s), r.anyOf = c.map(l => ({
          contentMediaType: l
        }))) : Object.assign(r, s);
      }, _Ks = (e, t, n, i) => {
        n.type = "boolean";
      }, bKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Custom types cannot be represented in JSON Schema");
      }, yKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Function types cannot be represented in JSON Schema");
      }, SKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Transforms cannot be represented in JSON Schema");
      }, kKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Map cannot be represented in JSON Schema");
      }, wKs = (e, t, n, i) => {
        if (t.unrepresentable === "throw") throw new Error("Set cannot be represented in JSON Schema");
      }, CKs = (e, t, n, i) => {
        const r = n,
          s = e._zod.def,
          {
            minimum: o,
            maximum: a
          } = e._zod.bag;
        typeof o == "number" && (r.minItems = o), typeof a == "number" && (r.maxItems = a), r.type = "array", r.items = GD(s.element, t, {
          ...i,
          path: [...i.path, "items"]
        });
      }, TKs = (e, t, n, i) => {
        const r = n,
          s = e._zod.def;
        r.type = "object", r.properties = {};
        const o = s.shape;
        for (const l in o) r.properties[l] = GD(o[l], t, {
          ...i,
          path: [...i.path, "properties", l]
        });
        const a = new Set(Object.keys(o)),
          c = new Set([...a].filter(l => {
            const u = s.shape[l]._zod;
            return t.io === "input" ? u.optin === void 0 : u.optout === void 0;
          }));
        c.size > 0 && (r.required = Array.from(c)), s.catchall?._zod.def.type === "never" ? r.additionalProperties = !1 : s.catchall ? s.catchall && (r.additionalProperties = GD(s.catchall, t, {
          ...i,
          path: [...i.path, "additionalProperties"]
        })) : t.io === "output" && (r.additionalProperties = !1);
      }, e$i = (e, t, n, i) => {
        const r = e._zod.def,
          s = r.inclusive === !1,
          o = r.options.map((a, c) => GD(a, t, {
            ...i,
            path: [...i.path, s ? "oneOf" : "anyOf", c]
          }));
        s ? n.oneOf = o : n.anyOf = o;
      }, EKs = (e, t, n, i) => {
        const r = e._zod.def,
          s = GD(r.left, t, {
            ...i,
            path: [...i.path, "allOf", 0]
          }),
          o = GD(r.right, t, {
            ...i,
            path: [...i.path, "allOf", 1]
          }),
          a = l => "allOf" in l && Object.keys(l).length === 1,
          c = [...(a(s) ? s.allOf : [s]), ...(a(o) ? o.allOf : [o])];
        n.allOf = c;
      }, IKs = (e, t, n, i) => {
        const r = n,
          s = e._zod.def;
        r.type = "array";
        const o = t.target === "draft-2020-12" ? "prefixItems" : "items",
          a = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems",
          c = s.items.map((p, g) => GD(p, t, {
            ...i,
            path: [...i.path, o, g]
          })),
          l = s.rest ? GD(s.rest, t, {
            ...i,
            path: [...i.path, a, ...(t.target === "openapi-3.0" ? [s.items.length] : [])]
          }) : null;
        t.target === "draft-2020-12" ? (r.prefixItems = c, l && (r.items = l)) : t.target === "openapi-3.0" ? (r.items = {
          anyOf: c
        }, l && r.items.anyOf.push(l), r.minItems = c.length, l || (r.maxItems = c.length)) : (r.items = c, l && (r.additionalItems = l));
        const {
          minimum: u,
          maximum: h
        } = e._zod.bag;
        typeof u == "number" && (r.minItems = u), typeof h == "number" && (r.maxItems = h);
      }, xKs = (e, t, n, i) => {
        const r = n,
          s = e._zod.def;
        r.type = "object";
        const o = s.keyType,
          c = o._zod.bag?.patterns;
        if (s.mode === "loose" && c && c.size > 0) {
          const u = GD(s.valueType, t, {
            ...i,
            path: [...i.path, "patternProperties", "*"]
          });
          r.patternProperties = {};
          for (const h of c) r.patternProperties[h.source] = u;
        } else (t.target === "draft-07" || t.target === "draft-2020-12") && (r.propertyNames = GD(s.keyType, t, {
          ...i,
          path: [...i.path, "propertyNames"]
        })), r.additionalProperties = GD(s.valueType, t, {
          ...i,
          path: [...i.path, "additionalProperties"]
        });
        const l = o._zod.values;
        if (l) {
          const u = [...l].filter(h => typeof h == "string" || typeof h == "number");
          u.length > 0 && (r.required = u);
        }
      }, AKs = (e, t, n, i) => {
        const r = e._zod.def,
          s = GD(r.innerType, t, i),
          o = t.seen.get(e);
        t.target === "openapi-3.0" ? (o.ref = r.innerType, n.nullable = !0) : n.anyOf = [s, {
          type: "null"
        }];
      }, RKs = (e, t, n, i) => {
        const r = e._zod.def;
        GD(r.innerType, t, i);
        const s = t.seen.get(e);
        s.ref = r.innerType;
      }, MKs = (e, t, n, i) => {
        const r = e._zod.def;
        GD(r.innerType, t, i);
        const s = t.seen.get(e);
        s.ref = r.innerType, n.default = JSON.parse(JSON.stringify(r.defaultValue));
      }, DKs = (e, t, n, i) => {
        const r = e._zod.def;
        GD(r.innerType, t, i);
        const s = t.seen.get(e);
        s.ref = r.innerType, t.io === "input" && (n._prefault = JSON.parse(JSON.stringify(r.defaultValue)));
      }, PKs = (e, t, n, i) => {
        const r = e._zod.def;
        GD(r.innerType, t, i);
        const s = t.seen.get(e);
        s.ref = r.innerType;
        let o;
        try {
          o = r.catchValue(void 0);
        } catch {
          throw new Error("Dynamic catch values are not supported in JSON Schema");
        }
        n.default = o;
      }, LKs = (e, t, n, i) => {
        const r = e._zod.def,
          s = t.io === "input" ? r.in._zod.def.type === "transform" ? r.out : r.in : r.out;
        GD(s, t, i);
        const o = t.seen.get(e);
        o.ref = s;
      }, NKs = (e, t, n, i) => {
        const r = e._zod.def;
        GD(r.innerType, t, i);
        const s = t.seen.get(e);
        s.ref = r.innerType, n.readOnly = !0;
      }, OKs = (e, t, n, i) => {
        const r = e._zod.def;
        GD(r.innerType, t, i);
        const s = t.seen.get(e);
        s.ref = r.innerType;
      }, t$i = (e, t, n, i) => {
        const r = e._zod.def;
        GD(r.innerType, t, i);
        const s = t.seen.get(e);
        s.ref = r.innerType;
      }, FKs = (e, t, n, i) => {
        const r = e._zod.innerType;
        GD(r, t, i);
        const s = t.seen.get(e);
        s.ref = r;
      }, n$i = {
        string: tKs,
        number: nKs,
        boolean: iKs,
        bigint: rKs,
        symbol: sKs,
        null: oKs,
        undefined: aKs,
        void: cKs,
        never: lKs,
        any: uKs,
        unknown: dKs,
        date: hKs,
        enum: pKs,
        literal: mKs,
        nan: gKs,
        template_literal: fKs,
        file: vKs,
        success: _Ks,
        custom: bKs,
        function: yKs,
        transform: SKs,
        map: kKs,
        set: wKs,
        array: CKs,
        object: TKs,
        union: e$i,
        intersection: EKs,
        tuple: IKs,
        record: xKs,
        nullable: AKs,
        nonoptional: RKs,
        default: MKs,
        prefault: DKs,
        catch: PKs,
        pipe: LKs,
        readonly: NKs,
        promise: OKs,
        optional: t$i,
        lazy: FKs
      };
    }
  }),
  OFu,
  T8v = W({
    "json-schema-generator.js"() {
      I(), EPn(), J7i(), OFu = class {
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
        set counter(e) {
          this.ctx.counter = e;
        }
        get seen() {
          return this.ctx.seen;
        }
        constructor(e) {
          let t = e?.target ?? "draft-2020-12";
          t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), this.ctx = QHt({
            processors: n$i,
            target: t,
            ...(e?.metadata && {
              metadata: e.metadata
            }),
            ...(e?.unrepresentable && {
              unrepresentable: e.unrepresentable
            }),
            ...(e?.override && {
              override: e.override
            }),
            ...(e?.io && {
              io: e.io
            })
          });
        }
        process(e, t = {
          path: [],
          schemaPath: []
        }) {
          return GD(e, this.ctx, t);
        }
        emit(e, t) {
          t && (t.cycles && (this.ctx.cycles = t.cycles), t.reused && (this.ctx.reused = t.reused), t.external && (this.ctx.external = t.external)), JHt(this.ctx, e);
          const n = eWt(this.ctx, e),
            {
              "~standard": i,
              ...r
            } = n;
          return r;
        }
      };
    }
  }),
  E8v = {},
  I8v = W({
    "json-schema.js"() {
      I();
    }
  }),
  FFu = {};