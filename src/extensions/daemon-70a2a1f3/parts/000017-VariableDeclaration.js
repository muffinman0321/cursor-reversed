var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});
var init_external = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/external.js"() {
    init_errors();
    init_parseUtil();
    init_typeAliases();
    init_util();
    init_types2();
    init_ZodError();
  }
});
var init_zod = __esm({
  "../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/index.js"() {
    init_external();
    init_external();
  }
});
function serializeListingProjection(projection) {
  return {
    ...(projection.title === void 0 ? {} : {
      title: projection.title
    }),
    ...(projection.isArchived === void 0 ? {} : {
      isArchived: projection.isArchived
    }),
    ...(projection.updatedAtMs === void 0 ? {} : {
      updatedAtMs: projection.updatedAtMs
    })
  };
}
function readListingProjection(store) {
  const result = listingProjectionSchema.safeParse(store.items.get(HOST_SESSION_LISTING_PROJECTION_KEY));
  return result.success ? result.data : void 0;
}
function writeListingProjection(store, projection) {
  store.items.set(HOST_SESSION_LISTING_PROJECTION_KEY, serializeListingProjection(projection));
}
function mergeListingProjection(store, patch) {
  const existing = readListingProjection(store);
  const title = Object.hasOwn(patch, "title") ? patch.title : existing?.title;
  const isArchived = patch.isArchived === void 0 ? existing?.isArchived : patch.isArchived;
  const updatedAtMs = Math.max(existing?.updatedAtMs ?? 0, patch.updatedAtMs ?? 0);
  const next = {
    ...(title === void 0 ? {} : {
      title
    }),
    ...(isArchived === void 0 ? {} : {
      isArchived
    }),
    ...(updatedAtMs === 0 ? {} : {
      updatedAtMs
    })
  };
  writeListingProjection(store, next);
  return next;
}
var HOST_SESSION_LISTING_PROJECTION_KEY, optionalPositiveMs, optionalTitle, optionalArchived, listingProjectionSchema;
var init_session_listing_projection = __esm({
  "../agent-host/dist/storage/session-listing-projection.js"() {
    "use strict";

    init_zod();
    HOST_SESSION_LISTING_PROJECTION_KEY = "agentHost:listingProjection";
    optionalPositiveMs = external_exports.number().finite().positive().max(864e13).optional().catch(void 0);
    optionalTitle = external_exports.string().min(1).optional().catch(void 0);
    optionalArchived = external_exports.boolean().optional().catch(void 0);
    listingProjectionSchema = external_exports.object({
      title: optionalTitle,
      isArchived: optionalArchived,
      updatedAtMs: optionalPositiveMs
    }).transform(serializeListingProjection);
  }
});
function assert(condition, msg) {
  if (!condition) {
    throw new Error(msg);
  }
}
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
var FLOAT32_MAX, FLOAT32_MIN, UINT32_MAX, INT32_MAX, INT32_MIN;
var init_assert = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/assert.js"() {
    FLOAT32_MAX = 34028234663852886e22;
    FLOAT32_MIN = -34028234663852886e22;
    UINT32_MAX = 4294967295;
    INT32_MAX = 2147483647;
    INT32_MIN = -2147483648;
  }
});
function enumTypeInfo(enumObject) {
  const attached = enumObject[enumTypeSymbol];
  if (attached) {
    return attached;
  }
  const pending = pendingEnumType.get(enumObject);
  if (!pending) {
    return void 0;
  }
  const built = makeEnumType(pending.typeName, pending.values.map(v2 => ({
    no: v2.no,
    name: v2.name,
    localName: enumObject[v2.no]
  })), pending.opt);
  enumObject[enumTypeSymbol] = built;
  pendingEnumType.delete(enumObject);
  return built;
}
function getEnumType(enumObject) {
  const t = enumTypeInfo(enumObject);
  assert(t, "missing enum type on enum object");
  return t;
}
function setEnumType(enumObject, typeName, values, opt) {
  pendingEnumType.set(enumObject, {
    typeName,
    values,
    opt
  });
  if (enumObject[enumTypeSymbol] !== void 0) {
    delete enumObject[enumTypeSymbol];
  }
}
function makeEnumType(typeName, values, _opt) {
  const names3 = Object.create(null);
  const numbers = Object.create(null);
  const normalValues = [];
  for (const value of values) {
    const n = normalizeEnumValue(value);
    normalValues.push(n);
    names3[value.name] = n;
    numbers[value.no] = n;
  }
  return {
    typeName,
    values: normalValues,
    findName(name17) {
      return names3[name17];
    },
    findNumber(no2) {
      return numbers[no2];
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
  return Object.assign(Object.assign({}, value), {
    localName: value.name
  });
}
var enumTypeSymbol, pendingEnumType;
var init_enum = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/enum.js"() {
    init_assert();
    enumTypeSymbol = Symbol("@bufbuild/protobuf/enum-type");
    pendingEnumType = new WeakMap();
  }
});
var Message;
var init_message = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/message.js"() {
    Message = class {
      equals(other) {
        return this.getType().runtime.util.equals(this.getType(), this, other);
      }
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      fromBinary(bytes, options2) {
        const type2 = this.getType(),
          format2 = type2.runtime.bin,
          opt = format2.makeReadOptions(options2);
        format2.readMessage(this, opt.readerFactory(bytes), bytes.byteLength, opt);
        return this;
      }
      fromJson(jsonValue, options2) {
        const type2 = this.getType(),
          format2 = type2.runtime.json,
          opt = format2.makeReadOptions(options2);
        format2.readMessage(type2, jsonValue, opt, this);
        return this;
      }
      fromJsonString(jsonString, options2) {
        let json2;
        try {
          json2 = JSON.parse(jsonString);
        } catch (e) {
          throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
        }
        return this.fromJson(json2, options2);
      }
      toBinary(options2) {
        const type2 = this.getType(),
          bin = type2.runtime.bin,
          opt = bin.makeWriteOptions(options2),
          writer = opt.writerFactory();
        bin.writeMessage(this, writer, opt);
        return writer.finish();
      }
      toJson(options2) {
        const type2 = this.getType(),
          json2 = type2.runtime.json,
          opt = json2.makeWriteOptions(options2);
        return json2.writeMessage(this, opt);
      }
      toJsonString(options2) {
        var _a18;
        const value = this.toJson(options2);
        return JSON.stringify(value, null, (_a18 = options2 === null || options2 === void 0 ? void 0 : options2.prettySpaces) !== null && _a18 !== void 0 ? _a18 : 0);
      }
      toJSON() {
        return this.toJson({
          emitDefaultValues: true
        });
      }
      getType() {
        return Object.getPrototypeOf(this).constructor;
      }
    };
  }
});
function makeMessageType(runtime, typeName, fields, opt) {
  var _a18;
  const localName = (_a18 = opt === null || opt === void 0 ? void 0 : opt.localName) !== null && _a18 !== void 0 ? _a18 : typeName.substring(typeName.lastIndexOf(".") + 1);
  const type2 = {
    [localName]: function (data) {
      runtime.util.initFields(this);
      runtime.util.initPartial(data, this);
    }
  }[localName];
  Object.setPrototypeOf(type2.prototype, new Message());
  Object.assign(type2, {
    runtime,
    typeName,
    fields: runtime.util.newFieldList(fields),
    fromBinary(bytes, options2) {
      return new type2().fromBinary(bytes, options2);
    },
    fromJson(jsonValue, options2) {
      return new type2().fromJson(jsonValue, options2);
    },
    fromJsonString(jsonString, options2) {
      return new type2().fromJsonString(jsonString, options2);
    },
    equals(a, b2) {
      return runtime.util.equals(type2, a, b2);
    }
  });
  return type2;
}
var init_message_type = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/message-type.js"() {
    init_message();
  }
});
function varint64read() {
  let lowBits = 0;
  let highBits = 0;
  for (let shift = 0; shift < 28; shift += 7) {
    let b2 = this.buf[this.pos++];
    lowBits |= (b2 & 127) << shift;
    if ((b2 & 128) == 0) {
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
    let b2 = this.buf[this.pos++];
    highBits |= (b2 & 127) << shift;
    if ((b2 & 128) == 0) {
      this.assertBounds();
      return [lowBits, highBits];
    }
  }
  throw new Error("invalid varint");
}
function varint64write(lo2, hi2, bytes) {
  for (let i = 0; i < 28; i = i + 7) {
    const shift = lo2 >>> i;
    const hasNext = !(shift >>> 7 == 0 && hi2 == 0);
    const byte = (hasNext ? shift | 128 : shift) & 255;
    bytes.push(byte);
    if (!hasNext) {
      return;
    }
  }
  const splitBits = lo2 >>> 28 & 15 | (hi2 & 7) << 4;
  const hasMoreBits = !(hi2 >> 3 == 0);
  bytes.push((hasMoreBits ? splitBits | 128 : splitBits) & 255);
  if (!hasMoreBits) {
    return;
  }
  for (let i = 3; i < 31; i = i + 7) {
    const shift = hi2 >>> i;
    const hasNext = !(shift >>> 7 == 0);
    const byte = (hasNext ? shift | 128 : shift) & 255;
    bytes.push(byte);
    if (!hasNext) {
      return;
    }
  }
  bytes.push(hi2 >>> 31 & 1);
}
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
function int64ToString(lo2, hi2) {
  let bits = newBits(lo2, hi2);
  const negative = bits.hi & 2147483648;
  if (negative) {
    bits = negate(bits.lo, bits.hi);
  }
  const result = uInt64ToString(bits.lo, bits.hi);
  return negative ? "-" + result : result;
}
function uInt64ToString(lo2, hi2) {
  ({
    lo: lo2,
    hi: hi2
  } = toUnsigned(lo2, hi2));
  if (hi2 <= 2097151) {
    return String(TWO_PWR_32_DBL * hi2 + lo2);
  }
  const low = lo2 & 16777215;
  const mid = (lo2 >>> 24 | hi2 << 8) & 16777215;
  const high = hi2 >> 16 & 65535;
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
function toUnsigned(lo2, hi2) {
  return {
    lo: lo2 >>> 0,
    hi: hi2 >>> 0
  };
}
function newBits(lo2, hi2) {
  return {
    lo: lo2 | 0,
    hi: hi2 | 0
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
  let b2 = this.buf[this.pos++];
  let result = b2 & 127;
  if ((b2 & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b2 = this.buf[this.pos++];
  result |= (b2 & 127) << 7;
  if ((b2 & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b2 = this.buf[this.pos++];
  result |= (b2 & 127) << 14;
  if ((b2 & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b2 = this.buf[this.pos++];
  result |= (b2 & 127) << 21;
  if ((b2 & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b2 = this.buf[this.pos++];
  result |= (b2 & 15) << 28;
  for (let readBytes = 5; (b2 & 128) !== 0 && readBytes < 10; readBytes++) b2 = this.buf[this.pos++];
  if ((b2 & 128) != 0) throw new Error("invalid varint");
  this.assertBounds();
  return result >>> 0;
}
var TWO_PWR_32_DBL, decimalFrom1e7WithLeadingZeros;
var init_varint = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/varint.js"() {
    TWO_PWR_32_DBL = 4294967296;
    decimalFrom1e7WithLeadingZeros = digit1e7 => {
      const partial2 = String(digit1e7);
      return "0000000".slice(partial2.length) + partial2;
    };
  }
});
function makeInt64Support() {
  const dv = new DataView(new ArrayBuffer(8));
  const ok = typeof BigInt === "function" && typeof dv.getBigInt64 === "function" && typeof dv.getBigUint64 === "function" && typeof dv.setBigInt64 === "function" && typeof dv.setBigUint64 === "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1");
  if (ok) {
    const MIN = BigInt("-9223372036854775808"),
      MAX = BigInt("9223372036854775807"),
      UMIN = BigInt("0"),
      UMAX = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: true,
      parse(value) {
        const bi2 = typeof value == "bigint" ? value : BigInt(value);
        if (bi2 > MAX || bi2 < MIN) {
          throw new Error(`int64 invalid: ${value}`);
        }
        return bi2;
      },
      uParse(value) {
        const bi2 = typeof value == "bigint" ? value : BigInt(value);
        if (bi2 > UMAX || bi2 < UMIN) {
          throw new Error(`uint64 invalid: ${value}`);
        }
        return bi2;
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
      dec(lo2, hi2) {
        dv.setInt32(0, lo2, true);
        dv.setInt32(4, hi2, true);
        return dv.getBigInt64(0, true);
      },
      uDec(lo2, hi2) {
        dv.setInt32(0, lo2, true);
        dv.setInt32(4, hi2, true);
        return dv.getBigUint64(0, true);
      }
    };
  }
  const assertInt64String = value => assert(/^-?[0-9]+$/.test(value), `int64 invalid: ${value}`);
  const assertUInt64String = value => assert(/^[0-9]+$/.test(value), `uint64 invalid: ${value}`);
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
      return int64FromString(value);
    },
    uEnc(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertUInt64String(value);
      return int64FromString(value);
    },
    dec(lo2, hi2) {
      return int64ToString(lo2, hi2);
    },
    uDec(lo2, hi2) {
      return uInt64ToString(lo2, hi2);
    }
  };
}
var protoInt64;
var init_proto_int64 = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/proto-int64.js"() {
    init_assert();
    init_varint();
    protoInt64 = makeInt64Support();
  }
});
var ScalarType, LongType;
var init_scalar = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/scalar.js"() {
    (function (ScalarType2) {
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
    })(ScalarType || (ScalarType = {}));
    (function (LongType2) {
      LongType2[LongType2["BIGINT"] = 0] = "BIGINT";
      LongType2[LongType2["STRING"] = 1] = "STRING";
    })(LongType || (LongType = {}));
  }
});
function scalarEquals(type2, a, b2) {
  if (a === b2) {
    return true;
  }
  if (type2 == ScalarType.BYTES) {
    if (!(a instanceof Uint8Array) || !(b2 instanceof Uint8Array)) {
      return false;
    }
    if (a.length !== b2.length) {
      return false;
    }
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b2[i]) {
        return false;
      }
    }
    return true;
  }
  switch (type2) {
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return a == b2;
  }
  return false;
}
function scalarZeroValue(type2, longType) {
  switch (type2) {
    case ScalarType.BOOL:
      return false;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return longType == 0 ? protoInt64.zero : "0";
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return 0;
    case ScalarType.BYTES:
      return new Uint8Array(0);
    case ScalarType.STRING:
      return "";
    default:
      return 0;
  }
}
function isScalarZeroValue(type2, value) {
  switch (type2) {
    case ScalarType.BOOL:
      return value === false;
    case ScalarType.STRING:
      return value === "";
    case ScalarType.BYTES:
      return value instanceof Uint8Array && !value.byteLength;
    default:
      return value == 0;
  }
}
var init_scalars = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/scalars.js"() {
    init_proto_int64();
    init_scalar();
  }
});
var WireType, BinaryWriter, BinaryReader;
var init_binary_encoding = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/binary-encoding.js"() {
    init_varint();
    init_assert();
    init_proto_int64();
    (function (WireType2) {
      WireType2[WireType2["Varint"] = 0] = "Varint";
      WireType2[WireType2["Bit64"] = 1] = "Bit64";
      WireType2[WireType2["LengthDelimited"] = 2] = "LengthDelimited";
      WireType2[WireType2["StartGroup"] = 3] = "StartGroup";
      WireType2[WireType2["EndGroup"] = 4] = "EndGroup";
      WireType2[WireType2["Bit32"] = 5] = "Bit32";
    })(WireType || (WireType = {}));
    BinaryWriter = class {
      constructor(textEncoder2) {
        this.stack = [];
        this.textEncoder = textEncoder2 !== null && textEncoder2 !== void 0 ? textEncoder2 : new TextEncoder();
        this.chunks = [];
        this.buf = [];
      }
      finish() {
        this.chunks.push(new Uint8Array(this.buf));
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
      fork() {
        this.stack.push({
          chunks: this.chunks,
          buf: this.buf
        });
        this.chunks = [];
        this.buf = [];
        return this;
      }
      join() {
        let chunk = this.finish();
        let prev = this.stack.pop();
        if (!prev) throw new Error("invalid state, fork stack empty");
        this.chunks = prev.chunks;
        this.buf = prev.buf;
        this.uint32(chunk.byteLength);
        return this.raw(chunk);
      }
      tag(fieldNo, type2) {
        return this.uint32((fieldNo << 3 | type2) >>> 0);
      }
      raw(chunk) {
        if (this.buf.length) {
          this.chunks.push(new Uint8Array(this.buf));
          this.buf = [];
        }
        this.chunks.push(chunk);
        return this;
      }
      uint32(value) {
        assertUInt32(value);
        while (value > 127) {
          this.buf.push(value & 127 | 128);
          value = value >>> 7;
        }
        this.buf.push(value);
        return this;
      }
      int32(value) {
        assertInt32(value);
        varint32write(value, this.buf);
        return this;
      }
      bool(value) {
        this.buf.push(value ? 1 : 0);
        return this;
      }
      bytes(value) {
        this.uint32(value.byteLength);
        return this.raw(value);
      }
      string(value) {
        let chunk = this.textEncoder.encode(value);
        this.uint32(chunk.byteLength);
        return this.raw(chunk);
      }
      float(value) {
        assertFloat32(value);
        let chunk = new Uint8Array(4);
        new DataView(chunk.buffer).setFloat32(0, value, true);
        return this.raw(chunk);
      }
      double(value) {
        let chunk = new Uint8Array(8);
        new DataView(chunk.buffer).setFloat64(0, value, true);
        return this.raw(chunk);
      }
      fixed32(value) {
        assertUInt32(value);
        let chunk = new Uint8Array(4);
        new DataView(chunk.buffer).setUint32(0, value, true);
        return this.raw(chunk);
      }
      sfixed32(value) {
        assertInt32(value);
        let chunk = new Uint8Array(4);
        new DataView(chunk.buffer).setInt32(0, value, true);
        return this.raw(chunk);
      }
      sint32(value) {
        assertInt32(value);
        value = (value << 1 ^ value >> 31) >>> 0;
        varint32write(value, this.buf);
        return this;
      }
      sfixed64(value) {
        let chunk = new Uint8Array(8),
          view = new DataView(chunk.buffer),
          tc = protoInt64.enc(value);
        view.setInt32(0, tc.lo, true);
        view.setInt32(4, tc.hi, true);
        return this.raw(chunk);
      }
      fixed64(value) {
        let chunk = new Uint8Array(8),
          view = new DataView(chunk.buffer),
          tc = protoInt64.uEnc(value);
        view.setInt32(0, tc.lo, true);
        view.setInt32(4, tc.hi, true);
        return this.raw(chunk);
      }
      int64(value) {
        let tc = protoInt64.enc(value);
        varint64write(tc.lo, tc.hi, this.buf);
        return this;
      }
      sint64(value) {
        let tc = protoInt64.enc(value),
          sign = tc.hi >> 31,
          lo2 = tc.lo << 1 ^ sign,
          hi2 = (tc.hi << 1 | tc.lo >>> 31) ^ sign;
        varint64write(lo2, hi2, this.buf);
        return this;
      }
      uint64(value) {
        let tc = protoInt64.uEnc(value);
        varint64write(tc.lo, tc.hi, this.buf);
        return this;
      }
    };
    BinaryReader = class {
      constructor(buf, textDecoder3) {
        this.varint64 = varint64read;
        this.uint32 = varint32read;
        this.buf = buf;
        this.len = buf.length;
        this.pos = 0;
        this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
        this.textDecoder = textDecoder3 !== null && textDecoder3 !== void 0 ? textDecoder3 : new TextDecoder();
      }
      tag() {
        let tag = this.uint32(),
          fieldNo = tag >>> 3,
          wireType = tag & 7;
        if (fieldNo <= 0 || wireType < 0 || wireType > 5) throw new Error("illegal tag: field no " + fieldNo + " wire type " + wireType);
        return [fieldNo, wireType];
      }
      skip(wireType, fieldNo) {
        let start = this.pos;
        switch (wireType) {
          case WireType.Varint:
            while (this.buf[this.pos++] & 128) {}
            break;
          case WireType.Bit64:
            this.pos += 4;
          case WireType.Bit32:
            this.pos += 4;
            break;
          case WireType.LengthDelimited:
            let len = this.uint32();
            this.pos += len;
            break;
          case WireType.StartGroup:
            for (;;) {
              const [fn, wt2] = this.tag();
              if (wt2 === WireType.EndGroup) {
                if (fieldNo !== void 0 && fn !== fieldNo) {
                  throw new Error("invalid end group tag");
                }
                break;
              }
              this.skip(wt2, fn);
            }
            break;
          default:
            throw new Error("cant skip wire type " + wireType);
        }
        this.assertBounds();
        return this.buf.subarray(start, this.pos);
      }
      assertBounds() {
        if (this.pos > this.len) throw new RangeError("premature EOF");
      }
      int32() {
        return this.uint32() | 0;
      }
      sint32() {
        let zze = this.uint32();
        return zze >>> 1 ^ -(zze & 1);
      }
      int64() {
        return protoInt64.dec(...this.varint64());
      }
      uint64() {
        return protoInt64.uDec(...this.varint64());
      }
      sint64() {
        let [lo2, hi2] = this.varint64();
        let s3 = -(lo2 & 1);
        lo2 = (lo2 >>> 1 | (hi2 & 1) << 31) ^ s3;
        hi2 = hi2 >>> 1 ^ s3;
        return protoInt64.dec(lo2, hi2);
      }
      bool() {
        let [lo2, hi2] = this.varint64();
        return lo2 !== 0 || hi2 !== 0;
      }
      fixed32() {
        return this.view.getUint32((this.pos += 4) - 4, true);
      }
      sfixed32() {
        return this.view.getInt32((this.pos += 4) - 4, true);
      }
      fixed64() {
        return protoInt64.uDec(this.sfixed32(), this.sfixed32());
      }
      sfixed64() {
        return protoInt64.dec(this.sfixed32(), this.sfixed32());
      }
      float() {
        return this.view.getFloat32((this.pos += 4) - 4, true);
      }
      double() {
        return this.view.getFloat64((this.pos += 8) - 8, true);
      }
      bytes() {
        let len = this.uint32(),
          start = this.pos;
        this.pos += len;
        this.assertBounds();
        return this.buf.subarray(start, start + len);
      }
      string() {
        return this.textDecoder.decode(this.bytes());
      }
    };
  }
});
function makeExtension(runtime, typeName, extendee, field2) {
  let fi2;
  return {
    typeName,
    extendee,
    get field() {
      if (!fi2) {
        const i = typeof field2 == "function" ? field2() : field2;
        i.name = typeName.split(".").pop();
        i.jsonName = `[${typeName}]`;
        fi2 = runtime.util.newFieldList([i]).list()[0];
      }
      return fi2;
    },
    runtime
  };
}
function createExtensionContainer(extension4) {
  const localName = extension4.field.localName;
  const container = Object.create(null);
  container[localName] = initExtensionField(extension4);
  return [container, () => container[localName]];
}
function initExtensionField(ext2) {
  const field2 = ext2.field;
  if (field2.repeated) {
    return [];
  }
  if (field2.default !== void 0) {
    return field2.default;
  }
  switch (field2.kind) {
    case "enum":
      return field2.T.values[0].no;
    case "scalar":
      return scalarZeroValue(field2.T, field2.L);
    case "message":
      const T = field2.T,
        value = new T();
      return T.fieldWrapper ? T.fieldWrapper.unwrapField(value) : value;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function filterUnknownFields(unknownFields, field2) {
  if (!field2.repeated && (field2.kind == "enum" || field2.kind == "scalar")) {
    for (let i = unknownFields.length - 1; i >= 0; --i) {
      if (unknownFields[i].no == field2.no) {
        return [unknownFields[i]];
      }
    }
    return [];
  }
  return unknownFields.filter(uf => uf.no === field2.no);
}
var init_extensions = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/extensions.js"() {
    init_scalars();
  }
});
var encTable, decTable, protoBase64;
var init_proto_base64 = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/proto-base64.js"() {
    encTable = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    decTable = [];
    for (let i = 0; i < encTable.length; i++) decTable[encTable[i].charCodeAt(0)] = i;
    decTable["-".charCodeAt(0)] = encTable.indexOf("+");
    decTable["_".charCodeAt(0)] = encTable.indexOf("/");
    protoBase64 = {
      dec(base64Str) {
        let es2 = base64Str.length * 3 / 4;
        if (base64Str[base64Str.length - 2] == "=") es2 -= 2;else if (base64Str[base64Str.length - 1] == "=") es2 -= 1;
        let bytes = new Uint8Array(es2),
          bytePos = 0,
          groupPos = 0,
          b2,
          p2 = 0;
        for (let i = 0; i < base64Str.length; i++) {
          b2 = decTable[base64Str.charCodeAt(i)];
          if (b2 === void 0) {
            switch (base64Str[i]) {
              case "=":
                groupPos = 0;
              case "\n":
              case "\r":
              case "	":
              case " ":
                continue;
              default:
                throw Error("invalid base64 string.");
            }
          }
          switch (groupPos) {
            case 0:
              p2 = b2;
              groupPos = 1;
              break;
            case 1:
              bytes[bytePos++] = p2 << 2 | (b2 & 48) >> 4;
              p2 = b2;
              groupPos = 2;
              break;
            case 2:
              bytes[bytePos++] = (p2 & 15) << 4 | (b2 & 60) >> 2;
              p2 = b2;
              groupPos = 3;
              break;
            case 3:
              bytes[bytePos++] = (p2 & 3) << 6 | b2;
              groupPos = 0;
              break;
          }
        }
        if (groupPos == 1) throw Error("invalid base64 string.");
        return bytes.subarray(0, bytePos);
      },
      enc(bytes) {
        let base642 = "",
          groupPos = 0,
          b2,
          p2 = 0;
        for (let i = 0; i < bytes.length; i++) {
          b2 = bytes[i];
          switch (groupPos) {
            case 0:
              base642 += encTable[b2 >> 2];
              p2 = (b2 & 3) << 4;
              groupPos = 1;
              break;
            case 1:
              base642 += encTable[p2 | b2 >> 4];
              p2 = (b2 & 15) << 2;
              groupPos = 2;
              break;
            case 2:
              base642 += encTable[p2 | b2 >> 6];
              base642 += encTable[b2 & 63];
              groupPos = 0;
              break;
          }
        }
        if (groupPos) {
          base642 += encTable[p2];
          base642 += "=";
          if (groupPos == 1) base642 += "=";
        }
        return base642;
      }
    };
  }
});
function getExtension(message, extension4, options2) {
  assertExtendee(extension4, message);
  const opt = extension4.runtime.bin.makeReadOptions(options2);
  const ufs = filterUnknownFields(message.getType().runtime.bin.listUnknownFields(message), extension4.field);
  const [container, get] = createExtensionContainer(extension4);
  for (const uf of ufs) {
    extension4.runtime.bin.readField(container, opt.readerFactory(uf.data), extension4.field, uf.wireType, opt);
  }
  return get();
}