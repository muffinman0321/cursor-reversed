var _Any = class ee extends Message {
  constructor(e) {
    super(), this.typeUrl = "", this.value = new Uint8Array(0), proto3.util.initPartial(e, this);
  }
  toJson(e) {
    if (this.typeUrl === "") return {};
    const n = this.typeUrlToName(this.typeUrl),
      r = e?.typeRegistry?.findMessage(n);
    if (!r) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
    let s = r.fromBinary(this.value).toJson(e);
    return (n.startsWith("google.protobuf.") || s === null || Array.isArray(s) || typeof s != "object") && (s = {
      value: s
    }), s["@type"] = this.typeUrl, s;
  }
  fromJson(e, n) {
    if (e === null || Array.isArray(e) || typeof e != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${e === null ? "null" : Array.isArray(e) ? "array" : typeof e}`);
    if (Object.keys(e).length == 0) return this;
    const r = e["@type"];
    if (typeof r != "string" || r == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
    const i = this.typeUrlToName(r),
      s = n?.typeRegistry?.findMessage(i);
    if (!s) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${r} is not in the type registry`);
    let o;
    if (i.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) o = s.fromJson(e.value, n);else {
      const a = Object.assign({}, e);
      delete a["@type"], o = s.fromJson(a, n);
    }
    return this.packFrom(o), this;
  }
  packFrom(e) {
    this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
  }
  unpackTo(e) {
    return this.is(e.getType()) ? (e.fromBinary(this.value), !0) : !1;
  }
  unpack(e) {
    if (this.typeUrl === "") return;
    const n = e.findMessage(this.typeUrlToName(this.typeUrl));
    if (n) return n.fromBinary(this.value);
  }
  is(e) {
    if (this.typeUrl === "") return !1;
    const n = this.typeUrlToName(this.typeUrl);
    let r = "";
    return typeof e == "string" ? r = e : r = e.typeName, n === r;
  }
  typeNameToUrl(e) {
    return `type.googleapis.com/${e}`;
  }
  typeUrlToName(e) {
    if (!e.length) throw new Error(`invalid type url: ${e}`);
    const n = e.lastIndexOf("/"),
      r = n >= 0 ? e.substring(n + 1) : e;
    if (!r.length) throw new Error(`invalid type url: ${e}`);
    return r;
  }
  static pack(e) {
    const n = new ee();
    return n.packFrom(e), n;
  }
  static fromBinary(e, n) {
    return new ee().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ee().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ee().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(ee, e, n);
  }
};
_Any.runtime = proto3, _Any.typeName = "google.protobuf.Any", _Any.fields = proto3.util.newFieldList(() => [{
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
var Any = _Any,
  _Empty = class Je extends Message {
    constructor(e) {
      super(), proto3.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new Je().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Je().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Je().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(Je, e, n);
    }
  };
_Empty.runtime = proto3, _Empty.typeName = "google.protobuf.Empty", _Empty.fields = proto3.util.newFieldList(() => []);
var _FieldMask = class Ge extends Message {
  constructor(e) {
    super(), this.paths = [], proto3.util.initPartial(e, this);
  }
  toJson(e) {
    function n(r) {
      let i = !1;
      const s = [];
      for (let o = 0; o < r.length; o++) {
        let a = r.charAt(o);
        switch (a) {
          case "_":
            i = !0;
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
            s.push(a), i = !1;
            break;
          default:
            i && (i = !1, a = a.toUpperCase()), s.push(a);
            break;
        }
      }
      return s.join("");
    }
    return this.paths.map(r => {
      if (r.match(/_[0-9]?_/g) || r.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + r + '" is irreversible');
      return n(r);
    }).join(",");
  }
  fromJson(e, n) {
    if (typeof e != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + proto3.json.debug(e));
    if (e === "") return this;
    function r(i) {
      if (i.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
      const s = i.replace(/[A-Z]/g, o => "_" + o.toLowerCase());
      return s[0] === "_" ? s.substring(1) : s;
    }
    return this.paths = e.split(",").map(r), this;
  }
  static fromBinary(e, n) {
    return new Ge().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Ge().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Ge().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(Ge, e, n);
  }
};
_FieldMask.runtime = proto3, _FieldMask.typeName = "google.protobuf.FieldMask", _FieldMask.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "paths",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var NullValue = (t => (t[t.NULL_VALUE = 0] = "NULL_VALUE", t))(NullValue || {});
proto3.util.setEnumType(NullValue, "google.protobuf.NullValue", [{
  no: 0,
  name: "NULL_VALUE"
}]);
var _Struct = class Ve extends Message {
  constructor(e) {
    super(), this.fields = {}, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    const n = {};
    for (const [r, i] of Object.entries(this.fields)) n[r] = i.toJson(e);
    return n;
  }
  fromJson(e, n) {
    if (typeof e != "object" || e == null || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + proto3.json.debug(e));
    for (const [r, i] of Object.entries(e)) this.fields[r] = Value.fromJson(i);
    return this;
  }
  static fromBinary(e, n) {
    return new Ve().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Ve().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Ve().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(Ve, e, n);
  }
};
_Struct.runtime = proto3, _Struct.typeName = "google.protobuf.Struct", _Struct.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "fields",
  kind: "map",
  K: 9,
  V: {
    kind: "message",
    T: Value
  }
}]);
var Struct = _Struct,
  _Value = class $e extends Message {
    constructor(e) {
      super(), this.kind = {
        case: void 0
      }, proto3.util.initPartial(e, this);
    }
    toJson(e) {
      switch (this.kind.case) {
        case "nullValue":
          return null;
        case "numberValue":
          if (!Number.isFinite(this.kind.value)) throw new Error("google.protobuf.Value cannot be NaN or Infinity");
          return this.kind.value;
        case "boolValue":
          return this.kind.value;
        case "stringValue":
          return this.kind.value;
        case "structValue":
        case "listValue":
          return this.kind.value.toJson({
            ...e,
            emitDefaultValues: !0
          });
      }
      throw new Error("google.protobuf.Value must have a value");
    }
    fromJson(e, n) {
      switch (typeof e) {
        case "number":
          this.kind = {
            case: "numberValue",
            value: e
          };
          break;
        case "string":
          this.kind = {
            case: "stringValue",
            value: e
          };
          break;
        case "boolean":
          this.kind = {
            case: "boolValue",
            value: e
          };
          break;
        case "object":
          e === null ? this.kind = {
            case: "nullValue",
            value: 0
          } : Array.isArray(e) ? this.kind = {
            case: "listValue",
            value: ListValue.fromJson(e)
          } : this.kind = {
            case: "structValue",
            value: Struct.fromJson(e)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + proto3.json.debug(e));
      }
      return this;
    }
    static fromBinary(e, n) {
      return new $e().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $e().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $e().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals($e, e, n);
    }
  };
_Value.runtime = proto3, _Value.typeName = "google.protobuf.Value", _Value.fields = proto3.util.newFieldList(() => [{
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
var Value = _Value,
  _ListValue = class Ce extends Message {
    constructor(e) {
      super(), this.values = [], proto3.util.initPartial(e, this);
    }
    toJson(e) {
      return this.values.map(n => n.toJson());
    }
    fromJson(e, n) {
      if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + proto3.json.debug(e));
      for (let r of e) this.values.push(Value.fromJson(r));
      return this;
    }
    static fromBinary(e, n) {
      return new Ce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(Ce, e, n);
    }
  };
_ListValue.runtime = proto3, _ListValue.typeName = "google.protobuf.ListValue", _ListValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "values",
  kind: "message",
  T: Value,
  repeated: !0
}]);
var ListValue = _ListValue,
  _DoubleValue = class We extends Message {
    constructor(e) {
      super(), this.value = 0, proto3.util.initPartial(e, this);
    }
    toJson(e) {
      return proto3.json.writeScalar(ScalarType.DOUBLE, this.value, !0);
    }
    fromJson(e, n) {
      try {
        this.value = proto3.json.readScalar(ScalarType.DOUBLE, e);
      } catch (r) {
        let i = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
      }
      return this;
    }
    static fromBinary(e, n) {
      return new We().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new We().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new We().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(We, e, n);
    }
  };
_DoubleValue.runtime = proto3, _DoubleValue.typeName = "google.protobuf.DoubleValue", _DoubleValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 1
}]), _DoubleValue.fieldWrapper = {
  wrapField(t) {
    return new _DoubleValue({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _FloatValue = class He extends Message {
  constructor(e) {
    super(), this.value = 0, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.FLOAT, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.FLOAT, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.FloatValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new He().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new He().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new He().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(He, e, n);
  }
};
_FloatValue.runtime = proto3, _FloatValue.typeName = "google.protobuf.FloatValue", _FloatValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 2
}]), _FloatValue.fieldWrapper = {
  wrapField(t) {
    return new _FloatValue({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _Int64Value = class Ye extends Message {
  constructor(e) {
    super(), this.value = protoInt64.zero, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.INT64, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.INT64, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.Int64Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new Ye().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Ye().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Ye().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(Ye, e, n);
  }
};
_Int64Value.runtime = proto3, _Int64Value.typeName = "google.protobuf.Int64Value", _Int64Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 3
}]), _Int64Value.fieldWrapper = {
  wrapField(t) {
    return new _Int64Value({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _UInt64Value = class je extends Message {
  constructor(e) {
    super(), this.value = protoInt64.zero, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.UINT64, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.UINT64, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.UInt64Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new je().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new je().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new je().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(je, e, n);
  }
};
_UInt64Value.runtime = proto3, _UInt64Value.typeName = "google.protobuf.UInt64Value", _UInt64Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 4
}]), _UInt64Value.fieldWrapper = {
  wrapField(t) {
    return new _UInt64Value({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _Int32Value = class ze extends Message {
  constructor(e) {
    super(), this.value = 0, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.INT32, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.INT32, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.Int32Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new ze().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ze().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ze().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(ze, e, n);
  }
};
_Int32Value.runtime = proto3, _Int32Value.typeName = "google.protobuf.Int32Value", _Int32Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 5
}]), _Int32Value.fieldWrapper = {
  wrapField(t) {
    return new _Int32Value({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _UInt32Value = class Ke extends Message {
  constructor(e) {
    super(), this.value = 0, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.UINT32, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.UINT32, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.UInt32Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new Ke().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Ke().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Ke().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(Ke, e, n);
  }
};
_UInt32Value.runtime = proto3, _UInt32Value.typeName = "google.protobuf.UInt32Value", _UInt32Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 13
}]), _UInt32Value.fieldWrapper = {
  wrapField(t) {
    return new _UInt32Value({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _BoolValue = class Xe extends Message {
  constructor(e) {
    super(), this.value = !1, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.BOOL, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.BOOL, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.BoolValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new Xe().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Xe().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Xe().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(Xe, e, n);
  }
};
_BoolValue.runtime = proto3, _BoolValue.typeName = "google.protobuf.BoolValue", _BoolValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 8
}]), _BoolValue.fieldWrapper = {
  wrapField(t) {
    return new _BoolValue({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _StringValue = class Qe extends Message {
  constructor(e) {
    super(), this.value = "", proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.STRING, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.STRING, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.StringValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new Qe().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Qe().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Qe().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(Qe, e, n);
  }
};
_StringValue.runtime = proto3, _StringValue.typeName = "google.protobuf.StringValue", _StringValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 9
}]), _StringValue.fieldWrapper = {
  wrapField(t) {
    return new _StringValue({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var _BytesValue = class Ze extends Message {
  constructor(e) {
    super(), this.value = new Uint8Array(0), proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.BYTES, this.value, !0);
  }
  fromJson(e, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.BYTES, e);
    } catch (r) {
      let i = 'cannot decode message google.protobuf.BytesValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (i += `: ${r.message}`), new Error(i);
    }
    return this;
  }
  static fromBinary(e, n) {
    return new Ze().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new Ze().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new Ze().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(Ze, e, n);
  }
};
_BytesValue.runtime = proto3, _BytesValue.typeName = "google.protobuf.BytesValue", _BytesValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 12
}]), _BytesValue.fieldWrapper = {
  wrapField(t) {
    return new _BytesValue({
      value: t
    });
  },
  unwrapField(t) {
    return t.value;
  }
};
var wkEnums = [getEnumType(NullValue)],
  _Version = class et extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new et().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new et().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new et().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(et, e, n);
    }
  };
_Version.runtime = proto2, _Version.typeName = "google.protobuf.compiler.Version", _Version.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "major",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 2,
  name: "minor",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 3,
  name: "patch",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 4,
  name: "suffix",
  kind: "scalar",
  T: 9,
  opt: !0
}]);
var Version = _Version,
  _CodeGeneratorRequest = class tt extends Message {
    constructor(e) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new tt().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tt().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tt().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto2.util.equals(tt, e, n);
    }
  };
_CodeGeneratorRequest.runtime = proto2, _CodeGeneratorRequest.typeName = "google.protobuf.compiler.CodeGeneratorRequest", _CodeGeneratorRequest.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "file_to_generate",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 2,
  name: "parameter",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 15,
  name: "proto_file",
  kind: "message",
  T: FileDescriptorProto,
  repeated: !0
}, {
  no: 17,
  name: "source_file_descriptors",
  kind: "message",
  T: FileDescriptorProto,
  repeated: !0
}, {
  no: 3,
  name: "compiler_version",
  kind: "message",
  T: Version,
  opt: !0
}]);
var _CodeGeneratorResponse = class nt extends Message {
  constructor(e) {
    super(), this.file = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new nt().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new nt().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new nt().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(nt, e, n);
  }
};
_CodeGeneratorResponse.runtime = proto2, _CodeGeneratorResponse.typeName = "google.protobuf.compiler.CodeGeneratorResponse", _CodeGeneratorResponse.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "error",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "supported_features",
  kind: "scalar",
  T: 4,
  opt: !0
}, {
  no: 3,
  name: "minimum_edition",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 4,
  name: "maximum_edition",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 15,
  name: "file",
  kind: "message",
  T: CodeGeneratorResponse_File,
  repeated: !0
}]);
var CodeGeneratorResponse_Feature = (t => (t[t.NONE = 0] = "NONE", t[t.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", t[t.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", t))(CodeGeneratorResponse_Feature || {});
proto2.util.setEnumType(CodeGeneratorResponse_Feature, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
  no: 0,
  name: "FEATURE_NONE"
}, {
  no: 1,
  name: "FEATURE_PROTO3_OPTIONAL"
}, {
  no: 2,
  name: "FEATURE_SUPPORTS_EDITIONS"
}]);
var _CodeGeneratorResponse_File = class rt extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new rt().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new rt().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new rt().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto2.util.equals(rt, e, n);
  }
};
_CodeGeneratorResponse_File.runtime = proto2, _CodeGeneratorResponse_File.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", _CodeGeneratorResponse_File.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "insertion_point",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 15,
  name: "content",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 16,
  name: "generated_code_info",
  kind: "message",
  T: GeneratedCodeInfo,
  opt: !0
}]);
var CodeGeneratorResponse_File = _CodeGeneratorResponse_File,
  _SourceContext = class it extends Message {
    constructor(e) {
      super(), this.fileName = "", proto3.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new it().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new it().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new it().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(it, e, n);
    }
  };
_SourceContext.runtime = proto3, _SourceContext.typeName = "google.protobuf.SourceContext", _SourceContext.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "file_name",
  kind: "scalar",
  T: 9
}]);
var SourceContext = _SourceContext,
  Syntax = (t => (t[t.PROTO2 = 0] = "PROTO2", t[t.PROTO3 = 1] = "PROTO3", t[t.EDITIONS = 2] = "EDITIONS", t))(Syntax || {});
proto3.util.setEnumType(Syntax, "google.protobuf.Syntax", [{
  no: 0,
  name: "SYNTAX_PROTO2"
}, {
  no: 1,
  name: "SYNTAX_PROTO3"
}, {
  no: 2,
  name: "SYNTAX_EDITIONS"
}]);
var _Type = class st extends Message {
  constructor(e) {
    super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", proto3.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new st().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new st().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new st().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(st, e, n);
  }
};
_Type.runtime = proto3, _Type.typeName = "google.protobuf.Type", _Type.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "fields",
  kind: "message",
  T: Field,
  repeated: !0
}, {
  no: 3,
  name: "oneofs",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 4,
  name: "options",
  kind: "message",
  T: Option,
  repeated: !0
}, {
  no: 5,
  name: "source_context",
  kind: "message",
  T: SourceContext
}, {
  no: 6,
  name: "syntax",
  kind: "enum",
  T: proto3.getEnumType(Syntax)
}, {
  no: 7,
  name: "edition",
  kind: "scalar",
  T: 9
}]);
var _Field = class ot extends Message {
  constructor(e) {
    super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", proto3.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new ot().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ot().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ot().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(ot, e, n);
  }
};
_Field.runtime = proto3, _Field.typeName = "google.protobuf.Field", _Field.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "kind",
  kind: "enum",
  T: proto3.getEnumType(Field_Kind)
}, {
  no: 2,
  name: "cardinality",
  kind: "enum",
  T: proto3.getEnumType(Field_Cardinality)
}, {
  no: 3,
  name: "number",
  kind: "scalar",
  T: 5
}, {
  no: 4,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 6,
  name: "type_url",
  kind: "scalar",
  T: 9
}, {
  no: 7,
  name: "oneof_index",
  kind: "scalar",
  T: 5
}, {
  no: 8,
  name: "packed",
  kind: "scalar",
  T: 8
}, {
  no: 9,
  name: "options",
  kind: "message",
  T: Option,
  repeated: !0
}, {
  no: 10,
  name: "json_name",
  kind: "scalar",
  T: 9
}, {
  no: 11,
  name: "default_value",
  kind: "scalar",
  T: 9
}]);
var Field = _Field,
  Field_Kind = (t => (t[t.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", t[t.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", t[t.TYPE_FLOAT = 2] = "TYPE_FLOAT", t[t.TYPE_INT64 = 3] = "TYPE_INT64", t[t.TYPE_UINT64 = 4] = "TYPE_UINT64", t[t.TYPE_INT32 = 5] = "TYPE_INT32", t[t.TYPE_FIXED64 = 6] = "TYPE_FIXED64", t[t.TYPE_FIXED32 = 7] = "TYPE_FIXED32", t[t.TYPE_BOOL = 8] = "TYPE_BOOL", t[t.TYPE_STRING = 9] = "TYPE_STRING", t[t.TYPE_GROUP = 10] = "TYPE_GROUP", t[t.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", t[t.TYPE_BYTES = 12] = "TYPE_BYTES", t[t.TYPE_UINT32 = 13] = "TYPE_UINT32", t[t.TYPE_ENUM = 14] = "TYPE_ENUM", t[t.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", t[t.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", t[t.TYPE_SINT32 = 17] = "TYPE_SINT32", t[t.TYPE_SINT64 = 18] = "TYPE_SINT64", t))(Field_Kind || {});
proto3.util.setEnumType(Field_Kind, "google.protobuf.Field.Kind", [{
  no: 0,
  name: "TYPE_UNKNOWN"
}, {
  no: 1,
  name: "TYPE_DOUBLE"
}, {
  no: 2,
  name: "TYPE_FLOAT"
}, {
  no: 3,
  name: "TYPE_INT64"
}, {
  no: 4,
  name: "TYPE_UINT64"
}, {
  no: 5,
  name: "TYPE_INT32"
}, {
  no: 6,
  name: "TYPE_FIXED64"
}, {
  no: 7,
  name: "TYPE_FIXED32"
}, {
  no: 8,
  name: "TYPE_BOOL"
}, {
  no: 9,
  name: "TYPE_STRING"
}, {
  no: 10,
  name: "TYPE_GROUP"
}, {
  no: 11,
  name: "TYPE_MESSAGE"
}, {
  no: 12,
  name: "TYPE_BYTES"
}, {
  no: 13,
  name: "TYPE_UINT32"
}, {
  no: 14,
  name: "TYPE_ENUM"
}, {
  no: 15,
  name: "TYPE_SFIXED32"
}, {
  no: 16,
  name: "TYPE_SFIXED64"
}, {
  no: 17,
  name: "TYPE_SINT32"
}, {
  no: 18,
  name: "TYPE_SINT64"
}]);
var Field_Cardinality = (t => (t[t.UNKNOWN = 0] = "UNKNOWN", t[t.OPTIONAL = 1] = "OPTIONAL", t[t.REQUIRED = 2] = "REQUIRED", t[t.REPEATED = 3] = "REPEATED", t))(Field_Cardinality || {});
proto3.util.setEnumType(Field_Cardinality, "google.protobuf.Field.Cardinality", [{
  no: 0,
  name: "CARDINALITY_UNKNOWN"
}, {
  no: 1,
  name: "CARDINALITY_OPTIONAL"
}, {
  no: 2,
  name: "CARDINALITY_REQUIRED"
}, {
  no: 3,
  name: "CARDINALITY_REPEATED"
}]);
var _Enum = class at extends Message {
  constructor(e) {
    super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", proto3.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new at().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new at().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new at().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(at, e, n);
  }
};
_Enum.runtime = proto3, _Enum.typeName = "google.protobuf.Enum", _Enum.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "enumvalue",
  kind: "message",
  T: EnumValue,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: Option,
  repeated: !0
}, {
  no: 4,
  name: "source_context",
  kind: "message",
  T: SourceContext
}, {
  no: 5,
  name: "syntax",
  kind: "enum",
  T: proto3.getEnumType(Syntax)
}, {
  no: 6,
  name: "edition",
  kind: "scalar",
  T: 9
}]);
var _EnumValue = class ut extends Message {
  constructor(e) {
    super(), this.name = "", this.number = 0, this.options = [], proto3.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new ut().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ut().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ut().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(ut, e, n);
  }
};
_EnumValue.runtime = proto3, _EnumValue.typeName = "google.protobuf.EnumValue", _EnumValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "number",
  kind: "scalar",
  T: 5
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: Option,
  repeated: !0
}]);
var EnumValue = _EnumValue,
  _Option = class lt extends Message {
    constructor(e) {
      super(), this.name = "", proto3.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new lt().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lt().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lt().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(lt, e, n);
    }
  };
_Option.runtime = proto3, _Option.typeName = "google.protobuf.Option", _Option.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "value",
  kind: "message",
  T: Any
}]);
var Option = _Option,
  _Api = class ct extends Message {
    constructor(e) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = Syntax.PROTO2, proto3.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new ct().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ct().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ct().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(ct, e, n);
    }
  };
_Api.runtime = proto3, _Api.typeName = "google.protobuf.Api", _Api.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "methods",
  kind: "message",
  T: Method,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: Option,
  repeated: !0
}, {
  no: 4,
  name: "version",
  kind: "scalar",
  T: 9
}, {
  no: 5,
  name: "source_context",
  kind: "message",
  T: SourceContext
}, {
  no: 6,
  name: "mixins",
  kind: "message",
  T: Mixin,
  repeated: !0
}, {
  no: 7,
  name: "syntax",
  kind: "enum",
  T: proto3.getEnumType(Syntax)
}]);
var _Method = class ft extends Message {
  constructor(e) {
    super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = Syntax.PROTO2, proto3.util.initPartial(e, this);
  }
  static fromBinary(e, n) {
    return new ft().fromBinary(e, n);
  }
  static fromJson(e, n) {
    return new ft().fromJson(e, n);
  }
  static fromJsonString(e, n) {
    return new ft().fromJsonString(e, n);
  }
  static equals(e, n) {
    return proto3.util.equals(ft, e, n);
  }
};
_Method.runtime = proto3, _Method.typeName = "google.protobuf.Method", _Method.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "request_type_url",
  kind: "scalar",
  T: 9
}, {
  no: 3,
  name: "request_streaming",
  kind: "scalar",
  T: 8
}, {
  no: 4,
  name: "response_type_url",
  kind: "scalar",
  T: 9
}, {
  no: 5,
  name: "response_streaming",
  kind: "scalar",
  T: 8
}, {
  no: 6,
  name: "options",
  kind: "message",
  T: Option,
  repeated: !0
}, {
  no: 7,
  name: "syntax",
  kind: "enum",
  T: proto3.getEnumType(Syntax)
}]);
var Method = _Method,
  _Mixin = class mt extends Message {
    constructor(e) {
      super(), this.name = "", this.root = "", proto3.util.initPartial(e, this);
    }
    static fromBinary(e, n) {
      return new mt().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mt().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mt().fromJsonString(e, n);
    }
    static equals(e, n) {
      return proto3.util.equals(mt, e, n);
    }
  };
_Mixin.runtime = proto3, _Mixin.typeName = "google.protobuf.Mixin", _Mixin.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "root",
  kind: "scalar",
  T: 9
}]);