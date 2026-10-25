996(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.BytesValue = n.StringValue = n.BoolValue = n.UInt32Value = n.Int32Value = n.UInt64Value = n.Int64Value = n.FloatValue = n.DoubleValue = void 0;
      const a = t(228),
        r = t(100),
        o = t(411),
        s = t(727);
      class i extends a.Message {
        constructor(e) {
          super(), this.value = 0, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.DOUBLE, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.DOUBLE, e);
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
          return r.proto3.util.equals(i, e, n);
        }
      }
      n.DoubleValue = i, i.runtime = r.proto3, i.typeName = "google.protobuf.DoubleValue", i.fields = r.proto3.util.newFieldList(() => [{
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
      class l extends a.Message {
        constructor(e) {
          super(), this.value = 0, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.FLOAT, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.FLOAT, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.FloatValue from JSON"';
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
          return r.proto3.util.equals(l, e, n);
        }
      }
      n.FloatValue = l, l.runtime = r.proto3, l.typeName = "google.protobuf.FloatValue", l.fields = r.proto3.util.newFieldList(() => [{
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
      class c extends a.Message {
        constructor(e) {
          super(), this.value = s.protoInt64.zero, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.INT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.INT64, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.Int64Value from JSON"';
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
          return r.proto3.util.equals(c, e, n);
        }
      }
      n.Int64Value = c, c.runtime = r.proto3, c.typeName = "google.protobuf.Int64Value", c.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
      }]), c.fieldWrapper = {
        wrapField: e => new c({
          value: e
        }),
        unwrapField: e => e.value
      };
      class m extends a.Message {
        constructor(e) {
          super(), this.value = s.protoInt64.zero, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.UINT64, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.UINT64, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.UInt64Value from JSON"';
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
          return r.proto3.util.equals(m, e, n);
        }
      }
      n.UInt64Value = m, m.runtime = r.proto3, m.typeName = "google.protobuf.UInt64Value", m.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
      }]), m.fieldWrapper = {
        wrapField: e => new m({
          value: e
        }),
        unwrapField: e => e.value
      };
      class u extends a.Message {
        constructor(e) {
          super(), this.value = 0, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.INT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.INT32, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.Int32Value from JSON"';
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
          return r.proto3.util.equals(u, e, n);
        }
      }
      n.Int32Value = u, u.runtime = r.proto3, u.typeName = "google.protobuf.Int32Value", u.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
      }]), u.fieldWrapper = {
        wrapField: e => new u({
          value: e
        }),
        unwrapField: e => e.value
      };
      class d extends a.Message {
        constructor(e) {
          super(), this.value = 0, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.UINT32, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.UINT32, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.UInt32Value from JSON"';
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
          return r.proto3.util.equals(d, e, n);
        }
      }
      n.UInt32Value = d, d.runtime = r.proto3, d.typeName = "google.protobuf.UInt32Value", d.fields = r.proto3.util.newFieldList(() => [{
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
      class p extends a.Message {
        constructor(e) {
          super(), this.value = !1, r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.BOOL, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.BOOL, e);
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
          return r.proto3.util.equals(p, e, n);
        }
      }
      n.BoolValue = p, p.runtime = r.proto3, p.typeName = "google.protobuf.BoolValue", p.fields = r.proto3.util.newFieldList(() => [{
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
      class f extends a.Message {
        constructor(e) {
          super(), this.value = "", r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.STRING, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.STRING, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.StringValue from JSON"';
            throw e instanceof Error && e.message.length > 0 && (n += `: ${e.message}`), new Error(n);
          }
          return this;
        }
        static fromBinary(e, n) {
          return new f().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new f().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new f().fromJsonString(e, n);
        }
        static equals(e, n) {
          return r.proto3.util.equals(f, e, n);
        }
      }
      n.StringValue = f, f.runtime = r.proto3, f.typeName = "google.protobuf.StringValue", f.fields = r.proto3.util.newFieldList(() => [{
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
      class T extends a.Message {
        constructor(e) {
          super(), this.value = new Uint8Array(0), r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          return r.proto3.json.writeScalar(o.ScalarType.BYTES, this.value, !0);
        }
        fromJson(e, n) {
          try {
            this.value = r.proto3.json.readScalar(o.ScalarType.BYTES, e);
          } catch (e) {
            let n = 'cannot decode message google.protobuf.BytesValue from JSON"';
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
          return r.proto3.util.equals(T, e, n);
        }
      }
      n.BytesValue = T, T.runtime = r.proto3, T.typeName = "google.protobuf.BytesValue", T.fields = r.proto3.util.newFieldList(() => [{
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
    629(e, n) {
      n.varint32read = n.varint32write = n.uInt64ToString = n.int64ToString = n.int64FromString = n.varint64write = n.varint64read = void 0, n.varint64read = function () {
        let e = 0,
          n = 0;
        for (let t = 0; t < 28; t += 7) {
          let a = this.buf[this.pos++];
          if (e |= (127 & a) << t, !(128 & a)) return this.assertBounds(), [e, n];
        }
        let t = this.buf[this.pos++];
        if (e |= (15 & t) << 28, n = (112 & t) >> 4, !(128 & t)) return this.assertBounds(), [e, n];
        for (let t = 3; t <= 31; t += 7) {
          let a = this.buf[this.pos++];
          if (n |= (127 & a) << t, !(128 & a)) return this.assertBounds(), [e, n];
        }
        throw new Error("invalid varint");
      }, n.varint64write = function (e, n, t) {
        for (let a = 0; a < 28; a += 7) {
          const r = e >>> a,
            o = !(r >>> 7 == 0 && 0 == n),
            s = 255 & (o ? 128 | r : r);
          if (t.push(s), !o) return;
        }
        const a = e >>> 28 & 15 | (7 & n) << 4,
          r = !!(n >> 3);
        if (t.push(255 & (r ? 128 | a : a)), r) {
          for (let e = 3; e < 31; e += 7) {
            const a = n >>> e,
              r = !(a >>> 7 == 0),
              o = 255 & (r ? 128 | a : a);
            if (t.push(o), !r) return;
          }
          t.push(n >>> 31 & 1);
        }
      };
      const t = 4294967296;
      function a(e, n) {
        if ({
          lo: e,
          hi: n
        } = function (e, n) {
          return {
            lo: e >>> 0,
            hi: n >>> 0
          };
        }(e, n), n <= 2097151) return String(t * n + e);
        const a = 16777215 & (e >>> 24 | n << 8),
          r = n >> 16 & 65535;
        let o = (16777215 & e) + 6777216 * a + 6710656 * r,
          i = a + 8147497 * r,
          l = 2 * r;
        const c = 1e7;
        return o >= c && (i += Math.floor(o / c), o %= c), i >= c && (l += Math.floor(i / c), i %= c), l.toString() + s(i) + s(o);
      }
      function r(e, n) {
        return {
          lo: 0 | e,
          hi: 0 | n
        };
      }
      function o(e, n) {
        return n = ~n, e ? e = 1 + ~e : n += 1, r(e, n);
      }
      n.int64FromString = function (e) {
        const n = "-" === e[0];
        n && (e = e.slice(1));
        const a = 1e6;
        let s = 0,
          i = 0;
        function l(n, r) {
          const o = Number(e.slice(n, r));
          i *= a, s = s * a + o, s >= t && (i += s / t | 0, s %= t);
        }
        return l(-24, -18), l(-18, -12), l(-12, -6), l(-6), n ? o(s, i) : r(s, i);
      }, n.int64ToString = function (e, n) {
        let t = r(e, n);
        const s = 2147483648 & t.hi;
        s && (t = o(t.lo, t.hi));
        const i = a(t.lo, t.hi);
        return s ? "-" + i : i;
      }, n.uInt64ToString = a;
      const s = e => {
        const n = String(e);
        return "0000000".slice(n.length) + n;
      };
      n.varint32write = function (e, n) {
        if (e >= 0) {
          for (; e > 127;) n.push(127 & e | 128), e >>>= 7;
          n.push(e);
        } else {
          for (let t = 0; t < 9; t++) n.push(127 & e | 128), e >>= 7;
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
    507(e, n, t) {
      var a = this && this.__createBinding || (Object.create ? function (e, n, t, a) {
          void 0 === a && (a = t);
          var r = Object.getOwnPropertyDescriptor(n, t);
          r && !("get" in r ? !n.__esModule : r.writable || r.configurable) || (r = {
            enumerable: !0,
            get: function () {
              return n[t];
            }
          }), Object.defineProperty(e, a, r);
        } : function (e, n, t, a) {
          void 0 === a && (a = t), e[a] = n[t];
        }),
        r = this && this.__exportStar || function (e, n) {
          for (var t in e) "default" === t || Object.prototype.hasOwnProperty.call(n, t) || a(n, e, t);
        };
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.toPlainMessage = n.createRegistryFromDescriptors = n.createMutableRegistry = n.createRegistry = n.createDescriptorSet = n.BinaryReader = n.BinaryWriter = n.WireType = n.MethodIdempotency = n.MethodKind = n.clearExtension = n.hasExtension = n.setExtension = n.getExtension = n.ScalarType = n.LongType = n.isMessage = n.Message = n.codegenInfo = n.protoDelimited = n.protoBase64 = n.protoInt64 = n.protoDouble = n.proto2 = n.proto3 = void 0;
      var o = t(100);
      Object.defineProperty(n, "proto3", {
        enumerable: !0,
        get: function () {
          return o.proto3;
        }
      });
      var s = t(99);
      Object.defineProperty(n, "proto2", {
        enumerable: !0,
        get: function () {
          return s.proto2;
        }
      });
      var i = t(67);
      Object.defineProperty(n, "protoDouble", {
        enumerable: !0,
        get: function () {
          return i.protoDouble;
        }
      });
      var l = t(727);
      Object.defineProperty(n, "protoInt64", {
        enumerable: !0,
        get: function () {
          return l.protoInt64;
        }
      });
      var c = t(625);
      Object.defineProperty(n, "protoBase64", {
        enumerable: !0,
        get: function () {
          return c.protoBase64;
        }
      });
      var m = t(867);
      Object.defineProperty(n, "protoDelimited", {
        enumerable: !0,
        get: function () {
          return m.protoDelimited;
        }
      });
      var u = t(667);
      Object.defineProperty(n, "codegenInfo", {
        enumerable: !0,
        get: function () {
          return u.codegenInfo;
        }
      });
      var d = t(228);
      Object.defineProperty(n, "Message", {
        enumerable: !0,
        get: function () {
          return d.Message;
        }
      });
      var p = t(457);
      Object.defineProperty(n, "isMessage", {
        enumerable: !0,
        get: function () {
          return p.isMessage;
        }
      });
      var f = t(411);
      Object.defineProperty(n, "LongType", {
        enumerable: !0,
        get: function () {
          return f.LongType;
        }
      }), Object.defineProperty(n, "ScalarType", {
        enumerable: !0,
        get: function () {
          return f.ScalarType;
        }
      });
      var T = t(212);
      Object.defineProperty(n, "getExtension", {
        enumerable: !0,
        get: function () {
          return T.getExtension;
        }
      }), Object.defineProperty(n, "setExtension", {
        enumerable: !0,
        get: function () {
          return T.setExtension;
        }
      }), Object.defineProperty(n, "hasExtension", {
        enumerable: !0,
        get: function () {
          return T.hasExtension;
        }
      }), Object.defineProperty(n, "clearExtension", {
        enumerable: !0,
        get: function () {
          return T.clearExtension;
        }
      });
      var g = t(773);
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
      var _ = t(526);
      Object.defineProperty(n, "WireType", {
        enumerable: !0,
        get: function () {
          return _.WireType;
        }
      }), Object.defineProperty(n, "BinaryWriter", {
        enumerable: !0,
        get: function () {
          return _.BinaryWriter;
        }
      }), Object.defineProperty(n, "BinaryReader", {
        enumerable: !0,
        get: function () {
          return _.BinaryReader;
        }
      });
      var y = t(920);
      Object.defineProperty(n, "createDescriptorSet", {
        enumerable: !0,
        get: function () {
          return y.createDescriptorSet;
        }
      });
      var h = t(355);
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
      var E = t(452);
      Object.defineProperty(n, "createRegistryFromDescriptors", {
        enumerable: !0,
        get: function () {
          return E.createRegistryFromDescriptors;
        }
      });
      var k = t(825);
      Object.defineProperty(n, "toPlainMessage", {
        enumerable: !0,
        get: function () {
          return k.toPlainMessage;
        }
      }), r(t(115), n), r(t(756), n), r(t(262), n), r(t(939), n), r(t(492), n), r(t(723), n), r(t(559), n), r(t(827), n), r(t(779), n), r(t(847), n), r(t(948), n), r(t(996), n);
    },
    457(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.isMessage = void 0;
      const a = t(228);
      n.isMessage = function (e, n) {
        if (null === e || "object" != typeof e) return !1;
        if (!Object.getOwnPropertyNames(a.Message.prototype).every(n => n in e && "function" == typeof e[n])) return !1;
        const t = e.getType();
        return null !== t && "function" == typeof t && "typeName" in t && "string" == typeof t.typeName && (void 0 === n || t.typeName == n.typeName);
      };
    },
    228(e, n) {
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
          const t = this.getType().runtime.bin,
            a = t.makeReadOptions(n);
          return t.readMessage(this, a.readerFactory(e), e.byteLength, a), this;
        }
        fromJson(e, n) {
          const t = this.getType(),
            a = t.runtime.json,
            r = a.makeReadOptions(n);
          return a.readMessage(t, e, r, this), this;
        }
        fromJsonString(e, n) {
          let t;
          try {
            t = JSON.parse(e);
          } catch (e) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
          }
          return this.fromJson(t, n);
        }
        toBinary(e) {
          const n = this.getType().runtime.bin,
            t = n.makeWriteOptions(e),
            a = t.writerFactory();
          return n.writeMessage(this, a, t), a.finish();
        }
        toJson(e) {
          const n = this.getType().runtime.json,
            t = n.makeWriteOptions(e);
          return n.writeMessage(this, t);
        }
        toJsonString(e) {
          var n;
          const t = this.toJson(e);
          return JSON.stringify(t, null, null !== (n = null == e ? void 0 : e.prettySpaces) && void 0 !== n ? n : 0);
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
    401(e, n) {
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
    52(e, n, t) {
      n.makeBinaryFormat = void 0;
      const a = t(526),
        r = t(721),
        o = t(498),
        s = t(401),
        i = t(554),
        l = t(411),
        c = t(457),
        m = Symbol("@bufbuild/protobuf/unknown-fields"),
        u = {
          readUnknownFields: !0,
          readerFactory: e => new a.BinaryReader(e)
        },
        d = {
          writeUnknownFields: !0,
          writerFactory: () => new a.BinaryWriter()
        };
      function p(e) {
        return e ? Object.assign(Object.assign({}, u), e) : u;
      }
      function f(e) {
        return e ? Object.assign(Object.assign({}, d), e) : d;
      }
      function T(e, n, t, r, s) {
        let {
          repeated: i,
          localName: m
        } = t;
        switch (t.oneof && ((e = e[t.oneof.localName]).case != m && delete e.value, e.case = m, m = "value"), t.kind) {
          case "scalar":
          case "enum":
            const u = "enum" == t.kind ? l.ScalarType.INT32 : t.T;
            let d = y;
            if ("scalar" == t.kind && t.L > 0 && (d = _), i) {
              let t = e[m];
              if (r == a.WireType.LengthDelimited && u != l.ScalarType.STRING && u != l.ScalarType.BYTES) {
                let e = n.uint32() + n.pos;
                for (; n.pos < e;) t.push(d(n, u));
              } else t.push(d(n, u));
            } else e[m] = d(n, u);
            break;
          case "message":
            const p = t.T;
            i ? e[m].push(g(n, new p(), s, t)) : (0, c.isMessage)(e[m]) ? g(n, e[m], s, t) : (e[m] = g(n, new p(), s, t), !p.fieldWrapper || t.oneof || t.repeated || (e[m] = p.fieldWrapper.unwrapField(e[m])));
            break;
          case "map":
            let [f, T] = function (e, n, t) {
              const a = n.uint32(),
                r = n.pos + a;
              let s, i;
              for (; n.pos < r;) {
                const [a] = n.tag();
                switch (a) {
                  case 1:
                    s = y(n, e.K);
                    break;
                  case 2:
                    switch (e.V.kind) {
                      case "scalar":
                        i = y(n, e.V.T);
                        break;
                      case "enum":
                        i = n.int32();
                        break;
                      case "message":
                        i = g(n, new e.V.T(), t, void 0);
                    }
                }
              }
              void 0 === s && (s = (0, o.scalarZeroValue)(e.K, l.LongType.BIGINT));
              "string" != typeof s && "number" != typeof s && (s = s.toString());
              if (void 0 === i) switch (e.V.kind) {
                case "scalar":
                  i = (0, o.scalarZeroValue)(e.V.T, l.LongType.BIGINT);
                  break;
                case "enum":
                  i = e.V.T.values[0].no;
                  break;
                case "message":
                  i = new e.V.T();
              }
              return [s, i];
            }(t, n, s);
            e[m][f] = T;
        }
      }
      function g(e, n, t, a) {
        const r = n.getType().runtime.bin,
          o = null == a ? void 0 : a.delimited;
        return r.readMessage(n, e, o ? a.no : e.uint32(), t, o), n;
      }
      function _(e, n) {
        const t = y(e, n);
        return "bigint" == typeof t ? t.toString() : t;
      }
      function y(e, n) {
        switch (n) {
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
      function h(e, n, t, r) {
        (0, s.assert)(void 0 !== n);
        const o = e.repeated;
        switch (e.kind) {
          case "scalar":
          case "enum":
            let i = "enum" == e.kind ? l.ScalarType.INT32 : e.T;
            if (o) {
              if ((0, s.assert)(Array.isArray(n)), e.packed) !function (e, n, t, r) {
                if (!r.length) return;
                e.tag(t, a.WireType.LengthDelimited).fork();
                let [, o] = S(n);
                for (let n = 0; n < r.length; n++) e[o](r[n]);
                e.join();
              }(t, i, e.no, n);else for (const a of n) N(t, i, e.no, a);
            } else N(t, i, e.no, n);
            break;
          case "message":
            if (o) {
              (0, s.assert)(Array.isArray(n));
              for (const a of n) k(t, r, e, a);
            } else k(t, r, e, n);
            break;
          case "map":
            (0, s.assert)("object" == typeof n && null != n);
            for (const [a, o] of Object.entries(n)) E(t, r, e, a, o);
        }
      }
      function E(e, n, t, r, o) {
        e.tag(t.no, a.WireType.LengthDelimited), e.fork();
        let i = r;
        switch (t.K) {
          case l.ScalarType.INT32:
          case l.ScalarType.FIXED32:
          case l.ScalarType.UINT32:
          case l.ScalarType.SFIXED32:
          case l.ScalarType.SINT32:
            i = Number.parseInt(r);
            break;
          case l.ScalarType.BOOL:
            (0, s.assert)("true" == r || "false" == r), i = "true" == r;
        }
        switch (N(e, t.K, 1, i), t.V.kind) {
          case "scalar":
            N(e, t.V.T, 2, o);
            break;
          case "enum":
            N(e, l.ScalarType.INT32, 2, o);
            break;
          case "message":
            (0, s.assert)(void 0 !== o), e.tag(2, a.WireType.LengthDelimited).bytes(o.toBinary(n));
        }
        e.join();
      }
      function k(e, n, t, o) {
        const s = (0, r.wrapField)(t.T, o);
        t.delimited ? e.tag(t.no, a.WireType.StartGroup).raw(s.toBinary(n)).tag(t.no, a.WireType.EndGroup) : e.tag(t.no, a.WireType.LengthDelimited).bytes(s.toBinary(n));
      }
      function N(e, n, t, a) {
        (0, s.assert)(void 0 !== a);
        let [r, o] = S(n);
        e.tag(t, r)[o](a);
      }
      function S(e) {
        let n = a.WireType.Varint;
        switch (e) {
          case l.ScalarType.BYTES:
          case l.ScalarType.STRING:
            n = a.WireType.LengthDelimited;
            break;
          case l.ScalarType.DOUBLE:
          case l.ScalarType.FIXED64:
          case l.ScalarType.SFIXED64:
            n = a.WireType.Bit64;
            break;
          case l.ScalarType.FIXED32:
          case l.ScalarType.SFIXED32:
          case l.ScalarType.FLOAT:
            n = a.WireType.Bit32;
        }
        return [n, l.ScalarType[e].toLowerCase()];
      }
      n.makeBinaryFormat = function () {
        return {
          makeReadOptions: p,
          makeWriteOptions: f,
          listUnknownFields(e) {
            var n;
            return null !== (n = e[m]) && void 0 !== n ? n : [];
          },
          discardUnknownFields(e) {
            delete e[m];
          },
          writeUnknownFields(e, n) {
            const t = e[m];
            if (t) for (const e of t) n.tag(e.no, e.wireType).raw(e.data);
          },
          onUnknownField(e, n, t, a) {
            const r = e;
            Array.isArray(r[m]) || (r[m] = []), r[m].push({
              no: n,
              wireType: t,
              data: a
            });
          },
          readMessage(e, n, t, r, o) {
            const s = e.getType(),
              i = o ? n.len : n.pos + t;
            let l, c;
            for (; n.pos < i && ([l, c] = n.tag(), !0 !== o || c != a.WireType.EndGroup);) {
              const t = s.fields.find(l);
              if (t) T(e, n, t, c, r);else {
                const t = n.skip(c, l);
                r.readUnknownFields && this.onUnknownField(e, l, c, t);
              }
            }
            if (o && (c != a.WireType.EndGroup || l !== t)) throw new Error("invalid end group tag");
          },
          readField: T,
          writeMessage(e, n, t) {
            const a = e.getType();
            for (const r of a.fields.byNumber()) {
              if (!(0, i.isFieldSet)(r, e)) {
                if (r.req) throw new Error(`cannot encode field ${a.typeName}.${r.name} to binary: required field not set`);
                continue;
              }
              h(r, r.oneof ? e[r.oneof.localName].value : e[r.localName], n, t);
            }
            return t.writeUnknownFields && this.writeUnknownFields(e, n), n;
          },
          writeField(e, n, t, a) {
            void 0 !== n && h(e, n, t, a);
          }
        };
      };
    },
    586(e, n, t) {
      n.makeEnum = n.makeEnumType = n.setEnumType = n.getEnumType = void 0;
      const a = t(401),
        r = Symbol("@bufbuild/protobuf/enum-type"),
        o = new WeakMap();
      function s(e, n, t, a) {
        o.set(e, {
          typeName: n,
          values: t,
          opt: a
        }), void 0 !== e[r] && delete e[r];
      }
      function i(e, n, t) {
        const a = Object.create(null),
          r = Object.create(null),
          o = [];
        for (const e of n) {
          const n = l(e);
          o.push(n), a[e.name] = n, r[e.no] = n;
        }
        return {
          typeName: e,
          values: o,
          findName: e => a[e],
          findNumber: e => r[e]
        };
      }
      function l(e) {
        return "localName" in e ? e : Object.assign(Object.assign({}, e), {
          localName: e.name
        });
      }
      n.getEnumType = function (e) {
        const n = function (e) {
          const n = e[r];
          if (n) return n;
          const t = o.get(e);
          if (!t) return;
          const a = i(t.typeName, t.values.map(n => ({
            no: n.no,
            name: n.name,
            localName: e[n.no]
          })), t.opt);
          return e[r] = a, o.delete(e), a;
        }(e);
        return (0, a.assert)(n, "missing enum type on enum object"), n;
      }, n.setEnumType = s, n.makeEnumType = i, n.makeEnum = function (e, n, t) {
        const a = {};
        for (const e of n) {
          const n = l(e);
          a[n.localName] = n.no, a[n.no] = n.localName;
        }
        return s(a, e, n, t), a;
      };
    }