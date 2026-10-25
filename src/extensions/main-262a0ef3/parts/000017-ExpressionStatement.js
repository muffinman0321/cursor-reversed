n.EnumOptions = Y, Y.runtime = s.proto2, Y.typeName = "google.protobuf.EnumOptions", Y.fields = s.proto2.util.newFieldList(() => [{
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
        T: W,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]);
      class V extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new V().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new V().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new V().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(V, e, n);
        }
      }
      n.EnumValueOptions = V, V.runtime = s.proto2, V.typeName = "google.protobuf.EnumValueOptions", V.fields = s.proto2.util.newFieldList(() => [{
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
        T: W,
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
        T: G,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]);
      class J extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new J().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new J().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new J().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(J, e, n);
        }
      }
      n.ServiceOptions = J, J.runtime = s.proto2, J.typeName = "google.protobuf.ServiceOptions", J.fields = s.proto2.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: W,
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
        T: j,
        repeated: !0
      }]);
      class K extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new K().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new K().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new K().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(K, e, n);
        }
      }
      n.MethodOptions = K, K.runtime = s.proto2, K.typeName = "google.protobuf.MethodOptions", K.fields = s.proto2.util.newFieldList(() => [{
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
        T: s.proto2.getEnumType(u),
        opt: !0,
        default: u.IDEMPOTENCY_UNKNOWN
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: W,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]), function (e) {
        e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(u || (n.MethodOptions_IdempotencyLevel = u = {})), s.proto2.util.setEnumType(u, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class j extends o.Message {
        constructor(e) {
          super(), this.name = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new j().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new j().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new j().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(j, e, n);
        }
      }
      n.UninterpretedOption = j, j.runtime = s.proto2, j.typeName = "google.protobuf.UninterpretedOption", j.fields = s.proto2.util.newFieldList(() => [{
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
        static fromBinary(e, n) {
          return new H().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new H().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new H().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(H, e, n);
        }
      }
      n.UninterpretedOption_NamePart = H, H.runtime = s.proto2, H.typeName = "google.protobuf.UninterpretedOption.NamePart", H.fields = s.proto2.util.newFieldList(() => [{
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
      class W extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new W().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new W().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new W().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(W, e, n);
        }
      }
      n.FeatureSet = W, W.runtime = s.proto2, W.typeName = "google.protobuf.FeatureSet", W.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: s.proto2.getEnumType(_),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: s.proto2.getEnumType(k),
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
        T: s.proto2.getEnumType(f),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: s.proto2.getEnumType(E),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: s.proto2.getEnumType(v),
        opt: !0
      }]), function (e) {
        e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(_ || (n.FeatureSet_FieldPresence = _ = {})), s.proto2.util.setEnumType(_, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }(k || (n.FeatureSet_EnumType = k = {})), s.proto2.util.setEnumType(k, "google.protobuf.FeatureSet.EnumType", [{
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
      }(g || (n.FeatureSet_RepeatedFieldEncoding = g = {})), s.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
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
      }(f || (n.FeatureSet_Utf8Validation = f = {})), s.proto2.util.setEnumType(f, "google.protobuf.FeatureSet.Utf8Validation", [{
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
      }(E || (n.FeatureSet_MessageEncoding = E = {})), s.proto2.util.setEnumType(E, "google.protobuf.FeatureSet.MessageEncoding", [{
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
      }(v || (n.FeatureSet_JsonFormat = v = {})), s.proto2.util.setEnumType(v, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]);
      class X extends o.Message {
        constructor(e) {
          super(), this.defaults = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new X().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new X().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new X().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(X, e, n);
        }
      }
      n.FeatureSetDefaults = X, X.runtime = s.proto2, X.typeName = "google.protobuf.FeatureSetDefaults", X.fields = s.proto2.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: $,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: s.proto2.getEnumType(t),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: s.proto2.getEnumType(t),
        opt: !0
      }]);
      class $ extends o.Message {
        constructor(e) {
          super(), s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new $().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new $().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new $().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals($, e, n);
        }
      }
      n.FeatureSetDefaults_FeatureSetEditionDefault = $, $.runtime = s.proto2, $.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", $.fields = s.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: s.proto2.getEnumType(t),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: W,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: W,
        opt: !0
      }]);
      class z extends o.Message {
        constructor(e) {
          super(), this.location = [], s.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new z().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new z().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new z().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(z, e, n);
        }
      }
      n.SourceCodeInfo = z, z.runtime = s.proto2, z.typeName = "google.protobuf.SourceCodeInfo", z.fields = s.proto2.util.newFieldList(() => [{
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
        static fromBinary(e, n) {
          return new Q().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Q().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Q().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(Q, e, n);
        }
      }
      n.SourceCodeInfo_Location = Q, Q.runtime = s.proto2, Q.typeName = "google.protobuf.SourceCodeInfo.Location", Q.fields = s.proto2.util.newFieldList(() => [{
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
        static fromBinary(e, n) {
          return new Z().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Z().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Z().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(Z, e, n);
        }
      }
      n.GeneratedCodeInfo = Z, Z.runtime = s.proto2, Z.typeName = "google.protobuf.GeneratedCodeInfo", Z.fields = s.proto2.util.newFieldList(() => [{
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
        static fromBinary(e, n) {
          return new ee().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new ee().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new ee().fromJsonString(e, n);
        }
        static equals(e, n) {
          return s.proto2.util.equals(ee, e, n);
        }
      }
      n.GeneratedCodeInfo_Annotation = ee, ee.runtime = s.proto2, ee.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", ee.fields = s.proto2.util.newFieldList(() => [{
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
        T: s.proto2.getEnumType(h),
        opt: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
      }(h || (n.GeneratedCodeInfo_Annotation_Semantic = h = {})), s.proto2.util.setEnumType(h, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);