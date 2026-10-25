var Ti = Ls,
  Us = class na extends y {
    constructor(t) {
      super(), this.kind = {
        case: void 0
      }, i.util.initPartial(t, this);
    }
    toJson(t) {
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
            ...t,
            emitDefaultValues: !0
          });
      }
      throw new Error("google.protobuf.Value must have a value");
    }
    fromJson(t, n) {
      switch (typeof t) {
        case "number":
          this.kind = {
            case: "numberValue",
            value: t
          };
          break;
        case "string":
          this.kind = {
            case: "stringValue",
            value: t
          };
          break;
        case "boolean":
          this.kind = {
            case: "boolValue",
            value: t
          };
          break;
        case "object":
          t === null ? this.kind = {
            case: "nullValue",
            value: 0
          } : Array.isArray(t) ? this.kind = {
            case: "listValue",
            value: kc.fromJson(t)
          } : this.kind = {
            case: "structValue",
            value: Ti.fromJson(t)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + i.json.debug(t));
      }
      return this;
    }
    static fromBinary(t, n) {
      return new na().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new na().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new na().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(na, t, n);
    }
  };
Us.runtime = i, Us.typeName = "google.protobuf.Value", Us.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "null_value",
  kind: "enum",
  T: i.getEnumType(Ms),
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
  T: Ti,
  oneof: "kind"
}, {
  no: 6,
  name: "list_value",
  kind: "message",
  T: kc,
  oneof: "kind"
}]);
var Vt = Us,
  xs = class aa extends y {
    constructor(t) {
      super(), this.values = [], i.util.initPartial(t, this);
    }
    toJson(t) {
      return this.values.map(n => n.toJson());
    }
    fromJson(t, n) {
      if (!Array.isArray(t)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + i.json.debug(t));
      for (let a of t) this.values.push(Vt.fromJson(a));
      return this;
    }
    static fromBinary(t, n) {
      return new aa().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new aa().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new aa().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(aa, t, n);
    }
  };
xs.runtime = i, xs.typeName = "google.protobuf.ListValue", xs.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "values",
  kind: "message",
  T: Vt,
  repeated: !0
}]);
var kc = xs,
  Ht = class sa extends y {
    constructor(t) {
      super(), this.value = 0, i.util.initPartial(t, this);
    }
    toJson(t) {
      return i.json.writeScalar(p.DOUBLE, this.value, !0);
    }
    fromJson(t, n) {
      try {
        this.value = i.json.readScalar(p.DOUBLE, t);
      } catch (a) {
        let s = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new sa().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new sa().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new sa().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(sa, t, n);
    }
  };
Ht.runtime = i, Ht.typeName = "google.protobuf.DoubleValue", Ht.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 1
}]), Ht.fieldWrapper = {
  wrapField(e) {
    return new Ht({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Yt = class ra extends y {
  constructor(t) {
    super(), this.value = 0, i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.FLOAT, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.FLOAT, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.FloatValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new ra().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ra().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ra().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ra, t, n);
  }
};
Yt.runtime = i, Yt.typeName = "google.protobuf.FloatValue", Yt.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 2
}]), Yt.fieldWrapper = {
  wrapField(e) {
    return new Yt({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Kt = class ia extends y {
  constructor(t) {
    super(), this.value = z.zero, i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.INT64, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.INT64, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.Int64Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new ia().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ia().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ia().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ia, t, n);
  }
};
Kt.runtime = i, Kt.typeName = "google.protobuf.Int64Value", Kt.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 3
}]), Kt.fieldWrapper = {
  wrapField(e) {
    return new Kt({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var zt = class oa extends y {
  constructor(t) {
    super(), this.value = z.zero, i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.UINT64, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.UINT64, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.UInt64Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new oa().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new oa().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new oa().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(oa, t, n);
  }
};
zt.runtime = i, zt.typeName = "google.protobuf.UInt64Value", zt.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 4
}]), zt.fieldWrapper = {
  wrapField(e) {
    return new zt({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Xt = class la extends y {
  constructor(t) {
    super(), this.value = 0, i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.INT32, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.INT32, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.Int32Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new la().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new la().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new la().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(la, t, n);
  }
};
Xt.runtime = i, Xt.typeName = "google.protobuf.Int32Value", Xt.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 5
}]), Xt.fieldWrapper = {
  wrapField(e) {
    return new Xt({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var jt = class ca extends y {
  constructor(t) {
    super(), this.value = 0, i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.UINT32, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.UINT32, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.UInt32Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new ca().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ca().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ca().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ca, t, n);
  }
};
jt.runtime = i, jt.typeName = "google.protobuf.UInt32Value", jt.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 13
}]), jt.fieldWrapper = {
  wrapField(e) {
    return new jt({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Qt = class ua extends y {
  constructor(t) {
    super(), this.value = !1, i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.BOOL, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.BOOL, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.BoolValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new ua().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ua().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ua().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ua, t, n);
  }
};
Qt.runtime = i, Qt.typeName = "google.protobuf.BoolValue", Qt.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 8
}]), Qt.fieldWrapper = {
  wrapField(e) {
    return new Qt({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Zt = class da extends y {
  constructor(t) {
    super(), this.value = "", i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.STRING, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.STRING, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.StringValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new da().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new da().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new da().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(da, t, n);
  }
};
Zt.runtime = i, Zt.typeName = "google.protobuf.StringValue", Zt.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 9
}]), Zt.fieldWrapper = {
  wrapField(e) {
    return new Zt({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var en = class ma extends y {
  constructor(t) {
    super(), this.value = new Uint8Array(0), i.util.initPartial(t, this);
  }
  toJson(t) {
    return i.json.writeScalar(p.BYTES, this.value, !0);
  }
  fromJson(t, n) {
    try {
      this.value = i.json.readScalar(p.BYTES, t);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.BytesValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(t, n) {
    return new ma().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ma().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ma().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ma, t, n);
  }
};
en.runtime = i, en.typeName = "google.protobuf.BytesValue", en.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 12
}]), en.fieldWrapper = {
  wrapField(e) {
    return new en({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var S8 = [Fl(Ms)],
  Ps = class ga extends y {
    constructor(t) {
      super(), g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new ga().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new ga().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new ga().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(ga, t, n);
    }
  };
Ps.runtime = g, Ps.typeName = "google.protobuf.compiler.Version", Ps.fields = g.util.newFieldList(() => [{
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
var Rh = Ps,
  _i = class ha extends y {
    constructor(t) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], g.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new ha().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new ha().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new ha().fromJsonString(t, n);
    }
    static equals(t, n) {
      return g.util.equals(ha, t, n);
    }
  };
_i.runtime = g, _i.typeName = "google.protobuf.compiler.CodeGeneratorRequest", _i.fields = g.util.newFieldList(() => [{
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
  T: zr,
  repeated: !0
}, {
  no: 17,
  name: "source_file_descriptors",
  kind: "message",
  T: zr,
  repeated: !0
}, {
  no: 3,
  name: "compiler_version",
  kind: "message",
  T: Rh,
  opt: !0
}]);
var ki = class pa extends y {
  constructor(t) {
    super(), this.file = [], g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new pa().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new pa().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new pa().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(pa, t, n);
  }
};
ki.runtime = g, ki.typeName = "google.protobuf.compiler.CodeGeneratorResponse", ki.fields = g.util.newFieldList(() => [{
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
  T: Ah,
  repeated: !0
}]);
var vc = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(vc || {});
g.util.setEnumType(vc, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
  no: 0,
  name: "FEATURE_NONE"
}, {
  no: 1,
  name: "FEATURE_PROTO3_OPTIONAL"
}, {
  no: 2,
  name: "FEATURE_SUPPORTS_EDITIONS"
}]);
var Cs = class fa extends y {
  constructor(t) {
    super(), g.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new fa().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new fa().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new fa().fromJsonString(t, n);
  }
  static equals(t, n) {
    return g.util.equals(fa, t, n);
  }
};
Cs.runtime = g, Cs.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", Cs.fields = g.util.newFieldList(() => [{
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
  T: Eh,
  opt: !0
}]);
var Ah = Cs,
  Fs = class Ta extends y {
    constructor(t) {
      super(), this.fileName = "", i.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Ta().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Ta().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Ta().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(Ta, t, n);
    }
  };
Fs.runtime = i, Fs.typeName = "google.protobuf.SourceContext", Fs.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "file_name",
  kind: "scalar",
  T: 9
}]);
var vi = Fs,
  xe = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(xe || {});
i.util.setEnumType(xe, "google.protobuf.Syntax", [{
  no: 0,
  name: "SYNTAX_PROTO2"
}, {
  no: 1,
  name: "SYNTAX_PROTO3"
}, {
  no: 2,
  name: "SYNTAX_EDITIONS"
}]);
var Ei = class _a extends y {
  constructor(t) {
    super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", i.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new _a().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new _a().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new _a().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(_a, t, n);
  }
};
Ei.runtime = i, Ei.typeName = "google.protobuf.Type", Ei.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "fields",
  kind: "message",
  T: wh,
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
  T: ht,
  repeated: !0
}, {
  no: 5,
  name: "source_context",
  kind: "message",
  T: vi
}, {
  no: 6,
  name: "syntax",
  kind: "enum",
  T: i.getEnumType(xe)
}, {
  no: 7,
  name: "edition",
  kind: "scalar",
  T: 9
}]);
var Bs = class ka extends y {
  constructor(t) {
    super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", i.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new ka().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new ka().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new ka().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(ka, t, n);
  }
};
Bs.runtime = i, Bs.typeName = "google.protobuf.Field", Bs.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "kind",
  kind: "enum",
  T: i.getEnumType(yi)
}, {
  no: 2,
  name: "cardinality",
  kind: "enum",
  T: i.getEnumType(Si)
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
  T: ht,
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
var wh = Bs,
  yi = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(yi || {});
i.util.setEnumType(yi, "google.protobuf.Field.Kind", [{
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
var Si = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(Si || {});
i.util.setEnumType(Si, "google.protobuf.Field.Cardinality", [{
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
var Ri = class va extends y {
  constructor(t) {
    super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", i.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new va().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new va().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new va().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(va, t, n);
  }
};
Ri.runtime = i, Ri.typeName = "google.protobuf.Enum", Ri.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "enumvalue",
  kind: "message",
  T: bh,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: ht,
  repeated: !0
}, {
  no: 4,
  name: "source_context",
  kind: "message",
  T: vi
}, {
  no: 5,
  name: "syntax",
  kind: "enum",
  T: i.getEnumType(xe)
}, {
  no: 6,
  name: "edition",
  kind: "scalar",
  T: 9
}]);
var Gs = class Ea extends y {
  constructor(t) {
    super(), this.name = "", this.number = 0, this.options = [], i.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new Ea().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new Ea().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new Ea().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(Ea, t, n);
  }
};
Gs.runtime = i, Gs.typeName = "google.protobuf.EnumValue", Gs.fields = i.util.newFieldList(() => [{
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
  T: ht,
  repeated: !0
}]);
var bh = Gs,
  qs = class ya extends y {
    constructor(t) {
      super(), this.name = "", i.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new ya().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new ya().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new ya().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(ya, t, n);
    }
  };
qs.runtime = i, qs.typeName = "google.protobuf.Option", qs.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "value",
  kind: "message",
  T: Sh
}]);
var ht = qs,
  Ai = class Sa extends y {
    constructor(t) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = xe.PROTO2, i.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Sa().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Sa().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Sa().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(Sa, t, n);
    }
  };
Ai.runtime = i, Ai.typeName = "google.protobuf.Api", Ai.fields = i.util.newFieldList(() => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
}, {
  no: 2,
  name: "methods",
  kind: "message",
  T: Ih,
  repeated: !0
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: ht,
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
  T: vi
}, {
  no: 6,
  name: "mixins",
  kind: "message",
  T: Nh,
  repeated: !0
}, {
  no: 7,
  name: "syntax",
  kind: "enum",
  T: i.getEnumType(xe)
}]);
var Ws = class Ra extends y {
  constructor(t) {
    super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = xe.PROTO2, i.util.initPartial(t, this);
  }
  static fromBinary(t, n) {
    return new Ra().fromBinary(t, n);
  }
  static fromJson(t, n) {
    return new Ra().fromJson(t, n);
  }
  static fromJsonString(t, n) {
    return new Ra().fromJsonString(t, n);
  }
  static equals(t, n) {
    return i.util.equals(Ra, t, n);
  }
};
Ws.runtime = i, Ws.typeName = "google.protobuf.Method", Ws.fields = i.util.newFieldList(() => [{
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
  T: ht,
  repeated: !0
}, {
  no: 7,
  name: "syntax",
  kind: "enum",
  T: i.getEnumType(xe)
}]);
var Ih = Ws,
  $s = class Aa extends y {
    constructor(t) {
      super(), this.name = "", this.root = "", i.util.initPartial(t, this);
    }
    static fromBinary(t, n) {
      return new Aa().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new Aa().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new Aa().fromJsonString(t, n);
    }
    static equals(t, n) {
      return i.util.equals(Aa, t, n);
    }
  };
$s.runtime = i, $s.typeName = "google.protobuf.Mixin", $s.fields = i.util.newFieldList(() => [{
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