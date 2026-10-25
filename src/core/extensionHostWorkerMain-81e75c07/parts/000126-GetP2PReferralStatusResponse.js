GetP2PReferralStatusResponse = proto3.makeMessageType("aiserver.v1.GetP2PReferralStatusResponse", () => [{
    no: 1,
    name: "is_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "url_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "successful_referrals",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "pending_referrals",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "remaining_cap",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "total_credit_cents_earned",
    kind: "scalar",
    T: 3
  }, {
    no: 22,
    name: "cycle_credit_cents_earned",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "cycle_start_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 11,
    name: "invited_referrals",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "invited_reward_earned",
    kind: "scalar",
    T: 5
  }, {
    no: 13,
    name: "invited_signed_up",
    kind: "scalar",
    T: 5
  }, {
    no: 14,
    name: "invited_not_eligible",
    kind: "scalar",
    T: 5
  }, {
    no: 15,
    name: "invited_clawed_back",
    kind: "scalar",
    T: 5
  }, {
    no: 16,
    name: "cap_window_label",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "referrer_credit_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 18,
    name: "referee_credit_cents",
    kind: "scalar",
    T: 5
  }, {
    no: 19,
    name: "currency",
    kind: "scalar",
    T: 9
  }, {
    no: 20,
    name: "referrer_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 21,
    name: "referee_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 23,
    name: "remaining_redemption_cap",
    kind: "scalar",
    T: 5
  }, {
    no: 24,
    name: "rewarded_referrals",
    kind: "scalar",
    T: 5
  }]),
  SendP2PReferralInvitesRequest = proto3.makeMessageType("aiserver.v1.SendP2PReferralInvitesRequest", () => [{
    no: 1,
    name: "emails",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SendP2PReferralInvitesResponse = proto3.makeMessageType("aiserver.v1.SendP2PReferralInvitesResponse", () => [{
    no: 1,
    name: "sent_emails",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "failures",
    kind: "message",
    T: SendP2PReferralInvitesFailure,
    repeated: !0
  }, {
    no: 3,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "url_path",
    kind: "scalar",
    T: 9
  }]),
  SendP2PReferralInvitesFailure = proto3.makeMessageType("aiserver.v1.SendP2PReferralInvitesFailure", () => [{
    no: 1,
    name: "email",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  GetP2PReferralHistoryRequest = proto3.makeMessageType("aiserver.v1.GetP2PReferralHistoryRequest", []),
  GetP2PReferralHistoryResponse = proto3.makeMessageType("aiserver.v1.GetP2PReferralHistoryResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: P2PReferralHistoryEntry,
    repeated: !0
  }]),
  P2PReferralHistoryEntry = proto3.makeMessageType("aiserver.v1.P2PReferralHistoryEntry", () => [{
    no: 1,
    name: "referee_label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "credit_cents_earned",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }]),
  CheckReferralAllowlistRequest = proto3.makeMessageType("aiserver.v1.CheckReferralAllowlistRequest", []),
  CheckReferralAllowlistResponse = proto3.makeMessageType("aiserver.v1.CheckReferralAllowlistResponse", () => [{
    no: 1,
    name: "is_in_allowlist",
    kind: "scalar",
    T: 8
  }]),
  ReferralCodeEntry = proto3.makeMessageType("aiserver.v1.ReferralCodeEntry", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "redeemed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "redeemer_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CheckReferralCodeRequest = proto3.makeMessageType("aiserver.v1.CheckReferralCodeRequest", () => [{
    no: 1,
    name: "referral_code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }]),
  CheckReferralCodeResponse = proto3.makeMessageType("aiserver.v1.CheckReferralCodeResponse", () => [{
    no: 1,
    name: "is_valid",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "user_is_eligible",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "max_redemptions",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "metadata",
    kind: "message",
    T: Metadata,
    opt: !0
  }]),
  Metadata = proto3.makeMessageType("aiserver.v1.Metadata", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "discount_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamReposRequest = proto3.makeMessageType("aiserver.v1.GetTeamReposRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamReposResponse = proto3.makeMessageType("aiserver.v1.GetTeamReposResponse", () => [{
    no: 1,
    name: "repos",
    kind: "message",
    T: GetTeamReposResponse_Repo,
    repeated: !0
  }, {
    no: 2,
    name: "team_repo_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "allowed_repos",
    kind: "message",
    T: GetTeamReposResponse_Repo,
    repeated: !0
  }, {
    no: 4,
    name: "disable_local_exec_allowlist_enforcement",
    kind: "scalar",
    T: 8
  }]),
  GetTeamReposResponse_Repo = proto3.makeMessageType("aiserver.v1.GetTeamReposResponse.Repo", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "patterns",
    kind: "message",
    T: GetTeamReposResponse_Pattern,
    repeated: !0
  }], {
    localName: "GetTeamReposResponse_Repo"
  }),
  GetTeamReposResponse_Pattern = proto3.makeMessageType("aiserver.v1.GetTeamReposResponse.Pattern", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "pattern",
    kind: "scalar",
    T: 9
  }], {
    localName: "GetTeamReposResponse_Pattern"
  }),
  CreateTeamRepoRequest = proto3.makeMessageType("aiserver.v1.CreateTeamRepoRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo_type",
    kind: "scalar",
    T: 9
  }]),
  CreateTeamRepoResponse = proto3.makeMessageType("aiserver.v1.CreateTeamRepoResponse", () => [{
    no: 1,
    name: "repo_id",
    kind: "scalar",
    T: 5
  }]),
  DeleteTeamRepoRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamRepoRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo_id",
    kind: "scalar",
    T: 5
  }]),
  DeleteTeamRepoResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamRepoResponse", []),
  AddRepoPatternRequest = proto3.makeMessageType("aiserver.v1.AddRepoPatternRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "pattern",
    kind: "scalar",
    T: 9
  }]),
  AddRepoPatternResponse = proto3.makeMessageType("aiserver.v1.AddRepoPatternResponse", () => [{
    no: 1,
    name: "pattern_id",
    kind: "scalar",
    T: 5
  }]),
  RemoveRepoPatternRequest = proto3.makeMessageType("aiserver.v1.RemoveRepoPatternRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "pattern_id",
    kind: "scalar",
    T: 5
  }]),
  RemoveRepoPatternResponse = proto3.makeMessageType("aiserver.v1.RemoveRepoPatternResponse", []),
  ProtectedGitScope = proto3.makeMessageType("aiserver.v1.ProtectedGitScope", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "git_org_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "git_provider",
    kind: "enum",
    T: proto3.getEnumType(ProtectedGitProvider)
  }, {
    no: 6,
    name: "git_enterprise_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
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
  }]),
  GetProtectedGitScopesRequest = proto3.makeMessageType("aiserver.v1.GetProtectedGitScopesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetProtectedGitScopesResponse = proto3.makeMessageType("aiserver.v1.GetProtectedGitScopesResponse", () => [{
    no: 1,
    name: "scopes",
    kind: "message",
    T: ProtectedGitScope,
    repeated: !0
  }]),
  CreateProtectedGitScopeRequest = proto3.makeMessageType("aiserver.v1.CreateProtectedGitScopeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }]),
  CreateProtectedGitScopeResponse = proto3.makeMessageType("aiserver.v1.CreateProtectedGitScopeResponse", () => [{
    no: 1,
    name: "scope",
    kind: "message",
    T: ProtectedGitScope
  }]),
  DeleteProtectedGitScopeRequest = proto3.makeMessageType("aiserver.v1.DeleteProtectedGitScopeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scope_id",
    kind: "scalar",
    T: 3
  }]),
  DeleteProtectedGitScopeResponse = proto3.makeMessageType("aiserver.v1.DeleteProtectedGitScopeResponse", []),
  GetTeamAdminSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamAdminSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetTeamOriginDisabledRequest = proto3.makeMessageType("aiserver.v1.GetTeamOriginDisabledRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetTeamOriginDisabledResponse = proto3.makeMessageType("aiserver.v1.GetTeamOriginDisabledResponse", () => [{
    no: 1,
    name: "origin_disabled",
    kind: "scalar",
    T: 8
  }]),
  AdminCommandDenylist = proto3.makeMessageType("aiserver.v1.AdminCommandDenylist", () => [{
    no: 1,
    name: "rules",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AutoRunControls = proto3.makeMessageType("aiserver.v1.AutoRunControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allowed",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "blocked",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "disable_mcp_auto_run",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "delete_file_protection",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "enable_run_everything",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "mcp_tool_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "sandboxing_controls",
    kind: "message",
    T: AutoRunSandboxingControls
  }, {
    no: 9,
    name: "browser_protection",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "enable_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "enable_allowlist_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "admin_command_denylist",
    kind: "message",
    T: AdminCommandDenylist
  }, {
    no: 13,
    name: "admin_command_denylist_replaces_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AutoReviewInstructions = proto3.makeMessageType("aiserver.v1.AutoReviewInstructions", () => [{
    no: 1,
    name: "allow_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "block_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CursorIgnoreControls = proto3.makeMessageType("aiserver.v1.CursorIgnoreControls", () => [{
    no: 1,
    name: "hierarchical_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "ignore_symlinks",
    kind: "scalar",
    T: 8
  }]),
  AllowedMCPServer = proto3.makeMessageType("aiserver.v1.AllowedMCPServer", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "server_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "network_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "tool_allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "network_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "tool_allowlist_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "builtin_server",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "is_derived",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AllowedMCPConfiguration = proto3.makeMessageType("aiserver.v1.AllowedMCPConfiguration", () => [{
    no: 1,
    name: "disable_all",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "allowed_mcp_servers",
    kind: "message",
    T: AllowedMCPServer,
    repeated: !0
  }, {
    no: 3,
    name: "require_mcp_servers_in_team_network_allowlist",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "allow_user_override_mcp_servers",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "denied_mcp_servers",
    kind: "message",
    T: AllowedMCPServer,
    repeated: !0
  }, {
    no: 11,
    name: "enable_cursor_cloud_mcp",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "builtin_mcp_servers",
    kind: "message",
    T: AllowedMCPServer,
    repeated: !0
  }]),
  FirstPartyPluginConfiguration = proto3.makeMessageType("aiserver.v1.FirstPartyPluginConfiguration", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(FirstPartyPluginMode)
  }, {
    no: 2,
    name: "allowed_plugin_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  PullRequestPreferences = proto3.makeMessageType("aiserver.v1.PullRequestPreferences", () => [{
    no: 1,
    name: "pr_review_open_destination",
    kind: "enum",
    T: proto3.getEnumType(PrReviewOpenDestinationMode)
  }]),
  GetRepoSourcePreferenceRequest = proto3.makeMessageType("aiserver.v1.GetRepoSourcePreferenceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetRepoSourcePreferenceResponse = proto3.makeMessageType("aiserver.v1.GetRepoSourcePreferenceResponse", () => [{
    no: 1,
    name: "user_preference",
    kind: "enum",
    T: proto3.getEnumType(PreferredRepoSourceMode)
  }, {
    no: 2,
    name: "team_preference",
    kind: "enum",
    T: proto3.getEnumType(PreferredRepoSourceMode)
  }, {
    no: 3,
    name: "effective_preference",
    kind: "enum",
    T: proto3.getEnumType(PreferredRepoSourceMode)
  }, {
    no: 4,
    name: "can_configure",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "origin_repos_enabled",
    kind: "scalar",
    T: 8
  }]),
  UpdateUserRepoSourcePreferenceRequest = proto3.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceRequest", () => [{
    no: 1,
    name: "preference",
    kind: "enum",
    T: proto3.getEnumType(PreferredRepoSourceMode)
  }]),
  UpdateUserRepoSourcePreferenceResponse = proto3.makeMessageType("aiserver.v1.UpdateUserRepoSourcePreferenceResponse", []),
  UpdateTeamRepoSourcePreferenceRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "preference",
    kind: "enum",
    T: proto3.getEnumType(PreferredRepoSourceMode)
  }]),
  UpdateTeamRepoSourcePreferenceResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamRepoSourcePreferenceResponse", []),
  ResolvePrCreationForgeRequest = proto3.makeMessageType("aiserver.v1.ResolvePrCreationForgeRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ResolvePrCreationForgeResponse = proto3.makeMessageType("aiserver.v1.ResolvePrCreationForgeResponse", () => [{
    no: 1,
    name: "forge",
    kind: "enum",
    T: proto3.getEnumType(ResolvePrCreationForgeResponse_PrCreationForge)
  }, {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "switched",
    kind: "scalar",
    T: 8
  }]),
  ResolvePrCreationForgeResponse_PrCreationForge = proto3.makeEnum("aiserver.v1.ResolvePrCreationForgeResponse.PrCreationForge", [{
    no: 0,
    name: "PR_CREATION_FORGE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PR_CREATION_FORGE_GITHUB",
    localName: "GITHUB"
  }, {
    no: 2,
    name: "PR_CREATION_FORGE_ORIGIN",
    localName: "ORIGIN"
  }]),
  BackgroundAgentSettings = proto3.makeMessageType("aiserver.v1.BackgroundAgentSettings", () => [{
    no: 1,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "allowlist_config",
    kind: "enum",
    T: proto3.getEnumType(AllowlistConfig)
  }, {
    no: 3,
    name: "team_followup_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "auto_create_pr",
    kind: "enum",
    T: proto3.getEnumType(AutoCreatePrMode)
  }, {
    no: 5,
    name: "pr_review_open_destination",
    kind: "enum",
    T: proto3.getEnumType(PrReviewOpenDestinationMode)
  }, {
    no: 6,
    name: "require_private_workers",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "github_artifact_posting",
    kind: "enum",
    T: proto3.getEnumType(GithubArtifactPostingMode)
  }, {
    no: 8,
    name: "team_followup_enabled_v2",
    kind: "enum",
    T: proto3.getEnumType(TeamFollowupEnabledMode),
    opt: !0
  }, {
    no: 9,
    name: "enable_long_running_agent_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "egress_protection_mode",
    kind: "enum",
    T: proto3.getEnumType(CloudAgentEgressProtectionMode)
  }, {
    no: 11,
    name: "lock_egress_protection_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "enable_cloud_agent_testing",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "restrict_team_secrets_to_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "enable_automations",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "allow_vm_sharing",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 16,
    name: "allow_private_workers",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 17,
    name: "public_artifact_sharing",
    kind: "enum",
    T: proto3.getEnumType(PublicArtifactSharingMode),
    opt: !0
  }, {
    no: 18,
    name: "ci_failure_followup_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 19,
    name: "data_retention",
    kind: "message",
    T: DataRetentionPolicy
  }, {
    no: 20,
    name: "restrict_team_environment_writes_to_admins",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 21,
    name: "allow_remote_control",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 22,
    name: "allow_private_worker_github_token_mint",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 23,
    name: "allow_private_worker_secret_sync",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 24,
    name: "disable_cloud_agents_in_sand",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 25,
    name: "automation_default_visibility",
    kind: "enum",
    T: proto3.getEnumType(AutomationDefaultVisibility),
    opt: !0
  }, {
    no: 26,
    name: "auto_allow_project_placements",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  DataRetentionPolicy = proto3.makeMessageType("aiserver.v1.DataRetentionPolicy", () => [{
    no: 1,
    name: "indefinite",
    kind: "message",
    T: DataRetentionPolicy_Indefinite,
    oneof: "kind"
  }, {
    no: 2,
    name: "limited",
    kind: "message",
    T: DataRetentionPolicy_Limited,
    oneof: "kind"
  }]),
  DataRetentionPolicy_Indefinite = proto3.makeMessageType("aiserver.v1.DataRetentionPolicy.Indefinite", [], {
    localName: "DataRetentionPolicy_Indefinite"
  }),
  DataRetentionPolicy_Limited = proto3.makeMessageType("aiserver.v1.DataRetentionPolicy.Limited", () => [{
    no: 1,
    name: "hours",
    kind: "scalar",
    T: 13
  }], {
    localName: "DataRetentionPolicy_Limited"
  }),
  CliSettings = proto3.makeMessageType("aiserver.v1.CliSettings", () => [{
    no: 1,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "allowlist_config",
    kind: "enum",
    T: proto3.getEnumType(AllowlistConfig)
  }, {
    no: 3,
    name: "disable_headless",
    kind: "scalar",
    T: 8
  }]),
  BrowserAccessControl = proto3.makeMessageType("aiserver.v1.BrowserAccessControl", () => [{
    no: 1,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "allowlist_config",
    kind: "enum",
    T: proto3.getEnumType(AllowlistConfig)
  }]),
  BrowserSettings = proto3.makeMessageType("aiserver.v1.BrowserSettings", () => [{
    no: 1,
    name: "access_control",
    kind: "message",
    T: BrowserAccessControl
  }]),
  MCPControls = proto3.makeMessageType("aiserver.v1.MCPControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allowed_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AutoRunSandboxingControls = proto3.makeMessageType("aiserver.v1.AutoRunSandboxingControls", () => [{
    no: 1,
    name: "sandboxing",
    kind: "enum",
    T: proto3.getEnumType(SandboxingMode)
  }, {
    no: 2,
    name: "sandbox_networking",
    kind: "enum",
    T: proto3.getEnumType(NetworkingMode)
  }, {
    no: 3,
    name: "sandbox_git",
    kind: "enum",
    T: proto3.getEnumType(GitMode)
  }, {
    no: 4,
    name: "sandbox_read_boundary",
    kind: "enum",
    T: proto3.getEnumType(SandboxReadBoundaryMode)
  }, {
    no: 5,
    name: "sandbox_read_allowlist_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "allow_user_override_sandbox_read_allowlist",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  PromptDeeplinkControls = proto3.makeMessageType("aiserver.v1.PromptDeeplinkControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  CommandDeeplinkControls = proto3.makeMessageType("aiserver.v1.CommandDeeplinkControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  DeeplinkControls = proto3.makeMessageType("aiserver.v1.DeeplinkControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allow_public_deeplinks",
    kind: "scalar",
    T: 8
  }]),
  GithubIntegrationSettings = proto3.makeMessageType("aiserver.v1.GithubIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  GitlabIntegrationSettings = proto3.makeMessageType("aiserver.v1.GitlabIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  BitbucketIntegrationSettings = proto3.makeMessageType("aiserver.v1.BitbucketIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  SlackIntegrationSettings = proto3.makeMessageType("aiserver.v1.SlackIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  LinearIntegrationSettings = proto3.makeMessageType("aiserver.v1.LinearIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  JiraIntegrationSettings = proto3.makeMessageType("aiserver.v1.JiraIntegrationSettings", () => [{
    no: 1,
    name: "hidden",
    kind: "scalar",
    T: 8
  }]),
  WorkspaceTrustControls = proto3.makeMessageType("aiserver.v1.WorkspaceTrustControls", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  SharedConversationSettings = proto3.makeMessageType("aiserver.v1.SharedConversationSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "allowed_visibilities",
    kind: "enum",
    T: proto3.getEnumType(SharedConversationVisibility),
    repeated: !0
  }, {
    no: 3,
    name: "allow_public_indexing",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SharedCanvasSettings = proto3.makeMessageType("aiserver.v1.SharedCanvasSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  PublicProfileSettings = proto3.makeMessageType("aiserver.v1.PublicProfileSettings", () => [{
    no: 1,
    name: "public_visibility_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "policy",
    kind: "scalar",
    T: 9
  }]),
  CursorBlameSettings = proto3.makeMessageType("aiserver.v1.CursorBlameSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  ProjectsSettings = proto3.makeMessageType("aiserver.v1.ProjectsSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UserAgentStoreSkillsSyncSettings = proto3.makeMessageType("aiserver.v1.UserAgentStoreSkillsSyncSettings", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8
  }]),
  GetEffectiveUserAgentStoreSkillsSettingsRequest = proto3.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsRequest", []),
  GetEffectiveUserAgentStoreSkillsSettingsResponse = proto3.makeMessageType("aiserver.v1.GetEffectiveUserAgentStoreSkillsSettingsResponse", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "disabled_by_team_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "disabled_by_privacy_mode",
    kind: "scalar",
    T: 8
  }]),
  UpdateUserAgentStoreSkillsSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsRequest", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  UpdateUserAgentStoreSkillsSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateUserAgentStoreSkillsSettingsResponse", []),
  ExtensionSigningSettings = proto3.makeMessageType("aiserver.v1.ExtensionSigningSettings", () => [{
    no: 1,
    name: "verification_enabled",
    kind: "scalar",
    T: 8
  }]),
  ExtensionInstallCooldownSettings = proto3.makeMessageType("aiserver.v1.ExtensionInstallCooldownSettings", () => [{
    no: 1,
    name: "cooldown_hours",
    kind: "scalar",
    T: 5
  }]),
  AttributionControls = proto3.makeMessageType("aiserver.v1.AttributionControls", () => [{
    no: 1,
    name: "disable_attribution",
    kind: "scalar",
    T: 8
  }]),
  TeamAdminModelRef = proto3.makeMessageType("aiserver.v1.TeamAdminModelRef", () => [{
    no: 1,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parameters",
    kind: "message",
    T: TeamAdminModelRef_ModelParameterValue,
    repeated: !0
  }]),
  TeamAdminModelRef_ModelParameterValue = proto3.makeMessageType("aiserver.v1.TeamAdminModelRef.ModelParameterValue", () => [{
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
    localName: "TeamAdminModelRef_ModelParameterValue"
  }),
  TeamAdminNewChatModelResetRule = proto3.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetRule", () => [{
    no: 1,
    name: "source_model",
    kind: "message",
    T: TeamAdminModelRef
  }, {
    no: 2,
    name: "target_model",
    kind: "message",
    T: TeamAdminModelRef
  }]),
  TeamAdminNewChatModelResetSettings = proto3.makeMessageType("aiserver.v1.TeamAdminNewChatModelResetSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "rules",
    kind: "message",
    T: TeamAdminNewChatModelResetRule,
    repeated: !0
  }]),
  LocalToolControls = proto3.makeMessageType("aiserver.v1.LocalToolControls", () => [{
    no: 1,
    name: "permission_ceiling",
    kind: "enum",
    T: proto3.getEnumType(LocalToolPermissionCeiling)
  }]),
  SandNetworkControls = proto3.makeMessageType("aiserver.v1.SandNetworkControls", () => [{
    no: 1,
    name: "egress_mode",
    kind: "enum",
    T: proto3.getEnumType(SandEgressMode)
  }, {
    no: 2,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "locked",
    kind: "scalar",
    T: 8
  }]),
  SandActionAuditSettings = proto3.makeMessageType("aiserver.v1.SandActionAuditSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SandAutoReviewControls = proto3.makeMessageType("aiserver.v1.SandAutoReviewControls", () => [{
    no: 1,
    name: "enforce_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "allow_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "block_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "update_instructions",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SandLocalEgressControls = proto3.makeMessageType("aiserver.v1.SandLocalEgressControls", () => [{
    no: 1,
    name: "allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SandShareBotExportSettings = proto3.makeMessageType("aiserver.v1.SandShareBotExportSettings", () => [{
    no: 1,
    name: "policy",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamSandShareBotExportSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamSandShareBotExportSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamSandShareBotExportSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SandShareBotExportSettings
  }, {
    no: 2,
    name: "effective_policy",
    kind: "scalar",
    T: 9
  }]),
  UpdateTeamSandShareBotExportSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "policy",
    kind: "scalar",
    T: 9
  }]),
  UpdateTeamSandShareBotExportSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamSandShareBotExportSettingsResponse", []),
  GrokBotAutoReviewRules = proto3.makeMessageType("aiserver.v1.GrokBotAutoReviewRules", () => [{
    no: 1,
    name: "allow_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "block_instructions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UpdateTeamGrokBotCapabilitiesRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "action_recording",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "enforce_auto_review",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "auto_review_rules",
    kind: "message",
    T: GrokBotAutoReviewRules
  }, {
    no: 5,
    name: "local_execution_ceiling",
    kind: "enum",
    T: proto3.getEnumType(LocalToolPermissionCeiling),
    opt: !0
  }, {
    no: 6,
    name: "local_egress_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "agent_email_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "box_sudo_disallowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "cloud_agent_secret_forwarding_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "meetings_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "pages_team_sharing_allowed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateTeamGrokBotCapabilitiesResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGrokBotCapabilitiesResponse", []),
  SandHibernatedOwnerVmTerminationSettings = proto3.makeMessageType("aiserver.v1.SandHibernatedOwnerVmTerminationSettings", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "minimum_hibernation_days",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "deletes_files",
    kind: "scalar",
    T: 8
  }]),
  GetTeamSandHibernatedOwnerVmTerminationSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamSandHibernatedOwnerVmTerminationSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SandHibernatedOwnerVmTerminationSettings
  }]),
  UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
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
    name: "acknowledged_file_deletion",
    kind: "scalar",
    T: 8
  }]),
  UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SandHibernatedOwnerVmTerminationSettings
  }]),
  TeamGrokBotDefaultAudience = proto3.makeMessageType("aiserver.v1.TeamGrokBotDefaultAudience", () => [{
    no: 1,
    name: "all_team",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "group_ids",
    kind: "scalar",
    T: 3,
    repeated: !0
  }]),
  TeamGrokBotDefaultAgent = proto3.makeMessageType("aiserver.v1.TeamGrokBotDefaultAgent", () => [{
    no: 1,
    name: "agent_id",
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
    name: "avatar_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "owner_display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "audience",
    kind: "message",
    T: TeamGrokBotDefaultAudience
  }]),
  ListTeamGrokBotDefaultAgentsRequest = proto3.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  ListTeamGrokBotDefaultAgentsResponse = proto3.makeMessageType("aiserver.v1.ListTeamGrokBotDefaultAgentsResponse", () => [{
    no: 1,
    name: "agents",
    kind: "message",
    T: TeamGrokBotDefaultAgent,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
  }]),
  SetTeamGrokBotDefaultAudienceRequest = proto3.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "audience",
    kind: "message",
    T: TeamGrokBotDefaultAudience
  }]),
  SetTeamGrokBotDefaultAudienceResponse = proto3.makeMessageType("aiserver.v1.SetTeamGrokBotDefaultAudienceResponse", () => [{
    no: 1,
    name: "audience",
    kind: "message",
    T: TeamGrokBotDefaultAudience
  }])