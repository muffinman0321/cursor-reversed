const On = class e extends g {
    constructor(e) {
      super(), this.values = [], Me.util.initPartial(e, this);
    }
    toJson(e) {
      return this.values.map(e => e.toJson());
    }
    fromJson(e, t) {
      if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + Me.json.debug(e));
      for (let t of e) this.values.push(wn.fromJson(t));
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  On.runtime = Me, On.typeName = "google.protobuf.ListValue", On.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "values",
    kind: "message",
    T: wn,
    repeated: !0
  }]);
  let bn = On;
  const kn = class e extends g {
    constructor(e) {
      super(), this.value = 0, Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.DOUBLE, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.DOUBLE, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  kn.runtime = Me, kn.typeName = "google.protobuf.DoubleValue", kn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1
  }]), kn.fieldWrapper = {
    wrapField: e => new kn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const vn = class e extends g {
    constructor(e) {
      super(), this.value = 0, Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.FLOAT, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.FLOAT, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.FloatValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  vn.runtime = Me, vn.typeName = "google.protobuf.FloatValue", vn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 2
  }]), vn.fieldWrapper = {
    wrapField: e => new vn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Fn = class e extends g {
    constructor(e) {
      super(), this.value = k.zero, Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.INT64, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.INT64, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.Int64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Fn.runtime = Me, Fn.typeName = "google.protobuf.Int64Value", Fn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 3
  }]), Fn.fieldWrapper = {
    wrapField: e => new Fn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Pn = class e extends g {
    constructor(e) {
      super(), this.value = k.zero, Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.UINT64, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.UINT64, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.UInt64Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Pn.runtime = Me, Pn.typeName = "google.protobuf.UInt64Value", Pn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 4
  }]), Pn.fieldWrapper = {
    wrapField: e => new Pn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Dn = class e extends g {
    constructor(e) {
      super(), this.value = 0, Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.INT32, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.INT32, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.Int32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Dn.runtime = Me, Dn.typeName = "google.protobuf.Int32Value", Dn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 5
  }]), Dn.fieldWrapper = {
    wrapField: e => new Dn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Rn = class e extends g {
    constructor(e) {
      super(), this.value = 0, Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.UINT32, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.UINT32, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.UInt32Value from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Rn.runtime = Me, Rn.typeName = "google.protobuf.UInt32Value", Rn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 13
  }]), Rn.fieldWrapper = {
    wrapField: e => new Rn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Jn = class e extends g {
    constructor(e) {
      super(), this.value = !1, Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.BOOL, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.BOOL, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.BoolValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Jn.runtime = Me, Jn.typeName = "google.protobuf.BoolValue", Jn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 8
  }]), Jn.fieldWrapper = {
    wrapField: e => new Jn({
      value: e
    }),
    unwrapField: e => e.value
  };
  const Un = class e extends g {
    constructor(e) {
      super(), this.value = "", Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.STRING, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.STRING, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.StringValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Un.runtime = Me, Un.typeName = "google.protobuf.StringValue", Un.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 9
  }]), Un.fieldWrapper = {
    wrapField: e => new Un({
      value: e
    }),
    unwrapField: e => e.value
  };
  const An = class e extends g {
    constructor(e) {
      super(), this.value = new Uint8Array(0), Me.util.initPartial(e, this);
    }
    toJson(e) {
      return Me.json.writeScalar(v.BYTES, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = Me.json.readScalar(v.BYTES, e);
      } catch (e) {
        let t = 'cannot decode message google.protobuf.BytesValue from JSON"';
        throw e instanceof Error && e.message.length > 0 && (t += `: ${e.message}`), new Error(t);
      }
      return this;
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  An.runtime = Me, An.typeName = "google.protobuf.BytesValue", An.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 12
  }]), An.fieldWrapper = {
    wrapField: e => new An({
      value: e
    }),
    unwrapField: e => e.value
  };
  m(Nn);
  const Ln = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return xe.util.equals(e, t, n);
    }
  };
  Ln.runtime = xe, Ln.typeName = "google.protobuf.compiler.Version", Ln.fields = xe.util.newFieldList(() => [{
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
  let Bn = Ln;
  const Mn = class e extends g {
    constructor(e) {
      super(), this.fileToGenerate = [], this.protoFile = [], this.sourceFileDescriptors = [], xe.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return xe.util.equals(e, t, n);
    }
  };
  Mn.runtime = xe, Mn.typeName = "google.protobuf.compiler.CodeGeneratorRequest", Mn.fields = xe.util.newFieldList(() => [{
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
    T: Ge,
    repeated: !0
  }, {
    no: 17,
    name: "source_file_descriptors",
    kind: "message",
    T: Ge,
    repeated: !0
  }, {
    no: 3,
    name: "compiler_version",
    kind: "message",
    T: Bn,
    opt: !0
  }]);
  const xn = class e extends g {
    constructor(e) {
      super(), this.file = [], xe.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return xe.util.equals(e, t, n);
    }
  };
  xn.runtime = xe, xn.typeName = "google.protobuf.compiler.CodeGeneratorResponse", xn.fields = xe.util.newFieldList(() => [{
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
    T: Vn,
    repeated: !0
  }]);
  var Yn = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(Yn || {});
  xe.util.setEnumType(Yn, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
    no: 0,
    name: "FEATURE_NONE"
  }, {
    no: 1,
    name: "FEATURE_PROTO3_OPTIONAL"
  }, {
    no: 2,
    name: "FEATURE_SUPPORTS_EDITIONS"
  }]);
  const Cn = class e extends g {
    constructor(e) {
      super(), xe.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return xe.util.equals(e, t, n);
    }
  };
  Cn.runtime = xe, Cn.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", Cn.fields = xe.util.newFieldList(() => [{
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
    T: cn,
    opt: !0
  }]);
  let Vn = Cn;
  const Gn = class e extends g {
    constructor(e) {
      super(), this.fileName = "", Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Gn.runtime = Me, Gn.typeName = "google.protobuf.SourceContext", Gn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }]);
  let jn = Gn;
  var qn = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(qn || {});
  Me.util.setEnumType(qn, "google.protobuf.Syntax", [{
    no: 0,
    name: "SYNTAX_PROTO2"
  }, {
    no: 1,
    name: "SYNTAX_PROTO3"
  }, {
    no: 2,
    name: "SYNTAX_EDITIONS"
  }]);
  const $n = class e extends g {
    constructor(e) {
      super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  $n.runtime = Me, $n.typeName = "google.protobuf.Type", $n.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fields",
    kind: "message",
    T: Xn,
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
    T: tr,
    repeated: !0
  }, {
    no: 5,
    name: "source_context",
    kind: "message",
    T: jn
  }, {
    no: 6,
    name: "syntax",
    kind: "enum",
    T: Me.getEnumType(qn)
  }, {
    no: 7,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const Wn = class e extends g {
    constructor(e) {
      super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Wn.runtime = Me, Wn.typeName = "google.protobuf.Field", Wn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: Me.getEnumType(Kn)
  }, {
    no: 2,
    name: "cardinality",
    kind: "enum",
    T: Me.getEnumType(Zn)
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
    T: tr,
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
  let Xn = Wn;
  var Kn = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(Kn || {});
  Me.util.setEnumType(Kn, "google.protobuf.Field.Kind", [{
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
  var Zn = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(Zn || {});
  Me.util.setEnumType(Zn, "google.protobuf.Field.Cardinality", [{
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
  const Hn = class e extends g {
    constructor(e) {
      super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  Hn.runtime = Me, Hn.typeName = "google.protobuf.Enum", Hn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enumvalue",
    kind: "message",
    T: Qn,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: tr,
    repeated: !0
  }, {
    no: 4,
    name: "source_context",
    kind: "message",
    T: jn
  }, {
    no: 5,
    name: "syntax",
    kind: "enum",
    T: Me.getEnumType(qn)
  }, {
    no: 6,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const zn = class e extends g {
    constructor(e) {
      super(), this.name = "", this.number = 0, this.options = [], Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  zn.runtime = Me, zn.typeName = "google.protobuf.EnumValue", zn.fields = Me.util.newFieldList(() => [{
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
    T: tr,
    repeated: !0
  }]);
  let Qn = zn;
  const er = class e extends g {
    constructor(e) {
      super(), this.name = "", Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  er.runtime = Me, er.typeName = "google.protobuf.Option", er.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: En
  }]);
  let tr = er;
  const nr = class e extends g {
    constructor(e) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = qn.PROTO2, Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  nr.runtime = Me, nr.typeName = "google.protobuf.Api", nr.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "methods",
    kind: "message",
    T: or,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: tr,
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
    T: jn
  }, {
    no: 6,
    name: "mixins",
    kind: "message",
    T: sr,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: Me.getEnumType(qn)
  }]);
  const rr = class e extends g {
    constructor(e) {
      super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = qn.PROTO2, Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  rr.runtime = Me, rr.typeName = "google.protobuf.Method", rr.fields = Me.util.newFieldList(() => [{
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
    T: tr,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: Me.getEnumType(qn)
  }]);
  let or = rr;
  const ar = class e extends g {
    constructor(e) {
      super(), this.name = "", this.root = "", Me.util.initPartial(e, this);
    }
    static fromBinary(t, n) {
      return new e().fromBinary(t, n);
    }
    static fromJson(t, n) {
      return new e().fromJson(t, n);
    }
    static fromJsonString(t, n) {
      return new e().fromJsonString(t, n);
    }
    static equals(t, n) {
      return Me.util.equals(e, t, n);
    }
  };
  ar.runtime = Me, ar.typeName = "google.protobuf.Mixin", ar.fields = Me.util.newFieldList(() => [{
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
  let sr = ar;