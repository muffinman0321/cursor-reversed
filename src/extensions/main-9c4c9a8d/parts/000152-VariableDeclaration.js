const BackgroundCmdKRequest_RecentlyViewedFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile", () => [{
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
      name: "visible_ranges",
      kind: "message",
      T: BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange,
      repeated: true
    }], {
      localName: "BackgroundCmdKRequest_RecentlyViewedFile"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange
     */
    const BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange", () => [{
      no: 1,
      name: "start_line_number_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_number_exclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "viewed_at",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "global_order_descending",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKRequest.Diff
     */
    const BackgroundCmdKRequest_Diff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Diff", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "BackgroundCmdKRequest_Diff"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKResponse
     */
    const BackgroundCmdKResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKResponse", () => [{
      no: 1,
      name: "proposed_change",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundCmdKEvalRequest
     */
    const BackgroundCmdKEvalRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest", () => [{
      no: 1,
      name: "instruction",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 3,
      name: "selection_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimpleRange
    }, {
      no: 4,
      name: "ground_truth",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "experiment",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundCmdKEvalRequest_Experiment)
    }, {
      no: 6,
      name: "run_automated_eval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "proposed_change_history",
      kind: "message",
      T: BackgroundCmdKEvalRequest_ProposedChange,
      repeated: true
    }, {
      no: 8,
      name: "commit_notes",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CommitNote,
      repeated: true
    }, {
      no: 9,
      name: "related_code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.BackgroundCmdKEvalRequest.Experiment
     */
    const BackgroundCmdKEvalRequest_Experiment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.BackgroundCmdKEvalRequest.Experiment", [{
      no: 0,
      name: "EXPERIMENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EXPERIMENT_REFLECT",
      localName: "REFLECT"
    }, {
      no: 2,
      name: "EXPERIMENT_CMD_K_ORIGINAL_RADIUS",
      localName: "CMD_K_ORIGINAL_RADIUS"
    }, {
      no: 3,
      name: "EXPERIMENT_LOOP_ON_LINTS",
      localName: "LOOP_ON_LINTS"
    }, {
      no: 4,
      name: "EXPERIMENT_CHAT_AND_APPLY",
      localName: "CHAT_AND_APPLY"
    }, {
      no: 5,
      name: "EXPERIMENT_COMMIT_NOTES",
      localName: "COMMIT_NOTES"
    }, {
      no: 6,
      name: "EXPERIMENT_COALESCE_GENERATIONS",
      localName: "COALESCE_GENERATIONS"
    }, {
      no: 7,
      name: "EXPERIMENT_REWORD_INSTRUCTIONS",
      localName: "REWORD_INSTRUCTIONS"
    }, {
      no: 8,
      name: "EXPERIMENT_CODEBASE_CHUNKS",
      localName: "CODEBASE_CHUNKS"
    }, {
      no: 9,
      name: "EXPERIMENT_SPEC_AND_APPLY",
      localName: "SPEC_AND_APPLY"
    }, {
      no: 10,
      name: "EXPERIMENT_ASK_CODEBASE",
      localName: "ASK_CODEBASE"
    }]);

    /**
     * copied from shadow_workspace.proto
     *
     * @generated from message aiserver.v1.BackgroundCmdKEvalRequest.Lint
     */
    const BackgroundCmdKEvalRequest_Lint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "quick_fixes",
      kind: "message",
      T: BackgroundCmdKEvalRequest_Lint_QuickFix,
      repeated: true
    }], {
      localName: "BackgroundCmdKEvalRequest_Lint"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix
     */
    const BackgroundCmdKEvalRequest_Lint_QuickFix = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "edits",
      kind: "message",
      T: BackgroundCmdKEvalRequest_Lint_QuickFix_Edit,
      repeated: true
    }], {
      localName: "BackgroundCmdKEvalRequest_Lint_QuickFix"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix.Edit
     */
    const BackgroundCmdKEvalRequest_Lint_QuickFix_Edit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix.Edit", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "BackgroundCmdKEvalRequest_Lint_QuickFix_Edit"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKEvalRequest.ProposedChange
     */
    const BackgroundCmdKEvalRequest_ProposedChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKEvalRequest.ProposedChange", () => [{
      no: 1,
      name: "change",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: BackgroundCmdKEvalRequest_Lint,
      repeated: true
    }], {
      localName: "BackgroundCmdKEvalRequest_ProposedChange"
    });

    /**
     * @generated from message aiserver.v1.BackgroundCmdKEvalResponse
     */
    const BackgroundCmdKEvalResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundCmdKEvalResponse", () => [{
      no: 1,
      name: "proposed_change",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Deprecated: GetThoughtAnnotation is no longer called by clients.
     *
     * @generated from message aiserver.v1.GetThoughtAnnotationRequest
     * @deprecated
     */
    const GetThoughtAnnotationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetThoughtAnnotationRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateVscodeProfileRequest
     */
    const UpdateVscodeProfileRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateVscodeProfileRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace_extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "extensions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateVscodeProfileResponse
     */
    const UpdateVscodeProfileResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateVscodeProfileResponse", []);

    /**
     * @generated from message aiserver.v1.GetThoughtAnnotationResponse
     * @deprecated
     */
    const GetThoughtAnnotationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetThoughtAnnotationResponse", () => [{
      no: 1,
      name: "thought_annotation",
      kind: "message",
      T: AiThoughtAnnotation
    }]);

    /**
     * @generated from message aiserver.v1.AiThoughtAnnotation
     */
    const AiThoughtAnnotation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AiThoughtAnnotation", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "debug_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CmdKDebugInfo
    }, {
      no: 4,
      name: "thought",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Bulk embed
     *
     * @generated from message aiserver.v1.BulkEmbedRequest
     */
    const BulkEmbedRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BulkEmbedRequest", () => [{
      no: 1,
      name: "texts",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.BulkEmbedResponse
     */
    const BulkEmbedResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BulkEmbedResponse", () => [{
      no: 1,
      name: "embeddings",
      kind: "message",
      T: EmbeddingResponse,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.EmbeddingResponse
     */
    const EmbeddingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EmbeddingResponse", () => [{
      no: 1,
      name: "embedding",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      repeated: true
    }]);

    /**
     * Commit Notes
     *
     * @generated from message aiserver.v1.TakeNotesOnCommitDiffRequest
     */
    const TakeNotesOnCommitDiffRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TakeNotesOnCommitDiffRequest", () => [{
      no: 1,
      name: "diff",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CommitDiffString
    }, {
      no: 2,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TakeNotesOnCommitDiffResponse
     */
    const TakeNotesOnCommitDiffResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TakeNotesOnCommitDiffResponse", () => [{
      no: 1,
      name: "notes",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CommitNoteWithEmbeddings,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SimpleCommitWithDiff
     */
    const SimpleCommitWithDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SimpleCommitWithDiff", () => [{
      no: 1,
      name: "commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.IsCursorPredictionEnabledRequest
     */
    const IsCursorPredictionEnabledRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsCursorPredictionEnabledRequest", []);

    /**
     * @generated from message aiserver.v1.IsCursorPredictionEnabledResponse
     */
    const IsCursorPredictionEnabledResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsCursorPredictionEnabledResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StreamNextCursorPredictionRequest
     */
    const StreamNextCursorPredictionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "diff_history",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors,
      opt: true
    }, {
      no: 13,
      name: "context_items",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppContextItem,
      repeated: true
    }, {
      no: 5,
      name: "diff_history_keys",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "give_debug_output",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "file_diff_histories",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppFileDiffHistory,
      repeated: true
    }, {
      no: 8,
      name: "merged_diff_histories",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppFileDiffHistory,
      repeated: true
    }, {
      no: 9,
      name: "block_diff_patches",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.BlockDiffPatch,
      repeated: true
    }, {
      no: 10,
      name: "is_nightly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "is_debug",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "immediately_ack",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "enable_more_context",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "parameter_hints",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppParameterHint,
      repeated: true
    }, {
      no: 15,
      name: "lsp_contexts",
      kind: "message",
      T: _lsp_subgraph_pb_js__WEBPACK_IMPORTED_MODULE_8__.LspSubgraphFullContext,
      repeated: true
    }, {
      no: 16,
      name: "cpp_intent_info",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppIntentInfo,
      opt: true
    }, {
      no: 18,
      name: "workspace_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 19,
      name: "file_sync_updates",
      kind: "message",
      T: _filesyncserver_pb_js__WEBPACK_IMPORTED_MODULE_9__.FilesyncUpdateWithModelVersion,
      repeated: true
    }, {
      no: 20,
      name: "file_visible_ranges",
      kind: "message",
      T: StreamNextCursorPredictionRequest_FileVisibleRange,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamNextCursorPredictionRequest.VisibleRange
     */
    const StreamNextCursorPredictionRequest_VisibleRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest.VisibleRange", () => [{
      no: 1,
      name: "start_line_number_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_number_exclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "StreamNextCursorPredictionRequest_VisibleRange"
    });

    /**
     * @generated from message aiserver.v1.StreamNextCursorPredictionRequest.FileVisibleRange
     */
    const StreamNextCursorPredictionRequest_FileVisibleRange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamNextCursorPredictionRequest.FileVisibleRange", () => [{
      no: 1,
      name: "filename",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "visible_ranges",
      kind: "message",
      T: StreamNextCursorPredictionRequest_VisibleRange,
      repeated: true
    }], {
      localName: "StreamNextCursorPredictionRequest_FileVisibleRange"
    });

    /**
     * @generated from message aiserver.v1.StreamNextCursorPredictionResponse
     */
    const StreamNextCursorPredictionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamNextCursorPredictionResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      oneof: "response"
    }, {
      no: 3,
      name: "is_not_in_range",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "response"
    }, {
      no: 4,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.StreamWebCmdKV1Request
     */
    const StreamWebCmdKV1Request = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamWebCmdKV1Request", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "selection_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 10,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ImageProto,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamWebCmdKV1Response
     */
    const StreamWebCmdKV1Response = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamWebCmdKV1Response", () => [{
      no: 1,
      name: "cmd_k_response",
      kind: "message",
      T: _cmdk_pb_js__WEBPACK_IMPORTED_MODULE_10__.StreamCmdKResponse
    }]);

    /**
     * @generated from message aiserver.v1.ContextScoresRequest
     */
    const ContextScoresRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextScoresRequest", () => [{
      no: 1,
      name: "source_range",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "method_signatures",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ContextScoresResponse
     */
    const ContextScoresResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextScoresResponse", () => [{
      no: 1,
      name: "scores",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReportGenerationFeedbackRequest
     */
    const ReportGenerationFeedbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportGenerationFeedbackRequest", () => [{
      no: 1,
      name: "feedback_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportGenerationFeedbackRequest_FeedbackType)
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "comment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "stars_overall",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "stars_speed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "stars_accuracy",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 8,
      name: "stars_style_taste",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 9,
      name: "never_ask_again",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "did_popup",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportGenerationFeedbackRequest_Source)
    }]);

    /**
     * @generated from enum aiserver.v1.ReportGenerationFeedbackRequest.FeedbackType
     */
    const ReportGenerationFeedbackRequest_FeedbackType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportGenerationFeedbackRequest.FeedbackType", [{
      no: 0,
      name: "FEEDBACK_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "FEEDBACK_TYPE_THUMBS_UP",
      localName: "THUMBS_UP"
    }, {
      no: 2,
      name: "FEEDBACK_TYPE_THUMBS_DOWN",
      localName: "THUMBS_DOWN"
    }, {
      no: 3,
      name: "FEEDBACK_TYPE_NEUTRAL",
      localName: "NEUTRAL"
    }, {
      no: 4,
      name: "FEEDBACK_TYPE_STARS",
      localName: "STARS"
    }]);

    /**
     * @generated from enum aiserver.v1.ReportGenerationFeedbackRequest.Source
     */
    const ReportGenerationFeedbackRequest_Source = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportGenerationFeedbackRequest.Source", [{
      no: 0,
      name: "SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SOURCE_INLINE",
      localName: "INLINE"
    }, {
      no: 2,
      name: "SOURCE_VIBEOMETER",
      localName: "VIBEOMETER"
    }]);

    /**
     * @generated from message aiserver.v1.ReportGenerationFeedbackResponse
     */
    const ReportGenerationFeedbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportGenerationFeedbackResponse", []);

    /**
     * Called once per thumb interaction (click, swap, retract) with sentiment
     * only, and again on submit with categories/comment. The backend upserts by
     * request_id with last-write-wins sentiment, so users can swap a thumbs-up to
     * a thumbs-down (or vice versa) or retract feedback entirely by re-clicking
     * the selected thumb (SENTIMENT_RETRACTED).
     *
     * @generated from message aiserver.v1.ReportAgentFeedbackRequest
     */
    const ReportAgentFeedbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAgentFeedbackRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "sentiment",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportAgentFeedbackRequest_Sentiment)
    }, {
      no: 3,
      name: "categories",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "comment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "canonical_model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportAgentFeedbackRequest_Source),
      opt: true
    }, {
      no: 7,
      name: "variant",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReportAgentFeedbackRequest_Variant),
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.ReportAgentFeedbackRequest.Sentiment
     */
    const ReportAgentFeedbackRequest_Sentiment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Sentiment", [{
      no: 0,
      name: "SENTIMENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SENTIMENT_UP",
      localName: "UP"
    }, {
      no: 2,
      name: "SENTIMENT_DOWN",
      localName: "DOWN"
    }, {
      no: 3,
      name: "SENTIMENT_RETRACTED",
      localName: "RETRACTED"
    }]);

    /**
     * @generated from enum aiserver.v1.ReportAgentFeedbackRequest.Source
     */
    const ReportAgentFeedbackRequest_Source = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Source", [{
      no: 0,
      name: "SOURCE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SOURCE_IDE",
      localName: "IDE"
    }, {
      no: 2,
      name: "SOURCE_GLASS",
      localName: "GLASS"
    }, {
      no: 3,
      name: "SOURCE_SAND",
      localName: "SAND"
    }, {
      no: 4,
      name: "SOURCE_WEB",
      localName: "WEB"
    }]);

    /**
     * Which feedback affordance the user interacted with. PROMINENT is the
     * sampled, labeled CTA (the IDE tray / Glass "How did the agent do?" ask);
     * INLINE is the always-on quiet thumbs row on every assistant message. The
     * two are reported separately so response rates can be compared per variant.
     *
     * @generated from enum aiserver.v1.ReportAgentFeedbackRequest.Variant
     */
    const ReportAgentFeedbackRequest_Variant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReportAgentFeedbackRequest.Variant", [{
      no: 0,
      name: "VARIANT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "VARIANT_PROMINENT",
      localName: "PROMINENT"
    }, {
      no: 2,
      name: "VARIANT_INLINE",
      localName: "INLINE"
    }]);

    /**
     * @generated from message aiserver.v1.ReportAgentFeedbackResponse
     */
    const ReportAgentFeedbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAgentFeedbackResponse", []);

    /**
     * Span-scoped feedback on a highlighted portion of an assistant message.
     * Stored as JSON in S3 for offline bulk analysis (not in product DB).
     *
     * @generated from message aiserver.v1.ReportAgentMessageFeedbackRequest
     */
    const ReportAgentMessageFeedbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAgentMessageFeedbackRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "selected_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "selection_start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "selection_end",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "comment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "canonical_model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "category",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "sentiment",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReportAgentMessageFeedbackResponse
     */
    const ReportAgentMessageFeedbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAgentMessageFeedbackResponse", () => [{
      no: 1,
      name: "s3_uri",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReportAutoRoutingResultFeedbackRequest
     */
    const ReportAutoRoutingResultFeedbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAutoRoutingResultFeedbackRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rating",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "displayed_model_label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReportAutoRoutingResultFeedbackResponse
     */
    const ReportAutoRoutingResultFeedbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReportAutoRoutingResultFeedbackResponse", []);

    /**
     * @generated from message aiserver.v1.ShowWelcomeScreenRequest
     */
    const ShowWelcomeScreenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShowWelcomeScreenRequest", []);

    /**
     * @generated from message aiserver.v1.ShowWelcomeScreenResponse
     */
    const ShowWelcomeScreenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ShowWelcomeScreenResponse", () => [{
      no: 1,
      name: "enable_cards",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AiProjectRequest
     */
    const AiProjectRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AiProjectRequest", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.AiProjectResponse
     */
    const AiProjectResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AiProjectResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ToCamelCaseRequest
     */
    const ToCamelCaseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToCamelCaseRequest", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ToCamelCaseResponse
     */
    const ToCamelCaseResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ToCamelCaseResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamPriomptPromptRequest
     */
    const StreamPriomptPromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPriomptPromptRequest", () => [{
      no: 2,
      name: "prompt_props",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "prompt_props_type_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "skip_login_check",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);