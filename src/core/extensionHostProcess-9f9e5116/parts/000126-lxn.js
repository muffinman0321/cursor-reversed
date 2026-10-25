lxn = t.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }]),
  mxn = t.makeMessageType("aiserver.v1.OrganizationGroupServiceAccountMember", () => [{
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
    T: 5,
    opt: !0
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
  cxn = t.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  dxn = t.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: mxn,
    repeated: !0
  }]),
  uxn = t.makeMessageType("aiserver.v1.OrganizationServiceAccount", () => [{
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
    name: "created_at",
    kind: "scalar",
    T: 3
  }]),
  pxn = t.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  _xn = t.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: uxn,
    repeated: !0
  }]),
  Txn = t.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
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
  gxn = t.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  kxn = t.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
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
  vxn = t.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }]),
  Vy = t.makeMessageType("aiserver.v1.TeamGroup", () => [{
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
    T: t.getEnumType(Nee),
    opt: !0
  }, {
    no: 11,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(_g)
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
    T: t.getEnumType(tl)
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
  hxn = t.makeMessageType("aiserver.v1.GetTeamGroupsRequest", () => [{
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
  fxn = t.makeMessageType("aiserver.v1.GetTeamGroupsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: Vy,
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
  Exn = t.makeMessageType("aiserver.v1.GetTeamGroupRequest", () => [{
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
  Rxn = t.makeMessageType("aiserver.v1.GetTeamGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Vy
  }]),
  Ine = t.makeMessageType("aiserver.v1.TeamGroupMember", () => [{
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
  Sxn = t.makeMessageType("aiserver.v1.GetTeamGroupMembersRequest", () => [{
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
  yxn = t.makeMessageType("aiserver.v1.GetTeamGroupMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: Ine,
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
  Cxn = t.makeMessageType("aiserver.v1.CreateTeamGroupRequest", () => [{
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
    T: Cne,
    opt: !0
  }, {
    no: 4,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(_g)
  }]),
  Ixn = t.makeMessageType("aiserver.v1.CreateTeamGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Vy
  }]),
  Axn = t.makeMessageType("aiserver.v1.UpdateTeamGroupRequest", () => [{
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
    T: t.getEnumType(_g)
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
  Nxn = t.makeMessageType("aiserver.v1.UpdateTeamGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: Vy
  }]),
  Mxn = t.makeMessageType("aiserver.v1.DeleteTeamGroupRequest", () => [{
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
  Oxn = t.makeMessageType("aiserver.v1.DeleteTeamGroupResponse", []),
  Pxn = t.makeMessageType("aiserver.v1.AddTeamGroupMembersRequest", () => [{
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
  bxn = t.makeMessageType("aiserver.v1.AddTeamGroupMembersResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  Dxn = t.makeMessageType("aiserver.v1.RemoveTeamGroupMembersRequest", () => [{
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
  Uxn = t.makeMessageType("aiserver.v1.RemoveTeamGroupMembersResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }]),
  wxn = t.makeMessageType("aiserver.v1.UpdateTeamGroupMemberRequest", () => [{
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
  Lxn = t.makeMessageType("aiserver.v1.UpdateTeamGroupMemberResponse", () => [{
    no: 1,
    name: "member",
    kind: "message",
    T: Ine
  }]),
  Gxn = t.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsRequest", () => [{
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
  xxn = t.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsResponse", () => [{
    no: 1,
    name: "auto_run_controls",
    kind: "message",
    T: il
  }, {
    no: 2,
    name: "auto_review_run_mode_reset",
    kind: "message",
    T: Zw
  }]),
  Bxn = t.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsRequest", () => [{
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
    T: il
  }]),
  Fxn = t.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsResponse", []),
  qxn = t.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsRequest", () => [{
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
  Hxn = t.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsResponse", () => [{
    no: 1,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: ll
  }]),
  Vxn = t.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsRequest", () => [{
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
    T: ll
  }]),
  Wxn = t.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsResponse", []),
  Kxn = t.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsRequest", () => [{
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
  $xn = t.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: wm,
    repeated: !0
  }]),
  zxn = t.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistRequest", () => [{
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
  Yxn = t.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "file_json",
    kind: "scalar",
    T: 9
  }]),
  jxn = t.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistRequest", () => [{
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
  Xxn = t.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: Yw
  }]),
  Jxn = t.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewRequest", () => [{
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
  Qxn = t.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewResponse", () => [{
    no: 1,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  Zxn = t.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistRequest", () => [{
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
  e2n = t.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistResponse", () => [{
    no: 1,
    name: "model_allowlist",
    kind: "message",
    T: Pu,
    opt: !0
  }]),
  n2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistRequest", () => [{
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
    T: Pu,
    opt: !0
  }]),
  a2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistResponse", []),
  t2n = t.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsRequest", () => [{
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
  r2n = t.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsResponse", () => [{
    no: 1,
    name: "auto_review",
    kind: "message",
    T: Mu
  }]),
  s2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsRequest", () => [{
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
    T: Mu
  }]),
  o2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsResponse", []),
  i2n = t.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  l2n = t.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsResponse", () => [{
    no: 1,
    name: "sand_network_controls",
    kind: "message",
    T: Ou
  }]),
  m2n = t.makeMessageType("aiserver.v1.GetTeamGrokBotTrialRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  c2n = t.makeMessageType("aiserver.v1.GetTeamGrokBotTrialResponse", () => [{
    no: 1,
    name: "active",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "expires_at",
    kind: "message",
    T: D
  }]),
  d2n = t.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentFilter", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(u2n)
  }, {
    no: 2,
    name: "shareability",
    kind: "enum",
    T: t.getEnumType(p2n)
  }, {
    no: 3,
    name: "owner_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(_2n)
  }, {
    no: 5,
    name: "name_query",
    kind: "scalar",
    T: 9
  }]),
  u2n = t.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.State", [{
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
  p2n = t.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Shareability", [{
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
  _2n = t.makeEnum("aiserver.v1.TeamGrokBotAdminAgentFilter.Kind", [{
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
  T2n = t.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminRequest", () => [{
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
    T: d2n
  }]),
  g2n = t.makeMessageType("aiserver.v1.TeamGrokBotAdminRoomRef", () => [{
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
  k2n = t.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentRow", () => [{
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
    T: D
  }, {
    no: 9,
    name: "deleted_at",
    kind: "message",
    T: D
  }, {
    no: 10,
    name: "rooms",
    kind: "message",
    T: g2n,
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
    T: Jy
  }, {
    no: 16,
    name: "is_published",
    kind: "scalar",
    T: 8
  }]),
  v2n = t.makeMessageType("aiserver.v1.ListTeamGrokBotAgentsAdminResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: k2n,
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
  h2n = t.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "sand_network_controls",
    kind: "message",
    T: Ou
  }]),
  f2n = t.makeMessageType("aiserver.v1.UpdateTeamSandNetworkSettingsResponse", []),
  E2n = t.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsRequest", () => [{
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
  R2n = t.makeMessageType("aiserver.v1.GetTeamGroupSandNetworkSettingsResponse", () => [{
    no: 1,
    name: "sand_network_controls",
    kind: "message",
    T: Ou
  }, {
    no: 2,
    name: "team_sand_network_controls",
    kind: "message",
    T: Ou
  }]),
  S2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsRequest", () => [{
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
    T: Ou
  }]),
  y2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupSandNetworkSettingsResponse", []),
  C2n = t.makeMessageType("aiserver.v1.GrokBotGroupCapabilities", () => [{
    no: 1,
    name: "cloud_agents",
    kind: "enum",
    T: t.getEnumType(rl)
  }, {
    no: 2,
    name: "local_execution_ceiling",
    kind: "enum",
    T: t.getEnumType(kg)
  }, {
    no: 3,
    name: "local_egress_allowed",
    kind: "enum",
    T: t.getEnumType(rl)
  }, {
    no: 4,
    name: "enforce_auto_review",
    kind: "enum",
    T: t.getEnumType(rl)
  }, {
    no: 5,
    name: "auto_review_rules",
    kind: "message",
    T: Xy
  }, {
    no: 6,
    name: "agent_email",
    kind: "enum",
    T: t.getEnumType(rl)
  }]),
  I2n = t.makeMessageType("aiserver.v1.GrokBotTeamCapabilities", () => [{
    no: 1,
    name: "cloud_agents_allowed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "local_execution_ceiling",
    kind: "enum",
    T: t.getEnumType(kg)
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
    T: Xy
  }, {
    no: 6,
    name: "agent_email_allowed",
    kind: "scalar",
    T: 8
  }]),
  A2n = t.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesRequest", () => [{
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
  N2n = t.makeMessageType("aiserver.v1.GetTeamGroupGrokBotCapabilitiesResponse", () => [{
    no: 1,
    name: "capabilities",
    kind: "message",
    T: C2n
  }, {
    no: 2,
    name: "team_capabilities",
    kind: "message",
    T: I2n
  }]),
  M2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesRequest", () => [{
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
    T: t.getEnumType(rl)
  }, {
    no: 4,
    name: "local_execution_ceiling",
    kind: "enum",
    T: t.getEnumType(kg),
    opt: !0
  }, {
    no: 5,
    name: "local_egress_allowed",
    kind: "enum",
    T: t.getEnumType(rl)
  }, {
    no: 6,
    name: "enforce_auto_review",
    kind: "enum",
    T: t.getEnumType(rl)
  }, {
    no: 7,
    name: "auto_review_rules",
    kind: "message",
    T: Xy
  }, {
    no: 8,
    name: "agent_email",
    kind: "enum",
    T: t.getEnumType(rl)
  }]),
  O2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupGrokBotCapabilitiesResponse", []),
  P2n = t.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsRequest", () => [{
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
  b2n = t.makeMessageType("aiserver.v1.GetTeamGroupSmartAutoSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: zo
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
  D2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsRequest", () => [{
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
    T: zo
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
  U2n = t.makeMessageType("aiserver.v1.UpdateTeamGroupSmartAutoSettingsResponse", []),
  w2n = t.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlRequest", () => [{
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
  L2n = t.makeMessageType("aiserver.v1.CreateTeamGroupAnthropicCyberEnrollmentUrlResponse", () => [{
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
  G2n = t.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsRequest", () => [{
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
  x2n = t.makeMessageType("aiserver.v1.RequestTeamGroupAnthropicEfsResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: t.getEnumType(tl)
  }]),
  B2n = t.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  F2n = t.makeMessageType("aiserver.v1.GetTeamAnthropicEfsStatusResponse", () => [{
    no: 1,
    name: "organization_anthropic_efs_status",
    kind: "enum",
    T: t.getEnumType(tl)
  }, {
    no: 2,
    name: "can_request_anthropic_efs",
    kind: "scalar",
    T: 8
  }]),
  q2n = t.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  H2n = t.makeMessageType("aiserver.v1.ListTeamGroupScimDirectoriesResponse", () => [{
    no: 1,
    name: "directories",
    kind: "message",
    T: tC,
    repeated: !0
  }]),
  V2n = t.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamRequest", () => [{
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
  W2n = t.makeMessageType("aiserver.v1.ListTeamGroupScimGroupsFromUpstreamResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: ste,
    repeated: !0
  }]),
  K2n = t.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsRequest", () => [{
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
  $2n = t.makeMessageType("aiserver.v1.ListTeamGroupScimTargetMappingsResponse", () => [{
    no: 1,
    name: "mappings",
    kind: "message",
    T: Rg,
    repeated: !0
  }]),
  z2n = t.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingRequest", () => [{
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
  Y2n = t.makeMessageType("aiserver.v1.CreateTeamGroupScimTargetMappingResponse", () => [{
    no: 1,
    name: "mapping",
    kind: "message",
    T: Rg
  }]),
  j2n = t.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingRequest", () => [{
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
  X2n = t.makeMessageType("aiserver.v1.DeleteTeamGroupScimTargetMappingResponse", []),
  J2n = t.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeRequest", () => [{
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
    T: t.getEnumType(Pr)
  }]),
  Q2n = t.makeMessageType("aiserver.v1.SwitchTeamPrivacyModeResponse", []),
  Z2n = t.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  e3n = t.makeMessageType("aiserver.v1.GetTeamPrivacyModeForcedResponse", () => [{
    no: 1,
    name: "privacy_mode_forced",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "privacy_mode",
    kind: "enum",
    T: t.getEnumType(Pr)
  }, {
    no: 3,
    name: "privacy_mode_migration_opted_out",
    kind: "scalar",
    T: 8
  }]),
  Au = t.makeMessageType("aiserver.v1.BackgroundComposerSecretOwner", () => [{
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
  n3n = t.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsRequest", () => [{
    no: 1,
    name: "team_scope",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "owner",
    kind: "message",
    T: Au
  }, {
    no: 3,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Eu)
  }]),
  a3n = t.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: t3n,
    repeated: !0
  }]),
  t3n = t.makeMessageType("aiserver.v1.ListBackgroundComposerSecretsResponse.Secret", () => [{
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
    T: t.getEnumType(Hm)
  }, {
    no: 5,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "owner",
    kind: "message",
    T: Au
  }, {
    no: 7,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Eu)
  }], {
    localName: "ListBackgroundComposerSecretsResponse_Secret"
  }),
  r3n = t.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretRequest", () => [{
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
    T: t.getEnumType(Hm)
  }, {
    no: 6,
    name: "owner",
    kind: "message",
    T: Au
  }, {
    no: 7,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Eu)
  }]),
  s3n = t.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretResponse", []),
  o3n = t.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: i3n,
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
    T: Au
  }, {
    no: 5,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Eu)
  }]),
  i3n = t.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchRequest.Secret", () => [{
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
    T: t.getEnumType(Hm)
  }], {
    localName: "CreateBackgroundComposerSecretBatchRequest_Secret"
  }),
  l3n = t.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: d3n,
    repeated: !0
  }]),
  m3n = t.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Status", [{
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
  c3n = t.makeEnum("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.ErrorType", [{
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
  d3n = t.makeMessageType("aiserver.v1.CreateBackgroundComposerSecretBatchResponse.Result", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(m3n)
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
    T: t.getEnumType(c3n),
    opt: !0
  }], {
    localName: "CreateBackgroundComposerSecretBatchResponse_Result"
  }),
  u3n = t.makeMessageType("aiserver.v1.RevokeBackgroundComposerSecretRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_scope",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "owner",
    kind: "message",
    T: Au
  }, {
    no: 5,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Eu)
  }]),
  p3n = t.makeMessageType("aiserver.v1.RevokeBackgroundComposerSecretResponse", []),
  _3n = t.makeMessageType("aiserver.v1.UpdateBackgroundComposerSecretRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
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
    name: "level",
    kind: "enum",
    T: t.getEnumType(Hm)
  }, {
    no: 5,
    name: "value",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "owner",
    kind: "message",
    T: Au
  }, {
    no: 8,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Eu)
  }]),
  T3n = t.makeMessageType("aiserver.v1.UpdateBackgroundComposerSecretResponse", []),
  g3n = t.makeMessageType("aiserver.v1.GetMcpConfigRequest", () => [{
    no: 1,
    name: "team_scope",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "redact_secrets",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "expand_plugin_variables",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "local_override_rows_only",
    kind: "scalar",
    T: 8
  }]),
  k3n = t.makeMessageType("aiserver.v1.McpServerMetadata", () => [{
    no: 1,
    name: "plugin_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 2,
    name: "server_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "team_list_client_skip_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  v3n = t.makeMessageType("aiserver.v1.GetMcpConfigResponse", () => [{
    no: 1,
    name: "config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "server_metadata_by_name",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: k3n
    }
  }]),
  h3n = t.makeMessageType("aiserver.v1.GetEffectiveMcpConfigForUserRequest", [])