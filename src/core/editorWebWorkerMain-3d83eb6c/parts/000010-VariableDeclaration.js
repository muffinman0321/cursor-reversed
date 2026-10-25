var FLOAT32_MAX = 34028234663852886e22,
  FLOAT32_MIN = -34028234663852886e22,
  UINT32_MAX = 4294967295,
  INT32_MAX = 2147483647,
  INT32_MIN = -2147483648;
function assertInt32(t) {
  if (typeof t != "number") throw new Error("invalid int 32: " + typeof t);
  if (!Number.isInteger(t) || t > INT32_MAX || t < INT32_MIN) throw new Error("invalid int 32: " + t);
}
function assertUInt32(t) {
  if (typeof t != "number") throw new Error("invalid uint 32: " + typeof t);
  if (!Number.isInteger(t) || t > UINT32_MAX || t < 0) throw new Error("invalid uint 32: " + t);
}
function assertFloat32(t) {
  if (typeof t != "number") throw new Error("invalid float 32: " + typeof t);
  if (Number.isFinite(t) && (t > FLOAT32_MAX || t < FLOAT32_MIN)) throw new Error("invalid float 32: " + t);
}
var enumTypeSymbol = Symbol("@bufbuild/protobuf/enum-type");
function getEnumType(t) {
  const e = t[enumTypeSymbol];
  return assert2(e, "missing enum type on enum object"), e;
}
function setEnumType(t, e, n, r) {
  t[enumTypeSymbol] = makeEnumType(e, n.map(i => ({
    no: i.no,
    name: i.name,
    localName: t[i.no]
  })), r);
}
function makeEnumType(t, e, n) {
  const r = Object.create(null),
    i = Object.create(null),
    s = [];
  for (const o of e) {
    const a = normalizeEnumValue(o);
    s.push(a), r[o.name] = a, i[o.no] = a;
  }
  return {
    typeName: t,
    values: s,
    findName(o) {
      return r[o];
    },
    findNumber(o) {
      return i[o];
    }
  };
}
function makeEnum(t, e, n) {
  const r = {};
  for (const i of e) {
    const s = normalizeEnumValue(i);
    r[s.localName] = s.no, r[s.no] = s.localName;
  }
  return setEnumType(r, t, e, n), r;
}
function normalizeEnumValue(t) {
  return "localName" in t ? t : {
    ...t,
    localName: t.name
  };
}
var Message = class {
  equals(t) {
    return this.getType().runtime.util.equals(this.getType(), this, t);
  }
  clone() {
    return this.getType().runtime.util.clone(this);
  }
  fromBinary(t, e) {
    const n = this.getType(),
      r = n.runtime.bin,
      i = r.makeReadOptions(e);
    return r.readMessage(this, i.readerFactory(t), t.byteLength, i), this;
  }
  fromJson(t, e) {
    const n = this.getType(),
      r = n.runtime.json,
      i = r.makeReadOptions(e);
    return r.readMessage(n, t, i, this), this;
  }
  fromJsonString(t, e) {
    let n;
    try {
      n = JSON.parse(t);
    } catch (r) {
      throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${r instanceof Error ? r.message : String(r)}`);
    }
    return this.fromJson(n, e);
  }
  toBinary(t) {
    const e = this.getType(),
      n = e.runtime.bin,
      r = n.makeWriteOptions(t),
      i = r.writerFactory();
    return n.writeMessage(this, i, r), i.finish();
  }
  toJson(t) {
    const e = this.getType(),
      n = e.runtime.json,
      r = n.makeWriteOptions(t);
    return n.writeMessage(this, r);
  }
  toJsonString(t) {
    const e = this.toJson(t);
    return JSON.stringify(e, null, t?.prettySpaces ?? 0);
  }
  toJSON() {
    return this.toJson({
      emitDefaultValues: !0
    });
  }
  getType() {
    return Object.getPrototypeOf(this).constructor;
  }
};
function makeMessageType(t, e, n, r) {
  const i = r?.localName ?? e.substring(e.lastIndexOf(".") + 1),
    s = {
      [i]: function (o) {
        t.util.initFields(this), t.util.initPartial(o, this);
      }
    }[i];
  return Object.setPrototypeOf(s.prototype, new Message()), Object.assign(s, {
    runtime: t,
    typeName: e,
    fields: t.util.newFieldList(n),
    fromBinary(o, a) {
      return new s().fromBinary(o, a);
    },
    fromJson(o, a) {
      return new s().fromJson(o, a);
    },
    fromJsonString(o, a) {
      return new s().fromJsonString(o, a);
    },
    equals(o, a) {
      return t.util.equals(s, o, a);
    }
  }), s;
}
function varint64read() {
  let t = 0,
    e = 0;
  for (let r = 0; r < 28; r += 7) {
    let i = this.buf[this.pos++];
    if (t |= (i & 127) << r, (i & 128) == 0) return this.assertBounds(), [t, e];
  }
  let n = this.buf[this.pos++];
  if (t |= (n & 15) << 28, e = (n & 112) >> 4, (n & 128) == 0) return this.assertBounds(), [t, e];
  for (let r = 3; r <= 31; r += 7) {
    let i = this.buf[this.pos++];
    if (e |= (i & 127) << r, (i & 128) == 0) return this.assertBounds(), [t, e];
  }
  throw new Error("invalid varint");
}
function varint64write(t, e, n) {
  for (let s = 0; s < 28; s = s + 7) {
    const o = t >>> s,
      a = !(!(o >>> 7) && e == 0),
      u = (a ? o | 128 : o) & 255;
    if (n.push(u), !a) return;
  }
  const r = t >>> 28 & 15 | (e & 7) << 4,
    i = e >> 3 != 0;
  if (n.push((i ? r | 128 : r) & 255), !!i) {
    for (let s = 3; s < 31; s = s + 7) {
      const o = e >>> s,
        a = !!(o >>> 7),
        u = (a ? o | 128 : o) & 255;
      if (n.push(u), !a) return;
    }
    n.push(e >>> 31 & 1);
  }
}
var TWO_PWR_32_DBL = 4294967296;
function int64FromString(t) {
  const e = t[0] === "-";
  e && (t = t.slice(1));
  const n = 1e6;
  let r = 0,
    i = 0;
  function s(o, a) {
    const u = Number(t.slice(o, a));
    i *= n, r = r * n + u, r >= TWO_PWR_32_DBL && (i = i + (r / TWO_PWR_32_DBL | 0), r = r % TWO_PWR_32_DBL);
  }
  return s(-24, -18), s(-18, -12), s(-12, -6), s(-6), e ? negate(r, i) : newBits(r, i);
}
function int64ToString(t, e) {
  let n = newBits(t, e);
  const r = n.hi & 2147483648;
  r && (n = negate(n.lo, n.hi));
  const i = uInt64ToString(n.lo, n.hi);
  return r ? "-" + i : i;
}
function uInt64ToString(t, e) {
  if ({
    lo: t,
    hi: e
  } = toUnsigned(t, e), e <= 2097151) return String(TWO_PWR_32_DBL * e + t);
  const n = t & 16777215,
    r = (t >>> 24 | e << 8) & 16777215,
    i = e >> 16 & 65535;
  let s = n + r * 6777216 + i * 6710656,
    o = r + i * 8147497,
    a = i * 2;
  const u = 1e7;
  return s >= u && (o += Math.floor(s / u), s %= u), o >= u && (a += Math.floor(o / u), o %= u), a.toString() + decimalFrom1e7WithLeadingZeros(o) + decimalFrom1e7WithLeadingZeros(s);
}
function toUnsigned(t, e) {
  return {
    lo: t >>> 0,
    hi: e >>> 0
  };
}
function newBits(t, e) {
  return {
    lo: t | 0,
    hi: e | 0
  };
}
function negate(t, e) {
  return e = ~e, t ? t = ~t + 1 : e += 1, newBits(t, e);
}
var decimalFrom1e7WithLeadingZeros = t => {
  const e = String(t);
  return "0000000".slice(e.length) + e;
};
function varint32write(t, e) {
  if (t >= 0) {
    for (; t > 127;) e.push(t & 127 | 128), t = t >>> 7;
    e.push(t);
  } else {
    for (let n = 0; n < 9; n++) e.push(t & 127 | 128), t = t >> 7;
    e.push(1);
  }
}
function varint32read() {
  let t = this.buf[this.pos++],
    e = t & 127;
  if ((t & 128) == 0) return this.assertBounds(), e;
  if (t = this.buf[this.pos++], e |= (t & 127) << 7, (t & 128) == 0) return this.assertBounds(), e;
  if (t = this.buf[this.pos++], e |= (t & 127) << 14, (t & 128) == 0) return this.assertBounds(), e;
  if (t = this.buf[this.pos++], e |= (t & 127) << 21, (t & 128) == 0) return this.assertBounds(), e;
  t = this.buf[this.pos++], e |= (t & 15) << 28;
  for (let n = 5; (t & 128) !== 0 && n < 10; n++) t = this.buf[this.pos++];
  if ((t & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), e >>> 0;
}
function makeInt64Support() {
  const t = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof t.getBigInt64 == "function" && typeof t.getBigUint64 == "function" && typeof t.setBigInt64 == "function" && typeof t.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const i = BigInt("-9223372036854775808"),
      s = BigInt("9223372036854775807"),
      o = BigInt("0"),
      a = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(u) {
        const l = typeof u == "bigint" ? u : BigInt(u);
        if (l > s || l < i) throw new Error(`int64 invalid: ${u}`);
        return l;
      },
      uParse(u) {
        const l = typeof u == "bigint" ? u : BigInt(u);
        if (l > a || l < o) throw new Error(`uint64 invalid: ${u}`);
        return l;
      },
      enc(u) {
        return t.setBigInt64(0, this.parse(u), !0), {
          lo: t.getInt32(0, !0),
          hi: t.getInt32(4, !0)
        };
      },
      uEnc(u) {
        return t.setBigInt64(0, this.uParse(u), !0), {
          lo: t.getInt32(0, !0),
          hi: t.getInt32(4, !0)
        };
      },
      dec(u, l) {
        return t.setInt32(0, u, !0), t.setInt32(4, l, !0), t.getBigInt64(0, !0);
      },
      uDec(u, l) {
        return t.setInt32(0, u, !0), t.setInt32(4, l, !0), t.getBigUint64(0, !0);
      }
    };
  }
  const n = i => assert2(/^-?[0-9]+$/.test(i), `int64 invalid: ${i}`),
    r = i => assert2(/^[0-9]+$/.test(i), `uint64 invalid: ${i}`);
  return {
    zero: "0",
    supported: !1,
    parse(i) {
      return typeof i != "string" && (i = i.toString()), n(i), i;
    },
    uParse(i) {
      return typeof i != "string" && (i = i.toString()), r(i), i;
    },
    enc(i) {
      return typeof i != "string" && (i = i.toString()), n(i), int64FromString(i);
    },
    uEnc(i) {
      return typeof i != "string" && (i = i.toString()), r(i), int64FromString(i);
    },
    dec(i, s) {
      return int64ToString(i, s);
    },
    uDec(i, s) {
      return uInt64ToString(i, s);
    }
  };
}
var protoInt64 = makeInt64Support(),
  ScalarType = (t => (t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64", t))(ScalarType || {}),
  LongType = (t => (t[t.BIGINT = 0] = "BIGINT", t[t.STRING = 1] = "STRING", t))(LongType || {});
function scalarEquals(t, e, n) {
  if (e === n) return !0;
  if (t == ScalarType.BYTES) {
    if (!(e instanceof Uint8Array) || !(n instanceof Uint8Array) || e.length !== n.length) return !1;
    for (let r = 0; r < e.length; r++) if (e[r] !== n[r]) return !1;
    return !0;
  }
  switch (t) {
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return e == n;
  }
  return !1;
}
function scalarZeroValue(t, e) {
  switch (t) {
    case ScalarType.BOOL:
      return !1;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return e == 0 ? protoInt64.zero : "0";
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
function isScalarZeroValue(t, e) {
  switch (t) {
    case ScalarType.BOOL:
      return e === !1;
    case ScalarType.STRING:
      return e === "";
    case ScalarType.BYTES:
      return e instanceof Uint8Array && !e.byteLength;
    default:
      return e == 0;
  }
}
function makeExtension(t, e, n, r) {
  let i;
  return {
    typeName: e,
    extendee: n,
    get field() {
      if (!i) {
        const s = typeof r == "function" ? r() : r;
        s.name = e.split(".").pop(), s.jsonName = `[${e}]`, i = t.util.newFieldList([s]).list()[0];
      }
      return i;
    },
    runtime: t
  };
}
function createExtensionContainer(t) {
  const e = t.field.localName,
    n = Object.create(null);
  return n[e] = initExtensionField(t), [n, () => n[e]];
}
function initExtensionField(t) {
  const e = t.field;
  if (e.repeated) return [];
  if (e.default !== void 0) return e.default;
  switch (e.kind) {
    case "enum":
      return e.T.values[0].no;
    case "scalar":
      return scalarZeroValue(e.T, e.L);
    case "message":
      const n = e.T,
        r = new n();
      return n.fieldWrapper ? n.fieldWrapper.unwrapField(r) : r;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function filterUnknownFields(t, e) {
  if (!e.repeated && (e.kind == "enum" || e.kind == "scalar")) {
    for (let n = t.length - 1; n >= 0; --n) if (t[n].no == e.no) return [t[n]];
    return [];
  }
  return t.filter(n => n.no === e.no);
}
var encTable = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
  decTable = [];
for (let t = 0; t < encTable.length; t++) decTable[encTable[t].charCodeAt(0)] = t;
decTable[45] = encTable.indexOf("+"), decTable[95] = encTable.indexOf("/");
var protoBase64 = {
  dec(t) {
    let e = t.length * 3 / 4;
    t[t.length - 2] == "=" ? e -= 2 : t[t.length - 1] == "=" && (e -= 1);
    let n = new Uint8Array(e),
      r = 0,
      i = 0,
      s,
      o = 0;
    for (let a = 0; a < t.length; a++) {
      if (s = decTable[t.charCodeAt(a)], s === void 0) switch (t[a]) {
        case "=":
          i = 0;
        case `
`:
        case "\r":
        case "	":
        case " ":
          continue;
        default:
          throw Error("invalid base64 string.");
      }
      switch (i) {
        case 0:
          o = s, i = 1;
          break;
        case 1:
          n[r++] = o << 2 | (s & 48) >> 4, o = s, i = 2;
          break;
        case 2:
          n[r++] = (o & 15) << 4 | (s & 60) >> 2, o = s, i = 3;
          break;
        case 3:
          n[r++] = (o & 3) << 6 | s, i = 0;
          break;
      }
    }
    if (i == 1) throw Error("invalid base64 string.");
    return n.subarray(0, r);
  },
  enc(t) {
    let e = "",
      n = 0,
      r,
      i = 0;
    for (let s = 0; s < t.length; s++) switch (r = t[s], n) {
      case 0:
        e += encTable[r >> 2], i = (r & 3) << 4, n = 1;
        break;
      case 1:
        e += encTable[i | r >> 4], i = (r & 15) << 2, n = 2;
        break;
      case 2:
        e += encTable[i | r >> 6], e += encTable[r & 63], n = 0;
        break;
    }
    return n && (e += encTable[i], e += "=", n == 1 && (e += "=")), e;
  }
};
function getExtension(t, e, n) {
  assertExtendee(e, t);
  const r = e.runtime.bin.makeReadOptions(n),
    i = filterUnknownFields(t.getType().runtime.bin.listUnknownFields(t), e.field),
    [s, o] = createExtensionContainer(e);
  for (const a of i) e.runtime.bin.readField(s, r.readerFactory(a.data), e.field, a.wireType, r);
  return o();
}
function setExtension(t, e, n, r) {
  assertExtendee(e, t);
  const i = e.runtime.bin.makeReadOptions(r),
    s = e.runtime.bin.makeWriteOptions(r);
  if (hasExtension(t, e)) {
    const l = t.getType().runtime.bin.listUnknownFields(t).filter(f => f.no != e.field.no);
    t.getType().runtime.bin.discardUnknownFields(t);
    for (const f of l) t.getType().runtime.bin.onUnknownField(t, f.no, f.wireType, f.data);
  }
  const o = s.writerFactory();
  let a = e.field;
  !a.opt && !a.repeated && (a.kind == "enum" || a.kind == "scalar") && (a = {
    ...e.field,
    opt: !0
  }), e.runtime.bin.writeField(a, n, o, s);
  const u = i.readerFactory(o.finish());
  for (; u.pos < u.len;) {
    const [l, f] = u.tag(),
      c = u.skip(f, l);
    t.getType().runtime.bin.onUnknownField(t, l, f, c);
  }
}
function hasExtension(t, e) {
  const n = t.getType();
  return e.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(t).find(r => r.no == e.field.no);
}
function assertExtendee(t, e) {
  assert2(t.extendee.typeName == e.getType().typeName, `extension ${t.typeName} can only be applied to message ${t.extendee.typeName}`);
}
function isFieldSet(t, e) {
  const n = t.localName;
  if (t.repeated) return e[n].length > 0;
  if (t.oneof) return e[t.oneof.localName].case === n;
  switch (t.kind) {
    case "enum":
    case "scalar":
      return t.opt || t.req ? e[n] !== void 0 : t.kind == "enum" ? e[n] !== t.T.values[0].no : !isScalarZeroValue(t.T, e[n]);
    case "message":
      return e[n] !== void 0;
    case "map":
      return Object.keys(e[n]).length > 0;
  }
}
function clearField(t, e) {
  const n = t.localName,
    r = !t.opt && !t.req;
  if (t.repeated) e[n] = [];else if (t.oneof) e[t.oneof.localName] = {
    case: void 0
  };else switch (t.kind) {
    case "map":
      e[n] = {};
      break;
    case "enum":
      e[n] = r ? t.T.values[0].no : void 0;
      break;
    case "scalar":
      e[n] = r ? scalarZeroValue(t.T, t.L) : void 0;
      break;
    case "message":
      e[n] = void 0;
      break;
  }
}
function isMessage(t, e) {
  if (t === null || typeof t != "object" || !Object.getOwnPropertyNames(Message.prototype).every(r => r in t && typeof t[r] == "function")) return !1;
  const n = t.getType();
  return n === null || typeof n != "function" || !("typeName" in n) || typeof n.typeName != "string" ? !1 : e === void 0 ? !0 : n.typeName == e.typeName;
}
function wrapField(t, e) {
  const n = isMessage(e);
  return !n && !t.fieldWrapper ? new t(e) : n || !t.fieldWrapper ? e : t.fieldWrapper.wrapField(e);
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
function makeReadOptions(t) {
  return t ? {
    ...jsonReadDefaults,
    ...t
  } : jsonReadDefaults;
}
function makeWriteOptions(t) {
  return t ? {
    ...jsonWriteDefaults,
    ...t
  } : jsonWriteDefaults;
}
var tokenNull = Symbol(),
  tokenIgnoredUnknownEnum = Symbol();
function makeJsonFormat() {
  return {
    makeReadOptions,
    makeWriteOptions,
    readMessage(t, e, n, r) {
      if (e == null || Array.isArray(e) || typeof e != "object") throw new Error(`cannot decode message ${t.typeName} from JSON: ${debugJsonValue(e)}`);
      r = r ?? new t();
      const i = new Map(),
        s = n.typeRegistry;
      for (const [o, a] of Object.entries(e)) {
        const u = t.fields.findJsonName(o);
        if (u) {
          if (u.oneof) {
            if (a === null && u.kind == "scalar") continue;
            const l = i.get(u.oneof);
            if (l !== void 0) throw new Error(`cannot decode message ${t.typeName} from JSON: multiple keys for oneof "${u.oneof.name}" present: "${l}", "${o}"`);
            i.set(u.oneof, o);
          }
          readField(r, a, u, n, t);
        } else {
          let l = !1;
          if (s?.findExtension && o.startsWith("[") && o.endsWith("]")) {
            const f = s.findExtension(o.substring(1, o.length - 1));
            if (f && f.extendee.typeName == t.typeName) {
              l = !0;
              const [c, m] = createExtensionContainer(f);
              readField(c, a, f.field, n, f), setExtension(r, f, m(), n);
            }
          }
          if (!l && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${t.typeName} from JSON: key "${o}" is unknown`);
        }
      }
      return r;
    },
    writeMessage(t, e) {
      const n = t.getType(),
        r = {};
      let i;
      try {
        for (i of n.fields.byNumber()) {
          if (!isFieldSet(i, t)) {
            if (i.req) throw "required field not set";
            if (!e.emitDefaultValues || !canEmitFieldDefaultValue(i)) continue;
          }
          const o = i.oneof ? t[i.oneof.localName].value : t[i.localName],
            a = writeField(i, o, e);
          a !== void 0 && (r[e.useProtoFieldName ? i.name : i.jsonName] = a);
        }
        const s = e.typeRegistry;
        if (s?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(t)) {
          const a = s.findExtensionFor(n.typeName, o.no);
          if (a && hasExtension(t, a)) {
            const u = getExtension(t, a, e),
              l = writeField(a.field, u, e);
            l !== void 0 && (r[a.field.jsonName] = l);
          }
        }
      } catch (s) {
        const o = i ? `cannot encode field ${n.typeName}.${i.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
          a = s instanceof Error ? s.message : String(s);
        throw new Error(o + (a.length > 0 ? `: ${a}` : ""));
      }
      return r;
    },
    readScalar(t, e, n) {
      return readScalar(t, e, n ?? LongType.BIGINT, !0);
    },
    writeScalar(t, e, n) {
      if (e !== void 0 && (n || isScalarZeroValue(t, e))) return writeScalar(t, e);
    },
    debug: debugJsonValue
  };
}
function debugJsonValue(t) {
  if (t === null) return "null";
  switch (typeof t) {
    case "object":
      return Array.isArray(t) ? "array" : "object";
    case "string":
      return t.length > 100 ? "string" : `"${t.split('"').join('\\"')}"`;
    default:
      return String(t);
  }
}
function readField(t, e, n, r, i) {
  let s = n.localName;
  if (n.repeated) {
    if (assert2(n.kind != "map"), e === null) return;
    if (!Array.isArray(e)) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: ${debugJsonValue(e)}`);
    const o = t[s];
    for (const a of e) {
      if (a === null) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: ${debugJsonValue(a)}`);
      switch (n.kind) {
        case "message":
          o.push(n.T.fromJson(a, r));
          break;
        case "enum":
          const u = readEnum(n.T, a, r.ignoreUnknownFields, !0);
          u !== tokenIgnoredUnknownEnum && o.push(u);
          break;
        case "scalar":
          try {
            o.push(readScalar(n.T, a, n.L, !0));
          } catch (l) {
            let f = `cannot decode field ${i.typeName}.${n.name} from JSON: ${debugJsonValue(a)}`;
            throw l instanceof Error && l.message.length > 0 && (f += `: ${l.message}`), new Error(f);
          }
          break;
      }
    }
  } else if (n.kind == "map") {
    if (e === null) return;
    if (typeof e != "object" || Array.isArray(e)) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: ${debugJsonValue(e)}`);
    const o = t[s];
    for (const [a, u] of Object.entries(e)) {
      if (u === null) throw new Error(`cannot decode field ${i.typeName}.${n.name} from JSON: map value null`);
      let l;
      try {
        l = readMapKey(n.K, a);
      } catch (f) {
        let c = `cannot decode map key for field ${i.typeName}.${n.name} from JSON: ${debugJsonValue(e)}`;
        throw f instanceof Error && f.message.length > 0 && (c += `: ${f.message}`), new Error(c);
      }
      switch (n.V.kind) {
        case "message":
          o[l] = n.V.T.fromJson(u, r);
          break;
        case "enum":
          const f = readEnum(n.V.T, u, r.ignoreUnknownFields, !0);
          f !== tokenIgnoredUnknownEnum && (o[l] = f);
          break;
        case "scalar":
          try {
            o[l] = readScalar(n.V.T, u, LongType.BIGINT, !0);
          } catch (c) {
            let m = `cannot decode map value for field ${i.typeName}.${n.name} from JSON: ${debugJsonValue(e)}`;
            throw c instanceof Error && c.message.length > 0 && (m += `: ${c.message}`), new Error(m);
          }
          break;
      }
    }
  } else switch (n.oneof && (t = t[n.oneof.localName] = {
    case: s
  }, s = "value"), n.kind) {
    case "message":
      const o = n.T;
      if (e === null && o.typeName != "google.protobuf.Value") return;
      let a = t[s];
      isMessage(a) ? a.fromJson(e, r) : (t[s] = a = o.fromJson(e, r), o.fieldWrapper && !n.oneof && (t[s] = o.fieldWrapper.unwrapField(a)));
      break;
    case "enum":
      const u = readEnum(n.T, e, r.ignoreUnknownFields, !1);
      switch (u) {
        case tokenNull:
          clearField(n, t);
          break;
        case tokenIgnoredUnknownEnum:
          break;
        default:
          t[s] = u;
          break;
      }
      break;
    case "scalar":
      try {
        const l = readScalar(n.T, e, n.L, !1);
        switch (l) {
          case tokenNull:
            clearField(n, t);
            break;
          default:
            t[s] = l;
            break;
        }
      } catch (l) {
        let f = `cannot decode field ${i.typeName}.${n.name} from JSON: ${debugJsonValue(e)}`;
        throw l instanceof Error && l.message.length > 0 && (f += `: ${l.message}`), new Error(f);
      }
      break;
  }
}
function readMapKey(t, e) {
  if (t === ScalarType.BOOL) switch (e) {
    case "true":
      e = !0;
      break;
    case "false":
      e = !1;
      break;
  }
  return readScalar(t, e, LongType.BIGINT, !0).toString();
}
function readScalar(t, e, n, r) {
  if (e === null) return r ? scalarZeroValue(t, n) : tokenNull;
  switch (t) {
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      if (e === "NaN") return Number.NaN;
      if (e === "Infinity") return Number.POSITIVE_INFINITY;
      if (e === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (e === "" || typeof e == "string" && e.trim().length !== e.length || typeof e != "string" && typeof e != "number") break;
      const i = Number(e);
      if (Number.isNaN(i) || !Number.isFinite(i)) break;
      return t == ScalarType.FLOAT && assertFloat32(i), i;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.UINT32:
      let s;
      if (typeof e == "number" ? s = e : typeof e == "string" && e.length > 0 && e.trim().length === e.length && (s = Number(e)), s === void 0) break;
      return t == ScalarType.UINT32 || t == ScalarType.FIXED32 ? assertUInt32(s) : assertInt32(s), s;
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const o = protoInt64.parse(e);
      return n ? o.toString() : o;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const a = protoInt64.uParse(e);
      return n ? a.toString() : a;
    case ScalarType.BOOL:
      if (typeof e != "boolean") break;
      return e;
    case ScalarType.STRING:
      if (typeof e != "string") break;
      try {
        encodeURIComponent(e);
      } catch {
        throw new Error("invalid UTF8");
      }
      return e;
    case ScalarType.BYTES:
      if (e === "") return new Uint8Array(0);
      if (typeof e != "string") break;
      return protoBase64.dec(e);
  }
  throw new Error();
}
function readEnum(t, e, n, r) {
  if (e === null) return t.typeName == "google.protobuf.NullValue" ? 0 : r ? t.values[0].no : tokenNull;
  switch (typeof e) {
    case "number":
      if (Number.isInteger(e)) return e;
      break;
    case "string":
      const i = t.findName(e);
      if (i !== void 0) return i.no;
      if (n) return tokenIgnoredUnknownEnum;
      break;
  }
  throw new Error(`cannot decode enum ${t.typeName} from JSON: ${debugJsonValue(e)}`);
}
function canEmitFieldDefaultValue(t) {
  return t.repeated || t.kind == "map" ? !0 : !(t.oneof || t.kind == "message" || t.opt || t.req);
}
function writeField(t, e, n) {
  if (t.kind == "map") {
    assert2(typeof e == "object" && e != null);
    const r = {},
      i = Object.entries(e);
    switch (t.V.kind) {
      case "scalar":
        for (const [o, a] of i) r[o.toString()] = writeScalar(t.V.T, a);
        break;
      case "message":
        for (const [o, a] of i) r[o.toString()] = a.toJson(n);
        break;
      case "enum":
        const s = t.V.T;
        for (const [o, a] of i) r[o.toString()] = writeEnum(s, a, n.enumAsInteger);
        break;
    }
    return n.emitDefaultValues || i.length > 0 ? r : void 0;
  }
  if (t.repeated) {
    assert2(Array.isArray(e));
    const r = [];
    switch (t.kind) {
      case "scalar":
        for (let i = 0; i < e.length; i++) r.push(writeScalar(t.T, e[i]));
        break;
      case "enum":
        for (let i = 0; i < e.length; i++) r.push(writeEnum(t.T, e[i], n.enumAsInteger));
        break;
      case "message":
        for (let i = 0; i < e.length; i++) r.push(e[i].toJson(n));
        break;
    }
    return n.emitDefaultValues || r.length > 0 ? r : void 0;
  }
  switch (t.kind) {
    case "scalar":
      return writeScalar(t.T, e);
    case "enum":
      return writeEnum(t.T, e, n.enumAsInteger);
    case "message":
      return wrapField(t.T, e).toJson(n);
  }
}
function writeEnum(t, e, n) {
  return assert2(typeof e == "number"), t.typeName == "google.protobuf.NullValue" ? null : n ? e : t.findNumber(e)?.name ?? e;
}
function writeScalar(t, e) {
  switch (t) {
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      return assert2(typeof e == "number"), e;
    case ScalarType.FLOAT:
    case ScalarType.DOUBLE:
      return assert2(typeof e == "number"), Number.isNaN(e) ? "NaN" : e === Number.POSITIVE_INFINITY ? "Infinity" : e === Number.NEGATIVE_INFINITY ? "-Infinity" : e;
    case ScalarType.STRING:
      return assert2(typeof e == "string"), e;
    case ScalarType.BOOL:
      return assert2(typeof e == "boolean"), e;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return assert2(typeof e == "bigint" || typeof e == "string" || typeof e == "number"), e.toString();
    case ScalarType.BYTES:
      return assert2(e instanceof Uint8Array), protoBase64.enc(e);
  }
}
var WireType = (t => (t[t.Varint = 0] = "Varint", t[t.Bit64 = 1] = "Bit64", t[t.LengthDelimited = 2] = "LengthDelimited", t[t.StartGroup = 3] = "StartGroup", t[t.EndGroup = 4] = "EndGroup", t[t.Bit32 = 5] = "Bit32", t))(WireType || {}),
  BinaryWriter = class {
    constructor(t) {
      this.stack = [], this.textEncoder = t ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let t = 0;
      for (let r = 0; r < this.chunks.length; r++) t += this.chunks[r].length;
      let e = new Uint8Array(t),
        n = 0;
      for (let r = 0; r < this.chunks.length; r++) e.set(this.chunks[r], n), n += this.chunks[r].length;
      return this.chunks = [], e;
    }
    fork() {
      return this.stack.push({
        chunks: this.chunks,
        buf: this.buf
      }), this.chunks = [], this.buf = [], this;
    }
    join() {
      let t = this.finish(),
        e = this.stack.pop();
      if (!e) throw new Error("invalid state, fork stack empty");
      return this.chunks = e.chunks, this.buf = e.buf, this.uint32(t.byteLength), this.raw(t);
    }
    tag(t, e) {
      return this.uint32((t << 3 | e) >>> 0);
    }
    raw(t) {
      return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(t), this;
    }
    uint32(t) {
      for (assertUInt32(t); t > 127;) this.buf.push(t & 127 | 128), t = t >>> 7;
      return this.buf.push(t), this;
    }
    int32(t) {
      return assertInt32(t), varint32write(t, this.buf), this;
    }
    bool(t) {
      return this.buf.push(t ? 1 : 0), this;
    }
    bytes(t) {
      return this.uint32(t.byteLength), this.raw(t);
    }
    string(t) {
      let e = this.textEncoder.encode(t);
      return this.uint32(e.byteLength), this.raw(e);
    }
    float(t) {
      assertFloat32(t);
      let e = new Uint8Array(4);
      return new DataView(e.buffer).setFloat32(0, t, !0), this.raw(e);
    }
    double(t) {
      let e = new Uint8Array(8);
      return new DataView(e.buffer).setFloat64(0, t, !0), this.raw(e);
    }
    fixed32(t) {
      assertUInt32(t);
      let e = new Uint8Array(4);
      return new DataView(e.buffer).setUint32(0, t, !0), this.raw(e);
    }
    sfixed32(t) {
      assertInt32(t);
      let e = new Uint8Array(4);
      return new DataView(e.buffer).setInt32(0, t, !0), this.raw(e);
    }
    sint32(t) {
      return assertInt32(t), t = (t << 1 ^ t >> 31) >>> 0, varint32write(t, this.buf), this;
    }
    sfixed64(t) {
      let e = new Uint8Array(8),
        n = new DataView(e.buffer),
        r = protoInt64.enc(t);
      return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(e);
    }
    fixed64(t) {
      let e = new Uint8Array(8),
        n = new DataView(e.buffer),
        r = protoInt64.uEnc(t);
      return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(e);
    }
    int64(t) {
      let e = protoInt64.enc(t);
      return varint64write(e.lo, e.hi, this.buf), this;
    }
    sint64(t) {
      let e = protoInt64.enc(t),
        n = e.hi >> 31,
        r = e.lo << 1 ^ n,
        i = (e.hi << 1 | e.lo >>> 31) ^ n;
      return varint64write(r, i, this.buf), this;
    }
    uint64(t) {
      let e = protoInt64.uEnc(t);
      return varint64write(e.lo, e.hi, this.buf), this;
    }
  },
  BinaryReader = class {
    constructor(t, e) {
      this.varint64 = varint64read, this.uint32 = varint32read, this.buf = t, this.len = t.length, this.pos = 0, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength), this.textDecoder = e ?? new TextDecoder();
    }
    tag() {
      let t = this.uint32(),
        e = t >>> 3,
        n = t & 7;
      if (e <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + e + " wire type " + n);
      return [e, n];
    }
    skip(t, e) {
      let n = this.pos;
      switch (t) {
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
            const [i, s] = this.tag();
            if (s === 4) {
              if (e !== void 0 && i !== e) throw new Error("invalid end group tag");
              break;
            }
            this.skip(s, i);
          }
          break;
        default:
          throw new Error("cant skip wire type " + t);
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
      let t = this.uint32();
      return t >>> 1 ^ -(t & 1);
    }
    int64() {
      return protoInt64.dec(...this.varint64());
    }
    uint64() {
      return protoInt64.uDec(...this.varint64());
    }
    sint64() {
      let [t, e] = this.varint64(),
        n = -(t & 1);
      return t = (t >>> 1 | (e & 1) << 31) ^ n, e = e >>> 1 ^ n, protoInt64.dec(t, e);
    }
    bool() {
      let [t, e] = this.varint64();
      return t !== 0 || e !== 0;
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
      let t = this.uint32(),
        e = this.pos;
      return this.pos += t, this.assertBounds(), this.buf.subarray(e, e + t);
    }
    string() {
      return this.textDecoder.decode(this.bytes());
    }
  },
  unknownFieldsSymbol = Symbol("@bufbuild/protobuf/unknown-fields"),
  readDefaults = {
    readUnknownFields: !0,
    readerFactory: t => new BinaryReader(t)
  },
  writeDefaults = {
    writeUnknownFields: !0,
    writerFactory: () => new BinaryWriter()
  };
function makeReadOptions2(t) {
  return t ? {
    ...readDefaults,
    ...t
  } : readDefaults;
}
function makeWriteOptions2(t) {
  return t ? {
    ...writeDefaults,
    ...t
  } : writeDefaults;
}