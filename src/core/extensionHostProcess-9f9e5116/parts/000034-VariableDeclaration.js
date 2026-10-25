var rT = class fv extends be {
  constructor(n) {
    super(), this.value = new Uint8Array(0), t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.BYTES, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.BYTES, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.BytesValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new fv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new fv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new fv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(fv, n, a);
  }
};
rT.runtime = t, rT.typeName = "google.protobuf.BytesValue", rT.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 12
}]), rT.fieldWrapper = {
  wrapField(e) {
    return new rT({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Mkt = [_7(mS)];
T(), T();
var pS = class Ev extends be {
  constructor(n) {
    super(), F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Ev().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Ev().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Ev().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Ev, n, a);
  }
};
pS.runtime = F, pS.typeName = "google.protobuf.compiler.Version", pS.fields = F.util.newFieldList(() => [{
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
var rPe = pS,
  ob = class Rv extends be {
    constructor(n) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Rv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Rv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Rv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Rv, n, a);
    }
  };
ob.runtime = F, ob.typeName = "google.protobuf.compiler.CodeGeneratorRequest", ob.fields = F.util.newFieldList(() => [{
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
  T: qP,
  repeated: !0
}, {
  no: 17,
  name: "source_file_descriptors",
  kind: "message",
  T: qP,
  repeated: !0
}, {
  no: 3,
  name: "compiler_version",
  kind: "message",
  T: rPe,
  opt: !0
}]);
var ib = class Sv extends be {
  constructor(n) {
    super(), this.file = [], F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Sv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Sv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Sv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Sv, n, a);
  }
};
ib.runtime = F, ib.typeName = "google.protobuf.compiler.CodeGeneratorResponse", ib.fields = F.util.newFieldList(() => [{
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
  T: sPe,
  repeated: !0
}]);
var J7 = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(J7 || {});
F.util.setEnumType(J7, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
  no: 0,
  name: "FEATURE_NONE"
}, {
  no: 1,
  name: "FEATURE_PROTO3_OPTIONAL"
}, {
  no: 2,
  name: "FEATURE_SUPPORTS_EDITIONS"
}]);
var _S = class yv extends be {
  constructor(n) {
    super(), F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new yv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new yv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new yv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(yv, n, a);
  }
};
_S.runtime = F, _S.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", _S.fields = F.util.newFieldList(() => [{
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
  T: aPe,
  opt: !0
}]);
var sPe = _S;
T(), T(), T();
var TS = class Cv extends be {
  constructor(n) {
    super(), this.fileName = "", t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Cv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Cv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Cv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(Cv, n, a);
  }
};
TS.runtime = t, TS.typeName = "google.protobuf.SourceContext", TS.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "file_name",
  kind: "scalar",
  T: 9
}]);
var lb = TS,
  Vi = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(Vi || {});
t.util.setEnumType(Vi, "google.protobuf.Syntax", [{
  no: 0,
  name: "SYNTAX_PROTO2"
}, {
  no: 1,
  name: "SYNTAX_PROTO3"
}, {
  no: 2,
  name: "SYNTAX_EDITIONS"
}]);
var mb = class Iv extends be {
  constructor(n) {
    super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Iv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Iv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Iv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(Iv, n, a);
  }
};
mb.runtime = t, mb.typeName = "google.protobuf.Type", mb.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "fields",
  kind: "message",
  T: oPe,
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
  T: $d,
  repeated: !0
}, {
  no: 5,
  name: "source_context",
  kind: "message",
  T: lb
}, {
  no: 6,
  name: "syntax",
  kind: "enum",
  T: t.getEnumType(Vi)
}, {
  no: 7,
  name: "edition",
  kind: "scalar",
  T: 9
}]);
var gS = class Av extends be {
  constructor(n) {
    super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Av().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Av().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Av().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(Av, n, a);
  }
};
gS.runtime = t, gS.typeName = "google.protobuf.Field", gS.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "kind",
  kind: "enum",
  T: t.getEnumType(cb)
}, {
  no: 2,
  name: "cardinality",
  kind: "enum",
  T: t.getEnumType(db)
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
  T: $d,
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
var oPe = gS,
  cb = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(cb || {});
t.util.setEnumType(cb, "google.protobuf.Field.Kind", [{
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
var db = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(db || {});
t.util.setEnumType(db, "google.protobuf.Field.Cardinality", [{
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
var ub = class Nv extends be {
  constructor(n) {
    super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Nv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Nv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Nv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(Nv, n, a);
  }
};
ub.runtime = t, ub.typeName = "google.protobuf.Enum", ub.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "enumvalue",
  kind: "message",
  T: iPe,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: $d,
  repeated: !0
}, {
  no: 4,
  name: "source_context",
  kind: "message",
  T: lb
}, {
  no: 5,
  name: "syntax",
  kind: "enum",
  T: t.getEnumType(Vi)
}, {
  no: 6,
  name: "edition",
  kind: "scalar",
  T: 9
}]);
var kS = class Mv extends be {
  constructor(n) {
    super(), this.name = "", this.number = 0, this.options = [], t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Mv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Mv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Mv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(Mv, n, a);
  }
};
kS.runtime = t, kS.typeName = "google.protobuf.EnumValue", kS.fields = t.util.newFieldList(() => [{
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
  T: $d,
  repeated: !0
}]);
var iPe = kS,
  vS = class Ov extends be {
    constructor(n) {
      super(), this.name = "", t.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Ov().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Ov().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Ov().fromJsonString(n, a);
    }
    static equals(n, a) {
      return t.util.equals(Ov, n, a);
    }
  };
vS.runtime = t, vS.typeName = "google.protobuf.Option", vS.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "value",
  kind: "message",
  T: j7
}]);
var $d = vS,
  pb = class Pv extends be {
    constructor(n) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = Vi.PROTO2, t.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Pv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Pv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Pv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return t.util.equals(Pv, n, a);
    }
  };
pb.runtime = t, pb.typeName = "google.protobuf.Api", pb.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "methods",
  kind: "message",
  T: lPe,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: $d,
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
  T: lb
}, {
  no: 6,
  name: "mixins",
  kind: "message",
  T: mPe,
  repeated: !0
}, {
  no: 7,
  name: "syntax",
  kind: "enum",
  T: t.getEnumType(Vi)
}]);
var hS = class bv extends be {
  constructor(n) {
    super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = Vi.PROTO2, t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new bv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new bv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new bv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(bv, n, a);
  }
};
hS.runtime = t, hS.typeName = "google.protobuf.Method", hS.fields = t.util.newFieldList(() => [{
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
  T: $d,
  repeated: !0
}, {
  no: 7,
  name: "syntax",
  kind: "enum",
  T: t.getEnumType(Vi)
}]);
var lPe = hS,
  fS = class Dv extends be {
    constructor(n) {
      super(), this.name = "", this.root = "", t.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Dv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Dv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Dv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return t.util.equals(Dv, n, a);
    }
  };
fS.runtime = t, fS.typeName = "google.protobuf.Mixin", fS.fields = t.util.newFieldList(() => [{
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
var mPe = fS;
T();