IQ = $e.makeMessageType("aiserver.v1.GetCurrentPeriodUsageResponse.SpendLimitUsage", () => [{
      no: 1,
      name: "total_spend",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "pooled_limit",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 3,
      name: "pooled_used",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "pooled_remaining",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 5,
      name: "individual_limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "individual_used",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "individual_remaining",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "limit_type",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "overall_limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 10,
      name: "overall_used",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 11,
      name: "overall_remaining",
      kind: "scalar",
      T: 5,
      opt: !0
    }], {
      localName: "GetCurrentPeriodUsageResponse_SpendLimitUsage"
    }),
    NQ = $e.makeMessageType("aiserver.v1.GetCurrentPeriodUsageResponse.FreeBestOfNPromotion", () => [{
      no: 1,
      name: "trials_used",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "trials_remaining",
      kind: "scalar",
      T: 5
    }], {
      localName: "GetCurrentPeriodUsageResponse_FreeBestOfNPromotion"
    }),
    fQ = $e.makeMessageType("aiserver.v1.UseSandBankedResetRequest", () => [{
      no: 1,
      name: "expected_current_period_start_ms",
      kind: "scalar",
      T: 3
    }]),
    OQ = $e.makeMessageType("aiserver.v1.UseSandBankedResetResponse", () => [{
      no: 1,
      name: "new_current_period_start",
      kind: "message",
      T: Mn
    }]),
    hQ = $e.makeMessageType("aiserver.v1.ListSandBankedResetsRequest", []),
    AQ = $e.makeMessageType("aiserver.v1.SandBankedReset", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "created_at",
      kind: "message",
      T: Mn
    }, {
      no: 3,
      name: "expires_at",
      kind: "message",
      T: Mn,
      opt: !0
    }]),
    MQ = $e.makeMessageType("aiserver.v1.ListSandBankedResetsResponse", () => [{
      no: 1,
      name: "resets",
      kind: "message",
      T: AQ,
      repeated: !0
    }]),
    CQ = $e.makeMessageType("aiserver.v1.GetSandAccessStatusRequest", []),
    bQ = $e.makeMessageType("aiserver.v1.AttestedTrialOffer", () => [{
      no: 1,
      name: "amount_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "grant_ttl_days",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "challenge",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "platform",
      kind: "scalar",
      T: 9
    }]),
    UQ = $e.makeMessageType("aiserver.v1.GetSandAccessStatusResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(PQ)
    }, {
      no: 2,
      name: "purchase_channel",
      kind: "enum",
      T: $e.getEnumType(DQ)
    }, {
      no: 3,
      name: "block_reason",
      kind: "enum",
      T: $e.getEnumType(LQ)
    }, {
      no: 4,
      name: "purchasable_tiers",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "is_paid_trial_plan",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 7,
      name: "unpaid_admin_needs_paid_seat",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "privacy_disclaimer_required",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "can_skip_onboarding",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "pro_and_super_grok_plans_grant_access",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "is_unified",
      kind: "scalar",
      T: 8
    }, {
      no: 13,
      name: "billing_brand",
      kind: "enum",
      T: $e.getEnumType(Hb)
    }, {
      no: 14,
      name: "attested_trial_offer",
      kind: "message",
      T: bQ
    }, {
      no: 15,
      name: "unified_access_paywall",
      kind: "message",
      T: GQ
    }, {
      no: 16,
      name: "unified_trial_plans_offer",
      kind: "message",
      T: wQ
    }]),
    PQ = $e.makeEnum("aiserver.v1.GetSandAccessStatusResponse.SandAccessState", [{
      no: 0,
      name: "SAND_ACCESS_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_ACCESS_STATE_GRANTED",
      localName: "GRANTED"
    }, {
      no: 2,
      name: "SAND_ACCESS_STATE_UNAVAILABLE",
      localName: "UNAVAILABLE"
    }, {
      no: 3,
      name: "SAND_ACCESS_STATE_PAYMENT_REQUIRED",
      localName: "PAYMENT_REQUIRED"
    }]),
    DQ = $e.makeEnum("aiserver.v1.GetSandAccessStatusResponse.SandPurchaseChannel", [{
      no: 0,
      name: "SAND_PURCHASE_CHANNEL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_PURCHASE_CHANNEL_IN_APP",
      localName: "IN_APP"
    }, {
      no: 2,
      name: "SAND_PURCHASE_CHANNEL_MANAGE_IN_CURSOR",
      localName: "MANAGE_IN_CURSOR"
    }, {
      no: 3,
      name: "SAND_PURCHASE_CHANNEL_MANAGE_ON_WEB",
      localName: "MANAGE_ON_WEB"
    }]),
    LQ = $e.makeEnum("aiserver.v1.GetSandAccessStatusResponse.SandAccessBlockReason", [{
      no: 0,
      name: "SAND_ACCESS_BLOCK_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_ACCESS_BLOCK_REASON_NONE",
      localName: "NONE"
    }, {
      no: 2,
      name: "SAND_ACCESS_BLOCK_REASON_TEAM_PRIVACY_MODE",
      localName: "TEAM_PRIVACY_MODE"
    }, {
      no: 3,
      name: "SAND_ACCESS_BLOCK_REASON_TEAM_SETUP_REQUIRED",
      localName: "TEAM_SETUP_REQUIRED"
    }, {
      no: 4,
      name: "SAND_ACCESS_BLOCK_REASON_TEAM_ACCESS_REQUIRED",
      localName: "TEAM_ACCESS_REQUIRED"
    }, {
      no: 5,
      name: "SAND_ACCESS_BLOCK_REASON_NOT_OFFERED",
      localName: "NOT_OFFERED"
    }, {
      no: 6,
      name: "SAND_ACCESS_BLOCK_REASON_FREE_TRIAL_AVAILABLE",
      localName: "FREE_TRIAL_AVAILABLE"
    }, {
      no: 7,
      name: "SAND_ACCESS_BLOCK_REASON_PAYWALL_INDIVIDUAL",
      localName: "PAYWALL_INDIVIDUAL"
    }, {
      no: 8,
      name: "SAND_ACCESS_BLOCK_REASON_PAYWALL_TEAM_MEMBER",
      localName: "PAYWALL_TEAM_MEMBER"
    }, {
      no: 9,
      name: "SAND_ACCESS_BLOCK_REASON_PAYWALL_TEAM_ADMIN",
      localName: "PAYWALL_TEAM_ADMIN"
    }]),
    GQ = $e.makeMessageType("aiserver.v1.SandUnifiedAccessPaywall", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "body",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "action_label",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "href",
      kind: "scalar",
      T: 9
    }]),
    wQ = $e.makeMessageType("aiserver.v1.SandUnifiedTrialPlansOffer", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "price",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "features",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "action_label",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "href",
      kind: "scalar",
      T: 9
    }]),
    FQ = $e.makeMessageType("aiserver.v1.SandMachineLocalTool", () => [{
      no: 1,
      name: "tool_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9
    }]),
    BQ = $e.makeMessageType("aiserver.v1.RegisterSandMachineRequest", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "local_tool_permission",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "messages_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "kind",
      kind: "scalar",
      T: 9
    }]),
    qQ = $e.makeMessageType("aiserver.v1.RegisterSandMachineResponse", () => [{
      no: 1,
      name: "credential",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "credential_held",
      kind: "scalar",
      T: 8
    }]),
    xQ = $e.makeMessageType("aiserver.v1.ListSandMachinesRequest", []),
    VQ = $e.makeMessageType("aiserver.v1.SandMachine", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "local_tool_permission",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "messages_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "kind",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "connected",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "last_heartbeat_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 8,
      name: "last_registered_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 9,
      name: "mobile_local_tools",
      kind: "message",
      T: FQ,
      repeated: !0
    }]),
    KQ = $e.makeMessageType("aiserver.v1.ListSandMachinesResponse", () => [{
      no: 1,
      name: "machines",
      kind: "message",
      T: VQ,
      repeated: !0
    }, {
      no: 2,
      name: "current_machine_removed",
      kind: "scalar",
      T: 8
    }]),
    YQ = $e.makeMessageType("aiserver.v1.UpdateSandMachineLabelRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9
    }]),
    jQ = $e.makeMessageType("aiserver.v1.UpdateSandMachineLabelResponse", () => [{
      no: 1,
      name: "machine",
      kind: "message",
      T: VQ
    }]),
    WQ = $e.makeMessageType("aiserver.v1.UpdateSandMachineLocalToolPermissionRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "local_tool_permission",
      kind: "scalar",
      T: 9
    }]),
    HQ = $e.makeMessageType("aiserver.v1.UpdateSandMachineLocalToolPermissionResponse", () => [{
      no: 1,
      name: "machine",
      kind: "message",
      T: VQ
    }]),
    JQ = $e.makeMessageType("aiserver.v1.GetSandMachineMessagesEnabledRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9
    }]),
    zQ = $e.makeMessageType("aiserver.v1.GetSandMachineMessagesEnabledResponse", () => [{
      no: 1,
      name: "messages_enabled",
      kind: "scalar",
      T: 8
    }]),
    XQ = $e.makeMessageType("aiserver.v1.UpdateSandMachineMessagesEnabledRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "messages_enabled",
      kind: "scalar",
      T: 8
    }]),
    $Q = $e.makeMessageType("aiserver.v1.UpdateSandMachineMessagesEnabledResponse", () => [{
      no: 1,
      name: "machine",
      kind: "message",
      T: VQ
    }]),
    QQ = $e.makeMessageType("aiserver.v1.RequestSandTeamAccessRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    ZQ = $e.makeMessageType("aiserver.v1.RequestSandTeamAccessResponse", []),
    eZ = $e.makeMessageType("aiserver.v1.ListPendingUserAccessRequestsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    aZ = $e.makeMessageType("aiserver.v1.PendingUserAccessRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(Jb)
    }, {
      no: 3,
      name: "requester_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "requester_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "requester_email",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "requested_at",
      kind: "message",
      T: Mn
    }, {
      no: 7,
      name: "summary",
      kind: "scalar",
      T: 9
    }]),
    nZ = $e.makeMessageType("aiserver.v1.ListPendingUserAccessRequestsResponse", () => [{
      no: 1,
      name: "requests",
      kind: "message",
      T: aZ,
      repeated: !0
    }]),
    sZ = $e.makeMessageType("aiserver.v1.GetSandMarketingIdentityRequest", []),
    oZ = $e.makeMessageType("aiserver.v1.GetSandMarketingIdentityResponse", () => [{
      no: 1,
      name: "xai_user_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "workspace",
      kind: "enum",
      T: $e.getEnumType(rZ)
    }, {
      no: 3,
      name: "external_id",
      kind: "scalar",
      T: 9
    }]),
    rZ = $e.makeEnum("aiserver.v1.GetSandMarketingIdentityResponse.SandMarketingWorkspace", [{
      no: 0,
      name: "SAND_MARKETING_WORKSPACE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_MARKETING_WORKSPACE_NONE",
      localName: "NONE"
    }, {
      no: 2,
      name: "SAND_MARKETING_WORKSPACE_LEGACY",
      localName: "LEGACY"
    }, {
      no: 3,
      name: "SAND_MARKETING_WORKSPACE_UNIFIED",
      localName: "UNIFIED"
    }]),
    tZ = $e.makeMessageType("aiserver.v1.GetSandUsageStatusRequest", []),
    iZ = $e.makeMessageType("aiserver.v1.SandUpgradeRecommendation", () => [{
      no: 1,
      name: "cta",
      kind: "message",
      T: ao
    }, {
      no: 2,
      name: "disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "supporting_text",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "kind",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    mZ = $e.makeMessageType("aiserver.v1.GetSandUsageStatusResponse", () => [{
      no: 1,
      name: "current_period_start",
      kind: "message",
      T: Mn
    }, {
      no: 2,
      name: "next_reset_timestamp_utc",
      kind: "message",
      T: Mn
    }, {
      no: 3,
      name: "usage_percent",
      kind: "scalar",
      T: 1,
      opt: !0
    }, {
      no: 4,
      name: "included_limit_zero",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "available_banked_reset_count",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "uses_pooled_enterprise_allowance",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "has_available_usage",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "has_non_zero_included_limit",
      kind: "scalar",
      T: 8
    }, {
      no: 9,
      name: "upgrade_recommendation",
      kind: "message",
      T: iZ,
      opt: !0
    }, {
      no: 10,
      name: "sand_trial_expires_at",
      kind: "message",
      T: Mn,
      opt: !0
    }, {
      no: 11,
      name: "sand_trial_cancelable",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "upgrade_recommendations",
      kind: "message",
      T: iZ,
      repeated: !0
    }, {
      no: 13,
      name: "on_demand_settings",
      kind: "message",
      T: dZ,
      opt: !0
    }, {
      no: 14,
      name: "included_usage_super_grok_plan",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 15,
      name: "grok_plan_label",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 16,
      name: "is_team_seat",
      kind: "scalar",
      T: 8
    }, {
      no: 17,
      name: "cursor_plan_name",
      kind: "scalar",
      T: 9
    }, {
      no: 18,
      name: "is_unified",
      kind: "scalar",
      T: 8
    }, {
      no: 19,
      name: "billing_brand",
      kind: "enum",
      T: $e.getEnumType(Hb)
    }, {
      no: 20,
      name: "unified_plan_migration",
      kind: "message",
      T: lZ,
      opt: !0
    }, {
      no: 21,
      name: "unified_billing_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 22,
      name: "unified_upsell_buttons",
      kind: "message",
      T: ao,
      repeated: !0
    }]),
    lZ = $e.makeMessageType("aiserver.v1.SandUnifiedPlanMigrationOffer", () => [{
      no: 1,
      name: "href",
      kind: "scalar",
      T: 9
    }]),
    dZ = $e.makeMessageType("aiserver.v1.SandOnDemandSettings", () => [{
      no: 1,
      name: "visible",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "dashboard_url",
      kind: "scalar",
      T: 9
    }]),
    cZ = $e.makeMessageType("aiserver.v1.StartSandTrialRequest", []),
    TZ = $e.makeMessageType("aiserver.v1.ClaimSandTrialWithDeviceAttestationRequest", () => [{
      no: 1,
      name: "challenge",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "ios_device_check",
      kind: "message",
      T: pZ,
      oneof: "attestation"
    }]),
    pZ = $e.makeMessageType("aiserver.v1.ClaimSandTrialIosDeviceCheck", () => [{
      no: 1,
      name: "device_token",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "bundle_id",
      kind: "scalar",
      T: 9
    }]),
    _Z = $e.makeMessageType("aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(kZ)
    }, {
      no: 2,
      name: "amount_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "grant_expires_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "retry_after_seconds",
      kind: "scalar",
      T: 5
    }]),
    kZ = $e.makeEnum("aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse.ClaimSandTrialOutcome", [{
      no: 0,
      name: "CLAIM_SAND_TRIAL_OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CLAIM_SAND_TRIAL_OUTCOME_GRANTED",
      localName: "GRANTED"
    }, {
      no: 2,
      name: "CLAIM_SAND_TRIAL_OUTCOME_ALREADY_GRANTED",
      localName: "ALREADY_GRANTED"
    }, {
      no: 3,
      name: "CLAIM_SAND_TRIAL_OUTCOME_REJECTED_DUPLICATE_DEVICE",
      localName: "REJECTED_DUPLICATE_DEVICE"
    }, {
      no: 4,
      name: "CLAIM_SAND_TRIAL_OUTCOME_REJECTED_ATTESTATION",
      localName: "REJECTED_ATTESTATION"
    }, {
      no: 5,
      name: "CLAIM_SAND_TRIAL_OUTCOME_INELIGIBLE",
      localName: "INELIGIBLE"
    }, {
      no: 6,
      name: "CLAIM_SAND_TRIAL_OUTCOME_RETRY_LATER",
      localName: "RETRY_LATER"
    }]),
    uZ = $e.makeMessageType("aiserver.v1.ResetSandTrialDeviceAttestationRequest", () => [{
      no: 1,
      name: "ios_device_check",
      kind: "message",
      T: pZ,
      oneof: "attestation"
    }]),
    gZ = $e.makeMessageType("aiserver.v1.ResetSandTrialDeviceAttestationResponse", () => [{
      no: 1,
      name: "result",
      kind: "enum",
      T: $e.getEnumType(EZ)
    }]),
    EZ = $e.makeEnum("aiserver.v1.ResetSandTrialDeviceAttestationResponse.ResetSandTrialDeviceResult", [{
      no: 0,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_OK",
      localName: "OK"
    }, {
      no: 2,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_REFUSED_BUNDLE",
      localName: "REFUSED_BUNDLE"
    }, {
      no: 3,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_REFUSED_GATE",
      localName: "REFUSED_GATE"
    }, {
      no: 4,
      name: "RESET_SAND_TRIAL_DEVICE_RESULT_ERROR",
      localName: "ERROR"
    }]),
    vZ = $e.makeMessageType("aiserver.v1.StartSandTrialResponse", () => [{
      no: 1,
      name: "activated",
      kind: "message",
      T: yZ,
      oneof: "outcome"
    }, {
      no: 2,
      name: "card_verification_required",
      kind: "message",
      T: SZ,
      oneof: "outcome"
    }]),
    yZ = $e.makeMessageType("aiserver.v1.StartSandTrialResponse.Activated", () => [{
      no: 1,
      name: "amount_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "expires_at",
      kind: "message",
      T: Mn
    }], {
      localName: "StartSandTrialResponse_Activated"
    }),
    SZ = $e.makeMessageType("aiserver.v1.StartSandTrialResponse.CardVerificationRequired", () => [{
      no: 1,
      name: "checkout_url",
      kind: "scalar",
      T: 9
    }], {
      localName: "StartSandTrialResponse_CardVerificationRequired"
    }),
    RZ = $e.makeMessageType("aiserver.v1.IsEligibleForSandTrialRequest", []),
    IZ = $e.makeMessageType("aiserver.v1.IsEligibleForSandTrialResponse", () => [{
      no: 1,
      name: "is_eligible",
      kind: "scalar",
      T: 8
    }]),
    NZ = $e.makeMessageType("aiserver.v1.CancelSandTrialRequest", []),
    fZ = $e.makeMessageType("aiserver.v1.CancelSandTrialResponse", []),
    OZ = $e.makeMessageType("aiserver.v1.GetSandTrialClaimStatusRequest", []),
    hZ = $e.makeMessageType("aiserver.v1.GetSandTrialClaimStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(AZ)
    }]),
    AZ = $e.makeEnum("aiserver.v1.GetSandTrialClaimStatusResponse.SandTrialClaimStatus", [{
      no: 0,
      name: "SAND_TRIAL_CLAIM_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SAND_TRIAL_CLAIM_STATUS_NONE",
      localName: "NONE"
    }, {
      no: 2,
      name: "SAND_TRIAL_CLAIM_STATUS_PENDING_CARD",
      localName: "PENDING_CARD"
    }, {
      no: 3,
      name: "SAND_TRIAL_CLAIM_STATUS_GRANTED",
      localName: "GRANTED"
    }, {
      no: 4,
      name: "SAND_TRIAL_CLAIM_STATUS_REJECTED_DUPLICATE_CARD",
      localName: "REJECTED_DUPLICATE_CARD"
    }, {
      no: 5,
      name: "SAND_TRIAL_CLAIM_STATUS_BLOCKED",
      localName: "BLOCKED"
    }]),
    MZ = $e.makeMessageType("aiserver.v1.GetPlanInfoRequest", []),
    CZ = $e.makeMessageType("aiserver.v1.GetPlanInfoResponse", () => [{
      no: 1,
      name: "plan_info",
      kind: "message",
      T: UZ,
      opt: !0
    }, {
      no: 2,
      name: "next_upgrade",
      kind: "message",
      T: DZ,
      opt: !0
    }, {
      no: 3,
      name: "is_merged",
      kind: "scalar",
      T: 8
    }]),
    bZ = $e.makeEnum("aiserver.v1.GetPlanInfoResponse.IncludedUsagePeriod", [{
      no: 0,
      name: "INCLUDED_USAGE_PERIOD_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INCLUDED_USAGE_PERIOD_MONTHLY",
      localName: "MONTHLY"
    }, {
      no: 2,
      name: "INCLUDED_USAGE_PERIOD_WEEKLY",
      localName: "WEEKLY"
    }]),
    UZ = $e.makeMessageType("aiserver.v1.GetPlanInfoResponse.PlanInfo", () => [{
      no: 1,
      name: "plan_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "included_amount_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "price",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "billing_cycle_end",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 5,
      name: "plan_owner",
      kind: "enum",
      T: $e.getEnumType(PZ)
    }, {
      no: 6,
      name: "included_usage_period",
      kind: "enum",
      T: $e.getEnumType(bZ)
    }, {
      no: 7,
      name: "included_usage_resets_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 8,
      name: "cancels_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 9,
      name: "trial_ends_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 10,
      name: "grok_bot_trial_ends_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }], {
      localName: "GetPlanInfoResponse_PlanInfo"
    }),
    PZ = $e.makeEnum("aiserver.v1.GetPlanInfoResponse.PlanInfo.PlanOwner", [{
      no: 0,
      name: "PLAN_OWNER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PLAN_OWNER_STRIPE",
      localName: "STRIPE"
    }, {
      no: 2,
      name: "PLAN_OWNER_APPLE",
      localName: "APPLE"
    }]),
    DZ = $e.makeMessageType("aiserver.v1.GetPlanInfoResponse.NextUpgrade", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "included_amount_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "price",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "dashboard_action",
      kind: "message",
      T: oo,
      opt: !0
    }, {
      no: 7,
      name: "included_usage_period",
      kind: "enum",
      T: $e.getEnumType(bZ)
    }], {
      localName: "GetPlanInfoResponse_NextUpgrade"
    }),
    LZ = $e.makeMessageType("aiserver.v1.VerifyAppleTransactionRequest", () => [{
      no: 1,
      name: "signed_transaction_jws",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "product_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "app_account_token",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "verification_provenance",
      kind: "enum",
      T: $e.getEnumType(zb),
      opt: !0
    }]),
    GZ = $e.makeMessageType("aiserver.v1.VerifyAppleTransactionResponse", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9
    }]),
    wZ = $e.makeMessageType("aiserver.v1.VerifyGooglePlayPurchaseRequest", () => [{
      no: 1,
      name: "purchase_token",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "product_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "client_obfuscated_account_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "verification_provenance",
      kind: "enum",
      T: $e.getEnumType(zb),
      opt: !0
    }]),
    FZ = $e.makeMessageType("aiserver.v1.VerifyGooglePlayPurchaseResponse", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "pending_tier",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "pending_tier_starts_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    BZ = $e.makeMessageType("aiserver.v1.GetGooglePlayBillingAccountIdRequest", () => [{
      no: 1,
      name: "product_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "purpose",
      kind: "enum",
      T: $e.getEnumType(qZ)
    }]),
    qZ = $e.makeEnum("aiserver.v1.GetGooglePlayBillingAccountIdRequest.Purpose", [{
      no: 0,
      name: "PURPOSE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PURPOSE_LEGACY",
      localName: "LEGACY"
    }, {
      no: 2,
      name: "PURPOSE_COMMERCE",
      localName: "COMMERCE"
    }]),
    xZ = $e.makeMessageType("aiserver.v1.GetGooglePlayBillingAccountIdResponse", () => [{
      no: 1,
      name: "obfuscated_account_id",
      kind: "scalar",
      T: 9
    }]),
    VZ = $e.makeMessageType("aiserver.v1.RestoreCommerceStorePurchasesRequest", () => [{
      no: 1,
      name: "google_purchase_tokens",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    KZ = $e.makeMessageType("aiserver.v1.RestoredCommerceStorePurchase", () => [{
      no: 1,
      name: "google_purchase_token",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(Xb)
    }, {
      no: 3,
      name: "error_code",
      kind: "scalar",
      T: 9
    }]),
    YZ = $e.makeMessageType("aiserver.v1.RestoreCommerceStorePurchasesResponse", () => [{
      no: 1,
      name: "purchases",
      kind: "message",
      T: KZ,
      repeated: !0
    }]),
    jZ = $e.makeMessageType("aiserver.v1.GooglePlayPurchaseTokenInventoryItem", () => [{
      no: 1,
      name: "purchase_token",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "product_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "client_state",
      kind: "enum",
      T: $e.getEnumType($b)
    }]),
    WZ = $e.makeMessageType("aiserver.v1.InventoryGooglePlayPurchaseTokensRequest", () => [{
      no: 1,
      name: "package_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "items",
      kind: "message",
      T: jZ,
      repeated: !0
    }, {
      no: 3,
      name: "trigger",
      kind: "enum",
      T: $e.getEnumType(Qb)
    }]),
    HZ = $e.makeMessageType("aiserver.v1.InventoryGooglePlayPurchaseTokensResponse", () => [{
      no: 1,
      name: "submitted_count",
      kind: "scalar",
      T: 13
    }, {
      no: 2,
      name: "retained_count",
      kind: "scalar",
      T: 13
    }, {
      no: 3,
      name: "rejected_count",
      kind: "scalar",
      T: 13
    }, {
      no: 4,
      name: "unavailable_count",
      kind: "scalar",
      T: 13
    }]),
    JZ = $e.makeMessageType("aiserver.v1.InspectGooglePlaySubscriptionInternalRequest", () => [{
      no: 1,
      name: "package_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "purchase_token",
      kind: "scalar",
      T: 9
    }]),
    zZ = $e.makeMessageType("aiserver.v1.InspectGooglePlaySubscriptionInternalResponse", () => [{
      no: 1,
      name: "subscription_json",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "token_owner",
      kind: "message",
      T: QZ,
      opt: !0
    }, {
      no: 3,
      name: "binding_owner",
      kind: "message",
      T: QZ,
      opt: !0
    }, {
      no: 4,
      name: "ledger_subscription",
      kind: "message",
      T: ZZ,
      opt: !0
    }, {
      no: 5,
      name: "owner_mismatch",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "order_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "order_lookup_status",
      kind: "scalar",
      T: 9
    }]),
    XZ = $e.makeMessageType("aiserver.v1.InspectGooglePlayTransactionsInternalRequest", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 2,
      name: "order_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $Z = $e.makeMessageType("aiserver.v1.InspectGooglePlayTransactionsInternalResponse", () => [{
      no: 1,
      name: "diagnostics_json",
      kind: "scalar",
      T: 9
    }]),
    QZ = $e.makeMessageType("aiserver.v1.GooglePlayInspectedCursorAccount", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9
    }]),
    ZZ = $e.makeMessageType("aiserver.v1.GooglePlayInspectedLedgerSubscription", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "tier",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "product_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "base_plan_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "pending_product_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "pending_tier",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "started_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 9,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 10,
      name: "auto_renew_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "acknowledgement_state",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "acknowledged_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 13,
      name: "last_verified_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 14,
      name: "purchase_token_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 15,
      name: "linked_purchase_token_hash",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    e1 = $e.makeMessageType("aiserver.v1.GetCursorReviewEntitlementRequest", []),
    a1 = $e.makeMessageType("aiserver.v1.CursorReviewEntitlementScope", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "subject"
    }, {
      no: 2,
      name: "cursor_user_id",
      kind: "scalar",
      T: 9,
      oneof: "subject"
    }]),
    n1 = $e.makeMessageType("aiserver.v1.GetCursorReviewEntitlementResponse", () => [{
      no: 1,
      name: "eligible_for_cursor_review",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "billing_context",
      kind: "enum",
      T: $e.getEnumType(s1)
    }, {
      no: 4,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(o1)
    }, {
      no: 5,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "scope",
      kind: "message",
      T: a1,
      opt: !0
    }, {
      no: 8,
      name: "eligible_for_origin_review",
      kind: "scalar",
      T: 8
    }]),
    s1 = $e.makeEnum("aiserver.v1.GetCursorReviewEntitlementResponse.BillingContext", [{
      no: 0,
      name: "BILLING_CONTEXT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BILLING_CONTEXT_INDIVIDUAL",
      localName: "INDIVIDUAL"
    }, {
      no: 2,
      name: "BILLING_CONTEXT_TEAM",
      localName: "TEAM"
    }, {
      no: 3,
      name: "BILLING_CONTEXT_ENTERPRISE",
      localName: "ENTERPRISE"
    }]),
    o1 = $e.makeEnum("aiserver.v1.GetCursorReviewEntitlementResponse.Reason", [{
      no: 0,
      name: "REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REASON_OK",
      localName: "OK"
    }, {
      no: 2,
      name: "REASON_REQUIRES_TEAM_OR_ENTERPRISE",
      localName: "REQUIRES_TEAM_OR_ENTERPRISE"
    }, {
      no: 3,
      name: "REASON_CURSOR_REVIEW_DISABLED",
      localName: "CURSOR_REVIEW_DISABLED"
    }, {
      no: 4,
      name: "REASON_REQUIRES_PAID_PLAN",
      localName: "REQUIRES_PAID_PLAN"
    }, {
      no: 5,
      name: "REASON_CURSOR_IDENTITY_UNAVAILABLE",
      localName: "CURSOR_IDENTITY_UNAVAILABLE"
    }]),
    r1 = $e.makeMessageType("aiserver.v1.SearchOriginReviewPeopleRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "include_team_bots",
      kind: "scalar",
      T: 8
    }]),
    t1 = $e.makeMessageType("aiserver.v1.OriginReviewGithubIdentity", () => [{
      no: 1,
      name: "login",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "database_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "node_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    i1 = $e.makeMessageType("aiserver.v1.OriginReviewPersonRef", () => [{
      no: 1,
      name: "cursor_user_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "avatar_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "github",
      kind: "message",
      T: t1,
      opt: !0
    }, {
      no: 5,
      name: "service_account_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    m1 = $e.makeMessageType("aiserver.v1.SearchOriginReviewPeopleResponse", () => [{
      no: 1,
      name: "people",
      kind: "message",
      T: i1,
      repeated: !0
    }, {
      no: 2,
      name: "exact_match_only",
      kind: "scalar",
      T: 8
    }]),
    l1 = $e.makeMessageType("aiserver.v1.OriginReviewPreferences", () => [{
      no: 1,
      name: "schema_version",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "prefs_json",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "updated_at",
      kind: "message",
      T: Mn
    }]),
    d1 = $e.makeMessageType("aiserver.v1.GetOriginReviewPreferencesRequest", [])