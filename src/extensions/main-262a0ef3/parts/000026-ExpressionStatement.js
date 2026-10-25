xa.runtime = Pa, xa.typeName = "google.protobuf.DescriptorProto", xa.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "field",
    kind: "message",
    T: $a,
    repeated: !0
  }, {
    no: 6,
    name: "extension",
    kind: "message",
    T: $a,
    repeated: !0
  }, {
    no: 3,
    name: "nested_type",
    kind: "message",
    T: xa,
    repeated: !0
  }, {
    no: 4,
    name: "enum_type",
    kind: "message",
    T: as,
    repeated: !0
  }, {
    no: 5,
    name: "extension_range",
    kind: "message",
    T: qa,
    repeated: !0
  }, {
    no: 8,
    name: "oneof_decl",
    kind: "message",
    T: es,
    repeated: !0
  }, {
    no: 7,
    name: "options",
    kind: "message",
    T: _s,
    opt: !0
  }, {
    no: 9,
    name: "reserved_range",
    kind: "message",
    T: Va,
    repeated: !0
  }, {
    no: 10,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let Ba = xa;
  const Ga = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Ga.runtime = Pa, Ga.typeName = "google.protobuf.DescriptorProto.ExtensionRange", Ga.fields = Pa.util.newFieldList(() => [{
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
    T: Ka,
    opt: !0
  }]);
  let qa = Ga;
  const Ya = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Ya.runtime = Pa, Ya.typeName = "google.protobuf.DescriptorProto.ReservedRange", Ya.fields = Pa.util.newFieldList(() => [{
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
  let Va = Ya;
  const Ja = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], this.declaration = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Ja.runtime = Pa, Ja.typeName = "google.protobuf.ExtensionRangeOptions", Ja.fields = Pa.util.newFieldList(() => [{
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }, {
    no: 2,
    name: "declaration",
    kind: "message",
    T: Wa,
    repeated: !0
  }, {
    no: 50,
    name: "features",
    kind: "message",
    T: Ys,
    opt: !0
  }, {
    no: 3,
    name: "verification",
    kind: "enum",
    T: Pa.getEnumType(ja),
    opt: !0,
    default: 1
  }]);
  let Ka = Ja;
  var ja = (e => (e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED", e))(ja || {});
  Pa.util.setEnumType(ja, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
    no: 0,
    name: "DECLARATION"
  }, {
    no: 1,
    name: "UNVERIFIED"
  }]);
  const Ha = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Ha.runtime = Pa, Ha.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", Ha.fields = Pa.util.newFieldList(() => [{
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
  let Wa = Ha;
  const Xa = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Xa.runtime = Pa, Xa.typeName = "google.protobuf.FieldDescriptorProto", Xa.fields = Pa.util.newFieldList(() => [{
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
    T: Pa.getEnumType(Qa),
    opt: !0
  }, {
    no: 5,
    name: "type",
    kind: "enum",
    T: Pa.getEnumType(za),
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
    T: gs,
    opt: !0
  }, {
    no: 17,
    name: "proto3_optional",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
  let $a = Xa;
  var za = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(za || {});
  Pa.util.setEnumType(za, "google.protobuf.FieldDescriptorProto.Type", [{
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
  var Qa = (e => (e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED", e))(Qa || {});
  Pa.util.setEnumType(Qa, "google.protobuf.FieldDescriptorProto.Label", [{
    no: 1,
    name: "LABEL_OPTIONAL"
  }, {
    no: 3,
    name: "LABEL_REPEATED"
  }, {
    no: 2,
    name: "LABEL_REQUIRED"
  }]);
  const Za = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Za.runtime = Pa, Za.typeName = "google.protobuf.OneofDescriptorProto", Za.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "options",
    kind: "message",
    T: Cs,
    opt: !0
  }]);
  let es = Za;
  const ns = class e extends ln {
    constructor(e) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  ns.runtime = Pa, ns.typeName = "google.protobuf.EnumDescriptorProto", ns.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: rs,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: Ms,
    opt: !0
  }, {
    no: 4,
    name: "reserved_range",
    kind: "message",
    T: os,
    repeated: !0
  }, {
    no: 5,
    name: "reserved_name",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let as = ns;
  const ss = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  ss.runtime = Pa, ss.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", ss.fields = Pa.util.newFieldList(() => [{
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
  let os = ss;
  const ts = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  ts.runtime = Pa, ts.typeName = "google.protobuf.EnumValueDescriptorProto", ts.fields = Pa.util.newFieldList(() => [{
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
    T: Ds,
    opt: !0
  }]);
  let rs = ts;
  const is = class e extends ln {
    constructor(e) {
      super(), this.method = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  is.runtime = Pa, is.typeName = "google.protobuf.ServiceDescriptorProto", is.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: ds,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: As,
    opt: !0
  }]);
  let ms = is;
  const ls = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  ls.runtime = Pa, ls.typeName = "google.protobuf.MethodDescriptorProto", ls.fields = Pa.util.newFieldList(() => [{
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
    T: Fs,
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
  let ds = ls;
  const cs = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  cs.runtime = Pa, cs.typeName = "google.protobuf.FileOptions", cs.fields = Pa.util.newFieldList(() => [{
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
    T: Pa.getEnumType(ps),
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
    T: Ys,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }]);
  let Ts = cs;
  var ps = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(ps || {});
  Pa.util.setEnumType(ps, "google.protobuf.FileOptions.OptimizeMode", [{
    no: 1,
    name: "SPEED"
  }, {
    no: 2,
    name: "CODE_SIZE"
  }, {
    no: 3,
    name: "LITE_RUNTIME"
  }]);
  const us = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  us.runtime = Pa, us.typeName = "google.protobuf.MessageOptions", us.fields = Pa.util.newFieldList(() => [{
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
    T: Ys,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }]);
  let _s = us;
  const ks = class e extends ln {
    constructor(e) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  ks.runtime = Pa, ks.typeName = "google.protobuf.FieldOptions", ks.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "ctype",
    kind: "enum",
    T: Pa.getEnumType(fs),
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
    T: Pa.getEnumType(Es),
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
    T: Pa.getEnumType(vs),
    opt: !0
  }, {
    no: 19,
    name: "targets",
    kind: "enum",
    T: Pa.getEnumType(hs),
    repeated: !0
  }, {
    no: 20,
    name: "edition_defaults",
    kind: "message",
    T: Ns,
    repeated: !0
  }, {
    no: 21,
    name: "features",
    kind: "message",
    T: Ys,
    opt: !0
  }, {
    no: 22,
    name: "feature_support",
    kind: "message",
    T: Is,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }]);
  let gs = ks;
  var fs = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(fs || {});
  Pa.util.setEnumType(fs, "google.protobuf.FieldOptions.CType", [{
    no: 0,
    name: "STRING"
  }, {
    no: 1,
    name: "CORD"
  }, {
    no: 2,
    name: "STRING_PIECE"
  }]);
  var Es = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(Es || {});
  Pa.util.setEnumType(Es, "google.protobuf.FieldOptions.JSType", [{
    no: 0,
    name: "JS_NORMAL"
  }, {
    no: 1,
    name: "JS_STRING"
  }, {
    no: 2,
    name: "JS_NUMBER"
  }]);
  var vs = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(vs || {});
  Pa.util.setEnumType(vs, "google.protobuf.FieldOptions.OptionRetention", [{
    no: 0,
    name: "RETENTION_UNKNOWN"
  }, {
    no: 1,
    name: "RETENTION_RUNTIME"
  }, {
    no: 2,
    name: "RETENTION_SOURCE"
  }]);
  var hs = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(hs || {});
  Pa.util.setEnumType(hs, "google.protobuf.FieldOptions.OptionTargetType", [{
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
  const ys = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  ys.runtime = Pa, ys.typeName = "google.protobuf.FieldOptions.EditionDefault", ys.fields = Pa.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: Pa.getEnumType(wa),
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9,
    opt: !0
  }]);
  let Ns = ys;
  const Ss = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Ss.runtime = Pa, Ss.typeName = "google.protobuf.FieldOptions.FeatureSupport", Ss.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "edition_introduced",
    kind: "enum",
    T: Pa.getEnumType(wa),
    opt: !0
  }, {
    no: 2,
    name: "edition_deprecated",
    kind: "enum",
    T: Pa.getEnumType(wa),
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
    T: Pa.getEnumType(wa),
    opt: !0
  }]);
  let Is = Ss;
  const Rs = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Rs.runtime = Pa, Rs.typeName = "google.protobuf.OneofOptions", Rs.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "features",
    kind: "message",
    T: Ys,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }]);
  let Cs = Rs;
  const Os = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Os.runtime = Pa, Os.typeName = "google.protobuf.EnumOptions", Os.fields = Pa.util.newFieldList(() => [{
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
    T: Ys,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }]);
  let Ms = Os;
  const bs = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  bs.runtime = Pa, bs.typeName = "google.protobuf.EnumValueOptions", bs.fields = Pa.util.newFieldList(() => [{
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
    T: Ys,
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
    T: Is,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }]);
  let Ds = bs;
  const Ps = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Ps.runtime = Pa, Ps.typeName = "google.protobuf.ServiceOptions", Ps.fields = Pa.util.newFieldList(() => [{
    no: 34,
    name: "features",
    kind: "message",
    T: Ys,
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
    T: xs,
    repeated: !0
  }]);
  let As = Ps;
  const ws = class e extends ln {
    constructor(e) {
      super(), this.uninterpretedOption = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  ws.runtime = Pa, ws.typeName = "google.protobuf.MethodOptions", ws.fields = Pa.util.newFieldList(() => [{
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
    T: Pa.getEnumType(Ls),
    opt: !0,
    default: 0
  }, {
    no: 35,
    name: "features",
    kind: "message",
    T: Ys,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: xs,
    repeated: !0
  }]);
  let Fs = ws;
  var Ls = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(Ls || {});
  Pa.util.setEnumType(Ls, "google.protobuf.MethodOptions.IdempotencyLevel", [{
    no: 0,
    name: "IDEMPOTENCY_UNKNOWN"
  }, {
    no: 1,
    name: "NO_SIDE_EFFECTS"
  }, {
    no: 2,
    name: "IDEMPOTENT"
  }]);
  const Us = class e extends ln {
    constructor(e) {
      super(), this.name = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Us.runtime = Pa, Us.typeName = "google.protobuf.UninterpretedOption", Us.fields = Pa.util.newFieldList(() => [{
    no: 2,
    name: "name",
    kind: "message",
    T: Gs,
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
  let xs = Us;
  const Bs = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Bs.runtime = Pa, Bs.typeName = "google.protobuf.UninterpretedOption.NamePart", Bs.fields = Pa.util.newFieldList(() => [{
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
  let Gs = Bs;
  const qs = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  qs.runtime = Pa, qs.typeName = "google.protobuf.FeatureSet", qs.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "field_presence",
    kind: "enum",
    T: Pa.getEnumType(Vs),
    opt: !0
  }, {
    no: 2,
    name: "enum_type",
    kind: "enum",
    T: Pa.getEnumType(Js),
    opt: !0
  }, {
    no: 3,
    name: "repeated_field_encoding",
    kind: "enum",
    T: Pa.getEnumType(Ks),
    opt: !0
  }, {
    no: 4,
    name: "utf8_validation",
    kind: "enum",
    T: Pa.getEnumType(js),
    opt: !0
  }, {
    no: 5,
    name: "message_encoding",
    kind: "enum",
    T: Pa.getEnumType(Hs),
    opt: !0
  }, {
    no: 6,
    name: "json_format",
    kind: "enum",
    T: Pa.getEnumType(Ws),
    opt: !0
  }]);
  let Ys = qs;
  var Vs = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(Vs || {});
  Pa.util.setEnumType(Vs, "google.protobuf.FeatureSet.FieldPresence", [{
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
  var Js = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(Js || {});
  Pa.util.setEnumType(Js, "google.protobuf.FeatureSet.EnumType", [{
    no: 0,
    name: "ENUM_TYPE_UNKNOWN"
  }, {
    no: 1,
    name: "OPEN"
  }, {
    no: 2,
    name: "CLOSED"
  }]);
  var Ks = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(Ks || {});
  Pa.util.setEnumType(Ks, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
    no: 0,
    name: "REPEATED_FIELD_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "PACKED"
  }, {
    no: 2,
    name: "EXPANDED"
  }]);
  var js = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(js || {});
  Pa.util.setEnumType(js, "google.protobuf.FeatureSet.Utf8Validation", [{
    no: 0,
    name: "UTF8_VALIDATION_UNKNOWN"
  }, {
    no: 2,
    name: "VERIFY"
  }, {
    no: 3,
    name: "NONE"
  }]);
  var Hs = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(Hs || {});
  Pa.util.setEnumType(Hs, "google.protobuf.FeatureSet.MessageEncoding", [{
    no: 0,
    name: "MESSAGE_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "LENGTH_PREFIXED"
  }, {
    no: 2,
    name: "DELIMITED"
  }]);
  var Ws = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(Ws || {});
  Pa.util.setEnumType(Ws, "google.protobuf.FeatureSet.JsonFormat", [{
    no: 0,
    name: "JSON_FORMAT_UNKNOWN"
  }, {
    no: 1,
    name: "ALLOW"
  }, {
    no: 2,
    name: "LEGACY_BEST_EFFORT"
  }]);
  const Xs = class e extends ln {
    constructor(e) {
      super(), this.defaults = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Xs.runtime = Pa, Xs.typeName = "google.protobuf.FeatureSetDefaults", Xs.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "defaults",
    kind: "message",
    T: zs,
    repeated: !0
  }, {
    no: 4,
    name: "minimum_edition",
    kind: "enum",
    T: Pa.getEnumType(wa),
    opt: !0
  }, {
    no: 5,
    name: "maximum_edition",
    kind: "enum",
    T: Pa.getEnumType(wa),
    opt: !0
  }]);
  const $s = class e extends ln {
    constructor(e) {
      super(), Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  $s.runtime = Pa, $s.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", $s.fields = Pa.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: Pa.getEnumType(wa),
    opt: !0
  }, {
    no: 4,
    name: "overridable_features",
    kind: "message",
    T: Ys,
    opt: !0
  }, {
    no: 5,
    name: "fixed_features",
    kind: "message",
    T: Ys,
    opt: !0
  }]);
  let zs = $s;
  const Qs = class e extends ln {
    constructor(e) {
      super(), this.location = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };
  Qs.runtime = Pa, Qs.typeName = "google.protobuf.SourceCodeInfo", Qs.fields = Pa.util.newFieldList(() => [{
    no: 1,
    name: "location",
    kind: "message",
    T: no,
    repeated: !0
  }]);
  let Zs = Qs;
  const eo = class e extends ln {
    constructor(e) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], Pa.util.initPartial(e, this);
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
      return Pa.util.equals(e, n, a);
    }
  };