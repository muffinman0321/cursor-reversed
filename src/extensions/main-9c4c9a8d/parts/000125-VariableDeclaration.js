const StreamUnifiedChatRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest", () => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: ConversationMessage,
      repeated: true
    }, {
      no: 30,
      name: "full_conversation_headers_only",
      kind: "message",
      T: ConversationMessageHeader,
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
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ExplicitContext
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
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ModelDetails
    }, {
      no: 6,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.LinterErrors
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
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ComposerExternalLink,
      repeated: true
    }, {
      no: 10,
      name: "project_context",
      kind: "message",
      T: ConversationMessage,
      opt: true
    }, {
      no: 11,
      name: "diffs_for_compressing_files",
      kind: "message",
      T: StreamUnifiedChatRequest_RedDiff,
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
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.LinterErrors,
      repeated: true
    }, {
      no: 15,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.CurrentFileInfo
    }, {
      no: 16,
      name: "recent_edits",
      kind: "message",
      T: StreamUnifiedChatRequest_RecentEdits,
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
      T: ComposerFileDiffHistory,
      repeated: true
    }, {
      no: 19,
      name: "use_new_compression_scheme",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "quotes",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ChatQuote,
      repeated: true
    }, {
      no: 20,
      name: "additional_ranked_context",
      kind: "message",
      T: RankedContext,
      repeated: true
    }, {
      no: 22,
      name: "is_chat",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 23,
      name: "conversation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 72,
      name: "replying_to_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 24,
      name: "repository_info",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_4__.RepositoryInfo
    }, {
      no: 25,
      name: "repository_info_should_query_staging",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 39,
      name: "repository_info_should_query_prod",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 52,
      name: "query_only_repo_access",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_4__.QueryOnlyRepoAccess
    }, {
      no: 44,
      name: "repo_query_auth_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 26,
      name: "environment_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.EnvironmentInfo
    }, {
      no: 27,
      name: "is_agentic",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 28,
      name: "conversation_summary",
      kind: "message",
      T: ConversationSummary,
      opt: true
    }, {
      no: 29,
      name: "supported_tools",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ClientSideToolV2),
      repeated: true
    }, {
      no: 31,
      name: "enable_yolo_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 32,
      name: "yolo_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 33,
      name: "use_unified_chat_prompt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 34,
      name: "mcp_tools",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.MCPParams_Tool,
      repeated: true
    }, {
      no: 35,
      name: "use_full_inputs_context",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 36,
      name: "is_resume",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 37,
      name: "allow_model_fallbacks",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 38,
      name: "number_of_times_shown_fallback_model_warning",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 40,
      name: "context_bank_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 41,
      name: "context_bank_version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 43,
      name: "context_bank_encryption_key",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 45,
      name: "is_headless",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 68,
      name: "is_background_composer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 42,
      name: "uses_codebase_results",
      kind: "message",
      T: StreamUnifiedChatRequest_CodeSearchResult,
      opt: true
    }, {
      no: 46,
      name: "unified_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StreamUnifiedChatRequest_UnifiedMode),
      opt: true
    }, {
      no: 47,
      name: "tools_requiring_accepted_return",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ClientSideToolV2),
      repeated: true
    }, {
      no: 48,
      name: "should_disable_tools",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 49,
      name: "thinking_level",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StreamUnifiedChatRequest_ThinkingLevel),
      opt: true
    }, {
      no: 50,
      name: "should_use_chat_prompt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 55,
      name: "background_composer_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 51,
      name: "uses_rules",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 53,
      name: "mode_uses_auto_apply",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 54,
      name: "unified_mode_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 56,
      name: "use_generate_rules_prompt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 57,
      name: "edit_tool_supports_search_and_replace",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 58,
      name: "project_layouts",
      kind: "message",
      T: ProjectLayout,
      repeated: true
    }, {
      no: 59,
      name: "repository_name_if_unindexed",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 60,
      name: "indexing_progress",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 61,
      name: "full_file_cmd_k_options",
      kind: "message",
      T: StreamUnifiedChatRequest_FullFileCmdKOptions,
      opt: true
    }, {
      no: 62,
      name: "indexing_phase_if_unindexed",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 63,
      name: "use_knowledge_base_prompt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 64,
      name: "indexing_num_files_if_unindexed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 66,
      name: "subagent_info",
      kind: "message",
      T: SubagentInfo,
      opt: true
    }, {
      no: 67,
      name: "supports_git_index",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 69,
      name: "force_is_not_dev",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 70,
      name: "disable_edit_file_timeout",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 71,
      name: "should_attach_linter_errors",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 73,
      name: "should_speculatively_route_gpt5",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 74,
      name: "force_terminal_hanging_detection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 75,
      name: "force_summarization",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 76,
      name: "is_quick_search_query",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 77,
      name: "is_spec_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 78,
      name: "allow_server_side_semantic_search",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 79,
      name: "speculative_summarization_encryption_key",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 81,
      name: "workspace_folders",
      kind: "message",
      T: WorkspaceFolder,
      repeated: true
    }, {
      no: 82,
      name: "does_readfile_support_images",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 83,
      name: "sandboxing_support_enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 84,
      name: "custom_planning_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 85,
      name: "enable_terminal_file_persistence",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 86,
      name: "terminals_folder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 93,
      name: "agent_transcripts_folder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 87,
      name: "agent_notes_folder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 88,
      name: "agent_tools_folder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 89,
      name: "current_plan",
      kind: "message",
      T: StreamUnifiedChatRequest_CurrentPlan,
      opt: true
    }, {
      no: 90,
      name: "has_mcp_descriptors",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 91,
      name: "best_of_n_group_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 92,
      name: "try_use_best_of_n_promotion",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.StreamUnifiedChatRequest.UnifiedMode
     */
    const StreamUnifiedChatRequest_UnifiedMode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StreamUnifiedChatRequest.UnifiedMode", [{
      no: 0,
      name: "UNIFIED_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "UNIFIED_MODE_CHAT",
      localName: "CHAT"
    }, {
      no: 2,
      name: "UNIFIED_MODE_AGENT",
      localName: "AGENT"
    }, {
      no: 3,
      name: "UNIFIED_MODE_EDIT",
      localName: "EDIT"
    }, {
      no: 4,
      name: "UNIFIED_MODE_CUSTOM",
      localName: "CUSTOM"
    }, {
      no: 5,
      name: "UNIFIED_MODE_PLAN",
      localName: "PLAN"
    }, {
      no: 6,
      name: "UNIFIED_MODE_DEBUG",
      localName: "DEBUG"
    }]);

    /**
     * @generated from enum aiserver.v1.StreamUnifiedChatRequest.ThinkingLevel
     */
    const StreamUnifiedChatRequest_ThinkingLevel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StreamUnifiedChatRequest.ThinkingLevel", [{
      no: 0,
      name: "THINKING_LEVEL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "THINKING_LEVEL_MEDIUM",
      localName: "MEDIUM"
    }, {
      no: 2,
      name: "THINKING_LEVEL_HIGH",
      localName: "HIGH"
    }]);

    /**
     * deprecated, moved to chat.proto
     *
     * @generated from message aiserver.v1.StreamUnifiedChatRequest.RedDiff
     */
    const StreamUnifiedChatRequest_RedDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest.RedDiff", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "red_ranges",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange,
      repeated: true
    }, {
      no: 3,
      name: "red_ranges_reversed",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange,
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
      localName: "StreamUnifiedChatRequest_RedDiff"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatRequest.RecentEdits
     */
    const StreamUnifiedChatRequest_RecentEdits = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest.RecentEdits", () => [{
      no: 1,
      name: "code_block_info",
      kind: "message",
      T: StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo,
      repeated: true
    }, {
      no: 2,
      name: "final_file_values",
      kind: "message",
      T: StreamUnifiedChatRequest_RecentEdits_FileInfo,
      repeated: true
    }, {
      no: 3,
      name: "edits_belong_to_composer_generation_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "StreamUnifiedChatRequest_RecentEdits"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatRequest.RecentEdits.CodeBlockInfo
     */
    const StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest.RecentEdits.CodeBlockInfo", () => [{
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
      localName: "StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatRequest.RecentEdits.FileInfo
     */
    const StreamUnifiedChatRequest_RecentEdits_FileInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest.RecentEdits.FileInfo", () => [{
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
      localName: "StreamUnifiedChatRequest_RecentEdits_FileInfo"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatRequest.CodeSearchResult
     */
    const StreamUnifiedChatRequest_CodeSearchResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest.CodeSearchResult", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_4__.CodeResult,
      repeated: true
    }, {
      no: 2,
      name: "all_files",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.File,
      repeated: true
    }], {
      localName: "StreamUnifiedChatRequest_CodeSearchResult"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatRequest.FullFileCmdKOptions
     */
    const StreamUnifiedChatRequest_FullFileCmdKOptions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest.FullFileCmdKOptions", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StreamUnifiedChatRequest_FullFileCmdKOptions"
    });

    /**
     * Current plan from composer.plan to persist through summarization
     *
     * @generated from message aiserver.v1.StreamUnifiedChatRequest.CurrentPlan
     */
    const StreamUnifiedChatRequest_CurrentPlan = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatRequest.CurrentPlan", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StreamUnifiedChatRequest_CurrentPlan"
    });

    /**
     * @generated from message aiserver.v1.ContextPiece
     */
    const ContextPiece = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextPiece", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.ContextPieceUpdate
     */
    const ContextPieceUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextPieceUpdate", () => [{
      no: 1,
      name: "pieces",
      kind: "message",
      T: ContextPiece,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatResponse
     */
    const StreamUnifiedChatResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 22,
      name: "server_bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "debugging_only_chat_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "debugging_only_token_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "document_citation",
      kind: "message",
      T: DocumentationCitation
    }, {
      no: 5,
      name: "filled_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "is_big_file",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "intermediate_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "is_using_slow_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "chunk_identity",
      kind: "message",
      T: StreamUnifiedChatResponse_ChunkIdentity,
      opt: true
    }, {
      no: 9,
      name: "docs_reference",
      kind: "message",
      T: DocsReference,
      opt: true
    }, {
      no: 11,
      name: "web_citation",
      kind: "message",
      T: WebCitation,
      opt: true
    }, {
      no: 33,
      name: "ai_web_search_results",
      kind: "message",
      T: AiWebSearchResults,
      opt: true
    }, {
      no: 12,
      name: "status_updates",
      kind: "message",
      T: StatusUpdates,
      opt: true
    }, {
      no: 13,
      name: "tool_call",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.StreamedBackToolCall,
      opt: true
    }, {
      no: 36,
      name: "tool_call_v2",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.StreamedBackToolCallV2,
      opt: true
    }, {
      no: 14,
      name: "should_break_ai_message",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "partial_tool_call",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.StreamedBackPartialToolCall,
      opt: true
    }, {
      no: 16,
      name: "final_tool_result",
      kind: "message",
      T: StreamUnifiedChatResponse_FinalToolResult,
      opt: true
    }, {
      no: 17,
      name: "symbol_link",
      kind: "message",
      T: SymbolLink,
      opt: true
    }, {
      no: 19,
      name: "file_link",
      kind: "message",
      T: FileLink,
      opt: true
    }, {
      no: 18,
      name: "conversation_summary",
      kind: "message",
      T: ConversationSummary,
      opt: true
    }, {
      no: 20,
      name: "service_status_update",
      kind: "message",
      T: ServiceStatusUpdate,
      opt: true
    }, {
      no: 21,
      name: "viewable_git_context",
      kind: "message",
      T: ViewableGitContext,
      opt: true
    }, {
      no: 23,
      name: "context_piece_update",
      kind: "message",
      T: ContextPieceUpdate,
      opt: true
    }, {
      no: 24,
      name: "used_code",
      kind: "message",
      T: StreamUnifiedChatResponse_UsedCode,
      opt: true
    }, {
      no: 25,
      name: "thinking",
      kind: "message",
      T: ConversationMessage_Thinking,
      opt: true
    }, {
      no: 37,
      name: "thinking_style",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ConversationMessage_ThinkingStyle),
      opt: true
    }, {
      no: 26,
      name: "stop_using_dsv3_agentic_model",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 27,
      name: "usage_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 28,
      name: "conversation_summary_starter",
      kind: "message",
      T: ConversationSummaryStarter,
      opt: true
    }, {
      no: 29,
      name: "subagent_return",
      kind: "message",
      T: SubagentReturnCall,
      opt: true
    }, {
      no: 30,
      name: "context_window_status",
      kind: "message",
      T: ContextWindowStatus,
      opt: true
    }, {
      no: 31,
      name: "image_description",
      kind: "message",
      T: StreamUnifiedChatResponse_ImageDescription,
      opt: true
    }, {
      no: 32,
      name: "parallel_tool_calls_complete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 34,
      name: "stars_feedback_request",
      kind: "message",
      T: StarsFeedbackRequest,
      opt: true
    }, {
      no: 35,
      name: "model_provider_request_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatResponse.UsedCode
     */
    const StreamUnifiedChatResponse_UsedCode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatResponse.UsedCode", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_4__.CodeResult,
      repeated: true
    }], {
      localName: "StreamUnifiedChatResponse_UsedCode"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatResponse.ChunkIdentity
     */
    const StreamUnifiedChatResponse_ChunkIdentity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatResponse.ChunkIdentity", () => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "chunk_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ChunkType)
    }], {
      localName: "StreamUnifiedChatResponse_ChunkIdentity"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatResponse.FinalToolResult
     */
    const StreamUnifiedChatResponse_FinalToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatResponse.FinalToolResult", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ClientSideToolV2Result
    }], {
      localName: "StreamUnifiedChatResponse_FinalToolResult"
    });

    /**
     * @generated from message aiserver.v1.StreamUnifiedChatResponse.ImageDescription
     */
    const StreamUnifiedChatResponse_ImageDescription = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamUnifiedChatResponse.ImageDescription", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "image_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StreamUnifiedChatResponse_ImageDescription"
    });

    /**
     * @generated from message aiserver.v1.ContextWindowStatus
     */
    const ContextWindowStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextWindowStatus", () => [{
      no: 1,
      name: "percentage_remaining",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "tokens_used",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "token_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "percentage_remaining_float",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StarsFeedbackRequest
     */
    const StarsFeedbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StarsFeedbackRequest", () => [{
      no: 1,
      name: "bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ConversationSummaryStarter
     */
    const ConversationSummaryStarter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationSummaryStarter", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ServiceStatusUpdate
     */
    const ServiceStatusUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServiceStatusUpdate", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "codicon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "action_to_run_on_status_update",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SymbolLink
     */
    const SymbolLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SymbolLink", () => [{
      no: 1,
      name: "symbol_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "symbol_search_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "rough_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.FileLink
     */
    const FileLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FileLink", () => [{
      no: 1,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RedDiff
     */
    const RedDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RedDiff", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "red_ranges",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange,
      repeated: true
    }, {
      no: 3,
      name: "red_ranges_reversed",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange,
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
    }]);

    /**
     * the header is designed to be small! so that we can send up ALL headers
     *
     * @generated from message aiserver.v1.ConversationMessageHeader
     */
    const ConversationMessageHeader = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessageHeader", () => [{
      no: 1,
      name: "bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "server_bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ConversationMessage_MessageType)
    }]);

    /**
     * @generated from message aiserver.v1.DiffFile
     */
    const DiffFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DiffFile", () => [{
      no: 1,
      name: "file_details",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ViewableCommitProps
     */
    const ViewableCommitProps = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ViewableCommitProps", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "files",
      kind: "message",
      T: DiffFile,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ViewablePRProps
     */
    const ViewablePRProps = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ViewablePRProps", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "files",
      kind: "message",
      T: DiffFile,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ViewableDiffProps
     */
    const ViewableDiffProps = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ViewableDiffProps", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: DiffFile,
      repeated: true
    }, {
      no: 2,
      name: "diff_preface",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ViewableGitContext
     */
    const ViewableGitContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ViewableGitContext", () => [{
      no: 1,
      name: "commit_data",
      kind: "message",
      T: ViewableCommitProps,
      opt: true
    }, {
      no: 2,
      name: "pull_request_data",
      kind: "message",
      T: ViewablePRProps,
      opt: true
    }, {
      no: 3,
      name: "diff_data",
      kind: "message",
      T: ViewableDiffProps,
      repeated: true
    }]);