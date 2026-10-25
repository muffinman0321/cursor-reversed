2996(e, n, a) {
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.BytesValue = n.StringValue = n.BoolValue = n.UInt32Value = n.Int32Value = n.UInt64Value = n.Int64Value = n.FloatValue = n.DoubleValue = void 0;
      const t = a(9228),
        s = a(4100),
        o = a(4411),
        r = a(7727);
      class i extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.DOUBLE, e);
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
          return s.proto3.util.equals(i, e, n);
        }
      }
      n.DoubleValue = i, i.runtime = s.proto3, i.typeName = "google.protobuf.DoubleValue", i.fields = s.proto3.util.newFieldList(() => [{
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
      class m extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.FLOAT, e);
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
          return s.proto3.util.equals(m, e, n);
        }
      }
      n.FloatValue = m, m.runtime = s.proto3, m.typeName = "google.protobuf.FloatValue", m.fields = s.proto3.util.newFieldList(() => [{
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
      class l extends t.Message {
        constructor(e) {
          super(), this.value = r.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.INT64, e);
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
          return s.proto3.util.equals(l, e, n);
        }
      }
      n.Int64Value = l, l.runtime = s.proto3, l.typeName = "google.protobuf.Int64Value", l.fields = s.proto3.util.newFieldList(() => [{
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
      class c extends t.Message {
        constructor(e) {
          super(), this.value = r.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.UINT64, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.UInt64Value from JSON"';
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
          return s.proto3.util.equals(c, e, n);
        }
      }
      n.UInt64Value = c, c.runtime = s.proto3, c.typeName = "google.protobuf.UInt64Value", c.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), c.fieldWrapper = {
        wrapField: e => new c({
          value: e
        }),
        unwrapField: e => e.value
      };
      class d extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.INT32, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.Int32Value from JSON"';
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
          return s.proto3.util.equals(d, e, n);
        }
      }
      n.Int32Value = d, d.runtime = s.proto3, d.typeName = "google.protobuf.Int32Value", d.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), d.fieldWrapper = {
        wrapField: e => new d({
          value: e
        }),
        unwrapField: e => e.value
      };
      class u extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.UINT32, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.UInt32Value from JSON"';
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
          return s.proto3.util.equals(u, e, n);
        }
      }
      n.UInt32Value = u, u.runtime = s.proto3, u.typeName = "google.protobuf.UInt32Value", u.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), u.fieldWrapper = {
        wrapField: e => new u({
          value: e
        }),
        unwrapField: e => e.value
      };
      class p extends t.Message {
        constructor(e) {
          super(), this.value = !1, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.BOOL, e);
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
          return s.proto3.util.equals(p, e, n);
        }
      }
      n.BoolValue = p, p.runtime = s.proto3, p.typeName = "google.protobuf.BoolValue", p.fields = s.proto3.util.newFieldList(() => [{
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
      class T extends t.Message {
        constructor(e) {
          super(), this.value = "", s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.STRING, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.StringValue from JSON"';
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
          return s.proto3.util.equals(T, e, n);
        }
      }
      n.StringValue = T, T.runtime = s.proto3, T.typeName = "google.protobuf.StringValue", T.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), T.fieldWrapper = {
        wrapField: e => new T({
          value: e
        }),
        unwrapField: e => e.value
      };
      class _ extends t.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.BYTES, e);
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
          return s.proto3.util.equals(_, e, n);
        }
      }
      n.BytesValue = _, _.runtime = s.proto3, _.typeName = "google.protobuf.BytesValue", _.fields = s.proto3.util.newFieldList(() => [{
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
      "use strict";

      n.varint32read = n.varint32write = n.uInt64ToString = n.int64ToString = n.int64FromString = n.varint64write = n.varint64read = void 0, n.varint64read = function () {
        let e = 0,
          n = 0;
        for (let a = 0; a < 28; a += 7) {
          let t = this.buf[this.pos++];
          if (e |= (127 & t) << a, !(128 & t)) return this.assertBounds(), [e, n];
        }
        let a = this.buf[this.pos++];
        if (e |= (15 & a) << 28, n = (112 & a) >> 4, !(128 & a)) return this.assertBounds(), [e, n];
        for (let a = 3; a <= 31; a += 7) {
          let t = this.buf[this.pos++];
          if (n |= (127 & t) << a, !(128 & t)) return this.assertBounds(), [e, n];
        }
        throw new Error("invalid varint");
      }, n.varint64write = function (e, n, a) {
        for (let t = 0; t < 28; t += 7) {
          const s = e >>> t,
            o = !(s >>> 7 == 0 && 0 == n),
            r = 255 & (o ? 128 | s : s);
          if (a.push(r), !o) return;
        }
        const t = e >>> 28 & 15 | (7 & n) << 4,
          s = !!(n >> 3);
        if (a.push(255 & (s ? 128 | t : t)), s) {
          for (let e = 3; e < 31; e += 7) {
            const t = n >>> e,
              s = !(t >>> 7 == 0),
              o = 255 & (s ? 128 | t : t);
            if (a.push(o), !s) return;
          }
          a.push(n >>> 31 & 1);
        }
      };
      const a = 4294967296;
      function t(e, n) {
        if ({
          lo: e,
          hi: n
        } = function (e, n) {
          return {
            lo: e >>> 0,
            hi: n >>> 0
          };
        }(e, n), n <= 2097151) return String(a * n + e);
        const t = 16777215 & (e >>> 24 | n << 8),
          s = n >> 16 & 65535;
        let o = (16777215 & e) + 6777216 * t + 6710656 * s,
          i = t + 8147497 * s,
          m = 2 * s;
        const l = 1e7;
        return o >= l && (i += Math.floor(o / l), o %= l), i >= l && (m += Math.floor(i / l), i %= l), m.toString() + r(i) + r(o);
      }
      function s(e, n) {
        return {
          lo: 0 | e,
          hi: 0 | n
        };
      }
      function o(e, n) {
        return n = ~n, e ? e = 1 + ~e : n += 1, s(e, n);
      }
      n.int64FromString = function (e) {
        const n = "-" === e[0];
        n && (e = e.slice(1));
        const t = 1e6;
        let r = 0,
          i = 0;
        function m(n, s) {
          const o = Number(e.slice(n, s));
          i *= t, r = r * t + o, r >= a && (i += r / a | 0, r %= a);
        }
        return m(-24, -18), m(-18, -12), m(-12, -6), m(-6), n ? o(r, i) : s(r, i);
      }, n.int64ToString = function (e, n) {
        let a = s(e, n);
        const r = 2147483648 & a.hi;
        r && (a = o(a.lo, a.hi));
        const i = t(a.lo, a.hi);
        return r ? "-" + i : i;
      }, n.uInt64ToString = t;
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
      "use strict";

      var t = this && this.__createBinding || (Object.create ? function (e, n, a, t) {
          void 0 === t && (t = a);
          var s = Object.getOwnPropertyDescriptor(n, a);
          s && !("get" in s ? !n.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return n[a];
            }
          }), Object.defineProperty(e, t, s);
        } : function (e, n, a, t) {
          void 0 === t && (t = a), e[t] = n[a];
        }),
        s = this && this.__exportStar || function (e, n) {
          for (var a in e) "default" === a || Object.prototype.hasOwnProperty.call(n, a) || t(n, e, a);
        };
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.toPlainMessage = n.createRegistryFromDescriptors = n.createMutableRegistry = n.createRegistry = n.createDescriptorSet = n.BinaryReader = n.BinaryWriter = n.WireType = n.MethodIdempotency = n.MethodKind = n.clearExtension = n.hasExtension = n.setExtension = n.getExtension = n.ScalarType = n.LongType = n.isMessage = n.Message = n.codegenInfo = n.protoDelimited = n.protoBase64 = n.protoInt64 = n.protoDouble = n.proto2 = n.proto3 = void 0;
      var o = a(4100);
      Object.defineProperty(n, "proto3", {
        enumerable: !0,
        get: function () {
          return o.proto3;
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
      var c = a(5867);
      Object.defineProperty(n, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return c.protoDelimited;
        }
      });
      var d = a(6667);
      Object.defineProperty(n, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return d.codegenInfo;
        }
      });
      var u = a(9228);
      Object.defineProperty(n, "Message", {
        enumerable: !0,
        get: function () {
          return u.Message;
        }
      });
      var p = a(3457);
      Object.defineProperty(n, "isMessage", {
        enumerable: !0,
        get: function () {
          return p.isMessage;
        }
      });
      var T = a(4411);
      Object.defineProperty(n, "LongType", {
        enumerable: !0,
        get: function () {
          return T.LongType;
        }
      }), Object.defineProperty(n, "ScalarType", {
        enumerable: !0,
        get: function () {
          return T.ScalarType;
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
      var g = a(1773);
      Object.defineProperty(n, "MethodKind", {
        enumerable: !0,
        get: function () {
          return g.MethodKind;
        }
      }), Object.defineProperty(n, "MethodIdempotency", {
        enumerable: !0,
        get: function () {
          return g.MethodIdempotency;
        }
      });
      var k = a(4526);
      Object.defineProperty(n, "WireType", {
        enumerable: !0,
        get: function () {
          return k.WireType;
        }
      }), Object.defineProperty(n, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return k.BinaryWriter;
        }
      }), Object.defineProperty(n, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return k.BinaryReader;
        }
      });
      var f = a(2920);
      Object.defineProperty(n, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return f.createDescriptorSet;
        }
      });
      var h = a(355);
      Object.defineProperty(n, "createRegistry", {
        enumerable: !0,
        get: function () {
          return h.createRegistry;
        }
      }), Object.defineProperty(n, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return h.createMutableRegistry;
        }
      });
      var v = a(9452);
      Object.defineProperty(n, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return v.createRegistryFromDescriptors;
        }
      });
      var y = a(4825);
      Object.defineProperty(n, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return y.toPlainMessage;
        }
      }), s(a(115), n), s(a(756), n), s(a(7262), n), s(a(8939), n), s(a(7492), n), s(a(5723), n), s(a(7559), n), s(a(827), n), s(a(4779), n), s(a(6847), n), s(a(948), n), s(a(2996), n);
    },
    3457(e, n, a) {
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.isMessage = void 0;
      const t = a(9228);
      n.isMessage = function (e, n) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(t.Message.prototype).every(n => n in e && "function" == typeof e[n])) return !1;
        const a = e.getType();
        return null !== a && "function" == typeof a && "typeName" in a && "string" == typeof a.typeName && (void 0 === n || a.typeName == n.typeName);
      };
    },
    9228(e, n) {
      "use strict";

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
            t = a.makeReadOptions(n);
          return a.readMessage(this, t.readerFactory(e), e.byteLength, t), this;
        }
        fromJson(e, n) {
          const a = this.getType(),
            t = a.runtime.json,
            s = t.makeReadOptions(n);
          return t.readMessage(a, e, s, this), this;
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
            t = a.writerFactory();
          return n.writeMessage(this, t, a), t.finish();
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
      "use strict";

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
      "use strict";

      n.makeBinaryFormat = void 0;
      const t = a(4526),
        s = a(3721),
        o = a(4498),
        r = a(3401),
        i = a(554),
        m = a(4411),
        l = a(3457),
        c = Symbol("@bufbuild/protobuf/unknown-fields"),
        d = {
          readUnknownFields: !0,
          readerFactory: e => new t.BinaryReader(e)
        },
        u = {
          writeUnknownFields: !0,
          writerFactory: () => new t.BinaryWriter()
        };
      function p(e) {
        return e ? Object.assign(Object.assign({}, d), e) : d;
      }
      function T(e) {
        return e ? Object.assign(Object.assign({}, u), e) : u;
      }
      function _(e, n, a, s, r) {
        let {
          repeated: i,
          localName: c
        } = a;
        switch (a.oneof && ((e = e[a.oneof.localName]).case != c && delete e.value, e.case = c, c = "value"), a.kind) {
          case "scalar":
          case "enum":
            const d = "enum" == a.kind ? m.ScalarType.INT32 : a.T;
            let u = f;
            if ("scalar" == a.kind && a.L > 0 && (u = k), i) {
              let a = e[c];
              if (s == t.WireType.LengthDelimited && d != m.ScalarType.STRING && d != m.ScalarType.BYTES) {
                let e = n.uint32() + n.pos;
                for (; n.pos < e;) a.push(u(n, d));
              } else a.push(u(n, d));
            } else e[c] = u(n, d);
            break;
          case "message":
            const p = a.T;
            i ? e[c].push(g(n, new p(), r, a)) : (0, l.isMessage)(e[c]) ? g(n, e[c], r, a) : (e[c] = g(n, new p(), r, a), !p.fieldWrapper || a.oneof || a.repeated || (e[c] = p.fieldWrapper.unwrapField(e[c])));
            break;
          case "map":
            let [T, _] = function (e, n, a) {
              const t = n.uint32(),
                s = n.pos + t;
              let r, i;
              for (; n.pos < s;) {
                const [t] = n.tag();
                switch (t) {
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
                        i = g(n, new e.V.T(), a, void 0);
                    }
                }
              }
              void 0 === r && (r = (0, o.scalarZeroValue)(e.K, m.LongType.BIGINT));
              "string" != typeof r && "number" != typeof r && (r = r.toString());
              if (void 0 === i) switch (e.V.kind) {
                case "scalar":
                  i = (0, o.scalarZeroValue)(e.V.T, m.LongType.BIGINT);
                  break;
                case "enum":
                  i = e.V.T.values[0].no;
                  break;
                case "message":
                  i = new e.V.T();
              }
              return [r, i];
            }(a, n, r);
            e[c][T] = _;
        }
      }
      function g(e, n, a, t) {
        const s = n.getType().runtime.bin,
          o = null == t ? void 0 : t.delimited;
        return s.readMessage(n, e, o ? t.no : e.uint32(), a, o), n;
      }
      function k(e, n) {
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
      function h(e, n, a, s) {
        (0, r.assert)(void 0 !== n);
        const o = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let i = "enum" == e.kind ? m.ScalarType.INT32 : e.T;
            if (o) {
              if ((0, r.assert)(Array.isArray(n)), e.packed) !function (e, n, a, s) {
                if (!s.length) return;
                e.tag(a, t.WireType.LengthDelimited).fork();
                let [, o] = S(n);
                for (let n = 0; n < s.length; n++) e[o](s[n]);
                e.join();
              }(a, i, e.no, n);else for (const t of n) E(a, i, e.no, t);
            } else E(a, i, e.no, n);
            break;
          case "message":
            if (o) {
              (0, r.assert)(Array.isArray(n));
              for (const t of n) y(a, s, e, t);
            } else y(a, s, e, n);
            break;
          case "map":
            (0, r.assert)("object" == typeof n && null != n);
            for (const [t, o] of Object.entries(n)) v(a, s, e, t, o);
        }
      }
      function v(e, n, a, s, o) {
        e.tag(a.no, t.WireType.LengthDelimited), e.fork();
        let i = s;
        switch (a.K) {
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
        switch (E(e, a.K, 1, i), a.V.kind) {
          case "scalar":
            E(e, a.V.T, 2, o);
            break;
          case "enum":
            E(e, m.ScalarType.INT32, 2, o);
            break;
          case "message":
            (0, r.assert)(void 0 !== o), e.tag(2, t.WireType.LengthDelimited).bytes(o.toBinary(n));
        }
        e.join();
      }
      function y(e, n, a, o) {
        const r = (0, s.wrapField)(a.T, o);
        a.delimited ? e.tag(a.no, t.WireType.StartGroup).raw(r.toBinary(n)).tag(a.no, t.WireType.EndGroup) : e.tag(a.no, t.WireType.LengthDelimited).bytes(r.toBinary(n));
      }
      function E(e, n, a, t) {
        (0, r.assert)(void 0 !== t);
        let [s, o] = S(n);
        e.tag(a, s)[o](t);
      }
      function S(e) {
        let n = t.WireType.Varint;
        switch (e) {
          case m.ScalarType.BYTES:
          case m.ScalarType.STRING:
            n = t.WireType.LengthDelimited;
            break;
          case m.ScalarType.DOUBLE:
          case m.ScalarType.FIXED64:
          case m.ScalarType.SFIXED64:
            n = t.WireType.Bit64;
            break;
          case m.ScalarType.FIXED32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.FLOAT:
            n = t.WireType.Bit32;
        }
        return [n, m.ScalarType[e].toLowerCase()];
      }
      n.makeBinaryFormat = function () {
        return {
          makeReadOptions: p,
          makeWriteOptions: T,
          listUnknownFields(e) {
            var n;
            return null !== (n = e[c]) && void 0 !== n ? n : [];
          },
          discardUnknownFields(e) {
            delete e[c];
          },
          writeUnknownFields(e, n) {
            const a = e[c];
            if (a) for (const e of a) n.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, n, a, t) {
            const s = e;
            Array.isArray(s[c]) || (s[c] = []), s[c].push({
              no: n,
              wireType: a,
              data: t
            });
          },
          readMessage(e, n, a, s, o) {
            const r = e.getType(),
              i = o ? n.len : n.pos + a;
            let m, l;
            for (; n.pos < i && ([m, l] = n.tag(), !0 !== o || l != t.WireType.EndGroup);) {
              const a = r.fields.find(m);
              if (a) _(e, n, a, l, s);else {
                const a = n.skip(l, m);
                s.readUnknownFields && this.onUnknownField(e, m, l, a);
              }
            }
            if (o && (l != t.WireType.EndGroup || m !== a)) throw new Error("invalid end group tag");
          },
          readField: _,
          writeMessage(e, n, a) {
            const t = e.getType();
            for (const s of t.fields.byNumber()) {
              if (!(0, i.isFieldSet)(s, e)) {
                if (s.req) throw new Error(`cannot encode field ${t.typeName}.${s.name} to binary: required field not set`);
                continue;
              }
              h(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], n, a);
            }
            return a.writeUnknownFields && this.writeUnknownFields(e, n), n;
          },
          writeField(e, n, a, t) {
            void 0 !== n && h(e, n, a, t);
          }
        };
      };
    },
    3586(e, n, a) {
      "use strict";

      n.makeEnum = n.makeEnumType = n.setEnumType = n.getEnumType = void 0;
      const t = a(3401),
        s = Symbol("@bufbuild/protobuf/enum-type"),
        o = new WeakMap();
      function r(e, n, a, t) {
        o.set(e, {
          typeName: n,
          values: a,
          opt: t
        }), void 0 !== e[s] && delete e[s];
      }
      function i(e, n, a) {
        const t = Object.create(null),
          s = Object.create(null),
          o = [];
        for (const e of n) {
          const n = m(e);
          o.push(n), t[e.name] = n, s[e.no] = n;
        }
        return {
          typeName: e,
          values: o,
          findName: e => t[e],
          findNumber: e => s[e]
        };
      }
      function m(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      n.getEnumType = function (e) {
        const n = function (e) {
          const n = e[s];
          if (n) return n;
          const a = o.get(e);
          if (!a) return;
          const t = i(a.typeName, a.values.map(n => ({
            no: n.no,
            name: n.name,
            localName: e[n.no]
          })), a.opt);
          return e[s] = t, o.delete(e), t;
        }(e);
        return (0, t.assert)(n, "missing enum type on enum object"), n;
      }, n.setEnumType = r, n.makeEnumType = i, n.makeEnum = function (e, n, a) {
        const t = {};
        for (const e of n) {
          const n = m(e);
          t[n.localName] = n.no, t[n.no] = n.localName;
        }
        return r(t, e, n, a), t;
      };
    }