5919(e) {
      e.exports = require("node:worker_threads");
    },
    4526(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.BinaryReader = n.BinaryWriter = n.WireType = void 0;
      const s = a(5629),
        o = a(3401),
        t = a(7727);
      var r;
      !function (e) {
        e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
      }(r || (n.WireType = r = {}));
      n.BinaryWriter = class {
        constructor(e) {
          this.stack = [], this.textEncoder = null != e ? e : new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.chunks.push(new Uint8Array(this.buf));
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
          for ((0, o.assertUInt32)(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return (0, o.assertInt32)(e), (0, s.varint32write)(e, this.buf), this;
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
          (0, o.assertFloat32)(e);
          let n = new Uint8Array(4);
          return new DataView(n.buffer).setFloat32(0, e, !0), this.raw(n);
        }
        double(e) {
          let n = new Uint8Array(8);
          return new DataView(n.buffer).setFloat64(0, e, !0), this.raw(n);
        }
        fixed32(e) {
          (0, o.assertUInt32)(e);
          let n = new Uint8Array(4);
          return new DataView(n.buffer).setUint32(0, e, !0), this.raw(n);
        }
        sfixed32(e) {
          (0, o.assertInt32)(e);
          let n = new Uint8Array(4);
          return new DataView(n.buffer).setInt32(0, e, !0), this.raw(n);
        }
        sint32(e) {
          return (0, o.assertInt32)(e), e = (e << 1 ^ e >> 31) >>> 0, (0, s.varint32write)(e, this.buf), this;
        }
        sfixed64(e) {
          let n = new Uint8Array(8),
            a = new DataView(n.buffer),
            s = t.protoInt64.enc(e);
          return a.setInt32(0, s.lo, !0), a.setInt32(4, s.hi, !0), this.raw(n);
        }
        fixed64(e) {
          let n = new Uint8Array(8),
            a = new DataView(n.buffer),
            s = t.protoInt64.uEnc(e);
          return a.setInt32(0, s.lo, !0), a.setInt32(4, s.hi, !0), this.raw(n);
        }
        int64(e) {
          let n = t.protoInt64.enc(e);
          return (0, s.varint64write)(n.lo, n.hi, this.buf), this;
        }
        sint64(e) {
          let n = t.protoInt64.enc(e),
            a = n.hi >> 31,
            o = n.lo << 1 ^ a,
            r = (n.hi << 1 | n.lo >>> 31) ^ a;
          return (0, s.varint64write)(o, r, this.buf), this;
        }
        uint64(e) {
          let n = t.protoInt64.uEnc(e);
          return (0, s.varint64write)(n.lo, n.hi, this.buf), this;
        }
      };
      n.BinaryReader = class {
        constructor(e, n) {
          this.varint64 = s.varint64read, this.uint32 = s.varint32read, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = null != n ? n : new TextDecoder();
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
            case r.Varint:
              for (; 128 & this.buf[this.pos++];);
              break;
            case r.Bit64:
              this.pos += 4;
            case r.Bit32:
              this.pos += 4;
              break;
            case r.LengthDelimited:
              let a = this.uint32();
              this.pos += a;
              break;
            case r.StartGroup:
              for (;;) {
                const [e, a] = this.tag();
                if (a === r.EndGroup) {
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
          return t.protoInt64.dec(...this.varint64());
        }
        uint64() {
          return t.protoInt64.uDec(...this.varint64());
        }
        sint64() {
          let [e, n] = this.varint64(),
            a = -(1 & e);
          return e = (e >>> 1 | (1 & n) << 31) ^ a, n = n >>> 1 ^ a, t.protoInt64.dec(e, n);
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
          return t.protoInt64.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return t.protoInt64.dec(this.sfixed32(), this.sfixed32());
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
      };
    },
    6667(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.codegenInfo = void 0;
      const s = a(2883),
        o = a(3721),
        t = a(4498),
        r = a(9125),
        i = "@bufbuild/protobuf";
      n.codegenInfo = {
        packageName: "@bufbuild/protobuf",
        localName: s.localName,
        reifyWkt: r.reifyWkt,
        getUnwrappedFieldType: o.getUnwrappedFieldType,
        scalarDefaultValue: t.scalarZeroValue,
        scalarZeroValue: t.scalarZeroValue,
        safeIdentifier: s.safeIdentifier,
        safeObjectProperty: s.safeObjectProperty,
        symbols: {
          proto2: {
            typeOnly: !1,
            privateImportPath: "./proto2.js",
            publicImportPath: i
          },
          proto3: {
            typeOnly: !1,
            privateImportPath: "./proto3.js",
            publicImportPath: i
          },
          Message: {
            typeOnly: !1,
            privateImportPath: "./message.js",
            publicImportPath: i
          },
          PartialMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: i
          },
          PlainMessage: {
            typeOnly: !0,
            privateImportPath: "./message.js",
            publicImportPath: i
          },
          FieldList: {
            typeOnly: !0,
            privateImportPath: "./field-list.js",
            publicImportPath: i
          },
          MessageType: {
            typeOnly: !0,
            privateImportPath: "./message-type.js",
            publicImportPath: i
          },
          Extension: {
            typeOnly: !0,
            privateImportPath: "./extension.js",
            publicImportPath: i
          },
          BinaryReadOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: i
          },
          BinaryWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./binary-format.js",
            publicImportPath: i
          },
          JsonReadOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          JsonWriteOptions: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          JsonValue: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          JsonObject: {
            typeOnly: !0,
            privateImportPath: "./json-format.js",
            publicImportPath: i
          },
          protoDouble: {
            typeOnly: !1,
            privateImportPath: "./proto-double.js",
            publicImportPath: i
          },
          protoInt64: {
            typeOnly: !1,
            privateImportPath: "./proto-int64.js",
            publicImportPath: i
          },
          ScalarType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: i
          },
          LongType: {
            typeOnly: !1,
            privateImportPath: "./scalar.js",
            publicImportPath: i
          },
          MethodKind: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: i
          },
          MethodIdempotency: {
            typeOnly: !1,
            privateImportPath: "./service-type.js",
            publicImportPath: i
          },
          IMessageTypeRegistry: {
            typeOnly: !0,
            privateImportPath: "./type-registry.js",
            publicImportPath: i
          }
        },
        wktSourceFiles: ["google/protobuf/compiler/plugin.proto", "google/protobuf/any.proto", "google/protobuf/api.proto", "google/protobuf/descriptor.proto", "google/protobuf/duration.proto", "google/protobuf/empty.proto", "google/protobuf/field_mask.proto", "google/protobuf/source_context.proto", "google/protobuf/struct.proto", "google/protobuf/timestamp.proto", "google/protobuf/type.proto", "google/protobuf/wrappers.proto"]
      };
    }