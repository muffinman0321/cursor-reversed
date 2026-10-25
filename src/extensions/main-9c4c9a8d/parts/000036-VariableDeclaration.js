const DisablePullRequestAutoMergeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisablePullRequestAutoMergeResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "pr_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Port configuration from environment.json
     *
     * @generated from message aiserver.v1.EnvironmentPort
     */
    const EnvironmentPort = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentPort", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "port",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Request to register a push notification token for the current user
     *
     * @generated from message aiserver.v1.RegisterPushNotificationTokenRequest
     */
    const RegisterPushNotificationTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterPushNotificationTokenRequest", () => [{
      no: 1,
      name: "token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "platform",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PushPlatform)
    }, {
      no: 3,
      name: "device_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "bundle_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Empty response after successful registration
     *
     * @generated from message aiserver.v1.RegisterPushNotificationTokenResponse
     */
    const RegisterPushNotificationTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterPushNotificationTokenResponse", []);

    /**
     * Request to delete an existing push notification token for the current user
     *
     * @generated from message aiserver.v1.DeletePushNotificationTokenRequest
     */
    const DeletePushNotificationTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePushNotificationTokenRequest", () => [{
      no: 1,
      name: "device_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "platform",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PushPlatform)
    }]);

    /**
     * Empty response after successful deletion
     *
     * @generated from message aiserver.v1.DeletePushNotificationTokenResponse
     */
    const DeletePushNotificationTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePushNotificationTokenResponse", []);

    /**
     * @generated from message aiserver.v1.ResolveOriginAgentApprovalRequest
     */
    const ResolveOriginAgentApprovalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveOriginAgentApprovalRequest", () => [{
      no: 1,
      name: "approval_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "resolution",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OriginAgentApprovalResolution)
    }]);

    /**
     * @generated from message aiserver.v1.ResolveOriginAgentApprovalResponse
     */
    const ResolveOriginAgentApprovalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveOriginAgentApprovalResponse", () => [{
      no: 1,
      name: "accepted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetOriginAgentApprovalRequest
     */
    const GetOriginAgentApprovalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOriginAgentApprovalRequest", () => [{
      no: 1,
      name: "approval_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOriginAgentApprovalResponse
     */
    const GetOriginAgentApprovalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOriginAgentApprovalResponse", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "approval",
      kind: "message",
      T: BackgroundComposerApprovalUpdate,
      opt: true
    }]);

    /**
     * One agent row of the iOS Live Activity content state. Wire mirror of the
     * client's CursorActivityShared.AgentEntry (mobile/src/ios): field names and
     * types must stay in lockstep with that Codable type because the backend
     * re-encodes this state as the APNs `content-state` JSON that ActivityKit
     * decodes on-device. Dates travel as epoch-1970 seconds (ActivityKit's remote
     * decode expects epoch-second numbers, not ISO 8601 strings).
     *
     * The client authors every field of every entry it uploads. On a status
     * transition the backend overlays only the terminal fields of the matching
     * entry (status, finished_at_epoch_seconds, result_type, lines_added,
     * lines_removed, changed_files); it never authors titles, ordering, or
     * membership.
     *
     * @generated from message aiserver.v1.LiveActivityAgentEntry
     */
    const LiveActivityAgentEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LiveActivityAgentEntry", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }, {
      no: 4,
      name: "started_at_epoch_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "repo_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "finished_at_epoch_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "result_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "lines_removed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 11,
      name: "changed_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 12,
      name: "project_started_at_epoch_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * Full Live Activity content state — what the lock screen currently renders.
     * ActivityKit replaces content state wholesale (no partial patches), so pushes
     * always carry the complete agent list.
     *
     * @generated from message aiserver.v1.LiveActivityContentState
     */
    const LiveActivityContentState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LiveActivityContentState", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: LiveActivityAgentEntry,
      repeated: true
    }]);

    /**
     * Upsert the device's Live Activity registration. Sent on activity-token
     * arrival/rotation and whenever the client's visible content state changes.
     *
     * @generated from message aiserver.v1.SyncLiveActivityRequest
     */
    const SyncLiveActivityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncLiveActivityRequest", () => [{
      no: 1,
      name: "device_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "platform",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PushPlatform)
    }, {
      no: 3,
      name: "activity_push_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "content_state",
      kind: "message",
      T: LiveActivityContentState
    }, {
      no: 5,
      name: "state_version",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */
    }, {
      no: 6,
      name: "bundle_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SyncLiveActivityResponse
     */
    const SyncLiveActivityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SyncLiveActivityResponse", []);

    /**
     * Drop every Live Activity registration for this (user, device, platform).
     *
     * @generated from message aiserver.v1.DeleteLiveActivityRequest
     */
    const DeleteLiveActivityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteLiveActivityRequest", () => [{
      no: 1,
      name: "device_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "platform",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PushPlatform)
    }]);

    /**
     * @generated from message aiserver.v1.DeleteLiveActivityResponse
     */
    const DeleteLiveActivityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteLiveActivityResponse", []);

    /**
     * Request to verify that the current user has access to a background composer
     *
     * @generated from message aiserver.v1.VerifyBackgroundComposerAccessRequest
     */
    const VerifyBackgroundComposerAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VerifyBackgroundComposerAccessRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "access_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.VerifyBackgroundComposerAccessResponse
     */
    const VerifyBackgroundComposerAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VerifyBackgroundComposerAccessResponse", () => [{
      no: 1,
      name: "has_access",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "denial_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerAccessDenialReason)
    }, {
      no: 3,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Convert a draft pull request to ready for review
     *
     * @generated from message aiserver.v1.ConvertPullRequestFromDraftRequest
     */
    const ConvertPullRequestFromDraftRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConvertPullRequestFromDraftRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ConvertPullRequestFromDraftResponse
     */
    const ConvertPullRequestFromDraftResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConvertPullRequestFromDraftResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Update a pull request branch by merging the base branch into it
     *
     * @generated from message aiserver.v1.UpdatePullRequestBranchRequest
     */
    const UpdatePullRequestBranchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePullRequestBranchRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdatePullRequestBranchResponse
     */
    const UpdatePullRequestBranchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePullRequestBranchResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "new_head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentStatePersistedMetadata
     */
    const CloudAgentStatePersistedMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentStatePersistedMetadata", () => [{
      no: 1,
      name: "cloud_agent_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "timestamp_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 4,
      name: "workflow_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentWorkflowStatus)
    }, {
      no: 5,
      name: "version",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentStatePersistedMetadata_PersistedMetadataVersion)
    }]);

    /**
     * @generated from enum aiserver.v1.CloudAgentStatePersistedMetadata.PersistedMetadataVersion
     */
    const CloudAgentStatePersistedMetadata_PersistedMetadataVersion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CloudAgentStatePersistedMetadata.PersistedMetadataVersion", [{
      no: 0,
      name: "PERSISTED_METADATA_VERSION_UNSPECIFIED"
    }, {
      no: 1,
      name: "PERSISTED_METADATA_VERSION_1"
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentState
     */
    const CloudAgentState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentState", () => [{
      no: 1,
      name: "conversation_state",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationStateStructure
    }, {
      no: 2,
      name: "num_prior_interaction_updates",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "pr_body",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 4,
      name: "summary",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 5,
      name: "branch_name",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 6,
      name: "pr_url",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 8,
      name: "agent_name",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 7,
      name: "last_interaction_update_offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "starting_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "config",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 12,
      name: "local_state_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "original_prompt_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 14,
      name: "repository_info_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 15,
      name: "original_conversation_action_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 16,
      name: "video_annotations_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 17,
      name: "last_user_turn_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "last_followup_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      opt: true
    }, {
      no: 19,
      name: "continue_rebase",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "turn_start_todo_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 21,
      name: "original_request_start_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 22,
      name: "initial_turn_latency_reported",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "agent_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 24,
      name: "kickoff_message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 25,
      name: "grind_mode_config",
      kind: "message",
      T: GrindModeConfig,
      opt: true
    }, {
      no: 26,
      name: "commits",
      kind: "message",
      T: BackgroundComposerCommit,
      repeated: true
    }, {
      no: 27,
      name: "commit_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 28,
      name: "user_facing_error_details",
      kind: "message",
      T: CloudAgentErrorDetails,
      opt: true
    }, {
      no: 29,
      name: "initial_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      opt: true
    }, {
      no: 30,
      name: "num_completed_turns",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 31,
      name: "synthesis_subagent_config",
      kind: "message",
      T: SynthesisSubagentConfig,
      opt: true
    }, {
      no: 32,
      name: "start_request_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 33,
      name: "commit_reminder_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 34,
      name: "grind_mode_tracking_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 35,
      name: "workflow_control_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 36,
      name: "worker_creations",
      kind: "message",
      T: WorkerCreation,
      repeated: true
    }, {
      no: 37,
      name: "is_time_limit_expired",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 38,
      name: "resolved_egress_policy_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 39,
      name: "optimized_diff",
      kind: "message",
      T: OptimizedDiffState,
      opt: true
    }, {
      no: 40,
      name: "pending_pr_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 41,
      name: "is_pod_finalized",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 42,
      name: "next_turn_system_reminders_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 43,
      name: "cloud_plugin_manifest_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 44,
      name: "per_branch_optimized_diffs",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: OptimizedDiffState
      }
    }, {
      no: 45,
      name: "startup_warnings",
      kind: "message",
      T: CloudAgentStartupWarning,
      repeated: true
    }, {
      no: 46,
      name: "private_workspace_identifier",
      kind: "message",
      T: PrivateWorkspaceIdentifier,
      opt: true
    }, {
      no: 49,
      name: "conversation_rewind_epoch",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 50,
      name: "pending_summarization_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 51,
      name: "pending_summarization_snapshot_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 52,
      name: "admitted_custom_mode_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 53,
      name: "agent_store_artifacts_symlink_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 54,
      name: "project_details",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ProjectDetails,
      opt: true
    }, {
      no: 55,
      name: "uses_coordinator_membership",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 56,
      name: "suggested_repo_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 57,
      name: "resolved_environment_mcp_server_allowlist",
      kind: "message",
      T: EnvironmentMcpServerAllowlist,
      opt: true
    }, {
      no: 58,
      name: "new_project_seeded_empty_root",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 59,
      name: "manager_spawn_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ManagerSpawnKind),
      opt: true
    }, {
      no: 60,
      name: "carried_request_context",
      kind: "message",
      T: CarriedRequestContext,
      opt: true
    }, {
      no: 61,
      name: "voice_calls_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * Conversation-scoped RequestContext pointer. The blob is the same
     * content-addressed object CloudAgentTurnState.request_context_blob_id
     * already names; this message is only the durable mirror plus validity
     * metadata. No new blob is written when the pointer is promoted.
     *
     * @generated from message aiserver.v1.CarriedRequestContext
     */
    const CarriedRequestContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CarriedRequestContext", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "captured_at_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CarriedRequestContextSource),
      opt: true
    }, {
      no: 6,
      name: "was_complete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "conversation_rewind_epoch",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 8,
      name: "team_owned_hook_steps",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "mcp_correction_streak",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentMcpServerAllowlist
     */
    const EnvironmentMcpServerAllowlist = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentMcpServerAllowlist", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: EnvironmentMcpServerAllowlist_Entry,
      repeated: true
    }, {
      no: 2,
      name: "disable_all_mcp_servers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.EnvironmentMcpServerAllowlist.Entry
     */
    const EnvironmentMcpServerAllowlist_Entry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentMcpServerAllowlist.Entry", () => [{
      no: 1,
      name: "server_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "tool_allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "EnvironmentMcpServerAllowlist_Entry"
    });

    /**
     * @generated from message aiserver.v1.NextTurnSystemReminderEntry
     */
    const NextTurnSystemReminderEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NextTurnSystemReminderEntry", () => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(NextTurnSystemReminderKind)
    }, {
      no: 2,
      name: "reminder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.NextTurnSystemRemindersWrapper
     */
    const NextTurnSystemRemindersWrapper = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.NextTurnSystemRemindersWrapper", () => [{
      no: 1,
      name: "reminders",
      kind: "message",
      T: NextTurnSystemReminderEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PendingPullRequestData
     */
    const PendingPullRequestData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingPullRequestData", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * State of the CAS-backed optimized diff for a cloud agent.
     *
     * @generated from message aiserver.v1.OptimizedDiffState
     */
    const OptimizedDiffState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OptimizedDiffState", () => [{
      no: 1,
      name: "pending",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "state"
    }, {
      no: 2,
      name: "diff_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "state"
    }, {
      no: 3,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WorkerCreation
     */
    const WorkerCreation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorkerCreation", () => [{
      no: 1,
      name: "worker_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "created_at_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "num_completed_turns",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message aiserver.v1.SynthesisSubagentConfig
     */
    const SynthesisSubagentConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SynthesisSubagentConfig", () => [{
      no: 1,
      name: "additional_model_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "original_user_prompt_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * A transient error pushed to the conversation stream during auto-retry.
     * Intentionally a struct with a single field so it can be extended with structured error info later.
     *
     * @generated from message aiserver.v1.TransientError
     */
    const TransientError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TransientError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConversationActionReference
     */
    const ConversationActionReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationActionReference", () => [{
      no: 1,
      name: "conversation_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction,
      opt: true
    }, {
      no: 2,
      name: "conversation_action_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * Workflow control state externalized from Temporal workflow.
     * This allows the workflow to be stateless and query/update this state via activities.
     *
     * @generated from message aiserver.v1.CloudAgentWorkflowControlState
     */
    const CloudAgentWorkflowControlState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentWorkflowControlState", () => [{
      no: 1,
      name: "pending_followups",
      kind: "message",
      T: QueuedFollowup,
      repeated: true
    }, {
      no: 2,
      name: "followup_completion_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "running_desired",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "can_run_loop",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "pending_make_pr_requests",
      kind: "message",
      T: QueuedMakePRRequest,
      repeated: true
    }, {
      no: 6,
      name: "pending_open_pr_requests",
      kind: "message",
      T: QueuedOpenPRRequest,
      repeated: true
    }, {
      no: 7,
      name: "immediate_followup_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "last_updated_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 9,
      name: "completed_followup_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 10,
      name: "skipped_input_actions",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction,
      repeated: true
    }, {
      no: 11,
      name: "completed_make_pr_requests",
      kind: "message",
      T: CompletedMakePRRequest,
      repeated: true
    }, {
      no: 12,
      name: "completed_open_pr_requests",
      kind: "message",
      T: CompletedOpenPRRequest,
      repeated: true
    }, {
      no: 13,
      name: "paused_interaction_step",
      kind: "message",
      T: PausedInteractionStep,
      opt: true
    }, {
      no: 14,
      name: "pending_interaction_responses",
      kind: "message",
      T: QueuedInteractionResponse,
      repeated: true
    }, {
      no: 15,
      name: "completed_interaction_query_ids",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }, {
      no: 16,
      name: "pending_idle_followups",
      kind: "message",
      T: PendingIdleFollowup,
      repeated: true
    }, {
      no: 17,
      name: "skipped_input_action_refs",
      kind: "message",
      T: ConversationActionReference,
      repeated: true
    }, {
      no: 18,
      name: "last_completed_resubmit_followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 19,
      name: "async_subagent_completion_epoch",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 20,
      name: "pending_context_injections",
      kind: "message",
      T: PendingContextInjection,
      repeated: true
    }, {
      no: 21,
      name: "completed_injection_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 22,
      name: "completed_delivery_batch_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 23,
      name: "pending_promotions",
      kind: "message",
      T: PendingPromotion,
      repeated: true
    }, {
      no: 24,
      name: "last_abort_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 25,
      name: "next_context_injection_order",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 26,
      name: "in_flight_followup_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 27,
      name: "open_interactions",
      kind: "message",
      T: OpenInteraction,
      repeated: true
    }]);

    /**
     * A promote that arrived before its matching addFollowup signal.
     *
     * @generated from message aiserver.v1.PendingPromotion
     */
    const PendingPromotion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingPromotion", () => [{
      no: 1,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expected_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);