"use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.GeneratedCodeInfo_Annotation_Semantic = t.GeneratedCodeInfo_Annotation = t.GeneratedCodeInfo = t.SourceCodeInfo_Location = t.SourceCodeInfo = t.FeatureSetDefaults_FeatureSetEditionDefault = t.FeatureSetDefaults = t.FeatureSet_JsonFormat = t.FeatureSet_MessageEncoding = t.FeatureSet_Utf8Validation = t.FeatureSet_RepeatedFieldEncoding = t.FeatureSet_EnumType = t.FeatureSet_FieldPresence = t.FeatureSet = t.UninterpretedOption_NamePart = t.UninterpretedOption = t.MethodOptions_IdempotencyLevel = t.MethodOptions = t.ServiceOptions = t.EnumValueOptions = t.EnumOptions = t.OneofOptions = t.FieldOptions_FeatureSupport = t.FieldOptions_EditionDefault = t.FieldOptions_OptionTargetType = t.FieldOptions_OptionRetention = t.FieldOptions_JSType = t.FieldOptions_CType = t.FieldOptions = t.MessageOptions = t.FileOptions_OptimizeMode = t.FileOptions = t.MethodDescriptorProto = t.ServiceDescriptorProto = t.EnumValueDescriptorProto = t.EnumDescriptorProto_EnumReservedRange = t.EnumDescriptorProto = t.OneofDescriptorProto = t.FieldDescriptorProto_Label = t.FieldDescriptorProto_Type = t.FieldDescriptorProto = t.ExtensionRangeOptions_Declaration = t.ExtensionRangeOptions_VerificationState = t.ExtensionRangeOptions = t.DescriptorProto_ReservedRange = t.DescriptorProto_ExtensionRange = t.DescriptorProto = t.FileDescriptorProto = t.FileDescriptorSet = t.Edition = void 0;
      const r = n(1099),
        o = n(9228);
      var i, s, a, u, l, c, p, d, f, m, h, g, y, T, w, E, v;
      !function (e) {
        e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX";
      }(i || (t.Edition = i = {})), r.proto2.util.setEnumType(i, "google.protobuf.Edition", [{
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
      class b extends o.Message {
        constructor(e) {
          super(), this.file = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(b, e, t);
        }
      }
      t.FileDescriptorSet = b, b.runtime = r.proto2, b.typeName = "google.protobuf.FileDescriptorSet", b.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "file",
        kind: "message",
        T: _,
        repeated: !0
      }]);
      class _ extends o.Message {
        constructor(e) {
          super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(_, e, t);
        }
      }
      t.FileDescriptorProto = _, _.runtime = r.proto2, _.typeName = "google.protobuf.FileDescriptorProto", _.fields = r.proto2.util.newFieldList(() => [{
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
        T: S,
        repeated: !0
      }, {
        no: 5,
        name: "enum_type",
        kind: "message",
        T: F,
        repeated: !0
      }, {
        no: 6,
        name: "service",
        kind: "message",
        T: A,
        repeated: !0
      }, {
        no: 7,
        name: "extension",
        kind: "message",
        T: P,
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
        T: z,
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
        T: r.proto2.getEnumType(i),
        opt: !0
      }]);
      class S extends o.Message {
        constructor(e) {
          super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(S, e, t);
        }
      }
      t.DescriptorProto = S, S.runtime = r.proto2, S.typeName = "google.protobuf.DescriptorProto", S.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "field",
        kind: "message",
        T: P,
        repeated: !0
      }, {
        no: 6,
        name: "extension",
        kind: "message",
        T: P,
        repeated: !0
      }, {
        no: 3,
        name: "nested_type",
        kind: "message",
        T: S,
        repeated: !0
      }, {
        no: 4,
        name: "enum_type",
        kind: "message",
        T: F,
        repeated: !0
      }, {
        no: 5,
        name: "extension_range",
        kind: "message",
        T: N,
        repeated: !0
      }, {
        no: 8,
        name: "oneof_decl",
        kind: "message",
        T: M,
        repeated: !0
      }, {
        no: 7,
        name: "options",
        kind: "message",
        T: J,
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
      class N extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(N, e, t);
        }
      }
      t.DescriptorProto_ExtensionRange = N, N.runtime = r.proto2, N.typeName = "google.protobuf.DescriptorProto.ExtensionRange", N.fields = r.proto2.util.newFieldList(() => [{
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
        T: I,
        opt: !0
      }]);
      class k extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(k, e, t);
        }
      }
      t.DescriptorProto_ReservedRange = k, k.runtime = r.proto2, k.typeName = "google.protobuf.DescriptorProto.ReservedRange", k.fields = r.proto2.util.newFieldList(() => [{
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
      class I extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], this.declaration = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(I, e, t);
        }
      }
      t.ExtensionRangeOptions = I, I.runtime = r.proto2, I.typeName = "google.protobuf.ExtensionRangeOptions", I.fields = r.proto2.util.newFieldList(() => [{
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: $,
        repeated: !0
      }, {
        no: 2,
        name: "declaration",
        kind: "message",
        T: O,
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
        T: r.proto2.getEnumType(s),
        opt: !0,
        default: s.UNVERIFIED
      }]), function (e) {
        e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
      }(s || (t.ExtensionRangeOptions_VerificationState = s = {})), r.proto2.util.setEnumType(s, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
        no: 0,
        name: "DECLARATION"
      }, {
        no: 1,
        name: "UNVERIFIED"
      }]);
      class O extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(O, e, t);
        }
      }
      t.ExtensionRangeOptions_Declaration = O, O.runtime = r.proto2, O.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", O.fields = r.proto2.util.newFieldList(() => [{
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
      class P extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(P, e, t);
        }
      }
      t.FieldDescriptorProto = P, P.runtime = r.proto2, P.typeName = "google.protobuf.FieldDescriptorProto", P.fields = r.proto2.util.newFieldList(() => [{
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
        T: r.proto2.getEnumType(u),
        opt: !0
      }, {
        no: 5,
        name: "type",
        kind: "enum",
        T: r.proto2.getEnumType(a),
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
        T: x,
        opt: !0
      }, {
        no: 17,
        name: "proto3_optional",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(a || (t.FieldDescriptorProto_Type = a = {})), r.proto2.util.setEnumType(a, "google.protobuf.FieldDescriptorProto.Type", [{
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
      }(u || (t.FieldDescriptorProto_Label = u = {})), r.proto2.util.setEnumType(u, "google.protobuf.FieldDescriptorProto.Label", [{
        no: 1,
        name: "LABEL_OPTIONAL"
      }, {
        no: 3,
        name: "LABEL_REPEATED"
      }, {
        no: 2,
        name: "LABEL_REQUIRED"
      }]);
      class M extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(M, e, t);
        }
      }
      t.OneofDescriptorProto = M, M.runtime = r.proto2, M.typeName = "google.protobuf.OneofDescriptorProto", M.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "options",
        kind: "message",
        T: j,
        opt: !0
      }]);
      class F extends o.Message {
        constructor(e) {
          super(), this.value = [], this.reservedRange = [], this.reservedName = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(F, e, t);
        }
      }
      t.EnumDescriptorProto = F, F.runtime = r.proto2, F.typeName = "google.protobuf.EnumDescriptorProto", F.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: D,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: q,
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
      class R extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(R, e, t);
        }
      }
      t.EnumDescriptorProto_EnumReservedRange = R, R.runtime = r.proto2, R.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", R.fields = r.proto2.util.newFieldList(() => [{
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
      class D extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(D, e, t);
        }
      }
      t.EnumValueDescriptorProto = D, D.runtime = r.proto2, D.typeName = "google.protobuf.EnumValueDescriptorProto", D.fields = r.proto2.util.newFieldList(() => [{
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
        T: V,
        opt: !0
      }]);
      class A extends o.Message {
        constructor(e) {
          super(), this.method = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(A, e, t);
        }
      }
      t.ServiceDescriptorProto = A, A.runtime = r.proto2, A.typeName = "google.protobuf.ServiceDescriptorProto", A.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: B,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: Y,
        opt: !0
      }]);
      class B extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(B, e, t);
        }
      }
      t.MethodDescriptorProto = B, B.runtime = r.proto2, B.typeName = "google.protobuf.MethodDescriptorProto", B.fields = r.proto2.util.newFieldList(() => [{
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
        T: G,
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
      class U extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(U, e, t);
        }
      }
      t.FileOptions = U, U.runtime = r.proto2, U.typeName = "google.protobuf.FileOptions", U.fields = r.proto2.util.newFieldList(() => [{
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
        T: r.proto2.getEnumType(l),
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
        T: $,
        repeated: !0
      }]), function (e) {
        e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
      }(l || (t.FileOptions_OptimizeMode = l = {})), r.proto2.util.setEnumType(l, "google.protobuf.FileOptions.OptimizeMode", [{
        no: 1,
        name: "SPEED"
      }, {
        no: 2,
        name: "CODE_SIZE"
      }, {
        no: 3,
        name: "LITE_RUNTIME"
      }]);
      class J extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(J, e, t);
        }
      }
      t.MessageOptions = J, J.runtime = r.proto2, J.typeName = "google.protobuf.MessageOptions", J.fields = r.proto2.util.newFieldList(() => [{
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
        T: $,
        repeated: !0
      }]);
      class x extends o.Message {
        constructor(e) {
          super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(x, e, t);
        }
      }
      t.FieldOptions = x, x.runtime = r.proto2, x.typeName = "google.protobuf.FieldOptions", x.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "ctype",
        kind: "enum",
        T: r.proto2.getEnumType(c),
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
        T: r.proto2.getEnumType(p),
        opt: !0,
        default: p.JS_NORMAL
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
        T: r.proto2.getEnumType(d),
        opt: !0
      }, {
        no: 19,
        name: "targets",
        kind: "enum",
        T: r.proto2.getEnumType(f),
        repeated: !0
      }, {
        no: 20,
        name: "edition_defaults",
        kind: "message",
        T: L,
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
        T: C,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: $,
        repeated: !0
      }]), function (e) {
        e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
      }(c || (t.FieldOptions_CType = c = {})), r.proto2.util.setEnumType(c, "google.protobuf.FieldOptions.CType", [{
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
      }(p || (t.FieldOptions_JSType = p = {})), r.proto2.util.setEnumType(p, "google.protobuf.FieldOptions.JSType", [{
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
      }(d || (t.FieldOptions_OptionRetention = d = {})), r.proto2.util.setEnumType(d, "google.protobuf.FieldOptions.OptionRetention", [{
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
      }(f || (t.FieldOptions_OptionTargetType = f = {})), r.proto2.util.setEnumType(f, "google.protobuf.FieldOptions.OptionTargetType", [{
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
      class L extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(L, e, t);
        }
      }
      t.FieldOptions_EditionDefault = L, L.runtime = r.proto2, L.typeName = "google.protobuf.FieldOptions.EditionDefault", L.fields = r.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: r.proto2.getEnumType(i),
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
      class C extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(C, e, t);
        }
      }
      t.FieldOptions_FeatureSupport = C, C.runtime = r.proto2, C.typeName = "google.protobuf.FieldOptions.FeatureSupport", C.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "edition_introduced",
        kind: "enum",
        T: r.proto2.getEnumType(i),
        opt: !0
      }, {
        no: 2,
        name: "edition_deprecated",
        kind: "enum",
        T: r.proto2.getEnumType(i),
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
        T: r.proto2.getEnumType(i),
        opt: !0
      }]);
      class j extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(j, e, t);
        }
      }
      t.OneofOptions = j, j.runtime = r.proto2, j.typeName = "google.protobuf.OneofOptions", j.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "features",
        kind: "message",
        T: W,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: $,
        repeated: !0
      }]);
      class q extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals(q, e, t);
        }
      }