Bw = $e.makeMessageType("aiserver.v1.TeamEnvironment", () => [{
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
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "environment_json",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "created_by_user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 7,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 8,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Gw = $e.makeMessageType("aiserver.v1.ListTeamEnvironmentsResponse", () => [{
      no: 1,
      name: "environments",
      kind: "message",
      T: Bw,
      repeated: !0
    }, {
      no: 2,
      name: "has_environments_hidden_by_repo_access",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "has_any_team_environment",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    xw = $e.makeMessageType("aiserver.v1.ListEnvironmentsRequest", () => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "page_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "search_query",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "include_environment_json",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "repository_scope_repo_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "include_repository_scope_environments",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "include_environments_without_repo_access",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 9,
      name: "filter_repo_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Vw = $e.makeMessageType("aiserver.v1.LogicalEnvironment", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(kM)
    }, {
      no: 5,
      name: "owning_team",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 6,
      name: "owning_user",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "repo_config",
      kind: "message",
      T: QU,
      opt: !0
    }, {
      no: 8,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 9,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 10,
      name: "environment_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "latest_environment_version_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "ineligibility_reason",
      kind: "enum",
      T: $e.getEnumType(uM),
      opt: !0
    }, {
      no: 13,
      name: "ineligible_repo_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    qw = $e.makeMessageType("aiserver.v1.ListEnvironmentsResponse", () => [{
      no: 1,
      name: "environments",
      kind: "message",
      T: Vw,
      repeated: !0
    }, {
      no: 2,
      name: "dashboard_scope_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "has_more",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "next_page_token",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Yw = $e.makeMessageType("aiserver.v1.GetEnvironmentRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "include_environment_json",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Jw = $e.makeMessageType("aiserver.v1.GetEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: Vw,
      opt: !0
    }]),
    Kw = $e.makeMessageType("aiserver.v1.RenameEnvironmentRequest", () => [{
      no: 1,
      name: "public_id",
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
      name: "write_source",
      kind: "enum",
      T: $e.getEnumType(_M),
      opt: !0
    }]),
    Ww = $e.makeMessageType("aiserver.v1.RenameEnvironmentResponse", []),
    jw = $e.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    Hw = $e.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginResponse", () => [{
      no: 1,
      name: "new_environment_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5
    }]),
    Xw = $e.makeMessageType("aiserver.v1.DuplicateEnvironmentRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $w = $e.makeMessageType("aiserver.v1.DuplicateEnvironmentResponse", () => [{
      no: 1,
      name: "new_environment_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5
    }]),
    Qw = $e.makeMessageType("aiserver.v1.EnvironmentBuildRepoCommit", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "commit_hash_hex",
      kind: "scalar",
      T: 9
    }]),
    zw = $e.makeMessageType("aiserver.v1.EnvironmentBuildRow", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(gM)
    }, {
      no: 4,
      name: "trigger_type",
      kind: "enum",
      T: $e.getEnumType(EM)
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(vM)
    }, {
      no: 6,
      name: "failure_type",
      kind: "enum",
      T: $e.getEnumType(NM),
      opt: !0
    }, {
      no: 7,
      name: "environment_version_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 8,
      name: "user_facing_snapshot_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 10,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 11,
      name: "completed_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 12,
      name: "is_draft",
      kind: "scalar",
      T: 8
    }, {
      no: 13,
      name: "has_ref_overrides",
      kind: "scalar",
      T: 8
    }, {
      no: 14,
      name: "requested_refs",
      kind: "message",
      T: zU,
      repeated: !0
    }, {
      no: 15,
      name: "repo_commits",
      kind: "message",
      T: Qw,
      repeated: !0
    }, {
      no: 16,
      name: "created_by_display",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 17,
      name: "will_adopt_environment_settings_on_activate",
      kind: "scalar",
      T: 8
    }, {
      no: 18,
      name: "source_bc_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 19,
      name: "failure_code",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 20,
      name: "snapshot_reap_state",
      kind: "enum",
      T: $e.getEnumType(fM)
    }]),
    Zw = $e.makeMessageType("aiserver.v1.EnvironmentBuildsCursor", () => [{
      no: 1,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "build_id",
      kind: "scalar",
      T: 9
    }]),
    eB = $e.makeMessageType("aiserver.v1.ListEnvironmentBuildsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cursor",
      kind: "message",
      T: Zw,
      opt: !0
    }]),
    aB = $e.makeMessageType("aiserver.v1.ListEnvironmentBuildsResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: zw,
      repeated: !0
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "next_cursor",
      kind: "message",
      T: Zw,
      opt: !0
    }, {
      no: 4,
      name: "latest_boot_build_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    nB = $e.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }]),
    oB = $e.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: zw,
      opt: !0
    }]),
    sB = $e.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }]),
    tB = $e.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse", () => [{
      no: 1,
      name: "failure",
      kind: "message",
      T: rB,
      opt: !0
    }]),
    rB = $e.makeMessageType("aiserver.v1.PersistentRecurringBuildFailure", () => [{
      no: 1,
      name: "consecutive_failed_count",
      kind: "scalar",
      T: 13
    }, {
      no: 2,
      name: "first_failed_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "last_failed_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "latest_failed_build_id",
      kind: "scalar",
      T: 9
    }]),
    iB = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }]),
    mB = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: zw
    }]),
    lB = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }]),
    dB = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigResponse", () => [{
      no: 1,
      name: "environment_version",
      kind: "message",
      T: MB,
      opt: !0
    }]),
    cB = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_draft",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    TB = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: zw
    }]),
    _B = $e.makeMessageType("aiserver.v1.TriggerEnvironmentBuildRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_draft",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "refs",
      kind: "message",
      T: zU,
      repeated: !0
    }]),
    pB = $e.makeMessageType("aiserver.v1.TriggerEnvironmentBuildResponse", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "row",
      kind: "message",
      T: zw
    }]),
    kB = $e.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cursor",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    uB = $e.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "next_cursor",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(gM)
    }, {
      no: 4,
      name: "log_complete",
      kind: "scalar",
      T: 8
    }]),
    gB = $e.makeMessageType("aiserver.v1.CancelEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }]),
    EB = $e.makeMessageType("aiserver.v1.CancelEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: zw
    }]),
    vB = $e.makeMessageType("aiserver.v1.EnvironmentBuildSettings", () => [{
      no: 1,
      name: "fast_forward_default_branch",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "auto_fast_forward_staleness_hours",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "builds_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    NB = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }]),
    fB = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: vB
    }]),
    yB = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fast_forward_default_branch",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "clear_fast_forward_default_branch",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "builds_enabled",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "clear_builds_enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "auto_fast_forward_staleness_hours",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 7,
      name: "clear_auto_fast_forward_staleness_hours",
      kind: "scalar",
      T: 8
    }]),
    SB = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: vB
    }]),
    RB = $e.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5,
      oneof: "owner_id"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5,
      oneof: "owner_id"
    }, {
      no: 3,
      name: "service_account_id",
      kind: "scalar",
      T: 9,
      oneof: "owner_id"
    }, {
      no: 4,
      name: "repo_config",
      kind: "message",
      T: QU
    }, {
      no: 5,
      name: "write_source",
      kind: "enum",
      T: $e.getEnumType(_M)
    }, {
      no: 6,
      name: "reuse_policy",
      kind: "enum",
      T: $e.getEnumType(yM)
    }]),
    IB = $e.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: Vw
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8
    }]),
    OB = $e.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_scope",
      kind: "enum",
      T: $e.getEnumType(kM)
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "repo_config",
      kind: "message",
      T: QU,
      opt: !0
    }]),
    AB = $e.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: Vw
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8
    }]),
    CB = $e.makeMessageType("aiserver.v1.RepoConfigSummary", () => [{
      no: 1,
      name: "repo_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 2,
      name: "environment_json_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    hB = $e.makeMessageType("aiserver.v1.EnvironmentVersionRestoreMetadata", () => [{
      no: 1,
      name: "restored_from_environment_version_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "restored_from_source_kind",
      kind: "enum",
      T: $e.getEnumType(SM)
    }, {
      no: 3,
      name: "restored_from_environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "restored_from_environment_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "restored_from_snapshot_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    MB = $e.makeMessageType("aiserver.v1.EnvironmentVersionSummary", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source_kind",
      kind: "enum",
      T: $e.getEnumType(SM)
    }, {
      no: 3,
      name: "commit_hash",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "repo_config",
      kind: "message",
      T: CB,
      opt: !0
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 7,
      name: "environment_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "environment_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "snapshot_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 10,
      name: "recorded_via",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "update_script",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "environment_json_effectively_empty",
      kind: "scalar",
      T: 8
    }, {
      no: 13,
      name: "environment_json_restricted",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    PB = $e.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    DB = $e.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse", () => [{
      no: 1,
      name: "environment_version_history",
      kind: "message",
      T: MB,
      repeated: !0
    }]),
    bB = $e.makeMessageType("aiserver.v1.EnvironmentSetupRunLink", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "snapshot_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    UB = $e.makeMessageType("aiserver.v1.EnvironmentHistoryVersion", () => [{
      no: 1,
      name: "version",
      kind: "message",
      T: MB
    }, {
      no: 2,
      name: "setup_run",
      kind: "message",
      T: bB,
      opt: !0
    }]),
    LB = $e.makeMessageType("aiserver.v1.EnvironmentHistoryLifecycleEvent", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "event_kind",
      kind: "enum",
      T: $e.getEnumType(RM)
    }, {
      no: 3,
      name: "source_kind",
      kind: "enum",
      T: $e.getEnumType(SM)
    }, {
      no: 4,
      name: "recorded_via",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "version",
      kind: "message",
      T: MB,
      opt: !0
    }, {
      no: 7,
      name: "setup_run",
      kind: "message",
      T: bB,
      opt: !0
    }, {
      no: 8,
      name: "restore_metadata",
      kind: "message",
      T: hB,
      opt: !0
    }]),
    FB = $e.makeMessageType("aiserver.v1.EnvironmentHistoryObject", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: Vw
    }, {
      no: 2,
      name: "versions",
      kind: "message",
      T: UB,
      repeated: !0
    }, {
      no: 3,
      name: "lifecycle_events",
      kind: "message",
      T: LB,
      repeated: !0
    }]),
    wB = $e.makeMessageType("aiserver.v1.EnvironmentEffectiveHistoryEvent", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "scope",
      kind: "enum",
      T: $e.getEnumType(kM)
    }, {
      no: 4,
      name: "event_kind",
      kind: "enum",
      T: $e.getEnumType(RM)
    }, {
      no: 5,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "version",
      kind: "message",
      T: MB,
      opt: !0
    }, {
      no: 8,
      name: "fallback_version",
      kind: "message",
      T: MB,
      opt: !0
    }, {
      no: 9,
      name: "setup_run",
      kind: "message",
      T: bB,
      opt: !0
    }, {
      no: 10,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "environment_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "restore_metadata",
      kind: "message",
      T: hB,
      opt: !0
    }, {
      no: 13,
      name: "recorded_via",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    BB = $e.makeMessageType("aiserver.v1.GetEnvironmentHistoryRequest", () => [{
      no: 1,
      name: "repo_config",
      kind: "message",
      T: QU,
      opt: !0
    }, {
      no: 2,
      name: "environment_public_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "dashboard_scope_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    GB = $e.makeMessageType("aiserver.v1.GetEnvironmentHistoryResponse", () => [{
      no: 1,
      name: "effective_events",
      kind: "message",
      T: wB,
      repeated: !0
    }, {
      no: 2,
      name: "environment_histories",
      kind: "message",
      T: FB,
      repeated: !0
    }, {
      no: 3,
      name: "truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "dashboard_scope_unavailable",
      kind: "scalar",
      T: 8
    }]),
    xB = $e.makeMessageType("aiserver.v1.DeleteTeamEnvironmentRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "write_source",
      kind: "enum",
      T: $e.getEnumType(_M),
      opt: !0
    }]),
    VB = $e.makeMessageType("aiserver.v1.DeleteTeamEnvironmentResponse", []),
    qB = $e.makeMessageType("aiserver.v1.RestoreEnvironmentVersionRequest", () => [{
      no: 1,
      name: "environment_version_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_scope",
      kind: "enum",
      T: $e.getEnumType(kM)
    }, {
      no: 3,
      name: "target_environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "delete_personal_environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    YB = $e.makeMessageType("aiserver.v1.RestoreEnvironmentVersionResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: Vw,
      opt: !0
    }]),
    JB = $e.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonRequest", () => [{
      no: 1,
      name: "environment_json",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "delete_personal_environment",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "write_source",
      kind: "enum",
      T: $e.getEnumType(_M)
    }, {
      no: 7,
      name: "source_bc_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "environment_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "repo_config",
      kind: "message",
      T: QU,
      opt: !0
    }, {
      no: 10,
      name: "environment_id",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 11,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 12,
      name: "delete_personal_environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 13,
      name: "create_only",
      kind: "scalar",
      T: 8
    }, {
      no: 14,
      name: "apply_rename",
      kind: "scalar",
      T: 8
    }]),
    KB = $e.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: Vw,
      opt: !0
    }, {
      no: 2,
      name: "live_egress_reapply",
      kind: "message",
      T: Nw,
      opt: !0
    }, {
      no: 3,
      name: "created",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    WB = $e.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest", () => [{
      no: 1,
      name: "target",
      kind: "enum",
      T: $e.getEnumType(jB)
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "install_command",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "existing_snapshot_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 8,
      name: "environment_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "repo_config",
      kind: "message",
      T: QU,
      opt: !0
    }, {
      no: 10,
      name: "environment_public_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 11,
      name: "egress_config",
      kind: "message",
      T: HB,
      opt: !0
    }, {
      no: 12,
      name: "start_command",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 13,
      name: "environment_build_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    jB = $e.makeEnum("aiserver.v1.SnapshotAndSaveEnvironmentRequest.Target", [{
      no: 0,
      name: "TARGET_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "TARGET_PERSONAL",
      localName: "PERSONAL"
    }, {
      no: 2,
      name: "TARGET_TEAM",
      localName: "TEAM"
    }]),
    HB = $e.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest.EgressConfig", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(dh)
    }, {
      no: 2,
      name: "allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "SnapshotAndSaveEnvironmentRequest_EgressConfig"
    }),
    XB = $e.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }]),
    $B = $e.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentRequest", []),
    QB = $e.makeMessageType("aiserver.v1.RepoWithLocalEnvironment", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_exists",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "last_seen_at_ms",
      kind: "scalar",
      T: 3
    }]),
    zB = $e.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: QB,
      repeated: !0
    }]),
    ZB = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerReadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    eG = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerReadResponse", []),
    aG = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    nG = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadResponse", []),
    oG = $e.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "read_up_to_ms",
      kind: "scalar",
      T: 3
    }]),
    sG = $e.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorResponse", []),
    tG = $e.makeMessageType("aiserver.v1.FetchBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_index",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    rG = $e.makeMessageType("aiserver.v1.FetchBackgroundComposerResponse", () => [{
      no: 1,
      name: "responses",
      kind: "message",
      T: $L,
      repeated: !0
    }, {
      no: 2,
      name: "total_responses",
      kind: "scalar",
      T: 5
    }]),
    iG = $e.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source_type",
      kind: "enum",
      T: $e.getEnumType(jh),
      opt: !0
    }]),
    mG = $e.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerResponse", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }]),
    lG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerNameRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    dG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerNameResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    cG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerPromptRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    TG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerPromptResponse", () => [{
      no: 1,
      name: "prompt",
      kind: "message",
      T: ZI
    }]),
    _G = $e.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    pG = $e.makeMessageType("aiserver.v1.BackgroundComposerArtifact", () => [{
      no: 1,
      name: "absolute_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "size_bytes",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "updated_at_unix_ms",
      kind: "scalar",
      T: 3
    }]),
    kG = $e.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsResponse", () => [{
      no: 1,
      name: "artifacts",
      kind: "message",
      T: pG,
      repeated: !0
    }]),
    uG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9
    }]),
    gG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "expires_at",
      kind: "scalar",
      T: 9
    }]),
    EG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9
    }]),
    vG = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 12
    }, {
      no: 2,
      name: "content_type",
      kind: "scalar",
      T: 9
    }]),
    NG = $e.makeMessageType("aiserver.v1.ReadBinaryFileRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9
    }]),
    fG = $e.makeMessageType("aiserver.v1.ReadBinaryFileResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 12
    }]),
    yG = $e.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9
    }]),
    SG = $e.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "content_chunk",
      kind: "scalar",
      T: 12
    }, {
      no: 2,
      name: "content_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "total_size",
      kind: "scalar",
      T: 3
    }]),
    RG = $e.makeMessageType("aiserver.v1.BackgroundComposerSharedArtifact", () => [{
      no: 1,
      name: "artifact_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source_bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "source_absolute_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "public_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "content_type",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "share_source",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "revoked_at_ms",
      kind: "scalar",
      T: 3,
      opt: !0
    }, {
      no: 9,
      name: "created_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 10,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3
    }]),
    IG = $e.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    OG = $e.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsResponse", () => [{
      no: 1,
      name: "artifacts",
      kind: "message",
      T: RG,
      repeated: !0
    }]),
    AG = $e.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    CG = $e.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "artifact",
      kind: "message",
      T: RG
    }]),
    hG = $e.makeMessageType("aiserver.v1.UnshareBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "artifact_id",
      kind: "scalar",
      T: 9
    }]),
    MG = $e.makeMessageType("aiserver.v1.UnshareBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "artifact",
      kind: "message",
      T: RG,
      opt: !0
    }])