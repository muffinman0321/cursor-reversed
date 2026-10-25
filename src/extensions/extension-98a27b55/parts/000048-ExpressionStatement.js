LT.runtime = Fu, LT.typeName = "google.protobuf.compiler.CodeGeneratorRequest", LT.fields = Fu.util.newFieldList(() => [{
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
      T: ju,
      repeated: !0
    }, {
      no: 17,
      name: "source_file_descriptors",
      kind: "message",
      T: ju,
      repeated: !0
    }, {
      no: 3,
      name: "compiler_version",
      kind: "message",
      T: FT,
      opt: !0
    }]);
    const BT = class e extends Td {
      constructor(e) {
        super(), this.file = [], Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    BT.runtime = Fu, BT.typeName = "google.protobuf.compiler.CodeGeneratorResponse", BT.fields = Fu.util.newFieldList(() => [{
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
      T: jT,
      repeated: !0
    }]);
    var GT = (e => (e[e.NONE = 0] = "NONE", e[e.PROTO3_OPTIONAL = 1] = "PROTO3_OPTIONAL", e[e.SUPPORTS_EDITIONS = 2] = "SUPPORTS_EDITIONS", e))(GT || {});
    Fu.util.setEnumType(GT, "google.protobuf.compiler.CodeGeneratorResponse.Feature", [{
      no: 0,
      name: "FEATURE_NONE"
    }, {
      no: 1,
      name: "FEATURE_PROTO3_OPTIONAL"
    }, {
      no: 2,
      name: "FEATURE_SUPPORTS_EDITIONS"
    }]);
    const qT = class e extends Td {
      constructor(e) {
        super(), Fu.util.initPartial(e, this);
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
        return Fu.util.equals(e, n, a);
      }
    };
    qT.runtime = Fu, qT.typeName = "google.protobuf.compiler.CodeGeneratorResponse.File", qT.fields = Fu.util.newFieldList(() => [{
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
      T: mT,
      opt: !0
    }]);
    let jT = qT;
    const $T = class e extends Td {
      constructor(e) {
        super(), this.fileName = "", Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    $T.runtime = Uu, $T.typeName = "google.protobuf.SourceContext", $T.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }]);
    let YT = $T;
    var VT = (e => (e[e.PROTO2 = 0] = "PROTO2", e[e.PROTO3 = 1] = "PROTO3", e[e.EDITIONS = 2] = "EDITIONS", e))(VT || {});
    Uu.util.setEnumType(VT, "google.protobuf.Syntax", [{
      no: 0,
      name: "SYNTAX_PROTO2"
    }, {
      no: 1,
      name: "SYNTAX_PROTO3"
    }, {
      no: 2,
      name: "SYNTAX_EDITIONS"
    }]);
    const JT = class e extends Td {
      constructor(e) {
        super(), this.name = "", this.fields = [], this.oneofs = [], this.options = [], this.syntax = 0, this.edition = "", Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    JT.runtime = Uu, JT.typeName = "google.protobuf.Type", JT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fields",
      kind: "message",
      T: WT,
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
      T: n_,
      repeated: !0
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: YT
    }, {
      no: 6,
      name: "syntax",
      kind: "enum",
      T: Uu.getEnumType(VT)
    }, {
      no: 7,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const KT = class e extends Td {
      constructor(e) {
        super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    KT.runtime = Uu, KT.typeName = "google.protobuf.Field", KT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: Uu.getEnumType(HT)
    }, {
      no: 2,
      name: "cardinality",
      kind: "enum",
      T: Uu.getEnumType(zT)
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
      T: n_,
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
    let WT = KT;
    var HT = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(HT || {});
    Uu.util.setEnumType(HT, "google.protobuf.Field.Kind", [{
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
    var zT = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(zT || {});
    Uu.util.setEnumType(zT, "google.protobuf.Field.Cardinality", [{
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
    const ZT = class e extends Td {
      constructor(e) {
        super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    ZT.runtime = Uu, ZT.typeName = "google.protobuf.Enum", ZT.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enumvalue",
      kind: "message",
      T: QT,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: n_,
      repeated: !0
    }, {
      no: 4,
      name: "source_context",
      kind: "message",
      T: YT
    }, {
      no: 5,
      name: "syntax",
      kind: "enum",
      T: Uu.getEnumType(VT)
    }, {
      no: 6,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const XT = class e extends Td {
      constructor(e) {
        super(), this.name = "", this.number = 0, this.options = [], Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    XT.runtime = Uu, XT.typeName = "google.protobuf.EnumValue", XT.fields = Uu.util.newFieldList(() => [{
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
      T: n_,
      repeated: !0
    }]);
    let QT = XT;
    const e_ = class e extends Td {
      constructor(e) {
        super(), this.name = "", Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    e_.runtime = Uu, e_.typeName = "google.protobuf.Option", e_.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: gT
    }]);
    let n_ = e_;
    const a_ = class e extends Td {
      constructor(e) {
        super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = VT.PROTO2, Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    a_.runtime = Uu, a_.typeName = "google.protobuf.Api", a_.fields = Uu.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "methods",
      kind: "message",
      T: s_,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: n_,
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
      T: YT
    }, {
      no: 6,
      name: "mixins",
      kind: "message",
      T: r_,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: Uu.getEnumType(VT)
    }]);
    const t_ = class e extends Td {
      constructor(e) {
        super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = VT.PROTO2, Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    t_.runtime = Uu, t_.typeName = "google.protobuf.Method", t_.fields = Uu.util.newFieldList(() => [{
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
      T: n_,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: Uu.getEnumType(VT)
    }]);
    let s_ = t_;
    const o_ = class e extends Td {
      constructor(e) {
        super(), this.name = "", this.root = "", Uu.util.initPartial(e, this);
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
        return Uu.util.equals(e, n, a);
      }
    };
    o_.runtime = Uu, o_.typeName = "google.protobuf.Mixin", o_.fields = Uu.util.newFieldList(() => [{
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
    let r_ = o_;