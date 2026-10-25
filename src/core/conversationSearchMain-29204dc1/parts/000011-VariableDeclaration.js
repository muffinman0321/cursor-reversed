var ih = ds,
  ms = class Mn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Mn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Mn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Mn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Mn, t, n);
    }
  };
ms.runtime = g, ms.typeName = "google.protobuf.MethodDescriptorProto", ms.fields = g.util.newFieldList(() => [{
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
  T: fh,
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
var oh = ms,
  gs = class Ln extends y {
    constructor(t) {
      super(), this.uninterpretedOption = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Ln().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Ln().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Ln().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Ln, t, n);
    }
  };
gs.runtime = g, gs.typeName = "google.protobuf.FileOptions", gs.fields = g.util.newFieldList(() => [{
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
  T: g.getEnumType(Zr),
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
  T: pe,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}]);
var lh = gs,
  Zr = (e => (e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME", e))(Zr || {});
g.util.setEnumType(Zr, "google.protobuf.FileOptions.OptimizeMode", [{
  no: 1,
  name: "SPEED"
}, {
  no: 2,
  name: "CODE_SIZE"
}, {
  no: 3,
  name: "LITE_RUNTIME"
}]);
var hs = class Un extends y {
  constructor(t) {
    super(), this.uninterpretedOption = [], g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new Un().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new Un().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new Un().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(Un, t, n);
  }
};
hs.runtime = g, hs.typeName = "google.protobuf.MessageOptions", hs.fields = g.util.newFieldList(() => [{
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
  T: pe,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}]);
var ch = hs,
  ps = class xn extends y {
    constructor(t) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new xn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new xn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new xn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(xn, t, n);
    }
  };
ps.runtime = g, ps.typeName = "google.protobuf.FieldOptions", ps.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "ctype",
  kind: "enum",
  T: g.getEnumType(ei),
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
  T: g.getEnumType(ti),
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
  T: g.getEnumType(ni),
  opt: !0
}, {
  no: 19,
  name: "targets",
  kind: "enum",
  T: g.getEnumType(ai),
  repeated: !0
}, {
  no: 20,
  name: "edition_defaults",
  kind: "message",
  T: dh,
  repeated: !0
}, {
  no: 21,
  name: "features",
  kind: "message",
  T: pe,
  opt: !0
}, {
  no: 22,
  name: "feature_support",
  kind: "message",
  T: _c,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}]);
var uh = ps,
  ei = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(ei || {});
g.util.setEnumType(ei, "google.protobuf.FieldOptions.CType", [{
  no: 0,
  name: "STRING"
}, {
  no: 1,
  name: "CORD"
}, {
  no: 2,
  name: "STRING_PIECE"
}]);
var ti = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(ti || {});
g.util.setEnumType(ti, "google.protobuf.FieldOptions.JSType", [{
  no: 0,
  name: "JS_NORMAL"
}, {
  no: 1,
  name: "JS_STRING"
}, {
  no: 2,
  name: "JS_NUMBER"
}]);
var ni = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(ni || {});
g.util.setEnumType(ni, "google.protobuf.FieldOptions.OptionRetention", [{
  no: 0,
  name: "RETENTION_UNKNOWN"
}, {
  no: 1,
  name: "RETENTION_RUNTIME"
}, {
  no: 2,
  name: "RETENTION_SOURCE"
}]);
var ai = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(ai || {});
g.util.setEnumType(ai, "google.protobuf.FieldOptions.OptionTargetType", [{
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
var fs = class Pn extends y {
  constructor(t) {
    super(), g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new Pn().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new Pn().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new Pn().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(Pn, t, n);
  }
};
fs.runtime = g, fs.typeName = "google.protobuf.FieldOptions.EditionDefault", fs.fields = g.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: g.getEnumType(ke),
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "scalar",
  T: 9,
  opt: !0
}]);
var dh = fs,
  Ts = class Cn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Cn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Cn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Cn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Cn, t, n);
    }
  };
Ts.runtime = g, Ts.typeName = "google.protobuf.FieldOptions.FeatureSupport", Ts.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "edition_introduced",
  kind: "enum",
  T: g.getEnumType(ke),
  opt: !0
}, {
  no: 2,
  name: "edition_deprecated",
  kind: "enum",
  T: g.getEnumType(ke),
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
  T: g.getEnumType(ke),
  opt: !0
}]);
var _c = Ts,
  _s = class Fn extends y {
    constructor(t) {
      super(), this.uninterpretedOption = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Fn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Fn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Fn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Fn, t, n);
    }
  };
_s.runtime = g, _s.typeName = "google.protobuf.OneofOptions", _s.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "features",
  kind: "message",
  T: pe,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}]);
var mh = _s,
  ks = class Bn extends y {
    constructor(t) {
      super(), this.uninterpretedOption = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Bn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Bn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Bn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Bn, t, n);
    }
  };
ks.runtime = g, ks.typeName = "google.protobuf.EnumOptions", ks.fields = g.util.newFieldList(() => [{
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
  T: pe,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}]);
var gh = ks,
  vs = class Gn extends y {
    constructor(t) {
      super(), this.uninterpretedOption = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Gn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Gn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Gn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Gn, t, n);
    }
  };
vs.runtime = g, vs.typeName = "google.protobuf.EnumValueOptions", vs.fields = g.util.newFieldList(() => [{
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
  T: pe,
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
  T: _c,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}]);
var hh = vs,
  Es = class qn extends y {
    constructor(t) {
      super(), this.uninterpretedOption = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new qn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new qn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new qn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(qn, t, n);
    }
  };
Es.runtime = g, Es.typeName = "google.protobuf.ServiceOptions", Es.fields = g.util.newFieldList(() => [{
  no: 34,
  name: "features",
  kind: "message",
  T: pe,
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
  T: Ne,
  repeated: !0
}]);
var ph = Es,
  ys = class Wn extends y {
    constructor(t) {
      super(), this.uninterpretedOption = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Wn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Wn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Wn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Wn, t, n);
    }
  };
ys.runtime = g, ys.typeName = "google.protobuf.MethodOptions", ys.fields = g.util.newFieldList(() => [{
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
  T: g.getEnumType(si),
  opt: !0,
  default: 0
}, {
  no: 35,
  name: "features",
  kind: "message",
  T: pe,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: Ne,
  repeated: !0
}]);
var fh = ys,
  si = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(si || {});
g.util.setEnumType(si, "google.protobuf.MethodOptions.IdempotencyLevel", [{
  no: 0,
  name: "IDEMPOTENCY_UNKNOWN"
}, {
  no: 1,
  name: "NO_SIDE_EFFECTS"
}, {
  no: 2,
  name: "IDEMPOTENT"
}]);
var Ss = class $n extends y {
  constructor(t) {
    super(), this.name = [], g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new $n().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new $n().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new $n().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals($n, t, n);
  }
};
Ss.runtime = g, Ss.typeName = "google.protobuf.UninterpretedOption", Ss.fields = g.util.newFieldList(() => [{
  no: 2,
  name: "name",
  kind: "message",
  T: Th,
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
var Ne = Ss,
  Rs = class Jn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Jn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Jn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Jn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Jn, t, n);
    }
  };
Rs.runtime = g, Rs.typeName = "google.protobuf.UninterpretedOption.NamePart", Rs.fields = g.util.newFieldList(() => [{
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
var Th = Rs,
  As = class Vn extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Vn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Vn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Vn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Vn, t, n);
    }
  };
As.runtime = g, As.typeName = "google.protobuf.FeatureSet", As.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "field_presence",
  kind: "enum",
  T: g.getEnumType(ri),
  opt: !0
}, {
  no: 2,
  name: "enum_type",
  kind: "enum",
  T: g.getEnumType(ii),
  opt: !0
}, {
  no: 3,
  name: "repeated_field_encoding",
  kind: "enum",
  T: g.getEnumType(oi),
  opt: !0
}, {
  no: 4,
  name: "utf8_validation",
  kind: "enum",
  T: g.getEnumType(li),
  opt: !0
}, {
  no: 5,
  name: "message_encoding",
  kind: "enum",
  T: g.getEnumType(ci),
  opt: !0
}, {
  no: 6,
  name: "json_format",
  kind: "enum",
  T: g.getEnumType(ui),
  opt: !0
}]);
var pe = As,
  ri = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(ri || {});
g.util.setEnumType(ri, "google.protobuf.FeatureSet.FieldPresence", [{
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
var ii = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(ii || {});
g.util.setEnumType(ii, "google.protobuf.FeatureSet.EnumType", [{
  no: 0,
  name: "ENUM_TYPE_UNKNOWN"
}, {
  no: 1,
  name: "OPEN"
}, {
  no: 2,
  name: "CLOSED"
}]);
var oi = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(oi || {});
g.util.setEnumType(oi, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
  no: 0,
  name: "REPEATED_FIELD_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "PACKED"
}, {
  no: 2,
  name: "EXPANDED"
}]);
var li = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(li || {});
g.util.setEnumType(li, "google.protobuf.FeatureSet.Utf8Validation", [{
  no: 0,
  name: "UTF8_VALIDATION_UNKNOWN"
}, {
  no: 2,
  name: "VERIFY"
}, {
  no: 3,
  name: "NONE"
}]);
var ci = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(ci || {});
g.util.setEnumType(ci, "google.protobuf.FeatureSet.MessageEncoding", [{
  no: 0,
  name: "MESSAGE_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "LENGTH_PREFIXED"
}, {
  no: 2,
  name: "DELIMITED"
}]);
var ui = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(ui || {});
g.util.setEnumType(ui, "google.protobuf.FeatureSet.JsonFormat", [{
  no: 0,
  name: "JSON_FORMAT_UNKNOWN"
}, {
  no: 1,
  name: "ALLOW"
}, {
  no: 2,
  name: "LEGACY_BEST_EFFORT"
}]);
var di = class Hn extends y {
  constructor(t) {
    super(), this.defaults = [], g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new Hn().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new Hn().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new Hn().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(Hn, t, n);
  }
};
di.runtime = g, di.typeName = "google.protobuf.FeatureSetDefaults", di.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "defaults",
  kind: "message",
  T: _h,
  repeated: !0
}, {
  no: 4,
  name: "minimum_edition",
  kind: "enum",
  T: g.getEnumType(ke),
  opt: !0
}, {
  no: 5,
  name: "maximum_edition",
  kind: "enum",
  T: g.getEnumType(ke),
  opt: !0
}]);
var ws = class Yn extends y {
  constructor(t) {
    super(), g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new Yn().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new Yn().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new Yn().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(Yn, t, n);
  }
};
ws.runtime = g, ws.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", ws.fields = g.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: g.getEnumType(ke),
  opt: !0
}, {
  no: 4,
  name: "overridable_features",
  kind: "message",
  T: pe,
  opt: !0
}, {
  no: 5,
  name: "fixed_features",
  kind: "message",
  T: pe,
  opt: !0
}]);
var _h = ws,
  bs = class Kn extends y {
    constructor(t) {
      super(), this.location = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Kn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Kn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Kn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Kn, t, n);
    }
  };
bs.runtime = g, bs.typeName = "google.protobuf.SourceCodeInfo", bs.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "location",
  kind: "message",
  T: vh,
  repeated: !0
}]);
var kh = bs,
  Is = class zn extends y {
    constructor(t) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new zn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new zn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new zn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(zn, t, n);
    }
  };
Is.runtime = g, Is.typeName = "google.protobuf.SourceCodeInfo.Location", Is.fields = g.util.newFieldList(() => [{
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
var vh = Is,
  Ns = class Xn extends y {
    constructor(t) {
      super(), this.annotation = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Xn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Xn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Xn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(Xn, t, n);
    }
  };
Ns.runtime = g, Ns.typeName = "google.protobuf.GeneratedCodeInfo", Ns.fields = g.util.newFieldList(() => [{
  no: 1,
  name: "annotation",
  kind: "message",
  T: yh,
  repeated: !0
}]);
var Eh = Ns,
  Ds = class jn extends y {
    constructor(t) {
      super(), this.path = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new jn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new jn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new jn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(jn, t, n);
    }
  };
Ds.runtime = g, Ds.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", Ds.fields = g.util.newFieldList(() => [{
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
  T: g.getEnumType(mi),
  opt: !0
}]);
var yh = Ds,
  mi = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(mi || {});
g.util.setEnumType(mi, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
  no: 0,
  name: "NONE"
}, {
  no: 1,
  name: "SET"
}, {
  no: 2,
  name: "ALIAS"
}]);
var y8 = {
    [Y.DOUBLE]: p.DOUBLE,
    [Y.FLOAT]: p.FLOAT,
    [Y.INT64]: p.INT64,
    [Y.UINT64]: p.UINT64,
    [Y.INT32]: p.INT32,
    [Y.FIXED64]: p.FIXED64,
    [Y.FIXED32]: p.FIXED32,
    [Y.BOOL]: p.BOOL,
    [Y.STRING]: p.STRING,
    [Y.GROUP]: void 0,
    [Y.MESSAGE]: void 0,
    [Y.BYTES]: p.BYTES,
    [Y.UINT32]: p.UINT32,
    [Y.ENUM]: void 0,
    [Y.SFIXED32]: p.SFIXED32,
    [Y.SFIXED64]: p.SFIXED64,
    [Y.SINT32]: p.SINT32,
    [Y.SINT64]: p.SINT64
  },
  gi = class et extends y {
    constructor(t) {
      super(), this.seconds = z.zero, this.nanos = 0, i.util.initPartial(t, this);
    }
    fromJson(t, n) {
      if (typeof t != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${i.json.debug(t)}`);
      const a = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!a) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const s = Date.parse(a[1] + "-" + a[2] + "-" + a[3] + "T" + a[4] + ":" + a[5] + ":" + a[6] + (a[8] ? a[8] : "Z"));
      if (Number.isNaN(s)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (s < Date.parse("0001-01-01T00:00:00Z") || s > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = z.parse(s / 1e3), this.nanos = 0, a[7] && (this.nanos = parseInt("1" + a[7] + "0".repeat(9 - a[7].length)) - 1e9), this;
    }
    toJson(t) {
      const n = Number(this.seconds) * 1e3;
      if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
      let a = "Z";
      if (this.nanos > 0) {
        const s = (this.nanos + 1e9).toString().substring(1);
        s.substring(3) === "000000" ? a = "." + s.substring(0, 3) + "Z" : s.substring(6) === "000" ? a = "." + s.substring(0, 6) + "Z" : a = "." + s + "Z";
      }
      return new Date(n).toISOString().replace(".000Z", a);
    }
    toDate() {
      return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
    }
    static now() {
      return et.fromDate(new Date());
    }
    static fromDate(t) {
      const n = t.getTime();
      return new et({
        seconds: z.parse(Math.floor(n / 1e3)),
        nanos: n % 1e3 * 1e6
      });
    }
    static fromBinary(t, n) {
      return new et().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new et().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new et().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(et, t, n);
    }
  };
gi.runtime = i, gi.typeName = "google.protobuf.Timestamp", gi.fields = i.util.newFieldList(() => [{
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
var hi = class Qn extends y {
  constructor(t) {
    super(), this.seconds = z.zero, this.nanos = 0, i.util.initPartial(t, this);
  }
  fromJson(t, n) {
    if (typeof t != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.json.debug(t)}`);
    const a = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
    if (a === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.json.debug(t)}`);
    const s = Number(a[1]);
    if (s > 315576e6 || s < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${i.json.debug(t)}`);
    if (this.seconds = z.parse(s), typeof a[2] == "string") {
      const r = a[2] + "0".repeat(9 - a[2].length);
      this.nanos = parseInt(r), (s < 0 || Object.is(s, -0)) && (this.nanos = -this.nanos);
    }
    return this;
  }
  toJson(t) {
    if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
    let n = this.seconds.toString();
    if (this.nanos !== 0) {
      let a = Math.abs(this.nanos).toString();
      a = "0".repeat(9 - a.length) + a, a.substring(3) === "000000" ? a = a.substring(0, 3) : a.substring(6) === "000" && (a = a.substring(0, 6)), n += "." + a, this.nanos < 0 && Number(this.seconds) == 0 && (n = "-" + n);
    }
    return n + "s";
  }
  static fromBinary(t, n) {
    return new Qn().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new Qn().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new Qn().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(Qn, t, n);
  }
};
hi.runtime = i, hi.typeName = "google.protobuf.Duration", hi.fields = i.util.newFieldList(() => [{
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
var Os = class kt extends y {
  constructor(t) {
    super(), this.typeUrl = "", this.value = new Uint8Array(0), i.util.initPartial(t, this);
  }
  toJson(t) {
    if (this.typeUrl === "") return {};
    const n = this.typeUrlToName(this.typeUrl),
      a = t?.typeRegistry?.findMessage(n);
    if (!a) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
    let r = a.fromBinary(this.value).toJson(t);
    return (n.startsWith("google.protobuf.") || r === null || Array.isArray(r) || typeof r != "object") && (r = {
      value: r
    }), r["@type"] = this.typeUrl, r;
  }
  fromJson(t, n) {
    if (t === null || Array.isArray(t) || typeof t != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${t === null ? "null" : Array.isArray(t) ? "array" : typeof t}`);
    if (Object.keys(t).length == 0) return this;
    const a = t["@type"];
    if (typeof a != "string" || a == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
    const s = this.typeUrlToName(a),
      r = n?.typeRegistry?.findMessage(s);
    if (!r) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${a} is not in the type registry`);
    let o;
    if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(t, "value")) o = r.fromJson(t.value, n);else {
      const l = Object.assign({}, t);
      delete l["@type"], o = r.fromJson(l, n);
    }
    return this.packFrom(o), this;
  }
  packFrom(t) {
    this.value = t.toBinary(), this.typeUrl = this.typeNameToUrl(t.getType().typeName);
  }
  unpackTo(t) {
    return this.is(t.getType()) ? (t.fromBinary(this.value), !0) : !1;
  }
  unpack(t) {
    if (this.typeUrl === "") return;
    const n = t.findMessage(this.typeUrlToName(this.typeUrl));
    if (n) return n.fromBinary(this.value);
  }
  is(t) {
    if (this.typeUrl === "") return !1;
    const n = this.typeUrlToName(this.typeUrl);
    let a = "";
    return typeof t == "string" ? a = t : a = t.typeName, n === a;
  }
  typeNameToUrl(t) {
    return `type.googleapis.com/${t}`;
  }
  typeUrlToName(t) {
    if (!t.length) throw new Error(`invalid type url: ${t}`);
    const n = t.lastIndexOf("/"),
      a = n >= 0 ? t.substring(n + 1) : t;
    if (!a.length) throw new Error(`invalid type url: ${t}`);
    return a;
  }
  static pack(t) {
    const n = new kt();
    return n.packFrom(t), n;
  }
  static fromBinary(t, n) {
    return new kt().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new kt().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new kt().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(kt, t, n);
  }
};
Os.runtime = i, Os.typeName = "google.protobuf.Any", Os.fields = i.util.newFieldList(() => [{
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
var Sh = Os,
  pi = class Zn extends y {
    constructor(t) {
      super(), i.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Zn().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Zn().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Zn().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(Zn, t, n);
    }
  };
pi.runtime = i, pi.typeName = "google.protobuf.Empty", pi.fields = i.util.newFieldList(() => []);
var fi = class ea extends y {
  constructor(t) {
    super(), this.paths = [], i.util.initPartial(t, this);
  }
  toJson(t) {
    function n(a) {
      let s = !1;
      const r = [];
      for (let o = 0; o < a.length; o++) {
        let l = a.charAt(o);
        switch (l) {
          case "_":
            s = !0;
            break;
          case "0":
          case "1":
          case "2":
          case "3":
          case "4":
          case "5":
          case "6":
          case "7":
          case "8":
          case "9":
            r.push(l), s = !1;
            break;
          default:
            s && (s = !1, l = l.toUpperCase()), r.push(l);
            break;
        }
      }
      return r.join("");
    }
    return this.paths.map(a => {
      if (a.match(/_[0-9]?_/g) || a.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + a + '" is irreversible');
      return n(a);
    }).join(",");
  }
  fromJson(t, n) {
    if (typeof t != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + i.json.debug(t));
    if (t === "") return this;
    function a(s) {
      if (s.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
      const r = s.replace(/[A-Z]/g, o => "_" + o.toLowerCase());
      return r[0] === "_" ? r.substring(1) : r;
    }
    return this.paths = t.split(",").map(a), this;
  }
  static fromBinary(t, n) {
    return new ea().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ea().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ea().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ea, t, n);
  }
};
fi.runtime = i, fi.typeName = "google.protobuf.FieldMask", fi.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "paths",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var Ms = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Ms || {});
i.util.setEnumType(Ms, "google.protobuf.NullValue", [{
  no: 0,
  name: "NULL_VALUE"
}]);
var Ls = class ta extends y {
  constructor(t) {
    super(), this.fields = {}, i.util.initPartial(t, this);
  }
  toJson(t) {
    const n = {};
    for (const [a, s] of Object.entries(this.fields)) n[a] = s.toJson(t);
    return n;
  }
  fromJson(t, n) {
    if (typeof t != "object" || t == null || Array.isArray(t)) throw new Error("cannot decode google.protobuf.Struct from JSON " + i.json.debug(t));
    for (const [a, s] of Object.entries(t)) this.fields[a] = Vt.fromJson(s);
    return this;
  }
  static fromBinary(t, n) {
    return new ta().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ta().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ta().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ta, t, n);
  }
};
Ls.runtime = i, Ls.typeName = "google.protobuf.Struct", Ls.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "fields",
  kind: "map",
  K: 9,
  V: {
    kind: "message",
    T: Vt
  }
}]);