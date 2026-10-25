const WriteGitBranchNameRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteGitBranchNameRequest", () => [{
      no: 1,
      name: "diffs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "api_key_credentials",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.ApiKeyCredentials,
      oneof: "credentials"
    }, {
      no: 5,
      name: "azure_credentials",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.AzureCredentials,
      oneof: "credentials"
    }, {
      no: 6,
      name: "bedrock_credentials",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.BedrockCredentials,
      oneof: "credentials"
    }]);

    /**
     * @generated from message aiserver.v1.WriteGitBranchNameResponse
     */
    const WriteGitBranchNameResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WriteGitBranchNameResponse", () => [{
      no: 1,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.KeepComposerCacheWarmRequest
     */
    const KeepComposerCacheWarmRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KeepComposerCacheWarmRequest", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: GetComposerChatRequest
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "is_composer_visible",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.KeepComposerCacheWarmResponse
     */
    const KeepComposerCacheWarmResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.KeepComposerCacheWarmResponse", () => [{
      no: 1,
      name: "did_keep_warm",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetDiffReviewRequest
     */
    const GetDiffReviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDiffReviewRequest", () => [{
      no: 1,
      name: "diffs",
      kind: "message",
      T: GetDiffReviewRequest_SimpleFileDiff,
      repeated: true
    }, {
      no: 2,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetDiffReviewRequest.SimpleFileDiff
     */
    const GetDiffReviewRequest_SimpleFileDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "chunks",
      kind: "message",
      T: GetDiffReviewRequest_SimpleFileDiff_Chunk,
      repeated: true
    }], {
      localName: "GetDiffReviewRequest_SimpleFileDiff"
    });

    /**
     * @generated from message aiserver.v1.GetDiffReviewRequest.SimpleFileDiff.Chunk
     */
    const GetDiffReviewRequest_SimpleFileDiff_Chunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff.Chunk", () => [{
      no: 1,
      name: "old_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "new_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "old_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange
    }, {
      no: 4,
      name: "new_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange
    }], {
      localName: "GetDiffReviewRequest_SimpleFileDiff_Chunk"
    });

    /**
     * @generated from message aiserver.v1.StreamDiffReviewResponse
     */
    const StreamDiffReviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamDiffReviewResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }, {
      no: 2,
      name: "groups",
      kind: "message",
      T: SemanticDiffGroups,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.SemanticDiffGroups
     */
    const SemanticDiffGroups = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticDiffGroups", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: SemanticDiffGroup,
      repeated: true
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SemanticDiffGroup
     */
    const SemanticDiffGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticDiffGroup", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diffs",
      kind: "message",
      T: SemanticDiffReference,
      repeated: true
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SemanticDiffReference
     */
    const SemanticDiffReference = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticDiffReference", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "chunk_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.StreamDiffReviewByFileResponse
     */
    const StreamDiffReviewByFileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamDiffReviewByFileResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }, {
      no: 2,
      name: "groups",
      kind: "message",
      T: SemanticFileGroups,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.SemanticFileGroups
     */
    const SemanticFileGroups = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticFileGroups", () => [{
      no: 1,
      name: "groups",
      kind: "message",
      T: SemanticFileGroup,
      repeated: true
    }, {
      no: 2,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SemanticFileGroup
     */
    const SemanticFileGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SemanticFileGroup", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CountTokensRequest
     */
    const CountTokensRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CountTokensRequest", () => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: _context_pb_js__WEBPACK_IMPORTED_MODULE_21__.ContextItem,
      repeated: true
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ContextItemTokenDetail
     */
    const ContextItemTokenDetail = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextItemTokenDetail", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "line_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CountTokensResponse
     */
    const CountTokensResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CountTokensResponse", () => [{
      no: 1,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "token_details",
      kind: "message",
      T: ContextItemTokenDetail,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetModelLabelsRequest
     * @deprecated
     */
    const GetModelLabelsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetModelLabelsRequest", []);

    /**
     * @generated from message aiserver.v1.GetModelLabelsResponse
     * @deprecated
     */
    const GetModelLabelsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetModelLabelsResponse", () => [{
      no: 1,
      name: "model_labels",
      kind: "message",
      T: GetModelLabelsResponse_ModelLabel,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetModelLabelsResponse.ModelLabel
     */
    const GetModelLabelsResponse_ModelLabel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetModelLabelsResponse.ModelLabel", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "short_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "supports_agent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "GetModelLabelsResponse_ModelLabel"
    });

    /**
     * @generated from message aiserver.v1.GetLastDefaultModelNudgeRequest
     */
    const GetLastDefaultModelNudgeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeRequest", []);

    /**
     * @generated from message aiserver.v1.GetLastDefaultModelNudgeResponse
     */
    const GetLastDefaultModelNudgeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeResponse", () => [{
      no: 1,
      name: "nudge_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetDefaultModelNudgeDataRequest
     */
    const GetDefaultModelNudgeDataRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataRequest", () => [{
      no: 1,
      name: "startup_opportunity",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetDefaultModelNudgeDataRequest_StartupOpportunity)
    }, {
      no: 2,
      name: "current_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.RequestedModel
    }]);

    /**
     * @generated from enum aiserver.v1.GetDefaultModelNudgeDataRequest.StartupOpportunity
     */
    const GetDefaultModelNudgeDataRequest_StartupOpportunity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetDefaultModelNudgeDataRequest.StartupOpportunity", [{
      no: 0,
      name: "STARTUP_OPPORTUNITY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STARTUP_OPPORTUNITY_FIRST_OPEN",
      localName: "FIRST_OPEN"
    }, {
      no: 2,
      name: "STARTUP_OPPORTUNITY_REOPEN",
      localName: "REOPEN"
    }]);

    /**
     * @generated from message aiserver.v1.GetDefaultModelNudgeDataResponse
     */
    const GetDefaultModelNudgeDataResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse", () => [{
      no: 1,
      name: "nudge_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "should_default_switch_on_new_chat",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "models_with_no_default_switch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "conversion_model_override",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "initial_model",
      kind: "message",
      T: GetDefaultModelNudgeDataResponse_InitialModel
    }, {
      no: 6,
      name: "application_open_model_switch",
      kind: "message",
      T: GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch
    }]);

    /**
     * @generated from message aiserver.v1.GetDefaultModelNudgeDataResponse.InitialModel
     */
    const GetDefaultModelNudgeDataResponse_InitialModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.InitialModel", () => [{
      no: 1,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "parameters",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.RequestedModel_ModelParameterValue,
      repeated: true
    }], {
      localName: "GetDefaultModelNudgeDataResponse_InitialModel"
    });

    /**
     * @generated from message aiserver.v1.GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch
     */
    const GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch", () => [{
      no: 1,
      name: "nudge_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "experiment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "target_model",
      kind: "message",
      T: GetDefaultModelNudgeDataResponse_InitialModel
    }], {
      localName: "GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch"
    });

    /**
     * @generated from message aiserver.v1.GetDefaultModelRequest
     */
    const GetDefaultModelRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDefaultModelRequest", []);

    /**
     * @generated from message aiserver.v1.GetDefaultModelResponse
     */
    const GetDefaultModelResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetDefaultModelResponse", () => [{
      no: 1,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "thinking_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "next_default_set_date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * DEPRECATED: compatibility-only messages for GetCloudSetupBlockers (see rpc above).
     *
     * @generated from message aiserver.v1.CloudSetupBlockerAction
     */
    const CloudSetupBlockerAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudSetupBlockerAction", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "action"
    }, {
      no: 2,
      name: "open_privacy_settings",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "action"
    }, {
      no: 3,
      name: "open_github_connect",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "action"
    }, {
      no: 4,
      name: "open_repo_picker",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "action"
    }]);

    /**
     * @generated from message aiserver.v1.CloudSetupBlocker
     */
    const CloudSetupBlocker = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudSetupBlocker", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "action",
      kind: "message",
      T: CloudSetupBlockerAction
    }, {
      no: 4,
      name: "cta_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "checklist_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "checklist_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudSetupBlockersRequest
     */
    const GetCloudSetupBlockersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudSetupBlockersRequest", () => [{
      no: 1,
      name: "selected_target_repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudSetupBlockersResponse
     */
    const GetCloudSetupBlockersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudSetupBlockersResponse", () => [{
      no: 1,
      name: "pending",
      kind: "message",
      T: CloudSetupBlocker,
      repeated: true
    }, {
      no: 2,
      name: "completed",
      kind: "message",
      T: CloudSetupBlocker,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TestBedrockCredentialsRequest
     */
    const TestBedrockCredentialsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestBedrockCredentialsRequest", () => [{
      no: 1,
      name: "access_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "secret_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "region",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TestBedrockCredentialsResponse
     */
    const TestBedrockCredentialsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TestBedrockCredentialsResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBedrockModelsRequest
     */
    const GetBedrockModelsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBedrockModelsRequest", () => [{
      no: 1,
      name: "access_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "secret_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "region",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetBedrockModelsResponse
     */
    const GetBedrockModelsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBedrockModelsResponse", () => [{
      no: 1,
      name: "models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * AI line range annotations for commit scoring
     * Compact structure: group ranges by conversation_id, model, and operation_type to avoid repetition
     *
     * @generated from message aiserver.v1.CommitLineRange
     */
    const CommitLineRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CommitLineRange", () => [{
      no: 1,
      name: "start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "absolute_start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "absolute_end",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.RangeGroup
     */
    const RangeGroup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RangeGroup", () => [{
      no: 1,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "operation_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "ranges",
      kind: "message",
      T: CommitLineRange,
      repeated: true
    }, {
      no: 5,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FileRangeAnnotations
     */
    const FileRangeAnnotations = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FileRangeAnnotations", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "groups",
      kind: "message",
      T: RangeGroup,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReportCommitAiAnalyticsRequest
     */
    const ReportCommitAiAnalyticsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsRequest", () => [{
      no: 1,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "total_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "total_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "tab_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "tab_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "composer_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "composer_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 8,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "is_primary_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "repo_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "non_ai_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 12,
      name: "non_ai_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 13,
      name: "change_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 14,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "commit_ts",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 16,
      name: "range_annotations",
      kind: "message",
      T: FileRangeAnnotations,
      repeated: true
    }, {
      no: 17,
      name: "commit_source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReportCommitAiAnalyticsResponse
     */
    const ReportCommitAiAnalyticsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsResponse", []);

    /**
     * @generated from message aiserver.v1.ReportAiCodeChangeMetricsRequest
     */
    const ReportAiCodeChangeMetricsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsRequest", () => [{
      no: 1,
      name: "changes",
      kind: "message",
      T: AiCodeChange,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AiCodeChange
     */
    const AiCodeChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AiCodeChange", () => [{
      no: 1,
      name: "change_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "metadata",
      kind: "message",
      T: ScoredAiCodeMetadata,
      repeated: true
    }, {
      no: 4,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "total_lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "total_lines_deleted",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ReportAiCodeChangeMetricsResponse
     */
    const ReportAiCodeChangeMetricsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsResponse", []);

    /**
     * @generated from message aiserver.v1.ReportProcessMetricsRequest
     */
    const ReportProcessMetricsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportProcessMetricsRequest", () => [{
      no: 1,
      name: "sample_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "sample_end",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "num_subsamples",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "window_seq",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "rows",
      kind: "message",
      T: ProcessMetricsRowRequest,
      repeated: true
    }, {
      no: 7,
      name: "os",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "os_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "arch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "client_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ProcessMetricsRowRequest
     */
    const ProcessMetricsRowRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProcessMetricsRowRequest", () => [{
      no: 1,
      name: "pid",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "ppid",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "extension_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "cpu_time_ms_sample",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 6,
      name: "sample_avg_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 7,
      name: "sample_peak_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 8,
      name: "session_peak_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 9,
      name: "process_name_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReportProcessMetricsResponse
     */
    const ReportProcessMetricsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportProcessMetricsResponse", []);

    /**
     * @generated from message aiserver.v1.ReportProcessMetricsV2Request
     */
    const ReportProcessMetricsV2Request = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportProcessMetricsV2Request", () => [{
      no: 1,
      name: "sample_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "sample_end",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "num_subsamples",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "rows",
      kind: "message",
      T: ProcessMetricsV2RowRequest,
      repeated: true
    }, {
      no: 6,
      name: "os",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "arch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "origin",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ProcessMetricsV2RowRequest
     */
    const ProcessMetricsV2RowRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProcessMetricsV2RowRequest", () => [{
      no: 1,
      name: "pid",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "ppid",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "process_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "extension_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "process_name_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "sample_cpu_time_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "sample_avg_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 8,
      name: "sample_peak_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 9,
      name: "session_peak_mem_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 10,
      name: "memory_during_sample_peak_mb",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 11,
      name: "cpu_during_sample_peak_pct",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 12,
      name: "argv",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 13,
      name: "owner_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 14,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 15,
      name: "renderer_role",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReportProcessMetricsV2Response
     */
    const ReportProcessMetricsV2Response = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportProcessMetricsV2Response", []);

    /**
     * @generated from message aiserver.v1.ReportSandProcessMetricsRequest
     */
    const ReportSandProcessMetricsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportSandProcessMetricsRequest", () => [{
      no: 1,
      name: "sample_start",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "sample_end",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "num_subsamples",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "sample_seqno",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "rows",
      kind: "message",
      T: SandProcessMetricsRowRequest,
      repeated: true
    }, {
      no: 7,
      name: "os",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "os_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 9,
      name: "arch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "client_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);