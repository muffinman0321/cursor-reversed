proto2.util.setEnumType(Edition, "google.protobuf.Edition", [{
  no: 0,
  name: "EDITION_UNKNOWN"
}, {
  no: 900,
  name: "EDITION_LEGACY"
}, {
  no: 998,
  name: "EDITION_PROTO2"
}, {
  no: 999,
  name: "EDITION_PROTO3"
}, {
  no: 1e3,
  name: "EDITION_2023"
}, {
  no: 1001,
  name: "EDITION_2024"
}, {
  no: 1,
  name: "EDITION_1_TEST_ONLY"
}, {
  no: 2,
  name: "EDITION_2_TEST_ONLY"
}, {
  no: 99997,
  name: "EDITION_99997_TEST_ONLY"
}, {
  no: 99998,
  name: "EDITION_99998_TEST_ONLY"
}, {
  no: 99999,
  name: "EDITION_99999_TEST_ONLY"
}, {
  no: 2147483647,
  name: "EDITION_MAX"
}]);
var _FileDescriptorSet = class V extends Message {
  constructor(e) {
    super(), this.file = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new V().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new V().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new V().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(V, e, t);
  }
};
_FileDescriptorSet.runtime = proto2, _FileDescriptorSet.typeName = "google.protobuf.FileDescriptorSet", _FileDescriptorSet.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "file",
  kind: "message",
  T: FileDescriptorProto,
  repeated: !0
}]);
var _FileDescriptorProto = class W extends Message {
  constructor(e) {
    super(), this.dependency = [], this.publicDependency = [], this.weakDependency = [], this.messageType = [], this.enumType = [], this.service = [], this.extension = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new W().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new W().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new W().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(W, e, t);
  }
};
_FileDescriptorProto.runtime = proto2, _FileDescriptorProto.typeName = "google.protobuf.FileDescriptorProto", _FileDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "package",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 3,
  name: "dependency",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 10,
  name: "public_dependency",
  kind: "scalar",
  T: 5,
  repeated: !0
}, {
  no: 11,
  name: "weak_dependency",
  kind: "scalar",
  T: 5,
  repeated: !0
}, {
  no: 4,
  name: "message_type",
  kind: "message",
  T: DescriptorProto,
  repeated: !0
}, {
  no: 5,
  name: "enum_type",
  kind: "message",
  T: EnumDescriptorProto,
  repeated: !0
}, {
  no: 6,
  name: "service",
  kind: "message",
  T: ServiceDescriptorProto,
  repeated: !0
}, {
  no: 7,
  name: "extension",
  kind: "message",
  T: FieldDescriptorProto,
  repeated: !0
}, {
  no: 8,
  name: "options",
  kind: "message",
  T: FileOptions,
  opt: !0
}, {
  no: 9,
  name: "source_code_info",
  kind: "message",
  T: SourceCodeInfo,
  opt: !0
}, {
  no: 12,
  name: "syntax",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 14,
  name: "edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}]);
var FileDescriptorProto = _FileDescriptorProto,
  _DescriptorProto = class Y extends Message {
    constructor(e) {
      super(), this.field = [], this.extension = [], this.nestedType = [], this.enumType = [], this.extensionRange = [], this.oneofDecl = [], this.reservedRange = [], this.reservedName = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new Y().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Y().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Y().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(Y, e, t);
    }
  };
_DescriptorProto.runtime = proto2, _DescriptorProto.typeName = "google.protobuf.DescriptorProto", _DescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "field",
  kind: "message",
  T: FieldDescriptorProto,
  repeated: !0
}, {
  no: 6,
  name: "extension",
  kind: "message",
  T: FieldDescriptorProto,
  repeated: !0
}, {
  no: 3,
  name: "nested_type",
  kind: "message",
  T: _DescriptorProto,
  repeated: !0
}, {
  no: 4,
  name: "enum_type",
  kind: "message",
  T: EnumDescriptorProto,
  repeated: !0
}, {
  no: 5,
  name: "extension_range",
  kind: "message",
  T: DescriptorProto_ExtensionRange,
  repeated: !0
}, {
  no: 8,
  name: "oneof_decl",
  kind: "message",
  T: OneofDescriptorProto,
  repeated: !0
}, {
  no: 7,
  name: "options",
  kind: "message",
  T: MessageOptions,
  opt: !0
}, {
  no: 9,
  name: "reserved_range",
  kind: "message",
  T: DescriptorProto_ReservedRange,
  repeated: !0
}, {
  no: 10,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var DescriptorProto = _DescriptorProto,
  _DescriptorProto_ExtensionRange = class j extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new j().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new j().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new j().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(j, e, t);
    }
  };
_DescriptorProto_ExtensionRange.runtime = proto2, _DescriptorProto_ExtensionRange.typeName = "google.protobuf.DescriptorProto.ExtensionRange", _DescriptorProto_ExtensionRange.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "start",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 2,
  name: "end",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: ExtensionRangeOptions,
  opt: !0
}]);
var DescriptorProto_ExtensionRange = _DescriptorProto_ExtensionRange,
  _DescriptorProto_ReservedRange = class z extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new z().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new z().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new z().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(z, e, t);
    }
  };
_DescriptorProto_ReservedRange.runtime = proto2, _DescriptorProto_ReservedRange.typeName = "google.protobuf.DescriptorProto.ReservedRange", _DescriptorProto_ReservedRange.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "start",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 2,
  name: "end",
  kind: "scalar",
  T: 5,
  opt: !0
}]);
var DescriptorProto_ReservedRange = _DescriptorProto_ReservedRange,
  _ExtensionRangeOptions = class K extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], this.declaration = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new K().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new K().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new K().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(K, e, t);
    }
  };
_ExtensionRangeOptions.runtime = proto2, _ExtensionRangeOptions.typeName = "google.protobuf.ExtensionRangeOptions", _ExtensionRangeOptions.fields = proto2.util.newFieldList(() => [{
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}, {
  no: 2,
  name: "declaration",
  kind: "message",
  T: ExtensionRangeOptions_Declaration,
  repeated: !0
}, {
  no: 50,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 3,
  name: "verification",
  kind: "enum",
  T: proto2.getEnumType(ExtensionRangeOptions_VerificationState),
  opt: !0,
  default: 1
}]);
var ExtensionRangeOptions = _ExtensionRangeOptions,
  ExtensionRangeOptions_VerificationState = (n => (n[n.DECLARATION = 0] = "DECLARATION", n[n.UNVERIFIED = 1] = "UNVERIFIED", n))(ExtensionRangeOptions_VerificationState || {});
proto2.util.setEnumType(ExtensionRangeOptions_VerificationState, "google.protobuf.ExtensionRangeOptions.VerificationState", [{
  no: 0,
  name: "DECLARATION"
}, {
  no: 1,
  name: "UNVERIFIED"
}]);
var _ExtensionRangeOptions_Declaration = class H extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new H().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new H().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new H().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(H, e, t);
  }
};
_ExtensionRangeOptions_Declaration.runtime = proto2, _ExtensionRangeOptions_Declaration.typeName = "google.protobuf.ExtensionRangeOptions.Declaration", _ExtensionRangeOptions_Declaration.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "number",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 2,
  name: "full_name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 3,
  name: "type",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 5,
  name: "reserved",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 6,
  name: "repeated",
  kind: "scalar",
  T: 8,
  opt: !0
}]);
var ExtensionRangeOptions_Declaration = _ExtensionRangeOptions_Declaration,
  _FieldDescriptorProto = class X extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new X().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new X().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new X().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(X, e, t);
    }
  };
_FieldDescriptorProto.runtime = proto2, _FieldDescriptorProto.typeName = "google.protobuf.FieldDescriptorProto", _FieldDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 3,
  name: "number",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 4,
  name: "label",
  kind: "enum",
  T: proto2.getEnumType(FieldDescriptorProto_Label),
  opt: !0
}, {
  no: 5,
  name: "type",
  kind: "enum",
  T: proto2.getEnumType(FieldDescriptorProto_Type),
  opt: !0
}, {
  no: 6,
  name: "type_name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "extendee",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 7,
  name: "default_value",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 9,
  name: "oneof_index",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 10,
  name: "json_name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 8,
  name: "options",
  kind: "message",
  T: FieldOptions,
  opt: !0
}, {
  no: 17,
  name: "proto3_optional",
  kind: "scalar",
  T: 8,
  opt: !0
}]);
var FieldDescriptorProto = _FieldDescriptorProto,
  FieldDescriptorProto_Type = (n => (n[n.DOUBLE = 1] = "DOUBLE", n[n.FLOAT = 2] = "FLOAT", n[n.INT64 = 3] = "INT64", n[n.UINT64 = 4] = "UINT64", n[n.INT32 = 5] = "INT32", n[n.FIXED64 = 6] = "FIXED64", n[n.FIXED32 = 7] = "FIXED32", n[n.BOOL = 8] = "BOOL", n[n.STRING = 9] = "STRING", n[n.GROUP = 10] = "GROUP", n[n.MESSAGE = 11] = "MESSAGE", n[n.BYTES = 12] = "BYTES", n[n.UINT32 = 13] = "UINT32", n[n.ENUM = 14] = "ENUM", n[n.SFIXED32 = 15] = "SFIXED32", n[n.SFIXED64 = 16] = "SFIXED64", n[n.SINT32 = 17] = "SINT32", n[n.SINT64 = 18] = "SINT64", n))(FieldDescriptorProto_Type || {});
proto2.util.setEnumType(FieldDescriptorProto_Type, "google.protobuf.FieldDescriptorProto.Type", [{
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
var FieldDescriptorProto_Label = (n => (n[n.OPTIONAL = 1] = "OPTIONAL", n[n.REPEATED = 3] = "REPEATED", n[n.REQUIRED = 2] = "REQUIRED", n))(FieldDescriptorProto_Label || {});
proto2.util.setEnumType(FieldDescriptorProto_Label, "google.protobuf.FieldDescriptorProto.Label", [{
  no: 1,
  name: "LABEL_OPTIONAL"
}, {
  no: 3,
  name: "LABEL_REPEATED"
}, {
  no: 2,
  name: "LABEL_REQUIRED"
}]);
var _OneofDescriptorProto = class Q extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new Q().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Q().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Q().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(Q, e, t);
  }
};
_OneofDescriptorProto.runtime = proto2, _OneofDescriptorProto.typeName = "google.protobuf.OneofDescriptorProto", _OneofDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "options",
  kind: "message",
  T: OneofOptions,
  opt: !0
}]);
var OneofDescriptorProto = _OneofDescriptorProto,
  _EnumDescriptorProto = class Z extends Message {
    constructor(e) {
      super(), this.value = [], this.reservedRange = [], this.reservedName = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new Z().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Z().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Z().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(Z, e, t);
    }
  };
_EnumDescriptorProto.runtime = proto2, _EnumDescriptorProto.typeName = "google.protobuf.EnumDescriptorProto", _EnumDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "message",
  T: EnumValueDescriptorProto,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: EnumOptions,
  opt: !0
}, {
  no: 4,
  name: "reserved_range",
  kind: "message",
  T: EnumDescriptorProto_EnumReservedRange,
  repeated: !0
}, {
  no: 5,
  name: "reserved_name",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var EnumDescriptorProto = _EnumDescriptorProto,
  _EnumDescriptorProto_EnumReservedRange = class ee extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ee().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ee().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ee().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(ee, e, t);
    }
  };
_EnumDescriptorProto_EnumReservedRange.runtime = proto2, _EnumDescriptorProto_EnumReservedRange.typeName = "google.protobuf.EnumDescriptorProto.EnumReservedRange", _EnumDescriptorProto_EnumReservedRange.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "start",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 2,
  name: "end",
  kind: "scalar",
  T: 5,
  opt: !0
}]);
var EnumDescriptorProto_EnumReservedRange = _EnumDescriptorProto_EnumReservedRange,
  _EnumValueDescriptorProto = class ne extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ne().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ne().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ne().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(ne, e, t);
    }
  };
_EnumValueDescriptorProto.runtime = proto2, _EnumValueDescriptorProto.typeName = "google.protobuf.EnumValueDescriptorProto", _EnumValueDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "number",
  kind: "scalar",
  T: 5,
  opt: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: EnumValueOptions,
  opt: !0
}]);
var EnumValueDescriptorProto = _EnumValueDescriptorProto,
  _ServiceDescriptorProto = class te extends Message {
    constructor(e) {
      super(), this.method = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new te().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new te().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new te().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(te, e, t);
    }
  };
_ServiceDescriptorProto.runtime = proto2, _ServiceDescriptorProto.typeName = "google.protobuf.ServiceDescriptorProto", _ServiceDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "method",
  kind: "message",
  T: MethodDescriptorProto,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: ServiceOptions,
  opt: !0
}]);
var ServiceDescriptorProto = _ServiceDescriptorProto,
  _MethodDescriptorProto = class ae extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ae().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ae().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ae().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(ae, e, t);
    }
  };
_MethodDescriptorProto.runtime = proto2, _MethodDescriptorProto.typeName = "google.protobuf.MethodDescriptorProto", _MethodDescriptorProto.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 2,
  name: "input_type",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 3,
  name: "output_type",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 4,
  name: "options",
  kind: "message",
  T: MethodOptions,
  opt: !0
}, {
  no: 5,
  name: "client_streaming",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 6,
  name: "server_streaming",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}]);
var MethodDescriptorProto = _MethodDescriptorProto,
  _FileOptions = class se extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new se().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new se().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new se().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(se, e, t);
    }
  };
_FileOptions.runtime = proto2, _FileOptions.typeName = "google.protobuf.FileOptions", _FileOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "java_package",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 8,
  name: "java_outer_classname",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 10,
  name: "java_multiple_files",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 20,
  name: "java_generate_equals_and_hash",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 27,
  name: "java_string_check_utf8",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 9,
  name: "optimize_for",
  kind: "enum",
  T: proto2.getEnumType(FileOptions_OptimizeMode),
  opt: !0,
  default: 1
}, {
  no: 11,
  name: "go_package",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 16,
  name: "cc_generic_services",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 17,
  name: "java_generic_services",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 18,
  name: "py_generic_services",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 23,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 31,
  name: "cc_enable_arenas",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !0
}, {
  no: 36,
  name: "objc_class_prefix",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 37,
  name: "csharp_namespace",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 39,
  name: "swift_prefix",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 40,
  name: "php_class_prefix",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 41,
  name: "php_namespace",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 44,
  name: "php_metadata_namespace",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 45,
  name: "ruby_package",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 50,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var FileOptions = _FileOptions,
  FileOptions_OptimizeMode = (n => (n[n.SPEED = 1] = "SPEED", n[n.CODE_SIZE = 2] = "CODE_SIZE", n[n.LITE_RUNTIME = 3] = "LITE_RUNTIME", n))(FileOptions_OptimizeMode || {});
proto2.util.setEnumType(FileOptions_OptimizeMode, "google.protobuf.FileOptions.OptimizeMode", [{
  no: 1,
  name: "SPEED"
}, {
  no: 2,
  name: "CODE_SIZE"
}, {
  no: 3,
  name: "LITE_RUNTIME"
}]);
var _MessageOptions = class re extends Message {
  constructor(e) {
    super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new re().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new re().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new re().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(re, e, t);
  }
};
_MessageOptions.runtime = proto2, _MessageOptions.typeName = "google.protobuf.MessageOptions", _MessageOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "message_set_wire_format",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 2,
  name: "no_standard_descriptor_accessor",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 3,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 7,
  name: "map_entry",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 11,
  name: "deprecated_legacy_json_field_conflicts",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 12,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var MessageOptions = _MessageOptions,
  _FieldOptions = class oe extends Message {
    constructor(e) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new oe().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new oe().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new oe().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(oe, e, t);
    }
  };
_FieldOptions.runtime = proto2, _FieldOptions.typeName = "google.protobuf.FieldOptions", _FieldOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "ctype",
  kind: "enum",
  T: proto2.getEnumType(FieldOptions_CType),
  opt: !0,
  default: 0
}, {
  no: 2,
  name: "packed",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 6,
  name: "jstype",
  kind: "enum",
  T: proto2.getEnumType(FieldOptions_JSType),
  opt: !0,
  default: 0
}, {
  no: 5,
  name: "lazy",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 15,
  name: "unverified_lazy",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 3,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 10,
  name: "weak",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 16,
  name: "debug_redact",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 17,
  name: "retention",
  kind: "enum",
  T: proto2.getEnumType(FieldOptions_OptionRetention),
  opt: !0
}, {
  no: 19,
  name: "targets",
  kind: "enum",
  T: proto2.getEnumType(FieldOptions_OptionTargetType),
  repeated: !0
}, {
  no: 20,
  name: "edition_defaults",
  kind: "message",
  T: FieldOptions_EditionDefault,
  repeated: !0
}, {
  no: 21,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 22,
  name: "feature_support",
  kind: "message",
  T: FieldOptions_FeatureSupport,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var FieldOptions = _FieldOptions,
  FieldOptions_CType = (n => (n[n.STRING = 0] = "STRING", n[n.CORD = 1] = "CORD", n[n.STRING_PIECE = 2] = "STRING_PIECE", n))(FieldOptions_CType || {});
proto2.util.setEnumType(FieldOptions_CType, "google.protobuf.FieldOptions.CType", [{
  no: 0,
  name: "STRING"
}, {
  no: 1,
  name: "CORD"
}, {
  no: 2,
  name: "STRING_PIECE"
}]);
var FieldOptions_JSType = (n => (n[n.JS_NORMAL = 0] = "JS_NORMAL", n[n.JS_STRING = 1] = "JS_STRING", n[n.JS_NUMBER = 2] = "JS_NUMBER", n))(FieldOptions_JSType || {});
proto2.util.setEnumType(FieldOptions_JSType, "google.protobuf.FieldOptions.JSType", [{
  no: 0,
  name: "JS_NORMAL"
}, {
  no: 1,
  name: "JS_STRING"
}, {
  no: 2,
  name: "JS_NUMBER"
}]);
var FieldOptions_OptionRetention = (n => (n[n.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", n[n.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", n[n.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", n))(FieldOptions_OptionRetention || {});
proto2.util.setEnumType(FieldOptions_OptionRetention, "google.protobuf.FieldOptions.OptionRetention", [{
  no: 0,
  name: "RETENTION_UNKNOWN"
}, {
  no: 1,
  name: "RETENTION_RUNTIME"
}, {
  no: 2,
  name: "RETENTION_SOURCE"
}]);
var FieldOptions_OptionTargetType = (n => (n[n.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", n[n.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", n[n.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", n[n.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", n[n.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", n[n.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", n[n.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", n[n.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", n[n.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", n[n.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", n))(FieldOptions_OptionTargetType || {});
proto2.util.setEnumType(FieldOptions_OptionTargetType, "google.protobuf.FieldOptions.OptionTargetType", [{
  no: 0,
  name: "TARGET_TYPE_UNKNOWN"
}, {
  no: 1,
  name: "TARGET_TYPE_FILE"
}, {
  no: 2,
  name: "TARGET_TYPE_EXTENSION_RANGE"
}, {
  no: 3,
  name: "TARGET_TYPE_MESSAGE"
}, {
  no: 4,
  name: "TARGET_TYPE_FIELD"
}, {
  no: 5,
  name: "TARGET_TYPE_ONEOF"
}, {
  no: 6,
  name: "TARGET_TYPE_ENUM"
}, {
  no: 7,
  name: "TARGET_TYPE_ENUM_ENTRY"
}, {
  no: 8,
  name: "TARGET_TYPE_SERVICE"
}, {
  no: 9,
  name: "TARGET_TYPE_METHOD"
}]);
var _FieldOptions_EditionDefault = class ie extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new ie().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new ie().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new ie().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(ie, e, t);
  }
};
_FieldOptions_EditionDefault.runtime = proto2, _FieldOptions_EditionDefault.typeName = "google.protobuf.FieldOptions.EditionDefault", _FieldOptions_EditionDefault.fields = proto2.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 2,
  name: "value",
  kind: "scalar",
  T: 9,
  opt: !0
}]);
var FieldOptions_EditionDefault = _FieldOptions_EditionDefault,
  _FieldOptions_FeatureSupport = class le extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new le().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new le().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new le().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(le, e, t);
    }
  };
_FieldOptions_FeatureSupport.runtime = proto2, _FieldOptions_FeatureSupport.typeName = "google.protobuf.FieldOptions.FeatureSupport", _FieldOptions_FeatureSupport.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "edition_introduced",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 2,
  name: "edition_deprecated",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 3,
  name: "deprecation_warning",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 4,
  name: "edition_removed",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}]);
var FieldOptions_FeatureSupport = _FieldOptions_FeatureSupport,
  _OneofOptions = class ce extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ce().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ce().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ce().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(ce, e, t);
    }
  };
_OneofOptions.runtime = proto2, _OneofOptions.typeName = "google.protobuf.OneofOptions", _OneofOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var OneofOptions = _OneofOptions,
  _EnumOptions = class ue extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ue().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ue().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ue().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(ue, e, t);
    }
  };
_EnumOptions.runtime = proto2, _EnumOptions.typeName = "google.protobuf.EnumOptions", _EnumOptions.fields = proto2.util.newFieldList(() => [{
  no: 2,
  name: "allow_alias",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 3,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 6,
  name: "deprecated_legacy_json_field_conflicts",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 7,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var EnumOptions = _EnumOptions,
  _EnumValueOptions = class me extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new me().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new me().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new me().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(me, e, t);
    }
  };
_EnumValueOptions.runtime = proto2, _EnumValueOptions.typeName = "google.protobuf.EnumValueOptions", _EnumValueOptions.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 2,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 3,
  name: "debug_redact",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 4,
  name: "feature_support",
  kind: "message",
  T: FieldOptions_FeatureSupport,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var EnumValueOptions = _EnumValueOptions,
  _ServiceOptions = class de extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new de().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new de().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new de().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(de, e, t);
    }
  };
_ServiceOptions.runtime = proto2, _ServiceOptions.typeName = "google.protobuf.ServiceOptions", _ServiceOptions.fields = proto2.util.newFieldList(() => [{
  no: 34,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 33,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var ServiceOptions = _ServiceOptions,
  _MethodOptions = class pe extends Message {
    constructor(e) {
      super(), this.uninterpretedOption = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new pe().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new pe().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new pe().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(pe, e, t);
    }
  };
_MethodOptions.runtime = proto2, _MethodOptions.typeName = "google.protobuf.MethodOptions", _MethodOptions.fields = proto2.util.newFieldList(() => [{
  no: 33,
  name: "deprecated",
  kind: "scalar",
  T: 8,
  opt: !0,
  default: !1
}, {
  no: 34,
  name: "idempotency_level",
  kind: "enum",
  T: proto2.getEnumType(MethodOptions_IdempotencyLevel),
  opt: !0,
  default: 0
}, {
  no: 35,
  name: "features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: UninterpretedOption,
  repeated: !0
}]);
var MethodOptions = _MethodOptions,
  MethodOptions_IdempotencyLevel = (n => (n[n.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", n[n.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", n[n.IDEMPOTENT = 2] = "IDEMPOTENT", n))(MethodOptions_IdempotencyLevel || {});
proto2.util.setEnumType(MethodOptions_IdempotencyLevel, "google.protobuf.MethodOptions.IdempotencyLevel", [{
  no: 0,
  name: "IDEMPOTENCY_UNKNOWN"
}, {
  no: 1,
  name: "NO_SIDE_EFFECTS"
}, {
  no: 2,
  name: "IDEMPOTENT"
}]);
var _UninterpretedOption = class ge extends Message {
  constructor(e) {
    super(), this.name = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new ge().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new ge().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new ge().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(ge, e, t);
  }
};
_UninterpretedOption.runtime = proto2, _UninterpretedOption.typeName = "google.protobuf.UninterpretedOption", _UninterpretedOption.fields = proto2.util.newFieldList(() => [{
  no: 2,
  name: "name",
  kind: "message",
  T: UninterpretedOption_NamePart,
  repeated: !0
}, {
  no: 3,
  name: "identifier_value",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 4,
  name: "positive_int_value",
  kind: "scalar",
  T: 4,
  opt: !0
}, {
  no: 5,
  name: "negative_int_value",
  kind: "scalar",
  T: 3,
  opt: !0
}, {
  no: 6,
  name: "double_value",
  kind: "scalar",
  T: 1,
  opt: !0
}, {
  no: 7,
  name: "string_value",
  kind: "scalar",
  T: 12,
  opt: !0
}, {
  no: 8,
  name: "aggregate_value",
  kind: "scalar",
  T: 9,
  opt: !0
}]);
var UninterpretedOption = _UninterpretedOption,
  _UninterpretedOption_NamePart = class Te extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new Te().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Te().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Te().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(Te, e, t);
    }
  };
_UninterpretedOption_NamePart.runtime = proto2, _UninterpretedOption_NamePart.typeName = "google.protobuf.UninterpretedOption.NamePart", _UninterpretedOption_NamePart.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "name_part",
  kind: "scalar",
  T: 9,
  req: !0
}, {
  no: 2,
  name: "is_extension",
  kind: "scalar",
  T: 8,
  req: !0
}]);