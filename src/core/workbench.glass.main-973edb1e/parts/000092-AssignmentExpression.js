wii = class Enr extends Rm {
        constructor(e) {
          super(), this.uninterpretedOption = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Enr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Enr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Enr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Enr, e, n);
        }
      }, wii.runtime = Ha, wii.typeName = "google.protobuf.MethodOptions", wii.fields = Ha.util.newFieldList(() => [{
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
        T: Ha.getEnumType(awr),
        opt: !0,
        default: 0
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: MAe,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: M$e,
        repeated: !0
      }]), qId = wii, awr = (t => (t[t.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", t[t.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", t[t.IDEMPOTENT = 2] = "IDEMPOTENT", t))(awr || {}), Ha.util.setEnumType(awr, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]), Cii = class Inr extends Rm {
        constructor(e) {
          super(), this.name = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Inr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Inr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Inr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Inr, e, n);
        }
      }, Cii.runtime = Ha, Cii.typeName = "google.protobuf.UninterpretedOption", Cii.fields = Ha.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: zId,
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
      }]), M$e = Cii, Tii = class xnr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new xnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new xnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new xnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(xnr, e, n);
        }
      }, Tii.runtime = Ha, Tii.typeName = "google.protobuf.UninterpretedOption.NamePart", Tii.fields = Ha.util.newFieldList(() => [{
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
      }]), zId = Tii, Eii = class Anr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Anr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Anr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Anr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Anr, e, n);
        }
      }, Eii.runtime = Ha, Eii.typeName = "google.protobuf.FeatureSet", Eii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: Ha.getEnumType(lwr),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: Ha.getEnumType(cwr),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: Ha.getEnumType(uwr),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: Ha.getEnumType(dwr),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: Ha.getEnumType(hwr),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: Ha.getEnumType(pwr),
        opt: !0
      }]), MAe = Eii, lwr = (t => (t[t.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", t[t.EXPLICIT = 1] = "EXPLICIT", t[t.IMPLICIT = 2] = "IMPLICIT", t[t.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", t))(lwr || {}), Ha.util.setEnumType(lwr, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }]), cwr = (t => (t[t.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", t[t.OPEN = 1] = "OPEN", t[t.CLOSED = 2] = "CLOSED", t))(cwr || {}), Ha.util.setEnumType(cwr, "google.protobuf.FeatureSet.EnumType", [{
        no: 0,
        name: "ENUM_TYPE_UNKNOWN"
      }, {
        no: 1,
        name: "OPEN"
      }, {
        no: 2,
        name: "CLOSED"
      }]), uwr = (t => (t[t.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", t[t.PACKED = 1] = "PACKED", t[t.EXPANDED = 2] = "EXPANDED", t))(uwr || {}), Ha.util.setEnumType(uwr, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
        no: 0,
        name: "REPEATED_FIELD_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "PACKED"
      }, {
        no: 2,
        name: "EXPANDED"
      }]), dwr = (t => (t[t.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", t[t.VERIFY = 2] = "VERIFY", t[t.NONE = 3] = "NONE", t))(dwr || {}), Ha.util.setEnumType(dwr, "google.protobuf.FeatureSet.Utf8Validation", [{
        no: 0,
        name: "UTF8_VALIDATION_UNKNOWN"
      }, {
        no: 2,
        name: "VERIFY"
      }, {
        no: 3,
        name: "NONE"
      }]), hwr = (t => (t[t.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", t[t.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", t[t.DELIMITED = 2] = "DELIMITED", t))(hwr || {}), Ha.util.setEnumType(hwr, "google.protobuf.FeatureSet.MessageEncoding", [{
        no: 0,
        name: "MESSAGE_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "LENGTH_PREFIXED"
      }, {
        no: 2,
        name: "DELIMITED"
      }]), pwr = (t => (t[t.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", t[t.ALLOW = 1] = "ALLOW", t[t.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", t))(pwr || {}), Ha.util.setEnumType(pwr, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]), mwr = class Rnr extends Rm {
        constructor(e) {
          super(), this.defaults = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Rnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Rnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Rnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Rnr, e, n);
        }
      }, mwr.runtime = Ha, mwr.typeName = "google.protobuf.FeatureSetDefaults", mwr.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: VId,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: Ha.getEnumType(n6e),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: Ha.getEnumType(n6e),
        opt: !0
      }]), Iii = class Pnr extends Rm {
        constructor(e) {
          super(), Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Pnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Pnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Pnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Pnr, e, n);
        }
      }, Iii.runtime = Ha, Iii.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", Iii.fields = Ha.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: Ha.getEnumType(n6e),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: MAe,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: MAe,
        opt: !0
      }]), VId = Iii, xii = class Mnr extends Rm {
        constructor(e) {
          super(), this.location = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Mnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Mnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Mnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Mnr, e, n);
        }
      }, xii.runtime = Ha, xii.typeName = "google.protobuf.SourceCodeInfo", xii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: YId,
        repeated: !0
      }]), KId = xii, Aii = class Dnr extends Rm {
        constructor(e) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Dnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Dnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Dnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Dnr, e, n);
        }
      }, Aii.runtime = Ha, Aii.typeName = "google.protobuf.SourceCodeInfo.Location", Aii.fields = Ha.util.newFieldList(() => [{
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
      }]), YId = Aii, Rii = class Nnr extends Rm {
        constructor(e) {
          super(), this.annotation = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Nnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Nnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Nnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Nnr, e, n);
        }
      }, Rii.runtime = Ha, Rii.typeName = "google.protobuf.GeneratedCodeInfo", Rii.fields = Ha.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: QId,
        repeated: !0
      }]), XId = Rii, Pii = class Lnr extends Rm {
        constructor(e) {
          super(), this.path = [], Ha.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Lnr().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Lnr().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Lnr().fromJsonString(e, n);
        }
        static equals(e, n) {
          return Ha.util.equals(Lnr, e, n);
        }
      }, Pii.runtime = Ha, Pii.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", Pii.fields = Ha.util.newFieldList(() => [{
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
        T: Ha.getEnumType(fwr),
        opt: !0
      }]), QId = Pii, fwr = (t => (t[t.NONE = 0] = "NONE", t[t.SET = 1] = "SET", t[t.ALIAS = 2] = "ALIAS", t))(fwr || {}), Ha.util.setEnumType(fwr, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }])