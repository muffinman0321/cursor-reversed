var YOe = $R,
  zR = class Yk extends be {
    constructor(n) {
      super(), this.uninterpretedOption = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Yk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Yk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Yk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Yk, n, a);
    }
  };
zR.runtime = F, zR.typeName = "google.protobuf.EnumValueOptions", zR.fields = F.util.newFieldList(() => [{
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
  T: ss,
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
  T: Y7,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}]);
var jOe = zR,
  YR = class jk extends be {
    constructor(n) {
      super(), this.uninterpretedOption = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new jk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new jk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new jk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(jk, n, a);
    }
  };
YR.runtime = F, YR.typeName = "google.protobuf.ServiceOptions", YR.fields = F.util.newFieldList(() => [{
  no: 34,
  name: "features",
  kind: "message",
  T: ss,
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
  T: xo,
  repeated: !0
}]);
var XOe = YR,
  jR = class Xk extends be {
    constructor(n) {
      super(), this.uninterpretedOption = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Xk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Xk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Xk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Xk, n, a);
    }
  };
jR.runtime = F, jR.typeName = "google.protobuf.MethodOptions", jR.fields = F.util.newFieldList(() => [{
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
  T: F.getEnumType(XP),
  opt: !0,
  default: 0
}, {
  no: 35,
  name: "features",
  kind: "message",
  T: ss,
  opt: !0
}, {
  no: 999,
  name: "uninterpreted_option",
  kind: "message",
  T: xo,
  repeated: !0
}]);
var JOe = jR,
  XP = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(XP || {});
F.util.setEnumType(XP, "google.protobuf.MethodOptions.IdempotencyLevel", [{
  no: 0,
  name: "IDEMPOTENCY_UNKNOWN"
}, {
  no: 1,
  name: "NO_SIDE_EFFECTS"
}, {
  no: 2,
  name: "IDEMPOTENT"
}]);
var XR = class Jk extends be {
  constructor(n) {
    super(), this.name = [], F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new Jk().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Jk().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Jk().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(Jk, n, a);
  }
};
XR.runtime = F, XR.typeName = "google.protobuf.UninterpretedOption", XR.fields = F.util.newFieldList(() => [{
  no: 2,
  name: "name",
  kind: "message",
  T: QOe,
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
var xo = XR,
  JR = class Qk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Qk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Qk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Qk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Qk, n, a);
    }
  };
JR.runtime = F, JR.typeName = "google.protobuf.UninterpretedOption.NamePart", JR.fields = F.util.newFieldList(() => [{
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
var QOe = JR,
  QR = class Zk extends be {
    constructor(n) {
      super(), F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new Zk().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new Zk().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new Zk().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(Zk, n, a);
    }
  };
QR.runtime = F, QR.typeName = "google.protobuf.FeatureSet", QR.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "field_presence",
  kind: "enum",
  T: F.getEnumType(JP),
  opt: !0
}, {
  no: 2,
  name: "enum_type",
  kind: "enum",
  T: F.getEnumType(QP),
  opt: !0
}, {
  no: 3,
  name: "repeated_field_encoding",
  kind: "enum",
  T: F.getEnumType(ZP),
  opt: !0
}, {
  no: 4,
  name: "utf8_validation",
  kind: "enum",
  T: F.getEnumType(eb),
  opt: !0
}, {
  no: 5,
  name: "message_encoding",
  kind: "enum",
  T: F.getEnumType(nb),
  opt: !0
}, {
  no: 6,
  name: "json_format",
  kind: "enum",
  T: F.getEnumType(ab),
  opt: !0
}]);
var ss = QR,
  JP = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(JP || {});
F.util.setEnumType(JP, "google.protobuf.FeatureSet.FieldPresence", [{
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
var QP = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(QP || {});
F.util.setEnumType(QP, "google.protobuf.FeatureSet.EnumType", [{
  no: 0,
  name: "ENUM_TYPE_UNKNOWN"
}, {
  no: 1,
  name: "OPEN"
}, {
  no: 2,
  name: "CLOSED"
}]);
var ZP = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(ZP || {});
F.util.setEnumType(ZP, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
  no: 0,
  name: "REPEATED_FIELD_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "PACKED"
}, {
  no: 2,
  name: "EXPANDED"
}]);
var eb = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(eb || {});
F.util.setEnumType(eb, "google.protobuf.FeatureSet.Utf8Validation", [{
  no: 0,
  name: "UTF8_VALIDATION_UNKNOWN"
}, {
  no: 2,
  name: "VERIFY"
}, {
  no: 3,
  name: "NONE"
}]);
var nb = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(nb || {});
F.util.setEnumType(nb, "google.protobuf.FeatureSet.MessageEncoding", [{
  no: 0,
  name: "MESSAGE_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "LENGTH_PREFIXED"
}, {
  no: 2,
  name: "DELIMITED"
}]);
var ab = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(ab || {});
F.util.setEnumType(ab, "google.protobuf.FeatureSet.JsonFormat", [{
  no: 0,
  name: "JSON_FORMAT_UNKNOWN"
}, {
  no: 1,
  name: "ALLOW"
}, {
  no: 2,
  name: "LEGACY_BEST_EFFORT"
}]);
var tb = class ev extends be {
  constructor(n) {
    super(), this.defaults = [], F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new ev().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new ev().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new ev().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(ev, n, a);
  }
};
tb.runtime = F, tb.typeName = "google.protobuf.FeatureSetDefaults", tb.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "defaults",
  kind: "message",
  T: ZOe,
  repeated: !0
}, {
  no: 4,
  name: "minimum_edition",
  kind: "enum",
  T: F.getEnumType($s),
  opt: !0
}, {
  no: 5,
  name: "maximum_edition",
  kind: "enum",
  T: F.getEnumType($s),
  opt: !0
}]);
var ZR = class nv extends be {
  constructor(n) {
    super(), F.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new nv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new nv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new nv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return F.util.equals(nv, n, a);
  }
};
ZR.runtime = F, ZR.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", ZR.fields = F.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: F.getEnumType($s),
  opt: !0
}, {
  no: 4,
  name: "overridable_features",
  kind: "message",
  T: ss,
  opt: !0
}, {
  no: 5,
  name: "fixed_features",
  kind: "message",
  T: ss,
  opt: !0
}]);
var ZOe = ZR,
  eS = class av extends be {
    constructor(n) {
      super(), this.location = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new av().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new av().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new av().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(av, n, a);
    }
  };
eS.runtime = F, eS.typeName = "google.protobuf.SourceCodeInfo", eS.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "location",
  kind: "message",
  T: nPe,
  repeated: !0
}]);
var ePe = eS,
  nS = class tv extends be {
    constructor(n) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new tv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new tv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new tv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(tv, n, a);
    }
  };
nS.runtime = F, nS.typeName = "google.protobuf.SourceCodeInfo.Location", nS.fields = F.util.newFieldList(() => [{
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
var nPe = nS,
  aS = class rv extends be {
    constructor(n) {
      super(), this.annotation = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new rv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new rv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new rv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(rv, n, a);
    }
  };
aS.runtime = F, aS.typeName = "google.protobuf.GeneratedCodeInfo", aS.fields = F.util.newFieldList(() => [{
  no: 1,
  name: "annotation",
  kind: "message",
  T: tPe,
  repeated: !0
}]);
var aPe = aS,
  tS = class sv extends be {
    constructor(n) {
      super(), this.path = [], F.util.initPartial(n, this);
    }
    static fromBinary(n, a) {
      return new sv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new sv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new sv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return F.util.equals(sv, n, a);
    }
  };
tS.runtime = F, tS.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", tS.fields = F.util.newFieldList(() => [{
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
  T: F.getEnumType(rb),
  opt: !0
}]);
var tPe = tS,
  rb = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(rb || {});
F.util.setEnumType(rb, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
  no: 0,
  name: "NONE"
}, {
  no: 1,
  name: "SET"
}, {
  no: 2,
  name: "ALIAS"
}]), T(), T();
var Nkt = {
  [Oa.DOUBLE]: ae.DOUBLE,
  [Oa.FLOAT]: ae.FLOAT,
  [Oa.INT64]: ae.INT64,
  [Oa.UINT64]: ae.UINT64,
  [Oa.INT32]: ae.INT32,
  [Oa.FIXED64]: ae.FIXED64,
  [Oa.FIXED32]: ae.FIXED32,
  [Oa.BOOL]: ae.BOOL,
  [Oa.STRING]: ae.STRING,
  [Oa.GROUP]: void 0,
  [Oa.MESSAGE]: void 0,
  [Oa.BYTES]: ae.BYTES,
  [Oa.UINT32]: ae.UINT32,
  [Oa.ENUM]: void 0,
  [Oa.SFIXED32]: ae.SFIXED32,
  [Oa.SFIXED64]: ae.SFIXED64,
  [Oa.SINT32]: ae.SINT32,
  [Oa.SINT64]: ae.SINT64
};
T(), T(), T();
var rS = class hc extends be {
  constructor(n) {
    super(), this.seconds = wa.zero, this.nanos = 0, t.util.initPartial(n, this);
  }
  fromJson(n, a) {
    if (typeof n != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${t.json.debug(n)}`);
    const r = n.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
    if (!r) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
    const s = Date.parse(r[1] + "-" + r[2] + "-" + r[3] + "T" + r[4] + ":" + r[5] + ":" + r[6] + (r[8] ? r[8] : "Z"));
    if (Number.isNaN(s)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
    if (s < Date.parse("0001-01-01T00:00:00Z") || s > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
    return this.seconds = wa.parse(s / 1e3), this.nanos = 0, r[7] && (this.nanos = parseInt("1" + r[7] + "0".repeat(9 - r[7].length)) - 1e9), this;
  }
  toJson(n) {
    const a = Number(this.seconds) * 1e3;
    if (a < Date.parse("0001-01-01T00:00:00Z") || a > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
    if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
    let r = "Z";
    if (this.nanos > 0) {
      const s = (this.nanos + 1e9).toString().substring(1);
      s.substring(3) === "000000" ? r = "." + s.substring(0, 3) + "Z" : s.substring(6) === "000" ? r = "." + s.substring(0, 6) + "Z" : r = "." + s + "Z";
    }
    return new Date(a).toISOString().replace(".000Z", r);
  }
  toDate() {
    return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
  }
  static now() {
    return hc.fromDate(new Date());
  }
  static fromDate(n) {
    const a = n.getTime();
    return new hc({
      seconds: wa.parse(Math.floor(a / 1e3)),
      nanos: a % 1e3 * 1e6
    });
  }
  static fromBinary(n, a) {
    return new hc().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new hc().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new hc().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(hc, n, a);
  }
};
rS.runtime = t, rS.typeName = "google.protobuf.Timestamp", rS.fields = t.util.newFieldList(() => [{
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
var D = rS;
T();
var sS = class ov extends be {
  constructor(n) {
    super(), this.seconds = wa.zero, this.nanos = 0, t.util.initPartial(n, this);
  }
  fromJson(n, a) {
    if (typeof n != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${t.json.debug(n)}`);
    const r = n.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
    if (r === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${t.json.debug(n)}`);
    const s = Number(r[1]);
    if (s > 315576e6 || s < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${t.json.debug(n)}`);
    if (this.seconds = wa.parse(s), typeof r[2] == "string") {
      const o = r[2] + "0".repeat(9 - r[2].length);
      this.nanos = parseInt(o), (s < 0 || Object.is(s, -0)) && (this.nanos = -this.nanos);
    }
    return this;
  }
  toJson(n) {
    if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
    let a = this.seconds.toString();
    if (this.nanos !== 0) {
      let r = Math.abs(this.nanos).toString();
      r = "0".repeat(9 - r.length) + r, r.substring(3) === "000000" ? r = r.substring(0, 3) : r.substring(6) === "000" && (r = r.substring(0, 6)), a += "." + r, this.nanos < 0 && Number(this.seconds) == 0 && (a = "-" + a);
    }
    return a + "s";
  }
  static fromBinary(n, a) {
    return new ov().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new ov().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new ov().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(ov, n, a);
  }
};
sS.runtime = t, sS.typeName = "google.protobuf.Duration", sS.fields = t.util.newFieldList(() => [{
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
var oS = sS;
T();
var iS = class rp extends be {
  constructor(n) {
    super(), this.typeUrl = "", this.value = new Uint8Array(0), t.util.initPartial(n, this);
  }
  toJson(n) {
    if (this.typeUrl === "") return {};
    const a = this.typeUrlToName(this.typeUrl),
      r = n?.typeRegistry?.findMessage(a);
    if (!r) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
    let o = r.fromBinary(this.value).toJson(n);
    return (a.startsWith("google.protobuf.") || o === null || Array.isArray(o) || typeof o != "object") && (o = {
      value: o
    }), o["@type"] = this.typeUrl, o;
  }
  fromJson(n, a) {
    if (n === null || Array.isArray(n) || typeof n != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${n === null ? "null" : Array.isArray(n) ? "array" : typeof n}`);
    if (Object.keys(n).length == 0) return this;
    const r = n["@type"];
    if (typeof r != "string" || r == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
    const s = this.typeUrlToName(r),
      o = a?.typeRegistry?.findMessage(s);
    if (!o) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${r} is not in the type registry`);
    let i;
    if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(n, "value")) i = o.fromJson(n.value, a);else {
      const l = Object.assign({}, n);
      delete l["@type"], i = o.fromJson(l, a);
    }
    return this.packFrom(i), this;
  }
  packFrom(n) {
    this.value = n.toBinary(), this.typeUrl = this.typeNameToUrl(n.getType().typeName);
  }
  unpackTo(n) {
    return this.is(n.getType()) ? (n.fromBinary(this.value), !0) : !1;
  }
  unpack(n) {
    if (this.typeUrl === "") return;
    const a = n.findMessage(this.typeUrlToName(this.typeUrl));
    if (a) return a.fromBinary(this.value);
  }
  is(n) {
    if (this.typeUrl === "") return !1;
    const a = this.typeUrlToName(this.typeUrl);
    let r = "";
    return typeof n == "string" ? r = n : r = n.typeName, a === r;
  }
  typeNameToUrl(n) {
    return `type.googleapis.com/${n}`;
  }
  typeUrlToName(n) {
    if (!n.length) throw new Error(`invalid type url: ${n}`);
    const a = n.lastIndexOf("/"),
      r = a >= 0 ? n.substring(a + 1) : n;
    if (!r.length) throw new Error(`invalid type url: ${n}`);
    return r;
  }
  static pack(n) {
    const a = new rp();
    return a.packFrom(n), a;
  }
  static fromBinary(n, a) {
    return new rp().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new rp().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new rp().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(rp, n, a);
  }
};
iS.runtime = t, iS.typeName = "google.protobuf.Any", iS.fields = t.util.newFieldList(() => [{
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
var j7 = iS;
T();
var lS = class iv extends be {
  constructor(n) {
    super(), t.util.initPartial(n, this);
  }
  static fromBinary(n, a) {
    return new iv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new iv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new iv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(iv, n, a);
  }
};
lS.runtime = t, lS.typeName = "google.protobuf.Empty", lS.fields = t.util.newFieldList(() => []);
var aa = lS;
T();
var sb = class lv extends be {
  constructor(n) {
    super(), this.paths = [], t.util.initPartial(n, this);
  }
  toJson(n) {
    function a(r) {
      let s = !1;
      const o = [];
      for (let i = 0; i < r.length; i++) {
        let l = r.charAt(i);
        switch (l) {
          case "_":
            s = !0;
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
            o.push(l), s = !1;
            break;
          default:
            s && (s = !1, l = l.toUpperCase()), o.push(l);
            break;
        }
      }
      return o.join("");
    }
    return this.paths.map(r => {
      if (r.match(/_[0-9]?_/g) || r.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + r + '" is irreversible');
      return a(r);
    }).join(",");
  }
  fromJson(n, a) {
    if (typeof n != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + t.json.debug(n));
    if (n === "") return this;
    function r(s) {
      if (s.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
      const o = s.replace(/[A-Z]/g, i => "_" + i.toLowerCase());
      return o[0] === "_" ? o.substring(1) : o;
    }
    return this.paths = n.split(",").map(r), this;
  }
  static fromBinary(n, a) {
    return new lv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new lv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new lv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(lv, n, a);
  }
};
sb.runtime = t, sb.typeName = "google.protobuf.FieldMask", sb.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "paths",
  kind: "scalar",
  T: 9,
  repeated: !0
}]), T();
var mS = (e => (e[e.NULL_VALUE = 0] = "NULL_VALUE", e))(mS || {});
t.util.setEnumType(mS, "google.protobuf.NullValue", [{
  no: 0,
  name: "NULL_VALUE"
}]);
var cS = class mv extends be {
  constructor(n) {
    super(), this.fields = {}, t.util.initPartial(n, this);
  }
  toJson(n) {
    const a = {};
    for (const [r, s] of Object.entries(this.fields)) a[r] = s.toJson(n);
    return a;
  }
  fromJson(n, a) {
    if (typeof n != "object" || n == null || Array.isArray(n)) throw new Error("cannot decode google.protobuf.Struct from JSON " + t.json.debug(n));
    for (const [r, s] of Object.entries(n)) this.fields[r] = Zt.fromJson(s);
    return this;
  }
  static fromBinary(n, a) {
    return new mv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new mv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new mv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(mv, n, a);
  }
};
cS.runtime = t, cS.typeName = "google.protobuf.Struct", cS.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "fields",
  kind: "map",
  K: 9,
  V: {
    kind: "message",
    T: Zt
  }
}]);
var ge = cS,
  dS = class cv extends be {
    constructor(n) {
      super(), this.kind = {
        case: void 0
      }, t.util.initPartial(n, this);
    }
    toJson(n) {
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
            ...n,
            emitDefaultValues: !0
          });
      }
      throw new Error("google.protobuf.Value must have a value");
    }
    fromJson(n, a) {
      switch (typeof n) {
        case "number":
          this.kind = {
            case: "numberValue",
            value: n
          };
          break;
        case "string":
          this.kind = {
            case: "stringValue",
            value: n
          };
          break;
        case "boolean":
          this.kind = {
            case: "boolValue",
            value: n
          };
          break;
        case "object":
          n === null ? this.kind = {
            case: "nullValue",
            value: 0
          } : Array.isArray(n) ? this.kind = {
            case: "listValue",
            value: X7.fromJson(n)
          } : this.kind = {
            case: "structValue",
            value: ge.fromJson(n)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + t.json.debug(n));
      }
      return this;
    }
    static fromBinary(n, a) {
      return new cv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new cv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new cv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return t.util.equals(cv, n, a);
    }
  };
dS.runtime = t, dS.typeName = "google.protobuf.Value", dS.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "null_value",
  kind: "enum",
  T: t.getEnumType(mS),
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
  T: ge,
  oneof: "kind"
}, {
  no: 6,
  name: "list_value",
  kind: "message",
  T: X7,
  oneof: "kind"
}]);
var Zt = dS,
  uS = class dv extends be {
    constructor(n) {
      super(), this.values = [], t.util.initPartial(n, this);
    }
    toJson(n) {
      return this.values.map(a => a.toJson());
    }
    fromJson(n, a) {
      if (!Array.isArray(n)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + t.json.debug(n));
      for (let r of n) this.values.push(Zt.fromJson(r));
      return this;
    }
    static fromBinary(n, a) {
      return new dv().fromBinary(n, a);
    }
    static fromJson(n, a) {
      return new dv().fromJson(n, a);
    }
    static fromJsonString(n, a) {
      return new dv().fromJsonString(n, a);
    }
    static equals(n, a) {
      return t.util.equals(dv, n, a);
    }
  };
uS.runtime = t, uS.typeName = "google.protobuf.ListValue", uS.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "values",
  kind: "message",
  T: Zt,
  repeated: !0
}]);
var X7 = uS;
T();
var X_ = class uv extends be {
  constructor(n) {
    super(), this.value = 0, t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.DOUBLE, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.DOUBLE, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.DoubleValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new uv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new uv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new uv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(uv, n, a);
  }
};
X_.runtime = t, X_.typeName = "google.protobuf.DoubleValue", X_.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 1
}]), X_.fieldWrapper = {
  wrapField(e) {
    return new X_({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var J_ = class pv extends be {
  constructor(n) {
    super(), this.value = 0, t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.FLOAT, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.FLOAT, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.FloatValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new pv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new pv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new pv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(pv, n, a);
  }
};
J_.runtime = t, J_.typeName = "google.protobuf.FloatValue", J_.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 2
}]), J_.fieldWrapper = {
  wrapField(e) {
    return new J_({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Q_ = class _v extends be {
  constructor(n) {
    super(), this.value = wa.zero, t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.INT64, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.INT64, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.Int64Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new _v().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new _v().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new _v().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(_v, n, a);
  }
};
Q_.runtime = t, Q_.typeName = "google.protobuf.Int64Value", Q_.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 3
}]), Q_.fieldWrapper = {
  wrapField(e) {
    return new Q_({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var Z_ = class Tv extends be {
  constructor(n) {
    super(), this.value = wa.zero, t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.UINT64, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.UINT64, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.UInt64Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new Tv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new Tv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new Tv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(Tv, n, a);
  }
};
Z_.runtime = t, Z_.typeName = "google.protobuf.UInt64Value", Z_.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 4
}]), Z_.fieldWrapper = {
  wrapField(e) {
    return new Z_({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var eT = class gv extends be {
  constructor(n) {
    super(), this.value = 0, t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.INT32, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.INT32, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.Int32Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new gv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new gv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new gv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(gv, n, a);
  }
};
eT.runtime = t, eT.typeName = "google.protobuf.Int32Value", eT.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 5
}]), eT.fieldWrapper = {
  wrapField(e) {
    return new eT({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var nT = class kv extends be {
  constructor(n) {
    super(), this.value = 0, t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.UINT32, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.UINT32, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.UInt32Value from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new kv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new kv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new kv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(kv, n, a);
  }
};
nT.runtime = t, nT.typeName = "google.protobuf.UInt32Value", nT.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 13
}]), nT.fieldWrapper = {
  wrapField(e) {
    return new nT({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var aT = class vv extends be {
  constructor(n) {
    super(), this.value = !1, t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.BOOL, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.BOOL, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.BoolValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new vv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new vv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new vv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(vv, n, a);
  }
};
aT.runtime = t, aT.typeName = "google.protobuf.BoolValue", aT.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 8
}]), aT.fieldWrapper = {
  wrapField(e) {
    return new aT({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};
var tT = class hv extends be {
  constructor(n) {
    super(), this.value = "", t.util.initPartial(n, this);
  }
  toJson(n) {
    return t.json.writeScalar(ae.STRING, this.value, !0);
  }
  fromJson(n, a) {
    try {
      this.value = t.json.readScalar(ae.STRING, n);
    } catch (r) {
      let s = 'cannot decode message google.protobuf.StringValue from JSON"';
      throw r instanceof Error && r.message.length > 0 && (s += `: ${r.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(n, a) {
    return new hv().fromBinary(n, a);
  }
  static fromJson(n, a) {
    return new hv().fromJson(n, a);
  }
  static fromJsonString(n, a) {
    return new hv().fromJsonString(n, a);
  }
  static equals(n, a) {
    return t.util.equals(hv, n, a);
  }
};
tT.runtime = t, tT.typeName = "google.protobuf.StringValue", tT.fields = t.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 9
}]), tT.fieldWrapper = {
  wrapField(e) {
    return new tT({
      value: e
    });
  },
  unwrapField(e) {
    return e.value;
  }
};