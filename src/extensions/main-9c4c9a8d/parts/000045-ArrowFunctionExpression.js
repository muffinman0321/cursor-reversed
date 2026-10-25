(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */makeUtilCommon: () => (/* binding */makeUtilCommon)
      /* harmony export */
    });
    /* harmony import */
    var _enum_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(12);
    /* harmony import */
    var _scalars_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(17);
    /* harmony import */
    var _scalar_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(20);
    /* harmony import */
    var _is_message_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(26);
    function makeUtilCommon() {
      return {
        setEnumType: _enum_js__WEBPACK_IMPORTED_MODULE_0__.setEnumType,
        initPartial(source, target) {
          if (source === void 0) {
            return;
          }
          const type = target.getType();
          for (const member of type.fields.byMember()) {
            const localName = member.localName,
              t = target,
              s = source;
            if (s[localName] == null) {
              continue;
            }
            switch (member.kind) {
              case "oneof":
                const sk = s[localName].case;
                if (sk === void 0) {
                  continue;
                }
                const sourceField = member.findField(sk);
                let val = s[localName].value;
                if (sourceField && sourceField.kind == "message" && !(0, _is_message_js__WEBPACK_IMPORTED_MODULE_3__.isMessage)(val, sourceField.T)) {
                  val = new sourceField.T(val);
                } else if (sourceField && sourceField.kind === "scalar" && sourceField.T === _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BYTES) {
                  val = toU8Arr(val);
                }
                t[localName] = {
                  case: sk,
                  value: val
                };
                break;
              case "scalar":
              case "enum":
                let copy = s[localName];
                if (member.T === _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BYTES) {
                  copy = member.repeated ? copy.map(toU8Arr) : toU8Arr(copy);
                }
                t[localName] = copy;
                break;
              case "map":
                switch (member.V.kind) {
                  case "scalar":
                  case "enum":
                    if (member.V.T === _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BYTES) {
                      for (const [k, v] of Object.entries(s[localName])) {
                        t[localName][k] = toU8Arr(v);
                      }
                    } else {
                      Object.assign(t[localName], s[localName]);
                    }
                    break;
                  case "message":
                    const messageType = member.V.T;
                    for (const k of Object.keys(s[localName])) {
                      let val2 = s[localName][k];
                      if (!messageType.fieldWrapper) {
                        val2 = new messageType(val2);
                      }
                      t[localName][k] = val2;
                    }
                    break;
                }
                break;
              case "message":
                const mt = member.T;
                if (member.repeated) {
                  t[localName] = s[localName].map(val2 => (0, _is_message_js__WEBPACK_IMPORTED_MODULE_3__.isMessage)(val2, mt) ? val2 : new mt(val2));
                } else {
                  const val2 = s[localName];
                  if (mt.fieldWrapper) {
                    if (
                    // We can't use BytesValue.typeName as that will create a circular import
                    mt.typeName === "google.protobuf.BytesValue") {
                      t[localName] = toU8Arr(val2);
                    } else {
                      t[localName] = val2;
                    }
                  } else {
                    t[localName] = (0, _is_message_js__WEBPACK_IMPORTED_MODULE_3__.isMessage)(val2, mt) ? val2 : new mt(val2);
                  }
                }
                break;
            }
          }
        },
        // TODO use isFieldSet() here to support future field presence
        equals(type, a, b) {
          if (a === b) {
            return true;
          }
          if (!a || !b) {
            return false;
          }
          return type.fields.byMember().every(m => {
            const va = a[m.localName];
            const vb = b[m.localName];
            if (m.repeated) {
              if (va.length !== vb.length) {
                return false;
              }
              switch (m.kind) {
                case "message":
                  return va.every((a2, i) => m.T.equals(a2, vb[i]));
                case "scalar":
                  return va.every((a2, i) => (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(m.T, a2, vb[i]));
                case "enum":
                  return va.every((a2, i) => (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT32, a2, vb[i]));
              }
              throw new Error(`repeated cannot contain ${m.kind}`);
            }
            switch (m.kind) {
              case "message":
                return m.T.equals(va, vb);
              case "enum":
                return (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT32, va, vb);
              case "scalar":
                return (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(m.T, va, vb);
              case "oneof":
                if (va.case !== vb.case) {
                  return false;
                }
                const s = m.findField(va.case);
                if (s === void 0) {
                  return true;
                }
                switch (s.kind) {
                  case "message":
                    return s.T.equals(va.value, vb.value);
                  case "enum":
                    return (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT32, va.value, vb.value);
                  case "scalar":
                    return (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(s.T, va.value, vb.value);
                }
                throw new Error(`oneof cannot contain ${s.kind}`);
              case "map":
                const keys = Object.keys(va).concat(Object.keys(vb));
                switch (m.V.kind) {
                  case "message":
                    const messageType = m.V.T;
                    return keys.every(k => messageType.equals(va[k], vb[k]));
                  case "enum":
                    return keys.every(k => (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(_scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.INT32, va[k], vb[k]));
                  case "scalar":
                    const scalarType = m.V.T;
                    return keys.every(k => (0, _scalars_js__WEBPACK_IMPORTED_MODULE_1__.scalarEquals)(scalarType, va[k], vb[k]));
                }
                break;
            }
          });
        },
        // TODO use isFieldSet() here to support future field presence
        clone(message) {
          const type = message.getType(),
            target = new type(),
            any = target;
          for (const member of type.fields.byMember()) {
            const source = message[member.localName];
            let copy;
            if (member.repeated) {
              copy = source.map(cloneSingularField);
            } else if (member.kind == "map") {
              copy = any[member.localName];
              for (const [key, v] of Object.entries(source)) {
                copy[key] = cloneSingularField(v);
              }
            } else if (member.kind == "oneof") {
              const f = member.findField(source.case);
              copy = f ? {
                case: source.case,
                value: cloneSingularField(source.value)
              } : {
                case: void 0
              };
            } else {
              copy = cloneSingularField(source);
            }
            any[member.localName] = copy;
          }
          for (const uf of type.runtime.bin.listUnknownFields(message)) {
            type.runtime.bin.onUnknownField(any, uf.no, uf.wireType, uf.data);
          }
          return target;
        }
      };
    }
    function cloneSingularField(value) {
      if (value === void 0) {
        return value;
      }
      if ((0, _is_message_js__WEBPACK_IMPORTED_MODULE_3__.isMessage)(value)) {
        return value.clone();
      }
      if (value instanceof Uint8Array) {
        const c = new Uint8Array(value.byteLength);
        c.set(value);
        return c;
      }
      return value;
    }
    function toU8Arr(input) {
      return input instanceof Uint8Array ? input : new Uint8Array(input);
    }

    /***/
  }), (/* 30 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */InternalFieldList: () => (/* binding */InternalFieldList)
      /* harmony export */
    });
    class InternalFieldList {
      constructor(fields, normalizer) {
        this._fields = fields;
        this._normalizer = normalizer;
      }
      findJsonName(jsonName) {
        if (!this.jsonNames) {
          const t = {};
          for (const f of this.list()) {
            t[f.jsonName] = t[f.name] = f;
          }
          this.jsonNames = t;
        }
        return this.jsonNames[jsonName];
      }
      find(fieldNo) {
        if (!this.numbers) {
          const t = {};
          for (const f of this.list()) {
            t[f.no] = f;
          }
          this.numbers = t;
        }
        return this.numbers[fieldNo];
      }
      list() {
        if (!this.all) {
          this.all = this._normalizer(this._fields);
        }
        return this.all;
      }
      byNumber() {
        if (!this.numbersAsc) {
          this.numbersAsc = this.list().concat().sort((a, b) => a.no - b.no);
        }
        return this.numbersAsc;
      }
      byMember() {
        if (!this.members) {
          this.members = [];
          const a = this.members;
          let o;
          for (const f of this.list()) {
            if (f.oneof) {
              if (f.oneof !== o) {
                o = f.oneof;
                a.push(o);
              }
            } else {
              a.push(f);
            }
          }
        }
        return this.members;
      }
    }

    /***/
  }), (/* 31 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */normalizeFieldInfos: () => (/* binding */normalizeFieldInfos)
      /* harmony export */
    });
    /* harmony import */
    var _field_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(32);
    /* harmony import */
    var _names_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(33);
    /* harmony import */
    var _scalar_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(20);
    function normalizeFieldInfos(fieldInfos, packedByDefault) {
      const r = [];
      let o;
      for (const field of typeof fieldInfos == "function" ? fieldInfos() : fieldInfos) {
        const f = field;
        f.localName = (0, _names_js__WEBPACK_IMPORTED_MODULE_1__.localFieldName)(field.name, field.oneof !== void 0);
        f.jsonName = field.jsonName ?? (0, _names_js__WEBPACK_IMPORTED_MODULE_1__.fieldJsonName)(field.name);
        f.repeated = field.repeated ?? false;
        if (field.kind == "scalar") {
          f.L = field.L ?? _scalar_js__WEBPACK_IMPORTED_MODULE_2__.LongType.BIGINT;
        }
        f.delimited = field.delimited ?? false;
        f.req = field.req ?? false;
        f.opt = field.opt ?? false;
        if (field.packed === void 0) {
          if (packedByDefault) {
            f.packed = field.kind == "enum" || field.kind == "scalar" && field.T != _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.BYTES && field.T != _scalar_js__WEBPACK_IMPORTED_MODULE_2__.ScalarType.STRING;
          } else {
            f.packed = false;
          }
        }
        if (field.oneof !== void 0) {
          const ooname = typeof field.oneof == "string" ? field.oneof : field.oneof.name;
          if (!o || o.name != ooname) {
            o = new _field_js__WEBPACK_IMPORTED_MODULE_0__.InternalOneofInfo(ooname);
          }
          f.oneof = o;
          o.addField(f);
        }
        r.push(f);
      }
      return r;
    }

    /***/
  }), (/* 32 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */InternalOneofInfo: () => (/* binding */InternalOneofInfo)
      /* harmony export */
    });
    /* harmony import */
    var _names_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(33);
    /* harmony import */
    var _assert_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(13);
    class InternalOneofInfo {
      constructor(name) {
        this.kind = "oneof";
        this.repeated = false;
        this.packed = false;
        this.opt = false;
        this.req = false;
        this.default = void 0;
        this.fields = [];
        this.name = name;
        this.localName = (0, _names_js__WEBPACK_IMPORTED_MODULE_0__.localOneofName)(name);
      }
      addField(field) {
        ;
        (0, _assert_js__WEBPACK_IMPORTED_MODULE_1__.assert)(field.oneof === this, `field ${field.name} not one of ${this.name}`);
        this.fields.push(field);
      }
      findField(localName) {
        if (!this._lookup) {
          this._lookup = /* @__PURE__ */Object.create(null);
          for (let i = 0; i < this.fields.length; i++) {
            this._lookup[this.fields[i].localName] = this.fields[i];
          }
        }
        return this._lookup[localName];
      }
    }

    /***/
  }), (/* 33 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */fieldJsonName: () => (/* binding */fieldJsonName),
      /* harmony export */findEnumSharedPrefix: () => (/* binding */findEnumSharedPrefix),
      /* harmony export */localFieldName: () => (/* binding */localFieldName),
      /* harmony export */localName: () => (/* binding */localName),
      /* harmony export */localOneofName: () => (/* binding */localOneofName),
      /* harmony export */safeIdentifier: () => (/* binding */safeIdentifier),
      /* harmony export */safeObjectProperty: () => (/* binding */safeObjectProperty)
      /* harmony export */
    });
    function localName(desc) {
      switch (desc.kind) {
        case "field":
          return localFieldName(desc.name, desc.oneof !== void 0);
        case "oneof":
          return localOneofName(desc.name);
        case "enum":
        case "message":
        case "service":
        case "extension":
          {
            const pkg = desc.file.proto.package;
            const offset = pkg === void 0 ? 0 : pkg.length + 1;
            const name = desc.typeName.substring(offset).replace(/\./g, "_");
            return safeObjectProperty(safeIdentifier(name));
          }
        case "enum_value":
          {
            let name = desc.name;
            const sharedPrefix = desc.parent.sharedPrefix;
            if (sharedPrefix !== void 0) {
              name = name.substring(sharedPrefix.length);
            }
            return safeObjectProperty(name);
          }
        case "rpc":
          {
            let name = desc.name;
            if (name.length == 0) {
              return name;
            }
            name = name[0].toLowerCase() + name.substring(1);
            return safeObjectProperty(name);
          }
      }
    }
    function localFieldName(protoName, inOneof) {
      const name = protoCamelCase(protoName);
      if (inOneof) {
        return name;
      }
      return safeObjectProperty(safeMessageProperty(name));
    }
    function localOneofName(protoName) {
      return localFieldName(protoName, false);
    }
    const fieldJsonName = protoCamelCase;
    function findEnumSharedPrefix(enumName, valueNames) {
      const prefix = camelToSnakeCase(enumName) + "_";
      for (const name of valueNames) {
        if (!name.toLowerCase().startsWith(prefix)) {
          return void 0;
        }
        const shortName = name.substring(prefix.length);
        if (shortName.length == 0) {
          return void 0;
        }
        if (/^\d/.test(shortName)) {
          return void 0;
        }
      }
      return prefix;
    }
    function camelToSnakeCase(camel) {
      return (camel.substring(0, 1) + camel.substring(1).replace(/[A-Z]/g, c => "_" + c)).toLowerCase();
    }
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
    const reservedIdentifiers = /* @__PURE__ */new Set([
    // ECMAScript 2015 keywords
    "break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "null", "return", "super", "switch", "this", "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield",
    // ECMAScript 2015 future reserved keywords
    "enum", "implements", "interface", "let", "package", "private", "protected", "public", "static",
    // Class name cannot be 'Object' when targeting ES5 with module CommonJS
    "Object",
    // TypeScript keywords that cannot be used for types (as opposed to variables)
    "bigint", "number", "boolean", "string", "object",
    // Identifiers reserved for the runtime, so we can generate legible code
    "globalThis", "Uint8Array", "Partial"]);
    const reservedObjectProperties = /* @__PURE__ */new Set([
    // names reserved by JavaScript
    "constructor", "toString", "toJSON", "valueOf"]);
    const reservedMessageProperties = /* @__PURE__ */new Set([
    // names reserved by the runtime
    "getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString",
    // names reserved by the runtime for the future
    "toObject"]);
    const fallback = name => `${name}$`;
    const safeMessageProperty = name => {
      if (reservedMessageProperties.has(name)) {
        return fallback(name);
      }
      return name;
    };
    const safeObjectProperty = name => {
      if (reservedObjectProperties.has(name)) {
        return fallback(name);
      }
      return name;
    };
    const safeIdentifier = name => {
      if (reservedIdentifiers.has(name)) {
        return fallback(name);
      }
      return name;
    };

    /***/
  }), (/* 34 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */proto2: () => (/* binding */proto2)
      /* harmony export */
    });
    /* harmony import */
    var _private_proto_runtime_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(11);
    /* harmony import */
    var _private_field_list_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(30);
    /* harmony import */
    var _private_field_normalize_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(31);
    const proto2 = (0, _private_proto_runtime_js__WEBPACK_IMPORTED_MODULE_0__.makeProtoRuntime)("proto2", fields => {
      return new _private_field_list_js__WEBPACK_IMPORTED_MODULE_1__.InternalFieldList(fields, source => (0, _private_field_normalize_js__WEBPACK_IMPORTED_MODULE_2__.normalizeFieldInfos)(source, false));
    },
    // TODO merge with proto3 and initExtensionField, also see initPartial, equals, clone
    target => {
      for (const member of target.getType().fields.byMember()) {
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
          case "map":
            t[name] = {};
            break;
          case "scalar":
          case "enum":
          case "message":
            break;
        }
      }
    });

    /***/
  }), (/* 35 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */protoDouble: () => (/* binding */protoDouble)
      /* harmony export */
    });
    const protoDouble = {
      NaN: Number.NaN,
      POSITIVE_INFINITY: Number.POSITIVE_INFINITY,
      NEGATIVE_INFINITY: Number.NEGATIVE_INFINITY
    };

    /***/
  }), (/* 36 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */protoDelimited: () => (/* binding */protoDelimited)
      /* harmony export */
    });
    /* harmony import */
    var _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(28);
    const protoDelimited = {
      /**
       * Serialize a message, prefixing it with its size.
       */
      enc(message, options) {
        const opt = message.getType().runtime.bin.makeWriteOptions(options);
        return opt.writerFactory().bytes(message.toBinary(opt)).finish();
      },
      /**
       * Parse a size-delimited message, ignoring extra bytes.
       */
      dec(type, bytes, options) {
        const opt = type.runtime.bin.makeReadOptions(options);
        return type.fromBinary(opt.readerFactory(bytes).bytes(), opt);
      },
      /**
       * Parse a stream of size-delimited messages.
       */
      async *decStream(type, iterable) {
        function append(buffer2, chunk) {
          const n = new Uint8Array(buffer2.byteLength + chunk.byteLength);
          n.set(buffer2);
          n.set(chunk, buffer2.length);
          return n;
        }
        let buffer = new Uint8Array(0);
        for await (const chunk of iterable) {
          buffer = append(buffer, chunk);
          for (;;) {
            const size = protoDelimited.peekSize(buffer);
            if (size.eof) {
              break;
            }
            if (size.offset + size.size > buffer.byteLength) {
              break;
            }
            yield protoDelimited.dec(type, buffer);
            buffer = buffer.subarray(size.offset + size.size);
          }
        }
        if (buffer.byteLength > 0) {
          throw new Error("incomplete data");
        }
      },
      /**
       * Decodes the size from the given size-delimited message, which may be
       * incomplete.
       *
       * Returns an object with the following properties:
       * - size: The size of the delimited message in bytes
       * - offset: The offset in the given byte array where the message starts
       * - eof: true
       *
       * If the size-delimited data does not include all bytes of the varint size,
       * the following object is returned:
       * - size: null
       * - offset: null
       * - eof: false
       *
       * This function can be used to implement parsing of size-delimited messages
       * from a stream.
       */
      peekSize(data) {
        const sizeEof = {
          eof: true,
          size: null,
          offset: null
        };
        for (let i = 0; i < 10; i++) {
          if (i > data.byteLength) {
            return sizeEof;
          }
          if ((data[i] & 128) == 0) {
            const reader = new _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.BinaryReader(data);
            let size;
            try {
              size = reader.uint32();
            } catch (e) {
              if (e instanceof RangeError) {
                return sizeEof;
              }
              throw e;
            }
            return {
              eof: false,
              size,
              offset: reader.pos
            };
          }
        }
        throw new Error("invalid varint");
      }
    };

    /***/
  }), (/* 37 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */codegenInfo: () => (/* binding */codegenInfo)
      /* harmony export */
    });
    /* harmony import */
    var _private_names_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(33);
    /* harmony import */
    var _private_field_wrapper_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(25);
    /* harmony import */
    var _private_scalars_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(17);
    /* harmony import */
    var _private_reify_wkt_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(38);
    const packageName = "@bufbuild/protobuf";
    const codegenInfo = {
      packageName: "@bufbuild/protobuf",
      localName: _private_names_js__WEBPACK_IMPORTED_MODULE_0__.localName,
      reifyWkt: _private_reify_wkt_js__WEBPACK_IMPORTED_MODULE_3__.reifyWkt,
      getUnwrappedFieldType: _private_field_wrapper_js__WEBPACK_IMPORTED_MODULE_1__.getUnwrappedFieldType,
      scalarDefaultValue: _private_scalars_js__WEBPACK_IMPORTED_MODULE_2__.scalarZeroValue,
      scalarZeroValue: _private_scalars_js__WEBPACK_IMPORTED_MODULE_2__.scalarZeroValue,
      safeIdentifier: _private_names_js__WEBPACK_IMPORTED_MODULE_0__.safeIdentifier,
      safeObjectProperty: _private_names_js__WEBPACK_IMPORTED_MODULE_0__.safeObjectProperty,
      // prettier-ignore
      symbols: {
        proto2: {
          typeOnly: false,
          privateImportPath: "./proto2.js",
          publicImportPath: packageName
        },
        proto3: {
          typeOnly: false,
          privateImportPath: "./proto3.js",
          publicImportPath: packageName
        },
        Message: {
          typeOnly: false,
          privateImportPath: "./message.js",
          publicImportPath: packageName
        },
        PartialMessage: {
          typeOnly: true,
          privateImportPath: "./message.js",
          publicImportPath: packageName
        },
        PlainMessage: {
          typeOnly: true,
          privateImportPath: "./message.js",
          publicImportPath: packageName
        },
        FieldList: {
          typeOnly: true,
          privateImportPath: "./field-list.js",
          publicImportPath: packageName
        },
        MessageType: {
          typeOnly: true,
          privateImportPath: "./message-type.js",
          publicImportPath: packageName
        },
        Extension: {
          typeOnly: true,
          privateImportPath: "./extension.js",
          publicImportPath: packageName
        },
        BinaryReadOptions: {
          typeOnly: true,
          privateImportPath: "./binary-format.js",
          publicImportPath: packageName
        },
        BinaryWriteOptions: {
          typeOnly: true,
          privateImportPath: "./binary-format.js",
          publicImportPath: packageName
        },
        JsonReadOptions: {
          typeOnly: true,
          privateImportPath: "./json-format.js",
          publicImportPath: packageName
        },
        JsonWriteOptions: {
          typeOnly: true,
          privateImportPath: "./json-format.js",
          publicImportPath: packageName
        },
        JsonValue: {
          typeOnly: true,
          privateImportPath: "./json-format.js",
          publicImportPath: packageName
        },
        JsonObject: {
          typeOnly: true,
          privateImportPath: "./json-format.js",
          publicImportPath: packageName
        },
        protoDouble: {
          typeOnly: false,
          privateImportPath: "./proto-double.js",
          publicImportPath: packageName
        },
        protoInt64: {
          typeOnly: false,
          privateImportPath: "./proto-int64.js",
          publicImportPath: packageName
        },
        ScalarType: {
          typeOnly: false,
          privateImportPath: "./scalar.js",
          publicImportPath: packageName
        },
        LongType: {
          typeOnly: false,
          privateImportPath: "./scalar.js",
          publicImportPath: packageName
        },
        MethodKind: {
          typeOnly: false,
          privateImportPath: "./service-type.js",
          publicImportPath: packageName
        },
        MethodIdempotency: {
          typeOnly: false,
          privateImportPath: "./service-type.js",
          publicImportPath: packageName
        },
        IMessageTypeRegistry: {
          typeOnly: true,
          privateImportPath: "./type-registry.js",
          publicImportPath: packageName
        }
      },
      wktSourceFiles: ["google/protobuf/compiler/plugin.proto", "google/protobuf/any.proto", "google/protobuf/api.proto", "google/protobuf/descriptor.proto", "google/protobuf/duration.proto", "google/protobuf/empty.proto", "google/protobuf/field_mask.proto", "google/protobuf/source_context.proto", "google/protobuf/struct.proto", "google/protobuf/timestamp.proto", "google/protobuf/type.proto", "google/protobuf/wrappers.proto"]
    };

    /***/
  }