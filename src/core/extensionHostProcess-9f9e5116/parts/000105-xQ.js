xQ = t.makeMessageType("aiserver.v1.InterfaceAgentClientState", () => [{
    no: 3,
    name: "interface_relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "interface_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "test_relative_workspace_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "test_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "implementation_relative_workspace_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "implementation_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "language",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "testing_framework",
    kind: "scalar",
    T: 9
  }]),
  BQ = t.makeMessageType("aiserver.v1.InterfaceAgentStatus", () => [{
    no: 1,
    name: "validate_configuration",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 2,
    name: "stub_new_function",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 3,
    name: "verify_spec",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 15,
    name: "write_test_plan",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 4,
    name: "write_tests",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 5,
    name: "write_implementation",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 6,
    name: "implement_new_function",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 7,
    name: "run_tests",
    kind: "enum",
    T: t.getEnumType(nl)
  }, {
    no: 8,
    name: "validate_configuration_message",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "stub_new_function_message",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "verify_spec_message",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "write_test_plan_message",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "write_tests_message",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "write_implementation_message",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "implement_new_function_message",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "run_tests_message",
    kind: "scalar",
    T: 9
  }]),
  nl = t.makeEnum("aiserver.v1.InterfaceAgentStatus.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_WAITING",
    localName: "WAITING"
  }, {
    no: 2,
    name: "STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 3,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 4,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }]),
  FQ = t.makeEnum("aiserver.v1.TaskListItemState", [{
    no: 0,
    name: "TASK_LIST_ITEM_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TASK_LIST_ITEM_STATE_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "TASK_LIST_ITEM_STATE_PAUSED",
    localName: "PAUSED"
  }, {
    no: 3,
    name: "TASK_LIST_ITEM_STATE_NEEDS_INPUT",
    localName: "NEEDS_INPUT"
  }, {
    no: 4,
    name: "TASK_LIST_ITEM_STATE_DONE",
    localName: "DONE"
  }]),
  Ykn = t.makeEnum("aiserver.v1.InferenceHookTestOutcome", [{
    no: 0,
    name: "INFERENCE_HOOK_TEST_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INFERENCE_HOOK_TEST_OUTCOME_ALLOW",
    localName: "ALLOW"
  }, {
    no: 2,
    name: "INFERENCE_HOOK_TEST_OUTCOME_DENY",
    localName: "DENY"
  }, {
    no: 3,
    name: "INFERENCE_HOOK_TEST_OUTCOME_URL_REJECTED",
    localName: "URL_REJECTED"
  }, {
    no: 4,
    name: "INFERENCE_HOOK_TEST_OUTCOME_PRIVATE_OR_INTERNAL_IP",
    localName: "PRIVATE_OR_INTERNAL_IP"
  }, {
    no: 5,
    name: "INFERENCE_HOOK_TEST_OUTCOME_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 6,
    name: "INFERENCE_HOOK_TEST_OUTCOME_TRANSPORT_ERROR",
    localName: "TRANSPORT_ERROR"
  }, {
    no: 7,
    name: "INFERENCE_HOOK_TEST_OUTCOME_NON_200_STATUS",
    localName: "NON_200_STATUS"
  }, {
    no: 8,
    name: "INFERENCE_HOOK_TEST_OUTCOME_UNPARSEABLE_RESPONSE",
    localName: "UNPARSEABLE_RESPONSE"
  }, {
    no: 9,
    name: "INFERENCE_HOOK_TEST_OUTCOME_SIGNING_SECRET_REQUIRED",
    localName: "SIGNING_SECRET_REQUIRED"
  }]),
  jkn = t.makeEnum("aiserver.v1.AvailableModelsScope", [{
    no: 0,
    name: "AVAILABLE_MODELS_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AVAILABLE_MODELS_SCOPE_USER_AVAILABLE",
    localName: "USER_AVAILABLE"
  }, {
    no: 2,
    name: "AVAILABLE_MODELS_SCOPE_AUTOMATIONS",
    localName: "AUTOMATIONS"
  }, {
    no: 3,
    name: "AVAILABLE_MODELS_SCOPE_ADMIN_SETTINGS_ALL_APPLICATION_MODELS",
    localName: "ADMIN_SETTINGS_ALL_APPLICATION_MODELS"
  }]),
  Rw = t.makeEnum("aiserver.v1.CloudAgentEffortMode", [{
    no: 0,
    name: "CLOUD_AGENT_EFFORT_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLOUD_AGENT_EFFORT_MODE_STANDARD",
    localName: "STANDARD"
  }, {
    no: 2,
    name: "CLOUD_AGENT_EFFORT_MODE_GRIND",
    localName: "GRIND"
  }]),
  qQ = t.makeEnum("aiserver.v1.TaskStatus", [{
    no: 0,
    name: "TASK_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TASK_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "TASK_STATUS_PAUSED",
    localName: "PAUSED"
  }, {
    no: 3,
    name: "TASK_STATUS_DONE",
    localName: "DONE"
  }, {
    no: 4,
    name: "TASK_STATUS_NOT_STARTED",
    localName: "NOT_STARTED"
  }]),
  Xkn = t.makeMessageType("aiserver.v1.GetComposerAutocompleteRequest", () => [{
    no: 1,
    name: "input_text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "composer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "context",
    kind: "message",
    T: Qkn,
    opt: !0
  }]),
  Jkn = t.makeMessageType("aiserver.v1.GetComposerAutocompleteResponse", () => [{
    no: 1,
    name: "suggestion",
    kind: "scalar",
    T: 9
  }]),
  Qkn = t.makeMessageType("aiserver.v1.ComposerAutocompleteContext", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: Zkn,
    opt: !0
  }, {
    no: 2,
    name: "cached_files",
    kind: "message",
    T: evn,
    repeated: !0
  }, {
    no: 3,
    name: "conversation_messages",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 4,
    name: "visible_viewport_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "first_user_messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Zkn = t.makeMessageType("aiserver.v1.CurrentFileContext", () => [{
    no: 1,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "language",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "cursor_line",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "full_content",
    kind: "scalar",
    T: 9
  }]),
  evn = t.makeMessageType("aiserver.v1.CachedFileContext", () => [{
    no: 1,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "language",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "full_content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "last_viewed_timestamp",
    kind: "scalar",
    T: 3
  }]),
  nvn = t.makeMessageType("aiserver.v1.ChatSuggestionItem", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "category",
    kind: "scalar",
    T: 9
  }]),
  avn = t.makeMessageType("aiserver.v1.RecentChat", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "timestamp",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "messages",
    kind: "message",
    T: HQ,
    repeated: !0
  }, {
    no: 5,
    name: "todos",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  HQ = t.makeMessageType("aiserver.v1.RecentChatMessage", () => [{
    no: 1,
    name: "role",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "context",
    kind: "scalar",
    T: 9
  }]),
  tvn = t.makeMessageType("aiserver.v1.GetChatSuggestionsRequest", () => [{
    no: 1,
    name: "recent_chats",
    kind: "message",
    T: avn,
    repeated: !0
  }]),
  rvn = t.makeMessageType("aiserver.v1.GetChatSuggestionsResponse", () => [{
    no: 1,
    name: "suggestions",
    kind: "message",
    T: nvn,
    repeated: !0
  }]),
  svn = t.makeMessageType("aiserver.v1.GetUserInstructionsRequest", () => [{
    no: 1,
    name: "chats",
    kind: "message",
    T: HQ,
    repeated: !0
  }, {
    no: 2,
    name: "existing_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ovn = t.makeMessageType("aiserver.v1.GetUserInstructionsResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  ivn = t.makeMessageType("aiserver.v1.IsTerminalFinishedRequest", () => [{
    no: 1,
    name: "terminal_content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "check_for_hangs",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "chat_request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "command",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  lvn = t.makeMessageType("aiserver.v1.IsTerminalFinishedResponseV2", () => [{
    no: 1,
    name: "is_finished",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "ended_reason",
    kind: "enum",
    T: t.getEnumType(uz),
    opt: !0
  }, {
    no: 3,
    name: "exit_code",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "is_hanging",
    kind: "scalar",
    T: 8
  }]),
  mvn = t.makeMessageType("aiserver.v1.TestBidiRequest", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  cvn = t.makeMessageType("aiserver.v1.TestBidiResponse", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  dvn = t.makeMessageType("aiserver.v1.AutoContextFile", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_content",
    kind: "scalar",
    T: 9
  }]),
  uvn = t.makeMessageType("aiserver.v1.AutoContextRequest", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "candidate_files",
    kind: "message",
    T: dvn,
    repeated: !0
  }, {
    no: 3,
    name: "model_details",
    kind: "message",
    T: qe
  }]),
  pvn = t.makeMessageType("aiserver.v1.AutoContextRankedFile", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reranking_score",
    kind: "scalar",
    T: 2
  }]),
  _vn = t.makeMessageType("aiserver.v1.AutoContextResponse", () => [{
    no: 1,
    name: "ranked_files",
    kind: "message",
    T: pvn,
    repeated: !0
  }]),
  Tvn = t.makeMessageType("aiserver.v1.CheckBugBotPriceRequest", () => [{
    no: 1,
    name: "diff_char_len",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "iterations",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  gvn = t.makeMessageType("aiserver.v1.CheckBugBotPriceResponse", () => [{
    no: 1,
    name: "cost",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "price_id",
    kind: "scalar",
    T: 9
  }]),
  kvn = t.makeMessageType("aiserver.v1.AcknowledgeGracePeriodDisclaimerRequest", []),
  vvn = t.makeMessageType("aiserver.v1.AcknowledgeGracePeriodDisclaimerResponse", []),
  hvn = t.makeMessageType("aiserver.v1.CheckBugBotTelemetryHealthyRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  fvn = t.makeMessageType("aiserver.v1.CheckBugBotTelemetryHealthyResponse", () => [{
    no: 1,
    name: "is_healthy",
    kind: "scalar",
    T: 8
  }]),
  Evn = t.makeMessageType("aiserver.v1.RecordIdeBugReactionRequest", () => [{
    no: 1,
    name: "bug_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reaction",
    kind: "scalar",
    T: 9
  }]),
  Rvn = t.makeMessageType("aiserver.v1.RecordIdeBugReactionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  Svn = t.makeMessageType("aiserver.v1.GetSuggestedBugBotIterationsRequest", () => [{
    no: 1,
    name: "diff_char_len",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "model_details",
    kind: "message",
    T: qe
  }]),
  yvn = t.makeMessageType("aiserver.v1.GetSuggestedBugBotIterationsResponse", () => [{
    no: 1,
    name: "iterations",
    kind: "scalar",
    T: 5
  }]),
  Cvn = t.makeMessageType("aiserver.v1.GetEditorBugbotAutoRunStatusRequest", []),
  Ivn = t.makeMessageType("aiserver.v1.GetEditorBugbotAutoRunStatusResponse", () => [{
    no: 1,
    name: "should_auto_run",
    kind: "scalar",
    T: 8
  }]),
  Avn = t.makeMessageType("aiserver.v1.BugBotStatus", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Nvn)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "iterations_completed",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "total_iterations",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "total_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "processed_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "processed_cost",
    kind: "scalar",
    T: 2,
    opt: !0
  }, {
    no: 8,
    name: "thinking_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "thinking_cost",
    kind: "scalar",
    T: 2,
    opt: !0
  }]),
  Nvn = t.makeEnum("aiserver.v1.BugBotStatus.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "STATUS_IN_PROGRESS_ITERATIONS",
    localName: "IN_PROGRESS_ITERATIONS"
  }, {
    no: 3,
    name: "STATUS_DONE",
    localName: "DONE"
  }, {
    no: 4,
    name: "STATUS_ERROR",
    localName: "ERROR"
  }]),
  Mvn = t.makeMessageType("aiserver.v1.BugbotTrialNotification", () => [{
    no: 1,
    name: "show",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "learn_more_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  VQ = t.makeMessageType("aiserver.v1.StreamBugBotResponse", () => [{
    no: 1,
    name: "bug_reports",
    kind: "message",
    T: OH,
    opt: !0
  }, {
    no: 2,
    name: "status",
    kind: "message",
    T: Avn
  }, {
    no: 3,
    name: "summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "trial_notification",
    kind: "message",
    T: Mvn,
    opt: !0
  }, {
    no: 5,
    name: "num_turns",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Ovn = t.makeMessageType("aiserver.v1.StreamBugBotAgenticClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: PH,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_client_message",
    kind: "message",
    T: dy,
    oneof: "message"
  }, {
    no: 3,
    name: "exec_client_control_message",
    kind: "message",
    T: my,
    oneof: "message"
  }]),
  WQ = t.makeMessageType("aiserver.v1.StreamBugBotAgenticServerMessage", () => [{
    no: 1,
    name: "bugbot_response",
    kind: "message",
    T: VQ,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_server_message",
    kind: "message",
    T: cy,
    oneof: "message"
  }, {
    no: 3,
    name: "exec_server_control_message",
    kind: "message",
    T: aw,
    oneof: "message"
  }]),
  Pvn = t.makeMessageType("aiserver.v1.UiBestOfNJudgeCandidate", () => [{
    no: 1,
    name: "composer_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: Mt
  }]),
  bvn = t.makeMessageType("aiserver.v1.StreamUiBestOfNJudgeStartRequest", () => [{
    no: 1,
    name: "task",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "candidates",
    kind: "message",
    T: Pvn,
    repeated: !0
  }]),
  Dvn = t.makeMessageType("aiserver.v1.UiBestOfNJudgeFinalResult", () => [{
    no: 1,
    name: "winner_composer_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reasoning",
    kind: "scalar",
    T: 9
  }]),
  Uvn = t.makeMessageType("aiserver.v1.StreamUiBestOfNJudgeClientMessage", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: bvn,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_client_message",
    kind: "message",
    T: dy,
    oneof: "message"
  }, {
    no: 3,
    name: "exec_client_control_message",
    kind: "message",
    T: my,
    oneof: "message"
  }]),
  KQ = t.makeMessageType("aiserver.v1.StreamUiBestOfNJudgeServerMessage", () => [{
    no: 1,
    name: "final_result",
    kind: "message",
    T: Dvn,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_server_message",
    kind: "message",
    T: cy,
    oneof: "message"
  }, {
    no: 3,
    name: "exec_server_control_message",
    kind: "message",
    T: aw,
    oneof: "message"
  }]),
  wvn = t.makeMessageType("aiserver.v1.ContextRerankingRequest", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: wn,
    opt: !0
  }, {
    no: 2,
    name: "chat_conversation_history",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 3,
    name: "cpp_diff_trajectories",
    kind: "message",
    T: kt,
    repeated: !0
  }, {
    no: 4,
    name: "candidate_files",
    kind: "message",
    T: D_n,
    repeated: !0
  }]),
  Lvn = t.makeMessageType("aiserver.v1.ContextRerankingResponse", () => [{
    no: 1,
    name: "reranking_scores",
    kind: "scalar",
    T: 2,
    repeated: !0
  }]),
  Gvn = t.makeMessageType("aiserver.v1.NameTabRequest", () => [{
    no: 1,
    name: "messages",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 2,
    name: "is_project",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "api_key_credentials",
    kind: "message",
    T: Tu,
    oneof: "credentials"
  }, {
    no: 4,
    name: "azure_credentials",
    kind: "message",
    T: gu,
    oneof: "credentials"
  }, {
    no: 5,
    name: "bedrock_credentials",
    kind: "message",
    T: ku,
    oneof: "credentials"
  }, {
    no: 6,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "is_side_chat",
    kind: "scalar",
    T: 8
  }]),
  xvn = t.makeMessageType("aiserver.v1.NameTabResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "icon",
    kind: "scalar",
    T: 9
  }]),
  Bvn = t.makeMessageType("aiserver.v1.TaskListItem", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "enum",
    T: t.getEnumType(FQ)
  }, {
    no: 4,
    name: "note",
    kind: "scalar",
    T: 9
  }]),
  Fvn = t.makeMessageType("aiserver.v1.KeepTaskListRequest", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: Bvn,
    repeated: !0
  }, {
    no: 2,
    name: "messages",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 3,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }]),
  qvn = t.makeMessageType("aiserver.v1.TaskListChange", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "enum",
    T: t.getEnumType(FQ)
  }, {
    no: 4,
    name: "is_removed",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "note",
    kind: "scalar",
    T: 9
  }]),
  Hvn = t.makeMessageType("aiserver.v1.KeepTaskListResponse", () => [{
    no: 1,
    name: "changes",
    kind: "message",
    T: qvn,
    repeated: !0
  }]),
  Vvn = t.makeMessageType("aiserver.v1.TestModelStatusRequest", () => [{
    no: 1,
    name: "model_name",
    kind: "scalar",
    T: 9
  }]),
  Wvn = t.makeMessageType("aiserver.v1.TestModelStatusResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "latency",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "ttft",
    kind: "scalar",
    T: 2
  }, {
    no: 4,
    name: "max_time_between_chunks",
    kind: "scalar",
    T: 2
  }, {
    no: 5,
    name: "server_timing",
    kind: "scalar",
    T: 9
  }]),
  Kvn = t.makeMessageType("aiserver.v1.LlmGatewayModelTestStage", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "error_class",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $vn = t.makeMessageType("aiserver.v1.LlmGatewayModelTestInspect", () => [{
    no: 1,
    name: "http_status",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "request",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "response",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "latency_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  zvn = t.makeMessageType("aiserver.v1.LlmGatewayModelTestUsage", () => [{
    no: 1,
    name: "billed",
    kind: "scalar",
    T: 8
  }]),
  Yvn = t.makeMessageType("aiserver.v1.LlmGatewayConnectionTesterRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "auth_token_override",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "header_overrides",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  jvn = t.makeMessageType("aiserver.v1.LlmGatewayConnectionTesterResponse", () => [{
    no: 1,
    name: "stages",
    kind: "message",
    T: Kvn,
    repeated: !0
  }, {
    no: 2,
    name: "inspect",
    kind: "message",
    T: $vn
  }, {
    no: 3,
    name: "usage",
    kind: "message",
    T: zvn
  }]),
  Xvn = t.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "endpoint_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "headers",
    kind: "message",
    T: Jvn
  }, {
    no: 4,
    name: "verdict_timeout_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Jvn = t.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionRequest.Headers", () => [{
    no: 1,
    name: "values",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }], {
    localName: "TestTeamInferenceHookConnectionRequest_Headers"
  }),
  Qvn = t.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(Ykn)
  }, {
    no: 3,
    name: "status_code",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "latency_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "deny_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "reference_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Zvn = t.makeMessageType("aiserver.v1.EvaluatePromptHookRequest", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hook_input_json",
    kind: "message",
    T: Zt
  }, {
    no: 3,
    name: "model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ehn = t.makeMessageType("aiserver.v1.EvaluatePromptHookResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $Q = t.makeMessageType("aiserver.v1.ComputerUseAxElement", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "role",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "value",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "flags",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "actions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  nhn = t.makeMessageType("aiserver.v1.ComputerUsePastAction", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "element",
    kind: "message",
    T: $Q,
    opt: !0
  }, {
    no: 3,
    name: "key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tree_changed",
    kind: "scalar",
    T: 8
  }]),
  ahn = t.makeMessageType("aiserver.v1.ComputerUseTreeDiff", () => [{
    no: 1,
    name: "value_changes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "added",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "removed",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  thn = t.makeMessageType("aiserver.v1.ComputerUseDecideNextActionRequest", () => [{
    no: 1,
    name: "attempt_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "step_index",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "iteration",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "goal",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "expect",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "candidates",
    kind: "message",
    T: $Q,
    repeated: !0
  }, {
    no: 7,
    name: "actions",
    kind: "message",
    T: nhn,
    repeated: !0
  }, {
    no: 8,
    name: "changed_since_last_action",
    kind: "message",
    T: ahn,
    opt: !0
  }]),
  Sw = t.makeMessageType("aiserver.v1.ComputerUseActionChoice", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "probabilities",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 1
    }
  }]),
  rhn = t.makeMessageType("aiserver.v1.ComputerUseDecideNextActionResponse", () => [{
    no: 1,
    name: "kind",
    kind: "message",
    T: Sw
  }, {
    no: 2,
    name: "item",
    kind: "message",
    T: Sw
  }, {
    no: 3,
    name: "key",
    kind: "message",
    T: Sw
  }, {
    no: 4,
    name: "present",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "goal_reached",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "unreachable",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "last_landed",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 8,
    name: "expect",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  shn = t.makeMessageType("aiserver.v1.TryParseTypeScriptTreeSitterRequest", () => [{
    no: 1,
    name: "workspace_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  ohn = t.makeMessageType("aiserver.v1.TryParseTypeScriptTreeSitterResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  ihn = t.makeMessageType("aiserver.v1.DevOnlyGetPastRequestIdsRequest", () => [{
    no: 1,
    name: "count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "page",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  lhn = t.makeMessageType("aiserver.v1.DevOnlyPastRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "date_time",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "feature_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "s3_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "num_prompt_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "num_completion_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "api_call_method",
    kind: "scalar",
    T: 9
  }]),
  mhn = t.makeMessageType("aiserver.v1.DevOnlyGetPastRequestIdsResponse", () => [{
    no: 1,
    name: "past_requests",
    kind: "message",
    T: lhn,
    repeated: !0
  }, {
    no: 10,
    name: "total_count",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "has_more",
    kind: "scalar",
    T: 8
  }]),
  chn = t.makeMessageType("aiserver.v1.GetCodebaseQuestionsResponse", () => [{
    no: 1,
    name: "questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  dhn = t.makeMessageType("aiserver.v1.AtSymbolOption", () => [{
    no: 1,
    name: "index",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "type",
    kind: "scalar",
    T: 9
  }]),
  uhn = t.makeMessageType("aiserver.v1.AtSymbolDependencyInformation", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "from_file",
    kind: "scalar",
    T: 9
  }]),
  phn = t.makeMessageType("aiserver.v1.GetAtSymbolSuggestionsRequest", () => [{
    no: 1,
    name: "current_file_info",
    kind: "message",
    T: wn
  }, {
    no: 2,
    name: "at_symbol_dependencies",
    kind: "message",
    T: uhn,
    repeated: !0
  }, {
    no: 3,
    name: "at_symbol_options",
    kind: "message",
    T: dhn,
    repeated: !0
  }, {
    no: 4,
    name: "user_query",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "model_details",
    kind: "message",
    T: qe
  }]),
  _hn = t.makeMessageType("aiserver.v1.GetAtSymbolSuggestionsResponse", () => [{
    no: 1,
    name: "indices",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 2,
    name: "explanation",
    kind: "scalar",
    T: 9
  }]),
  Thn = t.makeMessageType("aiserver.v1.CurrentFolderFileOrFolder", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_folder",
    kind: "scalar",
    T: 8
  }]),
  ghn = t.makeMessageType("aiserver.v1.GetTerminalCompletionRequest", () => [{
    no: 1,
    name: "current_command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "command_history",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "file_diff_histories",
    kind: "message",
    T: kt,
    repeated: !0
  }, {
    no: 5,
    name: "git_diff",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "commit_history",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "past_results",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 9,
    name: "user_platform",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "current_folder",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "current_folder_structure",
    kind: "message",
    T: Thn,
    repeated: !0
  }, {
    no: 12,
    name: "relevant_files",
    kind: "message",
    T: ls,
    repeated: !0
  }]),
  khn = t.makeMessageType("aiserver.v1.GetTerminalCompletionResponse", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }]),
  vhn = t.makeMessageType("aiserver.v1.HeuristicsSelection", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: t.getEnumType(hhn)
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
  }]),
  hhn = t.makeEnum("aiserver.v1.HeuristicsSelection.HeuristicsSelectionType", [{
    no: 0,
    name: "HEURISTICS_SELECTION_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTICS_SELECTION_TYPE_GROUP",
    localName: "GROUP"
  }, {
    no: 2,
    name: "HEURISTICS_SELECTION_TYPE_LINE",
    localName: "LINE"
  }, {
    no: 3,
    name: "HEURISTICS_SELECTION_TYPE_FOLDING",
    localName: "FOLDING"
  }]),
  fhn = t.makeMessageType("aiserver.v1.CalculateAutoSelectionRequest", () => [{
    no: 1,
    name: "current_file_info",
    kind: "message",
    T: wn
  }, {
    no: 2,
    name: "cursor_position",
    kind: "message",
    T: Em
  }, {
    no: 3,
    name: "selection_range",
    kind: "message",
    T: Ot
  }, {
    no: 4,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 5,
    name: "heuristics_selections",
    kind: "message",
    T: vhn,
    repeated: !0
  }]),
  Ehn = t.makeMessageType("aiserver.v1.AutoSelectionInstructions", () => [{
    no: 1,
    name: "text",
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
  }]),
  Rhn = t.makeMessageType("aiserver.v1.AutoSelectionResult", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "instructions",
    kind: "message",
    T: Ehn,
    repeated: !0
  }]),
  Shn = t.makeMessageType("aiserver.v1.CalculateAutoSelectionResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Rhn,
    repeated: !0
  }]),
  yhn = t.makeMessageType("aiserver.v1.BackgroundCmdKRequest", () => [{
    no: 1,
    name: "instruction",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "current_file",
    kind: "message",
    T: wn
  }, {
    no: 3,
    name: "selection_range",
    kind: "message",
    T: Ot
  }, {
    no: 4,
    name: "type",
    kind: "enum",
    T: t.getEnumType(Chn)
  }, {
    no: 5,
    name: "proposed_change_history",
    kind: "message",
    T: Nhn,
    repeated: !0
  }, {
    no: 6,
    name: "related_code_blocks",
    kind: "message",
    T: Sa,
    repeated: !0
  }, {
    no: 7,
    name: "diff_history",
    kind: "message",
    T: kt,
    repeated: !0
  }, {
    no: 8,
    name: "linter_errors",
    kind: "message",
    T: zQ,
    repeated: !0
  }, {
    no: 9,
    name: "useful_types",
    kind: "message",
    T: Mhn,
    repeated: !0
  }, {
    no: 10,
    name: "recently_viewed_files",
    kind: "message",
    T: Ohn,
    repeated: !0
  }, {
    no: 11,
    name: "recent_diffs",
    kind: "message",
    T: bhn,
    repeated: !0
  }, {
    no: 12,
    name: "multiple_completions",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Chn = t.makeEnum("aiserver.v1.BackgroundCmdKRequest.Type", [{
    no: 0,
    name: "TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TYPE_REFLECT",
    localName: "REFLECT"
  }, {
    no: 2,
    name: "TYPE_LOOP_ON_LINTS",
    localName: "LOOP_ON_LINTS"
  }, {
    no: 3,
    name: "TYPE_CHAT_AND_APPLY",
    localName: "CHAT_AND_APPLY"
  }, {
    no: 4,
    name: "TYPE_COALESCE_GENERATIONS",
    localName: "COALESCE_GENERATIONS"
  }, {
    no: 5,
    name: "TYPE_CODEBASE_CHUNKS",
    localName: "CODEBASE_CHUNKS"
  }, {
    no: 6,
    name: "TYPE_SPEC_AND_APPLY",
    localName: "SPEC_AND_APPLY"
  }, {
    no: 7,
    name: "TYPE_ASK_CODEBASE",
    localName: "ASK_CODEBASE"
  }, {
    no: 8,
    name: "TYPE_FINETUNED_INSTRUCTIONS",
    localName: "FINETUNED_INSTRUCTIONS"
  }, {
    no: 9,
    name: "TYPE_USEFUL_TYPES",
    localName: "USEFUL_TYPES"
  }, {
    no: 10,
    name: "TYPE_CHAT_AND_APPLY_UNDERSPECIFIED",
    localName: "CHAT_AND_APPLY_UNDERSPECIFIED"
  }]),
  zQ = t.makeMessageType("aiserver.v1.BackgroundCmdKRequest.Lint", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "start_line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "start_column_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "end_line_number_inclusive_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "end_column_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "quick_fixes",
    kind: "message",
    T: Ihn,
    repeated: !0
  }], {
    localName: "BackgroundCmdKRequest_Lint"
  })