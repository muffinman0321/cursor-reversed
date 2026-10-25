TeamGroup = proto3.makeMessageType("aiserver.v1.TeamGroup", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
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
    name: "created_at",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "updated_at",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "ant_cyber_approved",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "ant_cyber_verification_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicCyberVerificationStatus),
    opt: !0
  }, {
    no: 11,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GroupVisibility)
  }, {
    no: 12,
    name: "grok_bot_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "cloud_agent_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }, {
    no: 14,
    name: "is_idp_synced",
    kind: "scalar",
    T: 8
  }, {
    no: 16,
    name: "slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamGroupsRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "search_term",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamGroupsResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: TeamGroup,
    repeated: !0
  }, {
    no: 2,
    name: "total_groups",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_pages",
    kind: "scalar",
    T: 5
  }]),
  GetTeamGroupRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupRequest", () => [{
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
  GetTeamGroupResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: TeamGroup
  }]),
  TeamGroupMember = proto3.makeMessageType("aiserver.v1.TeamGroupMember", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "last_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "joined_at",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "spend_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "included_spend_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "overall_spend_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "fast_premium_requests",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetTeamGroupMembersRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupMembersRequest", () => [{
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
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "search_term",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "sort_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "sort_direction",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamGroupMembersResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: TeamGroupMember,
    repeated: !0
  }, {
    no: 2,
    name: "total_members",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_pages",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "is_pooled_plan",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "has_token_based_pricing",
    kind: "scalar",
    T: 8
  }]),
  CreateTeamGroupRequest = proto3.makeMessageType("aiserver.v1.CreateTeamGroupRequest", () => [{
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
    name: "scim_mapping",
    kind: "message",
    T: CreateOrganizationGroupScimMapping,
    opt: !0
  }, {
    no: 4,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GroupVisibility)
  }]),
  CreateTeamGroupResponse = proto3.makeMessageType("aiserver.v1.CreateTeamGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: TeamGroup
  }]),
  UpdateTeamGroupRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupRequest", () => [{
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
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "clear_monthly_spending_limit_dollars",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(GroupVisibility)
  }, {
    no: 7,
    name: "grok_bot_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "cloud_agent_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  UpdateTeamGroupResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: TeamGroup
  }]),
  DeleteTeamGroupRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  DeleteTeamGroupResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupResponse", []),
  AddTeamGroupMembersRequest = proto3.makeMessageType("aiserver.v1.AddTeamGroupMembersRequest", () => [{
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
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  AddTeamGroupMembersResponse = proto3.makeMessageType("aiserver.v1.AddTeamGroupMembersResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  RemoveTeamGroupMembersRequest = proto3.makeMessageType("aiserver.v1.RemoveTeamGroupMembersRequest", () => [{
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
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  RemoveTeamGroupMembersResponse = proto3.makeMessageType("aiserver.v1.RemoveTeamGroupMembersResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }]),
  UpdateTeamGroupMemberRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMemberRequest", () => [{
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
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "clear_monthly_spending_limit_dollars",
    kind: "scalar",
    T: 8
  }]),
  UpdateTeamGroupMemberResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMemberResponse", () => [{
    no: 1,
    name: "member",
    kind: "message",
    T: TeamGroupMember
  }]),
  GetTeamGroupAutorunSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsRequest", () => [{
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
  GetTeamGroupAutorunSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsResponse", () => [{
    no: 1,
    name: "auto_run_controls",
    kind: "message",
    T: AutoRunControls
  }, {
    no: 2,
    name: "auto_review_run_mode_reset",
    kind: "message",
    T: AutoReviewRunModeReset
  }]),
  UpdateTeamGroupAutorunSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsRequest", () => [{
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
    name: "auto_run_controls",
    kind: "message",
    T: AutoRunControls
  }]),
  UpdateTeamGroupAutorunSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsResponse", []),
  GetTeamGroupMcpSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsRequest", () => [{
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
  GetTeamGroupMcpSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsResponse", () => [{
    no: 1,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: AllowedMCPConfiguration
  }]),
  UpdateTeamGroupMcpSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsRequest", () => [{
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
    name: "allowed_mcp_configuration",
    kind: "message",
    T: AllowedMCPConfiguration
  }]),
  UpdateTeamGroupMcpSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsResponse", []),
  ListBuiltinMcpServerToolsRequest = proto3.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "builtin_server",
    kind: "scalar",
    T: 9
  }]),
  ListBuiltinMcpServerToolsResponse = proto3.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: McpToolDefinition,
    repeated: !0
  }]),
  ExportTeamGroupMcpAllowlistRequest = proto3.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistRequest", () => [{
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
  ExportTeamGroupMcpAllowlistResponse = proto3.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "file_json",
    kind: "scalar",
    T: 9
  }]),
  ImportTeamGroupMcpAllowlistRequest = proto3.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistRequest", () => [{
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
    name: "file_json",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "base_fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "use_file_row_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "acknowledge_replaces_team_policy",
    kind: "scalar",
    T: 8
  }]),
  ImportTeamGroupMcpAllowlistResponse = proto3.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: McpAllowlistImportResult
  }]),
  ResetTeamGroupAgentRunModeToAutoReviewRequest = proto3.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  ResetTeamGroupAgentRunModeToAutoReviewResponse = proto3.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewResponse", () => [{
    no: 1,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GetTeamGroupModelAllowlistRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistRequest", () => [{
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
  GetTeamGroupModelAllowlistResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistResponse", () => [{
    no: 1,
    name: "model_allowlist",
    kind: "message",
    T: ModelAllowlist,
    opt: !0
  }]),
  UpdateTeamGroupModelAllowlistRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistRequest", () => [{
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
    name: "model_allowlist",
    kind: "message",
    T: ModelAllowlist,
    opt: !0
  }]),
  UpdateTeamGroupModelAllowlistResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistResponse", []),
  GetTeamGroupAutoReviewSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsRequest", () => [{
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
  GetTeamGroupAutoReviewSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsResponse", () => [{
    no: 1,
    name: "auto_review",
    kind: "message",
    T: AutoReviewInstructions
  }]),
  UpdateTeamGroupAutoReviewSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsRequest", () => [{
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
    name: "auto_review",
    kind: "message",
    T: AutoReviewInstructions
  }]),
  UpdateTeamGroupAutoReviewSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsResponse", []),
  GetTeamSandNetworkSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamSandNetworkSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsResponse", () => [{
    no: 1,
    name: "sand_network_controls",
    kind: "message",
    T: SandNetworkControls
  }]),
  GetTeamGrokBotTrialRequest = proto3.makeMessageType("aiserver.v1.GetTeamGrokBotTrialRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamGrokBotTrialResponse = proto3.makeMessageType("aiserver.v1.GetTeamGrokBotTrialResponse", () => [{
    no: 1,
    name: "active",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "expires_at",
    kind: "message",
    T: Timestamp
  }]),
  TeamGrokBotAdminAgentFilter = proto3.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentFilter", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(TeamGrokBotAdminAgentFilter_State)
  }, {
    no: 2,
    name: "shareability",
    kind: "enum",
    T: proto3.getEnumType(TeamGrokBotAdminAgentFilter_Shareability)
  }, {
    no: 3,
    name: "owner_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(TeamGrokBotAdminAgentFilter_Kind)
  }, {
    no: 5,
    name: "name_query",
    kind: "scalar",
    T: 9
  }]),
  TeamGrokBotAdminAgentFilter_State = proto3.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.State", [{
    no: 0,
    name: "STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATE_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "STATE_DELETED",
    localName: "DELETED"
  }]),
  TeamGrokBotAdminAgentFilter_Shareability = proto3.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Shareability", [{
    no: 0,
    name: "SHAREABILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SHAREABILITY_PERSONAL",
    localName: "PERSONAL"
  }, {
    no: 2,
    name: "SHAREABILITY_TEAM_SHARED",
    localName: "TEAM_SHARED"
  }]),
  TeamGrokBotAdminAgentFilter_Kind = proto3.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_AGENT",
    localName: "AGENT"
  }, {
    no: 2,
    name: "KIND_ROOM",
    localName: "ROOM"
  }]),
  ListTeamGrokBotAgentsAdminRequest = proto3.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminRequest", () => [{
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
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "filter",
    kind: "message",
    T: TeamGrokBotAdminAgentFilter
  }]),
  TeamGrokBotAdminRoomRef = proto3.makeMessageType("aiserver.v1.TeamGrokBotAdminRoomRef", () => [{
    no: 1,
    name: "room_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  TeamGrokBotAdminAgentRow = proto3.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentRow", () => [{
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
    name: "owner_user_email",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "owner_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "is_team_agent",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 9,
    name: "deleted_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 10,
    name: "rooms",
    kind: "message",
    T: TeamGrokBotAdminRoomRef,
    repeated: !0
  }, {
    no: 11,
    name: "owner_display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "avatar_url",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "avatar_shape",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "avatar_color",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "audience",
    kind: "message",
    T: TeamGrokBotDefaultAudience
  }, {
    no: 16,
    name: "is_published",
    kind: "scalar",
    T: 8
  }]),
  ListTeamGrokBotAgentsAdminResponse = proto3.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: TeamGrokBotAdminAgentRow,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "team_default_bots_enabled",
    kind: "scalar",
    T: 8
  }]),
  UpdateTeamSandNetworkSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "sand_network_controls",
    kind: "message",
    T: SandNetworkControls
  }]),
  UpdateTeamSandNetworkSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsResponse", []),
  GetTeamGroupSandNetworkSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsRequest", () => [{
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
  GetTeamGroupSandNetworkSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsResponse", () => [{
    no: 1,
    name: "sand_network_controls",
    kind: "message",
    T: SandNetworkControls
  }, {
    no: 2,
    name: "team_sand_network_controls",
    kind: "message",
    T: SandNetworkControls
  }]),
  UpdateTeamGroupSandNetworkSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsRequest", () => [{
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
    name: "sand_network_controls",
    kind: "message",
    T: SandNetworkControls
  }]),
  UpdateTeamGroupSandNetworkSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsResponse", []),
  GrokBotGroupCapabilities = proto3.makeMessageType("aiserver.v1.GrokBotGroupCapabilities", () => [{
    no: 1,
    name: "cloud_agents",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }, {
    no: 2,
    name: "local_execution_ceiling",
    kind: "enum",
    T: proto3.getEnumType(LocalToolPermissionCeiling)
  }, {
    no: 3,
    name: "local_egress_allowed",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }, {
    no: 4,
    name: "enforce_auto_review",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }, {
    no: 5,
    name: "auto_review_rules",
    kind: "message",
    T: GrokBotAutoReviewRules
  }, {
    no: 6,
    name: "agent_email",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }]),
  GrokBotTeamCapabilities = proto3.makeMessageType("aiserver.v1.GrokBotTeamCapabilities", () => [{
    no: 1,
    name: "cloud_agents_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "local_execution_ceiling",
    kind: "enum",
    T: proto3.getEnumType(LocalToolPermissionCeiling)
  }, {
    no: 3,
    name: "local_egress_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "enforce_auto_review",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "auto_review_rules",
    kind: "message",
    T: GrokBotAutoReviewRules
  }, {
    no: 6,
    name: "agent_email_allowed",
    kind: "scalar",
    T: 8
  }]),
  GetTeamGroupGrokBotCapabilitiesRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesRequest", () => [{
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
  GetTeamGroupGrokBotCapabilitiesResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesResponse", () => [{
    no: 1,
    name: "capabilities",
    kind: "message",
    T: GrokBotGroupCapabilities
  }, {
    no: 2,
    name: "team_capabilities",
    kind: "message",
    T: GrokBotTeamCapabilities
  }]),
  UpdateTeamGroupGrokBotCapabilitiesRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesRequest", () => [{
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
    name: "cloud_agents",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }, {
    no: 4,
    name: "local_execution_ceiling",
    kind: "enum",
    T: proto3.getEnumType(LocalToolPermissionCeiling),
    opt: !0
  }, {
    no: 5,
    name: "local_egress_allowed",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }, {
    no: 6,
    name: "enforce_auto_review",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }, {
    no: 7,
    name: "auto_review_rules",
    kind: "message",
    T: GrokBotAutoReviewRules
  }, {
    no: 8,
    name: "agent_email",
    kind: "enum",
    T: proto3.getEnumType(GrokBotGroupTriState)
  }]),
  UpdateTeamGroupGrokBotCapabilitiesResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesResponse", []),
  GetTeamGroupSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsRequest", () => [{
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
  GetTeamGroupSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: SmartAutoSettings
  }, {
    no: 2,
    name: "can_enable",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "new_chat_nudge_all_to_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "models_auto_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "new_chat_nudge_all_to_smart_auto_optimize_for",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateTeamGroupSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsRequest", () => [{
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
    name: "settings",
    kind: "message",
    T: SmartAutoSettings
  }, {
    no: 4,
    name: "new_chat_nudge_all_to_smart_auto",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "models_auto_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "new_chat_nudge_all_to_smart_auto_optimize_for",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateTeamGroupSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsResponse", []),
  CreateTeamGroupAnthropicCyberEnrollmentUrlRequest = proto3.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  CreateTeamGroupAnthropicCyberEnrollmentUrlResponse = proto3.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlResponse", () => [{
    no: 1,
    name: "enrollment_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_profile_id",
    kind: "scalar",
    T: 9
  }]),
  RequestTeamGroupAnthropicEfsRequest = proto3.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  RequestTeamGroupAnthropicEfsResponse = proto3.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }]),
  GetTeamAnthropicEfsStatusRequest = proto3.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamAnthropicEfsStatusResponse = proto3.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusResponse", () => [{
    no: 1,
    name: "organization_anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }, {
    no: 2,
    name: "can_request_anthropic_efs",
    kind: "scalar",
    T: 8
  }]),
  ListTeamGroupScimDirectoriesRequest = proto3.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ListTeamGroupScimDirectoriesResponse = proto3.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesResponse", () => [{
    no: 1,
    name: "directories",
    kind: "message",
    T: ScimDirectory,
    repeated: !0
  }]),
  ListTeamGroupScimGroupsFromUpstreamRequest = proto3.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }]),
  ListTeamGroupScimGroupsFromUpstreamResponse = proto3.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: ScimUpstreamGroup,
    repeated: !0
  }]),
  ListTeamGroupScimTargetMappingsRequest = proto3.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsRequest", () => [{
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
  ListTeamGroupScimTargetMappingsResponse = proto3.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsResponse", () => [{
    no: 1,
    name: "mappings",
    kind: "message",
    T: ScimTargetMapping,
    repeated: !0
  }]),
  CreateTeamGroupScimTargetMappingRequest = proto3.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingRequest", () => [{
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
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "scim_group_external_id",
    kind: "scalar",
    T: 9
  }]),
  CreateTeamGroupScimTargetMappingResponse = proto3.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingResponse", () => [{
    no: 1,
    name: "mapping",
    kind: "message",
    T: ScimTargetMapping
  }]),
  DeleteTeamGroupScimTargetMappingRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingRequest", () => [{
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
    name: "scim_target_mapping_id",
    kind: "scalar",
    T: 3
  }]),
  DeleteTeamGroupScimTargetMappingResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingResponse", []),
  SwitchTeamPrivacyModeRequest = proto3.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
  }]),
  SwitchTeamPrivacyModeResponse = proto3.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeResponse", []),
  GetTeamPrivacyModeForcedRequest = proto3.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamPrivacyModeForcedResponse = proto3.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedResponse", () => [{
    no: 1,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "privacy_mode",
    kind: "enum",
    T: proto3.getEnumType(PrivacyMode)
  }, {
    no: 3,
    name: "privacy_mode_migration_opted_out",
    kind: "scalar",
    T: 8
  }]),
  BackgroundComposerSecretOwner = proto3.makeMessageType("aiserver.v1.BackgroundComposerSecretOwner", () => [{
    no: 1,
    name: "user",
    kind: "scalar",
    T: 8,
    oneof: "kind"
  }, {
    no: 2,
    name: "team",
    kind: "scalar",
    T: 8,
    oneof: "kind"
  }, {
    no: 3,
    name: "environment_id",
    kind: "scalar",
    T: 9,
    oneof: "kind"
  }]),
  ListBackgroundComposerSecretsRequest = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsRequest", () => [{
    no: 1,
    name: "team_scope",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "owner",
    kind: "message",
    T: BackgroundComposerSecretOwner
  }, {
    no: 3,
    name: "surface",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretSurface)
  }]),
  ListBackgroundComposerSecretsResponse = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: ListBackgroundComposerSecretsResponse_Secret,
    repeated: !0
  }]),
  ListBackgroundComposerSecretsResponse_Secret = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse.Secret", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created_at",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "scoped_to_repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "level",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretLevel)
  }, {
    no: 5,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "owner",
    kind: "message",
    T: BackgroundComposerSecretOwner
  }, {
    no: 7,
    name: "surface",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretSurface)
  }], {
    localName: "ListBackgroundComposerSecretsResponse_Secret"
  }),
  CreateBackgroundComposerSecretRequest = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "team_scope",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "scoped_to_repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "level",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretLevel)
  }, {
    no: 6,
    name: "owner",
    kind: "message",
    T: BackgroundComposerSecretOwner
  }, {
    no: 7,
    name: "surface",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretSurface)
  }]),
  CreateBackgroundComposerSecretResponse = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretResponse", []),
  CreateBackgroundComposerSecretBatchRequest = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: CreateBackgroundComposerSecretBatchRequest_Secret,
    repeated: !0
  }, {
    no: 2,
    name: "team_scope",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "scoped_to_repos",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "owner",
    kind: "message",
    T: BackgroundComposerSecretOwner
  }, {
    no: 5,
    name: "surface",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretSurface)
  }]),
  CreateBackgroundComposerSecretBatchRequest_Secret = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest.Secret", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "level",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSecretLevel)
  }], {
    localName: "CreateBackgroundComposerSecretBatchRequest_Secret"
  }),
  CreateBackgroundComposerSecretBatchResponse = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: CreateBackgroundComposerSecretBatchResponse_Result,
    repeated: !0
  }]),
  CreateBackgroundComposerSecretBatchResponse_Status = proto3.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_CREATED",
    localName: "CREATED"
  }, {
    no: 2,
    name: "STATUS_UPDATED",
    localName: "UPDATED"
  }, {
    no: 3,
    name: "STATUS_ERROR",
    localName: "ERROR"
  }]),
  CreateBackgroundComposerSecretBatchResponse_ErrorType = proto3.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.ErrorType", [{
    no: 0,
    name: "ERROR_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ERROR_TYPE_BAD_REQUEST",
    localName: "BAD_REQUEST"
  }, {
    no: 2,
    name: "ERROR_TYPE_UNAUTHORIZED",
    localName: "UNAUTHORIZED"
  }, {
    no: 3,
    name: "ERROR_TYPE_INTERNAL",
    localName: "INTERNAL"
  }]),
  CreateBackgroundComposerSecretBatchResponse_Result = proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Result", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(CreateBackgroundComposerSecretBatchResponse_Status)
  }, {
    no: 3,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "error_type",
    kind: "enum",
    T: proto3.getEnumType(CreateBackgroundComposerSecretBatchResponse_ErrorType),
    opt: !0
  }], {
    localName: "CreateBackgroundComposerSecretBatchResponse_Result"
  })