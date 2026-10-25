Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.GeneratedCodeInfo_Annotation_Semantic = a.GeneratedCodeInfo_Annotation = a.GeneratedCodeInfo = a.SourceCodeInfo_Location = a.SourceCodeInfo = a.FeatureSetDefaults_FeatureSetEditionDefault = a.FeatureSetDefaults = a.FeatureSet_JsonFormat = a.FeatureSet_MessageEncoding = a.FeatureSet_Utf8Validation = a.FeatureSet_RepeatedFieldEncoding = a.FeatureSet_EnumType = a.FeatureSet_FieldPresence = a.FeatureSet = a.UninterpretedOption_NamePart = a.UninterpretedOption = a.MethodOptions_IdempotencyLevel = a.MethodOptions = a.ServiceOptions = a.EnumValueOptions = a.EnumOptions = a.OneofOptions = a.FieldOptions_FeatureSupport = a.FieldOptions_EditionDefault = a.FieldOptions_OptionTargetType = a.FieldOptions_OptionRetention = a.FieldOptions_JSType = a.FieldOptions_CType = a.FieldOptions = a.MessageOptions = a.FileOptions_OptimizeMode = a.FileOptions = a.MethodDescriptorProto = a.ServiceDescriptorProto = a.EnumValueDescriptorProto = a.EnumDescriptorProto_EnumReservedRange = a.EnumDescriptorProto = a.OneofDescriptorProto = a.FieldDescriptorProto_Label = a.FieldDescriptorProto_Type = a.FieldDescriptorProto = a.ExtensionRangeOptions_Declaration = a.ExtensionRangeOptions_VerificationState = a.ExtensionRangeOptions = a.DescriptorProto_ReservedRange = a.DescriptorProto_ExtensionRange = a.DescriptorProto = a.FileDescriptorProto = a.FileDescriptorSet = a.Edition = void 0;
      const s = n(1099),
        o = n(9228);
      var r, t, i, m, l, d, c, T, p, _, k, u, g, E, v, y, S;
      !function (e) {
        e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX";
      }(r || (a.Edition = r = {})), s.proto2.util.setEnumType(r, "google.protobuf.Edition", [{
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
      class R extends o.Message {
        constructor(e) {
          super(), this.file = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new R().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new R().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new R().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(R, e, a);
        }
      }
      a.FileDescriptorSet = R, R.runtime = s.proto2, R.typeName = "google.protobuf.FileDescriptorSet", R.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "file",
        kind: "message",
        T: I,
        repeated: !0
      }]);
      class I extends o.Message {
        constructor(e) {
          super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new I().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new I().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new I().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(I, e, a);
        }
      }
      a.FileDescriptorProto = I, I.runtime = s.proto2, I.typeName = "google.protobuf.FileDescriptorProto", I.fields = s.proto2.util.newFieldList(() => [{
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
        T: b,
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
        T: M,
        repeated: !0
      }, {
        no: 8,
        name: "options",
        kind: "message",
        T: G,
        opt: !0
      }, {
        no: 9,
        name: "source_code_info",
        kind: "message",
        T: $,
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
        T: s.proto2.getEnumType(r),
        opt: !0
      }]);
      class N extends o.Message {
        constructor(e) {
          super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new N().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new N().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new N().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(N, e, a);
        }
      }
      a.DescriptorProto = N, N.runtime = s.proto2, N.typeName = "google.protobuf.DescriptorProto", N.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "field",
        kind: "message",
        T: M,
        repeated: !0
      }, {
        no: 6,
        name: "extension",
        kind: "message",
        T: M,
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
        T: b,
        repeated: !0
      }, {
        no: 5,
        name: "extension_range",
        kind: "message",
        T: f,
        repeated: !0
      }, {
        no: 8,
        name: "oneof_decl",
        kind: "message",
        T: C,
        repeated: !0
      }, {
        no: 7,
        name: "options",
        kind: "message",
        T: w,
        opt: !0
      }, {
        no: 9,
        name: "reserved_range",
        kind: "message",
        T: O,
        repeated: !0
      }, {
        no: 10,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
      class f extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new f().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new f().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new f().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(f, e, a);
        }
      }
      a.DescriptorProto_ExtensionRange = f, f.runtime = s.proto2, f.typeName = "google.protobuf.DescriptorProto.ExtensionRange", f.fields = s.proto2.util.newFieldList(() => [{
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
        T: h,
        opt: !0
      }]);
      class O extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new O().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new O().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new O().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(O, e, a);
        }
      }
      a.DescriptorProto_ReservedRange = O, O.runtime = s.proto2, O.typeName = "google.protobuf.DescriptorProto.ReservedRange", O.fields = s.proto2.util.newFieldList(() => [{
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
      class h extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], this.declaration = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new h().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new h().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new h().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(h, e, a);
        }
      }
      a.ExtensionRangeOptions = h, h.runtime = s.proto2, h.typeName = "google.protobuf.ExtensionRangeOptions", h.fields = s.proto2.util.newFieldList(() => [{
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }, {
        no: 2,
        name: "declaration",
        kind: "message",
        T: A,
        repeated: !0
      }, {
        no: 50,
        name: "features",
        kind: "message",
        T: J,
        opt: !0
      }, {
        no: 3,
        name: "verification",
        kind: "enum",
        T: s.proto2.getEnumType(t),
        opt: !0,
        default: t.UNVERIFIED
      }]), function (e) {
        e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
      }(t || (a.ExtensionRangeOptions_VerificationState = t = {})), s.proto2.util.setEnumType(t, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
        no: 0,
        name: "DECLARATION"
      }, {
        no: 1,
        name: "UNVERIFIED"
      }]);
      class A extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new A().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new A().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new A().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(A, e, a);
        }
      }
      a.ExtensionRangeOptions_Declaration = A, A.runtime = s.proto2, A.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", A.fields = s.proto2.util.newFieldList(() => [{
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
      class M extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new M().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new M().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new M().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(M, e, a);
        }
      }
      a.FieldDescriptorProto = M, M.runtime = s.proto2, M.typeName = "google.protobuf.FieldDescriptorProto", M.fields = s.proto2.util.newFieldList(() => [{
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
        T: s.proto2.getEnumType(m),
        opt: !0
      }, {
        no: 5,
        name: "type",
        kind: "enum",
        T: s.proto2.getEnumType(i),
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
        T: F,
        opt: !0
      }, {
        no: 17,
        name: "proto3_optional",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), function (e) {
        e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
      }(i || (a.FieldDescriptorProto_Type = i = {})), s.proto2.util.setEnumType(i, "google.protobuf.FieldDescriptorProto.Type", [{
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
      }(m || (a.FieldDescriptorProto_Label = m = {})), s.proto2.util.setEnumType(m, "google.protobuf.FieldDescriptorProto.Label", [{
        no: 1,
        name: "LABEL_OPTIONAL"
      }, {
        no: 3,
        name: "LABEL_REPEATED"
      }, {
        no: 2,
        name: "LABEL_REQUIRED"
      }]);
      class C extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new C().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new C().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new C().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(C, e, a);
        }
      }
      a.OneofDescriptorProto = C, C.runtime = s.proto2, C.typeName = "google.protobuf.OneofDescriptorProto", C.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "options",
        kind: "message",
        T: x,
        opt: !0
      }]);
      class b extends o.Message {
        constructor(e) {
          super(), this.value = [], this.reservedRange = [], this.reservedName = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new b().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new b().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new b().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(b, e, a);
        }
      }
      a.EnumDescriptorProto = b, b.runtime = s.proto2, b.typeName = "google.protobuf.EnumDescriptorProto", b.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: P,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: V,
        opt: !0
      }, {
        no: 4,
        name: "reserved_range",
        kind: "message",
        T: U,
        repeated: !0
      }, {
        no: 5,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
      class U extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new U().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new U().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new U().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(U, e, a);
        }
      }
      a.EnumDescriptorProto_EnumReservedRange = U, U.runtime = s.proto2, U.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", U.fields = s.proto2.util.newFieldList(() => [{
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
      class P extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new P().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new P().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new P().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(P, e, a);
        }
      }
      a.EnumValueDescriptorProto = P, P.runtime = s.proto2, P.typeName = "google.protobuf.EnumValueDescriptorProto", P.fields = s.proto2.util.newFieldList(() => [{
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
        T: K,
        opt: !0
      }]);
      class D extends o.Message {
        constructor(e) {
          super(), this.method = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new D().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new D().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new D().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(D, e, a);
        }
      }
      a.ServiceDescriptorProto = D, D.runtime = s.proto2, D.typeName = "google.protobuf.ServiceDescriptorProto", D.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: L,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: Y,
        opt: !0
      }]);
      class L extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new L().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new L().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new L().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(L, e, a);
        }
      }
      a.MethodDescriptorProto = L, L.runtime = s.proto2, L.typeName = "google.protobuf.MethodDescriptorProto", L.fields = s.proto2.util.newFieldList(() => [{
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
        T: j,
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
      class G extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new G().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new G().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new G().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(G, e, a);
        }
      }
      a.FileOptions = G, G.runtime = s.proto2, G.typeName = "google.protobuf.FileOptions", G.fields = s.proto2.util.newFieldList(() => [{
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
        T: s.proto2.getEnumType(l),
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
        T: J,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]), function (e) {
        e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
      }(l || (a.FileOptions_OptimizeMode = l = {})), s.proto2.util.setEnumType(l, "google.protobuf.FileOptions.OptimizeMode", [{
        no: 1,
        name: "SPEED"
      }, {
        no: 2,
        name: "CODE_SIZE"
      }, {
        no: 3,
        name: "LITE_RUNTIME"
      }]);
      class w extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new w().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new w().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new w().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(w, e, a);
        }
      }
      a.MessageOptions = w, w.runtime = s.proto2, w.typeName = "google.protobuf.MessageOptions", w.fields = s.proto2.util.newFieldList(() => [{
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
        T: J,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]);
      class F extends o.Message {
        constructor(e) {
          super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new F().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new F().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new F().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(F, e, a);
        }
      }
      a.FieldOptions = F, F.runtime = s.proto2, F.typeName = "google.protobuf.FieldOptions", F.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "ctype",
        kind: "enum",
        T: s.proto2.getEnumType(d),
        opt: !0,
        default: d.STRING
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
        T: s.proto2.getEnumType(c),
        opt: !0,
        default: c.JS_NORMAL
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
        T: s.proto2.getEnumType(T),
        opt: !0
      }, {
        no: 19,
        name: "targets",
        kind: "enum",
        T: s.proto2.getEnumType(p),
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
        T: J,
        opt: !0
      }, {
        no: 22,
        name: "feature_support",
        kind: "message",
        T: q,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]), function (e) {
        e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
      }(d || (a.FieldOptions_CType = d = {})), s.proto2.util.setEnumType(d, "google.protobuf.FieldOptions.CType", [{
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
      }(c || (a.FieldOptions_JSType = c = {})), s.proto2.util.setEnumType(c, "google.protobuf.FieldOptions.JSType", [{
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
      }(T || (a.FieldOptions_OptionRetention = T = {})), s.proto2.util.setEnumType(T, "google.protobuf.FieldOptions.OptionRetention", [{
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
      }(p || (a.FieldOptions_OptionTargetType = p = {})), s.proto2.util.setEnumType(p, "google.protobuf.FieldOptions.OptionTargetType", [{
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
      class B extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new B().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new B().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new B().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(B, e, a);
        }
      }
      a.FieldOptions_EditionDefault = B, B.runtime = s.proto2, B.typeName = "google.protobuf.FieldOptions.EditionDefault", B.fields = s.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: s.proto2.getEnumType(r),
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
      class q extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new q().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new q().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new q().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(q, e, a);
        }
      }
      a.FieldOptions_FeatureSupport = q, q.runtime = s.proto2, q.typeName = "google.protobuf.FieldOptions.FeatureSupport", q.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "edition_introduced",
        kind: "enum",
        T: s.proto2.getEnumType(r),
        opt: !0
      }, {
        no: 2,
        name: "edition_deprecated",
        kind: "enum",
        T: s.proto2.getEnumType(r),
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
        T: s.proto2.getEnumType(r),
        opt: !0
      }]);
      class x extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new x().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new x().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new x().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(x, e, a);
        }
      }
      a.OneofOptions = x, x.runtime = s.proto2, x.typeName = "google.protobuf.OneofOptions", x.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "features",
        kind: "message",
        T: J,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]);
      class V extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new V().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new V().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new V().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(V, e, a);
        }
      }