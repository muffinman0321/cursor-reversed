eea = t.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryDestinationHealthResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Z9n)
  }, {
    no: 2,
    name: "buckets",
    kind: "message",
    T: JZn,
    repeated: !0
  }, {
    no: 3,
    name: "last_success_at_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "last_error_at_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "last_error_class",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "last_error_status",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "queue_depth",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "breaker_state",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "oldest_batch_age_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "recent_errors",
    kind: "message",
    T: QZn,
    repeated: !0
  }]),
  nea = t.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryContentExportOptInRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  aea = t.makeMessageType("aiserver.v1.GetTeamCustomerTelemetryContentExportOptInResponse", () => [{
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
  tea = t.makeMessageType("aiserver.v1.UpdateTeamCustomerTelemetryContentExportOptInRequest", () => [{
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
  rea = t.makeMessageType("aiserver.v1.UpdateTeamCustomerTelemetryContentExportOptInResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  sea = t.makeMessageType("aiserver.v1.InferenceHookHeaders", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  oea = t.makeMessageType("aiserver.v1.InferenceHookSurfaceList", () => [{
    no: 1,
    name: "surfaces",
    kind: "enum",
    T: t.getEnumType(Bw),
    repeated: !0
  }]),
  sC = t.makeMessageType("aiserver.v1.TeamInferenceHookConfig", () => [{
    no: 1,
    name: "enforce_verdicts",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Ly)
  }, {
    no: 3,
    name: "endpoint_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "header_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "has_header_values",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "has_signing_secret",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "signing_secret_created_at_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "verdict_timeout_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "rollout_percent",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "enabled_surfaces",
    kind: "enum",
    T: t.getEnumType(Bw),
    repeated: !0
  }, {
    no: 11,
    name: "blocked_message_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "blocked_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "config_version",
    kind: "scalar",
    T: 3
  }, {
    no: 14,
    name: "breaker_tripped_at_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 15,
    name: "created_at_epoch_millis",
    kind: "scalar",
    T: 3
  }, {
    no: 16,
    name: "updated_at_epoch_millis",
    kind: "scalar",
    T: 3
  }]),
  iea = t.makeMessageType("aiserver.v1.GetTeamInferenceHookConfigRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  lea = t.makeMessageType("aiserver.v1.GetTeamInferenceHookConfigResponse", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: sC
  }, {
    no: 2,
    name: "available_surfaces",
    kind: "enum",
    T: t.getEnumType(Bw),
    repeated: !0
  }, {
    no: 3,
    name: "effective_mode",
    kind: "enum",
    T: t.getEnumType(Ly)
  }, {
    no: 4,
    name: "source_ip_ranges",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "default_blocked_message",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "available",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  mea = t.makeMessageType("aiserver.v1.UpdateTeamInferenceHookConfigRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "enforce_verdicts",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Ly),
    opt: !0
  }, {
    no: 4,
    name: "endpoint_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "headers",
    kind: "message",
    T: sea
  }, {
    no: 6,
    name: "verdict_timeout_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "rollout_percent",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "enabled_surfaces",
    kind: "message",
    T: oea
  }, {
    no: 9,
    name: "blocked_message_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "blocked_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "expected_config_version",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  cea = t.makeMessageType("aiserver.v1.UpdateTeamInferenceHookConfigResponse", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: sC
  }, {
    no: 2,
    name: "effective_mode",
    kind: "enum",
    T: t.getEnumType(Ly)
  }, {
    no: 3,
    name: "signing_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  dea = t.makeMessageType("aiserver.v1.RotateTeamInferenceHookSigningSecretRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  uea = t.makeMessageType("aiserver.v1.RotateTeamInferenceHookSigningSecretResponse", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: sC
  }, {
    no: 2,
    name: "signing_secret",
    kind: "scalar",
    T: 9
  }]),
  pea = t.makeMessageType("aiserver.v1.InferenceHookRecentError", () => [{
    no: 1,
    name: "at_epoch_millis",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status_code",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  _ea = t.makeMessageType("aiserver.v1.GetTeamInferenceHookHealthRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  Tea = t.makeMessageType("aiserver.v1.GetTeamInferenceHookHealthResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(eUn)
  }, {
    no: 2,
    name: "failures_per_minute",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "block_rate",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 4,
    name: "breaker_tripped_at_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "recent_errors",
    kind: "message",
    T: pea,
    repeated: !0
  }, {
    no: 6,
    name: "verdict_latency_p50_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "verdict_latency_p95_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "verdicts_last_24h",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "allowed_uninspected_last_24h",
    kind: "scalar",
    T: 3
  }]),
  gea = t.makeMessageType("aiserver.v1.ResetTeamInferenceHookBreakerRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  kea = t.makeMessageType("aiserver.v1.ResetTeamInferenceHookBreakerResponse", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: sC
  }]),
  vea = t.makeMessageType("aiserver.v1.GetBugbotMergedPrScanSummaryRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  hea = t.makeMessageType("aiserver.v1.GetBugbotMergedPrScanSummaryResponse", () => [{
    no: 1,
    name: "has_scan",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "scanned_at_epoch_millis",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "window_days",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "prs_sampled",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "prs_with_findings",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "bugs_found",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "findings",
    kind: "message",
    T: fea,
    repeated: !0
  }, {
    no: 8,
    name: "total_merged_prs",
    kind: "scalar",
    T: 5
  }]),
  fea = t.makeMessageType("aiserver.v1.GetBugbotMergedPrScanSummaryResponse.Finding", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "code_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 12,
    name: "installation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "pr_merged_at_epoch_millis",
    kind: "scalar",
    T: 3
  }, {
    no: 15,
    name: "pr_title",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "diff_hunk",
    kind: "scalar",
    T: 9
  }], {
    localName: "GetBugbotMergedPrScanSummaryResponse_Finding"
  }),
  bu = t.makeMessageType("aiserver.v1.BugbotModePrompt", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sort_order",
    kind: "scalar",
    T: 5
  }]),
  Eea = t.makeMessageType("aiserver.v1.GetBugbotModeRequest", []),
  Rea = t.makeMessageType("aiserver.v1.GetBugbotModeResponse", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Cu)
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: bu,
    repeated: !0
  }]),
  Sea = t.makeMessageType("aiserver.v1.UpdateBugbotModeRequest", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Cu)
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: bu,
    repeated: !0
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  yea = t.makeMessageType("aiserver.v1.UpdateBugbotModeResponse", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Cu)
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: bu,
    repeated: !0
  }]),
  Cea = t.makeMessageType("aiserver.v1.GetBugBotProUserModeRequest", []),
  Iea = t.makeMessageType("aiserver.v1.GetBugBotProUserModeResponse", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Cu)
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: bu,
    repeated: !0
  }]),
  Aea = t.makeMessageType("aiserver.v1.UpdateBugBotProUserModeRequest", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Cu)
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: bu,
    repeated: !0
  }]),
  Nea = t.makeMessageType("aiserver.v1.UpdateBugBotProUserModeResponse", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(Cu)
  }, {
    no: 2,
    name: "prompts",
    kind: "message",
    T: bu,
    repeated: !0
  }]),
  Mea = t.makeMessageType("aiserver.v1.RevokeBugBotLicensesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "new_num_licenses",
    kind: "scalar",
    T: 5
  }]),
  Oea = t.makeMessageType("aiserver.v1.RevokeBugBotLicensesResponse", []),
  Pea = t.makeMessageType("aiserver.v1.RevokeUserBugbotLicenseRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "github_user_node_id",
    kind: "scalar",
    T: 9
  }]),
  bea = t.makeMessageType("aiserver.v1.RevokeUserBugbotLicenseResponse", []),
  Dea = t.makeMessageType("aiserver.v1.RedeemGiftCodeRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }]),
  Uea = t.makeMessageType("aiserver.v1.RedeemGiftCodeResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "credit_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "currency",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wea = t.makeMessageType("aiserver.v1.GetEventCodeInfoRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }]),
  Lea = t.makeMessageType("aiserver.v1.GetEventCodeInfoResponse", () => [{
    no: 1,
    name: "found",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "event_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "credit_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "claim_state",
    kind: "enum",
    T: t.getEnumType(Qee)
  }, {
    no: 5,
    name: "claim_starts_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "claim_ends_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "credit_ttl_days",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "credit_destination",
    kind: "enum",
    T: t.getEnumType(Zee)
  }]),
  Gea = t.makeMessageType("aiserver.v1.RedeemEventCodeRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }]),
  xea = t.makeMessageType("aiserver.v1.RedeemEventCodeResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "claim_state",
    kind: "enum",
    T: t.getEnumType(Qee)
  }, {
    no: 3,
    name: "already_claimed",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "credit_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "grant_expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "credit_destination",
    kind: "enum",
    T: t.getEnumType(Zee)
  }]),
  Bea = t.makeMessageType("aiserver.v1.GetActiveOffboardingBannerRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Fea = t.makeMessageType("aiserver.v1.GetActiveOffboardingBannerResponse", () => [{
    no: 1,
    name: "has_banner",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "banner",
    kind: "message",
    T: qea,
    opt: !0
  }]),
  qea = t.makeMessageType("aiserver.v1.OffboardingBanner", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "countdown_date_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "dismissible",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "flow_type",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "phase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "action_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Hea = t.makeMessageType("aiserver.v1.ClientActionRequest", () => [{
    no: 1,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  Vea = t.makeMessageType("aiserver.v1.ClientActionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "info_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "open_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "confirmation",
    kind: "message",
    T: Wea,
    opt: !0
  }]),
  Wea = t.makeMessageType("aiserver.v1.ClientActionConfirmation", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "confirm_label",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "action",
    kind: "message",
    T: RS
  }]),
  zm = t.makeMessageType("aiserver.v1.Rule", () => [{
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
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "agent_type",
    kind: "enum",
    T: t.getEnumType(vg)
  }]),
  Kea = t.makeMessageType("aiserver.v1.GetTeamRulesRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "include_member_group_rules",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  $ea = t.makeMessageType("aiserver.v1.GetTeamRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: zm,
    repeated: !0
  }]),
  zea = t.makeMessageType("aiserver.v1.CreateTeamRuleRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "agent_type",
    kind: "enum",
    T: t.getEnumType(vg)
  }]),
  Yea = t.makeMessageType("aiserver.v1.CreateTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: zm
  }]),
  jea = t.makeMessageType("aiserver.v1.UpdateTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "agent_type",
    kind: "enum",
    T: t.getEnumType(vg),
    opt: !0
  }]),
  Xea = t.makeMessageType("aiserver.v1.UpdateTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: zm
  }]),
  Jea = t.makeMessageType("aiserver.v1.DeleteTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Qea = t.makeMessageType("aiserver.v1.DeleteTeamRuleResponse", []),
  Zea = t.makeMessageType("aiserver.v1.GetTeamGroupRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ena = t.makeMessageType("aiserver.v1.GetTeamGroupRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: zm,
    repeated: !0
  }]),
  nna = t.makeMessageType("aiserver.v1.CreateTeamGroupRuleRequest", () => [{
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
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "agent_type",
    kind: "enum",
    T: t.getEnumType(vg)
  }]),
  ana = t.makeMessageType("aiserver.v1.CreateTeamGroupRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: zm
  }]),
  tna = t.makeMessageType("aiserver.v1.UpdateTeamGroupRuleRequest", () => [{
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
    name: "rule_id",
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
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "agent_type",
    kind: "enum",
    T: t.getEnumType(vg),
    opt: !0
  }]),
  rna = t.makeMessageType("aiserver.v1.UpdateTeamGroupRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: zm
  }]),
  sna = t.makeMessageType("aiserver.v1.DeleteTeamGroupRuleRequest", () => [{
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
    name: "rule_id",
    kind: "scalar",
    T: 9
  }]),
  ona = t.makeMessageType("aiserver.v1.DeleteTeamGroupRuleResponse", []),
  oC = t.makeMessageType("aiserver.v1.TeamHook", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "hook_step",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "script_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "operating_systems",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "script_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "hook_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "prompt_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "prompt_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ina = t.makeMessageType("aiserver.v1.GetTeamHooksRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  lna = t.makeMessageType("aiserver.v1.GetTeamHooksResponse", () => [{
    no: 1,
    name: "hooks",
    kind: "message",
    T: oC,
    repeated: !0
  }]),
  mna = t.makeMessageType("aiserver.v1.CreateTeamHookRequest", () => [{
    no: 1,
    name: "hook_step",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "script_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "operating_systems",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "script_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "hook_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "prompt_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "prompt_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  cna = t.makeMessageType("aiserver.v1.CreateTeamHookResponse", () => [{
    no: 1,
    name: "hook",
    kind: "message",
    T: oC
  }]),
  dna = t.makeMessageType("aiserver.v1.UpdateTeamHookRequest", () => [{
    no: 1,
    name: "hook_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "script_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "operating_systems",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "script_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "hook_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "prompt_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "prompt_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  una = t.makeMessageType("aiserver.v1.UpdateTeamHookResponse", () => [{
    no: 1,
    name: "hook",
    kind: "message",
    T: oC
  }]),
  pna = t.makeMessageType("aiserver.v1.DeleteTeamHookRequest", () => [{
    no: 1,
    name: "hook_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  _na = t.makeMessageType("aiserver.v1.DeleteTeamHookResponse", []),
  iC = t.makeMessageType("aiserver.v1.TeamCommand", () => [{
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
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "is_active",
    kind: "scalar",
    T: 8
  }]),
  Tna = t.makeMessageType("aiserver.v1.GetTeamCommandsRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  gna = t.makeMessageType("aiserver.v1.GetTeamCommandsResponse", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: iC,
    repeated: !0
  }]),
  kna = t.makeMessageType("aiserver.v1.CreateTeamCommandRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  vna = t.makeMessageType("aiserver.v1.CreateTeamCommandResponse", () => [{
    no: 1,
    name: "command",
    kind: "message",
    T: iC
  }]),
  hna = t.makeMessageType("aiserver.v1.UpdateTeamCommandRequest", () => [{
    no: 1,
    name: "command_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  fna = t.makeMessageType("aiserver.v1.UpdateTeamCommandResponse", () => [{
    no: 1,
    name: "command",
    kind: "message",
    T: iC
  }]),
  Ena = t.makeMessageType("aiserver.v1.DeleteTeamCommandRequest", () => [{
    no: 1,
    name: "command_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Rna = t.makeMessageType("aiserver.v1.DeleteTeamCommandResponse", []),
  Sna = t.makeMessageType("aiserver.v1.GlobalCommand", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "availability",
    kind: "enum",
    T: t.getEnumType(nUn)
  }, {
    no: 5,
    name: "argument_hint",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "disabled_surfaces",
    kind: "enum",
    T: t.getEnumType(ene),
    repeated: !0
  }, {
    no: 7,
    name: "requires_all_workspace_folders_are_git_repos",
    kind: "scalar",
    T: 8
  }]),
  yna = t.makeMessageType("aiserver.v1.GetGlobalCommandsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(ene)
  }]),
  Cna = t.makeMessageType("aiserver.v1.GetGlobalCommandsResponse", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: Sna,
    repeated: !0
  }]),
  Ina = t.makeMessageType("aiserver.v1.GetRepoSlashCommandsRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "git_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "include_project_plugin_skills",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Ana = t.makeMessageType("aiserver.v1.GetRepoSlashCommandsResponse", () => [{
    no: 3,
    name: "skill_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "command_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "skills",
    kind: "message",
    T: Sg,
    repeated: !0
  }]),
  Nna = t.makeMessageType("aiserver.v1.GetBackgroundComposerSlashCommandsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "git_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Mna = t.makeMessageType("aiserver.v1.GetBackgroundComposerSlashCommandsResponse", () => [{
    no: 3,
    name: "skill_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "command_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "skills",
    kind: "message",
    T: Sg,
    repeated: !0
  }, {
    no: 6,
    name: "commands",
    kind: "message",
    T: cC,
    repeated: !0
  }, {
    no: 8,
    name: "machine_inventory_pending",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Ona = t.makeMessageType("aiserver.v1.GetCloudAgentPluginsSnapshotRequest", () => [{
    no: 1,
    name: "use_replica",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Pna = t.makeMessageType("aiserver.v1.CloudAgentPluginSnapshot", () => [{
    no: 1,
    name: "effective_plugin",
    kind: "message",
    T: Rte
  }, {
    no: 3,
    name: "git_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  bna = t.makeMessageType("aiserver.v1.GetCloudAgentPluginsSnapshotResponse", () => [{
    no: 1,
    name: "snapshot_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: Pna,
    repeated: !0
  }, {
    no: 3,
    name: "warnings",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  lC = t.makeMessageType("aiserver.v1.BugbotRule", () => [{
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
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }]),
  Dna = t.makeMessageType("aiserver.v1.GetBugbotTeamRulesRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Una = t.makeMessageType("aiserver.v1.GetBugbotTeamRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: lC,
    repeated: !0
  }]),
  wna = t.makeMessageType("aiserver.v1.CreateBugbotTeamRuleRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Lna = t.makeMessageType("aiserver.v1.CreateBugbotTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: lC
  }]),
  Gna = t.makeMessageType("aiserver.v1.UpdateBugbotTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  xna = t.makeMessageType("aiserver.v1.UpdateBugbotTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: lC
  }]),
  Bna = t.makeMessageType("aiserver.v1.DeleteBugbotTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Fna = t.makeMessageType("aiserver.v1.DeleteBugbotTeamRuleResponse", []),
  qna = t.makeMessageType("aiserver.v1.GetBugbotLearnedRulesRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_node_id_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Hna = t.makeMessageType("aiserver.v1.GetBugbotLearnedRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: cL,
    repeated: !0
  }]),
  cL = t.makeMessageType("aiserver.v1.BugbotLearnedRule", () => [{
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
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "example_pr_numbers",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 11,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Vna = t.makeMessageType("aiserver.v1.UpdateBugbotLearnedRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Wna = t.makeMessageType("aiserver.v1.UpdateBugbotLearnedRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: cL
  }]),
  Kna = t.makeMessageType("aiserver.v1.DeleteBugbotLearnedRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $na = t.makeMessageType("aiserver.v1.DeleteBugbotLearnedRuleResponse", [])