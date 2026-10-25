class ve {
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
      for (N(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
      return this.buf.push(e), this;
    }
    int32(e) {
      return v(e), w(e, this.buf), this;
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
      f(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setFloat32(0, e, !0), this.raw(a);
    }
    double(e) {
      let a = new Uint8Array(8);
      return new DataView(a.buffer).setFloat64(0, e, !0), this.raw(a);
    }
    fixed32(e) {
      N(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setUint32(0, e, !0), this.raw(a);
    }
    sfixed32(e) {
      v(e);
      let a = new Uint8Array(4);
      return new DataView(a.buffer).setInt32(0, e, !0), this.raw(a);
    }
    sint32(e) {
      return v(e), w(e = (e << 1 ^ e >> 31) >>> 0, this.buf), this;
    }
    sfixed64(e) {
      let a = new Uint8Array(8),
        n = new DataView(a.buffer),
        o = G.enc(e);
      return n.setInt32(0, o.lo, !0), n.setInt32(4, o.hi, !0), this.raw(a);
    }
    fixed64(e) {
      let a = new Uint8Array(8),
        n = new DataView(a.buffer),
        o = G.uEnc(e);
      return n.setInt32(0, o.lo, !0), n.setInt32(4, o.hi, !0), this.raw(a);
    }
    int64(e) {
      let a = G.enc(e);
      return M(a.lo, a.hi, this.buf), this;
    }
    sint64(e) {
      let a = G.enc(e),
        n = a.hi >> 31;
      return M(a.lo << 1 ^ n, (a.hi << 1 | a.lo >>> 31) ^ n, this.buf), this;
    }
    uint64(e) {
      let a = G.uEnc(e);
      return M(a.lo, a.hi, this.buf), this;
    }
  }
  class Ne {
    constructor(e, a) {
      this.varint64 = h, this.uint32 = B, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = a ?? new TextDecoder();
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
      return G.dec(...this.varint64());
    }
    uint64() {
      return G.uDec(...this.varint64());
    }
    sint64() {
      let [e, a] = this.varint64(),
        n = -(1 & e);
      return e = (e >>> 1 | (1 & a) << 31) ^ n, a = a >>> 1 ^ n, G.dec(e, a);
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
      return G.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return G.dec(this.sfixed32(), this.sfixed32());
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
  const fe = Symbol("@bufbuild/protobuf/unknown-fields"),
    ye = {
      readUnknownFields: !0,
      readerFactory: e => new Ne(e)
    },
    Se = {
      writeUnknownFields: !0,
      writerFactory: () => new ve()
    };
  function Re(e) {
    return e ? {
      ...ye,
      ...e
    } : ye;
  }
  function Ie(e) {
    return e ? {
      ...Se,
      ...e
    } : Se;
  }
  function Oe(e, a, n, o, s) {
    let {
      repeated: t,
      localName: r
    } = n;
    switch (n.oneof && ((e = e[n.oneof.localName]).case != r && delete e.value, e.case = r, r = "value"), n.kind) {
      case "scalar":
      case "enum":
        const i = "enum" == n.kind ? x.INT32 : n.T;
        let m = he;
        if ("scalar" == n.kind && n.L > 0 && (m = Ce), t) {
          let n = e[r];
          if (o == Ee.LengthDelimited && i != x.STRING && i != x.BYTES) {
            let e = a.uint32() + a.pos;
            for (; a.pos < e;) n.push(m(a, i));
          } else n.push(m(a, i));
        } else e[r] = m(a, i);
        break;
      case "message":
        const l = n.T;
        t ? e[r].push(Ae(a, new l(), s, n)) : ae(e[r]) ? Ae(a, e[r], s, n) : (e[r] = Ae(a, new l(), s, n), !l.fieldWrapper || n.oneof || n.repeated || (e[r] = l.fieldWrapper.unwrapField(e[r])));
        break;
      case "map":
        let [d, c] = function (e, a, n) {
          const o = a.uint32(),
            s = a.pos + o;
          let t, r;
          for (; a.pos < s;) {
            const [o] = a.tag();
            switch (o) {
              case 1:
                t = he(a, e.K);
                break;
              case 2:
                switch (e.V.kind) {
                  case "scalar":
                    r = he(a, e.V.T);
                    break;
                  case "enum":
                    r = a.int32();
                    break;
                  case "message":
                    r = Ae(a, new e.V.T(), n, void 0);
                }
            }
          }
          void 0 === t && (t = Y(e.K, V.BIGINT));
          "string" != typeof t && "number" != typeof t && (t = t.toString());
          if (void 0 === r) switch (e.V.kind) {
            case "scalar":
              r = Y(e.V.T, V.BIGINT);
              break;
            case "enum":
              r = e.V.T.values[0].no;
              break;
            case "message":
              r = new e.V.T();
          }
          return [t, r];
        }(n, a, s);
        e[r][d] = c;
    }
  }
  function Ae(e, a, n, o) {
    const s = a.getType().runtime.bin,
      t = o?.delimited;
    return s.readMessage(a, e, t ? o.no : e.uint32(), n, t), a;
  }
  function Ce(e, a) {
    const n = he(e, a);
    return "bigint" == typeof n ? n.toString() : n;
  }
  function he(e, a) {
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
  function Me(e, a, n, o) {
    E(void 0 !== a);
    const s = e.repeated;
    switch (e.kind) {
      case "scalar":
      case "enum":
        let t = "enum" == e.kind ? x.INT32 : e.T;
        if (s) {
          if (E(Array.isArray(a)), e.packed) !function (e, a, n, o) {
            if (!o.length) return;
            e.tag(n, Ee.LengthDelimited).fork();
            let [, s] = Ue(a);
            for (let a = 0; a < o.length; a++) e[s](o[a]);
            e.join();
          }(n, t, e.no, a);else for (const o of a) be(n, t, e.no, o);
        } else be(n, t, e.no, a);
        break;
      case "message":
        if (s) {
          E(Array.isArray(a));
          for (const s of a) De(n, o, e, s);
        } else De(n, o, e, a);
        break;
      case "map":
        E("object" == typeof a && null != a);
        for (const [s, t] of Object.entries(a)) Pe(n, o, e, s, t);
    }
  }
  function Pe(e, a, n, o, s) {
    e.tag(n.no, Ee.LengthDelimited), e.fork();
    let t = o;
    switch (n.K) {
      case x.INT32:
      case x.FIXED32:
      case x.UINT32:
      case x.SFIXED32:
      case x.SINT32:
        t = Number.parseInt(o);
        break;
      case x.BOOL:
        E("true" == o || "false" == o), t = "true" == o;
    }
    switch (be(e, n.K, 1, t), n.V.kind) {
      case "scalar":
        be(e, n.V.T, 2, s);
        break;
      case "enum":
        be(e, x.INT32, 2, s);
        break;
      case "message":
        E(void 0 !== s), e.tag(2, Ee.LengthDelimited).bytes(s.toBinary(a));
    }
    e.join();
  }
  function De(e, a, n, o) {
    const s = ne(n.T, o);
    n.delimited ? e.tag(n.no, Ee.StartGroup).raw(s.toBinary(a)).tag(n.no, Ee.EndGroup) : e.tag(n.no, Ee.LengthDelimited).bytes(s.toBinary(a));
  }
  function be(e, a, n, o) {
    E(void 0 !== o);
    let [s, t] = Ue(a);
    e.tag(n, s)[t](o);
  }
  function Ue(e) {
    let a = Ee.Varint;
    switch (e) {
      case x.BYTES:
      case x.STRING:
        a = Ee.LengthDelimited;
        break;
      case x.DOUBLE:
      case x.FIXED64:
      case x.SFIXED64:
        a = Ee.Bit64;
        break;
      case x.FIXED32:
      case x.SFIXED32:
      case x.FLOAT:
        a = Ee.Bit32;
    }
    return [a, x[e].toLowerCase()];
  }
  function Le(e) {
    if (void 0 === e) return e;
    if (ae(e)) return e.clone();
    if (e instanceof Uint8Array) {
      const a = new Uint8Array(e.byteLength);
      return a.set(e), a;
    }
    return e;
  }
  function Fe(e) {
    return e instanceof Uint8Array ? e : new Uint8Array(e);
  }
  function we(e, a, n) {
    return {
      syntax: e,
      json: {
        makeReadOptions: te,
        makeWriteOptions: re,
        readMessage(e, a, n, o) {
          if (null == a || Array.isArray(a) || "object" != typeof a) throw new Error(`cannot decode message ${e.typeName} from JSON: ${le(a)}`);
          o = o ?? new e();
          const s = new Map(),
            t = n.typeRegistry;
          for (const [r, i] of Object.entries(a)) {
            const a = e.fields.findJsonName(r);
            if (a) {
              if (a.oneof) {
                if (null === i && "scalar" == a.kind) continue;
                const n = s.get(a.oneof);
                if (void 0 !== n) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${a.oneof.name}" present: "${n}", "${r}"`);
                s.set(a.oneof, r);
              }
              de(o, i, a, n, e);
            } else {
              let a = !1;
              if (t?.findExtension && r.startsWith("[") && r.endsWith("]")) {
                const s = t.findExtension(r.substring(1, r.length - 1));
                if (s && s.extendee.typeName == e.typeName) {
                  a = !0;
                  const [e, t] = K(s);
                  de(e, i, s.field, n, s), $(o, s, t(), n);
                }
              }
              if (!a && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${r}" is unknown`);
            }
          }
          return o;
        },
        writeMessage(e, a) {
          const n = e.getType(),
            o = {};
          let s;
          try {
            for (s of n.fields.byNumber()) {
              if (!Z(s, e)) {
                if (s.req) throw "required field not set";
                if (!a.emitDefaultValues) continue;
                if (!pe(s)) continue;
              }
              const n = ke(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a);
              void 0 !== n && (o[a.useProtoFieldName ? s.name : s.jsonName] = n);
            }
            const t = a.typeRegistry;
            if (t?.findExtensionFor) for (const s of n.runtime.bin.listUnknownFields(e)) {
              const r = t.findExtensionFor(n.typeName, s.no);
              if (r && Q(e, r)) {
                const n = X(e, r, a),
                  s = ke(r.field, n, a);
                void 0 !== s && (o[r.field.jsonName] = s);
              }
            }
          } catch (e) {
            const a = s ? `cannot encode field ${n.typeName}.${s.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
              o = e instanceof Error ? e.message : String(e);
            throw new Error(a + (o.length > 0 ? `: ${o}` : ""));
          }
          return o;
        },
        readScalar: (e, a, n) => Te(e, a, n ?? V.BIGINT, !0),
        writeScalar(e, a, n) {
          if (void 0 !== a) return n || J(e, a) ? ge(e, a) : void 0;
        },
        debug: le
      },
      bin: {
        makeReadOptions: Re,
        makeWriteOptions: Ie,
        listUnknownFields: e => e[fe] ?? [],
        discardUnknownFields(e) {
          delete e[fe];
        },
        writeUnknownFields(e, a) {
          const n = e[fe];
          if (n) for (const e of n) a.tag(e.no, e.wireType).raw(e.data);
        },
        onUnknownField(e, a, n, o) {
          const s = e;
          Array.isArray(s[fe]) || (s[fe] = []), s[fe].push({
            no: a,
            wireType: n,
            data: new Uint8Array(o)
          });
        },
        readMessage(e, a, n, o, s) {
          const t = e.getType(),
            r = s ? a.len : a.pos + n;
          let i, m;
          for (; a.pos < r && ([i, m] = a.tag(), !0 !== s || m != Ee.EndGroup);) {
            const n = t.fields.find(i);
            if (n) Oe(e, a, n, m, o);else {
              const n = a.skip(m, i);
              o.readUnknownFields && this.onUnknownField(e, i, m, n);
            }
          }
          if (s && (m != Ee.EndGroup || i !== n)) throw new Error("invalid end group tag");
        },
        readField: Oe,
        writeMessage(e, a, n) {
          const o = e.getType();
          for (const s of o.fields.byNumber()) if (Z(s, e)) Me(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a, n);else if (s.req) throw new Error(`cannot encode field ${o.typeName}.${s.name} to binary: required field not set`);
          return n.writeUnknownFields && this.writeUnknownFields(e, a), a;
        },
        writeField(e, a, n, o) {
          void 0 !== a && Me(e, a, n, o);
        }
      },
      util: {
        ...{
          setEnumType: R,
          initPartial(e, a) {
            if (void 0 === e) return;
            const n = a.getType();
            for (const o of n.fields.byMember()) {
              const n = o.localName,
                s = a,
                t = e;
              if (null != t[n]) switch (o.kind) {
                case "oneof":
                  const e = t[n].case;
                  if (void 0 === e) continue;
                  const a = o.findField(e);
                  let r = t[n].value;
                  a && "message" == a.kind && !ae(r, a.T) ? r = new a.T(r) : a && "scalar" === a.kind && a.T === x.BYTES && (r = Fe(r)), s[n] = {
                    case: e,
                    value: r
                  };
                  break;
                case "scalar":
                case "enum":
                  let i = t[n];
                  o.T === x.BYTES && (i = o.repeated ? i.map(Fe) : Fe(i)), s[n] = i;
                  break;
                case "map":
                  switch (o.V.kind) {
                    case "scalar":
                    case "enum":
                      if (o.V.T === x.BYTES) for (const [e, a] of Object.entries(t[n])) s[n][e] = Fe(a);else Object.assign(s[n], t[n]);
                      break;
                    case "message":
                      const e = o.V.T;
                      for (const a of Object.keys(t[n])) {
                        let o = t[n][a];
                        e.fieldWrapper || (o = new e(o)), s[n][a] = o;
                      }
                  }
                  break;
                case "message":
                  const m = o.T;
                  if (o.repeated) s[n] = t[n].map(e => ae(e, m) ? e : new m(e));else {
                    const e = t[n];
                    m.fieldWrapper ? "google.protobuf.BytesValue" === m.typeName ? s[n] = Fe(e) : s[n] = e : s[n] = ae(e, m) ? e : new m(e);
                  }
              }
            }
          },
          equals: (e, a, n) => a === n || !(!a || !n) && e.fields.byMember().every(e => {
            const o = a[e.localName],
              s = n[e.localName];
            if (e.repeated) {
              if (o.length !== s.length) return !1;
              switch (e.kind) {
                case "message":
                  return o.every((a, n) => e.T.equals(a, s[n]));
                case "scalar":
                  return o.every((a, n) => q(e.T, a, s[n]));
                case "enum":
                  return o.every((e, a) => q(x.INT32, e, s[a]));
              }
              throw new Error(`repeated cannot contain ${e.kind}`);
            }
            switch (e.kind) {
              case "message":
                return e.T.equals(o, s);
              case "enum":
                return q(x.INT32, o, s);
              case "scalar":
                return q(e.T, o, s);
              case "oneof":
                if (o.case !== s.case) return !1;
                const a = e.findField(o.case);
                if (void 0 === a) return !0;
                switch (a.kind) {
                  case "message":
                    return a.T.equals(o.value, s.value);
                  case "enum":
                    return q(x.INT32, o.value, s.value);
                  case "scalar":
                    return q(a.T, o.value, s.value);
                }
                throw new Error(`oneof cannot contain ${a.kind}`);
              case "map":
                const n = Object.keys(o).concat(Object.keys(s));
                switch (e.V.kind) {
                  case "message":
                    const a = e.V.T;
                    return n.every(e => a.equals(o[e], s[e]));
                  case "enum":
                    return n.every(e => q(x.INT32, o[e], s[e]));
                  case "scalar":
                    const t = e.V.T;
                    return n.every(e => q(t, o[e], s[e]));
                }
            }
          }),
          clone(e) {
            const a = e.getType(),
              n = new a(),
              o = n;
            for (const n of a.fields.byMember()) {
              const a = e[n.localName];
              let s;
              if (n.repeated) s = a.map(Le);else if ("map" == n.kind) {
                s = o[n.localName];
                for (const [e, n] of Object.entries(a)) s[e] = Le(n);
              } else s = "oneof" == n.kind ? n.findField(a.case) ? {
                case: a.case,
                value: Le(a.value)
              } : {
                case: void 0
              } : Le(a);
              o[n.localName] = s;
            }
            for (const n of a.runtime.bin.listUnknownFields(e)) a.runtime.bin.onUnknownField(o, n.no, n.wireType, n.data);
            return n;
          }
        },
        newFieldList: a,
        initFields: n
      },
      makeMessageType(e, a, n) {
        return function (e, a, n, o) {
          const s = o?.localName ?? a.substring(a.lastIndexOf(".") + 1),
            t = {
              [s]: function (a) {
                e.util.initFields(this), e.util.initPartial(a, this);
              }
            }[s];
          return Object.setPrototypeOf(t.prototype, new C()), Object.assign(t, {
            runtime: e,
            typeName: a,
            fields: e.util.newFieldList(n),
            fromBinary: (e, a) => new t().fromBinary(e, a),
            fromJson: (e, a) => new t().fromJson(e, a),
            fromJsonString: (e, a) => new t().fromJsonString(e, a),
            equals: (a, n) => e.util.equals(t, a, n)
          }), t;
        }(this, e, a, n);
      },
      makeEnum: O,
      makeEnumType: I,
      getEnumType: S,
      makeExtension(e, a, n) {
        return function (e, a, n, o) {
          let s;
          return {
            typeName: a,
            extendee: n,
            get field() {
              if (!s) {
                const n = "function" == typeof o ? o() : o;
                n.name = a.split(".").pop(), n.jsonName = `[${a}]`, s = e.util.newFieldList([n]).list()[0];
              }
              return s;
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
  function Ge(e, a) {
    const n = qe(e);
    return a ? n : je(We(n));
  }
  function xe(e) {
    return Ge(e, !1);
  }
  const Ve = qe;
  function qe(e) {
    let a = !1;
    const n = [];
    for (let o = 0; o < e.length; o++) {
      let s = e.charAt(o);
      switch (s) {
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
          n.push(s), a = !1;
          break;
        default:
          a && (a = !1, s = s.toUpperCase()), n.push(s);
      }
    }
    return n.join("");
  }
  const Ye = new Set(["constructor", "toString", "toJSON", "valueOf"]),
    Je = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]),
    Ke = e => `${e}$`,
    We = e => Je.has(e) ? Ke(e) : e,
    je = e => Ye.has(e) ? Ke(e) : e;
  class He {
    constructor(e) {
      this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = xe(e);
    }
    addField(e) {
      E(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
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
    let o;
    for (const s of "function" == typeof e ? e() : e) {
      const e = s;
      if (e.localName = Ge(s.name, void 0 !== s.oneof), e.jsonName = s.jsonName ?? Ve(s.name), e.repeated = s.repeated ?? !1, "scalar" == s.kind && (e.L = s.L ?? V.BIGINT), e.delimited = s.delimited ?? !1, e.req = s.req ?? !1, e.opt = s.opt ?? !1, void 0 === s.packed && (e.packed = !!a && ("enum" == s.kind || "scalar" == s.kind && s.T != x.BYTES && s.T != x.STRING)), void 0 !== s.oneof) {
        const a = "string" == typeof s.oneof ? s.oneof : s.oneof.name;
        o && o.name == a || (o = new He(a)), e.oneof = o, o.addField(e);
      }
      n.push(e);
    }
    return n;
  }
  const $e = we("proto3", e => new Be(e, e => Xe(e, !0)), e => {
      for (const a of e.getType().fields.byMember()) {
        if (a.opt) continue;
        const n = a.localName,
          o = e;
        if (a.repeated) o[n] = [];else switch (a.kind) {
          case "oneof":
            o[n] = {
              case: void 0
            };
            break;
          case "enum":
            o[n] = 0;
            break;
          case "map":
            o[n] = {};
            break;
          case "scalar":
            o[n] = Y(a.T, a.L);
        }
      }
    }),
    Qe = we("proto2", e => new Be(e, e => Xe(e, !1)), e => {
      for (const a of e.getType().fields.byMember()) {
        const n = a.localName,
          o = e;
        if (a.repeated) o[n] = [];else switch (a.kind) {
          case "oneof":
            o[n] = {
              case: void 0
            };
            break;
          case "map":
            o[n] = {};
        }
      }
    });
  Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY;
  var ze = (e => (e[e.Unary = 0] = "Unary", e[e.ServerStreaming = 1] = "ServerStreaming", e[e.ClientStreaming = 2] = "ClientStreaming", e[e.BiDiStreaming = 3] = "BiDiStreaming", e))(ze || {}),
    Ze = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(Ze || {});
  Qe.util.setEnumType(Ze, "google.protobuf.Edition", [{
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
  const ea = class e extends C {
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
  ea.runtime = Qe, ea.typeName = "google.protobuf.FileDescriptorSet", ea.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "file",
    kind: "message",
    T: na,
    repeated: !0
  }]);
  const aa = class e extends C {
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
  aa.runtime = Qe, aa.typeName = "google.protobuf.FileDescriptorProto", aa.fields = Qe.util.newFieldList(() => [{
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
    T: sa,
    repeated: !0
  }, {
    no: 5,
    name: "enum_type",
    kind: "message",
    T: fa,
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
    T: ka,
    repeated: !0
  }, {
    no: 8,
    name: "options",
    kind: "message",
    T: Pa,
    opt: !0
  }, {
    no: 9,
    name: "source_code_info",
    kind: "message",
    T: vn,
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
    T: Qe.getEnumType(Ze),
    opt: !0
  }]);
  let na = aa;
  const oa = class e extends C {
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
    T: ka,
    repeated: !0
  }, {
    no: 6,
    name: "extension",
    kind: "message",
    T: ka,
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
    T: fa,
    repeated: !0
  }, {
    no: 5,
    name: "extension_range",
    kind: "message",
    T: ra,
    repeated: !0
  }, {
    no: 8,
    name: "oneof_decl",
    kind: "message",
    T: va,
    repeated: !0
  }, {
    no: 7,
    name: "options",
    kind: "message",
    T: Ua,
    opt: !0
  }, {
    no: 9,
    name: "reserved_range",
    kind: "message",
    T: ma,
    repeated: !0
  }, {
    no: 10,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let sa = oa;
  const ta = class e extends C {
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
    T: da,
    opt: !0
  }]);
  let ra = ta;
  const ia = class e extends C {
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
  ia.runtime = Qe, ia.typeName = "google.protobuf.DescriptorProto.ReservedRange", ia.fields = Qe.util.newFieldList(() => [{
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
  let ma = ia;
  const la = class e extends C {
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
  la.runtime = Qe, la.typeName = "google.protobuf.ExtensionRangeOptions", la.fields = Qe.util.newFieldList(() => [{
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
    T: mn,
    opt: !0
  }, {
    no: 3,
    name: "verification",
    kind: "enum",
    T: Qe.getEnumType(ca),
    opt: !0,
    default: 1
  }]);
  let da = la;
  var ca = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(ca || {});
  Qe.util.setEnumType(ca, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
    no: 0,
    name: "DECLARATION"
  }, {
    no: 1,
    name: "UNVERIFIED"
  }]);
  const Ta = class e extends C {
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
  Ta.runtime = Qe, Ta.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Ta.fields = Qe.util.newFieldList(() => [{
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
  let _a = Ta;
  const pa = class e extends C {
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