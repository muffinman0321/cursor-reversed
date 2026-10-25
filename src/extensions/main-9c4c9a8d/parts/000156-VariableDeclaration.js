const ReviewBug = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewBug", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "severity",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 6,
      name: "tldr",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReviewResponse
     */
    const ReviewResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "tldr",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "is_bug",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "bugs",
      kind: "message",
      T: ReviewBug,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.SlashEditRequest
     */
    const SlashEditRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlashEditRequest", () => [{
      no: 2,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 3,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 8,
      name: "is_cmd_i",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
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
      name: "should_use_turbo_debug_prompt",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "edit_selection",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange,
      opt: true
    }, {
      no: 15,
      name: "files",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo,
      repeated: true
    }, {
      no: 16,
      name: "clicked_code_block_contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "is_an_optimistic_request_for_caching_and_linting",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 18,
      name: "specific_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 19,
      name: "use_fast_apply",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 20,
      name: "fast_apply_model_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SlashEditRequest_FastApplyModelType)
    }, {
      no: 25,
      name: "use_chunk_speculation_for_long_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 26,
      name: "parent_request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 27,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_fastapply_pb_js__WEBPACK_IMPORTED_MODULE_16__.FastApplySource),
      opt: true
    }, {
      no: 28,
      name: "is_reapply",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 29,
      name: "willing_to_pay_extra_for_speed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 30,
      name: "attempt_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 31,
      name: "should_throw_timeout_error",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from enum aiserver.v1.SlashEditRequest.FastApplyModelType
     */
    const SlashEditRequest_FastApplyModelType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SlashEditRequest.FastApplyModelType", [{
      no: 0,
      name: "FAST_APPLY_MODEL_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "FAST_APPLY_MODEL_TYPE_DEFAULT",
      localName: "DEFAULT"
    }, {
      no: 2,
      name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK",
      localName: "DEEPSEEK"
    }, {
      no: 3,
      name: "FAST_APPLY_MODEL_TYPE_SONNET",
      localName: "SONNET"
    }, {
      no: 4,
      name: "FAST_APPLY_MODEL_TYPE_OPUS_DIFF",
      localName: "OPUS_DIFF"
    }, {
      no: 5,
      name: "FAST_APPLY_MODEL_TYPE_SMART_REWRITE",
      localName: "SMART_REWRITE"
    }, {
      no: 6,
      name: "FAST_APPLY_MODEL_TYPE_GPT4",
      localName: "GPT4"
    }, {
      no: 7,
      name: "FAST_APPLY_MODEL_TYPE_GPT4_NOSPEC",
      localName: "GPT4_NOSPEC"
    }, {
      no: 8,
      name: "FAST_APPLY_MODEL_TYPE_SMART_REWRITE_NOSPEC",
      localName: "SMART_REWRITE_NOSPEC"
    }, {
      no: 9,
      name: "FAST_APPLY_MODEL_TYPE_OPUS",
      localName: "OPUS"
    }, {
      no: 10,
      name: "FAST_APPLY_MODEL_TYPE_HAIKU",
      localName: "HAIKU"
    }, {
      no: 11,
      name: "FAST_APPLY_MODEL_TYPE_GPT4O_NOSPEC",
      localName: "GPT4O_NOSPEC"
    }, {
      no: 12,
      name: "FAST_APPLY_MODEL_TYPE_GPT4O_DIFF",
      localName: "GPT4O_DIFF"
    }, {
      no: 13,
      name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE",
      localName: "CODESTRAL_REWRITE"
    }, {
      no: 14,
      name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK_33B",
      localName: "DEEPSEEK_33B"
    }, {
      no: 15,
      name: "FAST_APPLY_MODEL_TYPE_SONNET_35_DIFF",
      localName: "SONNET_35_DIFF"
    }, {
      no: 16,
      name: "FAST_APPLY_MODEL_TYPE_SONNET_35_REWRITE",
      localName: "SONNET_35_REWRITE"
    }, {
      no: 17,
      name: "FAST_APPLY_MODEL_TYPE_PROMPTED_DEEPSEEK_V2",
      localName: "PROMPTED_DEEPSEEK_V2"
    }, {
      no: 18,
      name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE_OLD",
      localName: "CODESTRAL_REWRITE_OLD"
    }, {
      no: 19,
      name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE_FP16",
      localName: "CODESTRAL_REWRITE_FP16"
    }, {
      no: 20,
      name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK_33B_V2",
      localName: "DEEPSEEK_33B_V2"
    }, {
      no: 21,
      name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V4",
      localName: "CODESTRAL_V4"
    }, {
      no: 22,
      name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V5",
      localName: "CODESTRAL_V5"
    }, {
      no: 23,
      name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V6",
      localName: "CODESTRAL_V6"
    }, {
      no: 24,
      name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V7",
      localName: "CODESTRAL_V7"
    }]);

    /**
     * @generated from message aiserver.v1.SlashEditResponse
     */
    const SlashEditResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlashEditResponse", () => [{
      no: 1,
      name: "cmd_k_response",
      kind: "message",
      T: _cmdk_pb_js__WEBPACK_IMPORTED_MODULE_10__.StreamCmdKResponse
    }]);

    /**
     * @generated from message aiserver.v1.SlashEditPreviousEdit
     */
    const SlashEditPreviousEdit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlashEditPreviousEdit", () => [{
      no: 1,
      name: "original_lines",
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
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange
    }]);

    /**
     * @generated from message aiserver.v1.SlashEditFollowUpWithPreviousEditsRequest
     */
    const SlashEditFollowUpWithPreviousEditsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SlashEditFollowUpWithPreviousEditsRequest", () => [{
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
    }, {
      no: 3,
      name: "previous_edits",
      kind: "message",
      T: SlashEditPreviousEdit,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse
     */
    const StreamSlashEditFollowUpWithPreviousEditsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse", () => [{
      no: 1,
      name: "chat",
      kind: "message",
      T: StreamSlashEditFollowUpWithPreviousEditsResponse_Chat,
      oneof: "response"
    }, {
      no: 2,
      name: "edits_to_update",
      kind: "message",
      T: StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.Chat
     */
    const StreamSlashEditFollowUpWithPreviousEditsResponse_Chat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.Chat", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StreamSlashEditFollowUpWithPreviousEditsResponse_Chat"
    });

    /**
     * @generated from message aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.EditsToUpdate
     */
    const StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.EditsToUpdate", () => [{
      no: 1,
      name: "previous_edits",
      kind: "message",
      T: SlashEditPreviousEdit,
      repeated: true
    }], {
      localName: "StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate"
    });

    /**
     * @generated from message aiserver.v1.StreamFastEditRequest
     */
    const StreamFastEditRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamFastEditRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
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
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }]);

    /**
     * all line numbers refer to the old model
     *
     * @generated from message aiserver.v1.StreamFastEditResponse
     */
    const StreamFastEditResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamFastEditResponse", () => [{
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "replace_num_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "edit_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "done",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "new_line",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "reset_new_lines",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StreamEditRequest
     */
    const StreamEditRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamEditRequest", () => [{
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
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }, {
      no: 12,
      name: "prompt_code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 14,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "cmd_k_debug_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CmdKDebugInfo
    }, {
      no: 15,
      name: "fast_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "original_request",
      kind: "message",
      T: StreamEditRequest
    }, {
      no: 17,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ImageProto,
      repeated: true
    }, {
      no: 18,
      name: "links",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CmdKExternalLink,
      repeated: true
    }, {
      no: 19,
      name: "rules",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CursorRule,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PreloadEditRequest
     */
    const PreloadEditRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreloadEditRequest", () => [{
      no: 1,
      name: "req",
      kind: "message",
      T: StreamEditRequest
    }]);

    /**
     * @generated from message aiserver.v1.PreloadEditResponse
     */
    const PreloadEditResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreloadEditResponse", []);

    /**
     * @generated from message aiserver.v1.StreamAiLintBugRequest
     */
    const StreamAiLintBugRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamAiLintBugRequest", () => [{
      no: 1,
      name: "chunks_to_analyze",
      kind: "message",
      T: StreamAiLintBugRequest_CodeChunk,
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
      no: 9,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 10,
      name: "dismissed_bugs",
      kind: "message",
      T: _lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.AiLintBug,
      repeated: true
    }, {
      no: 11,
      name: "active_bugs",
      kind: "message",
      T: _lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.AiLintBug,
      repeated: true
    }, {
      no: 12,
      name: "lint_rules",
      kind: "message",
      T: _lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.AiLintRule,
      repeated: true
    }, {
      no: 14,
      name: "clients",
      kind: "message",
      T: StreamAiLintBugRequest_CodeChunkList,
      repeated: true
    }, {
      no: 17,
      name: "force_enable_discriminators",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.LintDiscriminator),
      repeated: true
    }, {
      no: 18,
      name: "force_disable_discriminators",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.LintDiscriminator),
      repeated: true
    }, {
      no: 19,
      name: "force_enable_generators",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.LintGenerator),
      repeated: true
    }, {
      no: 20,
      name: "force_disable_generators",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.LintGenerator),
      repeated: true
    }, {
      no: 21,
      name: "version",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 15,
      name: "discriminator_options",
      kind: "message",
      T: StreamAiLintBugRequest_DiscriminatorOptions,
      opt: true
    }, {
      no: 16,
      name: "debug_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StreamAiLintBugRequest.CodeChunk
     */
    const StreamAiLintBugRequest_CodeChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamAiLintBugRequest.CodeChunk", () => [{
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
      name: "context_lines_before",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "context_lines_after",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "StreamAiLintBugRequest_CodeChunk"
    });

    /**
     * @generated from message aiserver.v1.StreamAiLintBugRequest.CodeChunkList
     */
    const StreamAiLintBugRequest_CodeChunkList = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamAiLintBugRequest.CodeChunkList", () => [{
      no: 13,
      name: "chunks",
      kind: "message",
      T: StreamAiLintBugRequest_CodeChunk,
      repeated: true
    }, {
      no: 14,
      name: "referred_start_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 15,
      name: "referred_end_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }], {
      localName: "StreamAiLintBugRequest_CodeChunkList"
    });

    /**
     * ----- start of deprecated ------
     *
     * @generated from message aiserver.v1.StreamAiLintBugRequest.DiscriminatorOptions
     */
    const StreamAiLintBugRequest_DiscriminatorOptions = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamAiLintBugRequest.DiscriminatorOptions", () => [{
      no: 1,
      name: "specific_rules",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "compile_errors",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "change_behavior",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "match_code",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "relevance",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "user_awareness",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "StreamAiLintBugRequest_DiscriminatorOptions"
    });

    /**
     * @generated from message aiserver.v1.StreamAiLintBugResponse
     */
    const StreamAiLintBugResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamAiLintBugResponse", () => [{
      no: 1,
      name: "bug",
      kind: "message",
      T: _lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.AiLintBug,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.LogUserLintReplyRequest
     */
    const LogUserLintReplyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogUserLintReplyRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "user_action",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "debug_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.LogUserLintReplyResponse
     */
    const LogUserLintReplyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogUserLintReplyResponse", []);

    /**
     * @generated from message aiserver.v1.LogLinterExplicitUserFeedbackRequest
     */
    const LogLinterExplicitUserFeedbackRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogLinterExplicitUserFeedbackRequest", () => [{
      no: 1,
      name: "bug",
      kind: "message",
      T: _lint_pb_js__WEBPACK_IMPORTED_MODULE_17__.AiLintBug
    }, {
      no: 3,
      name: "user_feedback",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(LogLinterExplicitUserFeedbackRequest_LinterUserFeedback)
    }, {
      no: 4,
      name: "user_feedback_details",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from enum aiserver.v1.LogLinterExplicitUserFeedbackRequest.LinterUserFeedback
     */
    const LogLinterExplicitUserFeedbackRequest_LinterUserFeedback = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.LogLinterExplicitUserFeedbackRequest.LinterUserFeedback", [{
      no: 0,
      name: "LINTER_USER_FEEDBACK_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "LINTER_USER_FEEDBACK_CORRECT",
      localName: "CORRECT"
    }, {
      no: 2,
      name: "LINTER_USER_FEEDBACK_INCORRECT",
      localName: "INCORRECT"
    }, {
      no: 3,
      name: "LINTER_USER_FEEDBACK_OTHER",
      localName: "OTHER"
    }]);

    /**
     * @generated from message aiserver.v1.LogLinterExplicitUserFeedbackResponse
     */
    const LogLinterExplicitUserFeedbackResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LogLinterExplicitUserFeedbackResponse", []);

    /**
     * @generated from message aiserver.v1.StreamNewRuleRequest
     */
    const StreamNewRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamNewRuleRequest", () => [{
      no: 1,
      name: "current_rules",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "dismissed_bug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CursorHelpConversationMessage
     */
    const CursorHelpConversationMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CursorHelpConversationMessage", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "role",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamAiCursorHelpRequest
     */
    const StreamAiCursorHelpRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamAiCursorHelpRequest", () => [{
      no: 1,
      name: "messages",
      kind: "message",
      T: CursorHelpConversationMessage,
      repeated: true
    }, {
      no: 2,
      name: "user_os",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.StreamAiCursorHelpResponse
     */
    const StreamAiCursorHelpResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamAiCursorHelpResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "actions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.StreamTerminalAutocompleteRequest
     */
    const StreamTerminalAutocompleteRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamTerminalAutocompleteRequest", () => [{
      no: 1,
      name: "current_command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "command_history",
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
      name: "file_diff_histories",
      kind: "message",
      T: _cpp_pb_js__WEBPACK_IMPORTED_MODULE_6__.CppFileDiffHistory,
      repeated: true
    }, {
      no: 5,
      name: "git_diff",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "commit_history",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "past_results",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PseudocodeTarget
     */
    const PseudocodeTarget = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PseudocodeTarget", () => [{
      no: 1,
      name: "range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.SimpleRange
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamPseudocodeGeneratorRequest
     */
    const StreamPseudocodeGeneratorRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPseudocodeGeneratorRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "target",
      kind: "message",
      T: PseudocodeTarget
    }]);

    /**
     * @generated from message aiserver.v1.StreamPseudocodeGeneratorResponse
     */
    const StreamPseudocodeGeneratorResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPseudocodeGeneratorResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamPseudocodeMapperRequest
     */
    const StreamPseudocodeMapperRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPseudocodeMapperRequest", () => [{
      no: 2,
      name: "target",
      kind: "message",
      T: PseudocodeTarget
    }, {
      no: 1,
      name: "pseudocode",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamPseudocodeMapperResponse
     */
    const StreamPseudocodeMapperResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamPseudocodeMapperResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamTerminalAutocompleteResponse
     */
    const StreamTerminalAutocompleteResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamTerminalAutocompleteResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "done_stream",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DebugInfo
     */
    const DebugInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DebugInfo", () => [{
      no: 1,
      name: "breakpoint",
      kind: "message",
      T: DebugInfo_Breakpoint
    }, {
      no: 2,
      name: "call_stack",
      kind: "message",
      T: DebugInfo_CallStackFrame,
      repeated: true
    }, {
      no: 3,
      name: "history",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DebugInfo.Variable
     */
    const DebugInfo_Variable = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DebugInfo.Variable", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "DebugInfo_Variable"
    });

    /**
     * @generated from message aiserver.v1.DebugInfo.Scope
     */
    const DebugInfo_Scope = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DebugInfo.Scope", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "variables",
      kind: "message",
      T: DebugInfo_Variable,
      repeated: true
    }], {
      localName: "DebugInfo_Scope"
    });

    /**
     * @generated from message aiserver.v1.DebugInfo.CallStackFrame
     */
    const DebugInfo_CallStackFrame = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DebugInfo.CallStackFrame", () => [{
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
      name: "function_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "scopes",
      kind: "message",
      T: DebugInfo_Scope,
      repeated: true
    }], {
      localName: "DebugInfo_CallStackFrame"
    });

    /**
     * @generated from message aiserver.v1.DebugInfo.Breakpoint
     */
    const DebugInfo_Breakpoint = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DebugInfo.Breakpoint", () => [{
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
      name: "lines_before_breakpoint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "lines_after_breakpoint",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "exception_info",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "DebugInfo_Breakpoint"
    });