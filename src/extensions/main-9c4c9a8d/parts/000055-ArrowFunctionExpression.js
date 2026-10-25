(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Any: () => (/* binding */Any)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
    const _Any = class _Any extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * A URL/resource name that uniquely identifies the type of the serialized
         * protocol buffer message. This string must contain at least
         * one "/" character. The last segment of the URL's path must represent
         * the fully qualified name of the type (as in
         * `path/google.protobuf.Duration`). The name should be in a canonical form
         * (e.g., leading "." is not accepted).
         *
         * In practice, teams usually precompile into the binary all types that they
         * expect it to use in the context of Any. However, for URLs which use the
         * scheme `http`, `https`, or no scheme, one can optionally set up a type
         * server that maps type URLs to message definitions as follows:
         *
         * * If no scheme is provided, `https` is assumed.
         * * An HTTP GET on the URL must yield a [google.protobuf.Type][]
         *   value in binary format, or produce an error.
         * * Applications are allowed to cache lookup results based on the
         *   URL, or have them precompiled into a binary to avoid any
         *   lookup. Therefore, binary compatibility needs to be preserved
         *   on changes to types. (Use versioned type names to manage
         *   breaking changes.)
         *
         * Note: this functionality is not currently available in the official
         * protobuf release, and it is not used for type URLs beginning with
         * type.googleapis.com. As of May 2023, there are no widely used type server
         * implementations and no plans to implement one.
         *
         * Schemes other than `http`, `https` (or the empty scheme) might be
         * used with implementation specific semantics.
         *
         *
         * @generated from field: string type_url = 1;
         */
        this.typeUrl = "";
        /**
         * Must be a valid serialized protocol buffer of the above specified type.
         *
         * @generated from field: bytes value = 2;
         */
        this.value = new Uint8Array(0);
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        if (this.typeUrl === "") {
          return {};
        }
        const typeName = this.typeUrlToName(this.typeUrl);
        const messageType = options?.typeRegistry?.findMessage(typeName);
        if (!messageType) {
          throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
        }
        const message = messageType.fromBinary(this.value);
        let json = message.toJson(options);
        if (typeName.startsWith("google.protobuf.") || json === null || Array.isArray(json) || typeof json !== "object") {
          json = {
            value: json
          };
        }
        json["@type"] = this.typeUrl;
        return json;
      }
      fromJson(json, options) {
        if (json === null || Array.isArray(json) || typeof json != "object") {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${json === null ? "null" : Array.isArray(json) ? "array" : typeof json}`);
        }
        if (Object.keys(json).length == 0) {
          return this;
        }
        const typeUrl = json["@type"];
        if (typeof typeUrl != "string" || typeUrl == "") {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: "@type" is empty`);
        }
        const typeName = this.typeUrlToName(typeUrl),
          messageType = options?.typeRegistry?.findMessage(typeName);
        if (!messageType) {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: ${typeUrl} is not in the type registry`);
        }
        let message;
        if (typeName.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(json, "value")) {
          message = messageType.fromJson(json["value"], options);
        } else {
          const copy = Object.assign({}, json);
          delete copy["@type"];
          message = messageType.fromJson(copy, options);
        }
        this.packFrom(message);
        return this;
      }
      packFrom(message) {
        this.value = message.toBinary();
        this.typeUrl = this.typeNameToUrl(message.getType().typeName);
      }
      unpackTo(target) {
        if (!this.is(target.getType())) {
          return false;
        }
        target.fromBinary(this.value);
        return true;
      }
      unpack(registry) {
        if (this.typeUrl === "") {
          return void 0;
        }
        const messageType = registry.findMessage(this.typeUrlToName(this.typeUrl));
        if (!messageType) {
          return void 0;
        }
        return messageType.fromBinary(this.value);
      }
      is(type) {
        if (this.typeUrl === "") {
          return false;
        }
        const name = this.typeUrlToName(this.typeUrl);
        let typeName = "";
        if (typeof type === "string") {
          typeName = type;
        } else {
          typeName = type.typeName;
        }
        return name === typeName;
      }
      typeNameToUrl(name) {
        return `type.googleapis.com/${name}`;
      }
      typeUrlToName(url) {
        if (!url.length) {
          throw new Error(`invalid type url: ${url}`);
        }
        const slash = url.lastIndexOf("/");
        const name = slash >= 0 ? url.substring(slash + 1) : url;
        if (!name.length) {
          throw new Error(`invalid type url: ${url}`);
        }
        return name;
      }
      static pack(message) {
        const any = new _Any();
        any.packFrom(message);
        return any;
      }
      static fromBinary(bytes, options) {
        return new _Any().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Any().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Any().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_Any, a, b);
      }
    };
    _Any.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _Any.typeName = "google.protobuf.Any";
    _Any.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "type_url",
      kind: "scalar",
      T: 9
      /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 12
      /* ScalarType.BYTES */
    }]);
    let Any = _Any;

    /***/
  }), (/* 49 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Empty: () => (/* binding */Empty)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
    const _Empty = class _Empty extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Empty().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Empty().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Empty().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_Empty, a, b);
      }
    };
    _Empty.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _Empty.typeName = "google.protobuf.Empty";
    _Empty.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => []);
    let Empty = _Empty;

    /***/
  }), (/* 50 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */FieldMask: () => (/* binding */FieldMask)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
    const _FieldMask = class _FieldMask extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * The set of field mask paths.
         *
         * @generated from field: repeated string paths = 1;
         */
        this.paths = [];
        _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        function protoCamelCase(snakeCase) {
          let capNext = false;
          const b = [];
          for (let i = 0; i < snakeCase.length; i++) {
            let c = snakeCase.charAt(i);
            switch (c) {
              case "_":
                capNext = true;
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
                b.push(c);
                capNext = false;
                break;
              default:
                if (capNext) {
                  capNext = false;
                  c = c.toUpperCase();
                }
                b.push(c);
                break;
            }
          }
          return b.join("");
        }
        return this.paths.map(p => {
          if (p.match(/_[0-9]?_/g) || p.match(/[A-Z]/g)) {
            throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + p + '" is irreversible');
          }
          return protoCamelCase(p);
        }).join(",");
      }
      fromJson(json, options) {
        if (typeof json !== "string") {
          throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.json.debug(json));
        }
        if (json === "") {
          return this;
        }
        function camelToSnake(str) {
          if (str.includes("_")) {
            throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
          }
          const sc = str.replace(/[A-Z]/g, letter => "_" + letter.toLowerCase());
          return sc[0] === "_" ? sc.substring(1) : sc;
        }
        this.paths = json.split(",").map(camelToSnake);
        return this;
      }
      static fromBinary(bytes, options) {
        return new _FieldMask().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FieldMask().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FieldMask().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.equals(_FieldMask, a, b);
      }
    };
    _FieldMask.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3;
    _FieldMask.typeName = "google.protobuf.FieldMask";
    _FieldMask.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    let FieldMask = _FieldMask;

    /***/
  }), (/* 51 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */ListValue: () => (/* binding */ListValue),
      /* harmony export */NullValue: () => (/* binding */NullValue),
      /* harmony export */Struct: () => (/* binding */Struct),
      /* harmony export */Value: () => (/* binding */Value)
      /* harmony export */
    });
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(10);
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
    var NullValue = /* @__PURE__ */(NullValue2 => {
      NullValue2[NullValue2["NULL_VALUE"] = 0] = "NULL_VALUE";
      return NullValue2;
    })(NullValue || {});
    _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.setEnumType(NullValue, "google.protobuf.NullValue", [{
      no: 0,
      name: "NULL_VALUE"
    }]);
    const _Struct = class _Struct extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * Unordered map of dynamically typed values.
         *
         * @generated from field: map<string, google.protobuf.Value> fields = 1;
         */
        this.fields = {};
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        const json = {};
        for (const [k, v] of Object.entries(this.fields)) {
          json[k] = v.toJson(options);
        }
        return json;
      }
      fromJson(json, options) {
        if (typeof json != "object" || json == null || Array.isArray(json)) {
          throw new Error("cannot decode google.protobuf.Struct from JSON " + _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.json.debug(json));
        }
        for (const [k, v] of Object.entries(json)) {
          this.fields[k] = Value.fromJson(v);
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _Struct().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Struct().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Struct().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_Struct, a, b);
      }
    };
    _Struct.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _Struct.typeName = "google.protobuf.Struct";
    _Struct.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "fields",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: Value
      }
    }]);
    let Struct = _Struct;
    const _Value = class _Value extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * The kind of value.
         *
         * @generated from oneof google.protobuf.Value.kind
         */
        this.kind = {
          case: void 0
        };
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        switch (this.kind.case) {
          case "nullValue":
            return null;
          case "numberValue":
            if (!Number.isFinite(this.kind.value)) {
              throw new Error("google.protobuf.Value cannot be NaN or Infinity");
            }
            return this.kind.value;
          case "boolValue":
            return this.kind.value;
          case "stringValue":
            return this.kind.value;
          case "structValue":
          case "listValue":
            return this.kind.value.toJson({
              ...options,
              emitDefaultValues: true
            });
        }
        throw new Error("google.protobuf.Value must have a value");
      }
      fromJson(json, options) {
        switch (typeof json) {
          case "number":
            this.kind = {
              case: "numberValue",
              value: json
            };
            break;
          case "string":
            this.kind = {
              case: "stringValue",
              value: json
            };
            break;
          case "boolean":
            this.kind = {
              case: "boolValue",
              value: json
            };
            break;
          case "object":
            if (json === null) {
              this.kind = {
                case: "nullValue",
                value: 0 /* NULL_VALUE */
              };
            } else if (Array.isArray(json)) {
              this.kind = {
                case: "listValue",
                value: ListValue.fromJson(json)
              };
            } else {
              this.kind = {
                case: "structValue",
                value: Struct.fromJson(json)
              };
            }
            break;
          default:
            throw new Error("cannot decode google.protobuf.Value from JSON " + _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.json.debug(json));
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _Value().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Value().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Value().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_Value, a, b);
      }
    };
    _Value.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _Value.typeName = "google.protobuf.Value";
    _Value.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "null_value",
      kind: "enum",
      T: _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(NullValue),
      oneof: "kind"
    }, {
      no: 2,
      name: "number_value",
      kind: "scalar",
      T: 1,
      oneof: "kind"
    }, {
      no: 3,
      name: "string_value",
      kind: "scalar",
      T: 9,
      oneof: "kind"
    }, {
      no: 4,
      name: "bool_value",
      kind: "scalar",
      T: 8,
      oneof: "kind"
    }, {
      no: 5,
      name: "struct_value",
      kind: "message",
      T: Struct,
      oneof: "kind"
    }, {
      no: 6,
      name: "list_value",
      kind: "message",
      T: ListValue,
      oneof: "kind"
    }]);
    let Value = _Value;
    const _ListValue = class _ListValue extends _message_js__WEBPACK_IMPORTED_MODULE_1__.Message {
      constructor(data) {
        super();
        /**
         * Repeated field of dynamically typed values.
         *
         * @generated from field: repeated google.protobuf.Value values = 1;
         */
        this.values = [];
        _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.initPartial(data, this);
      }
      toJson(options) {
        return this.values.map(v => v.toJson());
      }
      fromJson(json, options) {
        if (!Array.isArray(json)) {
          throw new Error("cannot decode google.protobuf.ListValue from JSON " + _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.json.debug(json));
        }
        for (let e of json) {
          this.values.push(Value.fromJson(e));
        }
        return this;
      }
      static fromBinary(bytes, options) {
        return new _ListValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListValue().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.equals(_ListValue, a, b);
      }
    };
    _ListValue.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3;
    _ListValue.typeName = "google.protobuf.ListValue";
    _ListValue.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_0__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "values",
      kind: "message",
      T: Value,
      repeated: true
    }]);
    let ListValue = _ListValue;

    /***/
  }