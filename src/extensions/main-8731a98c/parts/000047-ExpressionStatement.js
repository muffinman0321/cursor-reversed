$o.runtime = Jn, $o.typeName = "google.protobuf.Type", $o.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fields",
      kind: "message",
      T: Wo,
      repeated: !0
    }, {
      no: 3,
      name: "oneofs",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "options",
      kind: "message",
      T: ti,
      repeated: !0
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: Yo
    }, {
      no: 6,
      name: "syntax",
      kind: "enum",
      T: Jn.getEnumType(Go)
    }, {
      no: 7,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const Ko = class e extends mt {
      constructor(e) {
        super(), this.kind = 0, this.cardinality = 0, this.number = 0, this.name = "", this.typeUrl = "", this.oneofIndex = 0, this.packed = !1, this.options = [], this.jsonName = "", this.defaultValue = "", Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Ko.runtime = Jn, Ko.typeName = "google.protobuf.Field", Ko.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: Jn.getEnumType(Xo)
    }, {
      no: 2,
      name: "cardinality",
      kind: "enum",
      T: Jn.getEnumType(Ho)
    }, {
      no: 3,
      name: "number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "oneof_index",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "packed",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "options",
      kind: "message",
      T: ti,
      repeated: !0
    }, {
      no: 10,
      name: "json_name",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "default_value",
      kind: "scalar",
      T: 9
    }]);
    let Wo = Ko;
    var Xo = (e => (e[e.TYPE_UNKNOWN = 0] = "TYPE_UNKNOWN", e[e.TYPE_DOUBLE = 1] = "TYPE_DOUBLE", e[e.TYPE_FLOAT = 2] = "TYPE_FLOAT", e[e.TYPE_INT64 = 3] = "TYPE_INT64", e[e.TYPE_UINT64 = 4] = "TYPE_UINT64", e[e.TYPE_INT32 = 5] = "TYPE_INT32", e[e.TYPE_FIXED64 = 6] = "TYPE_FIXED64", e[e.TYPE_FIXED32 = 7] = "TYPE_FIXED32", e[e.TYPE_BOOL = 8] = "TYPE_BOOL", e[e.TYPE_STRING = 9] = "TYPE_STRING", e[e.TYPE_GROUP = 10] = "TYPE_GROUP", e[e.TYPE_MESSAGE = 11] = "TYPE_MESSAGE", e[e.TYPE_BYTES = 12] = "TYPE_BYTES", e[e.TYPE_UINT32 = 13] = "TYPE_UINT32", e[e.TYPE_ENUM = 14] = "TYPE_ENUM", e[e.TYPE_SFIXED32 = 15] = "TYPE_SFIXED32", e[e.TYPE_SFIXED64 = 16] = "TYPE_SFIXED64", e[e.TYPE_SINT32 = 17] = "TYPE_SINT32", e[e.TYPE_SINT64 = 18] = "TYPE_SINT64", e))(Xo || {});
    Jn.util.setEnumType(Xo, "google.protobuf.Field.Kind", [{
      no: 0,
      name: "TYPE_UNKNOWN"
    }, {
      no: 1,
      name: "TYPE_DOUBLE"
    }, {
      no: 2,
      name: "TYPE_FLOAT"
    }, {
      no: 3,
      name: "TYPE_INT64"
    }, {
      no: 4,
      name: "TYPE_UINT64"
    }, {
      no: 5,
      name: "TYPE_INT32"
    }, {
      no: 6,
      name: "TYPE_FIXED64"
    }, {
      no: 7,
      name: "TYPE_FIXED32"
    }, {
      no: 8,
      name: "TYPE_BOOL"
    }, {
      no: 9,
      name: "TYPE_STRING"
    }, {
      no: 10,
      name: "TYPE_GROUP"
    }, {
      no: 11,
      name: "TYPE_MESSAGE"
    }, {
      no: 12,
      name: "TYPE_BYTES"
    }, {
      no: 13,
      name: "TYPE_UINT32"
    }, {
      no: 14,
      name: "TYPE_ENUM"
    }, {
      no: 15,
      name: "TYPE_SFIXED32"
    }, {
      no: 16,
      name: "TYPE_SFIXED64"
    }, {
      no: 17,
      name: "TYPE_SINT32"
    }, {
      no: 18,
      name: "TYPE_SINT64"
    }]);
    var Ho = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REQUIRED = 2] = "REQUIRED", e[e.REPEATED = 3] = "REPEATED", e))(Ho || {});
    Jn.util.setEnumType(Ho, "google.protobuf.Field.Cardinality", [{
      no: 0,
      name: "CARDINALITY_UNKNOWN"
    }, {
      no: 1,
      name: "CARDINALITY_OPTIONAL"
    }, {
      no: 2,
      name: "CARDINALITY_REQUIRED"
    }, {
      no: 3,
      name: "CARDINALITY_REPEATED"
    }]);
    const zo = class e extends mt {
      constructor(e) {
        super(), this.name = "", this.enumvalue = [], this.options = [], this.syntax = 0, this.edition = "", Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    zo.runtime = Jn, zo.typeName = "google.protobuf.Enum", zo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enumvalue",
      kind: "message",
      T: Qo,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: ti,
      repeated: !0
    }, {
      no: 4,
      name: "source_context",
      kind: "message",
      T: Yo
    }, {
      no: 5,
      name: "syntax",
      kind: "enum",
      T: Jn.getEnumType(Go)
    }, {
      no: 6,
      name: "edition",
      kind: "scalar",
      T: 9
    }]);
    const Zo = class e extends mt {
      constructor(e) {
        super(), this.name = "", this.number = 0, this.options = [], Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    Zo.runtime = Jn, Zo.typeName = "google.protobuf.EnumValue", Zo.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: ti,
      repeated: !0
    }]);
    let Qo = Zo;
    const ei = class e extends mt {
      constructor(e) {
        super(), this.name = "", Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    ei.runtime = Jn, ei.typeName = "google.protobuf.Option", ei.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "message",
      T: yo
    }]);
    let ti = ei;
    const ni = class e extends mt {
      constructor(e) {
        super(), this.name = "", this.methods = [], this.options = [], this.version = "", this.mixins = [], this.syntax = Go.PROTO2, Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    ni.runtime = Jn, ni.typeName = "google.protobuf.Api", ni.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "methods",
      kind: "message",
      T: oi,
      repeated: !0
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: ti,
      repeated: !0
    }, {
      no: 4,
      name: "version",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: Yo
    }, {
      no: 6,
      name: "mixins",
      kind: "message",
      T: si,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: Jn.getEnumType(Go)
    }]);
    const ri = class e extends mt {
      constructor(e) {
        super(), this.name = "", this.requestTypeUrl = "", this.requestStreaming = !1, this.responseTypeUrl = "", this.responseStreaming = !1, this.options = [], this.syntax = Go.PROTO2, Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    ri.runtime = Jn, ri.typeName = "google.protobuf.Method", ri.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "request_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "response_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "response_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "options",
      kind: "message",
      T: ti,
      repeated: !0
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: Jn.getEnumType(Go)
    }]);
    let oi = ri;
    const ii = class e extends mt {
      constructor(e) {
        super(), this.name = "", this.root = "", Jn.util.initPartial(e, this);
      }
      static fromBinary(t, n) {
        return new e().fromBinary(t, n);
      }
      static fromJson(t, n) {
        return new e().fromJson(t, n);
      }
      static fromJsonString(t, n) {
        return new e().fromJsonString(t, n);
      }
      static equals(t, n) {
        return Jn.util.equals(e, t, n);
      }
    };
    ii.runtime = Jn, ii.typeName = "google.protobuf.Mixin", ii.fields = Jn.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "root",
      kind: "scalar",
      T: 9
    }]);
    let si = ii;
    const ai = Jn.makeMessageType("aiserver.v1.User", () => [{
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "email",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "email_verified",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "first_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "last_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "created_at",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "updated_at",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      ui = Jn.makeMessageType("aiserver.v1.Session", () => [{
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "type",
        kind: "enum",
        T: Jn.getEnumType(li)
      }, {
        no: 3,
        name: "created_at",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "expires_at",
        kind: "scalar",
        T: 9
      }]),
      li = Jn.makeEnum("aiserver.v1.Session.SessionType", [{
        no: 0,
        name: "SESSION_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SESSION_TYPE_WEB",
        localName: "WEB"
      }, {
        no: 2,
        name: "SESSION_TYPE_CLIENT",
        localName: "CLIENT"
      }, {
        no: 3,
        name: "SESSION_TYPE_BUGBOT",
        localName: "BUGBOT"
      }, {
        no: 4,
        name: "SESSION_TYPE_BACKGROUND_AGENT",
        localName: "BACKGROUND_AGENT"
      }, {
        no: 5,
        name: "SESSION_TYPE_SUPPORT_IMPERSONATION",
        localName: "SUPPORT_IMPERSONATION"
      }, {
        no: 6,
        name: "SESSION_TYPE_API_KEY_TOKEN",
        localName: "API_KEY_TOKEN"
      }, {
        no: 7,
        name: "SESSION_TYPE_TRAINING",
        localName: "TRAINING"
      }, {
        no: 8,
        name: "SESSION_TYPE_EXEC_DAEMON",
        localName: "EXEC_DAEMON"
      }, {
        no: 9,
        name: "SESSION_TYPE_GRAPHITE",
        localName: "GRAPHITE"
      }, {
        no: 10,
        name: "SESSION_TYPE_MOBILE",
        localName: "MOBILE"
      }, {
        no: 11,
        name: "SESSION_TYPE_SAND_MOBILE",
        localName: "SAND_MOBILE"
      }]),
      ci = Jn.makeMessageType("aiserver.v1.ListActiveSessionsRequest", []),
      pi = Jn.makeMessageType("aiserver.v1.ListActiveSessionsResponse", () => [{
        no: 1,
        name: "sessions",
        kind: "message",
        T: ui,
        repeated: !0
      }]),
      di = Jn.makeMessageType("aiserver.v1.RevokeSessionRequest", () => [{
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "type",
        kind: "enum",
        T: Jn.getEnumType(li)
      }]),
      fi = Jn.makeMessageType("aiserver.v1.RevokeSessionResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      mi = Jn.makeMessageType("aiserver.v1.RevokeCurrentSessionRequest", []),
      hi = Jn.makeMessageType("aiserver.v1.RevokeCurrentSessionResponse", []),
      gi = Jn.makeMessageType("aiserver.v1.GetSessionTokenRequest", () => [{
        no: 1,
        name: "user",
        kind: "message",
        T: ai
      }, {
        no: 2,
        name: "destination",
        kind: "enum",
        T: Jn.getEnumType(yi)
      }, {
        no: 3,
        name: "stub",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "code",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "code_verifier",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "redirect_uri",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "issue_refresh_token",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      yi = Jn.makeEnum("aiserver.v1.GetSessionTokenRequest.Destination", [{
        no: 0,
        name: "DESTINATION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DESTINATION_PORTAL",
        localName: "PORTAL"
      }, {
        no: 2,
        name: "DESTINATION_AISERVER",
        localName: "AISERVER"
      }, {
        no: 3,
        name: "DESTINATION_AUTH_PROXY",
        localName: "AUTH_PROXY"
      }]),
      Ti = Jn.makeMessageType("aiserver.v1.GetSessionTokenResponse", () => [{
        no: 1,
        name: "session_token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "should_show_trial",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "enable_trial_for_deep_control",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "was_auto_enrolled",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "refresh_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "workos_sso_required",
        kind: "message",
        T: wi,
        opt: !0
      }, {
        no: 8,
        name: "workos_authkit_required",
        kind: "message",
        T: Ei,
        opt: !0
      }, {
        no: 9,
        name: "xai_sso_cookie_value",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "xai_sso_rw_cookie_value",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      wi = Jn.makeMessageType("aiserver.v1.WorkosSsoRequiredContinuation", () => [{
        no: 1,
        name: "connection_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Ei = Jn.makeMessageType("aiserver.v1.WorkosAuthkitRequiredContinuation", []),
      vi = Jn.makeMessageType("aiserver.v1.RefreshMobileSessionRequest", () => [{
        no: 1,
        name: "refresh_token",
        kind: "scalar",
        T: 9
      }]),
      bi = Jn.makeMessageType("aiserver.v1.RefreshMobileSessionResponse", () => [{
        no: 1,
        name: "session_token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "refresh_token",
        kind: "scalar",
        T: 9
      }]),
      _i = Jn.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyRequest", () => [{
        no: 1,
        name: "refresh_token",
        kind: "scalar",
        T: 9
      }]),
      Si = Jn.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyResponse", []),
      Ni = Jn.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairRequest", []),
      ki = Jn.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairResponse", () => [{
        no: 1,
        name: "session_token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "refresh_token",
        kind: "scalar",
        T: 9
      }]),
      Ii = Jn.makeMessageType("aiserver.v1.CheckSessionTokenRequest", () => [{
        no: 1,
        name: "session_token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "user",
        kind: "message",
        T: ai
      }]),
      Oi = Jn.makeMessageType("aiserver.v1.CheckSessionTokenResponse", () => [{
        no: 1,
        name: "valid",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "validity",
        kind: "enum",
        T: Jn.getEnumType(Pi)
      }]),
      Pi = Jn.makeEnum("aiserver.v1.CheckSessionTokenResponse.Validity", [{
        no: 0,
        name: "VALIDITY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "VALIDITY_VALID",
        localName: "VALID"
      }, {
        no: 2,
        name: "VALIDITY_INVALID",
        localName: "INVALID"
      }]),
      Mi = Jn.makeMessageType("aiserver.v1.CreateMobileSessionRequest", []),
      Fi = Jn.makeMessageType("aiserver.v1.CreateMobileSessionResponse", () => [{
        no: 1,
        name: "session_token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "auth_id",
        kind: "scalar",
        T: 9
      }]),
      Ri = Jn.makeMessageType("aiserver.v1.UpgradeMobileSessionRequest", []),
      Di = Jn.makeMessageType("aiserver.v1.UpgradeMobileSessionResponse", () => [{
        no: 1,
        name: "session_token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workos_id",
        kind: "scalar",
        T: 9
      }]),
      Ai = Jn.makeMessageType("aiserver.v1.CustomerIdRequest", () => [{
        no: 1,
        name: "email",
        kind: "scalar",
        T: 9
      }]),
      Bi = Jn.makeMessageType("aiserver.v1.CustomerIdResponse", () => [{
        no: 1,
        name: "customer_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Ui = Jn.makeMessageType("aiserver.v1.MarkPrivacyRequest", () => [{
        no: 2,
        name: "current_privacy_mode",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "onboarding_privacy_mode",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 4,
        name: "is_using_current_and_onboarding_format",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "onboarding_data_privacy_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "time_elapsed_since_onboarding",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 7,
        name: "first_after_waiting_period",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 8,
        name: "configured_privacy_mode_for_settings",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 1,
        name: "privacy",
        kind: "scalar",
        T: 8
      }]),
      Ji = Jn.makeMessageType("aiserver.v1.MarkPrivacyResponse", []),
      xi = Jn.makeMessageType("aiserver.v1.GetEmailRequest", []),
      Li = Jn.makeMessageType("aiserver.v1.GetEmailResponse", () => [{
        no: 1,
        name: "email",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "sign_up_type",
        kind: "enum",
        T: Jn.getEnumType(Ci)
      }, {
        no: 3,
        name: "job_role",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "is_recently_created_user",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "use_case",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Ci = Jn.makeEnum("aiserver.v1.GetEmailResponse.SignUpType", [{
        no: 0,
        name: "SIGN_UP_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SIGN_UP_TYPE_AUTH_0",
        localName: "AUTH_0"
      }, {
        no: 2,
        name: "SIGN_UP_TYPE_GITHUB",
        localName: "GITHUB"
      }, {
        no: 3,
        name: "SIGN_UP_TYPE_GOOGLE",
        localName: "GOOGLE"
      }, {
        no: 4,
        name: "SIGN_UP_TYPE_WORKOS",
        localName: "WORKOS"
      }, {
        no: 5,
        name: "SIGN_UP_TYPE_GROK",
        localName: "GROK"
      }, {
        no: 6,
        name: "SIGN_UP_TYPE_X",
        localName: "X"
      }]),
      ji = Jn.makeMessageType("aiserver.v1.GetUserMetaRequest", []),
      qi = Jn.makeMessageType("aiserver.v1.GetUserMetaResponse", () => [{
        no: 1,
        name: "email",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "sign_up_type",
        kind: "enum",
        T: Jn.getEnumType(Ci)
      }, {
        no: 3,
        name: "user_id",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "workos_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "profile_picture_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Vi = Jn.makeMessageType("aiserver.v1.EmailValidRequest", () => [{
        no: 1,
        name: "email",
        kind: "scalar",
        T: 9
      }]),
      Yi = Jn.makeMessageType("aiserver.v1.EmailValidResponse", () => [{
        no: 1,
        name: "valid",
        kind: "scalar",
        T: 8
      }]),
      Gi = Jn.makeMessageType("aiserver.v1.SwitchCmdKFractionRequest", () => [{
        no: 1,
        name: "use_turbo",
        kind: "scalar",
        T: 8
      }]),
      $i = Jn.makeMessageType("aiserver.v1.SwitchCmdKFractionResponse", []),
      Ki = Jn.makeMessageType("aiserver.v1.SetPrivacyModeRequest", () => [{
        no: 1,
        name: "privacy_mode_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "machine_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "new_onboarding_done",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "new_change_management_done",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "eligible_for_snippet_learning",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "timestamp_of_onboarding",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 7,
        name: "timestamp_of_change_management",
        kind: "scalar",
        T: 3,
        opt: !0
      }]),
      Wi = Jn.makeMessageType("aiserver.v1.SetPrivacyModeResponse", []),
      Xi = Jn.makeMessageType("aiserver.v1.ListJwtPublicKeysRequest", []),
      Hi = Jn.makeMessageType("aiserver.v1.JwtPublicKey", () => [{
        no: 1,
        name: "kid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "public_key",
        kind: "scalar",
        T: 9
      }]),
      zi = Jn.makeMessageType("aiserver.v1.ListJwtPublicKeysResponse", () => [{
        no: 1,
        name: "keys",
        kind: "message",
        T: Hi,
        repeated: !0
      }]),
      Zi = Jn.makeMessageType("aiserver.v1.IsDomainForcedToSsoRequest", () => [{
        no: 1,
        name: "domain",
        kind: "scalar",
        T: 9
      }]),
      Qi = Jn.makeMessageType("aiserver.v1.IsDomainForcedToSsoResponse", () => [{
        no: 1,
        name: "forced_to_sso",
        kind: "scalar",
        T: 8
      }]),
      es = {
        typeName: "aiserver.v1.AuthService",
        methods: {
          getEmail: {
            name: "GetEmail",
            I: xi,
            O: Li,
            kind: Ln.Unary
          },
          getUserMeta: {
            name: "GetUserMeta",
            I: ji,
            O: qi,
            kind: Ln.Unary
          },
          emailValid: {
            name: "EmailValid",
            I: Vi,
            O: Yi,
            kind: Ln.Unary
          },
          markPrivacy: {
            name: "MarkPrivacy",
            I: Ui,
            O: Ji,
            kind: Ln.Unary
          },
          switchCmdKFraction: {
            name: "SwitchCmdKFraction",
            I: Gi,
            O: $i,
            kind: Ln.Unary
          },
          getCustomerId: {
            name: "GetCustomerId",
            I: Ai,
            O: Bi,
            kind: Ln.Unary
          },
          setPrivacyMode: {
            name: "SetPrivacyMode",
            I: Ki,
            O: Wi,
            kind: Ln.Unary
          },
          getSessionToken: {
            name: "GetSessionToken",
            I: gi,
            O: Ti,
            kind: Ln.Unary
          },
          checkSessionToken: {
            name: "CheckSessionToken",
            I: Ii,
            O: Oi,
            kind: Ln.Unary
          },
          createMobileSession: {
            name: "CreateMobileSession",
            I: Mi,
            O: Fi,
            kind: Ln.Unary
          },
          upgradeMobileSession: {
            name: "UpgradeMobileSession",
            I: Ri,
            O: Di,
            kind: Ln.Unary
          },
          refreshMobileSession: {
            name: "RefreshMobileSession",
            I: vi,
            O: bi,
            kind: Ln.Unary
          },
          revokeMobileSessionFamily: {
            name: "RevokeMobileSessionFamily",
            I: _i,
            O: Si,
            kind: Ln.Unary
          },
          convertMobileSessionToRefreshPair: {
            name: "ConvertMobileSessionToRefreshPair",
            I: Ni,
            O: ki,
            kind: Ln.Unary
          },
          listActiveSessions: {
            name: "ListActiveSessions",
            I: ci,
            O: pi,
            kind: Ln.Unary
          },
          revokeSession: {
            name: "RevokeSession",
            I: di,
            O: fi,
            kind: Ln.Unary
          },
          revokeCurrentSession: {
            name: "RevokeCurrentSession",
            I: mi,
            O: hi,
            kind: Ln.Unary
          },
          listJwtPublicKeys: {
            name: "ListJwtPublicKeys",
            I: Xi,
            O: zi,
            kind: Ln.Unary
          },
          isDomainForcedToSso: {
            name: "IsDomainForcedToSso",
            I: Zi,
            O: Qi,
            kind: Ln.Unary
          }
        }
      };
    const ts = Jn.makeEnum("aiserver.v1.BugbotDeeplinkEventKind", [{
        no: 0,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_CLICKED",
        localName: "CLICKED"
      }, {
        no: 2,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_DIALOG_SHOWN",
        localName: "HANDLED_DIALOG_SHOWN"
      }, {
        no: 3,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_CHAT_CREATED",
        localName: "HANDLED_CHAT_CREATED"
      }, {
        no: 4,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_ERROR",
        localName: "ERROR"
      }, {
        no: 5,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_FIX_IN_WEB",
        localName: "HANDLED_FIX_IN_WEB"
      }]),
      ns = Jn.makeEnum("aiserver.v1.BugbotFeedbackReaction", [{
        no: 0,
        name: "BUGBOT_FEEDBACK_REACTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGBOT_FEEDBACK_REACTION_THUMBS_UP",
        localName: "THUMBS_UP"
      }, {
        no: 2,
        name: "BUGBOT_FEEDBACK_REACTION_THUMBS_DOWN",
        localName: "THUMBS_DOWN"
      }]),
      rs = Jn.makeEnum("aiserver.v1.BugBotRunStatus", [{
        no: 0,
        name: "BUG_BOT_RUN_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUG_BOT_RUN_STATUS_NO_RUN",
        localName: "NO_RUN"
      }, {
        no: 2,
        name: "BUG_BOT_RUN_STATUS_IN_PROGRESS",
        localName: "IN_PROGRESS"
      }, {
        no: 3,
        name: "BUG_BOT_RUN_STATUS_COMPLETED",
        localName: "COMPLETED"
      }]),
      os = Jn.makeMessageType("aiserver.v1.BugLocation", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "code_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      is = Jn.makeMessageType("aiserver.v1.BugReport", () => [{
        no: 1,
        name: "locations",
        kind: "message",
        T: os,
        repeated: !0
      }, {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }, {
        no: 5,
        name: "category",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "severity",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "rationale",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "triggered_by_rule_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "model_confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }]),
      ss = Jn.makeMessageType("aiserver.v1.LogDeeplinkEventRequest", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "bug_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "comment_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "event",
        kind: "enum",
        T: Jn.getEnumType(ts)
      }]),
      as = Jn.makeMessageType("aiserver.v1.LogDeeplinkEventResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      us = Jn.makeMessageType("aiserver.v1.GetEncryptedBugDataRequest", () => [{
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
      }]),
      ls = Jn.makeMessageType("aiserver.v1.GetEncryptedBugDataResponse", () => [{
        no: 1,
        name: "bug_report",
        kind: "message",
        T: is
      }]),
      cs = Jn.makeMessageType("aiserver.v1.GetEncryptedBugDataMultipleRequest", () => [{
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
      }]),
      ps = Jn.makeMessageType("aiserver.v1.GetEncryptedBugDataMultipleResponse", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: is,
        repeated: !0
      }]),
      ds = Jn.makeMessageType("aiserver.v1.AddBugbotFeedbackRequest", () => [{
        no: 1,
        name: "comment_id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "reaction",
        kind: "enum",
        T: Jn.getEnumType(ns)
      }, {
        no: 3,
        name: "feedback",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      fs = Jn.makeMessageType("aiserver.v1.AddBugbotFeedbackResponse", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }]),
      ms = Jn.makeMessageType("aiserver.v1.GetBugBotRunEtaRequest", () => [{
        no: 1,
        name: "repository_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repository_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "pr_number",
        kind: "scalar",
        T: 5
      }]),
      hs = Jn.makeMessageType("aiserver.v1.GetBugBotRunEtaResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: Jn.getEnumType(rs)
      }, {
        no: 2,
        name: "estimated_completion_time_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }]),
      gs = {
        typeName: "aiserver.v1.BugbotService",
        methods: {
          logDeeplinkEvent: {
            name: "LogDeeplinkEvent",
            I: ss,
            O: as,
            kind: Ln.Unary
          },
          getEncryptedBugData: {
            name: "GetEncryptedBugData",
            I: us,
            O: ls,
            kind: Ln.Unary
          },
          getEncryptedBugDataMultiple: {
            name: "GetEncryptedBugDataMultiple",
            I: cs,
            O: ps,
            kind: Ln.Unary
          },
          addBugbotFeedback: {
            name: "AddBugbotFeedback",
            I: ds,
            O: fs,
            kind: Ln.Unary
          },
          getBugBotRunEta: {
            name: "GetBugBotRunEta",
            I: ms,
            O: hs,
            kind: Ln.Unary
          }
        }
      };
    var ys = (e => (e.BUGBOT_FIX_IN_CURSOR = "BUGBOT_FIX_IN_CURSOR", e.BUGBOT_FIX_ALL_IN_CURSOR = "BUGBOT_FIX_ALL_IN_CURSOR", e))(ys || {});
    const Ts = [0, 1];