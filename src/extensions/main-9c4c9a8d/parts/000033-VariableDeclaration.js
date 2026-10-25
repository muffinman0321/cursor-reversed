const MigrateEnvironmentToOriginResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MigrateEnvironmentToOriginResponse", () => [{
      no: 1,
      name: "new_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DuplicateEnvironmentRequest
     */
    const DuplicateEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DuplicateEnvironmentRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DuplicateEnvironmentResponse
     */
    const DuplicateEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DuplicateEnvironmentResponse", () => [{
      no: 1,
      name: "new_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Per-repo commit the build baked into its workspace snapshot. Sourced from
     * `environment_build.resolved_config.repos` (not a full config dump). Empty
     * until the build records resolved commits (typically on success).
     *
     * @generated from message aiserver.v1.EnvironmentBuildRepoCommit
     */
    const EnvironmentBuildRepoCommit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentBuildRepoCommit", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "commit_hash_hex",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * One `environment_build` row as shown in the read-only builds dashboard.
     * Deliberately limited to row-level display fields; no config payloads.
     *
     * @generated from message aiserver.v1.EnvironmentBuildRow
     */
    const EnvironmentBuildRow = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentBuildRow", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentBuildRowStatus)
    }, {
      no: 4,
      name: "trigger_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentBuildRowTriggerType)
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentBuildRowSource)
    }, {
      no: 6,
      name: "failure_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentBuildRowFailureType),
      opt: true
    }, {
      no: 7,
      name: "environment_version_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "user_facing_snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 10,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 11,
      name: "completed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 12,
      name: "is_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "has_ref_overrides",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "requested_refs",
      kind: "message",
      T: RepoStartingRef,
      repeated: true
    }, {
      no: 15,
      name: "repo_commits",
      kind: "message",
      T: EnvironmentBuildRepoCommit,
      repeated: true
    }, {
      no: 16,
      name: "created_by_display",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "will_adopt_environment_settings_on_activate",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 18,
      name: "source_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 19,
      name: "failure_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "snapshot_reap_state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentBuildSnapshotReapState)
    }]);

    /**
     * Keyset cursor over (created_at DESC, build_id DESC).
     *
     * @generated from message aiserver.v1.EnvironmentBuildsCursor
     */
    const EnvironmentBuildsCursor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentBuildsCursor", () => [{
      no: 1,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListEnvironmentBuildsRequest
     */
    const ListEnvironmentBuildsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListEnvironmentBuildsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cursor",
      kind: "message",
      T: EnvironmentBuildsCursor,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListEnvironmentBuildsResponse
     */
    const ListEnvironmentBuildsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListEnvironmentBuildsResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: EnvironmentBuildRow,
      repeated: true
    }, {
      no: 2,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "next_cursor",
      kind: "message",
      T: EnvironmentBuildsCursor,
      opt: true
    }, {
      no: 4,
      name: "latest_boot_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentActiveBuildRequest
     */
    const GetEnvironmentActiveBuildRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentActiveBuildResponse
     */
    const GetEnvironmentActiveBuildResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentActiveBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: EnvironmentBuildRow,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest
     */
    const GetEnvironmentPersistentRecurringBuildFailuresRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse
     */
    const GetEnvironmentPersistentRecurringBuildFailuresResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse", () => [{
      no: 1,
      name: "failure",
      kind: "message",
      T: PersistentRecurringBuildFailure,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PersistentRecurringBuildFailure
     */
    const PersistentRecurringBuildFailure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PersistentRecurringBuildFailure", () => [{
      no: 1,
      name: "consecutive_failed_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "first_failed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "last_failed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "latest_failed_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentBuildRequest
     */
    const GetEnvironmentBuildRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentBuildResponse
     */
    const GetEnvironmentBuildResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: EnvironmentBuildRow
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentBuildConfigRequest
     */
    const GetEnvironmentBuildConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentBuildConfigResponse
     */
    const GetEnvironmentBuildConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildConfigResponse", () => [{
      no: 1,
      name: "environment_version",
      kind: "message",
      T: EnvironmentVersionSummary,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateEnvironmentBuildRequest
     */
    const UpdateEnvironmentBuildRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateEnvironmentBuildResponse
     */
    const UpdateEnvironmentBuildResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: EnvironmentBuildRow
    }]);

    /**
     * @generated from message aiserver.v1.TriggerEnvironmentBuildRequest
     */
    const TriggerEnvironmentBuildRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TriggerEnvironmentBuildRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_draft",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "refs",
      kind: "message",
      T: RepoStartingRef,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TriggerEnvironmentBuildResponse
     */
    const TriggerEnvironmentBuildResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TriggerEnvironmentBuildResponse", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "row",
      kind: "message",
      T: EnvironmentBuildRow
    }]);

    /**
     * @generated from message aiserver.v1.AttachEnvironmentBuildLogRequest
     */
    const AttachEnvironmentBuildLogRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AttachEnvironmentBuildLogResponse
     */
    const AttachEnvironmentBuildLogResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachEnvironmentBuildLogResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "next_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentBuildRowStatus)
    }, {
      no: 4,
      name: "log_complete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CancelEnvironmentBuildRequest
     */
    const CancelEnvironmentBuildRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelEnvironmentBuildRequest", () => [{
      no: 1,
      name: "build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CancelEnvironmentBuildResponse
     */
    const CancelEnvironmentBuildResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelEnvironmentBuildResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: EnvironmentBuildRow
    }]);

    /**
     * Caller-scoped ({(user | team), environment}) build settings for a logical
     * environment.
     *
     * @generated from message aiserver.v1.EnvironmentBuildSettings
     */
    const EnvironmentBuildSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentBuildSettings", () => [{
      no: 1,
      name: "fast_forward_default_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "auto_fast_forward_staleness_hours",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "builds_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentBuildSettingsRequest
     */
    const GetEnvironmentBuildSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentBuildSettingsResponse
     */
    const GetEnvironmentBuildSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentBuildSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: EnvironmentBuildSettings
    }]);

    /**
     * @generated from message aiserver.v1.UpdateEnvironmentBuildSettingsRequest
     */
    const UpdateEnvironmentBuildSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsRequest", () => [{
      no: 1,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "fast_forward_default_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "clear_fast_forward_default_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "builds_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "clear_builds_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "auto_fast_forward_staleness_hours",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "clear_auto_fast_forward_staleness_hours",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateEnvironmentBuildSettingsResponse
     */
    const UpdateEnvironmentBuildSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateEnvironmentBuildSettingsResponse", () => [{
      no: 1,
      name: "settings",
      kind: "message",
      T: EnvironmentBuildSettings
    }]);

    /**
     * @generated from message aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest
     */
    const ResolveOrCreateMultiRepoEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "owner_id"
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "owner_id"
    }, {
      no: 3,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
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
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentWriteSource)
    }, {
      no: 6,
      name: "reuse_policy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MultiRepoEnvironmentReusePolicy)
    }]);

    /**
     * @generated from message aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse
     */
    const ResolveOrCreateMultiRepoEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: LogicalEnvironment
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ResolveOrCreateDraftEnvironmentRequest
     */
    const ResolveOrCreateDraftEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target_scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LogicalEnvironmentScope)
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ResolveOrCreateDraftEnvironmentResponse
     */
    const ResolveOrCreateDraftEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveOrCreateDraftEnvironmentResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: LogicalEnvironment
    }, {
      no: 2,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.RepoConfigSummary
     */
    const RepoConfigSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoConfigSummary", () => [{
      no: 1,
      name: "repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "environment_json_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentVersionRestoreMetadata
     */
    const EnvironmentVersionRestoreMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentVersionRestoreMetadata", () => [{
      no: 1,
      name: "restored_from_environment_version_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "restored_from_source_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentVersionSourceKind)
    }, {
      no: 3,
      name: "restored_from_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "restored_from_environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "restored_from_snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentVersionSummary
     */
    const EnvironmentVersionSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentVersionSummary", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentVersionSourceKind)
    }, {
      no: 3,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "repo_config",
      kind: "message",
      T: RepoConfigSummary,
      opt: true
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "recorded_via",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "update_script",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "environment_json_effectively_empty",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 13,
      name: "environment_json_restricted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest
     */
    const GetBackgroundComposerEnvironmentVersionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse
     */
    const GetBackgroundComposerEnvironmentVersionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse", () => [{
      no: 1,
      name: "environment_version_history",
      kind: "message",
      T: EnvironmentVersionSummary,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentSetupRunLink
     */
    const EnvironmentSetupRunLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentSetupRunLink", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentHistoryVersion
     */
    const EnvironmentHistoryVersion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentHistoryVersion", () => [{
      no: 1,
      name: "version",
      kind: "message",
      T: EnvironmentVersionSummary
    }, {
      no: 2,
      name: "setup_run",
      kind: "message",
      T: EnvironmentSetupRunLink,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentHistoryLifecycleEvent
     */
    const EnvironmentHistoryLifecycleEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentHistoryLifecycleEvent", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "event_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentUpdateEventKind)
    }, {
      no: 3,
      name: "source_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentVersionSourceKind)
    }, {
      no: 4,
      name: "recorded_via",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "version",
      kind: "message",
      T: EnvironmentVersionSummary,
      opt: true
    }, {
      no: 7,
      name: "setup_run",
      kind: "message",
      T: EnvironmentSetupRunLink,
      opt: true
    }, {
      no: 8,
      name: "restore_metadata",
      kind: "message",
      T: EnvironmentVersionRestoreMetadata,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentHistoryObject
     */
    const EnvironmentHistoryObject = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentHistoryObject", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: LogicalEnvironment
    }, {
      no: 2,
      name: "versions",
      kind: "message",
      T: EnvironmentHistoryVersion,
      repeated: true
    }, {
      no: 3,
      name: "lifecycle_events",
      kind: "message",
      T: EnvironmentHistoryLifecycleEvent,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentEffectiveHistoryEvent
     */
    const EnvironmentEffectiveHistoryEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentEffectiveHistoryEvent", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LogicalEnvironmentScope)
    }, {
      no: 4,
      name: "event_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentUpdateEventKind)
    }, {
      no: 5,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "version",
      kind: "message",
      T: EnvironmentVersionSummary,
      opt: true
    }, {
      no: 8,
      name: "fallback_version",
      kind: "message",
      T: EnvironmentVersionSummary,
      opt: true
    }, {
      no: 9,
      name: "setup_run",
      kind: "message",
      T: EnvironmentSetupRunLink,
      opt: true
    }, {
      no: 10,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "restore_metadata",
      kind: "message",
      T: EnvironmentVersionRestoreMetadata,
      opt: true
    }, {
      no: 13,
      name: "recorded_via",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentHistoryRequest
     */
    const GetEnvironmentHistoryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentHistoryRequest", () => [{
      no: 1,
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 2,
      name: "environment_public_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "dashboard_scope_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetEnvironmentHistoryResponse
     */
    const GetEnvironmentHistoryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEnvironmentHistoryResponse", () => [{
      no: 1,
      name: "effective_events",
      kind: "message",
      T: EnvironmentEffectiveHistoryEvent,
      repeated: true
    }, {
      no: 2,
      name: "environment_histories",
      kind: "message",
      T: EnvironmentHistoryObject,
      repeated: true
    }, {
      no: 3,
      name: "truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "dashboard_scope_unavailable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamEnvironmentRequest
     */
    const DeleteTeamEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamEnvironmentRequest", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "write_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentWriteSource),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteTeamEnvironmentResponse
     */
    const DeleteTeamEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteTeamEnvironmentResponse", []);

    /**
     * @generated from message aiserver.v1.RestoreEnvironmentVersionRequest
     */
    const RestoreEnvironmentVersionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RestoreEnvironmentVersionRequest", () => [{
      no: 1,
      name: "environment_version_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "target_scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LogicalEnvironmentScope)
    }, {
      no: 3,
      name: "target_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "delete_personal_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RestoreEnvironmentVersionResponse
     */
    const RestoreEnvironmentVersionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RestoreEnvironmentVersionResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: LogicalEnvironment,
      opt: true
    }]);