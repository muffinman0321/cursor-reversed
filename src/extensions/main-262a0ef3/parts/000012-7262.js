7262(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Any = void 0;
      const s = a(9228),
        o = a(4100);
      class t extends s.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), o.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var n;
          if ("" === this.typeUrl) return {};
          const a = this.typeUrlToName(this.typeUrl),
            s = null === (n = null == e ? void 0 : e.typeRegistry) || void 0 === n ? void 0 : n.findMessage(a);
          if (!s) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let o = s.fromBinary(this.value).toJson(e);
          return (a.startsWith("google.protobuf.") || null === o || Array.isArray(o) || "object" != typeof o) && (o = {
            value: o
          }), o["@type"] = this.typeUrl, o;
        }
        fromJson(e, n) {
          var a;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const s = e["@type"];
          if ("string" != typeof s || "" == s) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const o = this.typeUrlToName(s),
            t = null === (a = null == n ? void 0 : n.typeRegistry) || void 0 === a ? void 0 : a.findMessage(o);
          if (!t) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${s} is not in the type registry`);
          let r;
          if (o.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) r = t.fromJson(e.value, n);else {
            const a = Object.assign({}, e);
            delete a["@type"], r = t.fromJson(a, n);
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
          const n = e.findMessage(this.typeUrlToName(this.typeUrl));
          return n ? n.fromBinary(this.value) : void 0;
        }
        is(e) {
          if ("" === this.typeUrl) return !1;
          const n = this.typeUrlToName(this.typeUrl);
          let a = "";
          return a = "string" == typeof e ? e : e.typeName, n === a;
        }
        typeNameToUrl(e) {
          return `type.googleapis.com/${e}`;
        }
        typeUrlToName(e) {
          if (!e.length) throw new Error(`invalid type url: ${e}`);
          const n = e.lastIndexOf("/"),
            a = n >= 0 ? e.substring(n + 1) : e;
          if (!a.length) throw new Error(`invalid type url: ${e}`);
          return a;
        }
        static pack(e) {
          const n = new t();
          return n.packFrom(e), n;
        }
        static fromBinary(e, n) {
          return new t().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new t().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new t().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto3.util.equals(t, e, n);
        }
      }
      n.Any = t, t.runtime = o.proto3, t.typeName = "google.protobuf.Any", t.fields = o.proto3.util.newFieldList(() => [{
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
    756(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Mixin = n.Method = n.Api = void 0;
      const s = a(9228),
        o = a(948),
        t = a(827),
        r = a(4100);
      class i extends s.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = o.Syntax.PROTO2, r.proto3.util.initPartial(e, this);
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
      n.Api = i, i.runtime = r.proto3, i.typeName = "google.protobuf.Api", i.fields = r.proto3.util.newFieldList(() => [{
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
        T: r.proto3.getEnumType(o.Syntax)
      }]);
      class m extends s.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = o.Syntax.PROTO2, r.proto3.util.initPartial(e, this);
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
      n.Method = m, m.runtime = r.proto3, m.typeName = "google.protobuf.Method", m.fields = r.proto3.util.newFieldList(() => [{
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
        T: r.proto3.getEnumType(o.Syntax)
      }]);
      class l extends s.Message {
        constructor(e) {
          super(), this.name = "", this.root = "", r.proto3.util.initPartial(e, this);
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
      n.Mixin = l, l.runtime = r.proto3, l.typeName = "google.protobuf.Mixin", l.fields = r.proto3.util.newFieldList(() => [{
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
    115(e, n, a) {
      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.CodeGeneratorResponse_File = n.CodeGeneratorResponse_Feature = n.CodeGeneratorResponse = n.CodeGeneratorRequest = n.Version = void 0;
      const s = a(9228),
        o = a(1099),
        t = a(8939);
      class r extends s.Message {
        constructor(e) {
          super(), o.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new r().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new r().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new r().fromJsonString(e, n);
        }
        static equals(e, n) {
          return o.proto2.util.equals(r, e, n);
        }
      }
      n.Version = r, r.runtime = o.proto2, r.typeName = "google.protobuf.compiler.Version", r.fields = o.proto2.util.newFieldList(() => [{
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
          return o.proto2.util.equals(i, e, n);
        }
      }
      n.CodeGeneratorRequest = i, i.runtime = o.proto2, i.typeName = "google.protobuf.compiler.CodeGeneratorRequest", i.fields = o.proto2.util.newFieldList(() => [{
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
      class m extends s.Message {
        constructor(e) {
          super(), this.file = [], o.proto2.util.initPartial(e, this);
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
          return o.proto2.util.equals(m, e, n);
        }
      }
      var l;
      n.CodeGeneratorResponse = m, m.runtime = o.proto2, m.typeName = "google.protobuf.compiler.CodeGeneratorResponse", m.fields = o.proto2.util.newFieldList(() => [{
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
      }(l || (n.CodeGeneratorResponse_Feature = l = {})), o.proto2.util.setEnumType(l, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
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
          return o.proto2.util.equals(d, e, n);
        }
      }
      n.CodeGeneratorResponse_File = d, d.runtime = o.proto2, d.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", d.fields = o.proto2.util.newFieldList(() => [{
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