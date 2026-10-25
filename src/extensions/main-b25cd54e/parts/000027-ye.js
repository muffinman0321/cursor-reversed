class ye {
    constructor(e) {
      this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
    }
    finish() {
      this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
      let e = 0;
      for (let a = 0; a < this.chunks.length; a++) e += this.chunks[a].length;
      let a = new Uint8Array(e),
        n = 0;
      for (let e = 0; e < this.chunks.length; e++) a.set(this.chunks[e], n), n += this.chunks[e].length;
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
      for (S(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return y(e), F(e, this.buf), this;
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
      R(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setFloat32(0, e, !0), this.raw(a);
    }
    double(e) {
      let a = new Uint8Array(8);
      return new DataView(a.buffer).setFloat64(0, e, !0), this.raw(a);
    }
    fixed32(e) {
      S(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setUint32(0, e, !0), this.raw(a);
    }
    sfixed32(e) {
      y(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setInt32(0, e, !0), this.raw(a);
    }
    sint32(e) {
      return y(e), F(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
    }
    sfixed64(e) {
      let a = new Uint8Array(8),
        n = new DataView(a.buffer),
        s = q.enc(e);
      return n.setInt32(0, s.lo, !0), n.setInt32(4, s.hi, !0), this.raw(a);
    }
    fixed64(e) {
      let a = new Uint8Array(8),
        n = new DataView(a.buffer),
        s = q.uEnc(e);
      return n.setInt32(0, s.lo, !0), n.setInt32(4, s.hi, !0), this.raw(a);
    }
    int64(e) {
      let a = q.enc(e);
      return b(a.lo, a.hi, this.buf), this;
    }
    sint64(e) {
      let a = q.enc(e),
        n = a.hi >> 31;
      return b(a.lo << 1 ^ n, (a.hi << 1 | a.lo >>> 31) ^ n, this.buf), this;
    }
    uint64(e) {
      let a = q.uEnc(e);
      return b(a.lo, a.hi, this.buf), this;
    }
  }
  class Se {
    constructor(e, a) {
      this.varint64 = C, this.uint32 = B, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = a ?? new TextDecoder();
    }
    tag() {
      let e = this.uint32(),
        a = e >>> 3,
        n = 7 & e;
      if (a <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + a + " wire type " + n);
      return [a, n];
    }
    skip(e, a) {
      let n = this.pos;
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
          let n = this.uint32();
          this.pos += n;
          break;
        case 3:
          for (;;) {
            const [e, n] = this.tag();
            if (4 === n) {
              if (void 0 !== a && e !== a) throw new Error("invalid end group tag");
              break;
            }
            this.skip(n, e);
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
      return 0 | this.uint32();
    }
    sint32() {
      let e = this.uint32();
      return e >>> 1 ^ -(1 & e);
    }
    int64() {
      return q.dec(...this.varint64());
    }
    uint64() {
      return q.uDec(...this.varint64());
    }
    sint64() {
      let [e, a] = this.varint64(),
        n = -(1 & e);
      return e = (e >>> 1 | (1 & a) << 31) ^ n, a = a >>> 1 ^ n, q.dec(e, a);
    }
    bool() {
      let [e, a] = this.varint64();
      return 0 !== e || 0 !== a;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
      return q.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return q.dec(this.sfixed32(), this.sfixed32());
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
  }
  const Re = Symbol("@bufbuild/protobuf/unknown-fields"),
    Ie = {
      readUnknownFields: !0,
      readerFactory: e => new Se(e)
    },
    Ne = {
      writeUnknownFields: !0,
      writerFactory: () => new ye()
    };
  function fe(e) {
    return e ? {
      ...Ie,
      ...e
    } : Ie;
  }
  function Oe(e) {
    return e ? {
      ...Ne,
      ...e
    } : Ne;
  }
  function he(e, a, n, s, o) {
    let {
      repeated: r,
      localName: t
    } = n;
    switch (n.oneof && ((e = e[n.oneof.localName]).case != t && delete e.value, e.case = t, t = "value"), n.kind) {
      case "scalar":
      case "enum":
        const i = "enum" == n.kind ? x.INT32 : n.T;
        let m = Ce;
        if ("scalar" == n.kind && n.L > 0 && (m = Me), r) {
          let n = e[t];
          if (s == ve.LengthDelimited && i != x.STRING && i != x.BYTES) {
            let e = a.uint32() + a.pos;
            for (; a.pos < e;) n.push(m(a, i));
          } else n.push(m(a, i));
        } else e[t] = m(a, i);
        break;
      case "message":
        const l = n.T;
        r ? e[t].push(Ae(a, new l(), o, n)) : ne(e[t]) ? Ae(a, e[t], o, n) : (e[t] = Ae(a, new l(), o, n), !l.fieldWrapper || n.oneof || n.repeated || (e[t] = l.fieldWrapper.unwrapField(e[t])));
        break;
      case "map":
        let [d, c] = function (e, a, n) {
          const s = a.uint32(),
            o = a.pos + s;
          let r, t;
          for (; a.pos < o;) {
            const [s] = a.tag();
            switch (s) {
              case 1:
                r = Ce(a, e.K);
                break;
              case 2:
                switch (e.V.kind) {
                  case "scalar":
                    t = Ce(a, e.V.T);
                    break;
                  case "enum":
                    t = a.int32();
                    break;
                  case "message":
                    t = Ae(a, new e.V.T(), n, void 0);
                }
            }
          }
          void 0 === r && (r = Y(e.K, V.BIGINT));
          "string" != typeof r && "number" != typeof r && (r = r.toString());
          if (void 0 === t) switch (e.V.kind) {
            case "scalar":
              t = Y(e.V.T, V.BIGINT);
              break;
            case "enum":
              t = e.V.T.values[0].no;
              break;
            case "message":
              t = new e.V.T();
          }
          return [r, t];
        }(n, a, o);
        e[t][d] = c;
    }
  }
  function Ae(e, a, n, s) {
    const o = a.getType().runtime.bin,
      r = s?.delimited;
    return o.readMessage(a, e, r ? s.no : e.uint32(), n, r), a;
  }
  function Me(e, a) {
    const n = Ce(e, a);
    return "bigint" == typeof n ? n.toString() : n;
  }
  function Ce(e, a) {
    switch (a) {
      case x.STRING:
        return e.string();
      case x.BOOL:
        return e.bool();
      case x.DOUBLE:
        return e.double();
      case x.FLOAT:
        return e.float();
      case x.INT32:
        return e.int32();
      case x.INT64:
        return e.int64();
      case x.UINT64:
        return e.uint64();
      case x.FIXED64:
        return e.fixed64();
      case x.BYTES:
        return e.bytes();
      case x.FIXED32:
        return e.fixed32();
      case x.SFIXED32:
        return e.sfixed32();
      case x.SFIXED64:
        return e.sfixed64();
      case x.SINT64:
        return e.sint64();
      case x.UINT32:
        return e.uint32();
      case x.SINT32:
        return e.sint32();
    }
  }
  function be(e, a, n, s) {
    v(void 0 !== a);
    const o = e.repeated;
    switch (e.kind) {
      case "scalar":
      case "enum":
        let r = "enum" == e.kind ? x.INT32 : e.T;
        if (o) {
          if (v(Array.isArray(a)), e.packed) !function (e, a, n, s) {
            if (!s.length) return;
            e.tag(n, ve.LengthDelimited).fork();
            let [, o] = Le(a);
            for (let a = 0; a < s.length; a++) e[o](s[a]);
            e.join();
          }(n, r, e.no, a);else for (const s of a) De(n, r, e.no, s);
        } else De(n, r, e.no, a);
        break;
      case "message":
        if (o) {
          v(Array.isArray(a));
          for (const o of a) Pe(n, s, e, o);
        } else Pe(n, s, e, a);
        break;
      case "map":
        v("object" == typeof a && null != a);
        for (const [o, r] of Object.entries(a)) Ue(n, s, e, o, r);
    }
  }
  function Ue(e, a, n, s, o) {
    e.tag(n.no, ve.LengthDelimited), e.fork();
    let r = s;
    switch (n.K) {
      case x.INT32:
      case x.FIXED32:
      case x.UINT32:
      case x.SFIXED32:
      case x.SINT32:
        r = Number.parseInt(s);
        break;
      case x.BOOL:
        v("true" == s || "false" == s), r = "true" == s;
    }
    switch (De(e, n.K, 1, r), n.V.kind) {
      case "scalar":
        De(e, n.V.T, 2, o);
        break;
      case "enum":
        De(e, x.INT32, 2, o);
        break;
      case "message":
        v(void 0 !== o), e.tag(2, ve.LengthDelimited).bytes(o.toBinary(a));
    }
    e.join();
  }
  function Pe(e, a, n, s) {
    const o = se(n.T, s);
    n.delimited ? e.tag(n.no, ve.StartGroup).raw(o.toBinary(a)).tag(n.no, ve.EndGroup) : e.tag(n.no, ve.LengthDelimited).bytes(o.toBinary(a));
  }
  function De(e, a, n, s) {
    v(void 0 !== s);
    let [o, r] = Le(a);
    e.tag(n, o)[r](s);
  }
  function Le(e) {
    let a = ve.Varint;
    switch (e) {
      case x.BYTES:
      case x.STRING:
        a = ve.LengthDelimited;
        break;
      case x.DOUBLE:
      case x.FIXED64:
      case x.SFIXED64:
        a = ve.Bit64;
        break;
      case x.FIXED32:
      case x.SFIXED32:
      case x.FLOAT:
        a = ve.Bit32;
    }
    return [a, x[e].toLowerCase()];
  }
  function Ge(e) {
    if (void 0 === e) return e;
    if (ne(e)) return e.clone();
    if (e instanceof Uint8Array) {
      const a = new Uint8Array(e.byteLength);
      return a.set(e), a;
    }
    return e;
  }
  function we(e) {
    return e instanceof Uint8Array ? e : new Uint8Array(e);
  }
  function Fe(e, a, n) {
    return {
      syntax: e,
      json: {
        makeReadOptions: te,
        makeWriteOptions: ie,
        readMessage(e, a, n, s) {
          if (null == a || Array.isArray(a) || "object" != typeof a) throw new Error(`cannot decode message ${e.typeName} from JSON: ${de(a)}`);
          s = s ?? new e();
          const o = new Map(),
            r = n.typeRegistry;
          for (const [t, i] of Object.entries(a)) {
            const a = e.fields.findJsonName(t);
            if (a) {
              if (a.oneof) {
                if (null === i && "scalar" == a.kind) continue;
                const n = o.get(a.oneof);
                if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${a.oneof.name}" present: "${n}", "${t}"`);
                o.set(a.oneof, t);
              }
              ce(s, i, a, n, e);
            } else {
              let a = !1;
              if (r?.findExtension && t.startsWith("[") && t.endsWith("]")) {
                const o = r.findExtension(t.substring(1, t.length - 1));
                if (o && o.extendee.typeName == e.typeName) {
                  a = !0;
                  const [e, r] = W(o);
                  ce(e, i, o.field, n, o), $(s, o, r(), n);
                }
              }
              if (!a && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${t}" is unknown`);
            }
          }
          return s;
        },
        writeMessage(e, a) {
          const n = e.getType(),
            s = {};
          let o;
          try {
            for (o of n.fields.byNumber()) {
              if (!ee(o, e)) {
                if (o.req) throw "required field not set";
                if (!a.emitDefaultValues) continue;
                if (!ke(o)) continue;
              }
              const n = ue(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], a);
              void 0 !== n && (s[a.useProtoFieldName ? o.name : o.jsonName] = n);
            }
            const r = a.typeRegistry;
            if (r?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
              const t = r.findExtensionFor(n.typeName, o.no);
              if (t && Q(e, t)) {
                const n = X(e, t, a),
                  o = ue(t.field, n, a);
                void 0 !== o && (s[t.field.jsonName] = o);
              }
            }
          } catch (e) {
            const a = o ? `cannot encode field ${n.typeName}.${o.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
              s = e instanceof Error ? e.message : String(e);
            throw new Error(a + (s.length > 0 ? `: ${s}` : ""));
          }
          return s;
        },
        readScalar: (e, a, n) => pe(e, a, n ?? V.BIGINT, !0),
        writeScalar(e, a, n) {
          if (void 0 !== a) return n || j(e, a) ? Ee(e, a) : void 0;
        },
        debug: de
      },
      bin: {
        makeReadOptions: fe,
        makeWriteOptions: Oe,
        listUnknownFields: e => e[Re] ?? [],
        discardUnknownFields(e) {
          delete e[Re];
        },
        writeUnknownFields(e, a) {
          const n = e[Re];
          if (n) for (const e of n) a.tag(e.no, e.wireType).raw(e.data);
        },
        onUnknownField(e, a, n, s) {
          const o = e;
          Array.isArray(o[Re]) || (o[Re] = []), o[Re].push({
            no: a,
            wireType: n,
            data: new Uint8Array(s)
          });
        },
        readMessage(e, a, n, s, o) {
          const r = e.getType(),
            t = o ? a.len : a.pos + n;
          let i, m;
          for (; a.pos < t && ([i, m] = a.tag(), !0 !== o || m != ve.EndGroup);) {
            const n = r.fields.find(i);
            if (n) he(e, a, n, m, s);else {
              const n = a.skip(m, i);
              s.readUnknownFields && this.onUnknownField(e, i, m, n);
            }
          }
          if (o && (m != ve.EndGroup || i !== n)) throw new Error("invalid end group tag");
        },
        readField: he,
        writeMessage(e, a, n) {
          const s = e.getType();
          for (const o of s.fields.byNumber()) if (ee(o, e)) be(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], a, n);else if (o.req) throw new Error(`cannot encode field ${s.typeName}.${o.name} to binary: required field not set`);
          return n.writeUnknownFields && this.writeUnknownFields(e, a), a;
        },
        writeField(e, a, n, s) {
          void 0 !== a && be(e, a, n, s);
        }
      },
      util: {
        ...{
          setEnumType: f,
          initPartial(e, a) {
            if (void 0 === e) return;
            const n = a.getType();
            for (const s of n.fields.byMember()) {
              const n = s.localName,
                o = a,
                r = e;
              if (null != r[n]) switch (s.kind) {
                case "oneof":
                  const e = r[n].case;
                  if (void 0 === e) continue;
                  const a = s.findField(e);
                  let t = r[n].value;
                  a && "message" == a.kind && !ne(t, a.T) ? t = new a.T(t) : a && "scalar" === a.kind && a.T === x.BYTES && (t = we(t)), o[n] = {
                    case: e,
                    value: t
                  };
                  break;
                case "scalar":
                case "enum":
                  let i = r[n];
                  s.T === x.BYTES && (i = s.repeated ? i.map(we) : we(i)), o[n] = i;
                  break;
                case "map":
                  switch (s.V.kind) {
                    case "scalar":
                    case "enum":
                      if (s.V.T === x.BYTES) for (const [e, a] of Object.entries(r[n])) o[n][e] = we(a);else Object.assign(o[n], r[n]);
                      break;
                    case "message":
                      const e = s.V.T;
                      for (const a of Object.keys(r[n])) {
                        let s = r[n][a];
                        e.fieldWrapper || (s = new e(s)), o[n][a] = s;
                      }
                  }
                  break;
                case "message":
                  const m = s.T;
                  if (s.repeated) o[n] = r[n].map(e => ne(e, m) ? e : new m(e));else {
                    const e = r[n];
                    m.fieldWrapper ? "google.protobuf.BytesValue" === m.typeName ? o[n] = we(e) : o[n] = e : o[n] = ne(e, m) ? e : new m(e);
                  }
              }
            }
          },
          equals: (e, a, n) => a === n || !(!a || !n) && e.fields.byMember().every(e => {
            const s = a[e.localName],
              o = n[e.localName];
            if (e.repeated) {
              if (s.length !== o.length) return !1;
              switch (e.kind) {
                case "message":
                  return s.every((a, n) => e.T.equals(a, o[n]));
                case "scalar":
                  return s.every((a, n) => K(e.T, a, o[n]));
                case "enum":
                  return s.every((e, a) => K(x.INT32, e, o[a]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                return e.T.equals(s, o);
              case "enum":
                return K(x.INT32, s, o);
              case "scalar":
                return K(e.T, s, o);
              case "oneof":
                if (s.case !== o.case) return !1;
                const a = e.findField(s.case);
                if (void 0 === a) return !0;
                switch (a.kind) {
                  case "message":
                    return a.T.equals(s.value, o.value);
                  case "enum":
                    return K(x.INT32, s.value, o.value);
                  case "scalar":
                    return K(a.T, s.value, o.value);
                }
                throw new Error(`oneof cannot contain ${a.kind}`);
              case "map":
                const n = Object.keys(s).concat(Object.keys(o));
                switch (e.V.kind) {
                  case "message":
                    const a = e.V.T;
                    return n.every(e => a.equals(s[e], o[e]));
                  case "enum":
                    return n.every(e => K(x.INT32, s[e], o[e]));
                  case "scalar":
                    const r = e.V.T;
                    return n.every(e => K(r, s[e], o[e]));
                }
            }
          }),
          clone(e) {
            const a = e.getType(),
              n = new a(),
              s = n;
            for (const n of a.fields.byMember()) {
              const a = e[n.localName];
              let o;
              if (n.repeated) o = a.map(Ge);else if ("map" == n.kind) {
                o = s[n.localName];
                for (const [e, n] of Object.entries(a)) o[e] = Ge(n);
              } else o = "oneof" == n.kind ? n.findField(a.case) ? {
                case: a.case,
                value: Ge(a.value)
              } : {
                case: void 0
              } : Ge(a);
              s[n.localName] = o;
            }
            for (const n of a.runtime.bin.listUnknownFields(e)) a.runtime.bin.onUnknownField(s, n.no, n.wireType, n.data);
            return n;
          }
        },
        newFieldList: a,
        initFields: n
      },
      makeMessageType(e, a, n) {
        return function (e, a, n, s) {
          const o = s?.localName ?? a.substring(a.lastIndexOf(".") + 1),
            r = {
              [o]: function (a) {
                e.util.initFields(this), e.util.initPartial(a, this);
              }
            }[o];
          return Object.setPrototypeOf(r.prototype, new M()), Object.assign(r, {
            runtime: e,
            typeName: a,
            fields: e.util.newFieldList(n),
            fromBinary: (e, a) => new r().fromBinary(e, a),
            fromJson: (e, a) => new r().fromJson(e, a),
            fromJsonString: (e, a) => new r().fromJsonString(e, a),
            equals: (a, n) => e.util.equals(r, a, n)
          }), r;
        }(this, e, a, n);
      },
      makeEnum: h,
      makeEnumType: O,
      getEnumType: N,
      makeExtension(e, a, n) {
        return function (e, a, n, s) {
          let o;
          return {
            typeName: a,
            extendee: n,
            get field() {
              if (!o) {
                const n = "function" == typeof s ? s() : s;
                n.name = a.split(".").pop(), n.jsonName = `[${a}]`, o = e.util.newFieldList([n]).list()[0];
              }
              return o;
            },
            runtime: e
          };
        }(this, e, a, n);
      }
    };
  }
  class Be {
    constructor(e, a) {
      this._fields = e, this._normalizer = a;
    }
    findJsonName(e) {
      if (!this.jsonNames) {
        const e = {};
        for (const a of this.list()) e[a.jsonName] = e[a.name] = a;
        this.jsonNames = e;
      }
      return this.jsonNames[e];
    }
    find(e) {
      if (!this.numbers) {
        const e = {};
        for (const a of this.list()) e[a.no] = a;
        this.numbers = e;
      }
      return this.numbers[e];
    }
    list() {
      return this.all || (this.all = this._normalizer(this._fields)), this.all;
    }
    byNumber() {
      return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((e, a) => e.no - a.no)), this.numbersAsc;
    }
    byMember() {
      if (!this.members) {
        this.members = [];
        const e = this.members;
        let a;
        for (const n of this.list()) n.oneof ? n.oneof !== a && (a = n.oneof, e.push(a)) : e.push(n);
      }
      return this.members;
    }
  }
  function qe(e, a) {
    const n = Ke(e);
    return a ? n : Je(He(n));
  }
  function xe(e) {
    return qe(e, !1);
  }
  const Ve = Ke;
  function Ke(e) {
    let a = !1;
    const n = [];
    for (let s = 0; s < e.length; s++) {
      let o = e.charAt(s);
      switch (o) {
        case "_":
          a = !0;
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
          n.push(o), a = !1;
          break;
        default:
          a && (a = !1, o = o.toUpperCase()), n.push(o);
      }
    }
    return n.join("");
  }
  const Ye = new Set(["constructor", "toString", "toJSON", "valueOf"]),
    je = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
    We = e => `${e}$`,
    He = e => je.has(e) ? We(e) : e,
    Je = e => Ye.has(e) ? We(e) : e;
  class ze {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = xe(e);
    }
    addField(e) {
      v(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
    }
    findField(e) {
      if (!this._lookup) {
        this._lookup = Object.create(null);
        for (let e = 0; e < this.fields.length; e++) this._lookup[this.fields[e].localName] = this.fields[e];
      }
      return this._lookup[e];
    }
  }
  function Xe(e, a) {
    const n = [];
    let s;
    for (const o of "function" == typeof e ? e() : e) {
      const e = o;
      if (e.localName = qe(o.name, void 0 !== o.oneof), e.jsonName = o.jsonName ?? Ve(o.name), e.repeated = o.repeated ?? !1, "scalar" == o.kind && (e.L = o.L ?? V.BIGINT), e.delimited = o.delimited ?? !1, e.req = o.req ?? !1, e.opt = o.opt ?? !1, void 0 === o.packed && (e.packed = !!a && ("enum" == o.kind || "scalar" == o.kind && o.T != x.BYTES && o.T != x.STRING)), void 0 !== o.oneof) {
        const a = "string" == typeof o.oneof ? o.oneof : o.oneof.name;
        s && s.name == a || (s = new ze(a)), e.oneof = s, s.addField(e);
      }
      n.push(e);
    }
    return n;
  }
  const $e = Fe("proto3", e => new Be(e, e => Xe(e, !0)), e => {
      for (const a of e.getType().fields.byMember()) {
        if (a.opt) continue;
        const n = a.localName,
          s = e;
        if (a.repeated) s[n] = [];else switch (a.kind) {
          case "oneof":
            s[n] = {
              case: void 0
            };
            break;
          case "enum":
            s[n] = 0;
            break;
          case "map":
            s[n] = {};
            break;
          case "scalar":
            s[n] = Y(a.T, a.L);
        }
      }
    }),
    Qe = Fe("proto2", e => new Be(e, e => Xe(e, !1)), e => {
      for (const a of e.getType().fields.byMember()) {
        const n = a.localName,
          s = e;
        if (a.repeated) s[n] = [];else switch (a.kind) {
          case "oneof":
            s[n] = {
              case: void 0
            };
            break;
          case "map":
            s[n] = {};
        }
      }
    });
  Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
  var Ze = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(Ze || {}),
    ea = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(ea || {});
  Qe.util.setEnumType(ea, "google.protobuf.Edition", [{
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
  const aa = class e extends M {
    constructor(e) {
      super(), this.file = [], Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  aa.runtime = Qe, aa.typeName = "google.protobuf.FileDescriptorSet", aa.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "file",
    kind: "message",
    T: sa,
    repeated: !0
  }]);
  const na = class e extends M {
    constructor(e) {
      super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  na.runtime = Qe, na.typeName = "google.protobuf.FileDescriptorProto", na.fields = Qe.util.newFieldList(() => [{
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
    T: ra,
    repeated: !0
  }, {
    no: 5,
    name: "enum_type",
    kind: "message",
    T: Ra,
    repeated: !0
  }, {
    no: 6,
    name: "service",
    kind: "message",
    T: Aa,
    repeated: !0
  }, {
    no: 7,
    name: "extension",
    kind: "message",
    T: ua,
    repeated: !0
  }, {
    no: 8,
    name: "options",
    kind: "message",
    T: Ua,
    opt: !0
  }, {
    no: 9,
    name: "source_code_info",
    kind: "message",
    T: yn,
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
    T: Qe.getEnumType(ea),
    opt: !0
  }]);
  let sa = na;
  const oa = class e extends M {
    constructor(e) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  oa.runtime = Qe, oa.typeName = "google.protobuf.DescriptorProto", oa.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "field",
    kind: "message",
    T: ua,
    repeated: !0
  }, {
    no: 6,
    name: "extension",
    kind: "message",
    T: ua,
    repeated: !0
  }, {
    no: 3,
    name: "nested_type",
    kind: "message",
    T: oa,
    repeated: !0
  }, {
    no: 4,
    name: "enum_type",
    kind: "message",
    T: Ra,
    repeated: !0
  }, {
    no: 5,
    name: "extension_range",
    kind: "message",
    T: ia,
    repeated: !0
  }, {
    no: 8,
    name: "oneof_decl",
    kind: "message",
    T: ya,
    repeated: !0
  }, {
    no: 7,
    name: "options",
    kind: "message",
    T: La,
    opt: !0
  }, {
    no: 9,
    name: "reserved_range",
    kind: "message",
    T: la,
    repeated: !0
  }, {
    no: 10,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let ra = oa;
  const ta = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  ta.runtime = Qe, ta.typeName = "google.protobuf.DescriptorProto.ExtensionRange", ta.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "start",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "end",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: ca,
    opt: !0
  }]);
  let ia = ta;
  const ma = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  ma.runtime = Qe, ma.typeName = "google.protobuf.DescriptorProto.ReservedRange", ma.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "start",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "end",
    kind: "scalar",
    T: 5,
    opt: !0
  }]);
  let la = ma;
  const da = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], this.declaration = [], Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  da.runtime = Qe, da.typeName = "google.protobuf.ExtensionRangeOptions", da.fields = Qe.util.newFieldList(() => [{
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }, {
    no: 2,
    name: "declaration",
    kind: "message",
    T: _a,
    repeated: !0
  }, {
    no: 50,
    name: "features",
    kind: "message",
    T: ln,
    opt: !0
  }, {
    no: 3,
    name: "verification",
    kind: "enum",
    T: Qe.getEnumType(Ta),
    opt: !0,
    default: 1
  }]);
  let ca = da;
  var Ta = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(Ta || {});
  Qe.util.setEnumType(Ta, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
    no: 0,
    name: "DECLARATION"
  }, {
    no: 1,
    name: "UNVERIFIED"
  }]);
  const pa = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };
  pa.runtime = Qe, pa.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", pa.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "full_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "reserved",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "repeated",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
  let _a = pa;
  const ka = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
    }
    static fromBinary(a, n) {
      return new e().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new e().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new e().fromJsonString(a, n);
    }
    static equals(a, n) {
      return Qe.util.equals(e, a, n);
    }
  };