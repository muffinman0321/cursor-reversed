function aOe(e, n) {
  let a = GP(e, n);
  const r = a.hi & 2147483648;
  r && (a = f7(a.lo, a.hi));
  const s = h7(a.lo, a.hi);
  return r ? "-" + s : s;
}
function h7(e, n) {
  if ({
    lo: e,
    hi: n
  } = tOe(e, n), n <= 2097151) return String(fR * n + e);
  const a = e & 16777215,
    r = (e >>> 24 | n << 8) & 16777215,
    s = n >> 16 & 65535;
  let o = a + r * 6777216 + s * 6710656,
    i = r + s * 8147497,
    l = s * 2;
  const m = 1e7;
  return o >= m && (i += Math.floor(o / m), o %= m), i >= m && (l += Math.floor(i / m), i %= m), l.toString() + E7(i) + E7(o);
}
function tOe(e, n) {
  return {
    lo: e >>> 0,
    hi: n >>> 0
  };
}
function GP(e, n) {
  return {
    lo: e | 0,
    hi: n | 0
  };
}
function f7(e, n) {
  return n = ~n, e ? e = ~e + 1 : n += 1, GP(e, n);
}
var E7 = e => {
  const n = String(e);
  return "0000000".slice(n.length) + n;
};
function R7(e, n) {
  if (e >= 0) {
    for (; e > 127;) n.push(e & 127 | 128), e = e >>> 7;
    n.push(e);
  } else {
    for (let a = 0; a < 9; a++) n.push(e & 127 | 128), e = e >> 7;
    n.push(1);
  }
}
function rOe() {
  let e = this.buf[this.pos++],
    n = e & 127;
  if ((e & 128) == 0) return this.assertBounds(), n;
  if (e = this.buf[this.pos++], n |= (e & 127) << 7, (e & 128) == 0) return this.assertBounds(), n;
  if (e = this.buf[this.pos++], n |= (e & 127) << 14, (e & 128) == 0) return this.assertBounds(), n;
  if (e = this.buf[this.pos++], n |= (e & 127) << 21, (e & 128) == 0) return this.assertBounds(), n;
  e = this.buf[this.pos++], n |= (e & 15) << 28;
  for (let a = 5; (e & 128) !== 0 && a < 10; a++) e = this.buf[this.pos++];
  if ((e & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), n >>> 0;
}
function sOe() {
  const e = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const s = BigInt("-9223372036854775808"),
      o = BigInt("9223372036854775807"),
      i = BigInt("0"),
      l = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(m) {
        const d = typeof m == "bigint" ? m : BigInt(m);
        if (d > o || d < s) throw new Error(`int64 invalid: ${m}`);
        return d;
      },
      uParse(m) {
        const d = typeof m == "bigint" ? m : BigInt(m);
        if (d > l || d < i) throw new Error(`uint64 invalid: ${m}`);
        return d;
      },
      enc(m) {
        return e.setBigInt64(0, this.parse(m), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      uEnc(m) {
        return e.setBigInt64(0, this.uParse(m), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      dec(m, d) {
        return e.setInt32(0, m, !0), e.setInt32(4, d, !0), e.getBigInt64(0, !0);
      },
      uDec(m, d) {
        return e.setInt32(0, m, !0), e.setInt32(4, d, !0), e.getBigUint64(0, !0);
      }
    };
  }
  const a = s => Ra(/^-?[0-9]+$/.test(s), `int64 invalid: ${s}`),
    r = s => Ra(/^[0-9]+$/.test(s), `uint64 invalid: ${s}`);
  return {
    zero: "0",
    supported: !1,
    parse(s) {
      return typeof s != "string" && (s = s.toString()), a(s), s;
    },
    uParse(s) {
      return typeof s != "string" && (s = s.toString()), r(s), s;
    },
    enc(s) {
      return typeof s != "string" && (s = s.toString()), a(s), v7(s);
    },
    uEnc(s) {
      return typeof s != "string" && (s = s.toString()), r(s), v7(s);
    },
    dec(s, o) {
      return aOe(s, o);
    },
    uDec(s, o) {
      return h7(s, o);
    }
  };
}
var wa = sOe();
T();
var ae = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(ae || {}),
  hm = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(hm || {});
function Hi(e, n, a) {
  if (n === a) return !0;
  if (e == ae.BYTES) {
    if (!(n instanceof Uint8Array) || !(a instanceof Uint8Array) || n.length !== a.length) return !1;
    for (let r = 0; r < n.length; r++) if (n[r] !== a[r]) return !1;
    return !0;
  }
  switch (e) {
    case ae.UINT64:
    case ae.FIXED64:
    case ae.INT64:
    case ae.SFIXED64:
    case ae.SINT64:
      return n == a;
  }
  return !1;
}
function Wd(e, n) {
  switch (e) {
    case ae.BOOL:
      return !1;
    case ae.UINT64:
    case ae.FIXED64:
    case ae.INT64:
    case ae.SFIXED64:
    case ae.SINT64:
      return n == 0 ? wa.zero : "0";
    case ae.DOUBLE:
    case ae.FLOAT:
      return 0;
    case ae.BYTES:
      return new Uint8Array(0);
    case ae.STRING:
      return "";
    default:
      return 0;
  }
}
function S7(e, n) {
  switch (e) {
    case ae.BOOL:
      return n === !1;
    case ae.STRING:
      return n === "";
    case ae.BYTES:
      return n instanceof Uint8Array && !n.byteLength;
    default:
      return n == 0;
  }
}
function oOe(e, n, a, r) {
  let s;
  return {
    typeName: n,
    extendee: a,
    get field() {
      if (!s) {
        const o = typeof r == "function" ? r() : r;
        o.name = n.split(".").pop(), o.jsonName = `[${n}]`, s = e.util.newFieldList([o]).list()[0];
      }
      return s;
    },
    runtime: e
  };
}
function y7(e) {
  const n = e.field.localName,
    a = Object.create(null);
  return a[n] = iOe(e), [a, () => a[n]];
}
function iOe(e) {
  const n = e.field;
  if (n.repeated) return [];
  if (n.default !== void 0) return n.default;
  switch (n.kind) {
    case "enum":
      return n.T.values[0].no;
    case "scalar":
      return Wd(n.T, n.L);
    case "message":
      const a = n.T,
        r = new a();
      return a.fieldWrapper ? a.fieldWrapper.unwrapField(r) : r;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function lOe(e, n) {
  if (!n.repeated && (n.kind == "enum" || n.kind == "scalar")) {
    for (let a = e.length - 1; a >= 0; --a) if (e[a].no == n.no) return [e[a]];
    return [];
  }
  return e.filter(a => a.no === n.no);
}
T(), T();
var Go = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
  ER = [];
for (let e = 0; e < Go.length; e++) ER[Go[e].charCodeAt(0)] = e;
ER[45] = Go.indexOf("+"), ER[95] = Go.indexOf("/");
var C7 = {
  dec(e) {
    let n = e.length * 3 / 4;
    e[e.length - 2] == "=" ? n -= 2 : e[e.length - 1] == "=" && (n -= 1);
    let a = new Uint8Array(n),
      r = 0,
      s = 0,
      o,
      i = 0;
    for (let l = 0; l < e.length; l++) {
      if (o = ER[e.charCodeAt(l)], o === void 0) switch (e[l]) {
        case "=":
          s = 0;
        case `
`:
        case "\r":
        case "	":
        case " ":
          continue;
        default:
          throw Error("invalid base64 string.");
      }
      switch (s) {
        case 0:
          i = o, s = 1;
          break;
        case 1:
          a[r++] = i << 2 | (o & 48) >> 4, i = o, s = 2;
          break;
        case 2:
          a[r++] = (i & 15) << 4 | (o & 60) >> 2, i = o, s = 3;
          break;
        case 3:
          a[r++] = (i & 3) << 6 | o, s = 0;
          break;
      }
    }
    if (s == 1) throw Error("invalid base64 string.");
    return a.subarray(0, r);
  },
  enc(e) {
    let n = "",
      a = 0,
      r,
      s = 0;
    for (let o = 0; o < e.length; o++) switch (r = e[o], a) {
      case 0:
        n += Go[r >> 2], s = (r & 3) << 4, a = 1;
        break;
      case 1:
        n += Go[s | r >> 4], s = (r & 15) << 2, a = 2;
        break;
      case 2:
        n += Go[s | r >> 6], n += Go[r & 63], a = 0;
        break;
    }
    return a && (n += Go[s], n += "=", a == 1 && (n += "=")), n;
  }
};
T();
function mOe(e, n, a) {
  A7(n, e);
  const r = n.runtime.bin.makeReadOptions(a),
    s = lOe(e.getType().runtime.bin.listUnknownFields(e), n.field),
    [o, i] = y7(n);
  for (const l of s) n.runtime.bin.readField(o, r.readerFactory(l.data), n.field, l.wireType, r);
  return i();
}
function cOe(e, n, a, r) {
  A7(n, e);
  const s = n.runtime.bin.makeReadOptions(r),
    o = n.runtime.bin.makeWriteOptions(r);
  if (I7(e, n)) {
    const d = e.getType().runtime.bin.listUnknownFields(e).filter(u => u.no != n.field.no);
    e.getType().runtime.bin.discardUnknownFields(e);
    for (const u of d) e.getType().runtime.bin.onUnknownField(e, u.no, u.wireType, u.data);
  }
  const i = o.writerFactory();
  let l = n.field;
  !l.opt && !l.repeated && (l.kind == "enum" || l.kind == "scalar") && (l = {
    ...n.field,
    opt: !0
  }), n.runtime.bin.writeField(l, a, i, o);
  const m = s.readerFactory(i.finish());
  for (; m.pos < m.len;) {
    const [d, u] = m.tag(),
      p = m.skip(u, d);
    e.getType().runtime.bin.onUnknownField(e, d, u, p);
  }
}
function I7(e, n) {
  const a = e.getType();
  return n.extendee.typeName === a.typeName && !!a.runtime.bin.listUnknownFields(e).find(r => r.no == n.field.no);
}
function A7(e, n) {
  Ra(e.extendee.typeName == n.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
T();
function N7(e, n) {
  const a = e.localName;
  if (e.repeated) return n[a].length > 0;
  if (e.oneof) return n[e.oneof.localName].case === a;
  switch (e.kind) {
    case "enum":
    case "scalar":
      return e.opt || e.req ? n[a] !== void 0 : e.kind == "enum" ? n[a] !== e.T.values[0].no : !S7(e.T, n[a]);
    case "message":
      return n[a] !== void 0;
    case "map":
      return Object.keys(n[a]).length > 0;
  }
}
function M7(e, n) {
  const a = e.localName,
    r = !e.opt && !e.req;
  if (e.repeated) n[a] = [];else if (e.oneof) n[e.oneof.localName] = {
    case: void 0
  };else switch (e.kind) {
    case "map":
      n[a] = {};
      break;
    case "enum":
      n[a] = r ? e.T.values[0].no : void 0;
      break;
    case "scalar":
      n[a] = r ? Wd(e.T, e.L) : void 0;
      break;
    case "message":
      n[a] = void 0;
      break;
  }
}
T(), T();
function fm(e, n) {
  if (e === null || typeof e != "object" || !Object.getOwnPropertyNames(be.prototype).every(r => r in e && typeof e[r] == "function")) return !1;
  const a = e.getType();
  return a === null || typeof a != "function" || !("typeName" in a) || typeof a.typeName != "string" ? !1 : n === void 0 ? !0 : a.typeName == n.typeName;
}
function O7(e, n) {
  const a = fm(n);
  return !a && !e.fieldWrapper ? new e(n) : a || !e.fieldWrapper ? n : e.fieldWrapper.wrapField(n);
}
var Ikt = {
    "google.protobuf.DoubleValue": ae.DOUBLE,
    "google.protobuf.FloatValue": ae.FLOAT,
    "google.protobuf.Int64Value": ae.INT64,
    "google.protobuf.UInt64Value": ae.UINT64,
    "google.protobuf.Int32Value": ae.INT32,
    "google.protobuf.UInt32Value": ae.UINT32,
    "google.protobuf.BoolValue": ae.BOOL,
    "google.protobuf.StringValue": ae.STRING,
    "google.protobuf.BytesValue": ae.BYTES
  },
  P7 = {
    ignoreUnknownFields: !1
  },
  b7 = {
    emitDefaultValues: !1,
    enumAsInteger: !1,
    useProtoFieldName: !1,
    prettySpaces: 0
  };
function dOe(e) {
  return e ? {
    ...P7,
    ...e
  } : P7;
}
function uOe(e) {
  return e ? {
    ...b7,
    ...e
  } : b7;
}
var RR = Symbol(),
  SR = Symbol();
function pOe() {
  return {
    makeReadOptions: dOe,
    makeWriteOptions: uOe,
    readMessage(e, n, a, r) {
      if (n == null || Array.isArray(n) || typeof n != "object") throw new Error(`cannot decode message ${e.typeName} from JSON: ${Ks(n)}`);
      r = r ?? new e();
      const s = new Map(),
        o = a.typeRegistry;
      for (const [i, l] of Object.entries(n)) {
        const m = e.fields.findJsonName(i);
        if (m) {
          if (m.oneof) {
            if (l === null && m.kind == "scalar") continue;
            const d = s.get(m.oneof);
            if (d !== void 0) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${m.oneof.name}" present: "${d}", "${i}"`);
            s.set(m.oneof, i);
          }
          D7(r, l, m, a, e);
        } else {
          let d = !1;
          if (o?.findExtension && i.startsWith("[") && i.endsWith("]")) {
            const u = o.findExtension(i.substring(1, i.length - 1));
            if (u && u.extendee.typeName == e.typeName) {
              d = !0;
              const [p, _] = y7(u);
              D7(p, l, u.field, a, u), cOe(r, u, _(), a);
            }
          }
          if (!d && !a.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${i}" is unknown`);
        }
      }
      return r;
    },
    writeMessage(e, n) {
      const a = e.getType(),
        r = {};
      let s;
      try {
        for (s of a.fields.byNumber()) {
          if (!N7(s, e)) {
            if (s.req) throw "required field not set";
            if (!n.emitDefaultValues || !TOe(s)) continue;
          }
          const i = s.oneof ? e[s.oneof.localName].value : e[s.localName],
            l = U7(s, i, n);
          l !== void 0 && (r[n.useProtoFieldName ? s.name : s.jsonName] = l);
        }
        const o = n.typeRegistry;
        if (o?.findExtensionFor) for (const i of a.runtime.bin.listUnknownFields(e)) {
          const l = o.findExtensionFor(a.typeName, i.no);
          if (l && I7(e, l)) {
            const m = mOe(e, l, n),
              d = U7(l.field, m, n);
            d !== void 0 && (r[l.field.jsonName] = d);
          }
        }
      } catch (o) {
        const i = s ? `cannot encode field ${a.typeName}.${s.name} to JSON` : `cannot encode message ${a.typeName} to JSON`,
          l = o instanceof Error ? o.message : String(o);
        throw new Error(i + (l.length > 0 ? `: ${l}` : ""));
      }
      return r;
    },
    readScalar(e, n, a) {
      return $_(e, n, a ?? hm.BIGINT, !0);
    },
    writeScalar(e, n, a) {
      if (n !== void 0 && (a || S7(e, n))) return yR(e, n);
    },
    debug: Ks
  };
}
function Ks(e) {
  if (e === null) return "null";
  switch (typeof e) {
    case "object":
      return Array.isArray(e) ? "array" : "object";
    case "string":
      return e.length > 100 ? "string" : `"${e.split('"').join('\\"')}"`;
    default:
      return String(e);
  }
}
function D7(e, n, a, r, s) {
  let o = a.localName;
  if (a.repeated) {
    if (Ra(a.kind != "map"), n === null) return;
    if (!Array.isArray(n)) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: ${Ks(n)}`);
    const i = e[o];
    for (const l of n) {
      if (l === null) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: ${Ks(l)}`);
      switch (a.kind) {
        case "message":
          i.push(a.T.fromJson(l, r));
          break;
        case "enum":
          const m = xP(a.T, l, r.ignoreUnknownFields, !0);
          m !== SR && i.push(m);
          break;
        case "scalar":
          try {
            i.push($_(a.T, l, a.L, !0));
          } catch (d) {
            let u = `cannot decode field ${s.typeName}.${a.name} from JSON: ${Ks(l)}`;
            throw d instanceof Error && d.message.length > 0 && (u += `: ${d.message}`), new Error(u);
          }
          break;
      }
    }
  } else if (a.kind == "map") {
    if (n === null) return;
    if (typeof n != "object" || Array.isArray(n)) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: ${Ks(n)}`);
    const i = e[o];
    for (const [l, m] of Object.entries(n)) {
      if (m === null) throw new Error(`cannot decode field ${s.typeName}.${a.name} from JSON: map value null`);
      let d;
      try {
        d = _Oe(a.K, l);
      } catch (u) {
        let p = `cannot decode map key for field ${s.typeName}.${a.name} from JSON: ${Ks(n)}`;
        throw u instanceof Error && u.message.length > 0 && (p += `: ${u.message}`), new Error(p);
      }
      switch (a.V.kind) {
        case "message":
          i[d] = a.V.T.fromJson(m, r);
          break;
        case "enum":
          const u = xP(a.V.T, m, r.ignoreUnknownFields, !0);
          u !== SR && (i[d] = u);
          break;
        case "scalar":
          try {
            i[d] = $_(a.V.T, m, hm.BIGINT, !0);
          } catch (p) {
            let _ = `cannot decode map value for field ${s.typeName}.${a.name} from JSON: ${Ks(n)}`;
            throw p instanceof Error && p.message.length > 0 && (_ += `: ${p.message}`), new Error(_);
          }
          break;
      }
    }
  } else switch (a.oneof && (e = e[a.oneof.localName] = {
    case: o
  }, o = "value"), a.kind) {
    case "message":
      const i = a.T;
      if (n === null && i.typeName != "google.protobuf.Value") return;
      let l = e[o];
      fm(l) ? l.fromJson(n, r) : (e[o] = l = i.fromJson(n, r), i.fieldWrapper && !a.oneof && (e[o] = i.fieldWrapper.unwrapField(l)));
      break;
    case "enum":
      const m = xP(a.T, n, r.ignoreUnknownFields, !1);
      switch (m) {
        case RR:
          M7(a, e);
          break;
        case SR:
          break;
        default:
          e[o] = m;
          break;
      }
      break;
    case "scalar":
      try {
        const d = $_(a.T, n, a.L, !1);
        switch (d) {
          case RR:
            M7(a, e);
            break;
          default:
            e[o] = d;
            break;
        }
      } catch (d) {
        let u = `cannot decode field ${s.typeName}.${a.name} from JSON: ${Ks(n)}`;
        throw d instanceof Error && d.message.length > 0 && (u += `: ${d.message}`), new Error(u);
      }
      break;
  }
}
function _Oe(e, n) {
  if (e === ae.BOOL) switch (n) {
    case "true":
      n = !0;
      break;
    case "false":
      n = !1;
      break;
  }
  return $_(e, n, hm.BIGINT, !0).toString();
}
function $_(e, n, a, r) {
  if (n === null) return r ? Wd(e, a) : RR;
  switch (e) {
    case ae.DOUBLE:
    case ae.FLOAT:
      if (n === "NaN") return Number.NaN;
      if (n === "Infinity") return Number.POSITIVE_INFINITY;
      if (n === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (n === "" || typeof n == "string" && n.trim().length !== n.length || typeof n != "string" && typeof n != "number") break;
      const s = Number(n);
      if (Number.isNaN(s) || !Number.isFinite(s)) break;
      return e == ae.FLOAT && u7(s), s;
    case ae.INT32:
    case ae.FIXED32:
    case ae.SFIXED32:
    case ae.SINT32:
    case ae.UINT32:
      let o;
      if (typeof n == "number" ? o = n : typeof n == "string" && n.length > 0 && n.trim().length === n.length && (o = Number(n)), o === void 0) break;
      return e == ae.UINT32 || e == ae.FIXED32 ? wP(o) : hR(o), o;
    case ae.INT64:
    case ae.SFIXED64:
    case ae.SINT64:
      if (typeof n != "number" && typeof n != "string") break;
      const i = wa.parse(n);
      return a ? i.toString() : i;
    case ae.FIXED64:
    case ae.UINT64:
      if (typeof n != "number" && typeof n != "string") break;
      const l = wa.uParse(n);
      return a ? l.toString() : l;
    case ae.BOOL:
      if (typeof n != "boolean") break;
      return n;
    case ae.STRING:
      if (typeof n != "string") break;
      try {
        encodeURIComponent(n);
      } catch {
        throw new Error("invalid UTF8");
      }
      return n;
    case ae.BYTES:
      if (n === "") return new Uint8Array(0);
      if (typeof n != "string") break;
      return C7.dec(n);
  }
  throw new Error();
}
function xP(e, n, a, r) {
  if (n === null) return e.typeName == "google.protobuf.NullValue" ? 0 : r ? e.values[0].no : RR;
  switch (typeof n) {
    case "number":
      if (Number.isInteger(n)) return n;
      break;
    case "string":
      const s = e.findName(n);
      if (s !== void 0) return s.no;
      if (a) return SR;
      break;
  }
  throw new Error(`cannot decode enum ${e.typeName} from JSON: ${Ks(n)}`);
}
function TOe(e) {
  return e.repeated || e.kind == "map" ? !0 : !(e.oneof || e.kind == "message" || e.opt || e.req);
}
function U7(e, n, a) {
  if (e.kind == "map") {
    Ra(typeof n == "object" && n != null);
    const r = {},
      s = Object.entries(n);
    switch (e.V.kind) {
      case "scalar":
        for (const [i, l] of s) r[i.toString()] = yR(e.V.T, l);
        break;
      case "message":
        for (const [i, l] of s) r[i.toString()] = l.toJson(a);
        break;
      case "enum":
        const o = e.V.T;
        for (const [i, l] of s) r[i.toString()] = BP(o, l, a.enumAsInteger);
        break;
    }
    return a.emitDefaultValues || s.length > 0 ? r : void 0;
  }
  if (e.repeated) {
    Ra(Array.isArray(n));
    const r = [];
    switch (e.kind) {
      case "scalar":
        for (let s = 0; s < n.length; s++) r.push(yR(e.T, n[s]));
        break;
      case "enum":
        for (let s = 0; s < n.length; s++) r.push(BP(e.T, n[s], a.enumAsInteger));
        break;
      case "message":
        for (let s = 0; s < n.length; s++) r.push(n[s].toJson(a));
        break;
    }
    return a.emitDefaultValues || r.length > 0 ? r : void 0;
  }
  switch (e.kind) {
    case "scalar":
      return yR(e.T, n);
    case "enum":
      return BP(e.T, n, a.enumAsInteger);
    case "message":
      return O7(e.T, n).toJson(a);
  }
}
function BP(e, n, a) {
  return Ra(typeof n == "number"), e.typeName == "google.protobuf.NullValue" ? null : a ? n : e.findNumber(n)?.name ?? n;
}
function yR(e, n) {
  switch (e) {
    case ae.INT32:
    case ae.SFIXED32:
    case ae.SINT32:
    case ae.FIXED32:
    case ae.UINT32:
      return Ra(typeof n == "number"), n;
    case ae.FLOAT:
    case ae.DOUBLE:
      return Ra(typeof n == "number"), Number.isNaN(n) ? "NaN" : n === Number.POSITIVE_INFINITY ? "Infinity" : n === Number.NEGATIVE_INFINITY ? "-Infinity" : n;
    case ae.STRING:
      return Ra(typeof n == "string"), n;
    case ae.BOOL:
      return Ra(typeof n == "boolean"), n;
    case ae.UINT64:
    case ae.FIXED64:
    case ae.INT64:
    case ae.SFIXED64:
    case ae.SINT64:
      return Ra(typeof n == "bigint" || typeof n == "string" || typeof n == "number"), n.toString();
    case ae.BYTES:
      return Ra(n instanceof Uint8Array), C7.enc(n);
  }
}
T(), T();
var Qt = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(Qt || {}),
  gOe = class {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let e = 0;
      for (let r = 0; r < this.chunks.length; r++) e += this.chunks[r].length;
      let n = new Uint8Array(e),
        a = 0;
      for (let r = 0; r < this.chunks.length; r++) n.set(this.chunks[r], a), a += this.chunks[r].length;
      return this.chunks = [], n;
    }
    fork() {
      return this.stack.push({
        chunks: this.chunks,
        buf: this.buf
      }), this.chunks = [], this.buf = [], this;
    }
    join() {
      let e = this.finish(),
        n = this.stack.pop();
      if (!n) throw new Error("invalid state, fork stack empty");
      return this.chunks = n.chunks, this.buf = n.buf, this.uint32(e.byteLength), this.raw(e);
    }
    tag(e, n) {
      return this.uint32((e << 3 | n) >>> 0);
    }
    raw(e) {
      return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
    }
    uint32(e) {
      for (wP(e); e > 127;) this.buf.push(e & 127 | 128), e = e >>> 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return hR(e), R7(e, this.buf), this;
    }
    bool(e) {
      return this.buf.push(e ? 1 : 0), this;
    }
    bytes(e) {
      return this.uint32(e.byteLength), this.raw(e);
    }
    string(e) {
      let n = this.textEncoder.encode(e);
      return this.uint32(n.byteLength), this.raw(n);
    }
    float(e) {
      u7(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setFloat32(0, e, !0), this.raw(n);
    }
    double(e) {
      let n = new Uint8Array(8);
      return new DataView(n.buffer).setFloat64(0, e, !0), this.raw(n);
    }
    fixed32(e) {
      wP(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setUint32(0, e, !0), this.raw(n);
    }
    sfixed32(e) {
      hR(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setInt32(0, e, !0), this.raw(n);
    }
    sint32(e) {
      return hR(e), e = (e << 1 ^ e >> 31) >>> 0, R7(e, this.buf), this;
    }
    sfixed64(e) {
      let n = new Uint8Array(8),
        a = new DataView(n.buffer),
        r = wa.enc(e);
      return a.setInt32(0, r.lo, !0), a.setInt32(4, r.hi, !0), this.raw(n);
    }
    fixed64(e) {
      let n = new Uint8Array(8),
        a = new DataView(n.buffer),
        r = wa.uEnc(e);
      return a.setInt32(0, r.lo, !0), a.setInt32(4, r.hi, !0), this.raw(n);
    }
    int64(e) {
      let n = wa.enc(e);
      return LP(n.lo, n.hi, this.buf), this;
    }
    sint64(e) {
      let n = wa.enc(e),
        a = n.hi >> 31,
        r = n.lo << 1 ^ a,
        s = (n.hi << 1 | n.lo >>> 31) ^ a;
      return LP(r, s, this.buf), this;
    }
    uint64(e) {
      let n = wa.uEnc(e);
      return LP(n.lo, n.hi, this.buf), this;
    }
  },
  kOe = class {
    constructor(e, n) {
      this.varint64 = nOe, this.uint32 = rOe, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = n ?? new TextDecoder();
    }
    tag() {
      let e = this.uint32(),
        n = e >>> 3,
        a = e & 7;
      if (n <= 0 || a < 0 || a > 5) throw new Error("illegal tag: field no " + n + " wire type " + a);
      return [n, a];
    }
    skip(e, n) {
      let a = this.pos;
      switch (e) {
        case 0:
          for (; this.buf[this.pos++] & 128;);
          break;
        case 1:
          this.pos += 4;
        case 5:
          this.pos += 4;
          break;
        case 2:
          let r = this.uint32();
          this.pos += r;
          break;
        case 3:
          for (;;) {
            const [s, o] = this.tag();
            if (o === 4) {
              if (n !== void 0 && s !== n) throw new Error("invalid end group tag");
              break;
            }
            this.skip(o, s);
          }
          break;
        default:
          throw new Error("cant skip wire type " + e);
      }
      return this.assertBounds(), this.buf.subarray(a, this.pos);
    }
    assertBounds() {
      if (this.pos > this.len) throw new RangeError("premature EOF");
    }
    int32() {
      return this.uint32() | 0;
    }
    sint32() {
      let e = this.uint32();
      return e >>> 1 ^ -(e & 1);
    }
    int64() {
      return wa.dec(...this.varint64());
    }
    uint64() {
      return wa.uDec(...this.varint64());
    }
    sint64() {
      let [e, n] = this.varint64(),
        a = -(e & 1);
      return e = (e >>> 1 | (n & 1) << 31) ^ a, n = n >>> 1 ^ a, wa.dec(e, n);
    }
    bool() {
      let [e, n] = this.varint64();
      return e !== 0 || n !== 0;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
      return wa.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return wa.dec(this.sfixed32(), this.sfixed32());
    }
    float() {
      return this.view.getFloat32((this.pos += 4) - 4, !0);
    }
    double() {
      return this.view.getFloat64((this.pos += 8) - 8, !0);
    }
    bytes() {
      let e = this.uint32(),
        n = this.pos;
      return this.pos += e, this.assertBounds(), this.buf.subarray(n, n + e);
    }
    string() {
      return this.textDecoder.decode(this.bytes());
    }
  },
  Kd = Symbol("@bufbuild/protobuf/unknown-fields"),
  w7 = {
    readUnknownFields: !0,
    readerFactory: e => new kOe(e)
  },
  L7 = {
    writeUnknownFields: !0,
    writerFactory: () => new gOe()
  };
function vOe(e) {
  return e ? {
    ...w7,
    ...e
  } : w7;
}
function hOe(e) {
  return e ? {
    ...L7,
    ...e
  } : L7;
}
function fOe() {
  return {
    makeReadOptions: vOe,
    makeWriteOptions: hOe,
    listUnknownFields(e) {
      return e[Kd] ?? [];
    },
    discardUnknownFields(e) {
      delete e[Kd];
    },
    writeUnknownFields(e, n) {
      const r = e[Kd];
      if (r) for (const s of r) n.tag(s.no, s.wireType).raw(s.data);
    },
    onUnknownField(e, n, a, r) {
      const s = e;
      Array.isArray(s[Kd]) || (s[Kd] = []), s[Kd].push({
        no: n,
        wireType: a,
        data: new Uint8Array(r)
      });
    },
    readMessage(e, n, a, r, s) {
      const o = e.getType(),
        i = s ? n.len : n.pos + a;
      let l, m;
      for (; n.pos < i && ([l, m] = n.tag(), !(s === !0 && m == Qt.EndGroup));) {
        const d = o.fields.find(l);
        if (!d) {
          const u = n.skip(m, l);
          r.readUnknownFields && this.onUnknownField(e, l, m, u);
          continue;
        }
        G7(e, n, d, m, r);
      }
      if (s && (m != Qt.EndGroup || l !== a)) throw new Error("invalid end group tag");
    },
    readField: G7,
    writeMessage(e, n, a) {
      const r = e.getType();
      for (const s of r.fields.byNumber()) {
        if (!N7(s, e)) {
          if (s.req) throw new Error(`cannot encode field ${r.typeName}.${s.name} to binary: required field not set`);
          continue;
        }
        const o = s.oneof ? e[s.oneof.localName].value : e[s.localName];
        x7(s, o, n, a);
      }
      return a.writeUnknownFields && this.writeUnknownFields(e, n), n;
    },
    writeField(e, n, a, r) {
      n !== void 0 && x7(e, n, a, r);
    }
  };
}
function G7(e, n, a, r, s) {
  let {
    repeated: o,
    localName: i
  } = a;
  switch (a.oneof && (e = e[a.oneof.localName], e.case != i && delete e.value, e.case = i, i = "value"), a.kind) {
    case "scalar":
    case "enum":
      const l = a.kind == "enum" ? ae.INT32 : a.T;
      let m = IR;
      if (a.kind == "scalar" && a.L > 0 && (m = ROe), o) {
        let _ = e[i];
        if (r == Qt.LengthDelimited && l != ae.STRING && l != ae.BYTES) {
          let v = n.uint32() + n.pos;
          for (; n.pos < v;) _.push(m(n, l));
        } else _.push(m(n, l));
      } else e[i] = m(n, l);
      break;
    case "message":
      const d = a.T;
      o ? e[i].push(CR(n, new d(), s, a)) : fm(e[i]) ? CR(n, e[i], s, a) : (e[i] = CR(n, new d(), s, a), d.fieldWrapper && !a.oneof && !a.repeated && (e[i] = d.fieldWrapper.unwrapField(e[i])));
      break;
    case "map":
      let [u, p] = EOe(a, n, s);
      e[i][u] = p;
      break;
  }
}
function CR(e, n, a, r) {
  const s = n.getType().runtime.bin,
    o = r?.delimited;
  return s.readMessage(n, e, o ? r.no : e.uint32(), a, o), n;
}
function EOe(e, n, a) {
  const r = n.uint32(),
    s = n.pos + r;
  let o, i;
  for (; n.pos < s;) {
    const [l] = n.tag();
    switch (l) {
      case 1:
        o = IR(n, e.K);
        break;
      case 2:
        switch (e.V.kind) {
          case "scalar":
            i = IR(n, e.V.T);
            break;
          case "enum":
            i = n.int32();
            break;
          case "message":
            i = CR(n, new e.V.T(), a, void 0);
            break;
        }
        break;
    }
  }
  if (o === void 0 && (o = Wd(e.K, hm.BIGINT)), typeof o != "string" && typeof o != "number" && (o = o.toString()), i === void 0) switch (e.V.kind) {
    case "scalar":
      i = Wd(e.V.T, hm.BIGINT);
      break;
    case "enum":
      i = e.V.T.values[0].no;
      break;
    case "message":
      i = new e.V.T();
      break;
  }
  return [o, i];
}
function ROe(e, n) {
  const a = IR(e, n);
  return typeof a == "bigint" ? a.toString() : a;
}
function IR(e, n) {
  switch (n) {
    case ae.STRING:
      return e.string();
    case ae.BOOL:
      return e.bool();
    case ae.DOUBLE:
      return e.double();
    case ae.FLOAT:
      return e.float();
    case ae.INT32:
      return e.int32();
    case ae.INT64:
      return e.int64();
    case ae.UINT64:
      return e.uint64();
    case ae.FIXED64:
      return e.fixed64();
    case ae.BYTES:
      return e.bytes();
    case ae.FIXED32:
      return e.fixed32();
    case ae.SFIXED32:
      return e.sfixed32();
    case ae.SFIXED64:
      return e.sfixed64();
    case ae.SINT64:
      return e.sint64();
    case ae.UINT32:
      return e.uint32();
    case ae.SINT32:
      return e.sint32();
  }
}
function x7(e, n, a, r) {
  Ra(n !== void 0);
  const s = e.repeated;
  switch (e.kind) {
    case "scalar":
    case "enum":
      let o = e.kind == "enum" ? ae.INT32 : e.T;
      if (s) {
        if (Ra(Array.isArray(n)), e.packed) yOe(a, o, e.no, n);else for (const i of n) z_(a, o, e.no, i);
      } else z_(a, o, e.no, n);
      break;
    case "message":
      if (s) {
        Ra(Array.isArray(n));
        for (const i of n) B7(a, r, e, i);
      } else B7(a, r, e, n);
      break;
    case "map":
      Ra(typeof n == "object" && n != null);
      for (const [i, l] of Object.entries(n)) SOe(a, r, e, i, l);
      break;
  }
}
function SOe(e, n, a, r, s) {
  e.tag(a.no, Qt.LengthDelimited), e.fork();
  let o = r;
  switch (a.K) {
    case ae.INT32:
    case ae.FIXED32:
    case ae.UINT32:
    case ae.SFIXED32:
    case ae.SINT32:
      o = Number.parseInt(r);
      break;
    case ae.BOOL:
      Ra(r == "true" || r == "false"), o = r == "true";
      break;
  }
  switch (z_(e, a.K, 1, o), a.V.kind) {
    case "scalar":
      z_(e, a.V.T, 2, s);
      break;
    case "enum":
      z_(e, ae.INT32, 2, s);
      break;
    case "message":
      Ra(s !== void 0), e.tag(2, Qt.LengthDelimited).bytes(s.toBinary(n));
      break;
  }
  e.join();
}
function B7(e, n, a, r) {
  const s = O7(a.T, r);
  a.delimited ? e.tag(a.no, Qt.StartGroup).raw(s.toBinary(n)).tag(a.no, Qt.EndGroup) : e.tag(a.no, Qt.LengthDelimited).bytes(s.toBinary(n));
}
function z_(e, n, a, r) {
  Ra(r !== void 0);
  let [s, o] = F7(n);
  e.tag(a, s)[o](r);
}
function yOe(e, n, a, r) {
  if (!r.length) return;
  e.tag(a, Qt.LengthDelimited).fork();
  let [, s] = F7(n);
  for (let o = 0; o < r.length; o++) e[s](r[o]);
  e.join();
}
function F7(e) {
  let n = Qt.Varint;
  switch (e) {
    case ae.BYTES:
    case ae.STRING:
      n = Qt.LengthDelimited;
      break;
    case ae.DOUBLE:
    case ae.FIXED64:
    case ae.SFIXED64:
      n = Qt.Bit64;
      break;
    case ae.FIXED32:
    case ae.SFIXED32:
    case ae.FLOAT:
      n = Qt.Bit32;
      break;
  }
  const a = ae[e].toLowerCase();
  return [n, a];
}
T();