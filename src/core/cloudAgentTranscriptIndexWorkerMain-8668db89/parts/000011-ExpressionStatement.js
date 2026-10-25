_BytesValue.runtime = proto3, _BytesValue.typeName = "google.protobuf.BytesValue", _BytesValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 12
}]), _BytesValue.fieldWrapper = {
  wrapField(n) {
    return new _BytesValue({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var wkEnums = [getEnumType(NullValue)],
  _Version = class Be extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new Be().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Be().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Be().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(Be, e, t);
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
  _CodeGeneratorRequest = class Fe extends Message {
    constructor(e) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new Fe().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Fe().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Fe().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(Fe, e, t);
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
var _CodeGeneratorResponse = class Ge extends Message {
  constructor(e) {
    super(), this.file = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new Ge().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ge().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ge().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(Ge, e, t);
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
var CodeGeneratorResponse_Feature = (n => (n[n.NONE = 0] = "NONE", n[n.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", n[n.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", n))(CodeGeneratorResponse_Feature || {});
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
var _CodeGeneratorResponse_File = class qe extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new qe().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new qe().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new qe().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(qe, e, t);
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
  _SourceContext = class Je extends Message {
    constructor(e) {
      super(), this.fileName = "", proto3.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new Je().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Je().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Je().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(Je, e, t);
    }
  };
_SourceContext.runtime = proto3, _SourceContext.typeName = "google.protobuf.SourceContext", _SourceContext.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "file_name",
  kind: "scalar",
  T: 9
}]);
var SourceContext = _SourceContext,
  Syntax = (n => (n[n.PROTO2 = 0] = "PROTO2", n[n.PROTO3 = 1] = "PROTO3", n[n.EDITIONS = 2] = "EDITIONS", n))(Syntax || {});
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
var _Type = class $e extends Message {
  constructor(e) {
    super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", proto3.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new $e().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new $e().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new $e().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals($e, e, t);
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
var _Field = class Ve extends Message {
  constructor(e) {
    super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", proto3.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new Ve().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ve().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ve().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Ve, e, t);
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
  Field_Kind = (n => (n[n.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", n[n.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", n[n.TYPE_FLOAT = 2] = "TYPE_FLOAT", n[n.TYPE_INT64 = 3] = "TYPE_INT64", n[n.TYPE_UINT64 = 4] = "TYPE_UINT64", n[n.TYPE_INT32 = 5] = "TYPE_INT32", n[n.TYPE_FIXED64 = 6] = "TYPE_FIXED64", n[n.TYPE_FIXED32 = 7] = "TYPE_FIXED32", n[n.TYPE_BOOL = 8] = "TYPE_BOOL", n[n.TYPE_STRING = 9] = "TYPE_STRING", n[n.TYPE_GROUP = 10] = "TYPE_GROUP", n[n.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", n[n.TYPE_BYTES = 12] = "TYPE_BYTES", n[n.TYPE_UINT32 = 13] = "TYPE_UINT32", n[n.TYPE_ENUM = 14] = "TYPE_ENUM", n[n.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", n[n.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", n[n.TYPE_SINT32 = 17] = "TYPE_SINT32", n[n.TYPE_SINT64 = 18] = "TYPE_SINT64", n))(Field_Kind || {});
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
var Field_Cardinality = (n => (n[n.UNKNOWN = 0] = "UNKNOWN", n[n.OPTIONAL = 1] = "OPTIONAL", n[n.REQUIRED = 2] = "REQUIRED", n[n.REPEATED = 3] = "REPEATED", n))(Field_Cardinality || {});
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
var _Enum = class We extends Message {
  constructor(e) {
    super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", proto3.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new We().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new We().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new We().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(We, e, t);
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
var _EnumValue = class Ye extends Message {
  constructor(e) {
    super(), this.name = "", this.number = 0, this.options = [], proto3.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new Ye().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ye().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ye().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Ye, e, t);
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
  _Option = class je extends Message {
    constructor(e) {
      super(), this.name = "", proto3.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new je().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new je().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new je().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(je, e, t);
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
  _Api = class ze extends Message {
    constructor(e) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = Syntax.PROTO2, proto3.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ze().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ze().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ze().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(ze, e, t);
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
var _Method = class Ke extends Message {
  constructor(e) {
    super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = Syntax.PROTO2, proto3.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new Ke().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ke().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ke().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Ke, e, t);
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
  _Mixin = class He extends Message {
    constructor(e) {
      super(), this.name = "", this.root = "", proto3.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new He().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new He().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new He().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(He, e, t);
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