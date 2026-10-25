const GetChatRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetChatRequest", () => [{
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
      no: 9,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }, {
      no: 11,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "summary_up_until_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "allow_long_file_scan",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "is_bash",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 16,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 17,
      name: "use_web",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "quotes",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ChatQuote,
      repeated: true
    }, {
      no: 19,
      name: "debug_info",
      kind: "message",
      T: DebugInfo,
      opt: true
    }, {
      no: 20,
      name: "workspace_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "external_links",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ChatExternalLink,
      repeated: true
    }, {
      no: 23,
      name: "commit_notes",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CommitNote,
      repeated: true
    }, {
      no: 22,
      name: "long_context_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 24,
      name: "is_eval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 26,
      name: "desired_max_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 25,
      name: "context_ast",
      kind: "message",
      T: _context_ast_pb_js__WEBPACK_IMPORTED_MODULE_18__.ContextAST
    }, {
      no: 27,
      name: "is_composer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 28,
      name: "runnable_code_blocks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 29,
      name: "should_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 30,
      name: "allow_model_fallbacks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 31,
      name: "number_of_times_shown_fallback_model_warning",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PotentialLocsInitialQueriesRequest
     */
    const PotentialLocsInitialQueriesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentialLocsInitialQueriesRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PotentialLocsInitialQueriesResponse
     */
    const PotentialLocsInitialQueriesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentialLocsInitialQueriesResponse", () => [{
      no: 1,
      name: "hyde_query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PotentialLocsUnderneathRequest
     */
    const PotentialLocsUnderneathRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentialLocsUnderneathRequest", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "ranges",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimplestRange,
      repeated: true
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PotentialLocsUnderneathResponse
     */
    const PotentialLocsUnderneathResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentialLocsUnderneathResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PotentialLocsRequest
     */
    const PotentialLocsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentialLocsRequest", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PotentialLocsResponse
     */
    const PotentialLocsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PotentialLocsResponse", () => [{
      no: 1,
      name: "potential_loc",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetComposerChatRequest
     */
    const GetComposerChatRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetComposerChatRequest", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 2,
      name: "allow_long_file_scan",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 4,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 6,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }, {
      no: 7,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 8,
      name: "use_web",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "external_links",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ComposerExternalLink,
      repeated: true
    }, {
      no: 10,
      name: "project_context",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      opt: true
    }, {
      no: 11,
      name: "diffs_for_compressing_files",
      kind: "message",
      T: GetComposerChatRequest_RedDiff,
      repeated: true
    }, {
      no: 12,
      name: "compress_edits",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "should_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "multi_file_linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors,
      repeated: true
    }, {
      no: 15,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 16,
      name: "recent_edits",
      kind: "message",
      T: GetComposerChatRequest_RecentEdits,
      opt: true
    }, {
      no: 17,
      name: "use_reference_composer_diff_prompt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "file_diff_histories",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ComposerFileDiffHistory,
      repeated: true
    }, {
      no: 19,
      name: "use_new_compression_scheme",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "additional_ranked_context",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.RankedContext,
      repeated: true
    }, {
      no: 21,
      name: "quotes",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ChatQuote,
      repeated: true
    }, {
      no: 22,
      name: "willing_to_pay_extra_for_speed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 24,
      name: "use_unified_chat_prompt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 25,
      name: "use_full_inputs_context",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 26,
      name: "is_resume",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 27,
      name: "context_bank_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 28,
      name: "context_bank_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 31,
      name: "context_bank_encryption_key",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 29,
      name: "uses_codebase_results",
      kind: "message",
      T: CodeSearchResult
    }]);

    /**
     * deprecated, moved to chat.proto
     *
     * @generated from message aiserver.v1.GetComposerChatRequest.RedDiff
     */
    const GetComposerChatRequest_RedDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetComposerChatRequest.RedDiff", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "red_ranges",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimplestRange,
      repeated: true
    }, {
      no: 3,
      name: "red_ranges_reversed",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimplestRange,
      repeated: true
    }, {
      no: 4,
      name: "start_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "end_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetComposerChatRequest_RedDiff"
    });

    /**
     * @generated from message aiserver.v1.GetComposerChatRequest.RecentEdits
     */
    const GetComposerChatRequest_RecentEdits = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetComposerChatRequest.RecentEdits", () => [{
      no: 1,
      name: "code_block_info",
      kind: "message",
      T: GetComposerChatRequest_RecentEdits_CodeBlockInfo,
      repeated: true
    }, {
      no: 2,
      name: "final_file_values",
      kind: "message",
      T: GetComposerChatRequest_RecentEdits_FileInfo,
      repeated: true
    }, {
      no: 3,
      name: "edits_belong_to_composer_generation_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "GetComposerChatRequest_RecentEdits"
    });

    /**
     * @generated from message aiserver.v1.GetComposerChatRequest.RecentEdits.CodeBlockInfo
     */
    const GetComposerChatRequest_RecentEdits_CodeBlockInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetComposerChatRequest.RecentEdits.CodeBlockInfo", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content_before",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "content_after",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "generation_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "GetComposerChatRequest_RecentEdits_CodeBlockInfo"
    });

    /**
     * @generated from message aiserver.v1.GetComposerChatRequest.RecentEdits.FileInfo
     */
    const GetComposerChatRequest_RecentEdits_FileInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetComposerChatRequest.RecentEdits.FileInfo", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "GetComposerChatRequest_RecentEdits_FileInfo"
    });

    /**
     * @generated from message aiserver.v1.StreamComposerContextRequest
     */
    const StreamComposerContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamComposerContextRequest", () => [{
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
      no: 9,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 10,
      name: "code_context",
      kind: "message",
      T: StreamComposerContextRequest_CodeContext
    }, {
      no: 11,
      name: "rerank_results",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 12,
      name: "file_search_results",
      kind: "message",
      T: FullFileSearchResult,
      oneof: "context_results"
    }, {
      no: 13,
      name: "code_search_results",
      kind: "message",
      T: CodeSearchResult,
      oneof: "context_results"
    }, {
      no: 14,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }, {
      no: 15,
      name: "is_bash",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "rerank_results_v2",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 17,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 18,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 19,
      name: "long_context_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 20,
      name: "is_eval",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 21,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 22,
      name: "desired_max_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 23,
      name: "runnable_code_blocks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamComposerContextRequest.CodeContext
     */
    const StreamComposerContextRequest_CodeContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamComposerContextRequest.CodeContext", () => [{
      no: 1,
      name: "chunks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 2,
      name: "scored_chunks",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.CodeResult,
      repeated: true
    }], {
      localName: "StreamComposerContextRequest_CodeContext"
    });

    /**
     * @generated from message aiserver.v1.CheckUsageBasedPriceRequest
     */
    const CheckUsageBasedPriceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckUsageBasedPriceRequest", () => [{
      no: 1,
      name: "usage_event_details",
      kind: "message",
      T: _usage_pb_js__WEBPACK_IMPORTED_MODULE_19__.UsageEventDetails
    }]);

    /**
     * @generated from message aiserver.v1.CheckUsageBasedPriceResponse
     */
    const CheckUsageBasedPriceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckUsageBasedPriceResponse", () => [{
      no: 1,
      name: "markdown_response",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cents",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "price_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckQueuePositionRequest
     */
    const CheckQueuePositionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckQueuePositionRequest", () => [{
      no: 1,
      name: "orig_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 3,
      name: "usage_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckQueuePositionResponse
     */
    const CheckQueuePositionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckQueuePositionResponse", () => [{
      no: 1,
      name: "position",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "seconds_left_to_wait",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 7,
      name: "new_queue_position",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "hit_hard_limit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "could_enable_usage_based_pricing_to_skip",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "usage_event_details",
      kind: "message",
      T: _usage_pb_js__WEBPACK_IMPORTED_MODULE_19__.UsageEventDetails
    }, {
      no: 6,
      name: "custom_link",
      kind: "message",
      T: CheckQueuePositionResponse_CustomLink
    }, {
      no: 8,
      name: "model_for_slow_pool_nudge_data",
      kind: "message",
      T: CheckQueuePositionResponse_ModelForSlowPoolNudgeData,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CheckQueuePositionResponse.CustomLink
     */
    const CheckQueuePositionResponse_CustomLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckQueuePositionResponse.CustomLink", () => [{
      no: 1,
      name: "address",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "CheckQueuePositionResponse_CustomLink"
    });

    /**
     * @generated from message aiserver.v1.CheckQueuePositionResponse.ModelForSlowPoolNudgeData
     */
    const CheckQueuePositionResponse_ModelForSlowPoolNudgeData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckQueuePositionResponse.ModelForSlowPoolNudgeData", () => [{
      no: 1,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "CheckQueuePositionResponse_ModelForSlowPoolNudgeData"
    });

    /**
     * @generated from message aiserver.v1.IsolatedTreesitterRequest
     */
    const IsolatedTreesitterRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsolatedTreesitterRequest", () => [{
      no: 1,
      name: "file_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "language_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "command_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.IsolatedTreesitterResponse
     */
    const IsolatedTreesitterResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsolatedTreesitterResponse", () => [{
      no: 1,
      name: "items",
      kind: "message",
      T: IsolatedTreesitterResponse_TreesitterSymbolNameItem,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.IsolatedTreesitterResponse.TreeSitterPosition
     */
    const IsolatedTreesitterResponse_TreeSitterPosition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsolatedTreesitterResponse.TreeSitterPosition", () => [{
      no: 1,
      name: "row",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "IsolatedTreesitterResponse_TreeSitterPosition"
    });

    /**
     * @generated from message aiserver.v1.IsolatedTreesitterResponse.TreesitterSymbolNameItem
     */
    const IsolatedTreesitterResponse_TreesitterSymbolNameItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.IsolatedTreesitterResponse.TreesitterSymbolNameItem", () => [{
      no: 1,
      name: "symbol_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_position",
      kind: "message",
      T: IsolatedTreesitterResponse_TreeSitterPosition,
      opt: true
    }, {
      no: 3,
      name: "end_position",
      kind: "message",
      T: IsolatedTreesitterResponse_TreeSitterPosition,
      opt: true
    }], {
      localName: "IsolatedTreesitterResponse_TreesitterSymbolNameItem"
    });

    /**
     * @generated from message aiserver.v1.GetSimplePromptRequest
     */
    const GetSimplePromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSimplePromptRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "answer_placeholder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetSimplePromptResponse
     */
    const GetSimplePromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetSimplePromptResponse", () => [{
      no: 1,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SuggestQuickActionsRequest
     */
    const SuggestQuickActionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SuggestQuickActionsRequest", () => [{
      no: 1,
      name: "candidates",
      kind: "message",
      T: QuickActionCandidate,
      repeated: true
    }, {
      no: 2,
      name: "last_user_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "last_assistant_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "max_suggestions",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "recently_used_skill_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "include_skills",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "include_text",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.QuickActionCandidate
     */
    const QuickActionCandidate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.QuickActionCandidate", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SuggestQuickActionsResponse
     */
    const SuggestQuickActionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SuggestQuickActionsResponse", () => [{
      no: 1,
      name: "suggestions",
      kind: "message",
      T: SuggestedQuickAction,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SuggestedQuickAction
     */
    const SuggestedQuickAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SuggestedQuickAction", () => [{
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
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPassthroughPromptRequest
     */
    const GetPassthroughPromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPassthroughPromptRequest", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetPassthroughPromptResponse
     */
    const GetPassthroughPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPassthroughPromptResponse", () => [{
      no: 1,
      name: "result",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CheckLongFilesFitResponse
     */
    const CheckLongFilesFitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckLongFilesFitResponse", () => [{
      no: 1,
      name: "did_fit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetEvaluationPromptRequest
     */
    const GetEvaluationPromptRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEvaluationPromptRequest", () => [{
      no: 1,
      name: "prompt_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetEvaluationPromptRequest_EvaluationPromptType)
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "bucket_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "query_strategy",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "token_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "reranking_strategy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetEvaluationPromptRequest_RerankingStrategy)
    }]);

    /**
     * @generated from enum aiserver.v1.GetEvaluationPromptRequest.EvaluationPromptType
     */
    const GetEvaluationPromptRequest_EvaluationPromptType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetEvaluationPromptRequest.EvaluationPromptType", [{
      no: 0,
      name: "EVALUATION_PROMPT_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EVALUATION_PROMPT_TYPE_GENERATE",
      localName: "GENERATE"
    }, {
      no: 2,
      name: "EVALUATION_PROMPT_TYPE_CHAT",
      localName: "CHAT"
    }]);

    /**
     * @generated from enum aiserver.v1.GetEvaluationPromptRequest.RerankingStrategy
     */
    const GetEvaluationPromptRequest_RerankingStrategy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetEvaluationPromptRequest.RerankingStrategy", [{
      no: 0,
      name: "RERANKING_STRATEGY_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RERANKING_STRATEGY_DISTANCE_ONLY",
      localName: "DISTANCE_ONLY"
    }, {
      no: 2,
      name: "RERANKING_STRATEGY_GPT4_RELEVANCE",
      localName: "GPT4_RELEVANCE"
    }]);

    /**
     * @generated from message aiserver.v1.GetEvaluationPromptResponse
     */
    const GetEvaluationPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetEvaluationPromptResponse", () => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "token_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "estimated_token_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetChatTitleRequest
     */
    const GetChatTitleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetChatTitleRequest", () => [{
      no: 2,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetChatTitleResponse
     */
    const GetChatTitleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetChatTitleResponse", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetChatPromptResponse
     */
    const GetChatPromptResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetChatPromptResponse", () => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "token_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ServerTimingInfo
     */
    const ServerTimingInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServerTimingInfo", () => [{
      no: 1,
      name: "server_start_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 2,
      name: "server_first_token_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 3,
      name: "server_request_sent_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 4,
      name: "server_end_time",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);