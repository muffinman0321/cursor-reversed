9452(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.createRegistryFromDescriptors = void 0;
      const t = n(3401),
        s = n(4100),
        o = n(1099),
        r = n(2883),
        i = n(6847),
        m = n(7492),
        d = n(7262),
        l = n(5723),
        p = n(7559),
        c = n(4779),
        u = n(3586),
        T = n(2996),
        _ = n(8939),
        g = n(2920),
        k = n(3457),
        h = [d.Any, m.Duration, l.Empty, p.FieldMask, c.Struct, c.Value, c.ListValue, i.Timestamp, m.Duration, T.DoubleValue, T.FloatValue, T.Int64Value, T.Int32Value, T.UInt32Value, T.UInt64Value, T.BoolValue, T.StringValue, T.BytesValue],
        f = [(0, u.getEnumType)(c.NullValue)];
      function v(e, a) {
        var n;
        const s = {
          kind: e.fieldKind,
          no: e.number,
          name: e.name,
          jsonName: e.jsonName,
          delimited: e.proto.type == _.FieldDescriptorProto_Type.GROUP,
          repeated: e.repeated,
          packed: e.packed,
          oneof: null === (n = e.oneof) || void 0 === n ? void 0 : n.name,
          opt: e.optional,
          req: e.proto.label === _.FieldDescriptorProto_Label.REQUIRED
        };
        switch (e.fieldKind) {
          case "map":
            {
              let n;
              switch ((0, t.assert)("field" == e.kind), e.mapValue.kind) {
                case "scalar":
                  n = e.mapValue.scalar;
                  break;
                case "enum":
                  n = E(e.mapValue.enum, a, e);
                  break;
                case "message":
                  n = E(e.mapValue.message, a, e);
              }
              s.K = e.mapKey, s.V = {
                kind: e.mapValue.kind,
                T: n
              };
              break;
            }
          case "message":
            s.T = E(e.message, a, e);
            break;
          case "enum":
            s.T = E(e.enum, a, e), s.default = e.getDefaultValue();
            break;
          case "scalar":
            s.L = e.longType, s.T = e.scalar, s.default = e.getDefaultValue();
        }
        return s;
      }
      function E(e, a, n) {
        const s = "message" == e.kind ? a.findMessage(e.typeName) : a.findEnum(e.typeName);
        return (0, t.assert)(s, `${e.toString()}" for ${n.toString()} not found`), s;
      }
      a.createRegistryFromDescriptors = function (e, a = !0) {
        const n = e instanceof Uint8Array || (0, k.isMessage)(e, _.FileDescriptorSet) ? (0, g.createDescriptorSet)(e) : e,
          t = new Map(),
          i = new Map(),
          m = new Map(),
          d = new Map(),
          l = {};
        if (a) {
          for (const e of h) i.set(e.typeName, e);
          for (const e of f) t.set(e.typeName, e);
        }
        return {
          findEnum(e) {
            const a = t.get(e);
            if (a) return a;
            const i = n.enums.get(e);
            if (!i) return;
            const m = ("proto3" == i.file.syntax ? s.proto3 : o.proto2).makeEnumType(e, i.values.map(e => ({
              no: e.number,
              name: e.name,
              localName: (0, r.localName)(e)
            })), {});
            return t.set(e, m), m;
          },
          findMessage(e) {
            const a = i.get(e);
            if (a) return a;
            const t = n.messages.get(e);
            if (!t) return;
            const m = "proto3" == t.file.syntax ? s.proto3 : o.proto2,
              d = [],
              l = m.makeMessageType(e, () => d, {
                localName: (0, r.localName)(t)
              });
            i.set(e, l);
            for (const e of t.fields) d.push(v(e, this));
            return l;
          },
          findService(e) {
            const a = l[e];
            if (a) return a;
            const t = n.services.get(e);
            if (!t) return;
            const s = {};
            for (const e of t.methods) {
              const a = E(e.input, this, e),
                n = E(e.output, this, e);
              s[(0, r.localName)(e)] = {
                name: e.name,
                I: a,
                O: n,
                kind: e.methodKind,
                idempotency: e.idempotency
              };
            }
            return l[e] = {
              typeName: t.typeName,
              methods: s
            };
          },
          findExtensionFor(e, a) {
            var t;
            if (!n.messages.has(e)) return;
            let s = d.get(e);
            if (!s) {
              s = new Map(), d.set(e, s);
              for (const a of n.extensions.values()) a.extendee.typeName == e && s.set(a.number, a);
            }
            const o = null === (t = d.get(e)) || void 0 === t ? void 0 : t.get(a);
            return o ? this.findExtension(o.typeName) : void 0;
          },
          findExtension(e) {
            const a = m.get(e);
            if (a) return a;
            const t = n.extensions.get(e);
            if (!t) return;
            const r = E(t.extendee, this, t),
              i = ("proto3" == t.file.syntax ? s.proto3 : o.proto2).makeExtension(e, r, v(t, this));
            return m.set(e, i), i;
          }
        };
      };
    },
    355(e, a) {
      "use strict";

      function n(...e) {
        const a = {},
          n = {},
          t = {},
          s = new Map(),
          o = new Map(),
          r = {
            findMessage: e => a[e],
            findEnum: e => n[e],
            findService: e => t[e],
            findExtensionFor(e, a) {
              var n, t;
              return null !== (t = null === (n = o.get(e)) || void 0 === n ? void 0 : n.get(a)) && void 0 !== t ? t : void 0;
            },
            findExtension(e) {
              var a;
              return null !== (a = s.get(e)) && void 0 !== a ? a : void 0;
            },
            add(e) {
              var r;
              if ("fields" in e) this.findMessage(e.typeName) || (a[e.typeName] = e, e.fields.list().forEach(i));else if ("methods" in e) {
                if (!this.findService(e.typeName)) {
                  t[e.typeName] = e;
                  for (const a of Object.values(e.methods)) this.add(a.I), this.add(a.O);
                }
              } else if ("extendee" in e) {
                if (!s.has(e.typeName)) {
                  s.set(e.typeName, e);
                  const a = e.extendee.typeName;
                  o.has(a) || o.set(a, new Map()), null === (r = o.get(a)) || void 0 === r || r.set(e.field.no, e), this.add(e.extendee), i(e.field);
                }
              } else n[e.typeName] = e;
            }
          };
        function i(e) {
          "message" == e.kind ? r.add(e.T) : "map" == e.kind && "message" == e.V.kind ? r.add(e.V.T) : "enum" == e.kind && r.add(e.T);
        }
        for (const a of e) r.add(a);
        return r;
      }
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.createMutableRegistry = a.createRegistry = void 0, a.createRegistry = function (...e) {
        const a = n(...e);
        return delete a.add, a;
      }, a.createMutableRegistry = n;
    },
    2212(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.hasExtension = a.clearExtension = a.setExtension = a.getExtension = void 0;
      const t = n(3401),
        s = n(5409);
      function o(e, a) {
        const n = e.getType();
        return a.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(e => e.no == a.field.no);
      }
      function r(e, a) {
        (0, t.assert)(e.extendee.typeName == a.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
      }
      a.getExtension = function (e, a, n) {
        r(a, e);
        const t = a.runtime.bin.makeReadOptions(n),
          o = (0, s.filterUnknownFields)(e.getType().runtime.bin.listUnknownFields(e), a.field),
          [i, m] = (0, s.createExtensionContainer)(a);
        for (const e of o) a.runtime.bin.readField(i, t.readerFactory(e.data), a.field, e.wireType, t);
        return m();
      }, a.setExtension = function (e, a, n, t) {
        r(a, e);
        const s = a.runtime.bin.makeReadOptions(t),
          i = a.runtime.bin.makeWriteOptions(t);
        if (o(e, a)) {
          const n = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != a.field.no);
          e.getType().runtime.bin.discardUnknownFields(e);
          for (const a of n) e.getType().runtime.bin.onUnknownField(e, a.no, a.wireType, a.data);
        }
        const m = i.writerFactory();
        let d = a.field;
        d.opt || d.repeated || "enum" != d.kind && "scalar" != d.kind || (d = Object.assign(Object.assign({}, a.field), {
          opt: !0
        })), a.runtime.bin.writeField(d, n, m, i);
        const l = s.readerFactory(m.finish());
        for (; l.pos < l.len;) {
          const [a, n] = l.tag(),
            t = l.skip(n, a);
          e.getType().runtime.bin.onUnknownField(e, a, n, t);
        }
      }, a.clearExtension = function (e, a) {
        if (r(a, e), o(e, a)) {
          const n = e.getType().runtime.bin,
            t = n.listUnknownFields(e).filter(e => e.no != a.field.no);
          n.discardUnknownFields(e);
          for (const a of t) n.onUnknownField(e, a.no, a.wireType, a.data);
        }
      }, a.hasExtension = o;
    },
    7262(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Any = void 0;
      const t = n(9228),
        s = n(4100);
      class o extends t.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var a;
          if ("" === this.typeUrl) return {};
          const n = this.typeUrlToName(this.typeUrl),
            t = null === (a = null == e ? void 0 : e.typeRegistry) || void 0 === a ? void 0 : a.findMessage(n);
          if (!t) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let s = t.fromBinary(this.value).toJson(e);
          return (n.startsWith("google.protobuf.") || null === s || Array.isArray(s) || "object" != typeof s) && (s = {
            value: s
          }), s["@type"] = this.typeUrl, s;
        }
        fromJson(e, a) {
          var n;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const t = e["@type"];
          if ("string" != typeof t || "" == t) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const s = this.typeUrlToName(t),
            o = null === (n = null == a ? void 0 : a.typeRegistry) || void 0 === n ? void 0 : n.findMessage(s);
          if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${t} is not in the type registry`);
          let r;
          if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) r = o.fromJson(e.value, a);else {
            const n = Object.assign({}, e);
            delete n["@type"], r = o.fromJson(n, a);
          }
          return this.packFrom(r), this;
        }
        packFrom(e) {
          this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
        }
        unpackTo(e) {
          return !!this.is(e.getType()) && (e.fromBinary(this.value), !0);
        }
        unpack(e) {
          if ("" === this.typeUrl) return;
          const a = e.findMessage(this.typeUrlToName(this.typeUrl));
          return a ? a.fromBinary(this.value) : void 0;
        }
        is(e) {
          if ("" === this.typeUrl) return !1;
          const a = this.typeUrlToName(this.typeUrl);
          let n = "";
          return n = "string" == typeof e ? e : e.typeName, a === n;
        }
        typeNameToUrl(e) {
          return `type.googleapis.com/${e}`;
        }
        typeUrlToName(e) {
          if (!e.length) throw new Error(`invalid type url: ${e}`);
          const a = e.lastIndexOf("/"),
            n = a >= 0 ? e.substring(a + 1) : e;
          if (!n.length) throw new Error(`invalid type url: ${e}`);
          return n;
        }
        static pack(e) {
          const a = new o();
          return a.packFrom(e), a;
        }
        static fromBinary(e, a) {
          return new o().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new o().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new o().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto3.util.equals(o, e, a);
        }
      }
      a.Any = o, o.runtime = s.proto3, o.typeName = "google.protobuf.Any", o.fields = s.proto3.util.newFieldList(() => [{
        no: 1,
        name: "type_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
      }]);
    },
    756(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Mixin = a.Method = a.Api = void 0;
      const t = n(9228),
        s = n(948),
        o = n(827),
        r = n(4100);
      class i extends t.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = s.Syntax.PROTO2, r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(i, e, a);
        }
      }
      a.Api = i, i.runtime = r.proto3, i.typeName = "google.protobuf.Api", i.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "methods",
        kind: "message",
        T: m,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: s.Option,
        repeated: !0
      }, {
        no: 4,
        name: "version",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "source_context",
        kind: "message",
        T: o.SourceContext
      }, {
        no: 6,
        name: "mixins",
        kind: "message",
        T: d,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: r.proto3.getEnumType(s.Syntax)
      }]);
      class m extends t.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = s.Syntax.PROTO2, r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(m, e, a);
        }
      }
      a.Method = m, m.runtime = r.proto3, m.typeName = "google.protobuf.Method", m.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "request_type_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "request_streaming",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "response_type_url",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "response_streaming",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "options",
        kind: "message",
        T: s.Option,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: r.proto3.getEnumType(s.Syntax)
      }]);
      class d extends t.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(d, e, a);
        }
      }
      a.Mixin = d, d.runtime = r.proto3, d.typeName = "google.protobuf.Mixin", d.fields = r.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "root",
        kind: "scalar",
        T: 9
      }]);
    },
    115(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.CodeGeneratorResponse_File = a.CodeGeneratorResponse_Feature = a.CodeGeneratorResponse = a.CodeGeneratorRequest = a.Version = void 0;
      const t = n(9228),
        s = n(1099),
        o = n(8939);
      class r extends t.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new r().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new r().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new r().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(r, e, a);
        }
      }
      a.Version = r, r.runtime = s.proto2, r.typeName = "google.protobuf.compiler.Version", r.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "major",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "minor",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "patch",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "suffix",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
      class i extends t.Message {
        constructor(e) {
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(i, e, a);
        }
      }
      a.CodeGeneratorRequest = i, i.runtime = s.proto2, i.typeName = "google.protobuf.compiler.CodeGeneratorRequest", i.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "file_to_generate",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "parameter",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 15,
        name: "proto_file",
        kind: "message",
        T: o.FileDescriptorProto,
        repeated: !0
      }, {
        no: 17,
        name: "source_file_descriptors",
        kind: "message",
        T: o.FileDescriptorProto,
        repeated: !0
      }, {
        no: 3,
        name: "compiler_version",
        kind: "message",
        T: r,
        opt: !0
      }]);
      class m extends t.Message {
        constructor(e) {
          super(), this.file = [], s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(m, e, a);
        }
      }
      var d;
      a.CodeGeneratorResponse = m, m.runtime = s.proto2, m.typeName = "google.protobuf.compiler.CodeGeneratorResponse", m.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "supported_features",
        kind: "scalar",
        T: 4,
        opt: !0
      }, {
        no: 3,
        name: "minimum_edition",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "maximum_edition",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 15,
        name: "file",
        kind: "message",
        T: l,
        repeated: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS";
      }(d || (a.CodeGeneratorResponse_Feature = d = {})), s.proto2.util.setEnumType(d, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class l extends t.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(l, e, a);
        }
      }
      a.CodeGeneratorResponse_File = l, l.runtime = s.proto2, l.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", l.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "insertion_point",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 15,
        name: "content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "generated_code_info",
        kind: "message",
        T: o.GeneratedCodeInfo,
        opt: !0
      }]);
    }