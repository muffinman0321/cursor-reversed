let Ca = La;
  const Ua = class e extends qn {
    constructor(e) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Ua.runtime = fa, Ua.typeName = "google.protobuf.EnumDescriptorProto", Ua.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: ja,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: ur,
    opt: !0
  }, {
    no: 4,
    name: "reserved_range",
    kind: "message",
    T: Ba,
    repeated: !0
  }, {
    no: 5,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let Ja = Ua;
  const xa = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  xa.runtime = fa, xa.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", xa.fields = fa.util.newFieldList(() => [{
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
  let Ba = xa;
  const Va = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Va.runtime = fa, Va.typeName = "google.protobuf.EnumValueDescriptorProto", Va.fields = fa.util.newFieldList(() => [{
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
    T: pr,
    opt: !0
  }]);
  let ja = Va;
  const Ga = class e extends qn {
    constructor(e) {
      super(), this.method = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Ga.runtime = fa, Ga.typeName = "google.protobuf.ServiceDescriptorProto", Ga.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: $a,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: Tr,
    opt: !0
  }]);
  let Ya = Ga;
  const qa = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  qa.runtime = fa, qa.typeName = "google.protobuf.MethodDescriptorProto", qa.fields = fa.util.newFieldList(() => [{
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
    T: _r,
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
  let $a = qa;
  const Wa = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Wa.runtime = fa, Wa.typeName = "google.protobuf.FileOptions", Wa.fields = fa.util.newFieldList(() => [{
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
    T: fa.getEnumType(Ka),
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
    T: vr,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }]);
  let Xa = Wa;
  var Ka = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(Ka || {});
  fa.util.setEnumType(Ka, "google.protobuf.FileOptions.OptimizeMode", [{
    no: 1,
    name: "SPEED"
  }, {
    no: 2,
    name: "CODE_SIZE"
  }, {
    no: 3,
    name: "LITE_RUNTIME"
  }]);
  const Ha = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Ha.runtime = fa, Ha.typeName = "google.protobuf.MessageOptions", Ha.fields = fa.util.newFieldList(() => [{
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
    T: vr,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }]);
  let za = Ha;
  const Qa = class e extends qn {
    constructor(e) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Qa.runtime = fa, Qa.typeName = "google.protobuf.FieldOptions", Qa.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "ctype",
    kind: "enum",
    T: fa.getEnumType(er),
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
    T: fa.getEnumType(nr),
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
    T: fa.getEnumType(tr),
    opt: !0
  }, {
    no: 19,
    name: "targets",
    kind: "enum",
    T: fa.getEnumType(ar),
    repeated: !0
  }, {
    no: 20,
    name: "edition_defaults",
    kind: "message",
    T: or,
    repeated: !0
  }, {
    no: 21,
    name: "features",
    kind: "message",
    T: vr,
    opt: !0
  }, {
    no: 22,
    name: "feature_support",
    kind: "message",
    T: ir,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }]);
  let Za = Qa;
  var er = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(er || {});
  fa.util.setEnumType(er, "google.protobuf.FieldOptions.CType", [{
    no: 0,
    name: "STRING"
  }, {
    no: 1,
    name: "CORD"
  }, {
    no: 2,
    name: "STRING_PIECE"
  }]);
  var nr = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(nr || {});
  fa.util.setEnumType(nr, "google.protobuf.FieldOptions.JSType", [{
    no: 0,
    name: "JS_NORMAL"
  }, {
    no: 1,
    name: "JS_STRING"
  }, {
    no: 2,
    name: "JS_NUMBER"
  }]);
  var tr = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(tr || {});
  fa.util.setEnumType(tr, "google.protobuf.FieldOptions.OptionRetention", [{
    no: 0,
    name: "RETENTION_UNKNOWN"
  }, {
    no: 1,
    name: "RETENTION_RUNTIME"
  }, {
    no: 2,
    name: "RETENTION_SOURCE"
  }]);
  var ar = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(ar || {});
  fa.util.setEnumType(ar, "google.protobuf.FieldOptions.OptionTargetType", [{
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
  const rr = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  rr.runtime = fa, rr.typeName = "google.protobuf.FieldOptions.EditionDefault", rr.fields = fa.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: fa.getEnumType(ga),
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9,
    opt: !0
  }]);
  let or = rr;
  const sr = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  sr.runtime = fa, sr.typeName = "google.protobuf.FieldOptions.FeatureSupport", sr.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "edition_introduced",
    kind: "enum",
    T: fa.getEnumType(ga),
    opt: !0
  }, {
    no: 2,
    name: "edition_deprecated",
    kind: "enum",
    T: fa.getEnumType(ga),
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
    T: fa.getEnumType(ga),
    opt: !0
  }]);
  let ir = sr;
  const lr = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  lr.runtime = fa, lr.typeName = "google.protobuf.OneofOptions", lr.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "features",
    kind: "message",
    T: vr,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }]);
  let cr = lr;
  const mr = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  mr.runtime = fa, mr.typeName = "google.protobuf.EnumOptions", mr.fields = fa.util.newFieldList(() => [{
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
    T: vr,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }]);
  let ur = mr;
  const dr = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  dr.runtime = fa, dr.typeName = "google.protobuf.EnumValueOptions", dr.fields = fa.util.newFieldList(() => [{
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
    T: vr,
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
    T: ir,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }]);
  let pr = dr;
  const fr = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  fr.runtime = fa, fr.typeName = "google.protobuf.ServiceOptions", fr.fields = fa.util.newFieldList(() => [{
    no: 34,
    name: "features",
    kind: "message",
    T: vr,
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
    T: Er,
    repeated: !0
  }]);
  let Tr = fr;
  const gr = class e extends qn {
    constructor(e) {
      super(), this.uninterpretedOption = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  gr.runtime = fa, gr.typeName = "google.protobuf.MethodOptions", gr.fields = fa.util.newFieldList(() => [{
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
    T: fa.getEnumType(yr),
    opt: !0,
    default: 0
  }, {
    no: 35,
    name: "features",
    kind: "message",
    T: vr,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: Er,
    repeated: !0
  }]);
  let _r = gr;
  var yr = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(yr || {});
  fa.util.setEnumType(yr, "google.protobuf.MethodOptions.IdempotencyLevel", [{
    no: 0,
    name: "IDEMPOTENCY_UNKNOWN"
  }, {
    no: 1,
    name: "NO_SIDE_EFFECTS"
  }, {
    no: 2,
    name: "IDEMPOTENT"
  }]);
  const hr = class e extends qn {
    constructor(e) {
      super(), this.name = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  hr.runtime = fa, hr.typeName = "google.protobuf.UninterpretedOption", hr.fields = fa.util.newFieldList(() => [{
    no: 2,
    name: "name",
    kind: "message",
    T: Nr,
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
  let Er = hr;
  const kr = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  kr.runtime = fa, kr.typeName = "google.protobuf.UninterpretedOption.NamePart", kr.fields = fa.util.newFieldList(() => [{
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
  let Nr = kr;
  const Sr = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Sr.runtime = fa, Sr.typeName = "google.protobuf.FeatureSet", Sr.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "field_presence",
    kind: "enum",
    T: fa.getEnumType(Ir),
    opt: !0
  }, {
    no: 2,
    name: "enum_type",
    kind: "enum",
    T: fa.getEnumType(wr),
    opt: !0
  }, {
    no: 3,
    name: "repeated_field_encoding",
    kind: "enum",
    T: fa.getEnumType(Or),
    opt: !0
  }, {
    no: 4,
    name: "utf8_validation",
    kind: "enum",
    T: fa.getEnumType(br),
    opt: !0
  }, {
    no: 5,
    name: "message_encoding",
    kind: "enum",
    T: fa.getEnumType(Rr),
    opt: !0
  }, {
    no: 6,
    name: "json_format",
    kind: "enum",
    T: fa.getEnumType(Pr),
    opt: !0
  }]);
  let vr = Sr;
  var Ir = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(Ir || {});
  fa.util.setEnumType(Ir, "google.protobuf.FeatureSet.FieldPresence", [{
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
  var wr = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(wr || {});
  fa.util.setEnumType(wr, "google.protobuf.FeatureSet.EnumType", [{
    no: 0,
    name: "ENUM_TYPE_UNKNOWN"
  }, {
    no: 1,
    name: "OPEN"
  }, {
    no: 2,
    name: "CLOSED"
  }]);
  var Or = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(Or || {});
  fa.util.setEnumType(Or, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
    no: 0,
    name: "REPEATED_FIELD_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "PACKED"
  }, {
    no: 2,
    name: "EXPANDED"
  }]);
  var br = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(br || {});
  fa.util.setEnumType(br, "google.protobuf.FeatureSet.Utf8Validation", [{
    no: 0,
    name: "UTF8_VALIDATION_UNKNOWN"
  }, {
    no: 2,
    name: "VERIFY"
  }, {
    no: 3,
    name: "NONE"
  }]);
  var Rr = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(Rr || {});
  fa.util.setEnumType(Rr, "google.protobuf.FeatureSet.MessageEncoding", [{
    no: 0,
    name: "MESSAGE_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "LENGTH_PREFIXED"
  }, {
    no: 2,
    name: "DELIMITED"
  }]);
  var Pr = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(Pr || {});
  fa.util.setEnumType(Pr, "google.protobuf.FeatureSet.JsonFormat", [{
    no: 0,
    name: "JSON_FORMAT_UNKNOWN"
  }, {
    no: 1,
    name: "ALLOW"
  }, {
    no: 2,
    name: "LEGACY_BEST_EFFORT"
  }]);
  const Dr = class e extends qn {
    constructor(e) {
      super(), this.defaults = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Dr.runtime = fa, Dr.typeName = "google.protobuf.FeatureSetDefaults", Dr.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "defaults",
    kind: "message",
    T: Mr,
    repeated: !0
  }, {
    no: 4,
    name: "minimum_edition",
    kind: "enum",
    T: fa.getEnumType(ga),
    opt: !0
  }, {
    no: 5,
    name: "maximum_edition",
    kind: "enum",
    T: fa.getEnumType(ga),
    opt: !0
  }]);
  const Fr = class e extends qn {
    constructor(e) {
      super(), fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Fr.runtime = fa, Fr.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", Fr.fields = fa.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: fa.getEnumType(ga),
    opt: !0
  }, {
    no: 4,
    name: "overridable_features",
    kind: "message",
    T: vr,
    opt: !0
  }, {
    no: 5,
    name: "fixed_features",
    kind: "message",
    T: vr,
    opt: !0
  }]);
  let Mr = Fr;
  const Ar = class e extends qn {
    constructor(e) {
      super(), this.location = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Ar.runtime = fa, Ar.typeName = "google.protobuf.SourceCodeInfo", Ar.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "location",
    kind: "message",
    T: Ur,
    repeated: !0
  }]);
  let Lr = Ar;
  const Cr = class e extends qn {
    constructor(e) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Cr.runtime = fa, Cr.typeName = "google.protobuf.SourceCodeInfo.Location", Cr.fields = fa.util.newFieldList(() => [{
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
  let Ur = Cr;
  const Jr = class e extends qn {
    constructor(e) {
      super(), this.annotation = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Jr.runtime = fa, Jr.typeName = "google.protobuf.GeneratedCodeInfo", Jr.fields = fa.util.newFieldList(() => [{
    no: 1,
    name: "annotation",
    kind: "message",
    T: Vr,
    repeated: !0
  }]);
  let xr = Jr;
  const Br = class e extends qn {
    constructor(e) {
      super(), this.path = [], fa.util.initPartial(e, this);
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return fa.util.equals(e, n, t);
    }
  };
  Br.runtime = fa, Br.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", Br.fields = fa.util.newFieldList(() => [{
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
    T: fa.getEnumType(jr),
    opt: !0
  }]);
  let Vr = Br;
  var jr = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(jr || {});
  fa.util.setEnumType(jr, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
    no: 0,
    name: "NONE"
  }, {
    no: 1,
    name: "SET"
  }, {
    no: 2,
    name: "ALIAS"
  }]);
  Ma.DOUBLE, at.DOUBLE, Ma.FLOAT, at.FLOAT, Ma.INT64, at.INT64, Ma.UINT64, at.UINT64, Ma.INT32, at.INT32, Ma.FIXED64, at.FIXED64, Ma.FIXED32, at.FIXED32, Ma.BOOL, at.BOOL, Ma.STRING, at.STRING, Ma.GROUP, Ma.MESSAGE, Ma.BYTES, at.BYTES, Ma.UINT32, at.UINT32, Ma.ENUM, Ma.SFIXED32, at.SFIXED32, Ma.SFIXED64, at.SFIXED64, Ma.SINT32, at.SINT32, Ma.SINT64, at.SINT64;
  const Gr = class e extends qn {
    constructor(e) {
      super(), this.seconds = tt.zero, this.nanos = 0, pa.util.initPartial(e, this);
    }
    fromJson(e, n) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${pa.json.debug(e)}`);
      const t = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!t) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const a = Date.parse(t[1] + "-" + t[2] + "-" + t[3] + "T" + t[4] + ":" + t[5] + ":" + t[6] + (t[8] ? t[8] : "Z"));
      if (Number.isNaN(a)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (a < Date.parse("0001-01-01T00:00:00Z") || a > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = tt.parse(a / 1e3), this.nanos = 0, t[7] && (this.nanos = parseInt("1" + t[7] + "0".repeat(9 - t[7].length)) - 1e9), this;
    }
    toJson(e) {
      const n = 1e3 * Number(this.seconds);
      if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
      let t = "Z";
      if (this.nanos > 0) {
        const e = (this.nanos + 1e9).toString().substring(1);
        t = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
      }
      return new Date(n).toISOString().replace(".000Z", t);
    }
    toDate() {
      return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
    }
    static now() {
      return e.fromDate(new Date());
    }
    static fromDate(n) {
      const t = n.getTime();
      return new e({
        seconds: tt.parse(Math.floor(t / 1e3)),
        nanos: t % 1e3 * 1e6
      });
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  Gr.runtime = pa, Gr.typeName = "google.protobuf.Timestamp", Gr.fields = pa.util.newFieldList(() => [{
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
  let Yr = Gr;
  const qr = class e extends qn {
    constructor(e) {
      super(), this.seconds = tt.zero, this.nanos = 0, pa.util.initPartial(e, this);
    }
    fromJson(e, n) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${pa.json.debug(e)}`);
      const t = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
      if (null === t) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${pa.json.debug(e)}`);
      const a = Number(t[1]);
      if (a > 315576e6 || a < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${pa.json.debug(e)}`);
      if (this.seconds = tt.parse(a), "string" == typeof t[2]) {
        const e = t[2] + "0".repeat(9 - t[2].length);
        this.nanos = parseInt(e), (a < 0 || Object.is(a, -0)) && (this.nanos = -this.nanos);
      }
      return this;
    }
    toJson(e) {
      if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
      let n = this.seconds.toString();
      if (0 !== this.nanos) {
        let e = Math.abs(this.nanos).toString();
        e = "0".repeat(9 - e.length) + e, "000000" === e.substring(3) ? e = e.substring(0, 3) : "000" === e.substring(6) && (e = e.substring(0, 6)), n += "." + e, this.nanos < 0 && 0 == Number(this.seconds) && (n = "-" + n);
      }
      return n + "s";
    }
    static fromBinary(n, t) {
      return new e().fromBinary(n, t);
    }
    static fromJson(n, t) {
      return new e().fromJson(n, t);
    }
    static fromJsonString(n, t) {
      return new e().fromJsonString(n, t);
    }
    static equals(n, t) {
      return pa.util.equals(e, n, t);
    }
  };
  qr.runtime = pa, qr.typeName = "google.protobuf.Duration", qr.fields = pa.util.newFieldList(() => [{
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