2996(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.BytesValue = r.StringValue = r.BoolValue = r.UInt32Value = r.Int32Value = r.UInt64Value = r.Int64Value = r.FloatValue = r.DoubleValue = void 0;
      const n = e(9228),
        s = e(4100),
        i = e(4411),
        o = e(7727);
      class a extends n.Message {
        constructor(t) {
          super(), this.value = 0, s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.DOUBLE, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new a().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new a().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new a().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(a, t, r);
        }
      }
      r.DoubleValue = a, a.runtime = s.proto3, a.typeName = "google.protobuf.DoubleValue", a.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 1
      }]), a.fieldWrapper = {
        wrapField: t => new a({
          value: t
        }),
        unwrapField: t => t.value
      };
      class u extends n.Message {
        constructor(t) {
          super(), this.value = 0, s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.FLOAT, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.FloatValue from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new u().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new u().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new u().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(u, t, r);
        }
      }
      r.FloatValue = u, u.runtime = s.proto3, u.typeName = "google.protobuf.FloatValue", u.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), u.fieldWrapper = {
        wrapField: t => new u({
          value: t
        }),
        unwrapField: t => t.value
      };
      class c extends n.Message {
        constructor(t) {
          super(), this.value = o.protoInt64.zero, s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.INT64, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.INT64, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.Int64Value from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new c().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new c().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new c().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(c, t, r);
        }
      }
      r.Int64Value = c, c.runtime = s.proto3, c.typeName = "google.protobuf.Int64Value", c.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), c.fieldWrapper = {
        wrapField: t => new c({
          value: t
        }),
        unwrapField: t => t.value
      };
      class l extends n.Message {
        constructor(t) {
          super(), this.value = o.protoInt64.zero, s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.UINT64, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.UINT64, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.UInt64Value from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new l().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new l().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new l().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(l, t, r);
        }
      }
      r.UInt64Value = l, l.runtime = s.proto3, l.typeName = "google.protobuf.UInt64Value", l.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), l.fieldWrapper = {
        wrapField: t => new l({
          value: t
        }),
        unwrapField: t => t.value
      };
      class m extends n.Message {
        constructor(t) {
          super(), this.value = 0, s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.INT32, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.INT32, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.Int32Value from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new m().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new m().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new m().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(m, t, r);
        }
      }
      r.Int32Value = m, m.runtime = s.proto3, m.typeName = "google.protobuf.Int32Value", m.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), m.fieldWrapper = {
        wrapField: t => new m({
          value: t
        }),
        unwrapField: t => t.value
      };
      class d extends n.Message {
        constructor(t) {
          super(), this.value = 0, s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.UINT32, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.UINT32, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.UInt32Value from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new d().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new d().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new d().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(d, t, r);
        }
      }
      r.UInt32Value = d, d.runtime = s.proto3, d.typeName = "google.protobuf.UInt32Value", d.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), d.fieldWrapper = {
        wrapField: t => new d({
          value: t
        }),
        unwrapField: t => t.value
      };
      class f extends n.Message {
        constructor(t) {
          super(), this.value = !1, s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.BOOL, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.BOOL, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new f().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new f().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new f().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(f, t, r);
        }
      }
      r.BoolValue = f, f.runtime = s.proto3, f.typeName = "google.protobuf.BoolValue", f.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), f.fieldWrapper = {
        wrapField: t => new f({
          value: t
        }),
        unwrapField: t => t.value
      };
      class p extends n.Message {
        constructor(t) {
          super(), this.value = "", s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.STRING, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.STRING, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new p().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new p().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new p().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(p, t, r);
        }
      }
      r.StringValue = p, p.runtime = s.proto3, p.typeName = "google.protobuf.StringValue", p.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), p.fieldWrapper = {
        wrapField: t => new p({
          value: t
        }),
        unwrapField: t => t.value
      };
      class h extends n.Message {
        constructor(t) {
          super(), this.value = new Uint8Array(0), s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          return s.proto3.json.writeScalar(i.ScalarType.BYTES, this.value, !0);
        }
        fromJson(t, r) {
          try {
            this.value = s.proto3.json.readScalar(i.ScalarType.BYTES, t);
          } catch (t) {
            let r = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw t instanceof Error && t.message.length > 0 && (r += `: ${t.message}`), new Error(r);
          }
          return this;
        }
        static fromBinary(t, r) {
          return new h().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new h().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new h().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(h, t, r);
        }
      }
      r.BytesValue = h, h.runtime = s.proto3, h.typeName = "google.protobuf.BytesValue", h.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), h.fieldWrapper = {
        wrapField: t => new h({
          value: t
        }),
        unwrapField: t => t.value
      };
    },
    5629(t, r) {
      "use strict";

      r.varint32read = r.varint32write = r.uInt64ToString = r.int64ToString = r.int64FromString = r.varint64write = r.varint64read = void 0, r.varint64read = function () {
        let t = 0,
          r = 0;
        for (let e = 0; e < 28; e += 7) {
          let n = this.buf[this.pos++];
          if (t |= (127 & n) << e, !(128 & n)) return this.assertBounds(), [t, r];
        }
        let e = this.buf[this.pos++];
        if (t |= (15 & e) << 28, r = (112 & e) >> 4, !(128 & e)) return this.assertBounds(), [t, r];
        for (let e = 3; e <= 31; e += 7) {
          let n = this.buf[this.pos++];
          if (r |= (127 & n) << e, !(128 & n)) return this.assertBounds(), [t, r];
        }
        throw new Error("invalid varint");
      }, r.varint64write = function (t, r, e) {
        for (let n = 0; n < 28; n += 7) {
          const s = t >>> n,
            i = !(s >>> 7 == 0 && 0 == r),
            o = 255 & (i ? 128 | s : s);
          if (e.push(o), !i) return;
        }
        const n = t >>> 28 & 15 | (7 & r) << 4,
          s = !!(r >> 3);
        if (e.push(255 & (s ? 128 | n : n)), s) {
          for (let t = 3; t < 31; t += 7) {
            const n = r >>> t,
              s = !(n >>> 7 == 0),
              i = 255 & (s ? 128 | n : n);
            if (e.push(i), !s) return;
          }
          e.push(r >>> 31 & 1);
        }
      };
      const e = 4294967296;
      function n(t, r) {
        if ({
          lo: t,
          hi: r
        } = function (t, r) {
          return {
            lo: t >>> 0,
            hi: r >>> 0
          };
        }(t, r), r <= 2097151) return String(e * r + t);
        const n = 16777215 & (t >>> 24 | r << 8),
          s = r >> 16 & 65535;
        let i = (16777215 & t) + 6777216 * n + 6710656 * s,
          a = n + 8147497 * s,
          u = 2 * s;
        const c = 1e7;
        return i >= c && (a += Math.floor(i / c), i %= c), a >= c && (u += Math.floor(a / c), a %= c), u.toString() + o(a) + o(i);
      }
      function s(t, r) {
        return {
          lo: 0 | t,
          hi: 0 | r
        };
      }
      function i(t, r) {
        return r = ~r, t ? t = 1 + ~t : r += 1, s(t, r);
      }
      r.int64FromString = function (t) {
        const r = "-" === t[0];
        r && (t = t.slice(1));
        const n = 1e6;
        let o = 0,
          a = 0;
        function u(r, s) {
          const i = Number(t.slice(r, s));
          a *= n, o = o * n + i, o >= e && (a += o / e | 0, o %= e);
        }
        return u(-24, -18), u(-18, -12), u(-12, -6), u(-6), r ? i(o, a) : s(o, a);
      }, r.int64ToString = function (t, r) {
        let e = s(t, r);
        const o = 2147483648 & e.hi;
        o && (e = i(e.lo, e.hi));
        const a = n(e.lo, e.hi);
        return o ? "-" + a : a;
      }, r.uInt64ToString = n;
      const o = t => {
        const r = String(t);
        return "0000000".slice(r.length) + r;
      };
      r.varint32write = function (t, r) {
        if (t >= 0) {
          for (; t > 127;) r.push(127 & t | 128), t >>>= 7;
          r.push(t);
        } else {
          for (let e = 0; e < 9; e++) r.push(127 & t | 128), t >>= 7;
          r.push(1);
        }
      }, r.varint32read = function () {
        let t = this.buf[this.pos++],
          r = 127 & t;
        if (!(128 & t)) return this.assertBounds(), r;
        if (t = this.buf[this.pos++], r |= (127 & t) << 7, !(128 & t)) return this.assertBounds(), r;
        if (t = this.buf[this.pos++], r |= (127 & t) << 14, !(128 & t)) return this.assertBounds(), r;
        if (t = this.buf[this.pos++], r |= (127 & t) << 21, !(128 & t)) return this.assertBounds(), r;
        t = this.buf[this.pos++], r |= (15 & t) << 28;
        for (let r = 5; 128 & t && r < 10; r++) t = this.buf[this.pos++];
        if (128 & t) throw new Error("invalid varint");
        return this.assertBounds(), r >>> 0;
      };
    },
    9507(t, r, e) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (t, r, e, n) {
          void 0 === n && (n = e);
          var s = Object.getOwnPropertyDescriptor(r, e);
          s && !("get" in s ? !r.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return r[e];
            }
          }), Object.defineProperty(t, n, s);
        } : function (t, r, e, n) {
          void 0 === n && (n = e), t[n] = r[e];
        }),
        s = this && this.__exportStar || function (t, r) {
          for (var e in t) "default" === e || Object.prototype.hasOwnProperty.call(r, e) || n(r, t, e);
        };
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.toPlainMessage = r.createRegistryFromDescriptors = r.createMutableRegistry = r.createRegistry = r.createDescriptorSet = r.BinaryReader = r.BinaryWriter = r.WireType = r.MethodIdempotency = r.MethodKind = r.clearExtension = r.hasExtension = r.setExtension = r.getExtension = r.ScalarType = r.LongType = r.isMessage = r.Message = r.codegenInfo = r.protoDelimited = r.protoBase64 = r.protoInt64 = r.protoDouble = r.proto2 = r.proto3 = void 0;
      var i = e(4100);
      Object.defineProperty(r, "proto3", {
        enumerable: !0,
        get: function () {
          return i.proto3;
        }
      });
      var o = e(1099);
      Object.defineProperty(r, "proto2", {
        enumerable: !0,
        get: function () {
          return o.proto2;
        }
      });
      var a = e(1067);
      Object.defineProperty(r, "protoDouble", {
        enumerable: !0,
        get: function () {
          return a.protoDouble;
        }
      });
      var u = e(7727);
      Object.defineProperty(r, "protoInt64", {
        enumerable: !0,
        get: function () {
          return u.protoInt64;
        }
      });
      var c = e(6625);
      Object.defineProperty(r, "protoBase64", {
        enumerable: !0,
        get: function () {
          return c.protoBase64;
        }
      });
      var l = e(5867);
      Object.defineProperty(r, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return l.protoDelimited;
        }
      });
      var m = e(6667);
      Object.defineProperty(r, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return m.codegenInfo;
        }
      });
      var d = e(9228);
      Object.defineProperty(r, "Message", {
        enumerable: !0,
        get: function () {
          return d.Message;
        }
      });
      var f = e(3457);
      Object.defineProperty(r, "isMessage", {
        enumerable: !0,
        get: function () {
          return f.isMessage;
        }
      });
      var p = e(4411);
      Object.defineProperty(r, "LongType", {
        enumerable: !0,
        get: function () {
          return p.LongType;
        }
      }), Object.defineProperty(r, "ScalarType", {
        enumerable: !0,
        get: function () {
          return p.ScalarType;
        }
      });
      var h = e(2212);
      Object.defineProperty(r, "getExtension", {
        enumerable: !0,
        get: function () {
          return h.getExtension;
        }
      }), Object.defineProperty(r, "setExtension", {
        enumerable: !0,
        get: function () {
          return h.setExtension;
        }
      }), Object.defineProperty(r, "hasExtension", {
        enumerable: !0,
        get: function () {
          return h.hasExtension;
        }
      }), Object.defineProperty(r, "clearExtension", {
        enumerable: !0,
        get: function () {
          return h.clearExtension;
        }
      });
      var g = e(1773);
      Object.defineProperty(r, "MethodKind", {
        enumerable: !0,
        get: function () {
          return g.MethodKind;
        }
      }), Object.defineProperty(r, "MethodIdempotency", {
        enumerable: !0,
        get: function () {
          return g.MethodIdempotency;
        }
      });
      var _ = e(4526);
      Object.defineProperty(r, "WireType", {
        enumerable: !0,
        get: function () {
          return _.WireType;
        }
      }), Object.defineProperty(r, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return _.BinaryWriter;
        }
      }), Object.defineProperty(r, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return _.BinaryReader;
        }
      });
      var y = e(2920);
      Object.defineProperty(r, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return y.createDescriptorSet;
        }
      });
      var w = e(355);
      Object.defineProperty(r, "createRegistry", {
        enumerable: !0,
        get: function () {
          return w.createRegistry;
        }
      }), Object.defineProperty(r, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return w.createMutableRegistry;
        }
      });
      var J = e(9452);
      Object.defineProperty(r, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return J.createRegistryFromDescriptors;
        }
      });
      var S = e(4825);
      Object.defineProperty(r, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return S.toPlainMessage;
        }
      }), s(e(115), r), s(e(756), r), s(e(7262), r), s(e(8939), r), s(e(7492), r), s(e(5723), r), s(e(7559), r), s(e(827), r), s(e(4779), r), s(e(6847), r), s(e(948), r), s(e(2996), r);
    },
    3457(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.isMessage = void 0;
      const n = e(9228);
      r.isMessage = function (t, r) {
        if (null === t || "object" != typeof t) return !1;
        if (!Object.getOwnPropertyNames(n.Message.prototype).every(r => r in t && "function" == typeof t[r])) return !1;
        const e = t.getType();
        return null !== e && "function" == typeof e && "typeName" in e && "string" == typeof e.typeName && (void 0 === r || e.typeName == r.typeName);
      };
    },
    9228(t, r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Message = void 0;
      r.Message = class {
        equals(t) {
          return this.getType().runtime.util.equals(this.getType(), this, t);
        }
        clone() {
          return this.getType().runtime.util.clone(this);
        }
        fromBinary(t, r) {
          const e = this.getType().runtime.bin,
            n = e.makeReadOptions(r);
          return e.readMessage(this, n.readerFactory(t), t.byteLength, n), this;
        }
        fromJson(t, r) {
          const e = this.getType(),
            n = e.runtime.json,
            s = n.makeReadOptions(r);
          return n.readMessage(e, t, s, this), this;
        }
        fromJsonString(t, r) {
          let e;
          try {
            e = JSON.parse(t);
          } catch (t) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${t instanceof Error ? t.message : String(t)}`);
          }
          return this.fromJson(e, r);
        }
        toBinary(t) {
          const r = this.getType().runtime.bin,
            e = r.makeWriteOptions(t),
            n = e.writerFactory();
          return r.writeMessage(this, n, e), n.finish();
        }
        toJson(t) {
          const r = this.getType().runtime.json,
            e = r.makeWriteOptions(t);
          return r.writeMessage(this, e);
        }
        toJsonString(t) {
          var r;
          const e = this.toJson(t);
          return JSON.stringify(e, null, null !== (r = null == t ? void 0 : t.prettySpaces) && void 0 !== r ? r : 0);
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
    3401(t, r) {
      "use strict";

      r.assertFloat32 = r.assertUInt32 = r.assertInt32 = r.assert = void 0, r.assert = function (t, r) {
        if (!t) throw new Error(r);
      };
      r.assertInt32 = function (t) {
        if ("number" != typeof t) throw new Error("invalid int 32: " + typeof t);
        if (!Number.isInteger(t) || t > 2147483647 || t < -2147483648) throw new Error("invalid int 32: " + t);
      }, r.assertUInt32 = function (t) {
        if ("number" != typeof t) throw new Error("invalid uint 32: " + typeof t);
        if (!Number.isInteger(t) || t > 4294967295 || t < 0) throw new Error("invalid uint 32: " + t);
      }, r.assertFloat32 = function (t) {
        if ("number" != typeof t) throw new Error("invalid float 32: " + typeof t);
        if (Number.isFinite(t) && (t > 34028234663852886e22 || t < -34028234663852886e22)) throw new Error("invalid float 32: " + t);
      };
    },
    4052(t, r, e) {
      "use strict";

      r.makeBinaryFormat = void 0;
      const n = e(4526),
        s = e(3721),
        i = e(4498),
        o = e(3401),
        a = e(554),
        u = e(4411),
        c = e(3457),
        l = Symbol("@bufbuild/protobuf/unknown-fields"),
        m = {
          readUnknownFields: !0,
          readerFactory: t => new n.BinaryReader(t)
        },
        d = {
          writeUnknownFields: !0,
          writerFactory: () => new n.BinaryWriter()
        };
      function f(t) {
        return t ? Object.assign(Object.assign({}, m), t) : m;
      }
      function p(t) {
        return t ? Object.assign(Object.assign({}, d), t) : d;
      }
      function h(t, r, e, s, o) {
        let {
          repeated: a,
          localName: l
        } = e;
        switch (e.oneof && ((t = t[e.oneof.localName]).case != l && delete t.value, t.case = l, l = "value"), e.kind) {
          case "scalar":
          case "enum":
            const m = "enum" == e.kind ? u.ScalarType.INT32 : e.T;
            let d = y;
            if ("scalar" == e.kind && e.L > 0 && (d = _), a) {
              let e = t[l];
              if (s == n.WireType.LengthDelimited && m != u.ScalarType.STRING && m != u.ScalarType.BYTES) {
                let t = r.uint32() + r.pos;
                for (; r.pos < t;) e.push(d(r, m));
              } else e.push(d(r, m));
            } else t[l] = d(r, m);
            break;
          case "message":
            const f = e.T;
            a ? t[l].push(g(r, new f(), o, e)) : (0, c.isMessage)(t[l]) ? g(r, t[l], o, e) : (t[l] = g(r, new f(), o, e), !f.fieldWrapper || e.oneof || e.repeated || (t[l] = f.fieldWrapper.unwrapField(t[l])));
            break;
          case "map":
            let [p, h] = function (t, r, e) {
              const n = r.uint32(),
                s = r.pos + n;
              let o, a;
              for (; r.pos < s;) {
                const [n] = r.tag();
                switch (n) {
                  case 1:
                    o = y(r, t.K);
                    break;
                  case 2:
                    switch (t.V.kind) {
                      case "scalar":
                        a = y(r, t.V.T);
                        break;
                      case "enum":
                        a = r.int32();
                        break;
                      case "message":
                        a = g(r, new t.V.T(), e, void 0);
                    }
                }
              }
              void 0 === o && (o = (0, i.scalarZeroValue)(t.K, u.LongType.BIGINT));
              "string" != typeof o && "number" != typeof o && (o = o.toString());
              if (void 0 === a) switch (t.V.kind) {
                case "scalar":
                  a = (0, i.scalarZeroValue)(t.V.T, u.LongType.BIGINT);
                  break;
                case "enum":
                  a = t.V.T.values[0].no;
                  break;
                case "message":
                  a = new t.V.T();
              }
              return [o, a];
            }(e, r, o);
            t[l][p] = h;
        }
      }
      function g(t, r, e, n) {
        const s = r.getType().runtime.bin,
          i = null == n ? void 0 : n.delimited;
        return s.readMessage(r, t, i ? n.no : t.uint32(), e, i), r;
      }
      function _(t, r) {
        const e = y(t, r);
        return "bigint" == typeof e ? e.toString() : e;
      }
      function y(t, r) {
        switch (r) {
          case u.ScalarType.STRING:
            return t.string();
          case u.ScalarType.BOOL:
            return t.bool();
          case u.ScalarType.DOUBLE:
            return t.double();
          case u.ScalarType.FLOAT:
            return t.float();
          case u.ScalarType.INT32:
            return t.int32();
          case u.ScalarType.INT64:
            return t.int64();
          case u.ScalarType.UINT64:
            return t.uint64();
          case u.ScalarType.FIXED64:
            return t.fixed64();
          case u.ScalarType.BYTES:
            return t.bytes();
          case u.ScalarType.FIXED32:
            return t.fixed32();
          case u.ScalarType.SFIXED32:
            return t.sfixed32();
          case u.ScalarType.SFIXED64:
            return t.sfixed64();
          case u.ScalarType.SINT64:
            return t.sint64();
          case u.ScalarType.UINT32:
            return t.uint32();
          case u.ScalarType.SINT32:
            return t.sint32();
        }
      }
      function w(t, r, e, s) {
        (0, o.assert)(void 0 !== r);
        const i = t.repeated;
        switch (t.kind) {
          case "scalar":
          case "enum":
            let a = "enum" == t.kind ? u.ScalarType.INT32 : t.T;
            if (i) {
              if ((0, o.assert)(Array.isArray(r)), t.packed) !function (t, r, e, s) {
                if (!s.length) return;
                t.tag(e, n.WireType.LengthDelimited).fork();
                let [, i] = q(r);
                for (let r = 0; r < s.length; r++) t[i](s[r]);
                t.join();
              }(e, a, t.no, r);else for (const n of r) B(e, a, t.no, n);
            } else B(e, a, t.no, r);
            break;
          case "message":
            if (i) {
              (0, o.assert)(Array.isArray(r));
              for (const n of r) S(e, s, t, n);
            } else S(e, s, t, r);
            break;
          case "map":
            (0, o.assert)("object" == typeof r && null != r);
            for (const [n, i] of Object.entries(r)) J(e, s, t, n, i);
        }
      }
      function J(t, r, e, s, i) {
        t.tag(e.no, n.WireType.LengthDelimited), t.fork();
        let a = s;
        switch (e.K) {
          case u.ScalarType.INT32:
          case u.ScalarType.FIXED32:
          case u.ScalarType.UINT32:
          case u.ScalarType.SFIXED32:
          case u.ScalarType.SINT32:
            a = Number.parseInt(s);
            break;
          case u.ScalarType.BOOL:
            (0, o.assert)("true" == s || "false" == s), a = "true" == s;
        }
        switch (B(t, e.K, 1, a), e.V.kind) {
          case "scalar":
            B(t, e.V.T, 2, i);
            break;
          case "enum":
            B(t, u.ScalarType.INT32, 2, i);
            break;
          case "message":
            (0, o.assert)(void 0 !== i), t.tag(2, n.WireType.LengthDelimited).bytes(i.toBinary(r));
        }
        t.join();
      }
      function S(t, r, e, i) {
        const o = (0, s.wrapField)(e.T, i);
        e.delimited ? t.tag(e.no, n.WireType.StartGroup).raw(o.toBinary(r)).tag(e.no, n.WireType.EndGroup) : t.tag(e.no, n.WireType.LengthDelimited).bytes(o.toBinary(r));
      }
      function B(t, r, e, n) {
        (0, o.assert)(void 0 !== n);
        let [s, i] = q(r);
        t.tag(e, s)[i](n);
      }
      function q(t) {
        let r = n.WireType.Varint;
        switch (t) {
          case u.ScalarType.BYTES:
          case u.ScalarType.STRING:
            r = n.WireType.LengthDelimited;
            break;
          case u.ScalarType.DOUBLE:
          case u.ScalarType.FIXED64:
          case u.ScalarType.SFIXED64:
            r = n.WireType.Bit64;
            break;
          case u.ScalarType.FIXED32:
          case u.ScalarType.SFIXED32:
          case u.ScalarType.FLOAT:
            r = n.WireType.Bit32;
        }
        return [r, u.ScalarType[t].toLowerCase()];
      }
      r.makeBinaryFormat = function () {
        return {
          makeReadOptions: f,
          makeWriteOptions: p,
          listUnknownFields(t) {
            var r;
            return null !== (r = t[l]) && void 0 !== r ? r : [];
          },
          discardUnknownFields(t) {
            delete t[l];
          },
          writeUnknownFields(t, r) {
            const e = t[l];
            if (e) for (const t of e) r.tag(t.no, t.wireType).raw(t.data);
          },
          onUnknownField(t, r, e, n) {
            const s = t;
            Array.isArray(s[l]) || (s[l] = []), s[l].push({
              no: r,
              wireType: e,
              data: n
            });
          },
          readMessage(t, r, e, s, i) {
            const o = t.getType(),
              a = i ? r.len : r.pos + e;
            let u, c;
            for (; r.pos < a && ([u, c] = r.tag(), !0 !== i || c != n.WireType.EndGroup);) {
              const e = o.fields.find(u);
              if (e) h(t, r, e, c, s);else {
                const e = r.skip(c, u);
                s.readUnknownFields && this.onUnknownField(t, u, c, e);
              }
            }
            if (i && (c != n.WireType.EndGroup || u !== e)) throw new Error("invalid end group tag");
          },
          readField: h,
          writeMessage(t, r, e) {
            const n = t.getType();
            for (const s of n.fields.byNumber()) {
              if (!(0, a.isFieldSet)(s, t)) {
                if (s.req) throw new Error(`cannot encode field ${n.typeName}.${s.name} to binary: required field not set`);
                continue;
              }
              w(s, s.oneof ? t[s.oneof.localName].value : t[s.localName], r, e);
            }
            return e.writeUnknownFields && this.writeUnknownFields(t, r), r;
          },
          writeField(t, r, e, n) {
            void 0 !== r && w(t, r, e, n);
          }
        };
      };
    },
    3586(t, r, e) {
      "use strict";

      r.makeEnum = r.makeEnumType = r.setEnumType = r.getEnumType = void 0;
      const n = e(3401),
        s = Symbol("@bufbuild/protobuf/enum-type"),
        i = new WeakMap();
      function o(t, r, e, n) {
        i.set(t, {
          typeName: r,
          values: e,
          opt: n
        }), void 0 !== t[s] && delete t[s];
      }
      function a(t, r, e) {
        const n = Object.create(null),
          s = Object.create(null),
          i = [];
        for (const t of r) {
          const r = u(t);
          i.push(r), n[t.name] = r, s[t.no] = r;
        }
        return {
          typeName: t,
          values: i,
          findName: t => n[t],
          findNumber: t => s[t]
        };
      }
      function u(t) {
        return "localName" in t ? t : Object.assign(Object.assign({}, t), {
          localName: t.name
        });
      }
      r.getEnumType = function (t) {
        const r = function (t) {
          const r = t[s];
          if (r) return r;
          const e = i.get(t);
          if (!e) return;
          const n = a(e.typeName, e.values.map(r => ({
            no: r.no,
            name: r.name,
            localName: t[r.no]
          })), e.opt);
          return t[s] = n, i.delete(t), n;
        }(t);
        return (0, n.assert)(r, "missing enum type on enum object"), r;
      }, r.setEnumType = o, r.makeEnumType = a, r.makeEnum = function (t, r, e) {
        const n = {};
        for (const t of r) {
          const r = u(t);
          n[r.localName] = r.no, n[r.no] = r.localName;
        }
        return o(n, t, r, e), n;
      };
    }