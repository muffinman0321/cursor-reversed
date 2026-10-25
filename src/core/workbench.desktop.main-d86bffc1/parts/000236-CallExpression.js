I(), wTi(), Iee(), S0e = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(S0e || {}), Do.util.setEnumType(S0e, "google.protobuf.Edition", [{
        no: 0,
        name: "EDITION_UNKNOWN"
      }, {
        no: 900,
        name: "EDITION_LEGACY"
      }, {
        no: 998,
        name: "EDITION_PROTO2"
      }, {
        no: 999,
        name: "EDITION_PROTO3"
      }, {
        no: 1e3,
        name: "EDITION_2023"
      }, {
        no: 1001,
        name: "EDITION_2024"
      }, {
        no: 1,
        name: "EDITION_1_TEST_ONLY"
      }, {
        no: 2,
        name: "EDITION_2_TEST_ONLY"
      }, {
        no: 99997,
        name: "EDITION_99997_TEST_ONLY"
      }, {
        no: 99998,
        name: "EDITION_99998_TEST_ONLY"
      }, {
        no: 99999,
        name: "EDITION_99999_TEST_ONLY"
      }, {
        no: 2147483647,
        name: "EDITION_MAX"
      }]), CTi = class tii extends Cg {
        constructor(t) {
          super(), this.file = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new tii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new tii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new tii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(tii, t, n);
        }
      }, CTi.runtime = Do, CTi.typeName = "google.protobuf.FileDescriptorSet", CTi.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "file",
        kind: "message",
        T: TTi,
        repeated: !0
      }]), Ukn = class nii extends Cg {
        constructor(t) {
          super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new nii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new nii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new nii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(nii, t, n);
        }
      }, Ukn.runtime = Do, Ukn.typeName = "google.protobuf.FileDescriptorProto", Ukn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "package",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "dependency",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 10,
        name: "public_dependency",
        kind: "scalar",
        T: 5,
        repeated: !0
      }, {
        no: 11,
        name: "weak_dependency",
        kind: "scalar",
        T: 5,
        repeated: !0
      }, {
        no: 4,
        name: "message_type",
        kind: "message",
        T: Jsl,
        repeated: !0
      }, {
        no: 5,
        name: "enum_type",
        kind: "message",
        T: cms,
        repeated: !0
      }, {
        no: 6,
        name: "service",
        kind: "message",
        T: aol,
        repeated: !0
      }, {
        no: 7,
        name: "extension",
        kind: "message",
        T: ITi,
        repeated: !0
      }, {
        no: 8,
        name: "options",
        kind: "message",
        T: lol,
        opt: !0
      }, {
        no: 9,
        name: "source_code_info",
        kind: "message",
        T: yol,
        opt: !0
      }, {
        no: 12,
        name: "syntax",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "edition",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }]), TTi = Ukn, T9t = class iii extends Cg {
        constructor(t) {
          super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new iii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new iii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new iii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(iii, t, n);
        }
      }, T9t.runtime = Do, T9t.typeName = "google.protobuf.DescriptorProto", T9t.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "field",
        kind: "message",
        T: ITi,
        repeated: !0
      }, {
        no: 6,
        name: "extension",
        kind: "message",
        T: ITi,
        repeated: !0
      }, {
        no: 3,
        name: "nested_type",
        kind: "message",
        T: T9t,
        repeated: !0
      }, {
        no: 4,
        name: "enum_type",
        kind: "message",
        T: cms,
        repeated: !0
      }, {
        no: 5,
        name: "extension_range",
        kind: "message",
        T: eol,
        repeated: !0
      }, {
        no: 8,
        name: "oneof_decl",
        kind: "message",
        T: rol,
        repeated: !0
      }, {
        no: 7,
        name: "options",
        kind: "message",
        T: uol,
        opt: !0
      }, {
        no: 9,
        name: "reserved_range",
        kind: "message",
        T: tol,
        repeated: !0
      }, {
        no: 10,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Jsl = T9t, $kn = class rii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new rii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new rii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new rii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(rii, t, n);
        }
      }, $kn.runtime = Do, $kn.typeName = "google.protobuf.DescriptorProto.ExtensionRange", $kn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "start",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "end",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: nol,
        opt: !0
      }]), eol = $kn, Hkn = class sii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new sii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new sii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new sii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(sii, t, n);
        }
      }, Hkn.runtime = Do, Hkn.typeName = "google.protobuf.DescriptorProto.ReservedRange", Hkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "start",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "end",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), tol = Hkn, Wkn = class oii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], this.declaration = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new oii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new oii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new oii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(oii, t, n);
        }
      }, Wkn.runtime = Do, Wkn.typeName = "google.protobuf.ExtensionRangeOptions", Wkn.fields = Do.util.newFieldList(() => [{
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }, {
        no: 2,
        name: "declaration",
        kind: "message",
        T: iol,
        repeated: !0
      }, {
        no: 50,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 3,
        name: "verification",
        kind: "enum",
        T: Do.getEnumType(ETi),
        opt: !0,
        default: 1
      }]), nol = Wkn, ETi = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(ETi || {}), Do.util.setEnumType(ETi, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
        no: 0,
        name: "DECLARATION"
      }, {
        no: 1,
        name: "UNVERIFIED"
      }]), Gkn = class aii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new aii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new aii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new aii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(aii, t, n);
        }
      }, Gkn.runtime = Do, Gkn.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Gkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "number",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "full_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "reserved",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "repeated",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), iol = Gkn, jkn = class cii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new cii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new cii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new cii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(cii, t, n);
        }
      }, jkn.runtime = Do, jkn.typeName = "google.protobuf.FieldDescriptorProto", jkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "number",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "label",
        kind: "enum",
        T: Do.getEnumType(xTi),
        opt: !0
      }, {
        no: 5,
        name: "type",
        kind: "enum",
        T: Do.getEnumType(F5),
        opt: !0
      }, {
        no: 6,
        name: "type_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "extendee",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "default_value",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "oneof_index",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 10,
        name: "json_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "options",
        kind: "message",
        T: dol,
        opt: !0
      }, {
        no: 17,
        name: "proto3_optional",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), ITi = jkn, F5 = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(F5 || {}), Do.util.setEnumType(F5, "google.protobuf.FieldDescriptorProto.Type", [{
        no: 1,
        name: "TYPE_DOUBLE"
      }, {
        no: 2,
        name: "TYPE_FLOAT"
      }, {
        no: 3,
        name: "TYPE_INT64"
      }, {
        no: 4,
        name: "TYPE_UINT64"
      }, {
        no: 5,
        name: "TYPE_INT32"
      }, {
        no: 6,
        name: "TYPE_FIXED64"
      }, {
        no: 7,
        name: "TYPE_FIXED32"
      }, {
        no: 8,
        name: "TYPE_BOOL"
      }, {
        no: 9,
        name: "TYPE_STRING"
      }, {
        no: 10,
        name: "TYPE_GROUP"
      }, {
        no: 11,
        name: "TYPE_MESSAGE"
      }, {
        no: 12,
        name: "TYPE_BYTES"
      }, {
        no: 13,
        name: "TYPE_UINT32"
      }, {
        no: 14,
        name: "TYPE_ENUM"
      }, {
        no: 15,
        name: "TYPE_SFIXED32"
      }, {
        no: 16,
        name: "TYPE_SFIXED64"
      }, {
        no: 17,
        name: "TYPE_SINT32"
      }, {
        no: 18,
        name: "TYPE_SINT64"
      }]), xTi = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(xTi || {}), Do.util.setEnumType(xTi, "google.protobuf.FieldDescriptorProto.Label", [{
        no: 1,
        name: "LABEL_OPTIONAL"
      }, {
        no: 3,
        name: "LABEL_REPEATED"
      }, {
        no: 2,
        name: "LABEL_REQUIRED"
      }]), Vkn = class lii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new lii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new lii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new lii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(lii, t, n);
        }
      }, Vkn.runtime = Do, Vkn.typeName = "google.protobuf.OneofDescriptorProto", Vkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "options",
        kind: "message",
        T: pol,
        opt: !0
      }]), rol = Vkn, qkn = class uii extends Cg {
        constructor(t) {
          super(), this.value = [], this.reservedRange = [], this.reservedName = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new uii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new uii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new uii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(uii, t, n);
        }
      }, qkn.runtime = Do, qkn.typeName = "google.protobuf.EnumDescriptorProto", qkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: ool,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: mol,
        opt: !0
      }, {
        no: 4,
        name: "reserved_range",
        kind: "message",
        T: sol,
        repeated: !0
      }, {
        no: 5,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), cms = qkn, zkn = class dii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new dii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new dii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new dii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(dii, t, n);
        }
      }, zkn.runtime = Do, zkn.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", zkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "start",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "end",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), sol = zkn, Kkn = class hii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new hii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new hii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new hii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(hii, t, n);
        }
      }, Kkn.runtime = Do, Kkn.typeName = "google.protobuf.EnumValueDescriptorProto", Kkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "number",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: gol,
        opt: !0
      }]), ool = Kkn, Ykn = class pii extends Cg {
        constructor(t) {
          super(), this.method = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new pii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new pii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new pii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(pii, t, n);
        }
      }, Ykn.runtime = Do, Ykn.typeName = "google.protobuf.ServiceDescriptorProto", Ykn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: col,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: fol,
        opt: !0
      }]), aol = Ykn, Xkn = class mii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new mii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new mii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new mii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(mii, t, n);
        }
      }, Xkn.runtime = Do, Xkn.typeName = "google.protobuf.MethodDescriptorProto", Xkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "input_type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "output_type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "options",
        kind: "message",
        T: vol,
        opt: !0
      }, {
        no: 5,
        name: "client_streaming",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 6,
        name: "server_streaming",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }]), col = Xkn, Zkn = class gii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new gii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new gii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new gii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(gii, t, n);
        }
      }, Zkn.runtime = Do, Zkn.typeName = "google.protobuf.FileOptions", Zkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "java_package",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "java_outer_classname",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "java_multiple_files",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 20,
        name: "java_generate_equals_and_hash",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 27,
        name: "java_string_check_utf8",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 9,
        name: "optimize_for",
        kind: "enum",
        T: Do.getEnumType(ATi),
        opt: !0,
        default: 1
      }, {
        no: 11,
        name: "go_package",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "cc_generic_services",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 17,
        name: "java_generic_services",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 18,
        name: "py_generic_services",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 23,
        name: "deprecated",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 31,
        name: "cc_enable_arenas",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !0
      }, {
        no: 36,
        name: "objc_class_prefix",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 37,
        name: "csharp_namespace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 39,
        name: "swift_prefix",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 40,
        name: "php_class_prefix",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 41,
        name: "php_namespace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 44,
        name: "php_metadata_namespace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 45,
        name: "ruby_package",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 50,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), lol = Zkn, ATi = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(ATi || {}), Do.util.setEnumType(ATi, "google.protobuf.FileOptions.OptimizeMode", [{
        no: 1,
        name: "SPEED"
      }, {
        no: 2,
        name: "CODE_SIZE"
      }, {
        no: 3,
        name: "LITE_RUNTIME"
      }]), Qkn = class fii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new fii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new fii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new fii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(fii, t, n);
        }
      }, Qkn.runtime = Do, Qkn.typeName = "google.protobuf.MessageOptions", Qkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "message_set_wire_format",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 2,
        name: "no_standard_descriptor_accessor",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 3,
        name: "deprecated",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 7,
        name: "map_entry",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 11,
        name: "deprecated_legacy_json_field_conflicts",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), uol = Qkn, Jkn = class vii extends Cg {
        constructor(t) {
          super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new vii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new vii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new vii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(vii, t, n);
        }
      }, Jkn.runtime = Do, Jkn.typeName = "google.protobuf.FieldOptions", Jkn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "ctype",
        kind: "enum",
        T: Do.getEnumType(RTi),
        opt: !0,
        default: 0
      }, {
        no: 2,
        name: "packed",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "jstype",
        kind: "enum",
        T: Do.getEnumType(MTi),
        opt: !0,
        default: 0
      }, {
        no: 5,
        name: "lazy",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 15,
        name: "unverified_lazy",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 3,
        name: "deprecated",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 10,
        name: "weak",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 16,
        name: "debug_redact",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 17,
        name: "retention",
        kind: "enum",
        T: Do.getEnumType(DTi),
        opt: !0
      }, {
        no: 19,
        name: "targets",
        kind: "enum",
        T: Do.getEnumType(PTi),
        repeated: !0
      }, {
        no: 20,
        name: "edition_defaults",
        kind: "message",
        T: hol,
        repeated: !0
      }, {
        no: 21,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 22,
        name: "feature_support",
        kind: "message",
        T: lms,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), dol = Jkn, RTi = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(RTi || {}), Do.util.setEnumType(RTi, "google.protobuf.FieldOptions.CType", [{
        no: 0,
        name: "STRING"
      }, {
        no: 1,
        name: "CORD"
      }, {
        no: 2,
        name: "STRING_PIECE"
      }]), MTi = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(MTi || {}), Do.util.setEnumType(MTi, "google.protobuf.FieldOptions.JSType", [{
        no: 0,
        name: "JS_NORMAL"
      }, {
        no: 1,
        name: "JS_STRING"
      }, {
        no: 2,
        name: "JS_NUMBER"
      }]), DTi = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(DTi || {}), Do.util.setEnumType(DTi, "google.protobuf.FieldOptions.OptionRetention", [{
        no: 0,
        name: "RETENTION_UNKNOWN"
      }, {
        no: 1,
        name: "RETENTION_RUNTIME"
      }, {
        no: 2,
        name: "RETENTION_SOURCE"
      }]), PTi = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(PTi || {}), Do.util.setEnumType(PTi, "google.protobuf.FieldOptions.OptionTargetType", [{
        no: 0,
        name: "TARGET_TYPE_UNKNOWN"
      }, {
        no: 1,
        name: "TARGET_TYPE_FILE"
      }, {
        no: 2,
        name: "TARGET_TYPE_EXTENSION_RANGE"
      }, {
        no: 3,
        name: "TARGET_TYPE_MESSAGE"
      }, {
        no: 4,
        name: "TARGET_TYPE_FIELD"
      }, {
        no: 5,
        name: "TARGET_TYPE_ONEOF"
      }, {
        no: 6,
        name: "TARGET_TYPE_ENUM"
      }, {
        no: 7,
        name: "TARGET_TYPE_ENUM_ENTRY"
      }, {
        no: 8,
        name: "TARGET_TYPE_SERVICE"
      }, {
        no: 9,
        name: "TARGET_TYPE_METHOD"
      }]), ewn = class _ii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new _ii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new _ii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new _ii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(_ii, t, n);
        }
      }, ewn.runtime = Do, ewn.typeName = "google.protobuf.FieldOptions.EditionDefault", ewn.fields = Do.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), hol = ewn, twn = class bii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new bii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new bii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new bii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(bii, t, n);
        }
      }, twn.runtime = Do, twn.typeName = "google.protobuf.FieldOptions.FeatureSupport", twn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "edition_introduced",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }, {
        no: 2,
        name: "edition_deprecated",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }, {
        no: 3,
        name: "deprecation_warning",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "edition_removed",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }]), lms = twn, nwn = class yii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new yii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new yii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new yii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(yii, t, n);
        }
      }, nwn.runtime = Do, nwn.typeName = "google.protobuf.OneofOptions", nwn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), pol = nwn, iwn = class Sii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Sii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Sii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Sii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Sii, t, n);
        }
      }, iwn.runtime = Do, iwn.typeName = "google.protobuf.EnumOptions", iwn.fields = Do.util.newFieldList(() => [{
        no: 2,
        name: "allow_alias",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "deprecated",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 6,
        name: "deprecated_legacy_json_field_conflicts",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 7,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), mol = iwn, rwn = class kii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new kii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new kii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new kii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(kii, t, n);
        }
      }, rwn.runtime = Do, rwn.typeName = "google.protobuf.EnumValueOptions", rwn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "deprecated",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 2,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 3,
        name: "debug_redact",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 4,
        name: "feature_support",
        kind: "message",
        T: lms,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), gol = rwn, swn = class wii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new wii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new wii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new wii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(wii, t, n);
        }
      }, swn.runtime = Do, swn.typeName = "google.protobuf.ServiceOptions", swn.fields = Do.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 33,
        name: "deprecated",
        kind: "scalar",
        T: 8,
        opt: !0,
        default: !1
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), fol = swn