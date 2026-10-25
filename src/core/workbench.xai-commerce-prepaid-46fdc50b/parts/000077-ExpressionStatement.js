(function (e) {
  e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
})(RH || (RH = {}));
var AH;
(function (e) {
  e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
})(AH || (AH = {}));
var PH;
(function (e) {
  e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
})(PH || (PH = {}));
var NH;
(function (e) {
  e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
})(NH || (NH = {}));
var MH;
(function (e) {
  e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
})(MH || (MH = {}));
var _H;
(function (e) {
  e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
})(_H || (_H = {}));
var OH;
(function (e) {
  e[e.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", e[e.EXPORT_ALL = 1] = "EXPORT_ALL", e[e.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", e[e.LOCAL_ALL = 3] = "LOCAL_ALL", e[e.STRICT = 4] = "STRICT";
})(OH || (OH = {}));
var DH;
(function (e) {
  e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
})(DH || (DH = {}));
var LH;
(function (e) {
  e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
})(LH || (LH = {}));
var FH;
(function (e) {
  e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
})(FH || (FH = {}));
var VH;
(function (e) {
  e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
})(VH || (VH = {}));
var BH;
(function (e) {
  e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
})(BH || (BH = {}));
var UH;
(function (e) {
  e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
})(UH || (UH = {}));
var jH;
(function (e) {
  e[e.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", e[e.STYLE2024 = 1] = "STYLE2024", e[e.STYLE_LEGACY = 2] = "STYLE_LEGACY";
})(jH || (jH = {}));
var HH;
(function (e) {
  e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
})(HH || (HH = {}));
var zH;
(function (e) {
  e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_UNSTABLE = 9999] = "EDITION_UNSTABLE", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX";
})(zH || (zH = {}));
var GH;
(function (e) {
  e[e.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", e[e.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", e[e.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
})(GH || (GH = {}));
function cE(e) {
  return Object.assign(Object.assign({
    readUnknownFields: !0,
    recursionLimit: 100
  }, e), {
    depth: 0
  });
}
a(cE, "makeReadContext");
function Zs(e, t, r) {
  const o = Ir(e);
  return Yh(e).read(o, new BC(t), cE(r), t.byteLength), o;
}
a(Zs, "fromBinary");
var KH = new WeakMap();
function Yh(e) {
  let t = KH.get(e);
  return t === void 0 && (t = WH(e)), t;
}
a(Yh, "compiledReader");
function WH(e) {
  const t = String(e),
    r = new Map(),
    o = {
      read: $H(t, r),
      readGroup: YH(t, r)
    };
  KH.set(e, o);
  for (const n of e.fields) r.set(n.number, sE(n));
  return o;
}
a(WH, "compileMessage");
function $H(e, t) {
  return (r, o, n, i) => {
    var c;
    if (++n.depth > n.recursionLimit) throw new Error(`cannot decode ${e} from binary: maximum recursion depth of ${n.recursionLimit} reached`);
    const s = o.pos + i,
      m = (c = r.$unknown) !== null && c !== void 0 ? c : [];
    for (; o.pos < s;) {
      const [l, u] = o.tag(),
        d = t.get(l);
      if (d === void 0) {
        const p = o.skip(u, l, n.recursionLimit - n.depth);
        n.readUnknownFields && m.push({
          no: l,
          wireType: u,
          data: p
        });
        continue;
      }
      d(r, o, n, u);
    }
    m.length > 0 && (r.$unknown = m), n.depth--;
  };
}
a($H, "compileMessageReader");
function YH(e, t) {
  return (r, o, n, i) => {
    var c;
    if (++n.depth > n.recursionLimit) throw new Error(`cannot decode ${e} from binary: maximum recursion depth of ${n.recursionLimit} reached`);
    let s, m;
    const l = (c = r.$unknown) !== null && c !== void 0 ? c : [];
    for (; o.pos < o.len && ([s, m] = o.tag(), m != ar.EndGroup);) {
      const u = t.get(s);
      if (u === void 0) {
        const d = o.skip(m, s, n.recursionLimit - n.depth);
        n.readUnknownFields && l.push({
          no: s,
          wireType: m,
          data: d
        });
        continue;
      }
      u(r, o, n, m);
    }
    if (m != ar.EndGroup || s !== i) throw new Error("invalid end group tag");
    l.length > 0 && (r.$unknown = l), n.depth--;
  };
}
a(YH, "compileGroupReader");
function XH(e, t, r, o, n) {
  sE(r)(e[_o], t, n, o);
}
a(XH, "readField");
function sE(e) {
  switch (e.fieldKind) {
    case "scalar":
      return qH(e);
    case "enum":
      return ZH(e);
    case "message":
      return QH(e);
    case "list":
      return JH(e);
    case "map":
      return ez(e);
  }
}
a(sE, "compileFieldReader");
function qH(e) {
  const t = hu(e.scalar, e.utf8Validation, e.longAsString),
    r = e.localName;
  if (e.oneof) {
    const o = e.oneof.localName;
    return (n, i) => {
      n[o] = {
        case: r,
        value: t(i)
      };
    };
  }
  return (o, n) => {
    o[r] = t(n);
  };
}
a(qH, "compileScalarFieldReader");
function ZH(e) {
  var t;
  const r = e.localName,
    o = (t = e.oneof) === null || t === void 0 ? void 0 : t.localName;
  if (e.enum.open) return o !== void 0 ? (c, s) => {
    c[o] = {
      case: r,
      value: s.int32()
    };
  } : (c, s) => {
    c[r] = s.int32();
  };
  const n = e.enum.values,
    i = e.number;
  return (c, s, m, l) => {
    var u;
    const d = s.int32();
    if (n.some(p => p.number === d)) o !== void 0 ? c[o] = {
      case: r,
      value: d
    } : c[r] = d;else if (m.readUnknownFields) {
      const p = [];
      mj(d, p);
      const h = (u = c.$unknown) !== null && u !== void 0 ? u : [];
      h.push({
        no: i,
        wireType: l,
        data: new Uint8Array(p)
      }), c.$unknown = h;
    }
  };
}
a(ZH, "compileEnumFieldReader");
function QH(e) {
  const t = e.localName,
    {
      toMessage: r,
      toLocal: o
    } = In(e),
    n = mE(e);
  if (e.oneof) {
    const i = e.oneof.localName;
    return (c, s, m) => {
      const l = c[i],
        u = r(l.case === t ? l.value : void 0);
      n(u, s, m), c[i] = {
        case: t,
        value: o(u)
      };
    };
  }
  return (i, c, s) => {
    const m = r(i[t]);
    n(m, c, s), i[t] = o(m);
  };
}
a(QH, "compileMessageFieldReader");
function mE(e) {
  const t = Yh(e.message);
  if (e.delimitedEncoding) {
    const r = e.number;
    return (o, n, i) => t.readGroup(o, n, i, r);
  }
  return (r, o, n) => t.read(r, o, n, o.uint32());
}
a(mE, "compileChildReader");
function JH(e) {
  const t = e.localName;
  if (e.listKind == "message") {
    const {
        toMessage: c,
        toLocal: s
      } = In(e),
      m = mE(e);
    return (l, u, d) => {
      const p = c(void 0);
      m(p, u, d), l[t].push(s(p));
    };
  }
  const r = e.listKind == "enum" ? D.INT32 : e.scalar,
    o = e.listKind == "scalar" ? e.longAsString : !1,
    n = hu(r, e.utf8Validation, o),
    i = r != D.STRING && r != D.BYTES;
  return (c, s, m, l) => {
    const u = c[t];
    if (l == ar.LengthDelimited && i) {
      const d = s.uint32() + s.pos;
      for (; s.pos < d;) u.push(n(s));
    } else u.push(n(s));
  };
}
a(JH, "compileListFieldReader");
function ez(e) {
  const t = e.localName,
    r = hu(e.mapKey, e.utf8Validation, !1),
    o = ia(e.mapKey, !1);
  let n, i;
  switch (e.mapKind) {
    case "scalar":
      {
        const c = e.scalar,
          s = hu(c, e.utf8Validation, !1);
        if (n = a(m => s(m), "readValue"), c == D.BYTES) i = a(() => new Uint8Array(0), "valueDefault");else {
          const m = ia(c, !1);
          i = a(() => m, "valueDefault");
        }
        break;
      }
    case "enum":
      {
        const c = e.enum.values[0].number;
        n = a(s => s.int32(), "readValue"), i = a(() => c, "valueDefault");
        break;
      }
    case "message":
      {
        const {
            toMessage: c,
            toLocal: s
          } = In(e),
          m = Yh(e.message).read;
        n = a((l, u) => {
          const d = c(void 0);
          return m(d, l, u, l.uint32()), s(d);
        }, "readValue"), i = a(() => s(c(void 0)), "valueDefault");
        break;
      }
  }
  return (c, s, m) => {
    const l = c[t];
    let u, d;
    const p = s.uint32(),
      h = s.pos + p;
    for (; s.pos < h;) {
      const [f] = s.tag();
      switch (f) {
        case 1:
          u = r(s);
          break;
        case 2:
          d = n(s, m);
          break;
      }
    }
    u === void 0 && (u = o), d === void 0 && (d = i()), l[u] = d;
  };
}
a(ez, "compileMapFieldReader");
function hu(e, t, r) {
  switch (e) {
    case D.STRING:
      return o => o.string(t);
    case D.BOOL:
      return o => o.bool();
    case D.DOUBLE:
      return o => o.double();
    case D.FLOAT:
      return o => o.float();
    case D.INT32:
      return o => o.int32();
    case D.INT64:
      return r ? o => String(o.int64()) : o => o.int64();
    case D.UINT64:
      return r ? o => String(o.uint64()) : o => o.uint64();
    case D.FIXED64:
      return r ? o => String(o.fixed64()) : o => o.fixed64();
    case D.BYTES:
      return o => o.bytes();
    case D.FIXED32:
      return o => o.fixed32();
    case D.SFIXED32:
      return o => o.sfixed32();
    case D.SFIXED64:
      return r ? o => String(o.sfixed64()) : o => o.sfixed64();
    case D.SINT64:
      return r ? o => String(o.sint64()) : o => o.sint64();
    case D.UINT32:
      return o => o.uint32();
    case D.SINT32:
      return o => o.sint32();
  }
}
a(hu, "compileScalarReader");
function xi(e, t) {
  var r;
  const o = Zs(Ene, Bh(e));
  return o.messageType.forEach(jh), o.dependency = (r = t?.map(i => i.proto.name)) !== null && r !== void 0 ? r : [], QC(o, i => t?.find(c => c.proto.name === i)).getFile(o.name);
}
a(xi, "fileDesc");
var kne = xi("Ch9nb29nbGUvcHJvdG9idWYvdGltZXN0YW1wLnByb3RvEg9nb29nbGUucHJvdG9idWYiKwoJVGltZXN0YW1wEg8KB3NlY29uZHMYASABKAMSDQoFbmFub3MYAiABKAVChQEKE2NvbS5nb29nbGUucHJvdG9idWZCDlRpbWVzdGFtcFByb3RvUAFaMmdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3RpbWVzdGFtcHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM");
function tz(e) {
  return Number(e.seconds) * 1e3 + Math.round(e.nanos / 1e6);
}
a(tz, "timestampMs");
var rz = xi("Chlnb29nbGUvcHJvdG9idWYvYW55LnByb3RvEg9nb29nbGUucHJvdG9idWYiJgoDQW55EhAKCHR5cGVfdXJsGAEgASgJEg0KBXZhbHVlGAIgASgMQnYKE2NvbS5nb29nbGUucHJvdG9idWZCCEFueVByb3RvUAFaLGdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL2FueXBiogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"),
  Ine = sa(rz, 0),
  Tne = 2,
  Rne = 3,
  oz = {
    writeUnknownFields: !0
  };
function nz(e) {
  return e ? Object.assign(Object.assign({}, oz), e) : oz;
}
a(nz, "makeWriteOptions");
function lE(e, t, r) {
  const o = new Fj();
  return Xh(e)(o, nz(r), t), o.finish();
}
a(lE, "toBinary");
var az = new WeakMap();
function Xh(e) {
  let t = az.get(e);
  return t === void 0 && (t = iz(e)), t;
}
a(Xh, "compiledWriter");
function iz(e) {
  const t = e.typeName,
    r = e.fields.concat().sort((c, s) => c.number - s.number),
    o = r[0],
    n = [],
    i = a((c, s, m) => {
      if (m.$typeName !== t && o !== void 0) throw new Ut(o, `cannot use ${o} with message ${m.$typeName}`, "ForeignFieldError");
      for (let u = 0; u < n.length; u++) n[u](c, s, m);
      const l = m.$unknown;
      if (l !== void 0 && s.writeUnknownFields) for (let u = 0; u < l.length; u++) {
        const {
          no: d,
          wireType: p,
          data: h
        } = l[u];
        c.tag(d, p).raw(h);
      }
    }, "compiled");
  az.set(e, i);
  for (const c of r) n.push(uE(c));
  return i;
}
a(iz, "compileMessage");
function uE(e) {
  switch (e.fieldKind) {
    case "message":
    case "scalar":
    case "enum":
      return cz(e);
    case "list":
      return mz(e);
    case "map":
      return lz(e);
  }
}
a(uE, "compileField");
function cz(e) {
  const t = sz(e),
    r = e.localName;
  if (e.oneof) {
    const o = e.oneof.localName;
    return (n, i, c) => {
      const s = c[o];
      s.case === r && t(n, i, s.value);
    };
  }
  if (e.presence != Tne) {
    const o = e.presence == Rne ? `cannot encode ${e} to binary: required field not set` : void 0;
    return (n, i, c) => {
      const s = c[r];
      if (s !== void 0 && Object.prototype.hasOwnProperty.call(c, r)) t(n, i, s);else if (o !== void 0) throw new Error(o);
    };
  }
  if (e.fieldKind == "enum") {
    const o = e.enum.values[0].number;
    return (n, i, c) => {
      const s = c[r];
      s !== o && t(n, i, s);
    };
  }
  switch (e.scalar) {
    case D.BOOL:
      return (o, n, i) => {
        const c = i[r];
        c !== !1 && t(o, n, c);
      };
    case D.STRING:
      return (o, n, i) => {
        const c = i[r];
        c !== "" && t(o, n, c);
      };
    case D.BYTES:
      return (o, n, i) => {
        const c = i[r];
        (!(c instanceof Uint8Array) || c.byteLength > 0) && t(o, n, c);
      };
    case D.DOUBLE:
    case D.FLOAT:
      return (o, n, i) => {
        const c = i[r];
        Object.is(c, 0) || t(o, n, c);
      };
    default:
      return (o, n, i) => {
        const c = i[r];
        c != 0 && t(o, n, c);
      };
  }
}
a(cz, "compileSingularField");
function sz(e) {
  switch (e.fieldKind) {
    case "message":
      {
        const {
            toMessage: t
          } = In(e),
          r = dE(e);
        return (o, n, i) => {
          r(o, n, t(i));
        };
      }
    case "scalar":
    case "enum":
      {
        const t = e.fieldKind == "enum" ? D.INT32 : e.scalar,
          r = e.number,
          o = gu(t),
          n = xu(t, e.parent.typeName, e.name);
        return (i, c, s) => {
          i.tag(r, o), n(i, s);
        };
      }
  }
}
a(sz, "compileSingularValue");
function mz(e) {
  const t = e.localName,
    r = e.number;
  switch (e.listKind) {
    case "message":
      {
        const {
            toMessage: o
          } = In(e),
          n = dE(e);
        return (i, c, s) => {
          const m = s[t];
          for (let l = 0; l < m.length; l++) n(i, c, o(m[l]));
        };
      }
    case "scalar":
    case "enum":
      {
        const o = e.listKind == "enum" ? D.INT32 : e.scalar,
          n = xu(o, e.parent.typeName, e.name);
        if (e.packed) return (c, s, m) => {
          const l = m[t];
          if (l.length != 0) {
            c.tag(r, ar.LengthDelimited).fork();
            for (let u = 0; u < l.length; u++) n(c, l[u]);
            c.join();
          }
        };
        const i = gu(o);
        return (c, s, m) => {
          const l = m[t];
          for (let u = 0; u < l.length; u++) c.tag(r, i), n(c, l[u]);
        };
      }
  }
}
a(mz, "compileListField");
function lz(e) {
  const t = e.localName,
    r = e.number,
    o = uz(e);
  if (e.mapKind == "message") {
    const {
        toMessage: s
      } = In(e),
      m = Xh(e.message);
    return (l, u, d) => {
      const p = d[t],
        h = Object.keys(p);
      for (let f = 0; f < h.length; f++) {
        const g = h[f];
        l.tag(r, ar.LengthDelimited).fork(), o(l, g), l.tag(2, ar.LengthDelimited).fork(), m(l, u, s(p[g])), l.join(), l.join();
      }
    };
  }
  const n = e.mapKind == "enum" ? D.INT32 : e.scalar,
    i = gu(n),
    c = xu(n, e.parent.typeName, e.name);
  return (s, m, l) => {
    const u = l[t],
      d = Object.keys(u);
    for (let p = 0; p < d.length; p++) {
      const h = d[p];
      s.tag(r, ar.LengthDelimited).fork(), o(s, h), s.tag(2, i), c(s, u[h]), s.join();
    }
  };
}
a(lz, "compileMapField");
function uz(e) {
  const t = gu(e.mapKey),
    r = xu(e.mapKey, e.parent.typeName, e.name),
    o = dz(e.mapKey);
  return (n, i) => {
    n.tag(1, t), r(n, o(i));
  };
}
a(uz, "compileMapKey");
function dz(e) {
  switch (e) {
    case D.STRING:
      return t => t;
    case D.BOOL:
      return t => t === "true" ? !0 : t === "false" ? !1 : t;
    case D.UINT64:
    case D.FIXED64:
      return t => {
        try {
          return Bt.uParse(t);
        } catch {
          return t;
        }
      };
    case D.INT64:
    case D.SFIXED64:
    case D.SINT64:
      return t => {
        try {
          return Bt.parse(t);
        } catch {
          return t;
        }
      };
    default:
      return t => {
        const r = Number.parseInt(t);
        return Number.isFinite(r) ? r : t;
      };
  }
}
a(dz, "compileMapKeyConverter");
function xu(e, t, r) {
  const o = pz(e);
  return (n, i) => {
    try {
      o(n, i);
    } catch (c) {
      throw c instanceof Error ? new Error(`cannot encode field ${t}.${r} to binary: ${c.message}`) : c;
    }
  };
}
a(xu, "compileScalarValue");
function pz(e) {
  switch (e) {
    case D.STRING:
      return (t, r) => t.string(r);
    case D.BOOL:
      return (t, r) => t.bool(r);
    case D.DOUBLE:
      return (t, r) => t.double(r);
    case D.FLOAT:
      return (t, r) => t.float(r);
    case D.INT32:
      return (t, r) => t.int32(r);
    case D.INT64:
      return (t, r) => t.int64(r);
    case D.UINT64:
      return (t, r) => t.uint64(r);
    case D.FIXED64:
      return (t, r) => t.fixed64(r);
    case D.BYTES:
      return (t, r) => t.bytes(r);
    case D.FIXED32:
      return (t, r) => t.fixed32(r);
    case D.SFIXED32:
      return (t, r) => t.sfixed32(r);
    case D.SFIXED64:
      return (t, r) => t.sfixed64(r);
    case D.SINT64:
      return (t, r) => t.sint64(r);
    case D.UINT32:
      return (t, r) => t.uint32(r);
    case D.SINT32:
      return (t, r) => t.sint32(r);
  }
}
a(pz, "compileScalarWrite");
function fz(e, t, r, o) {
  uE(o)(e, t, r[_o]);
}
a(fz, "writeField");
function dE(e) {
  const t = e.number,
    r = Xh(e.message);
  return e.delimitedEncoding ? (o, n, i) => {
    o.tag(t, ar.StartGroup), r(o, n, i), o.tag(t, ar.EndGroup);
  } : (o, n, i) => {
    o.tag(t, ar.LengthDelimited).fork(), r(o, n, i), o.join();
  };
}
a(dE, "compileChildWriter");
function gu(e) {
  switch (e) {
    case D.BYTES:
    case D.STRING:
      return ar.LengthDelimited;
    case D.DOUBLE:
    case D.FIXED64:
    case D.SFIXED64:
      return ar.Bit64;
    case D.FIXED32:
    case D.SFIXED32:
    case D.FLOAT:
      return ar.Bit32;
    default:
      return ar.Varint;
  }
}
a(gu, "writeTypeOfScalar");
function hz(e, t, r) {
  let o = !1;
  return r || (r = Ir(Ine), o = !0), r.value = lE(e, t), r.typeUrl = vz(t.$typeName), o ? r : void 0;
}
a(hz, "anyPack");
function xz(e, t) {
  if (e.typeUrl === "") return !1;
  const r = typeof t == "string" ? t : t.typeName,
    o = pE(e.typeUrl);
  return r === o;
}
a(xz, "anyIs");
function gz(e, t) {
  if (e.typeUrl === "") return;
  const r = t.kind == "message" ? t : t.getMessage(pE(e.typeUrl));
  if (!(!r || !xz(e, r))) return Zs(r, e.value);
}
a(gz, "anyUnpack");
function vz(e) {
  return `type.googleapis.com/${e}`;
}
a(vz, "typeNameToUrl");
function pE(e) {
  const t = e.lastIndexOf("/"),
    r = t >= 0 ? e.substring(t + 1) : e;
  if (!r.length) throw new Error(`invalid type url: ${e}`);
  return r;
}
a(pE, "typeUrlToName");
var Ane = xi("Chtnb29nbGUvcHJvdG9idWYvZW1wdHkucHJvdG8SD2dvb2dsZS5wcm90b2J1ZiIHCgVFbXB0eUJ9ChNjb20uZ29vZ2xlLnByb3RvYnVmQgpFbXB0eVByb3RvUAFaLmdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL2VtcHR5cGL4AQGiAgNHUEKqAh5Hb29nbGUuUHJvdG9idWYuV2VsbEtub3duVHlwZXNiBnByb3RvMw"),
  fE = xi("Chxnb29nbGUvcHJvdG9idWYvc3RydWN0LnByb3RvEg9nb29nbGUucHJvdG9idWYihAEKBlN0cnVjdBIzCgZmaWVsZHMYASADKAsyIy5nb29nbGUucHJvdG9idWYuU3RydWN0LkZpZWxkc0VudHJ5GkUKC0ZpZWxkc0VudHJ5EgsKA2tleRgBIAEoCRIlCgV2YWx1ZRgCIAEoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZToCOAEi6gEKBVZhbHVlEjAKCm51bGxfdmFsdWUYASABKA4yGi5nb29nbGUucHJvdG9idWYuTnVsbFZhbHVlSAASFgoMbnVtYmVyX3ZhbHVlGAIgASgBSAASFgoMc3RyaW5nX3ZhbHVlGAMgASgJSAASFAoKYm9vbF92YWx1ZRgEIAEoCEgAEi8KDHN0cnVjdF92YWx1ZRgFIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RIABIwCgpsaXN0X3ZhbHVlGAYgASgLMhouZ29vZ2xlLnByb3RvYnVmLkxpc3RWYWx1ZUgAQgYKBGtpbmQiMwoJTGlzdFZhbHVlEiYKBnZhbHVlcxgBIAMoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZSobCglOdWxsVmFsdWUSDgoKTlVMTF9WQUxVRRAAQn8KE2NvbS5nb29nbGUucHJvdG9idWZCC1N0cnVjdFByb3RvUAFaL2dvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3N0cnVjdHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"),
  Pne = sa(fE, 0),
  bz = sa(fE, 1),
  Nne = sa(fE, 2),
  hE;
(function (e) {
  e[e.NULL_VALUE = 0] = "NULL_VALUE";
})(hE || (hE = {}));
function wz(e, t, r) {
  xE(t, e);
  const o = Sz(e.$unknown, t),
    [n, i, c] = vu(t),
    s = cE(r);
  for (const m of o) XH(n, new BC(m.data), i, m.wireType, s);
  return c();
}
a(wz, "getExtension");
function yz(e, t, r) {
  var o;
  xE(t, e);
  const n = ((o = e.$unknown) !== null && o !== void 0 ? o : []).filter(l => l.no !== t.number),
    [i, c] = vu(t, r),
    s = new Fj();
  fz(s, {
    writeUnknownFields: !0
  }, i, c);
  const m = new BC(s.finish());
  for (; m.pos < m.len;) {
    const [l, u] = m.tag(),
      d = m.skip(u, l);
    n.push({
      no: l,
      wireType: u,
      data: d
    });
  }
  e.$unknown = n;
}
a(yz, "setExtension");
function Sz(e, t) {
  if (e === void 0) return [];
  if (t.fieldKind === "enum" || t.fieldKind === "scalar") {
    for (let r = e.length - 1; r >= 0; --r) if (e[r].no == t.number) return [e[r]];
    return [];
  }
  return e.filter(r => r.no === t.number);
}
a(Sz, "filterUnknownFields");
function vu(e, t) {
  const r = e.typeName,
    o = Object.assign(Object.assign({}, e), {
      kind: "field",
      parent: e.extendee,
      localName: r
    }),
    n = Object.assign(Object.assign({}, e.extendee), {
      fields: [o],
      members: [o],
      oneofs: []
    }),
    i = Ir(n, t !== void 0 ? {
      [r]: t
    } : void 0);
  return [Gj(n, i), o, () => {
    const c = i[r];
    if (c === void 0) {
      const s = e.message;
      return fi(s) ? ia(s.fields[0].scalar, s.fields[0].longAsString) : Ir(s);
    }
    return c;
  }];
}
a(vu, "createExtensionContainer");
function xE(e, t) {
  if (e.extendee.typeName != t.$typeName) throw new Error(`extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
a(xE, "assertExtendee");
var Cz = Date.parse("0001-01-01T00:00:00Z"),
  Ez = Date.parse("9999-12-31T23:59:59Z"),
  kz = -315576e6,
  Iz = 315576e6,
  Mne = 3,
  _ne = 2,
  Tz = {
    alwaysEmitImplicit: !1,
    enumAsInteger: !1,
    useProtoFieldName: !1
  };
function Rz(e) {
  return e ? Object.assign(Object.assign({}, Tz), e) : Tz;
}
a(Rz, "makeWriteOptions");
function Az(e, t, r) {
  return bu(e)(Rz(r), t);
}
a(Az, "toJson");
function Pz(e, t, r) {
  var o;
  const n = Az(e, t, r);
  return JSON.stringify(n, null, (o = r?.prettySpaces) !== null && o !== void 0 ? o : 0);
}
a(Pz, "toJsonString");
var gE = new WeakMap();
function bu(e) {
  let t = gE.get(e);
  return t === void 0 && (t = Nz(e)), t;
}
a(bu, "compiledWriter");
function Nz(e) {
  const t = e.typeName,
    r = Mz(e);
  if (r !== void 0) {
    const s = e.fields[0],
      m = a((l, u) => {
        if (u.$typeName !== t && s !== void 0) throw new Ut(s, `cannot use ${s} with message ${u.$typeName}`, "ForeignFieldError");
        return r(l, u);
      }, "compiledWriter");
    return gE.set(e, m), m;
  }
  const o = e.fields.concat().sort((s, m) => s.number - m.number),
    n = o[0],
    i = [],
    c = a((s, m) => {
      if (m.$typeName !== t && n !== void 0) throw new Ut(n, `cannot use ${n} with message ${m.$typeName}`, "ForeignFieldError");
      const l = {};
      for (let u = 0; u < i.length; u++) i[u](s, m, l);
      return s.registry && Vz(l, s, s.registry, m, e), l;
    }, "compiledWriter");
  gE.set(e, c);
  for (const s of o) i.push(_z(s));
  return c;
}
a(Nz, "compileMessage");
function Mz(e) {
  if (e.typeName.startsWith("google.protobuf.")) switch (e.typeName) {
    case "google.protobuf.Any":
      return (t, r) => Bz(r, t);
    case "google.protobuf.Timestamp":
      return (t, r) => Hz(r);
    case "google.protobuf.Duration":
      return (t, r) => Uz(r);
    case "google.protobuf.FieldMask":
      return (t, r) => jz(r);
    case "google.protobuf.Struct":
      return (t, r) => SE(r);
    case "google.protobuf.Value":
      return (t, r) => Qh(r);
    case "google.protobuf.ListValue":
      return (t, r) => CE(r);
    default:
      if (fi(e)) {
        const t = e.fields[0],
          r = t.localName,
          o = ia(t.scalar, !1),
          n = wu(t);
        return (i, c) => {
          const s = c[r];
          return n(i, s === void 0 ? o : s);
        };
      }
      return;
  }
}
a(Mz, "compileWkt");
function _z(e) {
  switch (e.fieldKind) {
    case "scalar":
    case "enum":
    case "message":
      return Oz(e);
    case "list":
    case "map":
      {
        const t = e.fieldKind == "list" ? bE(e) : wE(e),
          r = e.name,
          o = e.jsonName,
          n = e.localName;
        return (i, c, s) => {
          const m = t(i, c[n]);
          m !== void 0 && (s[i.useProtoFieldName ? r : o] = m);
        };
      }
  }
}
a(_z, "compileField");
function Oz(e) {
  const t = vE(e),
    r = e.name,
    o = e.jsonName,
    n = e.localName;
  if (e.oneof) {
    const i = e.oneof.localName;
    return (c, s, m) => {
      const l = s[i];
      l.case === n && (m[c.useProtoFieldName ? r : o] = t(c, l.value));
    };
  }
  if (e.presence != _ne) {
    const i = e.presence == Mne ? `cannot encode ${e} to JSON: required field not set` : void 0;
    return (c, s, m) => {
      const l = s[n];
      if (l !== void 0 && Object.prototype.hasOwnProperty.call(s, n)) m[c.useProtoFieldName ? r : o] = t(c, l);else if (i !== void 0) throw new Error(i);
    };
  }
  if (e.fieldKind == "enum") {
    const i = e.enum.values[0].number;
    return (c, s, m) => {
      const l = s[n];
      (l !== i || c.alwaysEmitImplicit) && (m[c.useProtoFieldName ? r : o] = t(c, l));
    };
  }
  switch (e.scalar) {
    case D.BOOL:
      return (i, c, s) => {
        const m = c[n];
        (m !== !1 || i.alwaysEmitImplicit) && (s[i.useProtoFieldName ? r : o] = t(i, m));
      };
    case D.STRING:
      return (i, c, s) => {
        const m = c[n];
        (m !== "" || i.alwaysEmitImplicit) && (s[i.useProtoFieldName ? r : o] = t(i, m));
      };
    case D.BYTES:
      return (i, c, s) => {
        const m = c[n];
        (!(m instanceof Uint8Array) || m.byteLength > 0 || i.alwaysEmitImplicit) && (s[i.useProtoFieldName ? r : o] = t(i, m));
      };
    case D.DOUBLE:
    case D.FLOAT:
      return (i, c, s) => {
        const m = c[n];
        (!Object.is(m, 0) || i.alwaysEmitImplicit) && (s[i.useProtoFieldName ? r : o] = t(i, m));
      };
    default:
      return (i, c, s) => {
        const m = c[n];
        (m != 0 || i.alwaysEmitImplicit) && (s[i.useProtoFieldName ? r : o] = t(i, m));
      };
  }
}
a(Oz, "compileSingularField");
function Dz(e) {
  switch (e.fieldKind) {
    case "scalar":
    case "enum":
    case "message":
      return vE(e);
    case "list":
      return bE(e);
    case "map":
      return wE(e);
  }
}
a(Dz, "compileFieldValue");
function vE(e) {
  switch (e.fieldKind) {
    case "scalar":
      return wu(e);
    case "enum":
      return Zh(e);
    case "message":
      return qh(e);
  }
}
a(vE, "compileSingularValue");
function qh(e) {
  const {
      toMessage: t
    } = In(e),
    r = bu(e.message);
  return (o, n) => r(o, t(n));
}
a(qh, "compileMessageValue");
function bE(e) {
  const t = Lz(e);
  return (r, o) => {
    const n = o;
    if (n.length == 0 && !r.alwaysEmitImplicit) return;
    const i = [];
    for (let c = 0; c < n.length; c++) i.push(t(r, n[c]));
    return i;
  };
}
a(bE, "compileListValue");
function Lz(e) {
  switch (e.listKind) {
    case "scalar":
      return wu(e);
    case "enum":
      return Zh(e);
    case "message":
      return qh(e);
  }
}
a(Lz, "compileListItemValue");
function wE(e) {
  const t = Fz(e);
  return (r, o) => {
    const n = o,
      i = Object.keys(n);
    if (i.length == 0 && !r.alwaysEmitImplicit) return;
    const c = {};
    for (let s = 0; s < i.length; s++) {
      const m = i[s];
      c[m] = t(r, n[m]);
    }
    return c;
  };
}
a(wE, "compileMapValue");
function Fz(e) {
  switch (e.mapKind) {
    case "scalar":
      return wu(e);
    case "enum":
      return Zh(e);
    case "message":
      return qh(e);
  }
}
a(Fz, "compileMapEntryValue");
function Zh(e) {
  const t = e.enum;
  return t.typeName == "google.protobuf.NullValue" ? (r, o) => {
    if (typeof o != "number") throw yE(t, o);
    return null;
  } : (r, o) => {
    var n, i;
    if (typeof o != "number") throw yE(t, o);
    return r.enumAsInteger ? o : (i = (n = t.value[o]) === null || n === void 0 ? void 0 : n.name) !== null && i !== void 0 ? i : o;
  };
}
a(Zh, "compileEnumValue");
function yE(e, t) {
  return new Error(`cannot encode ${e} to JSON: expected number, got ${vr(t)}`);
}
a(yE, "errorEnumValue");
function wu(e) {
  switch (e.scalar) {
    case D.INT32:
    case D.SFIXED32:
    case D.SINT32:
    case D.FIXED32:
    case D.UINT32:
      return (t, r) => {
        if (typeof r != "number") throw lc(e, r);
        return r;
      };
    case D.FLOAT:
    case D.DOUBLE:
      return (t, r) => {
        if (typeof r != "number") throw lc(e, r);
        return Number.isNaN(r) ? "NaN" : r === Number.POSITIVE_INFINITY ? "Infinity" : r === Number.NEGATIVE_INFINITY ? "-Infinity" : r;
      };
    case D.STRING:
      return (t, r) => {
        if (typeof r != "string") throw lc(e, r);
        return r;
      };
    case D.BOOL:
      return (t, r) => {
        if (typeof r != "boolean") throw lc(e, r);
        return r;
      };
    case D.UINT64:
    case D.FIXED64:
    case D.INT64:
    case D.SFIXED64:
    case D.SINT64:
      return (t, r) => {
        if (typeof r == "bigint" || typeof r == "string" || typeof r == "number" && Number.isInteger(r)) return r.toString();
        throw lc(e, r);
      };
    case D.BYTES:
      return (t, r) => {
        if (r instanceof Uint8Array) return Zj(r);
        throw lc(e, r);
      };
  }
}
a(wu, "compileScalarValue");
function lc(e, t) {
  var r;
  return new Error(`cannot encode ${e} to JSON: ${(r = jC(e, t)) === null || r === void 0 ? void 0 : r.message}`);
}
a(lc, "errorScalarValue");
function Vz(e, t, r, o, n) {
  const i = o.$unknown;
  if (i === void 0) return;
  const c = new Set();
  for (let s = 0; s < i.length; s++) {
    const {
      no: m
    } = i[s];
    if (!c.has(m)) {
      c.add(m);
      const l = r.getExtensionFor(n, m);
      if (!l) continue;
      const u = wz(o, l),
        [d, p] = vu(l, u),
        h = d[_o],
        f = Dz(p)(t, h[p.localName]);
      f !== void 0 && (e[l.jsonName] = f);
    }
  }
}
a(Vz, "writeExtensions");
function Bz(e, t) {
  if (e.typeUrl === "") return {};
  const {
    registry: r
  } = t;
  let o, n;
  if (r && (o = gz(e, r), o && (n = r.getMessage(o.$typeName))), !n || !o) throw new Error(`cannot encode message ${e.$typeName} to JSON: "${e.typeUrl}" is not in the type registry`);
  const i = _C(n) ? {
    value: bu(n)(t, o)
  } : bu(n)(t, o);
  return i["@type"] = e.typeUrl, i;
}
a(Bz, "anyToJson");
function Uz(e) {
  const t = Number(e.seconds),
    r = e.nanos;
  if (t > Iz || t < kz) throw new Error(`cannot encode message ${e.$typeName} to JSON: value out of range`);
  if (t > 0 && r < 0 || t < 0 && r > 0) throw new Error(`cannot encode message ${e.$typeName} to JSON: nanos sign must match seconds sign`);
  let o = e.seconds.toString();
  if (r !== 0) {
    let n = Math.abs(r).toString();
    n = "0".repeat(9 - n.length) + n, n.substring(3) === "000000" ? n = n.substring(0, 3) : n.substring(6) === "000" && (n = n.substring(0, 6)), o += "." + n, r < 0 && t == 0 && (o = "-" + o);
  }
  return o + "s";
}
a(Uz, "durationToJson");
function jz(e) {
  return e.paths.map(t => {
    if (ZC(mc(t)) !== t) throw new Error(`cannot encode message ${e.$typeName} to JSON: lowerCamelCase of path name "${t}" is irreversible`);
    return mc(t);
  }).join(",");
}
a(jz, "fieldMaskToJson");
function SE(e) {
  const t = {},
    r = Object.keys(e.fields);
  for (let o = 0; o < r.length; o++) {
    const n = r[o];
    t[n] = Qh(e.fields[n]);
  }
  return t;
}
a(SE, "structToJson");
function Qh(e) {
  switch (e.kind.case) {
    case "nullValue":
      return null;
    case "numberValue":
      if (!Number.isFinite(e.kind.value)) throw new Error(`${e.$typeName} cannot be NaN or Infinity`);
      return e.kind.value;
    case "boolValue":
      return e.kind.value;
    case "stringValue":
      return e.kind.value;
    case "structValue":
      return SE(e.kind.value);
    case "listValue":
      return CE(e.kind.value);
    default:
      throw new Error(`${e.$typeName} must have a value`);
  }
}
a(Qh, "valueToJson");
function CE(e) {
  return e.values.map(Qh);
}
a(CE, "listValueToJson");
function Hz(e) {
  const t = Number(e.seconds) * 1e3;
  if (t < Cz || t > Ez) throw new Error(`cannot encode message ${e.$typeName} to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
  if (e.nanos < 0) throw new Error(`cannot encode message ${e.$typeName} to JSON: nanos must not be negative`);
  if (e.nanos > 999999999) throw new Error(`cannot encode message ${e.$typeName} to JSON: nanos must not be greater than 99999999`);
  let r = "Z";
  if (e.nanos > 0) {
    const o = (e.nanos + 1e9).toString().substring(1);
    o.substring(3) === "000000" ? r = "." + o.substring(0, 3) + "Z" : o.substring(6) === "000" ? r = "." + o.substring(0, 6) + "Z" : r = "." + o + "Z";
  }
  return new Date(t).toISOString().replace(".000Z", r);
}
a(Hz, "timestampToJson");
var One = 2;
function zz(e) {
  return Object.assign(Object.assign({
    ignoreUnknownFields: !1,
    recursionLimit: 100
  }, e), {
    depth: 0
  });
}
a(zz, "makeReadContext");
function Gz(e, t, r) {
  return Kz(e, rG(t, e.typeName), r);
}
a(Gz, "fromJsonString");
function Kz(e, t, r) {
  const o = Ir(e);
  return Wz(e, o, t, r), o;
}
a(Kz, "fromJson");
function Wz(e, t, r, o) {
  try {
    uc(e)(t, r, zz(o));
  } catch (n) {
    throw Pj(n) ? new Error(`cannot decode ${n.field()} from JSON: ${n.message}`, {
      cause: n
    }) : n;
  }
}
a(Wz, "readMessage");
var EE = new WeakMap();
function uc(e) {
  let t = EE.get(e);
  return t === void 0 && (t = $z(e)), t;
}
a(uc, "compiledReader");