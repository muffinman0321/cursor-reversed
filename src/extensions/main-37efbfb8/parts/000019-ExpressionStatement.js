a.EnumOptions = V, V.runtime = t.proto2, V.typeName = "google.protobuf.EnumOptions", V.fields = t.proto2.util.newFieldList(() => [{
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
        T: Y,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: K,
        repeated: !0
      }]);
      class W extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(W, e, a);
        }
      }
      a.EnumValueOptions = W, W.runtime = t.proto2, W.typeName = "google.protobuf.EnumValueOptions", W.fields = t.proto2.util.newFieldList(() => [{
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
        T: Y,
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
        T: B,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: K,
        repeated: !0
      }]);
      class H extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(H, e, a);
        }
      }
      a.ServiceOptions = H, H.runtime = t.proto2, H.typeName = "google.protobuf.ServiceOptions", H.fields = t.proto2.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: Y,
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
        T: K,
        repeated: !0
      }]);
      class $ extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals($, e, a);
        }
      }
      a.MethodOptions = $, $.runtime = t.proto2, $.typeName = "google.protobuf.MethodOptions", $.fields = t.proto2.util.newFieldList(() => [{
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
        T: Y,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: K,
        repeated: !0
      }]), function (e) {
        e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(T || (a.MethodOptions_IdempotencyLevel = T = {})), t.proto2.util.setEnumType(T, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class K extends s.Message {
        constructor(e) {
          super(), this.name = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(K, e, a);
        }
      }
      a.UninterpretedOption = K, K.runtime = t.proto2, K.typeName = "google.protobuf.UninterpretedOption", K.fields = t.proto2.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: j,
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
      class j extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(j, e, a);
        }
      }
      a.UninterpretedOption_NamePart = j, j.runtime = t.proto2, j.typeName = "google.protobuf.UninterpretedOption.NamePart", j.fields = t.proto2.util.newFieldList(() => [{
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
      class Y extends s.Message {
        constructor(e) {
          super(), t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(Y, e, a);
        }
      }
      a.FeatureSet = Y, Y.runtime = t.proto2, Y.typeName = "google.protobuf.FeatureSet", Y.fields = t.proto2.util.newFieldList(() => [{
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
        T: t.proto2.getEnumType(h),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: t.proto2.getEnumType(f),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: t.proto2.getEnumType(v),
        opt: !0
      }]), function (e) {
        e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(_ || (a.FeatureSet_FieldPresence = _ = {})), t.proto2.util.setEnumType(_, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }(g || (a.FeatureSet_EnumType = g = {})), t.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.EnumType", [{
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
      }(k || (a.FeatureSet_RepeatedFieldEncoding = k = {})), t.proto2.util.setEnumType(k, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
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
      }(h || (a.FeatureSet_Utf8Validation = h = {})), t.proto2.util.setEnumType(h, "google.protobuf.FeatureSet.Utf8Validation", [{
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
      }(f || (a.FeatureSet_MessageEncoding = f = {})), t.proto2.util.setEnumType(f, "google.protobuf.FeatureSet.MessageEncoding", [{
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
      }(v || (a.FeatureSet_JsonFormat = v = {})), t.proto2.util.setEnumType(v, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]);
      class J extends s.Message {
        constructor(e) {
          super(), this.defaults = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(J, e, a);
        }
      }
      a.FeatureSetDefaults = J, J.runtime = t.proto2, J.typeName = "google.protobuf.FeatureSetDefaults", J.fields = t.proto2.util.newFieldList(() => [{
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
          return t.proto2.util.equals(z, e, a);
        }
      }
      a.FeatureSetDefaults_FeatureSetEditionDefault = z, z.runtime = t.proto2, z.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", z.fields = t.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: t.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: Y,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: Y,
        opt: !0
      }]);
      class X extends s.Message {
        constructor(e) {
          super(), this.location = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(X, e, a);
        }
      }
      a.SourceCodeInfo = X, X.runtime = t.proto2, X.typeName = "google.protobuf.SourceCodeInfo", X.fields = t.proto2.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: Q,
        repeated: !0
      }]);
      class Q extends s.Message {
        constructor(e) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(Q, e, a);
        }
      }
      a.SourceCodeInfo_Location = Q, Q.runtime = t.proto2, Q.typeName = "google.protobuf.SourceCodeInfo.Location", Q.fields = t.proto2.util.newFieldList(() => [{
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
      class Z extends s.Message {
        constructor(e) {
          super(), this.annotation = [], t.proto2.util.initPartial(e, this);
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
          return t.proto2.util.equals(Z, e, a);
        }
      }
      a.GeneratedCodeInfo = Z, Z.runtime = t.proto2, Z.typeName = "google.protobuf.GeneratedCodeInfo", Z.fields = t.proto2.util.newFieldList(() => [{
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
          return t.proto2.util.equals(ee, e, a);
        }
      }
      a.GeneratedCodeInfo_Annotation = ee, ee.runtime = t.proto2, ee.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", ee.fields = t.proto2.util.newFieldList(() => [{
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
        T: t.proto2.getEnumType(E),
        opt: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
      }(E || (a.GeneratedCodeInfo_Annotation_Semantic = E = {})), t.proto2.util.setEnumType(E, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);