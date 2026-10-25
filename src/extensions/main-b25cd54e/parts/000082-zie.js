zie = $e.makeMessageType("aiserver.v1.JiraInstallation", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cloud_id",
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
      name: "linked_user_count",
      kind: "scalar",
      T: 13
    }, {
      no: 6,
      name: "active_task_count",
      kind: "scalar",
      T: 13
    }]),
    Xie = $e.makeMessageType("aiserver.v1.ListJiraInstallationsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    $ie = $e.makeMessageType("aiserver.v1.ListJiraInstallationsResponse", () => [{
      no: 1,
      name: "installations",
      kind: "message",
      T: zie,
      repeated: !0
    }]),
    Qie = $e.makeMessageType("aiserver.v1.GetBitbucketForgeStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    Zie = $e.makeMessageType("aiserver.v1.GetBitbucketForgeStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "workspace_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "base_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "workspace_settings_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    eme = $e.makeMessageType("aiserver.v1.DisconnectJiraRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "cloud_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ame = $e.makeMessageType("aiserver.v1.DisconnectJiraResponse", []),
    nme = $e.makeMessageType("aiserver.v1.DisconnectBitbucketForgeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    sme = $e.makeMessageType("aiserver.v1.DisconnectBitbucketForgeResponse", []),
    ome = $e.makeMessageType("aiserver.v1.JiraProject", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    rme = $e.makeMessageType("aiserver.v1.GetJiraProjectsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "cloud_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    tme = $e.makeMessageType("aiserver.v1.GetJiraProjectsResponse", () => [{
      no: 1,
      name: "projects",
      kind: "message",
      T: ome,
      repeated: !0
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ime = $e.makeMessageType("aiserver.v1.GetJiraTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "cloud_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    mme = $e.makeMessageType("aiserver.v1.GetJiraTeamSettingsResponse", () => [{
      no: 1,
      name: "require_user_auth",
      kind: "scalar",
      T: 8
    }]),
    lme = $e.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "require_user_auth",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 7,
      name: "cloud_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    dme = $e.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsResponse", []),
    cme = $e.makeMessageType("aiserver.v1.JiraRoutingRule", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "rule_text",
      kind: "scalar",
      T: 9
    }]),
    Tme = $e.makeMessageType("aiserver.v1.GetJiraRoutingRulesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    pme = $e.makeMessageType("aiserver.v1.GetJiraRoutingRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: cme,
      repeated: !0
    }]),
    _me = $e.makeMessageType("aiserver.v1.CreateJiraRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "rule_text",
      kind: "scalar",
      T: 9
    }]),
    kme = $e.makeMessageType("aiserver.v1.CreateJiraRoutingRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: cme
    }]),
    ume = $e.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "rule_id",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "repo",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "rule_text",
      kind: "scalar",
      T: 9
    }]),
    gme = $e.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: cme
    }]),
    Eme = $e.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "rule_id",
      kind: "scalar",
      T: 3
    }]),
    vme = $e.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleResponse", []),
    yme = $e.makeMessageType("aiserver.v1.LinkJiraUserRequest", () => [{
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
      name: "link_token",
      kind: "scalar",
      T: 9
    }]),
    Sme = $e.makeMessageType("aiserver.v1.LinkJiraUserResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    Rme = $e.makeMessageType("aiserver.v1.ListJiraUserLinksRequest", []),
    Ime = $e.makeMessageType("aiserver.v1.ListJiraUserLinksResponse", () => [{
      no: 1,
      name: "links",
      kind: "message",
      T: Nme,
      repeated: !0
    }]),
    Nme = $e.makeMessageType("aiserver.v1.JiraUserLink", () => [{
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
    fme = $e.makeMessageType("aiserver.v1.UnlinkJiraUserRequest", () => [{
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
    Ome = $e.makeMessageType("aiserver.v1.UnlinkJiraUserResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    hme = $e.makeMessageType("aiserver.v1.ListFinancialConnectionsRequest", []),
    Ame = $e.makeMessageType("aiserver.v1.FinancialConnection", () => [{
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
      T: Mn
    }, {
      no: 6,
      name: "updated_at",
      kind: "message",
      T: Mn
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
    Mme = $e.makeMessageType("aiserver.v1.ListFinancialConnectionsResponse", () => [{
      no: 1,
      name: "connections",
      kind: "message",
      T: Ame,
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
    Cme = $e.makeMessageType("aiserver.v1.ListFinancialAccountsRequest", []),
    bme = $e.makeMessageType("aiserver.v1.FinancialAccount", () => [{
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
    Ume = $e.makeMessageType("aiserver.v1.ListFinancialAccountsResponse", () => [{
      no: 1,
      name: "accounts",
      kind: "message",
      T: bme,
      repeated: !0
    }]),
    Pme = $e.makeMessageType("aiserver.v1.DeleteFinancialConnectionRequest", () => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 9
    }]),
    Dme = $e.makeMessageType("aiserver.v1.DeleteFinancialConnectionResponse", []),
    Lme = $e.makeMessageType("aiserver.v1.StartFinancialLinkRequest", () => [{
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
    Gme = $e.makeMessageType("aiserver.v1.StartFinancialLinkResponse", () => [{
      no: 1,
      name: "hosted_link_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "expires_at",
      kind: "message",
      T: Mn,
      opt: !0
    }]),
    wme = $e.makeMessageType("aiserver.v1.StartUnifiedCheckoutRequest", () => [{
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
    Fme = $e.makeMessageType("aiserver.v1.StartUnifiedCheckoutResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(Bme)
    }, {
      no: 2,
      name: "checkout_url",
      kind: "scalar",
      T: 9
    }]),
    Bme = $e.makeEnum("aiserver.v1.StartUnifiedCheckoutResponse.Outcome", [{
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
    qme = $e.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetRequest", () => [{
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
    xme = $e.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetResponse", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9
    }]),
    Vme = $e.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthFromAppSheetRequest", () => [{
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
    Kme = $e.makeMessageType("aiserver.v1.UnifiedTeamStartDraft", () => [{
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
    Yme = $e.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartRequest", []),
    jme = $e.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(Wme)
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
      T: Kme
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
    Wme = $e.makeEnum("aiserver.v1.ResolveUnifiedTeamStartResponse.State", [{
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
    Hme = $e.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutRequest", () => [{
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
      T: pH
    }]),
    Jme = $e.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(Wme)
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
    zme = $e.makeMessageType("aiserver.v1.CreateGrokSignInLinkRequest", () => [{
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
    Xme = $e.makeMessageType("aiserver.v1.CreateGrokSignInLinkResponse", () => [{
      no: 1,
      name: "sign_in_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $me = $e.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetRequest", () => [{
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
    Qme = $e.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetResponse", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9
    }]),
    Zme = $e.makeMessageType("aiserver.v1.CompleteUnifyXLoginFromAppSheetRequest", () => [{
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
    ele = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "set_oauth_app",
      kind: "message",
      T: ale,
      oneof: "action"
    }, {
      no: 3,
      name: "clear_oauth_app",
      kind: "message",
      T: nle,
      oneof: "action"
    }]),
    ale = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp", () => [{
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
    nle = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp", [], {
      localName: "UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp"
    }),
    sle = $e.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppResponse", []),
    ole = $e.makeMessageType("aiserver.v1.RemoveSandMachineRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9
    }]),
    rle = $e.makeMessageType("aiserver.v1.RemoveSandMachineResponse", []),
    tle = $e.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    ile = $e.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: y3,
      repeated: !0
    }, {
      no: 2,
      name: "needs_team_admin",
      kind: "scalar",
      T: 8
    }]),
    mle = $e.makeMessageType("aiserver.v1.XaiPaymentChallenge", () => [{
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
    lle = $e.makeMessageType("aiserver.v1.XaiSeatPaymentCheck", () => [{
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
      T: mle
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
    dle = $e.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    cle = $e.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsResponse", () => [{
      no: 1,
      name: "models_status",
      kind: "enum",
      T: $e.getEnumType(Tle)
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
      T: $e.getEnumType(Tle)
    }, {
      no: 7,
      name: "endpoints",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Tle = $e.makeEnum("aiserver.v1.ListGrokApiKeyAclOptionsResponse.CatalogStatus", [{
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
    ple = $e.makeMessageType("aiserver.v1.GetGrokApiKeyAccessRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    _le = $e.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationRequest", () => [{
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
    kle = $e.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(ule)
    }]),
    ule = $e.makeEnum("aiserver.v1.GetGrokApiKeyPropagationResponse.Status", [{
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
    gle = $e.makeMessageType("aiserver.v1.GetGrokApiKeyAccessResponse", () => [{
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
    Ele = $e.makeMessageType("aiserver.v1.UnificationIntentXAccountRefusal", () => [{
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
      T: $e.getEnumType(vle)
    }, {
      no: 4,
      name: "already_linked_to_selected_grok",
      kind: "scalar",
      T: 8
    }]),
    vle = $e.makeEnum("aiserver.v1.UnificationIntentXAccountRefusal.Stage", [{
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
    yle = $e.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusRequest", []),
    Sle = $e.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(nC)
    }, {
      no: 2,
      name: "joined_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 3,
      name: "granted_at",
      kind: "message",
      T: Mn,
      opt: !0
    }]),
    Rle = $e.makeMessageType("aiserver.v1.JoinUnifyWaitlistRequest", []),
    Ile = $e.makeMessageType("aiserver.v1.JoinUnifyWaitlistResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(nC)
    }, {
      no: 2,
      name: "joined_at",
      kind: "message",
      T: Mn,
      opt: !0
    }]),
    Nle = $e.makeMessageType("aiserver.v1.TeamGroupServiceAccountMember", () => [{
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
    fle = $e.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersRequest", () => [{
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
    Ole = $e.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: Nle,
      repeated: !0
    }]),
    hle = $e.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsRequest", () => [{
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
    Ale = $e.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5
    }]),
    Mle = $e.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsRequest", () => [{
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
    Cle = $e.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5
    }]),
    ble = $e.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferRequest", []),
    Ule = $e.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferResponse", () => [{
      no: 1,
      name: "offered",
      kind: "scalar",
      T: 8
    }]),
    Ple = $e.makeMessageType("aiserver.v1.PrivateInferenceAssignment", () => [{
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
    Dle = $e.makeMessageType("aiserver.v1.PrivateInferencePolicy", () => [{
      no: 1,
      name: "enrolled",
      kind: "message",
      T: Ple
    }, {
      no: 2,
      name: "can_switch",
      kind: "message",
      T: Ple
    }]),
    Lle = $e.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    Gle = $e.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyResponse", () => [{
      no: 4,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "policy",
      kind: "message",
      T: Dle
    }]),
    wle = $e.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "policy",
      kind: "message",
      T: Dle
    }]),
    Fle = $e.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyResponse", () => [{
      no: 1,
      name: "policy",
      kind: "message",
      T: Dle
    }]),
    Ble = $e.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    qle = $e.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyResponse", () => [{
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
      T: Dle,
      opt: !0
    }]),
    xle = $e.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "policy",
      kind: "message",
      T: Dle
    }]),
    Vle = $e.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyResponse", () => [{
      no: 1,
      name: "policy",
      kind: "message",
      T: Dle
    }]),
    Kle = $e.makeMessageType("aiserver.v1.SetPageAddressRequest", () => [{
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
    Yle = $e.makeMessageType("aiserver.v1.SetPageAddressResponse", () => [{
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
    jle = $e.makeMessageType("aiserver.v1.SetSlackCursorTeamRequest", () => [{
      no: 1,
      name: "cursor_team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    Wle = $e.makeMessageType("aiserver.v1.SetSlackCursorTeamResponse", [])