var UninterpretedOption_NamePart = _UninterpretedOption_NamePart,
  _FeatureSet = class fe extends Message {
    constructor(e) {
      super(), proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new fe().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new fe().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new fe().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(fe, e, t);
    }
  };
_FeatureSet.runtime = proto2, _FeatureSet.typeName = "google.protobuf.FeatureSet", _FeatureSet.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "field_presence",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_FieldPresence),
  opt: !0
}, {
  no: 2,
  name: "enum_type",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_EnumType),
  opt: !0
}, {
  no: 3,
  name: "repeated_field_encoding",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_RepeatedFieldEncoding),
  opt: !0
}, {
  no: 4,
  name: "utf8_validation",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_Utf8Validation),
  opt: !0
}, {
  no: 5,
  name: "message_encoding",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_MessageEncoding),
  opt: !0
}, {
  no: 6,
  name: "json_format",
  kind: "enum",
  T: proto2.getEnumType(FeatureSet_JsonFormat),
  opt: !0
}]);
var FeatureSet = _FeatureSet,
  FeatureSet_FieldPresence = (n => (n[n.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", n[n.EXPLICIT = 1] = "EXPLICIT", n[n.IMPLICIT = 2] = "IMPLICIT", n[n.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", n))(FeatureSet_FieldPresence || {});
proto2.util.setEnumType(FeatureSet_FieldPresence, "google.protobuf.FeatureSet.FieldPresence", [{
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
var FeatureSet_EnumType = (n => (n[n.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", n[n.OPEN = 1] = "OPEN", n[n.CLOSED = 2] = "CLOSED", n))(FeatureSet_EnumType || {});
proto2.util.setEnumType(FeatureSet_EnumType, "google.protobuf.FeatureSet.EnumType", [{
  no: 0,
  name: "ENUM_TYPE_UNKNOWN"
}, {
  no: 1,
  name: "OPEN"
}, {
  no: 2,
  name: "CLOSED"
}]);
var FeatureSet_RepeatedFieldEncoding = (n => (n[n.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", n[n.PACKED = 1] = "PACKED", n[n.EXPANDED = 2] = "EXPANDED", n))(FeatureSet_RepeatedFieldEncoding || {});
proto2.util.setEnumType(FeatureSet_RepeatedFieldEncoding, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
  no: 0,
  name: "REPEATED_FIELD_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "PACKED"
}, {
  no: 2,
  name: "EXPANDED"
}]);
var FeatureSet_Utf8Validation = (n => (n[n.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", n[n.VERIFY = 2] = "VERIFY", n[n.NONE = 3] = "NONE", n))(FeatureSet_Utf8Validation || {});
proto2.util.setEnumType(FeatureSet_Utf8Validation, "google.protobuf.FeatureSet.Utf8Validation", [{
  no: 0,
  name: "UTF8_VALIDATION_UNKNOWN"
}, {
  no: 2,
  name: "VERIFY"
}, {
  no: 3,
  name: "NONE"
}]);
var FeatureSet_MessageEncoding = (n => (n[n.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", n[n.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", n[n.DELIMITED = 2] = "DELIMITED", n))(FeatureSet_MessageEncoding || {});
proto2.util.setEnumType(FeatureSet_MessageEncoding, "google.protobuf.FeatureSet.MessageEncoding", [{
  no: 0,
  name: "MESSAGE_ENCODING_UNKNOWN"
}, {
  no: 1,
  name: "LENGTH_PREFIXED"
}, {
  no: 2,
  name: "DELIMITED"
}]);
var FeatureSet_JsonFormat = (n => (n[n.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", n[n.ALLOW = 1] = "ALLOW", n[n.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", n))(FeatureSet_JsonFormat || {});
proto2.util.setEnumType(FeatureSet_JsonFormat, "google.protobuf.FeatureSet.JsonFormat", [{
  no: 0,
  name: "JSON_FORMAT_UNKNOWN"
}, {
  no: 1,
  name: "ALLOW"
}, {
  no: 2,
  name: "LEGACY_BEST_EFFORT"
}]);
var _FeatureSetDefaults = class he extends Message {
  constructor(e) {
    super(), this.defaults = [], proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new he().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new he().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new he().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(he, e, t);
  }
};
_FeatureSetDefaults.runtime = proto2, _FeatureSetDefaults.typeName = "google.protobuf.FeatureSetDefaults", _FeatureSetDefaults.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "defaults",
  kind: "message",
  T: FeatureSetDefaults_FeatureSetEditionDefault,
  repeated: !0
}, {
  no: 4,
  name: "minimum_edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 5,
  name: "maximum_edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}]);
var _FeatureSetDefaults_FeatureSetEditionDefault = class ke extends Message {
  constructor(e) {
    super(), proto2.util.initPartial(e, this);
  }
  static fromBinary(e, t) {
    return new ke().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new ke().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new ke().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto2.util.equals(ke, e, t);
  }
};
_FeatureSetDefaults_FeatureSetEditionDefault.runtime = proto2, _FeatureSetDefaults_FeatureSetEditionDefault.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", _FeatureSetDefaults_FeatureSetEditionDefault.fields = proto2.util.newFieldList(() => [{
  no: 3,
  name: "edition",
  kind: "enum",
  T: proto2.getEnumType(Edition),
  opt: !0
}, {
  no: 4,
  name: "overridable_features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}, {
  no: 5,
  name: "fixed_features",
  kind: "message",
  T: FeatureSet,
  opt: !0
}]);
var FeatureSetDefaults_FeatureSetEditionDefault = _FeatureSetDefaults_FeatureSetEditionDefault,
  _SourceCodeInfo = class _e extends Message {
    constructor(e) {
      super(), this.location = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new _e().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new _e().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new _e().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(_e, e, t);
    }
  };
_SourceCodeInfo.runtime = proto2, _SourceCodeInfo.typeName = "google.protobuf.SourceCodeInfo", _SourceCodeInfo.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "location",
  kind: "message",
  T: SourceCodeInfo_Location,
  repeated: !0
}]);
var SourceCodeInfo = _SourceCodeInfo,
  _SourceCodeInfo_Location = class ve extends Message {
    constructor(e) {
      super(), this.path = [], this.span = [], this.leadingDetachedComments = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ve().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ve().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ve().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(ve, e, t);
    }
  };
_SourceCodeInfo_Location.runtime = proto2, _SourceCodeInfo_Location.typeName = "google.protobuf.SourceCodeInfo.Location", _SourceCodeInfo_Location.fields = proto2.util.newFieldList(() => [{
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
var SourceCodeInfo_Location = _SourceCodeInfo_Location,
  _GeneratedCodeInfo = class Ee extends Message {
    constructor(e) {
      super(), this.annotation = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new Ee().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Ee().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Ee().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(Ee, e, t);
    }
  };
_GeneratedCodeInfo.runtime = proto2, _GeneratedCodeInfo.typeName = "google.protobuf.GeneratedCodeInfo", _GeneratedCodeInfo.fields = proto2.util.newFieldList(() => [{
  no: 1,
  name: "annotation",
  kind: "message",
  T: GeneratedCodeInfo_Annotation,
  repeated: !0
}]);
var GeneratedCodeInfo = _GeneratedCodeInfo,
  _GeneratedCodeInfo_Annotation = class ye extends Message {
    constructor(e) {
      super(), this.path = [], proto2.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new ye().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new ye().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new ye().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto2.util.equals(ye, e, t);
    }
  };
_GeneratedCodeInfo_Annotation.runtime = proto2, _GeneratedCodeInfo_Annotation.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", _GeneratedCodeInfo_Annotation.fields = proto2.util.newFieldList(() => [{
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
  T: proto2.getEnumType(GeneratedCodeInfo_Annotation_Semantic),
  opt: !0
}]);
var GeneratedCodeInfo_Annotation = _GeneratedCodeInfo_Annotation,
  GeneratedCodeInfo_Annotation_Semantic = (n => (n[n.NONE = 0] = "NONE", n[n.SET = 1] = "SET", n[n.ALIAS = 2] = "ALIAS", n))(GeneratedCodeInfo_Annotation_Semantic || {});
proto2.util.setEnumType(GeneratedCodeInfo_Annotation_Semantic, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
  no: 0,
  name: "NONE"
}, {
  no: 1,
  name: "SET"
}, {
  no: 2,
  name: "ALIAS"
}]);
var fieldTypeToScalarType = {
    [FieldDescriptorProto_Type.DOUBLE]: ScalarType.DOUBLE,
    [FieldDescriptorProto_Type.FLOAT]: ScalarType.FLOAT,
    [FieldDescriptorProto_Type.INT64]: ScalarType.INT64,
    [FieldDescriptorProto_Type.UINT64]: ScalarType.UINT64,
    [FieldDescriptorProto_Type.INT32]: ScalarType.INT32,
    [FieldDescriptorProto_Type.FIXED64]: ScalarType.FIXED64,
    [FieldDescriptorProto_Type.FIXED32]: ScalarType.FIXED32,
    [FieldDescriptorProto_Type.BOOL]: ScalarType.BOOL,
    [FieldDescriptorProto_Type.STRING]: ScalarType.STRING,
    [FieldDescriptorProto_Type.GROUP]: void 0,
    [FieldDescriptorProto_Type.MESSAGE]: void 0,
    [FieldDescriptorProto_Type.BYTES]: ScalarType.BYTES,
    [FieldDescriptorProto_Type.UINT32]: ScalarType.UINT32,
    [FieldDescriptorProto_Type.ENUM]: void 0,
    [FieldDescriptorProto_Type.SFIXED32]: ScalarType.SFIXED32,
    [FieldDescriptorProto_Type.SFIXED64]: ScalarType.SFIXED64,
    [FieldDescriptorProto_Type.SINT32]: ScalarType.SINT32,
    [FieldDescriptorProto_Type.SINT64]: ScalarType.SINT64
  },
  _Timestamp = class U extends Message {
    constructor(e) {
      super(), this.seconds = protoInt64.zero, this.nanos = 0, proto3.util.initPartial(e, this);
    }
    fromJson(e, t) {
      if (typeof e != "string") throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${proto3.json.debug(e)}`);
      const a = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
      if (!a) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      const s = Date.parse(a[1] + "-" + a[2] + "-" + a[3] + "T" + a[4] + ":" + a[5] + ":" + a[6] + (a[8] ? a[8] : "Z"));
      if (Number.isNaN(s)) throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
      if (s < Date.parse("0001-01-01T00:00:00Z") || s > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      return this.seconds = protoInt64.parse(s / 1e3), this.nanos = 0, a[7] && (this.nanos = parseInt("1" + a[7] + "0".repeat(9 - a[7].length)) - 1e9), this;
    }
    toJson(e) {
      const t = Number(this.seconds) * 1e3;
      if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z")) throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
      if (this.nanos < 0) throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
      let a = "Z";
      if (this.nanos > 0) {
        const s = (this.nanos + 1e9).toString().substring(1);
        s.substring(3) === "000000" ? a = "." + s.substring(0, 3) + "Z" : s.substring(6) === "000" ? a = "." + s.substring(0, 6) + "Z" : a = "." + s + "Z";
      }
      return new Date(t).toISOString().replace(".000Z", a);
    }
    toDate() {
      return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
    }
    static now() {
      return U.fromDate(new Date());
    }
    static fromDate(e) {
      const t = e.getTime();
      return new U({
        seconds: protoInt64.parse(Math.floor(t / 1e3)),
        nanos: t % 1e3 * 1e6
      });
    }
    static fromBinary(e, t) {
      return new U().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new U().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new U().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(U, e, t);
    }
  };
_Timestamp.runtime = proto3, _Timestamp.typeName = "google.protobuf.Timestamp", _Timestamp.fields = proto3.util.newFieldList(() => [{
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
var _Duration = class Se extends Message {
  constructor(e) {
    super(), this.seconds = protoInt64.zero, this.nanos = 0, proto3.util.initPartial(e, this);
  }
  fromJson(e, t) {
    if (typeof e != "string") throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(e)}`);
    const a = e.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
    if (a === null) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(e)}`);
    const s = Number(a[1]);
    if (s > 315576e6 || s < -315576e6) throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(e)}`);
    if (this.seconds = protoInt64.parse(s), typeof a[2] == "string") {
      const r = a[2] + "0".repeat(9 - a[2].length);
      this.nanos = parseInt(r), (s < 0 || Object.is(s, -0)) && (this.nanos = -this.nanos);
    }
    return this;
  }
  toJson(e) {
    if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) throw new Error("cannot encode google.protobuf.Duration to JSON: value out of range");
    let t = this.seconds.toString();
    if (this.nanos !== 0) {
      let a = Math.abs(this.nanos).toString();
      a = "0".repeat(9 - a.length) + a, a.substring(3) === "000000" ? a = a.substring(0, 3) : a.substring(6) === "000" && (a = a.substring(0, 6)), t += "." + a, this.nanos < 0 && Number(this.seconds) == 0 && (t = "-" + t);
    }
    return t + "s";
  }
  static fromBinary(e, t) {
    return new Se().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Se().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Se().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Se, e, t);
  }
};
_Duration.runtime = proto3, _Duration.typeName = "google.protobuf.Duration", _Duration.fields = proto3.util.newFieldList(() => [{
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
var _Any = class F extends Message {
  constructor(e) {
    super(), this.typeUrl = "", this.value = new Uint8Array(0), proto3.util.initPartial(e, this);
  }
  toJson(e) {
    if (this.typeUrl === "") return {};
    const t = this.typeUrlToName(this.typeUrl),
      a = e?.typeRegistry?.findMessage(t);
    if (!a) throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
    let r = a.fromBinary(this.value).toJson(e);
    return (t.startsWith("google.protobuf.") || r === null || Array.isArray(r) || typeof r != "object") && (r = {
      value: r
    }), r["@type"] = this.typeUrl, r;
  }
  fromJson(e, t) {
    if (e === null || Array.isArray(e) || typeof e != "object") throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${e === null ? "null" : Array.isArray(e) ? "array" : typeof e}`);
    if (Object.keys(e).length == 0) return this;
    const a = e["@type"];
    if (typeof a != "string" || a == "") throw new Error('cannot decode message google.protobuf.Any from JSON: "@type" is empty');
    const s = this.typeUrlToName(a),
      r = t?.typeRegistry?.findMessage(s);
    if (!r) throw new Error(`cannot decode message google.protobuf.Any from JSON: ${a} is not in the type registry`);
    let o;
    if (s.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(e, "value")) o = r.fromJson(e.value, t);else {
      const i = Object.assign({}, e);
      delete i["@type"], o = r.fromJson(i, t);
    }
    return this.packFrom(o), this;
  }
  packFrom(e) {
    this.value = e.toBinary(), this.typeUrl = this.typeNameToUrl(e.getType().typeName);
  }
  unpackTo(e) {
    return this.is(e.getType()) ? (e.fromBinary(this.value), !0) : !1;
  }
  unpack(e) {
    if (this.typeUrl === "") return;
    const t = e.findMessage(this.typeUrlToName(this.typeUrl));
    if (t) return t.fromBinary(this.value);
  }
  is(e) {
    if (this.typeUrl === "") return !1;
    const t = this.typeUrlToName(this.typeUrl);
    let a = "";
    return typeof e == "string" ? a = e : a = e.typeName, t === a;
  }
  typeNameToUrl(e) {
    return `type.googleapis.com/${e}`;
  }
  typeUrlToName(e) {
    if (!e.length) throw new Error(`invalid type url: ${e}`);
    const t = e.lastIndexOf("/"),
      a = t >= 0 ? e.substring(t + 1) : e;
    if (!a.length) throw new Error(`invalid type url: ${e}`);
    return a;
  }
  static pack(e) {
    const t = new F();
    return t.packFrom(e), t;
  }
  static fromBinary(e, t) {
    return new F().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new F().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new F().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(F, e, t);
  }
};
_Any.runtime = proto3, _Any.typeName = "google.protobuf.Any", _Any.fields = proto3.util.newFieldList(() => [{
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
var Any = _Any,
  _Empty = class be extends Message {
    constructor(e) {
      super(), proto3.util.initPartial(e, this);
    }
    static fromBinary(e, t) {
      return new be().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new be().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new be().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(be, e, t);
    }
  };
_Empty.runtime = proto3, _Empty.typeName = "google.protobuf.Empty", _Empty.fields = proto3.util.newFieldList(() => []);
var _FieldMask = class Ae extends Message {
  constructor(e) {
    super(), this.paths = [], proto3.util.initPartial(e, this);
  }
  toJson(e) {
    function t(a) {
      let s = !1;
      const r = [];
      for (let o = 0; o < a.length; o++) {
        let i = a.charAt(o);
        switch (i) {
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
            r.push(i), s = !1;
            break;
          default:
            s && (s = !1, i = i.toUpperCase()), r.push(i);
            break;
        }
      }
      return r.join("");
    }
    return this.paths.map(a => {
      if (a.match(/_[0-9]?_/g) || a.match(/[A-Z]/g)) throw new Error('cannot encode google.protobuf.FieldMask to JSON: lowerCamelCase of path name "' + a + '" is irreversible');
      return t(a);
    }).join(",");
  }
  fromJson(e, t) {
    if (typeof e != "string") throw new Error("cannot decode google.protobuf.FieldMask from JSON: " + proto3.json.debug(e));
    if (e === "") return this;
    function a(s) {
      if (s.includes("_")) throw new Error("cannot decode google.protobuf.FieldMask from JSON: path names must be lowerCamelCase");
      const r = s.replace(/[A-Z]/g, o => "_" + o.toLowerCase());
      return r[0] === "_" ? r.substring(1) : r;
    }
    return this.paths = e.split(",").map(a), this;
  }
  static fromBinary(e, t) {
    return new Ae().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ae().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ae().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Ae, e, t);
  }
};
_FieldMask.runtime = proto3, _FieldMask.typeName = "google.protobuf.FieldMask", _FieldMask.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "paths",
  kind: "scalar",
  T: 9,
  repeated: !0
}]);
var NullValue = (n => (n[n.NULL_VALUE = 0] = "NULL_VALUE", n))(NullValue || {});
proto3.util.setEnumType(NullValue, "google.protobuf.NullValue", [{
  no: 0,
  name: "NULL_VALUE"
}]);
var _Struct = class Re extends Message {
  constructor(e) {
    super(), this.fields = {}, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    const t = {};
    for (const [a, s] of Object.entries(this.fields)) t[a] = s.toJson(e);
    return t;
  }
  fromJson(e, t) {
    if (typeof e != "object" || e == null || Array.isArray(e)) throw new Error("cannot decode google.protobuf.Struct from JSON " + proto3.json.debug(e));
    for (const [a, s] of Object.entries(e)) this.fields[a] = Value.fromJson(s);
    return this;
  }
  static fromBinary(e, t) {
    return new Re().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Re().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Re().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Re, e, t);
  }
};
_Struct.runtime = proto3, _Struct.typeName = "google.protobuf.Struct", _Struct.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "fields",
  kind: "map",
  K: 9,
  V: {
    kind: "message",
    T: Value
  }
}]);
var Struct = _Struct,
  _Value = class Ne extends Message {
    constructor(e) {
      super(), this.kind = {
        case: void 0
      }, proto3.util.initPartial(e, this);
    }
    toJson(e) {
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
          e === null ? this.kind = {
            case: "nullValue",
            value: 0
          } : Array.isArray(e) ? this.kind = {
            case: "listValue",
            value: ListValue.fromJson(e)
          } : this.kind = {
            case: "structValue",
            value: Struct.fromJson(e)
          };
          break;
        default:
          throw new Error("cannot decode google.protobuf.Value from JSON " + proto3.json.debug(e));
      }
      return this;
    }
    static fromBinary(e, t) {
      return new Ne().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Ne().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Ne().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(Ne, e, t);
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
  _ListValue = class we extends Message {
    constructor(e) {
      super(), this.values = [], proto3.util.initPartial(e, this);
    }
    toJson(e) {
      return this.values.map(t => t.toJson());
    }
    fromJson(e, t) {
      if (!Array.isArray(e)) throw new Error("cannot decode google.protobuf.ListValue from JSON " + proto3.json.debug(e));
      for (let a of e) this.values.push(Value.fromJson(a));
      return this;
    }
    static fromBinary(e, t) {
      return new we().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new we().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new we().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(we, e, t);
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
  _DoubleValue = class Ce extends Message {
    constructor(e) {
      super(), this.value = 0, proto3.util.initPartial(e, this);
    }
    toJson(e) {
      return proto3.json.writeScalar(ScalarType.DOUBLE, this.value, !0);
    }
    fromJson(e, t) {
      try {
        this.value = proto3.json.readScalar(ScalarType.DOUBLE, e);
      } catch (a) {
        let s = 'cannot decode message google.protobuf.DoubleValue from JSON"';
        throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
      }
      return this;
    }
    static fromBinary(e, t) {
      return new Ce().fromBinary(e, t);
    }
    static fromJson(e, t) {
      return new Ce().fromJson(e, t);
    }
    static fromJsonString(e, t) {
      return new Ce().fromJsonString(e, t);
    }
    static equals(e, t) {
      return proto3.util.equals(Ce, e, t);
    }
  };
_DoubleValue.runtime = proto3, _DoubleValue.typeName = "google.protobuf.DoubleValue", _DoubleValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 1
}]), _DoubleValue.fieldWrapper = {
  wrapField(n) {
    return new _DoubleValue({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _FloatValue = class Ie extends Message {
  constructor(e) {
    super(), this.value = 0, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.FLOAT, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.FLOAT, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.FloatValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new Ie().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ie().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ie().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Ie, e, t);
  }
};
_FloatValue.runtime = proto3, _FloatValue.typeName = "google.protobuf.FloatValue", _FloatValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 2
}]), _FloatValue.fieldWrapper = {
  wrapField(n) {
    return new _FloatValue({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _Int64Value = class Me extends Message {
  constructor(e) {
    super(), this.value = protoInt64.zero, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.INT64, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.INT64, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.Int64Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new Me().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Me().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Me().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Me, e, t);
  }
};
_Int64Value.runtime = proto3, _Int64Value.typeName = "google.protobuf.Int64Value", _Int64Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 3
}]), _Int64Value.fieldWrapper = {
  wrapField(n) {
    return new _Int64Value({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _UInt64Value = class De extends Message {
  constructor(e) {
    super(), this.value = protoInt64.zero, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.UINT64, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.UINT64, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.UInt64Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new De().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new De().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new De().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(De, e, t);
  }
};
_UInt64Value.runtime = proto3, _UInt64Value.typeName = "google.protobuf.UInt64Value", _UInt64Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 4
}]), _UInt64Value.fieldWrapper = {
  wrapField(n) {
    return new _UInt64Value({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _Int32Value = class Oe extends Message {
  constructor(e) {
    super(), this.value = 0, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.INT32, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.INT32, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.Int32Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new Oe().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Oe().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Oe().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Oe, e, t);
  }
};
_Int32Value.runtime = proto3, _Int32Value.typeName = "google.protobuf.Int32Value", _Int32Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 5
}]), _Int32Value.fieldWrapper = {
  wrapField(n) {
    return new _Int32Value({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _UInt32Value = class Pe extends Message {
  constructor(e) {
    super(), this.value = 0, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.UINT32, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.UINT32, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.UInt32Value from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new Pe().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Pe().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Pe().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Pe, e, t);
  }
};
_UInt32Value.runtime = proto3, _UInt32Value.typeName = "google.protobuf.UInt32Value", _UInt32Value.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 13
}]), _UInt32Value.fieldWrapper = {
  wrapField(n) {
    return new _UInt32Value({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _BoolValue = class Le extends Message {
  constructor(e) {
    super(), this.value = !1, proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.BOOL, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.BOOL, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.BoolValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new Le().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Le().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Le().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Le, e, t);
  }
};
_BoolValue.runtime = proto3, _BoolValue.typeName = "google.protobuf.BoolValue", _BoolValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 8
}]), _BoolValue.fieldWrapper = {
  wrapField(n) {
    return new _BoolValue({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _StringValue = class Ue extends Message {
  constructor(e) {
    super(), this.value = "", proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.STRING, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.STRING, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.StringValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new Ue().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ue().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ue().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(Ue, e, t);
  }
};
_StringValue.runtime = proto3, _StringValue.typeName = "google.protobuf.StringValue", _StringValue.fields = proto3.util.newFieldList(() => [{
  no: 1,
  name: "value",
  kind: "scalar",
  T: 9
}]), _StringValue.fieldWrapper = {
  wrapField(n) {
    return new _StringValue({
      value: n
    });
  },
  unwrapField(n) {
    return n.value;
  }
};
var _BytesValue = class xe extends Message {
  constructor(e) {
    super(), this.value = new Uint8Array(0), proto3.util.initPartial(e, this);
  }
  toJson(e) {
    return proto3.json.writeScalar(ScalarType.BYTES, this.value, !0);
  }
  fromJson(e, t) {
    try {
      this.value = proto3.json.readScalar(ScalarType.BYTES, e);
    } catch (a) {
      let s = 'cannot decode message google.protobuf.BytesValue from JSON"';
      throw a instanceof Error && a.message.length > 0 && (s += `: ${a.message}`), new Error(s);
    }
    return this;
  }
  static fromBinary(e, t) {
    return new xe().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new xe().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new xe().fromJsonString(e, t);
  }
  static equals(e, t) {
    return proto3.util.equals(xe, e, t);
  }
};