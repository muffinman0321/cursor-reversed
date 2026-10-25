const EventSubscription = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EventSubscription", () => [{
      no: 1,
      name: "subscription_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "subscription_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "subscription_args_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "subscription_metadata_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "open_time_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 11,
      name: "expires_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 12,
      name: "last_delivered_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 13,
      name: "delivery_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListEventSubscriptionsRequest
     */
    const ListEventSubscriptionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListEventSubscriptionsRequest", () => [{
      no: 1,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListEventSubscriptionsResponse
     */
    const ListEventSubscriptionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListEventSubscriptionsResponse", () => [{
      no: 1,
      name: "subscriptions",
      kind: "message",
      T: EventSubscription,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CloseEventSubscriptionRequest
     */
    const CloseEventSubscriptionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloseEventSubscriptionRequest", () => [{
      no: 1,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "subscription_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CloseEventSubscriptionResponse
     */
    const CloseEventSubscriptionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloseEventSubscriptionResponse", () => [{
      no: 1,
      name: "closed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Structured external-source metadata captured at agent start time.
     * Each sub-message groups the fields for a single integration source.
     * Populated on both StartBackgroundComposerFromSnapshotRequest (persisted to S3)
     * and BackgroundComposer (returned in API responses).
     *
     * @generated from message aiserver.v1.ExternalSourceMetadata
     */
    const ExternalSourceMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ExternalSourceMetadata", () => [{
      no: 1,
      name: "slack",
      kind: "message",
      T: SlackSourceMetadata,
      opt: true
    }, {
      no: 2,
      name: "linear",
      kind: "message",
      T: LinearSourceMetadata,
      opt: true
    }, {
      no: 3,
      name: "github",
      kind: "message",
      T: GithubSourceMetadata,
      opt: true
    }, {
      no: 4,
      name: "gitlab",
      kind: "message",
      T: GitlabSourceMetadata,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PrivateWorkspaceIdentifier
     */
    const PrivateWorkspaceIdentifier = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorkspaceIdentifier", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AgentWorkspaceBinding
     */
    const AgentWorkspaceBinding = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AgentWorkspaceBinding", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "private_workspace_identifier",
      kind: "message",
      T: PrivateWorkspaceIdentifier,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudSubagentTaskLineage
     */
    const CloudSubagentTaskLineage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudSubagentTaskLineage", () => [{
      no: 1,
      name: "parent_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CloudSubagentSubscriptionResourceLineage
     */
    const CloudSubagentSubscriptionResourceLineage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudSubagentSubscriptionResourceLineage", () => [{
      no: 1,
      name: "route_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "route_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Parent and lineage of a Task, EventSubscription, or adopted child.
     *
     * @generated from message aiserver.v1.CloudSubagentParentReference
     */
    const CloudSubagentParentReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudSubagentParentReference", () => [{
      no: 1,
      name: "parent_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "parent_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "parent_agent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudSubagentParentAgentType)
    }, {
      no: 5,
      name: "subagent_type_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "parent_spawn_kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudSubagentParentSpawnKind),
      opt: true
    }, {
      no: 7,
      name: "parent_spawn_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "task",
      kind: "message",
      T: CloudSubagentTaskLineage,
      oneof: "lineage"
    }, {
      no: 9,
      name: "subscription_resource",
      kind: "message",
      T: CloudSubagentSubscriptionResourceLineage,
      oneof: "lineage"
    }]);

    /**
     * @generated from message aiserver.v1.SlackSourceMetadata
     */
    const SlackSourceMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlackSourceMetadata", () => [{
      no: 1,
      name: "channel_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "channel_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "message_timestamp",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "message_permalink",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.LinearSourceMetadata
     */
    const LinearSourceMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinearSourceMetadata", () => [{
      no: 1,
      name: "issue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "org_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "issue_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "issue_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GithubSourceMetadata
     */
    const GithubSourceMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GithubSourceMetadata", () => [{
      no: 1,
      name: "issue_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "pr_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "pr_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "issue_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "issue_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GitlabSourceMetadata
     */
    const GitlabSourceMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GitlabSourceMetadata", () => [{
      no: 1,
      name: "mr_iid",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 2,
      name: "mr_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "mr_web_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PinBackgroundComposersRequest
     */
    const PinBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PinBackgroundComposersRequest", () => [{
      no: 1,
      name: "bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PinBackgroundComposersResponse
     */
    const PinBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PinBackgroundComposersResponse", []);

    /**
     * @generated from message aiserver.v1.UnpinBackgroundComposersRequest
     */
    const UnpinBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnpinBackgroundComposersRequest", () => [{
      no: 1,
      name: "bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UnpinBackgroundComposersResponse
     */
    const UnpinBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnpinBackgroundComposersResponse", []);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposersResponse
     */
    const ListBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposersResponse", () => [{
      no: 1,
      name: "composers",
      kind: "message",
      T: BackgroundComposer,
      repeated: true
    }, {
      no: 2,
      name: "did_load_status",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "has_more",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "next_page_offset",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 5,
      name: "participants",
      kind: "message",
      T: BackgroundComposerParticipant,
      repeated: true
    }, {
      no: 6,
      name: "pinned_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "did_load_pinned_state",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "can_use_background_agents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * A repository entry in a multi-repo environment configuration.
     *
     * @generated from message aiserver.v1.EnvironmentRepoEntry
     */
    const EnvironmentRepoEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentRepoEntry", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Specifies which repo and file path holds the canonical environment.json.
     * The repo_url must match one of the entries in EnvironmentRepoConfig.repos.
     * For explicit logical-environment starts, VM startup resolves environment
     * config in this order:
     * 1. This SCM file, when set and readable. Its snapshot field is ignored.
     * 2. The latest saved environmentVersion content or snapshot id for the
     *    requested environment id/public id.
     * 3. The legacy environment.json/database/default fallback path.
     *
     * @generated from message aiserver.v1.EnvironmentJsonFileLocation
     */
    const EnvironmentJsonFileLocation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentJsonFileLocation", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Structured repo configuration for an environment. Used for single-repo,
     * multi-repo, and no-repo environments:
     *   - `repos.length == 0` (no-repo) is only valid when the start request
     *     also carries a `DevcontainerStartingPoint.environment_id`. In this
     *     mode, the VM boots with an empty `/workspace` and the Environment's
     *     own install script handles any bootstrapping. No SCM access check
     *     runs and no git clone is performed.
     *   - `repos.length == 1` is the degenerate single-repo case.
     *   - `repos.length > 1` activates multi-repo behaviour (extra clone
     *     paths, the `remote_url` parameter on ManagePullRequest, etc.).
     * When `repos` is non-empty, the first entry is always the primary
     * workspace root; additional entries are cloned alongside it. All repos
     * listed are mandatory for cloud-agent startup: the backend verifies that
     * the caller can access every repo before provisioning the VM, and
     * startup fails if any repo is inaccessible.
     *
     * @generated from message aiserver.v1.EnvironmentRepoConfig
     */
    const EnvironmentRepoConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentRepoConfig", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: EnvironmentRepoEntry,
      repeated: true
    }, {
      no: 2,
      name: "environment_json_location",
      kind: "message",
      T: EnvironmentJsonFileLocation,
      opt: true
    }]);

    /**
     * Per-repo branch/tag/commit override for a single start request. These are
     * transient and never persisted as part of the environment definition.
     *
     * @generated from message aiserver.v1.RepoStartingRef
     */
    const RepoStartingRef = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoStartingRef", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "base_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DevcontainerStartingPoint
     */
    const DevcontainerStartingPoint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DevcontainerStartingPoint", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "user_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "cursor_server_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "environment_json_override",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "git_diff_to_apply",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GitDiff
    }, {
      no: 9,
      name: "dont_allow_reading_environment_json_from_database",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "skip_build_caches",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 12,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "environment_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 15,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "starting_refs",
      kind: "message",
      T: RepoStartingRef,
      repeated: true
    }, {
      no: 17,
      name: "target_selection",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StartTargetSelection),
      opt: true
    }, {
      no: 18,
      name: "use_hidden_no_repo_environment",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GrindModeConfig
     */
    const GrindModeConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrindModeConfig", () => [{
      no: 1,
      name: "time_budget_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "start_time_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 3,
      name: "phase",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GrindModeConfig_Phase)
    }, {
      no: 4,
      name: "auto_proceed_after_planning",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "time_budget_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 6,
      name: "grind_prompt_calibrate_effort",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Track the current phase of Grind Mode
     *
     * @generated from enum aiserver.v1.GrindModeConfig.Phase
     */
    const GrindModeConfig_Phase = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GrindModeConfig.Phase", [{
      no: 0,
      name: "PHASE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PHASE_PLANNING",
      localName: "PLANNING"
    }, {
      no: 2,
      name: "PHASE_EXECUTING",
      localName: "EXECUTING"
    }, {
      no: 3,
      name: "PHASE_CONTROLLER",
      localName: "CONTROLLER"
    }]);

    /**
     * Grind mode tracking state persisted across turns.
     * Stored as a blob, referenced by blob ID in CloudAgentState.
     *
     * @generated from message aiserver.v1.GrindModeTrackingState
     */
    const GrindModeTrackingState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GrindModeTrackingState", () => [{
      no: 1,
      name: "no_tool_turn_streak",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "pending_done_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "final_summary_requested",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "start_time_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AdmittedCustomModeState
     */
    const AdmittedCustomModeState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdmittedCustomModeState", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.CustomModeSource)
    }, {
      no: 6,
      name: "source_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "source_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "active_reminder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "admitted_by_turn_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "managed_skill_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "plugin_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Client-authored attribution for the accepted environment-setup run event.
     * The backend validates and consumes this at the start boundary; it is not
     * persisted with the agent's durable start request.
     *
     * @generated from message aiserver.v1.EnvironmentSetupRunStartedMetadata
     */
    const EnvironmentSetupRunStartedMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnvironmentSetupRunStartedMetadata", () => [{
      no: 1,
      name: "setup_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "surface",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "entrypoint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "resumed_session",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * See StartBackgroundComposerFromSnapshotRequest.eval_overrides.
     *
     * @generated from message aiserver.v1.CloudAgentEvalOverrides
     */
    const CloudAgentEvalOverrides = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentEvalOverrides", () => [{
      no: 1,
      name: "rollout",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "snapshot",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);