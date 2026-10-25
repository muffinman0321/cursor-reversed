88739(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.hasExtension = t.clearExtension = t.setExtension = t.getExtension = void 0;
      const n = r(16946),
        s = r(5010);
      function o(e, t) {
        const r = e.getType();
        return t.extendee.typeName === r.typeName && !!r.runtime.bin.listUnknownFields(e).find(e => e.no == t.field.no);
      }
      function i(e, t) {
        (0, n.assert)(e.extendee.typeName == t.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
      }
      t.getExtension = function (e, t, r) {
        i(t, e);
        const n = t.runtime.bin.makeReadOptions(r),
          o = (0, s.filterUnknownFields)(e.getType().runtime.bin.listUnknownFields(e), t.field),
          [a, c] = (0, s.createExtensionContainer)(t);
        for (const e of o) t.runtime.bin.readField(a, n.readerFactory(e.data), t.field, e.wireType, n);
        return c();
      }, t.setExtension = function (e, t, r, n) {
        i(t, e);
        const s = t.runtime.bin.makeReadOptions(n),
          a = t.runtime.bin.makeWriteOptions(n);
        if (o(e, t)) {
          const r = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != t.field.no);
          e.getType().runtime.bin.discardUnknownFields(e);
          for (const t of r) e.getType().runtime.bin.onUnknownField(e, t.no, t.wireType, t.data);
        }
        const c = a.writerFactory();
        let l = t.field;
        l.opt || l.repeated || "enum" != l.kind && "scalar" != l.kind || (l = Object.assign(Object.assign({}, t.field), {
          opt: !0
        })), t.runtime.bin.writeField(l, r, c, a);
        const u = s.readerFactory(c.finish());
        for (; u.pos < u.len;) {
          const [t, r] = u.tag(),
            n = u.skip(r, t);
          e.getType().runtime.bin.onUnknownField(e, t, r, n);
        }
      }, t.clearExtension = function (e, t) {
        if (i(t, e), o(e, t)) {
          const r = e.getType().runtime.bin,
            n = r.listUnknownFields(e).filter(e => e.no != t.field.no);
          r.discardUnknownFields(e);
          for (const t of n) r.onUnknownField(e, t.no, t.wireType, t.data);
        }
      }, t.hasExtension = o;
    },
    94701(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Any = void 0;
      const n = r(37689),
        s = r(35975);
      class o extends n.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var t;
          if ("" === this.typeUrl) return {};
          const r = this.typeUrlToName(this.typeUrl),
            n = null === (t = null == e ? void 0 : e.typeRegistry) || void 0 === t ? void 0 : t.findMessage(r);
          if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let s = n.fromBinary(this.value).toJson(e);
          return (r.startsWith("google.protobuf.") || null === s || Array.isArray(s) || "object" != typeof s) && (s = {
            value: s
          }), s["@type"] = this.typeUrl, s;
        }
        fromJson(e, t) {
          var r;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const n = e["@type"];
          if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const s = this.typeUrlToName(n),
            o = null === (r = null == t ? void 0 : t.typeRegistry) || void 0 === r ? void 0 : r.findMessage(s);
          if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
          let i;
          if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) i = o.fromJson(e.value, t);else {
            const r = Object.assign({}, e);
            delete r["@type"], i = o.fromJson(r, t);
          }
          return this.packFrom(i), this;
        }
        packFrom(e) {
          this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
        }
        unpackTo(e) {
          return !!this.is(e.getType()) && (e.fromBinary(this.value), !0);
        }
        unpack(e) {
          if ("" === this.typeUrl) return;
          const t = e.findMessage(this.typeUrlToName(this.typeUrl));
          return t ? t.fromBinary(this.value) : void 0;
        }
        is(e) {
          if ("" === this.typeUrl) return !1;
          const t = this.typeUrlToName(this.typeUrl);
          let r = "";
          return r = "string" == typeof e ? e : e.typeName, t === r;
        }
        typeNameToUrl(e) {
          return `type.googleapis.com/${e}`;
        }
        typeUrlToName(e) {
          if (!e.length) throw new Error(`invalid type url: ${e}`);
          const t = e.lastIndexOf("/"),
            r = t >= 0 ? e.substring(t + 1) : e;
          if (!r.length) throw new Error(`invalid type url: ${e}`);
          return r;
        }
        static pack(e) {
          const t = new o();
          return t.packFrom(e), t;
        }
        static fromBinary(e, t) {
          return new o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(o, e, t);
        }
      }
      t.Any = o, o.runtime = s.proto3, o.typeName = "google.protobuf.Any", o.fields = s.proto3.util.newFieldList(() => [{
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
    29075(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Mixin = t.Method = t.Api = void 0;
      const n = r(37689),
        s = r(6741),
        o = r(38574),
        i = r(35975);
      class a extends n.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = s.Syntax.PROTO2, i.proto3.util.initPartial(e, this);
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
          return i.proto3.util.equals(a, e, t);
        }
      }
      t.Api = a, a.runtime = i.proto3, a.typeName = "google.protobuf.Api", a.fields = i.proto3.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "methods",
        kind: "message",
        T: c,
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
        T: l,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: i.proto3.getEnumType(s.Syntax)
      }]);
      class c extends n.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = s.Syntax.PROTO2, i.proto3.util.initPartial(e, this);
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
          return i.proto3.util.equals(c, e, t);
        }
      }
      t.Method = c, c.runtime = i.proto3, c.typeName = "google.protobuf.Method", c.fields = i.proto3.util.newFieldList(() => [{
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
        T: i.proto3.getEnumType(s.Syntax)
      }]);
      class l extends n.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", i.proto3.util.initPartial(e, this);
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
          return i.proto3.util.equals(l, e, t);
        }
      }
      t.Mixin = l, l.runtime = i.proto3, l.typeName = "google.protobuf.Mixin", l.fields = i.proto3.util.newFieldList(() => [{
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
    3500(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.CodeGeneratorResponse_File = t.CodeGeneratorResponse_Feature = t.CodeGeneratorResponse = t.CodeGeneratorRequest = t.Version = void 0;
      const n = r(37689),
        s = r(11824),
        o = r(42262);
      class i extends n.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(i, e, t);
        }
      }
      t.Version = i, i.runtime = s.proto2, i.typeName = "google.protobuf.compiler.Version", i.fields = s.proto2.util.newFieldList(() => [{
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
        constructor(e) {
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(a, e, t);
        }
      }
      t.CodeGeneratorRequest = a, a.runtime = s.proto2, a.typeName = "google.protobuf.compiler.CodeGeneratorRequest", a.fields = s.proto2.util.newFieldList(() => [{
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
        T: i,
        opt: !0
      }]);
      class c extends n.Message {
        constructor(e) {
          super(), this.file = [], s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(c, e, t);
        }
      }
      var l;
      t.CodeGeneratorResponse = c, c.runtime = s.proto2, c.typeName = "google.protobuf.compiler.CodeGeneratorResponse", c.fields = s.proto2.util.newFieldList(() => [{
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
        T: u,
        repeated: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS";
      }(l || (t.CodeGeneratorResponse_Feature = l = {})), s.proto2.util.setEnumType(l, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class u extends n.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(u, e, t);
        }
      }
      t.CodeGeneratorResponse_File = u, u.runtime = s.proto2, u.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", u.fields = s.proto2.util.newFieldList(() => [{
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