var TWO_PWR_32_DBL = 4294967296;
function int64FromString(e) {
  const a = e[0] === "-";
  a && (e = e.slice(1));
  const n = 1e6;
  let t = 0,
    s = 0;
  function r(o, i) {
    const l = Number(e.slice(o, i));
    s *= n, t = t * n + l, t >= TWO_PWR_32_DBL && (s = s + (t / TWO_PWR_32_DBL | 0), t = t % TWO_PWR_32_DBL);
  }
  return r(-24, -18), r(-18, -12), r(-12, -6), r(-6), a ? negate(t, s) : newBits(t, s);
}
function int64ToString(e, a) {
  let n = newBits(e, a);
  const t = n.hi & 2147483648;
  t && (n = negate(n.lo, n.hi));
  const s = uInt64ToString(n.lo, n.hi);
  return t ? "-" + s : s;
}
function uInt64ToString(e, a) {
  if ({
    lo: e,
    hi: a
  } = toUnsigned(e, a), a <= 2097151) return String(TWO_PWR_32_DBL * a + e);
  const n = e & 16777215,
    t = (e >>> 24 | a << 8) & 16777215,
    s = a >> 16 & 65535;
  let r = n + t * 6777216 + s * 6710656,
    o = t + s * 8147497,
    i = s * 2;
  const l = 1e7;
  return r >= l && (o += Math.floor(r / l), r %= l), o >= l && (i += Math.floor(o / l), o %= l), i.toString() + decimalFrom1e7WithLeadingZeros(o) + decimalFrom1e7WithLeadingZeros(r);
}
function toUnsigned(e, a) {
  return {
    lo: e >>> 0,
    hi: a >>> 0
  };
}
function newBits(e, a) {
  return {
    lo: e | 0,
    hi: a | 0
  };
}
function negate(e, a) {
  return a = ~a, e ? e = ~e + 1 : a += 1, newBits(e, a);
}
var decimalFrom1e7WithLeadingZeros = e => {
  const a = String(e);
  return "0000000".slice(a.length) + a;
};
function varint32write(e, a) {
  if (e >= 0) {
    for (; e > 127;) a.push(e & 127 | 128), e = e >>> 7;
    a.push(e);
  } else {
    for (let n = 0; n < 9; n++) a.push(e & 127 | 128), e = e >> 7;
    a.push(1);
  }
}
function varint32read() {
  let e = this.buf[this.pos++],
    a = e & 127;
  if ((e & 128) == 0) return this.assertBounds(), a;
  if (e = this.buf[this.pos++], a |= (e & 127) << 7, (e & 128) == 0) return this.assertBounds(), a;
  if (e = this.buf[this.pos++], a |= (e & 127) << 14, (e & 128) == 0) return this.assertBounds(), a;
  if (e = this.buf[this.pos++], a |= (e & 127) << 21, (e & 128) == 0) return this.assertBounds(), a;
  e = this.buf[this.pos++], a |= (e & 15) << 28;
  for (let n = 5; (e & 128) !== 0 && n < 10; n++) e = this.buf[this.pos++];
  if ((e & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), a >>> 0;
}
function makeInt64Support() {
  const e = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const s = BigInt("-9223372036854775808"),
      r = BigInt("9223372036854775807"),
      o = BigInt("0"),
      i = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(l) {
        const m = typeof l == "bigint" ? l : BigInt(l);
        if (m > r || m < s) throw new Error(`int64 invalid: ${l}`);
        return m;
      },
      uParse(l) {
        const m = typeof l == "bigint" ? l : BigInt(l);
        if (m > i || m < o) throw new Error(`uint64 invalid: ${l}`);
        return m;
      },
      enc(l) {
        return e.setBigInt64(0, this.parse(l), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      uEnc(l) {
        return e.setBigInt64(0, this.uParse(l), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      dec(l, m) {
        return e.setInt32(0, l, !0), e.setInt32(4, m, !0), e.getBigInt64(0, !0);
      },
      uDec(l, m) {
        return e.setInt32(0, l, !0), e.setInt32(4, m, !0), e.getBigUint64(0, !0);
      }
    };
  }
  const n = s => assert2(/^-?[0-9]+$/.test(s), `int64 invalid: ${s}`),
    t = s => assert2(/^[0-9]+$/.test(s), `uint64 invalid: ${s}`);
  return {
    zero: "0",
    supported: !1,
    parse(s) {
      return typeof s != "string" && (s = s.toString()), n(s), s;
    },
    uParse(s) {
      return typeof s != "string" && (s = s.toString()), t(s), s;
    },
    enc(s) {
      return typeof s != "string" && (s = s.toString()), n(s), int64FromString(s);
    },
    uEnc(s) {
      return typeof s != "string" && (s = s.toString()), t(s), int64FromString(s);
    },
    dec(s, r) {
      return int64ToString(s, r);
    },
    uDec(s, r) {
      return uInt64ToString(s, r);
    }
  };
}
var protoInt64 = makeInt64Support(),
  ScalarType = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(ScalarType || {}),
  LongType = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(LongType || {});
function scalarEquals(e, a, n) {
  if (a === n) return !0;
  if (e == ScalarType.BYTES) {
    if (!(a instanceof Uint8Array) || !(n instanceof Uint8Array) || a.length !== n.length) return !1;
    for (let t = 0; t < a.length; t++) if (a[t] !== n[t]) return !1;
    return !0;
  }
  switch (e) {
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return a == n;
  }
  return !1;
}
function scalarZeroValue(e, a) {
  switch (e) {
    case ScalarType.BOOL:
      return !1;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return a == 0 ? protoInt64.zero : "0";
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return 0;
    case ScalarType.BYTES:
      return new Uint8Array(0);
    case ScalarType.STRING:
      return "";
    default:
      return 0;
  }
}
function isScalarZeroValue(e, a) {
  switch (e) {
    case ScalarType.BOOL:
      return a === !1;
    case ScalarType.STRING:
      return a === "";
    case ScalarType.BYTES:
      return a instanceof Uint8Array && !a.byteLength;
    default:
      return a == 0;
  }
}
function makeExtension(e, a, n, t) {
  let s;
  return {
    typeName: a,
    extendee: n,
    get field() {
      if (!s) {
        const r = typeof t == "function" ? t() : t;
        r.name = a.split(".").pop(), r.jsonName = `[${a}]`, s = e.util.newFieldList([r]).list()[0];
      }
      return s;
    },
    runtime: e
  };
}
function createExtensionContainer(e) {
  const a = e.field.localName,
    n = Object.create(null);
  return n[a] = initExtensionField(e), [n, () => n[a]];
}
function initExtensionField(e) {
  const a = e.field;
  if (a.repeated) return [];
  if (a.default !== void 0) return a.default;
  switch (a.kind) {
    case "enum":
      return a.T.values[0].no;
    case "scalar":
      return scalarZeroValue(a.T, a.L);
    case "message":
      const n = a.T,
        t = new n();
      return n.fieldWrapper ? n.fieldWrapper.unwrapField(t) : t;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function filterUnknownFields(e, a) {
  if (!a.repeated && (a.kind == "enum" || a.kind == "scalar")) {
    for (let n = e.length - 1; n >= 0; --n) if (e[n].no == a.no) return [e[n]];
    return [];
  }
  return e.filter(n => n.no === a.no);
}
var encTable = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
  decTable = [];
for (let e = 0; e < encTable.length; e++) decTable[encTable[e].charCodeAt(0)] = e;
decTable[45] = encTable.indexOf("+"), decTable[95] = encTable.indexOf("/");
var protoBase64 = {
  dec(e) {
    let a = e.length * 3 / 4;
    e[e.length - 2] == "=" ? a -= 2 : e[e.length - 1] == "=" && (a -= 1);
    let n = new Uint8Array(a),
      t = 0,
      s = 0,
      r,
      o = 0;
    for (let i = 0; i < e.length; i++) {
      if (r = decTable[e.charCodeAt(i)], r === void 0) switch (e[i]) {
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
          o = r, s = 1;
          break;
        case 1:
          n[t++] = o << 2 | (r & 48) >> 4, o = r, s = 2;
          break;
        case 2:
          n[t++] = (o & 15) << 4 | (r & 60) >> 2, o = r, s = 3;
          break;
        case 3:
          n[t++] = (o & 3) << 6 | r, s = 0;
          break;
      }
    }
    if (s == 1) throw Error("invalid base64 string.");
    return n.subarray(0, t);
  },
  enc(e) {
    let a = "",
      n = 0,
      t,
      s = 0;
    for (let r = 0; r < e.length; r++) switch (t = e[r], n) {
      case 0:
        a += encTable[t >> 2], s = (t & 3) << 4, n = 1;
        break;
      case 1:
        a += encTable[s | t >> 4], s = (t & 15) << 2, n = 2;
        break;
      case 2:
        a += encTable[s | t >> 6], a += encTable[t & 63], n = 0;
        break;
    }
    return n && (a += encTable[s], a += "=", n == 1 && (a += "=")), a;
  }
};
function getExtension(e, a, n) {
  assertExtendee(a, e);
  const t = a.runtime.bin.makeReadOptions(n),
    s = filterUnknownFields(e.getType().runtime.bin.listUnknownFields(e), a.field),
    [r, o] = createExtensionContainer(a);
  for (const i of s) a.runtime.bin.readField(r, t.readerFactory(i.data), a.field, i.wireType, t);
  return o();
}
function setExtension(e, a, n, t) {
  assertExtendee(a, e);
  const s = a.runtime.bin.makeReadOptions(t),
    r = a.runtime.bin.makeWriteOptions(t);
  if (hasExtension(e, a)) {
    const m = e.getType().runtime.bin.listUnknownFields(e).filter(d => d.no != a.field.no);
    e.getType().runtime.bin.discardUnknownFields(e);
    for (const d of m) e.getType().runtime.bin.onUnknownField(e, d.no, d.wireType, d.data);
  }
  const o = r.writerFactory();
  let i = a.field;
  !i.opt && !i.repeated && (i.kind == "enum" || i.kind == "scalar") && (i = {
    ...a.field,
    opt: !0
  }), a.runtime.bin.writeField(i, n, o, r);
  const l = s.readerFactory(o.finish());
  for (; l.pos < l.len;) {
    const [m, d] = l.tag(),
      c = l.skip(d, m);
    e.getType().runtime.bin.onUnknownField(e, m, d, c);
  }
}
function hasExtension(e, a) {
  const n = e.getType();
  return a.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(t => t.no == a.field.no);
}
function assertExtendee(e, a) {
  assert2(e.extendee.typeName == a.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
function isFieldSet(e, a) {
  const n = e.localName;
  if (e.repeated) return a[n].length > 0;
  if (e.oneof) return a[e.oneof.localName].case === n;
  switch (e.kind) {
    case "enum":
    case "scalar":
      return e.opt || e.req ? a[n] !== void 0 : e.kind == "enum" ? a[n] !== e.T.values[0].no : !isScalarZeroValue(e.T, a[n]);
    case "message":
      return a[n] !== void 0;
    case "map":
      return Object.keys(a[n]).length > 0;
  }
}
function clearField(e, a) {
  const n = e.localName,
    t = !e.opt && !e.req;
  if (e.repeated) a[n] = [];else if (e.oneof) a[e.oneof.localName] = {
    case: void 0
  };else switch (e.kind) {
    case "map":
      a[n] = {};
      break;
    case "enum":
      a[n] = t ? e.T.values[0].no : void 0;
      break;
    case "scalar":
      a[n] = t ? scalarZeroValue(e.T, e.L) : void 0;
      break;
    case "message":
      a[n] = void 0;
      break;
  }
}
function isMessage(e, a) {
  if (e === null || typeof e != "object" || !Object.getOwnPropertyNames(Message.prototype).every(t => t in e && typeof e[t] == "function")) return !1;
  const n = e.getType();
  return n === null || typeof n != "function" || !("typeName" in n) || typeof n.typeName != "string" ? !1 : a === void 0 ? !0 : n.typeName == a.typeName;
}
function wrapField(e, a) {
  const n = isMessage(a);
  return !n && !e.fieldWrapper ? new e(a) : n || !e.fieldWrapper ? a : e.fieldWrapper.wrapField(a);
}
var wktWrapperToScalarType = {
    "google.protobuf.DoubleValue": ScalarType.DOUBLE,
    "google.protobuf.FloatValue": ScalarType.FLOAT,
    "google.protobuf.Int64Value": ScalarType.INT64,
    "google.protobuf.UInt64Value": ScalarType.UINT64,
    "google.protobuf.Int32Value": ScalarType.INT32,
    "google.protobuf.UInt32Value": ScalarType.UINT32,
    "google.protobuf.BoolValue": ScalarType.BOOL,
    "google.protobuf.StringValue": ScalarType.STRING,
    "google.protobuf.BytesValue": ScalarType.BYTES
  },
  jsonReadDefaults = {
    ignoreUnknownFields: !1
  },
  jsonWriteDefaults = {
    emitDefaultValues: !1,
    enumAsInteger: !1,
    useProtoFieldName: !1,
    prettySpaces: 0
  };
function makeReadOptions(e) {
  return e ? {
    ...jsonReadDefaults,
    ...e
  } : jsonReadDefaults;
}
function makeWriteOptions(e) {
  return e ? {
    ...jsonWriteDefaults,
    ...e
  } : jsonWriteDefaults;
}
var tokenNull = Symbol(),
  tokenIgnoredUnknownEnum = Symbol();
function makeJsonFormat() {
  return {
    makeReadOptions,
    makeWriteOptions,
    readMessage(e, a, n, t) {
      if (a == null || Array.isArray(a) || typeof a != "object") throw new Error(`cannot decode message ${e.typeName} from JSON: ${debugJsonValue(a)}`);
      t = t ?? new e();
      const s = new Map(),
        r = n.typeRegistry;
      for (const [o, i] of Object.entries(a)) {
        const l = e.fields.findJsonName(o);
        if (l) {
          if (l.oneof) {
            if (i === null && l.kind == "scalar") continue;
            const m = s.get(l.oneof);
            if (m !== void 0) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${l.oneof.name}" present: "${m}", "${o}"`);
            s.set(l.oneof, o);
          }
          readField(t, i, l, n, e);
        } else {
          let m = !1;
          if (r?.findExtension && o.startsWith("[") && o.endsWith("]")) {
            const d = r.findExtension(o.substring(1, o.length - 1));
            if (d && d.extendee.typeName == e.typeName) {
              m = !0;
              const [c, u] = createExtensionContainer(d);
              readField(c, i, d.field, n, d), setExtension(t, d, u(), n);
            }
          }
          if (!m && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${o}" is unknown`);
        }
      }
      return t;
    },
    writeMessage(e, a) {
      const n = e.getType(),
        t = {};
      let s;
      try {
        for (s of n.fields.byNumber()) {
          if (!isFieldSet(s, e)) {
            if (s.req) throw "required field not set";
            if (!a.emitDefaultValues || !canEmitFieldDefaultValue(s)) continue;
          }
          const o = s.oneof ? e[s.oneof.localName].value : e[s.localName],
            i = writeField(s, o, a);
          i !== void 0 && (t[a.useProtoFieldName ? s.name : s.jsonName] = i);
        }
        const r = a.typeRegistry;
        if (r?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
          const i = r.findExtensionFor(n.typeName, o.no);
          if (i && hasExtension(e, i)) {
            const l = getExtension(e, i, a),
              m = writeField(i.field, l, a);
            m !== void 0 && (t[i.field.jsonName] = m);
          }
        }
      } catch (r) {
        const o = s ? `cannot encode field ${n.typeName}.${s.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
          i = r instanceof Error ? r.message : String(r);
        throw new Error(o + (i.length > 0 ? `: ${i}` : ""));
      }
      return t;
    },
    readScalar(e, a, n) {
      return readScalar(e, a, n ?? LongType.BIGINT, !0);
    },
    writeScalar(e, a, n) {
      if (a !== void 0 && (n || isScalarZeroValue(e, a))) return writeScalar(e, a);
    },
    debug: debugJsonValue
  };
}
function debugJsonValue(e) {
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
function readField(e, a, n, t, s) {
  let r = n.localName;
  if (n.repeated) {
    if (assert2(n.kind != "map"), a === null) return;
    if (!Array.isArray(a)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${debugJsonValue(a)}`);
    const o = e[r];
    for (const i of a) {
      if (i === null) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${debugJsonValue(i)}`);
      switch (n.kind) {
        case "message":
          o.push(n.T.fromJson(i, t));
          break;
        case "enum":
          const l = readEnum(n.T, i, t.ignoreUnknownFields, !0);
          l !== tokenIgnoredUnknownEnum && o.push(l);
          break;
        case "scalar":
          try {
            o.push(readScalar(n.T, i, n.L, !0));
          } catch (m) {
            let d = `cannot decode field ${s.typeName}.${n.name} from JSON: ${debugJsonValue(i)}`;
            throw m instanceof Error && m.message.length > 0 && (d += `: ${m.message}`), new Error(d);
          }
          break;
      }
    }
  } else if (n.kind == "map") {
    if (a === null) return;
    if (typeof a != "object" || Array.isArray(a)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${debugJsonValue(a)}`);
    const o = e[r];
    for (const [i, l] of Object.entries(a)) {
      if (l === null) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: map value null`);
      let m;
      try {
        m = readMapKey(n.K, i);
      } catch (d) {
        let c = `cannot decode map key for field ${s.typeName}.${n.name} from JSON: ${debugJsonValue(a)}`;
        throw d instanceof Error && d.message.length > 0 && (c += `: ${d.message}`), new Error(c);
      }
      switch (n.V.kind) {
        case "message":
          o[m] = n.V.T.fromJson(l, t);
          break;
        case "enum":
          const d = readEnum(n.V.T, l, t.ignoreUnknownFields, !0);
          d !== tokenIgnoredUnknownEnum && (o[m] = d);
          break;
        case "scalar":
          try {
            o[m] = readScalar(n.V.T, l, LongType.BIGINT, !0);
          } catch (c) {
            let u = `cannot decode map value for field ${s.typeName}.${n.name} from JSON: ${debugJsonValue(a)}`;
            throw c instanceof Error && c.message.length > 0 && (u += `: ${c.message}`), new Error(u);
          }
          break;
      }
    }
  } else switch (n.oneof && (e = e[n.oneof.localName] = {
    case: r
  }, r = "value"), n.kind) {
    case "message":
      const o = n.T;
      if (a === null && o.typeName != "google.protobuf.Value") return;
      let i = e[r];
      isMessage(i) ? i.fromJson(a, t) : (e[r] = i = o.fromJson(a, t), o.fieldWrapper && !n.oneof && (e[r] = o.fieldWrapper.unwrapField(i)));
      break;
    case "enum":
      const l = readEnum(n.T, a, t.ignoreUnknownFields, !1);
      switch (l) {
        case tokenNull:
          clearField(n, e);
          break;
        case tokenIgnoredUnknownEnum:
          break;
        default:
          e[r] = l;
          break;
      }
      break;
    case "scalar":
      try {
        const m = readScalar(n.T, a, n.L, !1);
        switch (m) {
          case tokenNull:
            clearField(n, e);
            break;
          default:
            e[r] = m;
            break;
        }
      } catch (m) {
        let d = `cannot decode field ${s.typeName}.${n.name} from JSON: ${debugJsonValue(a)}`;
        throw m instanceof Error && m.message.length > 0 && (d += `: ${m.message}`), new Error(d);
      }
      break;
  }
}
function readMapKey(e, a) {
  if (e === ScalarType.BOOL) switch (a) {
    case "true":
      a = !0;
      break;
    case "false":
      a = !1;
      break;
  }
  return readScalar(e, a, LongType.BIGINT, !0).toString();
}
function readScalar(e, a, n, t) {
  if (a === null) return t ? scalarZeroValue(e, n) : tokenNull;
  switch (e) {
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      if (a === "NaN") return Number.NaN;
      if (a === "Infinity") return Number.POSITIVE_INFINITY;
      if (a === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (a === "" || typeof a == "string" && a.trim().length !== a.length || typeof a != "string" && typeof a != "number") break;
      const s = Number(a);
      if (Number.isNaN(s) || !Number.isFinite(s)) break;
      return e == ScalarType.FLOAT && assertFloat32(s), s;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.UINT32:
      let r;
      if (typeof a == "number" ? r = a : typeof a == "string" && a.length > 0 && a.trim().length === a.length && (r = Number(a)), r === void 0) break;
      return e == ScalarType.UINT32 || e == ScalarType.FIXED32 ? assertUInt32(r) : assertInt32(r), r;
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (typeof a != "number" && typeof a != "string") break;
      const o = protoInt64.parse(a);
      return n ? o.toString() : o;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if (typeof a != "number" && typeof a != "string") break;
      const i = protoInt64.uParse(a);
      return n ? i.toString() : i;
    case ScalarType.BOOL:
      if (typeof a != "boolean") break;
      return a;
    case ScalarType.STRING:
      if (typeof a != "string") break;
      try {
        encodeURIComponent(a);
      } catch {
        throw new Error("invalid UTF8");
      }
      return a;
    case ScalarType.BYTES:
      if (a === "") return new Uint8Array(0);
      if (typeof a != "string") break;
      return protoBase64.dec(a);
  }
  throw new Error();
}
function readEnum(e, a, n, t) {
  if (a === null) return e.typeName == "google.protobuf.NullValue" ? 0 : t ? e.values[0].no : tokenNull;
  switch (typeof a) {
    case "number":
      if (Number.isInteger(a)) return a;
      break;
    case "string":
      const s = e.findName(a);
      if (s !== void 0) return s.no;
      if (n) return tokenIgnoredUnknownEnum;
      break;
  }
  throw new Error(`cannot decode enum ${e.typeName} from JSON: ${debugJsonValue(a)}`);
}
function canEmitFieldDefaultValue(e) {
  return e.repeated || e.kind == "map" ? !0 : !(e.oneof || e.kind == "message" || e.opt || e.req);
}
function writeField(e, a, n) {
  if (e.kind == "map") {
    assert2(typeof a == "object" && a != null);
    const t = {},
      s = Object.entries(a);
    switch (e.V.kind) {
      case "scalar":
        for (const [o, i] of s) t[o.toString()] = writeScalar(e.V.T, i);
        break;
      case "message":
        for (const [o, i] of s) t[o.toString()] = i.toJson(n);
        break;
      case "enum":
        const r = e.V.T;
        for (const [o, i] of s) t[o.toString()] = writeEnum(r, i, n.enumAsInteger);
        break;
    }
    return n.emitDefaultValues || s.length > 0 ? t : void 0;
  }
  if (e.repeated) {
    assert2(Array.isArray(a));
    const t = [];
    switch (e.kind) {
      case "scalar":
        for (let s = 0; s < a.length; s++) t.push(writeScalar(e.T, a[s]));
        break;
      case "enum":
        for (let s = 0; s < a.length; s++) t.push(writeEnum(e.T, a[s], n.enumAsInteger));
        break;
      case "message":
        for (let s = 0; s < a.length; s++) t.push(a[s].toJson(n));
        break;
    }
    return n.emitDefaultValues || t.length > 0 ? t : void 0;
  }
  switch (e.kind) {
    case "scalar":
      return writeScalar(e.T, a);
    case "enum":
      return writeEnum(e.T, a, n.enumAsInteger);
    case "message":
      return wrapField(e.T, a).toJson(n);
  }
}
function writeEnum(e, a, n) {
  return assert2(typeof a == "number"), e.typeName == "google.protobuf.NullValue" ? null : n ? a : e.findNumber(a)?.name ?? a;
}
function writeScalar(e, a) {
  switch (e) {
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      return assert2(typeof a == "number"), a;
    case ScalarType.FLOAT:
    case ScalarType.DOUBLE:
      return assert2(typeof a == "number"), Number.isNaN(a) ? "NaN" : a === Number.POSITIVE_INFINITY ? "Infinity" : a === Number.NEGATIVE_INFINITY ? "-Infinity" : a;
    case ScalarType.STRING:
      return assert2(typeof a == "string"), a;
    case ScalarType.BOOL:
      return assert2(typeof a == "boolean"), a;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return assert2(typeof a == "bigint" || typeof a == "string" || typeof a == "number"), a.toString();
    case ScalarType.BYTES:
      return assert2(a instanceof Uint8Array), protoBase64.enc(a);
  }
}
var WireType = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(WireType || {}),
  BinaryWriter = class {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let e = 0;
      for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
      let a = new Uint8Array(e),
        n = 0;
      for (let t = 0; t < this.chunks.length; t++) a.set(this.chunks[t], n), n += this.chunks[t].length;
      return this.chunks = [], a;
    }
    fork() {
      return this.stack.push({
        chunks: this.chunks,
        buf: this.buf
      }), this.chunks = [], this.buf = [], this;
    }
    join() {
      let e = this.finish(),
        a = this.stack.pop();
      if (!a) throw new Error("invalid state, fork stack empty");
      return this.chunks = a.chunks, this.buf = a.buf, this.uint32(e.byteLength), this.raw(e);
    }
    tag(e, a) {
      return this.uint32((e << 3 | a) >>> 0);
    }
    raw(e) {
      return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
    }
    uint32(e) {
      for (assertUInt32(e); e > 127;) this.buf.push(e & 127 | 128), e = e >>> 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return assertInt32(e), varint32write(e, this.buf), this;
    }
    bool(e) {
      return this.buf.push(e ? 1 : 0), this;
    }
    bytes(e) {
      return this.uint32(e.byteLength), this.raw(e);
    }
    string(e) {
      let a = this.textEncoder.encode(e);
      return this.uint32(a.byteLength), this.raw(a);
    }
    float(e) {
      assertFloat32(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setFloat32(0, e, !0), this.raw(a);
    }
    double(e) {
      let a = new Uint8Array(8);
      return new DataView(a.buffer).setFloat64(0, e, !0), this.raw(a);
    }
    fixed32(e) {
      assertUInt32(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setUint32(0, e, !0), this.raw(a);
    }
    sfixed32(e) {
      assertInt32(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setInt32(0, e, !0), this.raw(a);
    }
    sint32(e) {
      return assertInt32(e), e = (e << 1 ^ e >> 31) >>> 0, varint32write(e, this.buf), this;
    }
    sfixed64(e) {
      let a = new Uint8Array(8),
        n = new DataView(a.buffer),
        t = protoInt64.enc(e);
      return n.setInt32(0, t.lo, !0), n.setInt32(4, t.hi, !0), this.raw(a);
    }
    fixed64(e) {
      let a = new Uint8Array(8),
        n = new DataView(a.buffer),
        t = protoInt64.uEnc(e);
      return n.setInt32(0, t.lo, !0), n.setInt32(4, t.hi, !0), this.raw(a);
    }
    int64(e) {
      let a = protoInt64.enc(e);
      return varint64write(a.lo, a.hi, this.buf), this;
    }
    sint64(e) {
      let a = protoInt64.enc(e),
        n = a.hi >> 31,
        t = a.lo << 1 ^ n,
        s = (a.hi << 1 | a.lo >>> 31) ^ n;
      return varint64write(t, s, this.buf), this;
    }
    uint64(e) {
      let a = protoInt64.uEnc(e);
      return varint64write(a.lo, a.hi, this.buf), this;
    }
  },
  BinaryReader = class {
    constructor(e, a) {
      this.varint64 = varint64read, this.uint32 = varint32read, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = a ?? new TextDecoder();
    }
    tag() {
      let e = this.uint32(),
        a = e >>> 3,
        n = e & 7;
      if (a <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + a + " wire type " + n);
      return [a, n];
    }
    skip(e, a) {
      let n = this.pos;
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
          let t = this.uint32();
          this.pos += t;
          break;
        case 3:
          for (;;) {
            const [s, r] = this.tag();
            if (r === 4) {
              if (a !== void 0 && s !== a) throw new Error("invalid end group tag");
              break;
            }
            this.skip(r, s);
          }
          break;
        default:
          throw new Error("cant skip wire type " + e);
      }
      return this.assertBounds(), this.buf.subarray(n, this.pos);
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
      return protoInt64.dec(...this.varint64());
    }
    uint64() {
      return protoInt64.uDec(...this.varint64());
    }
    sint64() {
      let [e, a] = this.varint64(),
        n = -(e & 1);
      return e = (e >>> 1 | (a & 1) << 31) ^ n, a = a >>> 1 ^ n, protoInt64.dec(e, a);
    }
    bool() {
      let [e, a] = this.varint64();
      return e !== 0 || a !== 0;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
      return protoInt64.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return protoInt64.dec(this.sfixed32(), this.sfixed32());
    }
    float() {
      return this.view.getFloat32((this.pos += 4) - 4, !0);
    }
    double() {
      return this.view.getFloat64((this.pos += 8) - 8, !0);
    }
    bytes() {
      let e = this.uint32(),
        a = this.pos;
      return this.pos += e, this.assertBounds(), this.buf.subarray(a, a + e);
    }
    string() {
      return this.textDecoder.decode(this.bytes());
    }
  },
  unknownFieldsSymbol = Symbol("@bufbuild/protobuf/unknown-fields"),
  readDefaults = {
    readUnknownFields: !0,
    readerFactory: e => new BinaryReader(e)
  },
  writeDefaults = {
    writeUnknownFields: !0,
    writerFactory: () => new BinaryWriter()
  };
function makeReadOptions2(e) {
  return e ? {
    ...readDefaults,
    ...e
  } : readDefaults;
}
function makeWriteOptions2(e) {
  return e ? {
    ...writeDefaults,
    ...e
  } : writeDefaults;
}
function makeBinaryFormat() {
  return {
    makeReadOptions: makeReadOptions2,
    makeWriteOptions: makeWriteOptions2,
    listUnknownFields(e) {
      return e[unknownFieldsSymbol] ?? [];
    },
    discardUnknownFields(e) {
      delete e[unknownFieldsSymbol];
    },
    writeUnknownFields(e, a) {
      const t = e[unknownFieldsSymbol];
      if (t) for (const s of t) a.tag(s.no, s.wireType).raw(s.data);
    },
    onUnknownField(e, a, n, t) {
      const s = e;
      Array.isArray(s[unknownFieldsSymbol]) || (s[unknownFieldsSymbol] = []), s[unknownFieldsSymbol].push({
        no: a,
        wireType: n,
        data: new Uint8Array(t)
      });
    },
    readMessage(e, a, n, t, s) {
      const r = e.getType(),
        o = s ? a.len : a.pos + n;
      let i, l;
      for (; a.pos < o && ([i, l] = a.tag(), !(s === !0 && l == WireType.EndGroup));) {
        const m = r.fields.find(i);
        if (!m) {
          const d = a.skip(l, i);
          t.readUnknownFields && this.onUnknownField(e, i, l, d);
          continue;
        }
        readField2(e, a, m, l, t);
      }
      if (s && (l != WireType.EndGroup || i !== n)) throw new Error("invalid end group tag");
    },
    readField: readField2,
    writeMessage(e, a, n) {
      const t = e.getType();
      for (const s of t.fields.byNumber()) {
        if (!isFieldSet(s, e)) {
          if (s.req) throw new Error(`cannot encode field ${t.typeName}.${s.name} to binary: required field not set`);
          continue;
        }
        const r = s.oneof ? e[s.oneof.localName].value : e[s.localName];
        writeField2(s, r, a, n);
      }
      return n.writeUnknownFields && this.writeUnknownFields(e, a), a;
    },
    writeField(e, a, n, t) {
      a !== void 0 && writeField2(e, a, n, t);
    }
  };
}
function readField2(e, a, n, t, s) {
  let {
    repeated: r,
    localName: o
  } = n;
  switch (n.oneof && (e = e[n.oneof.localName], e.case != o && delete e.value, e.case = o, o = "value"), n.kind) {
    case "scalar":
    case "enum":
      const i = n.kind == "enum" ? ScalarType.INT32 : n.T;
      let l = readScalar2;
      if (n.kind == "scalar" && n.L > 0 && (l = readScalarLTString), r) {
        let u = e[o];
        if (t == WireType.LengthDelimited && i != ScalarType.STRING && i != ScalarType.BYTES) {
          let T = a.uint32() + a.pos;
          for (; a.pos < T;) u.push(l(a, i));
        } else u.push(l(a, i));
      } else e[o] = l(a, i);
      break;
    case "message":
      const m = n.T;
      r ? e[o].push(readMessageField(a, new m(), s, n)) : isMessage(e[o]) ? readMessageField(a, e[o], s, n) : (e[o] = readMessageField(a, new m(), s, n), m.fieldWrapper && !n.oneof && !n.repeated && (e[o] = m.fieldWrapper.unwrapField(e[o])));
      break;
    case "map":
      let [d, c] = readMapEntry(n, a, s);
      e[o][d] = c;
      break;
  }
}
function readMessageField(e, a, n, t) {
  const s = a.getType().runtime.bin,
    r = t?.delimited;
  return s.readMessage(a, e, r ? t.no : e.uint32(), n, r), a;
}
function readMapEntry(e, a, n) {
  const t = a.uint32(),
    s = a.pos + t;
  let r, o;
  for (; a.pos < s;) {
    const [i] = a.tag();
    switch (i) {
      case 1:
        r = readScalar2(a, e.K);
        break;
      case 2:
        switch (e.V.kind) {
          case "scalar":
            o = readScalar2(a, e.V.T);
            break;
          case "enum":
            o = a.int32();
            break;
          case "message":
            o = readMessageField(a, new e.V.T(), n, void 0);
            break;
        }
        break;
    }
  }
  if (r === void 0 && (r = scalarZeroValue(e.K, LongType.BIGINT)), typeof r != "string" && typeof r != "number" && (r = r.toString()), o === void 0) switch (e.V.kind) {
    case "scalar":
      o = scalarZeroValue(e.V.T, LongType.BIGINT);
      break;
    case "enum":
      o = e.V.T.values[0].no;
      break;
    case "message":
      o = new e.V.T();
      break;
  }
  return [r, o];
}
function readScalarLTString(e, a) {
  const n = readScalar2(e, a);
  return typeof n == "bigint" ? n.toString() : n;
}
function readScalar2(e, a) {
  switch (a) {
    case ScalarType.STRING:
      return e.string();
    case ScalarType.BOOL:
      return e.bool();
    case ScalarType.DOUBLE:
      return e.double();
    case ScalarType.FLOAT:
      return e.float();
    case ScalarType.INT32:
      return e.int32();
    case ScalarType.INT64:
      return e.int64();
    case ScalarType.UINT64:
      return e.uint64();
    case ScalarType.FIXED64:
      return e.fixed64();
    case ScalarType.BYTES:
      return e.bytes();
    case ScalarType.FIXED32:
      return e.fixed32();
    case ScalarType.SFIXED32:
      return e.sfixed32();
    case ScalarType.SFIXED64:
      return e.sfixed64();
    case ScalarType.SINT64:
      return e.sint64();
    case ScalarType.UINT32:
      return e.uint32();
    case ScalarType.SINT32:
      return e.sint32();
  }
}