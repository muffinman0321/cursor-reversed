_FieldOptions.runtime = proto2, _FieldOptions.typeName = "google.protobuf.FieldOptions", _FieldOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "ctype",
  kind: "enum",
  T: proto2.getEnumType(FieldOptions_CType),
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
  T: proto2.getEnumType(FieldOptions_JSType),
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
  T: proto2.getEnumType(FieldOptions_OptionRetention),
  opt: !0
}, {
  no: 19,
  name: "targets",
  kind: "enum",
  T: proto2.getEnumType(FieldOptions_OptionTargetType),
  repeated: !0
}, {
  no: 20,
  name: "edition_defaults",
  kind: "message",
  T: FieldOptions_EditionDefault,
  repeated: !0
}, {
  no: 21,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 22,
  name: "feature_support",
  kind: "message",
  T: FieldOptions_FeatureSupport,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var FieldOptions = _FieldOptions,
  FieldOptions_CType = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(FieldOptions_CType || {});
proto2.util.setEnumType(FieldOptions_CType, "google.protobuf.FieldOptions.CType", [{
  no: 0,
  name: "STRING"
}, {
  no: 1,
  name: "CORD"
}, {
  no: 2,
  name: "STRING_PIECE"
}]);
var FieldOptions_JSType = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(FieldOptions_JSType || {});
proto2.util.setEnumType(FieldOptions_JSType, "google.protobuf.FieldOptions.JSType", [{
  no: 0,
  name: "JS_NORMAL"
}, {
  no: 1,
  name: "JS_STRING"
}, {
  no: 2,
  name: "JS_NUMBER"
}]);
var FieldOptions_OptionRetention = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(FieldOptions_OptionRetention || {});
proto2.util.setEnumType(FieldOptions_OptionRetention, "google.protobuf.FieldOptions.OptionRetention", [{
  no: 0,
  name: "RETENTION_UNKNOWN"
}, {
  no: 1,
  name: "RETENTION_RUNTIME"
}, {
  no: 2,
  name: "RETENTION_SOURCE"
}]);
var FieldOptions_OptionTargetType = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(FieldOptions_OptionTargetType || {});
proto2.util.setEnumType(FieldOptions_OptionTargetType, "google.protobuf.FieldOptions.OptionTargetType", [{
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
var _FieldOptions_EditionDefault = class ya extends Message {
  constructor(a) {
    super(), proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new ya().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new ya().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new ya().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(ya, a, n);
  }
};
_FieldOptions_EditionDefault.runtime = proto2, _FieldOptions_EditionDefault.typeName = "google.protobuf.FieldOptions.EditionDefault", _FieldOptions_EditionDefault.fields = proto2.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "scalar",
  T: 9,
  opt: !0
}]);
var FieldOptions_EditionDefault = _FieldOptions_EditionDefault,
  _FieldOptions_FeatureSupport = class Ca extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Ca().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ca().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ca().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Ca, a, n);
    }
  };
_FieldOptions_FeatureSupport.runtime = proto2, _FieldOptions_FeatureSupport.typeName = "google.protobuf.FieldOptions.FeatureSupport", _FieldOptions_FeatureSupport.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "edition_introduced",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 2,
  name: "edition_deprecated",
  kind: "enum",
  T: proto2.getEnumType(Edition),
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
  T: proto2.getEnumType(Edition),
  opt: !0
}]);
var FieldOptions_FeatureSupport = _FieldOptions_FeatureSupport,
  _OneofOptions = class Ia extends Message {
    constructor(a) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Ia().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ia().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ia().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Ia, a, n);
    }
  };
_OneofOptions.runtime = proto2, _OneofOptions.typeName = "google.protobuf.OneofOptions", _OneofOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var OneofOptions = _OneofOptions,
  _EnumOptions = class Aa extends Message {
    constructor(a) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Aa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Aa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Aa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Aa, a, n);
    }
  };
_EnumOptions.runtime = proto2, _EnumOptions.typeName = "google.protobuf.EnumOptions", _EnumOptions.fields = proto2.util.newFieldList(() => [{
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
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var EnumOptions = _EnumOptions,
  _EnumValueOptions = class Na extends Message {
    constructor(a) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Na().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Na().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Na().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Na, a, n);
    }
  };
_EnumValueOptions.runtime = proto2, _EnumValueOptions.typeName = "google.protobuf.EnumValueOptions", _EnumValueOptions.fields = proto2.util.newFieldList(() => [{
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
  T: FeatureSet,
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
  T: FieldOptions_FeatureSupport,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var EnumValueOptions = _EnumValueOptions,
  _ServiceOptions = class Ma extends Message {
    constructor(a) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Ma().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ma().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ma().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Ma, a, n);
    }
  };
_ServiceOptions.runtime = proto2, _ServiceOptions.typeName = "google.protobuf.ServiceOptions", _ServiceOptions.fields = proto2.util.newFieldList(() => [{
  no: 34,
  name: "features",
  kind: "message",
  T: FeatureSet,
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
  T: UninterpretedOption,
  repeated: !0
}]);
var ServiceOptions = _ServiceOptions,
  _MethodOptions = class Oa extends Message {
    constructor(a) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Oa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Oa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Oa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Oa, a, n);
    }
  };
_MethodOptions.runtime = proto2, _MethodOptions.typeName = "google.protobuf.MethodOptions", _MethodOptions.fields = proto2.util.newFieldList(() => [{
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
  T: proto2.getEnumType(MethodOptions_IdempotencyLevel),
  opt: !0,
  default: 0
}, {
  no: 35,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var MethodOptions = _MethodOptions,
  MethodOptions_IdempotencyLevel = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(MethodOptions_IdempotencyLevel || {});
proto2.util.setEnumType(MethodOptions_IdempotencyLevel, "google.protobuf.MethodOptions.IdempotencyLevel", [{
  no: 0,
  name: "IDEMPOTENCY_UNKNOWN"
}, {
  no: 1,
  name: "NO_SIDE_EFFECTS"
}, {
  no: 2,
  name: "IDEMPOTENT"
}]);
var _UninterpretedOption = class Pa extends Message {
  constructor(a) {
    super(), this.name = [], proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new Pa().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Pa().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Pa().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(Pa, a, n);
  }
};
_UninterpretedOption.runtime = proto2, _UninterpretedOption.typeName = "google.protobuf.UninterpretedOption", _UninterpretedOption.fields = proto2.util.newFieldList(() => [{
  no: 2,
  name: "name",
  kind: "message",
  T: UninterpretedOption_NamePart,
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
var UninterpretedOption = _UninterpretedOption,
  _UninterpretedOption_NamePart = class ba extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new ba().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new ba().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new ba().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(ba, a, n);
    }
  };
_UninterpretedOption_NamePart.runtime = proto2, _UninterpretedOption_NamePart.typeName = "google.protobuf.UninterpretedOption.NamePart", _UninterpretedOption_NamePart.fields = proto2.util.newFieldList(() => [{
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
var UninterpretedOption_NamePart = _UninterpretedOption_NamePart,
  _FeatureSet = class Da extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Da().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Da().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Da().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Da, a, n);
    }
  };
_FeatureSet.runtime = proto2, _FeatureSet.typeName = "google.protobuf.FeatureSet", _FeatureSet.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "field_presence",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_FieldPresence),
  opt: !0
}, {
  no: 2,
  name: "enum_type",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_EnumType),
  opt: !0
}, {
  no: 3,
  name: "repeated_field_encoding",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_RepeatedFieldEncoding),
  opt: !0
}, {
  no: 4,
  name: "utf8_validation",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_Utf8Validation),
  opt: !0
}, {
  no: 5,
  name: "message_encoding",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_MessageEncoding),
  opt: !0
}, {
  no: 6,
  name: "json_format",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_JsonFormat),
  opt: !0
}]);
var FeatureSet = _FeatureSet,
  FeatureSet_FieldPresence = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(FeatureSet_FieldPresence || {});
proto2.util.setEnumType(FeatureSet_FieldPresence, "google.protobuf.FeatureSet.FieldPresence", [{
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
var FeatureSet_EnumType = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(FeatureSet_EnumType || {});
proto2.util.setEnumType(FeatureSet_EnumType, "google.protobuf.FeatureSet.EnumType", [{
  no: 0,
  name: "ENUM_TYPE_UNKNOWN"
}, {
  no: 1,
  name: "OPEN"
}, {
  no: 2,
  name: "CLOSED"
}]);
var FeatureSet_RepeatedFieldEncoding = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(FeatureSet_RepeatedFieldEncoding || {});
proto2.util.setEnumType(FeatureSet_RepeatedFieldEncoding, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
  no: 0,
  name: "REPEATED_FIELD_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "PACKED"
}, {
  no: 2,
  name: "EXPANDED"
}]);
var FeatureSet_Utf8Validation = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(FeatureSet_Utf8Validation || {});
proto2.util.setEnumType(FeatureSet_Utf8Validation, "google.protobuf.FeatureSet.Utf8Validation", [{
  no: 0,
  name: "UTF8_VALIDATION_UNKNOWN"
}, {
  no: 2,
  name: "VERIFY"
}, {
  no: 3,
  name: "NONE"
}]);
var FeatureSet_MessageEncoding = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(FeatureSet_MessageEncoding || {});
proto2.util.setEnumType(FeatureSet_MessageEncoding, "google.protobuf.FeatureSet.MessageEncoding", [{
  no: 0,
  name: "MESSAGE_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "LENGTH_PREFIXED"
}, {
  no: 2,
  name: "DELIMITED"
}]);
var FeatureSet_JsonFormat = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(FeatureSet_JsonFormat || {});
proto2.util.setEnumType(FeatureSet_JsonFormat, "google.protobuf.FeatureSet.JsonFormat", [{
  no: 0,
  name: "JSON_FORMAT_UNKNOWN"
}, {
  no: 1,
  name: "ALLOW"
}, {
  no: 2,
  name: "LEGACY_BEST_EFFORT"
}]);
var _FeatureSetDefaults = class Ua extends Message {
  constructor(a) {
    super(), this.defaults = [], proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new Ua().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Ua().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Ua().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(Ua, a, n);
  }
};
_FeatureSetDefaults.runtime = proto2, _FeatureSetDefaults.typeName = "google.protobuf.FeatureSetDefaults", _FeatureSetDefaults.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "defaults",
  kind: "message",
  T: FeatureSetDefaults_FeatureSetEditionDefault,
  repeated: !0
}, {
  no: 4,
  name: "minimum_edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 5,
  name: "maximum_edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}]);
var _FeatureSetDefaults_FeatureSetEditionDefault = class La extends Message {
  constructor(a) {
    super(), proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new La().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new La().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new La().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(La, a, n);
  }
};
_FeatureSetDefaults_FeatureSetEditionDefault.runtime = proto2, _FeatureSetDefaults_FeatureSetEditionDefault.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", _FeatureSetDefaults_FeatureSetEditionDefault.fields = proto2.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 4,
  name: "overridable_features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 5,
  name: "fixed_features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}]);
var FeatureSetDefaults_FeatureSetEditionDefault = _FeatureSetDefaults_FeatureSetEditionDefault,
  _SourceCodeInfo = class wa extends Message {
    constructor(a) {
      super(), this.location = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new wa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new wa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new wa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(wa, a, n);
    }
  };
_SourceCodeInfo.runtime = proto2, _SourceCodeInfo.typeName = "google.protobuf.SourceCodeInfo", _SourceCodeInfo.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "location",
  kind: "message",
  T: SourceCodeInfo_Location,
  repeated: !0
}]);
var SourceCodeInfo = _SourceCodeInfo,
  _SourceCodeInfo_Location = class Ga extends Message {
    constructor(a) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Ga().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ga().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ga().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Ga, a, n);
    }
  };
_SourceCodeInfo_Location.runtime = proto2, _SourceCodeInfo_Location.typeName = "google.protobuf.SourceCodeInfo.Location", _SourceCodeInfo_Location.fields = proto2.util.newFieldList(() => [{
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
var SourceCodeInfo_Location = _SourceCodeInfo_Location,
  _GeneratedCodeInfo = class Ba extends Message {
    constructor(a) {
      super(), this.annotation = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new Ba().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ba().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ba().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(Ba, a, n);
    }
  };
_GeneratedCodeInfo.runtime = proto2, _GeneratedCodeInfo.typeName = "google.protobuf.GeneratedCodeInfo", _GeneratedCodeInfo.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "annotation",
  kind: "message",
  T: GeneratedCodeInfo_Annotation,
  repeated: !0
}]);
var GeneratedCodeInfo = _GeneratedCodeInfo,
  _GeneratedCodeInfo_Annotation = class xa extends Message {
    constructor(a) {
      super(), this.path = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new xa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new xa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new xa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(xa, a, n);
    }
  };
_GeneratedCodeInfo_Annotation.runtime = proto2, _GeneratedCodeInfo_Annotation.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", _GeneratedCodeInfo_Annotation.fields = proto2.util.newFieldList(() => [{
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
  T: proto2.getEnumType(GeneratedCodeInfo_Annotation_Semantic),
  opt: !0
}]);
var GeneratedCodeInfo_Annotation = _GeneratedCodeInfo_Annotation,
  GeneratedCodeInfo_Annotation_Semantic = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(GeneratedCodeInfo_Annotation_Semantic || {});
proto2.util.setEnumType(GeneratedCodeInfo_Annotation_Semantic, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
  no: 0,
  name: "NONE"
}, {
  no: 1,
  name: "SET"
}, {
  no: 2,
  name: "ALIAS"
}]);
var fieldTypeToScalarType = {
    [FieldDescriptorProto_Type.DOUBLE]: ScalarType.DOUBLE,
    [FieldDescriptorProto_Type.FLOAT]: ScalarType.FLOAT,
    [FieldDescriptorProto_Type.INT64]: ScalarType.INT64,
    [FieldDescriptorProto_Type.UINT64]: ScalarType.UINT64,
    [FieldDescriptorProto_Type.INT32]: ScalarType.INT32,
    [FieldDescriptorProto_Type.FIXED64]: ScalarType.FIXED64,
    [FieldDescriptorProto_Type.FIXED32]: ScalarType.FIXED32,
    [FieldDescriptorProto_Type.BOOL]: ScalarType.BOOL,
    [FieldDescriptorProto_Type.STRING]: ScalarType.STRING,
    [FieldDescriptorProto_Type.GROUP]: void 0,
    [FieldDescriptorProto_Type.MESSAGE]: void 0,
    [FieldDescriptorProto_Type.BYTES]: ScalarType.BYTES,
    [FieldDescriptorProto_Type.UINT32]: ScalarType.UINT32,
    [FieldDescriptorProto_Type.ENUM]: void 0,
    [FieldDescriptorProto_Type.SFIXED32]: ScalarType.SFIXED32,
    [FieldDescriptorProto_Type.SFIXED64]: ScalarType.SFIXED64,
    [FieldDescriptorProto_Type.SINT32]: ScalarType.SINT32,
    [FieldDescriptorProto_Type.SINT64]: ScalarType.SINT64
  },
  _Timestamp = class Fe extends Message {
    constructor(a) {
      super(), this.seconds = protoInt64.zero, this.nanos = 0, proto3.util.initPartial(a, this);
    }
    fromJson(a, n) {
      if (typeof a != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${proto3.json.debug(a)}`);
      const t = a.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!t) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const s = Date.parse(t[1] + "-" + t[2] + "-" + t[3] + "T" + t[4] + ":" + t[5] + ":" + t[6] + (t[8] ? t[8] : "Z"));
      if (Number.isNaN(s)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (s < Date.parse("0001-01-01T00:00:00Z") || s > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = protoInt64.parse(s / 1e3), this.nanos = 0, t[7] && (this.nanos = parseInt("1" + t[7] + "0".repeat(9 - t[7].length)) - 1e9), this;
    }
    toJson(a) {
      const n = Number(this.seconds) * 1e3;
      if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
      let t = "Z";
      if (this.nanos > 0) {
        const s = (this.nanos + 1e9).toString().substring(1);
        s.substring(3) === "000000" ? t = "." + s.substring(0, 3) + "Z" : s.substring(6) === "000" ? t = "." + s.substring(0, 6) + "Z" : t = "." + s + "Z";
      }
      return new Date(n).toISOString().replace(".000Z", t);
    }
    toDate() {
      return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
    }
    static now() {
      return Fe.fromDate(new Date());
    }
    static fromDate(a) {
      const n = a.getTime();
      return new Fe({
        seconds: protoInt64.parse(Math.floor(n / 1e3)),
        nanos: n % 1e3 * 1e6
      });
    }
    static fromBinary(a, n) {
      return new Fe().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Fe().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Fe().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(Fe, a, n);
    }
  };
_Timestamp.runtime = proto3, _Timestamp.typeName = "google.protobuf.Timestamp", _Timestamp.fields = proto3.util.newFieldList(() => [{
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
var Timestamp = _Timestamp,
  _Duration = class Fa extends Message {
    constructor(a) {
      super(), this.seconds = protoInt64.zero, this.nanos = 0, proto3.util.initPartial(a, this);
    }
    fromJson(a, n) {
      if (typeof a != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(a)}`);
      const t = a.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
      if (t === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(a)}`);
      const s = Number(t[1]);
      if (s > 315576e6 || s < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(a)}`);
      if (this.seconds = protoInt64.parse(s), typeof t[2] == "string") {
        const r = t[2] + "0".repeat(9 - t[2].length);
        this.nanos = parseInt(r), (s < 0 || Object.is(s, -0)) && (this.nanos = -this.nanos);
      }
      return this;
    }
    toJson(a) {
      if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
      let n = this.seconds.toString();
      if (this.nanos !== 0) {
        let t = Math.abs(this.nanos).toString();
        t = "0".repeat(9 - t.length) + t, t.substring(3) === "000000" ? t = t.substring(0, 3) : t.substring(6) === "000" && (t = t.substring(0, 6)), n += "." + t, this.nanos < 0 && Number(this.seconds) == 0 && (n = "-" + n);
      }
      return n + "s";
    }
    static fromBinary(a, n) {
      return new Fa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Fa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Fa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(Fa, a, n);
    }
  };
_Duration.runtime = proto3, _Duration.typeName = "google.protobuf.Duration", _Duration.fields = proto3.util.newFieldList(() => [{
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
var Duration = _Duration,
  _Any = class Ke extends Message {
    constructor(a) {
      super(), this.typeUrl = "", this.value = new Uint8Array(0), proto3.util.initPartial(a, this);
    }
    toJson(a) {
      if (this.typeUrl === "") return {};
      const n = this.typeUrlToName(this.typeUrl),
        t = a?.typeRegistry?.findMessage(n);
      if (!t) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
      let r = t.fromBinary(this.value).toJson(a);
      return (n.startsWith("google.protobuf.") || r === null || Array.isArray(r) || typeof r != "object") && (r = {
        value: r
      }), r["@type"] = this.typeUrl, r;
    }
    fromJson(a, n) {
      if (a === null || Array.isArray(a) || typeof a != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${a === null ? "null" : Array.isArray(a) ? "array" : typeof a}`);
      if (Object.keys(a).length == 0) return this;
      const t = a["@type"];
      if (typeof t != "string" || t == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
      const s = this.typeUrlToName(t),
        r = n?.typeRegistry?.findMessage(s);
      if (!r) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${t} is not in the type registry`);
      let o;
      if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(a, "value")) o = r.fromJson(a.value, n);else {
        const i = Object.assign({}, a);
        delete i["@type"], o = r.fromJson(i, n);
      }
      return this.packFrom(o), this;
    }
    packFrom(a) {
      this.value = a.toBinary(), this.typeUrl = this.typeNameToUrl(a.getType().typeName);
    }
    unpackTo(a) {
      return this.is(a.getType()) ? (a.fromBinary(this.value), !0) : !1;
    }
    unpack(a) {
      if (this.typeUrl === "") return;
      const n = a.findMessage(this.typeUrlToName(this.typeUrl));
      if (n) return n.fromBinary(this.value);
    }
    is(a) {
      if (this.typeUrl === "") return !1;
      const n = this.typeUrlToName(this.typeUrl);
      let t = "";
      return typeof a == "string" ? t = a : t = a.typeName, n === t;
    }
    typeNameToUrl(a) {
      return `type.googleapis.com/${a}`;
    }
    typeUrlToName(a) {
      if (!a.length) throw new Error(`invalid type url: ${a}`);
      const n = a.lastIndexOf("/"),
        t = n >= 0 ? a.substring(n + 1) : a;
      if (!t.length) throw new Error(`invalid type url: ${a}`);
      return t;
    }
    static pack(a) {
      const n = new Ke();
      return n.packFrom(a), n;
    }
    static fromBinary(a, n) {
      return new Ke().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ke().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ke().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(Ke, a, n);
    }
  };
_Any.runtime = proto3, _Any.typeName = "google.protobuf.Any", _Any.fields = proto3.util.newFieldList(() => [{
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
var Any = _Any,
  _Empty = class qa extends Message {
    constructor(a) {
      super(), proto3.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new qa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new qa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new qa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(qa, a, n);
    }
  };
_Empty.runtime = proto3, _Empty.typeName = "google.protobuf.Empty", _Empty.fields = proto3.util.newFieldList(() => []);
var Empty = _Empty,
  _FieldMask = class Ha extends Message {
    constructor(a) {
      super(), this.paths = [], proto3.util.initPartial(a, this);
    }
    toJson(a) {
      function n(t) {
        let s = !1;
        const r = [];
        for (let o = 0; o < t.length; o++) {
          let i = t.charAt(o);
          switch (i) {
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
              r.push(i), s = !1;
              break;
            default:
              s && (s = !1, i = i.toUpperCase()), r.push(i);
              break;
          }
        }
        return r.join("");
      }
      return this.paths.map(t => {
        if (t.match(/_[0-9]?_/g) || t.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + t + '" is irreversible');
        return n(t);
      }).join(",");
    }
    fromJson(a, n) {
      if (typeof a != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + proto3.json.debug(a));
      if (a === "") return this;
      function t(s) {
        if (s.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
        const r = s.replace(/[A-Z]/g, o => "_" + o.toLowerCase());
        return r[0] === "_" ? r.substring(1) : r;
      }
      return this.paths = a.split(",").map(t), this;
    }
    static fromBinary(a, n) {
      return new Ha().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ha().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ha().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(Ha, a, n);
    }
  };
_FieldMask.runtime = proto3, _FieldMask.typeName = "google.protobuf.FieldMask", _FieldMask.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "paths",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var NullValue = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(NullValue || {});
proto3.util.setEnumType(NullValue, "google.protobuf.NullValue", [{
  no: 0,
  name: "NULL_VALUE"
}]);
var _Struct = class Va extends Message {
  constructor(a) {
    super(), this.fields = {}, proto3.util.initPartial(a, this);
  }
  toJson(a) {
    const n = {};
    for (const [t, s] of Object.entries(this.fields)) n[t] = s.toJson(a);
    return n;
  }
  fromJson(a, n) {
    if (typeof a != "object" || a == null || Array.isArray(a)) throw new Error("cannot decode google.protobuf.Struct from JSON " + proto3.json.debug(a));
    for (const [t, s] of Object.entries(a)) this.fields[t] = Value.fromJson(s);
    return this;
  }
  static fromBinary(a, n) {
    return new Va().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Va().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Va().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(Va, a, n);
  }
};
_Struct.runtime = proto3, _Struct.typeName = "google.protobuf.Struct", _Struct.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "fields",
  kind: "map",
  K: 9,
  V: {
    kind: "message",
    T: Value
  }
}]);