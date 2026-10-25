const It = class e extends g {
    constructor(e) {
      super(), this.targets = [], this.editionDefaults = [], this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
  It.runtime = xe, It.typeName = "google.protobuf.FieldOptions", It.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "ctype",
    kind: "enum",
    T: xe.getEnumType(wt),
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
    T: xe.getEnumType(Ot),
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
    T: xe.getEnumType(bt),
    opt: !0
  }, {
    no: 19,
    name: "targets",
    kind: "enum",
    T: xe.getEnumType(kt),
    repeated: !0
  }, {
    no: 20,
    name: "edition_defaults",
    kind: "message",
    T: Ft,
    repeated: !0
  }, {
    no: 21,
    name: "features",
    kind: "message",
    T: Xt,
    opt: !0
  }, {
    no: 22,
    name: "feature_support",
    kind: "message",
    T: Dt,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }]);
  let St = It;
  var wt = (e => (e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE", e))(wt || {});
  xe.util.setEnumType(wt, "google.protobuf.FieldOptions.CType", [{
    no: 0,
    name: "STRING"
  }, {
    no: 1,
    name: "CORD"
  }, {
    no: 2,
    name: "STRING_PIECE"
  }]);
  var Ot = (e => (e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER", e))(Ot || {});
  xe.util.setEnumType(Ot, "google.protobuf.FieldOptions.JSType", [{
    no: 0,
    name: "JS_NORMAL"
  }, {
    no: 1,
    name: "JS_STRING"
  }, {
    no: 2,
    name: "JS_NUMBER"
  }]);
  var bt = (e => (e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE", e))(bt || {});
  xe.util.setEnumType(bt, "google.protobuf.FieldOptions.OptionRetention", [{
    no: 0,
    name: "RETENTION_UNKNOWN"
  }, {
    no: 1,
    name: "RETENTION_RUNTIME"
  }, {
    no: 2,
    name: "RETENTION_SOURCE"
  }]);
  var kt = (e => (e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD", e))(kt || {});
  xe.util.setEnumType(kt, "google.protobuf.FieldOptions.OptionTargetType", [{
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
  const vt = class e extends g {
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
  vt.runtime = xe, vt.typeName = "google.protobuf.FieldOptions.EditionDefault", vt.fields = xe.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: xe.getEnumType(Ye),
    opt: !0
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9,
    opt: !0
  }]);
  let Ft = vt;
  const Pt = class e extends g {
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
  Pt.runtime = xe, Pt.typeName = "google.protobuf.FieldOptions.FeatureSupport", Pt.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "edition_introduced",
    kind: "enum",
    T: xe.getEnumType(Ye),
    opt: !0
  }, {
    no: 2,
    name: "edition_deprecated",
    kind: "enum",
    T: xe.getEnumType(Ye),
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
    T: xe.getEnumType(Ye),
    opt: !0
  }]);
  let Dt = Pt;
  const Rt = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
  Rt.runtime = xe, Rt.typeName = "google.protobuf.OneofOptions", Rt.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "features",
    kind: "message",
    T: Xt,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }]);
  let Jt = Rt;
  const Ut = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
  Ut.runtime = xe, Ut.typeName = "google.protobuf.EnumOptions", Ut.fields = xe.util.newFieldList(() => [{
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
    T: Xt,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }]);
  let At = Ut;
  const Lt = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
  Lt.runtime = xe, Lt.typeName = "google.protobuf.EnumValueOptions", Lt.fields = xe.util.newFieldList(() => [{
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
    T: Xt,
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
    T: Dt,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }]);
  let Bt = Lt;
  const Mt = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
  Mt.runtime = xe, Mt.typeName = "google.protobuf.ServiceOptions", Mt.fields = xe.util.newFieldList(() => [{
    no: 34,
    name: "features",
    kind: "message",
    T: Xt,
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
    T: jt,
    repeated: !0
  }]);
  let xt = Mt;
  const Yt = class e extends g {
    constructor(e) {
      super(), this.uninterpretedOption = [], xe.util.initPartial(e, this);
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
  Yt.runtime = xe, Yt.typeName = "google.protobuf.MethodOptions", Yt.fields = xe.util.newFieldList(() => [{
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
    T: xe.getEnumType(Vt),
    opt: !0,
    default: 0
  }, {
    no: 35,
    name: "features",
    kind: "message",
    T: Xt,
    opt: !0
  }, {
    no: 999,
    name: "uninterpreted_option",
    kind: "message",
    T: jt,
    repeated: !0
  }]);
  let Ct = Yt;
  var Vt = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(Vt || {});
  xe.util.setEnumType(Vt, "google.protobuf.MethodOptions.IdempotencyLevel", [{
    no: 0,
    name: "IDEMPOTENCY_UNKNOWN"
  }, {
    no: 1,
    name: "NO_SIDE_EFFECTS"
  }, {
    no: 2,
    name: "IDEMPOTENT"
  }]);
  const Gt = class e extends g {
    constructor(e) {
      super(), this.name = [], xe.util.initPartial(e, this);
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
  Gt.runtime = xe, Gt.typeName = "google.protobuf.UninterpretedOption", Gt.fields = xe.util.newFieldList(() => [{
    no: 2,
    name: "name",
    kind: "message",
    T: $t,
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
  let jt = Gt;
  const qt = class e extends g {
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
  qt.runtime = xe, qt.typeName = "google.protobuf.UninterpretedOption.NamePart", qt.fields = xe.util.newFieldList(() => [{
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
  let $t = qt;
  const Wt = class e extends g {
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
  Wt.runtime = xe, Wt.typeName = "google.protobuf.FeatureSet", Wt.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "field_presence",
    kind: "enum",
    T: xe.getEnumType(Kt),
    opt: !0
  }, {
    no: 2,
    name: "enum_type",
    kind: "enum",
    T: xe.getEnumType(Zt),
    opt: !0
  }, {
    no: 3,
    name: "repeated_field_encoding",
    kind: "enum",
    T: xe.getEnumType(Ht),
    opt: !0
  }, {
    no: 4,
    name: "utf8_validation",
    kind: "enum",
    T: xe.getEnumType(zt),
    opt: !0
  }, {
    no: 5,
    name: "message_encoding",
    kind: "enum",
    T: xe.getEnumType(Qt),
    opt: !0
  }, {
    no: 6,
    name: "json_format",
    kind: "enum",
    T: xe.getEnumType(en),
    opt: !0
  }]);
  let Xt = Wt;
  var Kt = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(Kt || {});
  xe.util.setEnumType(Kt, "google.protobuf.FeatureSet.FieldPresence", [{
    no: 0,
    name: "FIELD_PRESENCE_UNKNOWN"
  }, {
    no: 1,
    name: "EXPLICIT"
  }, {
    no: 2,
    name: "IMPLICIT"
  }, {
    no: 3,
    name: "LEGACY_REQUIRED"
  }]);
  var Zt = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(Zt || {});
  xe.util.setEnumType(Zt, "google.protobuf.FeatureSet.EnumType", [{
    no: 0,
    name: "ENUM_TYPE_UNKNOWN"
  }, {
    no: 1,
    name: "OPEN"
  }, {
    no: 2,
    name: "CLOSED"
  }]);
  var Ht = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(Ht || {});
  xe.util.setEnumType(Ht, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
    no: 0,
    name: "REPEATED_FIELD_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "PACKED"
  }, {
    no: 2,
    name: "EXPANDED"
  }]);
  var zt = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(zt || {});
  xe.util.setEnumType(zt, "google.protobuf.FeatureSet.Utf8Validation", [{
    no: 0,
    name: "UTF8_VALIDATION_UNKNOWN"
  }, {
    no: 2,
    name: "VERIFY"
  }, {
    no: 3,
    name: "NONE"
  }]);
  var Qt = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(Qt || {});
  xe.util.setEnumType(Qt, "google.protobuf.FeatureSet.MessageEncoding", [{
    no: 0,
    name: "MESSAGE_ENCODING_UNKNOWN"
  }, {
    no: 1,
    name: "LENGTH_PREFIXED"
  }, {
    no: 2,
    name: "DELIMITED"
  }]);
  var en = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(en || {});
  xe.util.setEnumType(en, "google.protobuf.FeatureSet.JsonFormat", [{
    no: 0,
    name: "JSON_FORMAT_UNKNOWN"
  }, {
    no: 1,
    name: "ALLOW"
  }, {
    no: 2,
    name: "LEGACY_BEST_EFFORT"
  }]);
  const tn = class e extends g {
    constructor(e) {
      super(), this.defaults = [], xe.util.initPartial(e, this);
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
  tn.runtime = xe, tn.typeName = "google.protobuf.FeatureSetDefaults", tn.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "defaults",
    kind: "message",
    T: rn,
    repeated: !0
  }, {
    no: 4,
    name: "minimum_edition",
    kind: "enum",
    T: xe.getEnumType(Ye),
    opt: !0
  }, {
    no: 5,
    name: "maximum_edition",
    kind: "enum",
    T: xe.getEnumType(Ye),
    opt: !0
  }]);
  const nn = class e extends g {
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
  nn.runtime = xe, nn.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", nn.fields = xe.util.newFieldList(() => [{
    no: 3,
    name: "edition",
    kind: "enum",
    T: xe.getEnumType(Ye),
    opt: !0
  }, {
    no: 4,
    name: "overridable_features",
    kind: "message",
    T: Xt,
    opt: !0
  }, {
    no: 5,
    name: "fixed_features",
    kind: "message",
    T: Xt,
    opt: !0
  }]);
  let rn = nn;
  const on = class e extends g {
    constructor(e) {
      super(), this.location = [], xe.util.initPartial(e, this);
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
  on.runtime = xe, on.typeName = "google.protobuf.SourceCodeInfo", on.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "location",
    kind: "message",
    T: ln,
    repeated: !0
  }]);
  let an = on;
  const sn = class e extends g {
    constructor(e) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], xe.util.initPartial(e, this);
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
  sn.runtime = xe, sn.typeName = "google.protobuf.SourceCodeInfo.Location", sn.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 5,
    repeated: !0,
    packed: !0
  }, {
    no: 2,
    name: "span",
    kind: "scalar",
    T: 5,
    repeated: !0,
    packed: !0
  }, {
    no: 3,
    name: "leading_comments",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "trailing_comments",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "leading_detached_comments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  let ln = sn;
  const un = class e extends g {
    constructor(e) {
      super(), this.annotation = [], xe.util.initPartial(e, this);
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
  un.runtime = xe, un.typeName = "google.protobuf.GeneratedCodeInfo", un.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "annotation",
    kind: "message",
    T: pn,
    repeated: !0
  }]);
  let cn = un;
  const mn = class e extends g {
    constructor(e) {
      super(), this.path = [], xe.util.initPartial(e, this);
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
  mn.runtime = xe, mn.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", mn.fields = xe.util.newFieldList(() => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 5,
    repeated: !0,
    packed: !0
  }, {
    no: 2,
    name: "source_file",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "begin",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "end",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "semantic",
    kind: "enum",
    T: xe.getEnumType(dn),
    opt: !0
  }]);
  let pn = mn;
  var dn = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(dn || {});
  xe.util.setEnumType(dn, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
    no: 0,
    name: "NONE"
  }, {
    no: 1,
    name: "SET"
  }, {
    no: 2,
    name: "ALIAS"
  }]);
  rt.DOUBLE, v.DOUBLE, rt.FLOAT, v.FLOAT, rt.INT64, v.INT64, rt.UINT64, v.UINT64, rt.INT32, v.INT32, rt.FIXED64, v.FIXED64, rt.FIXED32, v.FIXED32, rt.BOOL, v.BOOL, rt.STRING, v.STRING, rt.GROUP, rt.MESSAGE, rt.BYTES, v.BYTES, rt.UINT32, v.UINT32, rt.ENUM, rt.SFIXED32, v.SFIXED32, rt.SFIXED64, v.SFIXED64, rt.SINT32, v.SINT32, rt.SINT64, v.SINT64;
  const fn = class e extends g {
    constructor(e) {
      super(), this.seconds = k.zero, this.nanos = 0, Me.util.initPartial(e, this);
    }
    fromJson(e, t) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${Me.json.debug(e)}`);
      const n = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!n) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const r = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
      if (Number.isNaN(r)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = k.parse(r / 1e3), this.nanos = 0, n[7] && (this.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9), this;
    }
    toJson(e) {
      const t = 1e3 * Number(this.seconds);
      if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
      let n = "Z";
      if (this.nanos > 0) {
        const e = (this.nanos + 1e9).toString().substring(1);
        n = "000000" === e.substring(3) ? "." + e.substring(0, 3) + "Z" : "000" === e.substring(6) ? "." + e.substring(0, 6) + "Z" : "." + e + "Z";
      }
      return new Date(t).toISOString().replace(".000Z", n);
    }
    toDate() {
      return new Date(1e3 * Number(this.seconds) + Math.ceil(this.nanos / 1e6));
    }
    static now() {
      return e.fromDate(new Date());
    }
    static fromDate(t) {
      const n = t.getTime();
      return new e({
        seconds: k.parse(Math.floor(n / 1e3)),
        nanos: n % 1e3 * 1e6
      });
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
  fn.runtime = Me, fn.typeName = "google.protobuf.Timestamp", fn.fields = Me.util.newFieldList(() => [{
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
  const Tn = class e extends g {
    constructor(e) {
      super(), this.seconds = k.zero, this.nanos = 0, Me.util.initPartial(e, this);
    }
    fromJson(e, t) {
      if ("string" != typeof e) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Me.json.debug(e)}`);
      const n = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
      if (null === n) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Me.json.debug(e)}`);
      const r = Number(n[1]);
      if (r > 315576e6 || r < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${Me.json.debug(e)}`);
      if (this.seconds = k.parse(r), "string" == typeof n[2]) {
        const e = n[2] + "0".repeat(9 - n[2].length);
        this.nanos = parseInt(e), (r < 0 || Object.is(r, -0)) && (this.nanos = -this.nanos);
      }
      return this;
    }
    toJson(e) {
      if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
      let t = this.seconds.toString();
      if (0 !== this.nanos) {
        let e = Math.abs(this.nanos).toString();
        e = "0".repeat(9 - e.length) + e, "000000" === e.substring(3) ? e = e.substring(0, 3) : "000" === e.substring(6) && (e = e.substring(0, 6)), t += "." + e, this.nanos < 0 && 0 == Number(this.seconds) && (t = "-" + t);
      }
      return t + "s";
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
  Tn.runtime = Me, Tn.typeName = "google.protobuf.Duration", Tn.fields = Me.util.newFieldList(() => [{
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
  const gn = class e extends g {
    constructor(e) {
      super(), this.typeUrl = "", this.value = new Uint8Array(0), Me.util.initPartial(e, this);
    }
    toJson(e) {
      if ("" === this.typeUrl) return {};
      const t = this.typeUrlToName(this.typeUrl),
        n = e?.typeRegistry?.findMessage(t);
      if (!n) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
      let r = n.fromBinary(this.value).toJson(e);
      return (t.startsWith("google.protobuf.") || null === r || Array.isArray(r) || "object" != typeof r) && (r = {
        value: r
      }), r["@type"] = this.typeUrl, r;
    }
    fromJson(e, t) {
      if (null === e || Array.isArray(e) || "object" != typeof e) throw new Error("cannot decode message google.protobuf.Any from JSON: expected object but got " + (null === e ? "null" : Array.isArray(e) ? "array" : typeof e));
      if (0 == Object.keys(e).length) return this;
      const n = e["@type"];
      if ("string" != typeof n || "" == n) throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
      const r = this.typeUrlToName(n),
        o = t?.typeRegistry?.findMessage(r);
      if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${n} is not in the type registry`);
      let a;
      if (r.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) a = o.fromJson(e.value, t);else {
        const n = Object.assign({}, e);
        delete n["@type"], a = o.fromJson(n, t);
      }
      return this.packFrom(a), this;
    }
    packFrom(e) {
      this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
    }
    unpackTo(e) {
      return !!this.is(e.getType()) && (e.fromBinary(this.value), !0);
    }
    unpack(e) {
      if ("" === this.typeUrl) return;
      const t = e.findMessage(this.typeUrlToName(this.typeUrl));
      return t ? t.fromBinary(this.value) : void 0;
    }
    is(e) {
      if ("" === this.typeUrl) return !1;
      const t = this.typeUrlToName(this.typeUrl);
      let n = "";
      return n = "string" == typeof e ? e : e.typeName, t === n;
    }
    typeNameToUrl(e) {
      return `type.googleapis.com/${e}`;
    }
    typeUrlToName(e) {
      if (!e.length) throw new Error(`invalid type url: ${e}`);
      const t = e.lastIndexOf("/"),
        n = t >= 0 ? e.substring(t + 1) : e;
      if (!n.length) throw new Error(`invalid type url: ${e}`);
      return n;
    }
    static pack(t) {
      const n = new e();
      return n.packFrom(t), n;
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
  gn.runtime = Me, gn.typeName = "google.protobuf.Any", gn.fields = Me.util.newFieldList(() => [{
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
  let En = gn;
  const yn = class e extends g {
    constructor(e) {
      super(), Me.util.initPartial(e, this);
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
  yn.runtime = Me, yn.typeName = "google.protobuf.Empty", yn.fields = Me.util.newFieldList(() => []);
  const hn = class e extends g {
    constructor(e) {
      super(), this.paths = [], Me.util.initPartial(e, this);
    }
    toJson(e) {
      return this.paths.map(e => {
        if (e.match(/_[0-9]?_/g) || e.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + e + '" is irreversible');
        return function (e) {
          let t = !1;
          const n = [];
          for (let r = 0; r < e.length; r++) {
            let o = e.charAt(r);
            switch (o) {
              case "_":
                t = !0;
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
                n.push(o), t = !1;
                break;
              default:
                t && (t = !1, o = o.toUpperCase()), n.push(o);
            }
          }
          return n.join("");
        }(e);
      }).join(",");
    }
    fromJson(e, t) {
      if ("string" != typeof e) throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + Me.json.debug(e));
      if ("" === e) return this;
      return this.paths = e.split(",").map((function (e) {
        if (e.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
        const t = e.replace(/[A-Z]/g, e => "_" + e.toLowerCase());
        return "_" === t[0] ? t.substring(1) : t;
      })), this;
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
  hn.runtime = Me, hn.typeName = "google.protobuf.FieldMask", hn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]);
  var Nn = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(Nn || {});
  Me.util.setEnumType(Nn, "google.protobuf.NullValue", [{
    no: 0,
    name: "NULL_VALUE"
  }]);
  const _n = class e extends g {
    constructor(e) {
      super(), this.fields = {}, Me.util.initPartial(e, this);
    }
    toJson(e) {
      const t = {};
      for (const [n, r] of Object.entries(this.fields)) t[n] = r.toJson(e);
      return t;
    }
    fromJson(e, t) {
      if ("object" != typeof e || null == e || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + Me.json.debug(e));
      for (const [t, n] of Object.entries(e)) this.fields[t] = wn.fromJson(n);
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
  _n.runtime = Me, _n.typeName = "google.protobuf.Struct", _n.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "fields",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: wn
    }
  }]);
  let In = _n;
  const Sn = class e extends g {
    constructor(e) {
      super(), this.kind = {
        case: void 0
      }, Me.util.initPartial(e, this);
    }
    toJson(e) {
      switch (this.kind.case) {
        case "nullValue":
          return null;
        case "numberValue":
          if (!Number.isFinite(this.kind.value)) throw new Error("google.protobuf.Value cannot be NaN or Infinity");
          return this.kind.value;
        case "boolValue":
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
    fromJson(e, t) {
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
          null === e ? this.kind = {
            case: "nullValue",
            value: 0
          } : Array.isArray(e) ? this.kind = {
            case: "listValue",
            value: bn.fromJson(e)
          } : this.kind = {
            case: "structValue",
            value: In.fromJson(e)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + Me.json.debug(e));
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
  Sn.runtime = Me, Sn.typeName = "google.protobuf.Value", Sn.fields = Me.util.newFieldList(() => [{
    no: 1,
    name: "null_value",
    kind: "enum",
    T: Me.getEnumType(Nn),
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
    T: In,
    oneof: "kind"
  }, {
    no: 6,
    name: "list_value",
    kind: "message",
    T: bn,
    oneof: "kind"
  }]);
  let wn = Sn;