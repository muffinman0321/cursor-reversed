tEe = $e.makeMessageType("aiserver.v1.TeamEnvironment", () => [{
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
    iEe = $e.makeMessageType("aiserver.v1.ListTeamEnvironmentsResponse", () => [{
      no: 1,
      name: "environments",
      kind: "message",
      T: tEe,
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
    mEe = $e.makeMessageType("aiserver.v1.ListEnvironmentsRequest", () => [{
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
    lEe = $e.makeMessageType("aiserver.v1.LogicalEnvironment", () => [{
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
      T: $e.getEnumType(wde)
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
      T: vke,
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
      T: $e.getEnumType(Fde),
      opt: !0
    }, {
      no: 13,
      name: "ineligible_repo_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    dEe = $e.makeMessageType("aiserver.v1.ListEnvironmentsResponse", () => [{
      no: 1,
      name: "environments",
      kind: "message",
      T: lEe,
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
    cEe = $e.makeMessageType("aiserver.v1.GetEnvironmentRequest", () => [{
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
    TEe = $e.makeMessageType("aiserver.v1.GetEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: lEe,
      opt: !0
    }]),
    pEe = $e.makeMessageType("aiserver.v1.RenameEnvironmentRequest", () => [{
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
      T: $e.getEnumType(Lde),
      opt: !0
    }]),
    _Ee = $e.makeMessageType("aiserver.v1.RenameEnvironmentResponse", []),
    kEe = $e.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }]),
    uEe = $e.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginResponse", () => [{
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
    gEe = $e.makeMessageType("aiserver.v1.DuplicateEnvironmentRequest", () => [{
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
    EEe = $e.makeMessageType("aiserver.v1.DuplicateEnvironmentResponse", () => [{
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
    vEe = $e.makeMessageType("aiserver.v1.EnvironmentBuildRepoCommit", () => [{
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
    yEe = $e.makeMessageType("aiserver.v1.EnvironmentBuildRow", () => [{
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
      T: $e.getEnumType(Bde)
    }, {
      no: 4,
      name: "trigger_type",
      kind: "enum",
      T: $e.getEnumType(qde)
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(xde)
    }, {
      no: 6,
      name: "failure_type",
      kind: "enum",
      T: $e.getEnumType(Vde),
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
      T: yke,
      repeated: !0
    }, {
      no: 15,
      name: "repo_commits",
      kind: "message",
      T: vEe,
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
      T: $e.getEnumType(Kde)
    }]),
    SEe = $e.makeMessageType("aiserver.v1.EnvironmentBuildsCursor", () => [{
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
    REe = $e.makeMessageType("aiserver.v1.ListEnvironmentBuildsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cursor",
      kind: "message",
      T: SEe,
      opt: !0
    }]),
    IEe = $e.makeMessageType("aiserver.v1.ListEnvironmentBuildsResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: yEe,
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
      T: SEe,
      opt: !0
    }, {
      no: 4,
      name: "latest_boot_build_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    NEe = $e.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }]),
    fEe = $e.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: yEe,
      opt: !0
    }]),
    OEe = $e.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }]),
    hEe = $e.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse", () => [{
      no: 1,
      name: "failure",
      kind: "message",
      T: AEe,
      opt: !0
    }]),
    AEe = $e.makeMessageType("aiserver.v1.PersistentRecurringBuildFailure", () => [{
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
    MEe = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }]),
    CEe = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: yEe
    }]),
    bEe = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }]),
    UEe = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigResponse", () => [{
      no: 1,
      name: "environment_version",
      kind: "message",
      T: QEe,
      opt: !0
    }]),
    PEe = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildRequest", () => [{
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
    DEe = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: yEe
    }]),
    LEe = $e.makeMessageType("aiserver.v1.TriggerEnvironmentBuildRequest", () => [{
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
      T: yke,
      repeated: !0
    }]),
    GEe = $e.makeMessageType("aiserver.v1.TriggerEnvironmentBuildResponse", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "row",
      kind: "message",
      T: yEe
    }]),
    wEe = $e.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogRequest", () => [{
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
    FEe = $e.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogResponse", () => [{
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
      T: $e.getEnumType(Bde)
    }, {
      no: 4,
      name: "log_complete",
      kind: "scalar",
      T: 8
    }]),
    BEe = $e.makeMessageType("aiserver.v1.CancelEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9
    }]),
    qEe = $e.makeMessageType("aiserver.v1.CancelEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: yEe
    }]),
    xEe = $e.makeMessageType("aiserver.v1.EnvironmentBuildSettings", () => [{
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
    VEe = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9
    }]),
    KEe = $e.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: xEe
    }]),
    YEe = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsRequest", () => [{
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
    jEe = $e.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: xEe
    }]),
    WEe = $e.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest", () => [{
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
      T: vke
    }, {
      no: 5,
      name: "write_source",
      kind: "enum",
      T: $e.getEnumType(Lde)
    }, {
      no: 6,
      name: "reuse_policy",
      kind: "enum",
      T: $e.getEnumType(Yde)
    }]),
    HEe = $e.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: lEe
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8
    }]),
    JEe = $e.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_scope",
      kind: "enum",
      T: $e.getEnumType(wde)
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "repo_config",
      kind: "message",
      T: vke,
      opt: !0
    }]),
    zEe = $e.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: lEe
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8
    }]),
    XEe = $e.makeMessageType("aiserver.v1.RepoConfigSummary", () => [{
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
    $Ee = $e.makeMessageType("aiserver.v1.EnvironmentVersionRestoreMetadata", () => [{
      no: 1,
      name: "restored_from_environment_version_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "restored_from_source_kind",
      kind: "enum",
      T: $e.getEnumType(jde)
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
    QEe = $e.makeMessageType("aiserver.v1.EnvironmentVersionSummary", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source_kind",
      kind: "enum",
      T: $e.getEnumType(jde)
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
      T: XEe,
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
    ZEe = $e.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    eve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse", () => [{
      no: 1,
      name: "environment_version_history",
      kind: "message",
      T: QEe,
      repeated: !0
    }]),
    ave = $e.makeMessageType("aiserver.v1.EnvironmentSetupRunLink", () => [{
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
    nve = $e.makeMessageType("aiserver.v1.EnvironmentHistoryVersion", () => [{
      no: 1,
      name: "version",
      kind: "message",
      T: QEe
    }, {
      no: 2,
      name: "setup_run",
      kind: "message",
      T: ave,
      opt: !0
    }]),
    sve = $e.makeMessageType("aiserver.v1.EnvironmentHistoryLifecycleEvent", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "event_kind",
      kind: "enum",
      T: $e.getEnumType(Wde)
    }, {
      no: 3,
      name: "source_kind",
      kind: "enum",
      T: $e.getEnumType(jde)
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
      T: QEe,
      opt: !0
    }, {
      no: 7,
      name: "setup_run",
      kind: "message",
      T: ave,
      opt: !0
    }, {
      no: 8,
      name: "restore_metadata",
      kind: "message",
      T: $Ee,
      opt: !0
    }]),
    ove = $e.makeMessageType("aiserver.v1.EnvironmentHistoryObject", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: lEe
    }, {
      no: 2,
      name: "versions",
      kind: "message",
      T: nve,
      repeated: !0
    }, {
      no: 3,
      name: "lifecycle_events",
      kind: "message",
      T: sve,
      repeated: !0
    }]),
    rve = $e.makeMessageType("aiserver.v1.EnvironmentEffectiveHistoryEvent", () => [{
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
      T: $e.getEnumType(wde)
    }, {
      no: 4,
      name: "event_kind",
      kind: "enum",
      T: $e.getEnumType(Wde)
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
      T: QEe,
      opt: !0
    }, {
      no: 8,
      name: "fallback_version",
      kind: "message",
      T: QEe,
      opt: !0
    }, {
      no: 9,
      name: "setup_run",
      kind: "message",
      T: ave,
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
      T: $Ee,
      opt: !0
    }, {
      no: 13,
      name: "recorded_via",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    tve = $e.makeMessageType("aiserver.v1.GetEnvironmentHistoryRequest", () => [{
      no: 1,
      name: "repo_config",
      kind: "message",
      T: vke,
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
    ive = $e.makeMessageType("aiserver.v1.GetEnvironmentHistoryResponse", () => [{
      no: 1,
      name: "effective_events",
      kind: "message",
      T: rve,
      repeated: !0
    }, {
      no: 2,
      name: "environment_histories",
      kind: "message",
      T: ove,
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
    mve = $e.makeMessageType("aiserver.v1.DeleteTeamEnvironmentRequest", () => [{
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
      T: $e.getEnumType(Lde),
      opt: !0
    }]),
    lve = $e.makeMessageType("aiserver.v1.DeleteTeamEnvironmentResponse", []),
    dve = $e.makeMessageType("aiserver.v1.RestoreEnvironmentVersionRequest", () => [{
      no: 1,
      name: "environment_version_public_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_scope",
      kind: "enum",
      T: $e.getEnumType(wde)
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
    cve = $e.makeMessageType("aiserver.v1.RestoreEnvironmentVersionResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: lEe,
      opt: !0
    }]),
    Tve = $e.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonRequest", () => [{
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
      T: $e.getEnumType(Lde)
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
      T: vke,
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
    pve = $e.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: lEe,
      opt: !0
    }, {
      no: 2,
      name: "live_egress_reapply",
      kind: "message",
      T: Vge,
      opt: !0
    }, {
      no: 3,
      name: "created",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    _ve = $e.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest", () => [{
      no: 1,
      name: "target",
      kind: "enum",
      T: $e.getEnumType(kve)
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
      T: vke,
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
      T: uve,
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
    kve = $e.makeEnum("aiserver.v1.SnapshotAndSaveEnvironmentRequest.Target", [{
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
    uve = $e.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest.EgressConfig", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(Ob)
    }, {
      no: 2,
      name: "allowlist",
      kind: "scalar",
      T: 9,
      repeated: !0
    }], {
      localName: "SnapshotAndSaveEnvironmentRequest_EgressConfig"
    }),
    gve = $e.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9
    }]),
    Eve = $e.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentRequest", []),
    vve = $e.makeMessageType("aiserver.v1.RepoWithLocalEnvironment", () => [{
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
    yve = $e.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: vve,
      repeated: !0
    }]),
    Sve = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerReadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Rve = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerReadResponse", []),
    Ive = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Nve = $e.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadResponse", []),
    fve = $e.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorRequest", () => [{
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
    Ove = $e.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorResponse", []),
    hve = $e.makeMessageType("aiserver.v1.FetchBackgroundComposerRequest", () => [{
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
    Ave = $e.makeMessageType("aiserver.v1.FetchBackgroundComposerResponse", () => [{
      no: 1,
      name: "responses",
      kind: "message",
      T: Eue,
      repeated: !0
    }, {
      no: 2,
      name: "total_responses",
      kind: "scalar",
      T: 5
    }]),
    Mve = $e.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source_type",
      kind: "enum",
      T: $e.getEnumType(kde),
      opt: !0
    }]),
    Cve = $e.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerResponse", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }]),
    bve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerNameRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Uve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerNameResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]),
    Pve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerPromptRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Dve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerPromptResponse", () => [{
      no: 1,
      name: "prompt",
      kind: "message",
      T: iO
    }]),
    Lve = $e.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Gve = $e.makeMessageType("aiserver.v1.BackgroundComposerArtifact", () => [{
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
    wve = $e.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsResponse", () => [{
      no: 1,
      name: "artifacts",
      kind: "message",
      T: Gve,
      repeated: !0
    }]),
    Fve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactRequest", () => [{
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
    Bve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactResponse", () => [{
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
    qve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesRequest", () => [{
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
    xve = $e.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesResponse", () => [{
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
    Vve = $e.makeMessageType("aiserver.v1.ReadBinaryFileRequest", () => [{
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
    Kve = $e.makeMessageType("aiserver.v1.ReadBinaryFileResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 12
    }]),
    Yve = $e.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactRequest", () => [{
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
    jve = $e.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactResponse", () => [{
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
    Wve = $e.makeMessageType("aiserver.v1.BackgroundComposerSharedArtifact", () => [{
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
    Hve = $e.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9
    }]),
    Jve = $e.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsResponse", () => [{
      no: 1,
      name: "artifacts",
      kind: "message",
      T: Wve,
      repeated: !0
    }]),
    zve = $e.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactRequest", () => [{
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
    Xve = $e.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "artifact",
      kind: "message",
      T: Wve
    }]),
    $ve = $e.makeMessageType("aiserver.v1.UnshareBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "artifact_id",
      kind: "scalar",
      T: 9
    }])