var bZ = t.makeMessageType("aiserver.v1.User", () => [{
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
  ZAn = t.makeMessageType("aiserver.v1.Session", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: t.getEnumType(DZ)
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
  DZ = t.makeEnum("aiserver.v1.Session.SessionType", [{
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
  eNn = t.makeMessageType("aiserver.v1.ListActiveSessionsRequest", []),
  nNn = t.makeMessageType("aiserver.v1.ListActiveSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: ZAn,
    repeated: !0
  }]),
  aNn = t.makeMessageType("aiserver.v1.RevokeSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: t.getEnumType(DZ)
  }]),
  tNn = t.makeMessageType("aiserver.v1.RevokeSessionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  rNn = t.makeMessageType("aiserver.v1.RevokeCurrentSessionRequest", []),
  sNn = t.makeMessageType("aiserver.v1.RevokeCurrentSessionResponse", []),
  oNn = t.makeMessageType("aiserver.v1.GetSessionTokenRequest", () => [{
    no: 1,
    name: "user",
    kind: "message",
    T: bZ
  }, {
    no: 2,
    name: "destination",
    kind: "enum",
    T: t.getEnumType(iNn)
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
  iNn = t.makeEnum("aiserver.v1.GetSessionTokenRequest.Destination", [{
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
  lNn = t.makeMessageType("aiserver.v1.GetSessionTokenResponse", () => [{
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
    T: mNn,
    opt: !0
  }, {
    no: 8,
    name: "workos_authkit_required",
    kind: "message",
    T: cNn,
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
  mNn = t.makeMessageType("aiserver.v1.WorkosSsoRequiredContinuation", () => [{
    no: 1,
    name: "connection_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  cNn = t.makeMessageType("aiserver.v1.WorkosAuthkitRequiredContinuation", []),
  dNn = t.makeMessageType("aiserver.v1.RefreshMobileSessionRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  uNn = t.makeMessageType("aiserver.v1.RefreshMobileSessionResponse", () => [{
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
  pNn = t.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  _Nn = t.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyResponse", []),
  TNn = t.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairRequest", []),
  gNn = t.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairResponse", () => [{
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
  kNn = t.makeMessageType("aiserver.v1.CheckSessionTokenRequest", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: bZ
  }]),
  vNn = t.makeMessageType("aiserver.v1.CheckSessionTokenResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "validity",
    kind: "enum",
    T: t.getEnumType(hNn)
  }]),
  hNn = t.makeEnum("aiserver.v1.CheckSessionTokenResponse.Validity", [{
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
  fNn = t.makeMessageType("aiserver.v1.CreateMobileSessionRequest", []),
  ENn = t.makeMessageType("aiserver.v1.CreateMobileSessionResponse", () => [{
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
  RNn = t.makeMessageType("aiserver.v1.UpgradeMobileSessionRequest", []),
  SNn = t.makeMessageType("aiserver.v1.UpgradeMobileSessionResponse", () => [{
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
  yNn = t.makeMessageType("aiserver.v1.CustomerIdRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  CNn = t.makeMessageType("aiserver.v1.CustomerIdResponse", () => [{
    no: 1,
    name: "customer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  INn = t.makeMessageType("aiserver.v1.MarkPrivacyRequest", () => [{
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
  ANn = t.makeMessageType("aiserver.v1.MarkPrivacyResponse", []),
  NNn = t.makeMessageType("aiserver.v1.GetEmailRequest", []),
  MNn = t.makeMessageType("aiserver.v1.GetEmailResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: t.getEnumType(UZ)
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
  UZ = t.makeEnum("aiserver.v1.GetEmailResponse.SignUpType", [{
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
  ONn = t.makeMessageType("aiserver.v1.GetUserMetaRequest", []),
  PNn = t.makeMessageType("aiserver.v1.GetUserMetaResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: t.getEnumType(UZ)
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
  bNn = t.makeMessageType("aiserver.v1.EmailValidRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  DNn = t.makeMessageType("aiserver.v1.EmailValidResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }]),
  UNn = t.makeMessageType("aiserver.v1.SwitchCmdKFractionRequest", () => [{
    no: 1,
    name: "use_turbo",
    kind: "scalar",
    T: 8
  }]),
  wNn = t.makeMessageType("aiserver.v1.SwitchCmdKFractionResponse", []),
  LNn = t.makeMessageType("aiserver.v1.SetPrivacyModeRequest", () => [{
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
  GNn = t.makeMessageType("aiserver.v1.SetPrivacyModeResponse", []),
  xNn = t.makeMessageType("aiserver.v1.ListJwtPublicKeysRequest", []),
  BNn = t.makeMessageType("aiserver.v1.JwtPublicKey", () => [{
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
  FNn = t.makeMessageType("aiserver.v1.ListJwtPublicKeysResponse", () => [{
    no: 1,
    name: "keys",
    kind: "message",
    T: BNn,
    repeated: !0
  }]),
  qNn = t.makeMessageType("aiserver.v1.IsDomainForcedToSsoRequest", () => [{
    no: 1,
    name: "domain",
    kind: "scalar",
    T: 9
  }]),
  HNn = t.makeMessageType("aiserver.v1.IsDomainForcedToSsoResponse", () => [{
    no: 1,
    name: "forced_to_sso",
    kind: "scalar",
    T: 8
  }]),
  VNn = {
    typeName: "aiserver.v1.AuthService",
    methods: {
      getEmail: {
        name: "GetEmail",
        I: NNn,
        O: MNn,
        kind: c.Unary
      },
      getUserMeta: {
        name: "GetUserMeta",
        I: ONn,
        O: PNn,
        kind: c.Unary
      },
      emailValid: {
        name: "EmailValid",
        I: bNn,
        O: DNn,
        kind: c.Unary
      },
      markPrivacy: {
        name: "MarkPrivacy",
        I: INn,
        O: ANn,
        kind: c.Unary
      },
      switchCmdKFraction: {
        name: "SwitchCmdKFraction",
        I: UNn,
        O: wNn,
        kind: c.Unary
      },
      getCustomerId: {
        name: "GetCustomerId",
        I: yNn,
        O: CNn,
        kind: c.Unary
      },
      setPrivacyMode: {
        name: "SetPrivacyMode",
        I: LNn,
        O: GNn,
        kind: c.Unary
      },
      getSessionToken: {
        name: "GetSessionToken",
        I: oNn,
        O: lNn,
        kind: c.Unary
      },
      checkSessionToken: {
        name: "CheckSessionToken",
        I: kNn,
        O: vNn,
        kind: c.Unary
      },
      createMobileSession: {
        name: "CreateMobileSession",
        I: fNn,
        O: ENn,
        kind: c.Unary
      },
      upgradeMobileSession: {
        name: "UpgradeMobileSession",
        I: RNn,
        O: SNn,
        kind: c.Unary
      },
      refreshMobileSession: {
        name: "RefreshMobileSession",
        I: dNn,
        O: uNn,
        kind: c.Unary
      },
      revokeMobileSessionFamily: {
        name: "RevokeMobileSessionFamily",
        I: pNn,
        O: _Nn,
        kind: c.Unary
      },
      convertMobileSessionToRefreshPair: {
        name: "ConvertMobileSessionToRefreshPair",
        I: TNn,
        O: gNn,
        kind: c.Unary
      },
      listActiveSessions: {
        name: "ListActiveSessions",
        I: eNn,
        O: nNn,
        kind: c.Unary
      },
      revokeSession: {
        name: "RevokeSession",
        I: aNn,
        O: tNn,
        kind: c.Unary
      },
      revokeCurrentSession: {
        name: "RevokeCurrentSession",
        I: rNn,
        O: sNn,
        kind: c.Unary
      },
      listJwtPublicKeys: {
        name: "ListJwtPublicKeys",
        I: xNn,
        O: FNn,
        kind: c.Unary
      },
      isDomainForcedToSso: {
        name: "IsDomainForcedToSso",
        I: qNn,
        O: HNn,
        kind: c.Unary
      }
    }
  };
T(), T();