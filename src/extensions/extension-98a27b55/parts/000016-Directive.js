"use strict";

      Object.defineProperty(n, "__esModule", {
        value: !0
      }), n.GeneratedCodeInfo_Annotation_Semantic = n.GeneratedCodeInfo_Annotation = n.GeneratedCodeInfo = n.SourceCodeInfo_Location = n.SourceCodeInfo = n.FeatureSetDefaults_FeatureSetEditionDefault = n.FeatureSetDefaults = n.FeatureSet_JsonFormat = n.FeatureSet_MessageEncoding = n.FeatureSet_Utf8Validation = n.FeatureSet_RepeatedFieldEncoding = n.FeatureSet_EnumType = n.FeatureSet_FieldPresence = n.FeatureSet = n.UninterpretedOption_NamePart = n.UninterpretedOption = n.MethodOptions_IdempotencyLevel = n.MethodOptions = n.ServiceOptions = n.EnumValueOptions = n.EnumOptions = n.OneofOptions = n.FieldOptions_FeatureSupport = n.FieldOptions_EditionDefault = n.FieldOptions_OptionTargetType = n.FieldOptions_OptionRetention = n.FieldOptions_JSType = n.FieldOptions_CType = n.FieldOptions = n.MessageOptions = n.FileOptions_OptimizeMode = n.FileOptions = n.MethodDescriptorProto = n.ServiceDescriptorProto = n.EnumValueDescriptorProto = n.EnumDescriptorProto_EnumReservedRange = n.EnumDescriptorProto = n.OneofDescriptorProto = n.FieldDescriptorProto_Label = n.FieldDescriptorProto_Type = n.FieldDescriptorProto = n.ExtensionRangeOptions_Declaration = n.ExtensionRangeOptions_VerificationState = n.ExtensionRangeOptions = n.DescriptorProto_ReservedRange = n.DescriptorProto_ExtensionRange = n.DescriptorProto = n.FileDescriptorProto = n.FileDescriptorSet = n.Edition = void 0;
      const t = a(1099),
        s = a(9228);
      var o, r, i, m, l, c, d, u, p, T, _, g, k, f, h, v, y;
      !function (e) {
        e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX";
      }(o || (n.Edition = o = {})), t.proto2.util.setEnumType(o, "google.protobuf.Edition", [{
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
      }]);
      class E extends s.Message {
        constructor(e) {
          super(), this.file = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new E().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new E().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new E().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(E, e, n);
        }
      }
      n.FileDescriptorSet = E, E.runtime = t.proto2, E.typeName = "google.protobuf.FileDescriptorSet", E.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "file",
        kind: "message",
        T: S,
        repeated: !0
      }]);
      class S extends s.Message {
        constructor(e) {
          super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new S().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new S().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new S().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(S, e, n);
        }
      }
      n.FileDescriptorProto = S, S.runtime = t.proto2, S.typeName = "google.protobuf.FileDescriptorProto", S.fields = t.proto2.util.newFieldList(() => [{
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
        T: N,
        repeated: !0
      }, {
        no: 5,
        name: "enum_type",
        kind: "message",
        T: M,
        repeated: !0
      }, {
        no: 6,
        name: "service",
        kind: "message",
        T: D,
        repeated: !0
      }, {
        no: 7,
        name: "extension",
        kind: "message",
        T: C,
        repeated: !0
      }, {
        no: 8,
        name: "options",
        kind: "message",
        T: U,
        opt: !0
      }, {
        no: 9,
        name: "source_code_info",
        kind: "message",
        T: Z,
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
        T: t.proto2.getEnumType(o),
        opt: !0
      }]);
      class N extends s.Message {
        constructor(e) {
          super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new N().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new N().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new N().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(N, e, n);
        }
      }
      n.DescriptorProto = N, N.runtime = t.proto2, N.typeName = "google.protobuf.DescriptorProto", N.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "field",
        kind: "message",
        T: C,
        repeated: !0
      }, {
        no: 6,
        name: "extension",
        kind: "message",
        T: C,
        repeated: !0
      }, {
        no: 3,
        name: "nested_type",
        kind: "message",
        T: N,
        repeated: !0
      }, {
        no: 4,
        name: "enum_type",
        kind: "message",
        T: M,
        repeated: !0
      }, {
        no: 5,
        name: "extension_range",
        kind: "message",
        T: I,
        repeated: !0
      }, {
        no: 8,
        name: "oneof_decl",
        kind: "message",
        T: O,
        repeated: !0
      }, {
        no: 7,
        name: "options",
        kind: "message",
        T: F,
        opt: !0
      }, {
        no: 9,
        name: "reserved_range",
        kind: "message",
        T: R,
        repeated: !0
      }, {
        no: 10,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
      class I extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new I().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new I().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new I().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(I, e, n);
        }
      }
      n.DescriptorProto_ExtensionRange = I, I.runtime = t.proto2, I.typeName = "google.protobuf.DescriptorProto.ExtensionRange", I.fields = t.proto2.util.newFieldList(() => [{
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
        T: w,
        opt: !0
      }]);
      class R extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new R().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new R().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new R().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(R, e, n);
        }
      }
      n.DescriptorProto_ReservedRange = R, R.runtime = t.proto2, R.typeName = "google.protobuf.DescriptorProto.ReservedRange", R.fields = t.proto2.util.newFieldList(() => [{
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
      }]);
      class w extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], this.declaration = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new w().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new w().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new w().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(w, e, n);
        }
      }
      n.ExtensionRangeOptions = w, w.runtime = t.proto2, w.typeName = "google.protobuf.ExtensionRangeOptions", w.fields = t.proto2.util.newFieldList(() => [{
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: J,
        repeated: !0
      }, {
        no: 2,
        name: "declaration",
        kind: "message",
        T: b,
        repeated: !0
      }, {
        no: 50,
        name: "features",
        kind: "message",
        T: W,
        opt: !0
      }, {
        no: 3,
        name: "verification",
        kind: "enum",
        T: t.proto2.getEnumType(r),
        opt: !0,
        default: r.UNVERIFIED
      }]), function (e) {
        e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
      }(r || (n.ExtensionRangeOptions_VerificationState = r = {})), t.proto2.util.setEnumType(r, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
        no: 0,
        name: "DECLARATION"
      }, {
        no: 1,
        name: "UNVERIFIED"
      }]);
      class b extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new b().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new b().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new b().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(b, e, n);
        }
      }
      n.ExtensionRangeOptions_Declaration = b, b.runtime = t.proto2, b.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", b.fields = t.proto2.util.newFieldList(() => [{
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
      }]);
      class C extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new C().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new C().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new C().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(C, e, n);
        }
      }
      n.FieldDescriptorProto = C, C.runtime = t.proto2, C.typeName = "google.protobuf.FieldDescriptorProto", C.fields = t.proto2.util.newFieldList(() => [{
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
        T: t.proto2.getEnumType(m),
        opt: !0
      }, {
        no: 5,
        name: "type",
        kind: "enum",
        T: t.proto2.getEnumType(i),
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
        T: L,
        opt: !0
      }, {
        no: 17,
        name: "proto3_optional",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(i || (n.FieldDescriptorProto_Type = i = {})), t.proto2.util.setEnumType(i, "google.protobuf.FieldDescriptorProto.Type", [{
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
      }]), function (e) {
        e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED";
      }(m || (n.FieldDescriptorProto_Label = m = {})), t.proto2.util.setEnumType(m, "google.protobuf.FieldDescriptorProto.Label", [{
        no: 1,
        name: "LABEL_OPTIONAL"
      }, {
        no: 3,
        name: "LABEL_REPEATED"
      }, {
        no: 2,
        name: "LABEL_REQUIRED"
      }]);
      class O extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new O().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new O().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new O().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(O, e, n);
        }
      }
      n.OneofDescriptorProto = O, O.runtime = t.proto2, O.typeName = "google.protobuf.OneofDescriptorProto", O.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "options",
        kind: "message",
        T: q,
        opt: !0
      }]);
      class M extends s.Message {
        constructor(e) {
          super(), this.value = [], this.reservedRange = [], this.reservedName = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new M().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new M().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new M().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(M, e, n);
        }
      }
      n.EnumDescriptorProto = M, M.runtime = t.proto2, M.typeName = "google.protobuf.EnumDescriptorProto", M.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: A,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: j,
        opt: !0
      }, {
        no: 4,
        name: "reserved_range",
        kind: "message",
        T: P,
        repeated: !0
      }, {
        no: 5,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
      class P extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new P().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new P().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new P().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(P, e, n);
        }
      }
      n.EnumDescriptorProto_EnumReservedRange = P, P.runtime = t.proto2, P.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", P.fields = t.proto2.util.newFieldList(() => [{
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
      }]);
      class A extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new A().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new A().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new A().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(A, e, n);
        }
      }
      n.EnumValueDescriptorProto = A, A.runtime = t.proto2, A.typeName = "google.protobuf.EnumValueDescriptorProto", A.fields = t.proto2.util.newFieldList(() => [{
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
        T: $,
        opt: !0
      }]);
      class D extends s.Message {
        constructor(e) {
          super(), this.method = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new D().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new D().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new D().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(D, e, n);
        }
      }
      n.ServiceDescriptorProto = D, D.runtime = t.proto2, D.typeName = "google.protobuf.ServiceDescriptorProto", D.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: x,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: Y,
        opt: !0
      }]);
      class x extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new x().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new x().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new x().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(x, e, n);
        }
      }
      n.MethodDescriptorProto = x, x.runtime = t.proto2, x.typeName = "google.protobuf.MethodDescriptorProto", x.fields = t.proto2.util.newFieldList(() => [{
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
        T: V,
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
      }]);
      class U extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new U().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new U().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new U().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(U, e, n);
        }
      }
      n.FileOptions = U, U.runtime = t.proto2, U.typeName = "google.protobuf.FileOptions", U.fields = t.proto2.util.newFieldList(() => [{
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
        T: t.proto2.getEnumType(l),
        opt: !0,
        default: l.SPEED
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
        T: W,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: J,
        repeated: !0
      }]), function (e) {
        e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
      }(l || (n.FileOptions_OptimizeMode = l = {})), t.proto2.util.setEnumType(l, "google.protobuf.FileOptions.OptimizeMode", [{
        no: 1,
        name: "SPEED"
      }, {
        no: 2,
        name: "CODE_SIZE"
      }, {
        no: 3,
        name: "LITE_RUNTIME"
      }]);
      class F extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new F().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new F().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new F().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(F, e, n);
        }
      }
      n.MessageOptions = F, F.runtime = t.proto2, F.typeName = "google.protobuf.MessageOptions", F.fields = t.proto2.util.newFieldList(() => [{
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
        T: W,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: J,
        repeated: !0
      }]);
      class L extends s.Message {
        constructor(e) {
          super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new L().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new L().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new L().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(L, e, n);
        }
      }
      n.FieldOptions = L, L.runtime = t.proto2, L.typeName = "google.protobuf.FieldOptions", L.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "ctype",
        kind: "enum",
        T: t.proto2.getEnumType(c),
        opt: !0,
        default: c.STRING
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
        T: t.proto2.getEnumType(d),
        opt: !0,
        default: d.JS_NORMAL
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
        T: t.proto2.getEnumType(u),
        opt: !0
      }, {
        no: 19,
        name: "targets",
        kind: "enum",
        T: t.proto2.getEnumType(p),
        repeated: !0
      }, {
        no: 20,
        name: "edition_defaults",
        kind: "message",
        T: B,
        repeated: !0
      }, {
        no: 21,
        name: "features",
        kind: "message",
        T: W,
        opt: !0
      }, {
        no: 22,
        name: "feature_support",
        kind: "message",
        T: G,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: J,
        repeated: !0
      }]), function (e) {
        e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
      }(c || (n.FieldOptions_CType = c = {})), t.proto2.util.setEnumType(c, "google.protobuf.FieldOptions.CType", [{
        no: 0,
        name: "STRING"
      }, {
        no: 1,
        name: "CORD"
      }, {
        no: 2,
        name: "STRING_PIECE"
      }]), function (e) {
        e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
      }(d || (n.FieldOptions_JSType = d = {})), t.proto2.util.setEnumType(d, "google.protobuf.FieldOptions.JSType", [{
        no: 0,
        name: "JS_NORMAL"
      }, {
        no: 1,
        name: "JS_STRING"
      }, {
        no: 2,
        name: "JS_NUMBER"
      }]), function (e) {
        e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
      }(u || (n.FieldOptions_OptionRetention = u = {})), t.proto2.util.setEnumType(u, "google.protobuf.FieldOptions.OptionRetention", [{
        no: 0,
        name: "RETENTION_UNKNOWN"
      }, {
        no: 1,
        name: "RETENTION_RUNTIME"
      }, {
        no: 2,
        name: "RETENTION_SOURCE"
      }]), function (e) {
        e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
      }(p || (n.FieldOptions_OptionTargetType = p = {})), t.proto2.util.setEnumType(p, "google.protobuf.FieldOptions.OptionTargetType", [{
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
      }]);
      class B extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new B().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new B().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new B().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(B, e, n);
        }
      }
      n.FieldOptions_EditionDefault = B, B.runtime = t.proto2, B.typeName = "google.protobuf.FieldOptions.EditionDefault", B.fields = t.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: t.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
      class G extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new G().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new G().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new G().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(G, e, n);
        }
      }
      n.FieldOptions_FeatureSupport = G, G.runtime = t.proto2, G.typeName = "google.protobuf.FieldOptions.FeatureSupport", G.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "edition_introduced",
        kind: "enum",
        T: t.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 2,
        name: "edition_deprecated",
        kind: "enum",
        T: t.proto2.getEnumType(o),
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
        T: t.proto2.getEnumType(o),
        opt: !0
      }]);
      class q extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new q().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new q().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new q().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(q, e, n);
        }
      }
      n.OneofOptions = q, q.runtime = t.proto2, q.typeName = "google.protobuf.OneofOptions", q.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "features",
        kind: "message",
        T: W,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: J,
        repeated: !0
      }]);
      class j extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new j().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new j().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new j().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(j, e, n);
        }
      }