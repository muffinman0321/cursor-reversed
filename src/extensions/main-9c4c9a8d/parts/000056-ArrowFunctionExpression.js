(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */BoolValue: () => (/* binding */BoolValue),
      /* harmony export */BytesValue: () => (/* binding */BytesValue),
      /* harmony export */DoubleValue: () => (/* binding */DoubleValue),
      /* harmony export */FloatValue: () => (/* binding */FloatValue),
      /* harmony export */Int32Value: () => (/* binding */Int32Value),
      /* harmony export */Int64Value: () => (/* binding */Int64Value),
      /* harmony export */StringValue: () => (/* binding */StringValue),
      /* harmony export */UInt32Value: () => (/* binding */UInt32Value),
      /* harmony export */UInt64Value: () => (/* binding */UInt64Value)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
    /* harmony import */
    var _scalar_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(20);
    /* harmony import */
    var _proto_int64_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(18);
    const _DoubleValue = class _DoubleValue extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The double value.
         *
         * @generated from field: double value = 1;
         */
        this.value = 0;
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.DOUBLE, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.DOUBLE, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.DoubleValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _DoubleValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoubleValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoubleValue().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_DoubleValue, a, b);
      }
    };
    _DoubleValue.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _DoubleValue.typeName = "google.protobuf.DoubleValue";
    _DoubleValue.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1
      /* ScalarType.DOUBLE */
    }]);
    _DoubleValue.fieldWrapper = {
      wrapField(value) {
        return new _DoubleValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let DoubleValue = _DoubleValue;
    const _FloatValue = class _FloatValue extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The float value.
         *
         * @generated from field: float value = 1;
         */
        this.value = 0;
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.FLOAT, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.FLOAT, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.FloatValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _FloatValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FloatValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FloatValue().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_FloatValue, a, b);
      }
    };
    _FloatValue.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _FloatValue.typeName = "google.protobuf.FloatValue";
    _FloatValue.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 2
      /* ScalarType.FLOAT */
    }]);
    _FloatValue.fieldWrapper = {
      wrapField(value) {
        return new _FloatValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let FloatValue = _FloatValue;
    const _Int64Value = class _Int64Value extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The int64 value.
         *
         * @generated from field: int64 value = 1;
         */
        this.value = _proto_int64_js__WEBPACK_IMPORTED_MODULE_3__.protoInt64.zero;
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT64, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT64, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.Int64Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _Int64Value().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Int64Value().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Int64Value().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_Int64Value, a, b);
      }
    };
    _Int64Value.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _Int64Value.typeName = "google.protobuf.Int64Value";
    _Int64Value.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 3
      /* ScalarType.INT64 */
    }]);
    _Int64Value.fieldWrapper = {
      wrapField(value) {
        return new _Int64Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let Int64Value = _Int64Value;
    const _UInt64Value = class _UInt64Value extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The uint64 value.
         *
         * @generated from field: uint64 value = 1;
         */
        this.value = _proto_int64_js__WEBPACK_IMPORTED_MODULE_3__.protoInt64.zero;
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.UINT64, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.UINT64, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.UInt64Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _UInt64Value().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UInt64Value().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UInt64Value().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_UInt64Value, a, b);
      }
    };
    _UInt64Value.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _UInt64Value.typeName = "google.protobuf.UInt64Value";
    _UInt64Value.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 4
      /* ScalarType.UINT64 */
    }]);
    _UInt64Value.fieldWrapper = {
      wrapField(value) {
        return new _UInt64Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let UInt64Value = _UInt64Value;
    const _Int32Value = class _Int32Value extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The int32 value.
         *
         * @generated from field: int32 value = 1;
         */
        this.value = 0;
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT32, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT32, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.Int32Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _Int32Value().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Int32Value().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Int32Value().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_Int32Value, a, b);
      }
    };
    _Int32Value.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _Int32Value.typeName = "google.protobuf.Int32Value";
    _Int32Value.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
      /* ScalarType.INT32 */
    }]);
    _Int32Value.fieldWrapper = {
      wrapField(value) {
        return new _Int32Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let Int32Value = _Int32Value;
    const _UInt32Value = class _UInt32Value extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The uint32 value.
         *
         * @generated from field: uint32 value = 1;
         */
        this.value = 0;
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.UINT32, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.UINT32, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.UInt32Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _UInt32Value().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UInt32Value().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UInt32Value().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_UInt32Value, a, b);
      }
    };
    _UInt32Value.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _UInt32Value.typeName = "google.protobuf.UInt32Value";
    _UInt32Value.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 13
      /* ScalarType.UINT32 */
    }]);
    _UInt32Value.fieldWrapper = {
      wrapField(value) {
        return new _UInt32Value({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let UInt32Value = _UInt32Value;
    const _BoolValue = class _BoolValue extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The bool value.
         *
         * @generated from field: bool value = 1;
         */
        this.value = false;
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BOOL, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BOOL, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.BoolValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _BoolValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BoolValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BoolValue().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_BoolValue, a, b);
      }
    };
    _BoolValue.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _BoolValue.typeName = "google.protobuf.BoolValue";
    _BoolValue.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 8
      /* ScalarType.BOOL */
    }]);
    _BoolValue.fieldWrapper = {
      wrapField(value) {
        return new _BoolValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let BoolValue = _BoolValue;
    const _StringValue = class _StringValue extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The string value.
         *
         * @generated from field: string value = 1;
         */
        this.value = "";
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.STRING, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.STRING, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.StringValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _StringValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StringValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StringValue().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_StringValue, a, b);
      }
    };
    _StringValue.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _StringValue.typeName = "google.protobuf.StringValue";
    _StringValue.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }]);
    _StringValue.fieldWrapper = {
      wrapField(value) {
        return new _StringValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let StringValue = _StringValue;
    const _BytesValue = class _BytesValue extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The bytes value.
         *
         * @generated from field: bytes value = 1;
         */
        this.value = new Uint8Array(0);
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.writeScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BYTES, this.value, true);
      }
      fromJson(json, options) {
        try {
          this.value = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.readScalar(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BYTES, json);
        } catch (e) {
          let m = `cannot decode message google.protobuf.BytesValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m += `: ${e.message}`;
          }
          throw new Error(m);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _BytesValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BytesValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BytesValue().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_BytesValue, a, b);
      }
    };
    _BytesValue.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _BytesValue.typeName = "google.protobuf.BytesValue";
    _BytesValue.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 12
      /* ScalarType.BYTES */
    }]);
    _BytesValue.fieldWrapper = {
      wrapField(value) {
        return new _BytesValue({
          value
        });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    let BytesValue = _BytesValue;

    /***/
  }), (/* 53 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */toPlainMessage: () => (/* binding */toPlainMessage)
      /* harmony export */
    });
    /* harmony import */
    var _is_message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(26);
    function toPlainMessage(message) {
      if (!(0, _is_message_js__WEBPACK_IMPORTED_MODULE_0__.isMessage)(message)) {
        return message;
      }
      const type = message.getType();
      const target = {};
      for (const member of type.fields.byMember()) {
        const source = message[member.localName];
        let copy;
        if (member.repeated) {
          copy = source.map(e => toPlainValue(e));
        } else if (member.kind == "map") {
          copy = {};
          for (const [key, v] of Object.entries(source)) {
            copy[key] = toPlainValue(v);
          }
        } else if (member.kind == "oneof") {
          const f = member.findField(source.case);
          copy = f ? {
            case: source.case,
            value: toPlainValue(source.value)
          } : {
            case: void 0
          };
        } else {
          copy = toPlainValue(source);
        }
        target[member.localName] = copy;
      }
      return target;
    }
    function toPlainValue(value) {
      if (value === void 0) {
        return value;
      }
      if ((0, _is_message_js__WEBPACK_IMPORTED_MODULE_0__.isMessage)(value)) {
        return toPlainMessage(value);
      }
      if (value instanceof Uint8Array) {
        const c = new Uint8Array(value.byteLength);
        c.set(value);
        return c;
      }
      return value;
    }

    /***/
  }), (/* 54 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */CodeGeneratorRequest: () => (/* binding */CodeGeneratorRequest),
      /* harmony export */CodeGeneratorResponse: () => (/* binding */CodeGeneratorResponse),
      /* harmony export */CodeGeneratorResponse_Feature: () => (/* binding */CodeGeneratorResponse_Feature),
      /* harmony export */CodeGeneratorResponse_File: () => (/* binding */CodeGeneratorResponse_File),
      /* harmony export */Version: () => (/* binding */Version)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto2_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(34);
    /* harmony import */
    var _descriptor_pb_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(41);
    const _Version = class _Version extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Version().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Version().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Version().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.equals(_Version, a, b);
      }
    };
    _Version.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2;
    _Version.typeName = "google.protobuf.compiler.Version";
    _Version.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "major",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "minor",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "patch",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "suffix",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    let Version = _Version;
    const _CodeGeneratorRequest = class _CodeGeneratorRequest extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The .proto files that were explicitly listed on the command-line.  The
         * code generator should generate code only for these files.  Each file's
         * descriptor will be included in proto_file, below.
         *
         * @generated from field: repeated string file_to_generate = 1;
         */
        this.fileToGenerate = [];
        /**
         * FileDescriptorProtos for all files in files_to_generate and everything
         * they import.  The files will appear in topological order, so each file
         * appears before any file that imports it.
         *
         * Note: the files listed in files_to_generate will include runtime-retention
         * options only, but all other files will include source-retention options.
         * The source_file_descriptors field below is available in case you need
         * source-retention options for files_to_generate.
         *
         * protoc guarantees that all proto_files will be written after
         * the fields above, even though this is not technically guaranteed by the
         * protobuf wire format.  This theoretically could allow a plugin to stream
         * in the FileDescriptorProtos and handle them one by one rather than read
         * the entire set into memory at once.  However, as of this writing, this
         * is not similarly optimized on protoc's end -- it will store all fields in
         * memory at once before sending them to the plugin.
         *
         * Type names of fields and extensions in the FileDescriptorProto are always
         * fully qualified.
         *
         * @generated from field: repeated google.protobuf.FileDescriptorProto proto_file = 15;
         */
        this.protoFile = [];
        /**
         * File descriptors with all options, including source-retention options.
         * These descriptors are only provided for the files listed in
         * files_to_generate.
         *
         * @generated from field: repeated google.protobuf.FileDescriptorProto source_file_descriptors = 17;
         */
        this.sourceFileDescriptors = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CodeGeneratorRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CodeGeneratorRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CodeGeneratorRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.equals(_CodeGeneratorRequest, a, b);
      }
    };
    _CodeGeneratorRequest.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2;
    _CodeGeneratorRequest.typeName = "google.protobuf.compiler.CodeGeneratorRequest";
    _CodeGeneratorRequest.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "file_to_generate",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "parameter",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 15,
      name: "proto_file",
      kind: "message",
      T: _descriptor_pb_js__WEBPACK_IMPORTED_MODULE_2__.FileDescriptorProto,
      repeated: true
    }, {
      no: 17,
      name: "source_file_descriptors",
      kind: "message",
      T: _descriptor_pb_js__WEBPACK_IMPORTED_MODULE_2__.FileDescriptorProto,
      repeated: true
    }, {
      no: 3,
      name: "compiler_version",
      kind: "message",
      T: Version,
      opt: true
    }]);
    let CodeGeneratorRequest = _CodeGeneratorRequest;
    const _CodeGeneratorResponse = class _CodeGeneratorResponse extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * @generated from field: repeated google.protobuf.compiler.CodeGeneratorResponse.File file = 15;
         */
        this.file = [];
        _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CodeGeneratorResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CodeGeneratorResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CodeGeneratorResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.equals(_CodeGeneratorResponse, a, b);
      }
    };
    _CodeGeneratorResponse.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2;
    _CodeGeneratorResponse.typeName = "google.protobuf.compiler.CodeGeneratorResponse";
    _CodeGeneratorResponse.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "supported_features",
      kind: "scalar",
      T: 4,
      opt: true
    }, {
      no: 3,
      name: "minimum_edition",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "maximum_edition",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 15,
      name: "file",
      kind: "message",
      T: CodeGeneratorResponse_File,
      repeated: true
    }]);
    let CodeGeneratorResponse = _CodeGeneratorResponse;
    var CodeGeneratorResponse_Feature = /* @__PURE__ */(CodeGeneratorResponse_Feature2 => {
      CodeGeneratorResponse_Feature2[CodeGeneratorResponse_Feature2["NONE"] = 0] = "NONE";
      CodeGeneratorResponse_Feature2[CodeGeneratorResponse_Feature2["PROTO3_OPTIONAL"] = 1] = "PROTO3_OPTIONAL";
      CodeGeneratorResponse_Feature2[CodeGeneratorResponse_Feature2["SUPPORTS_EDITIONS"] = 2] = "SUPPORTS_EDITIONS";
      return CodeGeneratorResponse_Feature2;
    })(CodeGeneratorResponse_Feature || {});
    _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.setEnumType(CodeGeneratorResponse_Feature, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
      no: 0,
      name: "FEATURE_NONE"
    }, {
      no: 1,
      name: "FEATURE_PROTO3_OPTIONAL"
    }, {
      no: 2,
      name: "FEATURE_SUPPORTS_EDITIONS"
    }]);
    const _CodeGeneratorResponse_File = class _CodeGeneratorResponse_File extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CodeGeneratorResponse_File().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CodeGeneratorResponse_File().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CodeGeneratorResponse_File().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.equals(_CodeGeneratorResponse_File, a, b);
      }
    };
    _CodeGeneratorResponse_File.runtime = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2;
    _CodeGeneratorResponse_File.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File";
    _CodeGeneratorResponse_File.fields = _proto2_js__WEBPACK_IMPORTED_MODULE_1__.proto2.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "insertion_point",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 15,
      name: "content",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 16,
      name: "generated_code_info",
      kind: "message",
      T: _descriptor_pb_js__WEBPACK_IMPORTED_MODULE_2__.GeneratedCodeInfo,
      opt: true
    }]);
    let CodeGeneratorResponse_File = _CodeGeneratorResponse_File;

    /***/
  }