const StreamPriomptPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPriomptPromptResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckFeatureStatusRequest
     */
    const CheckFeatureStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckFeatureStatusRequest", () => [{
      no: 1,
      name: "feature_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckFeaturesStatusRequest
     */
    const CheckFeaturesStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckFeaturesStatusRequest", () => [{
      no: 1,
      name: "feature_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckFeaturesStatusResponse
     */
    const CheckFeaturesStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckFeaturesStatusResponse", () => [{
      no: 1,
      name: "feature_statuses",
      kind: "message",
      T: CheckFeaturesStatusResponse_FeatureStatus,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckFeaturesStatusResponse.FeatureStatus
     */
    const CheckFeaturesStatusResponse_FeatureStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckFeaturesStatusResponse.FeatureStatus", () => [{
      no: 1,
      name: "feature_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "CheckFeaturesStatusResponse_FeatureStatus"
    });

    /**
     * @generated from message aiserver.v1.GetEffectiveTokenLimitRequest
     */
    const GetEffectiveTokenLimitRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveTokenLimitRequest", () => [{
      no: 1,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.GetEffectiveTokenLimitResponse
     */
    const GetEffectiveTokenLimitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEffectiveTokenLimitResponse", () => [{
      no: 1,
      name: "token_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CheckFeatureStatusResponse
     */
    const CheckFeatureStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckFeatureStatusResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.CheckNumberConfigRequest
     */
    const CheckNumberConfigRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckNumberConfigRequest", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckNumberConfigResponse
     */
    const CheckNumberConfigResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckNumberConfigResponse", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.CheckNumberConfigsRequest
     */
    const CheckNumberConfigsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckNumberConfigsRequest", () => [{
      no: 1,
      name: "config_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckNumberConfigsResponse
     */
    const CheckNumberConfigsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckNumberConfigsResponse", () => [{
      no: 1,
      name: "configs",
      kind: "message",
      T: CheckNumberConfigsResponse_Config,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckNumberConfigsResponse.Config
     */
    const CheckNumberConfigsResponse_Config = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckNumberConfigsResponse.Config", () => [{
      no: 1,
      name: "config_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "CheckNumberConfigsResponse_Config"
    });

    /**
     * @generated from message aiserver.v1.IntentPredictionRequest
     */
    const IntentPredictionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IntentPredictionRequest", () => [{
      no: 1,
      name: "messages",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 2,
      name: "context_options",
      kind: "message",
      T: ContextOptions
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.IntentPredictionResponse
     */
    const IntentPredictionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IntentPredictionResponse", () => [{
      no: 1,
      name: "chosen_documentation",
      kind: "message",
      T: IntentPredictionResponse_ChosenDocumentation
    }, {
      no: 2,
      name: "chosen_file_contents",
      kind: "message",
      T: IntentPredictionResponse_ChosenFileContents
    }, {
      no: 3,
      name: "chosen_linter_diagnostics",
      kind: "message",
      T: IntentPredictionResponse_ChosenLinterDiagnostics
    }, {
      no: 4,
      name: "use_global_context",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "use_with_folder_context",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.IntentPredictionResponse.ChosenDocumentation
     */
    const IntentPredictionResponse_ChosenDocumentation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenDocumentation", () => [{
      no: 1,
      name: "doc_indices",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 2,
      name: "doc_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "doc_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "IntentPredictionResponse_ChosenDocumentation"
    });

    /**
     * For now, just the inclusion of this means
     * we want the file contents
     * bool include_preceding_lines = 1;
     * bool include_selected_lines = 2;
     * bool include_succeeding_lines = 3;
     *
     * @generated from message aiserver.v1.IntentPredictionResponse.ChosenFileContents
     */
    const IntentPredictionResponse_ChosenFileContents = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenFileContents", [], {
      localName: "IntentPredictionResponse_ChosenFileContents"
    });

    /**
     * @generated from message aiserver.v1.IntentPredictionResponse.ChosenLinterDiagnostics
     */
    const IntentPredictionResponse_ChosenLinterDiagnostics = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IntentPredictionResponse.ChosenLinterDiagnostics", () => [{
      no: 1,
      name: "diagnostic_indices",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }], {
      localName: "IntentPredictionResponse_ChosenLinterDiagnostics"
    });

    /**
     * @generated from message aiserver.v1.ContextOptions
     */
    const ContextOptions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextOptions", () => [{
      no: 1,
      name: "all_documentation",
      kind: "message",
      T: ContextOptions_AllDocumentation
    }, {
      no: 2,
      name: "current_file_contents",
      kind: "message",
      T: ContextOptions_CurrentFileContents
    }, {
      no: 3,
      name: "linter_diagnostics",
      kind: "message",
      T: ContextOptions_LinterDiagnostics
    }, {
      no: 4,
      name: "global_context",
      kind: "message",
      T: ContextOptions_GlobalContext
    }]);

    /**
     * Could be multiple documentation options
     *
     * @generated from message aiserver.v1.ContextOptions.AllDocumentation
     */
    const ContextOptions_AllDocumentation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextOptions.AllDocumentation", () => [{
      no: 1,
      name: "available_docs",
      kind: "message",
      T: ContextOptions_AllDocumentation_Documentation,
      repeated: true
    }], {
      localName: "ContextOptions_AllDocumentation"
    });

    /**
     * @generated from message aiserver.v1.ContextOptions.AllDocumentation.Documentation
     */
    const ContextOptions_AllDocumentation_Documentation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextOptions.AllDocumentation.Documentation", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextOptions_AllDocumentation_Documentation"
    });

    /**
     * Only 1 or none of these
     *
     * @generated from message aiserver.v1.ContextOptions.CurrentFileContents
     */
    const ContextOptions_CurrentFileContents = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextOptions.CurrentFileContents", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "cursor_position",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CursorPosition
    }, {
      no: 4,
      name: "dataframes",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.DataframeInfo,
      repeated: true
    }, {
      no: 5,
      name: "language_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "selection",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CursorRange
    }], {
      localName: "ContextOptions_CurrentFileContents"
    });

    /**
     * @generated from message aiserver.v1.ContextOptions.LinterDiagnostics
     */
    const ContextOptions_LinterDiagnostics = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextOptions.LinterDiagnostics", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "diagnostics",
      kind: "message",
      T: ContextOptions_LinterDiagnostics_Diagnostic,
      repeated: true
    }], {
      localName: "ContextOptions_LinterDiagnostics"
    });

    /**
     * @generated from message aiserver.v1.ContextOptions.LinterDiagnostics.Diagnostic
     */
    const ContextOptions_LinterDiagnostics_Diagnostic = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextOptions.LinterDiagnostics.Diagnostic", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CursorRange
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ContextOptions_LinterDiagnostics_Diagnostic"
    });

    /**
     * @generated from message aiserver.v1.ContextOptions.GlobalContext
     */
    const ContextOptions_GlobalContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextOptions.GlobalContext", [], {
      localName: "ContextOptions_GlobalContext"
    });

    /**
     * DEPRECATED
     *
     * @generated from message aiserver.v1.StreamCursorTutorRequest
     */
    const StreamCursorTutorRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamCursorTutorRequest", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * DEPRECATED
     *
     * @generated from message aiserver.v1.StreamCursorTutorResponse
     */
    const StreamCursorTutorResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamCursorTutorResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ModelQueryRequest
     */
    const ModelQueryRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelQueryRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RepositoryInfo,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 8,
      name: "query_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ModelQueryRequest_QueryType)
    }, {
      no: 9,
      name: "repository_info",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RepositoryInfo
    }, {
      no: 10,
      name: "faster_and_stupider",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "use_globs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from enum aiserver.v1.ModelQueryRequest.QueryType
     */
    const ModelQueryRequest_QueryType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ModelQueryRequest.QueryType", [{
      no: 0,
      name: "QUERY_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "QUERY_TYPE_KEYWORDS",
      localName: "KEYWORDS"
    }, {
      no: 2,
      name: "QUERY_TYPE_EMBEDDINGS",
      localName: "EMBEDDINGS"
    }]);

    /**
     * @generated from message aiserver.v1.ModelQueryResponse
     */
    const ModelQueryResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelQueryResponse", () => [{
      no: 1,
      name: "queries",
      kind: "message",
      T: ModelQueryResponse_Query,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ModelQueryResponse.Query
     */
    const ModelQueryResponse_Query = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelQueryResponse.Query", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "successful_parse",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "good_file_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "bad_file_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "good_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "bad_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "ModelQueryResponse_Query"
    });

    /**
     * @generated from message aiserver.v1.ModelQueryResponseV2
     */
    const ModelQueryResponseV2 = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelQueryResponseV2", () => [{
      no: 1,
      name: "query",
      kind: "message",
      T: ModelQueryResponseV2_QueryItem,
      oneof: "query_or_reasoning"
    }, {
      no: 2,
      name: "reasoning",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "query_or_reasoning"
    }]);

    /**
     * @generated from message aiserver.v1.ModelQueryResponseV2.QueryItem
     */
    const ModelQueryResponseV2_QueryItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelQueryResponseV2.QueryItem", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "partial_query"
    }, {
      no: 2,
      name: "glob",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "partial_query"
    }, {
      no: 3,
      name: "index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ModelQueryResponseV2_QueryItem"
    });

    /**
     * @generated from message aiserver.v1.ApiDetails
     */
    const ApiDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ApiDetails", () => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "enable_ghost_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.FullFileSearchResult
     */
    const FullFileSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FullFileSearchResult", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.FileResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CodeSearchResult
     */
    const CodeSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeSearchResult", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.CodeResult,
      repeated: true
    }, {
      no: 2,
      name: "all_files",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.File,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RerankerRequest
     */
    const RerankerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RerankerRequest", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.CodeResult,
      repeated: true
    }, {
      no: 2,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "num_blocks",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 5,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 6,
      name: "api_details",
      kind: "message",
      T: ApiDetails
    }, {
      no: 7,
      name: "file_search_results",
      kind: "message",
      T: FullFileSearchResult,
      oneof: "context_results"
    }, {
      no: 8,
      name: "code_search_results",
      kind: "message",
      T: CodeSearchResult,
      oneof: "context_results"
    }]);

    /**
     * @generated from message aiserver.v1.RerankerResponse
     */
    const RerankerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RerankerResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.CodeResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GenerateTldrRequest
     */
    const GenerateTldrRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GenerateTldrRequest", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GenerateTldrResponse
     */
    const GenerateTldrResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GenerateTldrResponse", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "all",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * we do not provide the context here. instead, the endpoint itself decides what
     * to search for and when
     * DEPRECATED
     *
     * @generated from message aiserver.v1.TaskStreamChatContextRequest
     */
    const TaskStreamChatContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RepositoryInfo,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 8,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 14,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }, {
      no: 15,
      name: "advanced_codebase_context",
      kind: "message",
      T: AdvancedCodebaseContextOptions
    }, {
      no: 16,
      name: "is_eval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "desired_token_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * this type is stored, too, so we want to be careful to ensure that it not
     * changed too often (see chatData.tsx)
     * TODO: maybe this is a bad idea because we want to be able to set things up
     * for experimentation much more... and we don't want to lock ourselves into
     * parameters like these. idk. it is useful for exploration, so let's do this
     * for now and refactor later
     *
     * @generated from message aiserver.v1.AdvancedCodebaseContextOptions
     */
    const AdvancedCodebaseContextOptions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdvancedCodebaseContextOptions", () => [{
      no: 1,
      name: "num_results_per_search",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "include_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "exclude_pattern",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "reranker",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RerankerAlgorithm)
    }, {
      no: 5,
      name: "index_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "reasoning_step",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "rechunker",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RechunkerChoice),
      opt: true
    }]);

    /**
     * DEPRECATED
     *
     * @generated from message aiserver.v1.TaskStreamChatContextResponse
     */
    const TaskStreamChatContextResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse", () => [{
      no: 1,
      name: "output",
      kind: "message",
      T: TaskStreamChatContextResponse_Output,
      oneof: "response"
    }, {
      no: 2,
      name: "gathering_step",
      kind: "message",
      T: TaskStreamChatContextResponse_GatheringStep,
      oneof: "response"
    }, {
      no: 3,
      name: "gathering_file",
      kind: "message",
      T: TaskStreamChatContextResponse_GatheringFile,
      oneof: "response"
    }, {
      no: 4,
      name: "reranking_step",
      kind: "message",
      T: TaskStreamChatContextResponse_RerankingStep,
      oneof: "response"
    }, {
      no: 5,
      name: "reranking_file",
      kind: "message",
      T: TaskStreamChatContextResponse_RerankingFile,
      oneof: "response"
    }, {
      no: 6,
      name: "reasoning_step",
      kind: "message",
      T: TaskStreamChatContextResponse_ReasoningStep,
      oneof: "response"
    }, {
      no: 7,
      name: "reasoning_substep",
      kind: "message",
      T: TaskStreamChatContextResponse_ReasoningSubstep,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.TaskStreamChatContextResponse.Output
     */
    const TaskStreamChatContextResponse_Output = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse.Output", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "TaskStreamChatContextResponse_Output"
    });

    /**
     * @generated from message aiserver.v1.TaskStreamChatContextResponse.GatheringFile
     */
    const TaskStreamChatContextResponse_GatheringFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse.GatheringFile", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimpleRange
    }, {
      no: 3,
      name: "step_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }], {
      localName: "TaskStreamChatContextResponse_GatheringFile"
    });

    /**
     * @generated from message aiserver.v1.TaskStreamChatContextResponse.GatheringStep
     */
    const TaskStreamChatContextResponse_GatheringStep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse.GatheringStep", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "TaskStreamChatContextResponse_GatheringStep"
    });

    /**
     * @generated from message aiserver.v1.TaskStreamChatContextResponse.RerankingStep
     */
    const TaskStreamChatContextResponse_RerankingStep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse.RerankingStep", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "TaskStreamChatContextResponse_RerankingStep"
    });

    /**
     * @generated from message aiserver.v1.TaskStreamChatContextResponse.RerankingFile
     */
    const TaskStreamChatContextResponse_RerankingFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse.RerankingFile", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimpleRange
    }, {
      no: 3,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "failed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 6,
      name: "step_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "TaskStreamChatContextResponse_RerankingFile"
    });

    /**
     * @generated from message aiserver.v1.TaskStreamChatContextResponse.ReasoningStep
     */
    const TaskStreamChatContextResponse_ReasoningStep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse.ReasoningStep", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "TaskStreamChatContextResponse_ReasoningStep"
    });

    /**
     * @generated from message aiserver.v1.TaskStreamChatContextResponse.ReasoningSubstep
     */
    const TaskStreamChatContextResponse_ReasoningSubstep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponse.ReasoningSubstep", () => [{
      no: 1,
      name: "markdown_explanation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "step_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "TaskStreamChatContextResponse_ReasoningSubstep"
    });

    /**
     * DEPRECATED
     *
     * @generated from message aiserver.v1.TaskStreamChatContextResponseWrapped
     */
    const TaskStreamChatContextResponseWrapped = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamChatContextResponseWrapped", () => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: TaskStreamChatContextResponse,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }]);