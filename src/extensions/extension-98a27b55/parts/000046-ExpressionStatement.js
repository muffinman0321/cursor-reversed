qu.runtime = Fu, qu.typeName = "google.protobuf.FileDescriptorProto", qu.fields = Fu.util.newFieldList(() => [{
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
      T: Yu,
      repeated: !0
    }, {
      no: 5,
      name: "enum_type",
      kind: "message",
      T: ip,
      repeated: !0
    }, {
      no: 6,
      name: "service",
      kind: "message",
      T: pp,
      repeated: !0
    }, {
      no: 7,
      name: "extension",
      kind: "message",
      T: np,
      repeated: !0
    }, {
      no: 8,
      name: "options",
      kind: "message",
      T: kp,
      opt: !0
    }, {
      no: 9,
      name: "source_code_info",
      kind: "message",
      T: sT,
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
      T: Fu.getEnumType(Bu),
      opt: !0
    }]);
    let ju = qu;
    const $u = class e extends Td {
      constructor(e) {
        super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    $u.runtime = Fu, $u.typeName = "google.protobuf.DescriptorProto", $u.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "field",
      kind: "message",
      T: np,
      repeated: !0
    }, {
      no: 6,
      name: "extension",
      kind: "message",
      T: np,
      repeated: !0
    }, {
      no: 3,
      name: "nested_type",
      kind: "message",
      T: $u,
      repeated: !0
    }, {
      no: 4,
      name: "enum_type",
      kind: "message",
      T: ip,
      repeated: !0
    }, {
      no: 5,
      name: "extension_range",
      kind: "message",
      T: Ju,
      repeated: !0
    }, {
      no: 8,
      name: "oneof_decl",
      kind: "message",
      T: op,
      repeated: !0
    }, {
      no: 7,
      name: "options",
      kind: "message",
      T: vp,
      opt: !0
    }, {
      no: 9,
      name: "reserved_range",
      kind: "message",
      T: Wu,
      repeated: !0
    }, {
      no: 10,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let Yu = $u;
    const Vu = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Vu.runtime = Fu, Vu.typeName = "google.protobuf.DescriptorProto.ExtensionRange", Vu.fields = Fu.util.newFieldList(() => [{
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
      T: zu,
      opt: !0
    }]);
    let Ju = Vu;
    const Ku = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Ku.runtime = Fu, Ku.typeName = "google.protobuf.DescriptorProto.ReservedRange", Ku.fields = Fu.util.newFieldList(() => [{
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
    let Wu = Ku;
    const Hu = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], this.declaration = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Hu.runtime = Fu, Hu.typeName = "google.protobuf.ExtensionRangeOptions", Hu.fields = Fu.util.newFieldList(() => [{
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }, {
      no: 2,
      name: "declaration",
      kind: "message",
      T: Qu,
      repeated: !0
    }, {
      no: 50,
      name: "features",
      kind: "message",
      T: Kp,
      opt: !0
    }, {
      no: 3,
      name: "verification",
      kind: "enum",
      T: Fu.getEnumType(Zu),
      opt: !0,
      default: 1
    }]);
    let zu = Hu;
    var Zu = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(Zu || {});
    Fu.util.setEnumType(Zu, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
      no: 0,
      name: "DECLARATION"
    }, {
      no: 1,
      name: "UNVERIFIED"
    }]);
    const Xu = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Xu.runtime = Fu, Xu.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Xu.fields = Fu.util.newFieldList(() => [{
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
    let Qu = Xu;
    const ep = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    ep.runtime = Fu, ep.typeName = "google.protobuf.FieldDescriptorProto", ep.fields = Fu.util.newFieldList(() => [{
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
      T: Fu.getEnumType(tp),
      opt: !0
    }, {
      no: 5,
      name: "type",
      kind: "enum",
      T: Fu.getEnumType(ap),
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
      T: Ep,
      opt: !0
    }, {
      no: 17,
      name: "proto3_optional",
      kind: "scalar",
      T: 8,
      opt: !0
    }]);
    let np = ep;
    var ap = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(ap || {});
    Fu.util.setEnumType(ap, "google.protobuf.FieldDescriptorProto.Type", [{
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
    }]);
    var tp = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(tp || {});
    Fu.util.setEnumType(tp, "google.protobuf.FieldDescriptorProto.Label", [{
      no: 1,
      name: "LABEL_OPTIONAL"
    }, {
      no: 3,
      name: "LABEL_REPEATED"
    }, {
      no: 2,
      name: "LABEL_REQUIRED"
    }]);
    const sp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    sp.runtime = Fu, sp.typeName = "google.protobuf.OneofDescriptorProto", sp.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "options",
      kind: "message",
      T: Pp,
      opt: !0
    }]);
    let op = sp;
    const rp = class e extends Td {
      constructor(e) {
        super(), this.value = [], this.reservedRange = [], this.reservedName = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    rp.runtime = Fu, rp.typeName = "google.protobuf.EnumDescriptorProto", rp.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: dp,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Dp,
      opt: !0
    }, {
      no: 4,
      name: "reserved_range",
      kind: "message",
      T: lp,
      repeated: !0
    }, {
      no: 5,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let ip = rp;
    const mp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    mp.runtime = Fu, mp.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", mp.fields = Fu.util.newFieldList(() => [{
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
    let lp = mp;
    const cp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    cp.runtime = Fu, cp.typeName = "google.protobuf.EnumValueDescriptorProto", cp.fields = Fu.util.newFieldList(() => [{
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
      T: Up,
      opt: !0
    }]);
    let dp = cp;
    const up = class e extends Td {
      constructor(e) {
        super(), this.method = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    up.runtime = Fu, up.typeName = "google.protobuf.ServiceDescriptorProto", up.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "method",
      kind: "message",
      T: _p,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Lp,
      opt: !0
    }]);
    let pp = up;
    const Tp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Tp.runtime = Fu, Tp.typeName = "google.protobuf.MethodDescriptorProto", Tp.fields = Fu.util.newFieldList(() => [{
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
      T: Gp,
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
    let _p = Tp;
    const gp = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    gp.runtime = Fu, gp.typeName = "google.protobuf.FileOptions", gp.fields = Fu.util.newFieldList(() => [{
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
      T: Fu.getEnumType(fp),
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
      T: Kp,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }]);
    let kp = gp;
    var fp = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(fp || {});
    Fu.util.setEnumType(fp, "google.protobuf.FileOptions.OptimizeMode", [{
      no: 1,
      name: "SPEED"
    }, {
      no: 2,
      name: "CODE_SIZE"
    }, {
      no: 3,
      name: "LITE_RUNTIME"
    }]);
    const hp = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    hp.runtime = Fu, hp.typeName = "google.protobuf.MessageOptions", hp.fields = Fu.util.newFieldList(() => [{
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
      T: Kp,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }]);
    let vp = hp;
    const yp = class e extends Td {
      constructor(e) {
        super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    yp.runtime = Fu, yp.typeName = "google.protobuf.FieldOptions", yp.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "ctype",
      kind: "enum",
      T: Fu.getEnumType(Sp),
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
      T: Fu.getEnumType(Np),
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
      T: Fu.getEnumType(Ip),
      opt: !0
    }, {
      no: 19,
      name: "targets",
      kind: "enum",
      T: Fu.getEnumType(Rp),
      repeated: !0
    }, {
      no: 20,
      name: "edition_defaults",
      kind: "message",
      T: bp,
      repeated: !0
    }, {
      no: 21,
      name: "features",
      kind: "message",
      T: Kp,
      opt: !0
    }, {
      no: 22,
      name: "feature_support",
      kind: "message",
      T: Op,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }]);
    let Ep = yp;
    var Sp = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(Sp || {});
    Fu.util.setEnumType(Sp, "google.protobuf.FieldOptions.CType", [{
      no: 0,
      name: "STRING"
    }, {
      no: 1,
      name: "CORD"
    }, {
      no: 2,
      name: "STRING_PIECE"
    }]);
    var Np = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(Np || {});
    Fu.util.setEnumType(Np, "google.protobuf.FieldOptions.JSType", [{
      no: 0,
      name: "JS_NORMAL"
    }, {
      no: 1,
      name: "JS_STRING"
    }, {
      no: 2,
      name: "JS_NUMBER"
    }]);
    var Ip = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(Ip || {});
    Fu.util.setEnumType(Ip, "google.protobuf.FieldOptions.OptionRetention", [{
      no: 0,
      name: "RETENTION_UNKNOWN"
    }, {
      no: 1,
      name: "RETENTION_RUNTIME"
    }, {
      no: 2,
      name: "RETENTION_SOURCE"
    }]);
    var Rp = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(Rp || {});
    Fu.util.setEnumType(Rp, "google.protobuf.FieldOptions.OptionTargetType", [{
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
    const wp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    wp.runtime = Fu, wp.typeName = "google.protobuf.FieldOptions.EditionDefault", wp.fields = Fu.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: Fu.getEnumType(Bu),
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);
    let bp = wp;
    const Cp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Cp.runtime = Fu, Cp.typeName = "google.protobuf.FieldOptions.FeatureSupport", Cp.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "edition_introduced",
      kind: "enum",
      T: Fu.getEnumType(Bu),
      opt: !0
    }, {
      no: 2,
      name: "edition_deprecated",
      kind: "enum",
      T: Fu.getEnumType(Bu),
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
      T: Fu.getEnumType(Bu),
      opt: !0
    }]);
    let Op = Cp;
    const Mp = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Mp.runtime = Fu, Mp.typeName = "google.protobuf.OneofOptions", Mp.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "features",
      kind: "message",
      T: Kp,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }]);
    let Pp = Mp;
    const Ap = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Ap.runtime = Fu, Ap.typeName = "google.protobuf.EnumOptions", Ap.fields = Fu.util.newFieldList(() => [{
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
      T: Kp,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }]);
    let Dp = Ap;
    const xp = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    xp.runtime = Fu, xp.typeName = "google.protobuf.EnumValueOptions", xp.fields = Fu.util.newFieldList(() => [{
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
      T: Kp,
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
      T: Op,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }]);
    let Up = xp;
    const Fp = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Fp.runtime = Fu, Fp.typeName = "google.protobuf.ServiceOptions", Fp.fields = Fu.util.newFieldList(() => [{
      no: 34,
      name: "features",
      kind: "message",
      T: Kp,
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
      T: $p,
      repeated: !0
    }]);
    let Lp = Fp;
    const Bp = class e extends Td {
      constructor(e) {
        super(), this.uninterpretedOption = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Bp.runtime = Fu, Bp.typeName = "google.protobuf.MethodOptions", Bp.fields = Fu.util.newFieldList(() => [{
      no: 33,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: !0,
      default: !1
    }, {
      no: 34,
      name: "idempotency_level",
      kind: "enum",
      T: Fu.getEnumType(qp),
      opt: !0,
      default: 0
    }, {
      no: 35,
      name: "features",
      kind: "message",
      T: Kp,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: $p,
      repeated: !0
    }]);
    let Gp = Bp;
    var qp = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(qp || {});
    Fu.util.setEnumType(qp, "google.protobuf.MethodOptions.IdempotencyLevel", [{
      no: 0,
      name: "IDEMPOTENCY_UNKNOWN"
    }, {
      no: 1,
      name: "NO_SIDE_EFFECTS"
    }, {
      no: 2,
      name: "IDEMPOTENT"
    }]);
    const jp = class e extends Td {
      constructor(e) {
        super(), this.name = [], Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    jp.runtime = Fu, jp.typeName = "google.protobuf.UninterpretedOption", jp.fields = Fu.util.newFieldList(() => [{
      no: 2,
      name: "name",
      kind: "message",
      T: Vp,
      repeated: !0
    }, {
      no: 3,
      name: "identifier_value",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "positive_int_value",
      kind: "scalar",
      T: 4,
      opt: !0
    }, {
      no: 5,
      name: "negative_int_value",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 6,
      name: "double_value",
      kind: "scalar",
      T: 1,
      opt: !0
    }, {
      no: 7,
      name: "string_value",
      kind: "scalar",
      T: 12,
      opt: !0
    }, {
      no: 8,
      name: "aggregate_value",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);
    let $p = jp;
    const Yp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Yp.runtime = Fu, Yp.typeName = "google.protobuf.UninterpretedOption.NamePart", Yp.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "name_part",
      kind: "scalar",
      T: 9,
      req: !0
    }, {
      no: 2,
      name: "is_extension",
      kind: "scalar",
      T: 8,
      req: !0
    }]);
    let Vp = Yp;
    const Jp = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
      }
      static fromBinary(n, a) {
        return new e().fromBinary(n, a);
      }
      static fromJson(n, a) {
        return new e().fromJson(n, a);
      }
      static fromJsonString(n, a) {
        return new e().fromJsonString(n, a);
      }
      static equals(n, a) {
        return Fu.util.equals(e, n, a);
      }
    };
    Jp.runtime = Fu, Jp.typeName = "google.protobuf.FeatureSet", Jp.fields = Fu.util.newFieldList(() => [{
      no: 1,
      name: "field_presence",
      kind: "enum",
      T: Fu.getEnumType(Wp),
      opt: !0
    }, {
      no: 2,
      name: "enum_type",
      kind: "enum",
      T: Fu.getEnumType(Hp),
      opt: !0
    }, {
      no: 3,
      name: "repeated_field_encoding",
      kind: "enum",
      T: Fu.getEnumType(zp),
      opt: !0
    }, {
      no: 4,
      name: "utf8_validation",
      kind: "enum",
      T: Fu.getEnumType(Zp),
      opt: !0
    }, {
      no: 5,
      name: "message_encoding",
      kind: "enum",
      T: Fu.getEnumType(Xp),
      opt: !0
    }, {
      no: 6,
      name: "json_format",
      kind: "enum",
      T: Fu.getEnumType(Qp),
      opt: !0
    }]);
    let Kp = Jp;
    var Wp = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(Wp || {});
    Fu.util.setEnumType(Wp, "google.protobuf.FeatureSet.FieldPresence", [{
      no: 0,
      name: "FIELD_PRESENCE_UNKNOWN"
    }, {
      no: 1,
      name: "EXPLICIT"
    }, {
      no: 2,
      name: "IMPLICIT"
    }, {
      no: 3,
      name: "LEGACY_REQUIRED"
    }]);