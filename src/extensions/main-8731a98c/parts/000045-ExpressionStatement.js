Hn.runtime = xn, Hn.typeName = "google.protobuf.ExtensionRangeOptions", Hn.fields = xn.util.newFieldList(() => [{
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }, {
      no: 2,
      name: "declaration",
      kind: "message",
      T: er,
      repeated: !0
    }, {
      no: 50,
      name: "features",
      kind: "message",
      T: Wr,
      opt: !0
    }, {
      no: 3,
      name: "verification",
      kind: "enum",
      T: xn.getEnumType(Zn),
      opt: !0,
      default: 1
    }]);
    let zn = Hn;
    var Zn = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(Zn || {});
    xn.util.setEnumType(Zn, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
      no: 0,
      name: "DECLARATION"
    }, {
      no: 1,
      name: "UNVERIFIED"
    }]);
    const Qn = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Qn.runtime = xn, Qn.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Qn.fields = xn.util.newFieldList(() => [{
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
    let er = Qn;
    const tr = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    tr.runtime = xn, tr.typeName = "google.protobuf.FieldDescriptorProto", tr.fields = xn.util.newFieldList(() => [{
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
      T: xn.getEnumType(or),
      opt: !0
    }, {
      no: 5,
      name: "type",
      kind: "enum",
      T: xn.getEnumType(rr),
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
      T: _r,
      opt: !0
    }, {
      no: 17,
      name: "proto3_optional",
      kind: "scalar",
      T: 8,
      opt: !0
    }]);
    let nr = tr;
    var rr = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(rr || {});
    xn.util.setEnumType(rr, "google.protobuf.FieldDescriptorProto.Type", [{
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
    var or = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(or || {});
    xn.util.setEnumType(or, "google.protobuf.FieldDescriptorProto.Label", [{
      no: 1,
      name: "LABEL_OPTIONAL"
    }, {
      no: 3,
      name: "LABEL_REPEATED"
    }, {
      no: 2,
      name: "LABEL_REQUIRED"
    }]);
    const ir = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    ir.runtime = xn, ir.typeName = "google.protobuf.OneofDescriptorProto", ir.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "options",
      kind: "message",
      T: Dr,
      opt: !0
    }]);
    let sr = ir;
    const ar = class e extends mt {
      constructor(e) {
        super(), this.value = [], this.reservedRange = [], this.reservedName = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    ar.runtime = xn, ar.typeName = "google.protobuf.EnumDescriptorProto", ar.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: dr,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Br,
      opt: !0
    }, {
      no: 4,
      name: "reserved_range",
      kind: "message",
      T: cr,
      repeated: !0
    }, {
      no: 5,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let ur = ar;
    const lr = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    lr.runtime = xn, lr.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", lr.fields = xn.util.newFieldList(() => [{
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
    let cr = lr;
    const pr = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    pr.runtime = xn, pr.typeName = "google.protobuf.EnumValueDescriptorProto", pr.fields = xn.util.newFieldList(() => [{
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
      T: Jr,
      opt: !0
    }]);
    let dr = pr;
    const fr = class e extends mt {
      constructor(e) {
        super(), this.method = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    fr.runtime = xn, fr.typeName = "google.protobuf.ServiceDescriptorProto", fr.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "method",
      kind: "message",
      T: gr,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Lr,
      opt: !0
    }]);
    let mr = fr;
    const hr = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    hr.runtime = xn, hr.typeName = "google.protobuf.MethodDescriptorProto", hr.fields = xn.util.newFieldList(() => [{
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
      T: jr,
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
    let gr = hr;
    const yr = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    yr.runtime = xn, yr.typeName = "google.protobuf.FileOptions", yr.fields = xn.util.newFieldList(() => [{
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
      T: xn.getEnumType(wr),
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
      T: Wr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }]);
    let Tr = yr;
    var wr = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(wr || {});
    xn.util.setEnumType(wr, "google.protobuf.FileOptions.OptimizeMode", [{
      no: 1,
      name: "SPEED"
    }, {
      no: 2,
      name: "CODE_SIZE"
    }, {
      no: 3,
      name: "LITE_RUNTIME"
    }]);
    const Er = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Er.runtime = xn, Er.typeName = "google.protobuf.MessageOptions", Er.fields = xn.util.newFieldList(() => [{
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
      T: Wr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }]);
    let vr = Er;
    const br = class e extends mt {
      constructor(e) {
        super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    br.runtime = xn, br.typeName = "google.protobuf.FieldOptions", br.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "ctype",
      kind: "enum",
      T: xn.getEnumType(Sr),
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
      T: xn.getEnumType(Nr),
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
      T: xn.getEnumType(kr),
      opt: !0
    }, {
      no: 19,
      name: "targets",
      kind: "enum",
      T: xn.getEnumType(Ir),
      repeated: !0
    }, {
      no: 20,
      name: "edition_defaults",
      kind: "message",
      T: Pr,
      repeated: !0
    }, {
      no: 21,
      name: "features",
      kind: "message",
      T: Wr,
      opt: !0
    }, {
      no: 22,
      name: "feature_support",
      kind: "message",
      T: Fr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }]);
    let _r = br;
    var Sr = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(Sr || {});
    xn.util.setEnumType(Sr, "google.protobuf.FieldOptions.CType", [{
      no: 0,
      name: "STRING"
    }, {
      no: 1,
      name: "CORD"
    }, {
      no: 2,
      name: "STRING_PIECE"
    }]);
    var Nr = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(Nr || {});
    xn.util.setEnumType(Nr, "google.protobuf.FieldOptions.JSType", [{
      no: 0,
      name: "JS_NORMAL"
    }, {
      no: 1,
      name: "JS_STRING"
    }, {
      no: 2,
      name: "JS_NUMBER"
    }]);
    var kr = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(kr || {});
    xn.util.setEnumType(kr, "google.protobuf.FieldOptions.OptionRetention", [{
      no: 0,
      name: "RETENTION_UNKNOWN"
    }, {
      no: 1,
      name: "RETENTION_RUNTIME"
    }, {
      no: 2,
      name: "RETENTION_SOURCE"
    }]);
    var Ir = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(Ir || {});
    xn.util.setEnumType(Ir, "google.protobuf.FieldOptions.OptionTargetType", [{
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
    const Or = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Or.runtime = xn, Or.typeName = "google.protobuf.FieldOptions.EditionDefault", Or.fields = xn.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: xn.getEnumType(Cn),
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);
    let Pr = Or;
    const Mr = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Mr.runtime = xn, Mr.typeName = "google.protobuf.FieldOptions.FeatureSupport", Mr.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "edition_introduced",
      kind: "enum",
      T: xn.getEnumType(Cn),
      opt: !0
    }, {
      no: 2,
      name: "edition_deprecated",
      kind: "enum",
      T: xn.getEnumType(Cn),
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
      T: xn.getEnumType(Cn),
      opt: !0
    }]);
    let Fr = Mr;
    const Rr = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Rr.runtime = xn, Rr.typeName = "google.protobuf.OneofOptions", Rr.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "features",
      kind: "message",
      T: Wr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }]);
    let Dr = Rr;
    const Ar = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Ar.runtime = xn, Ar.typeName = "google.protobuf.EnumOptions", Ar.fields = xn.util.newFieldList(() => [{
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
      T: Wr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }]);
    let Br = Ar;
    const Ur = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Ur.runtime = xn, Ur.typeName = "google.protobuf.EnumValueOptions", Ur.fields = xn.util.newFieldList(() => [{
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
      T: Wr,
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
      T: Fr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }]);
    let Jr = Ur;
    const xr = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    xr.runtime = xn, xr.typeName = "google.protobuf.ServiceOptions", xr.fields = xn.util.newFieldList(() => [{
      no: 34,
      name: "features",
      kind: "message",
      T: Wr,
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
      T: Yr,
      repeated: !0
    }]);
    let Lr = xr;
    const Cr = class e extends mt {
      constructor(e) {
        super(), this.uninterpretedOption = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Cr.runtime = xn, Cr.typeName = "google.protobuf.MethodOptions", Cr.fields = xn.util.newFieldList(() => [{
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
      T: xn.getEnumType(qr),
      opt: !0,
      default: 0
    }, {
      no: 35,
      name: "features",
      kind: "message",
      T: Wr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Yr,
      repeated: !0
    }]);
    let jr = Cr;
    var qr = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(qr || {});
    xn.util.setEnumType(qr, "google.protobuf.MethodOptions.IdempotencyLevel", [{
      no: 0,
      name: "IDEMPOTENCY_UNKNOWN"
    }, {
      no: 1,
      name: "NO_SIDE_EFFECTS"
    }, {
      no: 2,
      name: "IDEMPOTENT"
    }]);
    const Vr = class e extends mt {
      constructor(e) {
        super(), this.name = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Vr.runtime = xn, Vr.typeName = "google.protobuf.UninterpretedOption", Vr.fields = xn.util.newFieldList(() => [{
      no: 2,
      name: "name",
      kind: "message",
      T: $r,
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
    let Yr = Vr;
    const Gr = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Gr.runtime = xn, Gr.typeName = "google.protobuf.UninterpretedOption.NamePart", Gr.fields = xn.util.newFieldList(() => [{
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
    let $r = Gr;
    const Kr = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    Kr.runtime = xn, Kr.typeName = "google.protobuf.FeatureSet", Kr.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "field_presence",
      kind: "enum",
      T: xn.getEnumType(Xr),
      opt: !0
    }, {
      no: 2,
      name: "enum_type",
      kind: "enum",
      T: xn.getEnumType(Hr),
      opt: !0
    }, {
      no: 3,
      name: "repeated_field_encoding",
      kind: "enum",
      T: xn.getEnumType(zr),
      opt: !0
    }, {
      no: 4,
      name: "utf8_validation",
      kind: "enum",
      T: xn.getEnumType(Zr),
      opt: !0
    }, {
      no: 5,
      name: "message_encoding",
      kind: "enum",
      T: xn.getEnumType(Qr),
      opt: !0
    }, {
      no: 6,
      name: "json_format",
      kind: "enum",
      T: xn.getEnumType(eo),
      opt: !0
    }]);
    let Wr = Kr;
    var Xr = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(Xr || {});
    xn.util.setEnumType(Xr, "google.protobuf.FeatureSet.FieldPresence", [{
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
    var Hr = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(Hr || {});
    xn.util.setEnumType(Hr, "google.protobuf.FeatureSet.EnumType", [{
      no: 0,
      name: "ENUM_TYPE_UNKNOWN"
    }, {
      no: 1,
      name: "OPEN"
    }, {
      no: 2,
      name: "CLOSED"
    }]);
    var zr = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(zr || {});
    xn.util.setEnumType(zr, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
      no: 0,
      name: "REPEATED_FIELD_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "PACKED"
    }, {
      no: 2,
      name: "EXPANDED"
    }]);
    var Zr = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(Zr || {});
    xn.util.setEnumType(Zr, "google.protobuf.FeatureSet.Utf8Validation", [{
      no: 0,
      name: "UTF8_VALIDATION_UNKNOWN"
    }, {
      no: 2,
      name: "VERIFY"
    }, {
      no: 3,
      name: "NONE"
    }]);
    var Qr = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(Qr || {});
    xn.util.setEnumType(Qr, "google.protobuf.FeatureSet.MessageEncoding", [{
      no: 0,
      name: "MESSAGE_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "LENGTH_PREFIXED"
    }, {
      no: 2,
      name: "DELIMITED"
    }]);
    var eo = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(eo || {});
    xn.util.setEnumType(eo, "google.protobuf.FeatureSet.JsonFormat", [{
      no: 0,
      name: "JSON_FORMAT_UNKNOWN"
    }, {
      no: 1,
      name: "ALLOW"
    }, {
      no: 2,
      name: "LEGACY_BEST_EFFORT"
    }]);
    const to = class e extends mt {
      constructor(e) {
        super(), this.defaults = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    to.runtime = xn, to.typeName = "google.protobuf.FeatureSetDefaults", to.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "defaults",
      kind: "message",
      T: ro,
      repeated: !0
    }, {
      no: 4,
      name: "minimum_edition",
      kind: "enum",
      T: xn.getEnumType(Cn),
      opt: !0
    }, {
      no: 5,
      name: "maximum_edition",
      kind: "enum",
      T: xn.getEnumType(Cn),
      opt: !0
    }]);
    const no = class e extends mt {
      constructor(e) {
        super(), xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    no.runtime = xn, no.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", no.fields = xn.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: xn.getEnumType(Cn),
      opt: !0
    }, {
      no: 4,
      name: "overridable_features",
      kind: "message",
      T: Wr,
      opt: !0
    }, {
      no: 5,
      name: "fixed_features",
      kind: "message",
      T: Wr,
      opt: !0
    }]);
    let ro = no;
    const oo = class e extends mt {
      constructor(e) {
        super(), this.location = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };
    oo.runtime = xn, oo.typeName = "google.protobuf.SourceCodeInfo", oo.fields = xn.util.newFieldList(() => [{
      no: 1,
      name: "location",
      kind: "message",
      T: ao,
      repeated: !0
    }]);
    let io = oo;
    const so = class e extends mt {
      constructor(e) {
        super(), this.path = [], this.span = [], this.leadingDetachedComments = [], xn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return xn.util.equals(e, t, n);
      }
    };