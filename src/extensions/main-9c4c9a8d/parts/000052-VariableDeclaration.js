const _ServiceDescriptorProto = class _ServiceDescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.MethodDescriptorProto method = 2;
         */
        this.method = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ServiceDescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ServiceDescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ServiceDescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_ServiceDescriptorProto, a, b);
      }
    };
    _ServiceDescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _ServiceDescriptorProto.typeName = "google.protobuf.ServiceDescriptorProto";
    _ServiceDescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "method",
      kind: "message",
      T: MethodDescriptorProto,
      repeated: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: ServiceOptions,
      opt: true
    }]);
    let ServiceDescriptorProto = _ServiceDescriptorProto;
    const _MethodDescriptorProto = class _MethodDescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MethodDescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MethodDescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MethodDescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_MethodDescriptorProto, a, b);
      }
    };
    _MethodDescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _MethodDescriptorProto.typeName = "google.protobuf.MethodDescriptorProto";
    _MethodDescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "input_type",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "output_type",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "options",
      kind: "message",
      T: MethodOptions,
      opt: true
    }, {
      no: 5,
      name: "client_streaming",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 6,
      name: "server_streaming",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }]);
    let MethodDescriptorProto = _MethodDescriptorProto;
    const _FileOptions = class _FileOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here.
         * See the documentation for the "Options" section above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FileOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FileOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FileOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FileOptions, a, b);
      }
    };
    _FileOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FileOptions.typeName = "google.protobuf.FileOptions";
    _FileOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "java_package",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 8,
      name: "java_outer_classname",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "java_multiple_files",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 20,
      name: "java_generate_equals_and_hash",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 27,
      name: "java_string_check_utf8",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 9,
      name: "optimize_for",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FileOptions_OptimizeMode),
      opt: true,
      default: 1 /* SPEED */
    }, {
      no: 11,
      name: "go_package",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 16,
      name: "cc_generic_services",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 17,
      name: "java_generic_services",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 18,
      name: "py_generic_services",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 23,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 31,
      name: "cc_enable_arenas",
      kind: "scalar",
      T: 8,
      opt: true,
      default: true
    }, {
      no: 36,
      name: "objc_class_prefix",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 37,
      name: "csharp_namespace",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 39,
      name: "swift_prefix",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 40,
      name: "php_class_prefix",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 41,
      name: "php_namespace",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 44,
      name: "php_metadata_namespace",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 45,
      name: "ruby_package",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 50,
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
    let FileOptions = _FileOptions;
    var FileOptions_OptimizeMode = /* @__PURE__ */(FileOptions_OptimizeMode2 => {
      FileOptions_OptimizeMode2[FileOptions_OptimizeMode2["SPEED"] = 1] = "SPEED";
      FileOptions_OptimizeMode2[FileOptions_OptimizeMode2["CODE_SIZE"] = 2] = "CODE_SIZE";
      FileOptions_OptimizeMode2[FileOptions_OptimizeMode2["LITE_RUNTIME"] = 3] = "LITE_RUNTIME";
      return FileOptions_OptimizeMode2;
    })(FileOptions_OptimizeMode || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FileOptions_OptimizeMode, "google.protobuf.FileOptions.OptimizeMode", [{
      no: 1,
      name: "SPEED"
    }, {
      no: 2,
      name: "CODE_SIZE"
    }, {
      no: 3,
      name: "LITE_RUNTIME"
    }]);
    const _MessageOptions = class _MessageOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MessageOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MessageOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MessageOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_MessageOptions, a, b);
      }
    };
    _MessageOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _MessageOptions.typeName = "google.protobuf.MessageOptions";
    _MessageOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "message_set_wire_format",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 2,
      name: "no_standard_descriptor_accessor",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 3,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 7,
      name: "map_entry",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 11,
      name: "deprecated_legacy_json_field_conflicts",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 12,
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
    let MessageOptions = _MessageOptions;
    const _FieldOptions = class _FieldOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.FieldOptions.OptionTargetType targets = 19;
         */
        this.targets = [];
        /**
         * @generated from field: repeated google.protobuf.FieldOptions.EditionDefault edition_defaults = 20;
         */
        this.editionDefaults = [];
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FieldOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FieldOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FieldOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FieldOptions, a, b);
      }
    };
    _FieldOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FieldOptions.typeName = "google.protobuf.FieldOptions";
    _FieldOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "ctype",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FieldOptions_CType),
      opt: true,
      default: 0 /* STRING */
    }, {
      no: 2,
      name: "packed",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 6,
      name: "jstype",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FieldOptions_JSType),
      opt: true,
      default: 0 /* JS_NORMAL */
    }, {
      no: 5,
      name: "lazy",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 15,
      name: "unverified_lazy",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 3,
      name: "deprecated",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 10,
      name: "weak",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 16,
      name: "debug_redact",
      kind: "scalar",
      T: 8,
      opt: true,
      default: false
    }, {
      no: 17,
      name: "retention",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FieldOptions_OptionRetention),
      opt: true
    }, {
      no: 19,
      name: "targets",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FieldOptions_OptionTargetType),
      repeated: true
    }, {
      no: 20,
      name: "edition_defaults",
      kind: "message",
      T: FieldOptions_EditionDefault,
      repeated: true
    }, {
      no: 21,
      name: "features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 22,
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
    let FieldOptions = _FieldOptions;
    var FieldOptions_CType = /* @__PURE__ */(FieldOptions_CType2 => {
      FieldOptions_CType2[FieldOptions_CType2["STRING"] = 0] = "STRING";
      FieldOptions_CType2[FieldOptions_CType2["CORD"] = 1] = "CORD";
      FieldOptions_CType2[FieldOptions_CType2["STRING_PIECE"] = 2] = "STRING_PIECE";
      return FieldOptions_CType2;
    })(FieldOptions_CType || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FieldOptions_CType, "google.protobuf.FieldOptions.CType", [{
      no: 0,
      name: "STRING"
    }, {
      no: 1,
      name: "CORD"
    }, {
      no: 2,
      name: "STRING_PIECE"
    }]);
    var FieldOptions_JSType = /* @__PURE__ */(FieldOptions_JSType2 => {
      FieldOptions_JSType2[FieldOptions_JSType2["JS_NORMAL"] = 0] = "JS_NORMAL";
      FieldOptions_JSType2[FieldOptions_JSType2["JS_STRING"] = 1] = "JS_STRING";
      FieldOptions_JSType2[FieldOptions_JSType2["JS_NUMBER"] = 2] = "JS_NUMBER";
      return FieldOptions_JSType2;
    })(FieldOptions_JSType || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FieldOptions_JSType, "google.protobuf.FieldOptions.JSType", [{
      no: 0,
      name: "JS_NORMAL"
    }, {
      no: 1,
      name: "JS_STRING"
    }, {
      no: 2,
      name: "JS_NUMBER"
    }]);
    var FieldOptions_OptionRetention = /* @__PURE__ */(FieldOptions_OptionRetention2 => {
      FieldOptions_OptionRetention2[FieldOptions_OptionRetention2["RETENTION_UNKNOWN"] = 0] = "RETENTION_UNKNOWN";
      FieldOptions_OptionRetention2[FieldOptions_OptionRetention2["RETENTION_RUNTIME"] = 1] = "RETENTION_RUNTIME";
      FieldOptions_OptionRetention2[FieldOptions_OptionRetention2["RETENTION_SOURCE"] = 2] = "RETENTION_SOURCE";
      return FieldOptions_OptionRetention2;
    })(FieldOptions_OptionRetention || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FieldOptions_OptionRetention, "google.protobuf.FieldOptions.OptionRetention", [{
      no: 0,
      name: "RETENTION_UNKNOWN"
    }, {
      no: 1,
      name: "RETENTION_RUNTIME"
    }, {
      no: 2,
      name: "RETENTION_SOURCE"
    }]);
    var FieldOptions_OptionTargetType = /* @__PURE__ */(FieldOptions_OptionTargetType2 => {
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
      return FieldOptions_OptionTargetType2;
    })(FieldOptions_OptionTargetType || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FieldOptions_OptionTargetType, "google.protobuf.FieldOptions.OptionTargetType", [{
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
    const _FieldOptions_EditionDefault = class _FieldOptions_EditionDefault extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FieldOptions_EditionDefault().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FieldOptions_EditionDefault().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FieldOptions_EditionDefault().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FieldOptions_EditionDefault, a, b);
      }
    };
    _FieldOptions_EditionDefault.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FieldOptions_EditionDefault.typeName = "google.protobuf.FieldOptions.EditionDefault";
    _FieldOptions_EditionDefault.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    let FieldOptions_EditionDefault = _FieldOptions_EditionDefault;
    const _FieldOptions_FeatureSupport = class _FieldOptions_FeatureSupport extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FieldOptions_FeatureSupport().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FieldOptions_FeatureSupport().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FieldOptions_FeatureSupport().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FieldOptions_FeatureSupport, a, b);
      }
    };
    _FieldOptions_FeatureSupport.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FieldOptions_FeatureSupport.typeName = "google.protobuf.FieldOptions.FeatureSupport";
    _FieldOptions_FeatureSupport.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "edition_introduced",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 2,
      name: "edition_deprecated",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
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
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
      opt: true
    }]);
    let FieldOptions_FeatureSupport = _FieldOptions_FeatureSupport;
    const _OneofOptions = class _OneofOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OneofOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OneofOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OneofOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_OneofOptions, a, b);
      }
    };
    _OneofOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _OneofOptions.typeName = "google.protobuf.OneofOptions";
    _OneofOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
    let OneofOptions = _OneofOptions;
    const _EnumOptions = class _EnumOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnumOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnumOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnumOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_EnumOptions, a, b);
      }
    };
    _EnumOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _EnumOptions.typeName = "google.protobuf.EnumOptions";
    _EnumOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
    let EnumOptions = _EnumOptions;
    const _EnumValueOptions = class _EnumValueOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnumValueOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnumValueOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnumValueOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_EnumValueOptions, a, b);
      }
    };
    _EnumValueOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _EnumValueOptions.typeName = "google.protobuf.EnumValueOptions";
    _EnumValueOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
    let EnumValueOptions = _EnumValueOptions;
    const _ServiceOptions = class _ServiceOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ServiceOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ServiceOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ServiceOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_ServiceOptions, a, b);
      }
    };
    _ServiceOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _ServiceOptions.typeName = "google.protobuf.ServiceOptions";
    _ServiceOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
    let ServiceOptions = _ServiceOptions;
    const _MethodOptions = class _MethodOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MethodOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MethodOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MethodOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_MethodOptions, a, b);
      }
    };
    _MethodOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _MethodOptions.typeName = "google.protobuf.MethodOptions";
    _MethodOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(MethodOptions_IdempotencyLevel),
      opt: true,
      default: 0 /* IDEMPOTENCY_UNKNOWN */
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
    let MethodOptions = _MethodOptions;
    var MethodOptions_IdempotencyLevel = /* @__PURE__ */(MethodOptions_IdempotencyLevel2 => {
      MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["IDEMPOTENCY_UNKNOWN"] = 0] = "IDEMPOTENCY_UNKNOWN";
      MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["NO_SIDE_EFFECTS"] = 1] = "NO_SIDE_EFFECTS";
      MethodOptions_IdempotencyLevel2[MethodOptions_IdempotencyLevel2["IDEMPOTENT"] = 2] = "IDEMPOTENT";
      return MethodOptions_IdempotencyLevel2;
    })(MethodOptions_IdempotencyLevel || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(MethodOptions_IdempotencyLevel, "google.protobuf.MethodOptions.IdempotencyLevel", [{
      no: 0,
      name: "IDEMPOTENCY_UNKNOWN"
    }, {
      no: 1,
      name: "NO_SIDE_EFFECTS"
    }, {
      no: 2,
      name: "IDEMPOTENT"
    }]);
    const _UninterpretedOption = class _UninterpretedOption extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.UninterpretedOption.NamePart name = 2;
         */
        this.name = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UninterpretedOption().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UninterpretedOption().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UninterpretedOption().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_UninterpretedOption, a, b);
      }
    };
    _UninterpretedOption.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _UninterpretedOption.typeName = "google.protobuf.UninterpretedOption";
    _UninterpretedOption.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
    let UninterpretedOption = _UninterpretedOption;
    const _UninterpretedOption_NamePart = class _UninterpretedOption_NamePart extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UninterpretedOption_NamePart().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UninterpretedOption_NamePart().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UninterpretedOption_NamePart().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_UninterpretedOption_NamePart, a, b);
      }
    };
    _UninterpretedOption_NamePart.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _UninterpretedOption_NamePart.typeName = "google.protobuf.UninterpretedOption.NamePart";
    _UninterpretedOption_NamePart.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
    let UninterpretedOption_NamePart = _UninterpretedOption_NamePart;
    const _FeatureSet = class _FeatureSet extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FeatureSet().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FeatureSet().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FeatureSet().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FeatureSet, a, b);
      }
    };
    _FeatureSet.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FeatureSet.typeName = "google.protobuf.FeatureSet";
    _FeatureSet.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "field_presence",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FeatureSet_FieldPresence),
      opt: true
    }, {
      no: 2,
      name: "enum_type",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FeatureSet_EnumType),
      opt: true
    }, {
      no: 3,
      name: "repeated_field_encoding",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FeatureSet_RepeatedFieldEncoding),
      opt: true
    }, {
      no: 4,
      name: "utf8_validation",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FeatureSet_Utf8Validation),
      opt: true
    }, {
      no: 5,
      name: "message_encoding",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FeatureSet_MessageEncoding),
      opt: true
    }, {
      no: 6,
      name: "json_format",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FeatureSet_JsonFormat),
      opt: true
    }]);
    let FeatureSet = _FeatureSet;
    var FeatureSet_FieldPresence = /* @__PURE__ */(FeatureSet_FieldPresence2 => {
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["FIELD_PRESENCE_UNKNOWN"] = 0] = "FIELD_PRESENCE_UNKNOWN";
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["EXPLICIT"] = 1] = "EXPLICIT";
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["IMPLICIT"] = 2] = "IMPLICIT";
      FeatureSet_FieldPresence2[FeatureSet_FieldPresence2["LEGACY_REQUIRED"] = 3] = "LEGACY_REQUIRED";
      return FeatureSet_FieldPresence2;
    })(FeatureSet_FieldPresence || {});