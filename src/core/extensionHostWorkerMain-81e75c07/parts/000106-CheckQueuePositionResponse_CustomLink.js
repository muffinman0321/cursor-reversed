CheckQueuePositionResponse_CustomLink = proto3.makeMessageType("aiserver.v1.CheckQueuePositionResponse.CustomLink", () => [{
    no: 1,
    name: "address",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }], {
    localName: "CheckQueuePositionResponse_CustomLink"
  }),
  CheckQueuePositionResponse_ModelForSlowPoolNudgeData = proto3.makeMessageType("aiserver.v1.CheckQueuePositionResponse.ModelForSlowPoolNudgeData", () => [{
    no: 1,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }], {
    localName: "CheckQueuePositionResponse_ModelForSlowPoolNudgeData"
  }),
  IsolatedTreesitterRequest = proto3.makeMessageType("aiserver.v1.IsolatedTreesitterRequest", () => [{
    no: 1,
    name: "file_content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "language_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "command_id",
    kind: "scalar",
    T: 9
  }]),
  IsolatedTreesitterResponse = proto3.makeMessageType("aiserver.v1.IsolatedTreesitterResponse", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: IsolatedTreesitterResponse_TreesitterSymbolNameItem,
    repeated: !0
  }]),
  IsolatedTreesitterResponse_TreeSitterPosition = proto3.makeMessageType("aiserver.v1.IsolatedTreesitterResponse.TreeSitterPosition", () => [{
    no: 1,
    name: "row",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "column",
    kind: "scalar",
    T: 5
  }], {
    localName: "IsolatedTreesitterResponse_TreeSitterPosition"
  }),
  IsolatedTreesitterResponse_TreesitterSymbolNameItem = proto3.makeMessageType("aiserver.v1.IsolatedTreesitterResponse.TreesitterSymbolNameItem", () => [{
    no: 1,
    name: "symbol_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_position",
    kind: "message",
    T: IsolatedTreesitterResponse_TreeSitterPosition,
    opt: !0
  }, {
    no: 3,
    name: "end_position",
    kind: "message",
    T: IsolatedTreesitterResponse_TreeSitterPosition,
    opt: !0
  }], {
    localName: "IsolatedTreesitterResponse_TreesitterSymbolNameItem"
  }),
  GetSimplePromptRequest = proto3.makeMessageType("aiserver.v1.GetSimplePromptRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "answer_placeholder",
    kind: "scalar",
    T: 9
  }]),
  GetSimplePromptResponse = proto3.makeMessageType("aiserver.v1.GetSimplePromptResponse", () => [{
    no: 1,
    name: "result",
    kind: "scalar",
    T: 9
  }]),
  SuggestQuickActionsRequest = proto3.makeMessageType("aiserver.v1.SuggestQuickActionsRequest", () => [{
    no: 1,
    name: "candidates",
    kind: "message",
    T: QuickActionCandidate,
    repeated: !0
  }, {
    no: 2,
    name: "last_user_message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "last_assistant_message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "max_suggestions",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "recently_used_skill_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "include_skills",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "include_text",
    kind: "scalar",
    T: 8
  }]),
  QuickActionCandidate = proto3.makeMessageType("aiserver.v1.QuickActionCandidate", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  SuggestQuickActionsResponse = proto3.makeMessageType("aiserver.v1.SuggestQuickActionsResponse", () => [{
    no: 1,
    name: "suggestions",
    kind: "message",
    T: SuggestedQuickAction,
    repeated: !0
  }]),
  SuggestedQuickAction = proto3.makeMessageType("aiserver.v1.SuggestedQuickAction", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "type",
    kind: "scalar",
    T: 9
  }]),
  GetPassthroughPromptRequest = proto3.makeMessageType("aiserver.v1.GetPassthroughPromptRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model_name",
    kind: "scalar",
    T: 9
  }]),
  GetPassthroughPromptResponse = proto3.makeMessageType("aiserver.v1.GetPassthroughPromptResponse", () => [{
    no: 1,
    name: "result",
    kind: "scalar",
    T: 9
  }]),
  CheckLongFilesFitResponse = proto3.makeMessageType("aiserver.v1.CheckLongFilesFitResponse", () => [{
    no: 1,
    name: "did_fit",
    kind: "scalar",
    T: 8
  }]),
  GetEvaluationPromptRequest = proto3.makeMessageType("aiserver.v1.GetEvaluationPromptRequest", () => [{
    no: 1,
    name: "prompt_type",
    kind: "enum",
    T: proto3.getEnumType(GetEvaluationPromptRequest_EvaluationPromptType)
  }, {
    no: 2,
    name: "current_file",
    kind: "message",
    T: CurrentFileInfo
  }, {
    no: 3,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bucket_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "query_strategy",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "token_limit",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "reranking_strategy",
    kind: "enum",
    T: proto3.getEnumType(GetEvaluationPromptRequest_RerankingStrategy)
  }]),
  GetEvaluationPromptRequest_EvaluationPromptType = proto3.makeEnum("aiserver.v1.GetEvaluationPromptRequest.EvaluationPromptType", [{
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
  }]),
  GetEvaluationPromptRequest_RerankingStrategy = proto3.makeEnum("aiserver.v1.GetEvaluationPromptRequest.RerankingStrategy", [{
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
  }]),
  GetEvaluationPromptResponse = proto3.makeMessageType("aiserver.v1.GetEvaluationPromptResponse", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "token_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "estimated_token_count",
    kind: "scalar",
    T: 5
  }]),
  GetChatTitleRequest = proto3.makeMessageType("aiserver.v1.GetChatTitleRequest", () => [{
    no: 2,
    name: "conversation",
    kind: "message",
    T: ConversationMessage,
    repeated: !0
  }]),
  GetChatTitleResponse = proto3.makeMessageType("aiserver.v1.GetChatTitleResponse", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  ServerTimingInfo = proto3.makeMessageType("aiserver.v1.ServerTimingInfo", () => [{
    no: 1,
    name: "server_start_time",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "server_first_token_time",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "server_request_sent_time",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "server_end_time",
    kind: "scalar",
    T: 1
  }]),
  StreamChatResponse = proto3.makeMessageType("aiserver.v1.StreamChatResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 22,
    name: "server_bubble_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "debugging_only_chat_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "debugging_only_token_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "document_citation",
    kind: "message",
    T: DocumentationCitation
  }, {
    no: 5,
    name: "filled_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "is_big_file",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "intermediate_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "is_using_slow_request",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "chunk_identity",
    kind: "message",
    T: StreamChatResponse_ChunkIdentity,
    opt: !0
  }, {
    no: 9,
    name: "docs_reference",
    kind: "message",
    T: DocsReference,
    opt: !0
  }, {
    no: 11,
    name: "web_citation",
    kind: "message",
    T: WebCitation,
    opt: !0
  }, {
    no: 12,
    name: "status_updates",
    kind: "message",
    T: StatusUpdates,
    opt: !0
  }, {
    no: 13,
    name: "timing_info",
    kind: "message",
    T: ServerTimingInfo,
    opt: !0
  }, {
    no: 14,
    name: "symbol_link",
    kind: "message",
    T: SymbolLink,
    opt: !0
  }, {
    no: 15,
    name: "file_link",
    kind: "message",
    T: FileLink,
    opt: !0
  }, {
    no: 16,
    name: "conversation_summary",
    kind: "message",
    T: ConversationSummary,
    opt: !0
  }, {
    no: 17,
    name: "service_status_update",
    kind: "message",
    T: ServiceStatusUpdate,
    opt: !0
  }, {
    no: 18,
    name: "used_code",
    kind: "message",
    T: StreamChatResponse_UsedCode,
    opt: !0
  }, {
    no: 26,
    name: "stop_using_dsv3_agentic_model",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 27,
    name: "usage_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StreamChatResponse_UsedCode = proto3.makeMessageType("aiserver.v1.StreamChatResponse.UsedCode", () => [{
    no: 1,
    name: "code_results",
    kind: "message",
    T: CodeResult,
    repeated: !0
  }], {
    localName: "StreamChatResponse_UsedCode"
  }),
  StreamChatResponse_ChunkIdentity = proto3.makeMessageType("aiserver.v1.StreamChatResponse.ChunkIdentity", () => [{
    no: 1,
    name: "file_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "chunk_type",
    kind: "enum",
    T: proto3.getEnumType(ChunkType)
  }], {
    localName: "StreamChatResponse_ChunkIdentity"
  }),
  WarmComposerCacheResponse = proto3.makeMessageType("aiserver.v1.WarmComposerCacheResponse", () => [{
    no: 1,
    name: "did_warm_cache",
    kind: "scalar",
    T: 8
  }]),
  WarmChatCacheRequest = proto3.makeMessageType("aiserver.v1.WarmChatCacheRequest", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: GetChatRequest
  }]),
  WarmChatCacheResponse = proto3.makeMessageType("aiserver.v1.WarmChatCacheResponse", () => [{
    no: 1,
    name: "did_warm_cache",
    kind: "scalar",
    T: 8
  }]),
  SurroundingLines = proto3.makeMessageType("aiserver.v1.SurroundingLines", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetCompletionRequest = proto3.makeMessageType("aiserver.v1.GetCompletionRequest", () => [{
    no: 1,
    name: "file_identifier",
    kind: "message",
    T: UniqueFileIdentifier
  }, {
    no: 2,
    name: "cursor_position",
    kind: "message",
    T: CursorPosition
  }, {
    no: 3,
    name: "surrounding_lines",
    kind: "message",
    T: SurroundingLines
  }, {
    no: 4,
    name: "explicit_context",
    kind: "message",
    T: ExplicitContext
  }, {
    no: 5,
    name: "suggestions_from_editor",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetCompletionResponse = proto3.makeMessageType("aiserver.v1.GetCompletionResponse", () => [{
    no: 1,
    name: "completion",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "debugging_only_completion_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UniqueFileIdentifier = proto3.makeMessageType("aiserver.v1.UniqueFileIdentifier", () => [{
    no: 1,
    name: "project_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "language_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetUserInfoRequest = proto3.makeMessageType("aiserver.v1.GetUserInfoRequest", []),
  UsageData = proto3.makeMessageType("aiserver.v1.UsageData", () => [{
    no: 2,
    name: "gpt4_requests",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "gpt4_max_requests",
    kind: "scalar",
    T: 5
  }]),
  GetUserInfoResponse = proto3.makeMessageType("aiserver.v1.GetUserInfoResponse", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "jupyter_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "usage",
    kind: "message",
    T: UsageData
  }]),
  DoThisForMeCheckRequest = proto3.makeMessageType("aiserver.v1.DoThisForMeCheckRequest", () => [{
    no: 1,
    name: "generation_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "completion",
    kind: "scalar",
    T: 9
  }]),
  DoThisForMeCheckResponse = proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse", () => [{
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
    T: 9
  }]),
  DoThisForMeCheckResponse_SkipAction = proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.SkipAction", [], {
    localName: "DoThisForMeCheckResponse_SkipAction"
  }),
  DoThisForMeCheckResponse_EditAction = proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.EditAction", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeCheckResponse_EditAction"
  }),
  DoThisForMeCheckResponse_CreateAction = proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.CreateAction", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeCheckResponse_CreateAction"
  }),
  DoThisForMeCheckResponse_RunAction = proto3.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.RunAction", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeCheckResponse_RunAction"
  }),
  DoThisForMeRequest = proto3.makeMessageType("aiserver.v1.DoThisForMeRequest", () => [{
    no: 1,
    name: "generation_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "completion",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "action",
    kind: "message",
    T: DoThisForMeCheckResponse
  }]),
  DoThisForMeResponse = proto3.makeMessageType("aiserver.v1.DoThisForMeResponse", () => [{
    no: 1,
    name: "update_status",
    kind: "message",
    T: DoThisForMeResponse_UpdateStatus,
    oneof: "event"
  }]),
  DoThisForMeResponse_UpdateStatus = proto3.makeMessageType("aiserver.v1.DoThisForMeResponse.UpdateStatus", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeResponse_UpdateStatus"
  }),
  DoThisForMeResponseWrapped = proto3.makeMessageType("aiserver.v1.DoThisForMeResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: DoThisForMeResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  StreamChatToolformerContinueRequest = proto3.makeMessageType("aiserver.v1.StreamChatToolformerContinueRequest", () => [{
    no: 1,
    name: "toolformer_session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_result",
    kind: "message",
    T: ToolResult
  }]),
  StreamChatToolformerResponse = proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse", () => [{
    no: 1,
    name: "toolformer_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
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
  }]),
  StreamChatToolformerResponse_Output = proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Output", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamChatToolformerResponse_Output"
  }),
  StreamChatToolformerResponse_Thought = proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Thought", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamChatToolformerResponse_Thought"
  }),
  StreamChatToolformerResponse_ToolAction = proto3.makeMessageType("aiserver.v1.StreamChatToolformerResponse.ToolAction", () => [{
    no: 1,
    name: "user_facing_text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "raw_model_output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call",
    kind: "message",
    T: ToolCall
  }, {
    no: 4,
    name: "more_to_come",
    kind: "scalar",
    T: 8
  }], {
    localName: "StreamChatToolformerResponse_ToolAction"
  }),
  TaskInstruction = proto3.makeMessageType("aiserver.v1.TaskInstruction", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "attached_code_chunks",
    kind: "message",
    T: TaskInstruction_CodeChunk,
    repeated: !0
  }, {
    no: 3,
    name: "current_file",
    kind: "message",
    T: CurrentFileInfo
  }, {
    no: 4,
    name: "repositories",
    kind: "message",
    T: RepositoryInfo,
    repeated: !0
  }, {
    no: 5,
    name: "explicit_context",
    kind: "message",
    T: ExplicitContext
  }]),
  TaskInstruction_CodeChunk = proto3.makeMessageType("aiserver.v1.TaskInstruction.CodeChunk", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "TaskInstruction_CodeChunk"
  }),
  TaskUserMessage = proto3.makeMessageType("aiserver.v1.TaskUserMessage", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "attached_code_chunks",
    kind: "message",
    T: TaskUserMessage_CodeChunk,
    repeated: !0
  }]),
  TaskUserMessage_CodeChunk = proto3.makeMessageType("aiserver.v1.TaskUserMessage.CodeChunk", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "TaskUserMessage_CodeChunk"
  }),
  PushAiThoughtRequest = proto3.makeMessageType("aiserver.v1.PushAiThoughtRequest", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cmd_k_debug_info",
    kind: "message",
    T: CmdKDebugInfo
  }, {
    no: 3,
    name: "automated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "metadata",
    kind: "message",
    T: PushAiThoughtRequest_Metadata,
    opt: !0
  }]),
  PushAiThoughtRequest_Metadata = proto3.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata", () => [{
    no: 1,
    name: "accepted_hallucinated_function_event",
    kind: "message",
    T: PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent,
    oneof: "event"
  }], {
    localName: "PushAiThoughtRequest_Metadata"
  }),
  PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent = proto3.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent", () => [{
    no: 1,
    name: "implementation_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hallucinated_function_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "implementation",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "implementation_reqid",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "plan_reqid",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "reflection_reqid",
    kind: "scalar",
    T: 9
  }], {
    localName: "PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent"
  }),
  PushAiThoughtResponse = proto3.makeMessageType("aiserver.v1.PushAiThoughtResponse", []),
  CheckDoableAsTaskRequest = proto3.makeMessageType("aiserver.v1.CheckDoableAsTaskRequest", () => [{
    no: 1,
    name: "model_output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }]),
  CheckDoableAsTaskResponse = proto3.makeMessageType("aiserver.v1.CheckDoableAsTaskResponse", () => [{
    no: 1,
    name: "doable_as_task",
    kind: "scalar",
    T: 8
  }]),
  InterfaceAgentInitRequest = proto3.makeMessageType("aiserver.v1.InterfaceAgentInitRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "debugging_only_live_mode",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "interface_agent_client_state",
    kind: "message",
    T: InterfaceAgentClientState
  }]),
  InterfaceAgentInitResponse = proto3.makeMessageType("aiserver.v1.InterfaceAgentInitResponse", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "human_readable_title",
    kind: "scalar",
    T: 9
  }]),
  StreamInterfaceAgentStatusRequest = proto3.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }]),
  StreamInterfaceAgentStatusResponse = proto3.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: InterfaceAgentStatus
  }]),
  TaskGetInterfaceAgentStatusRequest = proto3.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusRequest", () => [{
    no: 1,
    name: "interface_agent_client_state",
    kind: "message",
    T: InterfaceAgentClientState
  }]),
  TaskGetInterfaceAgentStatusResponse = proto3.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: InterfaceAgentStatus
  }]),
  TaskGetInterfaceAgentStatusResponseWrapped = proto3.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: TaskGetInterfaceAgentStatusResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  TaskInitRequest = proto3.makeMessageType("aiserver.v1.TaskInitRequest", () => [{
    no: 1,
    name: "instruction",
    kind: "message",
    T: TaskInstruction
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 3,
    name: "debugging_only_live_mode",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "engine_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TaskInitResponse = proto3.makeMessageType("aiserver.v1.TaskInitResponse", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "human_readable_title",
    kind: "scalar",
    T: 9
  }]),
  TaskStreamLogRequest = proto3.makeMessageType("aiserver.v1.TaskStreamLogRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_sequence_number",
    kind: "scalar",
    T: 5
  }]),
  TaskLogOutput = proto3.makeMessageType("aiserver.v1.TaskLogOutput", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  TaskLogToolAction = proto3.makeMessageType("aiserver.v1.TaskLogToolAction", () => [{
    no: 1,
    name: "user_facing_text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "raw_model_output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call",
    kind: "message",
    T: ToolCall
  }]),
  TaskLogThought = proto3.makeMessageType("aiserver.v1.TaskLogThought", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  TaskLogToolResult = proto3.makeMessageType("aiserver.v1.TaskLogToolResult", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: ToolResult
  }, {
    no: 2,
    name: "action_sequence_number",
    kind: "scalar",
    T: 5
  }]),
  TaskLogItem = proto3.makeMessageType("aiserver.v1.TaskLogItem", () => [{
    no: 1,
    name: "sequence_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "is_not_done",
    kind: "scalar",
    T: 8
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
  }]),
  TaskInfoRequest = proto3.makeMessageType("aiserver.v1.TaskInfoRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }]),
  TaskPauseRequest = proto3.makeMessageType("aiserver.v1.TaskPauseRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }]),
  TaskPauseResponse = proto3.makeMessageType("aiserver.v1.TaskPauseResponse", []),
  TaskInfoResponse = proto3.makeMessageType("aiserver.v1.TaskInfoResponse", () => [{
    no: 1,
    name: "human_readable_title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_status",
    kind: "enum",
    T: proto3.getEnumType(TaskStatus)
  }, {
    no: 3,
    name: "last_log_sequence_number",
    kind: "scalar",
    T: 5
  }]),
  TaskStreamLogResponse = proto3.makeMessageType("aiserver.v1.TaskStreamLogResponse", () => [{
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
  }]),
  TaskStreamLogResponse_InfoUpdate = proto3.makeMessageType("aiserver.v1.TaskStreamLogResponse.InfoUpdate", () => [{
    no: 1,
    name: "human_readable_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "task_status",
    kind: "enum",
    T: proto3.getEnumType(TaskStatus),
    opt: !0
  }], {
    localName: "TaskStreamLogResponse_InfoUpdate"
  }),
  TaskProvideResultRequest = proto3.makeMessageType("aiserver.v1.TaskProvideResultRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action_sequence_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "tool_result",
    kind: "message",
    T: ToolResult
  }]),
  TaskProvideResultResponse = proto3.makeMessageType("aiserver.v1.TaskProvideResultResponse", []),
  TaskSendMessageRequest = proto3.makeMessageType("aiserver.v1.TaskSendMessageRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_message",
    kind: "message",
    T: TaskUserMessage
  }, {
    no: 3,
    name: "wants_attention_right_now",
    kind: "scalar",
    T: 8
  }]),
  TaskSendMessageResponse = proto3.makeMessageType("aiserver.v1.TaskSendMessageResponse", []),
  ReportFeedbackRequest = proto3.makeMessageType("aiserver.v1.ReportFeedbackRequest", () => [{
    no: 1,
    name: "feedback",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "feedback_type",
    kind: "enum",
    T: proto3.getEnumType(ReportFeedbackRequest_FeedbackType)
  }]),
  ReportFeedbackRequest_FeedbackType = proto3.makeEnum("aiserver.v1.ReportFeedbackRequest.FeedbackType", [{
    no: 0,
    name: "FEEDBACK_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FEEDBACK_TYPE_LOW_PRIORITY",
    localName: "LOW_PRIORITY"
  }, {
    no: 2,
    name: "FEEDBACK_TYPE_HIGH_PRIORITY",
    localName: "HIGH_PRIORITY"
  }]),
  ReportFeedbackResponse = proto3.makeMessageType("aiserver.v1.ReportFeedbackResponse", []),
  LogFile = proto3.makeMessageType("aiserver.v1.LogFile", () => [{
    no: 1,
    name: "relative_path_to_cursor_folder",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }]),
  BugReportScreenshot = proto3.makeMessageType("aiserver.v1.BugReportScreenshot", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }]),
  BugContext = proto3.makeMessageType("aiserver.v1.BugContext", () => [{
    no: 1,
    name: "screenshots",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "current_file",
    kind: "message",
    T: CurrentFileInfo
  }, {
    no: 3,
    name: "conversation",
    kind: "message",
    T: ConversationMessage,
    repeated: !0
  }, {
    no: 4,
    name: "logs",
    kind: "message",
    T: LogFile,
    repeated: !0
  }, {
    no: 5,
    name: "console_logs",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "cursor_version",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "os",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "proto_url",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "failing_requst_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "connection_error_raw",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "debug_info",
    kind: "message",
    T: CmdKDebugInfo
  }, {
    no: 13,
    name: "connect_error_code",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "error_detail_code",
    kind: "enum",
    T: proto3.getEnumType(ErrorDetails_Error),
    opt: !0
  }, {
    no: 15,
    name: "error_detail_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "error_detail_detail",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "binary_screenshots",
    kind: "message",
    T: BugReportScreenshot,
    repeated: !0
  }, {
    no: 18,
    name: "agent_host_module",
    kind: "message",
    T: BugReportAgentHostModule
  }]),
  BugReportAgentHostModule = proto3.makeMessageType("aiserver.v1.BugReportAgentHostModule", () => [{
    no: 1,
    name: "current",
    kind: "message",
    T: BugReportAgentHostModuleServe
  }, {
    no: 2,
    name: "host_lost",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "history",
    kind: "message",
    T: BugReportAgentHostModuleServe,
    repeated: !0
  }]),
  BugReportAgentHostModuleServe = proto3.makeMessageType("aiserver.v1.BugReportAgentHostModuleServe", () => [{
    no: 1,
    name: "generation",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "channel",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "built",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "cause",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "since_unix_ms",
    kind: "scalar",
    T: 1
  }]),
  ReportBugRequest = proto3.makeMessageType("aiserver.v1.ReportBugRequest", () => [{
    no: 1,
    name: "bug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bug_type",
    kind: "enum",
    T: proto3.getEnumType(ReportBugRequest_BugType)
  }, {
    no: 3,
    name: "context",
    kind: "message",
    T: BugContext
  }, {
    no: 4,
    name: "contact_email",
    kind: "scalar",
    T: 9
  }]),
  ReportBugRequest_BugType = proto3.makeEnum("aiserver.v1.ReportBugRequest.BugType", [{
    no: 0,
    name: "BUG_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BUG_TYPE_LOW",
    localName: "LOW"
  }, {
    no: 2,
    name: "BUG_TYPE_MEDIUM",
    localName: "MEDIUM"
  }, {
    no: 3,
    name: "BUG_TYPE_URGENT",
    localName: "URGENT"
  }, {
    no: 4,
    name: "BUG_TYPE_CRASH",
    localName: "CRASH"
  }, {
    no: 5,
    name: "BUG_TYPE_CONNECTION_ERROR",
    localName: "CONNECTION_ERROR"
  }, {
    no: 6,
    name: "BUG_TYPE_IDEA",
    localName: "IDEA"
  }, {
    no: 7,
    name: "BUG_TYPE_MISC_AUTOMATIC_ERROR",
    localName: "MISC_AUTOMATIC_ERROR"
  }]),
  ReportBugResponse = proto3.makeMessageType("aiserver.v1.ReportBugResponse", []),
  FixMarkersRequest = proto3.makeMessageType("aiserver.v1.FixMarkersRequest", () => [{
    no: 1,
    name: "markers",
    kind: "message",
    T: FixMarkersRequest_Marker,
    repeated: !0
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 3,
    name: "iteration_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "sequence_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "user_instruction",
    kind: "scalar",
    T: 9
  }]),
  FixMarkersRequest_Marker = proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker", () => [{
    no: 1,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "related_information",
    kind: "message",
    T: FixMarkersRequest_Marker_RelatedInformation,
    repeated: !0
  }, {
    no: 7,
    name: "context_ranges",
    kind: "message",
    T: FixMarkersRequest_Marker_ContextRange,
    repeated: !0
  }, {
    no: 8,
    name: "ancestor_type_definitions",
    kind: "message",
    T: FixMarkersRequest_Marker_AncestorTypeDefinition,
    repeated: !0
  }, {
    no: 9,
    name: "inserted_symbol_types",
    kind: "message",
    T: FixMarkersRequest_Marker_InsertedSymbolType,
    repeated: !0
  }, {
    no: 10,
    name: "quick_fixes",
    kind: "message",
    T: FixMarkersRequest_Marker_QuickFix,
    repeated: !0
  }, {
    no: 11,
    name: "start_column",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "end_column_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 13,
    name: "class_information",
    kind: "message",
    T: FixMarkersRequest_Marker_ClassInformation,
    repeated: !0
  }, {
    no: 14,
    name: "function_signatures",
    kind: "message",
    T: FixMarkersRequest_Marker_FunctionSignature,
    repeated: !0
  }, {
    no: 15,
    name: "snapshot",
    kind: "scalar",
    T: 5
  }], {
    localName: "FixMarkersRequest_Marker"
  }),
  FixMarkersRequest_Marker_RelatedInformation = proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.RelatedInformation", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relevant_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "start_line",
    kind: "scalar",
    T: 5
  }], {
    localName: "FixMarkersRequest_Marker_RelatedInformation"
  }),
  FixMarkersRequest_Marker_ContextRange = proto3.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ContextRange", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end_line_inclusive",
    kind: "scalar",
    T: 5
  }], {
    localName: "FixMarkersRequest_Marker_ContextRange"
  })