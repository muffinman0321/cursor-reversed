fg.fields = P.util.newFieldList(() => [{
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
        T: P.getEnumType(By),
        opt: !0,
        default: 0
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: zs,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: Qi,
        repeated: !0
      }]), qq = fg, By = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(By || {}), P.util.setEnumType(By, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]), _g = class iv extends fe {
        constructor(t) {
          super(), this.name = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new iv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new iv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new iv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(iv, t, n);
        }
      }, _g.runtime = P, _g.typeName = "google.protobuf.UninterpretedOption", _g.fields = P.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: Kq,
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
      }]), Qi = _g, vg = class av extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new av().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new av().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new av().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(av, t, n);
        }
      }, vg.runtime = P, vg.typeName = "google.protobuf.UninterpretedOption.NamePart", vg.fields = P.util.newFieldList(() => [{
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
      }]), Kq = vg, Tg = class ov extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new ov().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new ov().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new ov().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(ov, t, n);
        }
      }, Tg.runtime = P, Tg.typeName = "google.protobuf.FeatureSet", Tg.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: P.getEnumType(Gy),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: P.getEnumType(Vy),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: P.getEnumType($y),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: P.getEnumType(jy),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: P.getEnumType(Hy),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: P.getEnumType(qy),
        opt: !0
      }]), zs = Tg, Gy = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(Gy || {}), P.util.setEnumType(Gy, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }]), Vy = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(Vy || {}), P.util.setEnumType(Vy, "google.protobuf.FeatureSet.EnumType", [{
        no: 0,
        name: "ENUM_TYPE_UNKNOWN"
      }, {
        no: 1,
        name: "OPEN"
      }, {
        no: 2,
        name: "CLOSED"
      }]), $y = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))($y || {}), P.util.setEnumType($y, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
        no: 0,
        name: "REPEATED_FIELD_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "PACKED"
      }, {
        no: 2,
        name: "EXPANDED"
      }]), jy = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(jy || {}), P.util.setEnumType(jy, "google.protobuf.FeatureSet.Utf8Validation", [{
        no: 0,
        name: "UTF8_VALIDATION_UNKNOWN"
      }, {
        no: 2,
        name: "VERIFY"
      }, {
        no: 3,
        name: "NONE"
      }]), Hy = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(Hy || {}), P.util.setEnumType(Hy, "google.protobuf.FeatureSet.MessageEncoding", [{
        no: 0,
        name: "MESSAGE_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "LENGTH_PREFIXED"
      }, {
        no: 2,
        name: "DELIMITED"
      }]), qy = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))(qy || {}), P.util.setEnumType(qy, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]), Ky = class cv extends fe {
        constructor(t) {
          super(), this.defaults = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new cv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new cv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new cv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(cv, t, n);
        }
      }, Ky.runtime = P, Ky.typeName = "google.protobuf.FeatureSetDefaults", Ky.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: zq,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: P.getEnumType(_i),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: P.getEnumType(_i),
        opt: !0
      }]), kg = class lv extends fe {
        constructor(t) {
          super(), P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new lv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new lv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new lv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(lv, t, n);
        }
      }, kg.runtime = P, kg.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", kg.fields = P.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: P.getEnumType(_i),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: zs,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: zs,
        opt: !0
      }]), zq = kg, Sg = class dv extends fe {
        constructor(t) {
          super(), this.location = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new dv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new dv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new dv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(dv, t, n);
        }
      }, Sg.runtime = P, Sg.typeName = "google.protobuf.SourceCodeInfo", Sg.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: Jq,
        repeated: !0
      }]), Yq = Sg, yg = class uv extends fe {
        constructor(t) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new uv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new uv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new uv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(uv, t, n);
        }
      }, yg.runtime = P, yg.typeName = "google.protobuf.SourceCodeInfo.Location", yg.fields = P.util.newFieldList(() => [{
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
      }]), Jq = yg, wg = class mv extends fe {
        constructor(t) {
          super(), this.annotation = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new mv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new mv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new mv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(mv, t, n);
        }
      }, wg.runtime = P, wg.typeName = "google.protobuf.GeneratedCodeInfo", wg.fields = P.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: Qq,
        repeated: !0
      }]), Xq = wg, Eg = class pv extends fe {
        constructor(t) {
          super(), this.path = [], P.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new pv().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new pv().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new pv().fromJsonString(t, n);
        }
        static equals(t, n) {
          return P.util.equals(pv, t, n);
        }
      }, Eg.runtime = P, Eg.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", Eg.fields = P.util.newFieldList(() => [{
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
        T: P.getEnumType(zy),
        opt: !0
      }]), Qq = Eg, zy = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(zy || {}), P.util.setEnumType(zy, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }])