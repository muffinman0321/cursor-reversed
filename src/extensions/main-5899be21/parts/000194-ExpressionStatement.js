Itr.runtime = Q7t, Itr.typeName = "google.protobuf.FileOptions", Itr.fields = Q7t.util.newFieldList(() => [{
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
      T: Q7t.getEnumType(xtr),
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
      T: irr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }]);
    let Ttr = Itr;
    var xtr = (t => (t[t.SPEED = 1] = "SPEED", t[t.CODE_SIZE = 2] = "CODE_SIZE", t[t.LITE_RUNTIME = 3] = "LITE_RUNTIME", t))(xtr || {});
    Q7t.util.setEnumType(xtr, "google.protobuf.FileOptions.OptimizeMode", [{
      no: 1,
      name: "SPEED"
    }, {
      no: 2,
      name: "CODE_SIZE"
    }, {
      no: 3,
      name: "LITE_RUNTIME"
    }]);
    const Etr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Etr.runtime = Q7t, Etr.typeName = "google.protobuf.MessageOptions", Etr.fields = Q7t.util.newFieldList(() => [{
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
      T: irr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }]);
    let Rtr = Etr;
    const Ctr = class t extends P6t {
      constructor(t) {
        super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Ctr.runtime = Q7t, Ctr.typeName = "google.protobuf.FieldOptions", Ctr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "ctype",
      kind: "enum",
      T: Q7t.getEnumType(Atr),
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
      T: Q7t.getEnumType(Otr),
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
      T: Q7t.getEnumType(Ntr),
      opt: !0
    }, {
      no: 19,
      name: "targets",
      kind: "enum",
      T: Q7t.getEnumType(Mtr),
      repeated: !0
    }, {
      no: 20,
      name: "edition_defaults",
      kind: "message",
      T: Dtr,
      repeated: !0
    }, {
      no: 21,
      name: "features",
      kind: "message",
      T: irr,
      opt: !0
    }, {
      no: 22,
      name: "feature_support",
      kind: "message",
      T: Ltr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }]);
    let Utr = Ctr;
    var Atr = (t => (t[t.STRING = 0] = "STRING", t[t.CORD = 1] = "CORD", t[t.STRING_PIECE = 2] = "STRING_PIECE", t))(Atr || {});
    Q7t.util.setEnumType(Atr, "google.protobuf.FieldOptions.CType", [{
      no: 0,
      name: "STRING"
    }, {
      no: 1,
      name: "CORD"
    }, {
      no: 2,
      name: "STRING_PIECE"
    }]);
    var Otr = (t => (t[t.JS_NORMAL = 0] = "JS_NORMAL", t[t.JS_STRING = 1] = "JS_STRING", t[t.JS_NUMBER = 2] = "JS_NUMBER", t))(Otr || {});
    Q7t.util.setEnumType(Otr, "google.protobuf.FieldOptions.JSType", [{
      no: 0,
      name: "JS_NORMAL"
    }, {
      no: 1,
      name: "JS_STRING"
    }, {
      no: 2,
      name: "JS_NUMBER"
    }]);
    var Ntr = (t => (t[t.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", t[t.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", t[t.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", t))(Ntr || {});
    Q7t.util.setEnumType(Ntr, "google.protobuf.FieldOptions.OptionRetention", [{
      no: 0,
      name: "RETENTION_UNKNOWN"
    }, {
      no: 1,
      name: "RETENTION_RUNTIME"
    }, {
      no: 2,
      name: "RETENTION_SOURCE"
    }]);
    var Mtr = (t => (t[t.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", t[t.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", t[t.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", t[t.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", t[t.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", t[t.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", t[t.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", t[t.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", t[t.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", t[t.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", t))(Mtr || {});
    Q7t.util.setEnumType(Mtr, "google.protobuf.FieldOptions.OptionTargetType", [{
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
    const $tr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    $tr.runtime = Q7t, $tr.typeName = "google.protobuf.FieldOptions.EditionDefault", $tr.fields = Q7t.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: Q7t.getEnumType(Y7t),
      opt: !0
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);
    let Dtr = $tr;
    const Ftr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Ftr.runtime = Q7t, Ftr.typeName = "google.protobuf.FieldOptions.FeatureSupport", Ftr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "edition_introduced",
      kind: "enum",
      T: Q7t.getEnumType(Y7t),
      opt: !0
    }, {
      no: 2,
      name: "edition_deprecated",
      kind: "enum",
      T: Q7t.getEnumType(Y7t),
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
      T: Q7t.getEnumType(Y7t),
      opt: !0
    }]);
    let Ltr = Ftr;
    const Gtr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Gtr.runtime = Q7t, Gtr.typeName = "google.protobuf.OneofOptions", Gtr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "features",
      kind: "message",
      T: irr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }]);
    let ztr = Gtr;
    const Ktr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Ktr.runtime = Q7t, Ktr.typeName = "google.protobuf.EnumOptions", Ktr.fields = Q7t.util.newFieldList(() => [{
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
      T: irr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }]);
    let jtr = Ktr;
    const Vtr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Vtr.runtime = Q7t, Vtr.typeName = "google.protobuf.EnumValueOptions", Vtr.fields = Q7t.util.newFieldList(() => [{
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
      T: irr,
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
      T: Ltr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }]);
    let Htr = Vtr;
    const Wtr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Wtr.runtime = Q7t, Wtr.typeName = "google.protobuf.ServiceOptions", Wtr.fields = Q7t.util.newFieldList(() => [{
      no: 34,
      name: "features",
      kind: "message",
      T: irr,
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
      T: rrr,
      repeated: !0
    }]);
    let Qtr = Wtr;
    const Ytr = class t extends P6t {
      constructor(t) {
        super(), this.uninterpretedOption = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Ytr.runtime = Q7t, Ytr.typeName = "google.protobuf.MethodOptions", Ytr.fields = Q7t.util.newFieldList(() => [{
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
      T: Q7t.getEnumType(Ztr),
      opt: !0,
      default: 0
    }, {
      no: 35,
      name: "features",
      kind: "message",
      T: irr,
      opt: !0
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: rrr,
      repeated: !0
    }]);
    let Xtr = Ytr;
    var Ztr = (t => (t[t.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", t[t.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", t[t.IDEMPOTENT = 2] = "IDEMPOTENT", t))(Ztr || {});
    Q7t.util.setEnumType(Ztr, "google.protobuf.MethodOptions.IdempotencyLevel", [{
      no: 0,
      name: "IDEMPOTENCY_UNKNOWN"
    }, {
      no: 1,
      name: "NO_SIDE_EFFECTS"
    }, {
      no: 2,
      name: "IDEMPOTENT"
    }]);
    const trr = class t extends P6t {
      constructor(t) {
        super(), this.name = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    trr.runtime = Q7t, trr.typeName = "google.protobuf.UninterpretedOption", trr.fields = Q7t.util.newFieldList(() => [{
      no: 2,
      name: "name",
      kind: "message",
      T: nrr,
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
    let rrr = trr;
    const err = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    err.runtime = Q7t, err.typeName = "google.protobuf.UninterpretedOption.NamePart", err.fields = Q7t.util.newFieldList(() => [{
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
    let nrr = err;
    const srr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    srr.runtime = Q7t, srr.typeName = "google.protobuf.FeatureSet", srr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "field_presence",
      kind: "enum",
      T: Q7t.getEnumType(orr),
      opt: !0
    }, {
      no: 2,
      name: "enum_type",
      kind: "enum",
      T: Q7t.getEnumType(arr),
      opt: !0
    }, {
      no: 3,
      name: "repeated_field_encoding",
      kind: "enum",
      T: Q7t.getEnumType(urr),
      opt: !0
    }, {
      no: 4,
      name: "utf8_validation",
      kind: "enum",
      T: Q7t.getEnumType(crr),
      opt: !0
    }, {
      no: 5,
      name: "message_encoding",
      kind: "enum",
      T: Q7t.getEnumType(lrr),
      opt: !0
    }, {
      no: 6,
      name: "json_format",
      kind: "enum",
      T: Q7t.getEnumType(mrr),
      opt: !0
    }]);
    let irr = srr;
    var orr = (t => (t[t.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", t[t.EXPLICIT = 1] = "EXPLICIT", t[t.IMPLICIT = 2] = "IMPLICIT", t[t.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", t))(orr || {});
    Q7t.util.setEnumType(orr, "google.protobuf.FeatureSet.FieldPresence", [{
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
    var arr = (t => (t[t.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", t[t.OPEN = 1] = "OPEN", t[t.CLOSED = 2] = "CLOSED", t))(arr || {});
    Q7t.util.setEnumType(arr, "google.protobuf.FeatureSet.EnumType", [{
      no: 0,
      name: "ENUM_TYPE_UNKNOWN"
    }, {
      no: 1,
      name: "OPEN"
    }, {
      no: 2,
      name: "CLOSED"
    }]);
    var urr = (t => (t[t.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", t[t.PACKED = 1] = "PACKED", t[t.EXPANDED = 2] = "EXPANDED", t))(urr || {});
    Q7t.util.setEnumType(urr, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
      no: 0,
      name: "REPEATED_FIELD_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "PACKED"
    }, {
      no: 2,
      name: "EXPANDED"
    }]);
    var crr = (t => (t[t.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", t[t.VERIFY = 2] = "VERIFY", t[t.NONE = 3] = "NONE", t))(crr || {});
    Q7t.util.setEnumType(crr, "google.protobuf.FeatureSet.Utf8Validation", [{
      no: 0,
      name: "UTF8_VALIDATION_UNKNOWN"
    }, {
      no: 2,
      name: "VERIFY"
    }, {
      no: 3,
      name: "NONE"
    }]);
    var lrr = (t => (t[t.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", t[t.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", t[t.DELIMITED = 2] = "DELIMITED", t))(lrr || {});
    Q7t.util.setEnumType(lrr, "google.protobuf.FeatureSet.MessageEncoding", [{
      no: 0,
      name: "MESSAGE_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "LENGTH_PREFIXED"
    }, {
      no: 2,
      name: "DELIMITED"
    }]);
    var mrr = (t => (t[t.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", t[t.ALLOW = 1] = "ALLOW", t[t.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", t))(mrr || {});
    Q7t.util.setEnumType(mrr, "google.protobuf.FeatureSet.JsonFormat", [{
      no: 0,
      name: "JSON_FORMAT_UNKNOWN"
    }, {
      no: 1,
      name: "ALLOW"
    }, {
      no: 2,
      name: "LEGACY_BEST_EFFORT"
    }]);
    const drr = class t extends P6t {
      constructor(t) {
        super(), this.defaults = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    drr.runtime = Q7t, drr.typeName = "google.protobuf.FeatureSetDefaults", drr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "defaults",
      kind: "message",
      T: prr,
      repeated: !0
    }, {
      no: 4,
      name: "minimum_edition",
      kind: "enum",
      T: Q7t.getEnumType(Y7t),
      opt: !0
    }, {
      no: 5,
      name: "maximum_edition",
      kind: "enum",
      T: Q7t.getEnumType(Y7t),
      opt: !0
    }]);
    const frr = class t extends P6t {
      constructor(t) {
        super(), Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    frr.runtime = Q7t, frr.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", frr.fields = Q7t.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: Q7t.getEnumType(Y7t),
      opt: !0
    }, {
      no: 4,
      name: "overridable_features",
      kind: "message",
      T: irr,
      opt: !0
    }, {
      no: 5,
      name: "fixed_features",
      kind: "message",
      T: irr,
      opt: !0
    }]);
    let prr = frr;
    const hrr = class t extends P6t {
      constructor(t) {
        super(), this.location = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    hrr.runtime = Q7t, hrr.typeName = "google.protobuf.SourceCodeInfo", hrr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "location",
      kind: "message",
      T: yrr,
      repeated: !0
    }]);
    let grr = hrr;
    const _rr = class t extends P6t {
      constructor(t) {
        super(), this.path = [], this.span = [], this.leadingDetachedComments = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    _rr.runtime = Q7t, _rr.typeName = "google.protobuf.SourceCodeInfo.Location", _rr.fields = Q7t.util.newFieldList(() => [{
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
    let yrr = _rr;
    const wrr = class t extends P6t {
      constructor(t) {
        super(), this.annotation = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    wrr.runtime = Q7t, wrr.typeName = "google.protobuf.GeneratedCodeInfo", wrr.fields = Q7t.util.newFieldList(() => [{
      no: 1,
      name: "annotation",
      kind: "message",
      T: Brr,
      repeated: !0
    }]);
    let Jrr = wrr;
    const Srr = class t extends P6t {
      constructor(t) {
        super(), this.path = [], Q7t.util.initPartial(t, this);
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return Q7t.util.equals(t, r, e);
      }
    };
    Srr.runtime = Q7t, Srr.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", Srr.fields = Q7t.util.newFieldList(() => [{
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
      T: Q7t.getEnumType(qrr),
      opt: !0
    }]);
    let Brr = Srr;
    var qrr = (t => (t[t.NONE = 0] = "NONE", t[t.SET = 1] = "SET", t[t.ALIAS = 2] = "ALIAS", t))(qrr || {});
    Q7t.util.setEnumType(qrr, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
      no: 0,
      name: "NONE"
    }, {
      no: 1,
      name: "SET"
    }, {
      no: 2,
      name: "ALIAS"
    }]);
    ptr.DOUBLE, $6t.DOUBLE, ptr.FLOAT, $6t.FLOAT, ptr.INT64, $6t.INT64, ptr.UINT64, $6t.UINT64, ptr.INT32, $6t.INT32, ptr.FIXED64, $6t.FIXED64, ptr.FIXED32, $6t.FIXED32, ptr.BOOL, $6t.BOOL, ptr.STRING, $6t.STRING, ptr.GROUP, ptr.MESSAGE, ptr.BYTES, $6t.BYTES, ptr.UINT32, $6t.UINT32, ptr.ENUM, ptr.SFIXED32, $6t.SFIXED32, ptr.SFIXED64, $6t.SFIXED64, ptr.SINT32, $6t.SINT32, ptr.SINT64, $6t.SINT64;
    const brr = class t extends P6t {
      constructor(t) {
        super(), this.seconds = M6t.zero, this.nanos = 0, W7t.util.initPartial(t, this);
      }
      fromJson(t, r) {
        if ("string" != typeof t) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${W7t.json.debug(t)}`);
        const e = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
        if (!e) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        const n = Date.parse(e[1] + "-" + e[2] + "-" + e[3] + "T" + e[4] + ":" + e[5] + ":" + e[6] + (e[8] ? e[8] : "Z"));
        if (Number.isNaN(n)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
        if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
        return this.seconds = M6t.parse(n / 1e3), this.nanos = 0, e[7] && (this.nanos = parseInt("1" + e[7] + "0".repeat(9 - e[7].length)) - 1e9), this;
      }
      toJson(t) {
        const r = 1e3 * Number(this.seconds);
        if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
        if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
        let e = "Z";
        if (this.nanos > 0) {
          const t = (this.nanos + 1e9).toString().substring(1);
          e = "000000" === t.substring(3) ? "." + t.substring(0, 3) + "Z" : "000" === t.substring(6) ? "." + t.substring(0, 6) + "Z" : "." + t + "Z";
        }
        return new Date(r).toISOString().replace(".000Z", e);
      }
      toDate() {
        return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
      }
      static now() {
        return t.fromDate(new Date());
      }
      static fromDate(r) {
        const e = r.getTime();
        return new t({
          seconds: M6t.parse(Math.floor(e / 1e3)),
          nanos: e % 1e3 * 1e6
        });
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    brr.runtime = W7t, brr.typeName = "google.protobuf.Timestamp", brr.fields = W7t.util.newFieldList(() => [{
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
    const vrr = class t extends P6t {
      constructor(t) {
        super(), this.seconds = M6t.zero, this.nanos = 0, W7t.util.initPartial(t, this);
      }
      fromJson(t, r) {
        if ("string" != typeof t) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${W7t.json.debug(t)}`);
        const e = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
        if (null === e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${W7t.json.debug(t)}`);
        const n = Number(e[1]);
        if (n > 315576e6 || n < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${W7t.json.debug(t)}`);
        if (this.seconds = M6t.parse(n), "string" == typeof e[2]) {
          const t = e[2] + "0".repeat(9 - e[2].length);
          this.nanos = parseInt(t), (n < 0 || Object.is(n, -0)) && (this.nanos = -this.nanos);
        }
        return this;
      }
      toJson(t) {
        if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
        let r = this.seconds.toString();
        if (0 !== this.nanos) {
          let t = Math.abs(this.nanos).toString();
          t = "0".repeat(9 - t.length) + t, "000000" === t.substring(3) ? t = t.substring(0, 3) : "000" === t.substring(6) && (t = t.substring(0, 6)), r += "." + t, this.nanos < 0 && 0 == Number(this.seconds) && (r = "-" + r);
        }
        return r + "s";
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    vrr.runtime = W7t, vrr.typeName = "google.protobuf.Duration", vrr.fields = W7t.util.newFieldList(() => [{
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
    const krr = class t extends P6t {
      constructor(t) {
        super(), this.typeUrl = "", this.value = new Uint8Array(0), W7t.util.initPartial(t, this);
      }
      toJson(t) {
        if ("" === this.typeUrl) return {};
        const r = this.typeUrlToName(this.typeUrl),
          e = t?.typeRegistry?.findMessage(r);
        if (!e) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
        let n = e.fromBinary(this.value).toJson(t);
        return (r.startsWith("google.protobuf.") || null === n || Array.isArray(n) || "object" != typeof n) && (n = {
          value: n
        }), n["@type"] = this.typeUrl, n;
      }
      fromJson(t, r) {
        if (null === t || Array.isArray(t) || "object" != typeof t) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === t ? "null" : Array.isArray(t) ? "array" : typeof t));
        if (0 == Object.keys(t).length) return this;
        const e = t["@type"];
        if ("string" != typeof e || "" == e) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
        const n = this.typeUrlToName(e),
          s = r?.typeRegistry?.findMessage(n);
        if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${e} is not in the type registry`);
        let i;
        if (n.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(t, "value")) i = s.fromJson(t.value, r);else {
          const e = Object.assign({}, t);
          delete e["@type"], i = s.fromJson(e, r);
        }
        return this.packFrom(i), this;
      }
      packFrom(t) {
        this.value = t.toBinary(), this.typeUrl = this.typeNameToUrl(t.getType().typeName);
      }
      unpackTo(t) {
        return !!this.is(t.getType()) && (t.fromBinary(this.value), !0);
      }
      unpack(t) {
        if ("" === this.typeUrl) return;
        const r = t.findMessage(this.typeUrlToName(this.typeUrl));
        return r ? r.fromBinary(this.value) : void 0;
      }
      is(t) {
        if ("" === this.typeUrl) return !1;
        const r = this.typeUrlToName(this.typeUrl);
        let e = "";
        return e = "string" == typeof t ? t : t.typeName, r === e;
      }
      typeNameToUrl(t) {
        return `type.googleapis.com/${t}`;
      }
      typeUrlToName(t) {
        if (!t.length) throw new Error(`invalid type url: ${t}`);
        const r = t.lastIndexOf("/"),
          e = r >= 0 ? t.substring(r + 1) : t;
        if (!e.length) throw new Error(`invalid type url: ${t}`);
        return e;
      }
      static pack(r) {
        const e = new t();
        return e.packFrom(r), e;
      }
      static fromBinary(r, e) {
        return new t().fromBinary(r, e);
      }
      static fromJson(r, e) {
        return new t().fromJson(r, e);
      }
      static fromJsonString(r, e) {
        return new t().fromJsonString(r, e);
      }
      static equals(r, e) {
        return W7t.util.equals(t, r, e);
      }
    };
    krr.runtime = W7t, krr.typeName = "google.protobuf.Any", krr.fields = W7t.util.newFieldList(() => [{
      no: 1,
      name: "type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 12
    }]);
    let Prr = krr;