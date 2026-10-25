GetPagerDutyStatusResponse = proto3.makeMessageType("aiserver.v1.GetPagerDutyStatusResponse", () => [{
    no: 1,
    name: "is_connected",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "account_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "subdomain",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetPagerDutyServicesRequest = proto3.makeMessageType("aiserver.v1.GetPagerDutyServicesRequest", []),
  GetPagerDutyServicesResponse = proto3.makeMessageType("aiserver.v1.GetPagerDutyServicesResponse", () => [{
    no: 1,
    name: "services",
    kind: "message",
    T: PagerDutyServiceInfo,
    repeated: !0
  }]),
  PagerDutyServiceInfo = proto3.makeMessageType("aiserver.v1.PagerDutyServiceInfo", () => [{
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
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status",
    kind: "scalar",
    T: 9
  }]),
  DisconnectPagerDutyRequest = proto3.makeMessageType("aiserver.v1.DisconnectPagerDutyRequest", []),
  DisconnectPagerDutyResponse = proto3.makeMessageType("aiserver.v1.DisconnectPagerDutyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetSlackUserSettingsRequest = proto3.makeMessageType("aiserver.v1.GetSlackUserSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetSlackUserSettingsResponse = proto3.makeMessageType("aiserver.v1.GetSlackUserSettingsResponse", () => [{
    no: 1,
    name: "has_slack_auth",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "default_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "can_show",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "open_pr_by_default",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "use_github_app_for_auto_draft_prs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "ci_failure_followup_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "branch_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "default_model_selection",
    kind: "message",
    T: CloudAgentModelSelection,
    opt: !0
  }, {
    no: 11,
    name: "slack_cursor_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "slack_effective_cursor_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "slack_cursor_team_locked",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UnlinkSlackAccessRequest = proto3.makeMessageType("aiserver.v1.UnlinkSlackAccessRequest", []),
  UnlinkSlackAccessResponse = proto3.makeMessageType("aiserver.v1.UnlinkSlackAccessResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  UpdateSlackUserSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateSlackUserSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "default_repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "default_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "open_pr_by_default",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "use_github_app_for_auto_draft_prs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "ci_failure_followup_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "branch_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "default_model_selection",
    kind: "message",
    T: CloudAgentModelSelection,
    opt: !0
  }, {
    no: 10,
    name: "default_environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateSlackUserSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateSlackUserSettingsResponse", []),
  SlackRepoRoutingRule = proto3.makeMessageType("aiserver.v1.SlackRepoRoutingRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "is_team_rule",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "target_type",
    kind: "enum",
    T: proto3.getEnumType(SlackRoutingRuleTargetType)
  }, {
    no: 6,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetSlackRepoRoutingRulesRequest = proto3.makeMessageType("aiserver.v1.GetSlackRepoRoutingRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetSlackRepoRoutingRulesResponse = proto3.makeMessageType("aiserver.v1.GetSlackRepoRoutingRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: SlackRepoRoutingRule,
    repeated: !0
  }]),
  CreateSlackRepoRoutingRuleRequest = proto3.makeMessageType("aiserver.v1.CreateSlackRepoRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "target_type",
    kind: "enum",
    T: proto3.getEnumType(SlackRoutingRuleTargetType)
  }, {
    no: 5,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateSlackRepoRoutingRuleResponse = proto3.makeMessageType("aiserver.v1.CreateSlackRepoRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: SlackRepoRoutingRule
  }]),
  DeleteSlackRepoRoutingRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteSlackRepoRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteSlackRepoRoutingRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteSlackRepoRoutingRuleResponse", []),
  UpdateSlackRepoRoutingRuleRequest = proto3.makeMessageType("aiserver.v1.UpdateSlackRepoRoutingRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "target_type",
    kind: "enum",
    T: proto3.getEnumType(SlackRoutingRuleTargetType)
  }, {
    no: 6,
    name: "environment_public_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateSlackRepoRoutingRuleResponse = proto3.makeMessageType("aiserver.v1.UpdateSlackRepoRoutingRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: SlackRepoRoutingRule
  }]),
  SlackDefaultWorkerRule = proto3.makeMessageType("aiserver.v1.SlackDefaultWorkerRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "worker_name",
    kind: "scalar",
    T: 9
  }]),
  GetSlackDefaultWorkerRulesRequest = proto3.makeMessageType("aiserver.v1.GetSlackDefaultWorkerRulesRequest", []),
  GetSlackDefaultWorkerRulesResponse = proto3.makeMessageType("aiserver.v1.GetSlackDefaultWorkerRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: SlackDefaultWorkerRule,
    repeated: !0
  }]),
  SetSlackDefaultWorkerRuleRequest = proto3.makeMessageType("aiserver.v1.SetSlackDefaultWorkerRuleRequest", () => [{
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "worker_name",
    kind: "scalar",
    T: 9
  }]),
  SetSlackDefaultWorkerRuleResponse = proto3.makeMessageType("aiserver.v1.SetSlackDefaultWorkerRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: SlackDefaultWorkerRule
  }]),
  DeleteSlackDefaultWorkerRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteSlackDefaultWorkerRuleRequest", () => [{
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
  }]),
  DeleteSlackDefaultWorkerRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteSlackDefaultWorkerRuleResponse", []),
  IsOnNewPricingRequest = proto3.makeMessageType("aiserver.v1.IsOnNewPricingRequest", []),
  IsOnNewPricingResponse = proto3.makeMessageType("aiserver.v1.IsOnNewPricingResponse", () => [{
    no: 1,
    name: "is_on_new_pricing",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "is_opted_out",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "has_auto_spillover",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "dashboard_user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "has_tiered_self_serve_team_spillover",
    kind: "scalar",
    T: 8
  }]),
  LogSlackbotAuthConversionFunnelRequest = proto3.makeMessageType("aiserver.v1.LogSlackbotAuthConversionFunnelRequest", () => [{
    no: 1,
    name: "checkpoints",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 8
    }
  }, {
    no: 2,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode),
    opt: !0
  }, {
    no: 3,
    name: "is_team_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "is_privacy_mode_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "is_github_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_usage_pricing_loading",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "triggered_by_github_connect",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "scm_provider",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  LogSlackbotAuthConversionFunnelResponse = proto3.makeMessageType("aiserver.v1.LogSlackbotAuthConversionFunnelResponse", []),
  LogClickedConnectSlackRequest = proto3.makeMessageType("aiserver.v1.LogClickedConnectSlackRequest", () => [{
    no: 1,
    name: "origin",
    kind: "enum",
    T: proto3.getEnumType(LogClickedConnectSlackRequest_Origin)
  }, {
    no: 2,
    name: "skip_setup_flow",
    kind: "scalar",
    T: 8
  }]),
  LogClickedConnectSlackRequest_Origin = proto3.makeEnum("aiserver.v1.LogClickedConnectSlackRequest.Origin", [{
    no: 0,
    name: "ORIGIN_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ORIGIN_APP",
    localName: "APP"
  }, {
    no: 2,
    name: "ORIGIN_WEBSITE",
    localName: "WEBSITE"
  }, {
    no: 3,
    name: "ORIGIN_SLACK",
    localName: "SLACK"
  }, {
    no: 4,
    name: "ORIGIN_PUBLIC_URL",
    localName: "PUBLIC_URL"
  }]),
  LogClickedConnectSlackResponse = proto3.makeMessageType("aiserver.v1.LogClickedConnectSlackResponse", []),
  CheckUserApiKeyAccessRequest = proto3.makeMessageType("aiserver.v1.CheckUserApiKeyAccessRequest", []),
  CheckUserApiKeyAccessResponse = proto3.makeMessageType("aiserver.v1.CheckUserApiKeyAccessResponse", () => [{
    no: 1,
    name: "has_access",
    kind: "scalar",
    T: 8
  }]),
  IsAllowedFreeTrialUsageRequest = proto3.makeMessageType("aiserver.v1.IsAllowedFreeTrialUsageRequest", []),
  IsAllowedFreeTrialUsageResponse = proto3.makeMessageType("aiserver.v1.IsAllowedFreeTrialUsageResponse", () => [{
    no: 1,
    name: "is_allowed",
    kind: "scalar",
    T: 8
  }]),
  IsNextSetupRunFreeRequest = proto3.makeMessageType("aiserver.v1.IsNextSetupRunFreeRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  IsNextSetupRunFreeResponse = proto3.makeMessageType("aiserver.v1.IsNextSetupRunFreeResponse", () => [{
    no: 1,
    name: "is_free",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "remaining_runs",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "is_promotion_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "are_followups_free",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "remaining_followups",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "is_current_run_free",
    kind: "scalar",
    T: 8
  }]),
  DirectoryGroup = proto3.makeMessageType("aiserver.v1.DirectoryGroup", () => [{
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
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "hard_limit_per_user_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "auto_run_controls",
    kind: "message",
    T: AutoRunControls
  }, {
    no: 6,
    name: "external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "per_user_monthly_limit_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: AllowedMCPConfiguration
  }, {
    no: 9,
    name: "canonical_group_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetDirectoryGroupsRequest = proto3.makeMessageType("aiserver.v1.GetDirectoryGroupsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "unmigrated_only",
    kind: "scalar",
    T: 8
  }]),
  GetDirectoryGroupsResponse = proto3.makeMessageType("aiserver.v1.GetDirectoryGroupsResponse", () => [{
    no: 1,
    name: "directory_groups",
    kind: "message",
    T: DirectoryGroup,
    repeated: !0
  }]),
  UpdateDirectoryGroupSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateDirectoryGroupSettingsRequest", () => [{
    no: 1,
    name: "directory_group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "hard_limit_per_user_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "per_user_monthly_limit_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "auto_run_controls",
    kind: "message",
    T: AutoRunControls
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: AllowedMCPConfiguration,
    opt: !0
  }]),
  UpdateDirectoryGroupSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateDirectoryGroupSettingsResponse", []),
  DailySpendPoint = proto3.makeMessageType("aiserver.v1.DailySpendPoint", () => [{
    no: 1,
    name: "day",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "spend_cents",
    kind: "scalar",
    T: 5
  }]),
  GetDailySpendByCategoryRequest = proto3.makeMessageType("aiserver.v1.GetDailySpendByCategoryRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "period_start_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "period_end_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "group_by",
    kind: "enum",
    T: proto3.getEnumType(SpendGroupByCategory)
  }, {
    no: 6,
    name: "spend_type",
    kind: "enum",
    T: proto3.getEnumType(SpendType),
    opt: !0
  }, {
    no: 7,
    name: "service_account_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "cloud_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "automation_managed_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "client_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "products",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "include_credit_usage",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  DailySpendByCategory = proto3.makeMessageType("aiserver.v1.DailySpendByCategory", () => [{
    no: 1,
    name: "day",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spend_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "total_tokens",
    kind: "scalar",
    T: 3
  }]),
  GetDailySpendByCategoryResponse = proto3.makeMessageType("aiserver.v1.GetDailySpendByCategoryResponse", () => [{
    no: 1,
    name: "daily_spend",
    kind: "message",
    T: DailySpendByCategory,
    repeated: !0
  }, {
    no: 2,
    name: "categories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "effective_limit_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetOrgDailySpendByCategoryRequest = proto3.makeMessageType("aiserver.v1.GetOrgDailySpendByCategoryRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "period_start_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "period_end_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "group_by",
    kind: "enum",
    T: proto3.getEnumType(SpendGroupByCategory)
  }, {
    no: 5,
    name: "spend_type",
    kind: "enum",
    T: proto3.getEnumType(SpendType),
    opt: !0
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "service_account_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "cloud_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "automation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "automation_managed_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "client_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "products",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 13,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Group = proto3.makeMessageType("aiserver.v1.Group", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "directory_group_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType)
  }, {
    no: 9,
    name: "members",
    kind: "message",
    T: GroupMember,
    repeated: !0
  }, {
    no: 10,
    name: "spend_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "directory_group_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "former_members",
    kind: "message",
    T: GroupMember,
    repeated: !0
  }, {
    no: 13,
    name: "daily_spend",
    kind: "message",
    T: DailySpendPoint,
    repeated: !0
  }]),
  GroupMember = proto3.makeMessageType("aiserver.v1.GroupMember", () => [{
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
    name: "joined_at",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "spend_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "left_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "effective_per_user_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ServiceAccountSpendInfo = proto3.makeMessageType("aiserver.v1.ServiceAccountSpendInfo", () => [{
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
    name: "spend_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "daily_spend",
    kind: "message",
    T: DailySpendPoint,
    repeated: !0
  }, {
    no: 6,
    name: "creator_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  GetGroupsRequest = proto3.makeMessageType("aiserver.v1.GetGroupsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }, {
    no: 3,
    name: "reference_date",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  GetGroupsResponse = proto3.makeMessageType("aiserver.v1.GetGroupsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: Group,
    repeated: !0
  }, {
    no: 2,
    name: "unassigned_members",
    kind: "message",
    T: GroupMember,
    repeated: !0
  }, {
    no: 3,
    name: "unassigned_group",
    kind: "message",
    T: Group,
    opt: !0
  }, {
    no: 4,
    name: "cycle_start",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "cycle_end",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "team_daily_spend",
    kind: "message",
    T: DailySpendPoint,
    repeated: !0
  }, {
    no: 7,
    name: "service_accounts",
    kind: "message",
    T: ServiceAccountSpendInfo,
    repeated: !0
  }]),
  GetGroupMembersRequest = proto3.makeMessageType("aiserver.v1.GetGroupMembersRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  GetGroupMembersResponse = proto3.makeMessageType("aiserver.v1.GetGroupMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: GroupMember,
    repeated: !0
  }]),
  CreateGroupRequest = proto3.makeMessageType("aiserver.v1.CreateGroupRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "directory_group_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  CreateGroupResponse = proto3.makeMessageType("aiserver.v1.CreateGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Group
  }]),
  UpdateGroupRequest = proto3.makeMessageType("aiserver.v1.UpdateGroupRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }, {
    no: 5,
    name: "directory_group_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpdateGroupResponse = proto3.makeMessageType("aiserver.v1.UpdateGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Group
  }]),
  DeleteGroupRequest = proto3.makeMessageType("aiserver.v1.DeleteGroupRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  DeleteGroupResponse = proto3.makeMessageType("aiserver.v1.DeleteGroupResponse", []),
  AddGroupMembersRequest = proto3.makeMessageType("aiserver.v1.AddGroupMembersRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 4,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  AddGroupMembersResponse = proto3.makeMessageType("aiserver.v1.AddGroupMembersResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Group
  }]),
  RemoveGroupMembersRequest = proto3.makeMessageType("aiserver.v1.RemoveGroupMembersRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 4,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  RemoveGroupMembersResponse = proto3.makeMessageType("aiserver.v1.RemoveGroupMembersResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Group
  }]),
  GroupAssignment = proto3.makeMessageType("aiserver.v1.GroupAssignment", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_name",
    kind: "scalar",
    T: 9
  }]),
  BulkAssignGroupMembersRequest = proto3.makeMessageType("aiserver.v1.BulkAssignGroupMembersRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "assignments",
    kind: "message",
    T: GroupAssignment,
    repeated: !0
  }, {
    no: 3,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  AssignmentResult = proto3.makeMessageType("aiserver.v1.AssignmentResult", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BulkAssignGroupMembersResponse = proto3.makeMessageType("aiserver.v1.BulkAssignGroupMembersResponse", () => [{
    no: 1,
    name: "created_groups",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "results",
    kind: "message",
    T: AssignmentResult,
    repeated: !0
  }, {
    no: 3,
    name: "success_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "error_count",
    kind: "scalar",
    T: 5
  }]),
  PreviewAttachGroupToDirectoryRequest = proto3.makeMessageType("aiserver.v1.PreviewAttachGroupToDirectoryRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "directory_group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  GroupMemberChange = proto3.makeMessageType("aiserver.v1.GroupMemberChange", () => [{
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
    name: "change_type",
    kind: "enum",
    T: proto3.getEnumType(GroupMemberChangeType)
  }]),
  ConflictedUser = proto3.makeMessageType("aiserver.v1.ConflictedUser", () => [{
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
    name: "current_group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "current_group_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "is_current_group_scim",
    kind: "scalar",
    T: 8
  }]),
  PreviewAttachGroupToDirectoryResponse = proto3.makeMessageType("aiserver.v1.PreviewAttachGroupToDirectoryResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: GroupMemberChange,
    repeated: !0
  }, {
    no: 2,
    name: "members_to_add",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "members_to_remove",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "directory_group_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "members_skipped_due_to_conflict",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "conflicted_users",
    kind: "message",
    T: ConflictedUser,
    repeated: !0
  }]),
  DetachGroupFromDirectoryRequest = proto3.makeMessageType("aiserver.v1.DetachGroupFromDirectoryRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  DetachGroupFromDirectoryResponse = proto3.makeMessageType("aiserver.v1.DetachGroupFromDirectoryResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Group
  }]),
  GetScimConflictsRequest = proto3.makeMessageType("aiserver.v1.GetScimConflictsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(GroupType),
    opt: !0
  }]),
  ScimConflictDirectoryGroup = proto3.makeMessageType("aiserver.v1.ScimConflictDirectoryGroup", () => [{
    no: 1,
    name: "directory_group_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "directory_group_name",
    kind: "scalar",
    T: 9
  }]),
  ScimConflictUser = proto3.makeMessageType("aiserver.v1.ScimConflictUser", () => [{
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
    name: "directory_groups",
    kind: "message",
    T: ScimConflictDirectoryGroup,
    repeated: !0
  }, {
    no: 5,
    name: "current_billing_group_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "current_billing_group_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "current_billing_group_directory_group_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetScimConflictsResponse = proto3.makeMessageType("aiserver.v1.GetScimConflictsResponse", () => [{
    no: 1,
    name: "conflicted_users",
    kind: "message",
    T: ScimConflictUser,
    repeated: !0
  }]),
  ScimDirectory = proto3.makeMessageType("aiserver.v1.ScimDirectory", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "owner_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(ScimDirectoryOwnerType)
  }, {
    no: 5,
    name: "scim_directory_external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "provider",
    kind: "enum",
    T: proto3.getEnumType(ScimDirectoryProvider)
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "sync_directory_users_to_root_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "identity_provider_public_id",
    kind: "scalar",
    T: 9
  }]),
  ListScimDirectoriesRequest = proto3.makeMessageType("aiserver.v1.ListScimDirectoriesRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  ListScimDirectoriesResponse = proto3.makeMessageType("aiserver.v1.ListScimDirectoriesResponse", () => [{
    no: 1,
    name: "directories",
    kind: "message",
    T: ScimDirectory,
    repeated: !0
  }, {
    no: 2,
    name: "multi_source_enabled",
    kind: "scalar",
    T: 8
  }]),
  CreateScimDirectoryRequest = proto3.makeMessageType("aiserver.v1.CreateScimDirectoryRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scim_directory_external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "provider",
    kind: "enum",
    T: proto3.getEnumType(ScimDirectoryProvider)
  }, {
    no: 4,
    name: "owner_type",
    kind: "enum",
    T: proto3.getEnumType(ScimDirectoryOwnerType)
  }]),
  CreateScimDirectoryResponse = proto3.makeMessageType("aiserver.v1.CreateScimDirectoryResponse", () => [{
    no: 1,
    name: "directory",
    kind: "message",
    T: ScimDirectory
  }]),
  UpdateScimDirectorySyncSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateScimDirectorySyncSettingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "sync_directory_users_to_root_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateScimDirectorySyncSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateScimDirectorySyncSettingsResponse", () => [{
    no: 1,
    name: "directory",
    kind: "message",
    T: ScimDirectory
  }]),
  DeleteScimDirectoryRequest = proto3.makeMessageType("aiserver.v1.DeleteScimDirectoryRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }]),
  DeleteScimDirectoryResponse = proto3.makeMessageType("aiserver.v1.DeleteScimDirectoryResponse", []),
  ScimUpstreamGroup = proto3.makeMessageType("aiserver.v1.ScimUpstreamGroup", () => [{
    no: 1,
    name: "scim_group_external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workos_group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "idp_id",
    kind: "scalar",
    T: 9
  }]),
  ListScimGroupsFromUpstreamRequest = proto3.makeMessageType("aiserver.v1.ListScimGroupsFromUpstreamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }]),
  ListScimGroupsFromUpstreamResponse = proto3.makeMessageType("aiserver.v1.ListScimGroupsFromUpstreamResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: ScimUpstreamGroup,
    repeated: !0
  }]),
  ScimTargetMapping = proto3.makeMessageType("aiserver.v1.ScimTargetMapping", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "scim_group_external_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "target_id",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "target_type",
    kind: "enum",
    T: proto3.getEnumType(ScimTargetMappingTargetType)
  }, {
    no: 6,
    name: "sync_state",
    kind: "enum",
    T: proto3.getEnumType(ScimTargetMappingSyncState)
  }, {
    no: 7,
    name: "last_synced_at",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "source_type",
    kind: "enum",
    T: proto3.getEnumType(ScimTargetMappingSourceType)
  }, {
    no: 11,
    name: "cursor_group_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 12,
    name: "role",
    kind: "enum",
    T: proto3.getEnumType(ScimTargetMappingRole)
  }]),
  ListScimTargetMappingsRequest = proto3.makeMessageType("aiserver.v1.ListScimTargetMappingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }]),
  ListScimTargetMappingsResponse = proto3.makeMessageType("aiserver.v1.ListScimTargetMappingsResponse", () => [{
    no: 1,
    name: "mappings",
    kind: "message",
    T: ScimTargetMapping,
    repeated: !0
  }]),
  ListOrganizationGroupTargetMappingsRequest = proto3.makeMessageType("aiserver.v1.ListOrganizationGroupTargetMappingsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  ListOrganizationGroupTargetMappingsResponse = proto3.makeMessageType("aiserver.v1.ListOrganizationGroupTargetMappingsResponse", () => [{
    no: 1,
    name: "mappings",
    kind: "message",
    T: ScimTargetMapping,
    repeated: !0
  }])