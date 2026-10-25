262(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Any = void 0;
      const r = n(228),
        o = n(100);
      class a extends r.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var t;
          if ("" === this.typeUrl) return {};
          const n = this.typeUrlToName(this.typeUrl),
            r = null === (t = null == e ? void 0 : e.typeRegistry) || void 0 === t ? void 0 : t.findMessage(n);
          if (!r) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let o = r.fromBinary(this.value).toJson(e);
          return (n.startsWith("google.protobuf.") || null === o || Array.isArray(o) || "object" != typeof o) && (o = {
            value: o
          }), o["@type"] = this.typeUrl, o;
        }
        fromJson(e, t) {
          var n;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const r = e["@type"];
          if ("string" != typeof r || "" == r) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const o = this.typeUrlToName(r),
            a = null === (n = null == t ? void 0 : t.typeRegistry) || void 0 === n ? void 0 : n.findMessage(o);
          if (!a) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${r} is not in the type registry`);
          let s;
          if (o.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) s = a.fromJson(e.value, t);else {
            const n = Object.assign({}, e);
            delete n["@type"], s = a.fromJson(n, t);
          }
          return this.packFrom(s), this;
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
          let n = "";
          return n = "string" == typeof e ? e : e.typeName, t === n;
        }
        typeNameToUrl(e) {
          return `type.googleapis.com/${e}`;
        }
        typeUrlToName(e) {
          if (!e.length) throw new Error(`invalid type url: ${e}`);
          const t = e.lastIndexOf("/"),
            n = t >= 0 ? e.substring(t + 1) : e;
          if (!n.length) throw new Error(`invalid type url: ${e}`);
          return n;
        }
        static pack(e) {
          const t = new a();
          return t.packFrom(e), t;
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
      t.Any = a, a.runtime = o.proto3, a.typeName = "google.protobuf.Any", a.fields = o.proto3.util.newFieldList(() => [{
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
    756(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.Mixin = t.Method = t.Api = void 0;
      const r = n(228),
        o = n(948),
        a = n(827),
        s = n(100);
      class i extends r.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = o.Syntax.PROTO2, s.proto3.util.initPartial(e, this);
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
          return s.proto3.util.equals(i, e, t);
        }
      }
      t.Api = i, i.runtime = s.proto3, i.typeName = "google.protobuf.Api", i.fields = s.proto3.util.newFieldList(() => [{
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
        T: a.SourceContext
      }, {
        no: 6,
        name: "mixins",
        kind: "message",
        T: u,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: s.proto3.getEnumType(o.Syntax)
      }]);
      class l extends r.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = o.Syntax.PROTO2, s.proto3.util.initPartial(e, this);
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
      t.Method = l, l.runtime = s.proto3, l.typeName = "google.protobuf.Method", l.fields = s.proto3.util.newFieldList(() => [{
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
        T: s.proto3.getEnumType(o.Syntax)
      }]);
      class u extends r.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", s.proto3.util.initPartial(e, this);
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
      t.Mixin = u, u.runtime = s.proto3, u.typeName = "google.protobuf.Mixin", u.fields = s.proto3.util.newFieldList(() => [{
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
    115(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.CodeGeneratorResponse_File = t.CodeGeneratorResponse_Feature = t.CodeGeneratorResponse = t.CodeGeneratorRequest = t.Version = void 0;
      const r = n(228),
        o = n(99),
        a = n(939);
      class s extends r.Message {
        constructor(e) {
          super(), o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(s, e, t);
        }
      }
      t.Version = s, s.runtime = o.proto2, s.typeName = "google.protobuf.compiler.Version", s.fields = o.proto2.util.newFieldList(() => [{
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
      class i extends r.Message {
        constructor(e) {
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], o.proto2.util.initPartial(e, this);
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
      t.CodeGeneratorRequest = i, i.runtime = o.proto2, i.typeName = "google.protobuf.compiler.CodeGeneratorRequest", i.fields = o.proto2.util.newFieldList(() => [{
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
        T: a.FileDescriptorProto,
        repeated: !0
      }, {
        no: 17,
        name: "source_file_descriptors",
        kind: "message",
        T: a.FileDescriptorProto,
        repeated: !0
      }, {
        no: 3,
        name: "compiler_version",
        kind: "message",
        T: s,
        opt: !0
      }]);
      class l extends r.Message {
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
      var u;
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
        T: c,
        repeated: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS";
      }(u || (t.CodeGeneratorResponse_Feature = u = {})), o.proto2.util.setEnumType(u, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class c extends r.Message {
        constructor(e) {
          super(), o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(c, e, t);
        }
      }
      t.CodeGeneratorResponse_File = c, c.runtime = o.proto2, c.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", c.fields = o.proto2.util.newFieldList(() => [{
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
        T: a.GeneratedCodeInfo,
        opt: !0
      }]);
    }