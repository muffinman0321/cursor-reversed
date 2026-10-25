n.EnumOptions = j, j.runtime = t.proto2, j.typeName = "google.protobuf.EnumOptions", j.fields = t.proto2.util.newFieldList(() => [{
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
        T: J,
        repeated: !0
      }]);
      class $ extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals($, e, n);
        }
      }
      n.EnumValueOptions = $, $.runtime = t.proto2, $.typeName = "google.protobuf.EnumValueOptions", $.fields = t.proto2.util.newFieldList(() => [{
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
        T: J,
        repeated: !0
      }]);
      class Y extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new Y().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new Y().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new Y().fromJsonString(e, n);
        }
        static equals(e, n) {
          return t.proto2.util.equals(Y, e, n);
        }
      }
      n.ServiceOptions = Y, Y.runtime = t.proto2, Y.typeName = "google.protobuf.ServiceOptions", Y.fields = t.proto2.util.newFieldList(() => [{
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
        T: J,
        repeated: !0
      }]);
      class V extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(V, e, n);
        }
      }
      n.MethodOptions = V, V.runtime = t.proto2, V.typeName = "google.protobuf.MethodOptions", V.fields = t.proto2.util.newFieldList(() => [{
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
        T: t.proto2.getEnumType(T),
        opt: !0,
        default: T.IDEMPOTENCY_UNKNOWN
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
        T: J,
        repeated: !0
      }]), function (e) {
        e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(T || (n.MethodOptions_IdempotencyLevel = T = {})), t.proto2.util.setEnumType(T, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class J extends s.Message {
        constructor(e) {
          super(), this.name = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(J, e, n);
        }
      }
      n.UninterpretedOption = J, J.runtime = t.proto2, J.typeName = "google.protobuf.UninterpretedOption", J.fields = t.proto2.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: K,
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
      class K extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(K, e, n);
        }
      }
      n.UninterpretedOption_NamePart = K, K.runtime = t.proto2, K.typeName = "google.protobuf.UninterpretedOption.NamePart", K.fields = t.proto2.util.newFieldList(() => [{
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
      class W extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(W, e, n);
        }
      }
      n.FeatureSet = W, W.runtime = t.proto2, W.typeName = "google.protobuf.FeatureSet", W.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: t.proto2.getEnumType(_),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: t.proto2.getEnumType(g),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: t.proto2.getEnumType(k),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: t.proto2.getEnumType(f),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: t.proto2.getEnumType(h),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: t.proto2.getEnumType(v),
        opt: !0
      }]), function (e) {
        e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(_ || (n.FeatureSet_FieldPresence = _ = {})), t.proto2.util.setEnumType(_, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }(g || (n.FeatureSet_EnumType = g = {})), t.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.EnumType", [{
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
      }(k || (n.FeatureSet_RepeatedFieldEncoding = k = {})), t.proto2.util.setEnumType(k, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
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
      }(f || (n.FeatureSet_Utf8Validation = f = {})), t.proto2.util.setEnumType(f, "google.protobuf.FeatureSet.Utf8Validation", [{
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
      }(h || (n.FeatureSet_MessageEncoding = h = {})), t.proto2.util.setEnumType(h, "google.protobuf.FeatureSet.MessageEncoding", [{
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
      }(v || (n.FeatureSet_JsonFormat = v = {})), t.proto2.util.setEnumType(v, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]);
      class H extends s.Message {
        constructor(e) {
          super(), this.defaults = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(H, e, n);
        }
      }
      n.FeatureSetDefaults = H, H.runtime = t.proto2, H.typeName = "google.protobuf.FeatureSetDefaults", H.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: z,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: t.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: t.proto2.getEnumType(o),
        opt: !0
      }]);
      class z extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(z, e, n);
        }
      }
      n.FeatureSetDefaults_FeatureSetEditionDefault = z, z.runtime = t.proto2, z.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", z.fields = t.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: t.proto2.getEnumType(o),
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
      class Z extends s.Message {
        constructor(e) {
          super(), this.location = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(Z, e, n);
        }
      }
      n.SourceCodeInfo = Z, Z.runtime = t.proto2, Z.typeName = "google.protobuf.SourceCodeInfo", Z.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: X,
        repeated: !0
      }]);
      class X extends s.Message {
        constructor(e) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(X, e, n);
        }
      }
      n.SourceCodeInfo_Location = X, X.runtime = t.proto2, X.typeName = "google.protobuf.SourceCodeInfo.Location", X.fields = t.proto2.util.newFieldList(() => [{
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
      class Q extends s.Message {
        constructor(e) {
          super(), this.annotation = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(Q, e, n);
        }
      }
      n.GeneratedCodeInfo = Q, Q.runtime = t.proto2, Q.typeName = "google.protobuf.GeneratedCodeInfo", Q.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: ee,
        repeated: !0
      }]);
      class ee extends s.Message {
        constructor(e) {
          super(), this.path = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(ee, e, n);
        }
      }
      n.GeneratedCodeInfo_Annotation = ee, ee.runtime = t.proto2, ee.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", ee.fields = t.proto2.util.newFieldList(() => [{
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
        T: t.proto2.getEnumType(y),
        opt: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
      }(y || (n.GeneratedCodeInfo_Annotation_Semantic = y = {})), t.proto2.util.setEnumType(y, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);