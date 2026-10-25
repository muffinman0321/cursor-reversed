GetPublishedPagePayloadResponse = proto3.makeMessageType("aiserver.v1.GetPublishedPagePayloadResponse", () => [{
    no: 1,
    name: "render_bundle_gzip",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "data_json",
    kind: "scalar",
    T: 12,
    opt: !0
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "content_revision",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(PageVisibility)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(PageKind)
  }]),
  AppPublishService = {
    typeName: "aiserver.v1.AppPublishService",
    methods: {
      publishApp: {
        name: "PublishApp",
        I: PublishAppRequest,
        O: PublishAppResponse,
        kind: MethodKind.Unary
      },
      getPublishStatus: {
        name: "GetPublishStatus",
        I: GetPublishStatusRequest,
        O: GetPublishStatusResponse,
        kind: MethodKind.Unary
      },
      listApps: {
        name: "ListApps",
        I: ListAppsRequest,
        O: ListAppsResponse,
        kind: MethodKind.Unary
      },
      unpublishApp: {
        name: "UnpublishApp",
        I: UnpublishAppRequest,
        O: UnpublishAppResponse,
        kind: MethodKind.Unary
      },
      updateApp: {
        name: "UpdateApp",
        I: UpdateAppRequest,
        O: UpdateAppResponse,
        kind: MethodKind.Unary
      },
      createAppsGateTicket: {
        name: "CreateAppsGateTicket",
        I: CreateAppsGateTicketRequest,
        O: CreateAppsGateTicketResponse,
        kind: MethodKind.Unary
      },
      resolvePublishedApp: {
        name: "ResolvePublishedApp",
        I: ResolvePublishedAppRequest,
        O: ResolvePublishedAppResponse,
        kind: MethodKind.Unary
      },
      resolvePublishedPage: {
        name: "ResolvePublishedPage",
        I: ResolvePublishedPageRequest,
        O: ResolvePublishedPageResponse,
        kind: MethodKind.Unary
      },
      getPublishedPagePayload: {
        name: "GetPublishedPagePayload",
        I: GetPublishedPagePayloadRequest,
        O: GetPublishedPagePayloadResponse,
        kind: MethodKind.Unary
      },
      proposePublish: {
        name: "ProposePublish",
        I: ProposePublishRequest,
        O: ProposePublishResponse,
        kind: MethodKind.Unary
      },
      proposeAgentPublish: {
        name: "ProposeAgentPublish",
        I: ProposeAgentPublishRequest,
        O: ProposePublishResponse,
        kind: MethodKind.Unary
      },
      listPublishProposals: {
        name: "ListPublishProposals",
        I: ListPublishProposalsRequest,
        O: ListPublishProposalsResponse,
        kind: MethodKind.Unary
      },
      confirmPublishProposal: {
        name: "ConfirmPublishProposal",
        I: ConfirmPublishProposalRequest,
        O: ConfirmPublishProposalResponse,
        kind: MethodKind.Unary
      },
      dismissPublishProposal: {
        name: "DismissPublishProposal",
        I: DismissPublishProposalRequest,
        O: DismissPublishProposalResponse,
        kind: MethodKind.Unary
      },
      setAppSecrets: {
        name: "SetAppSecrets",
        I: SetAppSecretsRequest,
        O: SetAppSecretsResponse,
        kind: MethodKind.Unary
      },
      deleteAppSecrets: {
        name: "DeleteAppSecrets",
        I: DeleteAppSecretsRequest,
        O: DeleteAppSecretsResponse,
        kind: MethodKind.Unary
      },
      listAppSecrets: {
        name: "ListAppSecrets",
        I: ListAppSecretsRequest,
        O: ListAppSecretsResponse,
        kind: MethodKind.Unary
      },
      syncAppSecrets: {
        name: "SyncAppSecrets",
        I: SyncAppSecretsRequest,
        O: SyncAppSecretsResponse,
        kind: MethodKind.Unary
      },
      applyAppSecrets: {
        name: "ApplyAppSecrets",
        I: ApplyAppSecretsRequest,
        O: ApplyAppSecretsResponse,
        kind: MethodKind.Unary
      },
      requestAppSecrets: {
        name: "RequestAppSecrets",
        I: RequestAppSecretsRequest,
        O: RequestAppSecretsResponse,
        kind: MethodKind.Unary
      },
      resolveDraftApp: {
        name: "ResolveDraftApp",
        I: ResolveDraftAppRequest,
        O: ResolveDraftAppResponse,
        kind: MethodKind.Unary
      }
    }
  },
  User = proto3.makeMessageType("aiserver.v1.User", () => [{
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
  Session = proto3.makeMessageType("aiserver.v1.Session", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(Session_SessionType)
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
  Session_SessionType = proto3.makeEnum("aiserver.v1.Session.SessionType", [{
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
  ListActiveSessionsRequest = proto3.makeMessageType("aiserver.v1.ListActiveSessionsRequest", []),
  ListActiveSessionsResponse = proto3.makeMessageType("aiserver.v1.ListActiveSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: Session,
    repeated: !0
  }]),
  RevokeSessionRequest = proto3.makeMessageType("aiserver.v1.RevokeSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(Session_SessionType)
  }]),
  RevokeSessionResponse = proto3.makeMessageType("aiserver.v1.RevokeSessionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  RevokeCurrentSessionRequest = proto3.makeMessageType("aiserver.v1.RevokeCurrentSessionRequest", []),
  RevokeCurrentSessionResponse = proto3.makeMessageType("aiserver.v1.RevokeCurrentSessionResponse", []),
  GetSessionTokenRequest = proto3.makeMessageType("aiserver.v1.GetSessionTokenRequest", () => [{
    no: 1,
    name: "user",
    kind: "message",
    T: User
  }, {
    no: 2,
    name: "destination",
    kind: "enum",
    T: proto3.getEnumType(GetSessionTokenRequest_Destination)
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
  GetSessionTokenRequest_Destination = proto3.makeEnum("aiserver.v1.GetSessionTokenRequest.Destination", [{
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
  GetSessionTokenResponse = proto3.makeMessageType("aiserver.v1.GetSessionTokenResponse", () => [{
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
    T: WorkosSsoRequiredContinuation,
    opt: !0
  }, {
    no: 8,
    name: "workos_authkit_required",
    kind: "message",
    T: WorkosAuthkitRequiredContinuation,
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
  WorkosSsoRequiredContinuation = proto3.makeMessageType("aiserver.v1.WorkosSsoRequiredContinuation", () => [{
    no: 1,
    name: "connection_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  WorkosAuthkitRequiredContinuation = proto3.makeMessageType("aiserver.v1.WorkosAuthkitRequiredContinuation", []),
  RefreshMobileSessionRequest = proto3.makeMessageType("aiserver.v1.RefreshMobileSessionRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  RefreshMobileSessionResponse = proto3.makeMessageType("aiserver.v1.RefreshMobileSessionResponse", () => [{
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
  RevokeMobileSessionFamilyRequest = proto3.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyRequest", () => [{
    no: 1,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }]),
  RevokeMobileSessionFamilyResponse = proto3.makeMessageType("aiserver.v1.RevokeMobileSessionFamilyResponse", []),
  ConvertMobileSessionToRefreshPairRequest = proto3.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairRequest", []),
  ConvertMobileSessionToRefreshPairResponse = proto3.makeMessageType("aiserver.v1.ConvertMobileSessionToRefreshPairResponse", () => [{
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
  CheckSessionTokenRequest = proto3.makeMessageType("aiserver.v1.CheckSessionTokenRequest", () => [{
    no: 1,
    name: "session_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user",
    kind: "message",
    T: User
  }]),
  CheckSessionTokenResponse = proto3.makeMessageType("aiserver.v1.CheckSessionTokenResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "validity",
    kind: "enum",
    T: proto3.getEnumType(CheckSessionTokenResponse_Validity)
  }]),
  CheckSessionTokenResponse_Validity = proto3.makeEnum("aiserver.v1.CheckSessionTokenResponse.Validity", [{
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
  CreateMobileSessionRequest = proto3.makeMessageType("aiserver.v1.CreateMobileSessionRequest", []),
  CreateMobileSessionResponse = proto3.makeMessageType("aiserver.v1.CreateMobileSessionResponse", () => [{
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
  UpgradeMobileSessionRequest = proto3.makeMessageType("aiserver.v1.UpgradeMobileSessionRequest", []),
  UpgradeMobileSessionResponse = proto3.makeMessageType("aiserver.v1.UpgradeMobileSessionResponse", () => [{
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
  CustomerIdRequest = proto3.makeMessageType("aiserver.v1.CustomerIdRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  CustomerIdResponse = proto3.makeMessageType("aiserver.v1.CustomerIdResponse", () => [{
    no: 1,
    name: "customer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  MarkPrivacyRequest = proto3.makeMessageType("aiserver.v1.MarkPrivacyRequest", () => [{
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
  MarkPrivacyResponse = proto3.makeMessageType("aiserver.v1.MarkPrivacyResponse", []),
  GetEmailRequest = proto3.makeMessageType("aiserver.v1.GetEmailRequest", []),
  GetEmailResponse = proto3.makeMessageType("aiserver.v1.GetEmailResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: proto3.getEnumType(GetEmailResponse_SignUpType)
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
  GetEmailResponse_SignUpType = proto3.makeEnum("aiserver.v1.GetEmailResponse.SignUpType", [{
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
  GetUserMetaRequest = proto3.makeMessageType("aiserver.v1.GetUserMetaRequest", []),
  GetUserMetaResponse = proto3.makeMessageType("aiserver.v1.GetUserMetaResponse", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sign_up_type",
    kind: "enum",
    T: proto3.getEnumType(GetEmailResponse_SignUpType)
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
  EmailValidRequest = proto3.makeMessageType("aiserver.v1.EmailValidRequest", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }]),
  EmailValidResponse = proto3.makeMessageType("aiserver.v1.EmailValidResponse", () => [{
    no: 1,
    name: "valid",
    kind: "scalar",
    T: 8
  }]),
  SwitchCmdKFractionRequest = proto3.makeMessageType("aiserver.v1.SwitchCmdKFractionRequest", () => [{
    no: 1,
    name: "use_turbo",
    kind: "scalar",
    T: 8
  }]),
  SwitchCmdKFractionResponse = proto3.makeMessageType("aiserver.v1.SwitchCmdKFractionResponse", []),
  SetPrivacyModeRequest = proto3.makeMessageType("aiserver.v1.SetPrivacyModeRequest", () => [{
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
  SetPrivacyModeResponse = proto3.makeMessageType("aiserver.v1.SetPrivacyModeResponse", []),
  ListJwtPublicKeysRequest = proto3.makeMessageType("aiserver.v1.ListJwtPublicKeysRequest", []),
  JwtPublicKey = proto3.makeMessageType("aiserver.v1.JwtPublicKey", () => [{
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
  ListJwtPublicKeysResponse = proto3.makeMessageType("aiserver.v1.ListJwtPublicKeysResponse", () => [{
    no: 1,
    name: "keys",
    kind: "message",
    T: JwtPublicKey,
    repeated: !0
  }]),
  IsDomainForcedToSsoRequest = proto3.makeMessageType("aiserver.v1.IsDomainForcedToSsoRequest", () => [{
    no: 1,
    name: "domain",
    kind: "scalar",
    T: 9
  }]),
  IsDomainForcedToSsoResponse = proto3.makeMessageType("aiserver.v1.IsDomainForcedToSsoResponse", () => [{
    no: 1,
    name: "forced_to_sso",
    kind: "scalar",
    T: 8
  }]),
  AuthService = {
    typeName: "aiserver.v1.AuthService",
    methods: {
      getEmail: {
        name: "GetEmail",
        I: GetEmailRequest,
        O: GetEmailResponse,
        kind: MethodKind.Unary
      },
      getUserMeta: {
        name: "GetUserMeta",
        I: GetUserMetaRequest,
        O: GetUserMetaResponse,
        kind: MethodKind.Unary
      },
      emailValid: {
        name: "EmailValid",
        I: EmailValidRequest,
        O: EmailValidResponse,
        kind: MethodKind.Unary
      },
      markPrivacy: {
        name: "MarkPrivacy",
        I: MarkPrivacyRequest,
        O: MarkPrivacyResponse,
        kind: MethodKind.Unary
      },
      switchCmdKFraction: {
        name: "SwitchCmdKFraction",
        I: SwitchCmdKFractionRequest,
        O: SwitchCmdKFractionResponse,
        kind: MethodKind.Unary
      },
      getCustomerId: {
        name: "GetCustomerId",
        I: CustomerIdRequest,
        O: CustomerIdResponse,
        kind: MethodKind.Unary
      },
      setPrivacyMode: {
        name: "SetPrivacyMode",
        I: SetPrivacyModeRequest,
        O: SetPrivacyModeResponse,
        kind: MethodKind.Unary
      },
      getSessionToken: {
        name: "GetSessionToken",
        I: GetSessionTokenRequest,
        O: GetSessionTokenResponse,
        kind: MethodKind.Unary
      },
      checkSessionToken: {
        name: "CheckSessionToken",
        I: CheckSessionTokenRequest,
        O: CheckSessionTokenResponse,
        kind: MethodKind.Unary
      },
      createMobileSession: {
        name: "CreateMobileSession",
        I: CreateMobileSessionRequest,
        O: CreateMobileSessionResponse,
        kind: MethodKind.Unary
      },
      upgradeMobileSession: {
        name: "UpgradeMobileSession",
        I: UpgradeMobileSessionRequest,
        O: UpgradeMobileSessionResponse,
        kind: MethodKind.Unary
      },
      refreshMobileSession: {
        name: "RefreshMobileSession",
        I: RefreshMobileSessionRequest,
        O: RefreshMobileSessionResponse,
        kind: MethodKind.Unary
      },
      revokeMobileSessionFamily: {
        name: "RevokeMobileSessionFamily",
        I: RevokeMobileSessionFamilyRequest,
        O: RevokeMobileSessionFamilyResponse,
        kind: MethodKind.Unary
      },
      convertMobileSessionToRefreshPair: {
        name: "ConvertMobileSessionToRefreshPair",
        I: ConvertMobileSessionToRefreshPairRequest,
        O: ConvertMobileSessionToRefreshPairResponse,
        kind: MethodKind.Unary
      },
      listActiveSessions: {
        name: "ListActiveSessions",
        I: ListActiveSessionsRequest,
        O: ListActiveSessionsResponse,
        kind: MethodKind.Unary
      },
      revokeSession: {
        name: "RevokeSession",
        I: RevokeSessionRequest,
        O: RevokeSessionResponse,
        kind: MethodKind.Unary
      },
      revokeCurrentSession: {
        name: "RevokeCurrentSession",
        I: RevokeCurrentSessionRequest,
        O: RevokeCurrentSessionResponse,
        kind: MethodKind.Unary
      },
      listJwtPublicKeys: {
        name: "ListJwtPublicKeys",
        I: ListJwtPublicKeysRequest,
        O: ListJwtPublicKeysResponse,
        kind: MethodKind.Unary
      },
      isDomainForcedToSso: {
        name: "IsDomainForcedToSso",
        I: IsDomainForcedToSsoRequest,
        O: IsDomainForcedToSsoResponse,
        kind: MethodKind.Unary
      }
    }
  },
  AutomationDefaultTool = proto3.makeEnum("aiserver.v1.AutomationDefaultTool", [{
    no: 0,
    name: "AUTOMATION_DEFAULT_TOOL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_DEFAULT_TOOL_OPEN_GIT_PR",
    localName: "OPEN_GIT_PR"
  }]),
  SlackCompletionReactionMode = proto3.makeEnum("aiserver.v1.SlackCompletionReactionMode", [{
    no: 0,
    name: "SLACK_COMPLETION_REACTION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SLACK_COMPLETION_REACTION_MODE_ON",
    localName: "ON"
  }, {
    no: 2,
    name: "SLACK_COMPLETION_REACTION_MODE_OFF",
    localName: "OFF"
  }, {
    no: 3,
    name: "SLACK_COMPLETION_REACTION_MODE_CUSTOM",
    localName: "CUSTOM"
  }]),
  AutomationScope = proto3.makeEnum("aiserver.v1.AutomationScope", [{
    no: 0,
    name: "AUTOMATION_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_SCOPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "AUTOMATION_SCOPE_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "AUTOMATION_SCOPE_TEAM_VISIBLE",
    localName: "TEAM_VISIBLE"
  }, {
    no: 4,
    name: "AUTOMATION_SCOPE_TEAM_EDITABLE",
    localName: "TEAM_EDITABLE"
  }, {
    no: 5,
    name: "AUTOMATION_SCOPE_TEAM_EDITABLE_USER",
    localName: "TEAM_EDITABLE_USER"
  }]),
  AutomationCreationSource = proto3.makeEnum("aiserver.v1.AutomationCreationSource", [{
    no: 0,
    name: "AUTOMATION_CREATION_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_CREATION_SOURCE_PORTAL_WEB",
    localName: "PORTAL_WEB"
  }, {
    no: 2,
    name: "AUTOMATION_CREATION_SOURCE_GLASS_UI",
    localName: "GLASS_UI"
  }, {
    no: 3,
    name: "AUTOMATION_CREATION_SOURCE_SKILL_MCP",
    localName: "SKILL_MCP"
  }, {
    no: 4,
    name: "AUTOMATION_CREATION_SOURCE_CONFIG_AS_CODE",
    localName: "CONFIG_AS_CODE"
  }, {
    no: 5,
    name: "AUTOMATION_CREATION_SOURCE_IDE_UI",
    localName: "IDE_UI"
  }]),
  AutomationManagedBy = proto3.makeEnum("aiserver.v1.AutomationManagedBy", [{
    no: 0,
    name: "AUTOMATION_MANAGED_BY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_MANAGED_BY_UI",
    localName: "UI"
  }, {
    no: 2,
    name: "AUTOMATION_MANAGED_BY_DEPLOY",
    localName: "DEPLOY"
  }, {
    no: 3,
    name: "AUTOMATION_MANAGED_BY_ANY",
    localName: "ANY"
  }]),
  PromptEffortLevel = proto3.makeEnum("aiserver.v1.PromptEffortLevel", [{
    no: 0,
    name: "PROMPT_EFFORT_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROMPT_EFFORT_LEVEL_STANDARD",
    localName: "STANDARD"
  }, {
    no: 10,
    name: "PROMPT_EFFORT_LEVEL_HARD",
    localName: "HARD"
  }]),
  PromptRunMode = proto3.makeEnum("aiserver.v1.PromptRunMode", [{
    no: 0,
    name: "PROMPT_RUN_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROMPT_RUN_MODE_SAME_CHAT",
    localName: "SAME_CHAT"
  }, {
    no: 2,
    name: "PROMPT_RUN_MODE_NEW_AGENT",
    localName: "NEW_AGENT"
  }]),
  GitPullRequestAction = proto3.makeEnum("aiserver.v1.GitPullRequestAction", [{
    no: 0,
    name: "GIT_PULL_REQUEST_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GIT_PULL_REQUEST_ACTION_OPENED",
    localName: "OPENED"
  }, {
    no: 2,
    name: "GIT_PULL_REQUEST_ACTION_PUSHED",
    localName: "PUSHED"
  }, {
    no: 3,
    name: "GIT_PULL_REQUEST_ACTION_MERGED",
    localName: "MERGED"
  }, {
    no: 4,
    name: "GIT_PULL_REQUEST_ACTION_COMMENTED",
    localName: "COMMENTED"
  }, {
    no: 5,
    name: "GIT_PULL_REQUEST_ACTION_DRAFT_OPENED",
    localName: "DRAFT_OPENED"
  }, {
    no: 6,
    name: "GIT_PULL_REQUEST_ACTION_LABELED",
    localName: "LABELED"
  }, {
    no: 7,
    name: "GIT_PULL_REQUEST_ACTION_UNLABELED",
    localName: "UNLABELED"
  }, {
    no: 8,
    name: "GIT_PULL_REQUEST_ACTION_CLOSED",
    localName: "CLOSED"
  }]),
  GitCICompletionCondition = proto3.makeEnum("aiserver.v1.GitCICompletionCondition", [{
    no: 0,
    name: "GIT_CI_COMPLETION_CONDITION_UNSPECIFIED"
  }, {
    no: 1,
    name: "GIT_CI_COMPLETION_CONDITION_FAILURE"
  }, {
    no: 2,
    name: "GIT_CI_COMPLETION_CONDITION_SUCCESS"
  }, {
    no: 3,
    name: "GIT_CI_COMPLETION_CONDITION_ANY"
  }]),
  GitWorkflowRunConclusion = proto3.makeEnum("aiserver.v1.GitWorkflowRunConclusion", [{
    no: 0,
    name: "GIT_WORKFLOW_RUN_CONCLUSION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GIT_WORKFLOW_RUN_CONCLUSION_ANY",
    localName: "ANY"
  }, {
    no: 2,
    name: "GIT_WORKFLOW_RUN_CONCLUSION_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 3,
    name: "GIT_WORKFLOW_RUN_CONCLUSION_FAILURE",
    localName: "FAILURE"
  }, {
    no: 4,
    name: "GIT_WORKFLOW_RUN_CONCLUSION_CANCELLED",
    localName: "CANCELLED"
  }]),
  PlatformActionStatus = proto3.makeEnum("aiserver.v1.PlatformActionStatus", [{
    no: 0,
    name: "PLATFORM_ACTION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PLATFORM_ACTION_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "PLATFORM_ACTION_STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 3,
    name: "PLATFORM_ACTION_STATUS_ERROR",
    localName: "ERROR"
  }, {
    no: 4,
    name: "PLATFORM_ACTION_STATUS_SKIPPED",
    localName: "SKIPPED"
  }]),
  PlatformActionScope = proto3.makeEnum("aiserver.v1.PlatformActionScope", [{
    no: 0,
    name: "PLATFORM_ACTION_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PLATFORM_ACTION_SCOPE_WORKFLOW",
    localName: "WORKFLOW"
  }, {
    no: 2,
    name: "PLATFORM_ACTION_SCOPE_TRIGGER",
    localName: "TRIGGER"
  }]),
  PlatformTriggerType = proto3.makeEnum("aiserver.v1.PlatformTriggerType", [{
    no: 0,
    name: "PLATFORM_TRIGGER_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PLATFORM_TRIGGER_TYPE_GIT",
    localName: "GIT"
  }, {
    no: 2,
    name: "PLATFORM_TRIGGER_TYPE_SLACK",
    localName: "SLACK"
  }, {
    no: 3,
    name: "PLATFORM_TRIGGER_TYPE_LINEAR",
    localName: "LINEAR"
  }, {
    no: 4,
    name: "PLATFORM_TRIGGER_TYPE_CRON",
    localName: "CRON"
  }, {
    no: 5,
    name: "PLATFORM_TRIGGER_TYPE_WEBHOOK",
    localName: "WEBHOOK"
  }, {
    no: 6,
    name: "PLATFORM_TRIGGER_TYPE_SLACK_CHANNEL_CREATED",
    localName: "SLACK_CHANNEL_CREATED"
  }, {
    no: 7,
    name: "PLATFORM_TRIGGER_TYPE_PAGERDUTY",
    localName: "PAGERDUTY"
  }, {
    no: 8,
    name: "PLATFORM_TRIGGER_TYPE_SENTRY",
    localName: "SENTRY"
  }, {
    no: 9,
    name: "PLATFORM_TRIGGER_TYPE_MICROSOFT_TEAMS",
    localName: "MICROSOFT_TEAMS"
  }, {
    no: 10,
    name: "PLATFORM_TRIGGER_TYPE_MICROSOFT_TEAMS_CHANNEL_CREATED",
    localName: "MICROSOFT_TEAMS_CHANNEL_CREATED"
  }, {
    no: 11,
    name: "PLATFORM_TRIGGER_TYPE_SLACK_REACTION_ADDED",
    localName: "SLACK_REACTION_ADDED"
  }, {
    no: 12,
    name: "PLATFORM_TRIGGER_TYPE_EMAIL_RECEIVED",
    localName: "EMAIL_RECEIVED"
  }]),
  McpAuthState = proto3.makeEnum("aiserver.v1.McpAuthState", [{
    no: 0,
    name: "MCP_AUTH_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_AUTH_STATE_UNKNOWN",
    localName: "UNKNOWN"
  }, {
    no: 2,
    name: "MCP_AUTH_STATE_AUTHENTICATED",
    localName: "AUTHENTICATED"
  }, {
    no: 3,
    name: "MCP_AUTH_STATE_NEEDS_AUTH",
    localName: "NEEDS_AUTH"
  }]),
  AutomationRunListKind = proto3.makeEnum("aiserver.v1.AutomationRunListKind", [{
    no: 0,
    name: "AUTOMATION_RUN_LIST_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_RUN_LIST_KIND_EXECUTION_RUNS",
    localName: "EXECUTION_RUNS"
  }, {
    no: 2,
    name: "AUTOMATION_RUN_LIST_KIND_FILTER_EVALUATIONS",
    localName: "FILTER_EVALUATIONS"
  }]),
  AutomationFilterDecision = proto3.makeEnum("aiserver.v1.AutomationFilterDecision", [{
    no: 0,
    name: "AUTOMATION_FILTER_DECISION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_FILTER_DECISION_ALLOW",
    localName: "ALLOW"
  }, {
    no: 2,
    name: "AUTOMATION_FILTER_DECISION_BLOCK",
    localName: "BLOCK"
  }, {
    no: 3,
    name: "AUTOMATION_FILTER_DECISION_ERROR",
    localName: "ERROR"
  }]),
  AutomationRunStatus = proto3.makeEnum("aiserver.v1.AutomationRunStatus", [{
    no: 0,
    name: "AUTOMATION_RUN_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_RUN_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "AUTOMATION_RUN_STATUS_FAILED",
    localName: "FAILED"
  }, {
    no: 3,
    name: "AUTOMATION_RUN_STATUS_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 4,
    name: "AUTOMATION_RUN_STATUS_SKIPPED",
    localName: "SKIPPED"
  }]),
  AutomationRunFailureCode = proto3.makeEnum("aiserver.v1.AutomationRunFailureCode", [{
    no: 0,
    name: "AUTOMATION_RUN_FAILURE_CODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 2,
    name: "AUTOMATION_RUN_FAILURE_CODE_UNAUTHENTICATED_REPO_ACCESS",
    localName: "UNAUTHENTICATED_REPO_ACCESS"
  }, {
    no: 3,
    name: "AUTOMATION_RUN_FAILURE_CODE_RESOURCE_EXHAUSTED",
    localName: "RESOURCE_EXHAUSTED"
  }, {
    no: 4,
    name: "AUTOMATION_RUN_FAILURE_CODE_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 5,
    name: "AUTOMATION_RUN_FAILURE_CODE_CI_SIGNAL_FAILURE",
    localName: "CI_SIGNAL_FAILURE"
  }, {
    no: 6,
    name: "AUTOMATION_RUN_FAILURE_CODE_UNKNOWN",
    localName: "UNKNOWN"
  }, {
    no: 7,
    name: "AUTOMATION_RUN_FAILURE_CODE_FAILED_TO_START_AGENT",
    localName: "FAILED_TO_START_AGENT"
  }, {
    no: 8,
    name: "AUTOMATION_RUN_FAILURE_CODE_CANCELLED_BY_USER",
    localName: "CANCELLED_BY_USER"
  }, {
    no: 9,
    name: "AUTOMATION_RUN_FAILURE_CODE_CANCELLED_AUTOMATION_DISABLED",
    localName: "CANCELLED_AUTOMATION_DISABLED"
  }, {
    no: 10,
    name: "AUTOMATION_RUN_FAILURE_CODE_CONCURRENT_LIMIT_EXCEEDED",
    localName: "CONCURRENT_LIMIT_EXCEEDED"
  }, {
    no: 11,
    name: "AUTOMATION_RUN_FAILURE_CODE_BRANCH_NOT_FOUND",
    localName: "BRANCH_NOT_FOUND"
  }, {
    no: 12,
    name: "AUTOMATION_RUN_FAILURE_CODE_MODEL_BLOCKED",
    localName: "MODEL_BLOCKED"
  }, {
    no: 13,
    name: "AUTOMATION_RUN_FAILURE_CODE_PRIVATE_WORKERS_DISABLED",
    localName: "PRIVATE_WORKERS_DISABLED"
  }, {
    no: 14,
    name: "AUTOMATION_RUN_FAILURE_CODE_PRIVATE_WORKER_RESOURCE_EXHAUSTED",
    localName: "PRIVATE_WORKER_RESOURCE_EXHAUSTED"
  }, {
    no: 15,
    name: "AUTOMATION_RUN_FAILURE_CODE_GITHUB_IP_ALLOWLIST",
    localName: "GITHUB_IP_ALLOWLIST"
  }, {
    no: 16,
    name: "AUTOMATION_RUN_FAILURE_CODE_INVALID_REQUEST",
    localName: "INVALID_REQUEST"
  }, {
    no: 17,
    name: "AUTOMATION_RUN_FAILURE_CODE_CLOUD_AGENT_PLAN_RESTRICTED",
    localName: "CLOUD_AGENT_PLAN_RESTRICTED"
  }, {
    no: 18,
    name: "AUTOMATION_RUN_FAILURE_CODE_PRIVATE_WORKER_MISSING_REPO",
    localName: "PRIVATE_WORKER_MISSING_REPO"
  }, {
    no: 19,
    name: "AUTOMATION_RUN_FAILURE_CODE_ENVIRONMENT_BUILD_FAILED",
    localName: "ENVIRONMENT_BUILD_FAILED"
  }, {
    no: 20,
    name: "AUTOMATION_RUN_FAILURE_CODE_FORK_PR_UNSUPPORTED",
    localName: "FORK_PR_UNSUPPORTED"
  }, {
    no: 21,
    name: "AUTOMATION_RUN_FAILURE_CODE_PROTECTED_SCOPE_BLOCKED",
    localName: "PROTECTED_SCOPE_BLOCKED"
  }, {
    no: 22,
    name: "AUTOMATION_RUN_FAILURE_CODE_CANCELLED_SUPERSEDED_BY_NEWER_EVENT",
    localName: "CANCELLED_SUPERSEDED_BY_NEWER_EVENT"
  }, {
    no: 23,
    name: "AUTOMATION_RUN_FAILURE_CODE_USER_BLOCKED",
    localName: "USER_BLOCKED"
  }, {
    no: 24,
    name: "AUTOMATION_RUN_FAILURE_CODE_PAYLOAD_TOO_LARGE",
    localName: "PAYLOAD_TOO_LARGE"
  }]),
  AutomationRunRetryIneligibleReason = proto3.makeEnum("aiserver.v1.AutomationRunRetryIneligibleReason", [{
    no: 0,
    name: "AUTOMATION_RUN_RETRY_INELIGIBLE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AUTOMATION_RUN_RETRY_INELIGIBLE_REASON_LAUNCH_CONTEXT_MISSING",
    localName: "LAUNCH_CONTEXT_MISSING"
  }, {
    no: 2,
    name: "AUTOMATION_RUN_RETRY_INELIGIBLE_REASON_PERMISSION_DENIED",
    localName: "PERMISSION_DENIED"
  }]),
  Trigger = proto3.makeMessageType("aiserver.v1.Trigger", () => [{
    no: 1,
    name: "cron",
    kind: "message",
    T: CronTrigger,
    oneof: "trigger"
  }, {
    no: 2,
    name: "git",
    kind: "message",
    T: GitTrigger,
    oneof: "trigger"
  }, {
    no: 7,
    name: "slack_trigger",
    kind: "message",
    T: SlackTrigger,
    oneof: "trigger"
  }, {
    no: 9,
    name: "linear",
    kind: "message",
    T: LinearTrigger,
    oneof: "trigger"
  }, {
    no: 11,
    name: "webhook",
    kind: "message",
    T: WebhookTrigger,
    oneof: "trigger"
  }, {
    no: 12,
    name: "slack_channel_created",
    kind: "message",
    T: SlackChannelCreatedTrigger,
    oneof: "trigger"
  }, {
    no: 13,
    name: "pagerduty",
    kind: "message",
    T: PagerDutyTrigger,
    oneof: "trigger"
  }, {
    no: 15,
    name: "sentry",
    kind: "message",
    T: SentryTrigger,
    oneof: "trigger"
  }, {
    no: 16,
    name: "microsoft_teams_trigger",
    kind: "message",
    T: MicrosoftTeamsTrigger,
    oneof: "trigger"
  }, {
    no: 17,
    name: "microsoft_teams_channel_created",
    kind: "message",
    T: MicrosoftTeamsChannelCreatedTrigger,
    oneof: "trigger"
  }, {
    no: 18,
    name: "slack_reaction_added",
    kind: "message",
    T: SlackReactionAddedTrigger,
    oneof: "trigger"
  }, {
    no: 19,
    name: "slack_mention",
    kind: "message",
    T: SlackMentionTrigger,
    oneof: "trigger"
  }, {
    no: 20,
    name: "slack_any_reaction_added",
    kind: "message",
    T: SlackAnyReactionAddedTrigger,
    oneof: "trigger"
  }, {
    no: 21,
    name: "email_received",
    kind: "message",
    T: EmailReceivedTrigger,
    oneof: "trigger"
  }, {
    no: 14,
    name: "agentic_filter_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Action2 = proto3.makeMessageType("aiserver.v1.Action", () => [{
    no: 4,
    name: "git_pr",
    kind: "message",
    T: GitPrAction,
    oneof: "action"
  }, {
    no: 5,
    name: "pr_comment",
    kind: "message",
    T: PrCommentAction,
    oneof: "action"
  }, {
    no: 6,
    name: "slack",
    kind: "message",
    T: SlackAction,
    oneof: "action"
  }, {
    no: 7,
    name: "mcp",
    kind: "message",
    T: McpAction,
    oneof: "action"
  }, {
    no: 8,
    name: "manage_check_run",
    kind: "message",
    T: ManageCheckRunAction,
    oneof: "action"
  }, {
    no: 9,
    name: "request_reviewers",
    kind: "message",
    T: RequestReviewersAction,
    oneof: "action"
  }, {
    no: 10,
    name: "read_slack",
    kind: "message",
    T: ReadSlackAction,
    oneof: "action"
  }, {
    no: 11,
    name: "approve_pr",
    kind: "message",
    T: ApprovePrAction,
    oneof: "action"
  }, {
    no: 12,
    name: "resolve_review_threads",
    kind: "message",
    T: ResolveReviewThreadsAction,
    oneof: "action"
  }, {
    no: 13,
    name: "microsoft_teams",
    kind: "message",
    T: MicrosoftTeamsAction,
    oneof: "action"
  }, {
    no: 14,
    name: "read_microsoft_teams",
    kind: "message",
    T: ReadMicrosoftTeamsAction,
    oneof: "action"
  }]),
  McpAction = proto3.makeMessageType("aiserver.v1.McpAction", () => [{
    no: 1,
    name: "server",
    kind: "message",
    T: McpServerConfig
  }])