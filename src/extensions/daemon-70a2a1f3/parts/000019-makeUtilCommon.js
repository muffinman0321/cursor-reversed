function makeUtilCommon() {
  return {
    setEnumType,
    initPartial(source, target) {
      if (source === void 0) {
        return;
      }
      const type2 = target.getType();
      for (const member of type2.fields.byMember()) {
        const localName = member.localName,
          t = target,
          s3 = source;
        if (s3[localName] == null) {
          continue;
        }
        switch (member.kind) {
          case "oneof":
            const sk = s3[localName].case;
            if (sk === void 0) {
              continue;
            }
            const sourceField = member.findField(sk);
            let val = s3[localName].value;
            if (sourceField && sourceField.kind == "message" && !isMessage(val, sourceField.T)) {
              val = new sourceField.T(val);
            } else if (sourceField && sourceField.kind === "scalar" && sourceField.T === ScalarType.BYTES) {
              val = toU8Arr(val);
            }
            t[localName] = {
              case: sk,
              value: val
            };
            break;
          case "scalar":
          case "enum":
            let copy = s3[localName];
            if (member.T === ScalarType.BYTES) {
              copy = member.repeated ? copy.map(toU8Arr) : toU8Arr(copy);
            }
            t[localName] = copy;
            break;
          case "map":
            switch (member.V.kind) {
              case "scalar":
              case "enum":
                if (member.V.T === ScalarType.BYTES) {
                  for (const [k2, v2] of Object.entries(s3[localName])) {
                    t[localName][k2] = toU8Arr(v2);
                  }
                } else {
                  Object.assign(t[localName], s3[localName]);
                }
                break;
              case "message":
                const messageType = member.V.T;
                for (const k2 of Object.keys(s3[localName])) {
                  let val2 = s3[localName][k2];
                  if (!messageType.fieldWrapper) {
                    val2 = new messageType(val2);
                  }
                  t[localName][k2] = val2;
                }
                break;
            }
            break;
          case "message":
            const mt2 = member.T;
            if (member.repeated) {
              t[localName] = s3[localName].map(val2 => isMessage(val2, mt2) ? val2 : new mt2(val2));
            } else {
              const val2 = s3[localName];
              if (mt2.fieldWrapper) {
                if (mt2.typeName === "google.protobuf.BytesValue") {
                  t[localName] = toU8Arr(val2);
                } else {
                  t[localName] = val2;
                }
              } else {
                t[localName] = isMessage(val2, mt2) ? val2 : new mt2(val2);
              }
            }
            break;
        }
      }
    },
    equals(type2, a, b2) {
      if (a === b2) {
        return true;
      }
      if (!a || !b2) {
        return false;
      }
      return type2.fields.byMember().every(m2 => {
        const va = a[m2.localName];
        const vb = b2[m2.localName];
        if (m2.repeated) {
          if (va.length !== vb.length) {
            return false;
          }
          switch (m2.kind) {
            case "message":
              return va.every((a2, i) => m2.T.equals(a2, vb[i]));
            case "scalar":
              return va.every((a2, i) => scalarEquals(m2.T, a2, vb[i]));
            case "enum":
              return va.every((a2, i) => scalarEquals(ScalarType.INT32, a2, vb[i]));
          }
          throw new Error(`repeated cannot contain ${m2.kind}`);
        }
        switch (m2.kind) {
          case "message":
            let a2 = va;
            let b3 = vb;
            if (m2.T.fieldWrapper) {
              if (a2 !== void 0 && !isMessage(a2)) {
                a2 = m2.T.fieldWrapper.wrapField(a2);
              }
              if (b3 !== void 0 && !isMessage(b3)) {
                b3 = m2.T.fieldWrapper.wrapField(b3);
              }
            }
            return m2.T.equals(a2, b3);
          case "enum":
            return scalarEquals(ScalarType.INT32, va, vb);
          case "scalar":
            return scalarEquals(m2.T, va, vb);
          case "oneof":
            if (va.case !== vb.case) {
              return false;
            }
            const s3 = m2.findField(va.case);
            if (s3 === void 0) {
              return true;
            }
            switch (s3.kind) {
              case "message":
                return s3.T.equals(va.value, vb.value);
              case "enum":
                return scalarEquals(ScalarType.INT32, va.value, vb.value);
              case "scalar":
                return scalarEquals(s3.T, va.value, vb.value);
            }
            throw new Error(`oneof cannot contain ${s3.kind}`);
          case "map":
            const keys = Object.keys(va).concat(Object.keys(vb));
            switch (m2.V.kind) {
              case "message":
                const messageType = m2.V.T;
                return keys.every(k2 => messageType.equals(va[k2], vb[k2]));
              case "enum":
                return keys.every(k2 => scalarEquals(ScalarType.INT32, va[k2], vb[k2]));
              case "scalar":
                const scalarType = m2.V.T;
                return keys.every(k2 => scalarEquals(scalarType, va[k2], vb[k2]));
            }
            break;
        }
      });
    },
    clone(message) {
      const type2 = message.getType(),
        target = new type2(),
        any2 = target;
      for (const member of type2.fields.byMember()) {
        const source = message[member.localName];
        let copy;
        if (member.repeated) {
          copy = source.map(cloneSingularField);
        } else if (member.kind == "map") {
          copy = any2[member.localName];
          for (const [key, v2] of Object.entries(source)) {
            copy[key] = cloneSingularField(v2);
          }
        } else if (member.kind == "oneof") {
          const f2 = member.findField(source.case);
          copy = f2 ? {
            case: source.case,
            value: cloneSingularField(source.value)
          } : {
            case: void 0
          };
        } else {
          copy = cloneSingularField(source);
        }
        any2[member.localName] = copy;
      }
      for (const uf of type2.runtime.bin.listUnknownFields(message)) {
        type2.runtime.bin.onUnknownField(any2, uf.no, uf.wireType, uf.data);
      }
      return target;
    }
  };
}
function cloneSingularField(value) {
  if (value === void 0) {
    return value;
  }
  if (isMessage(value)) {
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
var init_util_common = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/util-common.js"() {
    init_enum();
    init_scalars();
    init_scalar();
    init_is_message();
  }
});
function makeProtoRuntime(syntax, newFieldList, initFields) {
  return {
    syntax,
    json: makeJsonFormat(),
    bin: makeBinaryFormat(),
    util: Object.assign(Object.assign({}, makeUtilCommon()), {
      newFieldList,
      initFields
    }),
    makeMessageType(typeName, fields, opt) {
      return makeMessageType(this, typeName, fields, opt);
    },
    makeEnum,
    makeEnumType,
    getEnumType,
    makeExtension(typeName, extendee, field2) {
      return makeExtension(this, typeName, extendee, field2);
    }
  };
}
var init_proto_runtime = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/proto-runtime.js"() {
    init_enum();
    init_message_type();
    init_extensions();
    init_json_format();
    init_binary_format();
    init_util_common();
  }
});
var InternalFieldList;
var init_field_list = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/field-list.js"() {
    InternalFieldList = class {
      constructor(fields, normalizer) {
        this._fields = fields;
        this._normalizer = normalizer;
      }
      findJsonName(jsonName) {
        if (!this.jsonNames) {
          const t = {};
          for (const f2 of this.list()) {
            t[f2.jsonName] = t[f2.name] = f2;
          }
          this.jsonNames = t;
        }
        return this.jsonNames[jsonName];
      }
      find(fieldNo) {
        if (!this.numbers) {
          const t = {};
          for (const f2 of this.list()) {
            t[f2.no] = f2;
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
          this.numbersAsc = this.list().concat().sort((a, b2) => a.no - b2.no);
        }
        return this.numbersAsc;
      }
      byMember() {
        if (!this.members) {
          this.members = [];
          const a = this.members;
          let o;
          for (const f2 of this.list()) {
            if (f2.oneof) {
              if (f2.oneof !== o) {
                o = f2.oneof;
                a.push(o);
              }
            } else {
              a.push(f2);
            }
          }
        }
        return this.members;
      }
    };
  }
});
function localFieldName(protoName, inOneof) {
  const name17 = protoCamelCase(protoName);
  if (inOneof) {
    return name17;
  }
  return safeObjectProperty(safeMessageProperty(name17));
}
function localOneofName(protoName) {
  return localFieldName(protoName, false);
}
function protoCamelCase(snakeCase) {
  let capNext = false;
  const b2 = [];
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
        b2.push(c);
        capNext = false;
        break;
      default:
        if (capNext) {
          capNext = false;
          c = c.toUpperCase();
        }
        b2.push(c);
        break;
    }
  }
  return b2.join("");
}
var fieldJsonName, reservedObjectProperties, reservedMessageProperties, fallback, safeMessageProperty, safeObjectProperty;
var init_names = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/names.js"() {
    fieldJsonName = protoCamelCase;
    reservedObjectProperties = new Set(["constructor", "toString", "toJSON", "valueOf"]);
    reservedMessageProperties = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]);
    fallback = name17 => `${name17}$`;
    safeMessageProperty = name17 => {
      if (reservedMessageProperties.has(name17)) {
        return fallback(name17);
      }
      return name17;
    };
    safeObjectProperty = name17 => {
      if (reservedObjectProperties.has(name17)) {
        return fallback(name17);
      }
      return name17;
    };
  }
});
var InternalOneofInfo;
var init_field = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/field.js"() {
    init_names();
    init_assert();
    InternalOneofInfo = class {
      constructor(name17) {
        this.kind = "oneof";
        this.repeated = false;
        this.packed = false;
        this.opt = false;
        this.req = false;
        this.default = void 0;
        this.fields = [];
        this.name = name17;
        this.localName = localOneofName(name17);
      }
      addField(field2) {
        assert(field2.oneof === this, `field ${field2.name} not one of ${this.name}`);
        this.fields.push(field2);
      }
      findField(localName) {
        if (!this._lookup) {
          this._lookup = Object.create(null);
          for (let i = 0; i < this.fields.length; i++) {
            this._lookup[this.fields[i].localName] = this.fields[i];
          }
        }
        return this._lookup[localName];
      }
    };
  }
});
function normalizeFieldInfos(fieldInfos, packedByDefault) {
  var _a18, _b2, _c, _d, _e2, _f;
  const r = [];
  let o;
  for (const field2 of typeof fieldInfos == "function" ? fieldInfos() : fieldInfos) {
    const f2 = field2;
    f2.localName = localFieldName(field2.name, field2.oneof !== void 0);
    f2.jsonName = (_a18 = field2.jsonName) !== null && _a18 !== void 0 ? _a18 : fieldJsonName(field2.name);
    f2.repeated = (_b2 = field2.repeated) !== null && _b2 !== void 0 ? _b2 : false;
    if (field2.kind == "scalar") {
      f2.L = (_c = field2.L) !== null && _c !== void 0 ? _c : LongType.BIGINT;
    }
    f2.delimited = (_d = field2.delimited) !== null && _d !== void 0 ? _d : false;
    f2.req = (_e2 = field2.req) !== null && _e2 !== void 0 ? _e2 : false;
    f2.opt = (_f = field2.opt) !== null && _f !== void 0 ? _f : false;
    if (field2.packed === void 0) {
      if (packedByDefault) {
        f2.packed = field2.kind == "enum" || field2.kind == "scalar" && field2.T != ScalarType.BYTES && field2.T != ScalarType.STRING;
      } else {
        f2.packed = false;
      }
    }
    if (field2.oneof !== void 0) {
      const ooname = typeof field2.oneof == "string" ? field2.oneof : field2.oneof.name;
      if (!o || o.name != ooname) {
        o = new InternalOneofInfo(ooname);
      }
      f2.oneof = o;
      o.addField(f2);
    }
    r.push(f2);
  }
  return r;
}
var init_field_normalize = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/private/field-normalize.js"() {
    init_field();
    init_names();
    init_scalar();
  }
});
var proto3;
var init_proto3 = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/proto3.js"() {
    init_proto_runtime();
    init_field_list();
    init_scalars();
    init_field_normalize();
    proto3 = makeProtoRuntime("proto3", fields => {
      return new InternalFieldList(fields, source => normalizeFieldInfos(source, true));
    }, target => {
      for (const member of target.getType().fields.byMember()) {
        if (member.opt) {
          continue;
        }
        const name17 = member.localName,
          t = target;
        if (member.repeated) {
          t[name17] = [];
          continue;
        }
        switch (member.kind) {
          case "oneof":
            t[name17] = {
              case: void 0
            };
            break;
          case "enum":
            t[name17] = 0;
            break;
          case "map":
            t[name17] = {};
            break;
          case "scalar":
            t[name17] = scalarZeroValue(member.T, member.L);
            break;
          case "message":
            break;
        }
      }
    });
  }
});
var proto2;
var init_proto2 = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/proto2.js"() {
    init_proto_runtime();
    init_field_list();
    init_field_normalize();
    proto2 = makeProtoRuntime("proto2", fields => {
      return new InternalFieldList(fields, source => normalizeFieldInfos(source, false));
    }, target => {
      for (const member of target.getType().fields.byMember()) {
        const name17 = member.localName,
          t = target;
        if (member.repeated) {
          t[name17] = [];
          continue;
        }
        switch (member.kind) {
          case "oneof":
            t[name17] = {
              case: void 0
            };
            break;
          case "map":
            t[name17] = {};
            break;
          case "scalar":
          case "enum":
          case "message":
            break;
        }
      }
    });
  }
});
var MethodKind, MethodIdempotency;
var init_service_type = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/service-type.js"() {
    (function (MethodKind2) {
      MethodKind2[MethodKind2["Unary"] = 0] = "Unary";
      MethodKind2[MethodKind2["ServerStreaming"] = 1] = "ServerStreaming";
      MethodKind2[MethodKind2["ClientStreaming"] = 2] = "ClientStreaming";
      MethodKind2[MethodKind2["BiDiStreaming"] = 3] = "BiDiStreaming";
    })(MethodKind || (MethodKind = {}));
    (function (MethodIdempotency2) {
      MethodIdempotency2[MethodIdempotency2["NoSideEffects"] = 1] = "NoSideEffects";
      MethodIdempotency2[MethodIdempotency2["Idempotent"] = 2] = "Idempotent";
    })(MethodIdempotency || (MethodIdempotency = {}));
  }
});
var Edition, FileDescriptorSet, FileDescriptorProto, DescriptorProto, DescriptorProto_ExtensionRange, DescriptorProto_ReservedRange, ExtensionRangeOptions, ExtensionRangeOptions_VerificationState, ExtensionRangeOptions_Declaration, FieldDescriptorProto, FieldDescriptorProto_Type, FieldDescriptorProto_Label, OneofDescriptorProto, EnumDescriptorProto, EnumDescriptorProto_EnumReservedRange, EnumValueDescriptorProto, ServiceDescriptorProto, MethodDescriptorProto, FileOptions, FileOptions_OptimizeMode, MessageOptions, FieldOptions, FieldOptions_CType, FieldOptions_JSType, FieldOptions_OptionRetention, FieldOptions_OptionTargetType, FieldOptions_EditionDefault, FieldOptions_FeatureSupport, OneofOptions, EnumOptions, EnumValueOptions, ServiceOptions, MethodOptions, MethodOptions_IdempotencyLevel, UninterpretedOption, UninterpretedOption_NamePart, FeatureSet, FeatureSet_FieldPresence, FeatureSet_EnumType, FeatureSet_RepeatedFieldEncoding, FeatureSet_Utf8Validation, FeatureSet_MessageEncoding, FeatureSet_JsonFormat, FeatureSetDefaults, FeatureSetDefaults_FeatureSetEditionDefault, SourceCodeInfo, SourceCodeInfo_Location, GeneratedCodeInfo, GeneratedCodeInfo_Annotation, GeneratedCodeInfo_Annotation_Semantic;