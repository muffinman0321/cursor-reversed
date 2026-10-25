const PlacementGrantRepo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantRepo", []);

    /**
     * @generated from message aiserver.v1.PlacementGrantEntry
     */
    const PlacementGrantEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantEntry", () => [{
      no: 1,
      name: "target",
      kind: "message",
      T: PlacementGrantTarget
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allowed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "connected",
      kind: "message",
      T: PlacementGrantConnectedWorker,
      oneof: "connection"
    }, {
      no: 5,
      name: "offline",
      kind: "message",
      T: PlacementGrantOfflineWorker,
      oneof: "connection"
    }, {
      no: 6,
      name: "pool",
      kind: "message",
      T: PlacementGrantPool,
      oneof: "connection"
    }, {
      no: 7,
      name: "environment",
      kind: "message",
      T: PlacementGrantEnvironment,
      oneof: "connection"
    }, {
      no: 8,
      name: "repo",
      kind: "message",
      T: PlacementGrantRepo,
      oneof: "connection"
    }]);

    /**
     * enabled means placement grants are enforced for this Project's team and the
     * caller is the Project owner; when it is false, entries is empty. Allowed
     * entries come first.
     *
     * @generated from message aiserver.v1.PlacementGrantsView
     */
    const PlacementGrantsView = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PlacementGrantsView", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "entries",
      kind: "message",
      T: PlacementGrantEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPlacementGrantsRequest
     */
    const ListPlacementGrantsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPlacementGrantsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListPlacementGrantsResponse
     */
    const ListPlacementGrantsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPlacementGrantsResponse", () => [{
      no: 1,
      name: "view",
      kind: "message",
      T: PlacementGrantsView
    }]);

    /**
     * @generated from message aiserver.v1.UpdatePlacementGrantsRequest
     */
    const UpdatePlacementGrantsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePlacementGrantsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "allow",
      kind: "message",
      T: PlacementGrantTarget,
      repeated: true
    }, {
      no: 3,
      name: "revoke",
      kind: "message",
      T: PlacementGrantTarget,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdatePlacementGrantsResponse
     */
    const UpdatePlacementGrantsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePlacementGrantsResponse", () => [{
      no: 1,
      name: "view",
      kind: "message",
      T: PlacementGrantsView
    }]);

    /**
     * Request to explicitly register a durable pool. The owner is resolved
     * server-side from auth (user id for USER scope, team id for TEAM scope) — it is
     * never client-supplied. Both repo fields are omitted for an any-repo pool.
     *
     * @generated from message aiserver.v1.RegisterPrivateWorkerPoolRequest
     */
    const RegisterPrivateWorkerPoolRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrivateWorkerPoolScope)
    }, {
      no: 2,
      name: "pool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "worker_ready_timeout_seconds",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RegisterPrivateWorkerPoolResponse
     */
    const RegisterPrivateWorkerPoolResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RegisterPrivateWorkerPoolResponse", () => [{
      no: 1,
      name: "registered",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Request to deregister (soft-delete) a durable pool. The owner is resolved
     * server-side from auth (user id for USER scope, team id for TEAM scope) — it is
     * never client-supplied.
     *
     * @generated from message aiserver.v1.DeregisterPrivateWorkerPoolRequest
     */
    const DeregisterPrivateWorkerPoolRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolRequest", () => [{
      no: 1,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PrivateWorkerPoolScope)
    }, {
      no: 2,
      name: "pool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeregisterPrivateWorkerPoolResponse
     */
    const DeregisterPrivateWorkerPoolResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeregisterPrivateWorkerPoolResponse", () => [{
      no: 1,
      name: "deregistered",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Identity-based filter applied at worker selection time, in addition to the
     * label AND-match. When set on a StartBackgroundComposerFromSnapshotRequest,
     * worker selection requires that each candidate worker's registry record has
     * `user_id === owner_cursor_user_id`. Used to pin cloud-agent runs to a
     * specific submitter's personal self-hosted ("My Machines") workers even when
     * the requested `name=` label is operator-chosen and not globally unique.
     *
     * @generated from message aiserver.v1.PrivateWorkerOwnerFilter
     */
    const PrivateWorkerOwnerFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateWorkerOwnerFilter", () => [{
      no: 1,
      name: "owner_cursor_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Request for GetPrivateWorkersSummary
     *
     * @generated from message aiserver.v1.GetPrivateWorkersSummaryRequest
     */
    const GetPrivateWorkersSummaryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryRequest", []);

    /**
     * Response for GetPrivateWorkersSummary
     *
     * @generated from message aiserver.v1.GetPrivateWorkersSummaryResponse
     */
    const GetPrivateWorkersSummaryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPrivateWorkersSummaryResponse", () => [{
      no: 1,
      name: "user_summary",
      kind: "message",
      T: UserWorkerSummary,
      opt: true
    }, {
      no: 2,
      name: "team_summary",
      kind: "message",
      T: TeamWorkerSummary,
      opt: true
    }, {
      no: 3,
      name: "team_limit_summary",
      kind: "message",
      T: TeamWorkerLimitSummary,
      opt: true
    }]);

    /**
     * Summary of a user's own private workers
     *
     * @generated from message aiserver.v1.UserWorkerSummary
     */
    const UserWorkerSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UserWorkerSummary", () => [{
      no: 1,
      name: "total_connected",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "in_use",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "team_workers_in_use_by_user",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Summary of team's private workers (visible to admins and service accounts)
     *
     * @generated from message aiserver.v1.TeamWorkerSummary
     */
    const TeamWorkerSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamWorkerSummary", () => [{
      no: 1,
      name: "total_connected",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "in_use",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Team worker connection limit and current usage
     *
     * @generated from message aiserver.v1.TeamWorkerLimitSummary
     */
    const TeamWorkerLimitSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamWorkerLimitSummary", () => [{
      no: 1,
      name: "total_connected",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "max_workers",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Request for GetPrivateWorker
     *
     * @generated from message aiserver.v1.GetPrivateWorkerRequest
     */
    const GetPrivateWorkerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPrivateWorkerRequest", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response for GetPrivateWorker
     *
     * @generated from message aiserver.v1.GetPrivateWorkerResponse
     */
    const GetPrivateWorkerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPrivateWorkerResponse", () => [{
      no: 1,
      name: "worker",
      kind: "message",
      T: PrivateWorker
    }]);

    /**
     * Request for ReleasePrivateWorker
     *
     * @generated from message aiserver.v1.ReleasePrivateWorkerRequest
     */
    const ReleasePrivateWorkerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReleasePrivateWorkerRequest", () => [{
      no: 1,
      name: "worker_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response for ReleasePrivateWorker
     *
     * @generated from message aiserver.v1.ReleasePrivateWorkerResponse
     */
    const ReleasePrivateWorkerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReleasePrivateWorkerResponse", []);

    /**
     * @generated from message aiserver.v1.BatchRefreshPullRequestStatusRequest
     */
    const BatchRefreshPullRequestStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusRequest", () => [{
      no: 1,
      name: "bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BatchRefreshPullRequestStatusResponse
     */
    const BatchRefreshPullRequestStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BatchRefreshPullRequestStatusResponse", () => [{
      no: 1,
      name: "results",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: GetDetailedPullRequestStatusResponse
      }
    }, {
      no: 2,
      name: "failed_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Client-side only: wrapper for atomic binary caching of background composer details.
     *
     * @generated from message aiserver.v1.BackgroundComposerCachedDetailsProto
     */
    const BackgroundComposerCachedDetailsProto = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerCachedDetailsProto", () => [{
      no: 1,
      name: "diff_changes_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "detailed_diff",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GetDiffResponse
    }, {
      no: 3,
      name: "bc",
      kind: "message",
      T: DetailedBackgroundComposer
    }]);

    /**
     * @generated from message aiserver.v1.AttachAgentStartupTraceRequest
     */
    const AttachAgentStartupTraceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachAgentStartupTraceRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "last_event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AttachAgentStartupTraceResponse
     */
    const AttachAgentStartupTraceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachAgentStartupTraceResponse", () => [{
      no: 1,
      name: "event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "trace_event",
      kind: "message",
      T: _agent_startup_trace_pb_js__WEBPACK_IMPORTED_MODULE_26__.AgentStartupTraceEvent
    }]);

    /**
     * @generated from message aiserver.v1.CloudCanvasDiagnostic
     */
    const CloudCanvasDiagnostic = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudCanvasDiagnostic", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "severity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: CloudCanvasDiagnosticRange,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudCanvasDiagnosticRange
     */
    const CloudCanvasDiagnosticRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudCanvasDiagnosticRange", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: CloudCanvasDiagnosticPosition
    }, {
      no: 2,
      name: "end",
      kind: "message",
      T: CloudCanvasDiagnosticPosition
    }]);

    /**
     * @generated from message aiserver.v1.CloudCanvasDiagnosticPosition
     */
    const CloudCanvasDiagnosticPosition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudCanvasDiagnosticPosition", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "character",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.WriteCanvasRequest
     */
    const WriteCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteCanvasRequest", () => [{
      no: 1,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "if_match",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WriteCanvasOk
     */
    const WriteCanvasOk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteCanvasOk", () => [{
      no: 1,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WriteCanvasFailure
     */
    const WriteCanvasFailure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(WriteCanvasFailReason)
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: CloudCanvasDiagnostic,
      repeated: true
    }, {
      no: 3,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WriteCanvasResponse
     */
    const WriteCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteCanvasResponse", () => [{
      no: 1,
      name: "ok",
      kind: "message",
      T: WriteCanvasOk,
      oneof: "outcome"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: WriteCanvasFailure,
      oneof: "outcome"
    }]);

    /**
     * @generated from message aiserver.v1.ReadCanvasRequest
     */
    const ReadCanvasRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadCanvasRequest", () => [{
      no: 1,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadCanvasOk
     */
    const ReadCanvasOk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadCanvasOk", () => [{
      no: 1,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "etag",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadCanvasFailure
     */
    const ReadCanvasFailure = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadCanvasFailure", () => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReadCanvasFailReason)
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReadCanvasResponse
     */
    const ReadCanvasResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadCanvasResponse", () => [{
      no: 1,
      name: "ok",
      kind: "message",
      T: ReadCanvasOk,
      oneof: "outcome"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: ReadCanvasFailure,
      oneof: "outcome"
    }]);

    /**
     * @generated from message aiserver.v1.PromptUploadPart
     */
    const PromptUploadPart = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PromptUploadPart", () => [{
      no: 1,
      name: "part_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "offset_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.PresignPromptUploadRequest
     */
    const PresignPromptUploadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PresignPromptUploadRequest", () => [{
      no: 1,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "mime_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "content_length_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PresignPromptUploadResponse
     */
    const PresignPromptUploadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PresignPromptUploadResponse", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "urls_expire_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "multipart",
      kind: "message",
      T: PresignPromptUploadResponse_Multipart,
      oneof: "upload"
    }]);

    /**
     * @generated from message aiserver.v1.PresignPromptUploadResponse.Multipart
     */
    const PresignPromptUploadResponse_Multipart = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PresignPromptUploadResponse.Multipart", () => [{
      no: 1,
      name: "s3_upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "parts",
      kind: "message",
      T: PromptUploadPart,
      repeated: true
    }, {
      no: 3,
      name: "part_size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }], {
      localName: "PresignPromptUploadResponse_Multipart"
    });

    /**
     * @generated from message aiserver.v1.CompletePromptUploadRequest
     */
    const CompletePromptUploadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompletePromptUploadRequest", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "s3_upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompletePromptUploadResponse
     */
    const CompletePromptUploadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompletePromptUploadResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PromptUploadCompletionStatus)
    }, {
      no: 2,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.AbortPromptUploadRequest
     */
    const AbortPromptUploadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AbortPromptUploadRequest", () => [{
      no: 1,
      name: "upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "s3_upload_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AbortPromptUploadResponse
     */
    const AbortPromptUploadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AbortPromptUploadResponse", []);

    /**
     * Named secret collection. Public id is the URL id; the product bigint is
     * never returned to clients.
     *
     * @generated from message aiserver.v1.Keyring
     */
    const Keyring = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Keyring", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringScope)
    }, {
      no: 4,
      name: "owning_team",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "owning_user",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "secret_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "created_by_user_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 10,
      name: "can_manage",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "can_attach",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListKeyringsRequest
     */
    const ListKeyringsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListKeyringsRequest", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(KeyringListMode)
    }]);

    /**
     * @generated from message aiserver.v1.ListKeyringsResponse
     */
    const ListKeyringsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListKeyringsResponse", () => [{
      no: 1,
      name: "keyrings",
      kind: "message",
      T: Keyring,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetKeyringRequest
     */
    const GetKeyringRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetKeyringResponse
     */
    const GetKeyringResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: Keyring,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateKeyringRequest
     */
    const CreateKeyringRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateKeyringRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateKeyringResponse
     */
    const CreateKeyringResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: Keyring
    }]);

    /**
     * @generated from message aiserver.v1.CreateKeyringFromTeamSecretsRequest
     */
    const CreateKeyringFromTeamSecretsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsRequest", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "secret_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "initial_grants",
      kind: "message",
      T: KeyringGrant,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateKeyringFromTeamSecretsResponse
     */
    const CreateKeyringFromTeamSecretsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateKeyringFromTeamSecretsResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: Keyring
    }, {
      no: 2,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CopyTeamSecretsToKeyringRequest
     */
    const CopyTeamSecretsToKeyringRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "secret_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CopyTeamSecretsToKeyringResponse
     */
    const CopyTeamSecretsToKeyringResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CopyTeamSecretsToKeyringResponse", () => [{
      no: 1,
      name: "copied_secret_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RenameKeyringRequest
     */
    const RenameKeyringRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RenameKeyringResponse
     */
    const RenameKeyringResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RenameKeyringResponse", () => [{
      no: 1,
      name: "keyring",
      kind: "message",
      T: Keyring
    }]);

    /**
     * @generated from message aiserver.v1.DeleteKeyringRequest
     */
    const DeleteKeyringRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteKeyringRequest", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteKeyringResponse
     */
    const DeleteKeyringResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteKeyringResponse", []);

    /**
     * @generated from message aiserver.v1.KeyringSecret
     */
    const KeyringSecret = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KeyringSecret", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.BackgroundComposerSecretLevel)
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "updated_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ListKeyringSecretsRequest
     */
    const ListKeyringSecretsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListKeyringSecretsRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListKeyringSecretsResponse
     */
    const ListKeyringSecretsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListKeyringSecretsResponse", () => [{
      no: 1,
      name: "secrets",
      kind: "message",
      T: KeyringSecret,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateKeyringSecretRequest
     */
    const CreateKeyringSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateKeyringSecretRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.BackgroundComposerSecretLevel)
    }]);

    /**
     * @generated from message aiserver.v1.CreateKeyringSecretResponse
     */
    const CreateKeyringSecretResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateKeyringSecretResponse", []);

    /**
     * @generated from message aiserver.v1.UpdateKeyringSecretRequest
     */
    const UpdateKeyringSecretRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateKeyringSecretRequest", () => [{
      no: 1,
      name: "keyring_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.BackgroundComposerSecretLevel),
      opt: true
    }]);