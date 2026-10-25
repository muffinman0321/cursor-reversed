996(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.BytesValue = t.StringValue = t.BoolValue = t.UInt32Value = t.Int32Value = t.UInt64Value = t.Int64Value = t.FloatValue = t.DoubleValue = void 0;
      const r = n(228),
        o = n(100),
        a = n(411),
        s = n(727);
      class i extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.DOUBLE, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.DoubleValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(i, e, t);
        }
      }
      t.DoubleValue = i, i.runtime = o.proto3, i.typeName = "google.protobuf.DoubleValue", i.fields = o.proto3.util.newFieldList(() => [{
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
      class l extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.FLOAT, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.FloatValue from JSON"';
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
      t.FloatValue = l, l.runtime = o.proto3, l.typeName = "google.protobuf.FloatValue", l.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
      }]), l.fieldWrapper = {
        wrapField: e => new l({
          value: e
        }),
        unwrapField: e => e.value
      };
      class u extends r.Message {
        constructor(e) {
          super(), this.value = s.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.INT64, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.Int64Value from JSON"';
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
      t.Int64Value = u, u.runtime = o.proto3, u.typeName = "google.protobuf.Int64Value", u.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), u.fieldWrapper = {
        wrapField: e => new u({
          value: e
        }),
        unwrapField: e => e.value
      };
      class c extends r.Message {
        constructor(e) {
          super(), this.value = s.protoInt64.zero, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.UINT64, e);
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
      class m extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.INT32, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.Int32Value from JSON"';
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
      t.Int32Value = m, m.runtime = o.proto3, m.typeName = "google.protobuf.Int32Value", m.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), m.fieldWrapper = {
        wrapField: e => new m({
          value: e
        }),
        unwrapField: e => e.value
      };
      class p extends r.Message {
        constructor(e) {
          super(), this.value = 0, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.UINT32, e);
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
          return o.proto3.util.equals(p, e, t);
        }
      }
      t.UInt32Value = p, p.runtime = o.proto3, p.typeName = "google.protobuf.UInt32Value", p.fields = o.proto3.util.newFieldList(() => [{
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
      class d extends r.Message {
        constructor(e) {
          super(), this.value = !1, o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.BOOL, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.BoolValue from JSON"';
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
      t.BoolValue = d, d.runtime = o.proto3, d.typeName = "google.protobuf.BoolValue", d.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
      }]), d.fieldWrapper = {
        wrapField: e => new d({
          value: e
        }),
        unwrapField: e => e.value
      };
      class f extends r.Message {
        constructor(e) {
          super(), this.value = "", o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.STRING, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.StringValue from JSON"';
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
      t.StringValue = f, f.runtime = o.proto3, f.typeName = "google.protobuf.StringValue", f.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }]), f.fieldWrapper = {
        wrapField: e => new f({
          value: e
        }),
        unwrapField: e => e.value
      };
      class T extends r.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return o.proto3.json.writeScalar(a.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, t) {
          try {
            this.value = o.proto3.json.readScalar(a.ScalarType.BYTES, e);
          } catch (e) {
            let t = 'cannot decode message google.protobuf.BytesValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
          }
          return this;
        }
        static fromBinary(e, t) {
          return new T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(T, e, t);
        }
      }
      t.BytesValue = T, T.runtime = o.proto3, T.typeName = "google.protobuf.BytesValue", T.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
      }]), T.fieldWrapper = {
        wrapField: e => new T({
          value: e
        }),
        unwrapField: e => e.value
      };
    },
    629(e, t) {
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
            a = !(o >>> 7 == 0 && 0 == t),
            s = 255 & (a ? 128 | o : o);
          if (n.push(s), !a) return;
        }
        const r = e >>> 28 & 15 | (7 & t) << 4,
          o = !!(t >> 3);
        if (n.push(255 & (o ? 128 | r : r)), o) {
          for (let e = 3; e < 31; e += 7) {
            const r = t >>> e,
              o = !(r >>> 7 == 0),
              a = 255 & (o ? 128 | r : r);
            if (n.push(a), !o) return;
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
        let a = (16777215 & e) + 6777216 * r + 6710656 * o,
          i = r + 8147497 * o,
          l = 2 * o;
        const u = 1e7;
        return a >= u && (i += Math.floor(a / u), a %= u), i >= u && (l += Math.floor(i / u), i %= u), l.toString() + s(i) + s(a);
      }
      function o(e, t) {
        return {
          lo: 0 | e,
          hi: 0 | t
        };
      }
      function a(e, t) {
        return t = ~t, e ? e = 1 + ~e : t += 1, o(e, t);
      }
      t.int64FromString = function (e) {
        const t = "-" === e[0];
        t && (e = e.slice(1));
        const r = 1e6;
        let s = 0,
          i = 0;
        function l(t, o) {
          const a = Number(e.slice(t, o));
          i *= r, s = s * r + a, s >= n && (i += s / n | 0, s %= n);
        }
        return l(-24, -18), l(-18, -12), l(-12, -6), l(-6), t ? a(s, i) : o(s, i);
      }, t.int64ToString = function (e, t) {
        let n = o(e, t);
        const s = 2147483648 & n.hi;
        s && (n = a(n.lo, n.hi));
        const i = r(n.lo, n.hi);
        return s ? "-" + i : i;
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
    507(e, t, n) {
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
      var a = n(100);
      Object.defineProperty(t, "proto3", {
        enumerable: !0,
        get: function () {
          return a.proto3;
        }
      });
      var s = n(99);
      Object.defineProperty(t, "proto2", {
        enumerable: !0,
        get: function () {
          return s.proto2;
        }
      });
      var i = n(67);
      Object.defineProperty(t, "protoDouble", {
        enumerable: !0,
        get: function () {
          return i.protoDouble;
        }
      });
      var l = n(727);
      Object.defineProperty(t, "protoInt64", {
        enumerable: !0,
        get: function () {
          return l.protoInt64;
        }
      });
      var u = n(625);
      Object.defineProperty(t, "protoBase64", {
        enumerable: !0,
        get: function () {
          return u.protoBase64;
        }
      });
      var c = n(867);
      Object.defineProperty(t, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return c.protoDelimited;
        }
      });
      var m = n(667);
      Object.defineProperty(t, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return m.codegenInfo;
        }
      });
      var p = n(228);
      Object.defineProperty(t, "Message", {
        enumerable: !0,
        get: function () {
          return p.Message;
        }
      });
      var d = n(457);
      Object.defineProperty(t, "isMessage", {
        enumerable: !0,
        get: function () {
          return d.isMessage;
        }
      });
      var f = n(411);
      Object.defineProperty(t, "LongType", {
        enumerable: !0,
        get: function () {
          return f.LongType;
        }
      }), Object.defineProperty(t, "ScalarType", {
        enumerable: !0,
        get: function () {
          return f.ScalarType;
        }
      });
      var T = n(212);
      Object.defineProperty(t, "getExtension", {
        enumerable: !0,
        get: function () {
          return T.getExtension;
        }
      }), Object.defineProperty(t, "setExtension", {
        enumerable: !0,
        get: function () {
          return T.setExtension;
        }
      }), Object.defineProperty(t, "hasExtension", {
        enumerable: !0,
        get: function () {
          return T.hasExtension;
        }
      }), Object.defineProperty(t, "clearExtension", {
        enumerable: !0,
        get: function () {
          return T.clearExtension;
        }
      });
      var g = n(773);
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
      var E = n(526);
      Object.defineProperty(t, "WireType", {
        enumerable: !0,
        get: function () {
          return E.WireType;
        }
      }), Object.defineProperty(t, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return E.BinaryWriter;
        }
      }), Object.defineProperty(t, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return E.BinaryReader;
        }
      });
      var y = n(920);
      Object.defineProperty(t, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return y.createDescriptorSet;
        }
      });
      var h = n(355);
      Object.defineProperty(t, "createRegistry", {
        enumerable: !0,
        get: function () {
          return h.createRegistry;
        }
      }), Object.defineProperty(t, "createMutableRegistry", {
        enumerable: !0,
        get: function () {
          return h.createMutableRegistry;
        }
      });
      var N = n(452);
      Object.defineProperty(t, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return N.createRegistryFromDescriptors;
        }
      });
      var _ = n(825);
      Object.defineProperty(t, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return _.toPlainMessage;
        }
      }), o(n(115), t), o(n(756), t), o(n(262), t), o(n(939), t), o(n(492), t), o(n(723), t), o(n(559), t), o(n(827), t), o(n(779), t), o(n(847), t), o(n(948), t), o(n(996), t);
    },
    457(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.isMessage = void 0;
      const r = n(228);
      t.isMessage = function (e, t) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(r.Message.prototype).every(t => t in e && "function" == typeof e[t])) return !1;
        const n = e.getType();
        return null !== n && "function" == typeof n && "typeName" in n && "string" == typeof n.typeName && (void 0 === t || n.typeName == t.typeName);
      };
    },
    228(e, t) {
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
    401(e, t) {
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
    52(e, t, n) {
      t.makeBinaryFormat = void 0;
      const r = n(526),
        o = n(721),
        a = n(498),
        s = n(401),
        i = n(554),
        l = n(411),
        u = n(457),
        c = Symbol("@bufbuild/protobuf/unknown-fields"),
        m = {
          readUnknownFields: !0,
          readerFactory: e => new r.BinaryReader(e)
        },
        p = {
          writeUnknownFields: !0,
          writerFactory: () => new r.BinaryWriter()
        };
      function d(e) {
        return e ? Object.assign(Object.assign({}, m), e) : m;
      }
      function f(e) {
        return e ? Object.assign(Object.assign({}, p), e) : p;
      }
      function T(e, t, n, o, s) {
        let {
          repeated: i,
          localName: c
        } = n;
        switch (n.oneof && ((e = e[n.oneof.localName]).case != c && delete e.value, e.case = c, c = "value"), n.kind) {
          case "scalar":
          case "enum":
            const m = "enum" == n.kind ? l.ScalarType.INT32 : n.T;
            let p = y;
            if ("scalar" == n.kind && n.L > 0 && (p = E), i) {
              let n = e[c];
              if (o == r.WireType.LengthDelimited && m != l.ScalarType.STRING && m != l.ScalarType.BYTES) {
                let e = t.uint32() + t.pos;
                for (; t.pos < e;) n.push(p(t, m));
              } else n.push(p(t, m));
            } else e[c] = p(t, m);
            break;
          case "message":
            const d = n.T;
            i ? e[c].push(g(t, new d(), s, n)) : (0, u.isMessage)(e[c]) ? g(t, e[c], s, n) : (e[c] = g(t, new d(), s, n), !d.fieldWrapper || n.oneof || n.repeated || (e[c] = d.fieldWrapper.unwrapField(e[c])));
            break;
          case "map":
            let [f, T] = function (e, t, n) {
              const r = t.uint32(),
                o = t.pos + r;
              let s, i;
              for (; t.pos < o;) {
                const [r] = t.tag();
                switch (r) {
                  case 1:
                    s = y(t, e.K);
                    break;
                  case 2:
                    switch (e.V.kind) {
                      case "scalar":
                        i = y(t, e.V.T);
                        break;
                      case "enum":
                        i = t.int32();
                        break;
                      case "message":
                        i = g(t, new e.V.T(), n, void 0);
                    }
                }
              }
              void 0 === s && (s = (0, a.scalarZeroValue)(e.K, l.LongType.BIGINT));
              "string" != typeof s && "number" != typeof s && (s = s.toString());
              if (void 0 === i) switch (e.V.kind) {
                case "scalar":
                  i = (0, a.scalarZeroValue)(e.V.T, l.LongType.BIGINT);
                  break;
                case "enum":
                  i = e.V.T.values[0].no;
                  break;
                case "message":
                  i = new e.V.T();
              }
              return [s, i];
            }(n, t, s);
            e[c][f] = T;
        }
      }
      function g(e, t, n, r) {
        const o = t.getType().runtime.bin,
          a = null == r ? void 0 : r.delimited;
        return o.readMessage(t, e, a ? r.no : e.uint32(), n, a), t;
      }
      function E(e, t) {
        const n = y(e, t);
        return "bigint" == typeof n ? n.toString() : n;
      }
      function y(e, t) {
        switch (t) {
          case l.ScalarType.STRING:
            return e.string();
          case l.ScalarType.BOOL:
            return e.bool();
          case l.ScalarType.DOUBLE:
            return e.double();
          case l.ScalarType.FLOAT:
            return e.float();
          case l.ScalarType.INT32:
            return e.int32();
          case l.ScalarType.INT64:
            return e.int64();
          case l.ScalarType.UINT64:
            return e.uint64();
          case l.ScalarType.FIXED64:
            return e.fixed64();
          case l.ScalarType.BYTES:
            return e.bytes();
          case l.ScalarType.FIXED32:
            return e.fixed32();
          case l.ScalarType.SFIXED32:
            return e.sfixed32();
          case l.ScalarType.SFIXED64:
            return e.sfixed64();
          case l.ScalarType.SINT64:
            return e.sint64();
          case l.ScalarType.UINT32:
            return e.uint32();
          case l.ScalarType.SINT32:
            return e.sint32();
        }
      }
      function h(e, t, n, o) {
        (0, s.assert)(void 0 !== t);
        const a = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let i = "enum" == e.kind ? l.ScalarType.INT32 : e.T;
            if (a) {
              if ((0, s.assert)(Array.isArray(t)), e.packed) !function (e, t, n, o) {
                if (!o.length) return;
                e.tag(n, r.WireType.LengthDelimited).fork();
                let [, a] = S(t);
                for (let t = 0; t < o.length; t++) e[a](o[t]);
                e.join();
              }(n, i, e.no, t);else for (const r of t) I(n, i, e.no, r);
            } else I(n, i, e.no, t);
            break;
          case "message":
            if (a) {
              (0, s.assert)(Array.isArray(t));
              for (const r of t) _(n, o, e, r);
            } else _(n, o, e, t);
            break;
          case "map":
            (0, s.assert)("object" == typeof t && null != t);
            for (const [r, a] of Object.entries(t)) N(n, o, e, r, a);
        }
      }
      function N(e, t, n, o, a) {
        e.tag(n.no, r.WireType.LengthDelimited), e.fork();
        let i = o;
        switch (n.K) {
          case l.ScalarType.INT32:
          case l.ScalarType.FIXED32:
          case l.ScalarType.UINT32:
          case l.ScalarType.SFIXED32:
          case l.ScalarType.SINT32:
            i = Number.parseInt(o);
            break;
          case l.ScalarType.BOOL:
            (0, s.assert)("true" == o || "false" == o), i = "true" == o;
        }
        switch (I(e, n.K, 1, i), n.V.kind) {
          case "scalar":
            I(e, n.V.T, 2, a);
            break;
          case "enum":
            I(e, l.ScalarType.INT32, 2, a);
            break;
          case "message":
            (0, s.assert)(void 0 !== a), e.tag(2, r.WireType.LengthDelimited).bytes(a.toBinary(t));
        }
        e.join();
      }
      function _(e, t, n, a) {
        const s = (0, o.wrapField)(n.T, a);
        n.delimited ? e.tag(n.no, r.WireType.StartGroup).raw(s.toBinary(t)).tag(n.no, r.WireType.EndGroup) : e.tag(n.no, r.WireType.LengthDelimited).bytes(s.toBinary(t));
      }
      function I(e, t, n, r) {
        (0, s.assert)(void 0 !== r);
        let [o, a] = S(t);
        e.tag(n, o)[a](r);
      }
      function S(e) {
        let t = r.WireType.Varint;
        switch (e) {
          case l.ScalarType.BYTES:
          case l.ScalarType.STRING:
            t = r.WireType.LengthDelimited;
            break;
          case l.ScalarType.DOUBLE:
          case l.ScalarType.FIXED64:
          case l.ScalarType.SFIXED64:
            t = r.WireType.Bit64;
            break;
          case l.ScalarType.FIXED32:
          case l.ScalarType.SFIXED32:
          case l.ScalarType.FLOAT:
            t = r.WireType.Bit32;
        }
        return [t, l.ScalarType[e].toLowerCase()];
      }
      t.makeBinaryFormat = function () {
        return {
          makeReadOptions: d,
          makeWriteOptions: f,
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
          readMessage(e, t, n, o, a) {
            const s = e.getType(),
              i = a ? t.len : t.pos + n;
            let l, u;
            for (; t.pos < i && ([l, u] = t.tag(), !0 !== a || u != r.WireType.EndGroup);) {
              const n = s.fields.find(l);
              if (n) T(e, t, n, u, o);else {
                const n = t.skip(u, l);
                o.readUnknownFields && this.onUnknownField(e, l, u, n);
              }
            }
            if (a && (u != r.WireType.EndGroup || l !== n)) throw new Error("invalid end group tag");
          },
          readField: T,
          writeMessage(e, t, n) {
            const r = e.getType();
            for (const o of r.fields.byNumber()) {
              if (!(0, i.isFieldSet)(o, e)) {
                if (o.req) throw new Error(`cannot encode field ${r.typeName}.${o.name} to binary: required field not set`);
                continue;
              }
              h(o, o.oneof ? e[o.oneof.localName].value : e[o.localName], t, n);
            }
            return n.writeUnknownFields && this.writeUnknownFields(e, t), t;
          },
          writeField(e, t, n, r) {
            void 0 !== t && h(e, t, n, r);
          }
        };
      };
    },
    586(e, t, n) {
      t.makeEnum = t.makeEnumType = t.setEnumType = t.getEnumType = void 0;
      const r = n(401),
        o = Symbol("@bufbuild/protobuf/enum-type"),
        a = new WeakMap();
      function s(e, t, n, r) {
        a.set(e, {
          typeName: t,
          values: n,
          opt: r
        }), void 0 !== e[o] && delete e[o];
      }
      function i(e, t, n) {
        const r = Object.create(null),
          o = Object.create(null),
          a = [];
        for (const e of t) {
          const t = l(e);
          a.push(t), r[e.name] = t, o[e.no] = t;
        }
        return {
          typeName: e,
          values: a,
          findName: e => r[e],
          findNumber: e => o[e]
        };
      }
      function l(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      t.getEnumType = function (e) {
        const t = function (e) {
          const t = e[o];
          if (t) return t;
          const n = a.get(e);
          if (!n) return;
          const r = i(n.typeName, n.values.map(t => ({
            no: t.no,
            name: t.name,
            localName: e[t.no]
          })), n.opt);
          return e[o] = r, a.delete(e), r;
        }(e);
        return (0, r.assert)(t, "missing enum type on enum object"), t;
      }, t.setEnumType = s, t.makeEnumType = i, t.makeEnum = function (e, t, n) {
        const r = {};
        for (const e of t) {
          const t = l(e);
          r[t.localName] = t.no, r[t.no] = t.localName;
        }
        return s(r, e, t, n), r;
      };
    }