(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */makeBinaryFormat: () => (/* binding */makeBinaryFormat),
      /* harmony export */writeMapEntry: () => (/* binding */writeMapEntry)
      /* harmony export */
    });
    /* harmony import */
    var _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(28);
    /* harmony import */
    var _field_wrapper_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(25);
    /* harmony import */
    var _scalars_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(17);
    /* harmony import */
    var _assert_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(13);
    /* harmony import */
    var _reflect_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(24);
    /* harmony import */
    var _scalar_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(20);
    /* harmony import */
    var _is_message_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(26);
    const unknownFieldsSymbol = Symbol("@bufbuild/protobuf/unknown-fields");
    const readDefaults = {
      readUnknownFields: true,
      readerFactory: bytes => new _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.BinaryReader(bytes)
    };
    const writeDefaults = {
      writeUnknownFields: true,
      writerFactory: () => new _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.BinaryWriter()
    };
    function makeReadOptions(options) {
      return options ? {
        ...readDefaults,
        ...options
      } : readDefaults;
    }
    function makeWriteOptions(options) {
      return options ? {
        ...writeDefaults,
        ...options
      } : writeDefaults;
    }
    function makeBinaryFormat() {
      return {
        makeReadOptions,
        makeWriteOptions,
        listUnknownFields(message) {
          return message[unknownFieldsSymbol] ?? [];
        },
        discardUnknownFields(message) {
          delete message[unknownFieldsSymbol];
        },
        writeUnknownFields(message, writer) {
          const m = message;
          const c = m[unknownFieldsSymbol];
          if (c) {
            for (const f of c) {
              writer.tag(f.no, f.wireType).raw(f.data);
            }
          }
        },
        onUnknownField(message, no, wireType, data) {
          const m = message;
          if (!Array.isArray(m[unknownFieldsSymbol])) {
            m[unknownFieldsSymbol] = [];
          }
          m[unknownFieldsSymbol].push({
            no,
            wireType,
            data: new Uint8Array(data)
          });
        },
        readMessage(message, reader, lengthOrEndTagFieldNo, options, delimitedMessageEncoding) {
          const type = message.getType();
          const end = delimitedMessageEncoding ? reader.len : reader.pos + lengthOrEndTagFieldNo;
          let fieldNo, wireType;
          while (reader.pos < end) {
            [fieldNo, wireType] = reader.tag();
            if (delimitedMessageEncoding === true && wireType == _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.EndGroup) {
              break;
            }
            const field = type.fields.find(fieldNo);
            if (!field) {
              const data = reader.skip(wireType, fieldNo);
              if (options.readUnknownFields) {
                this.onUnknownField(message, fieldNo, wireType, data);
              }
              continue;
            }
            readField(message, reader, field, wireType, options);
          }
          if (delimitedMessageEncoding && (
          // eslint-disable-line @typescript-eslint/strict-boolean-expressions
          wireType != _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.EndGroup || fieldNo !== lengthOrEndTagFieldNo)) {
            throw new Error(`invalid end group tag`);
          }
        },
        readField,
        writeMessage(message, writer, options) {
          const type = message.getType();
          for (const field of type.fields.byNumber()) {
            if (!(0, _reflect_js__WEBPACK_IMPORTED_MODULE_4__.isFieldSet)(field, message)) {
              if (field.req) {
                throw new Error(`cannot encode field ${type.typeName}.${field.name} to binary: required field not set`);
              }
              continue;
            }
            const value = field.oneof ? message[field.oneof.localName].value : message[field.localName];
            writeField(field, value, writer, options);
          }
          if (options.writeUnknownFields) {
            this.writeUnknownFields(message, writer);
          }
          return writer;
        },
        writeField(field, value, writer, options) {
          if (value === void 0) {
            return void 0;
          }
          writeField(field, value, writer, options);
        }
      };
    }
    function readField(target, reader, field, wireType, options) {
      let {
        repeated,
        localName
      } = field;
      if (field.oneof) {
        target = target[field.oneof.localName];
        if (target.case != localName) {
          delete target.value;
        }
        target.case = localName;
        localName = "value";
      }
      switch (field.kind) {
        case "scalar":
        case "enum":
          const scalarType = field.kind == "enum" ? _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.INT32 : field.T;
          let read = readScalar;
          if (field.kind == "scalar" && field.L > 0) {
            read = readScalarLTString;
          }
          if (repeated) {
            let arr = target[localName];
            const isPacked = wireType == _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.LengthDelimited && scalarType != _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.STRING && scalarType != _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.BYTES;
            if (isPacked) {
              let e = reader.uint32() + reader.pos;
              while (reader.pos < e) {
                arr.push(read(reader, scalarType));
              }
            } else {
              arr.push(read(reader, scalarType));
            }
          } else {
            target[localName] = read(reader, scalarType);
          }
          break;
        case "message":
          const messageType = field.T;
          if (repeated) {
            target[localName].push(readMessageField(reader, new messageType(), options, field));
          } else {
            if ((0, _is_message_js__WEBPACK_IMPORTED_MODULE_6__.isMessage)(target[localName])) {
              readMessageField(reader, target[localName], options, field);
            } else {
              target[localName] = readMessageField(reader, new messageType(), options, field);
              if (messageType.fieldWrapper && !field.oneof && !field.repeated) {
                target[localName] = messageType.fieldWrapper.unwrapField(target[localName]);
              }
            }
          }
          break;
        case "map":
          let [mapKey, mapVal] = readMapEntry(field, reader, options);
          target[localName][mapKey] = mapVal;
          break;
      }
    }
    function readMessageField(reader, message, options, field) {
      const format = message.getType().runtime.bin;
      const delimited = field?.delimited;
      format.readMessage(message, reader, delimited ? field.no : reader.uint32(),
      // eslint-disable-line @typescript-eslint/strict-boolean-expressions
      options, delimited);
      return message;
    }
    function readMapEntry(field, reader, options) {
      const length = reader.uint32(),
        end = reader.pos + length;
      let key, val;
      while (reader.pos < end) {
        const [fieldNo] = reader.tag();
        switch (fieldNo) {
          case 1:
            key = readScalar(reader, field.K);
            break;
          case 2:
            switch (field.V.kind) {
              case "scalar":
                val = readScalar(reader, field.V.T);
                break;
              case "enum":
                val = reader.int32();
                break;
              case "message":
                val = readMessageField(reader, new field.V.T(), options, void 0);
                break;
            }
            break;
        }
      }
      if (key === void 0) {
        key = (0, _scalars_js__WEBPACK_IMPORTED_MODULE_2__.scalarZeroValue)(field.K, _scalar_js__WEBPACK_IMPORTED_MODULE_5__.LongType.BIGINT);
      }
      if (typeof key != "string" && typeof key != "number") {
        key = key.toString();
      }
      if (val === void 0) {
        switch (field.V.kind) {
          case "scalar":
            val = (0, _scalars_js__WEBPACK_IMPORTED_MODULE_2__.scalarZeroValue)(field.V.T, _scalar_js__WEBPACK_IMPORTED_MODULE_5__.LongType.BIGINT);
            break;
          case "enum":
            val = field.V.T.values[0].no;
            break;
          case "message":
            val = new field.V.T();
            break;
        }
      }
      return [key, val];
    }
    function readScalarLTString(reader, type) {
      const v = readScalar(reader, type);
      return typeof v == "bigint" ? v.toString() : v;
    }
    function readScalar(reader, type) {
      switch (type) {
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.STRING:
          return reader.string();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.BOOL:
          return reader.bool();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.DOUBLE:
          return reader.double();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.FLOAT:
          return reader.float();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.INT32:
          return reader.int32();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.INT64:
          return reader.int64();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.UINT64:
          return reader.uint64();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.FIXED64:
          return reader.fixed64();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.BYTES:
          return reader.bytes();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.FIXED32:
          return reader.fixed32();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SFIXED32:
          return reader.sfixed32();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SFIXED64:
          return reader.sfixed64();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SINT64:
          return reader.sint64();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.UINT32:
          return reader.uint32();
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SINT32:
          return reader.sint32();
      }
    }
    function writeField(field, value, writer, options) {
      ;
      (0, _assert_js__WEBPACK_IMPORTED_MODULE_3__.assert)(value !== void 0);
      const repeated = field.repeated;
      switch (field.kind) {
        case "scalar":
        case "enum":
          let scalarType = field.kind == "enum" ? _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.INT32 : field.T;
          if (repeated) {
            (0, _assert_js__WEBPACK_IMPORTED_MODULE_3__.assert)(Array.isArray(value));
            if (field.packed) {
              writePacked(writer, scalarType, field.no, value);
            } else {
              for (const item of value) {
                writeScalar(writer, scalarType, field.no, item);
              }
            }
          } else {
            writeScalar(writer, scalarType, field.no, value);
          }
          break;
        case "message":
          if (repeated) {
            (0, _assert_js__WEBPACK_IMPORTED_MODULE_3__.assert)(Array.isArray(value));
            for (const item of value) {
              writeMessageField(writer, options, field, item);
            }
          } else {
            writeMessageField(writer, options, field, value);
          }
          break;
        case "map":
          (0, _assert_js__WEBPACK_IMPORTED_MODULE_3__.assert)(typeof value == "object" && value != null);
          for (const [key, val] of Object.entries(value)) {
            writeMapEntry(writer, options, field, key, val);
          }
          break;
      }
    }
    function writeMapEntry(writer, options, field, key, value) {
      writer.tag(field.no, _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.LengthDelimited);
      writer.fork();
      let keyValue = key;
      switch (field.K) {
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.INT32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.FIXED32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.UINT32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SFIXED32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SINT32:
          keyValue = Number.parseInt(key);
          break;
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.BOOL:
          (0, _assert_js__WEBPACK_IMPORTED_MODULE_3__.assert)(key == "true" || key == "false");
          keyValue = key == "true";
          break;
      }
      writeScalar(writer, field.K, 1, keyValue);
      switch (field.V.kind) {
        case "scalar":
          writeScalar(writer, field.V.T, 2, value);
          break;
        case "enum":
          writeScalar(writer, _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.INT32, 2, value);
          break;
        case "message":
          (0, _assert_js__WEBPACK_IMPORTED_MODULE_3__.assert)(value !== void 0);
          writer.tag(2, _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.LengthDelimited).bytes(value.toBinary(options));
          break;
      }
      writer.join();
    }
    function writeMessageField(writer, options, field, value) {
      const message = (0, _field_wrapper_js__WEBPACK_IMPORTED_MODULE_1__.wrapField)(field.T, value);
      if (field.delimited) writer.tag(field.no, _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.StartGroup).raw(message.toBinary(options)).tag(field.no, _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.EndGroup);else writer.tag(field.no, _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.LengthDelimited).bytes(message.toBinary(options));
    }
    function writeScalar(writer, type, fieldNo, value) {
      ;
      (0, _assert_js__WEBPACK_IMPORTED_MODULE_3__.assert)(value !== void 0);
      let [wireType, method] = scalarTypeInfo(type);
      writer.tag(fieldNo, wireType)[method](value);
    }
    function writePacked(writer, type, fieldNo, value) {
      if (!value.length) {
        return;
      }
      writer.tag(fieldNo, _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.LengthDelimited).fork();
      let [, method] = scalarTypeInfo(type);
      for (let i = 0; i < value.length; i++) {
        writer[method](value[i]);
      }
      writer.join();
    }
    function scalarTypeInfo(type) {
      let wireType = _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.Varint;
      switch (type) {
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.BYTES:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.STRING:
          wireType = _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.LengthDelimited;
          break;
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.DOUBLE:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.FIXED64:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SFIXED64:
          wireType = _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.Bit64;
          break;
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.FIXED32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.SFIXED32:
        case _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType.FLOAT:
          wireType = _binary_encoding_js__WEBPACK_IMPORTED_MODULE_0__.WireType.Bit32;
          break;
      }
      const method = _scalar_js__WEBPACK_IMPORTED_MODULE_5__.ScalarType[type].toLowerCase();
      return [wireType, method];
    }

    /***/
  }), (/* 28 */
  /***/(__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    /* harmony export */
    __webpack_require__.d(__webpack_exports__, {
      /* harmony export */BinaryReader: () => (/* binding */BinaryReader),
      /* harmony export */BinaryWriter: () => (/* binding */BinaryWriter),
      /* harmony export */WireType: () => (/* binding */WireType)
      /* harmony export */
    });
    /* harmony import */
    var _google_varint_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(19);
    /* harmony import */
    var _private_assert_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(13);
    /* harmony import */
    var _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(18);
    var WireType = /* @__PURE__ */(WireType2 => {
      WireType2[WireType2["Varint"] = 0] = "Varint";
      WireType2[WireType2["Bit64"] = 1] = "Bit64";
      WireType2[WireType2["LengthDelimited"] = 2] = "LengthDelimited";
      WireType2[WireType2["StartGroup"] = 3] = "StartGroup";
      WireType2[WireType2["EndGroup"] = 4] = "EndGroup";
      WireType2[WireType2["Bit32"] = 5] = "Bit32";
      return WireType2;
    })(WireType || {});
    class BinaryWriter {
      constructor(textEncoder) {
        /**
         * Previous fork states.
         */
        this.stack = [];
        this.textEncoder = textEncoder ?? new TextEncoder();
        this.chunks = [];
        this.buf = [];
      }
      /**
       * Return all bytes written and reset this writer.
       */
      finish() {
        if (this.buf.length) {
          this.chunks.push(new Uint8Array(this.buf));
          this.buf = [];
        }
        let len = 0;
        for (let i = 0; i < this.chunks.length; i++) len += this.chunks[i].length;
        let bytes = new Uint8Array(len);
        let offset = 0;
        for (let i = 0; i < this.chunks.length; i++) {
          bytes.set(this.chunks[i], offset);
          offset += this.chunks[i].length;
        }
        this.chunks = [];
        return bytes;
      }
      /**
       * Start a new fork for length-delimited data like a message
       * or a packed repeated field.
       *
       * Must be joined later with `join()`.
       */
      fork() {
        this.stack.push({
          chunks: this.chunks,
          buf: this.buf
        });
        this.chunks = [];
        this.buf = [];
        return this;
      }
      /**
       * Join the last fork. Write its length and bytes, then
       * return to the previous state.
       */
      join() {
        let chunk = this.finish();
        let prev = this.stack.pop();
        if (!prev) throw new Error("invalid state, fork stack empty");
        this.chunks = prev.chunks;
        this.buf = prev.buf;
        this.uint32(chunk.byteLength);
        return this.raw(chunk);
      }
      /**
       * Writes a tag (field number and wire type).
       *
       * Equivalent to `uint32( (fieldNo << 3 | type) >>> 0 )`.
       *
       * Generated code should compute the tag ahead of time and call `uint32()`.
       */
      tag(fieldNo, type) {
        return this.uint32((fieldNo << 3 | type) >>> 0);
      }
      /**
       * Write a chunk of raw bytes.
       */
      raw(chunk) {
        if (this.buf.length) {
          this.chunks.push(new Uint8Array(this.buf));
          this.buf = [];
        }
        this.chunks.push(chunk);
        return this;
      }
      /**
       * Write a `uint32` value, an unsigned 32 bit varint.
       */
      uint32(value) {
        ;
        (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_1__.assertUInt32)(value);
        while (value > 127) {
          this.buf.push(value & 127 | 128);
          value = value >>> 7;
        }
        this.buf.push(value);
        return this;
      }
      /**
       * Write a `int32` value, a signed 32 bit varint.
       */
      int32(value) {
        ;
        (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_1__.assertInt32)(value);
        (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_0__.varint32write)(value, this.buf);
        return this;
      }
      /**
       * Write a `bool` value, a variant.
       */
      bool(value) {
        this.buf.push(value ? 1 : 0);
        return this;
      }
      /**
       * Write a `bytes` value, length-delimited arbitrary data.
       */
      bytes(value) {
        this.uint32(value.byteLength);
        return this.raw(value);
      }
      /**
       * Write a `string` value, length-delimited data converted to UTF-8 text.
       */
      string(value) {
        let chunk = this.textEncoder.encode(value);
        this.uint32(chunk.byteLength);
        return this.raw(chunk);
      }
      /**
       * Write a `float` value, 32-bit floating point number.
       */
      float(value) {
        ;
        (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_1__.assertFloat32)(value);
        let chunk = new Uint8Array(4);
        new DataView(chunk.buffer).setFloat32(0, value, true);
        return this.raw(chunk);
      }
      /**
       * Write a `double` value, a 64-bit floating point number.
       */
      double(value) {
        let chunk = new Uint8Array(8);
        new DataView(chunk.buffer).setFloat64(0, value, true);
        return this.raw(chunk);
      }
      /**
       * Write a `fixed32` value, an unsigned, fixed-length 32-bit integer.
       */
      fixed32(value) {
        ;
        (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_1__.assertUInt32)(value);
        let chunk = new Uint8Array(4);
        new DataView(chunk.buffer).setUint32(0, value, true);
        return this.raw(chunk);
      }
      /**
       * Write a `sfixed32` value, a signed, fixed-length 32-bit integer.
       */
      sfixed32(value) {
        ;
        (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_1__.assertInt32)(value);
        let chunk = new Uint8Array(4);
        new DataView(chunk.buffer).setInt32(0, value, true);
        return this.raw(chunk);
      }
      /**
       * Write a `sint32` value, a signed, zigzag-encoded 32-bit varint.
       */
      sint32(value) {
        ;
        (0, _private_assert_js__WEBPACK_IMPORTED_MODULE_1__.assertInt32)(value);
        value = (value << 1 ^ value >> 31) >>> 0;
        (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_0__.varint32write)(value, this.buf);
        return this;
      }
      /**
       * Write a `fixed64` value, a signed, fixed-length 64-bit integer.
       */
      sfixed64(value) {
        let chunk = new Uint8Array(8),
          view = new DataView(chunk.buffer),
          tc = _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.enc(value);
        view.setInt32(0, tc.lo, true);
        view.setInt32(4, tc.hi, true);
        return this.raw(chunk);
      }
      /**
       * Write a `fixed64` value, an unsigned, fixed-length 64 bit integer.
       */
      fixed64(value) {
        let chunk = new Uint8Array(8),
          view = new DataView(chunk.buffer),
          tc = _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.uEnc(value);
        view.setInt32(0, tc.lo, true);
        view.setInt32(4, tc.hi, true);
        return this.raw(chunk);
      }
      /**
       * Write a `int64` value, a signed 64-bit varint.
       */
      int64(value) {
        let tc = _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.enc(value);
        (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_0__.varint64write)(tc.lo, tc.hi, this.buf);
        return this;
      }
      /**
       * Write a `sint64` value, a signed, zig-zag-encoded 64-bit varint.
       */
      sint64(value) {
        let tc = _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.enc(value),
          sign = tc.hi >> 31,
          lo = tc.lo << 1 ^ sign,
          hi = (tc.hi << 1 | tc.lo >>> 31) ^ sign;
        (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_0__.varint64write)(lo, hi, this.buf);
        return this;
      }
      /**
       * Write a `uint64` value, an unsigned 64-bit varint.
       */
      uint64(value) {
        let tc = _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.uEnc(value);
        (0, _google_varint_js__WEBPACK_IMPORTED_MODULE_0__.varint64write)(tc.lo, tc.hi, this.buf);
        return this;
      }
    }
    class BinaryReader {
      constructor(buf, textDecoder) {
        this.varint64 = _google_varint_js__WEBPACK_IMPORTED_MODULE_0__.varint64read;
        /**
         * Read a `uint32` field, an unsigned 32 bit varint.
         */
        this.uint32 = _google_varint_js__WEBPACK_IMPORTED_MODULE_0__.varint32read;
        this.buf = buf;
        this.len = buf.length;
        this.pos = 0;
        this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
        this.textDecoder = textDecoder ?? new TextDecoder();
      }
      /**
       * Reads a tag - field number and wire type.
       */
      tag() {
        let tag = this.uint32(),
          fieldNo = tag >>> 3,
          wireType = tag & 7;
        if (fieldNo <= 0 || wireType < 0 || wireType > 5) throw new Error("illegal tag: field no " + fieldNo + " wire type " + wireType);
        return [fieldNo, wireType];
      }
      /**
       * Skip one element and return the skipped data.
       *
       * When skipping StartGroup, provide the tags field number to check for
       * matching field number in the EndGroup tag.
       */
      skip(wireType, fieldNo) {
        let start = this.pos;
        switch (wireType) {
          case 0 /* Varint */:
            while (this.buf[this.pos++] & 128) {}
            break;
          // eslint-disable-next-line
          // @ts-ignore TS7029: Fallthrough case in switch
          case 1 /* Bit64 */:
            this.pos += 4;
          // eslint-disable-next-line
          // @ts-ignore TS7029: Fallthrough case in switch
          case 5 /* Bit32 */:
            this.pos += 4;
            break;
          case 2 /* LengthDelimited */:
            let len = this.uint32();
            this.pos += len;
            break;
          case 3 /* StartGroup */:
            for (;;) {
              const [fn, wt] = this.tag();
              if (wt === 4 /* EndGroup */) {
                if (fieldNo !== void 0 && fn !== fieldNo) {
                  throw new Error("invalid end group tag");
                }
                break;
              }
              this.skip(wt, fn);
            }
            break;
          default:
            throw new Error("cant skip wire type " + wireType);
        }
        this.assertBounds();
        return this.buf.subarray(start, this.pos);
      }
      // dirty cast for `this`
      /**
       * Throws error if position in byte array is out of range.
       */
      assertBounds() {
        if (this.pos > this.len) throw new RangeError("premature EOF");
      }
      // dirty cast for `this` and access to protected `buf`
      /**
       * Read a `int32` field, a signed 32 bit varint.
       */
      int32() {
        return this.uint32() | 0;
      }
      /**
       * Read a `sint32` field, a signed, zigzag-encoded 32-bit varint.
       */
      sint32() {
        let zze = this.uint32();
        return zze >>> 1 ^ -(zze & 1);
      }
      /**
       * Read a `int64` field, a signed 64-bit varint.
       */
      int64() {
        return _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.dec(...this.varint64());
      }
      /**
       * Read a `uint64` field, an unsigned 64-bit varint.
       */
      uint64() {
        return _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.uDec(...this.varint64());
      }
      /**
       * Read a `sint64` field, a signed, zig-zag-encoded 64-bit varint.
       */
      sint64() {
        let [lo, hi] = this.varint64();
        let s = -(lo & 1);
        lo = (lo >>> 1 | (hi & 1) << 31) ^ s;
        hi = hi >>> 1 ^ s;
        return _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.dec(lo, hi);
      }
      /**
       * Read a `bool` field, a variant.
       */
      bool() {
        let [lo, hi] = this.varint64();
        return lo !== 0 || hi !== 0;
      }
      /**
       * Read a `fixed32` field, an unsigned, fixed-length 32-bit integer.
       */
      fixed32() {
        return this.view.getUint32((this.pos += 4) - 4, true);
      }
      /**
       * Read a `sfixed32` field, a signed, fixed-length 32-bit integer.
       */
      sfixed32() {
        return this.view.getInt32((this.pos += 4) - 4, true);
      }
      /**
       * Read a `fixed64` field, an unsigned, fixed-length 64 bit integer.
       */
      fixed64() {
        return _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.uDec(this.sfixed32(), this.sfixed32());
      }
      /**
       * Read a `fixed64` field, a signed, fixed-length 64-bit integer.
       */
      sfixed64() {
        return _proto_int64_js__WEBPACK_IMPORTED_MODULE_2__.protoInt64.dec(this.sfixed32(), this.sfixed32());
      }
      /**
       * Read a `float` field, 32-bit floating point number.
       */
      float() {
        return this.view.getFloat32((this.pos += 4) - 4, true);
      }
      /**
       * Read a `double` field, a 64-bit floating point number.
       */
      double() {
        return this.view.getFloat64((this.pos += 8) - 8, true);
      }
      /**
       * Read a `bytes` field, length-delimited arbitrary data.
       */
      bytes() {
        let len = this.uint32(),
          start = this.pos;
        this.pos += len;
        this.assertBounds();
        return this.buf.subarray(start, start + len);
      }
      /**
       * Read a `string` field, length-delimited data converted to UTF-8 text.
       */
      string() {
        return this.textDecoder.decode(this.bytes());
      }
    }

    /***/
  }