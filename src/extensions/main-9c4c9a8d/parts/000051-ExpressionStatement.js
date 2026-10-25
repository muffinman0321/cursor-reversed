__webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */DescriptorProto: () => (/* binding */DescriptorProto),
      /* harmony export */DescriptorProto_ExtensionRange: () => (/* binding */DescriptorProto_ExtensionRange),
      /* harmony export */DescriptorProto_ReservedRange: () => (/* binding */DescriptorProto_ReservedRange),
      /* harmony export */Edition: () => (/* binding */Edition),
      /* harmony export */EnumDescriptorProto: () => (/* binding */EnumDescriptorProto),
      /* harmony export */EnumDescriptorProto_EnumReservedRange: () => (/* binding */EnumDescriptorProto_EnumReservedRange),
      /* harmony export */EnumOptions: () => (/* binding */EnumOptions),
      /* harmony export */EnumValueDescriptorProto: () => (/* binding */EnumValueDescriptorProto),
      /* harmony export */EnumValueOptions: () => (/* binding */EnumValueOptions),
      /* harmony export */ExtensionRangeOptions: () => (/* binding */ExtensionRangeOptions),
      /* harmony export */ExtensionRangeOptions_Declaration: () => (/* binding */ExtensionRangeOptions_Declaration),
      /* harmony export */ExtensionRangeOptions_VerificationState: () => (/* binding */ExtensionRangeOptions_VerificationState),
      /* harmony export */FeatureSet: () => (/* binding */FeatureSet),
      /* harmony export */FeatureSetDefaults: () => (/* binding */FeatureSetDefaults),
      /* harmony export */FeatureSetDefaults_FeatureSetEditionDefault: () => (/* binding */FeatureSetDefaults_FeatureSetEditionDefault),
      /* harmony export */FeatureSet_EnumType: () => (/* binding */FeatureSet_EnumType),
      /* harmony export */FeatureSet_FieldPresence: () => (/* binding */FeatureSet_FieldPresence),
      /* harmony export */FeatureSet_JsonFormat: () => (/* binding */FeatureSet_JsonFormat),
      /* harmony export */FeatureSet_MessageEncoding: () => (/* binding */FeatureSet_MessageEncoding),
      /* harmony export */FeatureSet_RepeatedFieldEncoding: () => (/* binding */FeatureSet_RepeatedFieldEncoding),
      /* harmony export */FeatureSet_Utf8Validation: () => (/* binding */FeatureSet_Utf8Validation),
      /* harmony export */FieldDescriptorProto: () => (/* binding */FieldDescriptorProto),
      /* harmony export */FieldDescriptorProto_Label: () => (/* binding */FieldDescriptorProto_Label),
      /* harmony export */FieldDescriptorProto_Type: () => (/* binding */FieldDescriptorProto_Type),
      /* harmony export */FieldOptions: () => (/* binding */FieldOptions),
      /* harmony export */FieldOptions_CType: () => (/* binding */FieldOptions_CType),
      /* harmony export */FieldOptions_EditionDefault: () => (/* binding */FieldOptions_EditionDefault),
      /* harmony export */FieldOptions_FeatureSupport: () => (/* binding */FieldOptions_FeatureSupport),
      /* harmony export */FieldOptions_JSType: () => (/* binding */FieldOptions_JSType),
      /* harmony export */FieldOptions_OptionRetention: () => (/* binding */FieldOptions_OptionRetention),
      /* harmony export */FieldOptions_OptionTargetType: () => (/* binding */FieldOptions_OptionTargetType),
      /* harmony export */FileDescriptorProto: () => (/* binding */FileDescriptorProto),
      /* harmony export */FileDescriptorSet: () => (/* binding */FileDescriptorSet),
      /* harmony export */FileOptions: () => (/* binding */FileOptions),
      /* harmony export */FileOptions_OptimizeMode: () => (/* binding */FileOptions_OptimizeMode),
      /* harmony export */GeneratedCodeInfo: () => (/* binding */GeneratedCodeInfo),
      /* harmony export */GeneratedCodeInfo_Annotation: () => (/* binding */GeneratedCodeInfo_Annotation),
      /* harmony export */GeneratedCodeInfo_Annotation_Semantic: () => (/* binding */GeneratedCodeInfo_Annotation_Semantic),
      /* harmony export */MessageOptions: () => (/* binding */MessageOptions),
      /* harmony export */MethodDescriptorProto: () => (/* binding */MethodDescriptorProto),
      /* harmony export */MethodOptions: () => (/* binding */MethodOptions),
      /* harmony export */MethodOptions_IdempotencyLevel: () => (/* binding */MethodOptions_IdempotencyLevel),
      /* harmony export */OneofDescriptorProto: () => (/* binding */OneofDescriptorProto),
      /* harmony export */OneofOptions: () => (/* binding */OneofOptions),
      /* harmony export */ServiceDescriptorProto: () => (/* binding */ServiceDescriptorProto),
      /* harmony export */ServiceOptions: () => (/* binding */ServiceOptions),
      /* harmony export */SourceCodeInfo: () => (/* binding */SourceCodeInfo),
      /* harmony export */SourceCodeInfo_Location: () => (/* binding */SourceCodeInfo_Location),
      /* harmony export */UninterpretedOption: () => (/* binding */UninterpretedOption),
      /* harmony export */UninterpretedOption_NamePart: () => (/* binding */UninterpretedOption_NamePart)
      /* harmony export */
    });
    /* harmony import */
    var _proto2_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(34);
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
    var Edition = /* @__PURE__ */(Edition2 => {
      Edition2[Edition2["EDITION_UNKNOWN"] = 0] = "EDITION_UNKNOWN";
      Edition2[Edition2["EDITION_LEGACY"] = 900] = "EDITION_LEGACY";
      Edition2[Edition2["EDITION_PROTO2"] = 998] = "EDITION_PROTO2";
      Edition2[Edition2["EDITION_PROTO3"] = 999] = "EDITION_PROTO3";
      Edition2[Edition2["EDITION_2023"] = 1e3] = "EDITION_2023";
      Edition2[Edition2["EDITION_2024"] = 1001] = "EDITION_2024";
      Edition2[Edition2["EDITION_1_TEST_ONLY"] = 1] = "EDITION_1_TEST_ONLY";
      Edition2[Edition2["EDITION_2_TEST_ONLY"] = 2] = "EDITION_2_TEST_ONLY";
      Edition2[Edition2["EDITION_99997_TEST_ONLY"] = 99997] = "EDITION_99997_TEST_ONLY";
      Edition2[Edition2["EDITION_99998_TEST_ONLY"] = 99998] = "EDITION_99998_TEST_ONLY";
      Edition2[Edition2["EDITION_99999_TEST_ONLY"] = 99999] = "EDITION_99999_TEST_ONLY";
      Edition2[Edition2["EDITION_MAX"] = 2147483647] = "EDITION_MAX";
      return Edition2;
    })(Edition || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(Edition, "google.protobuf.Edition", [{
      no: 0,
      name: "EDITION_UNKNOWN"
    }, {
      no: 900,
      name: "EDITION_LEGACY"
    }, {
      no: 998,
      name: "EDITION_PROTO2"
    }, {
      no: 999,
      name: "EDITION_PROTO3"
    }, {
      no: 1e3,
      name: "EDITION_2023"
    }, {
      no: 1001,
      name: "EDITION_2024"
    }, {
      no: 1,
      name: "EDITION_1_TEST_ONLY"
    }, {
      no: 2,
      name: "EDITION_2_TEST_ONLY"
    }, {
      no: 99997,
      name: "EDITION_99997_TEST_ONLY"
    }, {
      no: 99998,
      name: "EDITION_99998_TEST_ONLY"
    }, {
      no: 99999,
      name: "EDITION_99999_TEST_ONLY"
    }, {
      no: 2147483647,
      name: "EDITION_MAX"
    }]);
    const _FileDescriptorSet = class _FileDescriptorSet extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.FileDescriptorProto file = 1;
         */
        this.file = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FileDescriptorSet().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FileDescriptorSet().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FileDescriptorSet().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FileDescriptorSet, a, b);
      }
    };
    _FileDescriptorSet.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FileDescriptorSet.typeName = "google.protobuf.FileDescriptorSet";
    _FileDescriptorSet.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "message",
      T: FileDescriptorProto,
      repeated: true
    }]);
    let FileDescriptorSet = _FileDescriptorSet;
    const _FileDescriptorProto = class _FileDescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * Names of files imported by this file.
         *
         * @generated from field: repeated string dependency = 3;
         */
        this.dependency = [];
        /**
         * Indexes of the public imported files in the dependency list above.
         *
         * @generated from field: repeated int32 public_dependency = 10;
         */
        this.publicDependency = [];
        /**
         * Indexes of the weak imported files in the dependency list.
         * For Google-internal migration only. Do not use.
         *
         * @generated from field: repeated int32 weak_dependency = 11;
         */
        this.weakDependency = [];
        /**
         * All top-level definitions in this file.
         *
         * @generated from field: repeated google.protobuf.DescriptorProto message_type = 4;
         */
        this.messageType = [];
        /**
         * @generated from field: repeated google.protobuf.EnumDescriptorProto enum_type = 5;
         */
        this.enumType = [];
        /**
         * @generated from field: repeated google.protobuf.ServiceDescriptorProto service = 6;
         */
        this.service = [];
        /**
         * @generated from field: repeated google.protobuf.FieldDescriptorProto extension = 7;
         */
        this.extension = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FileDescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FileDescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FileDescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FileDescriptorProto, a, b);
      }
    };
    _FileDescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FileDescriptorProto.typeName = "google.protobuf.FileDescriptorProto";
    _FileDescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "package",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "dependency",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 10,
      name: "public_dependency",
      kind: "scalar",
      T: 5,
      repeated: true
    }, {
      no: 11,
      name: "weak_dependency",
      kind: "scalar",
      T: 5,
      repeated: true
    }, {
      no: 4,
      name: "message_type",
      kind: "message",
      T: DescriptorProto,
      repeated: true
    }, {
      no: 5,
      name: "enum_type",
      kind: "message",
      T: EnumDescriptorProto,
      repeated: true
    }, {
      no: 6,
      name: "service",
      kind: "message",
      T: ServiceDescriptorProto,
      repeated: true
    }, {
      no: 7,
      name: "extension",
      kind: "message",
      T: FieldDescriptorProto,
      repeated: true
    }, {
      no: 8,
      name: "options",
      kind: "message",
      T: FileOptions,
      opt: true
    }, {
      no: 9,
      name: "source_code_info",
      kind: "message",
      T: SourceCodeInfo,
      opt: true
    }, {
      no: 12,
      name: "syntax",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 14,
      name: "edition",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
      opt: true
    }]);
    let FileDescriptorProto = _FileDescriptorProto;
    const _DescriptorProto = class _DescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.FieldDescriptorProto field = 2;
         */
        this.field = [];
        /**
         * @generated from field: repeated google.protobuf.FieldDescriptorProto extension = 6;
         */
        this.extension = [];
        /**
         * @generated from field: repeated google.protobuf.DescriptorProto nested_type = 3;
         */
        this.nestedType = [];
        /**
         * @generated from field: repeated google.protobuf.EnumDescriptorProto enum_type = 4;
         */
        this.enumType = [];
        /**
         * @generated from field: repeated google.protobuf.DescriptorProto.ExtensionRange extension_range = 5;
         */
        this.extensionRange = [];
        /**
         * @generated from field: repeated google.protobuf.OneofDescriptorProto oneof_decl = 8;
         */
        this.oneofDecl = [];
        /**
         * @generated from field: repeated google.protobuf.DescriptorProto.ReservedRange reserved_range = 9;
         */
        this.reservedRange = [];
        /**
         * Reserved field names, which may not be used by fields in the same message.
         * A given name may only be reserved once.
         *
         * @generated from field: repeated string reserved_name = 10;
         */
        this.reservedName = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_DescriptorProto, a, b);
      }
    };
    _DescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _DescriptorProto.typeName = "google.protobuf.DescriptorProto";
    _DescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "field",
      kind: "message",
      T: FieldDescriptorProto,
      repeated: true
    }, {
      no: 6,
      name: "extension",
      kind: "message",
      T: FieldDescriptorProto,
      repeated: true
    }, {
      no: 3,
      name: "nested_type",
      kind: "message",
      T: _DescriptorProto,
      repeated: true
    }, {
      no: 4,
      name: "enum_type",
      kind: "message",
      T: EnumDescriptorProto,
      repeated: true
    }, {
      no: 5,
      name: "extension_range",
      kind: "message",
      T: DescriptorProto_ExtensionRange,
      repeated: true
    }, {
      no: 8,
      name: "oneof_decl",
      kind: "message",
      T: OneofDescriptorProto,
      repeated: true
    }, {
      no: 7,
      name: "options",
      kind: "message",
      T: MessageOptions,
      opt: true
    }, {
      no: 9,
      name: "reserved_range",
      kind: "message",
      T: DescriptorProto_ReservedRange,
      repeated: true
    }, {
      no: 10,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    let DescriptorProto = _DescriptorProto;
    const _DescriptorProto_ExtensionRange = class _DescriptorProto_ExtensionRange extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DescriptorProto_ExtensionRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DescriptorProto_ExtensionRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DescriptorProto_ExtensionRange().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_DescriptorProto_ExtensionRange, a, b);
      }
    };
    _DescriptorProto_ExtensionRange.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _DescriptorProto_ExtensionRange.typeName = "google.protobuf.DescriptorProto.ExtensionRange";
    _DescriptorProto_ExtensionRange.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "start",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "end",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: ExtensionRangeOptions,
      opt: true
    }]);
    let DescriptorProto_ExtensionRange = _DescriptorProto_ExtensionRange;
    const _DescriptorProto_ReservedRange = class _DescriptorProto_ReservedRange extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DescriptorProto_ReservedRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DescriptorProto_ReservedRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DescriptorProto_ReservedRange().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_DescriptorProto_ReservedRange, a, b);
      }
    };
    _DescriptorProto_ReservedRange.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _DescriptorProto_ReservedRange.typeName = "google.protobuf.DescriptorProto.ReservedRange";
    _DescriptorProto_ReservedRange.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "start",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "end",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    let DescriptorProto_ReservedRange = _DescriptorProto_ReservedRange;
    const _ExtensionRangeOptions = class _ExtensionRangeOptions extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The parser stores options it doesn't recognize here. See above.
         *
         * @generated from field: repeated google.protobuf.UninterpretedOption uninterpreted_option = 999;
         */
        this.uninterpretedOption = [];
        /**
         * For external users: DO NOT USE. We are in the process of open sourcing
         * extension declaration and executing internal cleanups before it can be
         * used externally.
         *
         * @generated from field: repeated google.protobuf.ExtensionRangeOptions.Declaration declaration = 2;
         */
        this.declaration = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ExtensionRangeOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ExtensionRangeOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ExtensionRangeOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_ExtensionRangeOptions, a, b);
      }
    };
    _ExtensionRangeOptions.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _ExtensionRangeOptions.typeName = "google.protobuf.ExtensionRangeOptions";
    _ExtensionRangeOptions.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 999,
      name: "uninterpreted_option",
      kind: "message",
      T: UninterpretedOption,
      repeated: true
    }, {
      no: 2,
      name: "declaration",
      kind: "message",
      T: ExtensionRangeOptions_Declaration,
      repeated: true
    }, {
      no: 50,
      name: "features",
      kind: "message",
      T: FeatureSet,
      opt: true
    }, {
      no: 3,
      name: "verification",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(ExtensionRangeOptions_VerificationState),
      opt: true,
      default: 1 /* UNVERIFIED */
    }]);
    let ExtensionRangeOptions = _ExtensionRangeOptions;
    var ExtensionRangeOptions_VerificationState = /* @__PURE__ */(ExtensionRangeOptions_VerificationState2 => {
      ExtensionRangeOptions_VerificationState2[ExtensionRangeOptions_VerificationState2["DECLARATION"] = 0] = "DECLARATION";
      ExtensionRangeOptions_VerificationState2[ExtensionRangeOptions_VerificationState2["UNVERIFIED"] = 1] = "UNVERIFIED";
      return ExtensionRangeOptions_VerificationState2;
    })(ExtensionRangeOptions_VerificationState || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(ExtensionRangeOptions_VerificationState, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
      no: 0,
      name: "DECLARATION"
    }, {
      no: 1,
      name: "UNVERIFIED"
    }]);
    const _ExtensionRangeOptions_Declaration = class _ExtensionRangeOptions_Declaration extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ExtensionRangeOptions_Declaration().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ExtensionRangeOptions_Declaration().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ExtensionRangeOptions_Declaration().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_ExtensionRangeOptions_Declaration, a, b);
      }
    };
    _ExtensionRangeOptions_Declaration.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _ExtensionRangeOptions_Declaration.typeName = "google.protobuf.ExtensionRangeOptions.Declaration";
    _ExtensionRangeOptions_Declaration.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "number",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "full_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "reserved",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 6,
      name: "repeated",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    let ExtensionRangeOptions_Declaration = _ExtensionRangeOptions_Declaration;
    const _FieldDescriptorProto = class _FieldDescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FieldDescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FieldDescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FieldDescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FieldDescriptorProto, a, b);
      }
    };
    _FieldDescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FieldDescriptorProto.typeName = "google.protobuf.FieldDescriptorProto";
    _FieldDescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "number",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "label",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FieldDescriptorProto_Label),
      opt: true
    }, {
      no: 5,
      name: "type",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(FieldDescriptorProto_Type),
      opt: true
    }, {
      no: 6,
      name: "type_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "extendee",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 7,
      name: "default_value",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "oneof_index",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 10,
      name: "json_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 8,
      name: "options",
      kind: "message",
      T: FieldOptions,
      opt: true
    }, {
      no: 17,
      name: "proto3_optional",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    let FieldDescriptorProto = _FieldDescriptorProto;
    var FieldDescriptorProto_Type = /* @__PURE__ */(FieldDescriptorProto_Type2 => {
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["DOUBLE"] = 1] = "DOUBLE";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["FLOAT"] = 2] = "FLOAT";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["INT64"] = 3] = "INT64";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["UINT64"] = 4] = "UINT64";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["INT32"] = 5] = "INT32";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["FIXED64"] = 6] = "FIXED64";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["FIXED32"] = 7] = "FIXED32";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["BOOL"] = 8] = "BOOL";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["STRING"] = 9] = "STRING";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["GROUP"] = 10] = "GROUP";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["MESSAGE"] = 11] = "MESSAGE";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["BYTES"] = 12] = "BYTES";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["UINT32"] = 13] = "UINT32";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["ENUM"] = 14] = "ENUM";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SFIXED32"] = 15] = "SFIXED32";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SFIXED64"] = 16] = "SFIXED64";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SINT32"] = 17] = "SINT32";
      FieldDescriptorProto_Type2[FieldDescriptorProto_Type2["SINT64"] = 18] = "SINT64";
      return FieldDescriptorProto_Type2;
    })(FieldDescriptorProto_Type || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FieldDescriptorProto_Type, "google.protobuf.FieldDescriptorProto.Type", [{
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
    var FieldDescriptorProto_Label = /* @__PURE__ */(FieldDescriptorProto_Label2 => {
      FieldDescriptorProto_Label2[FieldDescriptorProto_Label2["OPTIONAL"] = 1] = "OPTIONAL";
      FieldDescriptorProto_Label2[FieldDescriptorProto_Label2["REPEATED"] = 3] = "REPEATED";
      FieldDescriptorProto_Label2[FieldDescriptorProto_Label2["REQUIRED"] = 2] = "REQUIRED";
      return FieldDescriptorProto_Label2;
    })(FieldDescriptorProto_Label || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FieldDescriptorProto_Label, "google.protobuf.FieldDescriptorProto.Label", [{
      no: 1,
      name: "LABEL_OPTIONAL"
    }, {
      no: 3,
      name: "LABEL_REPEATED"
    }, {
      no: 2,
      name: "LABEL_REQUIRED"
    }]);
    const _OneofDescriptorProto = class _OneofDescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OneofDescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OneofDescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OneofDescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_OneofDescriptorProto, a, b);
      }
    };
    _OneofDescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _OneofDescriptorProto.typeName = "google.protobuf.OneofDescriptorProto";
    _OneofDescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "options",
      kind: "message",
      T: OneofOptions,
      opt: true
    }]);
    let OneofDescriptorProto = _OneofDescriptorProto;
    const _EnumDescriptorProto = class _EnumDescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.EnumValueDescriptorProto value = 2;
         */
        this.value = [];
        /**
         * Range of reserved numeric values. Reserved numeric values may not be used
         * by enum values in the same enum declaration. Reserved ranges may not
         * overlap.
         *
         * @generated from field: repeated google.protobuf.EnumDescriptorProto.EnumReservedRange reserved_range = 4;
         */
        this.reservedRange = [];
        /**
         * Reserved enum value names, which may not be reused. A given name may only
         * be reserved once.
         *
         * @generated from field: repeated string reserved_name = 5;
         */
        this.reservedName = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnumDescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnumDescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnumDescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_EnumDescriptorProto, a, b);
      }
    };
    _EnumDescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _EnumDescriptorProto.typeName = "google.protobuf.EnumDescriptorProto";
    _EnumDescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: EnumValueDescriptorProto,
      repeated: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: EnumOptions,
      opt: true
    }, {
      no: 4,
      name: "reserved_range",
      kind: "message",
      T: EnumDescriptorProto_EnumReservedRange,
      repeated: true
    }, {
      no: 5,
      name: "reserved_name",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    let EnumDescriptorProto = _EnumDescriptorProto;
    const _EnumDescriptorProto_EnumReservedRange = class _EnumDescriptorProto_EnumReservedRange extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnumDescriptorProto_EnumReservedRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnumDescriptorProto_EnumReservedRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnumDescriptorProto_EnumReservedRange().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_EnumDescriptorProto_EnumReservedRange, a, b);
      }
    };
    _EnumDescriptorProto_EnumReservedRange.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _EnumDescriptorProto_EnumReservedRange.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange";
    _EnumDescriptorProto_EnumReservedRange.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "start",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "end",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    let EnumDescriptorProto_EnumReservedRange = _EnumDescriptorProto_EnumReservedRange;
    const _EnumValueDescriptorProto = class _EnumValueDescriptorProto extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnumValueDescriptorProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnumValueDescriptorProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnumValueDescriptorProto().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_EnumValueDescriptorProto, a, b);
      }
    };
    _EnumValueDescriptorProto.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _EnumValueDescriptorProto.typeName = "google.protobuf.EnumValueDescriptorProto";
    _EnumValueDescriptorProto.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "number",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: EnumValueOptions,
      opt: true
    }]);
    let EnumValueDescriptorProto = _EnumValueDescriptorProto;