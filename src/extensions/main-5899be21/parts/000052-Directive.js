"use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.GeneratedCodeInfo_Annotation_Semantic = r.GeneratedCodeInfo_Annotation = r.GeneratedCodeInfo = r.SourceCodeInfo_Location = r.SourceCodeInfo = r.FeatureSetDefaults_FeatureSetEditionDefault = r.FeatureSetDefaults = r.FeatureSet_JsonFormat = r.FeatureSet_MessageEncoding = r.FeatureSet_Utf8Validation = r.FeatureSet_RepeatedFieldEncoding = r.FeatureSet_EnumType = r.FeatureSet_FieldPresence = r.FeatureSet = r.UninterpretedOption_NamePart = r.UninterpretedOption = r.MethodOptions_IdempotencyLevel = r.MethodOptions = r.ServiceOptions = r.EnumValueOptions = r.EnumOptions = r.OneofOptions = r.FieldOptions_FeatureSupport = r.FieldOptions_EditionDefault = r.FieldOptions_OptionTargetType = r.FieldOptions_OptionRetention = r.FieldOptions_JSType = r.FieldOptions_CType = r.FieldOptions = r.MessageOptions = r.FileOptions_OptimizeMode = r.FileOptions = r.MethodDescriptorProto = r.ServiceDescriptorProto = r.EnumValueDescriptorProto = r.EnumDescriptorProto_EnumReservedRange = r.EnumDescriptorProto = r.OneofDescriptorProto = r.FieldDescriptorProto_Label = r.FieldDescriptorProto_Type = r.FieldDescriptorProto = r.ExtensionRangeOptions_Declaration = r.ExtensionRangeOptions_VerificationState = r.ExtensionRangeOptions = r.DescriptorProto_ReservedRange = r.DescriptorProto_ExtensionRange = r.DescriptorProto = r.FileDescriptorProto = r.FileDescriptorSet = r.Edition = void 0;
      const n = e(1099),
        s = e(9228);
      var i, o, a, u, c, l, m, d, f, p, h, g, _, y, w, J, S;
      !function (t) {
        t[t.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", t[t.EDITION_LEGACY = 900] = "EDITION_LEGACY", t[t.EDITION_PROTO2 = 998] = "EDITION_PROTO2", t[t.EDITION_PROTO3 = 999] = "EDITION_PROTO3", t[t.EDITION_2023 = 1e3] = "EDITION_2023", t[t.EDITION_2024 = 1001] = "EDITION_2024", t[t.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", t[t.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", t[t.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", t[t.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", t[t.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", t[t.EDITION_MAX = 2147483647] = "EDITION_MAX";
      }(i || (r.Edition = i = {})), n.proto2.util.setEnumType(i, "google.protobuf.Edition", [{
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
      class B extends s.Message {
        constructor(t) {
          super(), this.file = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new B().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new B().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new B().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(B, t, r);
        }
      }
      r.FileDescriptorSet = B, B.runtime = n.proto2, B.typeName = "google.protobuf.FileDescriptorSet", B.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "file",
        kind: "message",
        T: q,
        repeated: !0
      }]);
      class q extends s.Message {
        constructor(t) {
          super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new q().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new q().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new q().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(q, t, r);
        }
      }
      r.FileDescriptorProto = q, q.runtime = n.proto2, q.typeName = "google.protobuf.FileDescriptorProto", q.fields = n.proto2.util.newFieldList(() => [{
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
        T: b,
        repeated: !0
      }, {
        no: 5,
        name: "enum_type",
        kind: "message",
        T: E,
        repeated: !0
      }, {
        no: 6,
        name: "service",
        kind: "message",
        T: U,
        repeated: !0
      }, {
        no: 7,
        name: "extension",
        kind: "message",
        T,
        repeated: !0
      }, {
        no: 8,
        name: "options",
        kind: "message",
        T: O,
        opt: !0
      }, {
        no: 9,
        name: "source_code_info",
        kind: "message",
        T: Y,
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
        T: n.proto2.getEnumType(i),
        opt: !0
      }]);
      class b extends s.Message {
        constructor(t) {
          super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new b().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new b().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new b().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(b, t, r);
        }
      }
      r.DescriptorProto = b, b.runtime = n.proto2, b.typeName = "google.protobuf.DescriptorProto", b.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "field",
        kind: "message",
        T,
        repeated: !0
      }, {
        no: 6,
        name: "extension",
        kind: "message",
        T,
        repeated: !0
      }, {
        no: 3,
        name: "nested_type",
        kind: "message",
        T: b,
        repeated: !0
      }, {
        no: 4,
        name: "enum_type",
        kind: "message",
        T: E,
        repeated: !0
      }, {
        no: 5,
        name: "extension_range",
        kind: "message",
        T: v,
        repeated: !0
      }, {
        no: 8,
        name: "oneof_decl",
        kind: "message",
        T: x,
        repeated: !0
      }, {
        no: 7,
        name: "options",
        kind: "message",
        T: N,
        opt: !0
      }, {
        no: 9,
        name: "reserved_range",
        kind: "message",
        T: k,
        repeated: !0
      }, {
        no: 10,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
      class v extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new v().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new v().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new v().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(v, t, r);
        }
      }
      r.DescriptorProto_ExtensionRange = v, v.runtime = n.proto2, v.typeName = "google.protobuf.DescriptorProto.ExtensionRange", v.fields = n.proto2.util.newFieldList(() => [{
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
        T: P,
        opt: !0
      }]);
      class k extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new k().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new k().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new k().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(k, t, r);
        }
      }
      r.DescriptorProto_ReservedRange = k, k.runtime = n.proto2, k.typeName = "google.protobuf.DescriptorProto.ReservedRange", k.fields = n.proto2.util.newFieldList(() => [{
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
      class P extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], this.declaration = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new P().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new P().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new P().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(P, t, r);
        }
      }
      r.ExtensionRangeOptions = P, P.runtime = n.proto2, P.typeName = "google.protobuf.ExtensionRangeOptions", P.fields = n.proto2.util.newFieldList(() => [{
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }, {
        no: 2,
        name: "declaration",
        kind: "message",
        T: I,
        repeated: !0
      }, {
        no: 50,
        name: "features",
        kind: "message",
        T: H,
        opt: !0
      }, {
        no: 3,
        name: "verification",
        kind: "enum",
        T: n.proto2.getEnumType(o),
        opt: !0,
        default: o.UNVERIFIED
      }]), function (t) {
        t[t.DECLARATION = 0] = "DECLARATION", t[t.UNVERIFIED = 1] = "UNVERIFIED";
      }(o || (r.ExtensionRangeOptions_VerificationState = o = {})), n.proto2.util.setEnumType(o, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
        no: 0,
        name: "DECLARATION"
      }, {
        no: 1,
        name: "UNVERIFIED"
      }]);
      class I extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new I().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new I().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new I().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(I, t, r);
        }
      }
      r.ExtensionRangeOptions_Declaration = I, I.runtime = n.proto2, I.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", I.fields = n.proto2.util.newFieldList(() => [{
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
      class T extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new T().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new T().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new T().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(T, t, r);
        }
      }
      r.FieldDescriptorProto = T, T.runtime = n.proto2, T.typeName = "google.protobuf.FieldDescriptorProto", T.fields = n.proto2.util.newFieldList(() => [{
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
        T: n.proto2.getEnumType(u),
        opt: !0
      }, {
        no: 5,
        name: "type",
        kind: "enum",
        T: n.proto2.getEnumType(a),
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
        T: M,
        opt: !0
      }, {
        no: 17,
        name: "proto3_optional",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), function (t) {
        t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.GROUP = 10] = "GROUP", t[t.MESSAGE = 11] = "MESSAGE", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.ENUM = 14] = "ENUM", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64";
      }(a || (r.FieldDescriptorProto_Type = a = {})), n.proto2.util.setEnumType(a, "google.protobuf.FieldDescriptorProto.Type", [{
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
      }]), function (t) {
        t[t.OPTIONAL = 1] = "OPTIONAL", t[t.REPEATED = 3] = "REPEATED", t[t.REQUIRED = 2] = "REQUIRED";
      }(u || (r.FieldDescriptorProto_Label = u = {})), n.proto2.util.setEnumType(u, "google.protobuf.FieldDescriptorProto.Label", [{
        no: 1,
        name: "LABEL_OPTIONAL"
      }, {
        no: 3,
        name: "LABEL_REPEATED"
      }, {
        no: 2,
        name: "LABEL_REQUIRED"
      }]);
      class x extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new x().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new x().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new x().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(x, t, r);
        }
      }
      r.OneofDescriptorProto = x, x.runtime = n.proto2, x.typeName = "google.protobuf.OneofDescriptorProto", x.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "options",
        kind: "message",
        T: F,
        opt: !0
      }]);
      class E extends s.Message {
        constructor(t) {
          super(), this.value = [], this.reservedRange = [], this.reservedName = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new E().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new E().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new E().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(E, t, r);
        }
      }
      r.EnumDescriptorProto = E, E.runtime = n.proto2, E.typeName = "google.protobuf.EnumDescriptorProto", E.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: C,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: L,
        opt: !0
      }, {
        no: 4,
        name: "reserved_range",
        kind: "message",
        T: R,
        repeated: !0
      }, {
        no: 5,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
      class R extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new R().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new R().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new R().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(R, t, r);
        }
      }
      r.EnumDescriptorProto_EnumReservedRange = R, R.runtime = n.proto2, R.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", R.fields = n.proto2.util.newFieldList(() => [{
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
      class C extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new C().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new C().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new C().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(C, t, r);
        }
      }
      r.EnumValueDescriptorProto = C, C.runtime = n.proto2, C.typeName = "google.protobuf.EnumValueDescriptorProto", C.fields = n.proto2.util.newFieldList(() => [{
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
        T: G,
        opt: !0
      }]);
      class U extends s.Message {
        constructor(t) {
          super(), this.method = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new U().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new U().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new U().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(U, t, r);
        }
      }
      r.ServiceDescriptorProto = U, U.runtime = n.proto2, U.typeName = "google.protobuf.ServiceDescriptorProto", U.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: A,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: z,
        opt: !0
      }]);
      class A extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new A().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new A().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new A().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(A, t, r);
        }
      }
      r.MethodDescriptorProto = A, A.runtime = n.proto2, A.typeName = "google.protobuf.MethodDescriptorProto", A.fields = n.proto2.util.newFieldList(() => [{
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
        T: K,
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
      class O extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new O().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new O().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new O().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(O, t, r);
        }
      }
      r.FileOptions = O, O.runtime = n.proto2, O.typeName = "google.protobuf.FileOptions", O.fields = n.proto2.util.newFieldList(() => [{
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
        T: n.proto2.getEnumType(c),
        opt: !0,
        default: c.SPEED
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
        T: H,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]), function (t) {
        t[t.SPEED = 1] = "SPEED", t[t.CODE_SIZE = 2] = "CODE_SIZE", t[t.LITE_RUNTIME = 3] = "LITE_RUNTIME";
      }(c || (r.FileOptions_OptimizeMode = c = {})), n.proto2.util.setEnumType(c, "google.protobuf.FileOptions.OptimizeMode", [{
        no: 1,
        name: "SPEED"
      }, {
        no: 2,
        name: "CODE_SIZE"
      }, {
        no: 3,
        name: "LITE_RUNTIME"
      }]);
      class N extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new N().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new N().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new N().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(N, t, r);
        }
      }
      r.MessageOptions = N, N.runtime = n.proto2, N.typeName = "google.protobuf.MessageOptions", N.fields = n.proto2.util.newFieldList(() => [{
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
        T: H,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]);
      class M extends s.Message {
        constructor(t) {
          super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new M().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new M().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new M().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(M, t, r);
        }
      }
      r.FieldOptions = M, M.runtime = n.proto2, M.typeName = "google.protobuf.FieldOptions", M.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "ctype",
        kind: "enum",
        T: n.proto2.getEnumType(l),
        opt: !0,
        default: l.STRING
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
        T: n.proto2.getEnumType(m),
        opt: !0,
        default: m.JS_NORMAL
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
        T: n.proto2.getEnumType(d),
        opt: !0
      }, {
        no: 19,
        name: "targets",
        kind: "enum",
        T: n.proto2.getEnumType(f),
        repeated: !0
      }, {
        no: 20,
        name: "edition_defaults",
        kind: "message",
        T: $,
        repeated: !0
      }, {
        no: 21,
        name: "features",
        kind: "message",
        T: H,
        opt: !0
      }, {
        no: 22,
        name: "feature_support",
        kind: "message",
        T: D,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]), function (t) {
        t[t.STRING = 0] = "STRING", t[t.CORD = 1] = "CORD", t[t.STRING_PIECE = 2] = "STRING_PIECE";
      }(l || (r.FieldOptions_CType = l = {})), n.proto2.util.setEnumType(l, "google.protobuf.FieldOptions.CType", [{
        no: 0,
        name: "STRING"
      }, {
        no: 1,
        name: "CORD"
      }, {
        no: 2,
        name: "STRING_PIECE"
      }]), function (t) {
        t[t.JS_NORMAL = 0] = "JS_NORMAL", t[t.JS_STRING = 1] = "JS_STRING", t[t.JS_NUMBER = 2] = "JS_NUMBER";
      }(m || (r.FieldOptions_JSType = m = {})), n.proto2.util.setEnumType(m, "google.protobuf.FieldOptions.JSType", [{
        no: 0,
        name: "JS_NORMAL"
      }, {
        no: 1,
        name: "JS_STRING"
      }, {
        no: 2,
        name: "JS_NUMBER"
      }]), function (t) {
        t[t.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", t[t.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", t[t.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
      }(d || (r.FieldOptions_OptionRetention = d = {})), n.proto2.util.setEnumType(d, "google.protobuf.FieldOptions.OptionRetention", [{
        no: 0,
        name: "RETENTION_UNKNOWN"
      }, {
        no: 1,
        name: "RETENTION_RUNTIME"
      }, {
        no: 2,
        name: "RETENTION_SOURCE"
      }]), function (t) {
        t[t.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", t[t.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", t[t.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", t[t.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", t[t.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", t[t.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", t[t.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", t[t.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", t[t.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", t[t.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
      }(f || (r.FieldOptions_OptionTargetType = f = {})), n.proto2.util.setEnumType(f, "google.protobuf.FieldOptions.OptionTargetType", [{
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
      class $ extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new $().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new $().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new $().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals($, t, r);
        }
      }
      r.FieldOptions_EditionDefault = $, $.runtime = n.proto2, $.typeName = "google.protobuf.FieldOptions.EditionDefault", $.fields = n.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: n.proto2.getEnumType(i),
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
      class D extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new D().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new D().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new D().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(D, t, r);
        }
      }
      r.FieldOptions_FeatureSupport = D, D.runtime = n.proto2, D.typeName = "google.protobuf.FieldOptions.FeatureSupport", D.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "edition_introduced",
        kind: "enum",
        T: n.proto2.getEnumType(i),
        opt: !0
      }, {
        no: 2,
        name: "edition_deprecated",
        kind: "enum",
        T: n.proto2.getEnumType(i),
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
        T: n.proto2.getEnumType(i),
        opt: !0
      }]);
      class F extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new F().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new F().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new F().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(F, t, r);
        }
      }
      r.OneofOptions = F, F.runtime = n.proto2, F.typeName = "google.protobuf.OneofOptions", F.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "features",
        kind: "message",
        T: H,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]);
      class L extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new L().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new L().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new L().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(L, t, r);
        }
      }