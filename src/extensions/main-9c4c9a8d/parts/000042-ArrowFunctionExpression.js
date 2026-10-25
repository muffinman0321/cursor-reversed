(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */proto3: () => (/* binding */proto3)
      /* harmony export */
    });
    /* harmony import */
    var _private_proto_runtime_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(11);
    /* harmony import */
    var _private_field_list_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(30);
    /* harmony import */
    var _private_scalars_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(17);
    /* harmony import */
    var _private_field_normalize_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(31);
    const proto3 = (0, _private_proto_runtime_js__WEBPACK_IMPORTED_MODULE_0__.makeProtoRuntime)("proto3", fields => {
      return new _private_field_list_js__WEBPACK_IMPORTED_MODULE_1__.InternalFieldList(fields, source => (0, _private_field_normalize_js__WEBPACK_IMPORTED_MODULE_3__.normalizeFieldInfos)(source, true));
    },
    // TODO merge with proto2 and initExtensionField, also see initPartial, equals, clone
    target => {
      for (const member of target.getType().fields.byMember()) {
        if (member.opt) {
          continue;
        }
        const name = member.localName,
          t = target;
        if (member.repeated) {
          t[name] = [];
          continue;
        }
        switch (member.kind) {
          case "oneof":
            t[name] = {
              case: void 0
            };
            break;
          case "enum":
            t[name] = 0;
            break;
          case "map":
            t[name] = {};
            break;
          case "scalar":
            t[name] = (0, _private_scalars_js__WEBPACK_IMPORTED_MODULE_2__.scalarZeroValue)(member.T, member.L);
            break;
          case "message":
            break;
        }
      }
    });

    /***/
  }), (/* 11 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */makeProtoRuntime: () => (/* binding */makeProtoRuntime)
      /* harmony export */
    });
    /* harmony import */
    var _enum_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(12);
    /* harmony import */
    var _message_type_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(14);
    /* harmony import */
    var _extensions_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(16);
    /* harmony import */
    var _json_format_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(21);
    /* harmony import */
    var _binary_format_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(27);
    /* harmony import */
    var _util_common_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(29);
    function makeProtoRuntime(syntax, newFieldList, initFields) {
      return {
        syntax,
        json: (0, _json_format_js__WEBPACK_IMPORTED_MODULE_3__.makeJsonFormat)(),
        bin: (0, _binary_format_js__WEBPACK_IMPORTED_MODULE_4__.makeBinaryFormat)(),
        util: {
          ...(0, _util_common_js__WEBPACK_IMPORTED_MODULE_5__.makeUtilCommon)(),
          newFieldList,
          initFields
        },
        makeMessageType(typeName, fields, opt) {
          return (0, _message_type_js__WEBPACK_IMPORTED_MODULE_1__.makeMessageType)(this, typeName, fields, opt);
        },
        makeEnum: _enum_js__WEBPACK_IMPORTED_MODULE_0__.makeEnum,
        makeEnumType: _enum_js__WEBPACK_IMPORTED_MODULE_0__.makeEnumType,
        getEnumType: _enum_js__WEBPACK_IMPORTED_MODULE_0__.getEnumType,
        makeExtension(typeName, extendee, field) {
          return (0, _extensions_js__WEBPACK_IMPORTED_MODULE_2__.makeExtension)(this, typeName, extendee, field);
        }
      };
    }

    /***/
  }), (/* 12 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */getEnumType: () => (/* binding */getEnumType),
      /* harmony export */makeEnum: () => (/* binding */makeEnum),
      /* harmony export */makeEnumType: () => (/* binding */makeEnumType),
      /* harmony export */setEnumType: () => (/* binding */setEnumType)
      /* harmony export */
    });
    /* harmony import */
    var _assert_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13);
    const enumTypeSymbol = Symbol("@bufbuild/protobuf/enum-type");
    function getEnumType(enumObject) {
      const t = enumObject[enumTypeSymbol];
      (0, _assert_js__WEBPACK_IMPORTED_MODULE_0__.assert)(t, "missing enum type on enum object");
      return t;
    }
    function setEnumType(enumObject, typeName, values, opt) {
      enumObject[enumTypeSymbol] = makeEnumType(typeName, values.map(v => ({
        no: v.no,
        name: v.name,
        localName: enumObject[v.no]
      })), opt);
    }
    function makeEnumType(typeName, values, _opt) {
      const names = /* @__PURE__ */Object.create(null);
      const numbers = /* @__PURE__ */Object.create(null);
      const normalValues = [];
      for (const value of values) {
        const n = normalizeEnumValue(value);
        normalValues.push(n);
        names[value.name] = n;
        numbers[value.no] = n;
      }
      return {
        typeName,
        values: normalValues,
        // We do not surface options at this time
        // options: opt?.options ?? Object.create(null),
        findName(name) {
          return names[name];
        },
        findNumber(no) {
          return numbers[no];
        }
      };
    }
    function makeEnum(typeName, values, opt) {
      const enumObject = {};
      for (const value of values) {
        const n = normalizeEnumValue(value);
        enumObject[n.localName] = n.no;
        enumObject[n.no] = n.localName;
      }
      setEnumType(enumObject, typeName, values, opt);
      return enumObject;
    }
    function normalizeEnumValue(value) {
      if ("localName" in value) {
        return value;
      }
      return {
        ...value,
        localName: value.name
      };
    }

    /***/
  }), (/* 13 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */assert: () => (/* binding */assert),
      /* harmony export */assertFloat32: () => (/* binding */assertFloat32),
      /* harmony export */assertInt32: () => (/* binding */assertInt32),
      /* harmony export */assertUInt32: () => (/* binding */assertUInt32)
      /* harmony export */
    });
    function assert(condition, msg) {
      if (!condition) {
        throw new Error(msg);
      }
    }
    const FLOAT32_MAX = 34028234663852886e22,
      FLOAT32_MIN = -34028234663852886e22,
      UINT32_MAX = 4294967295,
      INT32_MAX = 2147483647,
      INT32_MIN = -2147483648;
    function assertInt32(arg) {
      if (typeof arg !== "number") throw new Error("invalid int 32: " + typeof arg);
      if (!Number.isInteger(arg) || arg > INT32_MAX || arg < INT32_MIN) throw new Error("invalid int 32: " + arg);
    }
    function assertUInt32(arg) {
      if (typeof arg !== "number") throw new Error("invalid uint 32: " + typeof arg);
      if (!Number.isInteger(arg) || arg > UINT32_MAX || arg < 0) throw new Error("invalid uint 32: " + arg);
    }
    function assertFloat32(arg) {
      if (typeof arg !== "number") throw new Error("invalid float 32: " + typeof arg);
      if (!Number.isFinite(arg)) return;
      if (arg > FLOAT32_MAX || arg < FLOAT32_MIN) throw new Error("invalid float 32: " + arg);
    }

    /***/
  }), (/* 14 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */makeMessageType: () => (/* binding */makeMessageType)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    function makeMessageType(runtime, typeName, fields, opt) {
      const localName = opt?.localName ?? typeName.substring(typeName.lastIndexOf(".") + 1);
      const type = {
        [localName]: function (data) {
          runtime.util.initFields(this);
          runtime.util.initPartial(data, this);
        }
      }[localName];
      Object.setPrototypeOf(type.prototype, new _message_js__WEBPACK_IMPORTED_MODULE_0__.Message());
      Object.assign(type, {
        runtime,
        typeName,
        fields: runtime.util.newFieldList(fields),
        fromBinary(bytes, options) {
          return new type().fromBinary(bytes, options);
        },
        fromJson(jsonValue, options) {
          return new type().fromJson(jsonValue, options);
        },
        fromJsonString(jsonString, options) {
          return new type().fromJsonString(jsonString, options);
        },
        equals(a, b) {
          return runtime.util.equals(type, a, b);
        }
      });
      return type;
    }

    /***/
  }), (/* 15 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Message: () => (/* binding */Message)
      /* harmony export */
    });
    class Message {
      /**
       * Compare with a message of the same type.
       * Note that this function disregards extensions and unknown fields.
       */
      equals(other) {
        return this.getType().runtime.util.equals(this.getType(), this, other);
      }
      /**
       * Create a deep copy.
       */
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      /**
       * Parse from binary data, merging fields.
       *
       * Repeated fields are appended. Map entries are added, overwriting
       * existing keys.
       *
       * If a message field is already present, it will be merged with the
       * new data.
       */
      fromBinary(bytes, options) {
        const type = this.getType(),
          format = type.runtime.bin,
          opt = format.makeReadOptions(options);
        format.readMessage(this, opt.readerFactory(bytes), bytes.byteLength, opt);
        return this;
      }
      /**
       * Parse a message from a JSON value.
       */
      fromJson(jsonValue, options) {
        const type = this.getType(),
          format = type.runtime.json,
          opt = format.makeReadOptions(options);
        format.readMessage(type, jsonValue, opt, this);
        return this;
      }
      /**
       * Parse a message from a JSON string.
       */
      fromJsonString(jsonString, options) {
        let json;
        try {
          json = JSON.parse(jsonString);
        } catch (e) {
          throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
        }
        return this.fromJson(json, options);
      }
      /**
       * Serialize the message to binary data.
       */
      toBinary(options) {
        const type = this.getType(),
          bin = type.runtime.bin,
          opt = bin.makeWriteOptions(options),
          writer = opt.writerFactory();
        bin.writeMessage(this, writer, opt);
        return writer.finish();
      }
      /**
       * Serialize the message to a JSON value, a JavaScript value that can be
       * passed to JSON.stringify().
       */
      toJson(options) {
        const type = this.getType(),
          json = type.runtime.json,
          opt = json.makeWriteOptions(options);
        return json.writeMessage(this, opt);
      }
      /**
       * Serialize the message to a JSON string.
       */
      toJsonString(options) {
        const value = this.toJson(options);
        return JSON.stringify(value, null, options?.prettySpaces ?? 0);
      }
      /**
       * Override for serialization behavior. This will be invoked when calling
       * JSON.stringify on this message (i.e. JSON.stringify(msg)).
       *
       * Note that this will not serialize google.protobuf.Any with a packed
       * message because the protobuf JSON format specifies that it needs to be
       * unpacked, and this is only possible with a type registry to look up the
       * message type.  As a result, attempting to serialize a message with this
       * type will throw an Error.
       *
       * This method is protected because you should not need to invoke it
       * directly -- instead use JSON.stringify or toJsonString for
       * stringified JSON.  Alternatively, if actual JSON is desired, you should
       * use toJson.
       */
      toJSON() {
        return this.toJson({
          emitDefaultValues: true
        });
      }
      /**
       * Retrieve the MessageType of this message - a singleton that represents
       * the protobuf message declaration and provides metadata for reflection-
       * based operations.
       */
      getType() {
        return Object.getPrototypeOf(this).constructor;
      }
    }

    /***/
  }), (/* 16 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */createExtensionContainer: () => (/* binding */createExtensionContainer),
      /* harmony export */filterUnknownFields: () => (/* binding */filterUnknownFields),
      /* harmony export */makeExtension: () => (/* binding */makeExtension)
      /* harmony export */
    });
    /* harmony import */
    var _scalars_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(17);
    function makeExtension(runtime, typeName, extendee, field) {
      let fi;
      return {
        typeName,
        extendee,
        get field() {
          if (!fi) {
            const i = typeof field == "function" ? field() : field;
            i.name = typeName.split(".").pop();
            i.jsonName = `[${typeName}]`;
            fi = runtime.util.newFieldList([i]).list()[0];
          }
          return fi;
        },
        runtime
      };
    }
    function createExtensionContainer(extension) {
      const localName = extension.field.localName;
      const container = /* @__PURE__ */Object.create(null);
      container[localName] = initExtensionField(extension);
      return [container, () => container[localName]];
    }
    function initExtensionField(ext) {
      const field = ext.field;
      if (field.repeated) {
        return [];
      }
      if (field.default !== void 0) {
        return field.default;
      }
      switch (field.kind) {
        case "enum":
          return field.T.values[0].no;
        case "scalar":
          return (0, _scalars_js__WEBPACK_IMPORTED_MODULE_0__.scalarZeroValue)(field.T, field.L);
        case "message":
          const T = field.T,
            value = new T();
          return T.fieldWrapper ? T.fieldWrapper.unwrapField(value) : value;
        case "map":
          throw "map fields are not allowed to be extensions";
      }
    }
    function filterUnknownFields(unknownFields, field) {
      if (!field.repeated && (field.kind == "enum" || field.kind == "scalar")) {
        for (let i = unknownFields.length - 1; i >= 0; --i) {
          if (unknownFields[i].no == field.no) {
            return [unknownFields[i]];
          }
        }
        return [];
      }
      return unknownFields.filter(uf => uf.no === field.no);
    }

    /***/
  }), (/* 17 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */isScalarZeroValue: () => (/* binding */isScalarZeroValue),
      /* harmony export */scalarEquals: () => (/* binding */scalarEquals),
      /* harmony export */scalarZeroValue: () => (/* binding */scalarZeroValue)
      /* harmony export */
    });
    /* harmony import */
    var _proto_int64_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(18);
    /* harmony import */
    var _scalar_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(20);
    function scalarEquals(type, a, b) {
      if (a === b) {
        return true;
      }
      if (type == _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.BYTES) {
        if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) {
          return false;
        }
        if (a.length !== b.length) {
          return false;
        }
        for (let i = 0; i < a.length; i++) {
          if (a[i] !== b[i]) {
            return false;
          }
        }
        return true;
      }
      switch (type) {
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.UINT64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.FIXED64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.INT64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.SFIXED64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.SINT64:
          return a == b;
      }
      return false;
    }
    function scalarZeroValue(type, longType) {
      switch (type) {
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.BOOL:
          return false;
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.UINT64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.FIXED64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.INT64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.SFIXED64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.SINT64:
          return longType == 0 ? _proto_int64_js__WEBPACK_IMPORTED_MODULE_0__.protoInt64.zero : "0";
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.DOUBLE:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.FLOAT:
          return 0;
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.BYTES:
          return new Uint8Array(0);
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.STRING:
          return "";
        default:
          return 0;
      }
    }
    function isScalarZeroValue(type, value) {
      switch (type) {
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.BOOL:
          return value === false;
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.STRING:
          return value === "";
        case _scalar_js__WEBPACK_IMPORTED_MODULE_1__.ScalarType.BYTES:
          return value instanceof Uint8Array && !value.byteLength;
        default:
          return value == 0;
      }
    }

    /***/
  }), (/* 18 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */protoInt64: () => (/* binding */protoInt64)
      /* harmony export */
    });
    /* harmony import */
    var _private_assert_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13);
    /* harmony import */
    var _google_varint_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(19);
    function makeInt64Support() {
      const dv = new DataView(new ArrayBuffer(8));
      const ok = typeof BigInt === "function" && typeof dv.getBigInt64 === "function" && typeof dv.getBigUint64 === "function" && typeof dv.setBigInt64 === "function" && typeof dv.setBigUint64 === "function" && (
      // @ts-ignore
      typeof process != "object" ||
      // @ts-ignore
      typeof {} != "object" ||
      // @ts-ignore
      {}.BUF_BIGINT_DISABLE !== "1");
      if (ok) {
        const MIN = BigInt("-9223372036854775808"),
          MAX = BigInt("9223372036854775807"),
          UMIN = BigInt("0"),
          UMAX = BigInt("18446744073709551615");
        return {
          zero: BigInt(0),
          supported: true,
          parse(value) {
            const bi = typeof value == "bigint" ? value : BigInt(value);
            if (bi > MAX || bi < MIN) {
              throw new Error(`int64 invalid: ${value}`);
            }
            return bi;
          },
          uParse(value) {
            const bi = typeof value == "bigint" ? value : BigInt(value);
            if (bi > UMAX || bi < UMIN) {
              throw new Error(`uint64 invalid: ${value}`);
            }
            return bi;
          },
          enc(value) {
            dv.setBigInt64(0, this.parse(value), true);
            return {
              lo: dv.getInt32(0, true),
              hi: dv.getInt32(4, true)
            };
          },
          uEnc(value) {
            dv.setBigInt64(0, this.uParse(value), true);
            return {
              lo: dv.getInt32(0, true),
              hi: dv.getInt32(4, true)
            };
          },
          dec(lo, hi) {
            dv.setInt32(0, lo, true);
            dv.setInt32(4, hi, true);
            return dv.getBigInt64(0, true);
          },
          uDec(lo, hi) {
            dv.setInt32(0, lo, true);
            dv.setInt32(4, hi, true);
            return dv.getBigUint64(0, true);
          }
        };
      }
      const assertInt64String = value => (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_0__.assert)(/^-?[0-9]+$/.test(value), `int64 invalid: ${value}`);
      const assertUInt64String = value => (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_0__.assert)(/^[0-9]+$/.test(value), `uint64 invalid: ${value}`);
      return {
        zero: "0",
        supported: false,
        parse(value) {
          if (typeof value != "string") {
            value = value.toString();
          }
          assertInt64String(value);
          return value;
        },
        uParse(value) {
          if (typeof value != "string") {
            value = value.toString();
          }
          assertUInt64String(value);
          return value;
        },
        enc(value) {
          if (typeof value != "string") {
            value = value.toString();
          }
          assertInt64String(value);
          return (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_1__.int64FromString)(value);
        },
        uEnc(value) {
          if (typeof value != "string") {
            value = value.toString();
          }
          assertUInt64String(value);
          return (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_1__.int64FromString)(value);
        },
        dec(lo, hi) {
          return (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_1__.int64ToString)(lo, hi);
        },
        uDec(lo, hi) {
          return (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_1__.uInt64ToString)(lo, hi);
        }
      };
    }
    const protoInt64 = makeInt64Support();

    /***/
  }), (/* 19 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */int64FromString: () => (/* binding */int64FromString),
      /* harmony export */int64ToString: () => (/* binding */int64ToString),
      /* harmony export */uInt64ToString: () => (/* binding */uInt64ToString),
      /* harmony export */varint32read: () => (/* binding */varint32read),
      /* harmony export */varint32write: () => (/* binding */varint32write),
      /* harmony export */varint64read: () => (/* binding */varint64read),
      /* harmony export */varint64write: () => (/* binding */varint64write)
      /* harmony export */
    });
    function varint64read() {
      let lowBits = 0;
      let highBits = 0;
      for (let shift = 0; shift < 28; shift += 7) {
        let b = this.buf[this.pos++];
        lowBits |= (b & 127) << shift;
        if ((b & 128) == 0) {
          this.assertBounds();
          return [lowBits, highBits];
        }
      }
      let middleByte = this.buf[this.pos++];
      lowBits |= (middleByte & 15) << 28;
      highBits = (middleByte & 112) >> 4;
      if ((middleByte & 128) == 0) {
        this.assertBounds();
        return [lowBits, highBits];
      }
      for (let shift = 3; shift <= 31; shift += 7) {
        let b = this.buf[this.pos++];
        highBits |= (b & 127) << shift;
        if ((b & 128) == 0) {
          this.assertBounds();
          return [lowBits, highBits];
        }
      }
      throw new Error("invalid varint");
    }
    function varint64write(lo, hi, bytes) {
      for (let i = 0; i < 28; i = i + 7) {
        const shift = lo >>> i;
        const hasNext = !(shift >>> 7 == 0 && hi == 0);
        const byte = (hasNext ? shift | 128 : shift) & 255;
        bytes.push(byte);
        if (!hasNext) {
          return;
        }
      }
      const splitBits = lo >>> 28 & 15 | (hi & 7) << 4;
      const hasMoreBits = !(hi >> 3 == 0);
      bytes.push((hasMoreBits ? splitBits | 128 : splitBits) & 255);
      if (!hasMoreBits) {
        return;
      }
      for (let i = 3; i < 31; i = i + 7) {
        const shift = hi >>> i;
        const hasNext = !(shift >>> 7 == 0);
        const byte = (hasNext ? shift | 128 : shift) & 255;
        bytes.push(byte);
        if (!hasNext) {
          return;
        }
      }
      bytes.push(hi >>> 31 & 1);
    }
    const TWO_PWR_32_DBL = 4294967296;
    function int64FromString(dec) {
      const minus = dec[0] === "-";
      if (minus) {
        dec = dec.slice(1);
      }
      const base = 1e6;
      let lowBits = 0;
      let highBits = 0;
      function add1e6digit(begin, end) {
        const digit1e6 = Number(dec.slice(begin, end));
        highBits *= base;
        lowBits = lowBits * base + digit1e6;
        if (lowBits >= TWO_PWR_32_DBL) {
          highBits = highBits + (lowBits / TWO_PWR_32_DBL | 0);
          lowBits = lowBits % TWO_PWR_32_DBL;
        }
      }
      add1e6digit(-24, -18);
      add1e6digit(-18, -12);
      add1e6digit(-12, -6);
      add1e6digit(-6);
      return minus ? negate(lowBits, highBits) : newBits(lowBits, highBits);
    }
    function int64ToString(lo, hi) {
      let bits = newBits(lo, hi);
      const negative = bits.hi & 2147483648;
      if (negative) {
        bits = negate(bits.lo, bits.hi);
      }
      const result = uInt64ToString(bits.lo, bits.hi);
      return negative ? "-" + result : result;
    }
    function uInt64ToString(lo, hi) {
      ({
        lo,
        hi
      } = toUnsigned(lo, hi));
      if (hi <= 2097151) {
        return String(TWO_PWR_32_DBL * hi + lo);
      }
      const low = lo & 16777215;
      const mid = (lo >>> 24 | hi << 8) & 16777215;
      const high = hi >> 16 & 65535;
      let digitA = low + mid * 6777216 + high * 6710656;
      let digitB = mid + high * 8147497;
      let digitC = high * 2;
      const base = 1e7;
      if (digitA >= base) {
        digitB += Math.floor(digitA / base);
        digitA %= base;
      }
      if (digitB >= base) {
        digitC += Math.floor(digitB / base);
        digitB %= base;
      }
      return digitC.toString() + decimalFrom1e7WithLeadingZeros(digitB) + decimalFrom1e7WithLeadingZeros(digitA);
    }
    function toUnsigned(lo, hi) {
      return {
        lo: lo >>> 0,
        hi: hi >>> 0
      };
    }
    function newBits(lo, hi) {
      return {
        lo: lo | 0,
        hi: hi | 0
      };
    }
    function negate(lowBits, highBits) {
      highBits = ~highBits;
      if (lowBits) {
        lowBits = ~lowBits + 1;
      } else {
        highBits += 1;
      }
      return newBits(lowBits, highBits);
    }
    const decimalFrom1e7WithLeadingZeros = digit1e7 => {
      const partial = String(digit1e7);
      return "0000000".slice(partial.length) + partial;
    };
    function varint32write(value, bytes) {
      if (value >= 0) {
        while (value > 127) {
          bytes.push(value & 127 | 128);
          value = value >>> 7;
        }
        bytes.push(value);
      } else {
        for (let i = 0; i < 9; i++) {
          bytes.push(value & 127 | 128);
          value = value >> 7;
        }
        bytes.push(1);
      }
    }
    function varint32read() {
      let b = this.buf[this.pos++];
      let result = b & 127;
      if ((b & 128) == 0) {
        this.assertBounds();
        return result;
      }
      b = this.buf[this.pos++];
      result |= (b & 127) << 7;
      if ((b & 128) == 0) {
        this.assertBounds();
        return result;
      }
      b = this.buf[this.pos++];
      result |= (b & 127) << 14;
      if ((b & 128) == 0) {
        this.assertBounds();
        return result;
      }
      b = this.buf[this.pos++];
      result |= (b & 127) << 21;
      if ((b & 128) == 0) {
        this.assertBounds();
        return result;
      }
      b = this.buf[this.pos++];
      result |= (b & 15) << 28;
      for (let readBytes = 5; (b & 128) !== 0 && readBytes < 10; readBytes++) b = this.buf[this.pos++];
      if ((b & 128) != 0) throw new Error("invalid varint");
      this.assertBounds();
      return result >>> 0;
    }

    /***/
  }), (/* 20 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */LongType: () => (/* binding */LongType),
      /* harmony export */ScalarType: () => (/* binding */ScalarType)
      /* harmony export */
    });
    var ScalarType = /* @__PURE__ */(ScalarType2 => {
      ScalarType2[ScalarType2["DOUBLE"] = 1] = "DOUBLE";
      ScalarType2[ScalarType2["FLOAT"] = 2] = "FLOAT";
      ScalarType2[ScalarType2["INT64"] = 3] = "INT64";
      ScalarType2[ScalarType2["UINT64"] = 4] = "UINT64";
      ScalarType2[ScalarType2["INT32"] = 5] = "INT32";
      ScalarType2[ScalarType2["FIXED64"] = 6] = "FIXED64";
      ScalarType2[ScalarType2["FIXED32"] = 7] = "FIXED32";
      ScalarType2[ScalarType2["BOOL"] = 8] = "BOOL";
      ScalarType2[ScalarType2["STRING"] = 9] = "STRING";
      ScalarType2[ScalarType2["BYTES"] = 12] = "BYTES";
      ScalarType2[ScalarType2["UINT32"] = 13] = "UINT32";
      ScalarType2[ScalarType2["SFIXED32"] = 15] = "SFIXED32";
      ScalarType2[ScalarType2["SFIXED64"] = 16] = "SFIXED64";
      ScalarType2[ScalarType2["SINT32"] = 17] = "SINT32";
      ScalarType2[ScalarType2["SINT64"] = 18] = "SINT64";
      return ScalarType2;
    })(ScalarType || {});
    var LongType = /* @__PURE__ */(LongType2 => {
      LongType2[LongType2["BIGINT"] = 0] = "BIGINT";
      LongType2[LongType2["STRING"] = 1] = "STRING";
      return LongType2;
    })(LongType || {});

    /***/
  }