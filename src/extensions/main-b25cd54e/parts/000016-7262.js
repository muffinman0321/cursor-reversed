7262(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Any = void 0;
      const s = n(9228),
        o = n(4100);
      class r extends s.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var a;
          if ("" === this.typeUrl) return {};
          const n = this.typeUrlToName(this.typeUrl),
            s = null === (a = null == e ? void 0 : e.typeRegistry) || void 0 === a ? void 0 : a.findMessage(n);
          if (!s) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let o = s.fromBinary(this.value).toJson(e);
          return (n.startsWith("google.protobuf.") || null === o || Array.isArray(o) || "object" != typeof o) && (o = {
            value: o
          }), o["@type"] = this.typeUrl, o;
        }
        fromJson(e, a) {
          var n;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const s = e["@type"];
          if ("string" != typeof s || "" == s) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const o = this.typeUrlToName(s),
            r = null === (n = null == a ? void 0 : a.typeRegistry) || void 0 === n ? void 0 : n.findMessage(o);
          if (!r) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${s} is not in the type registry`);
          let t;
          if (o.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) t = r.fromJson(e.value, a);else {
            const n = Object.assign({}, e);
            delete n["@type"], t = r.fromJson(n, a);
          }
          return this.packFrom(t), this;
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
          const a = new r();
          return a.packFrom(e), a;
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
          return o.proto3.util.equals(r, e, a);
        }
      }
      a.Any = r, r.runtime = o.proto3, r.typeName = "google.protobuf.Any", r.fields = o.proto3.util.newFieldList(() => [{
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
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Mixin = a.Method = a.Api = void 0;
      const s = n(9228),
        o = n(948),
        r = n(827),
        t = n(4100);
      class i extends s.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = o.Syntax.PROTO2, t.proto3.util.initPartial(e, this);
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
          return t.proto3.util.equals(i, e, a);
        }
      }
      a.Api = i, i.runtime = t.proto3, i.typeName = "google.protobuf.Api", i.fields = t.proto3.util.newFieldList(() => [{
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
        T: r.SourceContext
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
        T: t.proto3.getEnumType(o.Syntax)
      }]);
      class m extends s.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = o.Syntax.PROTO2, t.proto3.util.initPartial(e, this);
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
          return t.proto3.util.equals(m, e, a);
        }
      }
      a.Method = m, m.runtime = t.proto3, m.typeName = "google.protobuf.Method", m.fields = t.proto3.util.newFieldList(() => [{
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
        T: t.proto3.getEnumType(o.Syntax)
      }]);
      class l extends s.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", t.proto3.util.initPartial(e, this);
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
          return t.proto3.util.equals(l, e, a);
        }
      }
      a.Mixin = l, l.runtime = t.proto3, l.typeName = "google.protobuf.Mixin", l.fields = t.proto3.util.newFieldList(() => [{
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
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.CodeGeneratorResponse_File = a.CodeGeneratorResponse_Feature = a.CodeGeneratorResponse = a.CodeGeneratorRequest = a.Version = void 0;
      const s = n(9228),
        o = n(1099),
        r = n(8939);
      class t extends s.Message {
        constructor(e) {
          super(), o.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new t().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new t().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new t().fromJsonString(e, a);
        }
        static equals(e, a) {
          return o.proto2.util.equals(t, e, a);
        }
      }
      a.Version = t, t.runtime = o.proto2, t.typeName = "google.protobuf.compiler.Version", t.fields = o.proto2.util.newFieldList(() => [{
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
      class i extends s.Message {
        constructor(e) {
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(i, e, a);
        }
      }
      a.CodeGeneratorRequest = i, i.runtime = o.proto2, i.typeName = "google.protobuf.compiler.CodeGeneratorRequest", i.fields = o.proto2.util.newFieldList(() => [{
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
        T: r.FileDescriptorProto,
        repeated: !0
      }, {
        no: 17,
        name: "source_file_descriptors",
        kind: "message",
        T: r.FileDescriptorProto,
        repeated: !0
      }, {
        no: 3,
        name: "compiler_version",
        kind: "message",
        T: t,
        opt: !0
      }]);
      class m extends s.Message {
        constructor(e) {
          super(), this.file = [], o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(m, e, a);
        }
      }
      var l;
      a.CodeGeneratorResponse = m, m.runtime = o.proto2, m.typeName = "google.protobuf.compiler.CodeGeneratorResponse", m.fields = o.proto2.util.newFieldList(() => [{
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
        T: d,
        repeated: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS";
      }(l || (a.CodeGeneratorResponse_Feature = l = {})), o.proto2.util.setEnumType(l, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class d extends s.Message {
        constructor(e) {
          super(), o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(d, e, a);
        }
      }
      a.CodeGeneratorResponse_File = d, d.runtime = o.proto2, d.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", d.fields = o.proto2.util.newFieldList(() => [{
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
        T: r.GeneratedCodeInfo,
        opt: !0
      }]);
    }