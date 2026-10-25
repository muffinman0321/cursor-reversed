WSn = t.makeMessageType("aiserver.v1.GetPassthroughPromptResponse", () => [{
    no: 1,
    name: "result",
    kind: "scalar",
    T: 9
  }]),
  KSn = t.makeMessageType("aiserver.v1.CheckLongFilesFitResponse", () => [{
    no: 1,
    name: "did_fit",
    kind: "scalar",
    T: 8
  }]),
  $Sn = t.makeMessageType("aiserver.v1.GetEvaluationPromptRequest", () => [{
    no: 1,
    name: "prompt_type",
    kind: "enum",
    T: t.getEnumType(zSn)
  }, {
    no: 2,
    name: "current_file",
    kind: "message",
    T: wn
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
    T: t.getEnumType(YSn)
  }]),
  zSn = t.makeEnum("aiserver.v1.GetEvaluationPromptRequest.EvaluationPromptType", [{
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
  YSn = t.makeEnum("aiserver.v1.GetEvaluationPromptRequest.RerankingStrategy", [{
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
  jSn = t.makeMessageType("aiserver.v1.GetEvaluationPromptResponse", () => [{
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
  XSn = t.makeMessageType("aiserver.v1.GetChatTitleRequest", () => [{
    no: 2,
    name: "conversation",
    kind: "message",
    T: tn,
    repeated: !0
  }]),
  JSn = t.makeMessageType("aiserver.v1.GetChatTitleResponse", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  QSn = t.makeMessageType("aiserver.v1.ServerTimingInfo", () => [{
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
  $o = t.makeMessageType("aiserver.v1.StreamChatResponse", () => [{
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
    T: mw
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
    T: e1n,
    opt: !0
  }, {
    no: 9,
    name: "docs_reference",
    kind: "message",
    T: Ty,
    opt: !0
  }, {
    no: 11,
    name: "web_citation",
    kind: "message",
    T: ZJ,
    opt: !0
  }, {
    no: 12,
    name: "status_updates",
    kind: "message",
    T: aQ,
    opt: !0
  }, {
    no: 13,
    name: "timing_info",
    kind: "message",
    T: QSn,
    opt: !0
  }, {
    no: 14,
    name: "symbol_link",
    kind: "message",
    T: dw,
    opt: !0
  }, {
    no: 15,
    name: "file_link",
    kind: "message",
    T: uw,
    opt: !0
  }, {
    no: 16,
    name: "conversation_summary",
    kind: "message",
    T: Wo,
    opt: !0
  }, {
    no: 17,
    name: "service_status_update",
    kind: "message",
    T: iQ,
    opt: !0
  }, {
    no: 18,
    name: "used_code",
    kind: "message",
    T: ZSn,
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
  ZSn = t.makeMessageType("aiserver.v1.StreamChatResponse.UsedCode", () => [{
    no: 1,
    name: "code_results",
    kind: "message",
    T: La,
    repeated: !0
  }], {
    localName: "StreamChatResponse_UsedCode"
  }),
  e1n = t.makeMessageType("aiserver.v1.StreamChatResponse.ChunkIdentity", () => [{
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
    T: t.getEnumType(lw)
  }], {
    localName: "StreamChatResponse_ChunkIdentity"
  }),
  n1n = t.makeMessageType("aiserver.v1.WarmComposerCacheResponse", () => [{
    no: 1,
    name: "did_warm_cache",
    kind: "scalar",
    T: 8
  }]),
  a1n = t.makeMessageType("aiserver.v1.WarmChatCacheRequest", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: xm
  }]),
  t1n = t.makeMessageType("aiserver.v1.WarmChatCacheResponse", () => [{
    no: 1,
    name: "did_warm_cache",
    kind: "scalar",
    T: 8
  }]),
  r1n = t.makeMessageType("aiserver.v1.SurroundingLines", () => [{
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
  s1n = t.makeMessageType("aiserver.v1.GetCompletionRequest", () => [{
    no: 1,
    name: "file_identifier",
    kind: "message",
    T: i1n
  }, {
    no: 2,
    name: "cursor_position",
    kind: "message",
    T: Em
  }, {
    no: 3,
    name: "surrounding_lines",
    kind: "message",
    T: r1n
  }, {
    no: 4,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }, {
    no: 5,
    name: "suggestions_from_editor",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  o1n = t.makeMessageType("aiserver.v1.GetCompletionResponse", () => [{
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
  i1n = t.makeMessageType("aiserver.v1.UniqueFileIdentifier", () => [{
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
  l1n = t.makeMessageType("aiserver.v1.GetUserInfoRequest", []),
  m1n = t.makeMessageType("aiserver.v1.UsageData", () => [{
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
  c1n = t.makeMessageType("aiserver.v1.GetUserInfoResponse", () => [{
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
    T: m1n
  }]),
  d1n = t.makeMessageType("aiserver.v1.DoThisForMeCheckRequest", () => [{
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
  mZ = t.makeMessageType("aiserver.v1.DoThisForMeCheckResponse", () => [{
    no: 1,
    name: "skip_action",
    kind: "message",
    T: u1n,
    oneof: "action"
  }, {
    no: 2,
    name: "edit_action",
    kind: "message",
    T: p1n,
    oneof: "action"
  }, {
    no: 3,
    name: "create_action",
    kind: "message",
    T: _1n,
    oneof: "action"
  }, {
    no: 4,
    name: "run_action",
    kind: "message",
    T: T1n,
    oneof: "action"
  }, {
    no: 5,
    name: "reasoning",
    kind: "scalar",
    T: 9
  }]),
  u1n = t.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.SkipAction", [], {
    localName: "DoThisForMeCheckResponse_SkipAction"
  }),
  p1n = t.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.EditAction", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeCheckResponse_EditAction"
  }),
  _1n = t.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.CreateAction", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeCheckResponse_CreateAction"
  }),
  T1n = t.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.RunAction", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeCheckResponse_RunAction"
  }),
  g1n = t.makeMessageType("aiserver.v1.DoThisForMeRequest", () => [{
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
    T: mZ
  }]),
  k1n = t.makeMessageType("aiserver.v1.DoThisForMeResponse", () => [{
    no: 1,
    name: "update_status",
    kind: "message",
    T: v1n,
    oneof: "event"
  }]),
  v1n = t.makeMessageType("aiserver.v1.DoThisForMeResponse.UpdateStatus", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }], {
    localName: "DoThisForMeResponse_UpdateStatus"
  }),
  h1n = t.makeMessageType("aiserver.v1.DoThisForMeResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: k1n,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  f1n = t.makeMessageType("aiserver.v1.StreamChatToolformerContinueRequest", () => [{
    no: 1,
    name: "toolformer_session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_result",
    kind: "message",
    T: cU
  }]),
  cZ = t.makeMessageType("aiserver.v1.StreamChatToolformerResponse", () => [{
    no: 1,
    name: "toolformer_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "output",
    kind: "message",
    T: E1n,
    oneof: "response_type"
  }, {
    no: 3,
    name: "tool_action",
    kind: "message",
    T: S1n,
    oneof: "response_type"
  }, {
    no: 4,
    name: "thought",
    kind: "message",
    T: R1n,
    oneof: "response_type"
  }]),
  E1n = t.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Output", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamChatToolformerResponse_Output"
  }),
  R1n = t.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Thought", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamChatToolformerResponse_Thought"
  }),
  S1n = t.makeMessageType("aiserver.v1.StreamChatToolformerResponse.ToolAction", () => [{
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
    T: bz
  }, {
    no: 4,
    name: "more_to_come",
    kind: "scalar",
    T: 8
  }], {
    localName: "StreamChatToolformerResponse_ToolAction"
  }),
  dZ = t.makeMessageType("aiserver.v1.TaskInstruction", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "attached_code_chunks",
    kind: "message",
    T: y1n,
    repeated: !0
  }, {
    no: 3,
    name: "current_file",
    kind: "message",
    T: wn
  }, {
    no: 4,
    name: "repositories",
    kind: "message",
    T: En,
    repeated: !0
  }, {
    no: 5,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }]),
  y1n = t.makeMessageType("aiserver.v1.TaskInstruction.CodeChunk", () => [{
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
  uZ = t.makeMessageType("aiserver.v1.TaskUserMessage", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "attached_code_chunks",
    kind: "message",
    T: C1n,
    repeated: !0
  }]),
  C1n = t.makeMessageType("aiserver.v1.TaskUserMessage.CodeChunk", () => [{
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
  I1n = t.makeMessageType("aiserver.v1.PushAiThoughtRequest", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cmd_k_debug_info",
    kind: "message",
    T: is
  }, {
    no: 3,
    name: "automated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "metadata",
    kind: "message",
    T: A1n,
    opt: !0
  }]),
  A1n = t.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata", () => [{
    no: 1,
    name: "accepted_hallucinated_function_event",
    kind: "message",
    T: N1n,
    oneof: "event"
  }], {
    localName: "PushAiThoughtRequest_Metadata"
  }),
  N1n = t.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent", () => [{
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
  M1n = t.makeMessageType("aiserver.v1.PushAiThoughtResponse", []),
  O1n = t.makeMessageType("aiserver.v1.CheckDoableAsTaskRequest", () => [{
    no: 1,
    name: "model_output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: qe
  }]),
  P1n = t.makeMessageType("aiserver.v1.CheckDoableAsTaskResponse", () => [{
    no: 1,
    name: "doable_as_task",
    kind: "scalar",
    T: 8
  }]),
  b1n = t.makeMessageType("aiserver.v1.InterfaceAgentInitRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "debugging_only_live_mode",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "interface_agent_client_state",
    kind: "message",
    T: xQ
  }]),
  D1n = t.makeMessageType("aiserver.v1.InterfaceAgentInitResponse", () => [{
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
  U1n = t.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }]),
  w1n = t.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: BQ
  }]),
  L1n = t.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusRequest", () => [{
    no: 1,
    name: "interface_agent_client_state",
    kind: "message",
    T: xQ
  }]),
  G1n = t.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: BQ
  }]),
  x1n = t.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: G1n,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  B1n = t.makeMessageType("aiserver.v1.TaskInitRequest", () => [{
    no: 1,
    name: "instruction",
    kind: "message",
    T: dZ
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: qe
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
  F1n = t.makeMessageType("aiserver.v1.TaskInitResponse", () => [{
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
  q1n = t.makeMessageType("aiserver.v1.TaskStreamLogRequest", () => [{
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
  H1n = t.makeMessageType("aiserver.v1.TaskLogOutput", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  V1n = t.makeMessageType("aiserver.v1.TaskLogToolAction", () => [{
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
    T: bz
  }]),
  W1n = t.makeMessageType("aiserver.v1.TaskLogThought", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  K1n = t.makeMessageType("aiserver.v1.TaskLogToolResult", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: cU
  }, {
    no: 2,
    name: "action_sequence_number",
    kind: "scalar",
    T: 5
  }]),
  $1n = t.makeMessageType("aiserver.v1.TaskLogItem", () => [{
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
    T: H1n,
    oneof: "log_item"
  }, {
    no: 4,
    name: "tool_action",
    kind: "message",
    T: V1n,
    oneof: "log_item"
  }, {
    no: 5,
    name: "thought",
    kind: "message",
    T: W1n,
    oneof: "log_item"
  }, {
    no: 6,
    name: "user_message",
    kind: "message",
    T: uZ,
    oneof: "log_item"
  }, {
    no: 7,
    name: "instruction",
    kind: "message",
    T: dZ,
    oneof: "log_item"
  }, {
    no: 8,
    name: "tool_result",
    kind: "message",
    T: K1n,
    oneof: "log_item"
  }]),
  z1n = t.makeMessageType("aiserver.v1.TaskInfoRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }]),
  Y1n = t.makeMessageType("aiserver.v1.TaskPauseRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }]),
  j1n = t.makeMessageType("aiserver.v1.TaskPauseResponse", []),
  pZ = t.makeMessageType("aiserver.v1.TaskInfoResponse", () => [{
    no: 1,
    name: "human_readable_title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "task_status",
    kind: "enum",
    T: t.getEnumType(qQ)
  }, {
    no: 3,
    name: "last_log_sequence_number",
    kind: "scalar",
    T: 5
  }]),
  X1n = t.makeMessageType("aiserver.v1.TaskStreamLogResponse", () => [{
    no: 1,
    name: "streamed_log_item",
    kind: "message",
    T: $1n,
    oneof: "response"
  }, {
    no: 2,
    name: "info_update",
    kind: "message",
    T: J1n,
    oneof: "response"
  }, {
    no: 3,
    name: "initial_task_info",
    kind: "message",
    T: pZ,
    oneof: "response"
  }]),
  J1n = t.makeMessageType("aiserver.v1.TaskStreamLogResponse.InfoUpdate", () => [{
    no: 1,
    name: "human_readable_title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "task_status",
    kind: "enum",
    T: t.getEnumType(qQ),
    opt: !0
  }], {
    localName: "TaskStreamLogResponse_InfoUpdate"
  }),
  Q1n = t.makeMessageType("aiserver.v1.TaskProvideResultRequest", () => [{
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
    T: cU
  }]),
  Z1n = t.makeMessageType("aiserver.v1.TaskProvideResultResponse", []),
  eyn = t.makeMessageType("aiserver.v1.TaskSendMessageRequest", () => [{
    no: 1,
    name: "task_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "user_message",
    kind: "message",
    T: uZ
  }, {
    no: 3,
    name: "wants_attention_right_now",
    kind: "scalar",
    T: 8
  }]),
  nyn = t.makeMessageType("aiserver.v1.TaskSendMessageResponse", []),
  ayn = t.makeMessageType("aiserver.v1.ReportFeedbackRequest", () => [{
    no: 1,
    name: "feedback",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "feedback_type",
    kind: "enum",
    T: t.getEnumType(tyn)
  }]),
  tyn = t.makeEnum("aiserver.v1.ReportFeedbackRequest.FeedbackType", [{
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
  ryn = t.makeMessageType("aiserver.v1.ReportFeedbackResponse", []),
  syn = t.makeMessageType("aiserver.v1.LogFile", () => [{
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
  oyn = t.makeMessageType("aiserver.v1.BugReportScreenshot", () => [{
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
  iyn = t.makeMessageType("aiserver.v1.BugContext", () => [{
    no: 1,
    name: "screenshots",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "current_file",
    kind: "message",
    T: wn
  }, {
    no: 3,
    name: "conversation",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 4,
    name: "logs",
    kind: "message",
    T: syn,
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
    T: is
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
    T: t.getEnumType(hb),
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
    T: oyn,
    repeated: !0
  }, {
    no: 18,
    name: "agent_host_module",
    kind: "message",
    T: lyn
  }]),
  lyn = t.makeMessageType("aiserver.v1.BugReportAgentHostModule", () => [{
    no: 1,
    name: "current",
    kind: "message",
    T: _Z
  }, {
    no: 2,
    name: "host_lost",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "history",
    kind: "message",
    T: _Z,
    repeated: !0
  }]),
  _Z = t.makeMessageType("aiserver.v1.BugReportAgentHostModuleServe", () => [{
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
  myn = t.makeMessageType("aiserver.v1.ReportBugRequest", () => [{
    no: 1,
    name: "bug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bug_type",
    kind: "enum",
    T: t.getEnumType(cyn)
  }, {
    no: 3,
    name: "context",
    kind: "message",
    T: iyn
  }, {
    no: 4,
    name: "contact_email",
    kind: "scalar",
    T: 9
  }]),
  cyn = t.makeEnum("aiserver.v1.ReportBugRequest.BugType", [{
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
  dyn = t.makeMessageType("aiserver.v1.ReportBugResponse", []),
  uyn = t.makeMessageType("aiserver.v1.FixMarkersRequest", () => [{
    no: 1,
    name: "markers",
    kind: "message",
    T: pyn,
    repeated: !0
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: qe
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
  pyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker", () => [{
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
    T: _yn,
    repeated: !0
  }, {
    no: 7,
    name: "context_ranges",
    kind: "message",
    T: Tyn,
    repeated: !0
  }, {
    no: 8,
    name: "ancestor_type_definitions",
    kind: "message",
    T: gyn,
    repeated: !0
  }, {
    no: 9,
    name: "inserted_symbol_types",
    kind: "message",
    T: kyn,
    repeated: !0
  }, {
    no: 10,
    name: "quick_fixes",
    kind: "message",
    T: vyn,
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
    T: fyn,
    repeated: !0
  }, {
    no: 14,
    name: "function_signatures",
    kind: "message",
    T: Ryn,
    repeated: !0
  }, {
    no: 15,
    name: "snapshot",
    kind: "scalar",
    T: 5
  }], {
    localName: "FixMarkersRequest_Marker"
  }),
  _yn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.RelatedInformation", () => [{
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
  Tyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ContextRange", () => [{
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
  }),
  gyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.AncestorTypeDefinition", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "FixMarkersRequest_Marker_AncestorTypeDefinition"
  }),
  kyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.InsertedSymbolType", () => [{
    no: 1,
    name: "symbol_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "symbol_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "symbol_line",
    kind: "scalar",
    T: 5
  }], {
    localName: "FixMarkersRequest_Marker_InsertedSymbolType"
  }),
  vyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_preferred",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "edits",
    kind: "message",
    T: hyn,
    repeated: !0
  }], {
    localName: "FixMarkersRequest_Marker_QuickFix"
  }),
  hyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix.Edit", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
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
    name: "deleted_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "add_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "snapshot",
    kind: "scalar",
    T: 5
  }], {
    localName: "FixMarkersRequest_Marker_QuickFix_Edit"
  }),
  fyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation", () => [{
    no: 1,
    name: "class_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "top_level_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 4,
    name: "lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "constructors",
    kind: "message",
    T: Eyn,
    repeated: !0
  }, {
    no: 6,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "FixMarkersRequest_Marker_ClassInformation"
  }),
  Eyn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation.Constructor", () => [{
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
    localName: "FixMarkersRequest_Marker_ClassInformation_Constructor"
  }),
  Ryn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "documentation",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "parameters",
    kind: "message",
    T: Syn,
    repeated: !0
  }], {
    localName: "FixMarkersRequest_Marker_FunctionSignature"
  }),
  Syn = t.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature.FunctionParameter", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "documentation",
    kind: "scalar",
    T: 9
  }], {
    localName: "FixMarkersRequest_Marker_FunctionSignature_FunctionParameter"
  }),
  yyn = t.makeMessageType("aiserver.v1.FixMarkersResponse", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "changes",
    kind: "message",
    T: Cyn,
    repeated: !0
  }, {
    no: 3,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "iteration_number",
    kind: "scalar",
    T: 5
  }]),
  Cyn = t.makeMessageType("aiserver.v1.FixMarkersResponse.Change", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end_line_exclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "deleted_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "add_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "FixMarkersResponse_Change"
  }),
  Iyn = t.makeMessageType("aiserver.v1.StreamLintRequest", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: wn
  }, {
    no: 2,
    name: "conversation",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 3,
    name: "repositories",
    kind: "message",
    T: En,
    repeated: !0
  }, {
    no: 4,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }, {
    no: 5,
    name: "workspace_root_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "code_blocks",
    kind: "message",
    T: Sa,
    repeated: !0
  }, {
    no: 9,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 10,
    name: "documentation_identifiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 11,
    name: "bad_notifications",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 12,
    name: "lint_rules",
    kind: "scalar",
    T: 9
  }]),
  Ayn = t.makeMessageType("aiserver.v1.ReportGroundTruthCandidateRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "time_since_completed_action_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "feature_type",
    kind: "enum",
    T: t.getEnumType(cPe)
  }, {
    no: 4,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "selection_in_question",
    kind: "message",
    T: Va
  }, {
    no: 7,
    name: "lines_above_and_below",
    kind: "scalar",
    T: 5
  }]),
  Nyn = t.makeMessageType("aiserver.v1.ReportGroundTruthCandidateResponse", []),
  Myn = t.makeMessageType("aiserver.v1.ReportCmdKFateRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fate",
    kind: "enum",
    T: t.getEnumType(Oyn)
  }]),
  Oyn = t.makeEnum("aiserver.v1.ReportCmdKFateRequest.Fate", [{
    no: 0,
    name: "FATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FATE_CANCELLED",
    localName: "CANCELLED"
  }, {
    no: 2,
    name: "FATE_ACCEPTED",
    localName: "ACCEPTED"
  }, {
    no: 3,
    name: "FATE_REJECTED",
    localName: "REJECTED"
  }, {
    no: 4,
    name: "FATE_FOLLOWED_UP",
    localName: "FOLLOWED_UP"
  }, {
    no: 5,
    name: "FATE_REPROMPTED",
    localName: "REPROMPTED"
  }]),
  Pyn = t.makeMessageType("aiserver.v1.ReportCmdKFateResponse", []),
  byn = t.makeMessageType("aiserver.v1.GetFilesForComposerRequest", () => [{
    no: 1,
    name: "conversation",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: wn,
    repeated: !0
  }, {
    no: 3,
    name: "rerank_results",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "file_search_results",
    kind: "message",
    T: yw,
    oneof: "context_results"
  }, {
    no: 5,
    name: "code_search_results",
    kind: "message",
    T: yy,
    oneof: "context_results"
  }, {
    no: 6,
    name: "rerank_results_v2",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "long_context_mode",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "is_eval",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "model_details",
    kind: "message",
    T: qe
  }]),
  Dyn = t.makeMessageType("aiserver.v1.GetFilesForComposerResponse", () => [{
    no: 1,
    name: "relative_workspace_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Uyn = t.makeMessageType("aiserver.v1.ComposerEnhancerClientMessage", () => [{
    no: 1,
    name: "request",
    kind: "message",
    T: wyn,
    oneof: "message"
  }, {
    no: 2,
    name: "tool_result",
    kind: "message",
    T: xyn,
    oneof: "message"
  }])