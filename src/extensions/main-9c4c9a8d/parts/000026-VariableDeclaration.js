const PreWarmPodResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreWarmPodResponse", []);

    /**
     * Request to wake (or recreate) an existing agent's pod.
     *
     * @generated from message aiserver.v1.WakeBackgroundComposerRequest
     */
    const WakeBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WakeBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(WakeBackgroundComposerReason)
    }]);

    /**
     * Async ack. Readiness is observed via GetMachine.
     *
     * @generated from message aiserver.v1.WakeBackgroundComposerResponse
     */
    const WakeBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WakeBackgroundComposerResponse", () => [{
      no: 1,
      name: "signaled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.AttachBackgroundComposerPodRequest
     */
    const AttachBackgroundComposerPodRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerPodRequest", () => [{
      no: 1,
      name: "pod_id",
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
     * @generated from message aiserver.v1.AttachBackgroundComposerPodResponse
     */
    const AttachBackgroundComposerPodResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse", () => [{
      no: 1,
      name: "event",
      kind: "message",
      T: AttachBackgroundComposerPodResponse_Event
    }, {
      no: 2,
      name: "updated_status",
      kind: "message",
      T: _anyrun_v1_pod_pb_js__WEBPACK_IMPORTED_MODULE_3__.PodStatus
    }]);

    /**
     * @generated from message aiserver.v1.AttachBackgroundComposerPodResponse.Event
     */
    const AttachBackgroundComposerPodResponse_Event = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AttachBackgroundComposerPodResponse.Event", () => [{
      no: 1,
      name: "event_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "event",
      kind: "message",
      T: _anyrun_v1_pod_event_pb_js__WEBPACK_IMPORTED_MODULE_4__.PodEvent
    }], {
      localName: "AttachBackgroundComposerPodResponse_Event"
    });

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerPodSnapshotRequest
     */
    const CreateBackgroundComposerPodSnapshotRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotRequest", () => [{
      no: 1,
      name: "pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
    }, {
      no: 3,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateBackgroundComposerPodSnapshotResponse
     */
    const CreateBackgroundComposerPodSnapshotResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateBackgroundComposerPodSnapshotResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest
     */
    const ChangeBackgroundComposerSnapshotVisibilityRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility
     */
    const ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [{
      no: 0,
      name: "VISIBILITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "VISIBILITY_USER",
      localName: "USER"
    }, {
      no: 2,
      name: "VISIBILITY_REPO_READ_WRITE",
      localName: "REPO_READ_WRITE"
    }, {
      no: 4,
      name: "VISIBILITY_PUBLIC",
      localName: "PUBLIC"
    }, {
      no: 5,
      name: "VISIBILITY_TEAM",
      localName: "TEAM"
    }]);

    /**
     * @generated from message aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityResponse
     */
    const ChangeBackgroundComposerSnapshotVisibilityResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityResponse", []);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerSnapshotInfoRequest
     */
    const GetBackgroundComposerSnapshotInfoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerSnapshotInfoResponse
     */
    const GetBackgroundComposerSnapshotInfoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotInfoResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerSnapshotsByBcIdRequest
     */
    const ListBackgroundComposerSnapshotsByBcIdRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "use_primary",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerSnapshotSummary
     */
    const BackgroundComposerSnapshotSummary = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerSnapshotSummary", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility)
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerSnapshotsByBcIdResponse
     */
    const ListBackgroundComposerSnapshotsByBcIdResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotsByBcIdResponse", () => [{
      no: 1,
      name: "snapshots",
      kind: "message",
      T: BackgroundComposerSnapshotSummary,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsRequest
     */
    const ListBackgroundComposerSnapshotStatusesByBcIdsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsRequest", () => [{
      no: 1,
      name: "bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "use_primary",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerSnapshotStatusByBcId
     */
    const BackgroundComposerSnapshotStatusByBcId = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerSnapshotStatusByBcId", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "visibility",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility),
      opt: true
    }, {
      no: 4,
      name: "created_at_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsResponse
     */
    const ListBackgroundComposerSnapshotStatusesByBcIdsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsResponse", () => [{
      no: 1,
      name: "snapshot_statuses",
      kind: "message",
      T: BackgroundComposerSnapshotStatusByBcId,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerSnapshotStateRequest
     */
    const GetBackgroundComposerSnapshotStateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerSnapshotStateResponse
     */
    const GetBackgroundComposerSnapshotStateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSnapshotStateResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_anyrun_v1_snapshot_pb_js__WEBPACK_IMPORTED_MODULE_5__.SnapshotState)
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.WatchBackgroundComposerSnapshotStateRequest
     */
    const WatchBackgroundComposerSnapshotStateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateRequest", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.WatchBackgroundComposerSnapshotStateResponse
     */
    const WatchBackgroundComposerSnapshotStateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WatchBackgroundComposerSnapshotStateResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_anyrun_v1_snapshot_pb_js__WEBPACK_IMPORTED_MODULE_5__.SnapshotState)
    }, {
      no: 3,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerChangesHashRequest
     */
    const GetBackgroundComposerChangesHashRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerChangesHashResponse
     */
    const GetBackgroundComposerChangesHashResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerChangesHashResponse", () => [{
      no: 1,
      name: "hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerDiffDetailsRequest
     */
    const GetBackgroundComposerDiffDetailsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerFullDiff
     */
    const BackgroundComposerFullDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerFullDiff", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "original_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "modified_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "submodule_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "git_diff",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GitDiff
    }, {
      no: 6,
      name: "full_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "base_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerDiffDetailsResponse
     */
    const GetBackgroundComposerDiffDetailsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerDiffDetailsResponse", () => [{
      no: 1,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "diffs",
      kind: "message",
      T: BackgroundComposerFullDiff,
      repeated: true
    }, {
      no: 4,
      name: "git_diffs",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GitDiff,
      repeated: true
    }]);

    /**
     * Explicit side-chat relationship metadata, projected from the persisted
     * composer row (server-authored source + lineage + seed metadata).
     *
     * @generated from message aiserver.v1.SideChatInfo
     */
    const SideChatInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SideChatInfo", () => [{
      no: 1,
      name: "parent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "seed_turn_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.StartSideChatBackgroundComposerRequest
     */
    const StartSideChatBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerRequest", () => [{
      no: 1,
      name: "parent_bc_id",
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
      name: "creation_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 4,
      name: "creation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartSideChatBackgroundComposerResponse
     */
    const StartSideChatBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSideChatBackgroundComposerResponse", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: BackgroundComposer
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerChildrenRequest
     */
    const ListBackgroundComposerChildrenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenRequest", () => [{
      no: 1,
      name: "parent_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerChildrenResponse
     */
    const ListBackgroundComposerChildrenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerChildrenResponse", () => [{
      no: 1,
      name: "composers",
      kind: "message",
      T: BackgroundComposer,
      repeated: true
    }]);

    /**
     * Single owner identifier
     *
     * @generated from message aiserver.v1.OwnerIdentifier
     */
    const OwnerIdentifier = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OwnerIdentifier", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "owner_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OwnerType)
    }]);

    /**
     * Filter for background composer ownership (inclusive only)
     *
     * @generated from message aiserver.v1.OwnerFilter
     */
    const OwnerFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OwnerFilter", () => [{
      no: 1,
      name: "owners",
      kind: "message",
      T: OwnerIdentifier,
      repeated: true
    }]);

    /**
     * Only start/follow-up submissions carry Review revision context. Native
     * controls remain independent of PR metadata availability.
     *
     * @generated from message aiserver.v1.PrAgentView
     */
    const PrAgentView = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrAgentView", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "code_tour",
      kind: "message",
      T: _composer_pb_js__WEBPACK_IMPORTED_MODULE_6__.ComposerCapabilityContext_GithubPRContext_CodeTourContext,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPrBackgroundComposersRequest
     */
    const ListPrBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPrBackgroundComposersRequest", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }, {
      no: 3,
      name: "page_size",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "involved_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "other_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "selected_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "include_agent_kinds",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "include_watchers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListPrBackgroundComposersResponse
     */
    const ListPrBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPrBackgroundComposersResponse", () => [{
      no: 1,
      name: "involved_composers",
      kind: "message",
      T: BackgroundComposer,
      repeated: true
    }, {
      no: 2,
      name: "other_composers",
      kind: "message",
      T: BackgroundComposer,
      repeated: true
    }, {
      no: 3,
      name: "next_involved_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "next_other_page_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "involved_count_capped",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "sole_involved_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "selected_composer",
      kind: "message",
      T: BackgroundComposer,
      opt: true
    }, {
      no: 8,
      name: "selected_has_direct_activity",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "participants",
      kind: "message",
      T: BackgroundComposerParticipant,
      repeated: true
    }, {
      no: 10,
      name: "participant_details_unavailable",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "subscribed_bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "watching_composers",
      kind: "message",
      T: BackgroundComposer,
      repeated: true
    }, {
      no: 13,
      name: "coordinator_composers",
      kind: "message",
      T: BackgroundComposer,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListDetailedBackgroundComposersRequest
     */
    const ListDetailedBackgroundComposersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersRequest", () => [{
      no: 1,
      name: "include_team_wide",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "n",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "include_diff",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "cursor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "bc_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "owner_filter",
      kind: "message",
      T: OwnerFilter,
      opt: true
    }, {
      no: 8,
      name: "repo_url_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "include_archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "status_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }, {
      no: 13,
      name: "descendant_prs_as_refs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListDetailedBackgroundComposersResponse
     */
    const ListDetailedBackgroundComposersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListDetailedBackgroundComposersResponse", () => [{
      no: 1,
      name: "composers",
      kind: "message",
      T: DetailedBackgroundComposer,
      repeated: true
    }, {
      no: 2,
      name: "participants",
      kind: "message",
      T: BackgroundComposerParticipant,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentDashboardRunSort
     */
    const CloudAgentDashboardRunSort = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunSort", () => [{
      no: 1,
      name: "field",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentDashboardRunSortField)
    }, {
      no: 2,
      name: "direction",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentDashboardRunSortDirection)
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentRunsCursor
     */
    const CloudAgentRunsCursor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentRunsCursor", () => [{
      no: 1,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentDashboardRunFilter
     */
    const CloudAgentDashboardRunFilter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunFilter", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "created_after_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "created_before_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "triggers",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_cloud_agent_source_pb_js__WEBPACK_IMPORTED_MODULE_8__.CloudAgentSourceCategory),
      repeated: true
    }, {
      no: 5,
      name: "statuses",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentDashboardRunStatus),
      repeated: true
    }, {
      no: 6,
      name: "created_by_user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListCloudAgentRunsForDashboardRequest
     */
    const ListCloudAgentRunsForDashboardRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCloudAgentRunsForDashboardRequest", () => [{
      no: 1,
      name: "filter",
      kind: "message",
      T: CloudAgentDashboardRunFilter
    }, {
      no: 2,
      name: "sort",
      kind: "message",
      T: CloudAgentDashboardRunSort
    }, {
      no: 3,
      name: "cursor",
      kind: "message",
      T: CloudAgentRunsCursor,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentDashboardRunRow
     */
    const CloudAgentDashboardRunRow = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunRow", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "trigger",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_cloud_agent_source_pb_js__WEBPACK_IMPORTED_MODULE_8__.CloudAgentSourceCategory)
    }, {
      no: 4,
      name: "created_by_user_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "created_by_display",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentDashboardRunStatus)
    }]);

    /**
     * @generated from message aiserver.v1.ListCloudAgentRunsForDashboardResponse
     */
    const ListCloudAgentRunsForDashboardResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCloudAgentRunsForDashboardResponse", () => [{
      no: 1,
      name: "rows",
      kind: "message",
      T: CloudAgentDashboardRunRow,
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
      T: CloudAgentRunsCursor,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.AggregateCloudAgentRunsForDashboardRequest
     */
    const AggregateCloudAgentRunsForDashboardRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AggregateCloudAgentRunsForDashboardRequest", () => [{
      no: 1,
      name: "filter",
      kind: "message",
      T: CloudAgentDashboardRunFilter
    }, {
      no: 2,
      name: "tz_offset_minutes",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * One 1-day bin (keyed by UTC midnight) of the filtered runs, bucketed into
     * success / warning / failure. The backend returns one bucket per UTC day
     * across the clamped window, so empty days are present with zero counts.
     *
     * @generated from message aiserver.v1.CloudAgentDashboardRunDayBucket
     */
    const CloudAgentDashboardRunDayBucket = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentDashboardRunDayBucket", () => [{
      no: 1,
      name: "day_start_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "success_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "warning_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "failure_count",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.AggregateCloudAgentRunsForDashboardResponse
     */
    const AggregateCloudAgentRunsForDashboardResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AggregateCloudAgentRunsForDashboardResponse", () => [{
      no: 1,
      name: "buckets",
      kind: "message",
      T: CloudAgentDashboardRunDayBucket,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudAgentRunForDashboardRequest
     */
    const GetCloudAgentRunForDashboardRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudAgentRunForDashboardRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudAgentRunForDashboardResponse
     */
    const GetCloudAgentRunForDashboardResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudAgentRunForDashboardResponse", () => [{
      no: 1,
      name: "row",
      kind: "message",
      T: CloudAgentDashboardRunRow
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentRunEvent
     */
    const CloudAgentRunEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentRunEvent", () => [{
      no: 1,
      name: "public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "category",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentRunEventCategory)
    }, {
      no: 4,
      name: "log_level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentRunEventLogLevel)
    }, {
      no: 5,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "detail",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "link_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);