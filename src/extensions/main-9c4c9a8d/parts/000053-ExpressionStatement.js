_proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FeatureSet_FieldPresence, "google.protobuf.FeatureSet.FieldPresence", [{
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
    var FeatureSet_EnumType = /* @__PURE__ */(FeatureSet_EnumType2 => {
      FeatureSet_EnumType2[FeatureSet_EnumType2["ENUM_TYPE_UNKNOWN"] = 0] = "ENUM_TYPE_UNKNOWN";
      FeatureSet_EnumType2[FeatureSet_EnumType2["OPEN"] = 1] = "OPEN";
      FeatureSet_EnumType2[FeatureSet_EnumType2["CLOSED"] = 2] = "CLOSED";
      return FeatureSet_EnumType2;
    })(FeatureSet_EnumType || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FeatureSet_EnumType, "google.protobuf.FeatureSet.EnumType", [{
      no: 0,
      name: "ENUM_TYPE_UNKNOWN"
    }, {
      no: 1,
      name: "OPEN"
    }, {
      no: 2,
      name: "CLOSED"
    }]);
    var FeatureSet_RepeatedFieldEncoding = /* @__PURE__ */(FeatureSet_RepeatedFieldEncoding2 => {
      FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["REPEATED_FIELD_ENCODING_UNKNOWN"] = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN";
      FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["PACKED"] = 1] = "PACKED";
      FeatureSet_RepeatedFieldEncoding2[FeatureSet_RepeatedFieldEncoding2["EXPANDED"] = 2] = "EXPANDED";
      return FeatureSet_RepeatedFieldEncoding2;
    })(FeatureSet_RepeatedFieldEncoding || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FeatureSet_RepeatedFieldEncoding, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
      no: 0,
      name: "REPEATED_FIELD_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "PACKED"
    }, {
      no: 2,
      name: "EXPANDED"
    }]);
    var FeatureSet_Utf8Validation = /* @__PURE__ */(FeatureSet_Utf8Validation2 => {
      FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["UTF8_VALIDATION_UNKNOWN"] = 0] = "UTF8_VALIDATION_UNKNOWN";
      FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["VERIFY"] = 2] = "VERIFY";
      FeatureSet_Utf8Validation2[FeatureSet_Utf8Validation2["NONE"] = 3] = "NONE";
      return FeatureSet_Utf8Validation2;
    })(FeatureSet_Utf8Validation || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FeatureSet_Utf8Validation, "google.protobuf.FeatureSet.Utf8Validation", [{
      no: 0,
      name: "UTF8_VALIDATION_UNKNOWN"
    }, {
      no: 2,
      name: "VERIFY"
    }, {
      no: 3,
      name: "NONE"
    }]);
    var FeatureSet_MessageEncoding = /* @__PURE__ */(FeatureSet_MessageEncoding2 => {
      FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["MESSAGE_ENCODING_UNKNOWN"] = 0] = "MESSAGE_ENCODING_UNKNOWN";
      FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["LENGTH_PREFIXED"] = 1] = "LENGTH_PREFIXED";
      FeatureSet_MessageEncoding2[FeatureSet_MessageEncoding2["DELIMITED"] = 2] = "DELIMITED";
      return FeatureSet_MessageEncoding2;
    })(FeatureSet_MessageEncoding || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FeatureSet_MessageEncoding, "google.protobuf.FeatureSet.MessageEncoding", [{
      no: 0,
      name: "MESSAGE_ENCODING_UNKNOWN"
    }, {
      no: 1,
      name: "LENGTH_PREFIXED"
    }, {
      no: 2,
      name: "DELIMITED"
    }]);
    var FeatureSet_JsonFormat = /* @__PURE__ */(FeatureSet_JsonFormat2 => {
      FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["JSON_FORMAT_UNKNOWN"] = 0] = "JSON_FORMAT_UNKNOWN";
      FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["ALLOW"] = 1] = "ALLOW";
      FeatureSet_JsonFormat2[FeatureSet_JsonFormat2["LEGACY_BEST_EFFORT"] = 2] = "LEGACY_BEST_EFFORT";
      return FeatureSet_JsonFormat2;
    })(FeatureSet_JsonFormat || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(FeatureSet_JsonFormat, "google.protobuf.FeatureSet.JsonFormat", [{
      no: 0,
      name: "JSON_FORMAT_UNKNOWN"
    }, {
      no: 1,
      name: "ALLOW"
    }, {
      no: 2,
      name: "LEGACY_BEST_EFFORT"
    }]);
    const _FeatureSetDefaults = class _FeatureSetDefaults extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault defaults = 1;
         */
        this.defaults = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FeatureSetDefaults().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FeatureSetDefaults().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FeatureSetDefaults().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FeatureSetDefaults, a, b);
      }
    };
    _FeatureSetDefaults.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FeatureSetDefaults.typeName = "google.protobuf.FeatureSetDefaults";
    _FeatureSetDefaults.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "defaults",
      kind: "message",
      T: FeatureSetDefaults_FeatureSetEditionDefault,
      repeated: true
    }, {
      no: 4,
      name: "minimum_edition",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
      opt: true
    }, {
      no: 5,
      name: "maximum_edition",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
      opt: true
    }]);
    let FeatureSetDefaults = _FeatureSetDefaults;
    const _FeatureSetDefaults_FeatureSetEditionDefault = class _FeatureSetDefaults_FeatureSetEditionDefault extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FeatureSetDefaults_FeatureSetEditionDefault().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FeatureSetDefaults_FeatureSetEditionDefault().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FeatureSetDefaults_FeatureSetEditionDefault().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_FeatureSetDefaults_FeatureSetEditionDefault, a, b);
      }
    };
    _FeatureSetDefaults_FeatureSetEditionDefault.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _FeatureSetDefaults_FeatureSetEditionDefault.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault";
    _FeatureSetDefaults_FeatureSetEditionDefault.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 3,
      name: "edition",
      kind: "enum",
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(Edition),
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
    let FeatureSetDefaults_FeatureSetEditionDefault = _FeatureSetDefaults_FeatureSetEditionDefault;
    const _SourceCodeInfo = class _SourceCodeInfo extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * A Location identifies a piece of source code in a .proto file which
         * corresponds to a particular definition.  This information is intended
         * to be useful to IDEs, code indexers, documentation generators, and similar
         * tools.
         *
         * For example, say we have a file like:
         *   message Foo {
         *     optional string foo = 1;
         *   }
         * Let's look at just the field definition:
         *   optional string foo = 1;
         *   ^       ^^     ^^  ^  ^^^
         *   a       bc     de  f  ghi
         * We have the following locations:
         *   span   path               represents
         *   [a,i)  [ 4, 0, 2, 0 ]     The whole field definition.
         *   [a,b)  [ 4, 0, 2, 0, 4 ]  The label (optional).
         *   [c,d)  [ 4, 0, 2, 0, 5 ]  The type (string).
         *   [e,f)  [ 4, 0, 2, 0, 1 ]  The name (foo).
         *   [g,h)  [ 4, 0, 2, 0, 3 ]  The number (1).
         *
         * Notes:
         * - A location may refer to a repeated field itself (i.e. not to any
         *   particular index within it).  This is used whenever a set of elements are
         *   logically enclosed in a single code segment.  For example, an entire
         *   extend block (possibly containing multiple extension definitions) will
         *   have an outer location whose path refers to the "extensions" repeated
         *   field without an index.
         * - Multiple locations may have the same path.  This happens when a single
         *   logical declaration is spread out across multiple places.  The most
         *   obvious example is the "extend" block again -- there may be multiple
         *   extend blocks in the same scope, each of which will have the same path.
         * - A location's span is not always a subset of its parent's span.  For
         *   example, the "extendee" of an extension declaration appears at the
         *   beginning of the "extend" block and is shared by all extensions within
         *   the block.
         * - Just because a location's span is a subset of some other location's span
         *   does not mean that it is a descendant.  For example, a "group" defines
         *   both a type and a field in a single declaration.  Thus, the locations
         *   corresponding to the type and field and their components will overlap.
         * - Code which tries to interpret locations should probably be designed to
         *   ignore those that it doesn't understand, as more types of locations could
         *   be recorded in the future.
         *
         * @generated from field: repeated google.protobuf.SourceCodeInfo.Location location = 1;
         */
        this.location = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SourceCodeInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SourceCodeInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SourceCodeInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_SourceCodeInfo, a, b);
      }
    };
    _SourceCodeInfo.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _SourceCodeInfo.typeName = "google.protobuf.SourceCodeInfo";
    _SourceCodeInfo.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "location",
      kind: "message",
      T: SourceCodeInfo_Location,
      repeated: true
    }]);
    let SourceCodeInfo = _SourceCodeInfo;
    const _SourceCodeInfo_Location = class _SourceCodeInfo_Location extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * Identifies which part of the FileDescriptorProto was defined at this
         * location.
         *
         * Each element is a field number or an index.  They form a path from
         * the root FileDescriptorProto to the place where the definition appears.
         * For example, this path:
         *   [ 4, 3, 2, 7, 1 ]
         * refers to:
         *   file.message_type(3)  // 4, 3
         *       .field(7)         // 2, 7
         *       .name()           // 1
         * This is because FileDescriptorProto.message_type has field number 4:
         *   repeated DescriptorProto message_type = 4;
         * and DescriptorProto.field has field number 2:
         *   repeated FieldDescriptorProto field = 2;
         * and FieldDescriptorProto.name has field number 1:
         *   optional string name = 1;
         *
         * Thus, the above path gives the location of a field name.  If we removed
         * the last element:
         *   [ 4, 3, 2, 7 ]
         * this path refers to the whole field declaration (from the beginning
         * of the label to the terminating semicolon).
         *
         * @generated from field: repeated int32 path = 1 [packed = true];
         */
        this.path = [];
        /**
         * Always has exactly three or four elements: start line, start column,
         * end line (optional, otherwise assumed same as start line), end column.
         * These are packed into a single field for efficiency.  Note that line
         * and column numbers are zero-based -- typically you will want to add
         * 1 to each before displaying to a user.
         *
         * @generated from field: repeated int32 span = 2 [packed = true];
         */
        this.span = [];
        /**
         * @generated from field: repeated string leading_detached_comments = 6;
         */
        this.leadingDetachedComments = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SourceCodeInfo_Location().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SourceCodeInfo_Location().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SourceCodeInfo_Location().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_SourceCodeInfo_Location, a, b);
      }
    };
    _SourceCodeInfo_Location.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _SourceCodeInfo_Location.typeName = "google.protobuf.SourceCodeInfo.Location";
    _SourceCodeInfo_Location.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
    let SourceCodeInfo_Location = _SourceCodeInfo_Location;
    const _GeneratedCodeInfo = class _GeneratedCodeInfo extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * An Annotation connects some span of text in generated code to an element
         * of its generating .proto file.
         *
         * @generated from field: repeated google.protobuf.GeneratedCodeInfo.Annotation annotation = 1;
         */
        this.annotation = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GeneratedCodeInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GeneratedCodeInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GeneratedCodeInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_GeneratedCodeInfo, a, b);
      }
    };
    _GeneratedCodeInfo.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _GeneratedCodeInfo.typeName = "google.protobuf.GeneratedCodeInfo";
    _GeneratedCodeInfo.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "annotation",
      kind: "message",
      T: GeneratedCodeInfo_Annotation,
      repeated: true
    }]);
    let GeneratedCodeInfo = _GeneratedCodeInfo;
    const _GeneratedCodeInfo_Annotation = class _GeneratedCodeInfo_Annotation extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * Identifies the element in the original source .proto file. This field
         * is formatted the same as SourceCodeInfo.Location.path.
         *
         * @generated from field: repeated int32 path = 1 [packed = true];
         */
        this.path = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GeneratedCodeInfo_Annotation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GeneratedCodeInfo_Annotation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GeneratedCodeInfo_Annotation().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.equals(_GeneratedCodeInfo_Annotation, a, b);
      }
    };
    _GeneratedCodeInfo_Annotation.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2;
    _GeneratedCodeInfo_Annotation.typeName = "google.protobuf.GeneratedCodeInfo.Annotation";
    _GeneratedCodeInfo_Annotation.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.newFieldList(() => [{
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
      T: _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.getEnumType(GeneratedCodeInfo_Annotation_Semantic),
      opt: true
    }]);
    let GeneratedCodeInfo_Annotation = _GeneratedCodeInfo_Annotation;
    var GeneratedCodeInfo_Annotation_Semantic = /* @__PURE__ */(GeneratedCodeInfo_Annotation_Semantic2 => {
      GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["NONE"] = 0] = "NONE";
      GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["SET"] = 1] = "SET";
      GeneratedCodeInfo_Annotation_Semantic2[GeneratedCodeInfo_Annotation_Semantic2["ALIAS"] = 2] = "ALIAS";
      return GeneratedCodeInfo_Annotation_Semantic2;
    })(GeneratedCodeInfo_Annotation_Semantic || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_0__.proto2.util.setEnumType(GeneratedCodeInfo_Annotation_Semantic, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
      no: 0,
      name: "NONE"
    }, {
      no: 1,
      name: "SET"
    }, {
      no: 2,
      name: "ALIAS"
    }]);