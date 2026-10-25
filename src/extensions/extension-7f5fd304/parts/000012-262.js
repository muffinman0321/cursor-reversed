262(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Any = void 0;
      const a = t(228),
        r = t(100);
      class o extends a.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), r.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var n;
          if ("" === this.typeUrl) return {};
          const t = this.typeUrlToName(this.typeUrl),
            a = null === (n = null == e ? void 0 : e.typeRegistry) || void 0 === n ? void 0 : n.findMessage(t);
          if (!a) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let r = a.fromBinary(this.value).toJson(e);
          return (t.startsWith("google.protobuf.") || null === r || Array.isArray(r) || "object" != typeof r) && (r = {
            value: r
          }), r["@type"] = this.typeUrl, r;
        }
        fromJson(e, n) {
          var t;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const a = e["@type"];
          if ("string" != typeof a || "" == a) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const r = this.typeUrlToName(a),
            o = null === (t = null == n ? void 0 : n.typeRegistry) || void 0 === t ? void 0 : t.findMessage(r);
          if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${a} is not in the type registry`);
          let s;
          if (r.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) s = o.fromJson(e.value, n);else {
            const t = Object.assign({}, e);
            delete t["@type"], s = o.fromJson(t, n);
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
          const n = e.findMessage(this.typeUrlToName(this.typeUrl));
          return n ? n.fromBinary(this.value) : void 0;
        }
        is(e) {
          if ("" === this.typeUrl) return !1;
          const n = this.typeUrlToName(this.typeUrl);
          let t = "";
          return t = "string" == typeof e ? e : e.typeName, n === t;
        }
        typeNameToUrl(e) {
          return `type.googleapis.com/${e}`;
        }
        typeUrlToName(e) {
          if (!e.length) throw new Error(`invalid type url: ${e}`);
          const n = e.lastIndexOf("/"),
            t = n >= 0 ? e.substring(n + 1) : e;
          if (!t.length) throw new Error(`invalid type url: ${e}`);
          return t;
        }
        static pack(e) {
          const n = new o();
          return n.packFrom(e), n;
        }
        static fromBinary(e, n) {
          return new o().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new o().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new o().fromJsonString(e, n);
        }
        static equals(e, n) {
          return r.proto3.util.equals(o, e, n);
        }
      }
      n.Any = o, o.runtime = r.proto3, o.typeName = "google.protobuf.Any", o.fields = r.proto3.util.newFieldList(() => [{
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
    756(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Mixin = n.Method = n.Api = void 0;
      const a = t(228),
        r = t(948),
        o = t(827),
        s = t(100);
      class i extends a.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = r.Syntax.PROTO2, s.proto3.util.initPartial(e, this);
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
          return s.proto3.util.equals(i, e, n);
        }
      }
      n.Api = i, i.runtime = s.proto3, i.typeName = "google.protobuf.Api", i.fields = s.proto3.util.newFieldList(() => [{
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
        T: r.Option,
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
        T: c,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: s.proto3.getEnumType(r.Syntax)
      }]);
      class l extends a.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = r.Syntax.PROTO2, s.proto3.util.initPartial(e, this);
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
          return s.proto3.util.equals(l, e, n);
        }
      }
      n.Method = l, l.runtime = s.proto3, l.typeName = "google.protobuf.Method", l.fields = s.proto3.util.newFieldList(() => [{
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
        T: r.Option,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: s.proto3.getEnumType(r.Syntax)
      }]);
      class c extends a.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", s.proto3.util.initPartial(e, this);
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
          return s.proto3.util.equals(c, e, n);
        }
      }
      n.Mixin = c, c.runtime = s.proto3, c.typeName = "google.protobuf.Mixin", c.fields = s.proto3.util.newFieldList(() => [{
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
    115(e, n, t) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.CodeGeneratorResponse_File = n.CodeGeneratorResponse_Feature = n.CodeGeneratorResponse = n.CodeGeneratorRequest = n.Version = void 0;
      const a = t(228),
        r = t(99),
        o = t(939);
      class s extends a.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new s().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new s().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new s().fromJsonString(e, n);
        }
        static equals(e, n) {
          return r.proto2.util.equals(s, e, n);
        }
      }
      n.Version = s, s.runtime = r.proto2, s.typeName = "google.protobuf.compiler.Version", s.fields = r.proto2.util.newFieldList(() => [{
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
      class i extends a.Message {
        constructor(e) {
          super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(i, e, n);
        }
      }
      n.CodeGeneratorRequest = i, i.runtime = r.proto2, i.typeName = "google.protobuf.compiler.CodeGeneratorRequest", i.fields = r.proto2.util.newFieldList(() => [{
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
        T: s,
        opt: !0
      }]);
      class l extends a.Message {
        constructor(e) {
          super(), this.file = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(l, e, n);
        }
      }
      var c;
      n.CodeGeneratorResponse = l, l.runtime = r.proto2, l.typeName = "google.protobuf.compiler.CodeGeneratorResponse", l.fields = r.proto2.util.newFieldList(() => [{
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
        T: m,
        repeated: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS";
      }(c || (n.CodeGeneratorResponse_Feature = c = {})), r.proto2.util.setEnumType(c, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class m extends a.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(m, e, n);
        }
      }
      n.CodeGeneratorResponse_File = m, m.runtime = r.proto2, m.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", m.fields = r.proto2.util.newFieldList(() => [{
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