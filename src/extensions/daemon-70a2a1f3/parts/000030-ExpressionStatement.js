(function (FieldOptions_OptionTargetType2) {
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_UNKNOWN"] = 0] = "TARGET_TYPE_UNKNOWN";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_FILE"] = 1] = "TARGET_TYPE_FILE";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_EXTENSION_RANGE"] = 2] = "TARGET_TYPE_EXTENSION_RANGE";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_MESSAGE"] = 3] = "TARGET_TYPE_MESSAGE";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_FIELD"] = 4] = "TARGET_TYPE_FIELD";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_ONEOF"] = 5] = "TARGET_TYPE_ONEOF";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_ENUM"] = 6] = "TARGET_TYPE_ENUM";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_ENUM_ENTRY"] = 7] = "TARGET_TYPE_ENUM_ENTRY";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_SERVICE"] = 8] = "TARGET_TYPE_SERVICE";
      FieldOptions_OptionTargetType2[FieldOptions_OptionTargetType2["TARGET_TYPE_METHOD"] = 9] = "TARGET_TYPE_METHOD";
    })(FieldOptions_OptionTargetType || (FieldOptions_OptionTargetType = {}));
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
    FieldOptions_EditionDefault = class _FieldOptions_EditionDefault extends Message {
      constructor(data) {
        super();
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FieldOptions_EditionDefault().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FieldOptions_EditionDefault().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FieldOptions_EditionDefault().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_FieldOptions_EditionDefault, a, b2);
      }
    };
    FieldOptions_EditionDefault.runtime = proto2;
    FieldOptions_EditionDefault.typeName = "google.protobuf.FieldOptions.EditionDefault";
    FieldOptions_EditionDefault.fields = proto2.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    FieldOptions_FeatureSupport = class _FieldOptions_FeatureSupport extends Message {
      constructor(data) {
        super();
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FieldOptions_FeatureSupport().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FieldOptions_FeatureSupport().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FieldOptions_FeatureSupport().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_FieldOptions_FeatureSupport, a, b2);
      }
    };
    FieldOptions_FeatureSupport.runtime = proto2;
    FieldOptions_FeatureSupport.typeName = "google.protobuf.FieldOptions.FeatureSupport";
    FieldOptions_FeatureSupport.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "edition_introduced",
      kind: "enum",
      T: proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 2,
      name: "edition_deprecated",
      kind: "enum",
      T: proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 3,
      name: "deprecation_warning",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "edition_removed",
      kind: "enum",
      T: proto2.getEnumType(Edition),
      opt: true
    }]);
    OneofOptions = class _OneofOptions extends Message {
      constructor(data) {
        super();
        this.uninterpretedOption = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OneofOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OneofOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OneofOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_OneofOptions, a, b2);
      }
    };
    OneofOptions.runtime = proto2;
    OneofOptions.typeName = "google.protobuf.OneofOptions";
    OneofOptions.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: UninterpretedOption,
      repeated: true
    }]);
    EnumOptions = class _EnumOptions extends Message {
      constructor(data) {
        super();
        this.uninterpretedOption = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnumOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnumOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnumOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_EnumOptions, a, b2);
      }
    };
    EnumOptions.runtime = proto2;
    EnumOptions.typeName = "google.protobuf.EnumOptions";
    EnumOptions.fields = proto2.util.newFieldList(() => [{
      no: 2,
      name: "allow_alias",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 3,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 6,
      name: "deprecated_legacy_json_field_conflicts",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 7,
      name: "features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: UninterpretedOption,
      repeated: true
    }]);
    EnumValueOptions = class _EnumValueOptions extends Message {
      constructor(data) {
        super();
        this.uninterpretedOption = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnumValueOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnumValueOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnumValueOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_EnumValueOptions, a, b2);
      }
    };
    EnumValueOptions.runtime = proto2;
    EnumValueOptions.typeName = "google.protobuf.EnumValueOptions";
    EnumValueOptions.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 2,
      name: "features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 3,
      name: "debug_redact",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 4,
      name: "feature_support",
      kind: "message",
      T: FieldOptions_FeatureSupport,
      opt: true
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: UninterpretedOption,
      repeated: true
    }]);
    ServiceOptions = class _ServiceOptions extends Message {
      constructor(data) {
        super();
        this.uninterpretedOption = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_ServiceOptions, a, b2);
      }
    };
    ServiceOptions.runtime = proto2;
    ServiceOptions.typeName = "google.protobuf.ServiceOptions";
    ServiceOptions.fields = proto2.util.newFieldList(() => [{
      no: 34,
      name: "features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 33,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: UninterpretedOption,
      repeated: true
    }]);
    MethodOptions = class _MethodOptions extends Message {
      constructor(data) {
        super();
        this.uninterpretedOption = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MethodOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MethodOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MethodOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_MethodOptions, a, b2);
      }
    };
    MethodOptions.runtime = proto2;
    MethodOptions.typeName = "google.protobuf.MethodOptions";
    MethodOptions.fields = proto2.util.newFieldList(() => [{
      no: 33,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 34,
      name: "idempotency_level",
      kind: "enum",
      T: proto2.getEnumType(MethodOptions_IdempotencyLevel),
      opt: true,
      default: MethodOptions_IdempotencyLevel.IDEMPOTENCY_UNKNOWN
    }, {
      no: 35,
      name: "features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: UninterpretedOption,
      repeated: true
    }]);
    (function (MethodOptions_IdempotencyLevel2) {
      MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["IDEMPOTENCY_UNKNOWN"] = 0] = "IDEMPOTENCY_UNKNOWN";
      MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["NO_SIDE_EFFECTS"] = 1] = "NO_SIDE_EFFECTS";
      MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["IDEMPOTENT"] = 2] = "IDEMPOTENT";
    })(MethodOptions_IdempotencyLevel || (MethodOptions_IdempotencyLevel = {}));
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
    UninterpretedOption = class _UninterpretedOption extends Message {
      constructor(data) {
        super();
        this.name = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UninterpretedOption().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UninterpretedOption().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UninterpretedOption().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_UninterpretedOption, a, b2);
      }
    };
    UninterpretedOption.runtime = proto2;
    UninterpretedOption.typeName = "google.protobuf.UninterpretedOption";
    UninterpretedOption.fields = proto2.util.newFieldList(() => [{
      no: 2,
      name: "name",
      kind: "message",
      T: UninterpretedOption_NamePart,
      repeated: true
    }, {
      no: 3,
      name: "identifier_value",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "positive_int_value",
      kind: "scalar",
      T: 4,
      opt: true
    }, {
      no: 5,
      name: "negative_int_value",
      kind: "scalar",
      T: 3,
      opt: true
    }, {
      no: 6,
      name: "double_value",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 7,
      name: "string_value",
      kind: "scalar",
      T: 12,
      opt: true
    }, {
      no: 8,
      name: "aggregate_value",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    UninterpretedOption_NamePart = class _UninterpretedOption_NamePart extends Message {
      constructor(data) {
        super();
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UninterpretedOption_NamePart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UninterpretedOption_NamePart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UninterpretedOption_NamePart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_UninterpretedOption_NamePart, a, b2);
      }
    };
    UninterpretedOption_NamePart.runtime = proto2;
    UninterpretedOption_NamePart.typeName = "google.protobuf.UninterpretedOption.NamePart";
    UninterpretedOption_NamePart.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "name_part",
      kind: "scalar",
      T: 9,
      req: true
    }, {
      no: 2,
      name: "is_extension",
      kind: "scalar",
      T: 8,
      req: true
    }]);
    FeatureSet = class _FeatureSet extends Message {
      constructor(data) {
        super();
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FeatureSet().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FeatureSet().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FeatureSet().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_FeatureSet, a, b2);
      }
    };
    FeatureSet.runtime = proto2;
    FeatureSet.typeName = "google.protobuf.FeatureSet";
    FeatureSet.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "field_presence",
      kind: "enum",
      T: proto2.getEnumType(FeatureSet_FieldPresence),
      opt: true
    }, {
      no: 2,
      name: "enum_type",
      kind: "enum",
      T: proto2.getEnumType(FeatureSet_EnumType),
      opt: true
    }, {
      no: 3,
      name: "repeated_field_encoding",
      kind: "enum",
      T: proto2.getEnumType(FeatureSet_RepeatedFieldEncoding),
      opt: true
    }, {
      no: 4,
      name: "utf8_validation",
      kind: "enum",
      T: proto2.getEnumType(FeatureSet_Utf8Validation),
      opt: true
    }, {
      no: 5,
      name: "message_encoding",
      kind: "enum",
      T: proto2.getEnumType(FeatureSet_MessageEncoding),
      opt: true
    }, {
      no: 6,
      name: "json_format",
      kind: "enum",
      T: proto2.getEnumType(FeatureSet_JsonFormat),
      opt: true
    }]);
    (function (FeatureSet_FieldPresence2) {
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["FIELD_PRESENCE_UNKNOWN"] = 0] = "FIELD_PRESENCE_UNKNOWN";
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["EXPLICIT"] = 1] = "EXPLICIT";
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["IMPLICIT"] = 2] = "IMPLICIT";
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["LEGACY_REQUIRED"] = 3] = "LEGACY_REQUIRED";
    })(FeatureSet_FieldPresence || (FeatureSet_FieldPresence = {}));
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
    (function (FeatureSet_EnumType2) {
      FeatureSet_EnumType2[FeatureSet_EnumType2["ENUM_TYPE_UNKNOWN"] = 0] = "ENUM_TYPE_UNKNOWN";
      FeatureSet_EnumType2[FeatureSet_EnumType2["OPEN"] = 1] = "OPEN";
      FeatureSet_EnumType2[FeatureSet_EnumType2["CLOSED"] = 2] = "CLOSED";
    })(FeatureSet_EnumType || (FeatureSet_EnumType = {}));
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
    (function (FeatureSet_RepeatedFieldEncoding2) {
      FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["REPEATED_FIELD_ENCODING_UNKNOWN"] = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN";
      FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["PACKED"] = 1] = "PACKED";
      FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["EXPANDED"] = 2] = "EXPANDED";
    })(FeatureSet_RepeatedFieldEncoding || (FeatureSet_RepeatedFieldEncoding = {}));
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
    (function (FeatureSet_Utf8Validation2) {
      FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["UTF8_VALIDATION_UNKNOWN"] = 0] = "UTF8_VALIDATION_UNKNOWN";
      FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["VERIFY"] = 2] = "VERIFY";
      FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["NONE"] = 3] = "NONE";
    })(FeatureSet_Utf8Validation || (FeatureSet_Utf8Validation = {}));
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
    (function (FeatureSet_MessageEncoding2) {
      FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["MESSAGE_ENCODING_UNKNOWN"] = 0] = "MESSAGE_ENCODING_UNKNOWN";
      FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["LENGTH_PREFIXED"] = 1] = "LENGTH_PREFIXED";
      FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["DELIMITED"] = 2] = "DELIMITED";
    })(FeatureSet_MessageEncoding || (FeatureSet_MessageEncoding = {}));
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
    (function (FeatureSet_JsonFormat2) {
      FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["JSON_FORMAT_UNKNOWN"] = 0] = "JSON_FORMAT_UNKNOWN";
      FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["ALLOW"] = 1] = "ALLOW";
      FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["LEGACY_BEST_EFFORT"] = 2] = "LEGACY_BEST_EFFORT";
    })(FeatureSet_JsonFormat || (FeatureSet_JsonFormat = {}));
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
    FeatureSetDefaults = class _FeatureSetDefaults extends Message {
      constructor(data) {
        super();
        this.defaults = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FeatureSetDefaults().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FeatureSetDefaults().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FeatureSetDefaults().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_FeatureSetDefaults, a, b2);
      }
    };
    FeatureSetDefaults.runtime = proto2;
    FeatureSetDefaults.typeName = "google.protobuf.FeatureSetDefaults";
    FeatureSetDefaults.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "defaults",
      kind: "message",
      T: FeatureSetDefaults_FeatureSetEditionDefault,
      repeated: true
    }, {
      no: 4,
      name: "minimum_edition",
      kind: "enum",
      T: proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 5,
      name: "maximum_edition",
      kind: "enum",
      T: proto2.getEnumType(Edition),
      opt: true
    }]);
    FeatureSetDefaults_FeatureSetEditionDefault = class _FeatureSetDefaults_FeatureSetEditionDefault extends Message {
      constructor(data) {
        super();
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FeatureSetDefaults_FeatureSetEditionDefault().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FeatureSetDefaults_FeatureSetEditionDefault().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FeatureSetDefaults_FeatureSetEditionDefault().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_FeatureSetDefaults_FeatureSetEditionDefault, a, b2);
      }
    };
    FeatureSetDefaults_FeatureSetEditionDefault.runtime = proto2;
    FeatureSetDefaults_FeatureSetEditionDefault.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault";
    FeatureSetDefaults_FeatureSetEditionDefault.fields = proto2.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 4,
      name: "overridable_features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 5,
      name: "fixed_features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }]);
    SourceCodeInfo = class _SourceCodeInfo extends Message {
      constructor(data) {
        super();
        this.location = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SourceCodeInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SourceCodeInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SourceCodeInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_SourceCodeInfo, a, b2);
      }
    };
    SourceCodeInfo.runtime = proto2;
    SourceCodeInfo.typeName = "google.protobuf.SourceCodeInfo";
    SourceCodeInfo.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "location",
      kind: "message",
      T: SourceCodeInfo_Location,
      repeated: true
    }]);
    SourceCodeInfo_Location = class _SourceCodeInfo_Location extends Message {
      constructor(data) {
        super();
        this.path = [];
        this.span = [];
        this.leadingDetachedComments = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SourceCodeInfo_Location().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SourceCodeInfo_Location().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SourceCodeInfo_Location().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_SourceCodeInfo_Location, a, b2);
      }
    };
    SourceCodeInfo_Location.runtime = proto2;
    SourceCodeInfo_Location.typeName = "google.protobuf.SourceCodeInfo.Location";
    SourceCodeInfo_Location.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 5,
      repeated: true,
      packed: true
    }, {
      no: 2,
      name: "span",
      kind: "scalar",
      T: 5,
      repeated: true,
      packed: true
    }, {
      no: 3,
      name: "leading_comments",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "trailing_comments",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "leading_detached_comments",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    GeneratedCodeInfo = class _GeneratedCodeInfo extends Message {
      constructor(data) {
        super();
        this.annotation = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GeneratedCodeInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GeneratedCodeInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GeneratedCodeInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_GeneratedCodeInfo, a, b2);
      }
    };
    GeneratedCodeInfo.runtime = proto2;
    GeneratedCodeInfo.typeName = "google.protobuf.GeneratedCodeInfo";
    GeneratedCodeInfo.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "annotation",
      kind: "message",
      T: GeneratedCodeInfo_Annotation,
      repeated: true
    }]);
    GeneratedCodeInfo_Annotation = class _GeneratedCodeInfo_Annotation extends Message {
      constructor(data) {
        super();
        this.path = [];
        proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GeneratedCodeInfo_Annotation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GeneratedCodeInfo_Annotation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GeneratedCodeInfo_Annotation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto2.util.equals(_GeneratedCodeInfo_Annotation, a, b2);
      }
    };
    GeneratedCodeInfo_Annotation.runtime = proto2;
    GeneratedCodeInfo_Annotation.typeName = "google.protobuf.GeneratedCodeInfo.Annotation";
    GeneratedCodeInfo_Annotation.fields = proto2.util.newFieldList(() => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 5,
      repeated: true,
      packed: true
    }, {
      no: 2,
      name: "source_file",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "begin",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "end",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 5,
      name: "semantic",
      kind: "enum",
      T: proto2.getEnumType(GeneratedCodeInfo_Annotation_Semantic),
      opt: true
    }]);
    (function (GeneratedCodeInfo_Annotation_Semantic2) {
      GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["NONE"] = 0] = "NONE";
      GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["SET"] = 1] = "SET";
      GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["ALIAS"] = 2] = "ALIAS";
    })(GeneratedCodeInfo_Annotation_Semantic || (GeneratedCodeInfo_Annotation_Semantic = {}));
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