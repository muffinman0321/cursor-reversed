const ConversationMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ConversationMessage_MessageType)
    }, {
      no: 3,
      name: "attached_code_chunks",
      kind: "message",
      T: ConversationMessage_CodeChunk,
      repeated: true
    }, {
      no: 4,
      name: "codebase_context_chunks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.CodeBlock,
      repeated: true
    }, {
      no: 5,
      name: "commits",
      kind: "message",
      T: Commit,
      repeated: true
    }, {
      no: 6,
      name: "pull_requests",
      kind: "message",
      T: PullRequest,
      repeated: true
    }, {
      no: 7,
      name: "git_diffs",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.GitDiff,
      repeated: true
    }, {
      no: 8,
      name: "assistant_suggested_diffs",
      kind: "message",
      T: SimpleFileDiff,
      repeated: true
    }, {
      no: 9,
      name: "interpreter_results",
      kind: "message",
      T: InterpreterResult,
      repeated: true
    }, {
      no: 10,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ImageProto,
      repeated: true
    }, {
      no: 11,
      name: "attached_folders",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 12,
      name: "approximate_lint_errors",
      kind: "message",
      T: ConversationMessage_ApproximateLintError,
      repeated: true
    }, {
      no: 13,
      name: "bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 32,
      name: "server_bubble_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "attached_folders_new",
      kind: "message",
      T: FolderInfo,
      repeated: true
    }, {
      no: 15,
      name: "lints",
      kind: "message",
      T: ConversationMessage_Lints,
      repeated: true
    }, {
      no: 16,
      name: "user_responses_to_suggested_code_blocks",
      kind: "message",
      T: UserResponseToSuggestedCodeBlock,
      repeated: true
    }, {
      no: 17,
      name: "relevant_files",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 18,
      name: "tool_results",
      kind: "message",
      T: ConversationMessage_ToolResult,
      repeated: true
    }, {
      no: 19,
      name: "notepads",
      kind: "message",
      T: ConversationMessage_NotepadContext,
      repeated: true
    }, {
      no: 20,
      name: "is_capability_iteration",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "capabilities",
      kind: "message",
      T: _composer_pb_js__WEBPACK_IMPORTED_MODULE_5__.ComposerCapabilityRequest,
      repeated: true
    }, {
      no: 22,
      name: "edit_trail_contexts",
      kind: "message",
      T: ConversationMessage_EditTrailContext,
      repeated: true
    }, {
      no: 23,
      name: "suggested_code_blocks",
      kind: "message",
      T: SuggestedCodeBlock,
      repeated: true
    }, {
      no: 24,
      name: "diffs_for_compressing_files",
      kind: "message",
      T: RedDiff,
      repeated: true
    }, {
      no: 25,
      name: "multi_file_linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.LinterErrorsWithoutFileContents,
      repeated: true
    }, {
      no: 26,
      name: "diff_histories",
      kind: "message",
      T: DiffHistoryData,
      repeated: true
    }, {
      no: 27,
      name: "recently_viewed_files",
      kind: "message",
      T: ConversationMessage_CodeChunk,
      repeated: true
    }, {
      no: 28,
      name: "recent_locations_history",
      kind: "message",
      T: ConversationMessage_RecentLocation,
      repeated: true
    }, {
      no: 29,
      name: "is_agentic",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 30,
      name: "file_diff_trajectories",
      kind: "message",
      T: ComposerFileDiffHistory,
      repeated: true
    }, {
      no: 31,
      name: "conversation_summary",
      kind: "message",
      T: ConversationSummary,
      opt: true
    }, {
      no: 33,
      name: "existed_subsequent_terminal_command",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 34,
      name: "existed_previous_terminal_command",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 35,
      name: "docs_references",
      kind: "message",
      T: DocsReference,
      repeated: true
    }, {
      no: 36,
      name: "web_references",
      kind: "message",
      T: WebReference,
      repeated: true
    }, {
      no: 75,
      name: "ai_web_search_results",
      kind: "message",
      T: AiWebSearchResult,
      repeated: true
    }, {
      no: 37,
      name: "git_context",
      kind: "message",
      T: ViewableGitContext,
      opt: true
    }, {
      no: 38,
      name: "attached_folders_list_dir_results",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ListDirResult,
      repeated: true
    }, {
      no: 39,
      name: "cached_conversation_summary",
      kind: "message",
      T: ConversationSummary,
      opt: true
    }, {
      no: 40,
      name: "human_changes",
      kind: "message",
      T: ConversationMessage_HumanChange,
      repeated: true
    }, {
      no: 41,
      name: "attached_human_changes",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 42,
      name: "summarized_composers",
      kind: "message",
      T: ConversationMessage_ComposerContext,
      repeated: true
    }, {
      no: 43,
      name: "cursor_rules",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.CursorRule,
      repeated: true
    }, {
      no: 44,
      name: "context_pieces",
      kind: "message",
      T: ContextPiece,
      repeated: true
    }, {
      no: 45,
      name: "thinking",
      kind: "message",
      T: ConversationMessage_Thinking,
      opt: true
    }, {
      no: 46,
      name: "all_thinking_blocks",
      kind: "message",
      T: ConversationMessage_Thinking,
      repeated: true
    }, {
      no: 85,
      name: "thinking_style",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ConversationMessage_ThinkingStyle),
      opt: true
    }, {
      no: 47,
      name: "unified_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StreamUnifiedChatRequest_UnifiedMode),
      opt: true
    }, {
      no: 98,
      name: "agent_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.AgentMode),
      opt: true
    }, {
      no: 48,
      name: "diffs_since_last_apply",
      kind: "message",
      T: ConversationMessage_DiffSinceLastApply,
      repeated: true
    }, {
      no: 49,
      name: "deleted_files",
      kind: "message",
      T: ConversationMessage_DeletedFile,
      repeated: true
    }, {
      no: 50,
      name: "usage_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 51,
      name: "supported_tools",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ClientSideToolV2),
      repeated: true
    }, {
      no: 52,
      name: "current_file_location_data",
      kind: "message",
      T: CurrentFileLocationData,
      opt: true
    }, {
      no: 53,
      name: "edit_tool_supports_search_and_replace",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 54,
      name: "last_terminal_cwd",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 55,
      name: "user_explicitly_asked_to_generate_cursor_rules",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 56,
      name: "console_logs",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.RCPLogEntry,
      repeated: true
    }, {
      no: 57,
      name: "rich_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 58,
      name: "knowledge_items",
      kind: "message",
      T: ConversationMessage_KnowledgeItem,
      repeated: true
    }, {
      no: 59,
      name: "ui_element_picked",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.RCPUIElementPicked,
      repeated: true
    }, {
      no: 60,
      name: "user_explicitly_asked_to_add_to_knowledge_base",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 61,
      name: "documentation_selections",
      kind: "message",
      T: ConversationMessage_DocumentationSelection,
      repeated: true
    }, {
      no: 62,
      name: "external_links",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ComposerExternalLink,
      repeated: true
    }, {
      no: 63,
      name: "use_web",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 64,
      name: "project_layouts",
      kind: "message",
      T: ProjectLayout,
      repeated: true
    }, {
      no: 65,
      name: "thinking_duration_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 88,
      name: "step_duration_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 66,
      name: "subagent_return",
      kind: "message",
      T: SubagentReturnCall,
      opt: true
    }, {
      no: 67,
      name: "is_simple_looping_message",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 68,
      name: "capability_contexts",
      kind: "message",
      T: _composer_pb_js__WEBPACK_IMPORTED_MODULE_5__.ComposerCapabilityContext,
      repeated: true
    }, {
      no: 69,
      name: "checkpoint_commit_hash",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 70,
      name: "git_status_raw",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 71,
      name: "todos",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.TodoItem,
      repeated: true
    }, {
      no: 72,
      name: "is_review_edits_followup",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 74,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 73,
      name: "ide_editors_state",
      kind: "message",
      T: ConversationMessage_IdeEditorsState,
      opt: true
    }, {
      no: 76,
      name: "context_window_status",
      kind: "message",
      T: ContextWindowStatus,
      opt: true
    }, {
      no: 77,
      name: "is_plan_execution",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 78,
      name: "created_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 79,
      name: "model_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ModelInfo
    }, {
      no: 80,
      name: "is_quick_search_query",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 81,
      name: "plan_update",
      kind: "message",
      T: ConversationMessage_PlanUpdate,
      opt: true
    }, {
      no: 82,
      name: "is_simulated_msg",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 95,
      name: "simulated_msg_reason",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.SimulatedMsgReason),
      opt: true
    }, {
      no: 97,
      name: "simulated_message_metadata",
      kind: "message",
      T: ConversationMessage_SimulatedMessageMetadata,
      opt: true
    }, {
      no: 83,
      name: "mcp_descriptors",
      kind: "message",
      T: ConversationMessage_McpDescriptor,
      repeated: true
    }, {
      no: 84,
      name: "workspace_project_dir",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 87,
      name: "workspace_uris",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 86,
      name: "debug_mode_config",
      kind: "message",
      T: _agent_v1_request_context_exec_pb_js__WEBPACK_IMPORTED_MODULE_7__.DebugModeConfig,
      opt: true
    }, {
      no: 89,
      name: "text_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 90,
      name: "rich_text_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 91,
      name: "cursor_commands",
      kind: "message",
      T: _agent_v1_selected_context_pb_js__WEBPACK_IMPORTED_MODULE_8__.SelectedCursorCommand,
      repeated: true
    }, {
      no: 92,
      name: "cursor_commands_explicitly_set",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 93,
      name: "past_chats",
      kind: "message",
      T: _agent_v1_selected_context_pb_js__WEBPACK_IMPORTED_MODULE_8__.SelectedPastChat,
      repeated: true
    }, {
      no: 94,
      name: "past_chats_explicitly_set",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 96,
      name: "triggering_user_info",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.TriggeringUserInfo,
      opt: true
    }, {
      no: 99,
      name: "turn_steer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 100,
      name: "sent_by_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 101,
      name: "sent_by_voice_call",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 102,
      name: "sender",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.MessageSender,
      opt: true
    }, {
      no: 103,
      name: "reply_to",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.ConversationMessage.MessageType
     */
    const ConversationMessage_MessageType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ConversationMessage.MessageType", [{
      no: 0,
      name: "MESSAGE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MESSAGE_TYPE_HUMAN",
      localName: "HUMAN"
    }, {
      no: 2,
      name: "MESSAGE_TYPE_AI",
      localName: "AI"
    }]);

    /**
     * @generated from enum aiserver.v1.ConversationMessage.ThinkingStyle
     */
    const ConversationMessage_ThinkingStyle = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ConversationMessage.ThinkingStyle", [{
      no: 0,
      name: "THINKING_STYLE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "THINKING_STYLE_DEFAULT",
      localName: "DEFAULT"
    }, {
      no: 2,
      name: "THINKING_STYLE_CODEX",
      localName: "CODEX"
    }, {
      no: 3,
      name: "THINKING_STYLE_GPT5",
      localName: "GPT5"
    }]);

    /**
     * @generated from message aiserver.v1.ConversationMessage.CodeChunk
     */
    const ConversationMessage_CodeChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.CodeChunk", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "summarization_strategy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ConversationMessage_CodeChunk_SummarizationStrategy),
      opt: true
    }, {
      no: 5,
      name: "language_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "intent",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ConversationMessage_CodeChunk_Intent),
      opt: true
    }, {
      no: 7,
      name: "is_final_version",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "is_first_version",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "contents_are_missing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "is_only_included_from_folder",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "code_chunk_git_context",
      kind: "message",
      T: ConversationMessage_CodeChunk_CodeChunkGitContext,
      opt: true
    }], {
      localName: "ConversationMessage_CodeChunk"
    });

    /**
     * @generated from enum aiserver.v1.ConversationMessage.CodeChunk.Intent
     */
    const ConversationMessage_CodeChunk_Intent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ConversationMessage.CodeChunk.Intent", [{
      no: 0,
      name: "INTENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INTENT_COMPOSER_FILE",
      localName: "COMPOSER_FILE"
    }, {
      no: 2,
      name: "INTENT_COMPRESSED_COMPOSER_FILE",
      localName: "COMPRESSED_COMPOSER_FILE"
    }, {
      no: 3,
      name: "INTENT_RECENTLY_VIEWED_FILE",
      localName: "RECENTLY_VIEWED_FILE"
    }, {
      no: 4,
      name: "INTENT_OUTLINE",
      localName: "OUTLINE"
    }, {
      no: 5,
      name: "INTENT_MENTIONED_FILE",
      localName: "MENTIONED_FILE"
    }, {
      no: 6,
      name: "INTENT_CODE_SELECTION",
      localName: "CODE_SELECTION"
    }, {
      no: 7,
      name: "INTENT_AI_EDITED_FILE",
      localName: "AI_EDITED_FILE"
    }, {
      no: 8,
      name: "INTENT_VISIBLE_FILE",
      localName: "VISIBLE_FILE"
    }, {
      no: 9,
      name: "INTENT_TERMINAL_SELECTION",
      localName: "TERMINAL_SELECTION"
    }]);

    /**
     * @generated from enum aiserver.v1.ConversationMessage.CodeChunk.SummarizationStrategy
     */
    const ConversationMessage_CodeChunk_SummarizationStrategy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ConversationMessage.CodeChunk.SummarizationStrategy", [{
      no: 0,
      name: "SUMMARIZATION_STRATEGY_NONE_UNSPECIFIED",
      localName: "NONE_UNSPECIFIED"
    }, {
      no: 1,
      name: "SUMMARIZATION_STRATEGY_SUMMARIZED",
      localName: "SUMMARIZED"
    }, {
      no: 2,
      name: "SUMMARIZATION_STRATEGY_EMBEDDED",
      localName: "EMBEDDED"
    }]);

    /**
     * @generated from message aiserver.v1.ConversationMessage.CodeChunk.CodeChunkGitContext
     */
    const ConversationMessage_CodeChunk_CodeChunkGitContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.CodeChunk.CodeChunkGitContext", () => [{
      no: 1,
      name: "git_info",
      kind: "message",
      T: ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo,
      repeated: true
    }], {
      localName: "ConversationMessage_CodeChunk_CodeChunkGitContext"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.CodeChunk.CodeChunkGitContext.CodeChunkGitInfo
     */
    const ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.CodeChunk.CodeChunkGitContext.CodeChunkGitInfo", () => [{
      no: 1,
      name: "commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo"
    });

    /**
     * https://platform.openai.com/docs/guides/function-calling
     *
     * @generated from message aiserver.v1.ConversationMessage.ToolResult
     */
    const ConversationMessage_ToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.ToolResult", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "tool_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 12,
      name: "model_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "args",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "raw_args",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "attached_code_chunks",
      kind: "message",
      T: ConversationMessage_CodeChunk,
      repeated: true
    }, {
      no: 7,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "result",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ClientSideToolV2Result
    }, {
      no: 9,
      name: "error",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ToolResultError,
      opt: true
    }, {
      no: 10,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ImageProto,
      repeated: true
    }, {
      no: 11,
      name: "tool_call",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ClientSideToolV2Call,
      opt: true
    }, {
      no: 13,
      name: "started_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }, {
      no: 14,
      name: "completed_at_ms",
      kind: "scalar",
      T: 4 /* ScalarType.UINT64 */,
      opt: true
    }], {
      localName: "ConversationMessage_ToolResult"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.MultiRangeCodeChunk
     */
    const ConversationMessage_MultiRangeCodeChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.MultiRangeCodeChunk", () => [{
      no: 1,
      name: "ranges",
      kind: "message",
      T: ConversationMessage_MultiRangeCodeChunk_RangeWithPriority,
      repeated: true
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ConversationMessage_MultiRangeCodeChunk"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.MultiRangeCodeChunk.RangeWithPriority
     */
    const ConversationMessage_MultiRangeCodeChunk_RangeWithPriority = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.MultiRangeCodeChunk.RangeWithPriority", () => [{
      no: 1,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange
    }, {
      no: 2,
      name: "priority",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }], {
      localName: "ConversationMessage_MultiRangeCodeChunk_RangeWithPriority"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.NotepadContext
     */
    const ConversationMessage_NotepadContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.NotepadContext", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "attached_code_chunks",
      kind: "message",
      T: ConversationMessage_CodeChunk,
      repeated: true
    }, {
      no: 4,
      name: "attached_folders",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "commits",
      kind: "message",
      T: Commit,
      repeated: true
    }, {
      no: 6,
      name: "pull_requests",
      kind: "message",
      T: PullRequest,
      repeated: true
    }, {
      no: 7,
      name: "git_diffs",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.GitDiff,
      repeated: true
    }, {
      no: 8,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.ImageProto,
      repeated: true
    }], {
      localName: "ConversationMessage_NotepadContext"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.ComposerContext
     */
    const ConversationMessage_ComposerContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.ComposerContext", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "conversation_summary",
      kind: "message",
      T: ConversationSummary
    }], {
      localName: "ConversationMessage_ComposerContext"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.EditLocation
     */
    const ConversationMessage_EditLocation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.EditLocation", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange
    }, {
      no: 4,
      name: "initial_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange
    }, {
      no: 5,
      name: "context_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "text_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.SimplestRange
    }], {
      localName: "ConversationMessage_EditLocation"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.EditTrailContext
     */
    const ConversationMessage_EditTrailContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.EditTrailContext", () => [{
      no: 1,
      name: "unique_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "edit_trail_sorted",
      kind: "message",
      T: ConversationMessage_EditLocation,
      repeated: true
    }], {
      localName: "ConversationMessage_EditTrailContext"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.ApproximateLintError
     */
    const ConversationMessage_ApproximateLintError = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.ApproximateLintError", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "start_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "end_column",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ConversationMessage_ApproximateLintError"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.Lints
     */
    const ConversationMessage_Lints = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.Lints", () => [{
      no: 1,
      name: "lints",
      kind: "message",
      T: _shadow_workspace_pb_js__WEBPACK_IMPORTED_MODULE_9__.GetLintsForChangeResponse
    }, {
      no: 2,
      name: "chat_codeblock_model_value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ConversationMessage_Lints"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.RecentLocation
     */
    const ConversationMessage_RecentLocation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.RecentLocation", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ConversationMessage_RecentLocation"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.RenderedDiff
     */
    const ConversationMessage_RenderedDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.RenderedDiff", () => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "end_line_number_exclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "before_context_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "removed_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "added_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "after_context_lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "ConversationMessage_RenderedDiff"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.HumanChange
     */
    const ConversationMessage_HumanChange = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.HumanChange", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rendered_diffs",
      kind: "message",
      T: ConversationMessage_RenderedDiff,
      repeated: true
    }], {
      localName: "ConversationMessage_HumanChange"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.Thinking
     */
    const ConversationMessage_Thinking = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.Thinking", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "signature",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "redacted_thinking",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "is_last_thinking_chunk",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "ConversationMessage_Thinking"
    });

    /**
     * Represents a change since the last apply, either by the human, or by accepting or rejecting an AI generated change. If is_accepted is true, then the diff is empty since it matches the last apply. If is_rejected is true, then the diff is just the opposite of the combined applied changes in the last set of ai bubbles. If neither is set, then the change is either human only, or partially accepted/rejected plus potentially human changes.
     *
     * @generated from message aiserver.v1.ConversationMessage.DiffSinceLastApply
     */
    const ConversationMessage_DiffSinceLastApply = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.DiffSinceLastApply", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diff",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.EditFileResult_FileDiff,
      opt: true
    }, {
      no: 4,
      name: "is_accepted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "is_rejected",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "last_apply_chained_from_n_human_messages_ago",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "ConversationMessage_DiffSinceLastApply"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.DeletedFile
     */
    const ConversationMessage_DeletedFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.DeletedFile", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ConversationMessage_DeletedFile"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.KnowledgeItem
     */
    const ConversationMessage_KnowledgeItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.KnowledgeItem", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "knowledge",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "knowledge_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "is_generated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "ConversationMessage_KnowledgeItem"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.DocumentationSelection
     */
    const ConversationMessage_DocumentationSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.DocumentationSelection", () => [{
      no: 1,
      name: "doc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "ConversationMessage_DocumentationSelection"
    });