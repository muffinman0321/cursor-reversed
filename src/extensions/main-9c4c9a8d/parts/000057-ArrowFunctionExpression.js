(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Api: () => (/* binding */Api),
      /* harmony export */Method: () => (/* binding */Method),
      /* harmony export */Mixin: () => (/* binding */Mixin)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _type_pb_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(56);
    /* harmony import */
    var _source_context_pb_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(57);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(10);
    const _Api = class _Api extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The fully qualified name of this interface, including package name
         * followed by the interface's simple name.
         *
         * @generated from field: string name = 1;
         */
        this.name = "";
        /**
         * The methods of this interface, in unspecified order.
         *
         * @generated from field: repeated google.protobuf.Method methods = 2;
         */
        this.methods = [];
        /**
         * Any metadata attached to the interface.
         *
         * @generated from field: repeated google.protobuf.Option options = 3;
         */
        this.options = [];
        /**
         * A version string for this interface. If specified, must have the form
         * `major-version.minor-version`, as in `1.10`. If the minor version is
         * omitted, it defaults to zero. If the entire version field is empty, the
         * major version is derived from the package name, as outlined below. If the
         * field is not empty, the version in the package name will be verified to be
         * consistent with what is provided here.
         *
         * The versioning schema uses [semantic
         * versioning](http://semver.org) where the major version number
         * indicates a breaking change and the minor version an additive,
         * non-breaking change. Both version numbers are signals to users
         * what to expect from different versions, and should be carefully
         * chosen based on the product plan.
         *
         * The major version is also reflected in the package name of the
         * interface, which must end in `v<major-version>`, as in
         * `google.feature.v1`. For major versions 0 and 1, the suffix can
         * be omitted. Zero major versions must only be used for
         * experimental, non-GA interfaces.
         *
         *
         * @generated from field: string version = 4;
         */
        this.version = "";
        /**
         * Included interfaces. See [Mixin][].
         *
         * @generated from field: repeated google.protobuf.Mixin mixins = 6;
         */
        this.mixins = [];
        /**
         * The source syntax of the service.
         *
         * @generated from field: google.protobuf.Syntax syntax = 7;
         */
        this.syntax = _type_pb_js__WEBPACK_IMPORTED_MODULE_1__.Syntax.PROTO2;
        _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Api().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Api().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Api().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.equals(_Api, a, b);
      }
    };
    _Api.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3;
    _Api.typeName = "google.protobuf.Api";
    _Api.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "methods",
      kind: "message",
      T: Method,
      repeated: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: _type_pb_js__WEBPACK_IMPORTED_MODULE_1__.Option,
      repeated: true
    }, {
      no: 4,
      name: "version",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: _source_context_pb_js__WEBPACK_IMPORTED_MODULE_2__.SourceContext
    }, {
      no: 6,
      name: "mixins",
      kind: "message",
      T: Mixin,
      repeated: true
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.getEnumType(_type_pb_js__WEBPACK_IMPORTED_MODULE_1__.Syntax)
    }]);
    let Api = _Api;
    const _Method = class _Method extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The simple name of this method.
         *
         * @generated from field: string name = 1;
         */
        this.name = "";
        /**
         * A URL of the input message type.
         *
         * @generated from field: string request_type_url = 2;
         */
        this.requestTypeUrl = "";
        /**
         * If true, the request is streamed.
         *
         * @generated from field: bool request_streaming = 3;
         */
        this.requestStreaming = false;
        /**
         * The URL of the output message type.
         *
         * @generated from field: string response_type_url = 4;
         */
        this.responseTypeUrl = "";
        /**
         * If true, the response is streamed.
         *
         * @generated from field: bool response_streaming = 5;
         */
        this.responseStreaming = false;
        /**
         * Any metadata attached to the method.
         *
         * @generated from field: repeated google.protobuf.Option options = 6;
         */
        this.options = [];
        /**
         * The source syntax of this method.
         *
         * @generated from field: google.protobuf.Syntax syntax = 7;
         */
        this.syntax = _type_pb_js__WEBPACK_IMPORTED_MODULE_1__.Syntax.PROTO2;
        _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Method().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Method().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Method().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.equals(_Method, a, b);
      }
    };
    _Method.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3;
    _Method.typeName = "google.protobuf.Method";
    _Method.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "request_type_url",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 3,
      name: "request_streaming",
      kind: "scalar",
      T: 8
      /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "response_type_url",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 5,
      name: "response_streaming",
      kind: "scalar",
      T: 8
      /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "options",
      kind: "message",
      T: _type_pb_js__WEBPACK_IMPORTED_MODULE_1__.Option,
      repeated: true
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.getEnumType(_type_pb_js__WEBPACK_IMPORTED_MODULE_1__.Syntax)
    }]);
    let Method = _Method;
    const _Mixin = class _Mixin extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The fully qualified name of the interface which is included.
         *
         * @generated from field: string name = 1;
         */
        this.name = "";
        /**
         * If non-empty specifies a path under which inherited HTTP paths
         * are rooted.
         *
         * @generated from field: string root = 2;
         */
        this.root = "";
        _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Mixin().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Mixin().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Mixin().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.equals(_Mixin, a, b);
      }
    };
    _Mixin.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3;
    _Mixin.typeName = "google.protobuf.Mixin";
    _Mixin.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_3__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "root",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }]);
    let Mixin = _Mixin;

    /***/
  }), (/* 56 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Enum: () => (/* binding */Enum),
      /* harmony export */EnumValue: () => (/* binding */EnumValue),
      /* harmony export */Field: () => (/* binding */Field),
      /* harmony export */Field_Cardinality: () => (/* binding */Field_Cardinality),
      /* harmony export */Field_Kind: () => (/* binding */Field_Kind),
      /* harmony export */Option: () => (/* binding */Option),
      /* harmony export */Syntax: () => (/* binding */Syntax),
      /* harmony export */Type: () => (/* binding */Type)
      /* harmony export */
    });
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(10);
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
    /* harmony import */
    var _source_context_pb_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(57);
    /* harmony import */
    var _any_pb_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(48);
    var Syntax = /* @__PURE__ */(Syntax2 => {
      Syntax2[Syntax2["PROTO2"] = 0] = "PROTO2";
      Syntax2[Syntax2["PROTO3"] = 1] = "PROTO3";
      Syntax2[Syntax2["EDITIONS"] = 2] = "EDITIONS";
      return Syntax2;
    })(Syntax || {});
    _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.setEnumType(Syntax, "google.protobuf.Syntax", [{
      no: 0,
      name: "SYNTAX_PROTO2"
    }, {
      no: 1,
      name: "SYNTAX_PROTO3"
    }, {
      no: 2,
      name: "SYNTAX_EDITIONS"
    }]);
    const _Type = class _Type extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The fully qualified message name.
         *
         * @generated from field: string name = 1;
         */
        this.name = "";
        /**
         * The list of fields.
         *
         * @generated from field: repeated google.protobuf.Field fields = 2;
         */
        this.fields = [];
        /**
         * The list of types appearing in `oneof` definitions in this type.
         *
         * @generated from field: repeated string oneofs = 3;
         */
        this.oneofs = [];
        /**
         * The protocol buffer options.
         *
         * @generated from field: repeated google.protobuf.Option options = 4;
         */
        this.options = [];
        /**
         * The source syntax.
         *
         * @generated from field: google.protobuf.Syntax syntax = 6;
         */
        this.syntax = 0 /* PROTO2 */;
        /**
         * The source edition string, only valid when syntax is SYNTAX_EDITIONS.
         *
         * @generated from field: string edition = 7;
         */
        this.edition = "";
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Type().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Type().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Type().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_Type, a, b);
      }
    };
    _Type.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _Type.typeName = "google.protobuf.Type";
    _Type.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "fields",
      kind: "message",
      T: Field,
      repeated: true
    }, {
      no: 3,
      name: "oneofs",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: _source_context_pb_js__WEBPACK_IMPORTED_MODULE_2__.SourceContext
    }, {
      no: 6,
      name: "syntax",
      kind: "enum",
      T: _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(Syntax)
    }, {
      no: 7,
      name: "edition",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }]);
    let Type = _Type;
    const _Field = class _Field extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The field type.
         *
         * @generated from field: google.protobuf.Field.Kind kind = 1;
         */
        this.kind = 0 /* TYPE_UNKNOWN */;
        /**
         * The field cardinality.
         *
         * @generated from field: google.protobuf.Field.Cardinality cardinality = 2;
         */
        this.cardinality = 0 /* UNKNOWN */;
        /**
         * The field number.
         *
         * @generated from field: int32 number = 3;
         */
        this.number = 0;
        /**
         * The field name.
         *
         * @generated from field: string name = 4;
         */
        this.name = "";
        /**
         * The field type URL, without the scheme, for message or enumeration
         * types. Example: `"type.googleapis.com/google.protobuf.Timestamp"`.
         *
         * @generated from field: string type_url = 6;
         */
        this.typeUrl = "";
        /**
         * The index of the field type in `Type.oneofs`, for message or enumeration
         * types. The first type has index 1; zero means the type is not in the list.
         *
         * @generated from field: int32 oneof_index = 7;
         */
        this.oneofIndex = 0;
        /**
         * Whether to use alternative packed wire representation.
         *
         * @generated from field: bool packed = 8;
         */
        this.packed = false;
        /**
         * The protocol buffer options.
         *
         * @generated from field: repeated google.protobuf.Option options = 9;
         */
        this.options = [];
        /**
         * The field JSON name.
         *
         * @generated from field: string json_name = 10;
         */
        this.jsonName = "";
        /**
         * The string value of the default value of this field. Proto2 syntax only.
         *
         * @generated from field: string default_value = 11;
         */
        this.defaultValue = "";
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Field().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Field().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Field().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_Field, a, b);
      }
    };
    _Field.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _Field.typeName = "google.protobuf.Field";
    _Field.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(Field_Kind)
    }, {
      no: 2,
      name: "cardinality",
      kind: "enum",
      T: _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(Field_Cardinality)
    }, {
      no: 3,
      name: "number",
      kind: "scalar",
      T: 5
      /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 6,
      name: "type_url",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 7,
      name: "oneof_index",
      kind: "scalar",
      T: 5
      /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "packed",
      kind: "scalar",
      T: 8
      /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }, {
      no: 10,
      name: "json_name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 11,
      name: "default_value",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }]);
    let Field = _Field;
    var Field_Kind = /* @__PURE__ */(Field_Kind2 => {
      Field_Kind2[Field_Kind2["TYPE_UNKNOWN"] = 0] = "TYPE_UNKNOWN";
      Field_Kind2[Field_Kind2["TYPE_DOUBLE"] = 1] = "TYPE_DOUBLE";
      Field_Kind2[Field_Kind2["TYPE_FLOAT"] = 2] = "TYPE_FLOAT";
      Field_Kind2[Field_Kind2["TYPE_INT64"] = 3] = "TYPE_INT64";
      Field_Kind2[Field_Kind2["TYPE_UINT64"] = 4] = "TYPE_UINT64";
      Field_Kind2[Field_Kind2["TYPE_INT32"] = 5] = "TYPE_INT32";
      Field_Kind2[Field_Kind2["TYPE_FIXED64"] = 6] = "TYPE_FIXED64";
      Field_Kind2[Field_Kind2["TYPE_FIXED32"] = 7] = "TYPE_FIXED32";
      Field_Kind2[Field_Kind2["TYPE_BOOL"] = 8] = "TYPE_BOOL";
      Field_Kind2[Field_Kind2["TYPE_STRING"] = 9] = "TYPE_STRING";
      Field_Kind2[Field_Kind2["TYPE_GROUP"] = 10] = "TYPE_GROUP";
      Field_Kind2[Field_Kind2["TYPE_MESSAGE"] = 11] = "TYPE_MESSAGE";
      Field_Kind2[Field_Kind2["TYPE_BYTES"] = 12] = "TYPE_BYTES";
      Field_Kind2[Field_Kind2["TYPE_UINT32"] = 13] = "TYPE_UINT32";
      Field_Kind2[Field_Kind2["TYPE_ENUM"] = 14] = "TYPE_ENUM";
      Field_Kind2[Field_Kind2["TYPE_SFIXED32"] = 15] = "TYPE_SFIXED32";
      Field_Kind2[Field_Kind2["TYPE_SFIXED64"] = 16] = "TYPE_SFIXED64";
      Field_Kind2[Field_Kind2["TYPE_SINT32"] = 17] = "TYPE_SINT32";
      Field_Kind2[Field_Kind2["TYPE_SINT64"] = 18] = "TYPE_SINT64";
      return Field_Kind2;
    })(Field_Kind || {});
    _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.setEnumType(Field_Kind, "google.protobuf.Field.Kind", [{
      no: 0,
      name: "TYPE_UNKNOWN"
    }, {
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
    var Field_Cardinality = /* @__PURE__ */(Field_Cardinality2 => {
      Field_Cardinality2[Field_Cardinality2["UNKNOWN"] = 0] = "UNKNOWN";
      Field_Cardinality2[Field_Cardinality2["OPTIONAL"] = 1] = "OPTIONAL";
      Field_Cardinality2[Field_Cardinality2["REQUIRED"] = 2] = "REQUIRED";
      Field_Cardinality2[Field_Cardinality2["REPEATED"] = 3] = "REPEATED";
      return Field_Cardinality2;
    })(Field_Cardinality || {});
    _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.setEnumType(Field_Cardinality, "google.protobuf.Field.Cardinality", [{
      no: 0,
      name: "CARDINALITY_UNKNOWN"
    }, {
      no: 1,
      name: "CARDINALITY_OPTIONAL"
    }, {
      no: 2,
      name: "CARDINALITY_REQUIRED"
    }, {
      no: 3,
      name: "CARDINALITY_REPEATED"
    }]);
    const _Enum = class _Enum extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * Enum type name.
         *
         * @generated from field: string name = 1;
         */
        this.name = "";
        /**
         * Enum value definitions.
         *
         * @generated from field: repeated google.protobuf.EnumValue enumvalue = 2;
         */
        this.enumvalue = [];
        /**
         * Protocol buffer options.
         *
         * @generated from field: repeated google.protobuf.Option options = 3;
         */
        this.options = [];
        /**
         * The source syntax.
         *
         * @generated from field: google.protobuf.Syntax syntax = 5;
         */
        this.syntax = 0 /* PROTO2 */;
        /**
         * The source edition string, only valid when syntax is SYNTAX_EDITIONS.
         *
         * @generated from field: string edition = 6;
         */
        this.edition = "";
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Enum().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Enum().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Enum().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_Enum, a, b);
      }
    };
    _Enum.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _Enum.typeName = "google.protobuf.Enum";
    _Enum.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enumvalue",
      kind: "message",
      T: EnumValue,
      repeated: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }, {
      no: 4,
      name: "source_context",
      kind: "message",
      T: _source_context_pb_js__WEBPACK_IMPORTED_MODULE_2__.SourceContext
    }, {
      no: 5,
      name: "syntax",
      kind: "enum",
      T: _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(Syntax)
    }, {
      no: 6,
      name: "edition",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }]);
    let Enum = _Enum;
    const _EnumValue = class _EnumValue extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * Enum value name.
         *
         * @generated from field: string name = 1;
         */
        this.name = "";
        /**
         * Enum value number.
         *
         * @generated from field: int32 number = 2;
         */
        this.number = 0;
        /**
         * Protocol buffer options.
         *
         * @generated from field: repeated google.protobuf.Option options = 3;
         */
        this.options = [];
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnumValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnumValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnumValue().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_EnumValue, a, b);
      }
    };
    _EnumValue.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _EnumValue.typeName = "google.protobuf.EnumValue";
    _EnumValue.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "number",
      kind: "scalar",
      T: 5
      /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }]);
    let EnumValue = _EnumValue;
    const _Option = class _Option extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The option's name. For protobuf built-in options (options defined in
         * descriptor.proto), this is the short name. For example, `"map_entry"`.
         * For custom options, it should be the fully-qualified name. For example,
         * `"google.api.http"`.
         *
         * @generated from field: string name = 1;
         */
        this.name = "";
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Option().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Option().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Option().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_Option, a, b);
      }
    };
    _Option.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _Option.typeName = "google.protobuf.Option";
    _Option.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: _any_pb_js__WEBPACK_IMPORTED_MODULE_3__.Any
    }]);
    let Option = _Option;

    /***/
  }), (/* 57 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */SourceContext: () => (/* binding */SourceContext)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
    const _SourceContext = class _SourceContext extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The path-qualified name of the .proto file that contained the associated
         * protobuf element.  For example: `"google/protobuf/source_context.proto"`.
         *
         * @generated from field: string file_name = 1;
         */
        this.fileName = "";
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SourceContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SourceContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SourceContext().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_SourceContext, a, b);
      }
    };
    _SourceContext.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _SourceContext.typeName = "google.protobuf.SourceContext";
    _SourceContext.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }]);
    let SourceContext = _SourceContext;

    /***/
  }