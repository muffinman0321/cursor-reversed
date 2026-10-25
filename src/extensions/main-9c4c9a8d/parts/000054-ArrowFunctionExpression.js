(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */parseTextFormatEnumValue: () => (/* binding */parseTextFormatEnumValue),
      /* harmony export */parseTextFormatScalarValue: () => (/* binding */parseTextFormatScalarValue)
      /* harmony export */
    });
    /* harmony import */
    var _assert_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13);
    /* harmony import */
    var _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(18);
    /* harmony import */
    var _scalar_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(20);
    function parseTextFormatEnumValue(descEnum, value) {
      const enumValue = descEnum.values.find(v => v.name === value);
      (0, _assert_js__WEBPACK_IMPORTED_MODULE_0__.assert)(enumValue, `cannot parse ${descEnum.name} default value: ${value}`);
      return enumValue.number;
    }
    function parseTextFormatScalarValue(type, value) {
      switch (type) {
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.STRING:
          return value;
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BYTES:
          {
            const u = unescapeBytesDefaultValue(value);
            if (u === false) {
              throw new Error(`cannot parse ${_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType[type]} default value: ${value}`);
            }
            return u;
          }
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.SFIXED64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.SINT64:
          return _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.parse(value);
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.UINT64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.FIXED64:
          return _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.uParse(value);
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.DOUBLE:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.FLOAT:
          switch (value) {
            case "inf":
              return Number.POSITIVE_INFINITY;
            case "-inf":
              return Number.NEGATIVE_INFINITY;
            case "nan":
              return Number.NaN;
            default:
              return parseFloat(value);
          }
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BOOL:
          return value === "true";
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.UINT32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.SINT32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.FIXED32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.SFIXED32:
          return parseInt(value, 10);
      }
    }
    function unescapeBytesDefaultValue(str) {
      const b = [];
      const input = {
        tail: str,
        c: "",
        next() {
          if (this.tail.length == 0) {
            return false;
          }
          this.c = this.tail[0];
          this.tail = this.tail.substring(1);
          return true;
        },
        take(n) {
          if (this.tail.length >= n) {
            const r = this.tail.substring(0, n);
            this.tail = this.tail.substring(n);
            return r;
          }
          return false;
        }
      };
      while (input.next()) {
        switch (input.c) {
          case "\\":
            if (input.next()) {
              switch (input.c) {
                case "\\":
                  b.push(input.c.charCodeAt(0));
                  break;
                case "b":
                  b.push(8);
                  break;
                case "f":
                  b.push(12);
                  break;
                case "n":
                  b.push(10);
                  break;
                case "r":
                  b.push(13);
                  break;
                case "t":
                  b.push(9);
                  break;
                case "v":
                  b.push(11);
                  break;
                case "0":
                case "1":
                case "2":
                case "3":
                case "4":
                case "5":
                case "6":
                case "7":
                  {
                    const s = input.c;
                    const t = input.take(2);
                    if (t === false) {
                      return false;
                    }
                    const n = parseInt(s + t, 8);
                    if (isNaN(n)) {
                      return false;
                    }
                    b.push(n);
                    break;
                  }
                case "x":
                  {
                    const s = input.c;
                    const t = input.take(2);
                    if (t === false) {
                      return false;
                    }
                    const n = parseInt(s + t, 16);
                    if (isNaN(n)) {
                      return false;
                    }
                    b.push(n);
                    break;
                  }
                case "u":
                  {
                    const s = input.c;
                    const t = input.take(4);
                    if (t === false) {
                      return false;
                    }
                    const n = parseInt(s + t, 16);
                    if (isNaN(n)) {
                      return false;
                    }
                    const chunk = new Uint8Array(4);
                    const view = new DataView(chunk.buffer);
                    view.setInt32(0, n, true);
                    b.push(chunk[0], chunk[1], chunk[2], chunk[3]);
                    break;
                  }
                case "U":
                  {
                    const s = input.c;
                    const t = input.take(8);
                    if (t === false) {
                      return false;
                    }
                    const tc = _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.uEnc(s + t);
                    const chunk = new Uint8Array(8);
                    const view = new DataView(chunk.buffer);
                    view.setInt32(0, tc.lo, true);
                    view.setInt32(4, tc.hi, true);
                    b.push(chunk[0], chunk[1], chunk[2], chunk[3], chunk[4], chunk[5], chunk[6], chunk[7]);
                    break;
                  }
              }
            }
            break;
          default:
            b.push(input.c.charCodeAt(0));
        }
      }
      return new Uint8Array(b);
    }

    /***/
  }), (/* 43 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */createFeatureResolver: () => (/* binding */createFeatureResolver)
      /* harmony export */
    });
    /* harmony import */
    var _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(41);
    /* harmony import */
    var _proto_base64_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(22);
    function getFeatureSetDefaults(options) {
      return _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.FeatureSetDefaults.fromBinary(_proto_base64_js__WEBPACK_IMPORTED_MODULE_1__.protoBase64.dec(/*upstream-inject-feature-defaults-start*/
      "ChMY5gciACoMCAEQAhgCIAMoATACChMY5wciACoMCAIQARgBIAIoATABChMY6AciDAgBEAEYASACKAEwASoAIOYHKOgH"), options);
    }
    function createFeatureResolver(edition, compiledFeatureSetDefaults, serializationOptions) {
      const fds = compiledFeatureSetDefaults ?? getFeatureSetDefaults(serializationOptions);
      const min = fds.minimumEdition;
      const max = fds.maximumEdition;
      if (min === void 0 || max === void 0 || fds.defaults.some(d => d.edition === void 0)) {
        throw new Error("Invalid FeatureSetDefaults");
      }
      if (edition < min) {
        throw new Error(`Edition ${_google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.Edition[edition]} is earlier than the minimum supported edition ${_google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.Edition[min]}`);
      }
      if (max < edition) {
        throw new Error(`Edition ${_google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.Edition[edition]} is later than the maximum supported edition ${_google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.Edition[max]}`);
      }
      let highestMatch = void 0;
      for (const c of fds.defaults) {
        const e = c.edition ?? 0;
        if (e > edition) {
          continue;
        }
        if (highestMatch !== void 0 && highestMatch.e > e) {
          continue;
        }
        let f;
        if (c.fixedFeatures && c.overridableFeatures) {
          f = c.fixedFeatures;
          f.fromBinary(c.overridableFeatures.toBinary());
        } else if (c.fixedFeatures) {
          f = c.fixedFeatures;
        } else if (c.overridableFeatures) {
          f = c.overridableFeatures;
        } else {
          f = new _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.FeatureSet();
        }
        highestMatch = {
          e,
          f
        };
      }
      if (highestMatch === void 0) {
        throw new Error(`No valid default found for edition ${_google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.Edition[edition]}`);
      }
      const featureSetBin = highestMatch.f.toBinary(serializationOptions);
      return (...rest) => {
        const f = _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.FeatureSet.fromBinary(featureSetBin, serializationOptions);
        for (const c of rest) {
          if (c !== void 0) {
            f.fromBinary(c.toBinary(serializationOptions), serializationOptions);
          }
        }
        if (!validateMergedFeatures(f)) {
          throw new Error(`Invalid FeatureSet for edition ${_google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.Edition[edition]}`);
        }
        return f;
      };
    }
    function validateMergedFeatures(featureSet) {
      for (const fi of _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_0__.FeatureSet.fields.list()) {
        const v = featureSet[fi.localName];
        if (v === void 0) {
          return false;
        }
        if (fi.kind == "enum" && v === 0) {
          return false;
        }
      }
      return true;
    }

    /***/
  }), (/* 44 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */createRegistry: () => (/* binding */createRegistry)
      /* harmony export */
    });
    function createRegistry(...types) {
      const messages = {};
      const enums = {};
      const services = {};
      const extensionsByName = /* @__PURE__ */new Map();
      const extensionsByExtendee = /* @__PURE__ */new Map();
      const registry = {
        findMessage(typeName) {
          return messages[typeName];
        },
        findEnum(typeName) {
          return enums[typeName];
        },
        findService(typeName) {
          return services[typeName];
        },
        findExtensionFor(typeName, no) {
          return extensionsByExtendee.get(typeName)?.get(no) ?? void 0;
        },
        findExtension(typeName) {
          return extensionsByName.get(typeName) ?? void 0;
        }
      };
      function addType(type) {
        if ("fields" in type) {
          if (!registry.findMessage(type.typeName)) {
            messages[type.typeName] = type;
            type.fields.list().forEach(addField);
          }
        } else if ("methods" in type) {
          if (!registry.findService(type.typeName)) {
            services[type.typeName] = type;
            for (const method of Object.values(type.methods)) {
              addType(method.I);
              addType(method.O);
            }
          }
        } else if ("extendee" in type) {
          if (!extensionsByName.has(type.typeName)) {
            extensionsByName.set(type.typeName, type);
            const extendeeName = type.extendee.typeName;
            if (!extensionsByExtendee.has(extendeeName)) {
              extensionsByExtendee.set(extendeeName, /* @__PURE__ */new Map());
            }
            extensionsByExtendee.get(extendeeName)?.set(type.field.no, type);
            addType(type.extendee);
            addField(type.field);
          }
        } else {
          enums[type.typeName] = type;
        }
      }
      function addField(field) {
        if (field.kind == "message") {
          addType(field.T);
        } else if (field.kind == "map" && field.V.kind == "message") {
          addType(field.V.T);
        } else if (field.kind == "enum") {
          addType(field.T);
        }
      }
      for (const type of types) {
        addType(type);
      }
      return registry;
    }

    /***/
  }), (/* 45 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */createRegistryFromDescriptors: () => (/* binding */createRegistryFromDescriptors)
      /* harmony export */
    });
    /* harmony import */
    var _private_assert_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
    /* harmony import */
    var _proto2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(34);
    /* harmony import */
    var _private_names_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(33);
    /* harmony import */
    var _google_protobuf_timestamp_pb_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(46);
    /* harmony import */
    var _google_protobuf_duration_pb_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(47);
    /* harmony import */
    var _google_protobuf_any_pb_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(48);
    /* harmony import */
    var _google_protobuf_empty_pb_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(49);
    /* harmony import */
    var _google_protobuf_field_mask_pb_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(50);
    /* harmony import */
    var _google_protobuf_struct_pb_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(51);
    /* harmony import */
    var _private_enum_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(12);
    /* harmony import */
    var _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(52);
    /* harmony import */
    var _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(41);
    /* harmony import */
    var _create_descriptor_set_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(40);
    /* harmony import */
    var _is_message_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(26);
    const wkMessages = [_google_protobuf_any_pb_js__WEBPACK_IMPORTED_MODULE_6__.Any, _google_protobuf_duration_pb_js__WEBPACK_IMPORTED_MODULE_5__.Duration, _google_protobuf_empty_pb_js__WEBPACK_IMPORTED_MODULE_7__.Empty, _google_protobuf_field_mask_pb_js__WEBPACK_IMPORTED_MODULE_8__.FieldMask, _google_protobuf_struct_pb_js__WEBPACK_IMPORTED_MODULE_9__.Struct, _google_protobuf_struct_pb_js__WEBPACK_IMPORTED_MODULE_9__.Value, _google_protobuf_struct_pb_js__WEBPACK_IMPORTED_MODULE_9__.ListValue, _google_protobuf_timestamp_pb_js__WEBPACK_IMPORTED_MODULE_4__.Timestamp, _google_protobuf_duration_pb_js__WEBPACK_IMPORTED_MODULE_5__.Duration, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.DoubleValue, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.FloatValue, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.Int64Value, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.Int32Value, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.UInt32Value, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.UInt64Value, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.BoolValue, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.StringValue, _google_protobuf_wrappers_pb_js__WEBPACK_IMPORTED_MODULE_11__.BytesValue];
    const wkEnums = [(0, _private_enum_js__WEBPACK_IMPORTED_MODULE_10__.getEnumType)(_google_protobuf_struct_pb_js__WEBPACK_IMPORTED_MODULE_9__.NullValue)];
    function createRegistryFromDescriptors(input, replaceWkt = true) {
      const set = input instanceof Uint8Array || (0, _is_message_js__WEBPACK_IMPORTED_MODULE_14__.isMessage)(input, _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_12__.FileDescriptorSet) ? (0, _create_descriptor_set_js__WEBPACK_IMPORTED_MODULE_13__.createDescriptorSet)(input) : input;
      const enums = /* @__PURE__ */new Map();
      const messages = /* @__PURE__ */new Map();
      const extensions = /* @__PURE__ */new Map();
      const extensionsByExtendee = /* @__PURE__ */new Map();
      const services = {};
      if (replaceWkt) {
        for (const mt of wkMessages) {
          messages.set(mt.typeName, mt);
        }
        for (const et of wkEnums) {
          enums.set(et.typeName, et);
        }
      }
      return {
        /**
         * May raise an error on invalid descriptors.
         */
        findEnum(typeName) {
          const existing = enums.get(typeName);
          if (existing) {
            return existing;
          }
          const desc = set.enums.get(typeName);
          if (!desc) {
            return void 0;
          }
          const runtime = desc.file.syntax == "proto3" ? _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3 : _proto2_js__WEBPACK_IMPORTED_MODULE_2__.proto2;
          const type = runtime.makeEnumType(typeName, desc.values.map(u => ({
            no: u.number,
            name: u.name,
            localName: (0, _private_names_js__WEBPACK_IMPORTED_MODULE_3__.localName)(u)
          })), {});
          enums.set(typeName, type);
          return type;
        },
        /**
         * May raise an error on invalid descriptors.
         */
        findMessage(typeName) {
          const existing = messages.get(typeName);
          if (existing) {
            return existing;
          }
          const desc = set.messages.get(typeName);
          if (!desc) {
            return void 0;
          }
          const runtime = desc.file.syntax == "proto3" ? _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3 : _proto2_js__WEBPACK_IMPORTED_MODULE_2__.proto2;
          const fields = [];
          const type = runtime.makeMessageType(typeName, () => fields, {
            localName: (0, _private_names_js__WEBPACK_IMPORTED_MODULE_3__.localName)(desc)
          });
          messages.set(typeName, type);
          for (const field of desc.fields) {
            fields.push(makeFieldInfo(field, this));
          }
          return type;
        },
        /**
         * May raise an error on invalid descriptors.
         */
        findService(typeName) {
          const existing = services[typeName];
          if (existing) {
            return existing;
          }
          const desc = set.services.get(typeName);
          if (!desc) {
            return void 0;
          }
          const methods = {};
          for (const method of desc.methods) {
            const I = resolve(method.input, this, method);
            const O = resolve(method.output, this, method);
            methods[(0, _private_names_js__WEBPACK_IMPORTED_MODULE_3__.localName)(method)] = {
              name: method.name,
              I,
              O,
              kind: method.methodKind,
              idempotency: method.idempotency
              // We do not surface options at this time
              // options: {},
            };
          }
          return services[typeName] = {
            typeName: desc.typeName,
            methods
          };
        },
        /**
         * May raise an error on invalid descriptors.
         */
        findExtensionFor(typeName, no) {
          if (!set.messages.has(typeName)) {
            return void 0;
          }
          let extensionsByNo = extensionsByExtendee.get(typeName);
          if (!extensionsByNo) {
            extensionsByNo = /* @__PURE__ */new Map();
            extensionsByExtendee.set(typeName, extensionsByNo);
            for (const desc2 of set.extensions.values()) {
              if (desc2.extendee.typeName == typeName) {
                extensionsByNo.set(desc2.number, desc2);
              }
            }
          }
          const desc = extensionsByExtendee.get(typeName)?.get(no);
          return desc ? this.findExtension(desc.typeName) : void 0;
        },
        /**
         * May raise an error on invalid descriptors.
         */
        findExtension(typeName) {
          const existing = extensions.get(typeName);
          if (existing) {
            return existing;
          }
          const desc = set.extensions.get(typeName);
          if (!desc) {
            return void 0;
          }
          const extendee = resolve(desc.extendee, this, desc);
          const runtime = desc.file.syntax == "proto3" ? _proto3_js__WEBPACK_IMPORTED_MODULE_1__.proto3 : _proto2_js__WEBPACK_IMPORTED_MODULE_2__.proto2;
          const ext = runtime.makeExtension(typeName, extendee, makeFieldInfo(desc, this));
          extensions.set(typeName, ext);
          return ext;
        }
      };
    }
    function makeFieldInfo(desc, registry) {
      const f = {
        kind: desc.fieldKind,
        no: desc.number,
        name: desc.name,
        jsonName: desc.jsonName,
        delimited: desc.proto.type == _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_12__.FieldDescriptorProto_Type.GROUP,
        repeated: desc.repeated,
        packed: desc.packed,
        oneof: desc.oneof?.name,
        opt: desc.optional,
        req: desc.proto.label === _google_protobuf_descriptor_pb_js__WEBPACK_IMPORTED_MODULE_12__.FieldDescriptorProto_Label.REQUIRED
      };
      switch (desc.fieldKind) {
        case "map":
          {
            (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_0__.assert)(desc.kind == "field");
            let T;
            switch (desc.mapValue.kind) {
              case "scalar":
                T = desc.mapValue.scalar;
                break;
              case "enum":
                {
                  T = resolve(desc.mapValue.enum, registry, desc);
                  break;
                }
              case "message":
                {
                  T = resolve(desc.mapValue.message, registry, desc);
                  break;
                }
            }
            f.K = desc.mapKey;
            f.V = {
              kind: desc.mapValue.kind,
              T
            };
            break;
          }
        case "message":
          {
            f.T = resolve(desc.message, registry, desc);
            break;
          }
        case "enum":
          {
            f.T = resolve(desc.enum, registry, desc);
            f.default = desc.getDefaultValue();
            break;
          }
        case "scalar":
          {
            f.L = desc.longType;
            f.T = desc.scalar;
            f.default = desc.getDefaultValue();
            break;
          }
      }
      return f;
    }
    function resolve(desc, registry, context) {
      const type = desc.kind == "message" ? registry.findMessage(desc.typeName) : registry.findEnum(desc.typeName);
      (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_0__.assert)(type, `${desc.toString()}" for ${context.toString()} not found`);
      return type;
    }

    /***/
  }), (/* 46 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Timestamp: () => (/* binding */Timestamp)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(18);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(10);
    const _Timestamp = class _Timestamp extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * Represents seconds of UTC time since Unix epoch
         * 1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to
         * 9999-12-31T23:59:59Z inclusive.
         *
         * @generated from field: int64 seconds = 1;
         */
        this.seconds = _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.zero;
        /**
         * Non-negative fractions of a second at nanosecond resolution. Negative
         * second values with fractions must still have non-negative nanos values
         * that count forward in time. Must be from 0 to 999,999,999
         * inclusive.
         *
         * @generated from field: int32 nanos = 2;
         */
        this.nanos = 0;
        _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.util.initPartial(data, this);
      }
      fromJson(json, options) {
        if (typeof json !== "string") {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${_proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.json.debug(json)}`);
        }
        const matches = json.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
        if (!matches) {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string`);
        }
        const ms = Date.parse(matches[1] + "-" + matches[2] + "-" + matches[3] + "T" + matches[4] + ":" + matches[5] + ":" + matches[6] + (matches[8] ? matches[8] : "Z"));
        if (Number.isNaN(ms)) {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string`);
        }
        if (ms < Date.parse("0001-01-01T00:00:00Z") || ms > Date.parse("9999-12-31T23:59:59Z")) {
          throw new Error(`cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
        }
        this.seconds = _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.parse(ms / 1e3);
        this.nanos = 0;
        if (matches[7]) {
          this.nanos = parseInt("1" + matches[7] + "0".repeat(9 - matches[7].length)) - 1e9;
        }
        return this;
      }
      toJson(options) {
        const ms = Number(this.seconds) * 1e3;
        if (ms < Date.parse("0001-01-01T00:00:00Z") || ms > Date.parse("9999-12-31T23:59:59Z")) {
          throw new Error(`cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
        }
        if (this.nanos < 0) {
          throw new Error(`cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative`);
        }
        let z = "Z";
        if (this.nanos > 0) {
          const nanosStr = (this.nanos + 1e9).toString().substring(1);
          if (nanosStr.substring(3) === "000000") {
            z = "." + nanosStr.substring(0, 3) + "Z";
          } else if (nanosStr.substring(6) === "000") {
            z = "." + nanosStr.substring(0, 6) + "Z";
          } else {
            z = "." + nanosStr + "Z";
          }
        }
        return new Date(ms).toISOString().replace(".000Z", z);
      }
      toDate() {
        return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
      }
      static now() {
        return _Timestamp.fromDate(/* @__PURE__ */new Date());
      }
      static fromDate(date) {
        const ms = date.getTime();
        return new _Timestamp({
          seconds: _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.parse(Math.floor(ms / 1e3)),
          nanos: ms % 1e3 * 1e6
        });
      }
      static fromBinary(bytes, options) {
        return new _Timestamp().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Timestamp().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Timestamp().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.util.equals(_Timestamp, a, b);
      }
    };
    _Timestamp.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3;
    _Timestamp.typeName = "google.protobuf.Timestamp";
    _Timestamp.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "seconds",
      kind: "scalar",
      T: 3
      /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "nanos",
      kind: "scalar",
      T: 5
      /* ScalarType.INT32 */
    }]);
    let Timestamp = _Timestamp;

    /***/
  }), (/* 47 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */Duration: () => (/* binding */Duration)
      /* harmony export */
    });
    /* harmony import */
    var _message_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
    /* harmony import */
    var _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(18);
    /* harmony import */
    var _proto3_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(10);
    const _Duration = class _Duration extends _message_js__WEBPACK_IMPORTED_MODULE_0__.Message {
      constructor(data) {
        super();
        /**
         * Signed seconds of the span of time. Must be from -315,576,000,000
         * to +315,576,000,000 inclusive. Note: these bounds are computed from:
         * 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years
         *
         * @generated from field: int64 seconds = 1;
         */
        this.seconds = _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.zero;
        /**
         * Signed fractions of a second at nanosecond resolution of the span
         * of time. Durations less than one second are represented with a 0
         * `seconds` field and a positive or negative `nanos` field. For durations
         * of one second or more, a non-zero value for the `nanos` field must be
         * of the same sign as the `seconds` field. Must be from -999,999,999
         * to +999,999,999 inclusive.
         *
         * @generated from field: int32 nanos = 2;
         */
        this.nanos = 0;
        _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.util.initPartial(data, this);
      }
      fromJson(json, options) {
        if (typeof json !== "string") {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${_proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.json.debug(json)}`);
        }
        const match = json.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
        if (match === null) {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${_proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.json.debug(json)}`);
        }
        const longSeconds = Number(match[1]);
        if (longSeconds > 315576e6 || longSeconds < -315576e6) {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${_proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.json.debug(json)}`);
        }
        this.seconds = _proto_int64_js__WEBPACK_IMPORTED_MODULE_1__.protoInt64.parse(longSeconds);
        if (typeof match[2] == "string") {
          const nanosStr = match[2] + "0".repeat(9 - match[2].length);
          this.nanos = parseInt(nanosStr);
          if (longSeconds < 0 || Object.is(longSeconds, -0)) {
            this.nanos = -this.nanos;
          }
        }
        return this;
      }
      toJson(options) {
        if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) {
          throw new Error(`cannot encode google.protobuf.Duration to JSON: value out of range`);
        }
        let text = this.seconds.toString();
        if (this.nanos !== 0) {
          let nanosStr = Math.abs(this.nanos).toString();
          nanosStr = "0".repeat(9 - nanosStr.length) + nanosStr;
          if (nanosStr.substring(3) === "000000") {
            nanosStr = nanosStr.substring(0, 3);
          } else if (nanosStr.substring(6) === "000") {
            nanosStr = nanosStr.substring(0, 6);
          }
          text += "." + nanosStr;
          if (this.nanos < 0 && Number(this.seconds) == 0) {
            text = "-" + text;
          }
        }
        return text + "s";
      }
      static fromBinary(bytes, options) {
        return new _Duration().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Duration().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Duration().fromJsonString(jsonString, options);
      }
      static equals(a, b) {
        return _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.util.equals(_Duration, a, b);
      }
    };
    _Duration.runtime = _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3;
    _Duration.typeName = "google.protobuf.Duration";
    _Duration.fields = _proto3_js__WEBPACK_IMPORTED_MODULE_2__.proto3.util.newFieldList(() => [{
      no: 1,
      name: "seconds",
      kind: "scalar",
      T: 3
      /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "nanos",
      kind: "scalar",
      T: 5
      /* ScalarType.INT32 */
    }]);
    let Duration = _Duration;

    /***/
  }