CreateOrganizationTeamRequest = proto3.makeMessageType("aiserver.v1.CreateOrganizationTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "owner_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "scim_mapping",
    kind: "message",
    T: CreateOrganizationTeamScimMapping,
    opt: !0
  }, {
    no: 6,
    name: "identity_provider_mode",
    kind: "enum",
    T: proto3.getEnumType(CreateOrganizationTeamIdentityProviderMode)
  }, {
    no: 7,
    name: "settings_copy",
    kind: "message",
    T: OrganizationTeamSettingsCopy,
    opt: !0
  }]),
  OrganizationTeamSettingsCopy = proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopy", () => [{
    no: 1,
    name: "source_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "categories",
    kind: "enum",
    T: proto3.getEnumType(OrganizationTeamSettingsCopyCategory),
    repeated: !0
  }]),
  OrganizationTeamSettingsCopyCategoryResult = proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyCategoryResult", () => [{
    no: 1,
    name: "category",
    kind: "enum",
    T: proto3.getEnumType(OrganizationTeamSettingsCopyCategory)
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(OrganizationTeamSettingsCopyOutcome)
  }, {
    no: 3,
    name: "item_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  PreviewOrganizationTeamSettingsCopyRequest = proto3.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "settings_copy",
    kind: "message",
    T: OrganizationTeamSettingsCopy
  }, {
    no: 3,
    name: "target_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  PreviewOrganizationTeamSettingsCopyResponse = proto3.makeMessageType("aiserver.v1.PreviewOrganizationTeamSettingsCopyResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: OrganizationTeamSettingsCopyCategoryResult,
    repeated: !0
  }, {
    no: 2,
    name: "reconnect_types",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "existing_team",
    kind: "message",
    T: OrganizationTeamSettingsCopyExistingTeamPreview
  }]),
  OrganizationTeamSettingsCopyExistingTeamPreview = proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyExistingTeamPreview", () => [{
    no: 1,
    name: "changed_areas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "setup_scripts_removed_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "team_rules",
    kind: "message",
    T: OrganizationTeamSettingsCopyGrokBotTeamRules
  }, {
    no: 4,
    name: "refused_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  OrganizationTeamSettingsCopyGrokBotTeamRules = proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopyGrokBotTeamRules", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "skipped_existing_name_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "not_copied_reason",
    kind: "scalar",
    T: 9
  }]),
  CopyOrganizationTeamSettingsToTeamRequest = proto3.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "settings_copy",
    kind: "message",
    T: OrganizationTeamSettingsCopy
  }]),
  CopyOrganizationTeamSettingsToTeamResponse = proto3.makeMessageType("aiserver.v1.CopyOrganizationTeamSettingsToTeamResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: OrganizationTeamSettingsCopyCategoryResult,
    repeated: !0
  }, {
    no: 2,
    name: "team_rules",
    kind: "message",
    T: OrganizationTeamSettingsCopyGrokBotTeamRules
  }]),
  ListOrganizationTeamSettingsCopySourcesRequest = proto3.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "category",
    kind: "enum",
    T: proto3.getEnumType(OrganizationTeamSettingsCopyCategory),
    opt: !0
  }]),
  ListOrganizationTeamSettingsCopySourcesResponse = proto3.makeMessageType("aiserver.v1.ListOrganizationTeamSettingsCopySourcesResponse", () => [{
    no: 1,
    name: "source_teams",
    kind: "message",
    T: OrganizationTeamSettingsCopySourceTeam,
    repeated: !0
  }]),
  OrganizationTeamSettingsCopySourceTeam = proto3.makeMessageType("aiserver.v1.OrganizationTeamSettingsCopySourceTeam", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_name",
    kind: "scalar",
    T: 9
  }]),
  CreateOrganizationTeamScimMapping = proto3.makeMessageType("aiserver.v1.CreateOrganizationTeamScimMapping", () => [{
    no: 1,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scim_group_external_id",
    kind: "scalar",
    T: 9
  }]),
  CreateOrganizationTeamResponse = proto3.makeMessageType("aiserver.v1.CreateOrganizationTeamResponse", () => [{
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
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "settings_copy_results",
    kind: "message",
    T: OrganizationTeamSettingsCopyCategoryResult,
    repeated: !0
  }]),
  EnterpriseGrokMigration = proto3.makeMessageType("aiserver.v1.EnterpriseGrokMigration", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(EnterpriseGrokMigrationStatus)
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason_code",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "consented_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "completed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 7,
    name: "issues",
    kind: "message",
    T: EnterpriseGrokMigrationIssue,
    repeated: !0
  }]),
  EnterpriseGrokMigrationIssue = proto3.makeMessageType("aiserver.v1.EnterpriseGrokMigrationIssue", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "members",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "member_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "team_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  EnterpriseGrokMigrationEligibility = proto3.makeMessageType("aiserver.v1.EnterpriseGrokMigrationEligibility", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(EnterpriseGrokMigrationEligibilityStatus)
  }, {
    no: 2,
    name: "issues",
    kind: "message",
    T: EnterpriseGrokMigrationIssue,
    repeated: !0
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 5,
    name: "completed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  CheckEnterpriseGrokMigrationEligibilityRequest = proto3.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  CheckEnterpriseGrokMigrationEligibilityResponse = proto3.makeMessageType("aiserver.v1.CheckEnterpriseGrokMigrationEligibilityResponse", () => [{
    no: 1,
    name: "eligibility",
    kind: "message",
    T: EnterpriseGrokMigrationEligibility
  }]),
  StartEnterpriseGrokMigrationRequest = proto3.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "acknowledgments",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "terms_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "marketing_opted_out",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "legacy_privacy_acknowledged",
    kind: "scalar",
    T: 8
  }]),
  StartEnterpriseGrokMigrationResponse = proto3.makeMessageType("aiserver.v1.StartEnterpriseGrokMigrationResponse", () => [{
    no: 1,
    name: "migration",
    kind: "message",
    T: EnterpriseGrokMigration
  }]),
  GetEnterpriseGrokMigrationStatusRequest = proto3.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetEnterpriseGrokMigrationStatusResponse = proto3.makeMessageType("aiserver.v1.GetEnterpriseGrokMigrationStatusResponse", () => [{
    no: 1,
    name: "migration",
    kind: "message",
    T: EnterpriseGrokMigration,
    opt: !0
  }, {
    no: 2,
    name: "legacy_privacy_acknowledgement_required",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "eligibility",
    kind: "message",
    T: EnterpriseGrokMigrationEligibility,
    opt: !0
  }]),
  GetOrganizationTeamAdminCandidatesRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  OrganizationTeamAdminCandidate = proto3.makeMessageType("aiserver.v1.OrganizationTeamAdminCandidate", () => [{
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
    name: "first_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "last_name",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationTeamAdminCandidatesResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationTeamAdminCandidatesResponse", () => [{
    no: 1,
    name: "candidates",
    kind: "message",
    T: OrganizationTeamAdminCandidate,
    repeated: !0
  }]),
  OrganizationGroup = proto3.makeMessageType("aiserver.v1.OrganizationGroup", () => [{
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
    name: "organization_id",
    kind: "scalar",
    T: 9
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
    name: "anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }, {
    no: 13,
    name: "is_idp_synced",
    kind: "scalar",
    T: 8
  }, {
    no: 14,
    name: "slug",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetOrganizationGroupsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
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
  GetOrganizationGroupsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupsResponse", () => [{
    no: 1,
    name: "groups",
    kind: "message",
    T: OrganizationGroup,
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
  GetOrganizationGroupRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationGroupResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: OrganizationGroup
  }]),
  OrganizationGroupMember = proto3.makeMessageType("aiserver.v1.OrganizationGroupMember", () => [{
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
    name: "is_admin",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "monthly_spending_limit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "monthly_usage_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetOrganizationGroupMembersRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMembersRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "page_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "search_term",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "sort_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "sort_direction",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetOrganizationGroupMembersResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMembersResponse", () => [{
    no: 1,
    name: "members",
    kind: "message",
    T: OrganizationGroupMember,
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
  }]),
  UpdateOrganizationGroupMemberRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberRequest", () => [{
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
  UpdateOrganizationGroupMemberResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberResponse", () => [{
    no: 1,
    name: "member",
    kind: "message",
    T: OrganizationGroupMember
  }]),
  CreateOrganizationGroupRequest = proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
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
  }]),
  CreateOrganizationGroupScimMapping = proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupScimMapping", () => [{
    no: 1,
    name: "scim_directory_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scim_group_external_id",
    kind: "scalar",
    T: 9
  }]),
  CreateOrganizationGroupResponse = proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: OrganizationGroup
  }]),
  UpdateOrganizationGroupRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupRequest", () => [{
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
  }]),
  UpdateOrganizationGroupResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupResponse", () => [{
    no: 1,
    name: "group",
    kind: "message",
    T: OrganizationGroup
  }]),
  DeleteOrganizationGroupRequest = proto3.makeMessageType("aiserver.v1.DeleteOrganizationGroupRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  DeleteOrganizationGroupResponse = proto3.makeMessageType("aiserver.v1.DeleteOrganizationGroupResponse", []),
  GetOrganizationGroupAutorunSettingsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsRequest", () => [{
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
  GetOrganizationGroupAutorunSettingsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsResponse", () => [{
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
  UpdateOrganizationGroupAutorunSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsRequest", () => [{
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
    name: "auto_run_controls",
    kind: "message",
    T: AutoRunControls
  }]),
  UpdateOrganizationGroupAutorunSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsResponse", []),
  GetOrganizationGroupMcpSettingsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsRequest", () => [{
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
  GetOrganizationGroupMcpSettingsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsResponse", () => [{
    no: 1,
    name: "allowed_mcp_configuration",
    kind: "message",
    T: AllowedMCPConfiguration
  }]),
  UpdateOrganizationGroupMcpSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsRequest", () => [{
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
    name: "allowed_mcp_configuration",
    kind: "message",
    T: AllowedMCPConfiguration
  }]),
  UpdateOrganizationGroupMcpSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsResponse", []),
  ExportOrganizationGroupMcpAllowlistRequest = proto3.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistRequest", () => [{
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
  ExportOrganizationGroupMcpAllowlistResponse = proto3.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "file_json",
    kind: "scalar",
    T: 9
  }]),
  ExportTeamMcpAllowlistRequest = proto3.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  ExportTeamMcpAllowlistResponse = proto3.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistResponse", () => [{
    no: 1,
    name: "file_json",
    kind: "scalar",
    T: 9
  }]),
  McpAllowlistImportIssue = proto3.makeMessageType("aiserver.v1.McpAllowlistImportIssue", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  McpAllowlistImportRow = proto3.makeMessageType("aiserver.v1.McpAllowlistImportRow", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "list",
    kind: "enum",
    T: proto3.getEnumType(McpAllowlistImportList)
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(McpAllowlistImportRowStatus)
  }, {
    no: 4,
    name: "incoming",
    kind: "message",
    T: AllowedMCPServer
  }, {
    no: 5,
    name: "existing",
    kind: "message",
    T: AllowedMCPServer,
    opt: !0
  }, {
    no: 6,
    name: "existing_list",
    kind: "enum",
    T: proto3.getEnumType(McpAllowlistImportList)
  }]),
  McpAllowlistImportPlan = proto3.makeMessageType("aiserver.v1.McpAllowlistImportPlan", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: McpAllowlistImportRow,
    repeated: !0
  }, {
    no: 2,
    name: "base_fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_inherits_team_policy",
    kind: "scalar",
    T: 8
  }]),
  McpAllowlistImportResult = proto3.makeMessageType("aiserver.v1.McpAllowlistImportResult", () => [{
    no: 1,
    name: "issues",
    kind: "message",
    T: McpAllowlistImportIssue,
    repeated: !0
  }, {
    no: 2,
    name: "plan",
    kind: "message",
    T: McpAllowlistImportPlan
  }, {
    no: 3,
    name: "applied",
    kind: "scalar",
    T: 8
  }]),
  ImportOrganizationGroupMcpAllowlistRequest = proto3.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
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
  ImportOrganizationGroupMcpAllowlistResponse = proto3.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: McpAllowlistImportResult
  }]),
  ImportTeamMcpAllowlistRequest = proto3.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "file_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "base_fingerprint",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "use_file_row_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ImportTeamMcpAllowlistResponse = proto3.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: McpAllowlistImportResult
  }]),
  ResetOrganizationGroupAgentRunModeToAutoReviewRequest = proto3.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  ResetOrganizationGroupAgentRunModeToAutoReviewResponse = proto3.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewResponse", () => [{
    no: 1,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }]),
  GetOrganizationGroupModelAllowlistRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistRequest", () => [{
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
  GetOrganizationGroupModelAllowlistResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistResponse", () => [{
    no: 1,
    name: "model_allowlist",
    kind: "message",
    T: ModelAllowlist,
    opt: !0
  }]),
  UpdateOrganizationGroupModelAllowlistRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistRequest", () => [{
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
    name: "model_allowlist",
    kind: "message",
    T: ModelAllowlist,
    opt: !0
  }]),
  UpdateOrganizationGroupModelAllowlistResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistResponse", []),
  GetOrganizationGroupAutoReviewSettingsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsRequest", () => [{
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
  GetOrganizationGroupAutoReviewSettingsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsResponse", () => [{
    no: 1,
    name: "auto_review",
    kind: "message",
    T: AutoReviewInstructions
  }]),
  UpdateOrganizationGroupAutoReviewSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsRequest", () => [{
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
    name: "auto_review",
    kind: "message",
    T: AutoReviewInstructions
  }]),
  UpdateOrganizationGroupAutoReviewSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsResponse", []),
  GetOrganizationGroupSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsRequest", () => [{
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
  GetOrganizationGroupSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsResponse", () => [{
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
    name: "member_team_conflicts",
    kind: "message",
    T: SmartAutoMemberTeamConflict,
    repeated: !0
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
  UpdateOrganizationGroupSmartAutoSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsRequest", () => [{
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
  UpdateOrganizationGroupSmartAutoSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsResponse", []),
  CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest = proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse = proto3.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse", () => [{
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
  RequestOrganizationGroupAnthropicEfsRequest = proto3.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }]),
  RequestOrganizationGroupAnthropicEfsResponse = proto3.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }]),
  RequestOrganizationAnthropicEfsRequest = proto3.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  RequestOrganizationAnthropicEfsResponse = proto3.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }]),
  GetOrganizationAnthropicEfsStatusRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationAnthropicEfsStatusResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }, {
    no: 2,
    name: "can_request_anthropic_efs",
    kind: "scalar",
    T: 8
  }]),
  ReviewAnthropicEfsRequestInternalRequest = proto3.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalRequest", () => [{
    no: 1,
    name: "group_id",
    kind: "scalar",
    T: 3,
    oneof: "target"
  }, {
    no: 3,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    oneof: "target"
  }, {
    no: 2,
    name: "decision",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsReviewDecision)
  }]),
  ReviewAnthropicEfsRequestInternalResponse = proto3.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalResponse", () => [{
    no: 1,
    name: "anthropic_efs_status",
    kind: "enum",
    T: proto3.getEnumType(AnthropicEfsStatus)
  }]),
  AddOrganizationGroupMembersRequest = proto3.makeMessageType("aiserver.v1.AddOrganizationGroupMembersRequest", () => [{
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
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  AddOrganizationGroupMembersResponse = proto3.makeMessageType("aiserver.v1.AddOrganizationGroupMembersResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  RemoveOrganizationGroupMembersRequest = proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersRequest", () => [{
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
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  RemoveOrganizationGroupMembersResponse = proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }]),
  OrganizationGroupServiceAccountMember = proto3.makeMessageType("aiserver.v1.OrganizationGroupServiceAccountMember", () => [{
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
  GetOrganizationGroupServiceAccountMembersRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersRequest", () => [{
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
  GetOrganizationGroupServiceAccountMembersResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: OrganizationGroupServiceAccountMember,
    repeated: !0
  }]),
  OrganizationServiceAccount = proto3.makeMessageType("aiserver.v1.OrganizationServiceAccount", () => [{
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
  GetOrganizationServiceAccountsRequest = proto3.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsRequest", () => [{
    no: 1,
    name: "organization_id",
    kind: "scalar",
    T: 9
  }]),
  GetOrganizationServiceAccountsResponse = proto3.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsResponse", () => [{
    no: 1,
    name: "service_accounts",
    kind: "message",
    T: OrganizationServiceAccount,
    repeated: !0
  }]),
  AddOrganizationGroupServiceAccountsRequest = proto3.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsRequest", () => [{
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
  AddOrganizationGroupServiceAccountsResponse = proto3.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "added_count",
    kind: "scalar",
    T: 5
  }]),
  RemoveOrganizationGroupServiceAccountsRequest = proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsRequest", () => [{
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
  RemoveOrganizationGroupServiceAccountsResponse = proto3.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsResponse", () => [{
    no: 1,
    name: "removed_count",
    kind: "scalar",
    T: 5
  }])