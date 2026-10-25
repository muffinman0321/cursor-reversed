88739(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.hasExtension = t.clearExtension = t.setExtension = t.getExtension = void 0;
      const n = r(16946),
        o = r(5010);
      function s(e, t) {
        const r = e.getType();
        return t.extendee.typeName === r.typeName && !!r.runtime.bin.listUnknownFields(e).find(e => e.no == t.field.no);
      }
      function i(e, t) {
        (0, n.assert)(e.extendee.typeName == t.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
      }
      t.getExtension = function (e, t, r) {
        i(t, e);
        const n = t.runtime.bin.makeReadOptions(r),
          s = (0, o.filterUnknownFields)(e.getType().runtime.bin.listUnknownFields(e), t.field),
          [a, l] = (0, o.createExtensionContainer)(t);
        for (const e of s) t.runtime.bin.readField(a, n.readerFactory(e.data), t.field, e.wireType, n);
        return l();
      }, t.setExtension = function (e, t, r, n) {
        i(t, e);
        const o = t.runtime.bin.makeReadOptions(n),
          a = t.runtime.bin.makeWriteOptions(n);
        if (s(e, t)) {
          const r = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != t.field.no);
          e.getType().runtime.bin.discardUnknownFields(e);
          for (const t of r) e.getType().runtime.bin.onUnknownField(e, t.no, t.wireType, t.data);
        }
        const l = a.writerFactory();
        let c = t.field;
        c.opt || c.repeated || "enum" != c.kind && "scalar" != c.kind || (c = Object.assign(Object.assign({}, t.field), {
          opt: !0
        })), t.runtime.bin.writeField(c, r, l, a);
        const u = o.readerFactory(l.finish());
        for (; u.pos < u.len;) {
          const [t, r] = u.tag(),
            n = u.skip(r, t);
          e.getType().runtime.bin.onUnknownField(e, t, r, n);
        }
      }, t.clearExtension = function (e, t) {
        if (i(t, e), s(e, t)) {
          const r = e.getType().runtime.bin,
            n = r.listUnknownFields(e).filter(e => e.no != t.field.no);
          r.discardUnknownFields(e);
          for (const t of n) r.onUnknownField(e, t.no, t.wireType, t.data);
        }
      }, t.hasExtension = s;
    },
    94701(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Any = void 0;
      const n = r(37689),
        o = r(35975);
      class s extends n.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var t;
          if ("" === this.typeUrl) return {};
          const r = this.typeUrlToName(this.typeUrl),
            n = null === (t = null == e ? void 0 : e.typeRegistry) || void 0 === t ? void 0 : t.findMessage(r);
          if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let o = n.fromBinary(this.value).toJson(e);
          return (r.startsWith("google.protobuf.") || null === o || Array.isArray(o) || "object" != typeof o) && (o = {
            value: o
          }), o["@type"] = this.typeUrl, o;
        }
        fromJson(e, t) {
          var r;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const n = e["@type"];
          if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const o = this.typeUrlToName(n),
            s = null === (r = null == t ? void 0 : t.typeRegistry) || void 0 === r ? void 0 : r.findMessage(o);
          if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
          let i;
          if (o.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) i = s.fromJson(e.value, t);else {
            const r = Object.assign({}, e);
            delete r["@type"], i = s.fromJson(r, t);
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
          const t = new s();
          return t.packFrom(e), t;
        }
        static fromBinary(e, t) {
          return new s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return o.proto3.util.equals(s, e, t);
        }
      }
      t.Any = s, s.runtime = o.proto3, s.typeName = "google.protobuf.Any", s.fields = o.proto3.util.newFieldList(() => [{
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
        o = r(6741),
        s = r(38574),
        i = r(35975);
      class a extends n.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = o.Syntax.PROTO2, i.proto3.util.initPartial(e, this);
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
        T: l,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: o.Option,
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
        T: s.SourceContext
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
        T: i.proto3.getEnumType(o.Syntax)
      }]);
      class l extends n.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = o.Syntax.PROTO2, i.proto3.util.initPartial(e, this);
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
      t.Method = l, l.runtime = i.proto3, l.typeName = "google.protobuf.Method", l.fields = i.proto3.util.newFieldList(() => [{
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
        T: o.Option,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: i.proto3.getEnumType(o.Syntax)
      }]);
      class c extends n.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", i.proto3.util.initPartial(e, this);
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
      t.Mixin = c, c.runtime = i.proto3, c.typeName = "google.protobuf.Mixin", c.fields = i.proto3.util.newFieldList(() => [{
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
        o = r(11824),
        s = r(42262);
      class i extends n.Message {
        constructor(e) {
          super(), o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(i, e, t);
        }
      }
      t.Version = i, i.runtime = o.proto2, i.typeName = "google.protobuf.compiler.Version", i.fields = o.proto2.util.newFieldList(() => [{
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
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(a, e, t);
        }
      }
      t.CodeGeneratorRequest = a, a.runtime = o.proto2, a.typeName = "google.protobuf.compiler.CodeGeneratorRequest", a.fields = o.proto2.util.newFieldList(() => [{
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
        T: s.FileDescriptorProto,
        repeated: !0
      }, {
        no: 17,
        name: "source_file_descriptors",
        kind: "message",
        T: s.FileDescriptorProto,
        repeated: !0
      }, {
        no: 3,
        name: "compiler_version",
        kind: "message",
        T: i,
        opt: !0
      }]);
      class l extends n.Message {
        constructor(e) {
          super(), this.file = [], o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(l, e, t);
        }
      }
      var c;
      t.CodeGeneratorResponse = l, l.runtime = o.proto2, l.typeName = "google.protobuf.compiler.CodeGeneratorResponse", l.fields = o.proto2.util.newFieldList(() => [{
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
      }(c || (t.CodeGeneratorResponse_Feature = c = {})), o.proto2.util.setEnumType(c, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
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
          super(), o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(u, e, t);
        }
      }
      t.CodeGeneratorResponse_File = u, u.runtime = o.proto2, u.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", u.fields = o.proto2.util.newFieldList(() => [{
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
        T: s.GeneratedCodeInfo,
        opt: !0
      }]);
    }