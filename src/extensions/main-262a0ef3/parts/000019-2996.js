2996(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.BytesValue = n.StringValue = n.BoolValue = n.UInt32Value = n.Int32Value = n.UInt64Value = n.Int64Value = n.FloatValue = n.DoubleValue = void 0;
      const s = a(9228),
        o = a(4100),
        t = a(4411),
        r = a(7727);
      class i extends s.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(t.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.DOUBLE, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new i().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new i().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new i().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(i, e, n);
        }
      }
      n.DoubleValue = i, i.runtime = o.proto3, i.typeName = "google.protobuf.DoubleValue", i.fields = o.proto3.util.newFieldList(() => [{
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
          return o.proto3.json.writeScalar(t.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.FLOAT, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.FloatValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new m().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new m().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new m().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(m, e, n);
        }
      }
      n.FloatValue = m, m.runtime = o.proto3, m.typeName = "google.protobuf.FloatValue", m.fields = o.proto3.util.newFieldList(() => [{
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
          super(), this.value = r.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(t.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.INT64, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.Int64Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new l().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new l().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new l().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(l, e, n);
        }
      }
      n.Int64Value = l, l.runtime = o.proto3, l.typeName = "google.protobuf.Int64Value", l.fields = o.proto3.util.newFieldList(() => [{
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
          super(), this.value = r.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(t.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.UINT64, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.UInt64Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new d().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new d().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new d().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(d, e, n);
        }
      }
      n.UInt64Value = d, d.runtime = o.proto3, d.typeName = "google.protobuf.UInt64Value", d.fields = o.proto3.util.newFieldList(() => [{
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
          return o.proto3.json.writeScalar(t.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.INT32, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.Int32Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new c().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new c().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new c().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(c, e, n);
        }
      }
      n.Int32Value = c, c.runtime = o.proto3, c.typeName = "google.protobuf.Int32Value", c.fields = o.proto3.util.newFieldList(() => [{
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
          return o.proto3.json.writeScalar(t.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.UINT32, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.UInt32Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new T().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new T().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new T().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(T, e, n);
        }
      }
      n.UInt32Value = T, T.runtime = o.proto3, T.typeName = "google.protobuf.UInt32Value", T.fields = o.proto3.util.newFieldList(() => [{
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
          return o.proto3.json.writeScalar(t.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.BOOL, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new p().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new p().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new p().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(p, e, n);
        }
      }
      n.BoolValue = p, p.runtime = o.proto3, p.typeName = "google.protobuf.BoolValue", p.fields = o.proto3.util.newFieldList(() => [{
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
      class u extends s.Message {
        constructor(e) {
          super(), this.value = "", o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(t.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.STRING, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new u().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new u().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new u().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(u, e, n);
        }
      }
      n.StringValue = u, u.runtime = o.proto3, u.typeName = "google.protobuf.StringValue", u.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), u.fieldWrapper = {
        wrapField: e => new u({
          value: e
        }),
        unwrapField: e => e.value
      };
      class _ extends s.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(t.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = o.proto3.json.readScalar(t.ScalarType.BYTES, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new _().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new _().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new _().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(_, e, n);
        }
      }
      n.BytesValue = _, _.runtime = o.proto3, _.typeName = "google.protobuf.BytesValue", _.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), _.fieldWrapper = {
        wrapField: e => new _({
          value: e
        }),
        unwrapField: e => e.value
      };
    },
    5629(e, n) {
      n.varint32read = n.varint32write = n.uInt64ToString = n.int64ToString = n.int64FromString = n.varint64write = n.varint64read = void 0, n.varint64read = function () {
        let e = 0,
          n = 0;
        for (let a = 0; a < 28; a += 7) {
          let s = this.buf[this.pos++];
          if (e |= (127 & s) << a, !(128 & s)) return this.assertBounds(), [e, n];
        }
        let a = this.buf[this.pos++];
        if (e |= (15 & a) << 28, n = (112 & a) >> 4, !(128 & a)) return this.assertBounds(), [e, n];
        for (let a = 3; a <= 31; a += 7) {
          let s = this.buf[this.pos++];
          if (n |= (127 & s) << a, !(128 & s)) return this.assertBounds(), [e, n];
        }
        throw new Error("invalid varint");
      }, n.varint64write = function (e, n, a) {
        for (let s = 0; s < 28; s += 7) {
          const o = e >>> s,
            t = !(o >>> 7 == 0 && 0 == n),
            r = 255 & (t ? 128 | o : o);
          if (a.push(r), !t) return;
        }
        const s = e >>> 28 & 15 | (7 & n) << 4,
          o = !!(n >> 3);
        if (a.push(255 & (o ? 128 | s : s)), o) {
          for (let e = 3; e < 31; e += 7) {
            const s = n >>> e,
              o = !(s >>> 7 == 0),
              t = 255 & (o ? 128 | s : s);
            if (a.push(t), !o) return;
          }
          a.push(n >>> 31 & 1);
        }
      };
      const a = 4294967296;
      function s(e, n) {
        if ({
          lo: e,
          hi: n
        } = function (e, n) {
          return {
            lo: e >>> 0,
            hi: n >>> 0
          };
        }(e, n), n <= 2097151) return String(a * n + e);
        const s = 16777215 & (e >>> 24 | n << 8),
          o = n >> 16 & 65535;
        let t = (16777215 & e) + 6777216 * s + 6710656 * o,
          i = s + 8147497 * o,
          m = 2 * o;
        const l = 1e7;
        return t >= l && (i += Math.floor(t / l), t %= l), i >= l && (m += Math.floor(i / l), i %= l), m.toString() + r(i) + r(t);
      }
      function o(e, n) {
        return {
          lo: 0 | e,
          hi: 0 | n
        };
      }
      function t(e, n) {
        return n = ~n, e ? e = 1 + ~e : n += 1, o(e, n);
      }
      n.int64FromString = function (e) {
        const n = "-" === e[0];
        n && (e = e.slice(1));
        const s = 1e6;
        let r = 0,
          i = 0;
        function m(n, o) {
          const t = Number(e.slice(n, o));
          i *= s, r = r * s + t, r >= a && (i += r / a | 0, r %= a);
        }
        return m(-24, -18), m(-18, -12), m(-12, -6), m(-6), n ? t(r, i) : o(r, i);
      }, n.int64ToString = function (e, n) {
        let a = o(e, n);
        const r = 2147483648 & a.hi;
        r && (a = t(a.lo, a.hi));
        const i = s(a.lo, a.hi);
        return r ? "-" + i : i;
      }, n.uInt64ToString = s;
      const r = e => {
        const n = String(e);
        return "0000000".slice(n.length) + n;
      };
      n.varint32write = function (e, n) {
        if (e >= 0) {
          for (; e > 127;) n.push(127 & e | 128), e >>>= 7;
          n.push(e);
        } else {
          for (let a = 0; a < 9; a++) n.push(127 & e | 128), e >>= 7;
          n.push(1);
        }
      }, n.varint32read = function () {
        let e = this.buf[this.pos++],
          n = 127 & e;
        if (!(128 & e)) return this.assertBounds(), n;
        if (e = this.buf[this.pos++], n |= (127 & e) << 7, !(128 & e)) return this.assertBounds(), n;
        if (e = this.buf[this.pos++], n |= (127 & e) << 14, !(128 & e)) return this.assertBounds(), n;
        if (e = this.buf[this.pos++], n |= (127 & e) << 21, !(128 & e)) return this.assertBounds(), n;
        e = this.buf[this.pos++], n |= (15 & e) << 28;
        for (let n = 5; 128 & e && n < 10; n++) e = this.buf[this.pos++];
        if (128 & e) throw new Error("invalid varint");
        return this.assertBounds(), n >>> 0;
      };
    },
    9507(e, n, a) {
      var s = this && this.__createBinding || (Object.create ? function (e, n, a, s) {
          void 0 === s && (s = a);
          var o = Object.getOwnPropertyDescriptor(n, a);
          o && !("get" in o ? !n.__esModule : o.writable || o.configurable) || (o = {
            enumerable: !0,
            get: function () {
              return n[a];
            }
          }), Object.defineProperty(e, s, o);
        } : function (e, n, a, s) {
          void 0 === s && (s = a), e[s] = n[a];
        }),
        o = this && this.__exportStar || function (e, n) {
          for (var a in e) "default" === a || Object.prototype.hasOwnProperty.call(n, a) || s(n, e, a);
        };
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.toPlainMessage = n.createRegistryFromDescriptors = n.createMutableRegistry = n.createRegistry = n.createDescriptorSet = n.BinaryReader = n.BinaryWriter = n.WireType = n.MethodIdempotency = n.MethodKind = n.clearExtension = n.hasExtension = n.setExtension = n.getExtension = n.ScalarType = n.LongType = n.isMessage = n.Message = n.codegenInfo = n.protoDelimited = n.protoBase64 = n.protoInt64 = n.protoDouble = n.proto2 = n.proto3 = void 0;
      var t = a(4100);
      Object.defineProperty(n, "proto3", {
        enumerable: !0,
        get: function () {
          return t.proto3;
        }
      });
      var r = a(1099);
      Object.defineProperty(n, "proto2", {
        enumerable: !0,
        get: function () {
          return r.proto2;
        }
      });
      var i = a(1067);
      Object.defineProperty(n, "protoDouble", {
        enumerable: !0,
        get: function () {
          return i.protoDouble;
        }
      });
      var m = a(7727);
      Object.defineProperty(n, "protoInt64", {
        enumerable: !0,
        get: function () {
          return m.protoInt64;
        }
      });
      var l = a(6625);
      Object.defineProperty(n, "protoBase64", {
        enumerable: !0,
        get: function () {
          return l.protoBase64;
        }
      });
      var d = a(5867);
      Object.defineProperty(n, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return d.protoDelimited;
        }
      });
      var c = a(6667);
      Object.defineProperty(n, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return c.codegenInfo;
        }
      });
      var T = a(9228);
      Object.defineProperty(n, "Message", {
        enumerable: !0,
        get: function () {
          return T.Message;
        }
      });
      var p = a(3457);
      Object.defineProperty(n, "isMessage", {
        enumerable: !0,
        get: function () {
          return p.isMessage;
        }
      });
      var u = a(4411);
      Object.defineProperty(n, "LongType", {
        enumerable: !0,
        get: function () {
          return u.LongType;
        }
      }), Object.defineProperty(n, "ScalarType", {
        enumerable: !0,
        get: function () {
          return u.ScalarType;
        }
      });
      var _ = a(2212);
      Object.defineProperty(n, "getExtension", {
        enumerable: !0,
        get: function () {
          return _.getExtension;
        }
      }), Object.defineProperty(n, "setExtension", {
        enumerable: !0,
        get: function () {
          return _.setExtension;
        }
      }), Object.defineProperty(n, "hasExtension", {
        enumerable: !0,
        get: function () {
          return _.hasExtension;
        }
      }), Object.defineProperty(n, "clearExtension", {
        enumerable: !0,
        get: function () {
          return _.clearExtension;
        }
      });
      var k = a(1773);
      Object.defineProperty(n, "MethodKind", {
        enumerable: !0,
        get: function () {
          return k.MethodKind;
        }
      }), Object.defineProperty(n, "MethodIdempotency", {
        enumerable: !0,
        get: function () {
          return k.MethodIdempotency;
        }
      });
      var g = a(4526);
      Object.defineProperty(n, "WireType", {
        enumerable: !0,
        get: function () {
          return g.WireType;
        }
      }), Object.defineProperty(n, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return g.BinaryWriter;
        }
      }), Object.defineProperty(n, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return g.BinaryReader;
        }
      });
      var f = a(2920);
      Object.defineProperty(n, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return f.createDescriptorSet;
        }
      });
      var E = a(355);
      Object.defineProperty(n, "createRegistry", {
        enumerable: !0,
        get: function () {
          return E.createRegistry;
        }
      }), Object.defineProperty(n, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return E.createMutableRegistry;
        }
      });
      var v = a(9452);
      Object.defineProperty(n, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return v.createRegistryFromDescriptors;
        }
      });
      var h = a(4825);
      Object.defineProperty(n, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return h.toPlainMessage;
        }
      }), o(a(115), n), o(a(756), n), o(a(7262), n), o(a(8939), n), o(a(7492), n), o(a(5723), n), o(a(7559), n), o(a(827), n), o(a(4779), n), o(a(6847), n), o(a(948), n), o(a(2996), n);
    },
    3457(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.isMessage = void 0;
      const s = a(9228);
      n.isMessage = function (e, n) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(s.Message.prototype).every(n => n in e && "function" == typeof e[n])) return !1;
        const a = e.getType();
        return null !== a && "function" == typeof a && "typeName" in a && "string" == typeof a.typeName && (void 0 === n || a.typeName == n.typeName);
      };
    },
    9228(e, n) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Message = void 0;
      n.Message = class {
        equals(e) {
          return this.getType().runtime.util.equals(this.getType(), this, e);
        }
        clone() {
          return this.getType().runtime.util.clone(this);
        }
        fromBinary(e, n) {
          const a = this.getType().runtime.bin,
            s = a.makeReadOptions(n);
          return a.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
        }
        fromJson(e, n) {
          const a = this.getType(),
            s = a.runtime.json,
            o = s.makeReadOptions(n);
          return s.readMessage(a, e, o, this), this;
        }
        fromJsonString(e, n) {
          let a;
          try {
            a = JSON.parse(e);
          } catch (e) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
          }
          return this.fromJson(a, n);
        }
        toBinary(e) {
          const n = this.getType().runtime.bin,
            a = n.makeWriteOptions(e),
            s = a.writerFactory();
          return n.writeMessage(this, s, a), s.finish();
        }
        toJson(e) {
          const n = this.getType().runtime.json,
            a = n.makeWriteOptions(e);
          return n.writeMessage(this, a);
        }
        toJsonString(e) {
          var n;
          const a = this.toJson(e);
          return JSON.stringify(a, null, null !== (n = null == e ? void 0 : e.prettySpaces) && void 0 !== n ? n : 0);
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
    3401(e, n) {
      n.assertFloat32 = n.assertUInt32 = n.assertInt32 = n.assert = void 0, n.assert = function (e, n) {
        if (!e) throw new Error(n);
      };
      n.assertInt32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
        if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
      }, n.assertUInt32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
        if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
      }, n.assertFloat32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
        if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
      };
    },
    4052(e, n, a) {
      n.makeBinaryFormat = void 0;
      const s = a(4526),
        o = a(3721),
        t = a(4498),
        r = a(3401),
        i = a(554),
        m = a(4411),
        l = a(3457),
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
      function u(e) {
        return e ? Object.assign(Object.assign({}, T), e) : T;
      }
      function _(e, n, a, o, r) {
        let {
          repeated: i,
          localName: d
        } = a;
        switch (a.oneof && ((e = e[a.oneof.localName]).case != d && delete e.value, e.case = d, d = "value"), a.kind) {
          case "scalar":
          case "enum":
            const c = "enum" == a.kind ? m.ScalarType.INT32 : a.T;
            let T = f;
            if ("scalar" == a.kind && a.L > 0 && (T = g), i) {
              let a = e[d];
              if (o == s.WireType.LengthDelimited && c != m.ScalarType.STRING && c != m.ScalarType.BYTES) {
                let e = n.uint32() + n.pos;
                for (; n.pos < e;) a.push(T(n, c));
              } else a.push(T(n, c));
            } else e[d] = T(n, c);
            break;
          case "message":
            const p = a.T;
            i ? e[d].push(k(n, new p(), r, a)) : (0, l.isMessage)(e[d]) ? k(n, e[d], r, a) : (e[d] = k(n, new p(), r, a), !p.fieldWrapper || a.oneof || a.repeated || (e[d] = p.fieldWrapper.unwrapField(e[d])));
            break;
          case "map":
            let [u, _] = function (e, n, a) {
              const s = n.uint32(),
                o = n.pos + s;
              let r, i;
              for (; n.pos < o;) {
                const [s] = n.tag();
                switch (s) {
                  case 1:
                    r = f(n, e.K);
                    break;
                  case 2:
                    switch (e.V.kind) {
                      case "scalar":
                        i = f(n, e.V.T);
                        break;
                      case "enum":
                        i = n.int32();
                        break;
                      case "message":
                        i = k(n, new e.V.T(), a, void 0);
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
            }(a, n, r);
            e[d][u] = _;
        }
      }
      function k(e, n, a, s) {
        const o = n.getType().runtime.bin,
          t = null == s ? void 0 : s.delimited;
        return o.readMessage(n, e, t ? s.no : e.uint32(), a, t), n;
      }
      function g(e, n) {
        const a = f(e, n);
        return "bigint" == typeof a ? a.toString() : a;
      }
      function f(e, n) {
        switch (n) {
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
      function E(e, n, a, o) {
        (0, r.assert)(void 0 !== n);
        const t = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let i = "enum" == e.kind ? m.ScalarType.INT32 : e.T;
            if (t) {
              if ((0, r.assert)(Array.isArray(n)), e.packed) !function (e, n, a, o) {
                if (!o.length) return;
                e.tag(a, s.WireType.LengthDelimited).fork();
                let [, t] = N(n);
                for (let n = 0; n < o.length; n++) e[t](o[n]);
                e.join();
              }(a, i, e.no, n);else for (const s of n) y(a, i, e.no, s);
            } else y(a, i, e.no, n);
            break;
          case "message":
            if (t) {
              (0, r.assert)(Array.isArray(n));
              for (const s of n) h(a, o, e, s);
            } else h(a, o, e, n);
            break;
          case "map":
            (0, r.assert)("object" == typeof n && null != n);
            for (const [s, t] of Object.entries(n)) v(a, o, e, s, t);
        }
      }
      function v(e, n, a, o, t) {
        e.tag(a.no, s.WireType.LengthDelimited), e.fork();
        let i = o;
        switch (a.K) {
          case m.ScalarType.INT32:
          case m.ScalarType.FIXED32:
          case m.ScalarType.UINT32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.SINT32:
            i = Number.parseInt(o);
            break;
          case m.ScalarType.BOOL:
            (0, r.assert)("true" == o || "false" == o), i = "true" == o;
        }
        switch (y(e, a.K, 1, i), a.V.kind) {
          case "scalar":
            y(e, a.V.T, 2, t);
            break;
          case "enum":
            y(e, m.ScalarType.INT32, 2, t);
            break;
          case "message":
            (0, r.assert)(void 0 !== t), e.tag(2, s.WireType.LengthDelimited).bytes(t.toBinary(n));
        }
        e.join();
      }
      function h(e, n, a, t) {
        const r = (0, o.wrapField)(a.T, t);
        a.delimited ? e.tag(a.no, s.WireType.StartGroup).raw(r.toBinary(n)).tag(a.no, s.WireType.EndGroup) : e.tag(a.no, s.WireType.LengthDelimited).bytes(r.toBinary(n));
      }
      function y(e, n, a, s) {
        (0, r.assert)(void 0 !== s);
        let [o, t] = N(n);
        e.tag(a, o)[t](s);
      }
      function N(e) {
        let n = s.WireType.Varint;
        switch (e) {
          case m.ScalarType.BYTES:
          case m.ScalarType.STRING:
            n = s.WireType.LengthDelimited;
            break;
          case m.ScalarType.DOUBLE:
          case m.ScalarType.FIXED64:
          case m.ScalarType.SFIXED64:
            n = s.WireType.Bit64;
            break;
          case m.ScalarType.FIXED32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.FLOAT:
            n = s.WireType.Bit32;
        }
        return [n, m.ScalarType[e].toLowerCase()];
      }
      n.makeBinaryFormat = function () {
        return {
          makeReadOptions: p,
          makeWriteOptions: u,
          listUnknownFields(e) {
            var n;
            return null !== (n = e[d]) && void 0 !== n ? n : [];
          },
          discardUnknownFields(e) {
            delete e[d];
          },
          writeUnknownFields(e, n) {
            const a = e[d];
            if (a) for (const e of a) n.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, n, a, s) {
            const o = e;
            Array.isArray(o[d]) || (o[d] = []), o[d].push({
              no: n,
              wireType: a,
              data: s
            });
          },
          readMessage(e, n, a, o, t) {
            const r = e.getType(),
              i = t ? n.len : n.pos + a;
            let m, l;
            for (; n.pos < i && ([m, l] = n.tag(), !0 !== t || l != s.WireType.EndGroup);) {
              const a = r.fields.find(m);
              if (a) _(e, n, a, l, o);else {
                const a = n.skip(l, m);
                o.readUnknownFields && this.onUnknownField(e, m, l, a);
              }
            }
            if (t && (l != s.WireType.EndGroup || m !== a)) throw new Error("invalid end group tag");
          },
          readField: _,
          writeMessage(e, n, a) {
            const s = e.getType();
            for (const o of s.fields.byNumber()) {
              if (!(0, i.isFieldSet)(o, e)) {
                if (o.req) throw new Error(`cannot encode field ${s.typeName}.${o.name} to binary: required field not set`);
                continue;
              }
              E(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], n, a);
            }
            return a.writeUnknownFields && this.writeUnknownFields(e, n), n;
          },
          writeField(e, n, a, s) {
            void 0 !== n && E(e, n, a, s);
          }
        };
      };
    },
    3586(e, n, a) {
      n.makeEnum = n.makeEnumType = n.setEnumType = n.getEnumType = void 0;
      const s = a(3401),
        o = Symbol("@bufbuild/protobuf/enum-type"),
        t = new WeakMap();
      function r(e, n, a, s) {
        t.set(e, {
          typeName: n,
          values: a,
          opt: s
        }), void 0 !== e[o] && delete e[o];
      }
      function i(e, n, a) {
        const s = Object.create(null),
          o = Object.create(null),
          t = [];
        for (const e of n) {
          const n = m(e);
          t.push(n), s[e.name] = n, o[e.no] = n;
        }
        return {
          typeName: e,
          values: t,
          findName: e => s[e],
          findNumber: e => o[e]
        };
      }
      function m(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      n.getEnumType = function (e) {
        const n = function (e) {
          const n = e[o];
          if (n) return n;
          const a = t.get(e);
          if (!a) return;
          const s = i(a.typeName, a.values.map(n => ({
            no: n.no,
            name: n.name,
            localName: e[n.no]
          })), a.opt);
          return e[o] = s, t.delete(e), s;
        }(e);
        return (0, s.assert)(n, "missing enum type on enum object"), n;
      }, n.setEnumType = r, n.makeEnumType = i, n.makeEnum = function (e, n, a) {
        const s = {};
        for (const e of n) {
          const n = m(e);
          s[n.localName] = n.no, s[n.no] = n.localName;
        }
        return r(s, e, n, a), s;
      };
    }