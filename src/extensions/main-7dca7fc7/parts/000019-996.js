996(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.BytesValue = a.StringValue = a.BoolValue = a.UInt32Value = a.Int32Value = a.UInt64Value = a.Int64Value = a.FloatValue = a.DoubleValue = void 0;
      const o = n(228),
        s = n(100),
        t = n(411),
        r = n(727);
      class i extends o.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.DOUBLE, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new i().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new i().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new i().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(i, e, a);
        }
      }
      a.DoubleValue = i, i.runtime = s.proto3, i.typeName = "google.protobuf.DoubleValue", i.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 1
      }]), i.fieldWrapper = {
        wrapField: e => new i({
          value: e
        }),
        unwrapField: e => e.value
      };
      class m extends o.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.FLOAT, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.FloatValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new m().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new m().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new m().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(m, e, a);
        }
      }
      a.FloatValue = m, m.runtime = s.proto3, m.typeName = "google.protobuf.FloatValue", m.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), m.fieldWrapper = {
        wrapField: e => new m({
          value: e
        }),
        unwrapField: e => e.value
      };
      class l extends o.Message {
        constructor(e) {
          super(), this.value = r.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.INT64, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.Int64Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new l().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new l().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new l().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(l, e, a);
        }
      }
      a.Int64Value = l, l.runtime = s.proto3, l.typeName = "google.protobuf.Int64Value", l.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), l.fieldWrapper = {
        wrapField: e => new l({
          value: e
        }),
        unwrapField: e => e.value
      };
      class d extends o.Message {
        constructor(e) {
          super(), this.value = r.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.UINT64, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.UInt64Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new d().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new d().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new d().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(d, e, a);
        }
      }
      a.UInt64Value = d, d.runtime = s.proto3, d.typeName = "google.protobuf.UInt64Value", d.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), d.fieldWrapper = {
        wrapField: e => new d({
          value: e
        }),
        unwrapField: e => e.value
      };
      class c extends o.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.INT32, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.Int32Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new c().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new c().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new c().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(c, e, a);
        }
      }
      a.Int32Value = c, c.runtime = s.proto3, c.typeName = "google.protobuf.Int32Value", c.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), c.fieldWrapper = {
        wrapField: e => new c({
          value: e
        }),
        unwrapField: e => e.value
      };
      class T extends o.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.UINT32, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.UInt32Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new T().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new T().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new T().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(T, e, a);
        }
      }
      a.UInt32Value = T, T.runtime = s.proto3, T.typeName = "google.protobuf.UInt32Value", T.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), T.fieldWrapper = {
        wrapField: e => new T({
          value: e
        }),
        unwrapField: e => e.value
      };
      class _ extends o.Message {
        constructor(e) {
          super(), this.value = !1, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.BOOL, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new _().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new _().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new _().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(_, e, a);
        }
      }
      a.BoolValue = _, _.runtime = s.proto3, _.typeName = "google.protobuf.BoolValue", _.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), _.fieldWrapper = {
        wrapField: e => new _({
          value: e
        }),
        unwrapField: e => e.value
      };
      class p extends o.Message {
        constructor(e) {
          super(), this.value = "", s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.STRING, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new p().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new p().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new p().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(p, e, a);
        }
      }
      a.StringValue = p, p.runtime = s.proto3, p.typeName = "google.protobuf.StringValue", p.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), p.fieldWrapper = {
        wrapField: e => new p({
          value: e
        }),
        unwrapField: e => e.value
      };
      class k extends o.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(t.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(t.ScalarType.BYTES, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new k().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new k().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new k().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(k, e, a);
        }
      }
      a.BytesValue = k, k.runtime = s.proto3, k.typeName = "google.protobuf.BytesValue", k.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), k.fieldWrapper = {
        wrapField: e => new k({
          value: e
        }),
        unwrapField: e => e.value
      };
    },
    629(e, a) {
      a.varint32read = a.varint32write = a.uInt64ToString = a.int64ToString = a.int64FromString = a.varint64write = a.varint64read = void 0, a.varint64read = function () {
        let e = 0,
          a = 0;
        for (let n = 0; n < 28; n += 7) {
          let o = this.buf[this.pos++];
          if (e |= (127 & o) << n, !(128 & o)) return this.assertBounds(), [e, a];
        }
        let n = this.buf[this.pos++];
        if (e |= (15 & n) << 28, a = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, a];
        for (let n = 3; n <= 31; n += 7) {
          let o = this.buf[this.pos++];
          if (a |= (127 & o) << n, !(128 & o)) return this.assertBounds(), [e, a];
        }
        throw new Error("invalid varint");
      }, a.varint64write = function (e, a, n) {
        for (let o = 0; o < 28; o += 7) {
          const s = e >>> o,
            t = !(s >>> 7 == 0 && 0 == a),
            r = 255 & (t ? 128 | s : s);
          if (n.push(r), !t) return;
        }
        const o = e >>> 28 & 15 | (7 & a) << 4,
          s = !!(a >> 3);
        if (n.push(255 & (s ? 128 | o : o)), s) {
          for (let e = 3; e < 31; e += 7) {
            const o = a >>> e,
              s = !(o >>> 7 == 0),
              t = 255 & (s ? 128 | o : o);
            if (n.push(t), !s) return;
          }
          n.push(a >>> 31 & 1);
        }
      };
      const n = 4294967296;
      function o(e, a) {
        if ({
          lo: e,
          hi: a
        } = function (e, a) {
          return {
            lo: e >>> 0,
            hi: a >>> 0
          };
        }(e, a), a <= 2097151) return String(n * a + e);
        const o = 16777215 & (e >>> 24 | a << 8),
          s = a >> 16 & 65535;
        let t = (16777215 & e) + 6777216 * o + 6710656 * s,
          i = o + 8147497 * s,
          m = 2 * s;
        const l = 1e7;
        return t >= l && (i += Math.floor(t / l), t %= l), i >= l && (m += Math.floor(i / l), i %= l), m.toString() + r(i) + r(t);
      }
      function s(e, a) {
        return {
          lo: 0 | e,
          hi: 0 | a
        };
      }
      function t(e, a) {
        return a = ~a, e ? e = 1 + ~e : a += 1, s(e, a);
      }
      a.int64FromString = function (e) {
        const a = "-" === e[0];
        a && (e = e.slice(1));
        const o = 1e6;
        let r = 0,
          i = 0;
        function m(a, s) {
          const t = Number(e.slice(a, s));
          i *= o, r = r * o + t, r >= n && (i += r / n | 0, r %= n);
        }
        return m(-24, -18), m(-18, -12), m(-12, -6), m(-6), a ? t(r, i) : s(r, i);
      }, a.int64ToString = function (e, a) {
        let n = s(e, a);
        const r = 2147483648 & n.hi;
        r && (n = t(n.lo, n.hi));
        const i = o(n.lo, n.hi);
        return r ? "-" + i : i;
      }, a.uInt64ToString = o;
      const r = e => {
        const a = String(e);
        return "0000000".slice(a.length) + a;
      };
      a.varint32write = function (e, a) {
        if (e >= 0) {
          for (; e > 127;) a.push(127 & e | 128), e >>>= 7;
          a.push(e);
        } else {
          for (let n = 0; n < 9; n++) a.push(127 & e | 128), e >>= 7;
          a.push(1);
        }
      }, a.varint32read = function () {
        let e = this.buf[this.pos++],
          a = 127 & e;
        if (!(128 & e)) return this.assertBounds(), a;
        if (e = this.buf[this.pos++], a |= (127 & e) << 7, !(128 & e)) return this.assertBounds(), a;
        if (e = this.buf[this.pos++], a |= (127 & e) << 14, !(128 & e)) return this.assertBounds(), a;
        if (e = this.buf[this.pos++], a |= (127 & e) << 21, !(128 & e)) return this.assertBounds(), a;
        e = this.buf[this.pos++], a |= (15 & e) << 28;
        for (let a = 5; 128 & e && a < 10; a++) e = this.buf[this.pos++];
        if (128 & e) throw new Error("invalid varint");
        return this.assertBounds(), a >>> 0;
      };
    },
    507(e, a, n) {
      var o = this && this.__createBinding || (Object.create ? function (e, a, n, o) {
          void 0 === o && (o = n);
          var s = Object.getOwnPropertyDescriptor(a, n);
          s && !("get" in s ? !a.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return a[n];
            }
          }), Object.defineProperty(e, o, s);
        } : function (e, a, n, o) {
          void 0 === o && (o = n), e[o] = a[n];
        }),
        s = this && this.__exportStar || function (e, a) {
          for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(a, n) || o(a, e, n);
        };
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.toPlainMessage = a.createRegistryFromDescriptors = a.createMutableRegistry = a.createRegistry = a.createDescriptorSet = a.BinaryReader = a.BinaryWriter = a.WireType = a.MethodIdempotency = a.MethodKind = a.clearExtension = a.hasExtension = a.setExtension = a.getExtension = a.ScalarType = a.LongType = a.isMessage = a.Message = a.codegenInfo = a.protoDelimited = a.protoBase64 = a.protoInt64 = a.protoDouble = a.proto2 = a.proto3 = void 0;
      var t = n(100);
      Object.defineProperty(a, "proto3", {
        enumerable: !0,
        get: function () {
          return t.proto3;
        }
      });
      var r = n(99);
      Object.defineProperty(a, "proto2", {
        enumerable: !0,
        get: function () {
          return r.proto2;
        }
      });
      var i = n(67);
      Object.defineProperty(a, "protoDouble", {
        enumerable: !0,
        get: function () {
          return i.protoDouble;
        }
      });
      var m = n(727);
      Object.defineProperty(a, "protoInt64", {
        enumerable: !0,
        get: function () {
          return m.protoInt64;
        }
      });
      var l = n(625);
      Object.defineProperty(a, "protoBase64", {
        enumerable: !0,
        get: function () {
          return l.protoBase64;
        }
      });
      var d = n(867);
      Object.defineProperty(a, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return d.protoDelimited;
        }
      });
      var c = n(667);
      Object.defineProperty(a, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return c.codegenInfo;
        }
      });
      var T = n(228);
      Object.defineProperty(a, "Message", {
        enumerable: !0,
        get: function () {
          return T.Message;
        }
      });
      var _ = n(457);
      Object.defineProperty(a, "isMessage", {
        enumerable: !0,
        get: function () {
          return _.isMessage;
        }
      });
      var p = n(411);
      Object.defineProperty(a, "LongType", {
        enumerable: !0,
        get: function () {
          return p.LongType;
        }
      }), Object.defineProperty(a, "ScalarType", {
        enumerable: !0,
        get: function () {
          return p.ScalarType;
        }
      });
      var k = n(212);
      Object.defineProperty(a, "getExtension", {
        enumerable: !0,
        get: function () {
          return k.getExtension;
        }
      }), Object.defineProperty(a, "setExtension", {
        enumerable: !0,
        get: function () {
          return k.setExtension;
        }
      }), Object.defineProperty(a, "hasExtension", {
        enumerable: !0,
        get: function () {
          return k.hasExtension;
        }
      }), Object.defineProperty(a, "clearExtension", {
        enumerable: !0,
        get: function () {
          return k.clearExtension;
        }
      });
      var u = n(773);
      Object.defineProperty(a, "MethodKind", {
        enumerable: !0,
        get: function () {
          return u.MethodKind;
        }
      }), Object.defineProperty(a, "MethodIdempotency", {
        enumerable: !0,
        get: function () {
          return u.MethodIdempotency;
        }
      });
      var g = n(526);
      Object.defineProperty(a, "WireType", {
        enumerable: !0,
        get: function () {
          return g.WireType;
        }
      }), Object.defineProperty(a, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return g.BinaryWriter;
        }
      }), Object.defineProperty(a, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return g.BinaryReader;
        }
      });
      var E = n(920);
      Object.defineProperty(a, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return E.createDescriptorSet;
        }
      });
      var v = n(355);
      Object.defineProperty(a, "createRegistry", {
        enumerable: !0,
        get: function () {
          return v.createRegistry;
        }
      }), Object.defineProperty(a, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return v.createMutableRegistry;
        }
      });
      var N = n(452);
      Object.defineProperty(a, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return N.createRegistryFromDescriptors;
        }
      });
      var f = n(825);
      Object.defineProperty(a, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return f.toPlainMessage;
        }
      }), s(n(115), a), s(n(756), a), s(n(262), a), s(n(939), a), s(n(492), a), s(n(723), a), s(n(559), a), s(n(827), a), s(n(779), a), s(n(847), a), s(n(948), a), s(n(996), a);
    },
    457(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.isMessage = void 0;
      const o = n(228);
      a.isMessage = function (e, a) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(o.Message.prototype).every(a => a in e && "function" == typeof e[a])) return !1;
        const n = e.getType();
        return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === a || n.typeName == a.typeName);
      };
    },
    228(e, a) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Message = void 0;
      a.Message = class {
        equals(e) {
          return this.getType().runtime.util.equals(this.getType(), this, e);
        }
        clone() {
          return this.getType().runtime.util.clone(this);
        }
        fromBinary(e, a) {
          const n = this.getType().runtime.bin,
            o = n.makeReadOptions(a);
          return n.readMessage(this, o.readerFactory(e), e.byteLength, o), this;
        }
        fromJson(e, a) {
          const n = this.getType(),
            o = n.runtime.json,
            s = o.makeReadOptions(a);
          return o.readMessage(n, e, s, this), this;
        }
        fromJsonString(e, a) {
          let n;
          try {
            n = JSON.parse(e);
          } catch (e) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
          }
          return this.fromJson(n, a);
        }
        toBinary(e) {
          const a = this.getType().runtime.bin,
            n = a.makeWriteOptions(e),
            o = n.writerFactory();
          return a.writeMessage(this, o, n), o.finish();
        }
        toJson(e) {
          const a = this.getType().runtime.json,
            n = a.makeWriteOptions(e);
          return a.writeMessage(this, n);
        }
        toJsonString(e) {
          var a;
          const n = this.toJson(e);
          return JSON.stringify(n, null, null !== (a = null == e ? void 0 : e.prettySpaces) && void 0 !== a ? a : 0);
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
    },
    401(e, a) {
      a.assertFloat32 = a.assertUInt32 = a.assertInt32 = a.assert = void 0, a.assert = function (e, a) {
        if (!e) throw new Error(a);
      };
      a.assertInt32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
        if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
      }, a.assertUInt32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
        if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
      }, a.assertFloat32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
        if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
      };
    },
    52(e, a, n) {
      a.makeBinaryFormat = void 0;
      const o = n(526),
        s = n(721),
        t = n(498),
        r = n(401),
        i = n(554),
        m = n(411),
        l = n(457),
        d = Symbol("@bufbuild/protobuf/unknown-fields"),
        c = {
          readUnknownFields: !0,
          readerFactory: e => new o.BinaryReader(e)
        },
        T = {
          writeUnknownFields: !0,
          writerFactory: () => new o.BinaryWriter()
        };
      function _(e) {
        return e ? Object.assign(Object.assign({}, c), e) : c;
      }
      function p(e) {
        return e ? Object.assign(Object.assign({}, T), e) : T;
      }
      function k(e, a, n, s, r) {
        let {
          repeated: i,
          localName: d
        } = n;
        switch (n.oneof && ((e = e[n.oneof.localName]).case != d && delete e.value, e.case = d, d = "value"), n.kind) {
          case "scalar":
          case "enum":
            const c = "enum" == n.kind ? m.ScalarType.INT32 : n.T;
            let T = E;
            if ("scalar" == n.kind && n.L > 0 && (T = g), i) {
              let n = e[d];
              if (s == o.WireType.LengthDelimited && c != m.ScalarType.STRING && c != m.ScalarType.BYTES) {
                let e = a.uint32() + a.pos;
                for (; a.pos < e;) n.push(T(a, c));
              } else n.push(T(a, c));
            } else e[d] = T(a, c);
            break;
          case "message":
            const _ = n.T;
            i ? e[d].push(u(a, new _(), r, n)) : (0, l.isMessage)(e[d]) ? u(a, e[d], r, n) : (e[d] = u(a, new _(), r, n), !_.fieldWrapper || n.oneof || n.repeated || (e[d] = _.fieldWrapper.unwrapField(e[d])));
            break;
          case "map":
            let [p, k] = function (e, a, n) {
              const o = a.uint32(),
                s = a.pos + o;
              let r, i;
              for (; a.pos < s;) {
                const [o] = a.tag();
                switch (o) {
                  case 1:
                    r = E(a, e.K);
                    break;
                  case 2:
                    switch (e.V.kind) {
                      case "scalar":
                        i = E(a, e.V.T);
                        break;
                      case "enum":
                        i = a.int32();
                        break;
                      case "message":
                        i = u(a, new e.V.T(), n, void 0);
                    }
                }
              }
              void 0 === r && (r = (0, t.scalarZeroValue)(e.K, m.LongType.BIGINT));
              "string" != typeof r && "number" != typeof r && (r = r.toString());
              if (void 0 === i) switch (e.V.kind) {
                case "scalar":
                  i = (0, t.scalarZeroValue)(e.V.T, m.LongType.BIGINT);
                  break;
                case "enum":
                  i = e.V.T.values[0].no;
                  break;
                case "message":
                  i = new e.V.T();
              }
              return [r, i];
            }(n, a, r);
            e[d][p] = k;
        }
      }
      function u(e, a, n, o) {
        const s = a.getType().runtime.bin,
          t = null == o ? void 0 : o.delimited;
        return s.readMessage(a, e, t ? o.no : e.uint32(), n, t), a;
      }
      function g(e, a) {
        const n = E(e, a);
        return "bigint" == typeof n ? n.toString() : n;
      }
      function E(e, a) {
        switch (a) {
          case m.ScalarType.STRING:
            return e.string();
          case m.ScalarType.BOOL:
            return e.bool();
          case m.ScalarType.DOUBLE:
            return e.double();
          case m.ScalarType.FLOAT:
            return e.float();
          case m.ScalarType.INT32:
            return e.int32();
          case m.ScalarType.INT64:
            return e.int64();
          case m.ScalarType.UINT64:
            return e.uint64();
          case m.ScalarType.FIXED64:
            return e.fixed64();
          case m.ScalarType.BYTES:
            return e.bytes();
          case m.ScalarType.FIXED32:
            return e.fixed32();
          case m.ScalarType.SFIXED32:
            return e.sfixed32();
          case m.ScalarType.SFIXED64:
            return e.sfixed64();
          case m.ScalarType.SINT64:
            return e.sint64();
          case m.ScalarType.UINT32:
            return e.uint32();
          case m.ScalarType.SINT32:
            return e.sint32();
        }
      }
      function v(e, a, n, s) {
        (0, r.assert)(void 0 !== a);
        const t = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let i = "enum" == e.kind ? m.ScalarType.INT32 : e.T;
            if (t) {
              if ((0, r.assert)(Array.isArray(a)), e.packed) !function (e, a, n, s) {
                if (!s.length) return;
                e.tag(n, o.WireType.LengthDelimited).fork();
                let [, t] = S(a);
                for (let a = 0; a < s.length; a++) e[t](s[a]);
                e.join();
              }(n, i, e.no, a);else for (const o of a) y(n, i, e.no, o);
            } else y(n, i, e.no, a);
            break;
          case "message":
            if (t) {
              (0, r.assert)(Array.isArray(a));
              for (const o of a) f(n, s, e, o);
            } else f(n, s, e, a);
            break;
          case "map":
            (0, r.assert)("object" == typeof a && null != a);
            for (const [o, t] of Object.entries(a)) N(n, s, e, o, t);
        }
      }
      function N(e, a, n, s, t) {
        e.tag(n.no, o.WireType.LengthDelimited), e.fork();
        let i = s;
        switch (n.K) {
          case m.ScalarType.INT32:
          case m.ScalarType.FIXED32:
          case m.ScalarType.UINT32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.SINT32:
            i = Number.parseInt(s);
            break;
          case m.ScalarType.BOOL:
            (0, r.assert)("true" == s || "false" == s), i = "true" == s;
        }
        switch (y(e, n.K, 1, i), n.V.kind) {
          case "scalar":
            y(e, n.V.T, 2, t);
            break;
          case "enum":
            y(e, m.ScalarType.INT32, 2, t);
            break;
          case "message":
            (0, r.assert)(void 0 !== t), e.tag(2, o.WireType.LengthDelimited).bytes(t.toBinary(a));
        }
        e.join();
      }
      function f(e, a, n, t) {
        const r = (0, s.wrapField)(n.T, t);
        n.delimited ? e.tag(n.no, o.WireType.StartGroup).raw(r.toBinary(a)).tag(n.no, o.WireType.EndGroup) : e.tag(n.no, o.WireType.LengthDelimited).bytes(r.toBinary(a));
      }
      function y(e, a, n, o) {
        (0, r.assert)(void 0 !== o);
        let [s, t] = S(a);
        e.tag(n, s)[t](o);
      }
      function S(e) {
        let a = o.WireType.Varint;
        switch (e) {
          case m.ScalarType.BYTES:
          case m.ScalarType.STRING:
            a = o.WireType.LengthDelimited;
            break;
          case m.ScalarType.DOUBLE:
          case m.ScalarType.FIXED64:
          case m.ScalarType.SFIXED64:
            a = o.WireType.Bit64;
            break;
          case m.ScalarType.FIXED32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.FLOAT:
            a = o.WireType.Bit32;
        }
        return [a, m.ScalarType[e].toLowerCase()];
      }
      a.makeBinaryFormat = function () {
        return {
          makeReadOptions: _,
          makeWriteOptions: p,
          listUnknownFields(e) {
            var a;
            return null !== (a = e[d]) && void 0 !== a ? a : [];
          },
          discardUnknownFields(e) {
            delete e[d];
          },
          writeUnknownFields(e, a) {
            const n = e[d];
            if (n) for (const e of n) a.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, a, n, o) {
            const s = e;
            Array.isArray(s[d]) || (s[d] = []), s[d].push({
              no: a,
              wireType: n,
              data: o
            });
          },
          readMessage(e, a, n, s, t) {
            const r = e.getType(),
              i = t ? a.len : a.pos + n;
            let m, l;
            for (; a.pos < i && ([m, l] = a.tag(), !0 !== t || l != o.WireType.EndGroup);) {
              const n = r.fields.find(m);
              if (n) k(e, a, n, l, s);else {
                const n = a.skip(l, m);
                s.readUnknownFields && this.onUnknownField(e, m, l, n);
              }
            }
            if (t && (l != o.WireType.EndGroup || m !== n)) throw new Error("invalid end group tag");
          },
          readField: k,
          writeMessage(e, a, n) {
            const o = e.getType();
            for (const s of o.fields.byNumber()) {
              if (!(0, i.isFieldSet)(s, e)) {
                if (s.req) throw new Error(`cannot encode field ${o.typeName}.${s.name} to binary: required field not set`);
                continue;
              }
              v(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a, n);
            }
            return n.writeUnknownFields && this.writeUnknownFields(e, a), a;
          },
          writeField(e, a, n, o) {
            void 0 !== a && v(e, a, n, o);
          }
        };
      };
    },
    586(e, a, n) {
      a.makeEnum = a.makeEnumType = a.setEnumType = a.getEnumType = void 0;
      const o = n(401),
        s = Symbol("@bufbuild/protobuf/enum-type"),
        t = new WeakMap();
      function r(e, a, n, o) {
        t.set(e, {
          typeName: a,
          values: n,
          opt: o
        }), void 0 !== e[s] && delete e[s];
      }
      function i(e, a, n) {
        const o = Object.create(null),
          s = Object.create(null),
          t = [];
        for (const e of a) {
          const a = m(e);
          t.push(a), o[e.name] = a, s[e.no] = a;
        }
        return {
          typeName: e,
          values: t,
          findName: e => o[e],
          findNumber: e => s[e]
        };
      }
      function m(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      a.getEnumType = function (e) {
        const a = function (e) {
          const a = e[s];
          if (a) return a;
          const n = t.get(e);
          if (!n) return;
          const o = i(n.typeName, n.values.map(a => ({
            no: a.no,
            name: a.name,
            localName: e[a.no]
          })), n.opt);
          return e[s] = o, t.delete(e), o;
        }(e);
        return (0, o.assert)(a, "missing enum type on enum object"), a;
      }, a.setEnumType = r, a.makeEnumType = i, a.makeEnum = function (e, a, n) {
        const o = {};
        for (const e of a) {
          const a = m(e);
          o[a.localName] = a.no, o[a.no] = a.localName;
        }
        return r(o, e, a, n), o;
      };
    }