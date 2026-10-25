2212(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.hasExtension = r.clearExtension = r.setExtension = r.getExtension = void 0;
      const n = e(3401),
        s = e(5409);
      function i(t, r) {
        const e = t.getType();
        return r.extendee.typeName === e.typeName && !!e.runtime.bin.listUnknownFields(t).find(t => t.no == r.field.no);
      }
      function o(t, r) {
        (0, n.assert)(t.extendee.typeName == r.getType().typeName, `extension ${t.typeName} can only be applied to message ${t.extendee.typeName}`);
      }
      r.getExtension = function (t, r, e) {
        o(r, t);
        const n = r.runtime.bin.makeReadOptions(e),
          i = (0, s.filterUnknownFields)(t.getType().runtime.bin.listUnknownFields(t), r.field),
          [a, u] = (0, s.createExtensionContainer)(r);
        for (const t of i) r.runtime.bin.readField(a, n.readerFactory(t.data), r.field, t.wireType, n);
        return u();
      }, r.setExtension = function (t, r, e, n) {
        o(r, t);
        const s = r.runtime.bin.makeReadOptions(n),
          a = r.runtime.bin.makeWriteOptions(n);
        if (i(t, r)) {
          const e = t.getType().runtime.bin.listUnknownFields(t).filter(t => t.no != r.field.no);
          t.getType().runtime.bin.discardUnknownFields(t);
          for (const r of e) t.getType().runtime.bin.onUnknownField(t, r.no, r.wireType, r.data);
        }
        const u = a.writerFactory();
        let c = r.field;
        c.opt || c.repeated || "enum" != c.kind && "scalar" != c.kind || (c = Object.assign(Object.assign({}, r.field), {
          opt: !0
        })), r.runtime.bin.writeField(c, e, u, a);
        const l = s.readerFactory(u.finish());
        for (; l.pos < l.len;) {
          const [r, e] = l.tag(),
            n = l.skip(e, r);
          t.getType().runtime.bin.onUnknownField(t, r, e, n);
        }
      }, r.clearExtension = function (t, r) {
        if (o(r, t), i(t, r)) {
          const e = t.getType().runtime.bin,
            n = e.listUnknownFields(t).filter(t => t.no != r.field.no);
          e.discardUnknownFields(t);
          for (const r of n) e.onUnknownField(t, r.no, r.wireType, r.data);
        }
      }, r.hasExtension = i;
    },
    7262(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Any = void 0;
      const n = e(9228),
        s = e(4100);
      class i extends n.Message {
        constructor(t) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), s.proto3.util.initPartial(t, this);
        }
        toJson(t) {
          var r;
          if ("" === this.typeUrl) return {};
          const e = this.typeUrlToName(this.typeUrl),
            n = null === (r = null == t ? void 0 : t.typeRegistry) || void 0 === r ? void 0 : r.findMessage(e);
          if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let s = n.fromBinary(this.value).toJson(t);
          return (e.startsWith("google.protobuf.") || null === s || Array.isArray(s) || "object" != typeof s) && (s = {
            value: s
          }), s["@type"] = this.typeUrl, s;
        }
        fromJson(t, r) {
          var e;
          if (null === t || Array.isArray(t) || "object" != typeof t) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === t ? "null" : Array.isArray(t) ? "array" : typeof t));
          if (0 == Object.keys(t).length) return this;
          const n = t["@type"];
          if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const s = this.typeUrlToName(n),
            i = null === (e = null == r ? void 0 : r.typeRegistry) || void 0 === e ? void 0 : e.findMessage(s);
          if (!i) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
          let o;
          if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(t, "value")) o = i.fromJson(t.value, r);else {
            const e = Object.assign({}, t);
            delete e["@type"], o = i.fromJson(e, r);
          }
          return this.packFrom(o), this;
        }
        packFrom(t) {
          this.value = t.toBinary(), this.typeUrl = this.typeNameToUrl(t.getType().typeName);
        }
        unpackTo(t) {
          return !!this.is(t.getType()) && (t.fromBinary(this.value), !0);
        }
        unpack(t) {
          if ("" === this.typeUrl) return;
          const r = t.findMessage(this.typeUrlToName(this.typeUrl));
          return r ? r.fromBinary(this.value) : void 0;
        }
        is(t) {
          if ("" === this.typeUrl) return !1;
          const r = this.typeUrlToName(this.typeUrl);
          let e = "";
          return e = "string" == typeof t ? t : t.typeName, r === e;
        }
        typeNameToUrl(t) {
          return `type.googleapis.com/${t}`;
        }
        typeUrlToName(t) {
          if (!t.length) throw new Error(`invalid type url: ${t}`);
          const r = t.lastIndexOf("/"),
            e = r >= 0 ? t.substring(r + 1) : t;
          if (!e.length) throw new Error(`invalid type url: ${t}`);
          return e;
        }
        static pack(t) {
          const r = new i();
          return r.packFrom(t), r;
        }
        static fromBinary(t, r) {
          return new i().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new i().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new i().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto3.util.equals(i, t, r);
        }
      }
      r.Any = i, i.runtime = s.proto3, i.typeName = "google.protobuf.Any", i.fields = s.proto3.util.newFieldList(() => [{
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
    756(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.Mixin = r.Method = r.Api = void 0;
      const n = e(9228),
        s = e(948),
        i = e(827),
        o = e(4100);
      class a extends n.Message {
        constructor(t) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = s.Syntax.PROTO2, o.proto3.util.initPartial(t, this);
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
          return o.proto3.util.equals(a, t, r);
        }
      }
      r.Api = a, a.runtime = o.proto3, a.typeName = "google.protobuf.Api", a.fields = o.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "methods",
        kind: "message",
        T: u,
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
        T: i.SourceContext
      }, {
        no: 6,
        name: "mixins",
        kind: "message",
        T: c,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: o.proto3.getEnumType(s.Syntax)
      }]);
      class u extends n.Message {
        constructor(t) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = s.Syntax.PROTO2, o.proto3.util.initPartial(t, this);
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
          return o.proto3.util.equals(u, t, r);
        }
      }
      r.Method = u, u.runtime = o.proto3, u.typeName = "google.protobuf.Method", u.fields = o.proto3.util.newFieldList(() => [{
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
        T: o.proto3.getEnumType(s.Syntax)
      }]);
      class c extends n.Message {
        constructor(t) {
          super(), this.name = "", this.root = "", o.proto3.util.initPartial(t, this);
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
          return o.proto3.util.equals(c, t, r);
        }
      }
      r.Mixin = c, c.runtime = o.proto3, c.typeName = "google.protobuf.Mixin", c.fields = o.proto3.util.newFieldList(() => [{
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
    115(t, r, e) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.CodeGeneratorResponse_File = r.CodeGeneratorResponse_Feature = r.CodeGeneratorResponse = r.CodeGeneratorRequest = r.Version = void 0;
      const n = e(9228),
        s = e(1099),
        i = e(8939);
      class o extends n.Message {
        constructor(t) {
          super(), s.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new o().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new o().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new o().fromJsonString(t, r);
        }
        static equals(t, r) {
          return s.proto2.util.equals(o, t, r);
        }
      }
      r.Version = o, o.runtime = s.proto2, o.typeName = "google.protobuf.compiler.Version", o.fields = s.proto2.util.newFieldList(() => [{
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
      class a extends n.Message {
        constructor(t) {
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], s.proto2.util.initPartial(t, this);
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
          return s.proto2.util.equals(a, t, r);
        }
      }
      r.CodeGeneratorRequest = a, a.runtime = s.proto2, a.typeName = "google.protobuf.compiler.CodeGeneratorRequest", a.fields = s.proto2.util.newFieldList(() => [{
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
        T: i.FileDescriptorProto,
        repeated: !0
      }, {
        no: 17,
        name: "source_file_descriptors",
        kind: "message",
        T: i.FileDescriptorProto,
        repeated: !0
      }, {
        no: 3,
        name: "compiler_version",
        kind: "message",
        T: o,
        opt: !0
      }]);
      class u extends n.Message {
        constructor(t) {
          super(), this.file = [], s.proto2.util.initPartial(t, this);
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
          return s.proto2.util.equals(u, t, r);
        }
      }
      var c;
      r.CodeGeneratorResponse = u, u.runtime = s.proto2, u.typeName = "google.protobuf.compiler.CodeGeneratorResponse", u.fields = s.proto2.util.newFieldList(() => [{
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
      }]), function (t) {
        t[t.NONE = 0] = "NONE", t[t.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", t[t.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS";
      }(c || (r.CodeGeneratorResponse_Feature = c = {})), s.proto2.util.setEnumType(c, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class l extends n.Message {
        constructor(t) {
          super(), s.proto2.util.initPartial(t, this);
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
          return s.proto2.util.equals(l, t, r);
        }
      }
      r.CodeGeneratorResponse_File = l, l.runtime = s.proto2, l.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", l.fields = s.proto2.util.newFieldList(() => [{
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
        T: i.GeneratedCodeInfo,
        opt: !0
      }]);
    }