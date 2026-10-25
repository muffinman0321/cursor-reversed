ListJiraUserLinksResponse = proto3.makeMessageType("aiserver.v1.ListJiraUserLinksResponse", () => [{
    no: 1,
    name: "links",
    kind: "message",
    T: JiraUserLink,
    repeated: !0
  }]),
  JiraUserLink = proto3.makeMessageType("aiserver.v1.JiraUserLink", () => [{
    no: 1,
    name: "cloud_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "jira_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "site_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "linked_at_ms",
    kind: "scalar",
    T: 3
  }]),
  UnlinkJiraUserRequest = proto3.makeMessageType("aiserver.v1.UnlinkJiraUserRequest", () => [{
    no: 1,
    name: "cloud_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "jira_account_id",
    kind: "scalar",
    T: 9
  }]),
  UnlinkJiraUserResponse = proto3.makeMessageType("aiserver.v1.UnlinkJiraUserResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ListFinancialConnectionsRequest = proto3.makeMessageType("aiserver.v1.ListFinancialConnectionsRequest", []),
  FinancialConnection = proto3.makeMessageType("aiserver.v1.FinancialConnection", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "provider_connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "has_synced",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "institution_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "institution_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "institution_logo",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "institution_primary_color",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "institution_icon_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListFinancialConnectionsResponse = proto3.makeMessageType("aiserver.v1.ListFinancialConnectionsResponse", () => [{
    no: 1,
    name: "connections",
    kind: "message",
    T: FinancialConnection,
    repeated: !0
  }, {
    no: 2,
    name: "pending_link_sessions",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "connect_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListFinancialAccountsRequest = proto3.makeMessageType("aiserver.v1.ListFinancialAccountsRequest", []),
  FinancialAccount = proto3.makeMessageType("aiserver.v1.FinancialAccount", () => [{
    no: 1,
    name: "account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "account_class",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "official_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "mask",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "subtype",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "current_balance",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "available_balance",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "currency",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "institution_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "institution_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "connection_status",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "has_synced",
    kind: "scalar",
    T: 8
  }]),
  ListFinancialAccountsResponse = proto3.makeMessageType("aiserver.v1.ListFinancialAccountsResponse", () => [{
    no: 1,
    name: "accounts",
    kind: "message",
    T: FinancialAccount,
    repeated: !0
  }]),
  DeleteFinancialConnectionRequest = proto3.makeMessageType("aiserver.v1.DeleteFinancialConnectionRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteFinancialConnectionResponse = proto3.makeMessageType("aiserver.v1.DeleteFinancialConnectionResponse", []),
  StartFinancialLinkRequest = proto3.makeMessageType("aiserver.v1.StartFinancialLinkRequest", () => [{
    no: 1,
    name: "return_to",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repair_linked_bank",
    kind: "scalar",
    T: 8
  }]),
  StartFinancialLinkResponse = proto3.makeMessageType("aiserver.v1.StartFinancialLinkResponse", () => [{
    no: 1,
    name: "hosted_link_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  StartUnifiedCheckoutRequest = proto3.makeMessageType("aiserver.v1.StartUnifiedCheckoutRequest", () => [{
    no: 1,
    name: "tier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "yearly",
    kind: "scalar",
    T: 8
  }]),
  StartUnifiedCheckoutResponse = proto3.makeMessageType("aiserver.v1.StartUnifiedCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(StartUnifiedCheckoutResponse_Outcome)
  }, {
    no: 2,
    name: "checkout_url",
    kind: "scalar",
    T: 9
  }]),
  StartUnifiedCheckoutResponse_Outcome = proto3.makeEnum("aiserver.v1.StartUnifiedCheckoutResponse.Outcome", [{
    no: 0,
    name: "OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OUTCOME_CHECKOUT",
    localName: "CHECKOUT"
  }, {
    no: 2,
    name: "OUTCOME_UNIFY_REQUIRED",
    localName: "UNIFY_REQUIRED"
  }, {
    no: 3,
    name: "OUTCOME_ALREADY_SUBSCRIBED",
    localName: "ALREADY_SUBSCRIBED"
  }, {
    no: 4,
    name: "OUTCOME_NOT_AVAILABLE",
    localName: "NOT_AVAILABLE"
  }, {
    no: 5,
    name: "OUTCOME_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }]),
  ParkUnifyGrokOAuthForAppSheetRequest = proto3.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  ParkUnifyGrokOAuthForAppSheetResponse = proto3.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetResponse", () => [{
    no: 1,
    name: "handle",
    kind: "scalar",
    T: 9
  }]),
  CompleteUnifyGrokOAuthFromAppSheetRequest = proto3.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthFromAppSheetRequest", () => [{
    no: 1,
    name: "handle",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "verifier",
    kind: "scalar",
    T: 9
  }]),
  UnifiedTeamStartDraft = proto3.makeMessageType("aiserver.v1.UnifiedTeamStartDraft", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "tier",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "yearly",
    kind: "scalar",
    T: 8
  }]),
  ResolveUnifiedTeamStartRequest = proto3.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartRequest", []),
  ResolveUnifiedTeamStartResponse = proto3.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(ResolveUnifiedTeamStartResponse_State)
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "draft",
    kind: "message",
    T: UnifiedTeamStartDraft
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "tiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ResolveUnifiedTeamStartResponse_State = proto3.makeEnum("aiserver.v1.ResolveUnifiedTeamStartResponse.State", [{
    no: 0,
    name: "STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATE_STRIPE",
    localName: "STRIPE"
  }, {
    no: 2,
    name: "STATE_TEAM_READY",
    localName: "TEAM_READY"
  }, {
    no: 3,
    name: "STATE_ALREADY_ON_TEAM",
    localName: "ALREADY_ON_TEAM"
  }, {
    no: 4,
    name: "STATE_NAME_TEAM",
    localName: "NAME_TEAM"
  }, {
    no: 5,
    name: "STATE_CHECKOUT",
    localName: "CHECKOUT"
  }, {
    no: 6,
    name: "STATE_AWAITING_PAYMENT",
    localName: "AWAITING_PAYMENT"
  }, {
    no: 7,
    name: "STATE_CREATING_TEAM",
    localName: "CREATING_TEAM"
  }, {
    no: 8,
    name: "STATE_UNIFY_REQUIRED",
    localName: "UNIFY_REQUIRED"
  }, {
    no: 9,
    name: "STATE_ALREADY_ON_PLAN",
    localName: "ALREADY_ON_PLAN"
  }, {
    no: 10,
    name: "STATE_NOT_AVAILABLE",
    localName: "NOT_AVAILABLE"
  }, {
    no: 11,
    name: "STATE_UNAVAILABLE",
    localName: "UNAVAILABLE"
  }, {
    no: 12,
    name: "STATE_CREATE_FAILED",
    localName: "CREATE_FAILED"
  }]),
  StartUnifiedTeamCheckoutRequest = proto3.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutRequest", () => [{
    no: 1,
    name: "tier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "yearly",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "team",
    kind: "message",
    T: CreateTeamRequest
  }]),
  StartUnifiedTeamCheckoutResponse = proto3.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(ResolveUnifiedTeamStartResponse_State)
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "checkout_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  CreateGrokSignInLinkRequest = proto3.makeMessageType("aiserver.v1.CreateGrokSignInLinkRequest", () => [{
    no: 1,
    name: "return_to",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "cursor_return_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateGrokSignInLinkResponse = proto3.makeMessageType("aiserver.v1.CreateGrokSignInLinkResponse", () => [{
    no: 1,
    name: "sign_in_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ParkUnifyXLoginForAppSheetRequest = proto3.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  ParkUnifyXLoginForAppSheetResponse = proto3.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetResponse", () => [{
    no: 1,
    name: "handle",
    kind: "scalar",
    T: 9
  }]),
  CompleteUnifyXLoginFromAppSheetRequest = proto3.makeMessageType("aiserver.v1.CompleteUnifyXLoginFromAppSheetRequest", () => [{
    no: 1,
    name: "handle",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "verifier",
    kind: "scalar",
    T: 9
  }]),
  UpdateBitbucketServerInstanceOauthAppRequest = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "set_oauth_app",
    kind: "message",
    T: UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp,
    oneof: "action"
  }, {
    no: 3,
    name: "clear_oauth_app",
    kind: "message",
    T: UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp,
    oneof: "action"
  }]),
  UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp", () => [{
    no: 1,
    name: "client_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client_secret",
    kind: "scalar",
    T: 9
  }], {
    localName: "UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp"
  }),
  UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp", [], {
    localName: "UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp"
  }),
  UpdateBitbucketServerInstanceOauthAppResponse = proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppResponse", []),
  RemoveSandMachineRequest = proto3.makeMessageType("aiserver.v1.RemoveSandMachineRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }]),
  RemoveSandMachineResponse = proto3.makeMessageType("aiserver.v1.RemoveSandMachineResponse", []),
  ListUnpaidUsageInvoicesRequest = proto3.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ListUnpaidUsageInvoicesResponse = proto3.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: InvoiceInfo,
    repeated: !0
  }, {
    no: 2,
    name: "needs_team_admin",
    kind: "scalar",
    T: 8
  }]),
  XaiPaymentChallenge = proto3.makeMessageType("aiserver.v1.XaiPaymentChallenge", () => [{
    no: 1,
    name: "client_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "publishable_key",
    kind: "scalar",
    T: 9
  }]),
  XaiSeatPaymentCheck = proto3.makeMessageType("aiserver.v1.XaiSeatPaymentCheck", () => [{
    no: 1,
    name: "check_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "joiner_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "payment_challenge",
    kind: "message",
    T: XaiPaymentChallenge
  }, {
    no: 4,
    name: "cardholder_unknown",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "expires_at",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "approved",
    kind: "scalar",
    T: 8
  }]),
  ListGrokApiKeyAclOptionsRequest = proto3.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListGrokApiKeyAclOptionsResponse = proto3.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsResponse", () => [{
    no: 1,
    name: "models_status",
    kind: "enum",
    T: proto3.getEnumType(ListGrokApiKeyAclOptionsResponse_CatalogStatus)
  }, {
    no: 2,
    name: "chat_models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "image_models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "video_models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "embedding_models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "endpoints_status",
    kind: "enum",
    T: proto3.getEnumType(ListGrokApiKeyAclOptionsResponse_CatalogStatus)
  }, {
    no: 7,
    name: "endpoints",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListGrokApiKeyAclOptionsResponse_CatalogStatus = proto3.makeEnum("aiserver.v1.ListGrokApiKeyAclOptionsResponse.CatalogStatus", [{
    no: 0,
    name: "CATALOG_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CATALOG_STATUS_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 2,
    name: "CATALOG_STATUS_NOT_OFFERED",
    localName: "NOT_OFFERED"
  }, {
    no: 3,
    name: "CATALOG_STATUS_FAILED",
    localName: "FAILED"
  }]),
  GetGrokApiKeyAccessRequest = proto3.makeMessageType("aiserver.v1.GetGrokApiKeyAccessRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetGrokApiKeyPropagationRequest = proto3.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "api_key_id",
    kind: "scalar",
    T: 9
  }]),
  GetGrokApiKeyPropagationResponse = proto3.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GetGrokApiKeyPropagationResponse_Status)
  }]),
  GetGrokApiKeyPropagationResponse_Status = proto3.makeEnum("aiserver.v1.GetGrokApiKeyPropagationResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "STATUS_PROPAGATED",
    localName: "PROPAGATED"
  }, {
    no: 3,
    name: "STATUS_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  GetGrokApiKeyAccessResponse = proto3.makeMessageType("aiserver.v1.GetGrokApiKeyAccessResponse", () => [{
    no: 1,
    name: "known",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "can_view_api_keys",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "can_create_api_keys",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "can_view_management_keys",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "can_create_management_keys",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "can_manage_files",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "allow_all_models",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "allow_all_endpoints",
    kind: "scalar",
    T: 8
  }]),
  UnificationIntentXAccountRefusal = proto3.makeMessageType("aiserver.v1.UnificationIntentXAccountRefusal", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "x_username",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "stage",
    kind: "enum",
    T: proto3.getEnumType(UnificationIntentXAccountRefusal_Stage)
  }, {
    no: 4,
    name: "already_linked_to_selected_grok",
    kind: "scalar",
    T: 8
  }]),
  UnificationIntentXAccountRefusal_Stage = proto3.makeEnum("aiserver.v1.UnificationIntentXAccountRefusal.Stage", [{
    no: 0,
    name: "STAGE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STAGE_SIGN_IN",
    localName: "SIGN_IN"
  }, {
    no: 2,
    name: "STAGE_FINALIZE",
    localName: "FINALIZE"
  }]),
  GetUnifyWaitlistStatusRequest = proto3.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusRequest", []),
  GetUnifyWaitlistStatusResponse = proto3.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(UnifyWaitlistStatus)
  }, {
    no: 2,
    name: "joined_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 3,
    name: "granted_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  JoinUnifyWaitlistRequest = proto3.makeMessageType("aiserver.v1.JoinUnifyWaitlistRequest", []),
  JoinUnifyWaitlistResponse = proto3.makeMessageType("aiserver.v1.JoinUnifyWaitlistResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(UnifyWaitlistStatus)
  }, {
    no: 2,
    name: "joined_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  TeamGroupServiceAccountMember = proto3.makeMessageType("aiserver.v1.TeamGroupServiceAccountMember", () => [{
    no: 1,
    name: "service_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "service_type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "owning_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "owning_team_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "joined_at",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "archived",
    kind: "scalar",
    T: 8
  }]),
  GetTeamGroupServiceAccountMembersRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetTeamGroupServiceAccountMembersResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: TeamGroupServiceAccountMember,
    repeated: !0
  }]),
  AddTeamGroupServiceAccountsRequest = proto3.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "service_account_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AddTeamGroupServiceAccountsResponse = proto3.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  RemoveTeamGroupServiceAccountsRequest = proto3.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "service_account_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  RemoveTeamGroupServiceAccountsResponse = proto3.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }]),
  GetPostPurchaseMergeOfferRequest = proto3.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferRequest", []),
  GetPostPurchaseMergeOfferResponse = proto3.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferResponse", () => [{
    no: 1,
    name: "offered",
    kind: "scalar",
    T: 8
  }]),
  PrivateInferenceAssignment = proto3.makeMessageType("aiserver.v1.PrivateInferenceAssignment", () => [{
    no: 1,
    name: "all_teams",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "team_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 3,
    name: "group_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  PrivateInferencePolicy = proto3.makeMessageType("aiserver.v1.PrivateInferencePolicy", () => [{
    no: 1,
    name: "enrolled",
    kind: "message",
    T: PrivateInferenceAssignment
  }, {
    no: 2,
    name: "can_switch",
    kind: "message",
    T: PrivateInferenceAssignment
  }]),
  GetOrganizationPrivateInferencePolicyRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationPrivateInferencePolicyResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyResponse", () => [{
    no: 4,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: PrivateInferencePolicy
  }]),
  UpdateOrganizationPrivateInferencePolicyRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: PrivateInferencePolicy
  }]),
  UpdateOrganizationPrivateInferencePolicyResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyResponse", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: PrivateInferencePolicy
  }]),
  GetTeamPrivateInferencePolicyRequest = proto3.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamPrivateInferencePolicyResponse = proto3.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyResponse", () => [{
    no: 5,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "managed_by_organization",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "policy",
    kind: "message",
    T: PrivateInferencePolicy,
    opt: !0
  }]),
  UpdateTeamPrivateInferencePolicyRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: PrivateInferencePolicy
  }]),
  UpdateTeamPrivateInferencePolicyResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyResponse", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: PrivateInferencePolicy
  }]),
  SetPageAddressRequest = proto3.makeMessageType("aiserver.v1.SetPageAddressRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slug",
    kind: "scalar",
    T: 9
  }]),
  SetPageAddressResponse = proto3.makeMessageType("aiserver.v1.SetPageAddressResponse", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_url",
    kind: "scalar",
    T: 9
  }]),
  SetSlackCursorTeamRequest = proto3.makeMessageType("aiserver.v1.SetSlackCursorTeamRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SetSlackCursorTeamResponse = proto3.makeMessageType("aiserver.v1.SetSlackCursorTeamResponse", []),
  UnifyEligibilityReason = proto3.makeEnum("aiserver.v1.UnifyEligibilityReason", [{
    no: 0,
    name: "UNIFY_ELIGIBILITY_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_ELIGIBILITY_REASON_BLOCKLISTED",
    localName: "BLOCKLISTED"
  }, {
    no: 2,
    name: "UNIFY_ELIGIBILITY_REASON_ENTERPRISE",
    localName: "ENTERPRISE"
  }, {
    no: 3,
    name: "UNIFY_ELIGIBILITY_REASON_REQUEST_BASED_PRICING",
    localName: "REQUEST_BASED_PRICING"
  }, {
    no: 4,
    name: "UNIFY_ELIGIBILITY_REASON_OUTSTANDING_INVOICE",
    localName: "OUTSTANDING_INVOICE"
  }, {
    no: 5,
    name: "UNIFY_ELIGIBILITY_REASON_STRIPE_CREDIT_BALANCE",
    localName: "STRIPE_CREDIT_BALANCE"
  }, {
    no: 7,
    name: "UNIFY_ELIGIBILITY_REASON_UNSAFE_SUBSCRIPTION_STATUS",
    localName: "UNSAFE_SUBSCRIPTION_STATUS"
  }, {
    no: 8,
    name: "UNIFY_ELIGIBILITY_REASON_ALIPAY_PAYMENT_METHOD",
    localName: "ALIPAY_PAYMENT_METHOD"
  }]),
  UnifyPendingMergeState = proto3.makeEnum("aiserver.v1.UnifyPendingMergeState", [{
    no: 0,
    name: "UNIFY_PENDING_MERGE_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNIFY_PENDING_MERGE_STATE_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "UNIFY_PENDING_MERGE_STATE_DELAYED",
    localName: "DELAYED"
  }]),
  IndividualUnifyEligibilitySubject = proto3.makeMessageType("aiserver.v1.IndividualUnifyEligibilitySubject", []),
  GetUnifyEligibilityRequest = proto3.makeMessageType("aiserver.v1.GetUnifyEligibilityRequest", () => [{
    no: 1,
    name: "individual",
    kind: "message",
    T: IndividualUnifyEligibilitySubject,
    oneof: "subject"
  }, {
    no: 2,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5,
    oneof: "subject"
  }]),
  GetUnifyEligibilityResponse = proto3.makeMessageType("aiserver.v1.GetUnifyEligibilityResponse", () => [{
    no: 1,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(UnifyEligibilityReason)
  }, {
    no: 3,
    name: "user_facing_message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reasons",
    kind: "enum",
    T: proto3.getEnumType(UnifyEligibilityReason),
    repeated: !0
  }, {
    no: 5,
    name: "can_opt_in_to_new_pricing",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "outstanding_invoice_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "pending_merge",
    kind: "message",
    T: UnifyPendingMerge,
    opt: !0
  }]),
  UnifyPendingMerge = proto3.makeMessageType("aiserver.v1.UnifyPendingMerge", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(UnifyPendingMergeState)
  }]),
  SubjectScore = proto3.makeMessageType("aiserver.v1.SubjectScore", () => [{
    no: 1,
    name: "subject_key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "sample_count",
    kind: "scalar",
    T: 1
  }]),
  ProjectionScoreSet = proto3.makeMessageType("aiserver.v1.ProjectionScoreSet", () => [{
    no: 1,
    name: "source_watermark_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "generated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "scores",
    kind: "message",
    T: SubjectScore,
    repeated: !0
  }]),
  GetProjectionSnapshotRequest = proto3.makeMessageType("aiserver.v1.GetProjectionSnapshotRequest", () => [{
    no: 1,
    name: "policy_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "known_snapshot_version",
    kind: "scalar",
    T: 4
  }]),
  GetProjectionSnapshotResponse = proto3.makeMessageType("aiserver.v1.GetProjectionSnapshotResponse", () => [{
    no: 1,
    name: "policy_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "policy_version",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "snapshot_version",
    kind: "scalar",
    T: 4
  }, {
    no: 4,
    name: "team",
    kind: "message",
    T: ProjectionScoreSet
  }, {
    no: 5,
    name: "not_modified",
    kind: "scalar",
    T: 8
  }]),
  ListRepoLearnedRulesRequest = proto3.makeMessageType("aiserver.v1.ListRepoLearnedRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListRepoLearnedRulesResponse = proto3.makeMessageType("aiserver.v1.ListRepoLearnedRulesResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: RepoLearnedRule,
    repeated: !0
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "hidden_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "live",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "can_edit",
    kind: "scalar",
    T: 8
  }]),
  RepoLearnedRule = proto3.makeMessageType("aiserver.v1.RepoLearnedRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "git_remote_origin",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "applies_when",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "item_class",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "importance",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "would_promote_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 13,
    name: "archived_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 14,
    name: "archived_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 16,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 17,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RemoveRepoLearnedRuleRequest = proto3.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  RemoveRepoLearnedRuleResponse = proto3.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleResponse", []),
  SuspendTeamServiceAccountRequest = proto3.makeMessageType("aiserver.v1.SuspendTeamServiceAccountRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "service_account_id",
    kind: "scalar",
    T: 9
  }]),
  SuspendTeamServiceAccountResponse = proto3.makeMessageType("aiserver.v1.SuspendTeamServiceAccountResponse", []),
  ResumeTeamServiceAccountRequest = proto3.makeMessageType("aiserver.v1.ResumeTeamServiceAccountRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "service_account_id",
    kind: "scalar",
    T: 9
  }]),
  ResumeTeamServiceAccountResponse = proto3.makeMessageType("aiserver.v1.ResumeTeamServiceAccountResponse", [])