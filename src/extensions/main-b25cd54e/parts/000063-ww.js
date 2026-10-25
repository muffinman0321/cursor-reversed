ww = $e.makeMessageType("aiserver.v1.OrganizationGroupMember", () => [{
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
    Fw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupMembersRequest", () => [{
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
    Bw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupMembersResponse", () => [{
      no: 1,
      name: "members",
      kind: "message",
      T: ww,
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
    qw = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberRequest", () => [{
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
    xw = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupMemberResponse", () => [{
      no: 1,
      name: "member",
      kind: "message",
      T: ww
    }]),
    Vw = $e.makeMessageType("aiserver.v1.CreateOrganizationGroupRequest", () => [{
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
      T: Kw,
      opt: !0
    }]),
    Kw = $e.makeMessageType("aiserver.v1.CreateOrganizationGroupScimMapping", () => [{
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
    Yw = $e.makeMessageType("aiserver.v1.CreateOrganizationGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: Uw
    }]),
    jw = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupRequest", () => [{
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
      T: $e.getEnumType(wC)
    }]),
    Ww = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: Uw
    }]),
    Hw = $e.makeMessageType("aiserver.v1.DeleteOrganizationGroupRequest", () => [{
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
    Jw = $e.makeMessageType("aiserver.v1.DeleteOrganizationGroupResponse", []),
    zw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsRequest", () => [{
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
    Xw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupAutorunSettingsResponse", () => [{
      no: 1,
      name: "auto_run_controls",
      kind: "message",
      T: $J
    }, {
      no: 2,
      name: "auto_review_run_mode_reset",
      kind: "message",
      T: a$
    }]),
    $w = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsRequest", () => [{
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
      T: $J
    }]),
    Qw = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutorunSettingsResponse", []),
    Zw = $e.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsRequest", () => [{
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
    eF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupMcpSettingsResponse", () => [{
      no: 1,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: az
    }]),
    aF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsRequest", () => [{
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
      T: az
    }]),
    nF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupMcpSettingsResponse", []),
    sF = $e.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistRequest", () => [{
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
    oF = $e.makeMessageType("aiserver.v1.ExportOrganizationGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "file_json",
      kind: "scalar",
      T: 9
    }]),
    rF = $e.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    tF = $e.makeMessageType("aiserver.v1.ExportTeamMcpAllowlistResponse", () => [{
      no: 1,
      name: "file_json",
      kind: "scalar",
      T: 9
    }]),
    iF = $e.makeMessageType("aiserver.v1.McpAllowlistImportIssue", () => [{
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
    mF = $e.makeMessageType("aiserver.v1.McpAllowlistImportRow", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "list",
      kind: "enum",
      T: $e.getEnumType(FC)
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(BC)
    }, {
      no: 4,
      name: "incoming",
      kind: "message",
      T: ez
    }, {
      no: 5,
      name: "existing",
      kind: "message",
      T: ez,
      opt: !0
    }, {
      no: 6,
      name: "existing_list",
      kind: "enum",
      T: $e.getEnumType(FC)
    }]),
    lF = $e.makeMessageType("aiserver.v1.McpAllowlistImportPlan", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: mF,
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
    dF = $e.makeMessageType("aiserver.v1.McpAllowlistImportResult", () => [{
      no: 1,
      name: "issues",
      kind: "message",
      T: iF,
      repeated: !0
    }, {
      no: 2,
      name: "plan",
      kind: "message",
      T: lF
    }, {
      no: 3,
      name: "applied",
      kind: "scalar",
      T: 8
    }]),
    cF = $e.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistRequest", () => [{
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
    TF = $e.makeMessageType("aiserver.v1.ImportOrganizationGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: dF
    }]),
    pF = $e.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistRequest", () => [{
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
    _F = $e.makeMessageType("aiserver.v1.ImportTeamMcpAllowlistResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: dF
    }]),
    kF = $e.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewRequest", () => [{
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
    uF = $e.makeMessageType("aiserver.v1.ResetOrganizationGroupAgentRunModeToAutoReviewResponse", () => [{
      no: 1,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3
    }]),
    gF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistRequest", () => [{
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
    EF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupModelAllowlistResponse", () => [{
      no: 1,
      name: "model_allowlist",
      kind: "message",
      T: bX,
      opt: !0
    }]),
    vF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistRequest", () => [{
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
      T: bX,
      opt: !0
    }]),
    yF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupModelAllowlistResponse", []),
    SF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsRequest", () => [{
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
    RF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupAutoReviewSettingsResponse", () => [{
      no: 1,
      name: "auto_review",
      kind: "message",
      T: QJ
    }]),
    IF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsRequest", () => [{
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
      T: QJ
    }]),
    NF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupAutoReviewSettingsResponse", []),
    fF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsRequest", () => [{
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
    OF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupSmartAutoSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: hse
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
      T: Pse,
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
    hF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsRequest", () => [{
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
      T: hse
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
    AF = $e.makeMessageType("aiserver.v1.UpdateOrganizationGroupSmartAutoSettingsResponse", []),
    MF = $e.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest", () => [{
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
    CF = $e.makeMessageType("aiserver.v1.CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse", () => [{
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
    bF = $e.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsRequest", () => [{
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
    UF = $e.makeMessageType("aiserver.v1.RequestOrganizationGroupAnthropicEfsResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: $e.getEnumType(GC)
    }]),
    PF = $e.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    DF = $e.makeMessageType("aiserver.v1.RequestOrganizationAnthropicEfsResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: $e.getEnumType(GC)
    }]),
    LF = $e.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    GF = $e.makeMessageType("aiserver.v1.GetOrganizationAnthropicEfsStatusResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: $e.getEnumType(GC)
    }, {
      no: 2,
      name: "can_request_anthropic_efs",
      kind: "scalar",
      T: 8
    }]),
    wF = $e.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalRequest", () => [{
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
      T: $e.getEnumType(qC)
    }]),
    FF = $e.makeMessageType("aiserver.v1.ReviewAnthropicEfsRequestInternalResponse", () => [{
      no: 1,
      name: "anthropic_efs_status",
      kind: "enum",
      T: $e.getEnumType(GC)
    }]),
    BF = $e.makeMessageType("aiserver.v1.AddOrganizationGroupMembersRequest", () => [{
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
    qF = $e.makeMessageType("aiserver.v1.AddOrganizationGroupMembersResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5
    }]),
    xF = $e.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersRequest", () => [{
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
    VF = $e.makeMessageType("aiserver.v1.RemoveOrganizationGroupMembersResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5
    }]),
    KF = $e.makeMessageType("aiserver.v1.OrganizationGroupServiceAccountMember", () => [{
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
    YF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersRequest", () => [{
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
    jF = $e.makeMessageType("aiserver.v1.GetOrganizationGroupServiceAccountMembersResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: KF,
      repeated: !0
    }]),
    WF = $e.makeMessageType("aiserver.v1.OrganizationServiceAccount", () => [{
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
    HF = $e.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9
    }]),
    JF = $e.makeMessageType("aiserver.v1.GetOrganizationServiceAccountsResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: WF,
      repeated: !0
    }]),
    zF = $e.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsRequest", () => [{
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
    XF = $e.makeMessageType("aiserver.v1.AddOrganizationGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5
    }]),
    $F = $e.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsRequest", () => [{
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
    QF = $e.makeMessageType("aiserver.v1.RemoveOrganizationGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5
    }]),
    ZF = $e.makeMessageType("aiserver.v1.TeamGroup", () => [{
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
      T: $e.getEnumType(LC),
      opt: !0
    }, {
      no: 11,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(wC)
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
      T: $e.getEnumType(GC)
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
    eB = $e.makeMessageType("aiserver.v1.GetTeamGroupsRequest", () => [{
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
    aB = $e.makeMessageType("aiserver.v1.GetTeamGroupsResponse", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: ZF,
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
    nB = $e.makeMessageType("aiserver.v1.GetTeamGroupRequest", () => [{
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
    sB = $e.makeMessageType("aiserver.v1.GetTeamGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: ZF
    }]),
    oB = $e.makeMessageType("aiserver.v1.TeamGroupMember", () => [{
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
    rB = $e.makeMessageType("aiserver.v1.GetTeamGroupMembersRequest", () => [{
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
    tB = $e.makeMessageType("aiserver.v1.GetTeamGroupMembersResponse", () => [{
      no: 1,
      name: "members",
      kind: "message",
      T: oB,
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
    iB = $e.makeMessageType("aiserver.v1.CreateTeamGroupRequest", () => [{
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
      T: Kw,
      opt: !0
    }, {
      no: 4,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(wC)
    }]),
    mB = $e.makeMessageType("aiserver.v1.CreateTeamGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: ZF
    }]),
    lB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupRequest", () => [{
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
      T: $e.getEnumType(wC)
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
    dB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupResponse", () => [{
      no: 1,
      name: "group",
      kind: "message",
      T: ZF
    }]),
    cB = $e.makeMessageType("aiserver.v1.DeleteTeamGroupRequest", () => [{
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
    TB = $e.makeMessageType("aiserver.v1.DeleteTeamGroupResponse", []),
    pB = $e.makeMessageType("aiserver.v1.AddTeamGroupMembersRequest", () => [{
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
    _B = $e.makeMessageType("aiserver.v1.AddTeamGroupMembersResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5
    }]),
    kB = $e.makeMessageType("aiserver.v1.RemoveTeamGroupMembersRequest", () => [{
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
    uB = $e.makeMessageType("aiserver.v1.RemoveTeamGroupMembersResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5
    }]),
    gB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupMemberRequest", () => [{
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
    EB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupMemberResponse", () => [{
      no: 1,
      name: "member",
      kind: "message",
      T: oB
    }]),
    vB = $e.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsRequest", () => [{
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
    yB = $e.makeMessageType("aiserver.v1.GetTeamGroupAutorunSettingsResponse", () => [{
      no: 1,
      name: "auto_run_controls",
      kind: "message",
      T: $J
    }, {
      no: 2,
      name: "auto_review_run_mode_reset",
      kind: "message",
      T: a$
    }]),
    SB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsRequest", () => [{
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
      T: $J
    }]),
    RB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupAutorunSettingsResponse", []),
    IB = $e.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsRequest", () => [{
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
    NB = $e.makeMessageType("aiserver.v1.GetTeamGroupMcpSettingsResponse", () => [{
      no: 1,
      name: "allowed_mcp_configuration",
      kind: "message",
      T: az
    }]),
    fB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsRequest", () => [{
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
      T: az
    }]),
    OB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupMcpSettingsResponse", []),
    hB = $e.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsRequest", () => [{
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
    AB = $e.makeMessageType("aiserver.v1.ListBuiltinMcpServerToolsResponse", () => [{
      no: 1,
      name: "tools",
      kind: "message",
      T: Am,
      repeated: !0
    }]),
    MB = $e.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistRequest", () => [{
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
    CB = $e.makeMessageType("aiserver.v1.ExportTeamGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "file_json",
      kind: "scalar",
      T: 9
    }]),
    bB = $e.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistRequest", () => [{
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
    UB = $e.makeMessageType("aiserver.v1.ImportTeamGroupMcpAllowlistResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: dF
    }]),
    PB = $e.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewRequest", () => [{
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
    DB = $e.makeMessageType("aiserver.v1.ResetTeamGroupAgentRunModeToAutoReviewResponse", () => [{
      no: 1,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3
    }]),
    LB = $e.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistRequest", () => [{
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
    GB = $e.makeMessageType("aiserver.v1.GetTeamGroupModelAllowlistResponse", () => [{
      no: 1,
      name: "model_allowlist",
      kind: "message",
      T: bX,
      opt: !0
    }]),
    wB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistRequest", () => [{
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
      T: bX,
      opt: !0
    }]),
    FB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupModelAllowlistResponse", []),
    BB = $e.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsRequest", () => [{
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
    qB = $e.makeMessageType("aiserver.v1.GetTeamGroupAutoReviewSettingsResponse", () => [{
      no: 1,
      name: "auto_review",
      kind: "message",
      T: QJ
    }]),
    xB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsRequest", () => [{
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
      T: QJ
    }]),
    VB = $e.makeMessageType("aiserver.v1.UpdateTeamGroupAutoReviewSettingsResponse", []),
    KB = $e.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    YB = $e.makeMessageType("aiserver.v1.GetTeamSandNetworkSettingsResponse", () => [{
      no: 1,
      name: "sand_network_controls",
      kind: "message",
      T: Xz
    }]),
    jB = $e.makeMessageType("aiserver.v1.GetTeamGrokBotTrialRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    WB = $e.makeMessageType("aiserver.v1.GetTeamGrokBotTrialResponse", () => [{
      no: 1,
      name: "active",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "expires_at",
      kind: "message",
      T: Mn
    }]),
    HB = $e.makeMessageType("aiserver.v1.TeamGrokBotAdminAgentFilter", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(JB)
    }, {
      no: 2,
      name: "shareability",
      kind: "enum",
      T: $e.getEnumType(zB)
    }, {
      no: 3,
      name: "owner_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(XB)
    }, {
      no: 5,
      name: "name_query",
      kind: "scalar",
      T: 9
    }])