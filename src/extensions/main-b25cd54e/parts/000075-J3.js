J3 = $e.makeMessageType("aiserver.v1.SetUserMonthlyLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "monthly_limit_dollars",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "first_party_models_additional_budget_dollars",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "clear_first_party_models_additional_budget_dollars",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "first_party_models_additional_budget_unlimited",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 7,
      name: "clear_first_party_models_additional_budget_unlimited",
      kind: "scalar",
      T: 8
    }]),
    z3 = $e.makeMessageType("aiserver.v1.SetUserMonthlyLimitResponse", []),
    X3 = $e.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "model_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "acknowledged",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "consent_version",
      kind: "scalar",
      T: 9
    }]),
    $3 = $e.makeMessageType("aiserver.v1.SetTeamNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8
    }]),
    Q3 = $e.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "acknowledged",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "consent_version",
      kind: "scalar",
      T: 9
    }]),
    Z3 = $e.makeMessageType("aiserver.v1.SetOrganizationNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8
    }]),
    e5 = $e.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    a5 = $e.makeMessageType("aiserver.v1.GetOrganizationOnDemandSpendDisabledResponse", () => [{
      no: 1,
      name: "disabled",
      kind: "scalar",
      T: 8
    }]),
    n5 = $e.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "disabled",
      kind: "scalar",
      T: 8
    }]),
    s5 = $e.makeMessageType("aiserver.v1.SetOrganizationOnDemandSpendDisabledResponse", () => [{
      no: 1,
      name: "disabled",
      kind: "scalar",
      T: 8
    }]),
    o5 = $e.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    r5 = $e.makeMessageType("aiserver.v1.GetOrganizationCreditRequestButtonHiddenResponse", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    t5 = $e.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    i5 = $e.makeMessageType("aiserver.v1.SetOrganizationCreditRequestButtonHiddenResponse", () => [{
      no: 1,
      name: "hidden",
      kind: "scalar",
      T: 8
    }]),
    m5 = $e.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    l5 = $e.makeMessageType("aiserver.v1.GetOrganizationSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "configured",
      kind: "scalar",
      T: 8
    }]),
    d5 = $e.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    c5 = $e.makeMessageType("aiserver.v1.SetOrganizationSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    T5 = $e.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    p5 = $e.makeMessageType("aiserver.v1.GetTeamSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "available",
      kind: "scalar",
      T: 8
    }]),
    _5 = $e.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    k5 = $e.makeMessageType("aiserver.v1.SetTeamSsoJitAutoEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    u5 = $e.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    g5 = $e.makeMessageType("aiserver.v1.GetOrganizationRemoteControlSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: ZM
    }, {
      no: 2,
      name: "is_enterprise",
      kind: "scalar",
      T: 8
    }]),
    E5 = $e.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "automatic_registration_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    v5 = $e.makeMessageType("aiserver.v1.UpdateOrganizationRemoteControlSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: ZM
    }, {
      no: 2,
      name: "is_enterprise",
      kind: "scalar",
      T: 8
    }]),
    y5 = $e.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "acknowledged",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "consent_version",
      kind: "scalar",
      T: 9
    }]),
    S5 = $e.makeMessageType("aiserver.v1.SetUserNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8
    }]),
    R5 = $e.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "model_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "acknowledged",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "consent_version",
      kind: "scalar",
      T: 9
    }]),
    I5 = $e.makeMessageType("aiserver.v1.SetTeamMemberNoZdrModelConsentResponse", () => [{
      no: 1,
      name: "consented",
      kind: "scalar",
      T: 8
    }]),
    N5 = $e.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(f5)
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    f5 = $e.makeEnum("aiserver.v1.GetNoZdrModelConsentStatusRequest.Scope", [{
      no: 0,
      name: "SCOPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCOPE_TEAM",
      localName: "TEAM"
    }, {
      no: 2,
      name: "SCOPE_TEAM_MEMBER",
      localName: "TEAM_MEMBER"
    }, {
      no: 3,
      name: "SCOPE_USER",
      localName: "USER"
    }]),
    O5 = $e.makeMessageType("aiserver.v1.NoZdrModelConsentStatusEntry", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "consent_version",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "accepted_at",
      kind: "scalar",
      T: 9
    }]),
    h5 = $e.makeMessageType("aiserver.v1.GetNoZdrModelConsentStatusResponse", () => [{
      no: 1,
      name: "consents",
      kind: "message",
      T: O5,
      repeated: !0
    }]),
    A5 = $e.makeMessageType("aiserver.v1.ToggleMarketingEmailOptRequest", () => [{
      no: 1,
      name: "opt_out",
      kind: "scalar",
      T: 8
    }]),
    M5 = $e.makeMessageType("aiserver.v1.ToggleMarketingEmailOptResponse", () => [{
      no: 1,
      name: "opted_out",
      kind: "scalar",
      T: 8
    }]),
    C5 = $e.makeMessageType("aiserver.v1.GetMarketingEmailOptRequest", []),
    b5 = $e.makeMessageType("aiserver.v1.GetMarketingEmailOptResponse", () => [{
      no: 1,
      name: "opted_out",
      kind: "scalar",
      T: 8
    }]),
    U5 = $e.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInRequest", []),
    P5 = $e.makeMessageType("aiserver.v1.GetGlobalLeaderboardOptInResponse", () => [{
      no: 1,
      name: "opted_in",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    D5 = $e.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInRequest", () => [{
      no: 1,
      name: "opted_in",
      kind: "scalar",
      T: 8
    }]),
    L5 = $e.makeMessageType("aiserver.v1.SetGlobalLeaderboardOptInResponse", []),
    G5 = $e.makeMessageType("aiserver.v1.UpdateTeamNameRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "new_name",
      kind: "scalar",
      T: 9
    }]),
    w5 = $e.makeMessageType("aiserver.v1.UpdateTeamNameResponse", []),
    F5 = $e.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "dashboard_analytics_requires_admin",
      kind: "scalar",
      T: 8
    }]),
    B5 = $e.makeMessageType("aiserver.v1.UpdateTeamDashboardAnalyticsSettingResponse", []),
    q5 = $e.makeMessageType("aiserver.v1.UpdateTeamOriginSettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "origin_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "origin_allow_public_repos",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    x5 = $e.makeMessageType("aiserver.v1.UpdateTeamOriginSettingResponse", []),
    V5 = $e.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "scim_require_user_directory",
      kind: "scalar",
      T: 8
    }]),
    K5 = $e.makeMessageType("aiserver.v1.UpdateTeamScimRequireUserDirectorySettingResponse", []),
    Y5 = $e.makeMessageType("aiserver.v1.GetLinearAuthUrlRequest", () => [{
      no: 1,
      name: "actor",
      kind: "enum",
      T: $e.getEnumType(pU)
    }, {
      no: 2,
      name: "use_portal_callback",
      kind: "scalar",
      T: 8
    }]),
    j5 = $e.makeMessageType("aiserver.v1.GetLinearAuthUrlResponse", () => [{
      no: 1,
      name: "auth_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "csrf_token",
      kind: "scalar",
      T: 9
    }]),
    W5 = $e.makeMessageType("aiserver.v1.ConnectLinearCallbackRequest", () => [{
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
    H5 = $e.makeMessageType("aiserver.v1.ConnectLinearCallbackResponse", () => [{
      no: 1,
      name: "success_type",
      kind: "scalar",
      T: 9
    }]),
    J5 = $e.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextRequest", () => [{
      no: 1,
      name: "link_id",
      kind: "scalar",
      T: 9
    }]),
    z5 = $e.makeMessageType("aiserver.v1.GetMicrosoftTeamsLinkContextResponse", () => [{
      no: 1,
      name: "team_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "user_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    X5 = $e.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthRequest", () => [{
      no: 1,
      name: "link_id",
      kind: "scalar",
      T: 9
    }]),
    $5 = $e.makeMessageType("aiserver.v1.SetMicrosoftTeamsAuthResponse", () => [{
      no: 1,
      name: "success_type",
      kind: "scalar",
      T: 9
    }]),
    Q5 = $e.makeMessageType("aiserver.v1.GetLinearStatusRequest", []),
    Z5 = $e.makeMessageType("aiserver.v1.GetLinearStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "autodrafting_enabled",
      kind: "scalar",
      T: 8
    }]),
    e8 = $e.makeMessageType("aiserver.v1.DisconnectLinearRequest", []),
    a8 = $e.makeMessageType("aiserver.v1.DisconnectLinearResponse", []),
    n8 = $e.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    s8 = $e.makeMessageType("aiserver.v1.GetXaiTeamLinkStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "linked",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "linked_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 5,
      name: "has_pending_proposal",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "proposed_xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "proposal_expires_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 8,
      name: "can_confirm_proposal",
      kind: "scalar",
      T: 8
    }]),
    o8 = $e.makeMessageType("aiserver.v1.StartXaiTeamLinkRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    r8 = $e.makeMessageType("aiserver.v1.StartXaiTeamLinkResponse", () => [{
      no: 1,
      name: "connect_url",
      kind: "scalar",
      T: 9
    }]),
    t8 = $e.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }]),
    i8 = $e.makeMessageType("aiserver.v1.ConfirmXaiTeamLinkResponse", () => [{
      no: 1,
      name: "linked",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }]),
    m8 = $e.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    l8 = $e.makeMessageType("aiserver.v1.CancelXaiTeamLinkProposalResponse", []),
    d8 = $e.makeMessageType("aiserver.v1.UnlinkXaiTeamRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    c8 = $e.makeMessageType("aiserver.v1.UnlinkXaiTeamResponse", []),
    T8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    p8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "merged",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "merged_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 5,
      name: "has_pending_proposal",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "proposed_xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "proposal_expires_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 8,
      name: "can_confirm_proposal",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "checkout_state",
      kind: "enum",
      T: $e.getEnumType(_U)
    }, {
      no: 10,
      name: "cart",
      kind: "message",
      T: _8,
      repeated: !0
    }, {
      no: 11,
      name: "has_pending_purchase",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "can_create_xai_team",
      kind: "scalar",
      T: 8
    }, {
      no: 13,
      name: "proposed_xai_team_name",
      kind: "scalar",
      T: 9
    }, {
      no: 14,
      name: "acting_admin_grok_linked",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 15,
      name: "legacy_billing_settlement",
      kind: "message",
      T: QD,
      opt: !0
    }, {
      no: 16,
      name: "acting_admin_grok_email",
      kind: "scalar",
      T: 9
    }, {
      no: 17,
      name: "cursor_stripe_credit_balance_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 18,
      name: "admin_ready",
      kind: "scalar",
      T: 8
    }, {
      no: 19,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }, {
      no: 20,
      name: "wallet_ready",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 21,
      name: "intent_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 22,
      name: "processing_block_code",
      kind: "scalar",
      T: 9
    }]),
    _8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamCheckoutCartLine", () => [{
      no: 1,
      name: "sku_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "quantity",
      kind: "scalar",
      T: 5
    }]),
    k8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "offset",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "search_query",
      kind: "scalar",
      T: 9
    }]),
    u8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewCursorMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "selected_sku_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "current_role",
      kind: "enum",
      T: $e.getEnumType(kU)
    }, {
      no: 6,
      name: "intended_role",
      kind: "enum",
      T: $e.getEnumType(kU)
    }, {
      no: 7,
      name: "cursor_team_role",
      kind: "enum",
      T: $e.getEnumType(ZC)
    }, {
      no: 8,
      name: "cursor_billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb)
    }, {
      no: 9,
      name: "effective_sku_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    g8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewGrokMember", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "given_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "family_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "selected_sku_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "previous_sku_id",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "current_role",
      kind: "enum",
      T: $e.getEnumType(kU)
    }, {
      no: 8,
      name: "intended_role",
      kind: "enum",
      T: $e.getEnumType(kU)
    }, {
      no: 9,
      name: "effective_sku_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    E8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewMatch", () => [{
      no: 1,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cursor_member",
      kind: "message",
      T: u8
    }, {
      no: 3,
      name: "grok_member",
      kind: "message",
      T: g8
    }]),
    v8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMembershipPreviewResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "xai_roster_available",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "matched",
      kind: "message",
      T: E8,
      repeated: !0
    }, {
      no: 4,
      name: "cursor_only",
      kind: "message",
      T: u8,
      repeated: !0
    }, {
      no: 5,
      name: "grok_only",
      kind: "message",
      T: g8,
      repeated: !0
    }, {
      no: 6,
      name: "xai_seat_assignments_available",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "total_member_count",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "filtered_member_count",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "next_offset",
      kind: "scalar",
      T: 5
    }, {
      no: 10,
      name: "has_more",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "sku_counts",
      kind: "message",
      T: y8,
      repeated: !0
    }, {
      no: 12,
      name: "monthly_total_micros",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    y8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMembershipPreviewSkuCount", () => [{
      no: 1,
      name: "sku_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "member_count",
      kind: "scalar",
      T: 5
    }]),
    S8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMemberRoleSelection", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "xai_user_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(kU)
    }]),
    R8 = $e.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "role_selections",
      kind: "message",
      T: S8,
      repeated: !0
    }]),
    I8 = $e.makeMessageType("aiserver.v1.UpdateXaiCursorTeamMemberRolesResponse", []),
    N8 = $e.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "redirect_uri",
      kind: "scalar",
      T: 9
    }]),
    f8 = $e.makeMessageType("aiserver.v1.StartXaiCursorTeamMergeResponse", () => [{
      no: 1,
      name: "connect_url",
      kind: "scalar",
      T: 9
    }]),
    O8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    h8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMergeGrokTeam", () => [{
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "plan_tier",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "member_count",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "is_billing_admin",
      kind: "scalar",
      T: 8
    }]),
    A8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMergeGrokTeamsResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(uU)
    }, {
      no: 2,
      name: "signed_in_email",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "eligible_teams",
      kind: "message",
      T: h8,
      repeated: !0
    }]),
    M8 = $e.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }]),
    C8 = $e.makeMessageType("aiserver.v1.SelectXaiCursorTeamMergeGrokTeamResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "selected_team",
      kind: "message",
      T: h8
    }, {
      no: 3,
      name: "intent_public_id",
      kind: "scalar",
      T: 9
    }]),
    b8 = $e.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "sku_selections",
      kind: "message",
      T: U8,
      repeated: !0
    }, {
      no: 4,
      name: "checkout_outcome",
      kind: "message",
      T: AL,
      opt: !0
    }]),
    U8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMemberSkuSelection", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "sku_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "xai_user_id",
      kind: "scalar",
      T: 9
    }]),
    P8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMemberRemoval", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "xai_user_id",
      kind: "scalar",
      T: 9
    }]),
    D8 = $e.makeMessageType("aiserver.v1.XaiCursorTeamMemberPair", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "xai_user_id",
      kind: "scalar",
      T: 9
    }]),
    L8 = $e.makeMessageType("aiserver.v1.ConfirmXaiCursorTeamMergeResponse", () => [{
      no: 1,
      name: "merged",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }]),
    G8 = $e.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "sku_selections",
      kind: "message",
      T: U8,
      repeated: !0
    }, {
      no: 4,
      name: "marketing_opted_out",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "default_sku_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "removals",
      kind: "message",
      T: P8,
      repeated: !0
    }, {
      no: 7,
      name: "pairs",
      kind: "message",
      T: D8,
      repeated: !0
    }, {
      no: 8,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8
    }]),
    w8 = $e.makeMessageType("aiserver.v1.PrepareXaiCursorTeamMergeCheckoutResponse", () => [{
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cart",
      kind: "message",
      T: _8,
      repeated: !0
    }, {
      no: 3,
      name: "checkout_state",
      kind: "enum",
      T: $e.getEnumType(_U)
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }]),
    F8 = $e.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    B8 = $e.makeMessageType("aiserver.v1.UnprepareXaiCursorTeamMergeCheckoutResponse", () => [{
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "checkout_state",
      kind: "enum",
      T: $e.getEnumType(_U)
    }]),
    q8 = $e.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "checkout_outcome",
      kind: "message",
      T: AL,
      opt: !0
    }, {
      no: 3,
      name: "legacy_privacy_acknowledged",
      kind: "scalar",
      T: 8
    }]),
    x8 = $e.makeMessageType("aiserver.v1.FinalizeXaiCursorTeamMergeCheckoutResponse", () => [{
      no: 1,
      name: "checkout_state",
      kind: "enum",
      T: $e.getEnumType(_U)
    }, {
      no: 2,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "legacy_billing_settlement",
      kind: "message",
      T: QD,
      opt: !0
    }, {
      no: 4,
      name: "legacy_privacy_acknowledgement_required",
      kind: "scalar",
      T: 8
    }]),
    V8 = $e.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    K8 = $e.makeMessageType("aiserver.v1.EnsureXaiCursorTeamForMergeResponse", () => [{
      no: 3,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(gU)
    }, {
      no: 1,
      name: "xai_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "intent_public_id",
      kind: "scalar",
      T: 9
    }]),
    Y8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    j8 = $e.makeMessageType("aiserver.v1.GetXaiCursorTeamMergePrepaidPreviewResponse", () => [{
      no: 1,
      name: "available",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "prepaid_balance_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 3,
      name: "grok_auto_top_up",
      kind: "message",
      T: FK,
      opt: !0
    }, {
      no: 4,
      name: "grok_monthly_cap_cents",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    W8 = $e.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    H8 = $e.makeMessageType("aiserver.v1.CancelXaiCursorTeamMergeProposalResponse", []),
    J8 = $e.makeMessageType("aiserver.v1.TransferXaiCreditsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "amount_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "transfer_id",
      kind: "scalar",
      T: 9
    }]),
    z8 = $e.makeMessageType("aiserver.v1.TransferXaiCreditsResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(EU)
    }, {
      no: 2,
      name: "transfer_id",
      kind: "scalar",
      T: 9
    }]),
    X8 = $e.makeMessageType("aiserver.v1.GetXaiCreditTransferStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "transfer_id",
      kind: "scalar",
      T: 9
    }]),
    $8 = $e.makeMessageType("aiserver.v1.ListXaiCreditTransfersRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5
    }]),
    Q8 = $e.makeMessageType("aiserver.v1.XaiCreditTransfer", () => [{
      no: 1,
      name: "transfer_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "amount_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(EU)
    }, {
      no: 6,
      name: "requested_by_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "requested_by_user_display_name",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "requested_by_user_email",
      kind: "scalar",
      T: 9
    }]),
    Z8 = $e.makeMessageType("aiserver.v1.ListXaiCreditTransfersResponse", () => [{
      no: 1,
      name: "transfers",
      kind: "message",
      T: Q8,
      repeated: !0
    }]),
    e4 = $e.makeMessageType("aiserver.v1.GetLinearTeamsRequest", []),
    a4 = $e.makeMessageType("aiserver.v1.GetLinearTeamsResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: n4,
      repeated: !0
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    n4 = $e.makeMessageType("aiserver.v1.LinearTeam", () => [{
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
    }, {
      no: 4,
      name: "display_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "projects",
      kind: "message",
      T: o4,
      repeated: !0
    }, {
      no: 7,
      name: "labels",
      kind: "message",
      T: p4,
      repeated: !0
    }, {
      no: 8,
      name: "states",
      kind: "message",
      T: s4,
      repeated: !0
    }]),
    s4 = $e.makeMessageType("aiserver.v1.LinearWorkflowState", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "color",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "type",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "position",
      kind: "scalar",
      T: 1
    }]),
    o4 = $e.makeMessageType("aiserver.v1.LinearProject", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    r4 = $e.makeMessageType("aiserver.v1.LinearProjectSettings", () => [{
      no: 1,
      name: "project_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "run_option",
      kind: "enum",
      T: $e.getEnumType(vU)
    }, {
      no: 3,
      name: "conditions",
      kind: "scalar",
      T: 9
    }]),
    t4 = $e.makeMessageType("aiserver.v1.LinearTeamSettings", () => [{
      no: 1,
      name: "linear_team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "default_run_option",
      kind: "enum",
      T: $e.getEnumType(vU)
    }, {
      no: 3,
      name: "project_settings",
      kind: "message",
      T: r4,
      repeated: !0
    }, {
      no: 4,
      name: "default_conditions",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "label_filter_mode",
      kind: "enum",
      T: $e.getEnumType(yU)
    }, {
      no: 6,
      name: "required_label_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 7,
      name: "autorun_as_user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    i4 = $e.makeMessageType("aiserver.v1.GetLinearSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    m4 = $e.makeMessageType("aiserver.v1.GetLinearSettingsResponse", () => [{
      no: 1,
      name: "team_settings",
      kind: "message",
      T: t4,
      repeated: !0
    }, {
      no: 2,
      name: "is_team_settings",
      kind: "scalar",
      T: 8
    }])