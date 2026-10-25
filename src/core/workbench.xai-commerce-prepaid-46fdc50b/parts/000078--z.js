function $z(e) {
  const t = String(e),
    r = Yz(e);
  if (r !== void 0) {
    const c = a((s, m, l) => {
      if (++l.depth > l.recursionLimit) throw new Error(`cannot decode ${t} from JSON: maximum recursion depth of ${l.recursionLimit} reached`);
      r(s, m, l), l.depth--;
    }, "compiled");
    return EE.set(e, c), c;
  }
  const o = e.typeName,
    n = new Map(),
    i = a((c, s, m) => {
      var l;
      if (++m.depth > m.recursionLimit) throw new Error(`cannot decode ${t} from JSON: maximum recursion depth of ${m.recursionLimit} reached`);
      if (s == null || Array.isArray(s) || typeof s != "object") throw new Error(`cannot decode ${t} from JSON: ${vr(s)}`);
      const u = new Map(),
        d = new Set(),
        p = Object.keys(s);
      for (let h = 0; h < p.length; h++) {
        const f = p[h],
          g = s[f],
          x = n.get(f);
        if (x !== void 0) {
          const v = x.field;
          if (d.has(v)) throw new Ut(v, "set multiple times");
          if (d.add(v), x.oneofScalarNullSkip && g === null) continue;
          if (x.oneof) {
            const w = u.get(x.oneof);
            if (w !== void 0) throw new Ut(x.oneof, `oneof set multiple times by ${w.name} and ${v.name}`);
            u.set(x.oneof, v);
          }
          x.read(c, g, m);
        } else {
          const v = f.startsWith("[") && f.endsWith("]") ? (l = m.registry) === null || l === void 0 ? void 0 : l.getExtension(f.substring(1, f.length - 1)) : void 0;
          if (v?.extendee.typeName == o) {
            const [w, y, b] = vu(v);
            kE(y)(w[_o], g, m), yz(c, v, b());
          }
          if (v === void 0 && !m.ignoreUnknownFields) throw new Error(`cannot decode ${t} from JSON: key "${f}" is unknown`);
        }
      }
      m.depth--;
    }, "compiled");
  EE.set(e, i);
  for (const c of e.fields) {
    const s = {
      read: kE(c),
      field: c,
      oneof: c.oneof,
      oneofScalarNullSkip: c.oneof !== void 0 && c.fieldKind == "scalar"
    };
    n.set(c.name, s).set(c.jsonName, s);
  }
  return i;
}
a($z, "compileMessage");
function Yz(e) {
  if (e.typeName.startsWith("google.protobuf.")) switch (e.typeName) {
    case "google.protobuf.Any":
      return (t, r, o) => nG(t, r, o);
    case "google.protobuf.Timestamp":
      return (t, r) => aG(t, r);
    case "google.protobuf.Duration":
      return (t, r) => iG(t, r);
    case "google.protobuf.FieldMask":
      return (t, r) => cG(t, r);
    case "google.protobuf.Struct":
      return (t, r, o) => AE(t, r, o);
    case "google.protobuf.Value":
      return (t, r, o) => ox(t, r, o);
    case "google.protobuf.ListValue":
      return (t, r, o) => PE(t, r, o);
    default:
      if (fi(e)) {
        const t = e.fields[0],
          r = t.localName,
          o = t.scalar,
          n = t.longAsString,
          i = TE(t);
        return (c, s) => {
          s === null ? c[r] = ia(o, n) : c[r] = i(s);
        };
      }
      return;
  }
}
a(Yz, "compileWkt");
function kE(e) {
  switch (e.fieldKind) {
    case "scalar":
      return Xz(e);
    case "enum":
      return qz(e);
    case "message":
      return Zz(e);
    case "list":
      return Qz(e);
    case "map":
      return eG(e);
  }
}
a(kE, "compileFieldReader");
function Xz(e) {
  const t = TE(e),
    r = e.localName;
  if (e.oneof) {
    const n = e.oneof.localName;
    return (i, c) => {
      i[n] = {
        case: r,
        value: t(c)
      };
    };
  }
  const o = IE(e);
  return (n, i) => {
    i === null ? o(n) : n[r] = t(i);
  };
}
a(Xz, "compileScalarFieldReader");
function IE(e) {
  const t = e.localName;
  if (e.presence != One) return n => {
    delete n[t];
  };
  if (e.fieldKind == "enum") {
    const n = e.enum.values[0].number;
    return i => {
      i[t] = n;
    };
  }
  const r = e.scalar,
    o = e.longAsString;
  return n => {
    n[t] = ia(r, o);
  };
}
a(IE, "compileClear");
function qz(e) {
  const t = Jh(e.enum),
    r = ex(e.enum),
    o = e.localName,
    n = e.enum.typeName != "google.protobuf.NullValue";
  if (e.oneof) {
    const c = e.oneof.localName;
    return (s, m, l) => {
      if (m === null && n) {
        s[c].case === o && (s[c] = {
          case: void 0
        });
        return;
      }
      const u = t(m, l.ignoreUnknownFields);
      if (u === Qs) return;
      const d = r(u);
      if (d !== !0) throw new Ut(e, Zo(e, u, d));
      s[c] = {
        case: o,
        value: u
      };
    };
  }
  const i = IE(e);
  return (c, s, m) => {
    if (s === null && n) {
      i(c);
      return;
    }
    const l = t(s, m.ignoreUnknownFields);
    if (l === Qs) return;
    const u = r(l);
    if (u !== !0) throw new Ut(e, Zo(e, l, u));
    c[o] = l;
  };
}
a(qz, "compileEnumFieldReader");
function Zz(e) {
  const t = e.localName,
    {
      toMessage: r,
      toLocal: o
    } = In(e),
    n = uc(e.message),
    i = e.message.typeName != "google.protobuf.Value";
  if (e.oneof) {
    const c = e.oneof.localName;
    return (s, m, l) => {
      const u = s[c];
      if (m === null && i) {
        u.case === t && (s[c] = {
          case: void 0
        });
        return;
      }
      const d = r(u.case === t ? u.value : void 0);
      n(d, m, l), s[c] = {
        case: t,
        value: o(d)
      };
    };
  }
  return (c, s, m) => {
    if (s === null && i) {
      delete c[t];
      return;
    }
    const l = r(c[t]);
    n(l, s, m), c[t] = o(l);
  };
}
a(Zz, "compileMessageFieldReader");
function Qz(e) {
  const t = e.localName,
    r = Jz(e);
  return (o, n, i) => {
    if (n === null) return;
    if (!Array.isArray(n)) throw new Ut(e, "expected Array, got " + vr(n));
    const c = o[t];
    for (let s = 0; s < n.length; s++) {
      const m = r(n[s], i, c.length);
      m !== Qs && c.push(m);
    }
  };
}
a(Qz, "compileListFieldReader");
function Jz(e) {
  switch (e.listKind) {
    case "scalar":
      {
        const t = tx(e),
          r = Oa(e.scalar),
          o = rx(e);
        return (n, i, c) => {
          if (n === null) throw new Ut(e, "list item must not be null");
          const s = t(n),
            m = r(s);
          if (m !== !0) throw new Ut(e, `list item #${c + 1}: ${Zo(e, s, m)}`);
          return o(s);
        };
      }
    case "enum":
      {
        const t = Jh(e.enum),
          r = ex(e.enum),
          o = e.enum.typeName != "google.protobuf.NullValue";
        return (n, i, c) => {
          if (n === null && o) throw new Ut(e, "list item must not be null");
          const s = t(n, i.ignoreUnknownFields);
          if (s === Qs) return s;
          const m = r(s);
          if (m !== !0) throw new Ut(e, `list item #${c + 1}: ${Zo(e, s, m)}`);
          return s;
        };
      }
    case "message":
      {
        const {
            toMessage: t,
            toLocal: r
          } = In(e),
          o = uc(e.message),
          n = e.message.typeName != "google.protobuf.Value";
        return (i, c) => {
          if (i === null && n) throw new Ut(e, "list item must not be null");
          const s = t(void 0);
          return o(s, i, c), r(s);
        };
      }
  }
}
a(Jz, "compileListItemReader");
function eG(e) {
  const t = e.localName,
    r = e.mapKey,
    o = tG(r),
    n = Oa(r);
  let i,
    c,
    s = a(l => l, "toLocalValue"),
    m = !0;
  switch (e.mapKind) {
    case "scalar":
      {
        i = tx(e), c = Oa(e.scalar), s = rx(e);
        break;
      }
    case "enum":
      {
        const l = Jh(e.enum);
        i = a((u, d) => l(u, d.ignoreUnknownFields), "parseValue"), c = ex(e.enum), m = e.enum.typeName != "google.protobuf.NullValue";
        break;
      }
    case "message":
      {
        const {
            toMessage: l,
            toLocal: u
          } = In(e),
          d = uc(e.message);
        m = e.message.typeName != "google.protobuf.Value", i = a((p, h) => {
          const f = l(void 0);
          return d(f, p, h), u(f);
        }, "parseValue");
        break;
      }
  }
  return (l, u, d) => {
    if (u === null) return;
    if (typeof u != "object" || Array.isArray(u)) throw new Ut(e, "expected object, got " + vr(u));
    const p = l[t],
      h = new Set(),
      f = Object.keys(u);
    for (let g = 0; g < f.length; g++) {
      const x = f[g],
        v = u[x],
        w = o(x);
      if (h.has(w)) throw new Ut(e, `duplicate map key "${x}"`);
      if (h.add(w), v === null && m) throw new Ut(e, "map value must not be null");
      const y = i(v, d);
      if (y === Qs) continue;
      const b = n(w);
      if (b !== !0) throw new Ut(e, `invalid map key: ${Zo({
        scalar: r
      }, w, b)}`);
      if (c !== void 0) {
        const C = c(y);
        if (C !== !0) throw new Ut(e, `map entry ${vr(w)}: ${Zo(e, y, C)}`);
      }
      p[w] = s(y);
    }
  };
}
a(eG, "compileMapFieldReader");
var Qs = Symbol();
function Jh(e) {
  const t = e.values[0].number,
    r = e.values;
  return (o, n) => {
    if (o === null) return t;
    switch (typeof o) {
      case "number":
        if (Number.isInteger(o)) return o;
        break;
      case "string":
        {
          const i = r.find(c => c.name === o);
          if (i !== void 0) return i.number;
          if (n) return Qs;
          break;
        }
    }
    throw new Error(`cannot decode ${e} from JSON: ${vr(o)}`);
  };
}
a(Jh, "compileEnumConverter");
function ex(e) {
  if (e.open) return Oa(D.INT32);
  const t = e.values;
  return r => t.some(o => o.number === r);
}
a(ex, "compileEnumCheck");
function TE(e) {
  const t = tx(e),
    r = Oa(e.scalar),
    o = rx(e);
  return n => {
    const i = t(n),
      c = r(i);
    if (c !== !0) throw new Ut(e, Zo(e, i, c));
    return o(i);
  };
}
a(TE, "compileScalarConverter");
function tx(e) {
  switch (e.scalar) {
    case D.DOUBLE:
    case D.FLOAT:
      return t => {
        if (t === "NaN") return NaN;
        if (t === "Infinity") return Number.POSITIVE_INFINITY;
        if (t === "-Infinity") return Number.NEGATIVE_INFINITY;
        if (typeof t == "number") {
          if (Number.isNaN(t)) throw new Ut(e, "unexpected NaN number");
          if (!Number.isFinite(t)) throw new Ut(e, "unexpected infinite number");
          return t;
        }
        if (typeof t == "string") {
          if (t === "" || t.trim().length !== t.length) return t;
          const r = Number(t);
          return Number.isFinite(r) ? r : t;
        }
        return t;
      };
    case D.INT32:
    case D.FIXED32:
    case D.SFIXED32:
    case D.SINT32:
    case D.UINT32:
      return RE;
    case D.BYTES:
      return t => {
        if (typeof t == "string") {
          if (t === "") return new Uint8Array(0);
          try {
            return Bh(t);
          } catch (r) {
            const o = r instanceof Error ? r.message : String(r);
            throw new Ut(e, o);
          }
        }
        return t;
      };
    default:
      return t => t;
  }
}
a(tx, "compileScalarParse");
function rx(e) {
  const t = e.fieldKind !== "map" && e.longAsString;
  switch (e.scalar) {
    case D.INT64:
    case D.SFIXED64:
    case D.SINT64:
      return t ? r => String(r) : r => typeof r == "string" || typeof r == "number" ? Bt.parse(r) : r;
    case D.FIXED64:
    case D.UINT64:
      return t ? r => String(r) : r => typeof r == "string" || typeof r == "number" ? Bt.uParse(r) : r;
    default:
      return r => r;
  }
}
a(rx, "compileScalarToLocal");
function tG(e) {
  switch (e) {
    case D.BOOL:
      return t => {
        switch (t) {
          case "true":
            return !0;
          case "false":
            return !1;
        }
        return t;
      };
    case D.INT32:
    case D.FIXED32:
    case D.UINT32:
    case D.SFIXED32:
    case D.SINT32:
      return RE;
    case D.INT64:
    case D.SINT64:
    case D.SFIXED64:
    case D.UINT64:
    case D.FIXED64:
      return t => /^-?0+$/.test(t) ? "0" : t.replace(/^(-?)0+(?=\d)/, "$1");
    default:
      return t => t;
  }
}
a(tG, "compileMapKeyParse");
function RE(e) {
  if (typeof e == "string") {
    if (e === "" || e.trim().length !== e.length) return e;
    const t = Number(e);
    return Number.isNaN(t) ? e : t;
  }
  return e;
}
a(RE, "int32FromJson");
function rG(e, t) {
  let r;
  try {
    r = JSON.parse(e);
  } catch (o) {
    const n = o instanceof Error ? o.message : String(o);
    throw new Error(`cannot decode message ${t} from JSON: ${n}`, {
      cause: o
    });
  }
  return oG(e, t), r;
}
a(rG, "parseJsonString");
function oG(e, t) {
  const r = [];
  let o = !1,
    n = 0;
  for (; n < e.length;) switch (e[n]) {
    case "{":
      r.push(new Set()), o = !0, n++;
      break;
    case "[":
      r.push(null), o = !1, n++;
      break;
    case "}":
    case "]":
      r.pop(), o = !1, n++;
      break;
    case ",":
      o = r[r.length - 1] != null, n++;
      break;
    case ":":
      o = !1, n++;
      break;
    case '"':
      {
        const i = n++;
        let c = !1;
        for (; n < e.length;) {
          if (e[n] == "\\") {
            c = !0, n += 2;
            continue;
          }
          if (e[n] == '"') break;
          n++;
        }
        const s = n++,
          m = r[r.length - 1];
        if (o && m) {
          const l = c ? JSON.parse(e.substring(i, s + 1)) : e.substring(i + 1, s);
          if (m.has(l)) throw new Error(`cannot decode message ${t} from JSON: duplicate object key "${l}"`);
          m.add(l);
        }
        o = !1;
        break;
      }
    default:
      n++;
      break;
  }
}
a(oG, "checkDuplicateKeys");
function nG(e, t, r) {
  var o;
  if (t === null || Array.isArray(t) || typeof t != "object") throw new Error(`cannot decode message ${e.$typeName} from JSON: expected object but got ${vr(t)}`);
  if (Object.keys(t).length == 0) return;
  const n = t["@type"];
  if (typeof n != "string" || n == "") throw new Error(`cannot decode message ${e.$typeName} from JSON: "@type" is empty`);
  const i = n.includes("/") ? n.substring(n.lastIndexOf("/") + 1) : n;
  if (!i.length) throw new Error(`cannot decode message ${e.$typeName} from JSON: "@type" is invalid`);
  const c = (o = r.registry) === null || o === void 0 ? void 0 : o.getMessage(i);
  if (!c) throw new Error(`cannot decode message ${e.$typeName} from JSON: ${n} is not in the type registry`);
  const s = Ir(c);
  if (_C(c) && Object.prototype.hasOwnProperty.call(t, "value")) uc(c)(s, t.value, r);else {
    const m = Object.assign({}, t);
    delete m["@type"], uc(c)(s, m, r);
  }
  hz(c, s, e);
}
a(nG, "anyFromJson");
function aG(e, t) {
  if (typeof t != "string") throw new Error(`cannot decode message ${e.$typeName} from JSON: ${vr(t)}`);
  const r = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(?:Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
  if (!r) throw new Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
  const o = Date.parse(r[1] + "-" + r[2] + "-" + r[3] + "T" + r[4] + ":" + r[5] + ":" + r[6] + (r[8] ? r[8] : "Z"));
  if (Number.isNaN(o)) throw new Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
  if (o < Cz || o > Ez) throw new Error(`cannot decode message ${e.$typeName} from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
  e.seconds = Bt.parse(o / 1e3), e.nanos = 0, r[7] && (e.nanos = parseInt("1" + r[7] + "0".repeat(9 - r[7].length)) - 1e9);
}
a(aG, "timestampFromJson");
function iG(e, t) {
  if (typeof t != "string") throw new Error(`cannot decode message ${e.$typeName} from JSON: ${vr(t)}`);
  const r = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
  if (r === null) throw new Error(`cannot decode message ${e.$typeName} from JSON: ${vr(t)}`);
  const o = Number(r[1]);
  if (o > Iz || o < kz) throw new Error(`cannot decode message ${e.$typeName} from JSON: ${vr(t)}`);
  if (e.seconds = Bt.parse(o), typeof r[2] != "string") return;
  const n = r[2] + "0".repeat(9 - r[2].length);
  e.nanos = parseInt(n), (o < 0 || Object.is(o, -0)) && (e.nanos = -e.nanos);
}
a(iG, "durationFromJson");
function cG(e, t) {
  if (typeof t != "string") throw new Error(`cannot decode message ${e.$typeName} from JSON: ${vr(t)}`);
  t !== "" && (e.paths = t.split(",").map(r => {
    if (r.includes("_")) throw new Error(`cannot decode message ${e.$typeName} from JSON: path names must be lowerCamelCase`);
    return ZC(r);
  }));
}
a(cG, "fieldMaskFromJson");
function AE(e, t, r) {
  if (typeof t != "object" || t == null || Array.isArray(t)) throw new Error(`cannot decode message ${e.$typeName} from JSON ${vr(t)}`);
  const o = Object.keys(t);
  for (let n = 0; n < o.length; n++) {
    const i = o[n],
      c = Ir(bz);
    ox(c, t[i], r), e.fields[i] = c;
  }
}
a(AE, "structFromJson");
function ox(e, t, r) {
  if (++r.depth > r.recursionLimit) throw new Error(`cannot decode ${e.$typeName} from JSON: maximum recursion depth of ${r.recursionLimit} reached`);
  switch (typeof t) {
    case "number":
      e.kind = {
        case: "numberValue",
        value: t
      };
      break;
    case "string":
      e.kind = {
        case: "stringValue",
        value: t
      };
      break;
    case "boolean":
      e.kind = {
        case: "boolValue",
        value: t
      };
      break;
    case "object":
      if (t === null) e.kind = {
        case: "nullValue",
        value: hE.NULL_VALUE
      };else if (Array.isArray(t)) {
        const o = Ir(Nne);
        PE(o, t, r), e.kind = {
          case: "listValue",
          value: o
        };
      } else {
        const o = Ir(Pne);
        AE(o, t, r), e.kind = {
          case: "structValue",
          value: o
        };
      }
      break;
    default:
      throw new Error(`cannot decode message ${e.$typeName} from JSON ${vr(t)}`);
  }
  return r.depth--, e;
}
a(ox, "valueFromJson");
function PE(e, t, r) {
  if (!Array.isArray(t)) throw new Error(`cannot decode message ${e.$typeName} from JSON ${vr(t)}`);
  for (let o = 0; o < t.length; o++) {
    const n = Ir(bz);
    ox(n, t[o], r), e.values.push(n);
  }
}
a(PE, "listValueFromJson");
var ht;
(function (e) {
  e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
})(ht || (ht = {}));
function NE(e) {
  const t = ht[e];
  return typeof t != "string" ? e.toString() : t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, r => "_" + r.toLowerCase());
}
a(NE, "codeToString");
var ir = class tm extends Error {
  static {
    a(this, "ConnectError");
  }
  constructor(t, r = ht.Unknown, o, n, i) {
    super(sG(t, r)), this.name = "ConnectError", this.isWireError = !1, Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = t, this.code = r, this.metadata = new Headers(o ?? {}), this.details = n ?? [], this.cause = i;
  }
  static from(t, r = ht.Unknown) {
    return t instanceof tm ? t : t instanceof Error ? t.name == "AbortError" || t.name == "TimeoutError" ? new tm(t.message, ht.Canceled) : new tm(t.message, r, void 0, void 0, t) : new tm(String(t), r, void 0, void 0, t);
  }
  static [Symbol.hasInstance](t) {
    return t instanceof Error ? Object.getPrototypeOf(t) === tm.prototype ? !0 : t.name === "ConnectError" && "code" in t && typeof t.code == "number" && "metadata" in t && "details" in t && Array.isArray(t.details) && "rawMessage" in t && typeof t.rawMessage == "string" && "cause" in t : !1;
  }
  findDetails(t) {
    const r = t.kind === "message" ? {
        getMessage: a(n => n === t.typeName ? t : void 0, "getMessage")
      } : t,
      o = [];
    for (const n of this.details) {
      if ("desc" in n) {
        r.getMessage(n.desc.typeName) && o.push(Ir(n.desc, n.value));
        continue;
      }
      const i = r.getMessage(n.type);
      if (i) try {
        o.push(Zs(i, n.value));
      } catch {}
    }
    return o;
  }
};
function sG(e, t) {
  return e.length ? `[${NE(t)}] ${e}` : `[${NE(t)}]`;
}
a(sG, "createMessage");
function mG(e, t, r) {
  try {
    const o = Bh(e);
    return t ? Zs(t, o, r) : o;
  } catch (o) {
    throw ir.from(o, ht.DataLoss);
  }
}
a(mG, "decodeBinaryHeader");
function lG(e, t) {
  const r = {};
  for (const o of e.methods) {
    const n = t(o);
    n != null && (r[o.localName] = n);
  }
  return r;
}
a(lG, "makeAnyClient");
var uG = 1;
function dG(e, t, r = !1) {
  if (t > e) {
    let o = `message size is larger than configured readMaxBytes ${e}`;
    throw r && (o = `message size ${t} is larger than configured readMaxBytes ${e}`), new ir(o, ht.ResourceExhausted);
  }
}
a(dG, "assertReadMaxBytes");
function pG(e) {
  return new Dne(e);
}
a(pG, "createEnvelopeDecoder");
var Dne = class {
  static {
    a(this, "EnvelopeDecoderImpl");
  }
  constructor(e) {
    this.readMaxBytes = e, this.header = new Uint8Array(5), this.headerView = new DataView(this.header.buffer), this.buf = [];
  }
  get byteLength() {
    return this.buf.reduce((e, t) => e + t.byteLength, 0);
  }
  decode(e) {
    this.buf.push(e);
    const t = [];
    for (;;) {
      let r = this.pop();
      if (!r) break;
      t.push(r);
    }
    return t;
  }
  pop() {
    if (!(!this.env && (this.env = this.head(), !this.env)) && this.cons(this.env.data)) {
      const e = this.env;
      return this.env = void 0, e;
    }
  }
  head() {
    if (!this.cons(this.header)) return;
    const e = this.headerView.getUint8(0),
      t = this.headerView.getUint32(1);
    return dG(this.readMaxBytes, t, !0), {
      flags: e,
      data: new Uint8Array(t)
    };
  }
  cons(e) {
    const t = e.byteLength;
    if (this.byteLength < t) return !1;
    let r = 0;
    for (; r < t;) {
      const o = this.buf.shift();
      o.byteLength > t - r ? (e.set(o.subarray(0, t - r), r), this.buf.unshift(o.subarray(t - r)), r += t - r) : (e.set(o, r), r += o.byteLength);
    }
    return !0;
  }
};
function ME(e) {
  let t;
  const r = pG(4294967295);
  return new ReadableStream({
    start() {
      t = e.getReader();
    },
    async pull(o) {
      let n = !1;
      for (; !n;) {
        const i = await t.read();
        if (i.done) r.byteLength > 0 && o.error(new ir("protocol error: incomplete envelope", ht.InvalidArgument)), o.close();else for (const c of r.decode(i.value)) o.enqueue(c), n = !0;
      }
    }
  });
}
a(ME, "createEnvelopeReadableStream");
function _E(e, t) {
  const r = new Uint8Array(t.length + 5);
  r.set(t, 5);
  const o = new DataView(r.buffer, r.byteOffset, r.byteLength);
  return o.setUint8(0, e), o.setUint32(1, t.length), r;
}
a(_E, "encodeEnvelope");
var Lne = function (e) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var t = e[Symbol.asyncIterator],
      r;
    return t ? t.call(e) : (e = typeof Iu == "function" ? Iu(e) : e[Symbol.iterator](), r = {}, o("next"), o("throw"), o("return"), r[Symbol.asyncIterator] = function () {
      return this;
    }, r);
    function o(i) {
      r[i] = e[i] && function (c) {
        return new Promise(function (s, m) {
          c = e[i](c), n(s, m, c.done, c.value);
        });
      };
    }
    function n(i, c, s, m) {
      Promise.resolve(m).then(function (l) {
        i({
          value: l,
          done: s
        });
      }, c);
    }
  },
  yu = function (e) {
    return this instanceof yu ? (this.v = e, this) : new yu(e);
  },
  Fne = function (e, t, r) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var o = r.apply(e, t || []),
      n,
      i = [];
    return n = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), s("next"), s("throw"), s("return", c), n[Symbol.asyncIterator] = function () {
      return this;
    }, n;
    function c(h) {
      return function (f) {
        return Promise.resolve(f).then(h, d);
      };
    }
    function s(h, f) {
      o[h] && (n[h] = function (g) {
        return new Promise(function (x, v) {
          i.push([h, g, x, v]) > 1 || m(h, g);
        });
      }, f && (n[h] = f(n[h])));
    }
    function m(h, f) {
      try {
        l(o[h](f));
      } catch (g) {
        p(i[0][3], g);
      }
    }
    function l(h) {
      h.value instanceof yu ? Promise.resolve(h.value.v).then(u, d) : p(i[0][2], h);
    }
    function u(h) {
      m("next", h);
    }
    function d(h) {
      m("throw", h);
    }
    function p(h, f) {
      h(f), i.shift(), i.length && m(i[0][0], i[0][1]);
    }
  },
  Vne = function (e) {
    var t, r;
    return t = {}, o("next"), o("throw", function (n) {
      throw n;
    }), o("return"), t[Symbol.iterator] = function () {
      return this;
    }, t;
    function o(n, i) {
      t[n] = e[n] ? function (c) {
        return (r = !r) ? {
          value: yu(e[n](c)),
          done: !1
        } : i ? i(c) : c;
      } : i;
    }
  };
function fG(e) {
  return Fne(this, arguments, a(function* () {
    yield yu(yield* Vne(Lne(e)));
  }, "createAsyncIterable_1"));
}
a(fG, "createAsyncIterable");
var hG = function (e) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var t = e[Symbol.asyncIterator],
      r;
    return t ? t.call(e) : (e = typeof Iu == "function" ? Iu(e) : e[Symbol.iterator](), r = {}, o("next"), o("throw"), o("return"), r[Symbol.asyncIterator] = function () {
      return this;
    }, r);
    function o(i) {
      r[i] = e[i] && function (c) {
        return new Promise(function (s, m) {
          c = e[i](c), n(s, m, c.done, c.value);
        });
      };
    }
    function n(i, c, s, m) {
      Promise.resolve(m).then(function (l) {
        i({
          value: l,
          done: s
        });
      }, c);
    }
  },
  Js = function (e) {
    return this instanceof Js ? (this.v = e, this) : new Js(e);
  },
  Bne = function (e) {
    var t, r;
    return t = {}, o("next"), o("throw", function (n) {
      throw n;
    }), o("return"), t[Symbol.iterator] = function () {
      return this;
    }, t;
    function o(n, i) {
      t[n] = e[n] ? function (c) {
        return (r = !r) ? {
          value: Js(e[n](c)),
          done: !1
        } : i ? i(c) : c;
      } : i;
    }
  },
  Une = function (e, t, r) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var o = r.apply(e, t || []),
      n,
      i = [];
    return n = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), s("next"), s("throw"), s("return", c), n[Symbol.asyncIterator] = function () {
      return this;
    }, n;
    function c(h) {
      return function (f) {
        return Promise.resolve(f).then(h, d);
      };
    }
    function s(h, f) {
      o[h] && (n[h] = function (g) {
        return new Promise(function (x, v) {
          i.push([h, g, x, v]) > 1 || m(h, g);
        });
      }, f && (n[h] = f(n[h])));
    }
    function m(h, f) {
      try {
        l(o[h](f));
      } catch (g) {
        p(i[0][3], g);
      }
    }
    function l(h) {
      h.value instanceof Js ? Promise.resolve(h.value.v).then(u, d) : p(i[0][2], h);
    }
    function u(h) {
      m("next", h);
    }
    function d(h) {
      m("throw", h);
    }
    function p(h, f) {
      h(f), i.shift(), i.length && m(i[0][0], i[0][1]);
    }
  };
function xG(e, t) {
  return lG(e, r => {
    switch (r.methodKind) {
      case "unary":
        return gG(t, r);
      case "server_streaming":
        return vG(t, r);
      case "client_streaming":
        return bG(t, r);
      case "bidi_streaming":
        return wG(t, r);
      default:
        return null;
    }
  });
}
a(xG, "createClient");
function gG(e, t) {
  return async (r, o) => {
    var n, i;
    const c = await e.unary(t, o?.signal, o?.timeoutMs, o?.headers, r, o?.contextValues);
    return (n = o?.onHeader) === null || n === void 0 || n.call(o, c.header), (i = o?.onTrailer) === null || i === void 0 || i.call(o, c.trailer), c.message;
  };
}
a(gG, "createUnaryFn");
function vG(e, t) {
  return (r, o) => OE(e.stream(t, o?.signal, o?.timeoutMs, o?.headers, fG([r]), o?.contextValues), o);
}
a(vG, "createServerStreamingFn");
function bG(e, t) {
  return async (r, o) => {
    var n, i, c, s, m, l;
    const u = await e.stream(t, o?.signal, o?.timeoutMs, o?.headers, r, o?.contextValues);
    (m = o?.onHeader) === null || m === void 0 || m.call(o, u.header);
    let d,
      p = 0;
    try {
      for (var h = !0, f = hG(u.message), g; g = await f.next(), n = g.done, !n; h = !0) s = g.value, h = !1, d = s, p++;
    } catch (x) {
      i = {
        error: x
      };
    } finally {
      try {
        !h && !n && (c = f.return) && (await c.call(f));
      } finally {
        if (i) throw i.error;
      }
    }
    if (!d) throw new ir("protocol error: missing response message", ht.Unimplemented);
    if (p > 1) throw new ir("protocol error: received extra messages for client streaming method", ht.Unimplemented);
    return (l = o?.onTrailer) === null || l === void 0 || l.call(o, u.trailer), d;
  };
}
a(bG, "createClientStreamingFn");
function wG(e, t) {
  return (r, o) => OE(e.stream(t, o?.signal, o?.timeoutMs, o?.headers, r, o?.contextValues), o);
}
a(wG, "createBiDiStreamingFn");
function OE(e, t) {
  const r = (function () {
    return Une(this, arguments, function* () {
      var o, n;
      const i = yield Js(e);
      (o = t?.onHeader) === null || o === void 0 || o.call(t, i.header), yield Js(yield* Bne(hG(i.message))), (n = t?.onTrailer) === null || n === void 0 || n.call(t, i.trailer);
    });
  })()[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]: () => ({
      next: a(() => r.next(), "next")
    })
  };
}
a(OE, "handleStreamResponse");
function yG(...e) {
  const t = new AbortController(),
    r = e.filter(n => n !== void 0).concat(t.signal);
  for (const n of r) {
    if (n.aborted) {
      o.apply(n);
      break;
    }
    n.addEventListener("abort", o);
  }
  function o() {
    t.signal.aborted || t.abort(nx(this));
    for (const n of r) n.removeEventListener("abort", o);
  }
  return a(o, "onAbort"), t;
}
a(yG, "createLinkedAbortController");
function SG(e) {
  const t = new AbortController(),
    r = a(() => {
      t.abort(new ir("the operation timed out", ht.DeadlineExceeded));
    }, "listener");
  let o;
  return e !== void 0 && (e <= 0 ? r() : o = setTimeout(r, e)), {
    signal: t.signal,
    cleanup: a(() => clearTimeout(o), "cleanup")
  };
}
a(SG, "createDeadlineSignal");
function nx(e) {
  if (!e.aborted) return;
  if (e.reason !== void 0) return e.reason;
  const t = new Error("This operation was aborted");
  return t.name = "AbortError", t;
}
a(nx, "getAbortSignalReason");
function DE() {
  return {
    get(e) {
      return e.id in this ? this[e.id] : e.defaultValue;
    },
    set(e, t) {
      return this[e.id] = t, this;
    },
    delete(e) {
      return delete this[e.id], this;
    }
  };
}
a(DE, "createContextValues");
var LE = 128;
function FE(e) {
  const t = new Headers(),
    r = new TextDecoder().decode(e).split(`\r
`);
  for (const o of r) {
    if (o === "") continue;
    const n = o.indexOf(":");
    if (n > 0) {
      const i = o.substring(0, n).trim(),
        c = o.substring(n + 1).trim();
      t.append(i, c);
    }
  }
  return t;
}
a(FE, "trailerParse");
var jne = "Content-Type",
  Hne = "Grpc-Timeout",
  em = "Grpc-Status",
  CG = "Grpc-Message",
  zne = "Grpc-Status-Details-Bin",
  EG = "User-Agent",
  kG = "X-User-Agent",
  Gne = "X-Grpc-Web",
  Kne = "application/grpc-web+proto",
  Wne = "application/grpc-web+json";
function IG(e, t, ...r) {
  if (r.length > 0) throw new Error();
  return e.services[t];
}
a(IG, "serviceDesc");
var $ne = xi("CgxzdGF0dXMucHJvdG8SCmdvb2dsZS5ycGMiTgoGU3RhdHVzEgwKBGNvZGUYASABKAUSDwoHbWVzc2FnZRgCIAEoCRIlCgdkZXRhaWxzGAMgAygLMhQuZ29vZ2xlLnByb3RvYnVmLkFueUJeCg5jb20uZ29vZ2xlLnJwY0ILU3RhdHVzUHJvdG9QAVo3Z29vZ2xlLmdvbGFuZy5vcmcvZ2VucHJvdG8vZ29vZ2xlYXBpcy9ycGMvc3RhdHVzO3N0YXR1c6ICA1JQQ2IGcHJvdG8z", [rz]),
  Yne = sa($ne, 0),
  Xne = "0";
function VE(e) {
  var t;
  const r = e.get(zne);
  if (r != null) {
    const n = mG(r, Yne);
    if (n.code == 0) return;
    const i = new ir(n.message, n.code, e);
    return i.details = n.details.map(c => ({
      type: c.typeUrl.substring(c.typeUrl.lastIndexOf("/") + 1),
      value: c.value
    })), i.isWireError = !0, i;
  }
  const o = e.get(em);
  if (o != null) {
    if (o === Xne) return;
    const n = parseInt(o, 10);
    let i;
    return n in ht ? i = new ir(decodeURIComponent((t = e.get(CG)) !== null && t !== void 0 ? t : ""), n, e) : i = new ir(`invalid grpc-status: ${o}`, ht.Internal, e), i.isWireError = !0, i;
  }
}
a(VE, "findTrailerError");
function BE(e, t) {
  return e.toString().replace(/\/?$/, `/${t.parent.typeName}/${t.name}`);
}
a(BE, "createMethodUrl");
function UE(e, t) {
  return Ir(e, t);
}
a(UE, "normalize");
function TG(e, t) {
  function r(o) {
    return o.done === !0 ? o : {
      done: o.done,
      value: UE(e, o.value)
    };
  }
  return a(r, "transform"), {
    [Symbol.asyncIterator]() {
      const o = t[Symbol.asyncIterator](),
        n = {
          next: a(() => o.next().then(r), "next")
        };
      return o.throw !== void 0 && (n.throw = i => o.throw(i).then(r)), o.return !== void 0 && (n.return = i => o.return(i).then(r)), n;
    }
  };
}
a(TG, "normalizeIterable");
function jE(e, t) {
  if (!t) return e;
  for (const r of t.concat().reverse()) e = r(e);
  return e;
}
a(jE, "applyInterceptors");
function RG(e) {
  var t;
  const r = Object.assign({}, e);
  return (t = r.ignoreUnknownFields) !== null && t !== void 0 || (r.ignoreUnknownFields = !0), r;
}
a(RG, "getJsonOptions");
function HE(e, t, r, o) {
  const n = t ? zE(e.input, o) : GE(e.input, r);
  return {
    parse: (t ? zE(e.output, o) : GE(e.output, r)).parse,
    serialize: n.serialize
  };
}
a(HE, "createClientMethodSerializers");
function zE(e, t) {
  return {
    parse(r) {
      try {
        return Zs(e, r, t);
      } catch (o) {
        const n = o instanceof Error ? o.message : String(o);
        throw new ir(`parse binary: ${n}`, ht.Internal);
      }
    },
    serialize(r) {
      try {
        return lE(e, r, t);
      } catch (o) {
        const n = o instanceof Error ? o.message : String(o);
        throw new ir(`serialize binary: ${n}`, ht.Internal);
      }
    }
  };
}
a(zE, "createBinarySerialization");
function GE(e, t) {
  var r, o;
  const n = (r = t?.textEncoder) !== null && r !== void 0 ? r : new TextEncoder(),
    i = (o = t?.textDecoder) !== null && o !== void 0 ? o : new TextDecoder(),
    c = RG(t);
  return {
    parse(s) {
      try {
        const m = i.decode(s);
        return Gz(e, m, c);
      } catch (m) {
        throw ir.from(m, ht.InvalidArgument);
      }
    },
    serialize(s) {
      try {
        const m = Pz(e, s, c);
        return n.encode(m);
      } catch (m) {
        throw ir.from(m, ht.Internal);
      }
    }
  };
}
a(GE, "createJsonSerialization");
function AG(e) {
  const t = jE(e.next, e.interceptors),
    [r, o, n] = KE(e),
    i = Object.assign(Object.assign({}, e.req), {
      message: UE(e.req.method.input, e.req.message),
      signal: r
    });
  return t(i).then(c => (n(), c), o);
}
a(AG, "runUnaryCall");
function PG(e) {
  const t = jE(e.next, e.interceptors),
    [r, o, n] = KE(e),
    i = Object.assign(Object.assign({}, e.req), {
      message: TG(e.req.method.input, e.req.message),
      signal: r
    });
  let c = !1;
  return r.addEventListener("abort", function () {
    var s, m;
    const l = e.req.message[Symbol.asyncIterator]();
    c || (s = l.throw) === null || s === void 0 || s.call(l, this.reason).catch(() => {}), (m = l.return) === null || m === void 0 || m.call(l).catch(() => {});
  }), t(i).then(s => Object.assign(Object.assign({}, s), {
    message: {
      [Symbol.asyncIterator]() {
        const m = s.message[Symbol.asyncIterator]();
        return {
          next() {
            return !c && r.aborted ? o(nx(r)) : m.next().then(l => (l.done == !0 && (c = !0, n()), l), o);
          }
        };
      }
    }
  }), o);
}
a(PG, "runStreamingCall");