Da.util.setEnumType(Ko, "google.protobuf.Field.Kind", [{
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
  var jo = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(jo || {});
  Da.util.setEnumType(jo, "google.protobuf.Field.Cardinality", [{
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
  const Ho = class e extends ln {
    constructor(e) {
      super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Ho.runtime = Da, Ho.typeName = "google.protobuf.Enum", Ho.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "enumvalue",
    kind: "message",
    T: Xo,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: zo,
    repeated: !0
  }, {
    no: 4,
    name: "source_context",
    kind: "message",
    T: Go
  }, {
    no: 5,
    name: "syntax",
    kind: "enum",
    T: Da.getEnumType(qo)
  }, {
    no: 6,
    name: "edition",
    kind: "scalar",
    T: 9
  }]);
  const Wo = class e extends ln {
    constructor(e) {
      super(), this.name = "", this.number = 0, this.options = [], Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Wo.runtime = Da, Wo.typeName = "google.protobuf.EnumValue", Wo.fields = Da.util.newFieldList(() => [{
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
    T: zo,
    repeated: !0
  }]);
  let Xo = Wo;
  const $o = class e extends ln {
    constructor(e) {
      super(), this.name = "", Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  $o.runtime = Da, $o.typeName = "google.protobuf.Option", $o.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "message",
    T: To
  }]);
  let zo = $o;
  const Qo = class e extends ln {
    constructor(e) {
      super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = qo.PROTO2, Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Qo.runtime = Da, Qo.typeName = "google.protobuf.Api", Qo.fields = Da.util.newFieldList(() => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "methods",
    kind: "message",
    T: et,
    repeated: !0
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: zo,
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
    T: Go
  }, {
    no: 6,
    name: "mixins",
    kind: "message",
    T: at,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: Da.getEnumType(qo)
  }]);
  const Zo = class e extends ln {
    constructor(e) {
      super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = qo.PROTO2, Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  Zo.runtime = Da, Zo.typeName = "google.protobuf.Method", Zo.fields = Da.util.newFieldList(() => [{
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
    T: zo,
    repeated: !0
  }, {
    no: 7,
    name: "syntax",
    kind: "enum",
    T: Da.getEnumType(qo)
  }]);
  let et = Zo;
  const nt = class e extends ln {
    constructor(e) {
      super(), this.name = "", this.root = "", Da.util.initPartial(e, this);
    }
    static fromBinary(n, a) {
      return new e().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new e().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new e().fromJsonString(n, a);
    }
    static equals(n, a) {
      return Da.util.equals(e, n, a);
    }
  };
  nt.runtime = Da, nt.typeName = "google.protobuf.Mixin", nt.fields = Da.util.newFieldList(() => [{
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
  let at = nt;