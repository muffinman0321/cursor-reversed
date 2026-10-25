CompleteMcpOAuthResponse = proto3.makeMessageType("aiserver.v1.CompleteMcpOAuthResponse", () => [{
    no: 1,
    name: "post_auth_return_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "account_key",
    kind: "scalar",
    T: 9
  }]),
  RenameMcpOAuthAccountRequest = proto3.makeMessageType("aiserver.v1.RenameMcpOAuthAccountRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "account_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "new_account_key",
    kind: "scalar",
    T: 9
  }]),
  RenameMcpOAuthAccountResponse = proto3.makeMessageType("aiserver.v1.RenameMcpOAuthAccountResponse", []),
  DeleteMcpOAuthAccountRequest = proto3.makeMessageType("aiserver.v1.DeleteMcpOAuthAccountRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "account_key",
    kind: "scalar",
    T: 9
  }]),
  DeleteMcpOAuthAccountResponse = proto3.makeMessageType("aiserver.v1.DeleteMcpOAuthAccountResponse", []),
  GetPluginMcpConfigRequest = proto3.makeMessageType("aiserver.v1.GetPluginMcpConfigRequest", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }]),
  GetPluginMcpConfigResponse = proto3.makeMessageType("aiserver.v1.GetPluginMcpConfigResponse", () => [{
    no: 1,
    name: "config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }]),
  BatchGetPluginMcpConfigRequest = proto3.makeMessageType("aiserver.v1.BatchGetPluginMcpConfigRequest", () => [{
    no: 1,
    name: "plugin_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  PluginMcpConfigEntry = proto3.makeMessageType("aiserver.v1.PluginMcpConfigEntry", () => [{
    no: 1,
    name: "config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }]),
  BatchGetPluginMcpConfigResponse = proto3.makeMessageType("aiserver.v1.BatchGetPluginMcpConfigResponse", () => [{
    no: 1,
    name: "configs",
    kind: "map",
    K: 3,
    V: {
      kind: "message",
      T: PluginMcpConfigEntry
    }
  }]),
  AddMcpServersFromPluginRequest = proto3.makeMessageType("aiserver.v1.AddMcpServersFromPluginRequest", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scope",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "commit_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "server_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "substitutions",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 7,
    name: "oauth_redirect_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  AddMcpServersFromPluginResponse = proto3.makeMessageType("aiserver.v1.AddMcpServersFromPluginResponse", () => [{
    no: 1,
    name: "added_server_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  ProbeMcpUrlRequest = proto3.makeMessageType("aiserver.v1.ProbeMcpUrlRequest", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "oauth_redirect_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "auth_client_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "auth_client_secret",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ProbeMcpUrlResponse = proto3.makeMessageType("aiserver.v1.ProbeMcpUrlResponse", () => [{
    no: 1,
    name: "is_available",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "requires_auth",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "auth_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamHasValidPaymentMethodRequest = proto3.makeMessageType("aiserver.v1.GetTeamHasValidPaymentMethodRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamHasValidPaymentMethodResponse = proto3.makeMessageType("aiserver.v1.GetTeamHasValidPaymentMethodResponse", () => [{
    no: 1,
    name: "has_valid_payment_method",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "trial_days_remaining",
    kind: "scalar",
    T: 5
  }]),
  CreateTeamWithFreeTrialRequest = proto3.makeMessageType("aiserver.v1.CreateTeamWithFreeTrialRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "free_trial_code",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateTeamWithFreeTrialResponse = proto3.makeMessageType("aiserver.v1.CreateTeamWithFreeTrialResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  CreateTeamWithOrgRequest = proto3.makeMessageType("aiserver.v1.CreateTeamWithOrgRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invite_code",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  CreateTeamWithOrgResponse = proto3.makeMessageType("aiserver.v1.CreateTeamWithOrgResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "org_id",
    kind: "scalar",
    T: 3
  }]),
  GetPricingHistoryRequest = proto3.makeMessageType("aiserver.v1.GetPricingHistoryRequest", []),
  GetPricingHistoryResponse = proto3.makeMessageType("aiserver.v1.GetPricingHistoryResponse", () => [{
    no: 1,
    name: "pricing_history",
    kind: "message",
    T: GetPricingHistoryResponse_PricingDescription,
    repeated: !0
  }]),
  GetPricingHistoryResponse_PricingDescription = proto3.makeMessageType("aiserver.v1.GetPricingHistoryResponse.PricingDescription", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "changelog",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 3
  }], {
    localName: "GetPricingHistoryResponse_PricingDescription"
  }),
  ListInvoiceCyclesRequest = proto3.makeMessageType("aiserver.v1.ListInvoiceCyclesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  InvoiceCycle = proto3.makeMessageType("aiserver.v1.InvoiceCycle", () => [{
    no: 1,
    name: "start_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(CycleType)
  }, {
    no: 3,
    name: "end_ms",
    kind: "scalar",
    T: 3
  }]),
  ListInvoiceCyclesResponse = proto3.makeMessageType("aiserver.v1.ListInvoiceCyclesResponse", () => [{
    no: 1,
    name: "cycles",
    kind: "message",
    T: InvoiceCycle,
    repeated: !0
  }]),
  GetMonthlyInvoiceRequest = proto3.makeMessageType("aiserver.v1.GetMonthlyInvoiceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "month",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "year",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "include_usage_events",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "cycle_filter_type",
    kind: "enum",
    T: proto3.getEnumType(CycleType),
    opt: !0
  }, {
    no: 6,
    name: "start_time_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "use_current_cycle",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetMonthlyInvoiceResponse = proto3.makeMessageType("aiserver.v1.GetMonthlyInvoiceResponse", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: GetMonthlyInvoiceResponse_InvoiceItem,
    repeated: !0
  }, {
    no: 2,
    name: "pricing_description",
    kind: "message",
    T: GetMonthlyInvoiceResponse_PricingDescription
  }, {
    no: 3,
    name: "usage_events",
    kind: "message",
    T: UsageEvent,
    repeated: !0
  }, {
    no: 4,
    name: "is_usage_events_maybe_cutoff",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "has_unpaid_mid_month_invoice",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "last_hard_limit_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "period_start_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "period_end_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "not_applicable",
    kind: "message",
    T: GetMonthlyInvoiceResponse_NotApplicable,
    opt: !0
  }]),
  GetMonthlyInvoiceResponse_InvoiceItem = proto3.makeMessageType("aiserver.v1.GetMonthlyInvoiceResponse.InvoiceItem", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cents",
    kind: "scalar",
    T: 5
  }], {
    localName: "GetMonthlyInvoiceResponse_InvoiceItem"
  }),
  GetMonthlyInvoiceResponse_PricingDescription = proto3.makeMessageType("aiserver.v1.GetMonthlyInvoiceResponse.PricingDescription", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }], {
    localName: "GetMonthlyInvoiceResponse_PricingDescription"
  }),
  GetMonthlyInvoiceResponse_NotApplicable = proto3.makeMessageType("aiserver.v1.GetMonthlyInvoiceResponse.NotApplicable", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(GetMonthlyInvoiceResponse_NotApplicable_Reason)
  }], {
    localName: "GetMonthlyInvoiceResponse_NotApplicable"
  }),
  GetMonthlyInvoiceResponse_NotApplicable_Reason = proto3.makeEnum("aiserver.v1.GetMonthlyInvoiceResponse.NotApplicable.Reason", [{
    no: 0,
    name: "REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REASON_BILLED_BY_XAI",
    localName: "BILLED_BY_XAI"
  }]),
  GetHardLimitRequest = proto3.makeMessageType("aiserver.v1.GetHardLimitRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "personal_scope",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetHardLimitResponse = proto3.makeMessageType("aiserver.v1.GetHardLimitResponse", () => [{
    no: 1,
    name: "hard_limit",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "no_usage_based_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "hard_limit_per_user",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "per_user_monthly_limit_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "is_dynamic_team_limit",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "has_pending_setup_onboarding_credit_claim",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_setup_promo_active",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "setup_promo_amount_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "setup_promo_credit_validity_days",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "on_demand_spend_disabled_by_organization",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "per_user_first_party_models_additional_budget_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "per_user_first_party_models_additional_budget_unlimited",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SetHardLimitRequest = proto3.makeMessageType("aiserver.v1.SetHardLimitRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "hard_limit",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "no_usage_based_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "hard_limit_per_user",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "preserve_hard_limit_per_user",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "per_user_monthly_limit_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "clear_per_user_monthly_limit_dollars",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "is_dynamic_team_limit",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "clear_conflicting_policy",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "auto_alerts_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "per_user_first_party_models_additional_budget_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "clear_per_user_first_party_models_additional_budget_dollars",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "per_user_first_party_models_additional_budget_unlimited",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "clear_per_user_first_party_models_additional_budget_unlimited",
    kind: "scalar",
    T: 8
  }, {
    no: 15,
    name: "personal_scope",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SetHardLimitResponse = proto3.makeMessageType("aiserver.v1.SetHardLimitResponse", []),
  LinkedUsageAlertPolicy = proto3.makeMessageType("aiserver.v1.LinkedUsageAlertPolicy", () => [{
    no: 1,
    name: "alert_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "threshold_bps",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "notification_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "notify_all_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "notify_admin_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 6,
    name: "notify_member",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SpendLimitPolicy = proto3.makeMessageType("aiserver.v1.SpendLimitPolicy", () => [{
    no: 1,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(SpendLimitPolicyScope)
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(SpendLimitPolicyType)
  }, {
    no: 3,
    name: "amount_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "is_dynamic_team_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "resource_threshold_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "linked_alert",
    kind: "message",
    T: LinkedUsageAlertPolicy,
    opt: !0
  }, {
    no: 7,
    name: "auto_alerts_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetSpendLimitPolicyRequest = proto3.makeMessageType("aiserver.v1.GetSpendLimitPolicyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(SpendLimitPolicyScope)
  }, {
    no: 3,
    name: "group_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  GetSpendLimitPolicyResponse = proto3.makeMessageType("aiserver.v1.GetSpendLimitPolicyResponse", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: SpendLimitPolicy
  }]),
  SetSpendLimitPolicyRequest = proto3.makeMessageType("aiserver.v1.SetSpendLimitPolicyRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scope",
    kind: "enum",
    T: proto3.getEnumType(SpendLimitPolicyScope)
  }, {
    no: 3,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(SpendLimitPolicyType)
  }, {
    no: 4,
    name: "amount_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "is_dynamic_team_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "alert_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "alert_threshold_bps",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "notification_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "notify_all_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "notify_admin_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 11,
    name: "notify_member",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "clear_conflicting_policy",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "auto_alerts_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "group_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  SetSpendLimitPolicyResponse = proto3.makeMessageType("aiserver.v1.SetSpendLimitPolicyResponse", () => [{
    no: 1,
    name: "policy",
    kind: "message",
    T: SpendLimitPolicy
  }]),
  GetOrgTeamBudgetsRequest = proto3.makeMessageType("aiserver.v1.GetOrgTeamBudgetsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  OrgTeamBudget = proto3.makeMessageType("aiserver.v1.OrgTeamBudget", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "current_spend_cents",
    kind: "scalar",
    T: 5
  }]),
  GetOrgTeamBudgetsResponse = proto3.makeMessageType("aiserver.v1.GetOrgTeamBudgetsResponse", () => [{
    no: 1,
    name: "budgets",
    kind: "message",
    T: OrgTeamBudget,
    repeated: !0
  }]),
  SetOrgTeamBudgetRequest = proto3.makeMessageType("aiserver.v1.SetOrgTeamBudgetRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SetOrgTeamBudgetResponse = proto3.makeMessageType("aiserver.v1.SetOrgTeamBudgetResponse", []),
  EnableOnDemandSpendRequest = proto3.makeMessageType("aiserver.v1.EnableOnDemandSpendRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  EnableOnDemandSpendResponse = proto3.makeMessageType("aiserver.v1.EnableOnDemandSpendResponse", () => [{
    no: 1,
    name: "hard_limit",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "hard_limit_per_user",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Team = proto3.makeMessageType("aiserver.v1.Team", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(TeamRole)
  }, {
    no: 4,
    name: "seats",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "has_billing",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "request_quota_per_seat",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "allow_sso",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "admin_only_usage_pricing",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "subscription_status",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "bedrock_iam_role",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "verified",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "is_enterprise",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "privacy_mode_migration_opted_out",
    kind: "scalar",
    T: 8
  }, {
    no: 15,
    name: "bedrock_external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "membership_type",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "purchased_seats",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 18,
    name: "billing_cycle_start",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 19,
    name: "billing_cycle_end",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 20,
    name: "pricing_strategy",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "total_committed_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 22,
    name: "data_sharing_discount_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 23,
    name: "dashboard_analytics_requires_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 24,
    name: "individual_spend_limits_blocked",
    kind: "scalar",
    T: 8
  }, {
    no: 25,
    name: "allow_domain_join",
    kind: "scalar",
    T: 8
  }, {
    no: 26,
    name: "domain_join_domains",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 27,
    name: "sso_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 28,
    name: "customer_balance_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 29,
    name: "scim_require_user_directory",
    kind: "scalar",
    T: 8
  }, {
    no: 30,
    name: "self_serve_tiered_pricing_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 31,
    name: "new_member_usage_promo_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 34,
    name: "deleted_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 35,
    name: "granted_permissions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 36,
    name: "is_direct_member",
    kind: "scalar",
    T: 8
  }, {
    no: 37,
    name: "team_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 38,
    name: "private_inference_enablement",
    kind: "enum",
    T: proto3.getEnumType(PrivateInferenceEnablement)
  }, {
    no: 39,
    name: "default_member_billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier),
    opt: !0
  }, {
    no: 40,
    name: "private_inference_mode_switch_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 41,
    name: "private_inference_available",
    kind: "scalar",
    T: 8
  }, {
    no: 42,
    name: "bedrock_assumer_role_arn",
    kind: "scalar",
    T: 9
  }]),
  GetTeamsRequest = proto3.makeMessageType("aiserver.v1.GetTeamsRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetTeamsResponse = proto3.makeMessageType("aiserver.v1.GetTeamsResponse", () => [{
    no: 1,
    name: "teams",
    kind: "message",
    T: Team,
    repeated: !0
  }]),
  ScimRequireUserDirectoryImpactedUser = proto3.makeMessageType("aiserver.v1.ScimRequireUserDirectoryImpactedUser", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "profile_picture_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamScimRequireUserDirectoryPreviewRequest = proto3.makeMessageType("aiserver.v1.GetTeamScimRequireUserDirectoryPreviewRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamScimRequireUserDirectoryPreviewResponse = proto3.makeMessageType("aiserver.v1.GetTeamScimRequireUserDirectoryPreviewResponse", () => [{
    no: 1,
    name: "impacted_user_count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "impacted_users",
    kind: "message",
    T: ScimRequireUserDirectoryImpactedUser,
    repeated: !0
  }]),
  GetActivationCheckoutUrlRequest = proto3.makeMessageType("aiserver.v1.GetActivationCheckoutUrlRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "seats",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "yearly",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "request_quota_per_seat",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "radar_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "include_bugbot",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "billing_tier",
    kind: "enum",
    T: proto3.getEnumType(TeamMemberBillingTier),
    opt: !0
  }]),
  GetActivationCheckoutUrlResponse = proto3.makeMessageType("aiserver.v1.GetActivationCheckoutUrlResponse", () => [{
    no: 1,
    name: "checkout_url",
    kind: "scalar",
    T: 9
  }]),
  CheckPromotionEligibilityRequest = proto3.makeMessageType("aiserver.v1.CheckPromotionEligibilityRequest", () => [{
    no: 1,
    name: "promo_type_id",
    kind: "scalar",
    T: 9
  }]),
  CheckPromotionEligibilityResponse = proto3.makeMessageType("aiserver.v1.CheckPromotionEligibilityResponse", () => [{
    no: 1,
    name: "can_activate",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "activation_status",
    kind: "message",
    T: ActivationStatus,
    opt: !0
  }]),
  ActivationStatus = proto3.makeMessageType("aiserver.v1.ActivationStatus", () => [{
    no: 1,
    name: "is_activated",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "activated_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  ActivatePromotionRequest = proto3.makeMessageType("aiserver.v1.ActivatePromotionRequest", () => [{
    no: 1,
    name: "promo_type_id",
    kind: "scalar",
    T: 9
  }]),
  ActivatePromotionResponse = proto3.makeMessageType("aiserver.v1.ActivatePromotionResponse", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(ActivatePromotionResponse_ActivationType)
  }, {
    no: 2,
    name: "checkout_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "success",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ActivatePromotionResponse_ActivationType = proto3.makeEnum("aiserver.v1.ActivatePromotionResponse.ActivationType", [{
    no: 0,
    name: "ACTIVATION_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ACTIVATION_TYPE_CHECKOUT",
    localName: "CHECKOUT"
  }, {
    no: 2,
    name: "ACTIVATION_TYPE_SUBSCRIPTION",
    localName: "SUBSCRIPTION"
  }]),
  GetTeamCustomerPortalUrlRequest = proto3.makeMessageType("aiserver.v1.GetTeamCustomerPortalUrlRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamCustomerPortalUrlResponse = proto3.makeMessageType("aiserver.v1.GetTeamCustomerPortalUrlResponse", () => [{
    no: 1,
    name: "portal_url",
    kind: "scalar",
    T: 9
  }]),
  CancelPendingTeamSubscriptionNowRequest = proto3.makeMessageType("aiserver.v1.CancelPendingTeamSubscriptionNowRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  CancelPendingTeamSubscriptionNowResponse = proto3.makeMessageType("aiserver.v1.CancelPendingTeamSubscriptionNowResponse", []),
  CreatePendingTeamProCheckoutRequest = proto3.makeMessageType("aiserver.v1.CreatePendingTeamProCheckoutRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  CreatePendingTeamProCheckoutResponse = proto3.makeMessageType("aiserver.v1.CreatePendingTeamProCheckoutResponse", () => [{
    no: 1,
    name: "checkout_url",
    kind: "scalar",
    T: 9
  }]),
  PrepaidAutoTopUpRule = proto3.makeMessageType("aiserver.v1.PrepaidAutoTopUpRule", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "threshold_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "top_up_amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "monthly_cap_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  PrepaidTopUpEntry = proto3.makeMessageType("aiserver.v1.PrepaidTopUpEntry", () => [{
    no: 1,
    name: "ticket",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "origin",
    kind: "scalar",
    T: 9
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
    name: "failure_code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "succeeded_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "invoice_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "invoice_pdf_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamPrepaidBillingRequest = proto3.makeMessageType("aiserver.v1.GetTeamPrepaidBillingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "skip_balance_cache",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetTeamPrepaidBillingResponse = proto3.makeMessageType("aiserver.v1.GetTeamPrepaidBillingResponse", () => [{
    no: 1,
    name: "billing_mode",
    kind: "enum",
    T: proto3.getEnumType(PrepaidBillingMode)
  }, {
    no: 2,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "available_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "funded_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "spent_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "auto_top_up",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }, {
    no: 7,
    name: "top_ups",
    kind: "message",
    T: PrepaidTopUpEntry,
    repeated: !0
  }, {
    no: 8,
    name: "has_payment_method",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "pending_top_ups",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "auto_top_up_charged_this_month_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "spent_this_month_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  SetTeamPrepaidAutoTopUpRequest = proto3.makeMessageType("aiserver.v1.SetTeamPrepaidAutoTopUpRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "rule",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }]),
  SetTeamPrepaidAutoTopUpResponse = proto3.makeMessageType("aiserver.v1.SetTeamPrepaidAutoTopUpResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }]),
  CreatePrepaidTopUpRequest = proto3.makeMessageType("aiserver.v1.CreatePrepaidTopUpRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "payment_method_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreatePrepaidTopUpResponse = proto3.makeMessageType("aiserver.v1.CreatePrepaidTopUpResponse", () => [{
    no: 1,
    name: "ticket",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "invoice_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "failure_code",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetUserPrepaidBillingRequest = proto3.makeMessageType("aiserver.v1.GetUserPrepaidBillingRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "skip_balance_cache",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetUserPrepaidBillingResponse = proto3.makeMessageType("aiserver.v1.GetUserPrepaidBillingResponse", () => [{
    no: 1,
    name: "billing_mode",
    kind: "enum",
    T: proto3.getEnumType(PrepaidBillingMode)
  }, {
    no: 2,
    name: "eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "available_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "funded_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "spent_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "auto_top_up",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }, {
    no: 7,
    name: "top_ups",
    kind: "message",
    T: PrepaidTopUpEntry,
    repeated: !0
  }, {
    no: 8,
    name: "has_payment_method",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "pending_top_ups",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "auto_top_up_charged_this_month_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "spent_this_month_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  SetUserPrepaidAutoTopUpRequest = proto3.makeMessageType("aiserver.v1.SetUserPrepaidAutoTopUpRequest", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }, {
    no: 2,
    name: "xai_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SetUserPrepaidAutoTopUpResponse = proto3.makeMessageType("aiserver.v1.SetUserPrepaidAutoTopUpResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: PrepaidAutoTopUpRule,
    opt: !0
  }]),
  CreateUserPrepaidTopUpRequest = proto3.makeMessageType("aiserver.v1.CreateUserPrepaidTopUpRequest", () => [{
    no: 1,
    name: "amount_cents",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "payment_method_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateUserPrepaidTopUpResponse = proto3.makeMessageType("aiserver.v1.CreateUserPrepaidTopUpResponse", () => [{
    no: 1,
    name: "ticket",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "invoice_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "failure_code",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetXaiCommerceBearerTokenRequest = proto3.makeMessageType("aiserver.v1.GetXaiCommerceBearerTokenRequest", () => [{
    no: 1,
    name: "purpose",
    kind: "enum",
    T: proto3.getEnumType(XaiCommerceBearerPurpose)
  }]),
  XaiCommerceBearerCredential = proto3.makeMessageType("aiserver.v1.XaiCommerceBearerCredential", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edge_base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "token_source",
    kind: "enum",
    T: proto3.getEnumType(XaiCommerceBearerTokenSource)
  }, {
    no: 4,
    name: "expires_in_seconds",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "asset_server_base_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "country",
    kind: "scalar",
    T: 9
  }]),
  XaiCommerceBearerRefusal = proto3.makeMessageType("aiserver.v1.XaiCommerceBearerRefusal", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(XaiCommerceBearerRefusalReason)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  GetXaiCommerceBearerTokenResponse = proto3.makeMessageType("aiserver.v1.GetXaiCommerceBearerTokenResponse", () => [{
    no: 1,
    name: "credential",
    kind: "message",
    T: XaiCommerceBearerCredential,
    oneof: "result"
  }, {
    no: 2,
    name: "refusal",
    kind: "message",
    T: XaiCommerceBearerRefusal,
    oneof: "result"
  }]),
  SetSlackAuthRequest = proto3.makeMessageType("aiserver.v1.SetSlackAuthRequest", () => [{
    no: 1,
    name: "slack_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slack_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "nonce",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "setup_complete",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "cursor_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SetSlackAuthResponse = proto3.makeMessageType("aiserver.v1.SetSlackAuthResponse", []),
  GetSlackTeamSettingsRequest = proto3.makeMessageType("aiserver.v1.GetSlackTeamSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  SlackChannelRepoMapping = proto3.makeMessageType("aiserver.v1.SlackChannelRepoMapping", () => [{
    no: 1,
    name: "slack_channel",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }])