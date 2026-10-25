UF = Uu.makeEnum("aiserver.v1.TaskListItemState", [{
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
      FF = Uu.makeEnum("aiserver.v1.InferenceHookTestOutcome", [{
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
      LF = Uu.makeEnum("aiserver.v1.AvailableModelsScope", [{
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
      BF = Uu.makeEnum("aiserver.v1.CloudAgentEffortMode", [{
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
      GF = Uu.makeEnum("aiserver.v1.TaskStatus", [{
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
      qF = Uu.makeMessageType("aiserver.v1.GetComposerAutocompleteRequest", () => [{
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
        T: $F,
        opt: !0
      }]),
      jF = Uu.makeMessageType("aiserver.v1.GetComposerAutocompleteResponse", () => [{
        no: 1,
        name: "suggestion",
        kind: "scalar",
        T: 9
      }]),
      $F = Uu.makeMessageType("aiserver.v1.ComposerAutocompleteContext", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: YF,
        opt: !0
      }, {
        no: 2,
        name: "cached_files",
        kind: "message",
        T: VF,
        repeated: !0
      }, {
        no: 3,
        name: "conversation_messages",
        kind: "message",
        T: LC,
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
      YF = Uu.makeMessageType("aiserver.v1.CurrentFileContext", () => [{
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
      VF = Uu.makeMessageType("aiserver.v1.CachedFileContext", () => [{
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
      JF = Uu.makeMessageType("aiserver.v1.ChatSuggestionItem", () => [{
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
      KF = Uu.makeMessageType("aiserver.v1.RecentChat", () => [{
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
        T: WF,
        repeated: !0
      }, {
        no: 5,
        name: "todos",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      WF = Uu.makeMessageType("aiserver.v1.RecentChatMessage", () => [{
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
      HF = Uu.makeMessageType("aiserver.v1.GetChatSuggestionsRequest", () => [{
        no: 1,
        name: "recent_chats",
        kind: "message",
        T: KF,
        repeated: !0
      }]),
      zF = Uu.makeMessageType("aiserver.v1.GetChatSuggestionsResponse", () => [{
        no: 1,
        name: "suggestions",
        kind: "message",
        T: JF,
        repeated: !0
      }]),
      ZF = Uu.makeMessageType("aiserver.v1.GetUserInstructionsRequest", () => [{
        no: 1,
        name: "chats",
        kind: "message",
        T: WF,
        repeated: !0
      }, {
        no: 2,
        name: "existing_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      XF = Uu.makeMessageType("aiserver.v1.GetUserInstructionsResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      QF = Uu.makeMessageType("aiserver.v1.IsTerminalFinishedRequest", () => [{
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
      eL = Uu.makeMessageType("aiserver.v1.IsTerminalFinishedResponseV2", () => [{
        no: 1,
        name: "is_finished",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "ended_reason",
        kind: "enum",
        T: Uu.getEnumType(Ah),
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
      nL = Uu.makeMessageType("aiserver.v1.TestBidiRequest", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      aL = Uu.makeMessageType("aiserver.v1.TestBidiResponse", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      tL = Uu.makeMessageType("aiserver.v1.AutoContextFile", () => [{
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
      sL = Uu.makeMessageType("aiserver.v1.AutoContextRequest", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "candidate_files",
        kind: "message",
        T: tL,
        repeated: !0
      }, {
        no: 3,
        name: "model_details",
        kind: "message",
        T: Y_
      }]),
      oL = Uu.makeMessageType("aiserver.v1.AutoContextRankedFile", () => [{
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
      rL = Uu.makeMessageType("aiserver.v1.AutoContextResponse", () => [{
        no: 1,
        name: "ranked_files",
        kind: "message",
        T: oL,
        repeated: !0
      }]),
      iL = Uu.makeMessageType("aiserver.v1.CheckBugBotPriceRequest", () => [{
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
        T: Y_
      }, {
        no: 4,
        name: "session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      mL = Uu.makeMessageType("aiserver.v1.CheckBugBotPriceResponse", () => [{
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
      lL = Uu.makeMessageType("aiserver.v1.AcknowledgeGracePeriodDisclaimerRequest", []),
      cL = Uu.makeMessageType("aiserver.v1.AcknowledgeGracePeriodDisclaimerResponse", []),
      dL = Uu.makeMessageType("aiserver.v1.CheckBugBotTelemetryHealthyRequest", () => [{
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
      }]),
      uL = Uu.makeMessageType("aiserver.v1.CheckBugBotTelemetryHealthyResponse", () => [{
        no: 1,
        name: "is_healthy",
        kind: "scalar",
        T: 8
      }]),
      pL = Uu.makeMessageType("aiserver.v1.RecordIdeBugReactionRequest", () => [{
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
      TL = Uu.makeMessageType("aiserver.v1.RecordIdeBugReactionResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      _L = Uu.makeMessageType("aiserver.v1.GetSuggestedBugBotIterationsRequest", () => [{
        no: 1,
        name: "diff_char_len",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Y_
      }]),
      gL = Uu.makeMessageType("aiserver.v1.GetSuggestedBugBotIterationsResponse", () => [{
        no: 1,
        name: "iterations",
        kind: "scalar",
        T: 5
      }]),
      kL = Uu.makeMessageType("aiserver.v1.GetEditorBugbotAutoRunStatusRequest", []),
      fL = Uu.makeMessageType("aiserver.v1.GetEditorBugbotAutoRunStatusResponse", () => [{
        no: 1,
        name: "should_auto_run",
        kind: "scalar",
        T: 8
      }]),
      hL = Uu.makeMessageType("aiserver.v1.BugBotStatus", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: Uu.getEnumType(vL)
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
      vL = Uu.makeEnum("aiserver.v1.BugBotStatus.Status", [{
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
      yL = Uu.makeMessageType("aiserver.v1.BugbotTrialNotification", () => [{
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
      EL = Uu.makeMessageType("aiserver.v1.StreamBugBotResponse", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: jO,
        opt: !0
      }, {
        no: 2,
        name: "status",
        kind: "message",
        T: hL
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
        T: yL,
        opt: !0
      }, {
        no: 5,
        name: "num_turns",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      SL = Uu.makeMessageType("aiserver.v1.StreamBugBotAgenticClientMessage", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: $O,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_client_message",
        kind: "message",
        T: ZP,
        oneof: "message"
      }, {
        no: 3,
        name: "exec_client_control_message",
        kind: "message",
        T: JP,
        oneof: "message"
      }]),
      NL = Uu.makeMessageType("aiserver.v1.StreamBugBotAgenticServerMessage", () => [{
        no: 1,
        name: "bugbot_response",
        kind: "message",
        T: EL,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_server_message",
        kind: "message",
        T: zP,
        oneof: "message"
      }, {
        no: 3,
        name: "exec_server_control_message",
        kind: "message",
        T: WP,
        oneof: "message"
      }]),
      IL = Uu.makeMessageType("aiserver.v1.UiBestOfNJudgeCandidate", () => [{
        no: 1,
        name: "composer_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diff",
        kind: "message",
        T: k_
      }]),
      RL = Uu.makeMessageType("aiserver.v1.StreamUiBestOfNJudgeStartRequest", () => [{
        no: 1,
        name: "task",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "candidates",
        kind: "message",
        T: IL,
        repeated: !0
      }]),
      wL = Uu.makeMessageType("aiserver.v1.UiBestOfNJudgeFinalResult", () => [{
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
      bL = Uu.makeMessageType("aiserver.v1.StreamUiBestOfNJudgeClientMessage", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: RL,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_client_message",
        kind: "message",
        T: ZP,
        oneof: "message"
      }, {
        no: 3,
        name: "exec_client_control_message",
        kind: "message",
        T: JP,
        oneof: "message"
      }]),
      CL = Uu.makeMessageType("aiserver.v1.StreamUiBestOfNJudgeServerMessage", () => [{
        no: 1,
        name: "final_result",
        kind: "message",
        T: wL,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_server_message",
        kind: "message",
        T: zP,
        oneof: "message"
      }, {
        no: 3,
        name: "exec_server_control_message",
        kind: "message",
        T: WP,
        oneof: "message"
      }]),
      OL = Uu.makeMessageType("aiserver.v1.ContextRerankingRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: G_,
        opt: !0
      }, {
        no: 2,
        name: "chat_conversation_history",
        kind: "message",
        T: LC,
        repeated: !0
      }, {
        no: 3,
        name: "cpp_diff_trajectories",
        kind: "message",
        T: PA,
        repeated: !0
      }, {
        no: 4,
        name: "candidate_files",
        kind: "message",
        T: NO,
        repeated: !0
      }]),
      ML = Uu.makeMessageType("aiserver.v1.ContextRerankingResponse", () => [{
        no: 1,
        name: "reranking_scores",
        kind: "scalar",
        T: 2,
        repeated: !0
      }]),
      PL = Uu.makeMessageType("aiserver.v1.NameTabRequest", () => [{
        no: 1,
        name: "messages",
        kind: "message",
        T: LC,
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
        T: qb,
        oneof: "credentials"
      }, {
        no: 4,
        name: "azure_credentials",
        kind: "message",
        T: jb,
        oneof: "credentials"
      }, {
        no: 5,
        name: "bedrock_credentials",
        kind: "message",
        T: $b,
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
      AL = Uu.makeMessageType("aiserver.v1.NameTabResponse", () => [{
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
      DL = Uu.makeMessageType("aiserver.v1.TaskListItem", () => [{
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
        T: Uu.getEnumType(UF)
      }, {
        no: 4,
        name: "note",
        kind: "scalar",
        T: 9
      }]),
      xL = Uu.makeMessageType("aiserver.v1.KeepTaskListRequest", () => [{
        no: 1,
        name: "items",
        kind: "message",
        T: DL,
        repeated: !0
      }, {
        no: 2,
        name: "messages",
        kind: "message",
        T: LC,
        repeated: !0
      }, {
        no: 3,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }]),
      UL = Uu.makeMessageType("aiserver.v1.TaskListChange", () => [{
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
        T: Uu.getEnumType(UF)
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
      FL = Uu.makeMessageType("aiserver.v1.KeepTaskListResponse", () => [{
        no: 1,
        name: "changes",
        kind: "message",
        T: UL,
        repeated: !0
      }]),
      LL = Uu.makeMessageType("aiserver.v1.TestModelStatusRequest", () => [{
        no: 1,
        name: "model_name",
        kind: "scalar",
        T: 9
      }]),
      BL = Uu.makeMessageType("aiserver.v1.TestModelStatusResponse", () => [{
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
      GL = Uu.makeMessageType("aiserver.v1.LlmGatewayModelTestStage", () => [{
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
      qL = Uu.makeMessageType("aiserver.v1.LlmGatewayModelTestInspect", () => [{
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
      jL = Uu.makeMessageType("aiserver.v1.LlmGatewayModelTestUsage", () => [{
        no: 1,
        name: "billed",
        kind: "scalar",
        T: 8
      }]),
      $L = Uu.makeMessageType("aiserver.v1.LlmGatewayConnectionTesterRequest", () => [{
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
      YL = Uu.makeMessageType("aiserver.v1.LlmGatewayConnectionTesterResponse", () => [{
        no: 1,
        name: "stages",
        kind: "message",
        T: GL,
        repeated: !0
      }, {
        no: 2,
        name: "inspect",
        kind: "message",
        T: qL
      }, {
        no: 3,
        name: "usage",
        kind: "message",
        T: jL
      }]),
      VL = Uu.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionRequest", () => [{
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
        T: JL
      }, {
        no: 4,
        name: "verdict_timeout_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      JL = Uu.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionRequest.Headers", () => [{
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
      KL = Uu.makeMessageType("aiserver.v1.TestTeamInferenceHookConnectionResponse", () => [{
        no: 1,
        name: "ok",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "outcome",
        kind: "enum",
        T: Uu.getEnumType(FF)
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
      WL = Uu.makeMessageType("aiserver.v1.EvaluatePromptHookRequest", () => [{
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "hook_input_json",
        kind: "message",
        T: NT
      }, {
        no: 3,
        name: "model_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      HL = Uu.makeMessageType("aiserver.v1.EvaluatePromptHookResponse", () => [{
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
      zL = Uu.makeMessageType("aiserver.v1.ComputerUseAxElement", () => [{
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
      ZL = Uu.makeMessageType("aiserver.v1.ComputerUsePastAction", () => [{
        no: 1,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "element",
        kind: "message",
        T: zL,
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
      XL = Uu.makeMessageType("aiserver.v1.ComputerUseTreeDiff", () => [{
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
      QL = Uu.makeMessageType("aiserver.v1.ComputerUseDecideNextActionRequest", () => [{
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
        T: zL,
        repeated: !0
      }, {
        no: 7,
        name: "actions",
        kind: "message",
        T: ZL,
        repeated: !0
      }, {
        no: 8,
        name: "changed_since_last_action",
        kind: "message",
        T: XL,
        opt: !0
      }]),
      eB = Uu.makeMessageType("aiserver.v1.ComputerUseActionChoice", () => [{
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
      nB = Uu.makeMessageType("aiserver.v1.ComputerUseDecideNextActionResponse", () => [{
        no: 1,
        name: "kind",
        kind: "message",
        T: eB
      }, {
        no: 2,
        name: "item",
        kind: "message",
        T: eB
      }, {
        no: 3,
        name: "key",
        kind: "message",
        T: eB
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
      aB = Uu.makeMessageType("aiserver.v1.TryParseTypeScriptTreeSitterRequest", () => [{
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
      tB = Uu.makeMessageType("aiserver.v1.TryParseTypeScriptTreeSitterResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      sB = Uu.makeMessageType("aiserver.v1.DevOnlyGetPastRequestIdsRequest", () => [{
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
      oB = Uu.makeMessageType("aiserver.v1.DevOnlyPastRequest", () => [{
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
      rB = Uu.makeMessageType("aiserver.v1.DevOnlyGetPastRequestIdsResponse", () => [{
        no: 1,
        name: "past_requests",
        kind: "message",
        T: oB,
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
      iB = Uu.makeMessageType("aiserver.v1.GetCodebaseQuestionsResponse", () => [{
        no: 1,
        name: "questions",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      mB = Uu.makeMessageType("aiserver.v1.AtSymbolOption", () => [{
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
      lB = Uu.makeMessageType("aiserver.v1.AtSymbolDependencyInformation", () => [{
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
      cB = Uu.makeMessageType("aiserver.v1.GetAtSymbolSuggestionsRequest", () => [{
        no: 1,
        name: "current_file_info",
        kind: "message",
        T: G_
      }, {
        no: 2,
        name: "at_symbol_dependencies",
        kind: "message",
        T: lB,
        repeated: !0
      }, {
        no: 3,
        name: "at_symbol_options",
        kind: "message",
        T: mB,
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
        T: Y_
      }]),
      dB = Uu.makeMessageType("aiserver.v1.GetAtSymbolSuggestionsResponse", () => [{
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
      uB = Uu.makeMessageType("aiserver.v1.CurrentFolderFileOrFolder", () => [{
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
      pB = Uu.makeMessageType("aiserver.v1.GetTerminalCompletionRequest", () => [{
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
        T: PA,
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
        T: Y_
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
        T: uB,
        repeated: !0
      }, {
        no: 12,
        name: "relevant_files",
        kind: "message",
        T: D_,
        repeated: !0
      }]),
      TB = Uu.makeMessageType("aiserver.v1.GetTerminalCompletionResponse", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }]),
      _B = Uu.makeMessageType("aiserver.v1.HeuristicsSelection", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: Uu.getEnumType(gB)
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
      gB = Uu.makeEnum("aiserver.v1.HeuristicsSelection.HeuristicsSelectionType", [{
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
      kB = Uu.makeMessageType("aiserver.v1.CalculateAutoSelectionRequest", () => [{
        no: 1,
        name: "current_file_info",
        kind: "message",
        T: G_
      }, {
        no: 2,
        name: "cursor_position",
        kind: "message",
        T: c_
      }, {
        no: 3,
        name: "selection_range",
        kind: "message",
        T: y_
      }, {
        no: 4,
        name: "model_details",
        kind: "message",
        T: Y_
      }, {
        no: 5,
        name: "heuristics_selections",
        kind: "message",
        T: _B,
        repeated: !0
      }])