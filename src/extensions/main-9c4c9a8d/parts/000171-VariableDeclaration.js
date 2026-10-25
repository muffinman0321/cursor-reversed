const CppConfigResponse_RecentlyRejectedEditThresholds = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppConfigResponse.RecentlyRejectedEditThresholds", () => [{
      no: 1,
      name: "hard_reject_threshold",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "soft_reject_threshold",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "CppConfigResponse_RecentlyRejectedEditThresholds"
    });

    /**
     * @generated from message aiserver.v1.CppConfigResponse.SuggestionHintConfig
     */
    const CppConfigResponse_SuggestionHintConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppConfigResponse.SuggestionHintConfig", () => [{
      no: 1,
      name: "important_lsp_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "enabled_for_path_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "CppConfigResponse_SuggestionHintConfig"
    });

    /**
     * @generated from message aiserver.v1.SuggestedEdit
     */
    const SuggestedEdit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SuggestedEdit", () => [{
      no: 1,
      name: "edit_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.SimpleRange
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCppEditClassificationRequest
     */
    const GetCppEditClassificationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCppEditClassificationRequest", () => [{
      no: 1,
      name: "cpp_request",
      kind: "message",
      T: StreamCppRequest
    }, {
      no: 25,
      name: "suggested_edits",
      kind: "message",
      T: SuggestedEdit,
      repeated: true
    }, {
      no: 26,
      name: "marker_touches_green",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 27,
      name: "current_file_contents_for_linter_errors",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCppEditClassificationResponse
     */
    const GetCppEditClassificationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCppEditClassificationResponse", () => [{
      no: 1,
      name: "scored_edits",
      kind: "message",
      T: GetCppEditClassificationResponse_ScoredEdit,
      repeated: true
    }, {
      no: 2,
      name: "noop_edit",
      kind: "message",
      T: GetCppEditClassificationResponse_ScoredEdit
    }, {
      no: 3,
      name: "should_noop",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "generation_edit",
      kind: "message",
      T: GetCppEditClassificationResponse_ScoredEdit
    }]);

    /**
     * @generated from message aiserver.v1.GetCppEditClassificationResponse.LogProbs
     */
    const GetCppEditClassificationResponse_LogProbs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCppEditClassificationResponse.LogProbs", () => [{
      no: 1,
      name: "tokens",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "token_logprobs",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      repeated: true
    }], {
      localName: "GetCppEditClassificationResponse_LogProbs"
    });

    /**
     * @generated from message aiserver.v1.GetCppEditClassificationResponse.ScoredEdit
     */
    const GetCppEditClassificationResponse_ScoredEdit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCppEditClassificationResponse.ScoredEdit", () => [{
      no: 1,
      name: "edit",
      kind: "message",
      T: SuggestedEdit
    }, {
      no: 2,
      name: "log_probs",
      kind: "message",
      T: GetCppEditClassificationResponse_LogProbs
    }], {
      localName: "GetCppEditClassificationResponse_ScoredEdit"
    });

    /**
     * @generated from message aiserver.v1.AdditionalFile
     */
    const AdditionalFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdditionalFile", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_open",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "visible_range_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "last_viewed_at",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 5,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 6,
      name: "visible_ranges",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LineRange,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RecordCppFateRequest
     */
    const RecordCppFateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RecordCppFateRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "performance_now_time",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "fate",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CppFate)
    }, {
      no: 4,
      name: "extension",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RecordCppFateResponse
     */
    const RecordCppFateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RecordCppFateResponse", []);

    /**
     * @generated from message aiserver.v1.AvailableCppModelsRequest
     */
    const AvailableCppModelsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableCppModelsRequest", []);

    /**
     * @generated from message aiserver.v1.AvailableCppModelsResponse
     */
    const AvailableCppModelsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableCppModelsResponse", () => [{
      no: 1,
      name: "models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "default_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamHoldCppRequest
     * @deprecated
     */
    const StreamHoldCppRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamHoldCppRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CurrentFileInfo
    }, {
      no: 4,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterErrors,
      opt: true
    }, {
      no: 13,
      name: "context_items",
      kind: "message",
      T: CppContextItem,
      repeated: true
    }, {
      no: 7,
      name: "file_diff_histories",
      kind: "message",
      T: CppFileDiffHistory,
      repeated: true
    }, {
      no: 8,
      name: "merged_diff_histories",
      kind: "message",
      T: CppFileDiffHistory,
      repeated: true
    }, {
      no: 9,
      name: "block_diff_patches",
      kind: "message",
      T: BlockDiffPatch,
      repeated: true
    }, {
      no: 10,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.StreamHoldCppResponse
     * @deprecated
     */
    const StreamHoldCppResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamHoldCppResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CppFileDiffHistory
     */
    const CppFileDiffHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppFileDiffHistory", () => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diff_history",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "diff_history_timestamps",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RefreshTabContextRequest
     */
    const RefreshTabContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RefreshTabContextRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.CurrentFileInfo
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterErrors,
      opt: true
    }, {
      no: 4,
      name: "file_diff_histories",
      kind: "message",
      T: CppFileDiffHistory,
      repeated: true
    }, {
      no: 5,
      name: "additional_files",
      kind: "message",
      T: AdditionalFile,
      repeated: true
    }, {
      no: 6,
      name: "client_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 7,
      name: "time_since_request_start",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 8,
      name: "time_at_request_send",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 9,
      name: "is_debug",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "workspace_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "supports_cpt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "supports_crlf_cpt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "repository_info",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_4__.RepositoryInfo
    }]);

    /**
     * @generated from message aiserver.v1.RefreshTabContextResponse
     */
    const RefreshTabContextResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RefreshTabContextResponse", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_4__.CodeResult,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.EditPatch
     */
    const EditPatch = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EditPatch", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "deleted_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "inserted_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CptFileDiffHistory
     */
    const CptFileDiffHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CptFileDiffHistory", () => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "edit_patches",
      kind: "message",
      T: EditPatch,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CppContextItem
     */
    const CppContextItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppContextItem", () => [{
      no: 1,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "symbol",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.AddTabRequestToEvalRequest
     * @deprecated
     */
    const AddTabRequestToEvalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTabRequestToEvalRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expected_behavior",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.AddTabRequestToEvalResponse
     * @deprecated
     */
    const AddTabRequestToEvalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTabRequestToEvalResponse", []);

    /**
     * @generated from message aiserver.v1.MarkCppRequest
     */
    const MarkCppRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkCppRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "response_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(MarkCppRequest_CppResponseTypes)
    }, {
      no: 4,
      name: "desired_completion",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "range_transformation",
      kind: "message",
      T: MarkCppRequest_RangeTransformation
    }, {
      no: 10,
      name: "model_code_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 11,
      name: "model_openai_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 12,
      name: "current_performance_now_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 13,
      name: "session_performance_origin_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from enum aiserver.v1.MarkCppRequest.CppResponseTypes
     */
    const MarkCppRequest_CppResponseTypes = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.MarkCppRequest.CppResponseTypes", [{
      no: 0,
      name: "CPP_RESPONSE_TYPES_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CPP_RESPONSE_TYPES_GOOD",
      localName: "GOOD"
    }, {
      no: 2,
      name: "CPP_RESPONSE_TYPES_BAD",
      localName: "BAD"
    }, {
      no: 3,
      name: "CPP_RESPONSE_TYPES_BAD_CONTEXT",
      localName: "BAD_CONTEXT"
    }, {
      no: 4,
      name: "CPP_RESPONSE_TYPES_BAD_REASONING",
      localName: "BAD_REASONING"
    }, {
      no: 5,
      name: "CPP_RESPONSE_TYPES_BAD_STUPID_MISTAKE",
      localName: "BAD_STUPID_MISTAKE"
    }, {
      no: 6,
      name: "CPP_RESPONSE_TYPES_BAD_FORMATTING",
      localName: "BAD_FORMATTING"
    }, {
      no: 7,
      name: "CPP_RESPONSE_TYPES_BAD_RANGE",
      localName: "BAD_RANGE"
    }, {
      no: 8,
      name: "CPP_RESPONSE_TYPES_GOOD_PREDICTION",
      localName: "GOOD_PREDICTION"
    }, {
      no: 9,
      name: "CPP_RESPONSE_TYPES_BAD_FALSE_POSITIVE_TRIGGER",
      localName: "BAD_FALSE_POSITIVE_TRIGGER"
    }, {
      no: 10,
      name: "CPP_RESPONSE_TYPES_BAD_FALSE_NEGATIVE_TRIGGER",
      localName: "BAD_FALSE_NEGATIVE_TRIGGER"
    }]);

    /**
     * @generated from message aiserver.v1.MarkCppRequest.RangeTransformation
     */
    const MarkCppRequest_RangeTransformation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkCppRequest.RangeTransformation", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "MarkCppRequest_RangeTransformation"
    });

    /**
     * @generated from message aiserver.v1.CppParameterHint
     */
    const CppParameterHint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppParameterHint", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "documentation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.MarkCppResponse
     * @deprecated
     */
    const MarkCppResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkCppResponse", []);

    /**
     * @generated from message aiserver.v1.IRange
     */
    const IRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IRange", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "start_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.OneIndexedPosition
     */
    const OneIndexedPosition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OneIndexedPosition", () => [{
      no: 1,
      name: "line_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * see file://./../../../vscode/src/vs/editor/common/core/selection.ts#L51
     *
     * IMPORTANT NOTE: selection may come after position here. you want to sort if you want to convert to an irange
     *
     * @generated from message aiserver.v1.CursorSelection
     */
    const CursorSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CursorSelection", () => [{
      no: 1,
      name: "selection_start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "selection_start_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "position_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "position_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ModelChange
     */
    const ModelChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelChange", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: IRange
    }, {
      no: 3,
      name: "final_model_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "model_version_immediately_after_this_change",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "performance_now_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 7,
      name: "is_undoing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "is_redoing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "model_is_attached_to_editor",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "model_is_attached_to_the_active_editor",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 11,
      name: "cursor_selections",
      kind: "message",
      T: CursorSelection,
      repeated: true
    }, {
      no: 12,
      name: "model_version_at_metadata_retrieval_time",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 13,
      name: "global_index",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 14,
      name: "performance_now_flush_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 15,
      name: "change_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 16,
      name: "flush_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 17,
      name: "global_index_v2",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * this is a cpp suggestion that is CURRENTLY SHOWN in the model
     * i.e., this is when the user IS PEEKING
     *
     * @generated from message aiserver.v1.CurrentlyShownCppSuggestion
     */
    const CurrentlyShownCppSuggestion = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CurrentlyShownCppSuggestion", () => [{
      no: 1,
      name: "suggestion_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "suggestion_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "model_version_when_the_change_is_first_indicated_to_the_user_but_not_shown_in_the_model",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "range_of_suggestion_in_current_model",
      kind: "message",
      T: IRange,
      opt: true
    }, {
      no: 5,
      name: "original_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "binding_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CppAcceptEventNew
     */
    const CppAcceptEventNew = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppAcceptEventNew", () => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: CurrentlyShownCppSuggestion
    }, {
      no: 7,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.RecoverableCppData
     */
    const RecoverableCppData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RecoverableCppData", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "suggestion_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "suggestion_range",
      kind: "message",
      T: IRange
    }, {
      no: 4,
      name: "position",
      kind: "message",
      T: OneIndexedPosition
    }]);

    /**
     * @generated from message aiserver.v1.CppSuggestEvent
     */
    const CppSuggestEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppSuggestEvent", () => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: CurrentlyShownCppSuggestion
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 3,
      name: "recoverable_cpp_data",
      kind: "message",
      T: RecoverableCppData
    }]);

    /**
     * @generated from message aiserver.v1.CppTriggerEvent
     */
    const CppTriggerEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppTriggerEvent", () => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "cursor_position",
      kind: "message",
      T: OneIndexedPosition
    }, {
      no: 4,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CppSource)
    }]);

    /**
     * *
     * FinishedCppGenerationEvent represents when a StreamCppRequest fully streams back uninterupted.
     * This will appear when the stream is unaborted and reaches the end for a given cpp request.
     * A single generation will always correspond to a single trigger event. It may correspond to multiple
     * SuggestEvent's because chunked streaming often shows two suggestions per generation.
     * They can all be tied together by the request id.
     *
     * @generated from message aiserver.v1.FinishedCppGenerationEvent
     */
    const FinishedCppGenerationEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinishedCppGenerationEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "recoverable_cpp_data",
      kind: "message",
      T: RecoverableCppData
    }]);

    /**
     * @generated from message aiserver.v1.CppRejectEventNew
     */
    const CppRejectEventNew = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppRejectEventNew", () => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: CurrentlyShownCppSuggestion
    }, {
      no: 7,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.Edit
     */
    const Edit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Edit", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: IRange
    }]);

    /**
     * @generated from message aiserver.v1.CppPartialAcceptEvent
     */
    const CppPartialAcceptEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppPartialAcceptEvent", () => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: CurrentlyShownCppSuggestion
    }, {
      no: 2,
      name: "edit",
      kind: "message",
      T: Edit
    }, {
      no: 3,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.CursorPrediction
     */
    const CursorPrediction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CursorPrediction", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prediction_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CursorPrediction_CursorPredictionSource)
    }, {
      no: 5,
      name: "binding_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.CursorPrediction.CursorPredictionSource
     */
    const CursorPrediction_CursorPredictionSource = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CursorPrediction.CursorPredictionSource", [{
      no: 0,
      name: "CURSOR_PREDICTION_SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CURSOR_PREDICTION_SOURCE_ALWAYS_ON",
      localName: "ALWAYS_ON"
    }, {
      no: 2,
      name: "CURSOR_PREDICTION_SOURCE_ACCEPT",
      localName: "ACCEPT"
    }, {
      no: 3,
      name: "CURSOR_PREDICTION_SOURCE_UNDO",
      localName: "UNDO"
    }, {
      no: 4,
      name: "CURSOR_PREDICTION_SOURCE_EDITOR_CHANGE",
      localName: "EDITOR_CHANGE"
    }]);

    /**
     * @generated from message aiserver.v1.SuggestCursorPredictionEvent
     */
    const SuggestCursorPredictionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SuggestCursorPredictionEvent", () => [{
      no: 1,
      name: "cursor_prediction",
      kind: "message",
      T: CursorPrediction
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.AcceptCursorPredictionEvent
     */
    const AcceptCursorPredictionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AcceptCursorPredictionEvent", () => [{
      no: 1,
      name: "cursor_prediction",
      kind: "message",
      T: CursorPrediction
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.RejectCursorPredictionEvent
     */
    const RejectCursorPredictionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RejectCursorPredictionEvent", () => [{
      no: 1,
      name: "cursor_prediction",
      kind: "message",
      T: CursorPrediction
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);

    /**
     * @generated from message aiserver.v1.MaybeDefinedPointInTimeModel
     */
    const MaybeDefinedPointInTimeModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MaybeDefinedPointInTimeModel", () => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "model_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PointInTimeModel
     */
    const PointInTimeModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PointInTimeModel", () => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CppManualTriggerEventNew
     */
    const CppManualTriggerEventNew = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppManualTriggerEventNew", () => [{
      no: 1,
      name: "line_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "column_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }]);

    /**
     * we send up this event whenever we stop tracking a model for some reason
     * usually the reason is that the file became too big, or something like that
     * we send up this event mostly as a sanity check, to make sure we're not accidentally losing a lot of important data
     * this only gets trigger when only a particular model is stopped being tracked.
     *
     * @generated from message aiserver.v1.CppStoppedTrackingModelEvent
     */
    const CppStoppedTrackingModelEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppStoppedTrackingModelEvent", () => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CppStoppedTrackingModelEvent_StoppedTrackingModelReason)
    }]);

    /**
     * @generated from enum aiserver.v1.CppStoppedTrackingModelEvent.StoppedTrackingModelReason
     */
    const CppStoppedTrackingModelEvent_StoppedTrackingModelReason = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [{
      no: 0,
      name: "STOPPED_TRACKING_MODEL_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STOPPED_TRACKING_MODEL_REASON_FILE_TOO_BIG",
      localName: "FILE_TOO_BIG"
    }, {
      no: 2,
      name: "STOPPED_TRACKING_MODEL_REASON_FILE_DISPOSED",
      localName: "FILE_DISPOSED"
    }, {
      no: 3,
      name: "STOPPED_TRACKING_MODEL_REASON_CHANGE_TOO_BIG",
      localName: "CHANGE_TOO_BIG"
    }]);

    /**
     * @generated from message aiserver.v1.CppLinterErrorEvent
     */
    const CppLinterErrorEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CppLinterErrorEvent", () => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: PointInTimeModel
    }, {
      no: 2,
      name: "added_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterError,
      repeated: true
    }, {
      no: 3,
      name: "removed_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterError,
      repeated: true
    }, {
      no: 4,
      name: "errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.LinterError,
      repeated: true
    }]);