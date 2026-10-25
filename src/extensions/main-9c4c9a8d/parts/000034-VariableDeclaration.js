const SetTeamEnvironmentJsonRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonRequest", () => [{
      no: 1,
      name: "environment_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "git_enterprise_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "delete_personal_environment",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "write_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(EnvironmentWriteSource)
    }, {
      no: 7,
      name: "source_bc_id",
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
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 10,
      name: "environment_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 11,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "delete_personal_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "create_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 14,
      name: "apply_rename",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SetTeamEnvironmentJsonResponse
     */
    const SetTeamEnvironmentJsonResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetTeamEnvironmentJsonResponse", () => [{
      no: 1,
      name: "environment",
      kind: "message",
      T: LogicalEnvironment,
      opt: true
    }, {
      no: 2,
      name: "live_egress_reapply",
      kind: "message",
      T: LiveEgressReapplyResult,
      opt: true
    }, {
      no: 3,
      name: "created",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SnapshotAndSaveEnvironmentRequest
     */
    const SnapshotAndSaveEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest", () => [{
      no: 1,
      name: "target",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SnapshotAndSaveEnvironmentRequest_Target)
    }, {
      no: 2,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "install_command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "existing_snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "git_enterprise_uuid",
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
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 10,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "egress_config",
      kind: "message",
      T: SnapshotAndSaveEnvironmentRequest_EgressConfig,
      opt: true
    }, {
      no: 12,
      name: "start_command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "environment_build_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.SnapshotAndSaveEnvironmentRequest.Target
     */
    const SnapshotAndSaveEnvironmentRequest_Target = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SnapshotAndSaveEnvironmentRequest.Target", [{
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
    }]);

    /**
     * @generated from message aiserver.v1.SnapshotAndSaveEnvironmentRequest.EgressConfig
     */
    const SnapshotAndSaveEnvironmentRequest_EgressConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentRequest.EgressConfig", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.CloudAgentEgressProtectionMode)
    }, {
      no: 2,
      name: "allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "SnapshotAndSaveEnvironmentRequest_EgressConfig"
    });

    /**
     * @generated from message aiserver.v1.SnapshotAndSaveEnvironmentResponse
     */
    const SnapshotAndSaveEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SnapshotAndSaveEnvironmentResponse", () => [{
      no: 1,
      name: "snapshot_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListReposWithLocalEnvironmentRequest
     */
    const ListReposWithLocalEnvironmentRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentRequest", []);

    /**
     * @generated from message aiserver.v1.RepoWithLocalEnvironment
     */
    const RepoWithLocalEnvironment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RepoWithLocalEnvironment", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_exists",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "last_seen_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ListReposWithLocalEnvironmentResponse
     */
    const ListReposWithLocalEnvironmentResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListReposWithLocalEnvironmentResponse", () => [{
      no: 1,
      name: "repos",
      kind: "message",
      T: RepoWithLocalEnvironment,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.MarkBackgroundComposerReadRequest
     */
    const MarkBackgroundComposerReadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerReadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.MarkBackgroundComposerReadResponse
     */
    const MarkBackgroundComposerReadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerReadResponse", []);

    /**
     * @generated from message aiserver.v1.MarkBackgroundComposerUnreadRequest
     */
    const MarkBackgroundComposerUnreadRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.MarkBackgroundComposerUnreadResponse
     */
    const MarkBackgroundComposerUnreadResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkBackgroundComposerUnreadResponse", []);

    /**
     * @generated from message aiserver.v1.AdvanceBackgroundComposerReadCursorRequest
     */
    const AdvanceBackgroundComposerReadCursorRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "read_up_to_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.AdvanceBackgroundComposerReadCursorResponse
     */
    const AdvanceBackgroundComposerReadCursorResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdvanceBackgroundComposerReadCursorResponse", []);

    /**
     * @generated from message aiserver.v1.FetchBackgroundComposerRequest
     */
    const FetchBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FetchBackgroundComposerResponse
     */
    const FetchBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FetchBackgroundComposerResponse", () => [{
      no: 1,
      name: "responses",
      kind: "message",
      T: HeadlessAgenticComposerResponse,
      repeated: true
    }, {
      no: 2,
      name: "total_responses",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTurnSummaryBackgroundComposerRequest
     */
    const GetTurnSummaryBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetTurnSummaryBackgroundComposerResponse
     */
    const GetTurnSummaryBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTurnSummaryBackgroundComposerResponse", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerNameRequest
     */
    const GetBackgroundComposerNameRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerNameRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerNameResponse
     */
    const GetBackgroundComposerNameResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerNameResponse", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerPromptRequest
     */
    const GetBackgroundComposerPromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerPromptRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerPromptResponse
     */
    const GetBackgroundComposerPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerPromptResponse", () => [{
      no: 1,
      name: "prompt",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerArtifactsRequest
     */
    const ListBackgroundComposerArtifactsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerArtifact
     */
    const BackgroundComposerArtifact = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerArtifact", () => [{
      no: 1,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "size_bytes",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "updated_at_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.ListBackgroundComposerArtifactsResponse
     */
    const ListBackgroundComposerArtifactsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListBackgroundComposerArtifactsResponse", () => [{
      no: 1,
      name: "artifacts",
      kind: "message",
      T: BackgroundComposerArtifact,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerArtifactRequest
     */
    const GetBackgroundComposerArtifactRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerArtifactResponse
     */
    const GetBackgroundComposerArtifactResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expires_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerArtifactBytesRequest
     */
    const GetBackgroundComposerArtifactBytesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerArtifactBytesResponse
     */
    const GetBackgroundComposerArtifactBytesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerArtifactBytesResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "content_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReadBinaryFileRequest
     */
    const ReadBinaryFileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadBinaryFileRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReadBinaryFileResponse
     */
    const ReadBinaryFileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadBinaryFileResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.StreamBackgroundComposerArtifactRequest
     */
    const StreamBackgroundComposerArtifactRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamBackgroundComposerArtifactResponse
     */
    const StreamBackgroundComposerArtifactResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "content_chunk",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "content_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "total_size",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerSharedArtifact
     */
    const BackgroundComposerSharedArtifact = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerSharedArtifact", () => [{
      no: 1,
      name: "artifact_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source_absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "public_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "content_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "share_source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "revoked_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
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
    }]);

    /**
     * @generated from message aiserver.v1.ListSharedBackgroundComposerArtifactsRequest
     */
    const ListSharedBackgroundComposerArtifactsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ListSharedBackgroundComposerArtifactsResponse
     */
    const ListSharedBackgroundComposerArtifactsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListSharedBackgroundComposerArtifactsResponse", () => [{
      no: 1,
      name: "artifacts",
      kind: "message",
      T: BackgroundComposerSharedArtifact,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ShareBackgroundComposerArtifactRequest
     */
    const ShareBackgroundComposerArtifactRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ShareBackgroundComposerArtifactResponse
     */
    const ShareBackgroundComposerArtifactResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShareBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "artifact",
      kind: "message",
      T: BackgroundComposerSharedArtifact
    }]);

    /**
     * @generated from message aiserver.v1.UnshareBackgroundComposerArtifactRequest
     */
    const UnshareBackgroundComposerArtifactRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnshareBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "artifact_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UnshareBackgroundComposerArtifactResponse
     */
    const UnshareBackgroundComposerArtifactResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnshareBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "artifact",
      kind: "message",
      T: BackgroundComposerSharedArtifact,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPublicBackgroundComposerArtifactRequest
     */
    const GetPublicBackgroundComposerArtifactRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicBackgroundComposerArtifactRequest", () => [{
      no: 1,
      name: "artifact_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPublicBackgroundComposerArtifactResponse
     */
    const GetPublicBackgroundComposerArtifactResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPublicBackgroundComposerArtifactResponse", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerUserEgressPolicy
     */
    const BackgroundComposerUserEgressPolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerUserEgressPolicy", () => [{
      no: 1,
      name: "allowlist",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerQuickActionSubagentSlot
     */
    const BackgroundComposerQuickActionSubagentSlot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSubagentSlot", () => [{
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
      name: "template_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "subagent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "order",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "execution_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerQuickActionExecutionMode)
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerQuickActionSubagentTemplate
     */
    const BackgroundComposerQuickActionSubagentTemplate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSubagentTemplate", () => [{
      no: 1,
      name: "template_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "subagent_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "scope",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerQuickActionSubagentTemplateScope)
    }, {
      no: 7,
      name: "can_edit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "can_delete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "icon_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerQuickActionSubagentTemplateMutation
     */
    const BackgroundComposerQuickActionSubagentTemplateMutation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSubagentTemplateMutation", () => [{
      no: 1,
      name: "operation",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerQuickActionSubagentTemplateOperation)
    }, {
      no: 2,
      name: "template",
      kind: "message",
      T: BackgroundComposerQuickActionSubagentTemplate
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerQuickActionSettings
     */
    const BackgroundComposerQuickActionSettings = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerQuickActionSettings", () => [{
      no: 1,
      name: "quick_action_subagent_slots",
      kind: "message",
      T: BackgroundComposerQuickActionSubagentSlot,
      repeated: true
    }, {
      no: 2,
      name: "quick_action_subagent_slots_explicitly_set",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "quick_action_subagent_catalog_version",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 4,
      name: "quick_action_subagent_templates",
      kind: "message",
      T: BackgroundComposerQuickActionSubagentTemplate,
      repeated: true
    }, {
      no: 5,
      name: "quick_action_subagent_template_mutations",
      kind: "message",
      T: BackgroundComposerQuickActionSubagentTemplateMutation,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerDefaultEnvironmentSetting
     */
    const BackgroundComposerDefaultEnvironmentSetting = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerDefaultEnvironmentSetting", () => [{
      no: 1,
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 2,
      name: "environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Update the user's background composer settings, including model preferences
     *
     * @generated from message aiserver.v1.UpdateBackgroundComposerUserSettingsRequest
     */
    const UpdateBackgroundComposerUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerUserSettingsRequest", () => [{
      no: 1,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "slack_notifications_for_web_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "ci_failure_followup_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "browser_use_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "auto_create_pr_setting",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AutoCreatePrSetting),
      opt: true
    }, {
      no: 6,
      name: "pr_review_open_destination",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.PrReviewOpenDestinationMode),
      opt: true
    }, {
      no: 7,
      name: "github_artifact_posting",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.GithubArtifactPostingMode),
      opt: true
    }, {
      no: 8,
      name: "egress_protection_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.CloudAgentEgressProtectionMode),
      opt: true
    }, {
      no: 9,
      name: "egress_policy",
      kind: "message",
      T: BackgroundComposerUserEgressPolicy,
      opt: true
    }, {
      no: 10,
      name: "branch_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "quick_action_settings",
      kind: "message",
      T: BackgroundComposerQuickActionSettings,
      opt: true
    }, {
      no: 12,
      name: "allow_private_workers",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "default_environment_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "default_environment_settings",
      kind: "message",
      T: BackgroundComposerDefaultEnvironmentSetting,
      repeated: true
    }, {
      no: 16,
      name: "remote_control_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "pr_review_open_surface",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_dashboard_pb_js__WEBPACK_IMPORTED_MODULE_24__.PrReviewOpenSurfaceMode),
      opt: true
    }, {
      no: 18,
      name: "sidebar_named_agent_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 19,
      name: "sidebar_named_agent_ids_explicitly_set",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "default_model_selection",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CloudAgentModelSelection,
      opt: true
    }, {
      no: 21,
      name: "ask_question_auto_answer_timeout_minutes",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 22,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBackgroundComposerUserSettingsResponse
     */
    const UpdateBackgroundComposerUserSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBackgroundComposerUserSettingsResponse", []);

    /**
     * Get the user's background composer settings
     *
     * @generated from message aiserver.v1.GetBackgroundComposerUserSettingsRequest
     */
    const GetBackgroundComposerUserSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerUserSettingsRequest", () => [{
      no: 1,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);