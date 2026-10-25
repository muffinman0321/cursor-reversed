const StreamChatResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatResponse", () => [{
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
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.DocumentationCitation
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
      T: StreamChatResponse_ChunkIdentity,
      opt: true
    }, {
      no: 9,
      name: "docs_reference",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.DocsReference,
      opt: true
    }, {
      no: 11,
      name: "web_citation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.WebCitation,
      opt: true
    }, {
      no: 12,
      name: "status_updates",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.StatusUpdates,
      opt: true
    }, {
      no: 13,
      name: "timing_info",
      kind: "message",
      T: ServerTimingInfo,
      opt: true
    }, {
      no: 14,
      name: "symbol_link",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.SymbolLink,
      opt: true
    }, {
      no: 15,
      name: "file_link",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.FileLink,
      opt: true
    }, {
      no: 16,
      name: "conversation_summary",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationSummary,
      opt: true
    }, {
      no: 17,
      name: "service_status_update",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ServiceStatusUpdate,
      opt: true
    }, {
      no: 18,
      name: "used_code",
      kind: "message",
      T: StreamChatResponse_UsedCode,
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
    }]);

    /**
     * @generated from message aiserver.v1.StreamChatResponse.UsedCode
     */
    const StreamChatResponse_UsedCode = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatResponse.UsedCode", () => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.CodeResult,
      repeated: true
    }], {
      localName: "StreamChatResponse_UsedCode"
    });

    /**
     * @generated from message aiserver.v1.StreamChatResponse.ChunkIdentity
     */
    const StreamChatResponse_ChunkIdentity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatResponse.ChunkIdentity", () => [{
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
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ChunkType)
    }], {
      localName: "StreamChatResponse_ChunkIdentity"
    });

    /**
     * @generated from message aiserver.v1.WarmComposerCacheResponse
     */
    const WarmComposerCacheResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WarmComposerCacheResponse", () => [{
      no: 1,
      name: "did_warm_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.WarmChatCacheRequest
     */
    const WarmChatCacheRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WarmChatCacheRequest", () => [{
      no: 1,
      name: "request",
      kind: "message",
      T: GetChatRequest
    }]);

    /**
     * @generated from message aiserver.v1.WarmChatCacheResponse
     */
    const WarmChatCacheResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WarmChatCacheResponse", () => [{
      no: 1,
      name: "did_warm_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * surrounding lines contains a few lines before and a few lines after (if they
     * exist) they are used in case the file syncing server is bad
     *
     * @generated from message aiserver.v1.SurroundingLines
     */
    const SurroundingLines = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SurroundingLines", () => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "lines",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCompletionRequest
     */
    const GetCompletionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCompletionRequest", () => [{
      no: 1,
      name: "file_identifier",
      kind: "message",
      T: UniqueFileIdentifier
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CursorPosition
    }, {
      no: 3,
      name: "surrounding_lines",
      kind: "message",
      T: SurroundingLines
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 5,
      name: "suggestions_from_editor",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCompletionResponse
     */
    const GetCompletionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCompletionResponse", () => [{
      no: 1,
      name: "completion",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2 /* ScalarType.FLOAT */
    }, {
      no: 3,
      name: "debugging_only_completion_prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UniqueFileIdentifier
     */
    const UniqueFileIdentifier = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UniqueFileIdentifier", () => [{
      no: 1,
      name: "project_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "language_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * authentication happens using token auth or cookie auth, so we should already
     * know the identity when we're here
     *
     * @generated from message aiserver.v1.GetUserInfoRequest
     */
    const GetUserInfoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserInfoRequest", []);

    /**
     * @generated from message aiserver.v1.UsageData
     */
    const UsageData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UsageData", () => [{
      no: 2,
      name: "gpt4_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "gpt4_max_requests",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetUserInfoResponse
     */
    const GetUserInfoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUserInfoResponse", () => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "jupyter_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "usage",
      kind: "message",
      T: UsageData
    }]);

    /**
     * @generated from message aiserver.v1.DoThisForMeCheckRequest
     */
    const DoThisForMeCheckRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeCheckRequest", () => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "completion",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DoThisForMeCheckResponse
     */
    const DoThisForMeCheckResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse", () => [{
      no: 1,
      name: "skip_action",
      kind: "message",
      T: DoThisForMeCheckResponse_SkipAction,
      oneof: "action"
    }, {
      no: 2,
      name: "edit_action",
      kind: "message",
      T: DoThisForMeCheckResponse_EditAction,
      oneof: "action"
    }, {
      no: 3,
      name: "create_action",
      kind: "message",
      T: DoThisForMeCheckResponse_CreateAction,
      oneof: "action"
    }, {
      no: 4,
      name: "run_action",
      kind: "message",
      T: DoThisForMeCheckResponse_RunAction,
      oneof: "action"
    }, {
      no: 5,
      name: "reasoning",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DoThisForMeCheckResponse.SkipAction
     */
    const DoThisForMeCheckResponse_SkipAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.SkipAction", [], {
      localName: "DoThisForMeCheckResponse_SkipAction"
    });

    /**
     * @generated from message aiserver.v1.DoThisForMeCheckResponse.EditAction
     */
    const DoThisForMeCheckResponse_EditAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.EditAction", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "DoThisForMeCheckResponse_EditAction"
    });

    /**
     * @generated from message aiserver.v1.DoThisForMeCheckResponse.CreateAction
     */
    const DoThisForMeCheckResponse_CreateAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.CreateAction", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "DoThisForMeCheckResponse_CreateAction"
    });

    /**
     * @generated from message aiserver.v1.DoThisForMeCheckResponse.RunAction
     */
    const DoThisForMeCheckResponse_RunAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.RunAction", () => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "DoThisForMeCheckResponse_RunAction"
    });

    /**
     * @generated from message aiserver.v1.DoThisForMeRequest
     */
    const DoThisForMeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeRequest", () => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "completion",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "action",
      kind: "message",
      T: DoThisForMeCheckResponse
    }]);

    /**
     * @generated from message aiserver.v1.DoThisForMeResponse
     */
    const DoThisForMeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeResponse", () => [{
      no: 1,
      name: "update_status",
      kind: "message",
      T: DoThisForMeResponse_UpdateStatus,
      oneof: "event"
    }]);

    /**
     * @generated from message aiserver.v1.DoThisForMeResponse.UpdateStatus
     */
    const DoThisForMeResponse_UpdateStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeResponse.UpdateStatus", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "DoThisForMeResponse_UpdateStatus"
    });

    /**
     * @generated from message aiserver.v1.DoThisForMeResponseWrapped
     */
    const DoThisForMeResponseWrapped = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DoThisForMeResponseWrapped", () => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: DoThisForMeResponse,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.StreamChatToolformerContinueRequest
     */
    const StreamChatToolformerContinueRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatToolformerContinueRequest", () => [{
      no: 1,
      name: "toolformer_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_result",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_2__.ToolResult
    }]);

    /**
     * @generated from message aiserver.v1.StreamChatToolformerResponse
     */
    const StreamChatToolformerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse", () => [{
      no: 1,
      name: "toolformer_session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "output",
      kind: "message",
      T: StreamChatToolformerResponse_Output,
      oneof: "response_type"
    }, {
      no: 3,
      name: "tool_action",
      kind: "message",
      T: StreamChatToolformerResponse_ToolAction,
      oneof: "response_type"
    }, {
      no: 4,
      name: "thought",
      kind: "message",
      T: StreamChatToolformerResponse_Thought,
      oneof: "response_type"
    }]);

    /**
     * @generated from message aiserver.v1.StreamChatToolformerResponse.Output
     */
    const StreamChatToolformerResponse_Output = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Output", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StreamChatToolformerResponse_Output"
    });

    /**
     * @generated from message aiserver.v1.StreamChatToolformerResponse.Thought
     */
    const StreamChatToolformerResponse_Thought = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Thought", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StreamChatToolformerResponse_Thought"
    });

    /**
     * @generated from message aiserver.v1.StreamChatToolformerResponse.ToolAction
     */
    const StreamChatToolformerResponse_ToolAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse.ToolAction", () => [{
      no: 1,
      name: "user_facing_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "raw_model_output",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_2__.ToolCall
    }, {
      no: 4,
      name: "more_to_come",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "StreamChatToolformerResponse_ToolAction"
    });

    /**
     * @generated from message aiserver.v1.TaskInstruction
     */
    const TaskInstruction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskInstruction", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "attached_code_chunks",
      kind: "message",
      T: TaskInstruction_CodeChunk,
      repeated: true
    }, {
      no: 3,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 4,
      name: "repositories",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RepositoryInfo,
      repeated: true
    }, {
      no: 5,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }]);

    /**
     * @generated from message aiserver.v1.TaskInstruction.CodeChunk
     */
    const TaskInstruction_CodeChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskInstruction.CodeChunk", () => [{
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
    }], {
      localName: "TaskInstruction_CodeChunk"
    });

    /**
     * @generated from message aiserver.v1.TaskUserMessage
     */
    const TaskUserMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskUserMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "attached_code_chunks",
      kind: "message",
      T: TaskUserMessage_CodeChunk,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.TaskUserMessage.CodeChunk
     */
    const TaskUserMessage_CodeChunk = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskUserMessage.CodeChunk", () => [{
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
    }], {
      localName: "TaskUserMessage_CodeChunk"
    });

    /**
     * @generated from message aiserver.v1.PushAiThoughtRequest
     */
    const PushAiThoughtRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PushAiThoughtRequest", () => [{
      no: 1,
      name: "thought",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cmd_k_debug_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CmdKDebugInfo
    }, {
      no: 3,
      name: "automated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "metadata",
      kind: "message",
      T: PushAiThoughtRequest_Metadata,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.PushAiThoughtRequest.Metadata
     */
    const PushAiThoughtRequest_Metadata = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata", () => [{
      no: 1,
      name: "accepted_hallucinated_function_event",
      kind: "message",
      T: PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent,
      oneof: "event"
    }], {
      localName: "PushAiThoughtRequest_Metadata"
    });

    /**
     * the rest of the data can be derived from the telemetry data
     *
     * @generated from message aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent
     */
    const PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent", () => [{
      no: 1,
      name: "implementation_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "hallucinated_function_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "implementation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "implementation_reqid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "plan_reqid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "reflection_reqid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent"
    });

    /**
     * @generated from message aiserver.v1.PushAiThoughtResponse
     */
    const PushAiThoughtResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PushAiThoughtResponse", []);

    /**
     * @generated from message aiserver.v1.CheckDoableAsTaskRequest
     */
    const CheckDoableAsTaskRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckDoableAsTaskRequest", () => [{
      no: 1,
      name: "model_output",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }]);

    /**
     * @generated from message aiserver.v1.CheckDoableAsTaskResponse
     */
    const CheckDoableAsTaskResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CheckDoableAsTaskResponse", () => [{
      no: 1,
      name: "doable_as_task",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * TODO: figure out if we want this to just go directly into the taskInitRequest
     * or what doing that may make it easier o display the task... we'll see
     *
     * @generated from message aiserver.v1.InterfaceAgentInitRequest
     */
    const InterfaceAgentInitRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InterfaceAgentInitRequest", () => [{
      no: 1,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 2,
      name: "debugging_only_live_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "interface_agent_client_state",
      kind: "message",
      T: _interface_agent_pb_js__WEBPACK_IMPORTED_MODULE_20__.InterfaceAgentClientState
    }]);

    /**
     * @generated from message aiserver.v1.InterfaceAgentInitResponse
     */
    const InterfaceAgentInitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InterfaceAgentInitResponse", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "human_readable_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamInterfaceAgentStatusRequest
     */
    const StreamInterfaceAgentStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamInterfaceAgentStatusResponse
     */
    const StreamInterfaceAgentStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: _interface_agent_pb_js__WEBPACK_IMPORTED_MODULE_20__.InterfaceAgentStatus
    }]);

    /**
     * @generated from message aiserver.v1.TaskGetInterfaceAgentStatusRequest
     */
    const TaskGetInterfaceAgentStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusRequest", () => [{
      no: 1,
      name: "interface_agent_client_state",
      kind: "message",
      T: _interface_agent_pb_js__WEBPACK_IMPORTED_MODULE_20__.InterfaceAgentClientState
    }]);

    /**
     * @generated from message aiserver.v1.TaskGetInterfaceAgentStatusResponse
     */
    const TaskGetInterfaceAgentStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "message",
      T: _interface_agent_pb_js__WEBPACK_IMPORTED_MODULE_20__.InterfaceAgentStatus
    }]);

    /**
     * @generated from message aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped
     */
    const TaskGetInterfaceAgentStatusResponseWrapped = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped", () => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: TaskGetInterfaceAgentStatusResponse,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "response"
    }]);

    /**
     * @generated from message aiserver.v1.TaskInitRequest
     */
    const TaskInitRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskInitRequest", () => [{
      no: 1,
      name: "instruction",
      kind: "message",
      T: TaskInstruction
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 3,
      name: "debugging_only_live_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "engine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TaskInitResponse
     */
    const TaskInitResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskInitResponse", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "human_readable_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * listen to the append-only task log
     *
     * @generated from message aiserver.v1.TaskStreamLogRequest
     */
    const TaskStreamLogRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamLogRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "start_sequence_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * can be streamed. if so, just append the text together
     *
     * @generated from message aiserver.v1.TaskLogOutput
     */
    const TaskLogOutput = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskLogOutput", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * may be streamed in certain cases (eg edits)
     * this is handled within the tool call itself
     *
     * @generated from message aiserver.v1.TaskLogToolAction
     */
    const TaskLogToolAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskLogToolAction", () => [{
      no: 1,
      name: "user_facing_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "raw_model_output",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_2__.ToolCall
    }]);

    /**
     * can be streamed. if so, just append the text together
     *
     * @generated from message aiserver.v1.TaskLogThought
     */
    const TaskLogThought = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskLogThought", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TaskLogToolResult
     */
    const TaskLogToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskLogToolResult", () => [{
      no: 1,
      name: "tool_result",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_2__.ToolResult
    }, {
      no: 2,
      name: "action_sequence_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * streamable log items should have a well-defined addition operator
     *
     * @generated from message aiserver.v1.TaskLogItem
     */
    const TaskLogItem = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskLogItem", () => [{
      no: 1,
      name: "sequence_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "is_not_done",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "output",
      kind: "message",
      T: TaskLogOutput,
      oneof: "log_item"
    }, {
      no: 4,
      name: "tool_action",
      kind: "message",
      T: TaskLogToolAction,
      oneof: "log_item"
    }, {
      no: 5,
      name: "thought",
      kind: "message",
      T: TaskLogThought,
      oneof: "log_item"
    }, {
      no: 6,
      name: "user_message",
      kind: "message",
      T: TaskUserMessage,
      oneof: "log_item"
    }, {
      no: 7,
      name: "instruction",
      kind: "message",
      T: TaskInstruction,
      oneof: "log_item"
    }, {
      no: 8,
      name: "tool_result",
      kind: "message",
      T: TaskLogToolResult,
      oneof: "log_item"
    }]);

    /**
     * @generated from message aiserver.v1.TaskInfoRequest
     */
    const TaskInfoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskInfoRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TaskPauseRequest
     */
    const TaskPauseRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskPauseRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.TaskPauseResponse
     */
    const TaskPauseResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskPauseResponse", []);

    /**
     * @generated from message aiserver.v1.TaskInfoResponse
     */
    const TaskInfoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskInfoResponse", () => [{
      no: 1,
      name: "human_readable_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "task_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TaskStatus)
    }, {
      no: 3,
      name: "last_log_sequence_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.TaskStreamLogResponse
     */
    const TaskStreamLogResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamLogResponse", () => [{
      no: 1,
      name: "streamed_log_item",
      kind: "message",
      T: TaskLogItem,
      oneof: "response"
    }, {
      no: 2,
      name: "info_update",
      kind: "message",
      T: TaskStreamLogResponse_InfoUpdate,
      oneof: "response"
    }, {
      no: 3,
      name: "initial_task_info",
      kind: "message",
      T: TaskInfoResponse,
      oneof: "response"
    }]);

    /**
     * if null, then that field is not updated
     *
     * @generated from message aiserver.v1.TaskStreamLogResponse.InfoUpdate
     */
    const TaskStreamLogResponse_InfoUpdate = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskStreamLogResponse.InfoUpdate", () => [{
      no: 1,
      name: "human_readable_title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "task_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(TaskStatus),
      opt: true
    }], {
      localName: "TaskStreamLogResponse_InfoUpdate"
    });

    /**
     * @generated from message aiserver.v1.TaskProvideResultRequest
     */
    const TaskProvideResultRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TaskProvideResultRequest", () => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "action_sequence_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "tool_result",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_2__.ToolResult
    }]);