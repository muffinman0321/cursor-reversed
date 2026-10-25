var MethodDescriptorProto = _MethodDescriptorProto,
  _FileOptions = class we extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new we().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new we().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new we().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(we, e, n);
    }
  };
_FileOptions.runtime = proto2, _FileOptions.typeName = "google.protobuf.FileOptions", _FileOptions.fields = proto2.util.newFieldList(() => [{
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
  T: proto2.getEnumType(FileOptions_OptimizeMode),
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
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var FileOptions = _FileOptions,
  FileOptions_OptimizeMode = (t => (t[t.SPEED = 1] = "SPEED", t[t.CODE_SIZE = 2] = "CODE_SIZE", t[t.LITE_RUNTIME = 3] = "LITE_RUNTIME", t))(FileOptions_OptimizeMode || {});
proto2.util.setEnumType(FileOptions_OptimizeMode, "google.protobuf.FileOptions.OptimizeMode", [{
  no: 1,
  name: "SPEED"
}, {
  no: 2,
  name: "CODE_SIZE"
}, {
  no: 3,
  name: "LITE_RUNTIME"
}]);
var _MessageOptions = class ve extends Message {
  constructor(e) {
    super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new ve().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ve().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ve().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(ve, e, n);
  }
};
_MessageOptions.runtime = proto2, _MessageOptions.typeName = "google.protobuf.MessageOptions", _MessageOptions.fields = proto2.util.newFieldList(() => [{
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
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var MessageOptions = _MessageOptions,
  _FieldOptions = class Ne extends Message {
    constructor(e) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Ne().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ne().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ne().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Ne, e, n);
    }
  };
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
  FieldOptions_CType = (t => (t[t.STRING = 0] = "STRING", t[t.CORD = 1] = "CORD", t[t.STRING_PIECE = 2] = "STRING_PIECE", t))(FieldOptions_CType || {});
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
var FieldOptions_JSType = (t => (t[t.JS_NORMAL = 0] = "JS_NORMAL", t[t.JS_STRING = 1] = "JS_STRING", t[t.JS_NUMBER = 2] = "JS_NUMBER", t))(FieldOptions_JSType || {});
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
var FieldOptions_OptionRetention = (t => (t[t.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", t[t.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", t[t.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", t))(FieldOptions_OptionRetention || {});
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
var FieldOptions_OptionTargetType = (t => (t[t.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", t[t.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", t[t.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", t[t.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", t[t.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", t[t.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", t[t.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", t[t.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", t[t.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", t[t.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", t))(FieldOptions_OptionTargetType || {});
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
var _FieldOptions_EditionDefault = class Le extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new Le().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Le().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Le().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(Le, e, n);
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
  _FieldOptions_FeatureSupport = class Te extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Te().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Te().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Te().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Te, e, n);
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
  _OneofOptions = class Se extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Se().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Se().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Se().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Se, e, n);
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
  _EnumOptions = class Re extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Re().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Re().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Re().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Re, e, n);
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
  _EnumValueOptions = class ye extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new ye().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ye().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ye().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(ye, e, n);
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
  _ServiceOptions = class Ie extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Ie().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ie().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ie().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Ie, e, n);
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
  _MethodOptions = class Ae extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Ae().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ae().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ae().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Ae, e, n);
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
  MethodOptions_IdempotencyLevel = (t => (t[t.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", t[t.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", t[t.IDEMPOTENT = 2] = "IDEMPOTENT", t))(MethodOptions_IdempotencyLevel || {});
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
var _UninterpretedOption = class ke extends Message {
  constructor(e) {
    super(), this.name = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new ke().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ke().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ke().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(ke, e, n);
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
  _UninterpretedOption_NamePart = class Oe extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Oe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Oe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Oe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Oe, e, n);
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
  _FeatureSet = class xe extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new xe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(xe, e, n);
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
  FeatureSet_FieldPresence = (t => (t[t.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", t[t.EXPLICIT = 1] = "EXPLICIT", t[t.IMPLICIT = 2] = "IMPLICIT", t[t.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", t))(FeatureSet_FieldPresence || {});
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
var FeatureSet_EnumType = (t => (t[t.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", t[t.OPEN = 1] = "OPEN", t[t.CLOSED = 2] = "CLOSED", t))(FeatureSet_EnumType || {});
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
var FeatureSet_RepeatedFieldEncoding = (t => (t[t.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", t[t.PACKED = 1] = "PACKED", t[t.EXPANDED = 2] = "EXPANDED", t))(FeatureSet_RepeatedFieldEncoding || {});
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
var FeatureSet_Utf8Validation = (t => (t[t.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", t[t.VERIFY = 2] = "VERIFY", t[t.NONE = 3] = "NONE", t))(FeatureSet_Utf8Validation || {});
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
var FeatureSet_MessageEncoding = (t => (t[t.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", t[t.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", t[t.DELIMITED = 2] = "DELIMITED", t))(FeatureSet_MessageEncoding || {});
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
var FeatureSet_JsonFormat = (t => (t[t.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", t[t.ALLOW = 1] = "ALLOW", t[t.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", t))(FeatureSet_JsonFormat || {});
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
var _FeatureSetDefaults = class De extends Message {
  constructor(e) {
    super(), this.defaults = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new De().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new De().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new De().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(De, e, n);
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
var _FeatureSetDefaults_FeatureSetEditionDefault = class Ue extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new Ue().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Ue().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Ue().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(Ue, e, n);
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
  _SourceCodeInfo = class Pe extends Message {
    constructor(e) {
      super(), this.location = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Pe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Pe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Pe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Pe, e, n);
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
  _SourceCodeInfo_Location = class Me extends Message {
    constructor(e) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Me().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Me().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Me().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Me, e, n);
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
  _GeneratedCodeInfo = class Be extends Message {
    constructor(e) {
      super(), this.annotation = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Be().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Be().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Be().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Be, e, n);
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
  _GeneratedCodeInfo_Annotation = class Fe extends Message {
    constructor(e) {
      super(), this.path = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Fe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Fe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Fe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(Fe, e, n);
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
  GeneratedCodeInfo_Annotation_Semantic = (t => (t[t.NONE = 0] = "NONE", t[t.SET = 1] = "SET", t[t.ALIAS = 2] = "ALIAS", t))(GeneratedCodeInfo_Annotation_Semantic || {});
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
  _Timestamp = class Y extends Message {
    constructor(e) {
      super(), this.seconds = protoInt64.zero, this.nanos = 0, proto3.util.initPartial(e, this);
    }
    fromJson(e, n) {
      if (typeof e != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${proto3.json.debug(e)}`);
      const r = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!r) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const i = Date.parse(r[1] + "-" + r[2] + "-" + r[3] + "T" + r[4] + ":" + r[5] + ":" + r[6] + (r[8] ? r[8] : "Z"));
      if (Number.isNaN(i)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (i < Date.parse("0001-01-01T00:00:00Z") || i > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = protoInt64.parse(i / 1e3), this.nanos = 0, r[7] && (this.nanos = parseInt("1" + r[7] + "0".repeat(9 - r[7].length)) - 1e9), this;
    }
    toJson(e) {
      const n = Number(this.seconds) * 1e3;
      if (n < Date.parse("0001-01-01T00:00:00Z") || n > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
      let r = "Z";
      if (this.nanos > 0) {
        const i = (this.nanos + 1e9).toString().substring(1);
        i.substring(3) === "000000" ? r = "." + i.substring(0, 3) + "Z" : i.substring(6) === "000" ? r = "." + i.substring(0, 6) + "Z" : r = "." + i + "Z";
      }
      return new Date(n).toISOString().replace(".000Z", r);
    }
    toDate() {
      return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
    }
    static now() {
      return Y.fromDate(new Date());
    }
    static fromDate(e) {
      const n = e.getTime();
      return new Y({
        seconds: protoInt64.parse(Math.floor(n / 1e3)),
        nanos: n % 1e3 * 1e6
      });
    }
    static fromBinary(e, n) {
      return new Y().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Y().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Y().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(Y, e, n);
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
var _Duration = class qe extends Message {
  constructor(e) {
    super(), this.seconds = protoInt64.zero, this.nanos = 0, proto3.util.initPartial(e, this);
  }
  fromJson(e, n) {
    if (typeof e != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(e)}`);
    const r = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
    if (r === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(e)}`);
    const i = Number(r[1]);
    if (i > 315576e6 || i < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(e)}`);
    if (this.seconds = protoInt64.parse(i), typeof r[2] == "string") {
      const s = r[2] + "0".repeat(9 - r[2].length);
      this.nanos = parseInt(s), (i < 0 || Object.is(i, -0)) && (this.nanos = -this.nanos);
    }
    return this;
  }
  toJson(e) {
    if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
    let n = this.seconds.toString();
    if (this.nanos !== 0) {
      let r = Math.abs(this.nanos).toString();
      r = "0".repeat(9 - r.length) + r, r.substring(3) === "000000" ? r = r.substring(0, 3) : r.substring(6) === "000" && (r = r.substring(0, 6)), n += "." + r, this.nanos < 0 && Number(this.seconds) == 0 && (n = "-" + n);
    }
    return n + "s";
  }
  static fromBinary(e, n) {
    return new qe().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new qe().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new qe().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(qe, e, n);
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