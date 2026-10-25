function makeJsonFormat() {
  return {
    makeReadOptions,
    makeWriteOptions,
    readMessage(n, e, t, a) {
      if (e == null || Array.isArray(e) || typeof e != "object") throw new Error(`cannot decode message ${n.typeName} from JSON: ${debugJsonValue(e)}`);
      a = a ?? new n();
      const s = new Map(),
        r = t.typeRegistry;
      for (const [o, i] of Object.entries(e)) {
        const l = n.fields.findJsonName(o);
        if (l) {
          if (l.oneof) {
            if (i === null && l.kind == "scalar") continue;
            const c = s.get(l.oneof);
            if (c !== void 0) throw new Error(`cannot decode message ${n.typeName} from JSON: multiple keys for oneof "${l.oneof.name}" present: "${c}", "${o}"`);
            s.set(l.oneof, o);
          }
          readField(a, i, l, t, n);
        } else {
          let c = !1;
          if (r?.findExtension && o.startsWith("[") && o.endsWith("]")) {
            const u = r.findExtension(o.substring(1, o.length - 1));
            if (u && u.extendee.typeName == n.typeName) {
              c = !0;
              const [m, d] = createExtensionContainer(u);
              readField(m, i, u.field, t, u), setExtension(a, u, d(), t);
            }
          }
          if (!c && !t.ignoreUnknownFields) throw new Error(`cannot decode message ${n.typeName} from JSON: key "${o}" is unknown`);
        }
      }
      return a;
    },
    writeMessage(n, e) {
      const t = n.getType(),
        a = {};
      let s;
      try {
        for (s of t.fields.byNumber()) {
          if (!isFieldSet(s, n)) {
            if (s.req) throw "required field not set";
            if (!e.emitDefaultValues || !canEmitFieldDefaultValue(s)) continue;
          }
          const o = s.oneof ? n[s.oneof.localName].value : n[s.localName],
            i = writeField(s, o, e);
          i !== void 0 && (a[e.useProtoFieldName ? s.name : s.jsonName] = i);
        }
        const r = e.typeRegistry;
        if (r?.findExtensionFor) for (const o of t.runtime.bin.listUnknownFields(n)) {
          const i = r.findExtensionFor(t.typeName, o.no);
          if (i && hasExtension(n, i)) {
            const l = getExtension(n, i, e),
              c = writeField(i.field, l, e);
            c !== void 0 && (a[i.field.jsonName] = c);
          }
        }
      } catch (r) {
        const o = s ? `cannot encode field ${t.typeName}.${s.name} to JSON` : `cannot encode message ${t.typeName} to JSON`,
          i = r instanceof Error ? r.message : String(r);
        throw new Error(o + (i.length > 0 ? `: ${i}` : ""));
      }
      return a;
    },
    readScalar(n, e, t) {
      return readScalar(n, e, t ?? LongType.BIGINT, !0);
    },
    writeScalar(n, e, t) {
      if (e !== void 0 && (t || isScalarZeroValue(n, e))) return writeScalar(n, e);
    },
    debug: debugJsonValue
  };
}
function debugJsonValue(n) {
  if (n === null) return "null";
  switch (typeof n) {
    case "object":
      return Array.isArray(n) ? "array" : "object";
    case "string":
      return n.length > 100 ? "string" : `"${n.split('"').join('\\"')}"`;
    default:
      return String(n);
  }
}
function readField(n, e, t, a, s) {
  let r = t.localName;
  if (t.repeated) {
    if (assert2(t.kind != "map"), e === null) return;
    if (!Array.isArray(e)) throw new Error(`cannot decode field ${s.typeName}.${t.name} from JSON: ${debugJsonValue(e)}`);
    const o = n[r];
    for (const i of e) {
      if (i === null) throw new Error(`cannot decode field ${s.typeName}.${t.name} from JSON: ${debugJsonValue(i)}`);
      switch (t.kind) {
        case "message":
          o.push(t.T.fromJson(i, a));
          break;
        case "enum":
          const l = readEnum(t.T, i, a.ignoreUnknownFields, !0);
          l !== tokenIgnoredUnknownEnum && o.push(l);
          break;
        case "scalar":
          try {
            o.push(readScalar(t.T, i, t.L, !0));
          } catch (c) {
            let u = `cannot decode field ${s.typeName}.${t.name} from JSON: ${debugJsonValue(i)}`;
            throw c instanceof Error && c.message.length > 0 && (u += `: ${c.message}`), new Error(u);
          }
          break;
      }
    }
  } else if (t.kind == "map") {
    if (e === null) return;
    if (typeof e != "object" || Array.isArray(e)) throw new Error(`cannot decode field ${s.typeName}.${t.name} from JSON: ${debugJsonValue(e)}`);
    const o = n[r];
    for (const [i, l] of Object.entries(e)) {
      if (l === null) throw new Error(`cannot decode field ${s.typeName}.${t.name} from JSON: map value null`);
      let c;
      try {
        c = readMapKey(t.K, i);
      } catch (u) {
        let m = `cannot decode map key for field ${s.typeName}.${t.name} from JSON: ${debugJsonValue(e)}`;
        throw u instanceof Error && u.message.length > 0 && (m += `: ${u.message}`), new Error(m);
      }
      switch (t.V.kind) {
        case "message":
          o[c] = t.V.T.fromJson(l, a);
          break;
        case "enum":
          const u = readEnum(t.V.T, l, a.ignoreUnknownFields, !0);
          u !== tokenIgnoredUnknownEnum && (o[c] = u);
          break;
        case "scalar":
          try {
            o[c] = readScalar(t.V.T, l, LongType.BIGINT, !0);
          } catch (m) {
            let d = `cannot decode map value for field ${s.typeName}.${t.name} from JSON: ${debugJsonValue(e)}`;
            throw m instanceof Error && m.message.length > 0 && (d += `: ${m.message}`), new Error(d);
          }
          break;
      }
    }
  } else switch (t.oneof && (n = n[t.oneof.localName] = {
    case: r
  }, r = "value"), t.kind) {
    case "message":
      const o = t.T;
      if (e === null && o.typeName != "google.protobuf.Value") return;
      let i = n[r];
      isMessage(i) ? i.fromJson(e, a) : (n[r] = i = o.fromJson(e, a), o.fieldWrapper && !t.oneof && (n[r] = o.fieldWrapper.unwrapField(i)));
      break;
    case "enum":
      const l = readEnum(t.T, e, a.ignoreUnknownFields, !1);
      switch (l) {
        case tokenNull:
          clearField(t, n);
          break;
        case tokenIgnoredUnknownEnum:
          break;
        default:
          n[r] = l;
          break;
      }
      break;
    case "scalar":
      try {
        const c = readScalar(t.T, e, t.L, !1);
        switch (c) {
          case tokenNull:
            clearField(t, n);
            break;
          default:
            n[r] = c;
            break;
        }
      } catch (c) {
        let u = `cannot decode field ${s.typeName}.${t.name} from JSON: ${debugJsonValue(e)}`;
        throw c instanceof Error && c.message.length > 0 && (u += `: ${c.message}`), new Error(u);
      }
      break;
  }
}
function readMapKey(n, e) {
  if (n === ScalarType.BOOL) switch (e) {
    case "true":
      e = !0;
      break;
    case "false":
      e = !1;
      break;
  }
  return readScalar(n, e, LongType.BIGINT, !0).toString();
}
function readScalar(n, e, t, a) {
  if (e === null) return a ? scalarZeroValue(n, t) : tokenNull;
  switch (n) {
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      if (e === "NaN") return Number.NaN;
      if (e === "Infinity") return Number.POSITIVE_INFINITY;
      if (e === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (e === "" || typeof e == "string" && e.trim().length !== e.length || typeof e != "string" && typeof e != "number") break;
      const s = Number(e);
      if (Number.isNaN(s) || !Number.isFinite(s)) break;
      return n == ScalarType.FLOAT && assertFloat32(s), s;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.UINT32:
      let r;
      if (typeof e == "number" ? r = e : typeof e == "string" && e.length > 0 && e.trim().length === e.length && (r = Number(e)), r === void 0) break;
      return n == ScalarType.UINT32 || n == ScalarType.FIXED32 ? assertUInt32(r) : assertInt32(r), r;
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const o = protoInt64.parse(e);
      return t ? o.toString() : o;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const i = protoInt64.uParse(e);
      return t ? i.toString() : i;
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
function readEnum(n, e, t, a) {
  if (e === null) return n.typeName == "google.protobuf.NullValue" ? 0 : a ? n.values[0].no : tokenNull;
  switch (typeof e) {
    case "number":
      if (Number.isInteger(e)) return e;
      break;
    case "string":
      const s = n.findName(e);
      if (s !== void 0) return s.no;
      if (t) return tokenIgnoredUnknownEnum;
      break;
  }
  throw new Error(`cannot decode enum ${n.typeName} from JSON: ${debugJsonValue(e)}`);
}
function canEmitFieldDefaultValue(n) {
  return n.repeated || n.kind == "map" ? !0 : !(n.oneof || n.kind == "message" || n.opt || n.req);
}
function writeField(n, e, t) {
  if (n.kind == "map") {
    assert2(typeof e == "object" && e != null);
    const a = {},
      s = Object.entries(e);
    switch (n.V.kind) {
      case "scalar":
        for (const [o, i] of s) a[o.toString()] = writeScalar(n.V.T, i);
        break;
      case "message":
        for (const [o, i] of s) a[o.toString()] = i.toJson(t);
        break;
      case "enum":
        const r = n.V.T;
        for (const [o, i] of s) a[o.toString()] = writeEnum(r, i, t.enumAsInteger);
        break;
    }
    return t.emitDefaultValues || s.length > 0 ? a : void 0;
  }
  if (n.repeated) {
    assert2(Array.isArray(e));
    const a = [];
    switch (n.kind) {
      case "scalar":
        for (let s = 0; s < e.length; s++) a.push(writeScalar(n.T, e[s]));
        break;
      case "enum":
        for (let s = 0; s < e.length; s++) a.push(writeEnum(n.T, e[s], t.enumAsInteger));
        break;
      case "message":
        for (let s = 0; s < e.length; s++) a.push(e[s].toJson(t));
        break;
    }
    return t.emitDefaultValues || a.length > 0 ? a : void 0;
  }
  switch (n.kind) {
    case "scalar":
      return writeScalar(n.T, e);
    case "enum":
      return writeEnum(n.T, e, t.enumAsInteger);
    case "message":
      return wrapField(n.T, e).toJson(t);
  }
}
function writeEnum(n, e, t) {
  return assert2(typeof e == "number"), n.typeName == "google.protobuf.NullValue" ? null : t ? e : n.findNumber(e)?.name ?? e;
}
function writeScalar(n, e) {
  switch (n) {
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
var WireType = (n => (n[n.Varint = 0] = "Varint", n[n.Bit64 = 1] = "Bit64", n[n.LengthDelimited = 2] = "LengthDelimited", n[n.StartGroup = 3] = "StartGroup", n[n.EndGroup = 4] = "EndGroup", n[n.Bit32 = 5] = "Bit32", n))(WireType || {}),
  BinaryWriter = class {
    constructor(n) {
      this.stack = [], this.textEncoder = n ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let n = 0;
      for (let a = 0; a < this.chunks.length; a++) n += this.chunks[a].length;
      let e = new Uint8Array(n),
        t = 0;
      for (let a = 0; a < this.chunks.length; a++) e.set(this.chunks[a], t), t += this.chunks[a].length;
      return this.chunks = [], e;
    }
    fork() {
      return this.stack.push({
        chunks: this.chunks,
        buf: this.buf
      }), this.chunks = [], this.buf = [], this;
    }
    join() {
      let n = this.finish(),
        e = this.stack.pop();
      if (!e) throw new Error("invalid state, fork stack empty");
      return this.chunks = e.chunks, this.buf = e.buf, this.uint32(n.byteLength), this.raw(n);
    }
    tag(n, e) {
      return this.uint32((n << 3 | e) >>> 0);
    }
    raw(n) {
      return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(n), this;
    }
    uint32(n) {
      for (assertUInt32(n); n > 127;) this.buf.push(n & 127 | 128), n = n >>> 7;
      return this.buf.push(n), this;
    }
    int32(n) {
      return assertInt32(n), varint32write(n, this.buf), this;
    }
    bool(n) {
      return this.buf.push(n ? 1 : 0), this;
    }
    bytes(n) {
      return this.uint32(n.byteLength), this.raw(n);
    }
    string(n) {
      let e = this.textEncoder.encode(n);
      return this.uint32(e.byteLength), this.raw(e);
    }
    float(n) {
      assertFloat32(n);
      let e = new Uint8Array(4);
      return new DataView(e.buffer).setFloat32(0, n, !0), this.raw(e);
    }
    double(n) {
      let e = new Uint8Array(8);
      return new DataView(e.buffer).setFloat64(0, n, !0), this.raw(e);
    }
    fixed32(n) {
      assertUInt32(n);
      let e = new Uint8Array(4);
      return new DataView(e.buffer).setUint32(0, n, !0), this.raw(e);
    }
    sfixed32(n) {
      assertInt32(n);
      let e = new Uint8Array(4);
      return new DataView(e.buffer).setInt32(0, n, !0), this.raw(e);
    }
    sint32(n) {
      return assertInt32(n), n = (n << 1 ^ n >> 31) >>> 0, varint32write(n, this.buf), this;
    }
    sfixed64(n) {
      let e = new Uint8Array(8),
        t = new DataView(e.buffer),
        a = protoInt64.enc(n);
      return t.setInt32(0, a.lo, !0), t.setInt32(4, a.hi, !0), this.raw(e);
    }
    fixed64(n) {
      let e = new Uint8Array(8),
        t = new DataView(e.buffer),
        a = protoInt64.uEnc(n);
      return t.setInt32(0, a.lo, !0), t.setInt32(4, a.hi, !0), this.raw(e);
    }
    int64(n) {
      let e = protoInt64.enc(n);
      return varint64write(e.lo, e.hi, this.buf), this;
    }
    sint64(n) {
      let e = protoInt64.enc(n),
        t = e.hi >> 31,
        a = e.lo << 1 ^ t,
        s = (e.hi << 1 | e.lo >>> 31) ^ t;
      return varint64write(a, s, this.buf), this;
    }
    uint64(n) {
      let e = protoInt64.uEnc(n);
      return varint64write(e.lo, e.hi, this.buf), this;
    }
  },
  BinaryReader = class {
    constructor(n, e) {
      this.varint64 = varint64read, this.uint32 = varint32read, this.buf = n, this.len = n.length, this.pos = 0, this.view = new DataView(n.buffer, n.byteOffset, n.byteLength), this.textDecoder = e ?? new TextDecoder();
    }
    tag() {
      let n = this.uint32(),
        e = n >>> 3,
        t = n & 7;
      if (e <= 0 || t < 0 || t > 5) throw new Error("illegal tag: field no " + e + " wire type " + t);
      return [e, t];
    }
    skip(n, e) {
      let t = this.pos;
      switch (n) {
        case 0:
          for (; this.buf[this.pos++] & 128;);
          break;
        case 1:
          this.pos += 4;
        case 5:
          this.pos += 4;
          break;
        case 2:
          let a = this.uint32();
          this.pos += a;
          break;
        case 3:
          for (;;) {
            const [s, r] = this.tag();
            if (r === 4) {
              if (e !== void 0 && s !== e) throw new Error("invalid end group tag");
              break;
            }
            this.skip(r, s);
          }
          break;
        default:
          throw new Error("cant skip wire type " + n);
      }
      return this.assertBounds(), this.buf.subarray(t, this.pos);
    }
    assertBounds() {
      if (this.pos > this.len) throw new RangeError("premature EOF");
    }
    int32() {
      return this.uint32() | 0;
    }
    sint32() {
      let n = this.uint32();
      return n >>> 1 ^ -(n & 1);
    }
    int64() {
      return protoInt64.dec(...this.varint64());
    }
    uint64() {
      return protoInt64.uDec(...this.varint64());
    }
    sint64() {
      let [n, e] = this.varint64(),
        t = -(n & 1);
      return n = (n >>> 1 | (e & 1) << 31) ^ t, e = e >>> 1 ^ t, protoInt64.dec(n, e);
    }
    bool() {
      let [n, e] = this.varint64();
      return n !== 0 || e !== 0;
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
      let n = this.uint32(),
        e = this.pos;
      return this.pos += n, this.assertBounds(), this.buf.subarray(e, e + n);
    }
    string() {
      return this.textDecoder.decode(this.bytes());
    }
  },
  unknownFieldsSymbol = Symbol("@bufbuild/protobuf/unknown-fields"),
  readDefaults = {
    readUnknownFields: !0,
    readerFactory: n => new BinaryReader(n)
  },
  writeDefaults = {
    writeUnknownFields: !0,
    writerFactory: () => new BinaryWriter()
  };
function makeReadOptions2(n) {
  return n ? {
    ...readDefaults,
    ...n
  } : readDefaults;
}
function makeWriteOptions2(n) {
  return n ? {
    ...writeDefaults,
    ...n
  } : writeDefaults;
}
function makeBinaryFormat() {
  return {
    makeReadOptions: makeReadOptions2,
    makeWriteOptions: makeWriteOptions2,
    listUnknownFields(n) {
      return n[unknownFieldsSymbol] ?? [];
    },
    discardUnknownFields(n) {
      delete n[unknownFieldsSymbol];
    },
    writeUnknownFields(n, e) {
      const a = n[unknownFieldsSymbol];
      if (a) for (const s of a) e.tag(s.no, s.wireType).raw(s.data);
    },
    onUnknownField(n, e, t, a) {
      const s = n;
      Array.isArray(s[unknownFieldsSymbol]) || (s[unknownFieldsSymbol] = []), s[unknownFieldsSymbol].push({
        no: e,
        wireType: t,
        data: new Uint8Array(a)
      });
    },
    readMessage(n, e, t, a, s) {
      const r = n.getType(),
        o = s ? e.len : e.pos + t;
      let i, l;
      for (; e.pos < o && ([i, l] = e.tag(), !(s === !0 && l == WireType.EndGroup));) {
        const c = r.fields.find(i);
        if (!c) {
          const u = e.skip(l, i);
          a.readUnknownFields && this.onUnknownField(n, i, l, u);
          continue;
        }
        readField2(n, e, c, l, a);
      }
      if (s && (l != WireType.EndGroup || i !== t)) throw new Error("invalid end group tag");
    },
    readField: readField2,
    writeMessage(n, e, t) {
      const a = n.getType();
      for (const s of a.fields.byNumber()) {
        if (!isFieldSet(s, n)) {
          if (s.req) throw new Error(`cannot encode field ${a.typeName}.${s.name} to binary: required field not set`);
          continue;
        }
        const r = s.oneof ? n[s.oneof.localName].value : n[s.localName];
        writeField2(s, r, e, t);
      }
      return t.writeUnknownFields && this.writeUnknownFields(n, e), e;
    },
    writeField(n, e, t, a) {
      e !== void 0 && writeField2(n, e, t, a);
    }
  };
}
function readField2(n, e, t, a, s) {
  let {
    repeated: r,
    localName: o
  } = t;
  switch (t.oneof && (n = n[t.oneof.localName], n.case != o && delete n.value, n.case = o, o = "value"), t.kind) {
    case "scalar":
    case "enum":
      const i = t.kind == "enum" ? ScalarType.INT32 : t.T;
      let l = readScalar2;
      if (t.kind == "scalar" && t.L > 0 && (l = readScalarLTString), r) {
        let d = n[o];
        if (a == WireType.LengthDelimited && i != ScalarType.STRING && i != ScalarType.BYTES) {
          let k = e.uint32() + e.pos;
          for (; e.pos < k;) d.push(l(e, i));
        } else d.push(l(e, i));
      } else n[o] = l(e, i);
      break;
    case "message":
      const c = t.T;
      r ? n[o].push(readMessageField(e, new c(), s, t)) : isMessage(n[o]) ? readMessageField(e, n[o], s, t) : (n[o] = readMessageField(e, new c(), s, t), c.fieldWrapper && !t.oneof && !t.repeated && (n[o] = c.fieldWrapper.unwrapField(n[o])));
      break;
    case "map":
      let [u, m] = readMapEntry(t, e, s);
      n[o][u] = m;
      break;
  }
}
function readMessageField(n, e, t, a) {
  const s = e.getType().runtime.bin,
    r = a?.delimited;
  return s.readMessage(e, n, r ? a.no : n.uint32(), t, r), e;
}
function readMapEntry(n, e, t) {
  const a = e.uint32(),
    s = e.pos + a;
  let r, o;
  for (; e.pos < s;) {
    const [i] = e.tag();
    switch (i) {
      case 1:
        r = readScalar2(e, n.K);
        break;
      case 2:
        switch (n.V.kind) {
          case "scalar":
            o = readScalar2(e, n.V.T);
            break;
          case "enum":
            o = e.int32();
            break;
          case "message":
            o = readMessageField(e, new n.V.T(), t, void 0);
            break;
        }
        break;
    }
  }
  if (r === void 0 && (r = scalarZeroValue(n.K, LongType.BIGINT)), typeof r != "string" && typeof r != "number" && (r = r.toString()), o === void 0) switch (n.V.kind) {
    case "scalar":
      o = scalarZeroValue(n.V.T, LongType.BIGINT);
      break;
    case "enum":
      o = n.V.T.values[0].no;
      break;
    case "message":
      o = new n.V.T();
      break;
  }
  return [r, o];
}
function readScalarLTString(n, e) {
  const t = readScalar2(n, e);
  return typeof t == "bigint" ? t.toString() : t;
}
function readScalar2(n, e) {
  switch (e) {
    case ScalarType.STRING:
      return n.string();
    case ScalarType.BOOL:
      return n.bool();
    case ScalarType.DOUBLE:
      return n.double();
    case ScalarType.FLOAT:
      return n.float();
    case ScalarType.INT32:
      return n.int32();
    case ScalarType.INT64:
      return n.int64();
    case ScalarType.UINT64:
      return n.uint64();
    case ScalarType.FIXED64:
      return n.fixed64();
    case ScalarType.BYTES:
      return n.bytes();
    case ScalarType.FIXED32:
      return n.fixed32();
    case ScalarType.SFIXED32:
      return n.sfixed32();
    case ScalarType.SFIXED64:
      return n.sfixed64();
    case ScalarType.SINT64:
      return n.sint64();
    case ScalarType.UINT32:
      return n.uint32();
    case ScalarType.SINT32:
      return n.sint32();
  }
}
function writeField2(n, e, t, a) {
  assert2(e !== void 0);
  const s = n.repeated;
  switch (n.kind) {
    case "scalar":
    case "enum":
      let r = n.kind == "enum" ? ScalarType.INT32 : n.T;
      if (s) {
        if (assert2(Array.isArray(e)), n.packed) writePacked(t, r, n.no, e);else for (const o of e) writeScalar2(t, r, n.no, o);
      } else writeScalar2(t, r, n.no, e);
      break;
    case "message":
      if (s) {
        assert2(Array.isArray(e));
        for (const o of e) writeMessageField(t, a, n, o);
      } else writeMessageField(t, a, n, e);
      break;
    case "map":
      assert2(typeof e == "object" && e != null);
      for (const [o, i] of Object.entries(e)) writeMapEntry(t, a, n, o, i);
      break;
  }
}
function writeMapEntry(n, e, t, a, s) {
  n.tag(t.no, WireType.LengthDelimited), n.fork();
  let r = a;
  switch (t.K) {
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      r = Number.parseInt(a);
      break;
    case ScalarType.BOOL:
      assert2(a == "true" || a == "false"), r = a == "true";
      break;
  }
  switch (writeScalar2(n, t.K, 1, r), t.V.kind) {
    case "scalar":
      writeScalar2(n, t.V.T, 2, s);
      break;
    case "enum":
      writeScalar2(n, ScalarType.INT32, 2, s);
      break;
    case "message":
      assert2(s !== void 0), n.tag(2, WireType.LengthDelimited).bytes(s.toBinary(e));
      break;
  }
  n.join();
}
function writeMessageField(n, e, t, a) {
  const s = wrapField(t.T, a);
  t.delimited ? n.tag(t.no, WireType.StartGroup).raw(s.toBinary(e)).tag(t.no, WireType.EndGroup) : n.tag(t.no, WireType.LengthDelimited).bytes(s.toBinary(e));
}
function writeScalar2(n, e, t, a) {
  assert2(a !== void 0);
  let [s, r] = scalarTypeInfo(e);
  n.tag(t, s)[r](a);
}
function writePacked(n, e, t, a) {
  if (!a.length) return;
  n.tag(t, WireType.LengthDelimited).fork();
  let [, s] = scalarTypeInfo(e);
  for (let r = 0; r < a.length; r++) n[s](a[r]);
  n.join();
}
function scalarTypeInfo(n) {
  let e = WireType.Varint;
  switch (n) {
    case ScalarType.BYTES:
    case ScalarType.STRING:
      e = WireType.LengthDelimited;
      break;
    case ScalarType.DOUBLE:
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
      e = WireType.Bit64;
      break;
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.FLOAT:
      e = WireType.Bit32;
      break;
  }
  const t = ScalarType[n].toLowerCase();
  return [e, t];
}
function makeUtilCommon() {
  return {
    setEnumType,
    initPartial(n, e) {
      if (n === void 0) return;
      const t = e.getType();
      for (const a of t.fields.byMember()) {
        const s = a.localName,
          r = e,
          o = n;
        if (o[s] != null) switch (a.kind) {
          case "oneof":
            const i = o[s].case;
            if (i === void 0) continue;
            const l = a.findField(i);
            let c = o[s].value;
            l && l.kind == "message" && !isMessage(c, l.T) ? c = new l.T(c) : l && l.kind === "scalar" && l.T === ScalarType.BYTES && (c = toU8Arr(c)), r[s] = {
              case: i,
              value: c
            };
            break;
          case "scalar":
          case "enum":
            let u = o[s];
            a.T === ScalarType.BYTES && (u = a.repeated ? u.map(toU8Arr) : toU8Arr(u)), r[s] = u;
            break;
          case "map":
            switch (a.V.kind) {
              case "scalar":
              case "enum":
                if (a.V.T === ScalarType.BYTES) for (const [g, k] of Object.entries(o[s])) r[s][g] = toU8Arr(k);else Object.assign(r[s], o[s]);
                break;
              case "message":
                const d = a.V.T;
                for (const g of Object.keys(o[s])) {
                  let k = o[s][g];
                  d.fieldWrapper || (k = new d(k)), r[s][g] = k;
                }
                break;
            }
            break;
          case "message":
            const m = a.T;
            if (a.repeated) r[s] = o[s].map(d => isMessage(d, m) ? d : new m(d));else {
              const d = o[s];
              m.fieldWrapper ? m.typeName === "google.protobuf.BytesValue" ? r[s] = toU8Arr(d) : r[s] = d : r[s] = isMessage(d, m) ? d : new m(d);
            }
            break;
        }
      }
    },
    equals(n, e, t) {
      return e === t ? !0 : !e || !t ? !1 : n.fields.byMember().every(a => {
        const s = e[a.localName],
          r = t[a.localName];
        if (a.repeated) {
          if (s.length !== r.length) return !1;
          switch (a.kind) {
            case "message":
              return s.every((o, i) => a.T.equals(o, r[i]));
            case "scalar":
              return s.every((o, i) => scalarEquals(a.T, o, r[i]));
            case "enum":
              return s.every((o, i) => scalarEquals(ScalarType.INT32, o, r[i]));
          }
          throw new Error(`repeated cannot contain ${a.kind}`);
        }
        switch (a.kind) {
          case "message":
            return a.T.equals(s, r);
          case "enum":
            return scalarEquals(ScalarType.INT32, s, r);
          case "scalar":
            return scalarEquals(a.T, s, r);
          case "oneof":
            if (s.case !== r.case) return !1;
            const o = a.findField(s.case);
            if (o === void 0) return !0;
            switch (o.kind) {
              case "message":
                return o.T.equals(s.value, r.value);
              case "enum":
                return scalarEquals(ScalarType.INT32, s.value, r.value);
              case "scalar":
                return scalarEquals(o.T, s.value, r.value);
            }
            throw new Error(`oneof cannot contain ${o.kind}`);
          case "map":
            const i = Object.keys(s).concat(Object.keys(r));
            switch (a.V.kind) {
              case "message":
                const l = a.V.T;
                return i.every(u => l.equals(s[u], r[u]));
              case "enum":
                return i.every(u => scalarEquals(ScalarType.INT32, s[u], r[u]));
              case "scalar":
                const c = a.V.T;
                return i.every(u => scalarEquals(c, s[u], r[u]));
            }
            break;
        }
      });
    },
    clone(n) {
      const e = n.getType(),
        t = new e(),
        a = t;
      for (const s of e.fields.byMember()) {
        const r = n[s.localName];
        let o;
        if (s.repeated) o = r.map(cloneSingularField);else if (s.kind == "map") {
          o = a[s.localName];
          for (const [i, l] of Object.entries(r)) o[i] = cloneSingularField(l);
        } else s.kind == "oneof" ? o = s.findField(r.case) ? {
          case: r.case,
          value: cloneSingularField(r.value)
        } : {
          case: void 0
        } : o = cloneSingularField(r);
        a[s.localName] = o;
      }
      for (const s of e.runtime.bin.listUnknownFields(n)) e.runtime.bin.onUnknownField(a, s.no, s.wireType, s.data);
      return t;
    }
  };
}
function cloneSingularField(n) {
  if (n === void 0) return n;
  if (isMessage(n)) return n.clone();
  if (n instanceof Uint8Array) {
    const e = new Uint8Array(n.byteLength);
    return e.set(n), e;
  }
  return n;
}
function toU8Arr(n) {
  return n instanceof Uint8Array ? n : new Uint8Array(n);
}
function makeProtoRuntime(n, e, t) {
  return {
    syntax: n,
    json: makeJsonFormat(),
    bin: makeBinaryFormat(),
    util: {
      ...makeUtilCommon(),
      newFieldList: e,
      initFields: t
    },
    makeMessageType(a, s, r) {
      return makeMessageType(this, a, s, r);
    },
    makeEnum,
    makeEnumType,
    getEnumType,
    makeExtension(a, s, r) {
      return makeExtension(this, a, s, r);
    }
  };
}
var InternalFieldList = class {
  constructor(n, e) {
    this._fields = n, this._normalizer = e;
  }
  findJsonName(n) {
    if (!this.jsonNames) {
      const e = {};
      for (const t of this.list()) e[t.jsonName] = e[t.name] = t;
      this.jsonNames = e;
    }
    return this.jsonNames[n];
  }
  find(n) {
    if (!this.numbers) {
      const e = {};
      for (const t of this.list()) e[t.no] = t;
      this.numbers = e;
    }
    return this.numbers[n];
  }
  list() {
    return this.all || (this.all = this._normalizer(this._fields)), this.all;
  }
  byNumber() {
    return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((n, e) => n.no - e.no)), this.numbersAsc;
  }
  byMember() {
    if (!this.members) {
      this.members = [];
      const n = this.members;
      let e;
      for (const t of this.list()) t.oneof ? t.oneof !== e && (e = t.oneof, n.push(e)) : n.push(t);
    }
    return this.members;
  }
};
function localFieldName(n, e) {
  const t = protoCamelCase(n);
  return e ? t : safeObjectProperty(safeMessageProperty(t));
}
function localOneofName(n) {
  return localFieldName(n, !1);
}
var fieldJsonName = protoCamelCase;
function protoCamelCase(n) {
  let e = !1;
  const t = [];
  for (let a = 0; a < n.length; a++) {
    let s = n.charAt(a);
    switch (s) {
      case "_":
        e = !0;
        break;
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        t.push(s), e = !1;
        break;
      default:
        e && (e = !1, s = s.toUpperCase()), t.push(s);
        break;
    }
  }
  return t.join("");
}
var reservedObjectProperties = new Set(["constructor", "toString", "toJSON", "valueOf"]),
  reservedMessageProperties = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
  fallback = n => `${n}$`,
  safeMessageProperty = n => reservedMessageProperties.has(n) ? fallback(n) : n,
  safeObjectProperty = n => reservedObjectProperties.has(n) ? fallback(n) : n,
  InternalOneofInfo = class {
    constructor(n) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = n, this.localName = localOneofName(n);
    }
    addField(n) {
      assert2(n.oneof === this, `field ${n.name} not one of ${this.name}`), this.fields.push(n);
    }
    findField(n) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
      }
      return this._lookup[n];
    }
  };
function normalizeFieldInfos(n, e) {
  const t = [];
  let a;
  for (const s of typeof n == "function" ? n() : n) {
    const r = s;
    if (r.localName = localFieldName(s.name, s.oneof !== void 0), r.jsonName = s.jsonName ?? fieldJsonName(s.name), r.repeated = s.repeated ?? !1, s.kind == "scalar" && (r.L = s.L ?? LongType.BIGINT), r.delimited = s.delimited ?? !1, r.req = s.req ?? !1, r.opt = s.opt ?? !1, s.packed === void 0 && (e ? r.packed = s.kind == "enum" || s.kind == "scalar" && s.T != ScalarType.BYTES && s.T != ScalarType.STRING : r.packed = !1), s.oneof !== void 0) {
      const o = typeof s.oneof == "string" ? s.oneof : s.oneof.name;
      (!a || a.name != o) && (a = new InternalOneofInfo(o)), r.oneof = a, a.addField(r);
    }
    t.push(r);
  }
  return t;
}
var proto3 = makeProtoRuntime("proto3", n => new InternalFieldList(n, e => normalizeFieldInfos(e, !0)), n => {
    for (const e of n.getType().fields.byMember()) {
      if (e.opt) continue;
      const t = e.localName,
        a = n;
      if (e.repeated) {
        a[t] = [];
        continue;
      }
      switch (e.kind) {
        case "oneof":
          a[t] = {
            case: void 0
          };
          break;
        case "enum":
          a[t] = 0;
          break;
        case "map":
          a[t] = {};
          break;
        case "scalar":
          a[t] = scalarZeroValue(e.T, e.L);
          break;
        case "message":
          break;
      }
    }
  }),
  proto2 = makeProtoRuntime("proto2", n => new InternalFieldList(n, e => normalizeFieldInfos(e, !1)), n => {
    for (const e of n.getType().fields.byMember()) {
      const t = e.localName,
        a = n;
      if (e.repeated) {
        a[t] = [];
        continue;
      }
      switch (e.kind) {
        case "oneof":
          a[t] = {
            case: void 0
          };
          break;
        case "map":
          a[t] = {};
          break;
        case "scalar":
        case "enum":
        case "message":
          break;
      }
    }
  }),
  protoDouble = {
    NaN: Number.NaN,
    POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
    NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
  },
  Edition = (n => (n[n.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", n[n.EDITION_LEGACY = 900] = "EDITION_LEGACY", n[n.EDITION_PROTO2 = 998] = "EDITION_PROTO2", n[n.EDITION_PROTO3 = 999] = "EDITION_PROTO3", n[n.EDITION_2023 = 1e3] = "EDITION_2023", n[n.EDITION_2024 = 1001] = "EDITION_2024", n[n.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", n[n.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", n[n.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", n[n.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", n[n.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", n[n.EDITION_MAX = 2147483647] = "EDITION_MAX", n))(Edition || {});