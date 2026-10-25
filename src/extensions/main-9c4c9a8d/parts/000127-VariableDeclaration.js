const ConversationMessage_IdeEditorsState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.IdeEditorsState", () => [{
      no: 1,
      name: "is_pill_displayed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "visible_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "recently_viewed_file_paths",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "visible_files",
      kind: "message",
      T: ConversationMessage_IdeEditorsState_File,
      repeated: true
    }, {
      no: 5,
      name: "recently_viewed_files",
      kind: "message",
      T: ConversationMessage_IdeEditorsState_File,
      repeated: true
    }], {
      localName: "ConversationMessage_IdeEditorsState"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.IdeEditorsState.File
     */
    const ConversationMessage_IdeEditorsState_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.IdeEditorsState.File", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_currently_focused",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 3,
      name: "current_line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "current_line_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "line_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "absolute_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ConversationMessage_IdeEditorsState_File"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.PlanUpdate
     */
    const ConversationMessage_PlanUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.PlanUpdate", () => [{
      no: 1,
      name: "current_plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "is_first_time_seen",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "ConversationMessage_PlanUpdate"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.SimulatedMessageMetadata
     */
    const ConversationMessage_SimulatedMessageMetadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.SimulatedMessageMetadata", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "task_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "fsd_finding_action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "subscription_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.SubscriptionSource),
      opt: true
    }, {
      no: 6,
      name: "subscription_event_display",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.SubscriptionEventDisplay,
      opt: true
    }, {
      no: 7,
      name: "interaction_response",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.InteractionResponseMetadata,
      opt: true
    }], {
      localName: "ConversationMessage_SimulatedMessageMetadata"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.McpDescriptor
     */
    const ConversationMessage_McpDescriptor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.McpDescriptor", () => [{
      no: 1,
      name: "folder_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "server_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "tools",
      kind: "message",
      T: ConversationMessage_McpDescriptor_Tool,
      repeated: true
    }, {
      no: 4,
      name: "server_use_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ConversationMessage_McpDescriptor"
    });

    /**
     * @generated from message aiserver.v1.ConversationMessage.McpDescriptor.Tool
     */
    const ConversationMessage_McpDescriptor_Tool = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConversationMessage.McpDescriptor.Tool", () => [{
      no: 1,
      name: "tool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "ConversationMessage_McpDescriptor_Tool"
    });

    /**
     * @generated from message aiserver.v1.CurrentFileLocationData
     */
    const CurrentFileLocationData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CurrentFileLocationData", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SearchInfo
     */
    const SearchInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchInfo", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: SearchFileInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SearchFileInfo
     */
    const SearchFileInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SearchFileInfo", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.FolderInfo
     */
    const FolderInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FolderInfo", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: FolderFileInfo,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.FolderFileInfo
     */
    const FolderFileInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FolderFileInfo", () => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "truncated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }]);

    /**
     * @generated from message aiserver.v1.InterpreterResult
     */
    const InterpreterResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InterpreterResult", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.SimpleFileDiff
     */
    const SimpleFileDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SimpleFileDiff", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "chunks",
      kind: "message",
      T: SimpleFileDiff_Chunk,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SimpleFileDiff.Chunk
     */
    const SimpleFileDiff_Chunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SimpleFileDiff.Chunk", () => [{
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
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.LineRange
    }, {
      no: 4,
      name: "new_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.LineRange
    }], {
      localName: "SimpleFileDiff_Chunk"
    });

    /**
     * @generated from message aiserver.v1.Commit
     */
    const Commit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.Commit", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "diff",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.FileDiff,
      repeated: true
    }, {
      no: 5,
      name: "author",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "date",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.PullRequest
     */
    const PullRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PullRequest", () => [{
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
      name: "diff",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.FileDiff,
      repeated: true
    }, {
      no: 4,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "number",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.SuggestedCodeBlock
     */
    const SuggestedCodeBlock = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SuggestedCodeBlock", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UserResponseToSuggestedCodeBlock
     */
    const UserResponseToSuggestedCodeBlock = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UserResponseToSuggestedCodeBlock", () => [{
      no: 1,
      name: "user_response_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UserResponseToSuggestedCodeBlock_UserResponseType)
    }, {
      no: 2,
      name: "file_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "user_modifications_to_suggested_code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.FileDiff,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.UserResponseToSuggestedCodeBlock.UserResponseType
     */
    const UserResponseToSuggestedCodeBlock_UserResponseType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UserResponseToSuggestedCodeBlock.UserResponseType", [{
      no: 0,
      name: "USER_RESPONSE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "USER_RESPONSE_TYPE_ACCEPT",
      localName: "ACCEPT"
    }, {
      no: 2,
      name: "USER_RESPONSE_TYPE_REJECT",
      localName: "REJECT"
    }, {
      no: 3,
      name: "USER_RESPONSE_TYPE_MODIFY",
      localName: "MODIFY"
    }]);

    /**
     * @generated from message aiserver.v1.ContextRerankingCandidateFile
     */
    const ContextRerankingCandidateFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ContextRerankingCandidateFile", () => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ComposerFileDiff
     */
    const ComposerFileDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerFileDiff", () => [{
      no: 1,
      name: "chunks",
      kind: "message",
      T: ComposerFileDiff_ChunkDiff,
      repeated: true
    }, {
      no: 2,
      name: "editor",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ComposerFileDiff_Editor)
    }, {
      no: 3,
      name: "hit_timeout",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from enum aiserver.v1.ComposerFileDiff.Editor
     */
    const ComposerFileDiff_Editor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ComposerFileDiff.Editor", [{
      no: 0,
      name: "EDITOR_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "EDITOR_AI",
      localName: "AI"
    }, {
      no: 2,
      name: "EDITOR_HUMAN",
      localName: "HUMAN"
    }]);

    /**
     * @generated from message aiserver.v1.ComposerFileDiff.ChunkDiff
     */
    const ComposerFileDiff_ChunkDiff = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ComposerFileDiff.ChunkDiff", () => [{
      no: 1,
      name: "diff_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "old_start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "new_start",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "old_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "new_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "lines_removed",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 7,
      name: "lines_added",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "ComposerFileDiff_ChunkDiff"
    });

    /**
     * @generated from message aiserver.v1.DiffHistoryData
     */
    const DiffHistoryData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DiffHistoryData", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "diffs",
      kind: "message",
      T: ComposerFileDiff,
      repeated: true
    }, {
      no: 3,
      name: "timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 4,
      name: "unique_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "start_to_end_diff",
      kind: "message",
      T: ComposerFileDiff
    }]);

    /**
     * @generated from message aiserver.v1.WarmStreamUnifiedChatWithToolsResponse
     */
    const WarmStreamUnifiedChatWithToolsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WarmStreamUnifiedChatWithToolsResponse", []);

    /**
     * @generated from message aiserver.v1.CodeChunkContextInclusionInfoV2
     */
    const CodeChunkContextInclusionInfoV2 = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeChunkContextInclusionInfoV2", () => [{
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
      name: "end_line_number_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "intent",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CodeChunkContextInclusionInfoV2_Intent)
    }, {
      no: 10,
      name: "inclusion_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CodeChunkContextInclusionInfoV2_InclusionType)
    }, {
      no: 6,
      name: "tooltip_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "pill_is_dashed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "pill_sub_codicon_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "detail_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "codicon_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.CodeChunkContextInclusionInfoV2.Intent
     */
    const CodeChunkContextInclusionInfoV2_Intent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CodeChunkContextInclusionInfoV2.Intent", [{
      no: 0,
      name: "INTENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INTENT_FILE",
      localName: "FILE"
    }, {
      no: 2,
      name: "INTENT_SELECTION",
      localName: "SELECTION"
    }]);

    /**
     * @generated from enum aiserver.v1.CodeChunkContextInclusionInfoV2.InclusionType
     */
    const CodeChunkContextInclusionInfoV2_InclusionType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CodeChunkContextInclusionInfoV2.InclusionType", [{
      no: 0,
      name: "INCLUSION_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INCLUSION_TYPE_FULL",
      localName: "FULL"
    }, {
      no: 2,
      name: "INCLUSION_TYPE_OUTLINE",
      localName: "OUTLINE"
    }, {
      no: 3,
      name: "INCLUSION_TYPE_FILENAME",
      localName: "FILENAME"
    }]);

    /**
     * @generated from message aiserver.v1.GetPromptDryRunResponse
     */
    const GetPromptDryRunResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPromptDryRunResponse", () => [{
      no: 1,
      name: "code_chunks",
      kind: "message",
      T: CodeChunkContextInclusionInfo,
      repeated: true
    }, {
      no: 3,
      name: "user_message_token_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "user_message_token_count",
      kind: "message",
      T: GetPromptDryRunResponse_TokenCount
    }, {
      no: 5,
      name: "full_conversation_token_count",
      kind: "message",
      T: GetPromptDryRunResponse_TokenCount
    }, {
      no: 6,
      name: "code_chunks_v2",
      kind: "message",
      T: CodeChunkContextInclusionInfoV2,
      repeated: true
    }, {
      no: 2,
      name: "folder_exclusion_tooltip",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "bar_fraction",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 8,
      name: "did_bar_overflow",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 9,
      name: "should_show_new_chat_hint",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetPromptDryRunResponse.TokenCount
     */
    const GetPromptDryRunResponse_TokenCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPromptDryRunResponse.TokenCount", () => [{
      no: 1,
      name: "is_over_token_limit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "num_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }], {
      localName: "GetPromptDryRunResponse_TokenCount"
    });

    /**
     * @generated from message aiserver.v1.CodeChunkContextInclusionInfo
     */
    const CodeChunkContextInclusionInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeChunkContextInclusionInfo", () => [{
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
      name: "end_line_number_inclusive",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 4,
      name: "inclusion_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CodeChunkContextInclusionInfo_InclusionType)
    }, {
      no: 5,
      name: "full_file_token_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 6,
      name: "prompt_token_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 11,
      name: "full_file_tokens_count",
      kind: "message",
      T: CodeChunkContextInclusionInfo_TokenCount
    }, {
      no: 7,
      name: "exclusion_tooltip",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "intent",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CodeChunkContextInclusionInfo_Intent)
    }, {
      no: 9,
      name: "chunk_is_from_last_user_message",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "is_compressed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from enum aiserver.v1.CodeChunkContextInclusionInfo.InclusionType
     */
    const CodeChunkContextInclusionInfo_InclusionType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CodeChunkContextInclusionInfo.InclusionType", [{
      no: 0,
      name: "INCLUSION_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INCLUSION_TYPE_FULL",
      localName: "FULL"
    }, {
      no: 2,
      name: "INCLUSION_TYPE_OUTLINE",
      localName: "OUTLINE"
    }, {
      no: 3,
      name: "INCLUSION_TYPE_FILENAME",
      localName: "FILENAME"
    }]);

    /**
     * @generated from enum aiserver.v1.CodeChunkContextInclusionInfo.Intent
     */
    const CodeChunkContextInclusionInfo_Intent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.CodeChunkContextInclusionInfo.Intent", [{
      no: 0,
      name: "INTENT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "INTENT_FILE",
      localName: "FILE"
    }, {
      no: 2,
      name: "INTENT_SELECTION",
      localName: "SELECTION"
    }]);

    /**
     * @generated from message aiserver.v1.CodeChunkContextInclusionInfo.TokenCount
     */
    const CodeChunkContextInclusionInfo_TokenCount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CodeChunkContextInclusionInfo.TokenCount", () => [{
      no: 1,
      name: "is_too_large_to_count",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "num_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }], {
      localName: "CodeChunkContextInclusionInfo_TokenCount"
    });

    /**
     * @generated from message aiserver.v1.SubagentReturnCall
     */
    const SubagentReturnCall = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubagentReturnCall", () => [{
      no: 1,
      name: "subagent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SubagentType)
    }, {
      no: 2,
      name: "deep_search_return_value",
      kind: "message",
      T: DeepSearchSubagentReturnValue,
      oneof: "return_value"
    }, {
      no: 3,
      name: "fix_lints_return_value",
      kind: "message",
      T: FixLintsSubagentReturnValue,
      oneof: "return_value"
    }, {
      no: 4,
      name: "task_return_value",
      kind: "message",
      T: TaskSubagentReturnValue,
      oneof: "return_value"
    }, {
      no: 5,
      name: "spec_return_value",
      kind: "message",
      T: SpecSubagentReturnValue,
      oneof: "return_value"
    }]);

    /**
     * @generated from message aiserver.v1.SubagentInfo
     */
    const SubagentInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubagentInfo", () => [{
      no: 1,
      name: "subagent_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SubagentType)
    }, {
      no: 2,
      name: "subagent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "deep_search_params",
      kind: "message",
      T: DeepSearchSubagentParams,
      oneof: "params"
    }, {
      no: 4,
      name: "fix_lints_params",
      kind: "message",
      T: FixLintsSubagentParams,
      oneof: "params"
    }, {
      no: 6,
      name: "task_params",
      kind: "message",
      T: TaskSubagentParams,
      oneof: "params"
    }, {
      no: 7,
      name: "spec_params",
      kind: "message",
      T: SpecSubagentParams,
      oneof: "params"
    }, {
      no: 5,
      name: "parent_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DeepSearchSubagentParams
     */
    const DeepSearchSubagentParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeepSearchSubagentParams", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeepSearchSubagentReturnValue
     */
    const DeepSearchSubagentReturnValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeepSearchSubagentReturnValue", () => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: DeepSearchSubagentReturnValue_ContextItem,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DeepSearchSubagentReturnValue.ContextItem
     */
    const DeepSearchSubagentReturnValue_ContextItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeepSearchSubagentReturnValue.ContextItem", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "line_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_2__.LineRange,
      opt: true
    }, {
      no: 3,
      name: "explanation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "DeepSearchSubagentReturnValue_ContextItem"
    });

    /**
     * @generated from message aiserver.v1.FixLintsSubagentParams
     */
    const FixLintsSubagentParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixLintsSubagentParams", []);

    /**
     * @generated from message aiserver.v1.FixLintsSubagentReturnValue
     */
    const FixLintsSubagentReturnValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FixLintsSubagentReturnValue", []);

    /**
     * @generated from message aiserver.v1.TaskSubagentParams
     */
    const TaskSubagentParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskSubagentParams", () => [{
      no: 1,
      name: "task_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "allowed_write_directories",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TaskSubagentReturnValue
     */
    const TaskSubagentReturnValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskSubagentReturnValue", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SpecSubagentParams
     */
    const SpecSubagentParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SpecSubagentParams", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SpecSubagentReturnValue
     */
    const SpecSubagentReturnValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SpecSubagentReturnValue", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "string_replacements",
      kind: "message",
      T: StringReplacement,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StringReplacement
     */
    const StringReplacement = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StringReplacement", () => [{
      no: 1,
      name: "old_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "new_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Project layout structure (moved from utils.proto)
     *
     * @generated from message aiserver.v1.ProjectLayout
     */
    const ProjectLayout = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectLayout", () => [{
      no: 1,
      name: "root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "message",
      T: ProjectLayoutDirectoryContent
    }, {
      no: 3,
      name: "list_dir_v2_result",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_1__.ListDirV2Result,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ProjectLayoutDirectoryContent
     */
    const ProjectLayoutDirectoryContent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectLayoutDirectoryContent", () => [{
      no: 1,
      name: "directories",
      kind: "message",
      T: ProjectLayoutDirectory,
      repeated: true
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: ProjectLayoutFile,
      repeated: true
    }, {
      no: 3,
      name: "total_files",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "total_subfolders",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "hidden_files",
      kind: "message",
      T: ProjectLayoutFile,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ProjectLayoutDirectory
     */
    const ProjectLayoutDirectory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectLayoutDirectory", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "content",
      kind: "message",
      T: ProjectLayoutDirectoryContent
    }]);

    /**
     * @generated from message aiserver.v1.ProjectLayoutFile
     */
    const ProjectLayoutFile = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProjectLayoutFile", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Request to convert an OAL conversation history to NAL ConversationStateStructure
     *
     * @generated from message aiserver.v1.ConvertOALToNALRequest
     */
    const ConvertOALToNALRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConvertOALToNALRequest", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: StreamUnifiedChatRequest
    }, {
      no: 2,
      name: "file_states",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.FileState
      }
    }]);

    /**
     * Response containing the converted NAL ConversationStateStructure
     *
     * @generated from message aiserver.v1.ConvertOALToNALResponse
     */
    const ConvertOALToNALResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ConvertOALToNALResponse", () => [{
      no: 1,
      name: "conversation_state",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.ConversationStateStructure
    }, {
      no: 2,
      name: "blobs",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 12 /* ScalarType.BYTES */
      }
    }, {
      no: 3,
      name: "bubble_checkpoints",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "message",
        T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_6__.ConversationStateStructure
      }
    }]);