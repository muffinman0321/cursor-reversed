n.EnumOptions = j, j.runtime = a.proto2, j.typeName = "google.protobuf.EnumOptions", j.fields = a.proto2.util.newFieldList(() => [{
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
        T: X,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: $,
        repeated: !0
      }]);
      class G extends r.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], a.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new G().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new G().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new G().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto2.util.equals(G, e, n);
        }
      }
      n.EnumValueOptions = G, G.runtime = a.proto2, G.typeName = "google.protobuf.EnumValueOptions", G.fields = a.proto2.util.newFieldList(() => [{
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
        T: X,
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
        T: $,
        repeated: !0
      }]);
      class Y extends r.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(Y, e, n);
        }
      }
      n.ServiceOptions = Y, Y.runtime = a.proto2, Y.typeName = "google.protobuf.ServiceOptions", Y.fields = a.proto2.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: X,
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
      class q extends r.Message {
        constructor(e) {
          super(), this.uninterpretedOption = [], a.proto2.util.initPartial(e, this);
        }
        static fromBinary(e, n) {
          return new q().fromBinary(e, n);
        }
        static fromJson(e, n) {
          return new q().fromJson(e, n);
        }
        static fromJsonString(e, n) {
          return new q().fromJsonString(e, n);
        }
        static equals(e, n) {
          return a.proto2.util.equals(q, e, n);
        }
      }
      n.MethodOptions = q, q.runtime = a.proto2, q.typeName = "google.protobuf.MethodOptions", q.fields = a.proto2.util.newFieldList(() => [{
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
        T: a.proto2.getEnumType(f),
        opt: !0,
        default: f.IDEMPOTENCY_UNKNOWN
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: X,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: $,
        repeated: !0
      }]), function (e) {
        e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(f || (n.MethodOptions_IdempotencyLevel = f = {})), a.proto2.util.setEnumType(f, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class $ extends r.Message {
        constructor(e) {
          super(), this.name = [], a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals($, e, n);
        }
      }
      n.UninterpretedOption = $, $.runtime = a.proto2, $.typeName = "google.protobuf.UninterpretedOption", $.fields = a.proto2.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: W,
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
      class W extends r.Message {
        constructor(e) {
          super(), a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(W, e, n);
        }
      }
      n.UninterpretedOption_NamePart = W, W.runtime = a.proto2, W.typeName = "google.protobuf.UninterpretedOption.NamePart", W.fields = a.proto2.util.newFieldList(() => [{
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
      class X extends r.Message {
        constructor(e) {
          super(), a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(X, e, n);
        }
      }
      n.FeatureSet = X, X.runtime = a.proto2, X.typeName = "google.protobuf.FeatureSet", X.fields = a.proto2.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: a.proto2.getEnumType(T),
        opt: !0
      }, {
        no: 2,
        name: "enum_type",
        kind: "enum",
        T: a.proto2.getEnumType(g),
        opt: !0
      }, {
        no: 3,
        name: "repeated_field_encoding",
        kind: "enum",
        T: a.proto2.getEnumType(_),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: a.proto2.getEnumType(y),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: a.proto2.getEnumType(h),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: a.proto2.getEnumType(E),
        opt: !0
      }]), function (e) {
        e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(T || (n.FeatureSet_FieldPresence = T = {})), a.proto2.util.setEnumType(T, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }(g || (n.FeatureSet_EnumType = g = {})), a.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.EnumType", [{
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
      }(_ || (n.FeatureSet_RepeatedFieldEncoding = _ = {})), a.proto2.util.setEnumType(_, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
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
      }(y || (n.FeatureSet_Utf8Validation = y = {})), a.proto2.util.setEnumType(y, "google.protobuf.FeatureSet.Utf8Validation", [{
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
      }(h || (n.FeatureSet_MessageEncoding = h = {})), a.proto2.util.setEnumType(h, "google.protobuf.FeatureSet.MessageEncoding", [{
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
      }(E || (n.FeatureSet_JsonFormat = E = {})), a.proto2.util.setEnumType(E, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]);
      class K extends r.Message {
        constructor(e) {
          super(), this.defaults = [], a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(K, e, n);
        }
      }
      n.FeatureSetDefaults = K, K.runtime = a.proto2, K.typeName = "google.protobuf.FeatureSetDefaults", K.fields = a.proto2.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: H,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: a.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: a.proto2.getEnumType(o),
        opt: !0
      }]);
      class H extends r.Message {
        constructor(e) {
          super(), a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(H, e, n);
        }
      }
      n.FeatureSetDefaults_FeatureSetEditionDefault = H, H.runtime = a.proto2, H.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", H.fields = a.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: a.proto2.getEnumType(o),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: X,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: X,
        opt: !0
      }]);
      class z extends r.Message {
        constructor(e) {
          super(), this.location = [], a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(z, e, n);
        }
      }
      n.SourceCodeInfo = z, z.runtime = a.proto2, z.typeName = "google.protobuf.SourceCodeInfo", z.fields = a.proto2.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: Q,
        repeated: !0
      }]);
      class Q extends r.Message {
        constructor(e) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(Q, e, n);
        }
      }
      n.SourceCodeInfo_Location = Q, Q.runtime = a.proto2, Q.typeName = "google.protobuf.SourceCodeInfo.Location", Q.fields = a.proto2.util.newFieldList(() => [{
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
      class Z extends r.Message {
        constructor(e) {
          super(), this.annotation = [], a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(Z, e, n);
        }
      }
      n.GeneratedCodeInfo = Z, Z.runtime = a.proto2, Z.typeName = "google.protobuf.GeneratedCodeInfo", Z.fields = a.proto2.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: ee,
        repeated: !0
      }]);
      class ee extends r.Message {
        constructor(e) {
          super(), this.path = [], a.proto2.util.initPartial(e, this);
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
          return a.proto2.util.equals(ee, e, n);
        }
      }
      n.GeneratedCodeInfo_Annotation = ee, ee.runtime = a.proto2, ee.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", ee.fields = a.proto2.util.newFieldList(() => [{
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
        T: a.proto2.getEnumType(k),
        opt: !0
      }]), function (e) {
        e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
      }(k || (n.GeneratedCodeInfo_Annotation_Semantic = k = {})), a.proto2.util.setEnumType(k, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);