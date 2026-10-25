RVn = t.makeEnum("aiserver.v1.GetSandAccessStatusResponse.SandAccessBlockReason", [{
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
  SVn = t.makeMessageType("aiserver.v1.SandUnifiedAccessPaywall", () => [{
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
  yVn = t.makeMessageType("aiserver.v1.SandUnifiedTrialPlansOffer", () => [{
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
  CVn = t.makeMessageType("aiserver.v1.SandMachineLocalTool", () => [{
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
  IVn = t.makeMessageType("aiserver.v1.RegisterSandMachineRequest", () => [{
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
  AVn = t.makeMessageType("aiserver.v1.RegisterSandMachineResponse", () => [{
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
  NVn = t.makeMessageType("aiserver.v1.ListSandMachinesRequest", []),
  eC = t.makeMessageType("aiserver.v1.SandMachine", () => [{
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
    T: CVn,
    repeated: !0
  }]),
  MVn = t.makeMessageType("aiserver.v1.ListSandMachinesResponse", () => [{
    no: 1,
    name: "machines",
    kind: "message",
    T: eC,
    repeated: !0
  }, {
    no: 2,
    name: "current_machine_removed",
    kind: "scalar",
    T: 8
  }]),
  OVn = t.makeMessageType("aiserver.v1.UpdateSandMachineLabelRequest", () => [{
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
  PVn = t.makeMessageType("aiserver.v1.UpdateSandMachineLabelResponse", () => [{
    no: 1,
    name: "machine",
    kind: "message",
    T: eC
  }]),
  bVn = t.makeMessageType("aiserver.v1.UpdateSandMachineLocalToolPermissionRequest", () => [{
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
  DVn = t.makeMessageType("aiserver.v1.UpdateSandMachineLocalToolPermissionResponse", () => [{
    no: 1,
    name: "machine",
    kind: "message",
    T: eC
  }]),
  UVn = t.makeMessageType("aiserver.v1.GetSandMachineMessagesEnabledRequest", () => [{
    no: 1,
    name: "machine_id",
    kind: "scalar",
    T: 9
  }]),
  wVn = t.makeMessageType("aiserver.v1.GetSandMachineMessagesEnabledResponse", () => [{
    no: 1,
    name: "messages_enabled",
    kind: "scalar",
    T: 8
  }]),
  LVn = t.makeMessageType("aiserver.v1.UpdateSandMachineMessagesEnabledRequest", () => [{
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
  GVn = t.makeMessageType("aiserver.v1.UpdateSandMachineMessagesEnabledResponse", () => [{
    no: 1,
    name: "machine",
    kind: "message",
    T: eC
  }]),
  xVn = t.makeMessageType("aiserver.v1.RequestSandTeamAccessRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  BVn = t.makeMessageType("aiserver.v1.RequestSandTeamAccessResponse", []),
  FVn = t.makeMessageType("aiserver.v1.ListPendingUserAccessRequestsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  qVn = t.makeMessageType("aiserver.v1.PendingUserAccessRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(P9n)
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
    T: D
  }, {
    no: 7,
    name: "summary",
    kind: "scalar",
    T: 9
  }]),
  HVn = t.makeMessageType("aiserver.v1.ListPendingUserAccessRequestsResponse", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: qVn,
    repeated: !0
  }]),
  VVn = t.makeMessageType("aiserver.v1.GetSandMarketingIdentityRequest", []),
  WVn = t.makeMessageType("aiserver.v1.GetSandMarketingIdentityResponse", () => [{
    no: 1,
    name: "xai_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace",
    kind: "enum",
    T: t.getEnumType(KVn)
  }, {
    no: 3,
    name: "external_id",
    kind: "scalar",
    T: 9
  }]),
  KVn = t.makeEnum("aiserver.v1.GetSandMarketingIdentityResponse.SandMarketingWorkspace", [{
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
  $Vn = t.makeMessageType("aiserver.v1.GetSandUsageStatusRequest", []),
  Mae = t.makeMessageType("aiserver.v1.SandUpgradeRecommendation", () => [{
    no: 1,
    name: "cta",
    kind: "message",
    T: Xd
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
  zVn = t.makeMessageType("aiserver.v1.GetSandUsageStatusResponse", () => [{
    no: 1,
    name: "current_period_start",
    kind: "message",
    T: D
  }, {
    no: 2,
    name: "next_reset_timestamp_utc",
    kind: "message",
    T: D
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
    T: Mae,
    opt: !0
  }, {
    no: 10,
    name: "sand_trial_expires_at",
    kind: "message",
    T: D,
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
    T: Mae,
    repeated: !0
  }, {
    no: 13,
    name: "on_demand_settings",
    kind: "message",
    T: jVn,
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
    T: t.getEnumType(Lee)
  }, {
    no: 20,
    name: "unified_plan_migration",
    kind: "message",
    T: YVn,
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
    T: Xd,
    repeated: !0
  }]),
  YVn = t.makeMessageType("aiserver.v1.SandUnifiedPlanMigrationOffer", () => [{
    no: 1,
    name: "href",
    kind: "scalar",
    T: 9
  }]),
  jVn = t.makeMessageType("aiserver.v1.SandOnDemandSettings", () => [{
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
  XVn = t.makeMessageType("aiserver.v1.StartSandTrialRequest", []),
  JVn = t.makeMessageType("aiserver.v1.ClaimSandTrialWithDeviceAttestationRequest", () => [{
    no: 1,
    name: "challenge",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ios_device_check",
    kind: "message",
    T: Oae,
    oneof: "attestation"
  }]),
  Oae = t.makeMessageType("aiserver.v1.ClaimSandTrialIosDeviceCheck", () => [{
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
  QVn = t.makeMessageType("aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(ZVn)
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
  ZVn = t.makeEnum("aiserver.v1.ClaimSandTrialWithDeviceAttestationResponse.ClaimSandTrialOutcome", [{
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
  eWn = t.makeMessageType("aiserver.v1.ResetSandTrialDeviceAttestationRequest", () => [{
    no: 1,
    name: "ios_device_check",
    kind: "message",
    T: Oae,
    oneof: "attestation"
  }]),
  nWn = t.makeMessageType("aiserver.v1.ResetSandTrialDeviceAttestationResponse", () => [{
    no: 1,
    name: "result",
    kind: "enum",
    T: t.getEnumType(aWn)
  }]),
  aWn = t.makeEnum("aiserver.v1.ResetSandTrialDeviceAttestationResponse.ResetSandTrialDeviceResult", [{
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
  tWn = t.makeMessageType("aiserver.v1.StartSandTrialResponse", () => [{
    no: 1,
    name: "activated",
    kind: "message",
    T: rWn,
    oneof: "outcome"
  }, {
    no: 2,
    name: "card_verification_required",
    kind: "message",
    T: sWn,
    oneof: "outcome"
  }]),
  rWn = t.makeMessageType("aiserver.v1.StartSandTrialResponse.Activated", () => [{
    no: 1,
    name: "amount_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "expires_at",
    kind: "message",
    T: D
  }], {
    localName: "StartSandTrialResponse_Activated"
  }),
  sWn = t.makeMessageType("aiserver.v1.StartSandTrialResponse.CardVerificationRequired", () => [{
    no: 1,
    name: "checkout_url",
    kind: "scalar",
    T: 9
  }], {
    localName: "StartSandTrialResponse_CardVerificationRequired"
  }),
  oWn = t.makeMessageType("aiserver.v1.IsEligibleForSandTrialRequest", []),
  iWn = t.makeMessageType("aiserver.v1.IsEligibleForSandTrialResponse", () => [{
    no: 1,
    name: "is_eligible",
    kind: "scalar",
    T: 8
  }]),
  lWn = t.makeMessageType("aiserver.v1.CancelSandTrialRequest", []),
  mWn = t.makeMessageType("aiserver.v1.CancelSandTrialResponse", []),
  cWn = t.makeMessageType("aiserver.v1.GetSandTrialClaimStatusRequest", []),
  dWn = t.makeMessageType("aiserver.v1.GetSandTrialClaimStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(uWn)
  }]),
  uWn = t.makeEnum("aiserver.v1.GetSandTrialClaimStatusResponse.SandTrialClaimStatus", [{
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
  pWn = t.makeMessageType("aiserver.v1.GetPlanInfoRequest", []),
  _Wn = t.makeMessageType("aiserver.v1.GetPlanInfoResponse", () => [{
    no: 1,
    name: "plan_info",
    kind: "message",
    T: TWn,
    opt: !0
  }, {
    no: 2,
    name: "next_upgrade",
    kind: "message",
    T: kWn,
    opt: !0
  }, {
    no: 3,
    name: "is_merged",
    kind: "scalar",
    T: 8
  }]),
  Pae = t.makeEnum("aiserver.v1.GetPlanInfoResponse.IncludedUsagePeriod", [{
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
  TWn = t.makeMessageType("aiserver.v1.GetPlanInfoResponse.PlanInfo", () => [{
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
    T: t.getEnumType(gWn)
  }, {
    no: 6,
    name: "included_usage_period",
    kind: "enum",
    T: t.getEnumType(Pae)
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
  gWn = t.makeEnum("aiserver.v1.GetPlanInfoResponse.PlanInfo.PlanOwner", [{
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
  kWn = t.makeMessageType("aiserver.v1.GetPlanInfoResponse.NextUpgrade", () => [{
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
    T: RS,
    opt: !0
  }, {
    no: 7,
    name: "included_usage_period",
    kind: "enum",
    T: t.getEnumType(Pae)
  }], {
    localName: "GetPlanInfoResponse_NextUpgrade"
  }),
  vWn = t.makeMessageType("aiserver.v1.VerifyAppleTransactionRequest", () => [{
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
    T: t.getEnumType(Gee),
    opt: !0
  }]),
  hWn = t.makeMessageType("aiserver.v1.VerifyAppleTransactionResponse", () => [{
    no: 1,
    name: "tier",
    kind: "scalar",
    T: 9
  }]),
  fWn = t.makeMessageType("aiserver.v1.VerifyGooglePlayPurchaseRequest", () => [{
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
    T: t.getEnumType(Gee),
    opt: !0
  }]),
  EWn = t.makeMessageType("aiserver.v1.VerifyGooglePlayPurchaseResponse", () => [{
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
  RWn = t.makeMessageType("aiserver.v1.GetGooglePlayBillingAccountIdRequest", () => [{
    no: 1,
    name: "product_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "purpose",
    kind: "enum",
    T: t.getEnumType(SWn)
  }]),
  SWn = t.makeEnum("aiserver.v1.GetGooglePlayBillingAccountIdRequest.Purpose", [{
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
  yWn = t.makeMessageType("aiserver.v1.GetGooglePlayBillingAccountIdResponse", () => [{
    no: 1,
    name: "obfuscated_account_id",
    kind: "scalar",
    T: 9
  }]),
  CWn = t.makeMessageType("aiserver.v1.RestoreCommerceStorePurchasesRequest", () => [{
    no: 1,
    name: "google_purchase_tokens",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  IWn = t.makeMessageType("aiserver.v1.RestoredCommerceStorePurchase", () => [{
    no: 1,
    name: "google_purchase_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(b9n)
  }, {
    no: 3,
    name: "error_code",
    kind: "scalar",
    T: 9
  }]),
  AWn = t.makeMessageType("aiserver.v1.RestoreCommerceStorePurchasesResponse", () => [{
    no: 1,
    name: "purchases",
    kind: "message",
    T: IWn,
    repeated: !0
  }]),
  NWn = t.makeMessageType("aiserver.v1.GooglePlayPurchaseTokenInventoryItem", () => [{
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
    T: t.getEnumType(D9n)
  }]),
  MWn = t.makeMessageType("aiserver.v1.InventoryGooglePlayPurchaseTokensRequest", () => [{
    no: 1,
    name: "package_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: NWn,
    repeated: !0
  }, {
    no: 3,
    name: "trigger",
    kind: "enum",
    T: t.getEnumType(U9n)
  }]),
  OWn = t.makeMessageType("aiserver.v1.InventoryGooglePlayPurchaseTokensResponse", () => [{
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
  PWn = t.makeMessageType("aiserver.v1.InspectGooglePlaySubscriptionInternalRequest", () => [{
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
  bWn = t.makeMessageType("aiserver.v1.InspectGooglePlaySubscriptionInternalResponse", () => [{
    no: 1,
    name: "subscription_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "token_owner",
    kind: "message",
    T: bae,
    opt: !0
  }, {
    no: 3,
    name: "binding_owner",
    kind: "message",
    T: bae,
    opt: !0
  }, {
    no: 4,
    name: "ledger_subscription",
    kind: "message",
    T: wWn,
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
  DWn = t.makeMessageType("aiserver.v1.InspectGooglePlayTransactionsInternalRequest", () => [{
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
  UWn = t.makeMessageType("aiserver.v1.InspectGooglePlayTransactionsInternalResponse", () => [{
    no: 1,
    name: "diagnostics_json",
    kind: "scalar",
    T: 9
  }]),
  bae = t.makeMessageType("aiserver.v1.GooglePlayInspectedCursorAccount", () => [{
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
  wWn = t.makeMessageType("aiserver.v1.GooglePlayInspectedLedgerSubscription", () => [{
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
  LWn = t.makeMessageType("aiserver.v1.GetCursorReviewEntitlementRequest", []),
  GWn = t.makeMessageType("aiserver.v1.CursorReviewEntitlementScope", () => [{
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
  xWn = t.makeMessageType("aiserver.v1.GetCursorReviewEntitlementResponse", () => [{
    no: 1,
    name: "eligible_for_cursor_review",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "billing_context",
    kind: "enum",
    T: t.getEnumType(BWn)
  }, {
    no: 4,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(FWn)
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
    T: GWn,
    opt: !0
  }, {
    no: 8,
    name: "eligible_for_origin_review",
    kind: "scalar",
    T: 8
  }]),
  BWn = t.makeEnum("aiserver.v1.GetCursorReviewEntitlementResponse.BillingContext", [{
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
  FWn = t.makeEnum("aiserver.v1.GetCursorReviewEntitlementResponse.Reason", [{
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
  qWn = t.makeMessageType("aiserver.v1.SearchOriginReviewPeopleRequest", () => [{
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
  HWn = t.makeMessageType("aiserver.v1.OriginReviewGithubIdentity", () => [{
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
  VWn = t.makeMessageType("aiserver.v1.OriginReviewPersonRef", () => [{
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
    T: HWn,
    opt: !0
  }, {
    no: 5,
    name: "service_account_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  WWn = t.makeMessageType("aiserver.v1.SearchOriginReviewPeopleResponse", () => [{
    no: 1,
    name: "people",
    kind: "message",
    T: VWn,
    repeated: !0
  }, {
    no: 2,
    name: "exact_match_only",
    kind: "scalar",
    T: 8
  }]),
  Dae = t.makeMessageType("aiserver.v1.OriginReviewPreferences", () => [{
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
    T: D
  }]),
  KWn = t.makeMessageType("aiserver.v1.GetOriginReviewPreferencesRequest", []),
  $Wn = t.makeMessageType("aiserver.v1.GetOriginReviewPreferencesResponse", () => [{
    no: 1,
    name: "preferences",
    kind: "message",
    T: Dae,
    opt: !0
  }]),
  zWn = t.makeMessageType("aiserver.v1.SetOriginReviewPreferencesRequest", () => [{
    no: 1,
    name: "schema_version",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "prefs_json",
    kind: "scalar",
    T: 9
  }]),
  YWn = t.makeMessageType("aiserver.v1.SetOriginReviewPreferencesResponse", () => [{
    no: 1,
    name: "preferences",
    kind: "message",
    T: Dae
  }]),
  jWn = t.makeMessageType("aiserver.v1.GetUsageLimitPolicyStatusRequest", []),
  aL = t.makeMessageType("aiserver.v1.AllowedModelSelection", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "parameters",
    kind: "message",
    T: XWn,
    repeated: !0
  }]),
  XWn = t.makeMessageType("aiserver.v1.AllowedModelSelection.ModelParameterValue", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }], {
    localName: "AllowedModelSelection_ModelParameterValue"
  }),
  JWn = t.makeMessageType("aiserver.v1.GetUsageLimitPolicyStatusResponse", () => [{
    no: 1,
    name: "is_in_slow_pool",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "error_detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "slowness_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "features",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 6,
    name: "can_configure_spend_limit",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "limit_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "has_pending_request",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "allowed_model_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "allowed_model_tags",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 24,
    name: "allowed_model_selections",
    kind: "message",
    T: aL,
    repeated: !0
  }, {
    no: 11,
    name: "primary_button",
    kind: "message",
    T: Xd,
    opt: !0
  }, {
    no: 25,
    name: "credit_request_button_hidden",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "stage",
    kind: "enum",
    T: t.getEnumType(xee)
  }, {
    no: 13,
    name: "tray_label",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "tray_description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "cta_label",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "dismissible",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 17,
    name: "reset_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 18,
    name: "reset_days_remaining",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 19,
    name: "can_adjust_on_demand",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 20,
    name: "recommended_on_demand_limit_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 21,
    name: "on_demand_min_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 22,
    name: "on_demand_max_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 23,
    name: "current_on_demand_limit_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  QWn = t.makeMessageType("aiserver.v1.GetUsageLimitStatusAndActiveGrantsRequest", () => [{
    no: 1,
    name: "mid_conversation_model_recommendation_context",
    kind: "message",
    T: ZWn,
    opt: !0
  }]),
  ZWn = t.makeMessageType("aiserver.v1.MidConversationModelRecommendationContext", () => [{
    no: 1,
    name: "current_model",
    kind: "message",
    T: Xa
  }, {
    no: 2,
    name: "supports_third_party_usage_nudge",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "model_nudges_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  eKn = t.makeMessageType("aiserver.v1.ActiveCreditGrant", () => [{
    no: 1,
    name: "grant_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "total_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "remaining_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "allowed_model_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "allowed_model_tags",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "grant_type",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "slowness_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "campaign_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "show_in_client",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "allowed_client_types",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "allowed_model_selections",
    kind: "message",
    T: aL,
    repeated: !0
  }]),
  nKn = t.makeMessageType("aiserver.v1.GetUsageLimitStatusAndActiveGrantsResponse", () => [{
    no: 1,
    name: "usage_limit_policy_status",
    kind: "message",
    T: aKn
  }, {
    no: 2,
    name: "active_grants",
    kind: "message",
    T: eKn,
    repeated: !0
  }, {
    no: 3,
    name: "third_party_usage_nudge",
    kind: "message",
    T: rKn,
    opt: !0
  }, {
    no: 4,
    name: "model_recommendation_nudge",
    kind: "message",
    T: tKn,
    opt: !0
  }])