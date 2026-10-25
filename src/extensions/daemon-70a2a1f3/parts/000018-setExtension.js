function setExtension(message, extension4, value, options2) {
  assertExtendee(extension4, message);
  const readOpt = extension4.runtime.bin.makeReadOptions(options2);
  const writeOpt = extension4.runtime.bin.makeWriteOptions(options2);
  if (hasExtension(message, extension4)) {
    const ufs = message.getType().runtime.bin.listUnknownFields(message).filter(uf => uf.no != extension4.field.no);
    message.getType().runtime.bin.discardUnknownFields(message);
    for (const uf of ufs) {
      message.getType().runtime.bin.onUnknownField(message, uf.no, uf.wireType, uf.data);
    }
  }
  const writer = writeOpt.writerFactory();
  let f2 = extension4.field;
  if (!f2.opt && !f2.repeated && (f2.kind == "enum" || f2.kind == "scalar")) {
    f2 = Object.assign(Object.assign({}, extension4.field), {
      opt: true
    });
  }
  extension4.runtime.bin.writeField(f2, value, writer, writeOpt);
  const reader = readOpt.readerFactory(writer.finish());
  while (reader.pos < reader.len) {
    const [no2, wireType] = reader.tag();
    const data = reader.skip(wireType, no2);
    message.getType().runtime.bin.onUnknownField(message, no2, wireType, data);
  }
}
function hasExtension(message, extension4) {
  const messageType = message.getType();
  return extension4.extendee.typeName === messageType.typeName && !!messageType.runtime.bin.listUnknownFields(message).find(uf => uf.no == extension4.field.no);
}
function assertExtendee(extension4, message) {
  assert(extension4.extendee.typeName == message.getType().typeName, `extension ${extension4.typeName} can only be applied to message ${extension4.extendee.typeName}`);
}
var init_extension_accessor = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/extension-accessor.js"() {
    init_assert();
    init_extensions();
  }
});
function isFieldSet(field2, target) {
  const localName = field2.localName;
  if (field2.repeated) {
    return target[localName].length > 0;
  }
  if (field2.oneof) {
    return target[field2.oneof.localName].case === localName;
  }
  switch (field2.kind) {
    case "enum":
    case "scalar":
      if (field2.opt || field2.req) {
        return target[localName] !== void 0;
      }
      if (field2.kind == "enum") {
        return target[localName] !== field2.T.values[0].no;
      }
      return !isScalarZeroValue(field2.T, target[localName]);
    case "message":
      return target[localName] !== void 0;
    case "map":
      return Object.keys(target[localName]).length > 0;
  }
}
function clearField(field2, target) {
  const localName = field2.localName;
  const implicitPresence = !field2.opt && !field2.req;
  if (field2.repeated) {
    target[localName] = [];
  } else if (field2.oneof) {
    target[field2.oneof.localName] = {
      case: void 0
    };
  } else {
    switch (field2.kind) {
      case "map":
        target[localName] = {};
        break;
      case "enum":
        target[localName] = implicitPresence ? field2.T.values[0].no : void 0;
        break;
      case "scalar":
        target[localName] = implicitPresence ? scalarZeroValue(field2.T, field2.L) : void 0;
        break;
      case "message":
        target[localName] = void 0;
        break;
    }
  }
}
var init_reflect = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/reflect.js"() {
    init_scalars();
  }
});
function isMessage(arg, type2) {
  if (arg === null || typeof arg != "object") {
    return false;
  }
  if (!Object.getOwnPropertyNames(Message.prototype).every(m2 => m2 in arg && typeof arg[m2] == "function")) {
    return false;
  }
  const actualType = arg.getType();
  if (actualType === null || typeof actualType != "function" || !("typeName" in actualType) || typeof actualType.typeName != "string") {
    return false;
  }
  return type2 === void 0 ? true : actualType.typeName == type2.typeName;
}
var init_is_message = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/is-message.js"() {
    init_message();
  }
});
function wrapField(type2, value) {
  if (isMessage(value) || !type2.fieldWrapper) {
    return value;
  }
  return type2.fieldWrapper.wrapField(value);
}
var wktWrapperToScalarType;
var init_field_wrapper = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/field-wrapper.js"() {
    init_scalar();
    init_is_message();
    wktWrapperToScalarType = {
      "google.protobuf.DoubleValue": ScalarType.DOUBLE,
      "google.protobuf.FloatValue": ScalarType.FLOAT,
      "google.protobuf.Int64Value": ScalarType.INT64,
      "google.protobuf.UInt64Value": ScalarType.UINT64,
      "google.protobuf.Int32Value": ScalarType.INT32,
      "google.protobuf.UInt32Value": ScalarType.UINT32,
      "google.protobuf.BoolValue": ScalarType.BOOL,
      "google.protobuf.StringValue": ScalarType.STRING,
      "google.protobuf.BytesValue": ScalarType.BYTES
    };
  }
});
function makeReadOptions(options2) {
  return options2 ? Object.assign(Object.assign({}, jsonReadDefaults), options2) : jsonReadDefaults;
}
function makeWriteOptions(options2) {
  return options2 ? Object.assign(Object.assign({}, jsonWriteDefaults), options2) : jsonWriteDefaults;
}
function makeJsonFormat() {
  return {
    makeReadOptions,
    makeWriteOptions,
    readMessage(type2, json2, options2, message) {
      if (json2 == null || Array.isArray(json2) || typeof json2 != "object") {
        throw new Error(`cannot decode message ${type2.typeName} from JSON: ${debugJsonValue(json2)}`);
      }
      message = message !== null && message !== void 0 ? message : new type2();
      const oneofSeen = new Map();
      const registry2 = options2.typeRegistry;
      for (const [jsonKey, jsonValue] of Object.entries(json2)) {
        const field2 = type2.fields.findJsonName(jsonKey);
        if (field2) {
          if (field2.oneof) {
            if (jsonValue === null && field2.kind == "scalar") {
              continue;
            }
            const seen = oneofSeen.get(field2.oneof);
            if (seen !== void 0) {
              throw new Error(`cannot decode message ${type2.typeName} from JSON: multiple keys for oneof "${field2.oneof.name}" present: "${seen}", "${jsonKey}"`);
            }
            oneofSeen.set(field2.oneof, jsonKey);
          }
          readField(message, jsonValue, field2, options2, type2);
        } else {
          let found = false;
          if ((registry2 === null || registry2 === void 0 ? void 0 : registry2.findExtension) && jsonKey.startsWith("[") && jsonKey.endsWith("]")) {
            const ext2 = registry2.findExtension(jsonKey.substring(1, jsonKey.length - 1));
            if (ext2 && ext2.extendee.typeName == type2.typeName) {
              found = true;
              const [container, get] = createExtensionContainer(ext2);
              readField(container, jsonValue, ext2.field, options2, ext2);
              setExtension(message, ext2, get(), options2);
            }
          }
          if (!found && !options2.ignoreUnknownFields) {
            throw new Error(`cannot decode message ${type2.typeName} from JSON: key "${jsonKey}" is unknown`);
          }
        }
      }
      return message;
    },
    writeMessage(message, options2) {
      const type2 = message.getType();
      const json2 = {};
      let field2;
      try {
        for (field2 of type2.fields.byNumber()) {
          if (!isFieldSet(field2, message)) {
            if (field2.req) {
              throw `required field not set`;
            }
            if (!options2.emitDefaultValues) {
              continue;
            }
            if (!canEmitFieldDefaultValue(field2)) {
              continue;
            }
          }
          const value = field2.oneof ? message[field2.oneof.localName].value : message[field2.localName];
          const jsonValue = writeField(field2, value, options2);
          if (jsonValue !== void 0) {
            json2[options2.useProtoFieldName ? field2.name : field2.jsonName] = jsonValue;
          }
        }
        const registry2 = options2.typeRegistry;
        if (registry2 === null || registry2 === void 0 ? void 0 : registry2.findExtensionFor) {
          for (const uf of type2.runtime.bin.listUnknownFields(message)) {
            const ext2 = registry2.findExtensionFor(type2.typeName, uf.no);
            if (ext2 && hasExtension(message, ext2)) {
              const value = getExtension(message, ext2, options2);
              const jsonValue = writeField(ext2.field, value, options2);
              if (jsonValue !== void 0) {
                json2[ext2.field.jsonName] = jsonValue;
              }
            }
          }
        }
      } catch (e) {
        const m2 = field2 ? `cannot encode field ${type2.typeName}.${field2.name} to JSON` : `cannot encode message ${type2.typeName} to JSON`;
        const r = e instanceof Error ? e.message : String(e);
        throw new Error(m2 + (r.length > 0 ? `: ${r}` : ""));
      }
      return json2;
    },
    readScalar(type2, json2, longType) {
      return readScalar(type2, json2, longType !== null && longType !== void 0 ? longType : LongType.BIGINT, true);
    },
    writeScalar(type2, value, emitDefaultValues) {
      if (value === void 0) {
        return void 0;
      }
      if (emitDefaultValues || isScalarZeroValue(type2, value)) {
        return writeScalar(type2, value);
      }
      return void 0;
    },
    debug: debugJsonValue
  };
}
function debugJsonValue(json2) {
  if (json2 === null) {
    return "null";
  }
  switch (typeof json2) {
    case "object":
      return Array.isArray(json2) ? "array" : "object";
    case "string":
      return json2.length > 100 ? "string" : `"${json2.split('"').join('\\"')}"`;
    default:
      return String(json2);
  }
}
function readField(target, jsonValue, field2, options2, parentType) {
  let localName = field2.localName;
  if (field2.repeated) {
    assert(field2.kind != "map");
    if (jsonValue === null) {
      return;
    }
    if (!Array.isArray(jsonValue)) {
      throw new Error(`cannot decode field ${parentType.typeName}.${field2.name} from JSON: ${debugJsonValue(jsonValue)}`);
    }
    const targetArray = target[localName];
    for (const jsonItem of jsonValue) {
      if (jsonItem === null) {
        throw new Error(`cannot decode field ${parentType.typeName}.${field2.name} from JSON: ${debugJsonValue(jsonItem)}`);
      }
      switch (field2.kind) {
        case "message":
          targetArray.push(field2.T.fromJson(jsonItem, options2));
          break;
        case "enum":
          const enumValue = readEnum(field2.T, jsonItem, options2.ignoreUnknownFields, true);
          if (enumValue !== tokenIgnoredUnknownEnum) {
            targetArray.push(enumValue);
          }
          break;
        case "scalar":
          try {
            targetArray.push(readScalar(field2.T, jsonItem, field2.L, true));
          } catch (e) {
            let m2 = `cannot decode field ${parentType.typeName}.${field2.name} from JSON: ${debugJsonValue(jsonItem)}`;
            if (e instanceof Error && e.message.length > 0) {
              m2 += `: ${e.message}`;
            }
            throw new Error(m2);
          }
          break;
      }
    }
  } else if (field2.kind == "map") {
    if (jsonValue === null) {
      return;
    }
    if (typeof jsonValue != "object" || Array.isArray(jsonValue)) {
      throw new Error(`cannot decode field ${parentType.typeName}.${field2.name} from JSON: ${debugJsonValue(jsonValue)}`);
    }
    const targetMap = target[localName];
    for (const [jsonMapKey, jsonMapValue] of Object.entries(jsonValue)) {
      if (jsonMapValue === null) {
        throw new Error(`cannot decode field ${parentType.typeName}.${field2.name} from JSON: map value null`);
      }
      let key;
      try {
        key = readMapKey(field2.K, jsonMapKey);
      } catch (e) {
        let m2 = `cannot decode map key for field ${parentType.typeName}.${field2.name} from JSON: ${debugJsonValue(jsonValue)}`;
        if (e instanceof Error && e.message.length > 0) {
          m2 += `: ${e.message}`;
        }
        throw new Error(m2);
      }
      switch (field2.V.kind) {
        case "message":
          targetMap[key] = field2.V.T.fromJson(jsonMapValue, options2);
          break;
        case "enum":
          const enumValue = readEnum(field2.V.T, jsonMapValue, options2.ignoreUnknownFields, true);
          if (enumValue !== tokenIgnoredUnknownEnum) {
            targetMap[key] = enumValue;
          }
          break;
        case "scalar":
          try {
            targetMap[key] = readScalar(field2.V.T, jsonMapValue, LongType.BIGINT, true);
          } catch (e) {
            let m2 = `cannot decode map value for field ${parentType.typeName}.${field2.name} from JSON: ${debugJsonValue(jsonValue)}`;
            if (e instanceof Error && e.message.length > 0) {
              m2 += `: ${e.message}`;
            }
            throw new Error(m2);
          }
          break;
      }
    }
  } else {
    if (field2.oneof) {
      target = target[field2.oneof.localName] = {
        case: localName
      };
      localName = "value";
    }
    switch (field2.kind) {
      case "message":
        const messageType = field2.T;
        if (jsonValue === null && messageType.typeName != "google.protobuf.Value") {
          return;
        }
        let currentValue = target[localName];
        if (isMessage(currentValue)) {
          currentValue.fromJson(jsonValue, options2);
        } else {
          target[localName] = currentValue = messageType.fromJson(jsonValue, options2);
          if (messageType.fieldWrapper && !field2.oneof) {
            target[localName] = messageType.fieldWrapper.unwrapField(currentValue);
          }
        }
        break;
      case "enum":
        const enumValue = readEnum(field2.T, jsonValue, options2.ignoreUnknownFields, false);
        switch (enumValue) {
          case tokenNull:
            clearField(field2, target);
            break;
          case tokenIgnoredUnknownEnum:
            break;
          default:
            target[localName] = enumValue;
            break;
        }
        break;
      case "scalar":
        try {
          const scalarValue = readScalar(field2.T, jsonValue, field2.L, false);
          switch (scalarValue) {
            case tokenNull:
              clearField(field2, target);
              break;
            default:
              target[localName] = scalarValue;
              break;
          }
        } catch (e) {
          let m2 = `cannot decode field ${parentType.typeName}.${field2.name} from JSON: ${debugJsonValue(jsonValue)}`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        break;
    }
  }
}
function readMapKey(type2, json2) {
  if (type2 === ScalarType.BOOL) {
    switch (json2) {
      case "true":
        json2 = true;
        break;
      case "false":
        json2 = false;
        break;
    }
  }
  return readScalar(type2, json2, LongType.BIGINT, true).toString();
}
function readScalar(type2, json2, longType, nullAsZeroValue) {
  if (json2 === null) {
    if (nullAsZeroValue) {
      return scalarZeroValue(type2, longType);
    }
    return tokenNull;
  }
  switch (type2) {
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      if (json2 === "NaN") return Number.NaN;
      if (json2 === "Infinity") return Number.POSITIVE_INFINITY;
      if (json2 === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (json2 === "") {
        break;
      }
      if (typeof json2 == "string" && json2.trim().length !== json2.length) {
        break;
      }
      if (typeof json2 != "string" && typeof json2 != "number") {
        break;
      }
      const float2 = Number(json2);
      if (Number.isNaN(float2)) {
        break;
      }
      if (!Number.isFinite(float2)) {
        break;
      }
      if (type2 == ScalarType.FLOAT) assertFloat32(float2);
      return float2;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.UINT32:
      let int32;
      if (typeof json2 == "number") int32 = json2;else if (typeof json2 == "string" && json2.length > 0) {
        if (json2.trim().length === json2.length) int32 = Number(json2);
      }
      if (int32 === void 0) break;
      if (type2 == ScalarType.UINT32 || type2 == ScalarType.FIXED32) assertUInt32(int32);else assertInt32(int32);
      return int32;
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (typeof json2 != "number" && typeof json2 != "string") break;
      const long = protoInt64.parse(json2);
      return longType ? long.toString() : long;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if (typeof json2 != "number" && typeof json2 != "string") break;
      const uLong = protoInt64.uParse(json2);
      return longType ? uLong.toString() : uLong;
    case ScalarType.BOOL:
      if (typeof json2 !== "boolean") break;
      return json2;
    case ScalarType.STRING:
      if (typeof json2 !== "string") {
        break;
      }
      try {
        encodeURIComponent(json2);
      } catch (e) {
        throw new Error("invalid UTF8");
      }
      return json2;
    case ScalarType.BYTES:
      if (json2 === "") return new Uint8Array(0);
      if (typeof json2 !== "string") break;
      return protoBase64.dec(json2);
  }
  throw new Error();
}
function readEnum(type2, json2, ignoreUnknownFields, nullAsZeroValue) {
  if (json2 === null) {
    if (type2.typeName == "google.protobuf.NullValue") {
      return 0;
    }
    return nullAsZeroValue ? type2.values[0].no : tokenNull;
  }
  switch (typeof json2) {
    case "number":
      if (Number.isInteger(json2)) {
        return json2;
      }
      break;
    case "string":
      const value = type2.findName(json2);
      if (value !== void 0) {
        return value.no;
      }
      if (ignoreUnknownFields) {
        return tokenIgnoredUnknownEnum;
      }
      break;
  }
  throw new Error(`cannot decode enum ${type2.typeName} from JSON: ${debugJsonValue(json2)}`);
}
function canEmitFieldDefaultValue(field2) {
  if (field2.repeated || field2.kind == "map") {
    return true;
  }
  if (field2.oneof) {
    return false;
  }
  if (field2.kind == "message") {
    return false;
  }
  if (field2.opt || field2.req) {
    return false;
  }
  return true;
}
function writeField(field2, value, options2) {
  if (field2.kind == "map") {
    assert(typeof value == "object" && value != null);
    const jsonObj = {};
    const entries = Object.entries(value);
    switch (field2.V.kind) {
      case "scalar":
        for (const [entryKey, entryValue] of entries) {
          jsonObj[entryKey.toString()] = writeScalar(field2.V.T, entryValue);
        }
        break;
      case "message":
        for (const [entryKey, entryValue] of entries) {
          jsonObj[entryKey.toString()] = entryValue.toJson(options2);
        }
        break;
      case "enum":
        const enumType3 = field2.V.T;
        for (const [entryKey, entryValue] of entries) {
          jsonObj[entryKey.toString()] = writeEnum(enumType3, entryValue, options2.enumAsInteger);
        }
        break;
    }
    return options2.emitDefaultValues || entries.length > 0 ? jsonObj : void 0;
  }
  if (field2.repeated) {
    assert(Array.isArray(value));
    const jsonArr = [];
    switch (field2.kind) {
      case "scalar":
        for (let i = 0; i < value.length; i++) {
          jsonArr.push(writeScalar(field2.T, value[i]));
        }
        break;
      case "enum":
        for (let i = 0; i < value.length; i++) {
          jsonArr.push(writeEnum(field2.T, value[i], options2.enumAsInteger));
        }
        break;
      case "message":
        for (let i = 0; i < value.length; i++) {
          jsonArr.push(value[i].toJson(options2));
        }
        break;
    }
    return options2.emitDefaultValues || jsonArr.length > 0 ? jsonArr : void 0;
  }
  switch (field2.kind) {
    case "scalar":
      return writeScalar(field2.T, value);
    case "enum":
      return writeEnum(field2.T, value, options2.enumAsInteger);
    case "message":
      return wrapField(field2.T, value).toJson(options2);
  }
}
function writeEnum(type2, value, enumAsInteger) {
  var _a18;
  assert(typeof value == "number");
  if (type2.typeName == "google.protobuf.NullValue") {
    return null;
  }
  if (enumAsInteger) {
    return value;
  }
  const val = type2.findNumber(value);
  return (_a18 = val === null || val === void 0 ? void 0 : val.name) !== null && _a18 !== void 0 ? _a18 : value;
}
function writeScalar(type2, value) {
  switch (type2) {
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      assert(typeof value == "number");
      return value;
    case ScalarType.FLOAT:
    case ScalarType.DOUBLE:
      assert(typeof value == "number");
      if (Number.isNaN(value)) return "NaN";
      if (value === Number.POSITIVE_INFINITY) return "Infinity";
      if (value === Number.NEGATIVE_INFINITY) return "-Infinity";
      return value;
    case ScalarType.STRING:
      assert(typeof value == "string");
      return value;
    case ScalarType.BOOL:
      assert(typeof value == "boolean");
      return value;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      assert(typeof value == "bigint" || typeof value == "string" || typeof value == "number");
      return value.toString();
    case ScalarType.BYTES:
      assert(value instanceof Uint8Array);
      return protoBase64.enc(value);
  }
}
var jsonReadDefaults, jsonWriteDefaults, tokenNull, tokenIgnoredUnknownEnum;
var init_json_format = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/json-format.js"() {
    init_assert();
    init_proto_int64();
    init_proto_base64();
    init_extensions();
    init_extension_accessor();
    init_reflect();
    init_field_wrapper();
    init_scalars();
    init_scalars();
    init_scalar();
    init_is_message();
    jsonReadDefaults = {
      ignoreUnknownFields: false
    };
    jsonWriteDefaults = {
      emitDefaultValues: false,
      enumAsInteger: false,
      useProtoFieldName: false,
      prettySpaces: 0
    };
    tokenNull = Symbol();
    tokenIgnoredUnknownEnum = Symbol();
  }
});
function makeReadOptions2(options2) {
  return options2 ? Object.assign(Object.assign({}, readDefaults), options2) : readDefaults;
}
function makeWriteOptions2(options2) {
  return options2 ? Object.assign(Object.assign({}, writeDefaults), options2) : writeDefaults;
}
function makeBinaryFormat() {
  return {
    makeReadOptions: makeReadOptions2,
    makeWriteOptions: makeWriteOptions2,
    listUnknownFields(message) {
      var _a18;
      return (_a18 = message[unknownFieldsSymbol]) !== null && _a18 !== void 0 ? _a18 : [];
    },
    discardUnknownFields(message) {
      delete message[unknownFieldsSymbol];
    },
    writeUnknownFields(message, writer) {
      const m2 = message;
      const c = m2[unknownFieldsSymbol];
      if (c) {
        for (const f2 of c) {
          writer.tag(f2.no, f2.wireType).raw(f2.data);
        }
      }
    },
    onUnknownField(message, no2, wireType, data) {
      const m2 = message;
      if (!Array.isArray(m2[unknownFieldsSymbol])) {
        m2[unknownFieldsSymbol] = [];
      }
      m2[unknownFieldsSymbol].push({
        no: no2,
        wireType,
        data
      });
    },
    readMessage(message, reader, lengthOrEndTagFieldNo, options2, delimitedMessageEncoding) {
      const type2 = message.getType();
      const end = delimitedMessageEncoding ? reader.len : reader.pos + lengthOrEndTagFieldNo;
      let fieldNo, wireType;
      while (reader.pos < end) {
        [fieldNo, wireType] = reader.tag();
        if (delimitedMessageEncoding === true && wireType == WireType.EndGroup) {
          break;
        }
        const field2 = type2.fields.find(fieldNo);
        if (!field2) {
          const data = reader.skip(wireType, fieldNo);
          if (options2.readUnknownFields) {
            this.onUnknownField(message, fieldNo, wireType, data);
          }
          continue;
        }
        readField2(message, reader, field2, wireType, options2);
      }
      if (delimitedMessageEncoding && (wireType != WireType.EndGroup || fieldNo !== lengthOrEndTagFieldNo)) {
        throw new Error(`invalid end group tag`);
      }
    },
    readField: readField2,
    writeMessage(message, writer, options2) {
      const type2 = message.getType();
      for (const field2 of type2.fields.byNumber()) {
        if (!isFieldSet(field2, message)) {
          if (field2.req) {
            throw new Error(`cannot encode field ${type2.typeName}.${field2.name} to binary: required field not set`);
          }
          continue;
        }
        const value = field2.oneof ? message[field2.oneof.localName].value : message[field2.localName];
        writeField2(field2, value, writer, options2);
      }
      if (options2.writeUnknownFields) {
        this.writeUnknownFields(message, writer);
      }
      return writer;
    },
    writeField(field2, value, writer, options2) {
      if (value === void 0) {
        return void 0;
      }
      writeField2(field2, value, writer, options2);
    }
  };
}
function readField2(target, reader, field2, wireType, options2) {
  let {
    repeated,
    localName
  } = field2;
  if (field2.oneof) {
    target = target[field2.oneof.localName];
    if (target.case != localName) {
      delete target.value;
    }
    target.case = localName;
    localName = "value";
  }
  switch (field2.kind) {
    case "scalar":
    case "enum":
      const scalarType = field2.kind == "enum" ? ScalarType.INT32 : field2.T;
      let read = readScalar2;
      if (field2.kind == "scalar" && field2.L > 0) {
        read = readScalarLTString;
      }
      if (repeated) {
        let arr = target[localName];
        const isPacked = wireType == WireType.LengthDelimited && scalarType != ScalarType.STRING && scalarType != ScalarType.BYTES;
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
      const messageType = field2.T;
      if (repeated) {
        target[localName].push(readMessageField(reader, new messageType(), options2, field2));
      } else {
        if (isMessage(target[localName])) {
          readMessageField(reader, target[localName], options2, field2);
        } else {
          target[localName] = readMessageField(reader, new messageType(), options2, field2);
          if (messageType.fieldWrapper && !field2.oneof && !field2.repeated) {
            target[localName] = messageType.fieldWrapper.unwrapField(target[localName]);
          }
        }
      }
      break;
    case "map":
      let [mapKey, mapVal] = readMapEntry(field2, reader, options2);
      target[localName][mapKey] = mapVal;
      break;
  }
}
function readMessageField(reader, message, options2, field2) {
  const format2 = message.getType().runtime.bin;
  const delimited = field2 === null || field2 === void 0 ? void 0 : field2.delimited;
  format2.readMessage(message, reader, delimited ? field2.no : reader.uint32(), options2, delimited);
  return message;
}
function readMapEntry(field2, reader, options2) {
  const length = reader.uint32(),
    end = reader.pos + length;
  let key, val;
  while (reader.pos < end) {
    const [fieldNo] = reader.tag();
    switch (fieldNo) {
      case 1:
        key = readScalar2(reader, field2.K);
        break;
      case 2:
        switch (field2.V.kind) {
          case "scalar":
            val = readScalar2(reader, field2.V.T);
            break;
          case "enum":
            val = reader.int32();
            break;
          case "message":
            val = readMessageField(reader, new field2.V.T(), options2, void 0);
            break;
        }
        break;
    }
  }
  if (key === void 0) {
    key = scalarZeroValue(field2.K, LongType.BIGINT);
  }
  if (typeof key != "string" && typeof key != "number") {
    key = key.toString();
  }
  if (val === void 0) {
    switch (field2.V.kind) {
      case "scalar":
        val = scalarZeroValue(field2.V.T, LongType.BIGINT);
        break;
      case "enum":
        val = field2.V.T.values[0].no;
        break;
      case "message":
        val = new field2.V.T();
        break;
    }
  }
  return [key, val];
}
function readScalarLTString(reader, type2) {
  const v2 = readScalar2(reader, type2);
  return typeof v2 == "bigint" ? v2.toString() : v2;
}
function readScalar2(reader, type2) {
  switch (type2) {
    case ScalarType.STRING:
      return reader.string();
    case ScalarType.BOOL:
      return reader.bool();
    case ScalarType.DOUBLE:
      return reader.double();
    case ScalarType.FLOAT:
      return reader.float();
    case ScalarType.INT32:
      return reader.int32();
    case ScalarType.INT64:
      return reader.int64();
    case ScalarType.UINT64:
      return reader.uint64();
    case ScalarType.FIXED64:
      return reader.fixed64();
    case ScalarType.BYTES:
      return reader.bytes();
    case ScalarType.FIXED32:
      return reader.fixed32();
    case ScalarType.SFIXED32:
      return reader.sfixed32();
    case ScalarType.SFIXED64:
      return reader.sfixed64();
    case ScalarType.SINT64:
      return reader.sint64();
    case ScalarType.UINT32:
      return reader.uint32();
    case ScalarType.SINT32:
      return reader.sint32();
  }
}
function writeField2(field2, value, writer, options2) {
  assert(value !== void 0);
  const repeated = field2.repeated;
  switch (field2.kind) {
    case "scalar":
    case "enum":
      let scalarType = field2.kind == "enum" ? ScalarType.INT32 : field2.T;
      if (repeated) {
        assert(Array.isArray(value));
        if (field2.packed) {
          writePacked(writer, scalarType, field2.no, value);
        } else {
          for (const item of value) {
            writeScalar2(writer, scalarType, field2.no, item);
          }
        }
      } else {
        writeScalar2(writer, scalarType, field2.no, value);
      }
      break;
    case "message":
      if (repeated) {
        assert(Array.isArray(value));
        for (const item of value) {
          writeMessageField(writer, options2, field2, item);
        }
      } else {
        writeMessageField(writer, options2, field2, value);
      }
      break;
    case "map":
      assert(typeof value == "object" && value != null);
      for (const [key, val] of Object.entries(value)) {
        writeMapEntry(writer, options2, field2, key, val);
      }
      break;
  }
}
function writeMapEntry(writer, options2, field2, key, value) {
  writer.tag(field2.no, WireType.LengthDelimited);
  writer.fork();
  let keyValue = key;
  switch (field2.K) {
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      keyValue = Number.parseInt(key);
      break;
    case ScalarType.BOOL:
      assert(key == "true" || key == "false");
      keyValue = key == "true";
      break;
  }
  writeScalar2(writer, field2.K, 1, keyValue);
  switch (field2.V.kind) {
    case "scalar":
      writeScalar2(writer, field2.V.T, 2, value);
      break;
    case "enum":
      writeScalar2(writer, ScalarType.INT32, 2, value);
      break;
    case "message":
      assert(value !== void 0);
      writer.tag(2, WireType.LengthDelimited).bytes(value.toBinary(options2));
      break;
  }
  writer.join();
}
function writeMessageField(writer, options2, field2, value) {
  const message = wrapField(field2.T, value);
  if (field2.delimited) writer.tag(field2.no, WireType.StartGroup).raw(message.toBinary(options2)).tag(field2.no, WireType.EndGroup);else writer.tag(field2.no, WireType.LengthDelimited).bytes(message.toBinary(options2));
}
function writeScalar2(writer, type2, fieldNo, value) {
  assert(value !== void 0);
  let [wireType, method] = scalarTypeInfo(type2);
  writer.tag(fieldNo, wireType)[method](value);
}
function writePacked(writer, type2, fieldNo, value) {
  if (!value.length) {
    return;
  }
  writer.tag(fieldNo, WireType.LengthDelimited).fork();
  let [, method] = scalarTypeInfo(type2);
  for (let i = 0; i < value.length; i++) {
    writer[method](value[i]);
  }
  writer.join();
}
function scalarTypeInfo(type2) {
  let wireType = WireType.Varint;
  switch (type2) {
    case ScalarType.BYTES:
    case ScalarType.STRING:
      wireType = WireType.LengthDelimited;
      break;
    case ScalarType.DOUBLE:
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
      wireType = WireType.Bit64;
      break;
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.FLOAT:
      wireType = WireType.Bit32;
      break;
  }
  const method = ScalarType[type2].toLowerCase();
  return [wireType, method];
}
var unknownFieldsSymbol, readDefaults, writeDefaults;
var init_binary_format = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/binary-format.js"() {
    init_binary_encoding();
    init_field_wrapper();
    init_scalars();
    init_assert();
    init_reflect();
    init_scalar();
    init_is_message();
    unknownFieldsSymbol = Symbol("@bufbuild/protobuf/unknown-fields");
    readDefaults = {
      readUnknownFields: true,
      readerFactory: bytes => new BinaryReader(bytes)
    };
    writeDefaults = {
      writeUnknownFields: true,
      writerFactory: () => new BinaryWriter()
    };
  }
});