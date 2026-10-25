2996(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.BytesValue = a.StringValue = a.BoolValue = a.UInt32Value = a.Int32Value = a.UInt64Value = a.Int64Value = a.FloatValue = a.DoubleValue = void 0;
      const t = n(9228),
        s = n(4100),
        o = n(4411),
        r = n(7727);
      class i extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.DOUBLE, e);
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
      class m extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.FLOAT, e);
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
      class d extends t.Message {
        constructor(e) {
          super(), this.value = r.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.INT64, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.Int64Value from JSON"';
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
      a.Int64Value = d, d.runtime = s.proto3, d.typeName = "google.protobuf.Int64Value", d.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), d.fieldWrapper = {
        wrapField: e => new d({
          value: e
        }),
        unwrapField: e => e.value
      };
      class l extends t.Message {
        constructor(e) {
          super(), this.value = r.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.UINT64, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.UInt64Value from JSON"';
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
      a.UInt64Value = l, l.runtime = s.proto3, l.typeName = "google.protobuf.UInt64Value", l.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), l.fieldWrapper = {
        wrapField: e => new l({
          value: e
        }),
        unwrapField: e => e.value
      };
      class p extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.INT32, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.Int32Value from JSON"';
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
      a.Int32Value = p, p.runtime = s.proto3, p.typeName = "google.protobuf.Int32Value", p.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), p.fieldWrapper = {
        wrapField: e => new p({
          value: e
        }),
        unwrapField: e => e.value
      };
      class c extends t.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.UINT32, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.UInt32Value from JSON"';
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
      a.UInt32Value = c, c.runtime = s.proto3, c.typeName = "google.protobuf.UInt32Value", c.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), c.fieldWrapper = {
        wrapField: e => new c({
          value: e
        }),
        unwrapField: e => e.value
      };
      class u extends t.Message {
        constructor(e) {
          super(), this.value = !1, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.BOOL, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (a += `: ${e.message}`), new Error(a);
          }
          return this;
        }
        static fromBinary(e, a) {
          return new u().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new u().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new u().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(u, e, a);
        }
      }
      a.BoolValue = u, u.runtime = s.proto3, u.typeName = "google.protobuf.BoolValue", u.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), u.fieldWrapper = {
        wrapField: e => new u({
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
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.STRING, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.StringValue from JSON"';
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
      a.StringValue = T, T.runtime = s.proto3, T.typeName = "google.protobuf.StringValue", T.fields = s.proto3.util.newFieldList(() => [{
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
        fromJson(e, a) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.BYTES, e);
          } catch (e) {
            let a = 'cannot decode message google.protobuf.BytesValue from JSON"';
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
      a.BytesValue = _, _.runtime = s.proto3, _.typeName = "google.protobuf.BytesValue", _.fields = s.proto3.util.newFieldList(() => [{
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
    5629(e, a) {
      "use strict";

      a.varint32read = a.varint32write = a.uInt64ToString = a.int64ToString = a.int64FromString = a.varint64write = a.varint64read = void 0, a.varint64read = function () {
        let e = 0,
          a = 0;
        for (let n = 0; n < 28; n += 7) {
          let t = this.buf[this.pos++];
          if (e |= (127 & t) << n, !(128 & t)) return this.assertBounds(), [e, a];
        }
        let n = this.buf[this.pos++];
        if (e |= (15 & n) << 28, a = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, a];
        for (let n = 3; n <= 31; n += 7) {
          let t = this.buf[this.pos++];
          if (a |= (127 & t) << n, !(128 & t)) return this.assertBounds(), [e, a];
        }
        throw new Error("invalid varint");
      }, a.varint64write = function (e, a, n) {
        for (let t = 0; t < 28; t += 7) {
          const s = e >>> t,
            o = !(s >>> 7 == 0 && 0 == a),
            r = 255 & (o ? 128 | s : s);
          if (n.push(r), !o) return;
        }
        const t = e >>> 28 & 15 | (7 & a) << 4,
          s = !!(a >> 3);
        if (n.push(255 & (s ? 128 | t : t)), s) {
          for (let e = 3; e < 31; e += 7) {
            const t = a >>> e,
              s = !(t >>> 7 == 0),
              o = 255 & (s ? 128 | t : t);
            if (n.push(o), !s) return;
          }
          n.push(a >>> 31 & 1);
        }
      };
      const n = 4294967296;
      function t(e, a) {
        if ({
          lo: e,
          hi: a
        } = function (e, a) {
          return {
            lo: e >>> 0,
            hi: a >>> 0
          };
        }(e, a), a <= 2097151) return String(n * a + e);
        const t = 16777215 & (e >>> 24 | a << 8),
          s = a >> 16 & 65535;
        let o = (16777215 & e) + 6777216 * t + 6710656 * s,
          i = t + 8147497 * s,
          m = 2 * s;
        const d = 1e7;
        return o >= d && (i += Math.floor(o / d), o %= d), i >= d && (m += Math.floor(i / d), i %= d), m.toString() + r(i) + r(o);
      }
      function s(e, a) {
        return {
          lo: 0 | e,
          hi: 0 | a
        };
      }
      function o(e, a) {
        return a = ~a, e ? e = 1 + ~e : a += 1, s(e, a);
      }
      a.int64FromString = function (e) {
        const a = "-" === e[0];
        a && (e = e.slice(1));
        const t = 1e6;
        let r = 0,
          i = 0;
        function m(a, s) {
          const o = Number(e.slice(a, s));
          i *= t, r = r * t + o, r >= n && (i += r / n | 0, r %= n);
        }
        return m(-24, -18), m(-18, -12), m(-12, -6), m(-6), a ? o(r, i) : s(r, i);
      }, a.int64ToString = function (e, a) {
        let n = s(e, a);
        const r = 2147483648 & n.hi;
        r && (n = o(n.lo, n.hi));
        const i = t(n.lo, n.hi);
        return r ? "-" + i : i;
      }, a.uInt64ToString = t;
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
    9507(e, a, n) {
      "use strict";

      var t = this && this.__createBinding || (Object.create ? function (e, a, n, t) {
          void 0 === t && (t = n);
          var s = Object.getOwnPropertyDescriptor(a, n);
          s && !("get" in s ? !a.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return a[n];
            }
          }), Object.defineProperty(e, t, s);
        } : function (e, a, n, t) {
          void 0 === t && (t = n), e[t] = a[n];
        }),
        s = this && this.__exportStar || function (e, a) {
          for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(a, n) || t(a, e, n);
        };
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.toPlainMessage = a.createRegistryFromDescriptors = a.createMutableRegistry = a.createRegistry = a.createDescriptorSet = a.BinaryReader = a.BinaryWriter = a.WireType = a.MethodIdempotency = a.MethodKind = a.clearExtension = a.hasExtension = a.setExtension = a.getExtension = a.ScalarType = a.LongType = a.isMessage = a.Message = a.codegenInfo = a.protoDelimited = a.protoBase64 = a.protoInt64 = a.protoDouble = a.proto2 = a.proto3 = void 0;
      var o = n(4100);
      Object.defineProperty(a, "proto3", {
        enumerable: !0,
        get: function () {
          return o.proto3;
        }
      });
      var r = n(1099);
      Object.defineProperty(a, "proto2", {
        enumerable: !0,
        get: function () {
          return r.proto2;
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
      var d = n(6625);
      Object.defineProperty(a, "protoBase64", {
        enumerable: !0,
        get: function () {
          return d.protoBase64;
        }
      });
      var l = n(5867);
      Object.defineProperty(a, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return l.protoDelimited;
        }
      });
      var p = n(6667);
      Object.defineProperty(a, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return p.codegenInfo;
        }
      });
      var c = n(9228);
      Object.defineProperty(a, "Message", {
        enumerable: !0,
        get: function () {
          return c.Message;
        }
      });
      var u = n(3457);
      Object.defineProperty(a, "isMessage", {
        enumerable: !0,
        get: function () {
          return u.isMessage;
        }
      });
      var T = n(4411);
      Object.defineProperty(a, "LongType", {
        enumerable: !0,
        get: function () {
          return T.LongType;
        }
      }), Object.defineProperty(a, "ScalarType", {
        enumerable: !0,
        get: function () {
          return T.ScalarType;
        }
      });
      var _ = n(2212);
      Object.defineProperty(a, "getExtension", {
        enumerable: !0,
        get: function () {
          return _.getExtension;
        }
      }), Object.defineProperty(a, "setExtension", {
        enumerable: !0,
        get: function () {
          return _.setExtension;
        }
      }), Object.defineProperty(a, "hasExtension", {
        enumerable: !0,
        get: function () {
          return _.hasExtension;
        }
      }), Object.defineProperty(a, "clearExtension", {
        enumerable: !0,
        get: function () {
          return _.clearExtension;
        }
      });
      var g = n(1773);
      Object.defineProperty(a, "MethodKind", {
        enumerable: !0,
        get: function () {
          return g.MethodKind;
        }
      }), Object.defineProperty(a, "MethodIdempotency", {
        enumerable: !0,
        get: function () {
          return g.MethodIdempotency;
        }
      });
      var k = n(4526);
      Object.defineProperty(a, "WireType", {
        enumerable: !0,
        get: function () {
          return k.WireType;
        }
      }), Object.defineProperty(a, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return k.BinaryWriter;
        }
      }), Object.defineProperty(a, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return k.BinaryReader;
        }
      });
      var h = n(2920);
      Object.defineProperty(a, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return h.createDescriptorSet;
        }
      });
      var f = n(355);
      Object.defineProperty(a, "createRegistry", {
        enumerable: !0,
        get: function () {
          return f.createRegistry;
        }
      }), Object.defineProperty(a, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return f.createMutableRegistry;
        }
      });
      var v = n(9452);
      Object.defineProperty(a, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return v.createRegistryFromDescriptors;
        }
      });
      var E = n(4825);
      Object.defineProperty(a, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return E.toPlainMessage;
        }
      }), s(n(115), a), s(n(756), a), s(n(7262), a), s(n(8939), a), s(n(7492), a), s(n(5723), a), s(n(7559), a), s(n(827), a), s(n(4779), a), s(n(6847), a), s(n(948), a), s(n(2996), a);
    },
    3457(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.isMessage = void 0;
      const t = n(9228);
      a.isMessage = function (e, a) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(t.Message.prototype).every(a => a in e && "function" == typeof e[a])) return !1;
        const n = e.getType();
        return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === a || n.typeName == a.typeName);
      };
    },
    9228(e, a) {
      "use strict";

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
            t = n.makeReadOptions(a);
          return n.readMessage(this, t.readerFactory(e), e.byteLength, t), this;
        }
        fromJson(e, a) {
          const n = this.getType(),
            t = n.runtime.json,
            s = t.makeReadOptions(a);
          return t.readMessage(n, e, s, this), this;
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
            t = n.writerFactory();
          return a.writeMessage(this, t, n), t.finish();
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
      "use strict";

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
      "use strict";

      a.makeBinaryFormat = void 0;
      const t = n(4526),
        s = n(3721),
        o = n(4498),
        r = n(3401),
        i = n(554),
        m = n(4411),
        d = n(3457),
        l = Symbol("@bufbuild/protobuf/unknown-fields"),
        p = {
          readUnknownFields: !0,
          readerFactory: e => new t.BinaryReader(e)
        },
        c = {
          writeUnknownFields: !0,
          writerFactory: () => new t.BinaryWriter()
        };
      function u(e) {
        return e ? Object.assign(Object.assign({}, p), e) : p;
      }
      function T(e) {
        return e ? Object.assign(Object.assign({}, c), e) : c;
      }
      function _(e, a, n, s, r) {
        let {
          repeated: i,
          localName: l
        } = n;
        switch (n.oneof && ((e = e[n.oneof.localName]).case != l && delete e.value, e.case = l, l = "value"), n.kind) {
          case "scalar":
          case "enum":
            const p = "enum" == n.kind ? m.ScalarType.INT32 : n.T;
            let c = h;
            if ("scalar" == n.kind && n.L > 0 && (c = k), i) {
              let n = e[l];
              if (s == t.WireType.LengthDelimited && p != m.ScalarType.STRING && p != m.ScalarType.BYTES) {
                let e = a.uint32() + a.pos;
                for (; a.pos < e;) n.push(c(a, p));
              } else n.push(c(a, p));
            } else e[l] = c(a, p);
            break;
          case "message":
            const u = n.T;
            i ? e[l].push(g(a, new u(), r, n)) : (0, d.isMessage)(e[l]) ? g(a, e[l], r, n) : (e[l] = g(a, new u(), r, n), !u.fieldWrapper || n.oneof || n.repeated || (e[l] = u.fieldWrapper.unwrapField(e[l])));
            break;
          case "map":
            let [T, _] = function (e, a, n) {
              const t = a.uint32(),
                s = a.pos + t;
              let r, i;
              for (; a.pos < s;) {
                const [t] = a.tag();
                switch (t) {
                  case 1:
                    r = h(a, e.K);
                    break;
                  case 2:
                    switch (e.V.kind) {
                      case "scalar":
                        i = h(a, e.V.T);
                        break;
                      case "enum":
                        i = a.int32();
                        break;
                      case "message":
                        i = g(a, new e.V.T(), n, void 0);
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
            }(n, a, r);
            e[l][T] = _;
        }
      }
      function g(e, a, n, t) {
        const s = a.getType().runtime.bin,
          o = null == t ? void 0 : t.delimited;
        return s.readMessage(a, e, o ? t.no : e.uint32(), n, o), a;
      }
      function k(e, a) {
        const n = h(e, a);
        return "bigint" == typeof n ? n.toString() : n;
      }
      function h(e, a) {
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
      function f(e, a, n, s) {
        (0, r.assert)(void 0 !== a);
        const o = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let i = "enum" == e.kind ? m.ScalarType.INT32 : e.T;
            if (o) {
              if ((0, r.assert)(Array.isArray(a)), e.packed) !function (e, a, n, s) {
                if (!s.length) return;
                e.tag(n, t.WireType.LengthDelimited).fork();
                let [, o] = S(a);
                for (let a = 0; a < s.length; a++) e[o](s[a]);
                e.join();
              }(n, i, e.no, a);else for (const t of a) y(n, i, e.no, t);
            } else y(n, i, e.no, a);
            break;
          case "message":
            if (o) {
              (0, r.assert)(Array.isArray(a));
              for (const t of a) E(n, s, e, t);
            } else E(n, s, e, a);
            break;
          case "map":
            (0, r.assert)("object" == typeof a && null != a);
            for (const [t, o] of Object.entries(a)) v(n, s, e, t, o);
        }
      }
      function v(e, a, n, s, o) {
        e.tag(n.no, t.WireType.LengthDelimited), e.fork();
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
            y(e, n.V.T, 2, o);
            break;
          case "enum":
            y(e, m.ScalarType.INT32, 2, o);
            break;
          case "message":
            (0, r.assert)(void 0 !== o), e.tag(2, t.WireType.LengthDelimited).bytes(o.toBinary(a));
        }
        e.join();
      }
      function E(e, a, n, o) {
        const r = (0, s.wrapField)(n.T, o);
        n.delimited ? e.tag(n.no, t.WireType.StartGroup).raw(r.toBinary(a)).tag(n.no, t.WireType.EndGroup) : e.tag(n.no, t.WireType.LengthDelimited).bytes(r.toBinary(a));
      }
      function y(e, a, n, t) {
        (0, r.assert)(void 0 !== t);
        let [s, o] = S(a);
        e.tag(n, s)[o](t);
      }
      function S(e) {
        let a = t.WireType.Varint;
        switch (e) {
          case m.ScalarType.BYTES:
          case m.ScalarType.STRING:
            a = t.WireType.LengthDelimited;
            break;
          case m.ScalarType.DOUBLE:
          case m.ScalarType.FIXED64:
          case m.ScalarType.SFIXED64:
            a = t.WireType.Bit64;
            break;
          case m.ScalarType.FIXED32:
          case m.ScalarType.SFIXED32:
          case m.ScalarType.FLOAT:
            a = t.WireType.Bit32;
        }
        return [a, m.ScalarType[e].toLowerCase()];
      }
      a.makeBinaryFormat = function () {
        return {
          makeReadOptions: u,
          makeWriteOptions: T,
          listUnknownFields(e) {
            var a;
            return null !== (a = e[l]) && void 0 !== a ? a : [];
          },
          discardUnknownFields(e) {
            delete e[l];
          },
          writeUnknownFields(e, a) {
            const n = e[l];
            if (n) for (const e of n) a.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, a, n, t) {
            const s = e;
            Array.isArray(s[l]) || (s[l] = []), s[l].push({
              no: a,
              wireType: n,
              data: t
            });
          },
          readMessage(e, a, n, s, o) {
            const r = e.getType(),
              i = o ? a.len : a.pos + n;
            let m, d;
            for (; a.pos < i && ([m, d] = a.tag(), !0 !== o || d != t.WireType.EndGroup);) {
              const n = r.fields.find(m);
              if (n) _(e, a, n, d, s);else {
                const n = a.skip(d, m);
                s.readUnknownFields && this.onUnknownField(e, m, d, n);
              }
            }
            if (o && (d != t.WireType.EndGroup || m !== n)) throw new Error("invalid end group tag");
          },
          readField: _,
          writeMessage(e, a, n) {
            const t = e.getType();
            for (const s of t.fields.byNumber()) {
              if (!(0, i.isFieldSet)(s, e)) {
                if (s.req) throw new Error(`cannot encode field ${t.typeName}.${s.name} to binary: required field not set`);
                continue;
              }
              f(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], a, n);
            }
            return n.writeUnknownFields && this.writeUnknownFields(e, a), a;
          },
          writeField(e, a, n, t) {
            void 0 !== a && f(e, a, n, t);
          }
        };
      };
    },
    3586(e, a, n) {
      "use strict";

      a.makeEnum = a.makeEnumType = a.setEnumType = a.getEnumType = void 0;
      const t = n(3401),
        s = Symbol("@bufbuild/protobuf/enum-type"),
        o = new WeakMap();
      function r(e, a, n, t) {
        o.set(e, {
          typeName: a,
          values: n,
          opt: t
        }), void 0 !== e[s] && delete e[s];
      }
      function i(e, a, n) {
        const t = Object.create(null),
          s = Object.create(null),
          o = [];
        for (const e of a) {
          const a = m(e);
          o.push(a), t[e.name] = a, s[e.no] = a;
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
      a.getEnumType = function (e) {
        const a = function (e) {
          const a = e[s];
          if (a) return a;
          const n = o.get(e);
          if (!n) return;
          const t = i(n.typeName, n.values.map(a => ({
            no: a.no,
            name: a.name,
            localName: e[a.no]
          })), n.opt);
          return e[s] = t, o.delete(e), t;
        }(e);
        return (0, t.assert)(a, "missing enum type on enum object"), a;
      }, a.setEnumType = r, a.makeEnumType = i, a.makeEnum = function (e, a, n) {
        const t = {};
        for (const e of a) {
          const a = m(e);
          t[a.localName] = a.no, t[a.no] = a.localName;
        }
        return r(t, e, a, n), t;
      };
    }