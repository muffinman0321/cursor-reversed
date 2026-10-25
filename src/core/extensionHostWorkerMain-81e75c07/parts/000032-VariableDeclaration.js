var Struct = _Struct,
  _Value = class Wa extends Message {
    constructor(a) {
      super(), this.kind = {
        case: void 0
      }, proto3.util.initPartial(a, this);
    }
    toJson(a) {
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
            ...a,
            emitDefaultValues: !0
          });
      }
      throw new Error("google.protobuf.Value must have a value");
    }
    fromJson(a, n) {
      switch (typeof a) {
        case "number":
          this.kind = {
            case: "numberValue",
            value: a
          };
          break;
        case "string":
          this.kind = {
            case: "stringValue",
            value: a
          };
          break;
        case "boolean":
          this.kind = {
            case: "boolValue",
            value: a
          };
          break;
        case "object":
          a === null ? this.kind = {
            case: "nullValue",
            value: 0
          } : Array.isArray(a) ? this.kind = {
            case: "listValue",
            value: ListValue.fromJson(a)
          } : this.kind = {
            case: "structValue",
            value: Struct.fromJson(a)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + proto3.json.debug(a));
      }
      return this;
    }
    static fromBinary(a, n) {
      return new Wa().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Wa().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Wa().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(Wa, a, n);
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
  _ListValue = class Ka extends Message {
    constructor(a) {
      super(), this.values = [], proto3.util.initPartial(a, this);
    }
    toJson(a) {
      return this.values.map(n => n.toJson());
    }
    fromJson(a, n) {
      if (!Array.isArray(a)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + proto3.json.debug(a));
      for (let t of a) this.values.push(Value.fromJson(t));
      return this;
    }
    static fromBinary(a, n) {
      return new Ka().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new Ka().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new Ka().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(Ka, a, n);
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
  _DoubleValue = class $a extends Message {
    constructor(a) {
      super(), this.value = 0, proto3.util.initPartial(a, this);
    }
    toJson(a) {
      return proto3.json.writeScalar(ScalarType.DOUBLE, this.value, !0);
    }
    fromJson(a, n) {
      try {
        this.value = proto3.json.readScalar(ScalarType.DOUBLE, a);
      } catch (t) {
        let s = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
      }
      return this;
    }
    static fromBinary(a, n) {
      return new $a().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new $a().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new $a().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals($a, a, n);
    }
  };
_DoubleValue.runtime = proto3, _DoubleValue.typeName = "google.protobuf.DoubleValue", _DoubleValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 1
}]), _DoubleValue.fieldWrapper = {
  wrapField(e) {
    return new _DoubleValue({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _FloatValue = class Ya extends Message {
  constructor(a) {
    super(), this.value = 0, proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.FLOAT, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.FLOAT, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.FloatValue from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new Ya().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Ya().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Ya().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(Ya, a, n);
  }
};
_FloatValue.runtime = proto3, _FloatValue.typeName = "google.protobuf.FloatValue", _FloatValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 2
}]), _FloatValue.fieldWrapper = {
  wrapField(e) {
    return new _FloatValue({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _Int64Value = class za extends Message {
  constructor(a) {
    super(), this.value = protoInt64.zero, proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.INT64, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.INT64, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.Int64Value from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new za().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new za().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new za().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(za, a, n);
  }
};
_Int64Value.runtime = proto3, _Int64Value.typeName = "google.protobuf.Int64Value", _Int64Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 3
}]), _Int64Value.fieldWrapper = {
  wrapField(e) {
    return new _Int64Value({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _UInt64Value = class ja extends Message {
  constructor(a) {
    super(), this.value = protoInt64.zero, proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.UINT64, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.UINT64, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.UInt64Value from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new ja().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new ja().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new ja().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(ja, a, n);
  }
};
_UInt64Value.runtime = proto3, _UInt64Value.typeName = "google.protobuf.UInt64Value", _UInt64Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 4
}]), _UInt64Value.fieldWrapper = {
  wrapField(e) {
    return new _UInt64Value({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _Int32Value = class Xa extends Message {
  constructor(a) {
    super(), this.value = 0, proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.INT32, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.INT32, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.Int32Value from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new Xa().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Xa().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Xa().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(Xa, a, n);
  }
};
_Int32Value.runtime = proto3, _Int32Value.typeName = "google.protobuf.Int32Value", _Int32Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 5
}]), _Int32Value.fieldWrapper = {
  wrapField(e) {
    return new _Int32Value({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _UInt32Value = class Ja extends Message {
  constructor(a) {
    super(), this.value = 0, proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.UINT32, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.UINT32, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.UInt32Value from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new Ja().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Ja().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Ja().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(Ja, a, n);
  }
};
_UInt32Value.runtime = proto3, _UInt32Value.typeName = "google.protobuf.UInt32Value", _UInt32Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 13
}]), _UInt32Value.fieldWrapper = {
  wrapField(e) {
    return new _UInt32Value({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _BoolValue = class Qa extends Message {
  constructor(a) {
    super(), this.value = !1, proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.BOOL, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.BOOL, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.BoolValue from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new Qa().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Qa().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Qa().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(Qa, a, n);
  }
};
_BoolValue.runtime = proto3, _BoolValue.typeName = "google.protobuf.BoolValue", _BoolValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 8
}]), _BoolValue.fieldWrapper = {
  wrapField(e) {
    return new _BoolValue({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _StringValue = class Za extends Message {
  constructor(a) {
    super(), this.value = "", proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.STRING, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.STRING, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.StringValue from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new Za().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new Za().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new Za().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(Za, a, n);
  }
};
_StringValue.runtime = proto3, _StringValue.typeName = "google.protobuf.StringValue", _StringValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 9
}]), _StringValue.fieldWrapper = {
  wrapField(e) {
    return new _StringValue({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var _BytesValue = class en extends Message {
  constructor(a) {
    super(), this.value = new Uint8Array(0), proto3.util.initPartial(a, this);
  }
  toJson(a) {
    return proto3.json.writeScalar(ScalarType.BYTES, this.value, !0);
  }
  fromJson(a, n) {
    try {
      this.value = proto3.json.readScalar(ScalarType.BYTES, a);
    } catch (t) {
      let s = 'cannot decode message google.protobuf.BytesValue from JSON"';
      throw t instanceof Error && t.message.length > 0 && (s += `: ${t.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(a, n) {
    return new en().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new en().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new en().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(en, a, n);
  }
};
_BytesValue.runtime = proto3, _BytesValue.typeName = "google.protobuf.BytesValue", _BytesValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 12
}]), _BytesValue.fieldWrapper = {
  wrapField(e) {
    return new _BytesValue({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var wkEnums = [getEnumType(NullValue)],
  _Version = class an extends Message {
    constructor(a) {
      super(), proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new an().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new an().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new an().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(an, a, n);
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
  _CodeGeneratorRequest = class nn extends Message {
    constructor(a) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], proto2.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new nn().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new nn().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new nn().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto2.util.equals(nn, a, n);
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
var _CodeGeneratorResponse = class tn extends Message {
  constructor(a) {
    super(), this.file = [], proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new tn().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new tn().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new tn().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(tn, a, n);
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
var CodeGeneratorResponse_Feature = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(CodeGeneratorResponse_Feature || {});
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
var _CodeGeneratorResponse_File = class sn extends Message {
  constructor(a) {
    super(), proto2.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new sn().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new sn().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new sn().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto2.util.equals(sn, a, n);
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
  _SourceContext = class rn extends Message {
    constructor(a) {
      super(), this.fileName = "", proto3.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new rn().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new rn().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new rn().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(rn, a, n);
    }
  };
_SourceContext.runtime = proto3, _SourceContext.typeName = "google.protobuf.SourceContext", _SourceContext.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "file_name",
  kind: "scalar",
  T: 9
}]);
var SourceContext = _SourceContext,
  Syntax = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(Syntax || {});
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
var _Type = class on extends Message {
  constructor(a) {
    super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", proto3.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new on().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new on().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new on().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(on, a, n);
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
var _Field = class ln extends Message {
  constructor(a) {
    super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", proto3.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new ln().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new ln().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new ln().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(ln, a, n);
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
  Field_Kind = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(Field_Kind || {});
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
var Field_Cardinality = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(Field_Cardinality || {});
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
var _Enum = class mn extends Message {
  constructor(a) {
    super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", proto3.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new mn().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new mn().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new mn().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(mn, a, n);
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
var _EnumValue = class dn extends Message {
  constructor(a) {
    super(), this.name = "", this.number = 0, this.options = [], proto3.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new dn().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new dn().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new dn().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(dn, a, n);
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
  _Option = class cn extends Message {
    constructor(a) {
      super(), this.name = "", proto3.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new cn().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new cn().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new cn().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(cn, a, n);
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
  _Api = class un extends Message {
    constructor(a) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = Syntax.PROTO2, proto3.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new un().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new un().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new un().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(un, a, n);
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
var _Method = class pn extends Message {
  constructor(a) {
    super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = Syntax.PROTO2, proto3.util.initPartial(a, this);
  }
  static fromBinary(a, n) {
    return new pn().fromBinary(a, n);
  }
  static fromJson(a, n) {
    return new pn().fromJson(a, n);
  }
  static fromJsonString(a, n) {
    return new pn().fromJsonString(a, n);
  }
  static equals(a, n) {
    return proto3.util.equals(pn, a, n);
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
  _Mixin = class _n extends Message {
    constructor(a) {
      super(), this.name = "", this.root = "", proto3.util.initPartial(a, this);
    }
    static fromBinary(a, n) {
      return new _n().fromBinary(a, n);
    }
    static fromJson(a, n) {
      return new _n().fromJson(a, n);
    }
    static fromJsonString(a, n) {
      return new _n().fromJsonString(a, n);
    }
    static equals(a, n) {
      return proto3.util.equals(_n, a, n);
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