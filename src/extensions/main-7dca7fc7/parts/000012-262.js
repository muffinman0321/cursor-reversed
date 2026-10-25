262(e, a, n) {
      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.Any = void 0;
      const o = n(228),
        s = n(100);
      class t extends o.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var a;
          if ("" === this.typeUrl) return {};
          const n = this.typeUrlToName(this.typeUrl),
            o = null === (a = null == e ? void 0 : e.typeRegistry) || void 0 === a ? void 0 : a.findMessage(n);
          if (!o) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let s = o.fromBinary(this.value).toJson(e);
          return (n.startsWith("google.protobuf.") || null === s || Array.isArray(s) || "object" != typeof s) && (s = {
            value: s
          }), s["@type"] = this.typeUrl, s;
        }
        fromJson(e, a) {
          var n;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const o = e["@type"];
          if ("string" != typeof o || "" == o) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const s = this.typeUrlToName(o),
            t = null === (n = null == a ? void 0 : a.typeRegistry) || void 0 === n ? void 0 : n.findMessage(s);
          if (!t) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${o} is not in the type registry`);
          let r;
          if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) r = t.fromJson(e.value, a);else {
            const n = Object.assign({}, e);
            delete n["@type"], r = t.fromJson(n, a);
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
          const a = new t();
          return a.packFrom(e), a;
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
          return s.proto3.util.equals(t, e, a);
        }
      }
      a.Any = t, t.runtime = s.proto3, t.typeName = "google.protobuf.Any", t.fields = s.proto3.util.newFieldList(() => [{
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
      const o = n(228),
        s = n(948),
        t = n(827),
        r = n(100);
      class i extends o.Message {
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
        T: t.SourceContext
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
        T: r.proto3.getEnumType(s.Syntax)
      }]);
      class m extends o.Message {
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
      class l extends o.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", r.proto3.util.initPartial(e, this);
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
          return r.proto3.util.equals(l, e, a);
        }
      }
      a.Mixin = l, l.runtime = r.proto3, l.typeName = "google.protobuf.Mixin", l.fields = r.proto3.util.newFieldList(() => [{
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
      const o = n(228),
        s = n(99),
        t = n(939);
      class r extends o.Message {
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
      class i extends o.Message {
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
        T: t.FileDescriptorProto,
        repeated: !0
      }, {
        no: 17,
        name: "source_file_descriptors",
        kind: "message",
        T: t.FileDescriptorProto,
        repeated: !0
      }, {
        no: 3,
        name: "compiler_version",
        kind: "message",
        T: r,
        opt: !0
      }]);
      class m extends o.Message {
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
      var l;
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
        T: d,
        repeated: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS";
      }(l || (a.CodeGeneratorResponse_Feature = l = {})), s.proto2.util.setEnumType(l, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class d extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(d, e, a);
        }
      }
      a.CodeGeneratorResponse_File = d, d.runtime = s.proto2, d.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", d.fields = s.proto2.util.newFieldList(() => [{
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
        T: t.GeneratedCodeInfo,
        opt: !0
      }]);
    }