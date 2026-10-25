Z9 = $e.makeMessageType("aiserver.v1.GetFullSelfDrivingUserSettingsResponse", () => [{
      no: 1,
      name: "default_mode",
      kind: "enum",
      T: $e.getEnumType(aC)
    }, {
      no: 2,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "globally_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "slack_notifications_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "fsd_slack_channel_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "default_model",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    e2 = $e.makeMessageType("aiserver.v1.UpdateFullSelfDrivingUserSettingsRequest", () => [{
      no: 1,
      name: "default_mode",
      kind: "enum",
      T: $e.getEnumType(aC),
      opt: !0
    }, {
      no: 2,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "globally_disabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "slack_notifications_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 6,
      name: "fsd_slack_channel_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "default_model",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    a2 = $e.makeMessageType("aiserver.v1.UpdateFullSelfDrivingUserSettingsResponse", () => [{
      no: 1,
      name: "default_mode",
      kind: "enum",
      T: $e.getEnumType(aC)
    }, {
      no: 2,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "globally_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "slack_notifications_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "fsd_slack_channel_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "default_model",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    n2 = $e.makeMessageType("aiserver.v1.FullSelfDrivingRepoSetting", () => [{
      no: 1,
      name: "scm_provider",
      kind: "enum",
      T: $e.getEnumType(vb)
    }, {
      no: 2,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    s2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingRepoSettingsRequest", []),
    o2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingRepoSettingsResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: n2,
      repeated: !0
    }]),
    r2 = $e.makeMessageType("aiserver.v1.SetFullSelfDrivingRepoEnabledRequest", () => [{
      no: 1,
      name: "scm_provider",
      kind: "enum",
      T: $e.getEnumType(vb)
    }, {
      no: 2,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    t2 = $e.makeMessageType("aiserver.v1.SetFullSelfDrivingRepoEnabledResponse", () => [{
      no: 1,
      name: "repo",
      kind: "message",
      T: n2
    }]),
    i2 = $e.makeMessageType("aiserver.v1.FullSelfDrivingTeamSettings", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "default_mode",
      kind: "enum",
      T: $e.getEnumType(aC)
    }, {
      no: 3,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "globally_disabled",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8
    }]),
    m2 = $e.makeMessageType("aiserver.v1.GetFullSelfDrivingTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    l2 = $e.makeMessageType("aiserver.v1.GetFullSelfDrivingTeamSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: i2
    }]),
    d2 = $e.makeMessageType("aiserver.v1.UpdateFullSelfDrivingTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "default_mode",
      kind: "enum",
      T: $e.getEnumType(aC),
      opt: !0
    }, {
      no: 3,
      name: "only_cloud_agent_prs",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "globally_disabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "auto_create_on_first_pr_push",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    c2 = $e.makeMessageType("aiserver.v1.UpdateFullSelfDrivingTeamSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: i2
    }]),
    T2 = $e.makeMessageType("aiserver.v1.FullSelfDrivingTeamRepoSetting", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "scm_provider",
      kind: "enum",
      T: $e.getEnumType(vb)
    }, {
      no: 3,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    p2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamRepoSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    _2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamRepoSettingsResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: T2,
      repeated: !0
    }]),
    k2 = $e.makeMessageType("aiserver.v1.SetFullSelfDrivingTeamRepoEnabledRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "scm_provider",
      kind: "enum",
      T: $e.getEnumType(vb)
    }, {
      no: 3,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    u2 = $e.makeMessageType("aiserver.v1.SetFullSelfDrivingTeamRepoEnabledResponse", () => [{
      no: 1,
      name: "repo",
      kind: "message",
      T: T2
    }]),
    g2 = $e.makeMessageType("aiserver.v1.FullSelfDrivingActiveAgent", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "pull_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(aC)
    }, {
      no: 7,
      name: "owner_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "owner_display_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "owner_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "mergeable_state",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "is_mergeable",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 12,
      name: "visible_findings_count",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 13,
      name: "latest_status_update",
      kind: "message",
      T: E2,
      opt: !0
    }, {
      no: 14,
      name: "pr_title",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    E2 = $e.makeMessageType("aiserver.v1.FullSelfDrivingStatusUpdate", () => [{
      no: 1,
      name: "state",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "loading_messages",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "updated_at",
      kind: "message",
      T: Mn
    }]),
    v2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingActiveAgentsRequest", () => [{
      no: 1,
      name: "search_query",
      kind: "scalar",
      T: 9,
      opt: !0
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
      name: "archived",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "status_visual",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    y2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingActiveAgentsResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: g2,
      repeated: !0
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5
    }]),
    S2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamActiveAgentsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "search_query",
      kind: "scalar",
      T: 9,
      opt: !0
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
      name: "archived",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    R2 = $e.makeMessageType("aiserver.v1.ListFullSelfDrivingTeamActiveAgentsResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: g2,
      repeated: !0
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5
    }]),
    I2 = $e.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrConfigRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(aC),
      opt: !0
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    N2 = $e.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrConfigResponse", () => [{
      no: 1,
      name: "agent",
      kind: "message",
      T: g2
    }]),
    f2 = $e.makeMessageType("aiserver.v1.GetBugBotProUserSettingsRequest", []),
    O2 = $e.makeMessageType("aiserver.v1.GetBugBotProUserSettingsResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "bugbot_was_enabled_in_this_billing_cycle",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "bugbot_usage_tier",
      kind: "enum",
      T: $e.getEnumType(iU)
    }, {
      no: 4,
      name: "bugbot_billing_mode",
      kind: "enum",
      T: $e.getEnumType(mU)
    }, {
      no: 5,
      name: "can_migrate_to_usage_based",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "seat_license_count",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "bugbot_usage_based_on_enable",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "bugbot_migration_credit_already_granted",
      kind: "scalar",
      T: 8
    }]),
    h2 = $e.makeMessageType("aiserver.v1.UpdateBugBotProUserSettingsRequest", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]),
    A2 = $e.makeMessageType("aiserver.v1.UpdateBugBotProUserSettingsResponse", []),
    M2 = $e.makeMessageType("aiserver.v1.MigrateBugBotProUserToUsageBasedBillingRequest", () => [{
      no: 1,
      name: "keep_high_effort_default",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    C2 = $e.makeMessageType("aiserver.v1.MigrateBugBotProUserToUsageBasedBillingResponse", []),
    b2 = $e.makeMessageType("aiserver.v1.GetGlassEarlyPreviewEnrollmentRequest", []),
    U2 = $e.makeMessageType("aiserver.v1.GetGlassEarlyPreviewEnrollmentResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "enterprise_glass_self_enroll_eligible",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "glass_access_granted",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    P2 = $e.makeMessageType("aiserver.v1.EnrollInGlassEarlyPreviewRequest", []),
    D2 = $e.makeMessageType("aiserver.v1.EnrollInGlassEarlyPreviewResponse", []),
    L2 = $e.makeMessageType("aiserver.v1.UnenrollFromGlassEarlyPreviewRequest", []),
    G2 = $e.makeMessageType("aiserver.v1.UnenrollFromGlassEarlyPreviewResponse", []),
    w2 = $e.makeMessageType("aiserver.v1.RecordBugbotDeeplinkEventRequest", () => [{
      no: 1,
      name: "bug_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "event",
      kind: "enum",
      T: $e.getEnumType(F2)
    }, {
      no: 3,
      name: "comment_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    F2 = $e.makeEnum("aiserver.v1.RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [{
      no: 0,
      name: "BUGBOT_DEEPLINK_EVENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "BUGBOT_DEEPLINK_EVENT_CLICKED",
      localName: "CLICKED"
    }, {
      no: 2,
      name: "BUGBOT_DEEPLINK_EVENT_HANDLED_DIALOG_SHOWN",
      localName: "HANDLED_DIALOG_SHOWN"
    }, {
      no: 3,
      name: "BUGBOT_DEEPLINK_EVENT_HANDLED_CHAT_CREATED",
      localName: "HANDLED_CHAT_CREATED"
    }, {
      no: 4,
      name: "BUGBOT_DEEPLINK_EVENT_ERROR",
      localName: "ERROR"
    }, {
      no: 5,
      name: "BUGBOT_DEEPLINK_EVENT_HANDLED_FIX_IN_WEB",
      localName: "HANDLED_FIX_IN_WEB"
    }]),
    B2 = $e.makeMessageType("aiserver.v1.RecordBugbotDeeplinkEventResponse", []),
    q2 = $e.makeMessageType("aiserver.v1.GetFilteredUsageEventsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "start_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 3,
      name: "end_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 5,
      name: "model_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "page",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "page_size",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 8,
      name: "service_account_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "cloud_agent_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "automation_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "automation_managed_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "client_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    x2 = $e.makeMessageType("aiserver.v1.GetFilteredUsageEventsResponse", () => [{
      no: 1,
      name: "usage_events",
      kind: "message",
      T: wh,
      repeated: !0
    }, {
      no: 2,
      name: "total_usage_events_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "usage_events_display",
      kind: "message",
      T: Fh,
      repeated: !0
    }]),
    V2 = $e.makeMessageType("aiserver.v1.GetAggregatedUsageEventsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "start_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 3,
      name: "end_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "user_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    K2 = $e.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse", () => [{
      no: 1,
      name: "aggregations",
      kind: "message",
      T: Y2,
      repeated: !0
    }, {
      no: 2,
      name: "total_input_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "total_output_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "total_cache_write_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "total_cache_read_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "total_cost_cents",
      kind: "scalar",
      T: 1
    }, {
      no: 7,
      name: "percent_of_burst_used",
      kind: "scalar",
      T: 1
    }, {
      no: 8,
      name: "total_request_cost",
      kind: "scalar",
      T: 1,
      opt: !0
    }]),
    Y2 = $e.makeMessageType("aiserver.v1.GetAggregatedUsageEventsResponse.ModelUsageAggregation", () => [{
      no: 1,
      name: "model_intent",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "input_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "output_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "cache_write_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "cache_read_tokens",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "total_cents",
      kind: "scalar",
      T: 1
    }, {
      no: 7,
      name: "request_cost",
      kind: "scalar",
      T: 1,
      opt: !0
    }, {
      no: 8,
      name: "tier",
      kind: "scalar",
      T: 5,
      opt: !0
    }], {
      localName: "GetAggregatedUsageEventsResponse_ModelUsageAggregation"
    }),
    j2 = $e.makeMessageType("aiserver.v1.GetAuditLogsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "start_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 3,
      name: "end_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "event_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "search",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "page",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "page_size",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 8,
      name: "application_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    W2 = $e.makeMessageType("aiserver.v1.GetAuditLogsResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: e3,
      repeated: !0
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5
    }]),
    H2 = $e.makeMessageType("aiserver.v1.TeamDataExportArchive", () => [{
      no: 1,
      name: "task_handle",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "size_bytes",
      kind: "scalar",
      T: 3
    }]),
    J2 = $e.makeMessageType("aiserver.v1.ListTeamDataExportsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    z2 = $e.makeMessageType("aiserver.v1.ListTeamDataExportsResponse", () => [{
      no: 1,
      name: "archives",
      kind: "message",
      T: H2,
      repeated: !0
    }]),
    X2 = $e.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "task_handle",
      kind: "scalar",
      T: 9
    }]),
    $2 = $e.makeMessageType("aiserver.v1.CreateTeamDataExportDownloadUrlResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3
    }]),
    Q2 = $e.makeMessageType("aiserver.v1.GetOrganizationAuditLogsRequest", () => [{
      no: 1,
      name: "organization_id",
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
      name: "start_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 4,
      name: "end_date",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 5,
      name: "event_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "search",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "page",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 8,
      name: "page_size",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "application_type",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Z2 = $e.makeMessageType("aiserver.v1.GetOrganizationAuditLogsResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: e3,
      repeated: !0
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5
    }]),
    e3 = $e.makeMessageType("aiserver.v1.AuditLogEvent", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "created_at",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "event_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "timestamp",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "ghost_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "team_id",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "ip_address",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "user_email",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "event_type",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "event_data",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "org_id",
      kind: "scalar",
      T: 9
    }, {
      no: 14,
      name: "application_type",
      kind: "scalar",
      T: 9
    }]),
    a3 = $e.makeMessageType("aiserver.v1.RevokeTeamInviteLinkRequest", () => [{
      no: 1,
      name: "invite_code",
      kind: "scalar",
      T: 9
    }]),
    n3 = $e.makeMessageType("aiserver.v1.RevokeTeamInviteLinkResponse", []),
    s3 = $e.makeMessageType("aiserver.v1.ListTeamInviteLinksRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    o3 = $e.makeMessageType("aiserver.v1.InviteLinkInfo", () => [{
      no: 1,
      name: "invite_link",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "valid_until",
      kind: "scalar",
      T: 3
    }]),
    r3 = $e.makeMessageType("aiserver.v1.ListTeamInviteLinksResponse", () => [{
      no: 1,
      name: "invite_links",
      kind: "message",
      T: o3,
      repeated: !0
    }]),
    t3 = $e.makeMessageType("aiserver.v1.TeamPendingInvite", () => [{
      no: 1,
      name: "invite_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "email",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "role",
      kind: "enum",
      T: $e.getEnumType(ZC)
    }, {
      no: 4,
      name: "billing_tier",
      kind: "enum",
      T: $e.getEnumType(eb),
      opt: !0
    }, {
      no: 5,
      name: "invited_by_email",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 7,
      name: "expires_at",
      kind: "scalar",
      T: 3
    }, {
      no: 8,
      name: "purchase_state",
      kind: "enum",
      T: $e.getEnumType(lU)
    }, {
      no: 9,
      name: "purchase_attempt",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 10,
      name: "can_resend",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "recipient_joined",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "merged_seat_tier",
      kind: "enum",
      T: $e.getEnumType(ab),
      opt: !0
    }]),
    i3 = $e.makeMessageType("aiserver.v1.ListTeamPendingInvitesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    m3 = $e.makeMessageType("aiserver.v1.ListTeamPendingInvitesResponse", () => [{
      no: 1,
      name: "invites",
      kind: "message",
      T: t3,
      repeated: !0
    }, {
      no: 2,
      name: "membership_managed",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "truncated",
      kind: "scalar",
      T: 8
    }]),
    l3 = $e.makeMessageType("aiserver.v1.RevokeTeamPendingInviteRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "invite_id",
      kind: "scalar",
      T: 9
    }]),
    d3 = $e.makeMessageType("aiserver.v1.RevokeTeamPendingInviteResponse", []),
    c3 = $e.makeMessageType("aiserver.v1.ResendTeamPendingInviteRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "invite_id",
      kind: "scalar",
      T: 9
    }]),
    T3 = $e.makeMessageType("aiserver.v1.ResendTeamPendingInviteResponse", () => [{
      no: 1,
      name: "expires_at",
      kind: "scalar",
      T: 3
    }]),
    p3 = $e.makeMessageType("aiserver.v1.UpdateUserNameRequest", () => [{
      no: 1,
      name: "first_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "last_name",
      kind: "scalar",
      T: 9
    }]),
    _3 = $e.makeMessageType("aiserver.v1.UpdateUserNameResponse", []),
    k3 = $e.makeMessageType("aiserver.v1.UploadUserProfilePictureRequest", () => [{
      no: 1,
      name: "content_type",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "bytes",
      kind: "scalar",
      T: 12
    }]),
    u3 = $e.makeMessageType("aiserver.v1.UploadUserProfilePictureResponse", () => [{
      no: 1,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9
    }]),
    g3 = $e.makeMessageType("aiserver.v1.UpdateUserProfilePictureRequest", () => [{
      no: 1,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    E3 = $e.makeMessageType("aiserver.v1.UpdateUserProfilePictureResponse", () => [{
      no: 1,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    v3 = $e.makeMessageType("aiserver.v1.ListInvoicesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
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
      name: "status",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    y3 = $e.makeMessageType("aiserver.v1.InvoiceInfo", () => [{
      no: 1,
      name: "invoice_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "date",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "amount_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "currency",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "hosted_invoice_url",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "refund_amount",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "is_mid_month_invoice",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "invoice_pdf_url",
      kind: "scalar",
      T: 9
    }]),
    S3 = $e.makeMessageType("aiserver.v1.ListInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: y3,
      repeated: !0
    }, {
      no: 2,
      name: "total",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "total_pages",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "has_more",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    R3 = $e.makeMessageType("aiserver.v1.ListUnifiedInvoicesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    I3 = $e.makeMessageType("aiserver.v1.UnifiedInvoice", () => [{
      no: 1,
      name: "invoice_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "invoice_reference",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(dU)
    }, {
      no: 4,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(cU)
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(TU)
    }, {
      no: 6,
      name: "issued_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 7,
      name: "period_start_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 8,
      name: "period_end_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 9,
      name: "amount_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 10,
      name: "currency",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "pdf_url",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "pdf_asset_key",
      kind: "scalar",
      T: 9
    }]),
    N3 = $e.makeMessageType("aiserver.v1.ListUnifiedInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: I3,
      repeated: !0
    }, {
      no: 2,
      name: "unavailable_sources",
      kind: "enum",
      T: $e.getEnumType(TU),
      repeated: !0
    }]),
    f3 = $e.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesRequest", []),
    O3 = $e.makeMessageType("aiserver.v1.ListBlockingCheckoutInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: y3,
      repeated: !0
    }]),
    h3 = $e.makeMessageType("aiserver.v1.ListPayableTeamInvoicesRequest", []),
    A3 = $e.makeMessageType("aiserver.v1.PayableTeamInvoices", () => [{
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
      name: "subscription_status",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "invoices",
      kind: "message",
      T: y3,
      repeated: !0
    }]),
    M3 = $e.makeMessageType("aiserver.v1.ListPayableTeamInvoicesResponse", () => [{
      no: 1,
      name: "teams",
      kind: "message",
      T: A3,
      repeated: !0
    }]),
    C3 = $e.makeMessageType("aiserver.v1.GetUserPrivacyModeRequest", () => [{
      no: 1,
      name: "inferred_privacy_mode",
      kind: "enum",
      T: $e.getEnumType(Ro)
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    b3 = $e.makeMessageType("aiserver.v1.GetUserPrivacyModeResponse", () => [{
      no: 1,
      name: "privacy_mode",
      kind: "enum",
      T: $e.getEnumType(Ro)
    }, {
      no: 2,
      name: "hours_remaining_in_grace_period",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "is_enforced_by_team",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "is_not_migrated_to_server_source_of_truth",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "partner_data_share",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "has_acknowledged_grace_period_disclaimer",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "account_privacy_mode",
      kind: "enum",
      T: $e.getEnumType(Ro),
      opt: !0
    }]),
    U3 = $e.makeMessageType("aiserver.v1.SetUserPrivacyModeRequest", () => [{
      no: 1,
      name: "privacy_mode",
      kind: "enum",
      T: $e.getEnumType(Ro)
    }]),
    P3 = $e.makeMessageType("aiserver.v1.SetUserPrivacyModeResponse", []),
    D3 = $e.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerRequest", []),
    L3 = $e.makeMessageType("aiserver.v1.WebAcknowledgeGracePeriodDisclaimerResponse", []),
    G3 = $e.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodRequest", []),
    w3 = $e.makeMessageType("aiserver.v1.SkipPrivacyModeGracePeriodResponse", []),
    F3 = $e.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationRequest", []),
    B3 = $e.makeMessageType("aiserver.v1.NeedsPrivacyModeMigrationResponse", () => [{
      no: 1,
      name: "needs_migration",
      kind: "scalar",
      T: 8
    }]),
    q3 = $e.makeMessageType("aiserver.v1.GetRemainingRefundsRequest", []),
    x3 = $e.makeMessageType("aiserver.v1.GetRemainingRefundsResponse", () => [{
      no: 1,
      name: "remaining_refunds",
      kind: "scalar",
      T: 5
    }]),
    V3 = $e.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "service_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "service_account_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    K3 = $e.makeMessageType("aiserver.v1.GetServiceAccountSpendLimitResponse", () => [{
      no: 1,
      name: "spend_limit_cents",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "current_spend_cents",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "is_in_free_trial",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "free_trial_expires_at",
      kind: "scalar",
      T: 3,
      opt: !0
    }]),
    Y3 = $e.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "service_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "spend_limit_cents",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "service_account_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "clear_spend_limit",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    j3 = $e.makeMessageType("aiserver.v1.SetServiceAccountSpendLimitResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]),
    W3 = $e.makeMessageType("aiserver.v1.SetUserHardLimitRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "hard_limit_dollars",
      kind: "scalar",
      T: 5
    }]),
    H3 = $e.makeMessageType("aiserver.v1.SetUserHardLimitResponse", [])