ka.runtime = Qe, ka.typeName = "google.protobuf.FieldDescriptorProto", ka.fields = Qe.util.newFieldList(() => [{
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
    T: Qe.getEnumType(Ea),
    opt: !0
  }, {
    no: 5,
    name: "type",
    kind: "enum",
    T: Qe.getEnumType(ga),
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
    T: wa,
    opt: !0
  }, {
    no: 17,
    name: "proto3_optional",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
  let ua = ka;
  var ga = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(ga || {});
  Qe.util.setEnumType(ga, "google.protobuf.FieldDescriptorProto.Type", [{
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
  var Ea = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(Ea || {});
  Qe.util.setEnumType(Ea, "google.protobuf.FieldDescriptorProto.Label", [{
    no: 1,
    name: "LABEL_OPTIONAL"
  }, {
    no: 3,
    name: "LABEL_REPEATED"
  }, {
    no: 2,
    name: "LABEL_REQUIRED"
  }]);
  const va = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  va.runtime = Qe, va.typeName = "google.protobuf.OneofDescriptorProto", va.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "options",
    kind: "message",
    T: Ha,
    opt: !0
  }]);
  let ya = va;
  const Sa = class e extends M {
    constructor(e) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Sa.runtime = Qe, Sa.typeName = "google.protobuf.EnumDescriptorProto", Sa.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: Oa,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: za,
    opt: !0
  }, {
    no: 4,
    name: "reserved_range",
    kind: "message",
    T: Na,
    repeated: !0
  }, {
    no: 5,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let Ra = Sa;
  const Ia = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Ia.runtime = Qe, Ia.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", Ia.fields = Qe.util.newFieldList(() => [{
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
  let Na = Ia;
  const fa = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  fa.runtime = Qe, fa.typeName = "google.protobuf.EnumValueDescriptorProto", fa.fields = Qe.util.newFieldList(() => [{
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
    T: $a,
    opt: !0
  }]);
  let Oa = fa;
  const ha = class e extends M {
    constructor(e) {
      super(), this.method = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  ha.runtime = Qe, ha.typeName = "google.protobuf.ServiceDescriptorProto", ha.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: Ca,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: Za,
    opt: !0
  }]);
  let Aa = ha;
  const Ma = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Ma.runtime = Qe, Ma.typeName = "google.protobuf.MethodDescriptorProto", Ma.fields = Qe.util.newFieldList(() => [{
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
    T: an,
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
  let Ca = Ma;
  const ba = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  ba.runtime = Qe, ba.typeName = "google.protobuf.FileOptions", ba.fields = Qe.util.newFieldList(() => [{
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
    T: Qe.getEnumType(Pa),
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
    T: ln,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }]);
  let Ua = ba;
  var Pa = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(Pa || {});
  Qe.util.setEnumType(Pa, "google.protobuf.FileOptions.OptimizeMode", [{
    no: 1,
    name: "SPEED"
  }, {
    no: 2,
    name: "CODE_SIZE"
  }, {
    no: 3,
    name: "LITE_RUNTIME"
  }]);
  const Da = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Da.runtime = Qe, Da.typeName = "google.protobuf.MessageOptions", Da.fields = Qe.util.newFieldList(() => [{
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
    T: ln,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }]);
  let La = Da;
  const Ga = class e extends M {
    constructor(e) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Ga.runtime = Qe, Ga.typeName = "google.protobuf.FieldOptions", Ga.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "ctype",
    kind: "enum",
    T: Qe.getEnumType(Fa),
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
    T: Qe.getEnumType(Ba),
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
    T: Qe.getEnumType(qa),
    opt: !0
  }, {
    no: 19,
    name: "targets",
    kind: "enum",
    T: Qe.getEnumType(xa),
    repeated: !0
  }, {
    no: 20,
    name: "edition_defaults",
    kind: "message",
    T: Ka,
    repeated: !0
  }, {
    no: 21,
    name: "features",
    kind: "message",
    T: ln,
    opt: !0
  }, {
    no: 22,
    name: "feature_support",
    kind: "message",
    T: ja,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }]);
  let wa = Ga;
  var Fa = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(Fa || {});
  Qe.util.setEnumType(Fa, "google.protobuf.FieldOptions.CType", [{
    no: 0,
    name: "STRING"
  }, {
    no: 1,
    name: "CORD"
  }, {
    no: 2,
    name: "STRING_PIECE"
  }]);
  var Ba = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(Ba || {});
  Qe.util.setEnumType(Ba, "google.protobuf.FieldOptions.JSType", [{
    no: 0,
    name: "JS_NORMAL"
  }, {
    no: 1,
    name: "JS_STRING"
  }, {
    no: 2,
    name: "JS_NUMBER"
  }]);
  var qa = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(qa || {});
  Qe.util.setEnumType(qa, "google.protobuf.FieldOptions.OptionRetention", [{
    no: 0,
    name: "RETENTION_UNKNOWN"
  }, {
    no: 1,
    name: "RETENTION_RUNTIME"
  }, {
    no: 2,
    name: "RETENTION_SOURCE"
  }]);
  var xa = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(xa || {});
  Qe.util.setEnumType(xa, "google.protobuf.FieldOptions.OptionTargetType", [{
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
  const Va = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Va.runtime = Qe, Va.typeName = "google.protobuf.FieldOptions.EditionDefault", Va.fields = Qe.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: Qe.getEnumType(ea),
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9,
    opt: !0
  }]);
  let Ka = Va;
  const Ya = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Ya.runtime = Qe, Ya.typeName = "google.protobuf.FieldOptions.FeatureSupport", Ya.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "edition_introduced",
    kind: "enum",
    T: Qe.getEnumType(ea),
    opt: !0
  }, {
    no: 2,
    name: "edition_deprecated",
    kind: "enum",
    T: Qe.getEnumType(ea),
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
    T: Qe.getEnumType(ea),
    opt: !0
  }]);
  let ja = Ya;
  const Wa = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Wa.runtime = Qe, Wa.typeName = "google.protobuf.OneofOptions", Wa.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "features",
    kind: "message",
    T: ln,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }]);
  let Ha = Wa;
  const Ja = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Ja.runtime = Qe, Ja.typeName = "google.protobuf.EnumOptions", Ja.fields = Qe.util.newFieldList(() => [{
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
    T: ln,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }]);
  let za = Ja;
  const Xa = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Xa.runtime = Qe, Xa.typeName = "google.protobuf.EnumValueOptions", Xa.fields = Qe.util.newFieldList(() => [{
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
    T: ln,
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
    T: ja,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }]);
  let $a = Xa;
  const Qa = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Qa.runtime = Qe, Qa.typeName = "google.protobuf.ServiceOptions", Qa.fields = Qe.util.newFieldList(() => [{
    no: 34,
    name: "features",
    kind: "message",
    T: ln,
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
    T: on,
    repeated: !0
  }]);
  let Za = Qa;
  const en = class e extends M {
    constructor(e) {
      super(), this.uninterpretedOption = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  en.runtime = Qe, en.typeName = "google.protobuf.MethodOptions", en.fields = Qe.util.newFieldList(() => [{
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
    T: Qe.getEnumType(nn),
    opt: !0,
    default: 0
  }, {
    no: 35,
    name: "features",
    kind: "message",
    T: ln,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: on,
    repeated: !0
  }]);
  let an = en;
  var nn = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(nn || {});
  Qe.util.setEnumType(nn, "google.protobuf.MethodOptions.IdempotencyLevel", [{
    no: 0,
    name: "IDEMPOTENCY_UNKNOWN"
  }, {
    no: 1,
    name: "NO_SIDE_EFFECTS"
  }, {
    no: 2,
    name: "IDEMPOTENT"
  }]);
  const sn = class e extends M {
    constructor(e) {
      super(), this.name = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  sn.runtime = Qe, sn.typeName = "google.protobuf.UninterpretedOption", sn.fields = Qe.util.newFieldList(() => [{
    no: 2,
    name: "name",
    kind: "message",
    T: tn,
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
  let on = sn;
  const rn = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  rn.runtime = Qe, rn.typeName = "google.protobuf.UninterpretedOption.NamePart", rn.fields = Qe.util.newFieldList(() => [{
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
  let tn = rn;
  const mn = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  mn.runtime = Qe, mn.typeName = "google.protobuf.FeatureSet", mn.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "field_presence",
    kind: "enum",
    T: Qe.getEnumType(dn),
    opt: !0
  }, {
    no: 2,
    name: "enum_type",
    kind: "enum",
    T: Qe.getEnumType(cn),
    opt: !0
  }, {
    no: 3,
    name: "repeated_field_encoding",
    kind: "enum",
    T: Qe.getEnumType(Tn),
    opt: !0
  }, {
    no: 4,
    name: "utf8_validation",
    kind: "enum",
    T: Qe.getEnumType(pn),
    opt: !0
  }, {
    no: 5,
    name: "message_encoding",
    kind: "enum",
    T: Qe.getEnumType(_n),
    opt: !0
  }, {
    no: 6,
    name: "json_format",
    kind: "enum",
    T: Qe.getEnumType(kn),
    opt: !0
  }]);
  let ln = mn;
  var dn = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(dn || {});
  Qe.util.setEnumType(dn, "google.protobuf.FeatureSet.FieldPresence", [{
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
  var cn = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(cn || {});
  Qe.util.setEnumType(cn, "google.protobuf.FeatureSet.EnumType", [{
    no: 0,
    name: "ENUM_TYPE_UNKNOWN"
  }, {
    no: 1,
    name: "OPEN"
  }, {
    no: 2,
    name: "CLOSED"
  }]);
  var Tn = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(Tn || {});
  Qe.util.setEnumType(Tn, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
    no: 0,
    name: "REPEATED_FIELD_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "PACKED"
  }, {
    no: 2,
    name: "EXPANDED"
  }]);
  var pn = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(pn || {});
  Qe.util.setEnumType(pn, "google.protobuf.FeatureSet.Utf8Validation", [{
    no: 0,
    name: "UTF8_VALIDATION_UNKNOWN"
  }, {
    no: 2,
    name: "VERIFY"
  }, {
    no: 3,
    name: "NONE"
  }]);
  var _n = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(_n || {});
  Qe.util.setEnumType(_n, "google.protobuf.FeatureSet.MessageEncoding", [{
    no: 0,
    name: "MESSAGE_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "LENGTH_PREFIXED"
  }, {
    no: 2,
    name: "DELIMITED"
  }]);
  var kn = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(kn || {});
  Qe.util.setEnumType(kn, "google.protobuf.FeatureSet.JsonFormat", [{
    no: 0,
    name: "JSON_FORMAT_UNKNOWN"
  }, {
    no: 1,
    name: "ALLOW"
  }, {
    no: 2,
    name: "LEGACY_BEST_EFFORT"
  }]);
  const un = class e extends M {
    constructor(e) {
      super(), this.defaults = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  un.runtime = Qe, un.typeName = "google.protobuf.FeatureSetDefaults", un.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "defaults",
    kind: "message",
    T: En,
    repeated: !0
  }, {
    no: 4,
    name: "minimum_edition",
    kind: "enum",
    T: Qe.getEnumType(ea),
    opt: !0
  }, {
    no: 5,
    name: "maximum_edition",
    kind: "enum",
    T: Qe.getEnumType(ea),
    opt: !0
  }]);
  const gn = class e extends M {
    constructor(e) {
      super(), Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  gn.runtime = Qe, gn.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", gn.fields = Qe.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: Qe.getEnumType(ea),
    opt: !0
  }, {
    no: 4,
    name: "overridable_features",
    kind: "message",
    T: ln,
    opt: !0
  }, {
    no: 5,
    name: "fixed_features",
    kind: "message",
    T: ln,
    opt: !0
  }]);
  let En = gn;
  const vn = class e extends M {
    constructor(e) {
      super(), this.location = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  vn.runtime = Qe, vn.typeName = "google.protobuf.SourceCodeInfo", vn.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "location",
    kind: "message",
    T: Rn,
    repeated: !0
  }]);
  let yn = vn;
  const Sn = class e extends M {
    constructor(e) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  Sn.runtime = Qe, Sn.typeName = "google.protobuf.SourceCodeInfo.Location", Sn.fields = Qe.util.newFieldList(() => [{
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
  let Rn = Sn;
  const In = class e extends M {
    constructor(e) {
      super(), this.annotation = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  In.runtime = Qe, In.typeName = "google.protobuf.GeneratedCodeInfo", In.fields = Qe.util.newFieldList(() => [{
    no: 1,
    name: "annotation",
    kind: "message",
    T: On,
    repeated: !0
  }]);
  let Nn = In;
  const fn = class e extends M {
    constructor(e) {
      super(), this.path = [], Qe.util.initPartial(e, this);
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
      return Qe.util.equals(e, a, n);
    }
  };
  fn.runtime = Qe, fn.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", fn.fields = Qe.util.newFieldList(() => [{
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
    T: Qe.getEnumType(hn),
    opt: !0
  }]);
  let On = fn;
  var hn = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(hn || {});
  Qe.util.setEnumType(hn, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
    no: 0,
    name: "NONE"
  }, {
    no: 1,
    name: "SET"
  }, {
    no: 2,
    name: "ALIAS"
  }]);
  ga.DOUBLE, x.DOUBLE, ga.FLOAT, x.FLOAT, ga.INT64, x.INT64, ga.UINT64, x.UINT64, ga.INT32, x.INT32, ga.FIXED64, x.FIXED64, ga.FIXED32, x.FIXED32, ga.BOOL, x.BOOL, ga.STRING, x.STRING, ga.GROUP, ga.MESSAGE, ga.BYTES, x.BYTES, ga.UINT32, x.UINT32, ga.ENUM, ga.SFIXED32, x.SFIXED32, ga.SFIXED64, x.SFIXED64, ga.SINT32, x.SINT32, ga.SINT64, x.SINT64;
  const An = class e extends M {
    constructor(e) {
      super(), this.seconds = q.zero, this.nanos = 0, $e.util.initPartial(e, this);
    }
    fromJson(e, a) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${$e.json.debug(e)}`);
      const n = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!n) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const s = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
      if (Number.isNaN(s)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (s < Date.parse("0001-01-01T00:00:00Z") || s > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = q.parse(s / 1e3), this.nanos = 0, n[7] && (this.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9), this;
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
        seconds: q.parse(Math.floor(n / 1e3)),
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
      return $e.util.equals(e, a, n);
    }
  };