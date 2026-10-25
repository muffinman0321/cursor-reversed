Pia = t.makeMessageType("aiserver.v1.FinancialConnection", () => [{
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
    T: D
  }, {
    no: 6,
    name: "updated_at",
    kind: "message",
    T: D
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
  bia = t.makeMessageType("aiserver.v1.ListFinancialConnectionsResponse", () => [{
    no: 1,
    name: "connections",
    kind: "message",
    T: Pia,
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
  Dia = t.makeMessageType("aiserver.v1.ListFinancialAccountsRequest", []),
  Uia = t.makeMessageType("aiserver.v1.FinancialAccount", () => [{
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
  wia = t.makeMessageType("aiserver.v1.ListFinancialAccountsResponse", () => [{
    no: 1,
    name: "accounts",
    kind: "message",
    T: Uia,
    repeated: !0
  }]),
  Lia = t.makeMessageType("aiserver.v1.DeleteFinancialConnectionRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  Gia = t.makeMessageType("aiserver.v1.DeleteFinancialConnectionResponse", []),
  xia = t.makeMessageType("aiserver.v1.StartFinancialLinkRequest", () => [{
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
  Bia = t.makeMessageType("aiserver.v1.StartFinancialLinkResponse", () => [{
    no: 1,
    name: "hosted_link_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at",
    kind: "message",
    T: D,
    opt: !0
  }]),
  Fia = t.makeMessageType("aiserver.v1.StartUnifiedCheckoutRequest", () => [{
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
  qia = t.makeMessageType("aiserver.v1.StartUnifiedCheckoutResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(Hia)
  }, {
    no: 2,
    name: "checkout_url",
    kind: "scalar",
    T: 9
  }]),
  Hia = t.makeEnum("aiserver.v1.StartUnifiedCheckoutResponse.Outcome", [{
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
  Via = t.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetRequest", () => [{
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
  Wia = t.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetResponse", () => [{
    no: 1,
    name: "handle",
    kind: "scalar",
    T: 9
  }]),
  Kia = t.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthFromAppSheetRequest", () => [{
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
  $ia = t.makeMessageType("aiserver.v1.UnifiedTeamStartDraft", () => [{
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
  zia = t.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartRequest", []),
  Yia = t.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(Ite)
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
    T: $ia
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
  Ite = t.makeEnum("aiserver.v1.ResolveUnifiedTeamStartResponse.State", [{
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
  jia = t.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutRequest", () => [{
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
    T: Jw
  }]),
  Xia = t.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(Ite)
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
  Jia = t.makeMessageType("aiserver.v1.CreateGrokSignInLinkRequest", () => [{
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
  Qia = t.makeMessageType("aiserver.v1.CreateGrokSignInLinkResponse", () => [{
    no: 1,
    name: "sign_in_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Zia = t.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetRequest", () => [{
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
  ela = t.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetResponse", () => [{
    no: 1,
    name: "handle",
    kind: "scalar",
    T: 9
  }]),
  nla = t.makeMessageType("aiserver.v1.CompleteUnifyXLoginFromAppSheetRequest", () => [{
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
  ala = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest", () => [{
    no: 1,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "set_oauth_app",
    kind: "message",
    T: tla,
    oneof: "action"
  }, {
    no: 3,
    name: "clear_oauth_app",
    kind: "message",
    T: rla,
    oneof: "action"
  }]),
  tla = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp", () => [{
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
  rla = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp", [], {
    localName: "UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp"
  }),
  sla = t.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppResponse", []),
  ola = t.makeMessageType("aiserver.v1.RemoveSandMachineRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }]),
  ila = t.makeMessageType("aiserver.v1.RemoveSandMachineResponse", []),
  lla = t.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  mla = t.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesResponse", () => [{
    no: 1,
    name: "invoices",
    kind: "message",
    T: nC,
    repeated: !0
  }, {
    no: 2,
    name: "needs_team_admin",
    kind: "scalar",
    T: 8
  }]),
  EL = t.makeMessageType("aiserver.v1.XaiPaymentChallenge", () => [{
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
  cla = t.makeMessageType("aiserver.v1.XaiSeatPaymentCheck", () => [{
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
    T: EL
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
  dla = t.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ula = t.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsResponse", () => [{
    no: 1,
    name: "models_status",
    kind: "enum",
    T: t.getEnumType(Ate)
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
    T: t.getEnumType(Ate)
  }, {
    no: 7,
    name: "endpoints",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Ate = t.makeEnum("aiserver.v1.ListGrokApiKeyAclOptionsResponse.CatalogStatus", [{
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
  pla = t.makeMessageType("aiserver.v1.GetGrokApiKeyAccessRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  _la = t.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationRequest", () => [{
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
  Tla = t.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(gla)
  }]),
  gla = t.makeEnum("aiserver.v1.GetGrokApiKeyPropagationResponse.Status", [{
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
  kla = t.makeMessageType("aiserver.v1.GetGrokApiKeyAccessResponse", () => [{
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
  Nte = t.makeMessageType("aiserver.v1.UnificationIntentXAccountRefusal", () => [{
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
    T: t.getEnumType(vla)
  }, {
    no: 4,
    name: "already_linked_to_selected_grok",
    kind: "scalar",
    T: 8
  }]),
  vla = t.makeEnum("aiserver.v1.UnificationIntentXAccountRefusal.Stage", [{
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
  hla = t.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusRequest", []),
  fla = t.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Ree)
  }, {
    no: 2,
    name: "joined_at",
    kind: "message",
    T: D,
    opt: !0
  }, {
    no: 3,
    name: "granted_at",
    kind: "message",
    T: D,
    opt: !0
  }]),
  Ela = t.makeMessageType("aiserver.v1.JoinUnifyWaitlistRequest", []),
  Rla = t.makeMessageType("aiserver.v1.JoinUnifyWaitlistResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Ree)
  }, {
    no: 2,
    name: "joined_at",
    kind: "message",
    T: D,
    opt: !0
  }]),
  Sla = t.makeMessageType("aiserver.v1.TeamGroupServiceAccountMember", () => [{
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
  yla = t.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersRequest", () => [{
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
  Cla = t.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: Sla,
    repeated: !0
  }]),
  Ila = t.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsRequest", () => [{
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
  Ala = t.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  Nla = t.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsRequest", () => [{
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
  Mla = t.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }]),
  Ola = t.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferRequest", []),
  Pla = t.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferResponse", () => [{
    no: 1,
    name: "offered",
    kind: "scalar",
    T: 8
  }]),
  Mte = t.makeMessageType("aiserver.v1.PrivateInferenceAssignment", () => [{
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
  Uu = t.makeMessageType("aiserver.v1.PrivateInferencePolicy", () => [{
    no: 1,
    name: "enrolled",
    kind: "message",
    T: Mte
  }, {
    no: 2,
    name: "can_switch",
    kind: "message",
    T: Mte
  }]),
  bla = t.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  Dla = t.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyResponse", () => [{
    no: 4,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "policy",
    kind: "message",
    T: Uu
  }]),
  Ula = t.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: Uu
  }]),
  wla = t.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyResponse", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: Uu
  }]),
  Lla = t.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Gla = t.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyResponse", () => [{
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
    T: Uu,
    opt: !0
  }]),
  xla = t.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: Uu
  }]),
  Bla = t.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyResponse", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: Uu
  }]),
  Fla = t.makeMessageType("aiserver.v1.SetPageAddressRequest", () => [{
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
  qla = t.makeMessageType("aiserver.v1.SetPageAddressResponse", () => [{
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
  Hla = t.makeMessageType("aiserver.v1.SetSlackCursorTeamRequest", () => [{
    no: 1,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Vla = t.makeMessageType("aiserver.v1.SetSlackCursorTeamResponse", [])