E(), X0r(), Gde(), n6e = (t => (t[t.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", t[t.EDITION_LEGACY = 900] = "EDITION_LEGACY", t[t.EDITION_PROTO2 = 998] = "EDITION_PROTO2", t[t.EDITION_PROTO3 = 999] = "EDITION_PROTO3", t[t.EDITION_2023 = 1e3] = "EDITION_2023", t[t.EDITION_2024 = 1001] = "EDITION_2024", t[t.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", t[t.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", t[t.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", t[t.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", t[t.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", t[t.EDITION_MAX = 2147483647] = "EDITION_MAX", t))(n6e || {}), Ha.util.setEnumType(n6e, "google.protobuf.Edition", [{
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
      }]), Q0r = class inr extends Rm {
        constructor(e) {
          super(), this.file = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new inr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new inr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new inr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(inr, e, n);
        }
      }, Q0r.runtime = Ha, Q0r.typeName = "google.protobuf.FileDescriptorSet", Q0r.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "file",
        kind: "message",
        T: Z0r,
        repeated: !0
      }]), nii = class rnr extends Rm {
        constructor(e) {
          super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new rnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new rnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new rnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(rnr, e, n);
        }
      }, nii.runtime = Ha, nii.typeName = "google.protobuf.FileDescriptorProto", nii.fields = Ha.util.newFieldList(() => [{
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
        T: IId,
        repeated: !0
      }, {
        no: 5,
        name: "enum_type",
        kind: "message",
        T: a9o,
        repeated: !0
      }, {
        no: 6,
        name: "service",
        kind: "message",
        T: LId,
        repeated: !0
      }, {
        no: 7,
        name: "extension",
        kind: "message",
        T: ewr,
        repeated: !0
      }, {
        no: 8,
        name: "options",
        kind: "message",
        T: FId,
        opt: !0
      }, {
        no: 9,
        name: "source_code_info",
        kind: "message",
        T: KId,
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
        T: Ha.getEnumType(n6e),
        opt: !0
      }]), Z0r = nii, Ofn = class snr extends Rm {
        constructor(e) {
          super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new snr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new snr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new snr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(snr, e, n);
        }
      }, Ofn.runtime = Ha, Ofn.typeName = "google.protobuf.DescriptorProto", Ofn.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "field",
        kind: "message",
        T: ewr,
        repeated: !0
      }, {
        no: 6,
        name: "extension",
        kind: "message",
        T: ewr,
        repeated: !0
      }, {
        no: 3,
        name: "nested_type",
        kind: "message",
        T: Ofn,
        repeated: !0
      }, {
        no: 4,
        name: "enum_type",
        kind: "message",
        T: a9o,
        repeated: !0
      }, {
        no: 5,
        name: "extension_range",
        kind: "message",
        T: xId,
        repeated: !0
      }, {
        no: 8,
        name: "oneof_decl",
        kind: "message",
        T: MId,
        repeated: !0
      }, {
        no: 7,
        name: "options",
        kind: "message",
        T: BId,
        opt: !0
      }, {
        no: 9,
        name: "reserved_range",
        kind: "message",
        T: AId,
        repeated: !0
      }, {
        no: 10,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), IId = Ofn, iii = class onr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new onr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new onr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new onr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(onr, e, n);
        }
      }, iii.runtime = Ha, iii.typeName = "google.protobuf.DescriptorProto.ExtensionRange", iii.fields = Ha.util.newFieldList(() => [{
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
        T: RId,
        opt: !0
      }]), xId = iii, rii = class anr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new anr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new anr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new anr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(anr, e, n);
        }
      }, rii.runtime = Ha, rii.typeName = "google.protobuf.DescriptorProto.ReservedRange", rii.fields = Ha.util.newFieldList(() => [{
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
      }]), AId = rii, sii = class lnr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], this.declaration = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new lnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new lnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new lnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(lnr, e, n);
        }
      }, sii.runtime = Ha, sii.typeName = "google.protobuf.ExtensionRangeOptions", sii.fields = Ha.util.newFieldList(() => [{
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }, {
        no: 2,
        name: "declaration",
        kind: "message",
        T: PId,
        repeated: !0
      }, {
        no: 50,
        name: "features",
        kind: "message",
        T: MAe,
        opt: !0
      }, {
        no: 3,
        name: "verification",
        kind: "enum",
        T: Ha.getEnumType(J0r),
        opt: !0,
        default: 1
      }]), RId = sii, J0r = (t => (t[t.DECLARATION = 0] = "DECLARATION", t[t.UNVERIFIED = 1] = "UNVERIFIED", t))(J0r || {}), Ha.util.setEnumType(J0r, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
        no: 0,
        name: "DECLARATION"
      }, {
        no: 1,
        name: "UNVERIFIED"
      }]), oii = class cnr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new cnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new cnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new cnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(cnr, e, n);
        }
      }, oii.runtime = Ha, oii.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", oii.fields = Ha.util.newFieldList(() => [{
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
      }]), PId = oii, aii = class unr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new unr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new unr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new unr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(unr, e, n);
        }
      }, aii.runtime = Ha, aii.typeName = "google.protobuf.FieldDescriptorProto", aii.fields = Ha.util.newFieldList(() => [{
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
        T: Ha.getEnumType(twr),
        opt: !0
      }, {
        no: 5,
        name: "type",
        kind: "enum",
        T: Ha.getEnumType(Nj),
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
        T: UId,
        opt: !0
      }, {
        no: 17,
        name: "proto3_optional",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), ewr = aii, Nj = (t => (t[t.DOUBLE = 1] = "DOUBLE", t[t.FLOAT = 2] = "FLOAT", t[t.INT64 = 3] = "INT64", t[t.UINT64 = 4] = "UINT64", t[t.INT32 = 5] = "INT32", t[t.FIXED64 = 6] = "FIXED64", t[t.FIXED32 = 7] = "FIXED32", t[t.BOOL = 8] = "BOOL", t[t.STRING = 9] = "STRING", t[t.GROUP = 10] = "GROUP", t[t.MESSAGE = 11] = "MESSAGE", t[t.BYTES = 12] = "BYTES", t[t.UINT32 = 13] = "UINT32", t[t.ENUM = 14] = "ENUM", t[t.SFIXED32 = 15] = "SFIXED32", t[t.SFIXED64 = 16] = "SFIXED64", t[t.SINT32 = 17] = "SINT32", t[t.SINT64 = 18] = "SINT64", t))(Nj || {}), Ha.util.setEnumType(Nj, "google.protobuf.FieldDescriptorProto.Type", [{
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
      }]), twr = (t => (t[t.OPTIONAL = 1] = "OPTIONAL", t[t.REPEATED = 3] = "REPEATED", t[t.REQUIRED = 2] = "REQUIRED", t))(twr || {}), Ha.util.setEnumType(twr, "google.protobuf.FieldDescriptorProto.Label", [{
        no: 1,
        name: "LABEL_OPTIONAL"
      }, {
        no: 3,
        name: "LABEL_REPEATED"
      }, {
        no: 2,
        name: "LABEL_REQUIRED"
      }]), lii = class dnr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new dnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new dnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new dnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(dnr, e, n);
        }
      }, lii.runtime = Ha, lii.typeName = "google.protobuf.OneofDescriptorProto", lii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "options",
        kind: "message",
        T: $Id,
        opt: !0
      }]), MId = lii, cii = class hnr extends Rm {
        constructor(e) {
          super(), this.value = [], this.reservedRange = [], this.reservedName = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new hnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new hnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new hnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(hnr, e, n);
        }
      }, cii.runtime = Ha, cii.typeName = "google.protobuf.EnumDescriptorProto", cii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "message",
        T: NId,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: HId,
        opt: !0
      }, {
        no: 4,
        name: "reserved_range",
        kind: "message",
        T: DId,
        repeated: !0
      }, {
        no: 5,
        name: "reserved_name",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), a9o = cii, uii = class pnr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new pnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new pnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new pnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(pnr, e, n);
        }
      }, uii.runtime = Ha, uii.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", uii.fields = Ha.util.newFieldList(() => [{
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
      }]), DId = uii, dii = class mnr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new mnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new mnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new mnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(mnr, e, n);
        }
      }, dii.runtime = Ha, dii.typeName = "google.protobuf.EnumValueDescriptorProto", dii.fields = Ha.util.newFieldList(() => [{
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
        T: WId,
        opt: !0
      }]), NId = dii, hii = class fnr extends Rm {
        constructor(e) {
          super(), this.method = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new fnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new fnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new fnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(fnr, e, n);
        }
      }, hii.runtime = Ha, hii.typeName = "google.protobuf.ServiceDescriptorProto", hii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "method",
        kind: "message",
        T: OId,
        repeated: !0
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: GId,
        opt: !0
      }]), LId = hii, pii = class gnr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new gnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new gnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new gnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(gnr, e, n);
        }
      }, pii.runtime = Ha, pii.typeName = "google.protobuf.MethodDescriptorProto", pii.fields = Ha.util.newFieldList(() => [{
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
        T: qId,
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
      }]), OId = pii, mii = class vnr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new vnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new vnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new vnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(vnr, e, n);
        }
      }, mii.runtime = Ha, mii.typeName = "google.protobuf.FileOptions", mii.fields = Ha.util.newFieldList(() => [{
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
        T: Ha.getEnumType(nwr),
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
        T: MAe,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }]), FId = mii, nwr = (t => (t[t.SPEED = 1] = "SPEED", t[t.CODE_SIZE = 2] = "CODE_SIZE", t[t.LITE_RUNTIME = 3] = "LITE_RUNTIME", t))(nwr || {}), Ha.util.setEnumType(nwr, "google.protobuf.FileOptions.OptimizeMode", [{
        no: 1,
        name: "SPEED"
      }, {
        no: 2,
        name: "CODE_SIZE"
      }, {
        no: 3,
        name: "LITE_RUNTIME"
      }]), fii = class _nr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new _nr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new _nr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new _nr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(_nr, e, n);
        }
      }, fii.runtime = Ha, fii.typeName = "google.protobuf.MessageOptions", fii.fields = Ha.util.newFieldList(() => [{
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
        T: MAe,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }]), BId = fii, gii = class bnr extends Rm {
        constructor(e) {
          super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new bnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new bnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new bnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(bnr, e, n);
        }
      }, gii.runtime = Ha, gii.typeName = "google.protobuf.FieldOptions", gii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "ctype",
        kind: "enum",
        T: Ha.getEnumType(iwr),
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
        T: Ha.getEnumType(rwr),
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
        T: Ha.getEnumType(swr),
        opt: !0
      }, {
        no: 19,
        name: "targets",
        kind: "enum",
        T: Ha.getEnumType(owr),
        repeated: !0
      }, {
        no: 20,
        name: "edition_defaults",
        kind: "message",
        T: jId,
        repeated: !0
      }, {
        no: 21,
        name: "features",
        kind: "message",
        T: MAe,
        opt: !0
      }, {
        no: 22,
        name: "feature_support",
        kind: "message",
        T: l9o,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }]), UId = gii, iwr = (t => (t[t.STRING = 0] = "STRING", t[t.CORD = 1] = "CORD", t[t.STRING_PIECE = 2] = "STRING_PIECE", t))(iwr || {}), Ha.util.setEnumType(iwr, "google.protobuf.FieldOptions.CType", [{
        no: 0,
        name: "STRING"
      }, {
        no: 1,
        name: "CORD"
      }, {
        no: 2,
        name: "STRING_PIECE"
      }]), rwr = (t => (t[t.JS_NORMAL = 0] = "JS_NORMAL", t[t.JS_STRING = 1] = "JS_STRING", t[t.JS_NUMBER = 2] = "JS_NUMBER", t))(rwr || {}), Ha.util.setEnumType(rwr, "google.protobuf.FieldOptions.JSType", [{
        no: 0,
        name: "JS_NORMAL"
      }, {
        no: 1,
        name: "JS_STRING"
      }, {
        no: 2,
        name: "JS_NUMBER"
      }]), swr = (t => (t[t.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", t[t.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", t[t.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", t))(swr || {}), Ha.util.setEnumType(swr, "google.protobuf.FieldOptions.OptionRetention", [{
        no: 0,
        name: "RETENTION_UNKNOWN"
      }, {
        no: 1,
        name: "RETENTION_RUNTIME"
      }, {
        no: 2,
        name: "RETENTION_SOURCE"
      }]), owr = (t => (t[t.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", t[t.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", t[t.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", t[t.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", t[t.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", t[t.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", t[t.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", t[t.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", t[t.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", t[t.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", t))(owr || {}), Ha.util.setEnumType(owr, "google.protobuf.FieldOptions.OptionTargetType", [{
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
      }]), vii = class ynr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new ynr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new ynr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new ynr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(ynr, e, n);
        }
      }, vii.runtime = Ha, vii.typeName = "google.protobuf.FieldOptions.EditionDefault", vii.fields = Ha.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: Ha.getEnumType(n6e),
        opt: !0
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), jId = vii, _ii = class Snr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Snr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Snr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Snr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Snr, e, n);
        }
      }, _ii.runtime = Ha, _ii.typeName = "google.protobuf.FieldOptions.FeatureSupport", _ii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "edition_introduced",
        kind: "enum",
        T: Ha.getEnumType(n6e),
        opt: !0
      }, {
        no: 2,
        name: "edition_deprecated",
        kind: "enum",
        T: Ha.getEnumType(n6e),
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
        T: Ha.getEnumType(n6e),
        opt: !0
      }]), l9o = _ii, bii = class knr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new knr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new knr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new knr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(knr, e, n);
        }
      }, bii.runtime = Ha, bii.typeName = "google.protobuf.OneofOptions", bii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "features",
        kind: "message",
        T: MAe,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }]), $Id = bii, yii = class wnr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new wnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new wnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new wnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(wnr, e, n);
        }
      }, yii.runtime = Ha, yii.typeName = "google.protobuf.EnumOptions", yii.fields = Ha.util.newFieldList(() => [{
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
        T: MAe,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }]), HId = yii, Sii = class Cnr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Cnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Cnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Cnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Cnr, e, n);
        }
      }, Sii.runtime = Ha, Sii.typeName = "google.protobuf.EnumValueOptions", Sii.fields = Ha.util.newFieldList(() => [{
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
        T: MAe,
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
        T: l9o,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }]), WId = Sii, kii = class Tnr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Tnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Tnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Tnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Tnr, e, n);
        }
      }, kii.runtime = Ha, kii.typeName = "google.protobuf.ServiceOptions", kii.fields = Ha.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: MAe,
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
        T: M$e,
        repeated: !0
      }]), GId = kii