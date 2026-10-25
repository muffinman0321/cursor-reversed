r.EnumOptions = L, L.runtime = n.proto2, L.typeName = "google.protobuf.EnumOptions", L.fields = n.proto2.util.newFieldList(() => [{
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
        T: H,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]);
      class G extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new G().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new G().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new G().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(G, t, r);
        }
      }
      r.EnumValueOptions = G, G.runtime = n.proto2, G.typeName = "google.protobuf.EnumValueOptions", G.fields = n.proto2.util.newFieldList(() => [{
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
        T: H,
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
        T: D,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]);
      class z extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new z().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new z().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new z().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(z, t, r);
        }
      }
      r.ServiceOptions = z, z.runtime = n.proto2, z.typeName = "google.protobuf.ServiceOptions", z.fields = n.proto2.util.newFieldList(() => [{
        no: 34,
        name: "features",
        kind: "message",
        T: H,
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
      class K extends s.Message {
        constructor(t) {
          super(), this.uninterpretedOption = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new K().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new K().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new K().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(K, t, r);
        }
      }
      r.MethodOptions = K, K.runtime = n.proto2, K.typeName = "google.protobuf.MethodOptions", K.fields = n.proto2.util.newFieldList(() => [{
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
        T: n.proto2.getEnumType(p),
        opt: !0,
        default: p.IDEMPOTENCY_UNKNOWN
      }, {
        no: 35,
        name: "features",
        kind: "message",
        T: H,
        opt: !0
      }, {
        no: 999,
        name: "uninterpreted_option",
        kind: "message",
        T: j,
        repeated: !0
      }]), function (t) {
        t[t.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", t[t.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", t[t.IDEMPOTENT = 2] = "IDEMPOTENT";
      }(p || (r.MethodOptions_IdempotencyLevel = p = {})), n.proto2.util.setEnumType(p, "google.protobuf.MethodOptions.IdempotencyLevel", [{
        no: 0,
        name: "IDEMPOTENCY_UNKNOWN"
      }, {
        no: 1,
        name: "NO_SIDE_EFFECTS"
      }, {
        no: 2,
        name: "IDEMPOTENT"
      }]);
      class j extends s.Message {
        constructor(t) {
          super(), this.name = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new j().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new j().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new j().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(j, t, r);
        }
      }
      r.UninterpretedOption = j, j.runtime = n.proto2, j.typeName = "google.protobuf.UninterpretedOption", j.fields = n.proto2.util.newFieldList(() => [{
        no: 2,
        name: "name",
        kind: "message",
        T: V,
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
      class V extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new V().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new V().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new V().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(V, t, r);
        }
      }
      r.UninterpretedOption_NamePart = V, V.runtime = n.proto2, V.typeName = "google.protobuf.UninterpretedOption.NamePart", V.fields = n.proto2.util.newFieldList(() => [{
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
      class H extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new H().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new H().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new H().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(H, t, r);
        }
      }
      r.FeatureSet = H, H.runtime = n.proto2, H.typeName = "google.protobuf.FeatureSet", H.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "field_presence",
        kind: "enum",
        T: n.proto2.getEnumType(h),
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
        T: n.proto2.getEnumType(_),
        opt: !0
      }, {
        no: 4,
        name: "utf8_validation",
        kind: "enum",
        T: n.proto2.getEnumType(y),
        opt: !0
      }, {
        no: 5,
        name: "message_encoding",
        kind: "enum",
        T: n.proto2.getEnumType(w),
        opt: !0
      }, {
        no: 6,
        name: "json_format",
        kind: "enum",
        T: n.proto2.getEnumType(J),
        opt: !0
      }]), function (t) {
        t[t.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", t[t.EXPLICIT = 1] = "EXPLICIT", t[t.IMPLICIT = 2] = "IMPLICIT", t[t.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
      }(h || (r.FeatureSet_FieldPresence = h = {})), n.proto2.util.setEnumType(h, "google.protobuf.FeatureSet.FieldPresence", [{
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
      }]), function (t) {
        t[t.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", t[t.OPEN = 1] = "OPEN", t[t.CLOSED = 2] = "CLOSED";
      }(g || (r.FeatureSet_EnumType = g = {})), n.proto2.util.setEnumType(g, "google.protobuf.FeatureSet.EnumType", [{
        no: 0,
        name: "ENUM_TYPE_UNKNOWN"
      }, {
        no: 1,
        name: "OPEN"
      }, {
        no: 2,
        name: "CLOSED"
      }]), function (t) {
        t[t.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", t[t.PACKED = 1] = "PACKED", t[t.EXPANDED = 2] = "EXPANDED";
      }(_ || (r.FeatureSet_RepeatedFieldEncoding = _ = {})), n.proto2.util.setEnumType(_, "google.protobuf.FeatureSet.RepeatedFieldEncoding", [{
        no: 0,
        name: "REPEATED_FIELD_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "PACKED"
      }, {
        no: 2,
        name: "EXPANDED"
      }]), function (t) {
        t[t.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", t[t.VERIFY = 2] = "VERIFY", t[t.NONE = 3] = "NONE";
      }(y || (r.FeatureSet_Utf8Validation = y = {})), n.proto2.util.setEnumType(y, "google.protobuf.FeatureSet.Utf8Validation", [{
        no: 0,
        name: "UTF8_VALIDATION_UNKNOWN"
      }, {
        no: 2,
        name: "VERIFY"
      }, {
        no: 3,
        name: "NONE"
      }]), function (t) {
        t[t.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", t[t.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", t[t.DELIMITED = 2] = "DELIMITED";
      }(w || (r.FeatureSet_MessageEncoding = w = {})), n.proto2.util.setEnumType(w, "google.protobuf.FeatureSet.MessageEncoding", [{
        no: 0,
        name: "MESSAGE_ENCODING_UNKNOWN"
      }, {
        no: 1,
        name: "LENGTH_PREFIXED"
      }, {
        no: 2,
        name: "DELIMITED"
      }]), function (t) {
        t[t.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", t[t.ALLOW = 1] = "ALLOW", t[t.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
      }(J || (r.FeatureSet_JsonFormat = J = {})), n.proto2.util.setEnumType(J, "google.protobuf.FeatureSet.JsonFormat", [{
        no: 0,
        name: "JSON_FORMAT_UNKNOWN"
      }, {
        no: 1,
        name: "ALLOW"
      }, {
        no: 2,
        name: "LEGACY_BEST_EFFORT"
      }]);
      class W extends s.Message {
        constructor(t) {
          super(), this.defaults = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new W().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new W().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new W().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(W, t, r);
        }
      }
      r.FeatureSetDefaults = W, W.runtime = n.proto2, W.typeName = "google.protobuf.FeatureSetDefaults", W.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "defaults",
        kind: "message",
        T: Q,
        repeated: !0
      }, {
        no: 4,
        name: "minimum_edition",
        kind: "enum",
        T: n.proto2.getEnumType(i),
        opt: !0
      }, {
        no: 5,
        name: "maximum_edition",
        kind: "enum",
        T: n.proto2.getEnumType(i),
        opt: !0
      }]);
      class Q extends s.Message {
        constructor(t) {
          super(), n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new Q().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new Q().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new Q().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(Q, t, r);
        }
      }
      r.FeatureSetDefaults_FeatureSetEditionDefault = Q, Q.runtime = n.proto2, Q.typeName = "google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault", Q.fields = n.proto2.util.newFieldList(() => [{
        no: 3,
        name: "edition",
        kind: "enum",
        T: n.proto2.getEnumType(i),
        opt: !0
      }, {
        no: 4,
        name: "overridable_features",
        kind: "message",
        T: H,
        opt: !0
      }, {
        no: 5,
        name: "fixed_features",
        kind: "message",
        T: H,
        opt: !0
      }]);
      class Y extends s.Message {
        constructor(t) {
          super(), this.location = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new Y().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new Y().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new Y().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(Y, t, r);
        }
      }
      r.SourceCodeInfo = Y, Y.runtime = n.proto2, Y.typeName = "google.protobuf.SourceCodeInfo", Y.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "location",
        kind: "message",
        T: X,
        repeated: !0
      }]);
      class X extends s.Message {
        constructor(t) {
          super(), this.path = [], this.span = [], this.leadingDetachedComments = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new X().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new X().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new X().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(X, t, r);
        }
      }
      r.SourceCodeInfo_Location = X, X.runtime = n.proto2, X.typeName = "google.protobuf.SourceCodeInfo.Location", X.fields = n.proto2.util.newFieldList(() => [{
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
        constructor(t) {
          super(), this.annotation = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new Z().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new Z().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new Z().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(Z, t, r);
        }
      }
      r.GeneratedCodeInfo = Z, Z.runtime = n.proto2, Z.typeName = "google.protobuf.GeneratedCodeInfo", Z.fields = n.proto2.util.newFieldList(() => [{
        no: 1,
        name: "annotation",
        kind: "message",
        T: tt,
        repeated: !0
      }]);
      class tt extends s.Message {
        constructor(t) {
          super(), this.path = [], n.proto2.util.initPartial(t, this);
        }
        static fromBinary(t, r) {
          return new tt().fromBinary(t, r);
        }
        static fromJson(t, r) {
          return new tt().fromJson(t, r);
        }
        static fromJsonString(t, r) {
          return new tt().fromJsonString(t, r);
        }
        static equals(t, r) {
          return n.proto2.util.equals(tt, t, r);
        }
      }
      r.GeneratedCodeInfo_Annotation = tt, tt.runtime = n.proto2, tt.typeName = "google.protobuf.GeneratedCodeInfo.Annotation", tt.fields = n.proto2.util.newFieldList(() => [{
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
        T: n.proto2.getEnumType(S),
        opt: !0
      }]), function (t) {
        t[t.NONE = 0] = "NONE", t[t.SET = 1] = "SET", t[t.ALIAS = 2] = "ALIAS";
      }(S || (r.GeneratedCodeInfo_Annotation_Semantic = S = {})), n.proto2.util.setEnumType(S, "google.protobuf.GeneratedCodeInfo.Annotation.Semantic", [{
        no: 0,
        name: "NONE"
      }, {
        no: 1,
        name: "SET"
      }, {
        no: 2,
        name: "ALIAS"
      }]);