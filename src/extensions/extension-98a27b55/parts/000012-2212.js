2212(e, n, a) {
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.hasExtension = n.clearExtension = n.setExtension = n.getExtension = void 0;
      const t = a(3401),
        s = a(5409);
      function o(e, n) {
        const a = e.getType();
        return n.extendee.typeName === a.typeName && !!a.runtime.bin.listUnknownFields(e).find(e => e.no == n.field.no);
      }
      function r(e, n) {
        (0, t.assert)(e.extendee.typeName == n.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
      }
      n.getExtension = function (e, n, a) {
        r(n, e);
        const t = n.runtime.bin.makeReadOptions(a),
          o = (0, s.filterUnknownFields)(e.getType().runtime.bin.listUnknownFields(e), n.field),
          [i, m] = (0, s.createExtensionContainer)(n);
        for (const e of o) n.runtime.bin.readField(i, t.readerFactory(e.data), n.field, e.wireType, t);
        return m();
      }, n.setExtension = function (e, n, a, t) {
        r(n, e);
        const s = n.runtime.bin.makeReadOptions(t),
          i = n.runtime.bin.makeWriteOptions(t);
        if (o(e, n)) {
          const a = e.getType().runtime.bin.listUnknownFields(e).filter(e => e.no != n.field.no);
          e.getType().runtime.bin.discardUnknownFields(e);
          for (const n of a) e.getType().runtime.bin.onUnknownField(e, n.no, n.wireType, n.data);
        }
        const m = i.writerFactory();
        let l = n.field;
        l.opt || l.repeated || "enum" != l.kind && "scalar" != l.kind || (l = Object.assign(Object.assign({}, n.field), {
          opt: !0
        })), n.runtime.bin.writeField(l, a, m, i);
        const c = s.readerFactory(m.finish());
        for (; c.pos < c.len;) {
          const [n, a] = c.tag(),
            t = c.skip(a, n);
          e.getType().runtime.bin.onUnknownField(e, n, a, t);
        }
      }, n.clearExtension = function (e, n) {
        if (r(n, e), o(e, n)) {
          const a = e.getType().runtime.bin,
            t = a.listUnknownFields(e).filter(e => e.no != n.field.no);
          a.discardUnknownFields(e);
          for (const n of t) a.onUnknownField(e, n.no, n.wireType, n.data);
        }
      }, n.hasExtension = o;
    },
    7262(e, n, a) {
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Any = void 0;
      const t = a(9228),
        s = a(4100);
      class o extends t.Message {
        constructor(e) {
          super(), this.typeUrl = "", this.value = new Uint8Array(0), s.proto3.util.initPartial(e, this);
        }
        toJson(e) {
          var n;
          if ("" === this.typeUrl) return {};
          const a = this.typeUrlToName(this.typeUrl),
            t = null === (n = null == e ? void 0 : e.typeRegistry) || void 0 === n ? void 0 : n.findMessage(a);
          if (!t) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
          let s = t.fromBinary(this.value).toJson(e);
          return (a.startsWith("google.protobuf.") || null === s || Array.isArray(s) || "object" != typeof s) && (s = {
            value: s
          }), s["@type"] = this.typeUrl, s;
        }
        fromJson(e, n) {
          var a;
          if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
          if (0 == Object.keys(e).length) return this;
          const t = e["@type"];
          if ("string" != typeof t || "" == t) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
          const s = this.typeUrlToName(t),
            o = null === (a = null == n ? void 0 : n.typeRegistry) || void 0 === a ? void 0 : a.findMessage(s);
          if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${t} is not in the type registry`);
          let r;
          if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) r = o.fromJson(e.value, n);else {
            const a = Object.assign({}, e);
            delete a["@type"], r = o.fromJson(a, n);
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
          return s.proto3.util.equals(o, e, n);
        }
      }
      n.Any = o, o.runtime = s.proto3, o.typeName = "google.protobuf.Any", o.fields = s.proto3.util.newFieldList(() => [{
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
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.Mixin = n.Method = n.Api = void 0;
      const t = a(9228),
        s = a(948),
        o = a(827),
        r = a(4100);
      class i extends t.Message {
        constructor(e) {
          super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = s.Syntax.PROTO2, r.proto3.util.initPartial(e, this);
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
        T: r.proto3.getEnumType(s.Syntax)
      }]);
      class m extends t.Message {
        constructor(e) {
          super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = s.Syntax.PROTO2, r.proto3.util.initPartial(e, this);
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
        T: s.Option,
        repeated: !0
      }, {
        no: 7,
        name: "syntax",
        kind: "enum",
        T: r.proto3.getEnumType(s.Syntax)
      }]);
      class l extends t.Message {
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
      "use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.CodeGeneratorResponse_File = n.CodeGeneratorResponse_Feature = n.CodeGeneratorResponse = n.CodeGeneratorRequest = n.Version = void 0;
      const t = a(9228),
        s = a(1099),
        o = a(8939);
      class r extends t.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(r, e, n);
        }
      }
      n.Version = r, r.runtime = s.proto2, r.typeName = "google.protobuf.compiler.Version", r.fields = s.proto2.util.newFieldList(() => [{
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
          return s.proto2.util.equals(i, e, n);
        }
      }
      n.CodeGeneratorRequest = i, i.runtime = s.proto2, i.typeName = "google.protobuf.compiler.CodeGeneratorRequest", i.fields = s.proto2.util.newFieldList(() => [{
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
          return s.proto2.util.equals(m, e, n);
        }
      }
      var l;
      n.CodeGeneratorResponse = m, m.runtime = s.proto2, m.typeName = "google.protobuf.compiler.CodeGeneratorResponse", m.fields = s.proto2.util.newFieldList(() => [{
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
      }(l || (n.CodeGeneratorResponse_Feature = l = {})), s.proto2.util.setEnumType(l, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
        no: 0,
        name: "FEATURE_NONE"
      }, {
        no: 1,
        name: "FEATURE_PROTO3_OPTIONAL"
      }, {
        no: 2,
        name: "FEATURE_SUPPORTS_EDITIONS"
      }]);
      class c extends t.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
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
          return s.proto2.util.equals(c, e, n);
        }
      }
      n.CodeGeneratorResponse_File = c, c.runtime = s.proto2, c.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", c.fields = s.proto2.util.newFieldList(() => [{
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