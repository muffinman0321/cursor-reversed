var N6p = S.makeMessageType("aiserver.v1.User", () => [{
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
  jWb = S.makeMessageType("aiserver.v1.Session", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: S.getEnumType(O6p)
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
  O6p = S.makeEnum("aiserver.v1.Session.SessionType", [{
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
  VWb = S.makeMessageType("aiserver.v1.ListActiveSessionsRequest", []),
  qWb = S.makeMessageType("aiserver.v1.ListActiveSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: jWb,
    repeated: !0
  }]),
  zWb = S.makeMessageType("aiserver.v1.RevokeSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: S.getEnumType(O6p)
  }]),
  KWb = S.makeMessageType("aiserver.v1.RevokeSessionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  YWb = S.makeMessageType("aiserver.v1.RevokeCurrentSessionRequest", []),
  XWb = S.makeMessageType("aiserver.v1.RevokeCurrentSessionResponse", []),
  ZWb = S.makeMessageType("aiserver.v1.GetSessionTokenRequest", () => [{
    no: 1,
    name: "user",
    kind: "message",
    T: N6p
  }, {
    no: 2,
    name: "destination",
    kind: "enum",
    T: S.getEnumType(QWb)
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
  QWb = S.makeEnum("aiserver.v1.GetSessionTokenRequest.Destination", [{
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
  JWb = S.makeMessageType("aiserver.v1.GetSessionTokenResponse", () => [{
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
    T: eGb,
    opt: !0
  }, {
    no: 8,
    name: "workos_authkit_required",
    kind: "message",
    T: tGb,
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
  eGb = S.makeMessageType("aiserver.v1.WorkosSsoRequiredContinuation", () => [{
    no: 1,
    name: "connection_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  tGb = S.makeMessageType("aiserver.v1.WorkosAuthkitRequiredContinuation", []),
  nGb = S.makeMessageType("aiserver.v1.RefreshMobileSessionRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  iGb = S.makeMessageType("aiserver.v1.RefreshMobileSessionResponse", () => [{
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
  rGb = S.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  sGb = S.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyResponse", []),
  oGb = S.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairRequest", []),
  aGb = S.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairResponse", () => [{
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
  cGb = S.makeMessageType("aiserver.v1.CheckSessionTokenRequest", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: N6p
  }]),
  lGb = S.makeMessageType("aiserver.v1.CheckSessionTokenResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "validity",
    kind: "enum",
    T: S.getEnumType(uGb)
  }]),
  uGb = S.makeEnum("aiserver.v1.CheckSessionTokenResponse.Validity", [{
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
  dGb = S.makeMessageType("aiserver.v1.CreateMobileSessionRequest", []),
  hGb = S.makeMessageType("aiserver.v1.CreateMobileSessionResponse", () => [{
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
  pGb = S.makeMessageType("aiserver.v1.UpgradeMobileSessionRequest", []),
  mGb = S.makeMessageType("aiserver.v1.UpgradeMobileSessionResponse", () => [{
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
  gGb = S.makeMessageType("aiserver.v1.CustomerIdRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  fGb = S.makeMessageType("aiserver.v1.CustomerIdResponse", () => [{
    no: 1,
    name: "customer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  vGb = S.makeMessageType("aiserver.v1.MarkPrivacyRequest", () => [{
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
  _Gb = S.makeMessageType("aiserver.v1.MarkPrivacyResponse", []),
  bGb = S.makeMessageType("aiserver.v1.GetEmailRequest", []),
  yGb = S.makeMessageType("aiserver.v1.GetEmailResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: S.getEnumType(Iot)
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
  Iot = S.makeEnum("aiserver.v1.GetEmailResponse.SignUpType", [{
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
  SGb = S.makeMessageType("aiserver.v1.GetUserMetaRequest", []),
  kGb = S.makeMessageType("aiserver.v1.GetUserMetaResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: S.getEnumType(Iot)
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
  wGb = S.makeMessageType("aiserver.v1.EmailValidRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  CGb = S.makeMessageType("aiserver.v1.EmailValidResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }]),
  TGb = S.makeMessageType("aiserver.v1.SwitchCmdKFractionRequest", () => [{
    no: 1,
    name: "use_turbo",
    kind: "scalar",
    T: 8
  }]),
  EGb = S.makeMessageType("aiserver.v1.SwitchCmdKFractionResponse", []),
  IGb = S.makeMessageType("aiserver.v1.SetPrivacyModeRequest", () => [{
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
  xGb = S.makeMessageType("aiserver.v1.SetPrivacyModeResponse", []),
  AGb = S.makeMessageType("aiserver.v1.ListJwtPublicKeysRequest", []),
  RGb = S.makeMessageType("aiserver.v1.JwtPublicKey", () => [{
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
  MGb = S.makeMessageType("aiserver.v1.ListJwtPublicKeysResponse", () => [{
    no: 1,
    name: "keys",
    kind: "message",
    T: RGb,
    repeated: !0
  }]),
  DGb = S.makeMessageType("aiserver.v1.IsDomainForcedToSsoRequest", () => [{
    no: 1,
    name: "domain",
    kind: "scalar",
    T: 9
  }]),
  PGb = S.makeMessageType("aiserver.v1.IsDomainForcedToSsoResponse", () => [{
    no: 1,
    name: "forced_to_sso",
    kind: "scalar",
    T: 8
  }]);
yi();
var F6p = {
  typeName: "aiserver.v1.AuthService",
  methods: {
    getEmail: {
      name: "GetEmail",
      I: bGb,
      O: yGb,
      kind: se.Unary
    },
    getUserMeta: {
      name: "GetUserMeta",
      I: SGb,
      O: kGb,
      kind: se.Unary
    },
    emailValid: {
      name: "EmailValid",
      I: wGb,
      O: CGb,
      kind: se.Unary
    },
    markPrivacy: {
      name: "MarkPrivacy",
      I: vGb,
      O: _Gb,
      kind: se.Unary
    },
    switchCmdKFraction: {
      name: "SwitchCmdKFraction",
      I: TGb,
      O: EGb,
      kind: se.Unary
    },
    getCustomerId: {
      name: "GetCustomerId",
      I: gGb,
      O: fGb,
      kind: se.Unary
    },
    setPrivacyMode: {
      name: "SetPrivacyMode",
      I: IGb,
      O: xGb,
      kind: se.Unary
    },
    getSessionToken: {
      name: "GetSessionToken",
      I: ZWb,
      O: JWb,
      kind: se.Unary
    },
    checkSessionToken: {
      name: "CheckSessionToken",
      I: cGb,
      O: lGb,
      kind: se.Unary
    },
    createMobileSession: {
      name: "CreateMobileSession",
      I: dGb,
      O: hGb,
      kind: se.Unary
    },
    upgradeMobileSession: {
      name: "UpgradeMobileSession",
      I: pGb,
      O: mGb,
      kind: se.Unary
    },
    refreshMobileSession: {
      name: "RefreshMobileSession",
      I: nGb,
      O: iGb,
      kind: se.Unary
    },
    revokeMobileSessionFamily: {
      name: "RevokeMobileSessionFamily",
      I: rGb,
      O: sGb,
      kind: se.Unary
    },
    convertMobileSessionToRefreshPair: {
      name: "ConvertMobileSessionToRefreshPair",
      I: oGb,
      O: aGb,
      kind: se.Unary
    },
    listActiveSessions: {
      name: "ListActiveSessions",
      I: VWb,
      O: qWb,
      kind: se.Unary
    },
    revokeSession: {
      name: "RevokeSession",
      I: zWb,
      O: KWb,
      kind: se.Unary
    },
    revokeCurrentSession: {
      name: "RevokeCurrentSession",
      I: YWb,
      O: XWb,
      kind: se.Unary
    },
    listJwtPublicKeys: {
      name: "ListJwtPublicKeys",
      I: AGb,
      O: MGb,
      kind: se.Unary
    },
    isDomainForcedToSso: {
      name: "IsDomainForcedToSso",
      I: DGb,
      O: PGb,
      kind: se.Unary
    }
  }
};
I(), Fx(), yi();
var B6p = {
  typeName: "aiserver.v1.AutomationsService",
  methods: {
    createAutomation: {
      name: "CreateAutomation",
      I: D5n,
      O: z1o,
      kind: se.Unary
    },
    listAutomations: {
      name: "ListAutomations",
      I: rer,
      O: K1o,
      kind: se.Unary
    },
    getAutomation: {
      name: "GetAutomation",
      I: P5n,
      O: Y1o,
      kind: se.Unary
    },
    updateAutomation: {
      name: "UpdateAutomation",
      I: qqt,
      O: X1o,
      kind: se.Unary
    },
    createSandAutomation: {
      name: "CreateSandAutomation",
      I: D5n,
      O: z1o,
      kind: se.Unary
    },
    listSandAutomations: {
      name: "ListSandAutomations",
      I: kCh,
      O: K1o,
      kind: se.Unary
    },
    getSandAutomation: {
      name: "GetSandAutomation",
      I: P5n,
      O: Y1o,
      kind: se.Unary
    },
    updateSandAutomation: {
      name: "UpdateSandAutomation",
      I: qqt,
      O: X1o,
      kind: se.Unary
    },
    deleteSandAutomation: {
      name: "DeleteSandAutomation",
      I: ser,
      O: J1o,
      kind: se.Unary
    },
    reassignAutomationOwner: {
      name: "ReassignAutomationOwner",
      I: Z1o,
      O: CCh,
      kind: se.Unary
    },
    updateAutomationAuthoringMode: {
      name: "UpdateAutomationAuthoringMode",
      I: Q1o,
      O: TCh,
      kind: se.Unary
    },
    validateAutomationSpec: {
      name: "ValidateAutomationSpec",
      I: _Ch,
      O: bCh,
      kind: se.Unary
    },
    applyAutomationSpec: {
      name: "ApplyAutomationSpec",
      I: yCh,
      O: SCh,
      kind: se.Unary
    },
    deleteAutomation: {
      name: "DeleteAutomation",
      I: ser,
      O: J1o,
      kind: se.Unary
    },
    testAutomation: {
      name: "TestAutomation",
      I: eTo,
      O: ECh,
      kind: se.Unary
    },
    testAutomationFilter: {
      name: "TestAutomationFilter",
      I: OCh,
      O: FCh,
      kind: se.Unary
    },
    listAutomationRuns: {
      name: "ListAutomationRuns",
      I: xCh,
      O: ACh,
      kind: se.Unary
    },
    getAutomationRun: {
      name: "GetAutomationRun",
      I: RCh,
      O: MCh,
      kind: se.Unary
    },
    listAllRuns: {
      name: "ListAllRuns",
      I: iTo,
      O: DCh,
      kind: se.Unary
    },
    listAgentSdkAutomationRuns: {
      name: "ListAgentSdkAutomationRuns",
      I: LCh,
      O: NCh,
      kind: se.Unary
    },
    getRunSummary: {
      name: "GetRunSummary",
      I: cTo,
      O: KCh,
      kind: se.Unary
    },
    getSecuritybotResolutionStats: {
      name: "GetSecuritybotResolutionStats",
      I: ZCh,
      O: QCh,
      kind: se.Unary
    },
    getApprovalAgentAnalytics: {
      name: "GetApprovalAgentAnalytics",
      I: JCh,
      O: e0h,
      kind: se.Unary
    },
    getManagedAutomationTeamSettings: {
      name: "GetManagedAutomationTeamSettings",
      I: uTo,
      O: t0h,
      kind: se.Unary
    },
    updateManagedAutomationTeamSettings: {
      name: "UpdateManagedAutomationTeamSettings",
      I: yer,
      O: n0h,
      kind: se.Unary
    },
    getChangeMonitorTeamSettings: {
      name: "GetChangeMonitorTeamSettings",
      I: dTo,
      O: i0h,
      kind: se.Unary
    },
    cancelAutomationRun: {
      name: "CancelAutomationRun",
      I: hTo,
      O: r0h,
      kind: se.Unary
    },
    cancelAllAutomationRuns: {
      name: "CancelAllAutomationRuns",
      I: pTo,
      O: s0h,
      kind: se.Unary
    },
    retryAutomationRun: {
      name: "RetryAutomationRun",
      I: mTo,
      O: o0h,
      kind: se.Unary
    },
    listAutomationMemories: {
      name: "ListAutomationMemories",
      I: rTo,
      O: BCh,
      kind: se.Unary
    },
    getAutomationMemory: {
      name: "GetAutomationMemory",
      I: sTo,
      O: UCh,
      kind: se.Unary
    },
    updateAutomationMemory: {
      name: "UpdateAutomationMemory",
      I: oTo,
      O: $Ch,
      kind: se.Unary
    },
    deleteAutomationMemory: {
      name: "DeleteAutomationMemory",
      I: aTo,
      O: HCh,
      kind: se.Unary
    },
    listHostedFlaggedVulnerabilities: {
      name: "ListHostedFlaggedVulnerabilities",
      I: WCh,
      O: jCh,
      kind: se.Unary
    },
    updateHostedFlaggedVulnerability: {
      name: "UpdateHostedFlaggedVulnerability",
      I: VCh,
      O: qCh,
      kind: se.Unary
    },
    listWorkflowTemplates: {
      name: "ListWorkflowTemplates",
      I: vTo,
      O: u0h,
      kind: se.Unary
    },
    getWorkflowTemplate: {
      name: "GetWorkflowTemplate",
      I: _To,
      O: d0h,
      kind: se.Unary
    },
    createWorkflowFromTemplate: {
      name: "CreateWorkflowFromTemplate",
      I: bTo,
      O: h0h,
      kind: se.Unary
    },
    validateAutomationTools: {
      name: "ValidateAutomationTools",
      I: yTo,
      O: p0h,
      kind: se.Unary
    },
    builderCompletion: {
      name: "BuilderCompletion",
      I: v0h,
      O: _0h,
      kind: se.Unary
    },
    disableAutomationForTeamShutdown: {
      name: "DisableAutomationForTeamShutdown",
      I: b0h,
      O: y0h,
      kind: se.Unary
    },
    getSentryAuthUrl: {
      name: "GetSentryAuthUrl",
      I: S0h,
      O: k0h,
      kind: se.Unary
    },
    connectSentryCallback: {
      name: "ConnectSentryCallback",
      I: w0h,
      O: C0h,
      kind: se.Unary
    },
    getSentryStatus: {
      name: "GetSentryStatus",
      I: STo,
      O: T0h,
      kind: se.Unary
    },
    getSentryProjects: {
      name: "GetSentryProjects",
      I: kTo,
      O: I0h,
      kind: se.Unary
    },
    disconnectSentry: {
      name: "DisconnectSentry",
      I: x0h,
      O: A0h,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var U6p = S.makeEnum("aiserver.v1.SubAgent", [{
    no: 0,
    name: "SUB_AGENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SUB_AGENT_TERMINAL_AGENT",
    localName: "TERMINAL_AGENT"
  }, {
    no: 2,
    name: "SUB_AGENT_WEB_AGENT",
    localName: "WEB_AGENT"
  }, {
    no: 3,
    name: "SUB_AGENT_PROGRAMMER_AGENT",
    localName: "PROGRAMMER_AGENT"
  }]),
  LGb = S.makeMessageType("aiserver.v1.AutopilotResponse", () => [{
    no: 1,
    name: "action",
    kind: "message",
    T: NGb,
    oneof: "response"
  }, {
    no: 2,
    name: "done",
    kind: "message",
    T: $6p,
    oneof: "response"
  }, {
    no: 3,
    name: "stream_thought",
    kind: "message",
    T: sjb,
    oneof: "response"
  }, {
    no: 4,
    name: "start_sub_agent",
    kind: "message",
    T: rjb,
    oneof: "response"
  }, {
    no: 5,
    name: "done_sub_agent",
    kind: "message",
    T: ijb,
    oneof: "response"
  }, {
    no: 10,
    name: "raw_response",
    kind: "message",
    T: OGb,
    oneof: "response"
  }, {
    no: 11,
    name: "paused",
    kind: "message",
    T: JGb,
    oneof: "response"
  }]),
  NGb = S.makeMessageType("aiserver.v1.AutopilotActionResponse", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: QGb,
    oneof: "response"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: XGb,
    oneof: "response"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: KGb,
    oneof: "response"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: qGb,
    oneof: "response"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: jGb,
    oneof: "response"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: WGb,
    oneof: "response"
  }]),
  OGb = S.makeMessageType("aiserver.v1.RawResponse", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  FGb = S.makeMessageType("aiserver.v1.AutopilotRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "working_directory",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "current_directory_files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "related_files",
    kind: "message",
    T: BGb,
    repeated: !0
  }, {
    no: 4,
    name: "action",
    kind: "message",
    T: UGb,
    oneof: "request"
  }, {
    no: 5,
    name: "start",
    kind: "message",
    T: tjb,
    oneof: "request"
  }, {
    no: 11,
    name: "pause",
    kind: "message",
    T: ejb,
    oneof: "request"
  }, {
    no: 6,
    name: "done",
    kind: "message",
    T: $6p,
    oneof: "request"
  }, {
    no: 12,
    name: "continue",
    kind: "message",
    T: njb,
    oneof: "request"
  }, {
    no: 10,
    name: "error",
    kind: "message",
    T: $Gb,
    oneof: "request"
  }]),
  BGb = S.makeMessageType("aiserver.v1.AutopilotFile", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  UGb = S.makeMessageType("aiserver.v1.AutopilotActionRequest", () => [{
    no: 1,
    name: "terminal_command",
    kind: "message",
    T: ZGb,
    oneof: "type"
  }, {
    no: 2,
    name: "web_search",
    kind: "message",
    T: YGb,
    oneof: "type"
  }, {
    no: 3,
    name: "ask_user",
    kind: "message",
    T: zGb,
    oneof: "type"
  }, {
    no: 4,
    name: "ask_oracle",
    kind: "message",
    T: VGb,
    oneof: "type"
  }, {
    no: 5,
    name: "file_edit",
    kind: "message",
    T: GGb,
    oneof: "type"
  }, {
    no: 6,
    name: "open_file",
    kind: "message",
    T: HGb,
    oneof: "type"
  }]),
  $Gb = S.makeMessageType("aiserver.v1.AutopilotError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  HGb = S.makeMessageType("aiserver.v1.OpenFileRequest", () => [{
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  WGb = S.makeMessageType("aiserver.v1.OpenFileResponse", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  GGb = S.makeMessageType("aiserver.v1.FileEditRequest", () => [{
    no: 1,
    name: "diff",
    kind: "scalar",
    T: 9
  }]),
  jGb = S.makeMessageType("aiserver.v1.FileEditResponse", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  VGb = S.makeMessageType("aiserver.v1.AskOracleRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  qGb = S.makeMessageType("aiserver.v1.AskOracleResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "original_sub_agent",
    kind: "enum",
    T: S.getEnumType(U6p)
  }]),
  zGb = S.makeMessageType("aiserver.v1.AskUserRequest", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  KGb = S.makeMessageType("aiserver.v1.AskUserResponse", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }]),
  YGb = S.makeMessageType("aiserver.v1.WebSearchRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  XGb = S.makeMessageType("aiserver.v1.WebSearchResponse", () => [{
    no: 1,
    name: "answer",
    kind: "scalar",
    T: 9
  }]),
  ZGb = S.makeMessageType("aiserver.v1.TerminalCommandRequest", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  QGb = S.makeMessageType("aiserver.v1.TerminalCommandResponse", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "timeout",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 3,
    name: "is_run_server",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  JGb = S.makeMessageType("aiserver.v1.AutopilotPaused", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  ejb = S.makeMessageType("aiserver.v1.AutopilotPause", []),
  tjb = S.makeMessageType("aiserver.v1.AutopilotStart", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }]),
  njb = S.makeMessageType("aiserver.v1.AutopilotContinue", []),
  $6p = S.makeMessageType("aiserver.v1.AutopilotDone", []),
  ijb = S.makeMessageType("aiserver.v1.AutopilotDoneSubAgent", () => [{
    no: 1,
    name: "response",
    kind: "scalar",
    T: 9
  }]),
  rjb = S.makeMessageType("aiserver.v1.AutopilotStartSubAgent", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sub_agent",
    kind: "enum",
    T: S.getEnumType(U6p)
  }]),
  sjb = S.makeMessageType("aiserver.v1.AutopilotStreamThought", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }]);
yi();
var ojb = {
  typeName: "aiserver.v1.AutopilotService",
  methods: {
    streamAutopilot: {
      name: "StreamAutopilot",
      I: FGb,
      O: LGb,
      kind: se.ServerStreaming
    }
  }
};
I(), Kcd(), yi();
var ajb = {
  typeName: "aiserver.v1.FullSelfDrivingService",
  methods: {
    setFullSelfDrivingConfig: {
      name: "SetFullSelfDrivingConfig",
      I: acd,
      O: ccd,
      kind: se.Unary
    },
    getFullSelfDrivingConfig: {
      name: "GetFullSelfDrivingConfig",
      I: lcd,
      O: ucd,
      kind: se.Unary
    },
    listFullSelfDrivingRuns: {
      name: "ListFullSelfDrivingRuns",
      I: dcd,
      O: mcd,
      kind: se.Unary
    },
    getFullSelfDrivingRunSuggestion: {
      name: "GetFullSelfDrivingRunSuggestion",
      I: kcd,
      O: wcd,
      kind: se.Unary
    },
    applyFullSelfDrivingSuggestion: {
      name: "ApplyFullSelfDrivingSuggestion",
      I: Ccd,
      O: Tcd,
      kind: se.Unary
    },
    listFullSelfDrivingFindings: {
      name: "ListFullSelfDrivingFindings",
      I: gcd,
      O: fcd,
      kind: se.Unary
    },
    dismissFullSelfDrivingOutput: {
      name: "DismissFullSelfDrivingOutput",
      I: _cd,
      O: bcd,
      kind: se.Unary
    },
    undoFullSelfDrivingOutput: {
      name: "UndoFullSelfDrivingOutput",
      I: ycd,
      O: Scd,
      kind: se.Unary
    },
    updateFullSelfDrivingFindingStatus: {
      name: "UpdateFullSelfDrivingFindingStatus",
      I: Ecd,
      O: Icd,
      kind: se.Unary
    },
    runFullSelfDrivingWorkflowSuggestion: {
      name: "RunFullSelfDrivingWorkflowSuggestion",
      I: xcd,
      O: Acd,
      kind: se.Unary
    },
    runFullSelfDrivingCloudCommand: {
      name: "RunFullSelfDrivingCloudCommand",
      I: Rcd,
      O: Mcd,
      kind: se.Unary
    },
    enrollExternalFullSelfDrivingRun: {
      name: "EnrollExternalFullSelfDrivingRun",
      I: Dcd,
      O: Pcd,
      kind: se.Unary
    },
    listFullSelfDrivingPrScopedSuggestions: {
      name: "ListFullSelfDrivingPrScopedSuggestions",
      I: Ocd,
      O: Fcd,
      kind: se.Unary
    },
    recordFullSelfDrivingPrScopedSuggestion: {
      name: "RecordFullSelfDrivingPrScopedSuggestion",
      I: Lcd,
      O: Ncd,
      kind: se.Unary
    },
    updateFullSelfDrivingPrScopedSuggestionStatus: {
      name: "UpdateFullSelfDrivingPrScopedSuggestionStatus",
      I: Bcd,
      O: Ucd,
      kind: se.Unary
    },
    applyFullSelfDrivingPrScopedSuggestion: {
      name: "ApplyFullSelfDrivingPrScopedSuggestion",
      I: $cd,
      O: Hcd,
      kind: se.Unary
    },
    recordFullSelfDrivingAutoApplyConfig: {
      name: "RecordFullSelfDrivingAutoApplyConfig",
      I: Wcd,
      O: Gcd,
      kind: se.Unary
    },
    deleteFullSelfDrivingAutoApplyConfig: {
      name: "DeleteFullSelfDrivingAutoApplyConfig",
      I: jcd,
      O: Vcd,
      kind: se.Unary
    },
    listFullSelfDrivingAutoApplyConfigs: {
      name: "ListFullSelfDrivingAutoApplyConfigs",
      I: qcd,
      O: zcd,
      kind: se.Unary
    }
  }
};
fIh(), I(), udo(), yi();
var TJo = {
  typeName: "aiserver.v1.SCMService",
  methods: {
    getPullRequest: {
      name: "GetPullRequest",
      I: tdo,
      O: ndo,
      kind: se.Unary
    },
    getPrAgentContext: {
      name: "GetPrAgentContext",
      I: X9d,
      O: e6d,
      kind: se.Unary
    },
    getPullRequestStack: {
      name: "GetPullRequestStack",
      I: t6d,
      O: n6d,
      kind: se.Unary
    },
    batchGetPullRequests: {
      name: "BatchGetPullRequests",
      I: o6d,
      O: a6d,
      kind: se.Unary
    },
    batchGetPullRequestStatus: {
      name: "BatchGetPullRequestStatus",
      I: c6d,
      O: l6d,
      kind: se.Unary
    },
    getPullRequestDiff: {
      name: "GetPullRequestDiff",
      I: Mqi,
      O: ldo,
      kind: se.Unary
    },
    streamPullRequestDiff: {
      name: "StreamPullRequestDiff",
      I: Mqi,
      O: w6d,
      kind: se.ServerStreaming
    },
    getPullRequestFileContents: {
      name: "GetPullRequestFileContents",
      I: m6d,
      O: g6d,
      kind: se.Unary
    },
    getPullRequestChecks: {
      name: "GetPullRequestChecks",
      I: sdo,
      O: odo,
      kind: se.Unary
    },
    getSCMPullRequestCommits: {
      name: "GetSCMPullRequestCommits",
      I: ado,
      O: cdo,
      kind: se.Unary
    },
    getSCMPullRequestTimelineEvents: {
      name: "GetSCMPullRequestTimelineEvents",
      I: b6d,
      O: y6d,
      kind: se.Unary
    },
    internalGetPullRequest: {
      name: "InternalGetPullRequest",
      I: tdo,
      O: ndo,
      kind: se.Unary
    },
    internalGetPullRequestDiff: {
      name: "InternalGetPullRequestDiff",
      I: Mqi,
      O: ldo,
      kind: se.Unary
    },
    internalGetPullRequestChecks: {
      name: "InternalGetPullRequestChecks",
      I: sdo,
      O: odo,
      kind: se.Unary
    },
    internalGetSCMPullRequestCommits: {
      name: "InternalGetSCMPullRequestCommits",
      I: ado,
      O: cdo,
      kind: se.Unary
    },
    getPullRequestCheckLogExcerpt: {
      name: "GetPullRequestCheckLogExcerpt",
      I: Q6d,
      O: o4d,
      kind: se.Unary
    },
    getBranchComparison: {
      name: "GetBranchComparison",
      I: x6d,
      O: A6d,
      kind: se.Unary
    },
    getPullRequestForBranch: {
      name: "GetPullRequestForBranch",
      I: R6d,
      O: M6d,
      kind: se.Unary
    },
    batchGetPullRequestForBranch: {
      name: "BatchGetPullRequestForBranch",
      I: P6d,
      O: N6d,
      kind: se.Unary
    },
    mergePullRequest: {
      name: "MergePullRequest",
      I: O6d,
      O: F6d,
      kind: se.Unary
    },
    updatePullRequestTitle: {
      name: "UpdatePullRequestTitle",
      I: B6d,
      O: U6d,
      kind: se.Unary
    },
    makePullRequestReady: {
      name: "MakePullRequestReady",
      I: $6d,
      O: H6d,
      kind: se.Unary
    },
    closePullRequest: {
      name: "ClosePullRequest",
      I: W6d,
      O: G6d,
      kind: se.Unary
    },
    reopenPullRequest: {
      name: "ReopenPullRequest",
      I: j6d,
      O: V6d,
      kind: se.Unary
    },
    enablePullRequestAutoMerge: {
      name: "EnablePullRequestAutoMerge",
      I: q6d,
      O: z6d,
      kind: se.Unary
    },
    disablePullRequestAutoMerge: {
      name: "DisablePullRequestAutoMerge",
      I: K6d,
      O: Y6d,
      kind: se.Unary
    },
    removePullRequestFromMergeQueue: {
      name: "RemovePullRequestFromMergeQueue",
      I: X6d,
      O: Z6d,
      kind: se.Unary
    },
    getPullRequestCodeowners: {
      name: "GetPullRequestCodeowners",
      I: J6d,
      O: t4d,
      kind: se.Unary
    },
    streamPullRequestUpdates: {
      name: "StreamPullRequestUpdates",
      I: n4d,
      O: s4d,
      kind: se.ServerStreaming
    }
  }
};
I(), Rp(), yi(), $u(), yoo();