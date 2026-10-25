2996(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.BytesValue = t.StringValue = t.BoolValue = t.UInt32Value = t.Int32Value = t.UInt64Value = t.Int64Value = t.FloatValue = t.DoubleValue = void 0;
      const r = n(9228),
        o = n(4100),
        i = n(4411),
        s = n(7727);
      class a extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.DOUBLE, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(a, e, t);
        }
      }
      t.DoubleValue = a, a.runtime = o.proto3, a.typeName = "google.protobuf.DoubleValue", a.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 1
      }]), a.fieldWrapper = {
        wrapField: e => new a({
          value: e
        }),
        unwrapField: e => e.value
      };
      class u extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.FLOAT, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.FloatValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(u, e, t);
        }
      }
      t.FloatValue = u, u.runtime = o.proto3, u.typeName = "google.protobuf.FloatValue", u.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), u.fieldWrapper = {
        wrapField: e => new u({
          value: e
        }),
        unwrapField: e => e.value
      };
      class l extends r.Message {
        constructor(e) {
          super(), this.value = s.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.INT64, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.Int64Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(l, e, t);
        }
      }
      t.Int64Value = l, l.runtime = o.proto3, l.typeName = "google.protobuf.Int64Value", l.fields = o.proto3.util.newFieldList(() => [{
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
      class c extends r.Message {
        constructor(e) {
          super(), this.value = s.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.UINT64, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.UInt64Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(c, e, t);
        }
      }
      t.UInt64Value = c, c.runtime = o.proto3, c.typeName = "google.protobuf.UInt64Value", c.fields = o.proto3.util.newFieldList(() => [{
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
      class p extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.INT32, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.Int32Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(p, e, t);
        }
      }
      t.Int32Value = p, p.runtime = o.proto3, p.typeName = "google.protobuf.Int32Value", p.fields = o.proto3.util.newFieldList(() => [{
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
      class d extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.UINT32, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.UInt32Value from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(d, e, t);
        }
      }
      t.UInt32Value = d, d.runtime = o.proto3, d.typeName = "google.protobuf.UInt32Value", d.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), d.fieldWrapper = {
        wrapField: e => new d({
          value: e
        }),
        unwrapField: e => e.value
      };
      class f extends r.Message {
        constructor(e) {
          super(), this.value = !1, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.BOOL, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.BoolValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(f, e, t);
        }
      }
      t.BoolValue = f, f.runtime = o.proto3, f.typeName = "google.protobuf.BoolValue", f.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), f.fieldWrapper = {
        wrapField: e => new f({
          value: e
        }),
        unwrapField: e => e.value
      };
      class m extends r.Message {
        constructor(e) {
          super(), this.value = "", o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.STRING, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(m, e, t);
        }
      }
      t.StringValue = m, m.runtime = o.proto3, m.typeName = "google.protobuf.StringValue", m.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), m.fieldWrapper = {
        wrapField: e => new m({
          value: e
        }),
        unwrapField: e => e.value
      };
      class h extends r.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(i.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(i.ScalarType.BYTES, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(h, e, t);
        }
      }
      t.BytesValue = h, h.runtime = o.proto3, h.typeName = "google.protobuf.BytesValue", h.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), h.fieldWrapper = {
        wrapField: e => new h({
          value: e
        }),
        unwrapField: e => e.value
      };
    },
    5629(e, t) {
      "use strict";

      t.varint32read = t.varint32write = t.uInt64ToString = t.int64ToString = t.int64FromString = t.varint64write = t.varint64read = void 0, t.varint64read = function () {
        let e = 0,
          t = 0;
        for (let n = 0; n < 28; n += 7) {
          let r = this.buf[this.pos++];
          if (e |= (127 & r) << n, !(128 & r)) return this.assertBounds(), [e, t];
        }
        let n = this.buf[this.pos++];
        if (e |= (15 & n) << 28, t = (112 & n) >> 4, !(128 & n)) return this.assertBounds(), [e, t];
        for (let n = 3; n <= 31; n += 7) {
          let r = this.buf[this.pos++];
          if (t |= (127 & r) << n, !(128 & r)) return this.assertBounds(), [e, t];
        }
        throw new Error("invalid varint");
      }, t.varint64write = function (e, t, n) {
        for (let r = 0; r < 28; r += 7) {
          const o = e >>> r,
            i = !(o >>> 7 == 0 && 0 == t),
            s = 255 & (i ? 128 | o : o);
          if (n.push(s), !i) return;
        }
        const r = e >>> 28 & 15 | (7 & t) << 4,
          o = !!(t >> 3);
        if (n.push(255 & (o ? 128 | r : r)), o) {
          for (let e = 3; e < 31; e += 7) {
            const r = t >>> e,
              o = !(r >>> 7 == 0),
              i = 255 & (o ? 128 | r : r);
            if (n.push(i), !o) return;
          }
          n.push(t >>> 31 & 1);
        }
      };
      const n = 4294967296;
      function r(e, t) {
        if ({
          lo: e,
          hi: t
        } = function (e, t) {
          return {
            lo: e >>> 0,
            hi: t >>> 0
          };
        }(e, t), t <= 2097151) return String(n * t + e);
        const r = 16777215 & (e >>> 24 | t << 8),
          o = t >> 16 & 65535;
        let i = (16777215 & e) + 6777216 * r + 6710656 * o,
          a = r + 8147497 * o,
          u = 2 * o;
        const l = 1e7;
        return i >= l && (a += Math.floor(i / l), i %= l), a >= l && (u += Math.floor(a / l), a %= l), u.toString() + s(a) + s(i);
      }
      function o(e, t) {
        return {
          lo: 0 | e,
          hi: 0 | t
        };
      }
      function i(e, t) {
        return t = ~t, e ? e = 1 + ~e : t += 1, o(e, t);
      }
      t.int64FromString = function (e) {
        const t = "-" === e[0];
        t && (e = e.slice(1));
        const r = 1e6;
        let s = 0,
          a = 0;
        function u(t, o) {
          const i = Number(e.slice(t, o));
          a *= r, s = s * r + i, s >= n && (a += s / n | 0, s %= n);
        }
        return u(-24, -18), u(-18, -12), u(-12, -6), u(-6), t ? i(s, a) : o(s, a);
      }, t.int64ToString = function (e, t) {
        let n = o(e, t);
        const s = 2147483648 & n.hi;
        s && (n = i(n.lo, n.hi));
        const a = r(n.lo, n.hi);
        return s ? "-" + a : a;
      }, t.uInt64ToString = r;
      const s = e => {
        const t = String(e);
        return "0000000".slice(t.length) + t;
      };
      t.varint32write = function (e, t) {
        if (e >= 0) {
          for (; e > 127;) t.push(127 & e | 128), e >>>= 7;
          t.push(e);
        } else {
          for (let n = 0; n < 9; n++) t.push(127 & e | 128), e >>= 7;
          t.push(1);
        }
      }, t.varint32read = function () {
        let e = this.buf[this.pos++],
          t = 127 & e;
        if (!(128 & e)) return this.assertBounds(), t;
        if (e = this.buf[this.pos++], t |= (127 & e) << 7, !(128 & e)) return this.assertBounds(), t;
        if (e = this.buf[this.pos++], t |= (127 & e) << 14, !(128 & e)) return this.assertBounds(), t;
        if (e = this.buf[this.pos++], t |= (127 & e) << 21, !(128 & e)) return this.assertBounds(), t;
        e = this.buf[this.pos++], t |= (15 & e) << 28;
        for (let t = 5; 128 & e && t < 10; t++) e = this.buf[this.pos++];
        if (128 & e) throw new Error("invalid varint");
        return this.assertBounds(), t >>> 0;
      };
    },
    9507(e, t, n) {
      "use strict";

      var r = this && this.__createBinding || (Object.create ? function (e, t, n, r) {
          void 0 === r && (r = n);
          var o = Object.getOwnPropertyDescriptor(t, n);
          o && !("get" in o ? !t.__esModule : o.writable || o.configurable) || (o = {
            enumerable: !0,
            get: function () {
              return t[n];
            }
          }), Object.defineProperty(e, r, o);
        } : function (e, t, n, r) {
          void 0 === r && (r = n), e[r] = t[n];
        }),
        o = this && this.__exportStar || function (e, t) {
          for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(t, n) || r(t, e, n);
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.toPlainMessage = t.createRegistryFromDescriptors = t.createMutableRegistry = t.createRegistry = t.createDescriptorSet = t.BinaryReader = t.BinaryWriter = t.WireType = t.MethodIdempotency = t.MethodKind = t.clearExtension = t.hasExtension = t.setExtension = t.getExtension = t.ScalarType = t.LongType = t.isMessage = t.Message = t.codegenInfo = t.protoDelimited = t.protoBase64 = t.protoInt64 = t.protoDouble = t.proto2 = t.proto3 = void 0;
      var i = n(4100);
      Object.defineProperty(t, "proto3", {
        enumerable: !0,
        get: function () {
          return i.proto3;
        }
      });
      var s = n(1099);
      Object.defineProperty(t, "proto2", {
        enumerable: !0,
        get: function () {
          return s.proto2;
        }
      });
      var a = n(1067);
      Object.defineProperty(t, "protoDouble", {
        enumerable: !0,
        get: function () {
          return a.protoDouble;
        }
      });
      var u = n(7727);
      Object.defineProperty(t, "protoInt64", {
        enumerable: !0,
        get: function () {
          return u.protoInt64;
        }
      });
      var l = n(6625);
      Object.defineProperty(t, "protoBase64", {
        enumerable: !0,
        get: function () {
          return l.protoBase64;
        }
      });
      var c = n(5867);
      Object.defineProperty(t, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return c.protoDelimited;
        }
      });
      var p = n(6667);
      Object.defineProperty(t, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return p.codegenInfo;
        }
      });
      var d = n(9228);
      Object.defineProperty(t, "Message", {
        enumerable: !0,
        get: function () {
          return d.Message;
        }
      });
      var f = n(3457);
      Object.defineProperty(t, "isMessage", {
        enumerable: !0,
        get: function () {
          return f.isMessage;
        }
      });
      var m = n(4411);
      Object.defineProperty(t, "LongType", {
        enumerable: !0,
        get: function () {
          return m.LongType;
        }
      }), Object.defineProperty(t, "ScalarType", {
        enumerable: !0,
        get: function () {
          return m.ScalarType;
        }
      });
      var h = n(2212);
      Object.defineProperty(t, "getExtension", {
        enumerable: !0,
        get: function () {
          return h.getExtension;
        }
      }), Object.defineProperty(t, "setExtension", {
        enumerable: !0,
        get: function () {
          return h.setExtension;
        }
      }), Object.defineProperty(t, "hasExtension", {
        enumerable: !0,
        get: function () {
          return h.hasExtension;
        }
      }), Object.defineProperty(t, "clearExtension", {
        enumerable: !0,
        get: function () {
          return h.clearExtension;
        }
      });
      var g = n(1773);
      Object.defineProperty(t, "MethodKind", {
        enumerable: !0,
        get: function () {
          return g.MethodKind;
        }
      }), Object.defineProperty(t, "MethodIdempotency", {
        enumerable: !0,
        get: function () {
          return g.MethodIdempotency;
        }
      });
      var y = n(4526);
      Object.defineProperty(t, "WireType", {
        enumerable: !0,
        get: function () {
          return y.WireType;
        }
      }), Object.defineProperty(t, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return y.BinaryWriter;
        }
      }), Object.defineProperty(t, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return y.BinaryReader;
        }
      });
      var T = n(2920);
      Object.defineProperty(t, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return T.createDescriptorSet;
        }
      });
      var w = n(355);
      Object.defineProperty(t, "createRegistry", {
        enumerable: !0,
        get: function () {
          return w.createRegistry;
        }
      }), Object.defineProperty(t, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return w.createMutableRegistry;
        }
      });
      var E = n(9452);
      Object.defineProperty(t, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return E.createRegistryFromDescriptors;
        }
      });
      var v = n(4825);
      Object.defineProperty(t, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return v.toPlainMessage;
        }
      }), o(n(115), t), o(n(756), t), o(n(7262), t), o(n(8939), t), o(n(7492), t), o(n(5723), t), o(n(7559), t), o(n(827), t), o(n(4779), t), o(n(6847), t), o(n(948), t), o(n(2996), t);
    },
    3457(e, t, n) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.isMessage = void 0;
      const r = n(9228);
      t.isMessage = function (e, t) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(r.Message.prototype).every(t => t in e && "function" == typeof e[t])) return !1;
        const n = e.getType();
        return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === t || n.typeName == t.typeName);
      };
    },
    9228(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Message = void 0;
      t.Message = class {
        equals(e) {
          return this.getType().runtime.util.equals(this.getType(), this, e);
        }
        clone() {
          return this.getType().runtime.util.clone(this);
        }
        fromBinary(e, t) {
          const n = this.getType().runtime.bin,
            r = n.makeReadOptions(t);
          return n.readMessage(this, r.readerFactory(e), e.byteLength, r), this;
        }
        fromJson(e, t) {
          const n = this.getType(),
            r = n.runtime.json,
            o = r.makeReadOptions(t);
          return r.readMessage(n, e, o, this), this;
        }
        fromJsonString(e, t) {
          let n;
          try {
            n = JSON.parse(e);
          } catch (e) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
          }
          return this.fromJson(n, t);
        }
        toBinary(e) {
          const t = this.getType().runtime.bin,
            n = t.makeWriteOptions(e),
            r = n.writerFactory();
          return t.writeMessage(this, r, n), r.finish();
        }
        toJson(e) {
          const t = this.getType().runtime.json,
            n = t.makeWriteOptions(e);
          return t.writeMessage(this, n);
        }
        toJsonString(e) {
          var t;
          const n = this.toJson(e);
          return JSON.stringify(n, null, null !== (t = null == e ? void 0 : e.prettySpaces) && void 0 !== t ? t : 0);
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
    3401(e, t) {
      "use strict";

      t.assertFloat32 = t.assertUInt32 = t.assertInt32 = t.assert = void 0, t.assert = function (e, t) {
        if (!e) throw new Error(t);
      };
      t.assertInt32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid int 32: " + typeof e);
        if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648) throw new Error("invalid int 32: " + e);
      }, t.assertUInt32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid uint 32: " + typeof e);
        if (!Number.isInteger(e) || e > 4294967295 || e < 0) throw new Error("invalid uint 32: " + e);
      }, t.assertFloat32 = function (e) {
        if ("number" != typeof e) throw new Error("invalid float 32: " + typeof e);
        if (Number.isFinite(e) && (e > 34028234663852886e22 || e < -34028234663852886e22)) throw new Error("invalid float 32: " + e);
      };
    },
    4052(e, t, n) {
      "use strict";

      t.makeBinaryFormat = void 0;
      const r = n(4526),
        o = n(3721),
        i = n(4498),
        s = n(3401),
        a = n(554),
        u = n(4411),
        l = n(3457),
        c = Symbol("@bufbuild/protobuf/unknown-fields"),
        p = {
          readUnknownFields: !0,
          readerFactory: e => new r.BinaryReader(e)
        },
        d = {
          writeUnknownFields: !0,
          writerFactory: () => new r.BinaryWriter()
        };
      function f(e) {
        return e ? Object.assign(Object.assign({}, p), e) : p;
      }
      function m(e) {
        return e ? Object.assign(Object.assign({}, d), e) : d;
      }
      function h(e, t, n, o, s) {
        let {
          repeated: a,
          localName: c
        } = n;
        switch (n.oneof && ((e = e[n.oneof.localName]).case != c && delete e.value, e.case = c, c = "value"), n.kind) {
          case "scalar":
          case "enum":
            const p = "enum" == n.kind ? u.ScalarType.INT32 : n.T;
            let d = T;
            if ("scalar" == n.kind && n.L > 0 && (d = y), a) {
              let n = e[c];
              if (o == r.WireType.LengthDelimited && p != u.ScalarType.STRING && p != u.ScalarType.BYTES) {
                let e = t.uint32() + t.pos;
                for (; t.pos < e;) n.push(d(t, p));
              } else n.push(d(t, p));
            } else e[c] = d(t, p);
            break;
          case "message":
            const f = n.T;
            a ? e[c].push(g(t, new f(), s, n)) : (0, l.isMessage)(e[c]) ? g(t, e[c], s, n) : (e[c] = g(t, new f(), s, n), !f.fieldWrapper || n.oneof || n.repeated || (e[c] = f.fieldWrapper.unwrapField(e[c])));
            break;
          case "map":
            let [m, h] = function (e, t, n) {
              const r = t.uint32(),
                o = t.pos + r;
              let s, a;
              for (; t.pos < o;) {
                const [r] = t.tag();
                switch (r) {
                  case 1:
                    s = T(t, e.K);
                    break;
                  case 2:
                    switch (e.V.kind) {
                      case "scalar":
                        a = T(t, e.V.T);
                        break;
                      case "enum":
                        a = t.int32();
                        break;
                      case "message":
                        a = g(t, new e.V.T(), n, void 0);
                    }
                }
              }
              void 0 === s && (s = (0, i.scalarZeroValue)(e.K, u.LongType.BIGINT));
              "string" != typeof s && "number" != typeof s && (s = s.toString());
              if (void 0 === a) switch (e.V.kind) {
                case "scalar":
                  a = (0, i.scalarZeroValue)(e.V.T, u.LongType.BIGINT);
                  break;
                case "enum":
                  a = e.V.T.values[0].no;
                  break;
                case "message":
                  a = new e.V.T();
              }
              return [s, a];
            }(n, t, s);
            e[c][m] = h;
        }
      }
      function g(e, t, n, r) {
        const o = t.getType().runtime.bin,
          i = null == r ? void 0 : r.delimited;
        return o.readMessage(t, e, i ? r.no : e.uint32(), n, i), t;
      }
      function y(e, t) {
        const n = T(e, t);
        return "bigint" == typeof n ? n.toString() : n;
      }
      function T(e, t) {
        switch (t) {
          case u.ScalarType.STRING:
            return e.string();
          case u.ScalarType.BOOL:
            return e.bool();
          case u.ScalarType.DOUBLE:
            return e.double();
          case u.ScalarType.FLOAT:
            return e.float();
          case u.ScalarType.INT32:
            return e.int32();
          case u.ScalarType.INT64:
            return e.int64();
          case u.ScalarType.UINT64:
            return e.uint64();
          case u.ScalarType.FIXED64:
            return e.fixed64();
          case u.ScalarType.BYTES:
            return e.bytes();
          case u.ScalarType.FIXED32:
            return e.fixed32();
          case u.ScalarType.SFIXED32:
            return e.sfixed32();
          case u.ScalarType.SFIXED64:
            return e.sfixed64();
          case u.ScalarType.SINT64:
            return e.sint64();
          case u.ScalarType.UINT32:
            return e.uint32();
          case u.ScalarType.SINT32:
            return e.sint32();
        }
      }
      function w(e, t, n, o) {
        (0, s.assert)(void 0 !== t);
        const i = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let a = "enum" == e.kind ? u.ScalarType.INT32 : e.T;
            if (i) {
              if ((0, s.assert)(Array.isArray(t)), e.packed) !function (e, t, n, o) {
                if (!o.length) return;
                e.tag(n, r.WireType.LengthDelimited).fork();
                let [, i] = _(t);
                for (let t = 0; t < o.length; t++) e[i](o[t]);
                e.join();
              }(n, a, e.no, t);else for (const r of t) b(n, a, e.no, r);
            } else b(n, a, e.no, t);
            break;
          case "message":
            if (i) {
              (0, s.assert)(Array.isArray(t));
              for (const r of t) v(n, o, e, r);
            } else v(n, o, e, t);
            break;
          case "map":
            (0, s.assert)("object" == typeof t && null != t);
            for (const [r, i] of Object.entries(t)) E(n, o, e, r, i);
        }
      }
      function E(e, t, n, o, i) {
        e.tag(n.no, r.WireType.LengthDelimited), e.fork();
        let a = o;
        switch (n.K) {
          case u.ScalarType.INT32:
          case u.ScalarType.FIXED32:
          case u.ScalarType.UINT32:
          case u.ScalarType.SFIXED32:
          case u.ScalarType.SINT32:
            a = Number.parseInt(o);
            break;
          case u.ScalarType.BOOL:
            (0, s.assert)("true" == o || "false" == o), a = "true" == o;
        }
        switch (b(e, n.K, 1, a), n.V.kind) {
          case "scalar":
            b(e, n.V.T, 2, i);
            break;
          case "enum":
            b(e, u.ScalarType.INT32, 2, i);
            break;
          case "message":
            (0, s.assert)(void 0 !== i), e.tag(2, r.WireType.LengthDelimited).bytes(i.toBinary(t));
        }
        e.join();
      }
      function v(e, t, n, i) {
        const s = (0, o.wrapField)(n.T, i);
        n.delimited ? e.tag(n.no, r.WireType.StartGroup).raw(s.toBinary(t)).tag(n.no, r.WireType.EndGroup) : e.tag(n.no, r.WireType.LengthDelimited).bytes(s.toBinary(t));
      }
      function b(e, t, n, r) {
        (0, s.assert)(void 0 !== r);
        let [o, i] = _(t);
        e.tag(n, o)[i](r);
      }
      function _(e) {
        let t = r.WireType.Varint;
        switch (e) {
          case u.ScalarType.BYTES:
          case u.ScalarType.STRING:
            t = r.WireType.LengthDelimited;
            break;
          case u.ScalarType.DOUBLE:
          case u.ScalarType.FIXED64:
          case u.ScalarType.SFIXED64:
            t = r.WireType.Bit64;
            break;
          case u.ScalarType.FIXED32:
          case u.ScalarType.SFIXED32:
          case u.ScalarType.FLOAT:
            t = r.WireType.Bit32;
        }
        return [t, u.ScalarType[e].toLowerCase()];
      }
      t.makeBinaryFormat = function () {
        return {
          makeReadOptions: f,
          makeWriteOptions: m,
          listUnknownFields(e) {
            var t;
            return null !== (t = e[c]) && void 0 !== t ? t : [];
          },
          discardUnknownFields(e) {
            delete e[c];
          },
          writeUnknownFields(e, t) {
            const n = e[c];
            if (n) for (const e of n) t.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, t, n, r) {
            const o = e;
            Array.isArray(o[c]) || (o[c] = []), o[c].push({
              no: t,
              wireType: n,
              data: r
            });
          },
          readMessage(e, t, n, o, i) {
            const s = e.getType(),
              a = i ? t.len : t.pos + n;
            let u, l;
            for (; t.pos < a && ([u, l] = t.tag(), !0 !== i || l != r.WireType.EndGroup);) {
              const n = s.fields.find(u);
              if (n) h(e, t, n, l, o);else {
                const n = t.skip(l, u);
                o.readUnknownFields && this.onUnknownField(e, u, l, n);
              }
            }
            if (i && (l != r.WireType.EndGroup || u !== n)) throw new Error("invalid end group tag");
          },
          readField: h,
          writeMessage(e, t, n) {
            const r = e.getType();
            for (const o of r.fields.byNumber()) {
              if (!(0, a.isFieldSet)(o, e)) {
                if (o.req) throw new Error(`cannot encode field ${r.typeName}.${o.name} to binary: required field not set`);
                continue;
              }
              w(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t, n);
            }
            return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
          },
          writeField(e, t, n, r) {
            void 0 !== t && w(e, t, n, r);
          }
        };
      };
    },
    3586(e, t, n) {
      "use strict";

      t.makeEnum = t.makeEnumType = t.setEnumType = t.getEnumType = void 0;
      const r = n(3401),
        o = Symbol("@bufbuild/protobuf/enum-type"),
        i = new WeakMap();
      function s(e, t, n, r) {
        i.set(e, {
          typeName: t,
          values: n,
          opt: r
        }), void 0 !== e[o] && delete e[o];
      }
      function a(e, t, n) {
        const r = Object.create(null),
          o = Object.create(null),
          i = [];
        for (const e of t) {
          const t = u(e);
          i.push(t), r[e.name] = t, o[e.no] = t;
        }
        return {
          typeName: e,
          values: i,
          findName: e => r[e],
          findNumber: e => o[e]
        };
      }
      function u(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      t.getEnumType = function (e) {
        const t = function (e) {
          const t = e[o];
          if (t) return t;
          const n = i.get(e);
          if (!n) return;
          const r = a(n.typeName, n.values.map(t => ({
            no: t.no,
            name: t.name,
            localName: e[t.no]
          })), n.opt);
          return e[o] = r, i.delete(e), r;
        }(e);
        return (0, r.assert)(t, "missing enum type on enum object"), t;
      }, t.setEnumType = s, t.makeEnumType = a, t.makeEnum = function (e, t, n) {
        const r = {};
        for (const e of t) {
          const t = u(e);
          r[t.localName] = t.no, r[t.no] = t.localName;
        }
        return s(r, e, t, n), r;
      };
    }