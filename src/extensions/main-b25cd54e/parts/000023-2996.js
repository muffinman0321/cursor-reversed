2996(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.BytesValue = a.StringValue = a.BoolValue = a.UInt32Value = a.Int32Value = a.UInt64Value = a.Int64Value = a.FloatValue = a.DoubleValue = void 0;
      const s = n(9228),
        o = n(4100),
        r = n(4411),
        t = n(7727);
      class i extends s.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.DOUBLE, e);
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
          return o.proto3.util.equals(i, e, a);
        }
      }
      a.DoubleValue = i, i.runtime = o.proto3, i.typeName = "google.protobuf.DoubleValue", i.fields = o.proto3.util.newFieldList(() => [{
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
      class m extends s.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.FLOAT, e);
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
          return o.proto3.util.equals(m, e, a);
        }
      }
      a.FloatValue = m, m.runtime = o.proto3, m.typeName = "google.protobuf.FloatValue", m.fields = o.proto3.util.newFieldList(() => [{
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
      class l extends s.Message {
        constructor(e) {
          super(), this.value = t.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.INT64, e);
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
          return o.proto3.util.equals(l, e, a);
        }
      }
      a.Int64Value = l, l.runtime = o.proto3, l.typeName = "google.protobuf.Int64Value", l.fields = o.proto3.util.newFieldList(() => [{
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
      class d extends s.Message {
        constructor(e) {
          super(), this.value = t.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.UINT64, e);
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
          return o.proto3.util.equals(d, e, a);
        }
      }
      a.UInt64Value = d, d.runtime = o.proto3, d.typeName = "google.protobuf.UInt64Value", d.fields = o.proto3.util.newFieldList(() => [{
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
      class c extends s.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.INT32, e);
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
          return o.proto3.util.equals(c, e, a);
        }
      }
      a.Int32Value = c, c.runtime = o.proto3, c.typeName = "google.protobuf.Int32Value", c.fields = o.proto3.util.newFieldList(() => [{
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
      class T extends s.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.UINT32, e);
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
          return o.proto3.util.equals(T, e, a);
        }
      }
      a.UInt32Value = T, T.runtime = o.proto3, T.typeName = "google.protobuf.UInt32Value", T.fields = o.proto3.util.newFieldList(() => [{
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
      class p extends s.Message {
        constructor(e) {
          super(), this.value = !1, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.BOOL, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.BoolValue from JSON"';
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
          return o.proto3.util.equals(p, e, a);
        }
      }
      a.BoolValue = p, p.runtime = o.proto3, p.typeName = "google.protobuf.BoolValue", p.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), p.fieldWrapper = {
        wrapField: e => new p({
          value: e
        }),
        unwrapField: e => e.value
      };
      class _ extends s.Message {
        constructor(e) {
          super(), this.value = "", o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.STRING, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.StringValue from JSON"';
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
          return o.proto3.util.equals(_, e, a);
        }
      }
      a.StringValue = _, _.runtime = o.proto3, _.typeName = "google.protobuf.StringValue", _.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), _.fieldWrapper = {
        wrapField: e => new _({
          value: e
        }),
        unwrapField: e => e.value
      };
      class k extends s.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(r.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = o.proto3.json.readScalar(r.ScalarType.BYTES, e);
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
          return o.proto3.util.equals(k, e, a);
        }
      }
      a.BytesValue = k, k.runtime = o.proto3, k.typeName = "google.protobuf.BytesValue", k.fields = o.proto3.util.newFieldList(() => [{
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
    5629(e, a) {
      a.varint32read = a.varint32write = a.uInt64ToString = a.int64ToString = a.int64FromString = a.varint64write = a.varint64read = void 0, a.varint64read = function () {
        let e = 0,
          a = 0;
        for (let n = 0; n < 28; n += 7) {
          let s = this.buf[this.pos++];
          if (e |= (127 & s) << n, !(128 & s)) return this.assertBounds(), [e, a];
        }
        let n = this.buf[this.pos++];
        if (e |= (15 & n) << 28, a = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, a];
        for (let n = 3; n <= 31; n += 7) {
          let s = this.buf[this.pos++];
          if (a |= (127 & s) << n, !(128 & s)) return this.assertBounds(), [e, a];
        }
        throw new Error("invalid varint");
      }, a.varint64write = function (e, a, n) {
        for (let s = 0; s < 28; s += 7) {
          const o = e >>> s,
            r = !(o >>> 7 == 0 && 0 == a),
            t = 255 & (r ? 128 | o : o);
          if (n.push(t), !r) return;
        }
        const s = e >>> 28 & 15 | (7 & a) << 4,
          o = !!(a >> 3);
        if (n.push(255 & (o ? 128 | s : s)), o) {
          for (let e = 3; e < 31; e += 7) {
            const s = a >>> e,
              o = !(s >>> 7 == 0),
              r = 255 & (o ? 128 | s : s);
            if (n.push(r), !o) return;
          }
          n.push(a >>> 31 & 1);
        }
      };
      const n = 4294967296;
      function s(e, a) {
        if ({
          lo: e,
          hi: a
        } = function (e, a) {
          return {
            lo: e >>> 0,
            hi: a >>> 0
          };
        }(e, a), a <= 2097151) return String(n * a + e);
        const s = 16777215 & (e >>> 24 | a << 8),
          o = a >> 16 & 65535;
        let r = (16777215 & e) + 6777216 * s + 6710656 * o,
          i = s + 8147497 * o,
          m = 2 * o;
        const l = 1e7;
        return r >= l && (i += Math.floor(r / l), r %= l), i >= l && (m += Math.floor(i / l), i %= l), m.toString() + t(i) + t(r);
      }
      function o(e, a) {
        return {
          lo: 0 | e,
          hi: 0 | a
        };
      }
      function r(e, a) {
        return a = ~a, e ? e = 1 + ~e : a += 1, o(e, a);
      }
      a.int64FromString = function (e) {
        const a = "-" === e[0];
        a && (e = e.slice(1));
        const s = 1e6;
        let t = 0,
          i = 0;
        function m(a, o) {
          const r = Number(e.slice(a, o));
          i *= s, t = t * s + r, t >= n && (i += t / n | 0, t %= n);
        }
        return m(-24, -18), m(-18, -12), m(-12, -6), m(-6), a ? r(t, i) : o(t, i);
      }, a.int64ToString = function (e, a) {
        let n = o(e, a);
        const t = 2147483648 & n.hi;
        t && (n = r(n.lo, n.hi));
        const i = s(n.lo, n.hi);
        return t ? "-" + i : i;
      }, a.uInt64ToString = s;
      const t = e => {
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
    9507(e, a, n) {
      var s = this && this.__createBinding || (Object.create ? function (e, a, n, s) {
          void 0 === s && (s = n);
          var o = Object.getOwnPropertyDescriptor(a, n);
          o && !("get" in o ? !a.__esModule : o.writable || o.configurable) || (o = {
            enumerable: !0,
            get: function () {
              return a[n];
            }
          }), Object.defineProperty(e, s, o);
        } : function (e, a, n, s) {
          void 0 === s && (s = n), e[s] = a[n];
        }),
        o = this && this.__exportStar || function (e, a) {
          for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(a, n) || s(a, e, n);
        };
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.toPlainMessage = a.createRegistryFromDescriptors = a.createMutableRegistry = a.createRegistry = a.createDescriptorSet = a.BinaryReader = a.BinaryWriter = a.WireType = a.MethodIdempotency = a.MethodKind = a.clearExtension = a.hasExtension = a.setExtension = a.getExtension = a.ScalarType = a.LongType = a.isMessage = a.Message = a.codegenInfo = a.protoDelimited = a.protoBase64 = a.protoInt64 = a.protoDouble = a.proto2 = a.proto3 = void 0;
      var r = n(4100);
      Object.defineProperty(a, "proto3", {
        enumerable: !0,
        get: function () {
          return r.proto3;
        }
      });
      var t = n(1099);
      Object.defineProperty(a, "proto2", {
        enumerable: !0,
        get: function () {
          return t.proto2;
        }
      });
      var i = n(1067);
      Object.defineProperty(a, "protoDouble", {
        enumerable: !0,
        get: function () {
          return i.protoDouble;
        }
      });
      var m = n(7727);
      Object.defineProperty(a, "protoInt64", {
        enumerable: !0,
        get: function () {
          return m.protoInt64;
        }
      });
      var l = n(6625);
      Object.defineProperty(a, "protoBase64", {
        enumerable: !0,
        get: function () {
          return l.protoBase64;
        }
      });
      var d = n(5867);
      Object.defineProperty(a, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return d.protoDelimited;
        }
      });
      var c = n(6667);
      Object.defineProperty(a, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return c.codegenInfo;
        }
      });
      var T = n(9228);
      Object.defineProperty(a, "Message", {
        enumerable: !0,
        get: function () {
          return T.Message;
        }
      });
      var p = n(3457);
      Object.defineProperty(a, "isMessage", {
        enumerable: !0,
        get: function () {
          return p.isMessage;
        }
      });
      var _ = n(4411);
      Object.defineProperty(a, "LongType", {
        enumerable: !0,
        get: function () {
          return _.LongType;
        }
      }), Object.defineProperty(a, "ScalarType", {
        enumerable: !0,
        get: function () {
          return _.ScalarType;
        }
      });
      var k = n(2212);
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
      var u = n(1773);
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
      var g = n(4526);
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
      var E = n(2920);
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
      var y = n(9452);
      Object.defineProperty(a, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return y.createRegistryFromDescriptors;
        }
      });
      var S = n(4825);
      Object.defineProperty(a, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return S.toPlainMessage;
        }
      }), o(n(115), a), o(n(756), a), o(n(7262), a), o(n(8939), a), o(n(7492), a), o(n(5723), a), o(n(7559), a), o(n(827), a), o(n(4779), a), o(n(6847), a), o(n(948), a), o(n(2996), a);
    },
    3457(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.isMessage = void 0;
      const s = n(9228);
      a.isMessage = function (e, a) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(s.Message.prototype).every(a => a in e && "function" == typeof e[a])) return !1;
        const n = e.getType();
        return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === a || n.typeName == a.typeName);
      };
    },
    9228(e, a) {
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
            s = n.makeReadOptions(a);
          return n.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
        }
        fromJson(e, a) {
          const n = this.getType(),
            s = n.runtime.json,
            o = s.makeReadOptions(a);
          return s.readMessage(n, e, o, this), this;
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
            s = n.writerFactory();
          return a.writeMessage(this, s, n), s.finish();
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
    3401(e, a) {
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
    4052(e, a, n) {
      a.makeBinaryFormat = void 0;
      const s = n(4526),
        o = n(3721),
        r = n(4498),
        t = n(3401),
        i = n(554),
        m = n(4411),
        l = n(3457),
        d = Symbol("@bufbuild/protobuf/unknown-fields"),
        c = {
          readUnknownFields: !0,
          readerFactory: e => new s.BinaryReader(e)
        },
        T = {
          writeUnknownFields: !0,
          writerFactory: () => new s.BinaryWriter()
        };
      function p(e) {
        return e ? Object.assign(Object.assign({}, c), e) : c;
      }
      function _(e) {
        return e ? Object.assign(Object.assign({}, T), e) : T;
      }
      function k(e, a, n, o, t) {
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
              if (o == s.WireType.LengthDelimited && c != m.ScalarType.STRING && c != m.ScalarType.BYTES) {
                let e = a.uint32() + a.pos;
                for (; a.pos < e;) n.push(T(a, c));
              } else n.push(T(a, c));
            } else e[d] = T(a, c);
            break;
          case "message":
            const p = n.T;
            i ? e[d].push(u(a, new p(), t, n)) : (0, l.isMessage)(e[d]) ? u(a, e[d], t, n) : (e[d] = u(a, new p(), t, n), !p.fieldWrapper || n.oneof || n.repeated || (e[d] = p.fieldWrapper.unwrapField(e[d])));
            break;
          case "map":
            let [_, k] = function (e, a, n) {
              const s = a.uint32(),
                o = a.pos + s;
              let t, i;
              for (; a.pos < o;) {
                const [s] = a.tag();
                switch (s) {
                  case 1:
                    t = E(a, e.K);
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
              void 0 === t && (t = (0, r.scalarZeroValue)(e.K, m.LongType.BIGINT));
              "string" != typeof t && "number" != typeof t && (t = t.toString());
              if (void 0 === i) switch (e.V.kind) {
                case "scalar":
                  i = (0, r.scalarZeroValue)(e.V.T, m.LongType.BIGINT);
                  break;
                case "enum":
                  i = e.V.T.values[0].no;
                  break;
                case "message":
                  i = new e.V.T();
              }
              return [t, i];
            }(n, a, t);
            e[d][_] = k;
        }
      }
      function u(e, a, n, s) {
        const o = a.getType().runtime.bin,
          r = null == s ? void 0 : s.delimited;
        return o.readMessage(a, e, r ? s.no : e.uint32(), n, r), a;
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
      function v(e, a, n, o) {
        (0, t.assert)(void 0 !== a);
        const r = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let i = "enum" == e.kind ? m.ScalarType.INT32 : e.T;
            if (r) {
              if ((0, t.assert)(Array.isArray(a)), e.packed) !function (e, a, n, o) {
                if (!o.length) return;
                e.tag(n, s.WireType.LengthDelimited).fork();
                let [, r] = I(a);
                for (let a = 0; a < o.length; a++) e[r](o[a]);
                e.join();
              }(n, i, e.no, a);else for (const s of a) R(n, i, e.no, s);
            } else R(n, i, e.no, a);
            break;
          case "message":
            if (r) {
              (0, t.assert)(Array.isArray(a));
              for (const s of a) S(n, o, e, s);
            } else S(n, o, e, a);
            break;
          case "map":
            (0, t.assert)("object" == typeof a && null != a);
            for (const [s, r] of Object.entries(a)) y(n, o, e, s, r);
        }
      }
      function y(e, a, n, o, r) {
        e.tag(n.no, s.WireType.LengthDelimited), e.fork();
        let i = o;
        switch (n.K) {
          case m.ScalarType.INT32:
          case m.ScalarType.FIXED32:
          case m.ScalarType.UINT32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.SINT32:
            i = Number.parseInt(o);
            break;
          case m.ScalarType.BOOL:
            (0, t.assert)("true" == o || "false" == o), i = "true" == o;
        }
        switch (R(e, n.K, 1, i), n.V.kind) {
          case "scalar":
            R(e, n.V.T, 2, r);
            break;
          case "enum":
            R(e, m.ScalarType.INT32, 2, r);
            break;
          case "message":
            (0, t.assert)(void 0 !== r), e.tag(2, s.WireType.LengthDelimited).bytes(r.toBinary(a));
        }
        e.join();
      }
      function S(e, a, n, r) {
        const t = (0, o.wrapField)(n.T, r);
        n.delimited ? e.tag(n.no, s.WireType.StartGroup).raw(t.toBinary(a)).tag(n.no, s.WireType.EndGroup) : e.tag(n.no, s.WireType.LengthDelimited).bytes(t.toBinary(a));
      }
      function R(e, a, n, s) {
        (0, t.assert)(void 0 !== s);
        let [o, r] = I(a);
        e.tag(n, o)[r](s);
      }
      function I(e) {
        let a = s.WireType.Varint;
        switch (e) {
          case m.ScalarType.BYTES:
          case m.ScalarType.STRING:
            a = s.WireType.LengthDelimited;
            break;
          case m.ScalarType.DOUBLE:
          case m.ScalarType.FIXED64:
          case m.ScalarType.SFIXED64:
            a = s.WireType.Bit64;
            break;
          case m.ScalarType.FIXED32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.FLOAT:
            a = s.WireType.Bit32;
        }
        return [a, m.ScalarType[e].toLowerCase()];
      }
      a.makeBinaryFormat = function () {
        return {
          makeReadOptions: p,
          makeWriteOptions: _,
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
          onUnknownField(e, a, n, s) {
            const o = e;
            Array.isArray(o[d]) || (o[d] = []), o[d].push({
              no: a,
              wireType: n,
              data: s
            });
          },
          readMessage(e, a, n, o, r) {
            const t = e.getType(),
              i = r ? a.len : a.pos + n;
            let m, l;
            for (; a.pos < i && ([m, l] = a.tag(), !0 !== r || l != s.WireType.EndGroup);) {
              const n = t.fields.find(m);
              if (n) k(e, a, n, l, o);else {
                const n = a.skip(l, m);
                o.readUnknownFields && this.onUnknownField(e, m, l, n);
              }
            }
            if (r && (l != s.WireType.EndGroup || m !== n)) throw new Error("invalid end group tag");
          },
          readField: k,
          writeMessage(e, a, n) {
            const s = e.getType();
            for (const o of s.fields.byNumber()) {
              if (!(0, i.isFieldSet)(o, e)) {
                if (o.req) throw new Error(`cannot encode field ${s.typeName}.${o.name} to binary: required field not set`);
                continue;
              }
              v(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], a, n);
            }
            return n.writeUnknownFields && this.writeUnknownFields(e, a), a;
          },
          writeField(e, a, n, s) {
            void 0 !== a && v(e, a, n, s);
          }
        };
      };
    },
    3586(e, a, n) {
      a.makeEnum = a.makeEnumType = a.setEnumType = a.getEnumType = void 0;
      const s = n(3401),
        o = Symbol("@bufbuild/protobuf/enum-type"),
        r = new WeakMap();
      function t(e, a, n, s) {
        r.set(e, {
          typeName: a,
          values: n,
          opt: s
        }), void 0 !== e[o] && delete e[o];
      }
      function i(e, a, n) {
        const s = Object.create(null),
          o = Object.create(null),
          r = [];
        for (const e of a) {
          const a = m(e);
          r.push(a), s[e.name] = a, o[e.no] = a;
        }
        return {
          typeName: e,
          values: r,
          findName: e => s[e],
          findNumber: e => o[e]
        };
      }
      function m(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      a.getEnumType = function (e) {
        const a = function (e) {
          const a = e[o];
          if (a) return a;
          const n = r.get(e);
          if (!n) return;
          const s = i(n.typeName, n.values.map(a => ({
            no: a.no,
            name: a.name,
            localName: e[a.no]
          })), n.opt);
          return e[o] = s, r.delete(e), s;
        }(e);
        return (0, s.assert)(a, "missing enum type on enum object"), a;
      }, a.setEnumType = t, a.makeEnumType = i, a.makeEnum = function (e, a, n) {
        const s = {};
        for (const e of a) {
          const a = m(e);
          s[a.localName] = a.no, s[a.no] = a.localName;
        }
        return t(s, e, a, n), s;
      };
    }