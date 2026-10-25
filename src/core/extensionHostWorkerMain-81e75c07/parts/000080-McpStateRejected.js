McpStateRejected = proto3.makeMessageType("agent.v1.McpStateRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  ListMcpResourcesExecArgs = proto3.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListMcpResourcesExecResult = proto3.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ListMcpResourcesSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ListMcpResourcesError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: ListMcpResourcesRejected,
    oneof: "result"
  }]),
  ListMcpResourcesExecResult_McpResource = proto3.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "mime_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "annotations",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }], {
    localName: "ListMcpResourcesExecResult_McpResource"
  }),
  ListMcpResourcesSuccess = proto3.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
    no: 1,
    name: "resources",
    kind: "message",
    T: ListMcpResourcesExecResult_McpResource,
    repeated: !0
  }]),
  ListMcpResourcesError = proto3.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ListMcpResourcesRejected = proto3.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  ReadMcpResourceExecArgs = proto3.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "download_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "smart_mode_approval",
    kind: "message",
    T: SmartModeApproval,
    opt: !0
  }]),
  ReadMcpResourceExecResult = proto3.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReadMcpResourceSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReadMcpResourceError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: ReadMcpResourceRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "not_found",
    kind: "message",
    T: ReadMcpResourceNotFound,
    oneof: "result"
  }]),
  ReadMcpResourceSuccess = proto3.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "mime_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "text",
    kind: "scalar",
    T: 9,
    oneof: "content"
  }, {
    no: 6,
    name: "blob",
    kind: "scalar",
    T: 12,
    oneof: "content"
  }, {
    no: 7,
    name: "annotations",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "download_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "output_location",
    kind: "message",
    T: OutputLocation,
    opt: !0
  }, {
    no: 10,
    name: "meta_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadMcpResourceError = proto3.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ReadMcpResourceRejected = proto3.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  ReadMcpResourceNotFound = proto3.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }]),
  McpToolError = proto3.makeMessageType("agent.v1.McpToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "read_tool_def_reminder",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "system_reminders",
    kind: "message",
    T: SystemReminder,
    repeated: !0
  }]),
  McpToolResult = proto3.makeMessageType("agent.v1.McpToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: McpSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: McpToolError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: McpRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "permission_denied",
    kind: "message",
    T: McpPermissionDenied,
    oneof: "result"
  }]),
  McpToolCall = proto3.makeMessageType("agent.v1.McpToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: McpArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: McpToolResult
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SemSearchToolCall = proto3.makeMessageType("agent.v1.SemSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SemSearchToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SemSearchToolResult
  }]),
  SemSearchToolArgs = proto3.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_directories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "explanation",
    kind: "scalar",
    T: 9
  }]),
  SemSearchToolResult = proto3.makeMessageType("agent.v1.SemSearchToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SemSearchToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SemSearchToolError,
    oneof: "result"
  }]),
  SemSearchToolSuccess = proto3.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
    no: 1,
    name: "results",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code_results",
    kind: "message",
    T: CodeResult,
    repeated: !0
  }]),
  SemSearchToolError = proto3.makeMessageType("agent.v1.SemSearchToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanToolCall = proto3.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CreatePlanArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: CreatePlanResult2
  }]),
  Phase = proto3.makeMessageType("agent.v1.Phase", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: TodoItem2,
    repeated: !0
  }]),
  CreatePlanArgs = proto3.makeMessageType("agent.v1.CreatePlanArgs", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: TodoItem2,
    repeated: !0
  }, {
    no: 3,
    name: "overview",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "is_project",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "phases",
    kind: "message",
    T: Phase,
    repeated: !0
  }]),
  CreatePlanResult2 = proto3.makeMessageType("agent.v1.CreatePlanResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: CreatePlanSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: CreatePlanError,
    oneof: "result"
  }, {
    no: 3,
    name: "plan_uri",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanSuccess = proto3.makeMessageType("agent.v1.CreatePlanSuccess", []),
  CreatePlanError = proto3.makeMessageType("agent.v1.CreatePlanError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanRequestQuery = proto3.makeMessageType("agent.v1.CreatePlanRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CreatePlanArgs
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanRequestResponse = proto3.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: CreatePlanResult2
  }]),
  WebSearchArgs = proto3.makeMessageType("agent.v1.WebSearchArgs", () => [{
    no: 1,
    name: "search_term",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  WebSearchResult2 = proto3.makeMessageType("agent.v1.WebSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: WebSearchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: WebSearchError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: WebSearchRejected,
    oneof: "result"
  }]),
  WebSearchSuccess = proto3.makeMessageType("agent.v1.WebSearchSuccess", () => [{
    no: 1,
    name: "references",
    kind: "message",
    T: WebSearchReference,
    repeated: !0
  }]),
  WebSearchError = proto3.makeMessageType("agent.v1.WebSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  WebSearchRejected = proto3.makeMessageType("agent.v1.WebSearchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  WebSearchReference = proto3.makeMessageType("agent.v1.WebSearchReference", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chunk",
    kind: "scalar",
    T: 9
  }]),
  WebSearchToolCall = proto3.makeMessageType("agent.v1.WebSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WebSearchArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WebSearchResult2
  }]),
  WebSearchRequestQuery = proto3.makeMessageType("agent.v1.WebSearchRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WebSearchArgs
  }]),
  WebSearchRequestResponse = proto3.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: WebSearchRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: WebSearchRequestResponse_Rejected,
    oneof: "result"
  }]),
  WebSearchRequestResponse_Approved = proto3.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
    localName: "WebSearchRequestResponse_Approved"
  }),
  WebSearchRequestResponse_Rejected = proto3.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "WebSearchRequestResponse_Rejected"
  }),
  ListMcpResourcesToolCall = proto3.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ListMcpResourcesExecArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ListMcpResourcesExecResult
  }]),
  ReadMcpResourceToolCall = proto3.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReadMcpResourceExecArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReadMcpResourceExecResult
  }]),
  AskQuestionToolCall = proto3.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: AskQuestionArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: AskQuestionResult2
  }]),
  AskQuestionArgs = proto3.makeMessageType("agent.v1.AskQuestionArgs", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "questions",
    kind: "message",
    T: AskQuestionArgs_Question,
    repeated: !0
  }, {
    no: 5,
    name: "run_async",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "async_original_tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  AskQuestionArgs_Question = proto3.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "options",
    kind: "message",
    T: AskQuestionArgs_Option,
    repeated: !0
  }, {
    no: 4,
    name: "allow_multiple",
    kind: "scalar",
    T: 8
  }], {
    localName: "AskQuestionArgs_Question"
  }),
  AskQuestionArgs_Option = proto3.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }], {
    localName: "AskQuestionArgs_Option"
  }),
  AskQuestionAsync = proto3.makeMessageType("agent.v1.AskQuestionAsync", () => [{
    no: 1,
    name: "interaction_id",
    kind: "scalar",
    T: 9
  }]),
  AskQuestionResult2 = proto3.makeMessageType("agent.v1.AskQuestionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: AskQuestionSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: AskQuestionError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: AskQuestionRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "async",
    kind: "message",
    T: AskQuestionAsync,
    oneof: "result"
  }]),
  AskQuestionSuccess = proto3.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
    no: 1,
    name: "answers",
    kind: "message",
    T: AskQuestionSuccess_Answer,
    repeated: !0
  }]),
  AskQuestionSuccess_Answer = proto3.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
    no: 1,
    name: "question_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "selected_option_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "freeform_text",
    kind: "scalar",
    T: 9
  }], {
    localName: "AskQuestionSuccess_Answer"
  }),
  AskQuestionError = proto3.makeMessageType("agent.v1.AskQuestionError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  AskQuestionRejected = proto3.makeMessageType("agent.v1.AskQuestionRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  FetchArgs = proto3.makeMessageType("agent.v1.FetchArgs", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  FetchResult = proto3.makeMessageType("agent.v1.FetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: FetchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: FetchError,
    oneof: "result"
  }]),
  FetchSuccess = proto3.makeMessageType("agent.v1.FetchSuccess", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status_code",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "content_type",
    kind: "scalar",
    T: 9
  }]),
  FetchError = proto3.makeMessageType("agent.v1.FetchError", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  FetchToolCall = proto3.makeMessageType("agent.v1.FetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: FetchArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: FetchResult
  }]),
  SwitchModeArgs = proto3.makeMessageType("agent.v1.SwitchModeArgs", () => [{
    no: 1,
    name: "target_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeResult2 = proto3.makeMessageType("agent.v1.SwitchModeResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SwitchModeSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SwitchModeError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: SwitchModeRejected,
    oneof: "result"
  }]),
  SwitchModeSuccess = proto3.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
    no: 1,
    name: "from_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to_mode_id",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeError = proto3.makeMessageType("agent.v1.SwitchModeError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeRejected = proto3.makeMessageType("agent.v1.SwitchModeRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  SwitchModeToolCall = proto3.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SwitchModeArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SwitchModeResult2
  }]),
  SwitchModeRequestQuery = proto3.makeMessageType("agent.v1.SwitchModeRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SwitchModeArgs
  }]),
  SwitchModeRequestResponse = proto3.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: SwitchModeRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: SwitchModeRequestResponse_Rejected,
    oneof: "result"
  }]),
  SwitchModeRequestResponse_Approved = proto3.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
    localName: "SwitchModeRequestResponse_Approved"
  }),
  SwitchModeRequestResponse_Rejected = proto3.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "SwitchModeRequestResponse_Rejected"
  }),
  RecordScreenToolCall = proto3.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: RecordScreenArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: RecordScreenResult
  }]),
  WriteShellStdinToolCall = proto3.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WriteShellStdinArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WriteShellStdinResult
  }]),
  ReflectArgs = proto3.makeMessageType("agent.v1.ReflectArgs", () => [{
    no: 1,
    name: "unexpected_action_outcomes",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relevant_instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scenario_analysis",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "critical_synthesis",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "next_steps",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  ReflectResult = proto3.makeMessageType("agent.v1.ReflectResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReflectSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReflectError,
    oneof: "result"
  }]),
  ReflectSuccess = proto3.makeMessageType("agent.v1.ReflectSuccess", []),
  ReflectError = proto3.makeMessageType("agent.v1.ReflectError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ReflectToolCall = proto3.makeMessageType("agent.v1.ReflectToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReflectArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReflectResult
  }]),
  SetupVmEnvironmentArgs = proto3.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
    no: 2,
    name: "install_command",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_command",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dockerfile_contents",
    kind: "scalar",
    T: 9
  }]),
  SetupVmEnvironmentResult = proto3.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SetupVmEnvironmentSuccess,
    oneof: "result"
  }]),
  SetupVmEnvironmentSuccess = proto3.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []),
  SetupVmEnvironmentToolCall = proto3.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SetupVmEnvironmentArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SetupVmEnvironmentResult
  }]),
  StartGrindExecutionArgs = proto3.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
    no: 1,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  StartGrindExecutionResult = proto3.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: StartGrindExecutionSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: StartGrindExecutionError,
    oneof: "result"
  }]),
  StartGrindExecutionSuccess = proto3.makeMessageType("agent.v1.StartGrindExecutionSuccess", []),
  StartGrindExecutionError = proto3.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  StartGrindExecutionToolCall = proto3.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: StartGrindExecutionArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: StartGrindExecutionResult
  }]),
  StartGrindPlanningArgs = proto3.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
    no: 1,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  StartGrindPlanningResult = proto3.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: StartGrindPlanningSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: StartGrindPlanningError,
    oneof: "result"
  }]),
  StartGrindPlanningSuccess = proto3.makeMessageType("agent.v1.StartGrindPlanningSuccess", []),
  StartGrindPlanningError = proto3.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  StartGrindPlanningToolCall = proto3.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: StartGrindPlanningArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: StartGrindPlanningResult
  }]),
  WebFetchArgs = proto3.makeMessageType("agent.v1.WebFetchArgs", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  WebFetchResult2 = proto3.makeMessageType("agent.v1.WebFetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: WebFetchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: WebFetchError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: WebFetchRejected,
    oneof: "result"
  }]),
  WebFetchSuccess = proto3.makeMessageType("agent.v1.WebFetchSuccess", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "markdown",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "output_location",
    kind: "message",
    T: OutputLocation,
    opt: !0
  }]),
  WebFetchError = proto3.makeMessageType("agent.v1.WebFetchError", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  WebFetchRejected = proto3.makeMessageType("agent.v1.WebFetchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  WebFetchToolCall = proto3.makeMessageType("agent.v1.WebFetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WebFetchArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WebFetchResult2
  }]),
  WebFetchRequestQuery = proto3.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WebFetchArgs
  }, {
    no: 2,
    name: "skip_approval",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "smart_mode_approval",
    kind: "message",
    T: SmartModeApproval
  }]),
  WebFetchRequestResponse = proto3.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: WebFetchRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: WebFetchRequestResponse_Rejected,
    oneof: "result"
  }]),
  WebFetchRequestResponse_Approved = proto3.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
    localName: "WebFetchRequestResponse_Approved"
  }),
  WebFetchRequestResponse_Rejected = proto3.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "WebFetchRequestResponse_Rejected"
  }),
  MergePrMode = proto3.makeEnum("agent.v1.MergePrMode", [{
    no: 0,
    name: "MERGE_PR_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_PR_MODE_MERGE",
    localName: "MERGE"
  }, {
    no: 2,
    name: "MERGE_PR_MODE_AUTO",
    localName: "AUTO"
  }, {
    no: 3,
    name: "MERGE_PR_MODE_DISABLE_AUTO",
    localName: "DISABLE_AUTO"
  }]),
  MergePrMethod = proto3.makeEnum("agent.v1.MergePrMethod", [{
    no: 0,
    name: "MERGE_PR_METHOD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_PR_METHOD_MERGE",
    localName: "MERGE"
  }, {
    no: 2,
    name: "MERGE_PR_METHOD_SQUASH",
    localName: "SQUASH"
  }]),
  PullRequestStatus = proto3.makeEnum("agent.v1.PullRequestStatus", [{
    no: 0,
    name: "PULL_REQUEST_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PULL_REQUEST_STATUS_OPEN",
    localName: "OPEN"
  }, {
    no: 2,
    name: "PULL_REQUEST_STATUS_CLOSED",
    localName: "CLOSED"
  }]),
  PrManagementArgs = proto3.makeMessageType("agent.v1.PrManagementArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "create_pr",
    kind: "message",
    T: CreatePrAction,
    oneof: "action"
  }, {
    no: 3,
    name: "update_pr",
    kind: "message",
    T: UpdatePrAction,
    oneof: "action"
  }, {
    no: 4,
    name: "post_comment",
    kind: "message",
    T: PostCommentAction,
    oneof: "action"
  }, {
    no: 5,
    name: "resolve_comment",
    kind: "message",
    T: ResolveCommentAction,
    oneof: "action"
  }, {
    no: 6,
    name: "get_ci_status",
    kind: "message",
    T: GetCiStatusAction,
    oneof: "action"
  }, {
    no: 7,
    name: "set_pr_status",
    kind: "message",
    T: SetPrStatusAction,
    oneof: "action"
  }, {
    no: 8,
    name: "merge_pr",
    kind: "message",
    T: MergePrAction,
    oneof: "action"
  }]),
  CreatePrAction = proto3.makeMessageType("agent.v1.CreatePrAction", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "add_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "skip_branch_prefix_check",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "stack_on_pr_number",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  UpdatePrAction = proto3.makeMessageType("agent.v1.UpdatePrAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "add_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "remove_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "stack_on_pr_number",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 10,
    name: "clear_stack",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  PostCommentAction = proto3.makeMessageType("agent.v1.PostCommentAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "in_reply_to",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "side",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "reply_to_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ResolveCommentAction = proto3.makeMessageType("agent.v1.ResolveCommentAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "comment_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "comment_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetCiStatusAction = proto3.makeMessageType("agent.v1.GetCiStatusAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SetPrStatusAction = proto3.makeMessageType("agent.v1.SetPrStatusAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PullRequestStatus)
  }]),
  MergePrAction = proto3.makeMessageType("agent.v1.MergePrAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(MergePrMode)
  }, {
    no: 5,
    name: "method",
    kind: "enum",
    T: proto3.getEnumType(MergePrMethod)
  }, {
    no: 6,
    name: "expected_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "expected_member_head_shas",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "downstack",
    kind: "scalar",
    T: 8
  }]),
  PrManagementResult = proto3.makeMessageType("agent.v1.PrManagementResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PrManagementSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PrManagementError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: PrManagementRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "registered",
    kind: "message",
    T: PrManagementRegistered,
    oneof: "result"
  }, {
    no: 5,
    name: "needs_confirmation",
    kind: "message",
    T: PrManagementNeedsConfirmation,
    oneof: "result"
  }]),
  PrManagementSuccess = proto3.makeMessageType("agent.v1.PrManagementSuccess", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  PrManagementError = proto3.makeMessageType("agent.v1.PrManagementError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  PrManagementRejected = proto3.makeMessageType("agent.v1.PrManagementRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  PrManagementRegistered = proto3.makeMessageType("agent.v1.PrManagementRegistered", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }]),
  PrManagementNeedsConfirmation = proto3.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "discovered_pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "discovered_pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "discovered_pr_title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }]),
  PrManagementToolCall = proto3.makeMessageType("agent.v1.PrManagementToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PrManagementArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PrManagementResult
  }]),
  PrManagementRequestQuery = proto3.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PrManagementArgs
  }]),
  McpAuthArgs = proto3.makeMessageType("agent.v1.McpAuthArgs", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  McpAuthResult2 = proto3.makeMessageType("agent.v1.McpAuthResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: McpAuthSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: McpAuthError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: McpAuthRejected,
    oneof: "result"
  }]),
  McpAuthSuccess = proto3.makeMessageType("agent.v1.McpAuthSuccess", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }]),
  McpAuthError = proto3.makeMessageType("agent.v1.McpAuthError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  McpAuthRejected = proto3.makeMessageType("agent.v1.McpAuthRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }])