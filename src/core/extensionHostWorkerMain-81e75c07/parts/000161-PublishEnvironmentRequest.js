PublishEnvironmentRequest = proto3.makeMessageType("aiserver.v1.PublishEnvironmentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "environment_type",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentType)
  }]),
  PublishEnvironmentResponse = proto3.makeMessageType("aiserver.v1.PublishEnvironmentResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PublishPersonalEnvironmentRequest = proto3.makeMessageType("aiserver.v1.PublishPersonalEnvironmentRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }]),
  PublishPersonalEnvironmentResponse = proto3.makeMessageType("aiserver.v1.PublishPersonalEnvironmentResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListTeamEnvironmentsRequest = proto3.makeMessageType("aiserver.v1.ListTeamEnvironmentsRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "existence_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  TeamEnvironment = proto3.makeMessageType("aiserver.v1.TeamEnvironment", () => [{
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
  ListTeamEnvironmentsResponse = proto3.makeMessageType("aiserver.v1.ListTeamEnvironmentsResponse", () => [{
    no: 1,
    name: "environments",
    kind: "message",
    T: TeamEnvironment,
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
  ListEnvironmentsRequest = proto3.makeMessageType("aiserver.v1.ListEnvironmentsRequest", () => [{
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
  LogicalEnvironment = proto3.makeMessageType("aiserver.v1.LogicalEnvironment", () => [{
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
    T: proto3.getEnumType(LogicalEnvironmentScope)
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
    T: EnvironmentRepoConfig,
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
    T: proto3.getEnumType(EnvironmentIneligibilityReason),
    opt: !0
  }, {
    no: 13,
    name: "ineligible_repo_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListEnvironmentsResponse = proto3.makeMessageType("aiserver.v1.ListEnvironmentsResponse", () => [{
    no: 1,
    name: "environments",
    kind: "message",
    T: LogicalEnvironment,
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
  GetEnvironmentRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentRequest", () => [{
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
  GetEnvironmentResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: LogicalEnvironment,
    opt: !0
  }]),
  RenameEnvironmentRequest = proto3.makeMessageType("aiserver.v1.RenameEnvironmentRequest", () => [{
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
    T: proto3.getEnumType(EnvironmentWriteSource),
    opt: !0
  }]),
  RenameEnvironmentResponse = proto3.makeMessageType("aiserver.v1.RenameEnvironmentResponse", []),
  MigrateEnvironmentToOriginRequest = proto3.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginRequest", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }]),
  MigrateEnvironmentToOriginResponse = proto3.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginResponse", () => [{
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
  DuplicateEnvironmentRequest = proto3.makeMessageType("aiserver.v1.DuplicateEnvironmentRequest", () => [{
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
  DuplicateEnvironmentResponse = proto3.makeMessageType("aiserver.v1.DuplicateEnvironmentResponse", () => [{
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
  EnvironmentBuildRepoCommit = proto3.makeMessageType("aiserver.v1.EnvironmentBuildRepoCommit", () => [{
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
  EnvironmentBuildRow = proto3.makeMessageType("aiserver.v1.EnvironmentBuildRow", () => [{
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
    T: proto3.getEnumType(EnvironmentBuildRowStatus)
  }, {
    no: 4,
    name: "trigger_type",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentBuildRowTriggerType)
  }, {
    no: 5,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentBuildRowSource)
  }, {
    no: 6,
    name: "failure_type",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentBuildRowFailureType),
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
    T: RepoStartingRef,
    repeated: !0
  }, {
    no: 15,
    name: "repo_commits",
    kind: "message",
    T: EnvironmentBuildRepoCommit,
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
    T: proto3.getEnumType(EnvironmentBuildSnapshotReapState)
  }]),
  EnvironmentBuildsCursor = proto3.makeMessageType("aiserver.v1.EnvironmentBuildsCursor", () => [{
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
  ListEnvironmentBuildsRequest = proto3.makeMessageType("aiserver.v1.ListEnvironmentBuildsRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor",
    kind: "message",
    T: EnvironmentBuildsCursor,
    opt: !0
  }]),
  ListEnvironmentBuildsResponse = proto3.makeMessageType("aiserver.v1.ListEnvironmentBuildsResponse", () => [{
    no: 1,
    name: "rows",
    kind: "message",
    T: EnvironmentBuildRow,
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
    T: EnvironmentBuildsCursor,
    opt: !0
  }, {
    no: 4,
    name: "latest_boot_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetEnvironmentActiveBuildRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetEnvironmentActiveBuildResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: EnvironmentBuildRow,
    opt: !0
  }]),
  GetEnvironmentPersistentRecurringBuildFailuresRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetEnvironmentPersistentRecurringBuildFailuresResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse", () => [{
    no: 1,
    name: "failure",
    kind: "message",
    T: PersistentRecurringBuildFailure,
    opt: !0
  }]),
  PersistentRecurringBuildFailure = proto3.makeMessageType("aiserver.v1.PersistentRecurringBuildFailure", () => [{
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
  GetEnvironmentBuildRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildRequest", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }]),
  GetEnvironmentBuildResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: EnvironmentBuildRow
  }]),
  GetEnvironmentBuildConfigRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigRequest", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }]),
  GetEnvironmentBuildConfigResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigResponse", () => [{
    no: 1,
    name: "environment_version",
    kind: "message",
    T: EnvironmentVersionSummary,
    opt: !0
  }]),
  UpdateEnvironmentBuildRequest = proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildRequest", () => [{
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
  UpdateEnvironmentBuildResponse = proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: EnvironmentBuildRow
  }]),
  TriggerEnvironmentBuildRequest = proto3.makeMessageType("aiserver.v1.TriggerEnvironmentBuildRequest", () => [{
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
    T: RepoStartingRef,
    repeated: !0
  }]),
  TriggerEnvironmentBuildResponse = proto3.makeMessageType("aiserver.v1.TriggerEnvironmentBuildResponse", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "row",
    kind: "message",
    T: EnvironmentBuildRow
  }]),
  AttachEnvironmentBuildLogRequest = proto3.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogRequest", () => [{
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
  AttachEnvironmentBuildLogResponse = proto3.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogResponse", () => [{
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
    T: proto3.getEnumType(EnvironmentBuildRowStatus)
  }, {
    no: 4,
    name: "log_complete",
    kind: "scalar",
    T: 8
  }]),
  CancelEnvironmentBuildRequest = proto3.makeMessageType("aiserver.v1.CancelEnvironmentBuildRequest", () => [{
    no: 1,
    name: "build_id",
    kind: "scalar",
    T: 9
  }]),
  CancelEnvironmentBuildResponse = proto3.makeMessageType("aiserver.v1.CancelEnvironmentBuildResponse", () => [{
    no: 1,
    name: "row",
    kind: "message",
    T: EnvironmentBuildRow
  }]),
  EnvironmentBuildSettings = proto3.makeMessageType("aiserver.v1.EnvironmentBuildSettings", () => [{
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
  GetEnvironmentBuildSettingsRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsRequest", () => [{
    no: 1,
    name: "environment_public_id",
    kind: "scalar",
    T: 9
  }]),
  GetEnvironmentBuildSettingsResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: EnvironmentBuildSettings
  }]),
  UpdateEnvironmentBuildSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsRequest", () => [{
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
  UpdateEnvironmentBuildSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: EnvironmentBuildSettings
  }]),
  ResolveOrCreateMultiRepoEnvironmentRequest = proto3.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest", () => [{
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
    T: EnvironmentRepoConfig
  }, {
    no: 5,
    name: "write_source",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentWriteSource)
  }, {
    no: 6,
    name: "reuse_policy",
    kind: "enum",
    T: proto3.getEnumType(MultiRepoEnvironmentReusePolicy)
  }]),
  ResolveOrCreateMultiRepoEnvironmentResponse = proto3.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: LogicalEnvironment
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  ResolveOrCreateDraftEnvironmentRequest = proto3.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_scope",
    kind: "enum",
    T: proto3.getEnumType(LogicalEnvironmentScope)
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_config",
    kind: "message",
    T: EnvironmentRepoConfig,
    opt: !0
  }]),
  ResolveOrCreateDraftEnvironmentResponse = proto3.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: LogicalEnvironment
  }, {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
  }]),
  RepoConfigSummary = proto3.makeMessageType("aiserver.v1.RepoConfigSummary", () => [{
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
  EnvironmentVersionRestoreMetadata = proto3.makeMessageType("aiserver.v1.EnvironmentVersionRestoreMetadata", () => [{
    no: 1,
    name: "restored_from_environment_version_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "restored_from_source_kind",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentVersionSourceKind)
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
  EnvironmentVersionSummary = proto3.makeMessageType("aiserver.v1.EnvironmentVersionSummary", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_kind",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentVersionSourceKind)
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
    T: RepoConfigSummary,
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
  GetBackgroundComposerEnvironmentVersionRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerEnvironmentVersionResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse", () => [{
    no: 1,
    name: "environment_version_history",
    kind: "message",
    T: EnvironmentVersionSummary,
    repeated: !0
  }]),
  EnvironmentSetupRunLink = proto3.makeMessageType("aiserver.v1.EnvironmentSetupRunLink", () => [{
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
  EnvironmentHistoryVersion = proto3.makeMessageType("aiserver.v1.EnvironmentHistoryVersion", () => [{
    no: 1,
    name: "version",
    kind: "message",
    T: EnvironmentVersionSummary
  }, {
    no: 2,
    name: "setup_run",
    kind: "message",
    T: EnvironmentSetupRunLink,
    opt: !0
  }]),
  EnvironmentHistoryLifecycleEvent = proto3.makeMessageType("aiserver.v1.EnvironmentHistoryLifecycleEvent", () => [{
    no: 1,
    name: "public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_kind",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentUpdateEventKind)
  }, {
    no: 3,
    name: "source_kind",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentVersionSourceKind)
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
    T: EnvironmentVersionSummary,
    opt: !0
  }, {
    no: 7,
    name: "setup_run",
    kind: "message",
    T: EnvironmentSetupRunLink,
    opt: !0
  }, {
    no: 8,
    name: "restore_metadata",
    kind: "message",
    T: EnvironmentVersionRestoreMetadata,
    opt: !0
  }]),
  EnvironmentHistoryObject = proto3.makeMessageType("aiserver.v1.EnvironmentHistoryObject", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: LogicalEnvironment
  }, {
    no: 2,
    name: "versions",
    kind: "message",
    T: EnvironmentHistoryVersion,
    repeated: !0
  }, {
    no: 3,
    name: "lifecycle_events",
    kind: "message",
    T: EnvironmentHistoryLifecycleEvent,
    repeated: !0
  }]),
  EnvironmentEffectiveHistoryEvent = proto3.makeMessageType("aiserver.v1.EnvironmentEffectiveHistoryEvent", () => [{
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
    T: proto3.getEnumType(LogicalEnvironmentScope)
  }, {
    no: 4,
    name: "event_kind",
    kind: "enum",
    T: proto3.getEnumType(EnvironmentUpdateEventKind)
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
    T: EnvironmentVersionSummary,
    opt: !0
  }, {
    no: 8,
    name: "fallback_version",
    kind: "message",
    T: EnvironmentVersionSummary,
    opt: !0
  }, {
    no: 9,
    name: "setup_run",
    kind: "message",
    T: EnvironmentSetupRunLink,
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
    T: EnvironmentVersionRestoreMetadata,
    opt: !0
  }, {
    no: 13,
    name: "recorded_via",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetEnvironmentHistoryRequest = proto3.makeMessageType("aiserver.v1.GetEnvironmentHistoryRequest", () => [{
    no: 1,
    name: "repo_config",
    kind: "message",
    T: EnvironmentRepoConfig,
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
  GetEnvironmentHistoryResponse = proto3.makeMessageType("aiserver.v1.GetEnvironmentHistoryResponse", () => [{
    no: 1,
    name: "effective_events",
    kind: "message",
    T: EnvironmentEffectiveHistoryEvent,
    repeated: !0
  }, {
    no: 2,
    name: "environment_histories",
    kind: "message",
    T: EnvironmentHistoryObject,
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
  DeleteTeamEnvironmentRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamEnvironmentRequest", () => [{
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
    T: proto3.getEnumType(EnvironmentWriteSource),
    opt: !0
  }]),
  DeleteTeamEnvironmentResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamEnvironmentResponse", []),
  RestoreEnvironmentVersionRequest = proto3.makeMessageType("aiserver.v1.RestoreEnvironmentVersionRequest", () => [{
    no: 1,
    name: "environment_version_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_scope",
    kind: "enum",
    T: proto3.getEnumType(LogicalEnvironmentScope)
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
  RestoreEnvironmentVersionResponse = proto3.makeMessageType("aiserver.v1.RestoreEnvironmentVersionResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: LogicalEnvironment,
    opt: !0
  }]),
  SetTeamEnvironmentJsonRequest = proto3.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonRequest", () => [{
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
    T: proto3.getEnumType(EnvironmentWriteSource)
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
    T: EnvironmentRepoConfig,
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
  SetTeamEnvironmentJsonResponse = proto3.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonResponse", () => [{
    no: 1,
    name: "environment",
    kind: "message",
    T: LogicalEnvironment,
    opt: !0
  }, {
    no: 2,
    name: "live_egress_reapply",
    kind: "message",
    T: LiveEgressReapplyResult,
    opt: !0
  }, {
    no: 3,
    name: "created",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  SnapshotAndSaveEnvironmentRequest = proto3.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest", () => [{
    no: 1,
    name: "target",
    kind: "enum",
    T: proto3.getEnumType(SnapshotAndSaveEnvironmentRequest_Target)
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
    T: EnvironmentRepoConfig,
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
    T: SnapshotAndSaveEnvironmentRequest_EgressConfig,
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
  SnapshotAndSaveEnvironmentRequest_Target = proto3.makeEnum("aiserver.v1.SnapshotAndSaveEnvironmentRequest.Target", [{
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
  SnapshotAndSaveEnvironmentRequest_EgressConfig = proto3.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest.EgressConfig", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(CloudAgentEgressProtectionMode)
  }, {
    no: 2,
    name: "allowlist",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "SnapshotAndSaveEnvironmentRequest_EgressConfig"
  }),
  SnapshotAndSaveEnvironmentResponse = proto3.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentResponse", () => [{
    no: 1,
    name: "snapshot_id",
    kind: "scalar",
    T: 9
  }]),
  ListReposWithLocalEnvironmentRequest = proto3.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentRequest", []),
  RepoWithLocalEnvironment = proto3.makeMessageType("aiserver.v1.RepoWithLocalEnvironment", () => [{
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
  ListReposWithLocalEnvironmentResponse = proto3.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentResponse", () => [{
    no: 1,
    name: "repos",
    kind: "message",
    T: RepoWithLocalEnvironment,
    repeated: !0
  }]),
  MarkBackgroundComposerReadRequest = proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerReadRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  MarkBackgroundComposerReadResponse = proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerReadResponse", []),
  MarkBackgroundComposerUnreadRequest = proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  MarkBackgroundComposerUnreadResponse = proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadResponse", []),
  AdvanceBackgroundComposerReadCursorRequest = proto3.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorRequest", () => [{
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
  AdvanceBackgroundComposerReadCursorResponse = proto3.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorResponse", []),
  FetchBackgroundComposerRequest = proto3.makeMessageType("aiserver.v1.FetchBackgroundComposerRequest", () => [{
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
  FetchBackgroundComposerResponse = proto3.makeMessageType("aiserver.v1.FetchBackgroundComposerResponse", () => [{
    no: 1,
    name: "responses",
    kind: "message",
    T: HeadlessAgenticComposerResponse,
    repeated: !0
  }, {
    no: 2,
    name: "total_responses",
    kind: "scalar",
    T: 5
  }]),
  GetTurnSummaryBackgroundComposerRequest = proto3.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_type",
    kind: "enum",
    T: proto3.getEnumType(BackgroundComposerSource),
    opt: !0
  }]),
  GetTurnSummaryBackgroundComposerResponse = proto3.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerResponse", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerNameRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerNameRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerNameResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerNameResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerPromptRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerPromptRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  GetBackgroundComposerPromptResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerPromptResponse", () => [{
    no: 1,
    name: "prompt",
    kind: "message",
    T: ConversationMessage
  }]),
  ListBackgroundComposerArtifactsRequest = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  BackgroundComposerArtifact = proto3.makeMessageType("aiserver.v1.BackgroundComposerArtifact", () => [{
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
  ListBackgroundComposerArtifactsResponse = proto3.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsResponse", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: BackgroundComposerArtifact,
    repeated: !0
  }]),
  GetBackgroundComposerArtifactRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactRequest", () => [{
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
  GetBackgroundComposerArtifactResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactResponse", () => [{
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
  GetBackgroundComposerArtifactBytesRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesRequest", () => [{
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
  GetBackgroundComposerArtifactBytesResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "content_type",
    kind: "scalar",
    T: 9
  }])