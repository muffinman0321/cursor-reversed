t.EnumOptions = q, q.runtime = r.proto2, q.typeName = "google.protobuf.EnumOptions", q.fields = r.proto2.util.newFieldList(() => [{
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
        T: $,
        repeated: !0
      }]);
      class V extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(V, e, t);
        }
      }
      t.EnumValueOptions = V, V.runtime = r.proto2, V.typeName = "google.protobuf.EnumValueOptions", V.fields = r.proto2.util.newFieldList(() => [{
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
        T: C,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: $,
        repeated: !0
      }]);
      class Y extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(Y, e, t);
        }
      }
      t.ServiceOptions = Y, Y.runtime = r.proto2, Y.typeName = "google.protobuf.ServiceOptions", Y.fields = r.proto2.util.newFieldList(() => [{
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
        T: $,
        repeated: !0
      }]);
      class G extends o.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(G, e, t);
        }
      }
      t.MethodOptions = G, G.runtime = r.proto2, G.typeName = "google.protobuf.MethodOptions", G.fields = r.proto2.util.newFieldList(() => [{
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
        T: r.proto2.getEnumType(m),
        opt: !0,
        default: m.IDEMPOTENCY_UNKNOWN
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
        T: $,
        repeated: !0
      }]), function (e) {
        e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(m || (t.MethodOptions_IdempotencyLevel = m = {})), r.proto2.util.setEnumType(m, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class $ extends o.Message {
        constructor(e) {
          super(), this.name = [], r.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $().fromJsonString(e, t);
        }
        static equals(e, t) {
          return r.proto2.util.equals($, e, t);
        }
      }
      t.UninterpretedOption = $, $.runtime = r.proto2, $.typeName = "google.protobuf.UninterpretedOption", $.fields = r.proto2.util.newFieldList(() => [{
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
      class K extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(K, e, t);
        }
      }
      t.UninterpretedOption_NamePart = K, K.runtime = r.proto2, K.typeName = "google.protobuf.UninterpretedOption.NamePart", K.fields = r.proto2.util.newFieldList(() => [{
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
          super(), r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(W, e, t);
        }
      }
      t.FeatureSet = W, W.runtime = r.proto2, W.typeName = "google.protobuf.FeatureSet", W.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: r.proto2.getEnumType(h),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: r.proto2.getEnumType(g),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: r.proto2.getEnumType(y),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: r.proto2.getEnumType(T),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: r.proto2.getEnumType(w),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: r.proto2.getEnumType(E),
        opt: !0
      }]), function (e) {
        e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(h || (t.FeatureSet_FieldPresence = h = {})), r.proto2.util.setEnumType(h, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }(g || (t.FeatureSet_EnumType = g = {})), r.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.EnumType", [{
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
      }(y || (t.FeatureSet_RepeatedFieldEncoding = y = {})), r.proto2.util.setEnumType(y, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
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
      }(T || (t.FeatureSet_Utf8Validation = T = {})), r.proto2.util.setEnumType(T, "google.protobuf.FeatureSet.Utf8Validation", [{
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
      }(w || (t.FeatureSet_MessageEncoding = w = {})), r.proto2.util.setEnumType(w, "google.protobuf.FeatureSet.MessageEncoding", [{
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
      }(E || (t.FeatureSet_JsonFormat = E = {})), r.proto2.util.setEnumType(E, "google.protobuf.FeatureSet.JsonFormat", [{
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
          super(), this.defaults = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(X, e, t);
        }
      }
      t.FeatureSetDefaults = X, X.runtime = r.proto2, X.typeName = "google.protobuf.FeatureSetDefaults", X.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: H,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: r.proto2.getEnumType(i),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: r.proto2.getEnumType(i),
        opt: !0
      }]);
      class H extends o.Message {
        constructor(e) {
          super(), r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(H, e, t);
        }
      }
      t.FeatureSetDefaults_FeatureSetEditionDefault = H, H.runtime = r.proto2, H.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", H.fields = r.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: r.proto2.getEnumType(i),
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
          super(), this.location = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(z, e, t);
        }
      }
      t.SourceCodeInfo = z, z.runtime = r.proto2, z.typeName = "google.protobuf.SourceCodeInfo", z.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: Z,
        repeated: !0
      }]);
      class Z extends o.Message {
        constructor(e) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(Z, e, t);
        }
      }
      t.SourceCodeInfo_Location = Z, Z.runtime = r.proto2, Z.typeName = "google.protobuf.SourceCodeInfo.Location", Z.fields = r.proto2.util.newFieldList(() => [{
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
      class Q extends o.Message {
        constructor(e) {
          super(), this.annotation = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(Q, e, t);
        }
      }
      t.GeneratedCodeInfo = Q, Q.runtime = r.proto2, Q.typeName = "google.protobuf.GeneratedCodeInfo", Q.fields = r.proto2.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: ee,
        repeated: !0
      }]);
      class ee extends o.Message {
        constructor(e) {
          super(), this.path = [], r.proto2.util.initPartial(e, this);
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
          return r.proto2.util.equals(ee, e, t);
        }
      }
      t.GeneratedCodeInfo_Annotation = ee, ee.runtime = r.proto2, ee.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", ee.fields = r.proto2.util.newFieldList(() => [{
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
        T: r.proto2.getEnumType(v),
        opt: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
      }(v || (t.GeneratedCodeInfo_Annotation_Semantic = v = {})), r.proto2.util.setEnumType(v, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);