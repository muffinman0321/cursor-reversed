own = class Cii extends Cg {
        constructor(t) {
          super(), this.uninterpretedOption = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Cii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Cii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Cii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Cii, t, n);
        }
      }, own.runtime = Do, own.typeName = "google.protobuf.MethodOptions", own.fields = Do.util.newFieldList(() => [{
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
        T: Do.getEnumType(LTi),
        opt: !0,
        default: 0
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: nDe,
        repeated: !0
      }]), vol = own, LTi = (e => (e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT", e))(LTi || {}), Do.util.setEnumType(LTi, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]), awn = class Tii extends Cg {
        constructor(t) {
          super(), this.name = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Tii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Tii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Tii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Tii, t, n);
        }
      }, awn.runtime = Do, awn.typeName = "google.protobuf.UninterpretedOption", awn.fields = Do.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: _ol,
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
      }]), nDe = awn, cwn = class Eii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Eii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Eii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Eii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Eii, t, n);
        }
      }, cwn.runtime = Do, cwn.typeName = "google.protobuf.UninterpretedOption.NamePart", cwn.fields = Do.util.newFieldList(() => [{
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
      }]), _ol = cwn, lwn = class Iii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Iii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Iii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Iii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Iii, t, n);
        }
      }, lwn.runtime = Do, lwn.typeName = "google.protobuf.FeatureSet", lwn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: Do.getEnumType(NTi),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: Do.getEnumType(OTi),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: Do.getEnumType(FTi),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: Do.getEnumType(BTi),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: Do.getEnumType(UTi),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: Do.getEnumType($Ti),
        opt: !0
      }]), Ove = lwn, NTi = (e => (e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED", e))(NTi || {}), Do.util.setEnumType(NTi, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }]), OTi = (e => (e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED", e))(OTi || {}), Do.util.setEnumType(OTi, "google.protobuf.FeatureSet.EnumType", [{
        no: 0,
        name: "ENUM_TYPE_UNKNOWN"
      }, {
        no: 1,
        name: "OPEN"
      }, {
        no: 2,
        name: "CLOSED"
      }]), FTi = (e => (e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED", e))(FTi || {}), Do.util.setEnumType(FTi, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
        no: 0,
        name: "REPEATED_FIELD_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "PACKED"
      }, {
        no: 2,
        name: "EXPANDED"
      }]), BTi = (e => (e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE", e))(BTi || {}), Do.util.setEnumType(BTi, "google.protobuf.FeatureSet.Utf8Validation", [{
        no: 0,
        name: "UTF8_VALIDATION_UNKNOWN"
      }, {
        no: 2,
        name: "VERIFY"
      }, {
        no: 3,
        name: "NONE"
      }]), UTi = (e => (e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED", e))(UTi || {}), Do.util.setEnumType(UTi, "google.protobuf.FeatureSet.MessageEncoding", [{
        no: 0,
        name: "MESSAGE_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "LENGTH_PREFIXED"
      }, {
        no: 2,
        name: "DELIMITED"
      }]), $Ti = (e => (e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT", e))($Ti || {}), Do.util.setEnumType($Ti, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]), HTi = class xii extends Cg {
        constructor(t) {
          super(), this.defaults = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new xii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new xii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new xii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(xii, t, n);
        }
      }, HTi.runtime = Do, HTi.typeName = "google.protobuf.FeatureSetDefaults", HTi.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: bol,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }]), uwn = class Aii extends Cg {
        constructor(t) {
          super(), Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Aii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Aii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Aii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Aii, t, n);
        }
      }, uwn.runtime = Do, uwn.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", uwn.fields = Do.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: Do.getEnumType(S0e),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: Ove,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: Ove,
        opt: !0
      }]), bol = uwn, dwn = class Rii extends Cg {
        constructor(t) {
          super(), this.location = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Rii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Rii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Rii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Rii, t, n);
        }
      }, dwn.runtime = Do, dwn.typeName = "google.protobuf.SourceCodeInfo", dwn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: Sol,
        repeated: !0
      }]), yol = dwn, hwn = class Mii extends Cg {
        constructor(t) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Mii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Mii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Mii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Mii, t, n);
        }
      }, hwn.runtime = Do, hwn.typeName = "google.protobuf.SourceCodeInfo.Location", hwn.fields = Do.util.newFieldList(() => [{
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
      }]), Sol = hwn, pwn = class Dii extends Cg {
        constructor(t) {
          super(), this.annotation = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Dii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Dii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Dii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Dii, t, n);
        }
      }, pwn.runtime = Do, pwn.typeName = "google.protobuf.GeneratedCodeInfo", pwn.fields = Do.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: wol,
        repeated: !0
      }]), kol = pwn, mwn = class Pii extends Cg {
        constructor(t) {
          super(), this.path = [], Do.util.initPartial(t, this);
        }
        static fromBinary(t, n) {
          return new Pii().fromBinary(t, n);
        }
        static fromJson(t, n) {
          return new Pii().fromJson(t, n);
        }
        static fromJsonString(t, n) {
          return new Pii().fromJsonString(t, n);
        }
        static equals(t, n) {
          return Do.util.equals(Pii, t, n);
        }
      }, mwn.runtime = Do, mwn.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", mwn.fields = Do.util.newFieldList(() => [{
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
        T: Do.getEnumType(WTi),
        opt: !0
      }]), wol = mwn, WTi = (e => (e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS", e))(WTi || {}), Do.util.setEnumType(WTi, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }])