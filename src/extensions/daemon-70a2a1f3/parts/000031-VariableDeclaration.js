var Timestamp;
var init_timestamp_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/timestamp_pb.js"() {
    init_message();
    init_proto_int64();
    init_proto3();
    Timestamp = class _Timestamp extends Message {
      constructor(data) {
        super();
        this.seconds = protoInt64.zero;
        this.nanos = 0;
        proto3.util.initPartial(data, this);
      }
      fromJson(json2, options2) {
        if (typeof json2 !== "string") {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${proto3.json.debug(json2)}`);
        }
        const matches = json2.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
        if (!matches) {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string`);
        }
        const ms2 = Date.parse(matches[1] + "-" + matches[2] + "-" + matches[3] + "T" + matches[4] + ":" + matches[5] + ":" + matches[6] + (matches[8] ? matches[8] : "Z"));
        if (Number.isNaN(ms2)) {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string`);
        }
        if (ms2 < Date.parse("0001-01-01T00:00:00Z") || ms2 > Date.parse("9999-12-31T23:59:59Z")) {
          throw new Error(`cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
        }
        this.seconds = protoInt64.parse(ms2 / 1e3);
        this.nanos = 0;
        if (matches[7]) {
          this.nanos = parseInt("1" + matches[7] + "0".repeat(9 - matches[7].length)) - 1e9;
        }
        return this;
      }
      toJson(options2) {
        const ms2 = Number(this.seconds) * 1e3;
        if (ms2 < Date.parse("0001-01-01T00:00:00Z") || ms2 > Date.parse("9999-12-31T23:59:59Z")) {
          throw new Error(`cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
        }
        if (this.nanos < 0) {
          throw new Error(`cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative`);
        }
        let z2 = "Z";
        if (this.nanos > 0) {
          const nanosStr = (this.nanos + 1e9).toString().substring(1);
          if (nanosStr.substring(3) === "000000") {
            z2 = "." + nanosStr.substring(0, 3) + "Z";
          } else if (nanosStr.substring(6) === "000") {
            z2 = "." + nanosStr.substring(0, 6) + "Z";
          } else {
            z2 = "." + nanosStr + "Z";
          }
        }
        return new Date(ms2).toISOString().replace(".000Z", z2);
      }
      toDate() {
        return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
      }
      static now() {
        return _Timestamp.fromDate(new Date());
      }
      static fromDate(date4) {
        const ms2 = date4.getTime();
        return new _Timestamp({
          seconds: protoInt64.parse(Math.floor(ms2 / 1e3)),
          nanos: ms2 % 1e3 * 1e6
        });
      }
      static fromBinary(bytes, options2) {
        return new _Timestamp().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Timestamp().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Timestamp().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Timestamp, a, b2);
      }
    };
    Timestamp.runtime = proto3;
    Timestamp.typeName = "google.protobuf.Timestamp";
    Timestamp.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "seconds",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "nanos",
      kind: "scalar",
      T: 5
    }]);
  }
});
var Duration;
var init_duration_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/duration_pb.js"() {
    init_message();
    init_proto_int64();
    init_proto3();
    Duration = class _Duration extends Message {
      constructor(data) {
        super();
        this.seconds = protoInt64.zero;
        this.nanos = 0;
        proto3.util.initPartial(data, this);
      }
      fromJson(json2, options2) {
        if (typeof json2 !== "string") {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(json2)}`);
        }
        const match2 = json2.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
        if (match2 === null) {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(json2)}`);
        }
        const longSeconds = Number(match2[1]);
        if (longSeconds > 315576e6 || longSeconds < -315576e6) {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(json2)}`);
        }
        this.seconds = protoInt64.parse(longSeconds);
        if (typeof match2[2] == "string") {
          const nanosStr = match2[2] + "0".repeat(9 - match2[2].length);
          this.nanos = parseInt(nanosStr);
          if (longSeconds < 0 || Object.is(longSeconds, -0)) {
            this.nanos = -this.nanos;
          }
        }
        return this;
      }
      toJson(options2) {
        if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) {
          throw new Error(`cannot encode google.protobuf.Duration to JSON: value out of range`);
        }
        let text4 = this.seconds.toString();
        if (this.nanos !== 0) {
          let nanosStr = Math.abs(this.nanos).toString();
          nanosStr = "0".repeat(9 - nanosStr.length) + nanosStr;
          if (nanosStr.substring(3) === "000000") {
            nanosStr = nanosStr.substring(0, 3);
          } else if (nanosStr.substring(6) === "000") {
            nanosStr = nanosStr.substring(0, 6);
          }
          text4 += "." + nanosStr;
          if (this.nanos < 0 && Number(this.seconds) == 0) {
            text4 = "-" + text4;
          }
        }
        return text4 + "s";
      }
      static fromBinary(bytes, options2) {
        return new _Duration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Duration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Duration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Duration, a, b2);
      }
    };
    Duration.runtime = proto3;
    Duration.typeName = "google.protobuf.Duration";
    Duration.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "seconds",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "nanos",
      kind: "scalar",
      T: 5
    }]);
  }
});
var Any;
var init_any_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/any_pb.js"() {
    init_message();
    init_proto3();
    Any = class _Any extends Message {
      constructor(data) {
        super();
        this.typeUrl = "";
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        var _a18;
        if (this.typeUrl === "") {
          return {};
        }
        const typeName = this.typeUrlToName(this.typeUrl);
        const messageType = (_a18 = options2 === null || options2 === void 0 ? void 0 : options2.typeRegistry) === null || _a18 === void 0 ? void 0 : _a18.findMessage(typeName);
        if (!messageType) {
          throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
        }
        const message = messageType.fromBinary(this.value);
        let json2 = message.toJson(options2);
        if (typeName.startsWith("google.protobuf.") || json2 === null || Array.isArray(json2) || typeof json2 !== "object") {
          json2 = {
            value: json2
          };
        }
        json2["@type"] = this.typeUrl;
        return json2;
      }
      fromJson(json2, options2) {
        var _a18;
        if (json2 === null || Array.isArray(json2) || typeof json2 != "object") {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${json2 === null ? "null" : Array.isArray(json2) ? "array" : typeof json2}`);
        }
        if (Object.keys(json2).length == 0) {
          return this;
        }
        const typeUrl = json2["@type"];
        if (typeof typeUrl != "string" || typeUrl == "") {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: "@type" is empty`);
        }
        const typeName = this.typeUrlToName(typeUrl),
          messageType = (_a18 = options2 === null || options2 === void 0 ? void 0 : options2.typeRegistry) === null || _a18 === void 0 ? void 0 : _a18.findMessage(typeName);
        if (!messageType) {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: ${typeUrl} is not in the type registry`);
        }
        let message;
        if (typeName.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(json2, "value")) {
          message = messageType.fromJson(json2["value"], options2);
        } else {
          const copy = Object.assign({}, json2);
          delete copy["@type"];
          message = messageType.fromJson(copy, options2);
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
      unpack(registry2) {
        if (this.typeUrl === "") {
          return void 0;
        }
        const messageType = registry2.findMessage(this.typeUrlToName(this.typeUrl));
        if (!messageType) {
          return void 0;
        }
        return messageType.fromBinary(this.value);
      }
      is(type2) {
        if (this.typeUrl === "") {
          return false;
        }
        const name17 = this.typeUrlToName(this.typeUrl);
        let typeName = "";
        if (typeof type2 === "string") {
          typeName = type2;
        } else {
          typeName = type2.typeName;
        }
        return name17 === typeName;
      }
      typeNameToUrl(name17) {
        return `type.googleapis.com/${name17}`;
      }
      typeUrlToName(url2) {
        if (!url2.length) {
          throw new Error(`invalid type url: ${url2}`);
        }
        const slash = url2.lastIndexOf("/");
        const name17 = slash >= 0 ? url2.substring(slash + 1) : url2;
        if (!name17.length) {
          throw new Error(`invalid type url: ${url2}`);
        }
        return name17;
      }
      static pack(message) {
        const any2 = new _Any();
        any2.packFrom(message);
        return any2;
      }
      static fromBinary(bytes, options2) {
        return new _Any().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Any().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Any().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Any, a, b2);
      }
    };
    Any.runtime = proto3;
    Any.typeName = "google.protobuf.Any";
    Any.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 12
    }]);
  }
});
var Empty;
var init_empty_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/empty_pb.js"() {
    init_message();
    init_proto3();
    Empty = class _Empty extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Empty().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Empty().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Empty().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Empty, a, b2);
      }
    };
    Empty.runtime = proto3;
    Empty.typeName = "google.protobuf.Empty";
    Empty.fields = proto3.util.newFieldList(() => []);
  }
});
var FieldMask;
var init_field_mask_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/field_mask_pb.js"() {
    init_message();
    init_proto3();
    FieldMask = class _FieldMask extends Message {
      constructor(data) {
        super();
        this.paths = [];
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        function protoCamelCase2(snakeCase) {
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
        return this.paths.map(p2 => {
          if (p2.match(/_[0-9]?_/g) || p2.match(/[A-Z]/g)) {
            throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + p2 + '" is irreversible');
          }
          return protoCamelCase2(p2);
        }).join(",");
      }
      fromJson(json2, options2) {
        if (typeof json2 !== "string") {
          throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + proto3.json.debug(json2));
        }
        if (json2 === "") {
          return this;
        }
        function camelToSnake(str3) {
          if (str3.includes("_")) {
            throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
          }
          const sc = str3.replace(/[A-Z]/g, letter => "_" + letter.toLowerCase());
          return sc[0] === "_" ? sc.substring(1) : sc;
        }
        this.paths = json2.split(",").map(camelToSnake);
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _FieldMask().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FieldMask().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FieldMask().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FieldMask, a, b2);
      }
    };
    FieldMask.runtime = proto3;
    FieldMask.typeName = "google.protobuf.FieldMask";
    FieldMask.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
  }
});
var NullValue, Struct, Value, ListValue;
var init_struct_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/struct_pb.js"() {
    init_proto3();
    init_message();
    (function (NullValue2) {
      NullValue2[NullValue2["NULL_VALUE"] = 0] = "NULL_VALUE";
    })(NullValue || (NullValue = {}));
    proto3.util.setEnumType(NullValue, "google.protobuf.NullValue", [{
      no: 0,
      name: "NULL_VALUE"
    }]);
    Struct = class _Struct extends Message {
      constructor(data) {
        super();
        this.fields = {};
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        const json2 = {};
        for (const [k2, v2] of Object.entries(this.fields)) {
          json2[k2] = v2.toJson(options2);
        }
        return json2;
      }
      fromJson(json2, options2) {
        if (typeof json2 != "object" || json2 == null || Array.isArray(json2)) {
          throw new Error("cannot decode google.protobuf.Struct from JSON " + proto3.json.debug(json2));
        }
        for (const [k2, v2] of Object.entries(json2)) {
          this.fields[k2] = Value.fromJson(v2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _Struct().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Struct().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Struct().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Struct, a, b2);
      }
    };
    Struct.runtime = proto3;
    Struct.typeName = "google.protobuf.Struct";
    Struct.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "fields",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: Value
      }
    }]);
    Value = class _Value extends Message {
      constructor(data) {
        super();
        this.kind = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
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
            return this.kind.value.toJson(Object.assign(Object.assign({}, options2), {
              emitDefaultValues: true
            }));
        }
        throw new Error("google.protobuf.Value must have a value");
      }
      fromJson(json2, options2) {
        switch (typeof json2) {
          case "number":
            this.kind = {
              case: "numberValue",
              value: json2
            };
            break;
          case "string":
            this.kind = {
              case: "stringValue",
              value: json2
            };
            break;
          case "boolean":
            this.kind = {
              case: "boolValue",
              value: json2
            };
            break;
          case "object":
            if (json2 === null) {
              this.kind = {
                case: "nullValue",
                value: NullValue.NULL_VALUE
              };
            } else if (Array.isArray(json2)) {
              this.kind = {
                case: "listValue",
                value: ListValue.fromJson(json2)
              };
            } else {
              this.kind = {
                case: "structValue",
                value: Struct.fromJson(json2)
              };
            }
            break;
          default:
            throw new Error("cannot decode google.protobuf.Value from JSON " + proto3.json.debug(json2));
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Value, a, b2);
      }
    };
    Value.runtime = proto3;
    Value.typeName = "google.protobuf.Value";
    Value.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "null_value",
      kind: "enum",
      T: proto3.getEnumType(NullValue),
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
    ListValue = class _ListValue extends Message {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return this.values.map(v2 => v2.toJson());
      }
      fromJson(json2, options2) {
        if (!Array.isArray(json2)) {
          throw new Error("cannot decode google.protobuf.ListValue from JSON " + proto3.json.debug(json2));
        }
        for (let e of json2) {
          this.values.push(Value.fromJson(e));
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _ListValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListValue, a, b2);
      }
    };
    ListValue.runtime = proto3;
    ListValue.typeName = "google.protobuf.ListValue";
    ListValue.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "values",
      kind: "message",
      T: Value,
      repeated: true
    }]);
  }
});
var DoubleValue, FloatValue, Int64Value, UInt64Value, Int32Value, UInt32Value, BoolValue, StringValue, BytesValue;