function Hn(e, n, a, s) {
    if (null === n) return s ? Sn(e, a) : Yn;
    switch (e) {
      case hn.DOUBLE:
      case hn.FLOAT:
        if ("NaN" === n) return Number.NaN;
        if ("Infinity" === n) return Number.POSITIVE_INFINITY;
        if ("-Infinity" === n) return Number.NEGATIVE_INFINITY;
        if ("" === n) break;
        if ("string" == typeof n && n.trim().length !== n.length) break;
        if ("string" != typeof n && "number" != typeof n) break;
        const s = Number(n);
        if (Number.isNaN(s)) break;
        if (!Number.isFinite(s)) break;
        return e == hn.FLOAT && nn(s), s;
      case hn.INT32:
      case hn.FIXED32:
      case hn.SFIXED32:
      case hn.SINT32:
      case hn.UINT32:
        let o;
        if ("number" == typeof n ? o = n : "string" == typeof n && n.length > 0 && n.trim().length === n.length && (o = Number(n)), void 0 === o) break;
        return e == hn.UINT32 || e == hn.FIXED32 ? en(o) : Ze(o), o;
      case hn.INT64:
      case hn.SFIXED64:
      case hn.SINT64:
        if ("number" != typeof n && "string" != typeof n) break;
        const t = vn.parse(n);
        return a ? t.toString() : t;
      case hn.FIXED64:
      case hn.UINT64:
        if ("number" != typeof n && "string" != typeof n) break;
        const r = vn.uParse(n);
        return a ? r.toString() : r;
      case hn.BOOL:
        if ("boolean" != typeof n) break;
        return n;
      case hn.STRING:
        if ("string" != typeof n) break;
        try {
          encodeURIComponent(n);
        } catch (e) {
          throw new Error("invalid UTF8");
        }
        return n;
      case hn.BYTES:
        if ("" === n) return new Uint8Array(0);
        if ("string" != typeof n) break;
        return Mn.dec(n);
    }
    throw new Error();
  }
  function Wn(e, n, a, s) {
    if (null === n) return "google.protobuf.NullValue" == e.typeName ? 0 : s ? e.values[0].no : Yn;
    switch (typeof n) {
      case "number":
        if (Number.isInteger(n)) return n;
        break;
      case "string":
        const s = e.findName(n);
        if (void 0 !== s) return s.no;
        if (a) return Vn;
    }
    throw new Error(`cannot decode enum ${e.typeName} from JSON: ${Jn(n)}`);
  }
  function Xn(e) {
    return !(!e.repeated && "map" != e.kind) || !e.oneof && "message" != e.kind && !e.opt && !e.req;
  }
  function $n(e, n, a) {
    if ("map" == e.kind) {
      Qe("object" == typeof n && null != n);
      const s = {},
        o = Object.entries(n);
      switch (e.V.kind) {
        case "scalar":
          for (const [n, a] of o) s[n.toString()] = Qn(e.V.T, a);
          break;
        case "message":
          for (const [e, n] of o) s[e.toString()] = n.toJson(a);
          break;
        case "enum":
          const n = e.V.T;
          for (const [e, t] of o) s[e.toString()] = zn(n, t, a.enumAsInteger);
      }
      return a.emitDefaultValues || o.length > 0 ? s : void 0;
    }
    if (e.repeated) {
      Qe(Array.isArray(n));
      const s = [];
      switch (e.kind) {
        case "scalar":
          for (let a = 0; a < n.length; a++) s.push(Qn(e.T, n[a]));
          break;
        case "enum":
          for (let o = 0; o < n.length; o++) s.push(zn(e.T, n[o], a.enumAsInteger));
          break;
        case "message":
          for (let e = 0; e < n.length; e++) s.push(n[e].toJson(a));
      }
      return a.emitDefaultValues || s.length > 0 ? s : void 0;
    }
    switch (e.kind) {
      case "scalar":
        return Qn(e.T, n);
      case "enum":
        return zn(e.T, n, a.enumAsInteger);
      case "message":
        return Un(e.T, n).toJson(a);
    }
  }
  function zn(e, n, a) {
    if (Qe("number" == typeof n), "google.protobuf.NullValue" == e.typeName) return null;
    if (a) return n;
    const s = e.findNumber(n);
    return s?.name ?? n;
  }
  function Qn(e, n) {
    switch (e) {
      case hn.INT32:
      case hn.SFIXED32:
      case hn.SINT32:
      case hn.FIXED32:
      case hn.UINT32:
        return Qe("number" == typeof n), n;
      case hn.FLOAT:
      case hn.DOUBLE:
        return Qe("number" == typeof n), Number.isNaN(n) ? "NaN" : n === Number.POSITIVE_INFINITY ? "Infinity" : n === Number.NEGATIVE_INFINITY ? "-Infinity" : n;
      case hn.STRING:
        return Qe("string" == typeof n), n;
      case hn.BOOL:
        return Qe("boolean" == typeof n), n;
      case hn.UINT64:
      case hn.FIXED64:
      case hn.INT64:
      case hn.SFIXED64:
      case hn.SINT64:
        return Qe("bigint" == typeof n || "string" == typeof n || "number" == typeof n), n.toString();
      case hn.BYTES:
        return Qe(n instanceof Uint8Array), Mn.enc(n);
    }
  }
  var Zn = (e => (e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32", e))(Zn || {});
  class ea {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let e = 0;
      for (let n = 0; n < this.chunks.length; n++) e += this.chunks[n].length;
      let n = new Uint8Array(e),
        a = 0;
      for (let e = 0; e < this.chunks.length; e++) n.set(this.chunks[e], a), a += this.chunks[e].length;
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
      for (en(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return Ze(e), fn(e, this.buf), this;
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
      nn(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setFloat32(0, e, !0), this.raw(n);
    }
    double(e) {
      let n = new Uint8Array(8);
      return new DataView(n.buffer).setFloat64(0, e, !0), this.raw(n);
    }
    fixed32(e) {
      en(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setUint32(0, e, !0), this.raw(n);
    }
    sfixed32(e) {
      Ze(e);
      let n = new Uint8Array(4);
      return new DataView(n.buffer).setInt32(0, e, !0), this.raw(n);
    }
    sint32(e) {
      return Ze(e), fn(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
    }
    sfixed64(e) {
      let n = new Uint8Array(8),
        a = new DataView(n.buffer),
        s = vn.enc(e);
      return a.setInt32(0, s.lo, !0), a.setInt32(4, s.hi, !0), this.raw(n);
    }
    fixed64(e) {
      let n = new Uint8Array(8),
        a = new DataView(n.buffer),
        s = vn.uEnc(e);
      return a.setInt32(0, s.lo, !0), a.setInt32(4, s.hi, !0), this.raw(n);
    }
    int64(e) {
      let n = vn.enc(e);
      return cn(n.lo, n.hi, this.buf), this;
    }
    sint64(e) {
      let n = vn.enc(e),
        a = n.hi >> 31;
      return cn(n.lo << 1 ^ a, (n.hi << 1 | n.lo >>> 31) ^ a, this.buf), this;
    }
    uint64(e) {
      let n = vn.uEnc(e);
      return cn(n.lo, n.hi, this.buf), this;
    }
  }
  class na {
    constructor(e, n) {
      this.varint64 = dn, this.uint32 = En, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = n ?? new TextDecoder();
    }
    tag() {
      let e = this.uint32(),
        n = e >>> 3,
        a = 7 & e;
      if (n <= 0 || a < 0 || a > 5) throw new Error("illegal tag: field no " + n + " wire type " + a);
      return [n, a];
    }
    skip(e, n) {
      let a = this.pos;
      switch (e) {
        case 0:
          for (; 128 & this.buf[this.pos++];);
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
            const [e, a] = this.tag();
            if (4 === a) {
              if (void 0 !== n && e !== n) throw new Error("invalid end group tag");
              break;
            }
            this.skip(a, e);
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
      return 0 | this.uint32();
    }
    sint32() {
      let e = this.uint32();
      return e >>> 1 ^ -(1 & e);
    }
    int64() {
      return vn.dec(...this.varint64());
    }
    uint64() {
      return vn.uDec(...this.varint64());
    }
    sint64() {
      let [e, n] = this.varint64(),
        a = -(1 & e);
      return e = (e >>> 1 | (1 & n) << 31) ^ a, n = n >>> 1 ^ a, vn.dec(e, n);
    }
    bool() {
      let [e, n] = this.varint64();
      return 0 !== e || 0 !== n;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
      return vn.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return vn.dec(this.sfixed32(), this.sfixed32());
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
  }
  const aa = Symbol("@bufbuild/protobuf/unknown-fields"),
    sa = {
      readUnknownFields: !0,
      readerFactory: e => new na(e)
    },
    oa = {
      writeUnknownFields: !0,
      writerFactory: () => new ea()
    };
  function ta(e) {
    return e ? {
      ...sa,
      ...e
    } : sa;
  }
  function ra(e) {
    return e ? {
      ...oa,
      ...e
    } : oa;
  }
  function ia(e, n, a, s, o) {
    let {
      repeated: t,
      localName: r
    } = a;
    switch (a.oneof && ((e = e[a.oneof.localName]).case != r && delete e.value, e.case = r, r = "value"), a.kind) {
      case "scalar":
      case "enum":
        const i = "enum" == a.kind ? hn.INT32 : a.T;
        let m = da;
        if ("scalar" == a.kind && a.L > 0 && (m = la), t) {
          let a = e[r];
          if (s == Zn.LengthDelimited && i != hn.STRING && i != hn.BYTES) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e;) a.push(m(n, i));
          } else a.push(m(n, i));
        } else e[r] = m(n, i);
        break;
      case "message":
        const l = a.T;
        t ? e[r].push(ma(n, new l(), o, a)) : Ln(e[r]) ? ma(n, e[r], o, a) : (e[r] = ma(n, new l(), o, a), !l.fieldWrapper || a.oneof || a.repeated || (e[r] = l.fieldWrapper.unwrapField(e[r])));
        break;
      case "map":
        let [d, c] = function (e, n, a) {
          const s = n.uint32(),
            o = n.pos + s;
          let t, r;
          for (; n.pos < o;) {
            const [s] = n.tag();
            switch (s) {
              case 1:
                t = da(n, e.K);
                break;
              case 2:
                switch (e.V.kind) {
                  case "scalar":
                    r = da(n, e.V.T);
                    break;
                  case "enum":
                    r = n.int32();
                    break;
                  case "message":
                    r = ma(n, new e.V.T(), a, void 0);
                }
            }
          }
          void 0 === t && (t = Sn(e.K, yn.BIGINT));
          "string" != typeof t && "number" != typeof t && (t = t.toString());
          if (void 0 === r) switch (e.V.kind) {
            case "scalar":
              r = Sn(e.V.T, yn.BIGINT);
              break;
            case "enum":
              r = e.V.T.values[0].no;
              break;
            case "message":
              r = new e.V.T();
          }
          return [t, r];
        }(a, n, o);
        e[r][d] = c;
    }
  }
  function ma(e, n, a, s) {
    const o = n.getType().runtime.bin,
      t = s?.delimited;
    return o.readMessage(n, e, t ? s.no : e.uint32(), a, t), n;
  }
  function la(e, n) {
    const a = da(e, n);
    return "bigint" == typeof a ? a.toString() : a;
  }
  function da(e, n) {
    switch (n) {
      case hn.STRING:
        return e.string();
      case hn.BOOL:
        return e.bool();
      case hn.DOUBLE:
        return e.double();
      case hn.FLOAT:
        return e.float();
      case hn.INT32:
        return e.int32();
      case hn.INT64:
        return e.int64();
      case hn.UINT64:
        return e.uint64();
      case hn.FIXED64:
        return e.fixed64();
      case hn.BYTES:
        return e.bytes();
      case hn.FIXED32:
        return e.fixed32();
      case hn.SFIXED32:
        return e.sfixed32();
      case hn.SFIXED64:
        return e.sfixed64();
      case hn.SINT64:
        return e.sint64();
      case hn.UINT32:
        return e.uint32();
      case hn.SINT32:
        return e.sint32();
    }
  }
  function ca(e, n, a, s) {
    Qe(void 0 !== n);
    const o = e.repeated;
    switch (e.kind) {
      case "scalar":
      case "enum":
        let t = "enum" == e.kind ? hn.INT32 : e.T;
        if (o) {
          if (Qe(Array.isArray(n)), e.packed) !function (e, n, a, s) {
            if (!s.length) return;
            e.tag(a, Zn.LengthDelimited).fork();
            let [, o] = _a(n);
            for (let n = 0; n < s.length; n++) e[o](s[n]);
            e.join();
          }(a, t, e.no, n);else for (const s of n) ua(a, t, e.no, s);
        } else ua(a, t, e.no, n);
        break;
      case "message":
        if (o) {
          Qe(Array.isArray(n));
          for (const o of n) pa(a, s, e, o);
        } else pa(a, s, e, n);
        break;
      case "map":
        Qe("object" == typeof n && null != n);
        for (const [o, t] of Object.entries(n)) Ta(a, s, e, o, t);
    }
  }
  function Ta(e, n, a, s, o) {
    e.tag(a.no, Zn.LengthDelimited), e.fork();
    let t = s;
    switch (a.K) {
      case hn.INT32:
      case hn.FIXED32:
      case hn.UINT32:
      case hn.SFIXED32:
      case hn.SINT32:
        t = Number.parseInt(s);
        break;
      case hn.BOOL:
        Qe("true" == s || "false" == s), t = "true" == s;
    }
    switch (ua(e, a.K, 1, t), a.V.kind) {
      case "scalar":
        ua(e, a.V.T, 2, o);
        break;
      case "enum":
        ua(e, hn.INT32, 2, o);
        break;
      case "message":
        Qe(void 0 !== o), e.tag(2, Zn.LengthDelimited).bytes(o.toBinary(n));
    }
    e.join();
  }
  function pa(e, n, a, s) {
    const o = Un(a.T, s);
    a.delimited ? e.tag(a.no, Zn.StartGroup).raw(o.toBinary(n)).tag(a.no, Zn.EndGroup) : e.tag(a.no, Zn.LengthDelimited).bytes(o.toBinary(n));
  }
  function ua(e, n, a, s) {
    Qe(void 0 !== s);
    let [o, t] = _a(n);
    e.tag(a, o)[t](s);
  }
  function _a(e) {
    let n = Zn.Varint;
    switch (e) {
      case hn.BYTES:
      case hn.STRING:
        n = Zn.LengthDelimited;
        break;
      case hn.DOUBLE:
      case hn.FIXED64:
      case hn.SFIXED64:
        n = Zn.Bit64;
        break;
      case hn.FIXED32:
      case hn.SFIXED32:
      case hn.FLOAT:
        n = Zn.Bit32;
    }
    return [n, hn[e].toLowerCase()];
  }
  function ka(e) {
    if (void 0 === e) return e;
    if (Ln(e)) return e.clone();
    if (e instanceof Uint8Array) {
      const n = new Uint8Array(e.byteLength);
      return n.set(e), n;
    }
    return e;
  }
  function ga(e) {
    return e instanceof Uint8Array ? e : new Uint8Array(e);
  }
  function fa(e, n, a) {
    return {
      syntax: e,
      json: {
        makeReadOptions: Gn,
        makeWriteOptions: qn,
        readMessage(e, n, a, s) {
          if (null == n || Array.isArray(n) || "object" != typeof n) throw new Error(`cannot decode message ${e.typeName} from JSON: ${Jn(n)}`);
          s = s ?? new e();
          const o = new Map(),
            t = a.typeRegistry;
          for (const [r, i] of Object.entries(n)) {
            const n = e.fields.findJsonName(r);
            if (n) {
              if (n.oneof) {
                if (null === i && "scalar" == n.kind) continue;
                const a = o.get(n.oneof);
                if (void 0 !== a) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${n.oneof.name}" present: "${a}", "${r}"`);
                o.set(n.oneof, r);
              }
              Kn(s, i, n, a, e);
            } else {
              let n = !1;
              if (t?.findExtension && r.startsWith("[") && r.endsWith("]")) {
                const o = t.findExtension(r.substring(1, r.length - 1));
                if (o && o.extendee.typeName == e.typeName) {
                  n = !0;
                  const [e, t] = Rn(o);
                  Kn(e, i, o.field, a, o), Dn(s, o, t(), a);
                }
              }
              if (!n && !a.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${r}" is unknown`);
            }
          }
          return s;
        },
        writeMessage(e, n) {
          const a = e.getType(),
            s = {};
          let o;
          try {
            for (o of a.fields.byNumber()) {
              if (!wn(o, e)) {
                if (o.req) throw "required field not set";
                if (!n.emitDefaultValues) continue;
                if (!Xn(o)) continue;
              }
              const a = $n(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], n);
              void 0 !== a && (s[n.useProtoFieldName ? o.name : o.jsonName] = a);
            }
            const t = n.typeRegistry;
            if (t?.findExtensionFor) for (const o of a.runtime.bin.listUnknownFields(e)) {
              const r = t.findExtensionFor(a.typeName, o.no);
              if (r && Pn(e, r)) {
                const a = bn(e, r, n),
                  o = $n(r.field, a, n);
                void 0 !== o && (s[r.field.jsonName] = o);
              }
            }
          } catch (e) {
            const n = o ? `cannot encode field ${a.typeName}.${o.name} to JSON` : `cannot encode message ${a.typeName} to JSON`,
              s = e instanceof Error ? e.message : String(e);
            throw new Error(n + (s.length > 0 ? `: ${s}` : ""));
          }
          return s;
        },
        readScalar: (e, n, a) => Hn(e, n, a ?? yn.BIGINT, !0),
        writeScalar(e, n, a) {
          if (void 0 !== n) return a || In(e, n) ? Qn(e, n) : void 0;
        },
        debug: Jn
      },
      bin: {
        makeReadOptions: ta,
        makeWriteOptions: ra,
        listUnknownFields: e => e[aa] ?? [],
        discardUnknownFields(e) {
          delete e[aa];
        },
        writeUnknownFields(e, n) {
          const a = e[aa];
          if (a) for (const e of a) n.tag(e.no, e.wireType).raw(e.data);
        },
        onUnknownField(e, n, a, s) {
          const o = e;
          Array.isArray(o[aa]) || (o[aa] = []), o[aa].push({
            no: n,
            wireType: a,
            data: new Uint8Array(s)
          });
        },
        readMessage(e, n, a, s, o) {
          const t = e.getType(),
            r = o ? n.len : n.pos + a;
          let i, m;
          for (; n.pos < r && ([i, m] = n.tag(), !0 !== o || m != Zn.EndGroup);) {
            const a = t.fields.find(i);
            if (a) ia(e, n, a, m, s);else {
              const a = n.skip(m, i);
              s.readUnknownFields && this.onUnknownField(e, i, m, a);
            }
          }
          if (o && (m != Zn.EndGroup || i !== a)) throw new Error("invalid end group tag");
        },
        readField: ia,
        writeMessage(e, n, a) {
          const s = e.getType();
          for (const o of s.fields.byNumber()) if (wn(o, e)) ca(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], n, a);else if (o.req) throw new Error(`cannot encode field ${s.typeName}.${o.name} to binary: required field not set`);
          return a.writeUnknownFields && this.writeUnknownFields(e, n), n;
        },
        writeField(e, n, a, s) {
          void 0 !== n && ca(e, n, a, s);
        }
      },
      util: {
        ...{
          setEnumType: on,
          initPartial(e, n) {
            if (void 0 === e) return;
            const a = n.getType();
            for (const s of a.fields.byMember()) {
              const a = s.localName,
                o = n,
                t = e;
              if (null != t[a]) switch (s.kind) {
                case "oneof":
                  const e = t[a].case;
                  if (void 0 === e) continue;
                  const n = s.findField(e);
                  let r = t[a].value;
                  n && "message" == n.kind && !Ln(r, n.T) ? r = new n.T(r) : n && "scalar" === n.kind && n.T === hn.BYTES && (r = ga(r)), o[a] = {
                    case: e,
                    value: r
                  };
                  break;
                case "scalar":
                case "enum":
                  let i = t[a];
                  s.T === hn.BYTES && (i = s.repeated ? i.map(ga) : ga(i)), o[a] = i;
                  break;
                case "map":
                  switch (s.V.kind) {
                    case "scalar":
                    case "enum":
                      if (s.V.T === hn.BYTES) for (const [e, n] of Object.entries(t[a])) o[a][e] = ga(n);else Object.assign(o[a], t[a]);
                      break;
                    case "message":
                      const e = s.V.T;
                      for (const n of Object.keys(t[a])) {
                        let s = t[a][n];
                        e.fieldWrapper || (s = new e(s)), o[a][n] = s;
                      }
                  }
                  break;
                case "message":
                  const m = s.T;
                  if (s.repeated) o[a] = t[a].map(e => Ln(e, m) ? e : new m(e));else {
                    const e = t[a];
                    m.fieldWrapper ? "google.protobuf.BytesValue" === m.typeName ? o[a] = ga(e) : o[a] = e : o[a] = Ln(e, m) ? e : new m(e);
                  }
              }
            }
          },
          equals: (e, n, a) => n === a || !(!n || !a) && e.fields.byMember().every(e => {
            const s = n[e.localName],
              o = a[e.localName];
            if (e.repeated) {
              if (s.length !== o.length) return !1;
              switch (e.kind) {
                case "message":
                  return s.every((n, a) => e.T.equals(n, o[a]));
                case "scalar":
                  return s.every((n, a) => Nn(e.T, n, o[a]));
                case "enum":
                  return s.every((e, n) => Nn(hn.INT32, e, o[n]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                return e.T.equals(s, o);
              case "enum":
                return Nn(hn.INT32, s, o);
              case "scalar":
                return Nn(e.T, s, o);
              case "oneof":
                if (s.case !== o.case) return !1;
                const n = e.findField(s.case);
                if (void 0 === n) return !0;
                switch (n.kind) {
                  case "message":
                    return n.T.equals(s.value, o.value);
                  case "enum":
                    return Nn(hn.INT32, s.value, o.value);
                  case "scalar":
                    return Nn(n.T, s.value, o.value);
                }
                throw new Error(`oneof cannot contain ${n.kind}`);
              case "map":
                const a = Object.keys(s).concat(Object.keys(o));
                switch (e.V.kind) {
                  case "message":
                    const n = e.V.T;
                    return a.every(e => n.equals(s[e], o[e]));
                  case "enum":
                    return a.every(e => Nn(hn.INT32, s[e], o[e]));
                  case "scalar":
                    const t = e.V.T;
                    return a.every(e => Nn(t, s[e], o[e]));
                }
            }
          }),
          clone(e) {
            const n = e.getType(),
              a = new n(),
              s = a;
            for (const a of n.fields.byMember()) {
              const n = e[a.localName];
              let o;
              if (a.repeated) o = n.map(ka);else if ("map" == a.kind) {
                o = s[a.localName];
                for (const [e, a] of Object.entries(n)) o[e] = ka(a);
              } else o = "oneof" == a.kind ? a.findField(n.case) ? {
                case: n.case,
                value: ka(n.value)
              } : {
                case: void 0
              } : ka(n);
              s[a.localName] = o;
            }
            for (const a of n.runtime.bin.listUnknownFields(e)) n.runtime.bin.onUnknownField(s, a.no, a.wireType, a.data);
            return a;
          }
        },
        newFieldList: n,
        initFields: a
      },
      makeMessageType(e, n, a) {
        return function (e, n, a, s) {
          const o = s?.localName ?? n.substring(n.lastIndexOf(".") + 1),
            t = {
              [o]: function (n) {
                e.util.initFields(this), e.util.initPartial(n, this);
              }
            }[o];
          return Object.setPrototypeOf(t.prototype, new ln()), Object.assign(t, {
            runtime: e,
            typeName: n,
            fields: e.util.newFieldList(a),
            fromBinary: (e, n) => new t().fromBinary(e, n),
            fromJson: (e, n) => new t().fromJson(e, n),
            fromJsonString: (e, n) => new t().fromJsonString(e, n),
            equals: (n, a) => e.util.equals(t, n, a)
          }), t;
        }(this, e, n, a);
      },
      makeEnum: rn,
      makeEnumType: tn,
      getEnumType: sn,
      makeExtension(e, n, a) {
        return function (e, n, a, s) {
          let o;
          return {
            typeName: n,
            extendee: a,
            get field() {
              if (!o) {
                const a = "function" == typeof s ? s() : s;
                a.name = n.split(".").pop(), a.jsonName = `[${n}]`, o = e.util.newFieldList([a]).list()[0];
              }
              return o;
            },
            runtime: e
          };
        }(this, e, n, a);
      }
    };
  }
  class Ea {
    constructor(e, n) {
      this._fields = e, this._normalizer = n;
    }
    findJsonName(e) {
      if (!this.jsonNames) {
        const e = {};
        for (const n of this.list()) e[n.jsonName] = e[n.name] = n;
        this.jsonNames = e;
      }
      return this.jsonNames[e];
    }
    find(e) {
      if (!this.numbers) {
        const e = {};
        for (const n of this.list()) e[n.no] = n;
        this.numbers = e;
      }
      return this.numbers[e];
    }
    list() {
      return this.all || (this.all = this._normalizer(this._fields)), this.all;
    }
    byNumber() {
      return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((e, n) => e.no - n.no)), this.numbersAsc;
    }
    byMember() {
      if (!this.members) {
        this.members = [];
        const e = this.members;
        let n;
        for (const a of this.list()) a.oneof ? a.oneof !== n && (n = a.oneof, e.push(n)) : e.push(a);
      }
      return this.members;
    }
  }
  function va(e, n) {
    const a = Na(e);
    return n ? a : Oa(Ca(a));
  }
  function ha(e) {
    return va(e, !1);
  }
  const ya = Na;
  function Na(e) {
    let n = !1;
    const a = [];
    for (let s = 0; s < e.length; s++) {
      let o = e.charAt(s);
      switch (o) {
        case "_":
          n = !0;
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
          a.push(o), n = !1;
          break;
        default:
          n && (n = !1, o = o.toUpperCase()), a.push(o);
      }
    }
    return a.join("");
  }
  const Sa = new Set(["constructor", "toString", "toJSON", "valueOf"]),
    Ia = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
    Ra = e => `${e}$`,
    Ca = e => Ia.has(e) ? Ra(e) : e,
    Oa = e => Sa.has(e) ? Ra(e) : e;
  class Ma {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = ha(e);
    }
    addField(e) {
      Qe(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
    }
    findField(e) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
      }
      return this._lookup[e];
    }
  }
  function ba(e, n) {
    const a = [];
    let s;
    for (const o of "function" == typeof e ? e() : e) {
      const e = o;
      if (e.localName = va(o.name, void 0 !== o.oneof), e.jsonName = o.jsonName ?? ya(o.name), e.repeated = o.repeated ?? !1, "scalar" == o.kind && (e.L = o.L ?? yn.BIGINT), e.delimited = o.delimited ?? !1, e.req = o.req ?? !1, e.opt = o.opt ?? !1, void 0 === o.packed && (e.packed = !!n && ("enum" == o.kind || "scalar" == o.kind && o.T != hn.BYTES && o.T != hn.STRING)), void 0 !== o.oneof) {
        const n = "string" == typeof o.oneof ? o.oneof : o.oneof.name;
        s && s.name == n || (s = new Ma(n)), e.oneof = s, s.addField(e);
      }
      a.push(e);
    }
    return a;
  }
  const Da = fa("proto3", e => new Ea(e, e => ba(e, !0)), e => {
      for (const n of e.getType().fields.byMember()) {
        if (n.opt) continue;
        const a = n.localName,
          s = e;
        if (n.repeated) s[a] = [];else switch (n.kind) {
          case "oneof":
            s[a] = {
              case: void 0
            };
            break;
          case "enum":
            s[a] = 0;
            break;
          case "map":
            s[a] = {};
            break;
          case "scalar":
            s[a] = Sn(n.T, n.L);
        }
      }
    }),
    Pa = fa("proto2", e => new Ea(e, e => ba(e, !1)), e => {
      for (const n of e.getType().fields.byMember()) {
        const a = n.localName,
          s = e;
        if (n.repeated) s[a] = [];else switch (n.kind) {
          case "oneof":
            s[a] = {
              case: void 0
            };
            break;
          case "map":
            s[a] = {};
        }
      }
    });
  Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
  var Aa = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(Aa || {}),
    wa = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(wa || {});
  Pa.util.setEnumType(wa, "google.protobuf.Edition", [{
    no: 0,
    name: "EDITION_UNKNOWN"
  }, {
    no: 900,
    name: "EDITION_LEGACY"
  }, {
    no: 998,
    name: "EDITION_PROTO2"
  }, {
    no: 999,
    name: "EDITION_PROTO3"
  }, {
    no: 1e3,
    name: "EDITION_2023"
  }, {
    no: 1001,
    name: "EDITION_2024"
  }, {
    no: 1,
    name: "EDITION_1_TEST_ONLY"
  }, {
    no: 2,
    name: "EDITION_2_TEST_ONLY"
  }, {
    no: 99997,
    name: "EDITION_99997_TEST_ONLY"
  }, {
    no: 99998,
    name: "EDITION_99998_TEST_ONLY"
  }, {
    no: 99999,
    name: "EDITION_99999_TEST_ONLY"
  }, {
    no: 2147483647,
    name: "EDITION_MAX"
  }]);
  const Fa = class e extends ln {
    constructor(e) {
      super(), this.file = [], Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  Fa.runtime = Pa, Fa.typeName = "google.protobuf.FileDescriptorSet", Fa.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "file",
    kind: "message",
    T: Ua,
    repeated: !0
  }]);
  const La = class e extends ln {
    constructor(e) {
      super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };
  La.runtime = Pa, La.typeName = "google.protobuf.FileDescriptorProto", La.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "package",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "dependency",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "public_dependency",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 11,
    name: "weak_dependency",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 4,
    name: "message_type",
    kind: "message",
    T: Ba,
    repeated: !0
  }, {
    no: 5,
    name: "enum_type",
    kind: "message",
    T: as,
    repeated: !0
  }, {
    no: 6,
    name: "service",
    kind: "message",
    T: ms,
    repeated: !0
  }, {
    no: 7,
    name: "extension",
    kind: "message",
    T: $a,
    repeated: !0
  }, {
    no: 8,
    name: "options",
    kind: "message",
    T: Ts,
    opt: !0
  }, {
    no: 9,
    name: "source_code_info",
    kind: "message",
    T: Zs,
    opt: !0
  }, {
    no: 12,
    name: "syntax",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "edition",
    kind: "enum",
    T: Pa.getEnumType(wa),
    opt: !0
  }]);
  let Ua = La;
  const xa = class e extends ln {
    constructor(e) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], Pa.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Pa.util.equals(e, n, a);
    }
  };