OY = Uu.makeMessageType("aiserver.v1.GetUserInfoRequest", []),
      MY = Uu.makeMessageType("aiserver.v1.UsageData", () => [{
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
      PY = Uu.makeMessageType("aiserver.v1.GetUserInfoResponse", () => [{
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
        T: MY
      }]),
      AY = Uu.makeMessageType("aiserver.v1.DoThisForMeCheckRequest", () => [{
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
      DY = Uu.makeMessageType("aiserver.v1.DoThisForMeCheckResponse", () => [{
        no: 1,
        name: "skip_action",
        kind: "message",
        T: xY,
        oneof: "action"
      }, {
        no: 2,
        name: "edit_action",
        kind: "message",
        T: UY,
        oneof: "action"
      }, {
        no: 3,
        name: "create_action",
        kind: "message",
        T: FY,
        oneof: "action"
      }, {
        no: 4,
        name: "run_action",
        kind: "message",
        T: LY,
        oneof: "action"
      }, {
        no: 5,
        name: "reasoning",
        kind: "scalar",
        T: 9
      }]),
      xY = Uu.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.SkipAction", [], {
        localName: "DoThisForMeCheckResponse_SkipAction"
      }),
      UY = Uu.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.EditAction", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeCheckResponse_EditAction"
      }),
      FY = Uu.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.CreateAction", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeCheckResponse_CreateAction"
      }),
      LY = Uu.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.RunAction", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeCheckResponse_RunAction"
      }),
      BY = Uu.makeMessageType("aiserver.v1.DoThisForMeRequest", () => [{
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
        T: DY
      }]),
      GY = Uu.makeMessageType("aiserver.v1.DoThisForMeResponse", () => [{
        no: 1,
        name: "update_status",
        kind: "message",
        T: qY,
        oneof: "event"
      }]),
      qY = Uu.makeMessageType("aiserver.v1.DoThisForMeResponse.UpdateStatus", () => [{
        no: 1,
        name: "status",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeResponse_UpdateStatus"
      }),
      jY = Uu.makeMessageType("aiserver.v1.DoThisForMeResponseWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: GY,
        oneof: "response"
      }, {
        no: 2,
        name: "background_task_uuid",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }]),
      $Y = Uu.makeMessageType("aiserver.v1.StreamChatToolformerContinueRequest", () => [{
        no: 1,
        name: "toolformer_session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_result",
        kind: "message",
        T: iy
      }]),
      YY = Uu.makeMessageType("aiserver.v1.StreamChatToolformerResponse", () => [{
        no: 1,
        name: "toolformer_session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "output",
        kind: "message",
        T: VY,
        oneof: "response_type"
      }, {
        no: 3,
        name: "tool_action",
        kind: "message",
        T: KY,
        oneof: "response_type"
      }, {
        no: 4,
        name: "thought",
        kind: "message",
        T: JY,
        oneof: "response_type"
      }]),
      VY = Uu.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Output", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamChatToolformerResponse_Output"
      }),
      JY = Uu.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Thought", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamChatToolformerResponse_Thought"
      }),
      KY = Uu.makeMessageType("aiserver.v1.StreamChatToolformerResponse.ToolAction", () => [{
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
        T: ry
      }, {
        no: 4,
        name: "more_to_come",
        kind: "scalar",
        T: 8
      }], {
        localName: "StreamChatToolformerResponse_ToolAction"
      }),
      WY = Uu.makeMessageType("aiserver.v1.TaskInstruction", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: HY,
        repeated: !0
      }, {
        no: 3,
        name: "current_file",
        kind: "message",
        T: G_
      }, {
        no: 4,
        name: "repositories",
        kind: "message",
        T: Gf,
        repeated: !0
      }, {
        no: 5,
        name: "explicit_context",
        kind: "message",
        T: X_
      }]),
      HY = Uu.makeMessageType("aiserver.v1.TaskInstruction.CodeChunk", () => [{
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
      zY = Uu.makeMessageType("aiserver.v1.TaskUserMessage", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: ZY,
        repeated: !0
      }]),
      ZY = Uu.makeMessageType("aiserver.v1.TaskUserMessage.CodeChunk", () => [{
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
      XY = Uu.makeMessageType("aiserver.v1.PushAiThoughtRequest", () => [{
        no: 1,
        name: "thought",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "cmd_k_debug_info",
        kind: "message",
        T: E_
      }, {
        no: 3,
        name: "automated",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "metadata",
        kind: "message",
        T: QY,
        opt: !0
      }]),
      QY = Uu.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata", () => [{
        no: 1,
        name: "accepted_hallucinated_function_event",
        kind: "message",
        T: eV,
        oneof: "event"
      }], {
        localName: "PushAiThoughtRequest_Metadata"
      }),
      eV = Uu.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent", () => [{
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
      nV = Uu.makeMessageType("aiserver.v1.PushAiThoughtResponse", []),
      aV = Uu.makeMessageType("aiserver.v1.CheckDoableAsTaskRequest", () => [{
        no: 1,
        name: "model_output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Y_
      }]),
      tV = Uu.makeMessageType("aiserver.v1.CheckDoableAsTaskResponse", () => [{
        no: 1,
        name: "doable_as_task",
        kind: "scalar",
        T: 8
      }]),
      sV = Uu.makeMessageType("aiserver.v1.InterfaceAgentInitRequest", () => [{
        no: 1,
        name: "model_details",
        kind: "message",
        T: Y_
      }, {
        no: 2,
        name: "debugging_only_live_mode",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "interface_agent_client_state",
        kind: "message",
        T: AF
      }]),
      oV = Uu.makeMessageType("aiserver.v1.InterfaceAgentInitResponse", () => [{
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
      rV = Uu.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }]),
      iV = Uu.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusResponse", () => [{
        no: 1,
        name: "status",
        kind: "message",
        T: DF
      }]),
      mV = Uu.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusRequest", () => [{
        no: 1,
        name: "interface_agent_client_state",
        kind: "message",
        T: AF
      }]),
      lV = Uu.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponse", () => [{
        no: 1,
        name: "status",
        kind: "message",
        T: DF
      }]),
      cV = Uu.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: lV,
        oneof: "response"
      }, {
        no: 2,
        name: "background_task_uuid",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }]),
      dV = Uu.makeMessageType("aiserver.v1.TaskInitRequest", () => [{
        no: 1,
        name: "instruction",
        kind: "message",
        T: WY
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Y_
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
      uV = Uu.makeMessageType("aiserver.v1.TaskInitResponse", () => [{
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
      pV = Uu.makeMessageType("aiserver.v1.TaskStreamLogRequest", () => [{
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
      TV = Uu.makeMessageType("aiserver.v1.TaskLogOutput", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      _V = Uu.makeMessageType("aiserver.v1.TaskLogToolAction", () => [{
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
        T: ry
      }]),
      gV = Uu.makeMessageType("aiserver.v1.TaskLogThought", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      kV = Uu.makeMessageType("aiserver.v1.TaskLogToolResult", () => [{
        no: 1,
        name: "tool_result",
        kind: "message",
        T: iy
      }, {
        no: 2,
        name: "action_sequence_number",
        kind: "scalar",
        T: 5
      }]),
      fV = Uu.makeMessageType("aiserver.v1.TaskLogItem", () => [{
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
        T: TV,
        oneof: "log_item"
      }, {
        no: 4,
        name: "tool_action",
        kind: "message",
        T: _V,
        oneof: "log_item"
      }, {
        no: 5,
        name: "thought",
        kind: "message",
        T: gV,
        oneof: "log_item"
      }, {
        no: 6,
        name: "user_message",
        kind: "message",
        T: zY,
        oneof: "log_item"
      }, {
        no: 7,
        name: "instruction",
        kind: "message",
        T: WY,
        oneof: "log_item"
      }, {
        no: 8,
        name: "tool_result",
        kind: "message",
        T: kV,
        oneof: "log_item"
      }]),
      hV = Uu.makeMessageType("aiserver.v1.TaskInfoRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }]),
      vV = Uu.makeMessageType("aiserver.v1.TaskPauseRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }]),
      yV = Uu.makeMessageType("aiserver.v1.TaskPauseResponse", []),
      EV = Uu.makeMessageType("aiserver.v1.TaskInfoResponse", () => [{
        no: 1,
        name: "human_readable_title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "task_status",
        kind: "enum",
        T: Uu.getEnumType(GF)
      }, {
        no: 3,
        name: "last_log_sequence_number",
        kind: "scalar",
        T: 5
      }]),
      SV = Uu.makeMessageType("aiserver.v1.TaskStreamLogResponse", () => [{
        no: 1,
        name: "streamed_log_item",
        kind: "message",
        T: fV,
        oneof: "response"
      }, {
        no: 2,
        name: "info_update",
        kind: "message",
        T: NV,
        oneof: "response"
      }, {
        no: 3,
        name: "initial_task_info",
        kind: "message",
        T: EV,
        oneof: "response"
      }]),
      NV = Uu.makeMessageType("aiserver.v1.TaskStreamLogResponse.InfoUpdate", () => [{
        no: 1,
        name: "human_readable_title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "task_status",
        kind: "enum",
        T: Uu.getEnumType(GF),
        opt: !0
      }], {
        localName: "TaskStreamLogResponse_InfoUpdate"
      }),
      IV = Uu.makeMessageType("aiserver.v1.TaskProvideResultRequest", () => [{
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
        T: iy
      }]),
      RV = Uu.makeMessageType("aiserver.v1.TaskProvideResultResponse", []),
      wV = Uu.makeMessageType("aiserver.v1.TaskSendMessageRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "user_message",
        kind: "message",
        T: zY
      }, {
        no: 3,
        name: "wants_attention_right_now",
        kind: "scalar",
        T: 8
      }]),
      bV = Uu.makeMessageType("aiserver.v1.TaskSendMessageResponse", []),
      CV = Uu.makeMessageType("aiserver.v1.ReportFeedbackRequest", () => [{
        no: 1,
        name: "feedback",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "feedback_type",
        kind: "enum",
        T: Uu.getEnumType(OV)
      }]),
      OV = Uu.makeEnum("aiserver.v1.ReportFeedbackRequest.FeedbackType", [{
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
      MV = Uu.makeMessageType("aiserver.v1.ReportFeedbackResponse", []),
      PV = Uu.makeMessageType("aiserver.v1.LogFile", () => [{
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
      AV = Uu.makeMessageType("aiserver.v1.BugReportScreenshot", () => [{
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
      DV = Uu.makeMessageType("aiserver.v1.BugContext", () => [{
        no: 1,
        name: "screenshots",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "current_file",
        kind: "message",
        T: G_
      }, {
        no: 3,
        name: "conversation",
        kind: "message",
        T: LC,
        repeated: !0
      }, {
        no: 4,
        name: "logs",
        kind: "message",
        T: PV,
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
        T: E_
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
        T: Uu.getEnumType(rg),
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
        T: AV,
        repeated: !0
      }, {
        no: 18,
        name: "agent_host_module",
        kind: "message",
        T: xV
      }]),
      xV = Uu.makeMessageType("aiserver.v1.BugReportAgentHostModule", () => [{
        no: 1,
        name: "current",
        kind: "message",
        T: UV
      }, {
        no: 2,
        name: "host_lost",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "history",
        kind: "message",
        T: UV,
        repeated: !0
      }]),
      UV = Uu.makeMessageType("aiserver.v1.BugReportAgentHostModuleServe", () => [{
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
      FV = Uu.makeMessageType("aiserver.v1.ReportBugRequest", () => [{
        no: 1,
        name: "bug",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bug_type",
        kind: "enum",
        T: Uu.getEnumType(LV)
      }, {
        no: 3,
        name: "context",
        kind: "message",
        T: DV
      }, {
        no: 4,
        name: "contact_email",
        kind: "scalar",
        T: 9
      }]),
      LV = Uu.makeEnum("aiserver.v1.ReportBugRequest.BugType", [{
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
      BV = Uu.makeMessageType("aiserver.v1.ReportBugResponse", []),
      GV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest", () => [{
        no: 1,
        name: "markers",
        kind: "message",
        T: qV,
        repeated: !0
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Y_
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
      qV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker", () => [{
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
        T: jV,
        repeated: !0
      }, {
        no: 7,
        name: "context_ranges",
        kind: "message",
        T: $V,
        repeated: !0
      }, {
        no: 8,
        name: "ancestor_type_definitions",
        kind: "message",
        T: YV,
        repeated: !0
      }, {
        no: 9,
        name: "inserted_symbol_types",
        kind: "message",
        T: VV,
        repeated: !0
      }, {
        no: 10,
        name: "quick_fixes",
        kind: "message",
        T: JV,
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
        T: WV,
        repeated: !0
      }, {
        no: 14,
        name: "function_signatures",
        kind: "message",
        T: zV,
        repeated: !0
      }, {
        no: 15,
        name: "snapshot",
        kind: "scalar",
        T: 5
      }], {
        localName: "FixMarkersRequest_Marker"
      }),
      jV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.RelatedInformation", () => [{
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
      $V = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ContextRange", () => [{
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
      YV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.AncestorTypeDefinition", () => [{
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
      VV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.InsertedSymbolType", () => [{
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
      JV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix", () => [{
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
        T: KV,
        repeated: !0
      }], {
        localName: "FixMarkersRequest_Marker_QuickFix"
      }),
      KV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix.Edit", () => [{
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
      WV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation", () => [{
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
        T: HV,
        repeated: !0
      }, {
        no: 6,
        name: "detail",
        kind: "scalar",
        T: 9
      }], {
        localName: "FixMarkersRequest_Marker_ClassInformation"
      }),
      HV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation.Constructor", () => [{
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
      zV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature", () => [{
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
        T: ZV,
        repeated: !0
      }], {
        localName: "FixMarkersRequest_Marker_FunctionSignature"
      }),
      ZV = Uu.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature.FunctionParameter", () => [{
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
      XV = Uu.makeMessageType("aiserver.v1.FixMarkersResponse", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "changes",
        kind: "message",
        T: QV,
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
      QV = Uu.makeMessageType("aiserver.v1.FixMarkersResponse.Change", () => [{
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
      eJ = Uu.makeMessageType("aiserver.v1.StreamLintRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: G_
      }, {
        no: 2,
        name: "conversation",
        kind: "message",
        T: LC,
        repeated: !0
      }, {
        no: 3,
        name: "repositories",
        kind: "message",
        T: Gf,
        repeated: !0
      }, {
        no: 4,
        name: "explicit_context",
        kind: "message",
        T: X_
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
        T: O_,
        repeated: !0
      }, {
        no: 9,
        name: "model_details",
        kind: "message",
        T: Y_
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
      nJ = Uu.makeMessageType("aiserver.v1.ReportGroundTruthCandidateRequest", () => [{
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
        T: Uu.getEnumType(m_)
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
        T: w_
      }, {
        no: 7,
        name: "lines_above_and_below",
        kind: "scalar",
        T: 5
      }]),
      aJ = Uu.makeMessageType("aiserver.v1.ReportGroundTruthCandidateResponse", []),
      tJ = Uu.makeMessageType("aiserver.v1.ReportCmdKFateRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fate",
        kind: "enum",
        T: Uu.getEnumType(sJ)
      }]),
      sJ = Uu.makeEnum("aiserver.v1.ReportCmdKFateRequest.Fate", [{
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
      oJ = Uu.makeMessageType("aiserver.v1.ReportCmdKFateResponse", []),
      rJ = Uu.makeMessageType("aiserver.v1.GetFilesForComposerRequest", () => [{
        no: 1,
        name: "conversation",
        kind: "message",
        T: LC,
        repeated: !0
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: G_,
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
        T: oq,
        oneof: "context_results"
      }, {
        no: 5,
        name: "code_search_results",
        kind: "message",
        T: rq,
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
        T: Y_
      }]),
      iJ = Uu.makeMessageType("aiserver.v1.GetFilesForComposerResponse", () => [{
        no: 1,
        name: "relative_workspace_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      mJ = Uu.makeMessageType("aiserver.v1.ComposerEnhancerClientMessage", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: cJ,
        oneof: "message"
      }, {
        no: 2,
        name: "tool_result",
        kind: "message",
        T: pJ,
        oneof: "message"
      }]),
      lJ = Uu.makeMessageType("aiserver.v1.ComposerEnhancerServerMessage", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: dJ,
        oneof: "message"
      }, {
        no: 2,
        name: "tool_call",
        kind: "message",
        T: uJ,
        oneof: "message"
      }]),
      cJ = Uu.makeMessageType("aiserver.v1.ComposerEnhancerRequest", () => [{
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
      }]),
      dJ = Uu.makeMessageType("aiserver.v1.ComposerEnhancerResponse", () => [{
        no: 1,
        name: "improved_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_final",
        kind: "scalar",
        T: 8
      }])