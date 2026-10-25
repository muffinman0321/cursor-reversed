a.EnumOptions = V, V.runtime = s.proto2, V.typeName = "google.protobuf.EnumOptions", V.fields = s.proto2.util.newFieldList(() => [{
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
        T: J,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]);
      class K extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new K().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new K().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new K().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(K, e, a);
        }
      }
      a.EnumValueOptions = K, K.runtime = s.proto2, K.typeName = "google.protobuf.EnumValueOptions", K.fields = s.proto2.util.newFieldList(() => [{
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
        T: J,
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
        T: q,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]);
      class Y extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new Y().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new Y().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new Y().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(Y, e, a);
        }
      }
      a.ServiceOptions = Y, Y.runtime = s.proto2, Y.typeName = "google.protobuf.ServiceOptions", Y.fields = s.proto2.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: J,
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
        T: W,
        repeated: !0
      }]);
      class j extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new j().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new j().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new j().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(j, e, a);
        }
      }
      a.MethodOptions = j, j.runtime = s.proto2, j.typeName = "google.protobuf.MethodOptions", j.fields = s.proto2.util.newFieldList(() => [{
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
        T: s.proto2.getEnumType(_),
        opt: !0,
        default: _.IDEMPOTENCY_UNKNOWN
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: J,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]), function (e) {
        e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(_ || (a.MethodOptions_IdempotencyLevel = _ = {})), s.proto2.util.setEnumType(_, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class W extends o.Message {
        constructor(e) {
          super(), this.name = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new W().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new W().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new W().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(W, e, a);
        }
      }
      a.UninterpretedOption = W, W.runtime = s.proto2, W.typeName = "google.protobuf.UninterpretedOption", W.fields = s.proto2.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: H,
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
      class H extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new H().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new H().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new H().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(H, e, a);
        }
      }
      a.UninterpretedOption_NamePart = H, H.runtime = s.proto2, H.typeName = "google.protobuf.UninterpretedOption.NamePart", H.fields = s.proto2.util.newFieldList(() => [{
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
      class J extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new J().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new J().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new J().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(J, e, a);
        }
      }
      a.FeatureSet = J, J.runtime = s.proto2, J.typeName = "google.protobuf.FeatureSet", J.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: s.proto2.getEnumType(k),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: s.proto2.getEnumType(u),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: s.proto2.getEnumType(g),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: s.proto2.getEnumType(E),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: s.proto2.getEnumType(v),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: s.proto2.getEnumType(y),
        opt: !0
      }]), function (e) {
        e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(k || (a.FeatureSet_FieldPresence = k = {})), s.proto2.util.setEnumType(k, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }]), function (e) {
        e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
      }(u || (a.FeatureSet_EnumType = u = {})), s.proto2.util.setEnumType(u, "google.protobuf.FeatureSet.EnumType", [{
        no: 0,
        name: "ENUM_TYPE_UNKNOWN"
      }, {
        no: 1,
        name: "OPEN"
      }, {
        no: 2,
        name: "CLOSED"
      }]), function (e) {
        e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
      }(g || (a.FeatureSet_RepeatedFieldEncoding = g = {})), s.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
        no: 0,
        name: "REPEATED_FIELD_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "PACKED"
      }, {
        no: 2,
        name: "EXPANDED"
      }]), function (e) {
        e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
      }(E || (a.FeatureSet_Utf8Validation = E = {})), s.proto2.util.setEnumType(E, "google.protobuf.FeatureSet.Utf8Validation", [{
        no: 0,
        name: "UTF8_VALIDATION_UNKNOWN"
      }, {
        no: 2,
        name: "VERIFY"
      }, {
        no: 3,
        name: "NONE"
      }]), function (e) {
        e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
      }(v || (a.FeatureSet_MessageEncoding = v = {})), s.proto2.util.setEnumType(v, "google.protobuf.FeatureSet.MessageEncoding", [{
        no: 0,
        name: "MESSAGE_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "LENGTH_PREFIXED"
      }, {
        no: 2,
        name: "DELIMITED"
      }]), function (e) {
        e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
      }(y || (a.FeatureSet_JsonFormat = y = {})), s.proto2.util.setEnumType(y, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]);
      class z extends o.Message {
        constructor(e) {
          super(), this.defaults = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new z().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new z().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new z().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(z, e, a);
        }
      }
      a.FeatureSetDefaults = z, z.runtime = s.proto2, z.typeName = "google.protobuf.FeatureSetDefaults", z.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: X,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: s.proto2.getEnumType(r),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: s.proto2.getEnumType(r),
        opt: !0
      }]);
      class X extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new X().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new X().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new X().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(X, e, a);
        }
      }
      a.FeatureSetDefaults_FeatureSetEditionDefault = X, X.runtime = s.proto2, X.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", X.fields = s.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: s.proto2.getEnumType(r),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: J,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: J,
        opt: !0
      }]);
      class $ extends o.Message {
        constructor(e) {
          super(), this.location = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new $().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new $().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new $().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals($, e, a);
        }
      }
      a.SourceCodeInfo = $, $.runtime = s.proto2, $.typeName = "google.protobuf.SourceCodeInfo", $.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: Q,
        repeated: !0
      }]);
      class Q extends o.Message {
        constructor(e) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new Q().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new Q().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new Q().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(Q, e, a);
        }
      }
      a.SourceCodeInfo_Location = Q, Q.runtime = s.proto2, Q.typeName = "google.protobuf.SourceCodeInfo.Location", Q.fields = s.proto2.util.newFieldList(() => [{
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
      class Z extends o.Message {
        constructor(e) {
          super(), this.annotation = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new Z().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new Z().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new Z().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(Z, e, a);
        }
      }
      a.GeneratedCodeInfo = Z, Z.runtime = s.proto2, Z.typeName = "google.protobuf.GeneratedCodeInfo", Z.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: ee,
        repeated: !0
      }]);
      class ee extends o.Message {
        constructor(e) {
          super(), this.path = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, a) {
          return new ee().fromBinary(e, a);
        }
        static fromJson(e, a) {
          return new ee().fromJson(e, a);
        }
        static fromJsonString(e, a) {
          return new ee().fromJsonString(e, a);
        }
        static equals(e, a) {
          return s.proto2.util.equals(ee, e, a);
        }
      }
      a.GeneratedCodeInfo_Annotation = ee, ee.runtime = s.proto2, ee.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", ee.fields = s.proto2.util.newFieldList(() => [{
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
        T: s.proto2.getEnumType(S),
        opt: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
      }(S || (a.GeneratedCodeInfo_Annotation_Semantic = S = {})), s.proto2.util.setEnumType(S, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);