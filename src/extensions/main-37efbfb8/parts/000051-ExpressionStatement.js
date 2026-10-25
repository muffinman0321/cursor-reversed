io.runtime = As, io.typeName = "google.protobuf.MethodDescriptorProto", io.fields = As.util.newFieldList(() => [{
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
      T: Do,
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
    let mo = io;
    const lo = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    lo.runtime = As, lo.typeName = "google.protobuf.FileOptions", lo.fields = As.util.newFieldList(() => [{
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
      T: As.getEnumType(co),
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
      T: qo,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }]);
    let po = lo;
    var co = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(co || {});
    As.util.setEnumType(co, "google.protobuf.FileOptions.OptimizeMode", [{
      no: 1,
      name: "SPEED"
    }, {
      no: 2,
      name: "CODE_SIZE"
    }, {
      no: 3,
      name: "LITE_RUNTIME"
    }]);
    const uo = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    uo.runtime = As, uo.typeName = "google.protobuf.MessageOptions", uo.fields = As.util.newFieldList(() => [{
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
      T: qo,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }]);
    let To = uo;
    const _o = class e extends it {
      constructor(e) {
        super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    _o.runtime = As, _o.typeName = "google.protobuf.FieldOptions", _o.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "ctype",
      kind: "enum",
      T: As.getEnumType(ko),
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
      T: As.getEnumType(ho),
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
      T: As.getEnumType(fo),
      opt: !0
    }, {
      no: 19,
      name: "targets",
      kind: "enum",
      T: As.getEnumType(vo),
      repeated: !0
    }, {
      no: 20,
      name: "edition_defaults",
      kind: "message",
      T: yo,
      repeated: !0
    }, {
      no: 21,
      name: "features",
      kind: "message",
      T: qo,
      opt: !0
    }, {
      no: 22,
      name: "feature_support",
      kind: "message",
      T: Ro,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }]);
    let go = _o;
    var ko = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(ko || {});
    As.util.setEnumType(ko, "google.protobuf.FieldOptions.CType", [{
      no: 0,
      name: "STRING"
    }, {
      no: 1,
      name: "CORD"
    }, {
      no: 2,
      name: "STRING_PIECE"
    }]);
    var ho = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(ho || {});
    As.util.setEnumType(ho, "google.protobuf.FieldOptions.JSType", [{
      no: 0,
      name: "JS_NORMAL"
    }, {
      no: 1,
      name: "JS_STRING"
    }, {
      no: 2,
      name: "JS_NUMBER"
    }]);
    var fo = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(fo || {});
    As.util.setEnumType(fo, "google.protobuf.FieldOptions.OptionRetention", [{
      no: 0,
      name: "RETENTION_UNKNOWN"
    }, {
      no: 1,
      name: "RETENTION_RUNTIME"
    }, {
      no: 2,
      name: "RETENTION_SOURCE"
    }]);
    var vo = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(vo || {});
    As.util.setEnumType(vo, "google.protobuf.FieldOptions.OptionTargetType", [{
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
    const Eo = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Eo.runtime = As, Eo.typeName = "google.protobuf.FieldOptions.EditionDefault", Eo.fields = As.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: As.getEnumType(Ms),
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);
    let yo = Eo;
    const So = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    So.runtime = As, So.typeName = "google.protobuf.FieldOptions.FeatureSupport", So.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "edition_introduced",
      kind: "enum",
      T: As.getEnumType(Ms),
      opt: !0
    }, {
      no: 2,
      name: "edition_deprecated",
      kind: "enum",
      T: As.getEnumType(Ms),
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
      T: As.getEnumType(Ms),
      opt: !0
    }]);
    let Ro = So;
    const No = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    No.runtime = As, No.typeName = "google.protobuf.OneofOptions", No.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "features",
      kind: "message",
      T: qo,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }]);
    let Co = No;
    const Io = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Io.runtime = As, Io.typeName = "google.protobuf.EnumOptions", Io.fields = As.util.newFieldList(() => [{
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
      T: qo,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }]);
    let bo = Io;
    const wo = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    wo.runtime = As, wo.typeName = "google.protobuf.EnumValueOptions", wo.fields = As.util.newFieldList(() => [{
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
      T: qo,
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
      T: Ro,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }]);
    let Ao = wo;
    const Oo = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Oo.runtime = As, Oo.typeName = "google.protobuf.ServiceOptions", Oo.fields = As.util.newFieldList(() => [{
      no: 34,
      name: "features",
      kind: "message",
      T: qo,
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
      T: Lo,
      repeated: !0
    }]);
    let Mo = Oo;
    const Po = class e extends it {
      constructor(e) {
        super(), this.uninterpretedOption = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Po.runtime = As, Po.typeName = "google.protobuf.MethodOptions", Po.fields = As.util.newFieldList(() => [{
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
      T: As.getEnumType(Uo),
      opt: !0,
      default: 0
    }, {
      no: 35,
      name: "features",
      kind: "message",
      T: qo,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: Lo,
      repeated: !0
    }]);
    let Do = Po;
    var Uo = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(Uo || {});
    As.util.setEnumType(Uo, "google.protobuf.MethodOptions.IdempotencyLevel", [{
      no: 0,
      name: "IDEMPOTENCY_UNKNOWN"
    }, {
      no: 1,
      name: "NO_SIDE_EFFECTS"
    }, {
      no: 2,
      name: "IDEMPOTENT"
    }]);
    const Fo = class e extends it {
      constructor(e) {
        super(), this.name = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Fo.runtime = As, Fo.typeName = "google.protobuf.UninterpretedOption", Fo.fields = As.util.newFieldList(() => [{
      no: 2,
      name: "name",
      kind: "message",
      T: Go,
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
    let Lo = Fo;
    const xo = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    xo.runtime = As, xo.typeName = "google.protobuf.UninterpretedOption.NamePart", xo.fields = As.util.newFieldList(() => [{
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
    let Go = xo;
    const Bo = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Bo.runtime = As, Bo.typeName = "google.protobuf.FeatureSet", Bo.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "field_presence",
      kind: "enum",
      T: As.getEnumType(Vo),
      opt: !0
    }, {
      no: 2,
      name: "enum_type",
      kind: "enum",
      T: As.getEnumType(Wo),
      opt: !0
    }, {
      no: 3,
      name: "repeated_field_encoding",
      kind: "enum",
      T: As.getEnumType(Ho),
      opt: !0
    }, {
      no: 4,
      name: "utf8_validation",
      kind: "enum",
      T: As.getEnumType($o),
      opt: !0
    }, {
      no: 5,
      name: "message_encoding",
      kind: "enum",
      T: As.getEnumType(Ko),
      opt: !0
    }, {
      no: 6,
      name: "json_format",
      kind: "enum",
      T: As.getEnumType(jo),
      opt: !0
    }]);
    let qo = Bo;
    var Vo = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(Vo || {});
    As.util.setEnumType(Vo, "google.protobuf.FeatureSet.FieldPresence", [{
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
    var Wo = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(Wo || {});
    As.util.setEnumType(Wo, "google.protobuf.FeatureSet.EnumType", [{
      no: 0,
      name: "ENUM_TYPE_UNKNOWN"
    }, {
      no: 1,
      name: "OPEN"
    }, {
      no: 2,
      name: "CLOSED"
    }]);
    var Ho = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(Ho || {});
    As.util.setEnumType(Ho, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
      no: 0,
      name: "REPEATED_FIELD_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "PACKED"
    }, {
      no: 2,
      name: "EXPANDED"
    }]);
    var $o = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))($o || {});
    As.util.setEnumType($o, "google.protobuf.FeatureSet.Utf8Validation", [{
      no: 0,
      name: "UTF8_VALIDATION_UNKNOWN"
    }, {
      no: 2,
      name: "VERIFY"
    }, {
      no: 3,
      name: "NONE"
    }]);
    var Ko = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(Ko || {});
    As.util.setEnumType(Ko, "google.protobuf.FeatureSet.MessageEncoding", [{
      no: 0,
      name: "MESSAGE_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "LENGTH_PREFIXED"
    }, {
      no: 2,
      name: "DELIMITED"
    }]);
    var jo = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(jo || {});
    As.util.setEnumType(jo, "google.protobuf.FeatureSet.JsonFormat", [{
      no: 0,
      name: "JSON_FORMAT_UNKNOWN"
    }, {
      no: 1,
      name: "ALLOW"
    }, {
      no: 2,
      name: "LEGACY_BEST_EFFORT"
    }]);
    const Yo = class e extends it {
      constructor(e) {
        super(), this.defaults = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Yo.runtime = As, Yo.typeName = "google.protobuf.FeatureSetDefaults", Yo.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "defaults",
      kind: "message",
      T: zo,
      repeated: !0
    }, {
      no: 4,
      name: "minimum_edition",
      kind: "enum",
      T: As.getEnumType(Ms),
      opt: !0
    }, {
      no: 5,
      name: "maximum_edition",
      kind: "enum",
      T: As.getEnumType(Ms),
      opt: !0
    }]);
    const Jo = class e extends it {
      constructor(e) {
        super(), As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Jo.runtime = As, Jo.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", Jo.fields = As.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: As.getEnumType(Ms),
      opt: !0
    }, {
      no: 4,
      name: "overridable_features",
      kind: "message",
      T: qo,
      opt: !0
    }, {
      no: 5,
      name: "fixed_features",
      kind: "message",
      T: qo,
      opt: !0
    }]);
    let zo = Jo;
    const Xo = class e extends it {
      constructor(e) {
        super(), this.location = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Xo.runtime = As, Xo.typeName = "google.protobuf.SourceCodeInfo", Xo.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "location",
      kind: "message",
      T: er,
      repeated: !0
    }]);
    let Qo = Xo;
    const Zo = class e extends it {
      constructor(e) {
        super(), this.path = [], this.span = [], this.leadingDetachedComments = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    Zo.runtime = As, Zo.typeName = "google.protobuf.SourceCodeInfo.Location", Zo.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 5,
      repeated: !0,
      packed: !0
    }, {
      no: 2,
      name: "span",
      kind: "scalar",
      T: 5,
      repeated: !0,
      packed: !0
    }, {
      no: 3,
      name: "leading_comments",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "trailing_comments",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "leading_detached_comments",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]);
    let er = Zo;
    const ar = class e extends it {
      constructor(e) {
        super(), this.annotation = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    ar.runtime = As, ar.typeName = "google.protobuf.GeneratedCodeInfo", ar.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "annotation",
      kind: "message",
      T: sr,
      repeated: !0
    }]);
    let nr = ar;
    const tr = class e extends it {
      constructor(e) {
        super(), this.path = [], As.util.initPartial(e, this);
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return As.util.equals(e, a, n);
      }
    };
    tr.runtime = As, tr.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", tr.fields = As.util.newFieldList(() => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 5,
      repeated: !0,
      packed: !0
    }, {
      no: 2,
      name: "source_file",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "begin",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "end",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "semantic",
      kind: "enum",
      T: As.getEnumType(or),
      opt: !0
    }]);
    let sr = tr;
    var or = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(or || {});
    As.util.setEnumType(or, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
      no: 0,
      name: "NONE"
    }, {
      no: 1,
      name: "SET"
    }, {
      no: 2,
      name: "ALIAS"
    }]);
    Js.DOUBLE, ft.DOUBLE, Js.FLOAT, ft.FLOAT, Js.INT64, ft.INT64, Js.UINT64, ft.UINT64, Js.INT32, ft.INT32, Js.FIXED64, ft.FIXED64, Js.FIXED32, ft.FIXED32, Js.BOOL, ft.BOOL, Js.STRING, ft.STRING, Js.GROUP, Js.MESSAGE, Js.BYTES, ft.BYTES, Js.UINT32, ft.UINT32, Js.ENUM, Js.SFIXED32, ft.SFIXED32, Js.SFIXED64, ft.SFIXED64, Js.SINT32, ft.SINT32, Js.SINT64, ft.SINT64;
    const rr = class e extends it {
      constructor(e) {
        super(), this.seconds = ht.zero, this.nanos = 0, ws.util.initPartial(e, this);
      }
      fromJson(e, a) {
        if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${ws.json.debug(e)}`);
        const n = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
        if (!n) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        const t = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
        if (Number.isNaN(t)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
        return this.seconds = ht.parse(t / 1e3), this.nanos = 0, n[7] && (this.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9), this;
      }
      toJson(e) {
        const a = 1e3 * Number(this.seconds);
        if (a < Date.parse("0001-01-01T00:00:00Z") || a > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
        if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
        let n = "Z";
        if (this.nanos > 0) {
          const e = (this.nanos + 1e9).toString().substring(1);
          n = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
        }
        return new Date(a).toISOString().replace(".000Z", n);
      }
      toDate() {
        return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
      }
      static now() {
        return e.fromDate(new Date());
      }
      static fromDate(a) {
        const n = a.getTime();
        return new e({
          seconds: ht.parse(Math.floor(n / 1e3)),
          nanos: n % 1e3 * 1e6
        });
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    rr.runtime = ws, rr.typeName = "google.protobuf.Timestamp", rr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "seconds",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "nanos",
      kind: "scalar",
      T: 5
    }]);
    let ir = rr;
    const mr = class e extends it {
      constructor(e) {
        super(), this.seconds = ht.zero, this.nanos = 0, ws.util.initPartial(e, this);
      }
      fromJson(e, a) {
        if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${ws.json.debug(e)}`);
        const n = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
        if (null === n) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${ws.json.debug(e)}`);
        const t = Number(n[1]);
        if (t > 315576e6 || t < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${ws.json.debug(e)}`);
        if (this.seconds = ht.parse(t), "string" == typeof n[2]) {
          const e = n[2] + "0".repeat(9 - n[2].length);
          this.nanos = parseInt(e), (t < 0 || Object.is(t, -0)) && (this.nanos = -this.nanos);
        }
        return this;
      }
      toJson(e) {
        if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
        let a = this.seconds.toString();
        if (0 !== this.nanos) {
          let e = Math.abs(this.nanos).toString();
          e = "0".repeat(9 - e.length) + e, "000000" === e.substring(3) ? e = e.substring(0, 3) : "000" === e.substring(6) && (e = e.substring(0, 6)), a += "." + e, this.nanos < 0 && 0 == Number(this.seconds) && (a = "-" + a);
        }
        return a + "s";
      }
      static fromBinary(a, n) {
        return new e().fromBinary(a, n);
      }
      static fromJson(a, n) {
        return new e().fromJson(a, n);
      }
      static fromJsonString(a, n) {
        return new e().fromJsonString(a, n);
      }
      static equals(a, n) {
        return ws.util.equals(e, a, n);
      }
    };
    mr.runtime = ws, mr.typeName = "google.protobuf.Duration", mr.fields = ws.util.newFieldList(() => [{
      no: 1,
      name: "seconds",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "nanos",
      kind: "scalar",
      T: 5
    }]);