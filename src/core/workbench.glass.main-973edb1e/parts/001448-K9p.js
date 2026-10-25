function K9p(t, e) {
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
function Y9p(t, e) {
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
          input: nSi(e, "input", t.processors),
          output: nSi(e, "output", t.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), o;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function tpe(t, e) {
  const n = e ?? {
    seen: new Set()
  };
  if (n.seen.has(t)) return !1;
  n.seen.add(t);
  const i = t._zod.def;
  if (i.type === "transform") return !0;
  if (i.type === "array") return tpe(i.element, n);
  if (i.type === "set") return tpe(i.valueType, n);
  if (i.type === "lazy") return tpe(i.getter(), n);
  if (i.type === "promise" || i.type === "optional" || i.type === "nonoptional" || i.type === "nullable" || i.type === "readonly" || i.type === "default" || i.type === "prefault") return tpe(i.innerType, n);
  if (i.type === "intersection") return tpe(i.left, n) || tpe(i.right, n);
  if (i.type === "record" || i.type === "map") return tpe(i.keyType, n) || tpe(i.valueType, n);
  if (i.type === "pipe") return tpe(i.in, n) || tpe(i.out, n);
  if (i.type === "object") {
    for (const r in i.shape) if (tpe(i.shape[r], n)) return !0;
    return !1;
  }
  if (i.type === "union") {
    for (const r of i.options) if (tpe(r, n)) return !0;
    return !1;
  }
  if (i.type === "tuple") {
    for (const r of i.items) if (tpe(r, n)) return !0;
    return !!(i.rest && tpe(i.rest, n));
  }
  return !1;
}
var X9p,
  nSi,
  uVr = L({
    "to-json-schema.js"() {
      E(), aVr(), X9p = (t, e = {}) => n => {
        const i = V9p({
          ...n,
          processors: e
        });
        return Yne(t, i), K9p(i, t), Y9p(i, t);
      }, nSi = (t, e, n = {}) => i => {
        const {
            libraryOptions: r,
            target: s
          } = i ?? {},
          o = V9p({
            ...(r ?? {}),
            target: s,
            io: e,
            processors: n
          });
        return Yne(t, o), K9p(o, t), Y9p(o, t);
      };
    }
  }),
  Q9p,
  Z9p,
  J9p,
  eBp,
  tBp,
  nBp,
  iBp,
  rBp,
  sBp,
  oBp,
  aBp,
  lBp,
  cBp,
  uBp,
  dBp,
  hBp,
  pBp,
  mBp,
  fBp,
  gBp,
  U5a,
  j5a = L({
    "json-schema-processors.js"() {
      E(), uVr(), ly(), Q9p = {
        guid: "uuid",
        url: "uri",
        datetime: "date-time",
        json_string: "json-string",
        regex: ""
      }, Z9p = (t, e, n, i) => {
        const r = n;
        r.type = "string";
        const {
          minimum: s,
          maximum: o,
          format: a,
          patterns: l,
          contentEncoding: c
        } = t._zod.bag;
        if (typeof s == "number" && (r.minLength = s), typeof o == "number" && (r.maxLength = o), a && (r.format = Q9p[a] ?? a, r.format === "" && delete r.format, a === "time" && delete r.format), c && (r.contentEncoding = c), l && l.size > 0) {
          const u = [...l];
          u.length === 1 ? r.pattern = u[0].source : u.length > 1 && (r.allOf = [...u.map(d => ({
            ...(e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0" ? {
              type: "string"
            } : {}),
            pattern: d.source
          }))]);
        }
      }, J9p = (t, e, n, i) => {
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
      }, eBp = (t, e, n, i) => {
        n.type = "boolean";
      }, tBp = (t, e, n, i) => {
        n.not = {};
      }, nBp = (t, e, n, i) => {}, iBp = (t, e, n, i) => {
        const r = t._zod.def,
          s = NFp(r.entries);
        s.every(o => typeof o == "number") && (n.type = "number"), s.every(o => typeof o == "string") && (n.type = "string"), n.enum = s;
      }, rBp = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Custom types cannot be represented in JSON Schema");
      }, sBp = (t, e, n, i) => {
        if (e.unrepresentable === "throw") throw new Error("Transforms cannot be represented in JSON Schema");
      }, oBp = (t, e, n, i) => {
        const r = n,
          s = t._zod.def,
          {
            minimum: o,
            maximum: a
          } = t._zod.bag;
        typeof o == "number" && (r.minItems = o), typeof a == "number" && (r.maxItems = a), r.type = "array", r.items = Yne(s.element, e, {
          ...i,
          path: [...i.path, "items"]
        });
      }, aBp = (t, e, n, i) => {
        const r = n,
          s = t._zod.def;
        r.type = "object", r.properties = {};
        const o = s.shape;
        for (const c in o) r.properties[c] = Yne(o[c], e, {
          ...i,
          path: [...i.path, "properties", c]
        });
        const a = new Set(Object.keys(o)),
          l = new Set([...a].filter(c => {
            const u = s.shape[c]._zod;
            return e.io === "input" ? u.optin === void 0 : u.optout === void 0;
          }));
        l.size > 0 && (r.required = Array.from(l)), s.catchall?._zod.def.type === "never" ? r.additionalProperties = !1 : s.catchall ? s.catchall && (r.additionalProperties = Yne(s.catchall, e, {
          ...i,
          path: [...i.path, "additionalProperties"]
        })) : e.io === "output" && (r.additionalProperties = !1);
      }, lBp = (t, e, n, i) => {
        const r = t._zod.def,
          s = r.inclusive === !1,
          o = r.options.map((a, l) => Yne(a, e, {
            ...i,
            path: [...i.path, s ? "oneOf" : "anyOf", l]
          }));
        s ? n.oneOf = o : n.anyOf = o;
      }, cBp = (t, e, n, i) => {
        const r = t._zod.def,
          s = Yne(r.left, e, {
            ...i,
            path: [...i.path, "allOf", 0]
          }),
          o = Yne(r.right, e, {
            ...i,
            path: [...i.path, "allOf", 1]
          }),
          a = c => "allOf" in c && Object.keys(c).length === 1,
          l = [...(a(s) ? s.allOf : [s]), ...(a(o) ? o.allOf : [o])];
        n.allOf = l;
      }, uBp = (t, e, n, i) => {
        const r = t._zod.def,
          s = Yne(r.innerType, e, i),
          o = e.seen.get(t);
        e.target === "openapi-3.0" ? (o.ref = r.innerType, n.nullable = !0) : n.anyOf = [s, {
          type: "null"
        }];
      }, dBp = (t, e, n, i) => {
        const r = t._zod.def;
        Yne(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType;
      }, hBp = (t, e, n, i) => {
        const r = t._zod.def;
        Yne(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType, n.default = JSON.parse(JSON.stringify(r.defaultValue));
      }, pBp = (t, e, n, i) => {
        const r = t._zod.def;
        Yne(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType, e.io === "input" && (n._prefault = JSON.parse(JSON.stringify(r.defaultValue)));
      }, mBp = (t, e, n, i) => {
        const r = t._zod.def;
        Yne(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType;
        let o;
        try {
          o = r.catchValue(void 0);
        } catch {
          throw new Error("Dynamic catch values are not supported in JSON Schema");
        }
        n.default = o;
      }, fBp = (t, e, n, i) => {
        const r = t._zod.def,
          s = e.io === "input" ? r.in._zod.def.type === "transform" ? r.out : r.in : r.out;
        Yne(s, e, i);
        const o = e.seen.get(t);
        o.ref = s;
      }, gBp = (t, e, n, i) => {
        const r = t._zod.def;
        Yne(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType, n.readOnly = !0;
      }, U5a = (t, e, n, i) => {
        const r = t._zod.def;
        Yne(r.innerType, e, i);
        const s = e.seen.get(t);
        s.ref = r.innerType;
      };
    }
  }),
  uJS = L({
    "json-schema-generator.js"() {
      E(), j5a(), uVr();
    }
  }),
  dJS = L({
    "json-schema.js"() {
      E();
    }
  }),
  iSi = L({
    "index.js"() {
      E(), Fwt(), I5a(), E5a(), oVr(), nVr(), O4p(), ly(), ly(), eSi(), mZS(), aVr(), N4p(), cVr(), uVr(), j5a(), uJS(), dJS();
    }
  }),
  hJS = L({
    "checks.js"() {
      E(), iSi(), cVr();
    }
  });
function pJS(t) {
  return jZS(vBp, t);
}
function mJS(t) {
  return $ZS(_Bp, t);
}
function fJS(t) {
  return HZS(bBp, t);
}
function gJS(t) {
  return WZS(yBp, t);
}
var vBp,
  _Bp,
  bBp,
  yBp,
  vJS = L({
    "iso.js"() {
      E(), iSi(), K5a(), Fwt(), oVr(), cVr(), vBp = Ad("ZodISODateTime", (t, e) => {
        s9p.init(t, e), RB.init(t, e);
      }), _Bp = Ad("ZodISODate", (t, e) => {
        o9p.init(t, e), RB.init(t, e);
      }), bBp = Ad("ZodISOTime", (t, e) => {
        a9p.init(t, e), RB.init(t, e);
      }), yBp = Ad("ZodISODuration", (t, e) => {
        l9p.init(t, e), RB.init(t, e);
      });
    }
  }),
  $5a,
  _JS,
  qwe,
  bJS = L({
    "errors.js"() {
      E(), iSi(), ly(), E5a(), Fwt(), $5a = (t, e) => {
        C5a.init(t, e), t.name = "ZodError", Object.defineProperties(t, {
          format: {
            value: n => fQS(t, n)
          },
          flatten: {
            value: n => mQS(t, n)
          },
          addIssue: {
            value: n => {
              t.issues.push(n), t.message = JSON.stringify(t.issues, g5a, 2);
            }
          },
          addIssues: {
            value: n => {
              t.issues.push(...n), t.message = JSON.stringify(t.issues, g5a, 2);
            }
          },
          isEmpty: {
            get() {
              return t.issues.length === 0;
            }
          }
        });
      }, _JS = Ad("ZodError", $5a), qwe = Ad("ZodError", $5a, {
        Parent: Error
      });
    }
  }),
  SBp,
  kBp,
  wBp,
  CBp,
  TBp,
  EBp,
  IBp,
  xBp,
  ABp,
  RBp,
  PBp,
  MBp,
  yJS = L({
    "parse.js"() {
      E(), iSi(), bJS(), I5a(), SBp = eVr(qwe), kBp = tVr(qwe), wBp = Z1i(qwe), CBp = J1i(qwe), TBp = WFp(qwe), EBp = GFp(qwe), IBp = qFp(qwe), xBp = zFp(qwe), ABp = VFp(qwe), RBp = KFp(qwe), PBp = YFp(qwe), MBp = XFp(qwe);
    }
  });
function H5a(t) {
  return _ZS(jBp, t);
}
function SJS(t) {
  return GZS(q5a, t);
}
function DBp(t) {
  return qZS(r7p, t);
}
function kJS(t) {
  return zZS(s7p, t);
}
function NBp() {
  return VZS(o7p);
}
function wJS(t) {
  return KZS(a7p, t);
}
function CJS(t, e) {
  return oJS(l7p, t, e);
}
function LBp(t, e) {
  const n = {
    type: "object",
    shape: t ?? {},
    ...U1(e)
  };
  return new c7p(n);
}
function TJS(t, e) {
  return new u7p({
    type: "union",
    options: t,
    ...U1(e)
  });
}
function EJS(t, e) {
  return new d7p({
    type: "intersection",
    left: t,
    right: e
  });
}
function OBp(t, e) {
  const n = Array.isArray(t) ? Object.fromEntries(t.map(i => [i, i])) : t;
  return new dVr({
    type: "enum",
    entries: n,
    ...U1(e)
  });
}
function IJS(t) {
  return new h7p({
    type: "transform",
    transform: t
  });
}
function FBp(t) {
  return new z5a({
    type: "optional",
    innerType: t
  });
}
function xJS(t) {
  return new p7p({
    type: "optional",
    innerType: t
  });
}
function BBp(t) {
  return new m7p({
    type: "nullable",
    innerType: t
  });
}
function AJS(t, e) {
  return new f7p({
    type: "default",
    innerType: t,
    get defaultValue() {
      return typeof e == "function" ? e() : OFp(e);
    }
  });
}
function RJS(t, e) {
  return new g7p({
    type: "prefault",
    innerType: t,
    get defaultValue() {
      return typeof e == "function" ? e() : OFp(e);
    }
  });
}
function PJS(t, e) {
  return new V5a({
    type: "nonoptional",
    innerType: t,
    ...U1(e)
  });
}
function MJS(t, e) {
  return new v7p({
    type: "catch",
    innerType: t,
    catchValue: typeof e == "function" ? e : () => e
  });
}
function UBp(t, e) {
  return new _7p({
    type: "pipe",
    in: t,
    out: e
  });
}
function DJS(t) {
  return new b7p({
    type: "readonly",
    innerType: t
  });
}
function NJS(t, e = {}) {
  return aJS(y7p, t, e);
}
function LJS(t) {
  return lJS(t);
}
var l$,
  W5a,
  jBp,
  RB,
  $Bp,
  G5a,
  rSi,
  HBp,
  WBp,
  GBp,
  qBp,
  zBp,
  VBp,
  KBp,
  YBp,
  XBp,
  QBp,
  ZBp,
  JBp,
  e7p,
  t7p,
  n7p,
  i7p,
  q5a,
  r7p,
  s7p,
  o7p,
  a7p,
  l7p,
  c7p,
  u7p,
  d7p,
  dVr,
  h7p,
  z5a,
  p7p,
  m7p,
  f7p,
  g7p,
  V5a,
  v7p,
  _7p,
  b7p,
  y7p,
  K5a = L({
    "schemas.js"() {
      E(), iSi(), j5a(), uVr(), hJS(), vJS(), yJS(), Fwt(), oVr(), ly(), cVr(), aVr(), eSi(), eSi(), nVr(), l$ = Ad("ZodType", (t, e) => (a$.init(t, e), Object.assign(t["~standard"], {
        jsonSchema: {
          input: nSi(t, "input"),
          output: nSi(t, "output")
        }
      }), t.toJSONSchema = X9p(t, {}), t.def = e, t.type = e.type, Object.defineProperty(t, "_def", {
        value: e
      }), t.check = (...n) => t.clone(Bwt(e, {
        checks: [...(e.checks ?? []), ...n.map(i => typeof i == "function" ? {
          _zod: {
            check: i,
            def: {
              check: "custom"
            },
            onattach: []
          }
        } : i)]
      }), {
        parent: !0
      }), t.with = t.check, t.clone = (n, i) => Uwt(t, n, i), t.brand = () => t, t.register = (n, i) => (n.add(t, i), t), t.parse = (n, i) => SBp(t, n, i, {
        callee: t.parse
      }), t.safeParse = (n, i) => wBp(t, n, i), t.parseAsync = async (n, i) => kBp(t, n, i, {
        callee: t.parseAsync
      }), t.safeParseAsync = async (n, i) => CBp(t, n, i), t.spa = t.safeParseAsync, t.encode = (n, i) => TBp(t, n, i), t.decode = (n, i) => EBp(t, n, i), t.encodeAsync = async (n, i) => IBp(t, n, i), t.decodeAsync = async (n, i) => xBp(t, n, i), t.safeEncode = (n, i) => ABp(t, n, i), t.safeDecode = (n, i) => RBp(t, n, i), t.safeEncodeAsync = async (n, i) => PBp(t, n, i), t.safeDecodeAsync = async (n, i) => MBp(t, n, i), t.refine = (n, i) => t.check(NJS(n, i)), t.superRefine = n => t.check(LJS(n)), t.overwrite = n => t.check(dTn(n)), t.optional = () => FBp(t), t.exactOptional = () => xJS(t), t.nullable = () => BBp(t), t.nullish = () => FBp(BBp(t)), t.nonoptional = n => PJS(t, n), t.array = () => CJS(t), t.or = n => TJS([t, n]), t.and = n => EJS(t, n), t.transform = n => UBp(t, IJS(n)), t.default = n => AJS(t, n), t.prefault = n => RJS(t, n), t.catch = n => MJS(t, n), t.pipe = n => UBp(t, n), t.readonly = () => DJS(t), t.describe = n => {
        const i = t.clone();
        return uTn.add(i, {
          description: n
        }), i;
      }, Object.defineProperty(t, "description", {
        get() {
          return uTn.get(t)?.description;
        },
        configurable: !0
      }), t.meta = (...n) => {
        if (n.length === 0) return uTn.get(t);
        const i = t.clone();
        return uTn.add(i, n[0]), i;
      }, t.isOptional = () => t.safeParse(void 0).success, t.isNullable = () => t.safeParse(null).success, t.apply = n => n(t), t)), W5a = Ad("_ZodString", (t, e) => {
        sVr.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (i, r, s) => Z9p(t, i, r, s);
        const n = t._zod.bag;
        t.format = n.format ?? null, t.minLength = n.minimum ?? null, t.maxLength = n.maximum ?? null, t.regex = (...i) => t.check(YZS(...i)), t.includes = (...i) => t.check(ZZS(...i)), t.startsWith = (...i) => t.check(JZS(...i)), t.endsWith = (...i) => t.check(eJS(...i)), t.min = (...i) => t.check(lVr(...i)), t.max = (...i) => t.check(q9p(...i)), t.length = (...i) => t.check(z9p(...i)), t.nonempty = (...i) => t.check(lVr(1, ...i)), t.lowercase = i => t.check(XZS(i)), t.uppercase = i => t.check(QZS(i)), t.trim = () => t.check(nJS()), t.normalize = (...i) => t.check(tJS(...i)), t.toLowerCase = () => t.check(iJS()), t.toUpperCase = () => t.check(rJS()), t.slugify = () => t.check(sJS());
      }), jBp = Ad("ZodString", (t, e) => {
        sVr.init(t, e), W5a.init(t, e), t.email = n => t.check(bZS($Bp, n)), t.url = n => t.check(CZS(HBp, n)), t.jwt = n => t.check(UZS(i7p, n)), t.emoji = n => t.check(TZS(WBp, n)), t.guid = n => t.check($9p(G5a, n)), t.uuid = n => t.check(yZS(rSi, n)), t.uuidv4 = n => t.check(SZS(rSi, n)), t.uuidv6 = n => t.check(kZS(rSi, n)), t.uuidv7 = n => t.check(wZS(rSi, n)), t.nanoid = n => t.check(EZS(GBp, n)), t.guid = n => t.check($9p(G5a, n)), t.cuid = n => t.check(IZS(qBp, n)), t.cuid2 = n => t.check(xZS(zBp, n)), t.ulid = n => t.check(AZS(VBp, n)), t.base64 = n => t.check(OZS(e7p, n)), t.base64url = n => t.check(FZS(t7p, n)), t.xid = n => t.check(RZS(KBp, n)), t.ksuid = n => t.check(PZS(YBp, n)), t.ipv4 = n => t.check(MZS(XBp, n)), t.ipv6 = n => t.check(DZS(QBp, n)), t.cidrv4 = n => t.check(NZS(ZBp, n)), t.cidrv6 = n => t.check(LZS(JBp, n)), t.e164 = n => t.check(BZS(n7p, n)), t.datetime = n => t.check(pJS(n)), t.date = n => t.check(mJS(n)), t.time = n => t.check(fJS(n)), t.duration = n => t.check(gJS(n));
      }), RB = Ad("ZodStringFormat", (t, e) => {
        M4.init(t, e), W5a.init(t, e);
      }), $Bp = Ad("ZodEmail", (t, e) => {
        X4p.init(t, e), RB.init(t, e);
      }), G5a = Ad("ZodGUID", (t, e) => {
        K4p.init(t, e), RB.init(t, e);
      }), rSi = Ad("ZodUUID", (t, e) => {
        Y4p.init(t, e), RB.init(t, e);
      }), HBp = Ad("ZodURL", (t, e) => {
        Q4p.init(t, e), RB.init(t, e);
      }), WBp = Ad("ZodEmoji", (t, e) => {
        Z4p.init(t, e), RB.init(t, e);
      }), GBp = Ad("ZodNanoID", (t, e) => {
        J4p.init(t, e), RB.init(t, e);
      }), qBp = Ad("ZodCUID", (t, e) => {
        e9p.init(t, e), RB.init(t, e);
      }), zBp = Ad("ZodCUID2", (t, e) => {
        t9p.init(t, e), RB.init(t, e);
      }), VBp = Ad("ZodULID", (t, e) => {
        n9p.init(t, e), RB.init(t, e);
      }), KBp = Ad("ZodXID", (t, e) => {
        i9p.init(t, e), RB.init(t, e);
      }), YBp = Ad("ZodKSUID", (t, e) => {
        r9p.init(t, e), RB.init(t, e);
      }), XBp = Ad("ZodIPv4", (t, e) => {
        c9p.init(t, e), RB.init(t, e);
      }), QBp = Ad("ZodIPv6", (t, e) => {
        u9p.init(t, e), RB.init(t, e);
      }), ZBp = Ad("ZodCIDRv4", (t, e) => {
        d9p.init(t, e), RB.init(t, e);
      }), JBp = Ad("ZodCIDRv6", (t, e) => {
        h9p.init(t, e), RB.init(t, e);
      }), e7p = Ad("ZodBase64", (t, e) => {
        p9p.init(t, e), RB.init(t, e);
      }), t7p = Ad("ZodBase64URL", (t, e) => {
        m9p.init(t, e), RB.init(t, e);
      }), n7p = Ad("ZodE164", (t, e) => {
        f9p.init(t, e), RB.init(t, e);
      }), i7p = Ad("ZodJWT", (t, e) => {
        g9p.init(t, e), RB.init(t, e);
      }), q5a = Ad("ZodNumber", (t, e) => {
        L5a.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (i, r, s) => J9p(t, i, r, s), t.gt = (i, r) => t.check(W9p(i, r)), t.gte = (i, r) => t.check(B5a(i, r)), t.min = (i, r) => t.check(B5a(i, r)), t.lt = (i, r) => t.check(H9p(i, r)), t.lte = (i, r) => t.check(F5a(i, r)), t.max = (i, r) => t.check(F5a(i, r)), t.int = i => t.check(DBp(i)), t.safe = i => t.check(DBp(i)), t.positive = i => t.check(W9p(0, i)), t.nonnegative = i => t.check(B5a(0, i)), t.negative = i => t.check(H9p(0, i)), t.nonpositive = i => t.check(F5a(0, i)), t.multipleOf = (i, r) => t.check(G9p(i, r)), t.step = (i, r) => t.check(G9p(i, r)), t.finite = () => t;
        const n = t._zod.bag;
        t.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, t.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, t.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? .5), t.isFinite = !0, t.format = n.format ?? null;
      }), r7p = Ad("ZodNumberFormat", (t, e) => {
        v9p.init(t, e), q5a.init(t, e);
      }), s7p = Ad("ZodBoolean", (t, e) => {
        _9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => eBp(t, n, i, r);
      }), o7p = Ad("ZodUnknown", (t, e) => {
        b9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => nBp(t, n, i, r);
      }), a7p = Ad("ZodNever", (t, e) => {
        y9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => tBp(t, n, i, r);
      }), l7p = Ad("ZodArray", (t, e) => {
        S9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => oBp(t, n, i, r), t.element = e.element, t.min = (n, i) => t.check(lVr(n, i)), t.nonempty = n => t.check(lVr(1, n)), t.max = (n, i) => t.check(q9p(n, i)), t.length = (n, i) => t.check(z9p(n, i)), t.unwrap = () => t.element;
      }), c7p = Ad("ZodObject", (t, e) => {
        w9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => aBp(t, n, i, r), sL(t, "shape", () => e.shape), t.keyof = () => OBp(Object.keys(t._zod.def.shape)), t.catchall = n => t.clone({
          ...t._zod.def,
          catchall: n
        }), t.passthrough = () => t.clone({
          ...t._zod.def,
          catchall: NBp()
        }), t.loose = () => t.clone({
          ...t._zod.def,
          catchall: NBp()
        }), t.strict = () => t.clone({
          ...t._zod.def,
          catchall: wJS()
        }), t.strip = () => t.clone({
          ...t._zod.def,
          catchall: void 0
        }), t.extend = n => cQS(t, n), t.safeExtend = n => uQS(t, n), t.merge = n => dQS(t, n), t.pick = n => aQS(t, n), t.omit = n => lQS(t, n), t.partial = (...n) => hQS(z5a, t, n[0]), t.required = (...n) => pQS(V5a, t, n[0]);
      }), u7p = Ad("ZodUnion", (t, e) => {
        C9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => lBp(t, n, i, r), t.options = e.options;
      }), d7p = Ad("ZodIntersection", (t, e) => {
        T9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => cBp(t, n, i, r);
      }), dVr = Ad("ZodEnum", (t, e) => {
        E9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (i, r, s) => iBp(t, i, r, s), t.enum = e.entries, t.options = Object.values(e.entries);
        const n = new Set(Object.keys(e.entries));
        t.extract = (i, r) => {
          const s = {};
          for (const o of i) if (n.has(o)) s[o] = e.entries[o];else throw new Error(`Key ${o} not found in enum`);
          return new dVr({
            ...e,
            checks: [],
            ...U1(r),
            entries: s
          });
        }, t.exclude = (i, r) => {
          const s = {
            ...e.entries
          };
          for (const o of i) if (n.has(o)) delete s[o];else throw new Error(`Key ${o} not found in enum`);
          return new dVr({
            ...e,
            checks: [],
            ...U1(r),
            entries: s
          });
        };
      }), h7p = Ad("ZodTransform", (t, e) => {
        I9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => sBp(t, n, i, r), t._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new f5a(t.constructor.name);
          n.addIssue = s => {
            if (typeof s == "string") n.issues.push(Q1i(s, n.value, e));else {
              const o = s;
              o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), o.input ?? (o.input = n.value), o.inst ?? (o.inst = t), n.issues.push(Q1i(o));
            }
          };
          const r = e.transform(n.value, n);
          return r instanceof Promise ? r.then(s => (n.value = s, n)) : (n.value = r, n);
        };
      }), z5a = Ad("ZodOptional", (t, e) => {
        O5a.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => U5a(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), p7p = Ad("ZodExactOptional", (t, e) => {
        x9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => U5a(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), m7p = Ad("ZodNullable", (t, e) => {
        A9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => uBp(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), f7p = Ad("ZodDefault", (t, e) => {
        R9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => hBp(t, n, i, r), t.unwrap = () => t._zod.def.innerType, t.removeDefault = t.unwrap;
      }), g7p = Ad("ZodPrefault", (t, e) => {
        P9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => pBp(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), V5a = Ad("ZodNonOptional", (t, e) => {
        M9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => dBp(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), v7p = Ad("ZodCatch", (t, e) => {
        D9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => mBp(t, n, i, r), t.unwrap = () => t._zod.def.innerType, t.removeCatch = t.unwrap;
      }), _7p = Ad("ZodPipe", (t, e) => {
        N9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => fBp(t, n, i, r), t.in = e.in, t.out = e.out;
      }), b7p = Ad("ZodReadonly", (t, e) => {
        L9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => gBp(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), y7p = Ad("ZodCustom", (t, e) => {
        O9p.init(t, e), l$.init(t, e), t._zod.processJSONSchema = (n, i, r) => rBp(t, n, i, r);
      });
    }
  });
function sSi(t) {
  return t.type === "branch";
}
function GGe(t) {
  return t.type === "leaf";
}
var oSi,
  Y5a,
  hTn = L({
    "tiling-system.types.js"() {
      "use strict";

      E(), okt(), K5a(), oSi = kWe("tiling-panel", () => LBp({
        panelId: H5a(),
        managerId: SJS()
      })), Y5a = {
        minPanelSize: 50,
        sashLayoutSize: 1,
        sashSize: 4,
        sashHoverSize: 12,
        edgeThreshold: .375
      };
    }
  });
function aSi(t, e, n, i = Y5a.edgeThreshold, r = new Set()) {
  if (n.width <= 0 || n.height <= 0) return r.has("center") ? Q5a.find(h => !r.has(h)) ?? "center" : "center";
  const s = t - n.left,
    o = e - n.top,
    a = n.width,
    l = n.height,
    c = {
      left: s / a,
      right: (a - s) / a,
      top: o / l,
      bottom: (l - o) / l
    };
  let u,
    d = 1 / 0;
  for (const h of Q5a) r.has(h) || c[h] < d && (u = h, d = c[h]);
  return u !== void 0 && d <= i ? u : r.has("center") ? u ?? "center" : "center";
}
function lSi(t, e, n, i) {
  const r = e - i;
  if (r <= 0) return .5;
  const s = n / r,
    o = 1 - s;
  return s >= o ? .5 : Math.max(s, Math.min(o, t));
}
function OJS(t, e, n) {
  const i = e - n;
  return i <= 0 ? 0 : t / i;
}
function X5a(t) {
  switch (t) {
    case "left":
      return {
        top: 0,
        left: 0,
        width: .5,
        height: 1
      };
    case "right":
      return {
        top: 0,
        left: .5,
        width: .5,
        height: 1
      };
    case "top":
      return {
        top: 0,
        left: 0,
        width: 1,
        height: .5
      };
    case "bottom":
      return {
        top: .5,
        left: 0,
        width: 1,
        height: .5
      };
    case "center":
      return {
        top: 0,
        left: 0,
        width: 1,
        height: 1
      };
  }
}
var Q5a,
  hVr = L({
    "tiling-system-helpers.js"() {
      "use strict";

      E(), hTn(), Q5a = ["bottom", "top", "left", "right"];
    }
  });
import { jsx as S7p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FJS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as BJS } from "./react-runtime/react/esm-index-production.js";
function UJS() {
  return {
    dropOverlay: Z5a.root,
    dropOverlayHighlight: Z5a.highlight
  };
}
function cSi(t) {
  const e = FJS(17),
    {
      zone: n
    } = t,
    [i, r] = BJS(null);
  n !== null && n !== i && r(n);
  const s = n ?? i;
  if (!s) return null;
  let o;
  e[0] !== s ? (o = X5a(s), e[0] = s, e[1] = o) : o = e[1];
  const a = o;
  let l, c;
  if (e[2] !== a.height || e[3] !== a.left || e[4] !== a.top || e[5] !== a.width || e[6] !== n) {
    const f = UJS();
    l = yn(f.dropOverlay), c = yr({
      rootClass: "ui-tiling-drop-overlay-highlight",
      stylexStyles: f.dropOverlayHighlight,
      style: {
        top: `${a.top * 100}%`,
        left: `${a.left * 100}%`,
        width: `${a.width * 100}%`,
        height: `${a.height * 100}%`,
        opacity: n === null ? 0 : 1
      }
    }), e[2] = a.height, e[3] = a.left, e[4] = a.top, e[5] = a.width, e[6] = n, e[7] = l, e[8] = c;
  } else l = e[7], c = e[8];
  const u = c,
    d = n ?? void 0;
  let h;
  e[9] !== u.className || e[10] !== u.style ? (h = S7p("div", {
    className: u.className,
    style: u.style
  }), e[9] = u.className, e[10] = u.style, e[11] = h) : h = e[11];
  let p;
  return e[12] !== l.className || e[13] !== l.style || e[14] !== d || e[15] !== h ? (p = S7p("div", {
    className: l.className,
    style: l.style,
    "data-zone": d,
    children: h
  }), e[12] = l.className, e[13] = l.style, e[14] = d, e[15] = h, e[16] = p) : p = e[16], p;
}
var Z5a,
  k7p = L({
    "tiling-system-drop-overlay.js"() {
      "use strict";

      E(), Za(), hVr(), Zu(), Z5a = {
        root: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-np7j22",
          kCIrl2: "ui-1s7ff4b",
          krVfgx: "ui-it89om",
          kbCHJM: "ui-121ilyj",
          kY2c9j: "ui-fo81ep",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        highlight: {
          kVAEAm: "ui-10l6tqk",
          kWkggS: "ui-l3n0ze",
          kaIpWk: "ui-1e1y6u3",
          kMeerF: "ui-1qgsegg",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-fbf6t9",
          kInvED: "ui-1g40iwv",
          k1ekBW: "ui-1llvakz",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        }
      };
    }
  });
function J5a(t) {
  return Math.max(E7p, Math.min(I7p, t));
}
function eFa(t) {
  const e = crypto.randomUUID();
  return `${t}-${e}`;
}
function pVr(t, e) {
  return t.id === e ? t : sSi(t) ? pVr(t.children[0], e) ?? pVr(t.children[1], e) : null;
}
function qGe(t, e) {
  const n = pVr(t, e);
  return n && GGe(n) ? n : null;
}
function uSi(t, e) {
  return GGe(t) ? null : t.children[0].id === e || t.children[1].id === e ? t : uSi(t.children[0], e) ?? uSi(t.children[1], e);
}
function dSi(t) {
  return GGe(t) ? [t] : [...dSi(t.children[0]), ...dSi(t.children[1])];
}
function tFa(t) {
  return GGe(t) ? [t.id] : [t.id, ...tFa(t.children[0]), ...tFa(t.children[1])];
}
function zGe(t, e) {
  return GGe(t) ? !(e?.has(t.id) ?? !1) : zGe(t.children[0], e) || zGe(t.children[1], e);
}
function VGe(t, e, n) {
  if (t.id === e) return n;
  if (GGe(t)) return null;
  const i = VGe(t.children[0], e, n);
  if (i !== null) return {
    ...t,
    children: [i, t.children[1]]
  };
  const r = VGe(t.children[1], e, n);
  return r !== null ? {
    ...t,
    children: [t.children[0], r]
  } : null;
}
function w7p(t, e, n, i, r, s = .5) {
  const o = qGe(t, e);
  if (!o) return null;
  const a = J5a(s),
    l = eFa("panel"),
    c = {
      type: "leaf",
      id: l,
      data: r
    },
    u = i === "before" ? c : o,
    d = i === "before" ? o : c,
    h = {
      type: "branch",
      id: eFa("branch"),
      direction: n,
      ratio: a,
      children: [u, d]
    },
    p = VGe(t, e, h);
  return p ? [p, l] : null;
}
function jJS(t, e, n, i, r) {
  const s = new Map();
  hSi(t, 1, s);
  const o = w7p(t, e, n, i, r);
  if (!o) return null;
  const [a, l] = o,
    c = s.size,
    u = c / (c + 1),
    d = new Map();
  for (const [h, p] of s) d.set(h, p * u);
  return d.set(l, 1 / (c + 1)), [pSi(a, d).node, l];
}
function hSi(t, e, n) {
  if (GGe(t)) {
    n.set(t.id, e);
    return;
  }
  hSi(t.children[0], e * t.ratio, n), hSi(t.children[1], e * (1 - t.ratio), n);
}