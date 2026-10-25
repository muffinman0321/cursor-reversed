p(), Ay(), qr(), _i = (e => (e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 2147483647] = "EDITION_MAX", e))(_i || {}), P.util.setEnumType(_i, "google.protobuf.Edition", [{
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
      }]), My = class L_ extends fe {
        constructor(t) {
          super(), this.file = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new L_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new L_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new L_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(L_, t, n);
        }
      }, My.runtime = P, My.typeName = "google.protobuf.FileDescriptorSet", My.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "file",
        kind: "message",
        T: Py,
        repeated: !0
      }]), Yh = class U_ extends fe {
        constructor(t) {
          super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new U_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new U_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new U_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(U_, t, n);
        }
      }, Yh.runtime = P, Yh.typeName = "google.protobuf.FileDescriptorProto", Yh.fields = P.util.newFieldList(() => [{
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
        T: Iq,
        repeated: !0
      }, {
        no: 5,
        name: "enum_type",
        kind: "message",
        T: EP,
        repeated: !0
      }, {
        no: 6,
        name: "service",
        kind: "message",
        T: Uq,
        repeated: !0
      }, {
        no: 7,
        name: "extension",
        kind: "message",
        T: Dy,
        repeated: !0
      }, {
        no: 8,
        name: "options",
        kind: "message",
        T: Fq,
        opt: !0
      }, {
        no: 9,
        name: "source_code_info",
        kind: "message",
        T: Yq,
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
        T: P.getEnumType(_i),
        opt: !0
      }]), Py = Yh, du = class x_ extends fe {
        constructor(t) {
          super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new x_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new x_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new x_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(x_, t, n);
        }
      }, du.runtime = P, du.typeName = "google.protobuf.DescriptorProto", du.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "field",
        kind: "message",
        T: Dy,
        repeated: !0
      }, {
        no: 6,
        name: "extension",
        kind: "message",
        T: Dy,
        repeated: !0
      }, {
        no: 3,
        name: "nested_type",
        kind: "message",
        T: du,
        repeated: !0
      }, {
        no: 4,
        name: "enum_type",
        kind: "message",
        T: EP,
        repeated: !0
      }, {
        no: 5,
        name: "extension_range",
        kind: "message",
        T: Aq,
        repeated: !0
      }, {
        no: 8,
        name: "oneof_decl",
        kind: "message",
        T: Dq,
        repeated: !0
      }, {
        no: 7,
        name: "options",
        kind: "message",
        T: Wq,
        opt: !0
      }, {
        no: 9,
        name: "reserved_range",
        kind: "message",
        T: Mq,
        repeated: !0
      }, {
        no: 10,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Iq = du, Jh = class F_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new F_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new F_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new F_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(F_, t, n);
        }
      }, Jh.runtime = P, Jh.typeName = "google.protobuf.DescriptorProto.ExtensionRange", Jh.fields = P.util.newFieldList(() => [{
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
        T: Pq,
        opt: !0
      }]), Aq = Jh, Xh = class W_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new W_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new W_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new W_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(W_, t, n);
        }
      }, Xh.runtime = P, Xh.typeName = "google.protobuf.DescriptorProto.ReservedRange", Xh.fields = P.util.newFieldList(() => [{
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
      }]), Mq = Xh, Qh = class B_ extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], this.declaration = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new B_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new B_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new B_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(B_, t, n);
        }
      }, Qh.runtime = P, Qh.typeName = "google.protobuf.ExtensionRangeOptions", Qh.fields = P.util.newFieldList(() => [{
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }, {
        no: 2,
        name: "declaration",
        kind: "message",
        T: Nq,
        repeated: !0
      }, {
        no: 50,
        name: "features",
        kind: "message",
        T: zs,
        opt: !0
      }, {
        no: 3,
        name: "verification",
        kind: "enum",
        T: P.getEnumType(Ny),
        opt: !0,
        default: 1
      }]), Pq = Qh, Ny = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(Ny || {}), P.util.setEnumType(Ny, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
        no: 0,
        name: "DECLARATION"
      }, {
        no: 1,
        name: "UNVERIFIED"
      }]), Zh = class G_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new G_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new G_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new G_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(G_, t, n);
        }
      }, Zh.runtime = P, Zh.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Zh.fields = P.util.newFieldList(() => [{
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
      }]), Nq = Zh, eg = class V_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new V_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new V_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new V_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(V_, t, n);
        }
      }, eg.runtime = P, eg.typeName = "google.protobuf.FieldDescriptorProto", eg.fields = P.util.newFieldList(() => [{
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
        T: P.getEnumType(Oy),
        opt: !0
      }, {
        no: 5,
        name: "type",
        kind: "enum",
        T: P.getEnumType(kn),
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
        T: Bq,
        opt: !0
      }, {
        no: 17,
        name: "proto3_optional",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), Dy = eg, kn = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(kn || {}), P.util.setEnumType(kn, "google.protobuf.FieldDescriptorProto.Type", [{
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
      }]), Oy = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(Oy || {}), P.util.setEnumType(Oy, "google.protobuf.FieldDescriptorProto.Label", [{
        no: 1,
        name: "LABEL_OPTIONAL"
      }, {
        no: 3,
        name: "LABEL_REPEATED"
      }, {
        no: 2,
        name: "LABEL_REQUIRED"
      }]), tg = class $_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new $_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new $_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new $_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals($_, t, n);
        }
      }, tg.runtime = P, tg.typeName = "google.protobuf.OneofDescriptorProto", tg.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "options",
        kind: "message",
        T: Vq,
        opt: !0
      }]), Dq = tg, ng = class j_ extends fe {
        constructor(t) {
          super(), this.value = [], this.reservedRange = [], this.reservedName = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new j_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new j_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new j_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(j_, t, n);
        }
      }, ng.runtime = P, ng.typeName = "google.protobuf.EnumDescriptorProto", ng.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: Lq,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: $q,
        opt: !0
      }, {
        no: 4,
        name: "reserved_range",
        kind: "message",
        T: Oq,
        repeated: !0
      }, {
        no: 5,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), EP = ng, rg = class H_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new H_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new H_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new H_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(H_, t, n);
        }
      }, rg.runtime = P, rg.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", rg.fields = P.util.newFieldList(() => [{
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
      }]), Oq = rg, sg = class q_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new q_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new q_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new q_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(q_, t, n);
        }
      }, sg.runtime = P, sg.typeName = "google.protobuf.EnumValueDescriptorProto", sg.fields = P.util.newFieldList(() => [{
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
        T: jq,
        opt: !0
      }]), Lq = sg, ig = class K_ extends fe {
        constructor(t) {
          super(), this.method = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new K_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new K_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new K_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(K_, t, n);
        }
      }, ig.runtime = P, ig.typeName = "google.protobuf.ServiceDescriptorProto", ig.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: xq,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: Hq,
        opt: !0
      }]), Uq = ig, ag = class z_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new z_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new z_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new z_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(z_, t, n);
        }
      }, ag.runtime = P, ag.typeName = "google.protobuf.MethodDescriptorProto", ag.fields = P.util.newFieldList(() => [{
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
        T: qq,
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
      }]), xq = ag, og = class Y_ extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Y_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Y_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Y_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(Y_, t, n);
        }
      }, og.runtime = P, og.typeName = "google.protobuf.FileOptions", og.fields = P.util.newFieldList(() => [{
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
        T: P.getEnumType(Ly),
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
        T: zs,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }]), Fq = og, Ly = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(Ly || {}), P.util.setEnumType(Ly, "google.protobuf.FileOptions.OptimizeMode", [{
        no: 1,
        name: "SPEED"
      }, {
        no: 2,
        name: "CODE_SIZE"
      }, {
        no: 3,
        name: "LITE_RUNTIME"
      }]), cg = class J_ extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new J_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new J_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new J_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(J_, t, n);
        }
      }, cg.runtime = P, cg.typeName = "google.protobuf.MessageOptions", cg.fields = P.util.newFieldList(() => [{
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
        T: zs,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }]), Wq = cg, lg = class X_ extends fe {
        constructor(t) {
          super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new X_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new X_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new X_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(X_, t, n);
        }
      }, lg.runtime = P, lg.typeName = "google.protobuf.FieldOptions", lg.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "ctype",
        kind: "enum",
        T: P.getEnumType(Uy),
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
        T: P.getEnumType(xy),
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
        T: P.getEnumType(Fy),
        opt: !0
      }, {
        no: 19,
        name: "targets",
        kind: "enum",
        T: P.getEnumType(Wy),
        repeated: !0
      }, {
        no: 20,
        name: "edition_defaults",
        kind: "message",
        T: Gq,
        repeated: !0
      }, {
        no: 21,
        name: "features",
        kind: "message",
        T: zs,
        opt: !0
      }, {
        no: 22,
        name: "feature_support",
        kind: "message",
        T: bP,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }]), Bq = lg, Uy = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(Uy || {}), P.util.setEnumType(Uy, "google.protobuf.FieldOptions.CType", [{
        no: 0,
        name: "STRING"
      }, {
        no: 1,
        name: "CORD"
      }, {
        no: 2,
        name: "STRING_PIECE"
      }]), xy = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(xy || {}), P.util.setEnumType(xy, "google.protobuf.FieldOptions.JSType", [{
        no: 0,
        name: "JS_NORMAL"
      }, {
        no: 1,
        name: "JS_STRING"
      }, {
        no: 2,
        name: "JS_NUMBER"
      }]), Fy = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(Fy || {}), P.util.setEnumType(Fy, "google.protobuf.FieldOptions.OptionRetention", [{
        no: 0,
        name: "RETENTION_UNKNOWN"
      }, {
        no: 1,
        name: "RETENTION_RUNTIME"
      }, {
        no: 2,
        name: "RETENTION_SOURCE"
      }]), Wy = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(Wy || {}), P.util.setEnumType(Wy, "google.protobuf.FieldOptions.OptionTargetType", [{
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
      }]), dg = class Q_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Q_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Q_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Q_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(Q_, t, n);
        }
      }, dg.runtime = P, dg.typeName = "google.protobuf.FieldOptions.EditionDefault", dg.fields = P.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: P.getEnumType(_i),
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Gq = dg, ug = class Z_ extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Z_().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Z_().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Z_().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(Z_, t, n);
        }
      }, ug.runtime = P, ug.typeName = "google.protobuf.FieldOptions.FeatureSupport", ug.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "edition_introduced",
        kind: "enum",
        T: P.getEnumType(_i),
        opt: !0
      }, {
        no: 2,
        name: "edition_deprecated",
        kind: "enum",
        T: P.getEnumType(_i),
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
        T: P.getEnumType(_i),
        opt: !0
      }]), bP = ug, mg = class ev extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new ev().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new ev().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new ev().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(ev, t, n);
        }
      }, mg.runtime = P, mg.typeName = "google.protobuf.OneofOptions", mg.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "features",
        kind: "message",
        T: zs,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }]), Vq = mg, pg = class tv extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new tv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new tv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new tv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(tv, t, n);
        }
      }, pg.runtime = P, pg.typeName = "google.protobuf.EnumOptions", pg.fields = P.util.newFieldList(() => [{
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
        T: zs,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }]), $q = pg, hg = class nv extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new nv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new nv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new nv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(nv, t, n);
        }
      }, hg.runtime = P, hg.typeName = "google.protobuf.EnumValueOptions", hg.fields = P.util.newFieldList(() => [{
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
        T: zs,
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
        T: bP,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }]), jq = hg, gg = class rv extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new rv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new rv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new rv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(rv, t, n);
        }
      }, gg.runtime = P, gg.typeName = "google.protobuf.ServiceOptions", gg.fields = P.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: zs,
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
        T: Qi,
        repeated: !0
      }]), Hq = gg, fg = class sv extends fe {
        constructor(t) {
          super(), this.uninterpretedOption = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new sv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new sv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new sv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(sv, t, n);
        }
      }, fg.runtime = P, fg.typeName = "google.protobuf.MethodOptions"