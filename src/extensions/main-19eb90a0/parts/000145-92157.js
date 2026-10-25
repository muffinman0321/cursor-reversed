92157(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.BytesValue = t.StringValue = t.BoolValue = t.UInt32Value = t.Int32Value = t.UInt64Value = t.Int64Value = t.FloatValue = t.DoubleValue = void 0;
      const n = r(37689),
        s = r(35975),
        o = r(85624),
        i = r(69474);
      class a extends n.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.DOUBLE, e);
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
          return s.proto3.util.equals(a, e, t);
        }
      }
      t.DoubleValue = a, a.runtime = s.proto3, a.typeName = "google.protobuf.DoubleValue", a.fields = s.proto3.util.newFieldList(() => [{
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
      class c extends n.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.FLOAT, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.FloatValue from JSON"';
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
          return s.proto3.util.equals(c, e, t);
        }
      }
      t.FloatValue = c, c.runtime = s.proto3, c.typeName = "google.protobuf.FloatValue", c.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), c.fieldWrapper = {
        wrapField: e => new c({
          value: e
        }),
        unwrapField: e => e.value
      };
      class l extends n.Message {
        constructor(e) {
          super(), this.value = i.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.INT64, e);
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
          return s.proto3.util.equals(l, e, t);
        }
      }
      t.Int64Value = l, l.runtime = s.proto3, l.typeName = "google.protobuf.Int64Value", l.fields = s.proto3.util.newFieldList(() => [{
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
      class u extends n.Message {
        constructor(e) {
          super(), this.value = i.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.UINT64, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.UInt64Value from JSON"';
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
          return s.proto3.util.equals(u, e, t);
        }
      }
      t.UInt64Value = u, u.runtime = s.proto3, u.typeName = "google.protobuf.UInt64Value", u.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), u.fieldWrapper = {
        wrapField: e => new u({
          value: e
        }),
        unwrapField: e => e.value
      };
      class d extends n.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.INT32, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.Int32Value from JSON"';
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
          return s.proto3.util.equals(d, e, t);
        }
      }
      t.Int32Value = d, d.runtime = s.proto3, d.typeName = "google.protobuf.Int32Value", d.fields = s.proto3.util.newFieldList(() => [{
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
      class p extends n.Message {
        constructor(e) {
          super(), this.value = 0, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.UINT32, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.UInt32Value from JSON"';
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
          return s.proto3.util.equals(p, e, t);
        }
      }
      t.UInt32Value = p, p.runtime = s.proto3, p.typeName = "google.protobuf.UInt32Value", p.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
      }]), p.fieldWrapper = {
        wrapField: e => new p({
          value: e
        }),
        unwrapField: e => e.value
      };
      class m extends n.Message {
        constructor(e) {
          super(), this.value = !1, s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.BOOL, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.BoolValue from JSON"';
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
          return s.proto3.util.equals(m, e, t);
        }
      }
      t.BoolValue = m, m.runtime = s.proto3, m.typeName = "google.protobuf.BoolValue", m.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), m.fieldWrapper = {
        wrapField: e => new m({
          value: e
        }),
        unwrapField: e => e.value
      };
      class h extends n.Message {
        constructor(e) {
          super(), this.value = "", s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.STRING, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.StringValue from JSON"';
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
          return s.proto3.util.equals(h, e, t);
        }
      }
      t.StringValue = h, h.runtime = s.proto3, h.typeName = "google.protobuf.StringValue", h.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), h.fieldWrapper = {
        wrapField: e => new h({
          value: e
        }),
        unwrapField: e => e.value
      };
      class f extends n.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return s.proto3.json.writeScalar(o.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = s.proto3.json.readScalar(o.ScalarType.BYTES, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.BytesValue from JSON"';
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
          return s.proto3.util.equals(f, e, t);
        }
      }
      t.BytesValue = f, f.runtime = s.proto3, f.typeName = "google.protobuf.BytesValue", f.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), f.fieldWrapper = {
        wrapField: e => new f({
          value: e
        }),
        unwrapField: e => e.value
      };
    },
    54692(e, t) {
      "use strict";

      t.varint32read = t.varint32write = t.uInt64ToString = t.int64ToString = t.int64FromString = t.varint64write = t.varint64read = void 0, t.varint64read = function () {
        let e = 0,
          t = 0;
        for (let r = 0; r < 28; r += 7) {
          let n = this.buf[this.pos++];
          if (e |= (127 & n) << r, !(128 & n)) return this.assertBounds(), [e, t];
        }
        let r = this.buf[this.pos++];
        if (e |= (15 & r) << 28, t = (112 & r) >> 4, !(128 & r)) return this.assertBounds(), [e, t];
        for (let r = 3; r <= 31; r += 7) {
          let n = this.buf[this.pos++];
          if (t |= (127 & n) << r, !(128 & n)) return this.assertBounds(), [e, t];
        }
        throw new Error("invalid varint");
      }, t.varint64write = function (e, t, r) {
        for (let n = 0; n < 28; n += 7) {
          const s = e >>> n,
            o = !(s >>> 7 == 0 && 0 == t),
            i = 255 & (o ? 128 | s : s);
          if (r.push(i), !o) return;
        }
        const n = e >>> 28 & 15 | (7 & t) << 4,
          s = !!(t >> 3);
        if (r.push(255 & (s ? 128 | n : n)), s) {
          for (let e = 3; e < 31; e += 7) {
            const n = t >>> e,
              s = !(n >>> 7 == 0),
              o = 255 & (s ? 128 | n : n);
            if (r.push(o), !s) return;
          }
          r.push(t >>> 31 & 1);
        }
      };
      const r = 4294967296;
      function n(e, t) {
        if ({
          lo: e,
          hi: t
        } = function (e, t) {
          return {
            lo: e >>> 0,
            hi: t >>> 0
          };
        }(e, t), t <= 2097151) return String(r * t + e);
        const n = 16777215 & (e >>> 24 | t << 8),
          s = t >> 16 & 65535;
        let o = (16777215 & e) + 6777216 * n + 6710656 * s,
          a = n + 8147497 * s,
          c = 2 * s;
        const l = 1e7;
        return o >= l && (a += Math.floor(o / l), o %= l), a >= l && (c += Math.floor(a / l), a %= l), c.toString() + i(a) + i(o);
      }
      function s(e, t) {
        return {
          lo: 0 | e,
          hi: 0 | t
        };
      }
      function o(e, t) {
        return t = ~t, e ? e = 1 + ~e : t += 1, s(e, t);
      }
      t.int64FromString = function (e) {
        const t = "-" === e[0];
        t && (e = e.slice(1));
        const n = 1e6;
        let i = 0,
          a = 0;
        function c(t, s) {
          const o = Number(e.slice(t, s));
          a *= n, i = i * n + o, i >= r && (a += i / r | 0, i %= r);
        }
        return c(-24, -18), c(-18, -12), c(-12, -6), c(-6), t ? o(i, a) : s(i, a);
      }, t.int64ToString = function (e, t) {
        let r = s(e, t);
        const i = 2147483648 & r.hi;
        i && (r = o(r.lo, r.hi));
        const a = n(r.lo, r.hi);
        return i ? "-" + a : a;
      }, t.uInt64ToString = n;
      const i = e => {
        const t = String(e);
        return "0000000".slice(t.length) + t;
      };
      t.varint32write = function (e, t) {
        if (e >= 0) {
          for (; e > 127;) t.push(127 & e | 128), e >>>= 7;
          t.push(e);
        } else {
          for (let r = 0; r < 9; r++) t.push(127 & e | 128), e >>= 7;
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
    13342(e, t, r) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (e, t, r, n) {
          void 0 === n && (n = r);
          var s = Object.getOwnPropertyDescriptor(t, r);
          s && !("get" in s ? !t.__esModule : s.writable || s.configurable) || (s = {
            enumerable: !0,
            get: function () {
              return t[r];
            }
          }), Object.defineProperty(e, n, s);
        } : function (e, t, r, n) {
          void 0 === n && (n = r), e[n] = t[r];
        }),
        s = this && this.__exportStar || function (e, t) {
          for (var r in e) "default" === r || Object.prototype.hasOwnProperty.call(t, r) || n(t, e, r);
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.toPlainMessage = t.createRegistryFromDescriptors = t.createMutableRegistry = t.createRegistry = t.createDescriptorSet = t.BinaryReader = t.BinaryWriter = t.WireType = t.MethodIdempotency = t.MethodKind = t.clearExtension = t.hasExtension = t.setExtension = t.getExtension = t.ScalarType = t.LongType = t.isMessage = t.Message = t.codegenInfo = t.protoDelimited = t.protoBase64 = t.protoInt64 = t.protoDouble = t.proto2 = t.proto3 = void 0;
      var o = r(35975);
      Object.defineProperty(t, "proto3", {
        enumerable: !0,
        get: function () {
          return o.proto3;
        }
      });
      var i = r(11824);
      Object.defineProperty(t, "proto2", {
        enumerable: !0,
        get: function () {
          return i.proto2;
        }
      });
      var a = r(90700);
      Object.defineProperty(t, "protoDouble", {
        enumerable: !0,
        get: function () {
          return a.protoDouble;
        }
      });
      var c = r(69474);
      Object.defineProperty(t, "protoInt64", {
        enumerable: !0,
        get: function () {
          return c.protoInt64;
        }
      });
      var l = r(59118);
      Object.defineProperty(t, "protoBase64", {
        enumerable: !0,
        get: function () {
          return l.protoBase64;
        }
      });
      var u = r(5038);
      Object.defineProperty(t, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return u.protoDelimited;
        }
      });
      var d = r(92);
      Object.defineProperty(t, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return d.codegenInfo;
        }
      });
      var p = r(37689);
      Object.defineProperty(t, "Message", {
        enumerable: !0,
        get: function () {
          return p.Message;
        }
      });
      var m = r(69114);
      Object.defineProperty(t, "isMessage", {
        enumerable: !0,
        get: function () {
          return m.isMessage;
        }
      });
      var h = r(85624);
      Object.defineProperty(t, "LongType", {
        enumerable: !0,
        get: function () {
          return h.LongType;
        }
      }), Object.defineProperty(t, "ScalarType", {
        enumerable: !0,
        get: function () {
          return h.ScalarType;
        }
      });
      var f = r(88739);
      Object.defineProperty(t, "getExtension", {
        enumerable: !0,
        get: function () {
          return f.getExtension;
        }
      }), Object.defineProperty(t, "setExtension", {
        enumerable: !0,
        get: function () {
          return f.setExtension;
        }
      }), Object.defineProperty(t, "hasExtension", {
        enumerable: !0,
        get: function () {
          return f.hasExtension;
        }
      }), Object.defineProperty(t, "clearExtension", {
        enumerable: !0,
        get: function () {
          return f.clearExtension;
        }
      });
      var g = r(56638);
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
      var y = r(73943);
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
      var w = r(16357);
      Object.defineProperty(t, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return w.createDescriptorSet;
        }
      });
      var v = r(72950);
      Object.defineProperty(t, "createRegistry", {
        enumerable: !0,
        get: function () {
          return v.createRegistry;
        }
      }), Object.defineProperty(t, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return v.createMutableRegistry;
        }
      });
      var _ = r(73045);
      Object.defineProperty(t, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return _.createRegistryFromDescriptors;
        }
      });
      var b = r(84022);
      Object.defineProperty(t, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return b.toPlainMessage;
        }
      }), s(r(3500), t), s(r(29075), t), s(r(94701), t), s(r(42262), t), s(r(7281), t), s(r(74316), t), s(r(7010), t), s(r(38574), t), s(r(18118), t), s(r(33803), t), s(r(6741), t), s(r(92157), t);
    },
    69114(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.isMessage = void 0;
      const n = r(37689);
      t.isMessage = function (e, t) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(n.Message.prototype).every(t => t in e && "function" == typeof e[t])) return !1;
        const r = e.getType();
        return null !== r && "function" == typeof r && "typeName" in r && "string" == typeof r.typeName && (void 0 === t || r.typeName == t.typeName);
      };
    },
    37689(e, t) {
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
          const r = this.getType().runtime.bin,
            n = r.makeReadOptions(t);
          return r.readMessage(this, n.readerFactory(e), e.byteLength, n), this;
        }
        fromJson(e, t) {
          const r = this.getType(),
            n = r.runtime.json,
            s = n.makeReadOptions(t);
          return n.readMessage(r, e, s, this), this;
        }
        fromJsonString(e, t) {
          let r;
          try {
            r = JSON.parse(e);
          } catch (e) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
          }
          return this.fromJson(r, t);
        }
        toBinary(e) {
          const t = this.getType().runtime.bin,
            r = t.makeWriteOptions(e),
            n = r.writerFactory();
          return t.writeMessage(this, n, r), n.finish();
        }
        toJson(e) {
          const t = this.getType().runtime.json,
            r = t.makeWriteOptions(e);
          return t.writeMessage(this, r);
        }
        toJsonString(e) {
          var t;
          const r = this.toJson(e);
          return JSON.stringify(r, null, null !== (t = null == e ? void 0 : e.prettySpaces) && void 0 !== t ? t : 0);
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
    16946(e, t) {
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
    17229(e, t, r) {
      "use strict";

      t.makeBinaryFormat = void 0;
      const n = r(73943),
        s = r(69148),
        o = r(98583),
        i = r(16946),
        a = r(23419),
        c = r(85624),
        l = r(69114),
        u = Symbol("@bufbuild/protobuf/unknown-fields"),
        d = {
          readUnknownFields: !0,
          readerFactory: e => new n.BinaryReader(e)
        },
        p = {
          writeUnknownFields: !0,
          writerFactory: () => new n.BinaryWriter()
        };
      function m(e) {
        return e ? Object.assign(Object.assign({}, d), e) : d;
      }
      function h(e) {
        return e ? Object.assign(Object.assign({}, p), e) : p;
      }
      function f(e, t, r, s, i) {
        let {
          repeated: a,
          localName: u
        } = r;
        switch (r.oneof && ((e = e[r.oneof.localName]).case != u && delete e.value, e.case = u, u = "value"), r.kind) {
          case "scalar":
          case "enum":
            const d = "enum" == r.kind ? c.ScalarType.INT32 : r.T;
            let p = w;
            if ("scalar" == r.kind && r.L > 0 && (p = y), a) {
              let r = e[u];
              if (s == n.WireType.LengthDelimited && d != c.ScalarType.STRING && d != c.ScalarType.BYTES) {
                let e = t.uint32() + t.pos;
                for (; t.pos < e;) r.push(p(t, d));
              } else r.push(p(t, d));
            } else e[u] = p(t, d);
            break;
          case "message":
            const m = r.T;
            a ? e[u].push(g(t, new m(), i, r)) : (0, l.isMessage)(e[u]) ? g(t, e[u], i, r) : (e[u] = g(t, new m(), i, r), !m.fieldWrapper || r.oneof || r.repeated || (e[u] = m.fieldWrapper.unwrapField(e[u])));
            break;
          case "map":
            let [h, f] = function (e, t, r) {
              const n = t.uint32(),
                s = t.pos + n;
              let i, a;
              for (; t.pos < s;) {
                const [n] = t.tag();
                switch (n) {
                  case 1:
                    i = w(t, e.K);
                    break;
                  case 2:
                    switch (e.V.kind) {
                      case "scalar":
                        a = w(t, e.V.T);
                        break;
                      case "enum":
                        a = t.int32();
                        break;
                      case "message":
                        a = g(t, new e.V.T(), r, void 0);
                    }
                }
              }
              void 0 === i && (i = (0, o.scalarZeroValue)(e.K, c.LongType.BIGINT));
              "string" != typeof i && "number" != typeof i && (i = i.toString());
              if (void 0 === a) switch (e.V.kind) {
                case "scalar":
                  a = (0, o.scalarZeroValue)(e.V.T, c.LongType.BIGINT);
                  break;
                case "enum":
                  a = e.V.T.values[0].no;
                  break;
                case "message":
                  a = new e.V.T();
              }
              return [i, a];
            }(r, t, i);
            e[u][h] = f;
        }
      }
      function g(e, t, r, n) {
        const s = t.getType().runtime.bin,
          o = null == n ? void 0 : n.delimited;
        return s.readMessage(t, e, o ? n.no : e.uint32(), r, o), t;
      }
      function y(e, t) {
        const r = w(e, t);
        return "bigint" == typeof r ? r.toString() : r;
      }
      function w(e, t) {
        switch (t) {
          case c.ScalarType.STRING:
            return e.string();
          case c.ScalarType.BOOL:
            return e.bool();
          case c.ScalarType.DOUBLE:
            return e.double();
          case c.ScalarType.FLOAT:
            return e.float();
          case c.ScalarType.INT32:
            return e.int32();
          case c.ScalarType.INT64:
            return e.int64();
          case c.ScalarType.UINT64:
            return e.uint64();
          case c.ScalarType.FIXED64:
            return e.fixed64();
          case c.ScalarType.BYTES:
            return e.bytes();
          case c.ScalarType.FIXED32:
            return e.fixed32();
          case c.ScalarType.SFIXED32:
            return e.sfixed32();
          case c.ScalarType.SFIXED64:
            return e.sfixed64();
          case c.ScalarType.SINT64:
            return e.sint64();
          case c.ScalarType.UINT32:
            return e.uint32();
          case c.ScalarType.SINT32:
            return e.sint32();
        }
      }
      function v(e, t, r, s) {
        (0, i.assert)(void 0 !== t);
        const o = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let a = "enum" == e.kind ? c.ScalarType.INT32 : e.T;
            if (o) {
              if ((0, i.assert)(Array.isArray(t)), e.packed) !function (e, t, r, s) {
                if (!s.length) return;
                e.tag(r, n.WireType.LengthDelimited).fork();
                let [, o] = k(t);
                for (let t = 0; t < s.length; t++) e[o](s[t]);
                e.join();
              }(r, a, e.no, t);else for (const n of t) S(r, a, e.no, n);
            } else S(r, a, e.no, t);
            break;
          case "message":
            if (o) {
              (0, i.assert)(Array.isArray(t));
              for (const n of t) b(r, s, e, n);
            } else b(r, s, e, t);
            break;
          case "map":
            (0, i.assert)("object" == typeof t && null != t);
            for (const [n, o] of Object.entries(t)) _(r, s, e, n, o);
        }
      }
      function _(e, t, r, s, o) {
        e.tag(r.no, n.WireType.LengthDelimited), e.fork();
        let a = s;
        switch (r.K) {
          case c.ScalarType.INT32:
          case c.ScalarType.FIXED32:
          case c.ScalarType.UINT32:
          case c.ScalarType.SFIXED32:
          case c.ScalarType.SINT32:
            a = Number.parseInt(s);
            break;
          case c.ScalarType.BOOL:
            (0, i.assert)("true" == s || "false" == s), a = "true" == s;
        }
        switch (S(e, r.K, 1, a), r.V.kind) {
          case "scalar":
            S(e, r.V.T, 2, o);
            break;
          case "enum":
            S(e, c.ScalarType.INT32, 2, o);
            break;
          case "message":
            (0, i.assert)(void 0 !== o), e.tag(2, n.WireType.LengthDelimited).bytes(o.toBinary(t));
        }
        e.join();
      }
      function b(e, t, r, o) {
        const i = (0, s.wrapField)(r.T, o);
        r.delimited ? e.tag(r.no, n.WireType.StartGroup).raw(i.toBinary(t)).tag(r.no, n.WireType.EndGroup) : e.tag(r.no, n.WireType.LengthDelimited).bytes(i.toBinary(t));
      }
      function S(e, t, r, n) {
        (0, i.assert)(void 0 !== n);
        let [s, o] = k(t);
        e.tag(r, s)[o](n);
      }
      function k(e) {
        let t = n.WireType.Varint;
        switch (e) {
          case c.ScalarType.BYTES:
          case c.ScalarType.STRING:
            t = n.WireType.LengthDelimited;
            break;
          case c.ScalarType.DOUBLE:
          case c.ScalarType.FIXED64:
          case c.ScalarType.SFIXED64:
            t = n.WireType.Bit64;
            break;
          case c.ScalarType.FIXED32:
          case c.ScalarType.SFIXED32:
          case c.ScalarType.FLOAT:
            t = n.WireType.Bit32;
        }
        return [t, c.ScalarType[e].toLowerCase()];
      }
      t.makeBinaryFormat = function () {
        return {
          makeReadOptions: m,
          makeWriteOptions: h,
          listUnknownFields(e) {
            var t;
            return null !== (t = e[u]) && void 0 !== t ? t : [];
          },
          discardUnknownFields(e) {
            delete e[u];
          },
          writeUnknownFields(e, t) {
            const r = e[u];
            if (r) for (const e of r) t.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, t, r, n) {
            const s = e;
            Array.isArray(s[u]) || (s[u] = []), s[u].push({
              no: t,
              wireType: r,
              data: n
            });
          },
          readMessage(e, t, r, s, o) {
            const i = e.getType(),
              a = o ? t.len : t.pos + r;
            let c, l;
            for (; t.pos < a && ([c, l] = t.tag(), !0 !== o || l != n.WireType.EndGroup);) {
              const r = i.fields.find(c);
              if (r) f(e, t, r, l, s);else {
                const r = t.skip(l, c);
                s.readUnknownFields && this.onUnknownField(e, c, l, r);
              }
            }
            if (o && (l != n.WireType.EndGroup || c !== r)) throw new Error("invalid end group tag");
          },
          readField: f,
          writeMessage(e, t, r) {
            const n = e.getType();
            for (const s of n.fields.byNumber()) {
              if (!(0, a.isFieldSet)(s, e)) {
                if (s.req) throw new Error(`cannot encode field ${n.typeName}.${s.name} to binary: required field not set`);
                continue;
              }
              v(s, s.oneof ? e[s.oneof.localName].value : e[s.localName], t, r);
            }
            return r.writeUnknownFields && this.writeUnknownFields(e, t), t;
          },
          writeField(e, t, r, n) {
            void 0 !== t && v(e, t, r, n);
          }
        };
      };
    },
    91353(e, t, r) {
      "use strict";

      t.makeEnum = t.makeEnumType = t.setEnumType = t.getEnumType = void 0;
      const n = r(16946),
        s = Symbol("@bufbuild/protobuf/enum-type"),
        o = new WeakMap();
      function i(e, t, r, n) {
        o.set(e, {
          typeName: t,
          values: r,
          opt: n
        }), void 0 !== e[s] && delete e[s];
      }
      function a(e, t, r) {
        const n = Object.create(null),
          s = Object.create(null),
          o = [];
        for (const e of t) {
          const t = c(e);
          o.push(t), n[e.name] = t, s[e.no] = t;
        }
        return {
          typeName: e,
          values: o,
          findName: e => n[e],
          findNumber: e => s[e]
        };
      }
      function c(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      t.getEnumType = function (e) {
        const t = function (e) {
          const t = e[s];
          if (t) return t;
          const r = o.get(e);
          if (!r) return;
          const n = a(r.typeName, r.values.map(t => ({
            no: t.no,
            name: t.name,
            localName: e[t.no]
          })), r.opt);
          return e[s] = n, o.delete(e), n;
        }(e);
        return (0, n.assert)(t, "missing enum type on enum object"), t;
      }, t.setEnumType = i, t.makeEnumType = a, t.makeEnum = function (e, t, r) {
        const n = {};
        for (const e of t) {
          const t = c(e);
          n[t.localName] = t.no, n[t.no] = t.localName;
        }
        return i(n, e, t, r), n;
      };
    }