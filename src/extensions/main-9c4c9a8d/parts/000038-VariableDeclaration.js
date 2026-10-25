const AdminNamedAgent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminNamedAgent", () => [{
      no: 1,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "profile_picture_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "owning_user",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "owning_team",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "updated_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "sessions",
      kind: "message",
      T: AdminNamedAgentSession,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AdminListTeamNamedAgentsResponse
     */
    const AdminListTeamNamedAgentsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminListTeamNamedAgentsResponse", () => [{
      no: 1,
      name: "named_agents",
      kind: "message",
      T: AdminNamedAgent,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AdminDeleteNamedAgentRequest
     */
    const AdminDeleteNamedAgentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminDeleteNamedAgentRequest", () => [{
      no: 1,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AdminDeleteNamedAgentResponse
     */
    const AdminDeleteNamedAgentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminDeleteNamedAgentResponse", () => [{
      no: 1,
      name: "deleted_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "failed_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudAgentMemoryDbLogsRequest
     */
    const GetCloudAgentMemoryDbLogsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudAgentMemoryDbLogsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "worker_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudAgentMemoryDbLogsResponse
     */
    const GetCloudAgentMemoryDbLogsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudAgentMemoryDbLogsResponse", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: CloudAgentMemoryDbLogEntry,
      repeated: true
    }, {
      no: 2,
      name: "truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentMemoryDbLogEntry
     */
    const CloudAgentMemoryDbLogEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentMemoryDbLogEntry", () => [{
      no: 2,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentMemoryDbLogSource)
    }, {
      no: 3,
      name: "worker_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 4,
      name: "event",
      kind: "message",
      T: _anyrun_v1_pod_event_pb_js__WEBPACK_IMPORTED_MODULE_4__.PodEvent,
      oneof: "log"
    }, {
      no: 5,
      name: "waterfall_update",
      kind: "message",
      T: _waterfall_update_pb_js__WEBPACK_IMPORTED_MODULE_17__.WaterfallUpdate,
      oneof: "log"
    }]);

    /**
     * Request to create a shareable link for a cloud agent
     *
     * @generated from message aiserver.v1.CreateAgentShareRequest
     */
    const CreateAgentShareRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateAgentShareRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response with the share URL
     *
     * @generated from message aiserver.v1.CreateAgentShareResponse
     */
    const CreateAgentShareResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateAgentShareResponse", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "share_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Request to get agent share preview (no auth required)
     *
     * @generated from message aiserver.v1.GetAgentSharePreviewRequest
     */
    const GetAgentSharePreviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAgentSharePreviewRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "include_preview_image",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Response with preview data for OG image generation
     *
     * @generated from message aiserver.v1.GetAgentSharePreviewResponse
     */
    const GetAgentSharePreviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetAgentSharePreviewResponse", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "artifact_image_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "preview_image_png",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * Request to list active private workers for the current user
     *
     * @generated from message aiserver.v1.ListPrivateWorkersRequest
     */
    const ListPrivateWorkersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPrivateWorkersRequest", () => [{
      no: 1,
      name: "status_filter",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrivateWorkerStatusFilter)
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "list_scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrivateWorkerListScope)
    }]);

    /**
     * Response with list of active private workers
     *
     * @generated from message aiserver.v1.ListPrivateWorkersResponse
     */
    const ListPrivateWorkersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPrivateWorkersResponse", () => [{
      no: 1,
      name: "workers",
      kind: "message",
      T: PrivateWorker,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Admin/internal request to inspect a single user's private workers and
     * connected machines. Provide exactly one identifier; auth_id is preferred.
     *
     * @generated from message aiserver.v1.AdminListUserPrivateWorkersRequest
     */
    const AdminListUserPrivateWorkersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminListUserPrivateWorkersRequest", () => [{
      no: 1,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Admin/internal response describing a user's remote-control inventory.
     *
     * @generated from message aiserver.v1.AdminListUserPrivateWorkersResponse
     */
    const AdminListUserPrivateWorkersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminListUserPrivateWorkersResponse", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 5,
      name: "private_workers",
      kind: "message",
      T: PrivateWorker,
      repeated: true
    }, {
      no: 7,
      name: "remote_control_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "team_remote_control_allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AdminKillBackgroundComposerRequest
     */
    const AdminKillBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminKillBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expected_owning_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "operator_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AdminKillBackgroundComposerResponse
     */
    const AdminKillBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminKillBackgroundComposerResponse", () => [{
      no: 1,
      name: "signal_outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AdminKillBackgroundComposerSignalOutcome)
    }, {
      no: 2,
      name: "worker_release_succeeded",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AdminSettleInteractionRequest
     */
    const AdminSettleInteractionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminSettleInteractionRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "interaction_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OpenInteractionState)
    }]);

    /**
     * @generated from message aiserver.v1.AdminSettleInteractionResponse
     */
    const AdminSettleInteractionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminSettleInteractionResponse", []);

    /**
     * @generated from message aiserver.v1.AdminUnparkFollowupsRequest
     */
    const AdminUnparkFollowupsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminUnparkFollowupsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AdminUnparkFollowupsResponse
     */
    const AdminUnparkFollowupsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminUnparkFollowupsResponse", []);

    /**
     * @generated from message aiserver.v1.AdminActiveBackgroundComposer
     */
    const AdminActiveBackgroundComposer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminActiveBackgroundComposer", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "workflow_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "execution_environment",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AdminActiveBackgroundComposerExecutionEnvironment)
    }, {
      no: 6,
      name: "parent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AdminListActiveBackgroundComposersRequest
     */
    const AdminListActiveBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminListActiveBackgroundComposersRequest", () => [{
      no: 1,
      name: "expected_owning_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AdminListActiveBackgroundComposersResponse
     */
    const AdminListActiveBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminListActiveBackgroundComposersResponse", () => [{
      no: 1,
      name: "agents",
      kind: "message",
      T: AdminActiveBackgroundComposer,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AdminKillAllActiveBackgroundComposersRequest
     */
    const AdminKillAllActiveBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminKillAllActiveBackgroundComposersRequest", () => [{
      no: 1,
      name: "expected_owning_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "operator_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AdminKillAllActiveBackgroundComposerFailure
     */
    const AdminKillAllActiveBackgroundComposerFailure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminKillAllActiveBackgroundComposerFailure", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AdminKillAllActiveBackgroundComposersResponse
     */
    const AdminKillAllActiveBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminKillAllActiveBackgroundComposersResponse", () => [{
      no: 1,
      name: "matched_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "killed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "already_killed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "partial_cleanup_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "failures",
      kind: "message",
      T: AdminKillAllActiveBackgroundComposerFailure,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPendingPrivateWorkerRequestsRequest
     */
    const ListPendingPrivateWorkerRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPendingPrivateWorkerRequestsRequest", () => [{
      no: 1,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "repository",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "pool",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPendingPrivateWorkerRequestsResponse
     */
    const ListPendingPrivateWorkerRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPendingPrivateWorkerRequestsResponse", () => [{
      no: 1,
      name: "requests",
      kind: "message",
      T: PendingPrivateWorkerRequest,
      repeated: true
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "total_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "stream_cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PendingPrivateWorkerRequest
     */
    const PendingPrivateWorkerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingPrivateWorkerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "labels",
      kind: "message",
      T: PrivateWorkerLabel,
      repeated: true
    }, {
      no: 8,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 9,
      name: "user_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "repo_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "claimed_worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "wake_timeout_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 13,
      name: "repos",
      kind: "message",
      T: PrivateWorkerRequestRepo,
      repeated: true
    }]);

    /**
     * One repository a private-worker request concerns. See
     * PendingPrivateWorkerRequest.repos.
     *
     * @generated from message aiserver.v1.PrivateWorkerRequestRepo
     */
    const PrivateWorkerRequestRepo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorkerRequestRepo", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "primary",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StreamPendingPrivateWorkerRequestsRequest
     */
    const StreamPendingPrivateWorkerRequestsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPendingPrivateWorkerRequestsRequest", () => [{
      no: 1,
      name: "repository",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "pool",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamPendingPrivateWorkerRequestsResponse
     */
    const StreamPendingPrivateWorkerRequestsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPendingPrivateWorkerRequestsResponse", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PendingPrivateWorkerRequestEventType)
    }, {
      no: 2,
      name: "request",
      kind: "message",
      T: PendingPrivateWorkerRequest
    }, {
      no: 3,
      name: "cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ClaimPendingPrivateWorkerRequestRequest
     */
    const ClaimPendingPrivateWorkerRequestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClaimPendingPrivateWorkerRequestRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ClaimPendingPrivateWorkerRequestResponse
     */
    const ClaimPendingPrivateWorkerRequestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ClaimPendingPrivateWorkerRequestResponse", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReleasePrivateWorkerClaimRequest
     */
    const ReleasePrivateWorkerClaimRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReleasePrivateWorkerClaimRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReleasePrivateWorkerClaimResponse
     */
    const ReleasePrivateWorkerClaimResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReleasePrivateWorkerClaimResponse", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.FailPrivateWorkerClaimRequest
     */
    const FailPrivateWorkerClaimRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FailPrivateWorkerClaimRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.FailPrivateWorkerClaimResponse
     */
    const FailPrivateWorkerClaimResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FailPrivateWorkerClaimResponse", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PrivateWorkerRepo
     */
    const PrivateWorkerRepo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorkerRepo", () => [{
      no: 1,
      name: "owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Metadata for a private worker
     *
     * @generated from message aiserver.v1.PrivateWorker
     */
    const PrivateWorker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorker", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "connected_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 6,
      name: "user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "is_in_use",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "active_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "labels",
      kind: "message",
      T: PrivateWorkerLabel,
      repeated: true
    }, {
      no: 12,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "machine_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "repos",
      kind: "message",
      T: PrivateWorkerRepo,
      repeated: true
    }]);

    /**
     * A key-value label for private worker metadata.
     * Used to annotate workers with properties for filtering and selection.
     *
     * @generated from message aiserver.v1.PrivateWorkerLabel
     */
    const PrivateWorkerLabel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorkerLabel", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A durable pool entry; the *_worker_count fields are live counts merged
     * from the connected-worker registry.
     *
     * @generated from message aiserver.v1.PrivateWorkerPool
     */
    const PrivateWorkerPool = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorkerPool", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrivateWorkerPoolScope)
    }, {
      no: 2,
      name: "owner_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "pool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "connected_worker_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "in_use_worker_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "first_seen_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 10,
      name: "last_seen_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 11,
      name: "is_stale",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "worker_ready_timeout_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 13,
      name: "request_counts",
      kind: "message",
      T: PrivateWorkerPoolRequestCounts,
      opt: true
    }]);

    /**
     * Live requests for one pool, by where they sit in the worker-acquisition
     * lifecycle. Each request is counted in exactly one bucket.
     *
     * @generated from message aiserver.v1.PrivateWorkerPoolRequestCounts
     */
    const PrivateWorkerPoolRequestCounts = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorkerPoolRequestCounts", () => [{
      no: 1,
      name: "pending",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "waking",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "claimed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Request to list durable self-hosted worker pools. Reuses PrivateWorkerListScope:
     * TEAM_POOL returns the team's pools, PERSONAL returns the user's pools, and
     * ALL/UNSPECIFIED returns both.
     *
     * @generated from message aiserver.v1.ListPrivateWorkerPoolsRequest
     */
    const ListPrivateWorkerPoolsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsRequest", () => [{
      no: 1,
      name: "list_scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrivateWorkerListScope)
    }, {
      no: 2,
      name: "include_stale",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "include_request_counts",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListPrivateWorkerPoolsResponse
     */
    const ListPrivateWorkerPoolsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPrivateWorkerPoolsResponse", () => [{
      no: 1,
      name: "pools",
      kind: "message",
      T: PrivateWorkerPool,
      repeated: true
    }]);

    /**
     * A target a Project may place workers on: one of the owner's personal
     * workers by worker id, a team pool by name, another of the owner's Cloud
     * Agent environments by public id, or a repo by URL. Clients that predate an
     * arm see an unset oneof and skip the entry.
     *
     * @generated from message aiserver.v1.PlacementGrantTarget
     */
    const PlacementGrantTarget = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantTarget", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "target"
    }, {
      no: 2,
      name: "pool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "target"
    }, {
      no: 3,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "target"
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "target"
    }]);

    /**
     * @generated from message aiserver.v1.PlacementGrantConnectedWorker
     */
    const PlacementGrantConnectedWorker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantConnectedWorker", () => [{
      no: 1,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "in_use",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * An allowed worker that is not connected right now.
     *
     * @generated from message aiserver.v1.PlacementGrantOfflineWorker
     */
    const PlacementGrantOfflineWorker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantOfflineWorker", []);

    /**
     * @generated from message aiserver.v1.PlacementGrantPool
     */
    const PlacementGrantPool = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantPool", () => [{
      no: 1,
      name: "connected_worker_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * An allowed Cloud Agent environment. Only allowed environments are listed.
     *
     * @generated from message aiserver.v1.PlacementGrantEnvironment
     */
    const PlacementGrantEnvironment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantEnvironment", []);