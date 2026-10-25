t.EnumOptions = $, $.runtime = n.proto2, $.typeName = "google.protobuf.EnumOptions", $.fields = n.proto2.util.newFieldList(() => [{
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
        T: K,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]);
      class j extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(j, e, t);
        }
      }
      t.EnumValueOptions = j, j.runtime = n.proto2, j.typeName = "google.protobuf.EnumValueOptions", j.fields = n.proto2.util.newFieldList(() => [{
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
        T: K,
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
        T: U,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]);
      class G extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new G().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new G().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new G().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(G, e, t);
        }
      }
      t.ServiceOptions = G, G.runtime = n.proto2, G.typeName = "google.protobuf.ServiceOptions", G.fields = n.proto2.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: K,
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
      class z extends s.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(z, e, t);
        }
      }
      t.MethodOptions = z, z.runtime = n.proto2, z.typeName = "google.protobuf.MethodOptions", z.fields = n.proto2.util.newFieldList(() => [{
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
        T: n.proto2.getEnumType(h),
        opt: !0,
        default: h.IDEMPOTENCY_UNKNOWN
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: K,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: W,
        repeated: !0
      }]), function (e) {
        e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(h || (t.MethodOptions_IdempotencyLevel = h = {})), n.proto2.util.setEnumType(h, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class W extends s.Message {
        constructor(e) {
          super(), this.name = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(W, e, t);
        }
      }
      t.UninterpretedOption = W, W.runtime = n.proto2, W.typeName = "google.protobuf.UninterpretedOption", W.fields = n.proto2.util.newFieldList(() => [{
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
      class H extends s.Message {
        constructor(e) {
          super(), n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(H, e, t);
        }
      }
      t.UninterpretedOption_NamePart = H, H.runtime = n.proto2, H.typeName = "google.protobuf.UninterpretedOption.NamePart", H.fields = n.proto2.util.newFieldList(() => [{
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
      class K extends s.Message {
        constructor(e) {
          super(), n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(K, e, t);
        }
      }
      t.FeatureSet = K, K.runtime = n.proto2, K.typeName = "google.protobuf.FeatureSet", K.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: n.proto2.getEnumType(f),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: n.proto2.getEnumType(g),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: n.proto2.getEnumType(y),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: n.proto2.getEnumType(w),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: n.proto2.getEnumType(v),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: n.proto2.getEnumType(_),
        opt: !0
      }]), function (e) {
        e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(f || (t.FeatureSet_FieldPresence = f = {})), n.proto2.util.setEnumType(f, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }(g || (t.FeatureSet_EnumType = g = {})), n.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.EnumType", [{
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
      }(y || (t.FeatureSet_RepeatedFieldEncoding = y = {})), n.proto2.util.setEnumType(y, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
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
      }(w || (t.FeatureSet_Utf8Validation = w = {})), n.proto2.util.setEnumType(w, "google.protobuf.FeatureSet.Utf8Validation", [{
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
      }(v || (t.FeatureSet_MessageEncoding = v = {})), n.proto2.util.setEnumType(v, "google.protobuf.FeatureSet.MessageEncoding", [{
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
      }(_ || (t.FeatureSet_JsonFormat = _ = {})), n.proto2.util.setEnumType(_, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]);
      class V extends s.Message {
        constructor(e) {
          super(), this.defaults = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(V, e, t);
        }
      }
      t.FeatureSetDefaults = V, V.runtime = n.proto2, V.typeName = "google.protobuf.FeatureSetDefaults", V.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: Y,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: n.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: n.proto2.getEnumType(o),
        opt: !0
      }]);
      class Y extends s.Message {
        constructor(e) {
          super(), n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(Y, e, t);
        }
      }
      t.FeatureSetDefaults_FeatureSetEditionDefault = Y, Y.runtime = n.proto2, Y.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", Y.fields = n.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: n.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: K,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: K,
        opt: !0
      }]);
      class Q extends s.Message {
        constructor(e) {
          super(), this.location = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(Q, e, t);
        }
      }
      t.SourceCodeInfo = Q, Q.runtime = n.proto2, Q.typeName = "google.protobuf.SourceCodeInfo", Q.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: X,
        repeated: !0
      }]);
      class X extends s.Message {
        constructor(e) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(X, e, t);
        }
      }
      t.SourceCodeInfo_Location = X, X.runtime = n.proto2, X.typeName = "google.protobuf.SourceCodeInfo.Location", X.fields = n.proto2.util.newFieldList(() => [{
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
          super(), this.annotation = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(Z, e, t);
        }
      }
      t.GeneratedCodeInfo = Z, Z.runtime = n.proto2, Z.typeName = "google.protobuf.GeneratedCodeInfo", Z.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: ee,
        repeated: !0
      }]);
      class ee extends s.Message {
        constructor(e) {
          super(), this.path = [], n.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto2.util.equals(ee, e, t);
        }
      }
      t.GeneratedCodeInfo_Annotation = ee, ee.runtime = n.proto2, ee.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", ee.fields = n.proto2.util.newFieldList(() => [{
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
        T: n.proto2.getEnumType(b),
        opt: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
      }(b || (t.GeneratedCodeInfo_Annotation_Semantic = b = {})), n.proto2.util.setEnumType(b, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);