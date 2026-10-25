eJ = ws.makeMessageType("aiserver.v1.GetUserInfoRequest", []),
      aJ = ws.makeMessageType("aiserver.v1.UsageData", () => [{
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
      nJ = ws.makeMessageType("aiserver.v1.GetUserInfoResponse", () => [{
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
        T: aJ
      }]),
      tJ = ws.makeMessageType("aiserver.v1.DoThisForMeCheckRequest", () => [{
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
      sJ = ws.makeMessageType("aiserver.v1.DoThisForMeCheckResponse", () => [{
        no: 1,
        name: "skip_action",
        kind: "message",
        T: oJ,
        oneof: "action"
      }, {
        no: 2,
        name: "edit_action",
        kind: "message",
        T: rJ,
        oneof: "action"
      }, {
        no: 3,
        name: "create_action",
        kind: "message",
        T: iJ,
        oneof: "action"
      }, {
        no: 4,
        name: "run_action",
        kind: "message",
        T: mJ,
        oneof: "action"
      }, {
        no: 5,
        name: "reasoning",
        kind: "scalar",
        T: 9
      }]),
      oJ = ws.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.SkipAction", [], {
        localName: "DoThisForMeCheckResponse_SkipAction"
      }),
      rJ = ws.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.EditAction", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeCheckResponse_EditAction"
      }),
      iJ = ws.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.CreateAction", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeCheckResponse_CreateAction"
      }),
      mJ = ws.makeMessageType("aiserver.v1.DoThisForMeCheckResponse.RunAction", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeCheckResponse_RunAction"
      }),
      dJ = ws.makeMessageType("aiserver.v1.DoThisForMeRequest", () => [{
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
        T: sJ
      }]),
      lJ = ws.makeMessageType("aiserver.v1.DoThisForMeResponse", () => [{
        no: 1,
        name: "update_status",
        kind: "message",
        T: pJ,
        oneof: "event"
      }]),
      pJ = ws.makeMessageType("aiserver.v1.DoThisForMeResponse.UpdateStatus", () => [{
        no: 1,
        name: "status",
        kind: "scalar",
        T: 9
      }], {
        localName: "DoThisForMeResponse_UpdateStatus"
      }),
      cJ = ws.makeMessageType("aiserver.v1.DoThisForMeResponseWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: lJ,
        oneof: "response"
      }, {
        no: 2,
        name: "background_task_uuid",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }]),
      uJ = ws.makeMessageType("aiserver.v1.StreamChatToolformerContinueRequest", () => [{
        no: 1,
        name: "toolformer_session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_result",
        kind: "message",
        T: U_
      }]),
      TJ = ws.makeMessageType("aiserver.v1.StreamChatToolformerResponse", () => [{
        no: 1,
        name: "toolformer_session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "output",
        kind: "message",
        T: _J,
        oneof: "response_type"
      }, {
        no: 3,
        name: "tool_action",
        kind: "message",
        T: kJ,
        oneof: "response_type"
      }, {
        no: 4,
        name: "thought",
        kind: "message",
        T: gJ,
        oneof: "response_type"
      }]),
      _J = ws.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Output", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamChatToolformerResponse_Output"
      }),
      gJ = ws.makeMessageType("aiserver.v1.StreamChatToolformerResponse.Thought", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamChatToolformerResponse_Thought"
      }),
      kJ = ws.makeMessageType("aiserver.v1.StreamChatToolformerResponse.ToolAction", () => [{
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
        T: D_
      }, {
        no: 4,
        name: "more_to_come",
        kind: "scalar",
        T: 8
      }], {
        localName: "StreamChatToolformerResponse_ToolAction"
      }),
      hJ = ws.makeMessageType("aiserver.v1.TaskInstruction", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: fJ,
        repeated: !0
      }, {
        no: 3,
        name: "current_file",
        kind: "message",
        T: Di
      }, {
        no: 4,
        name: "repositories",
        kind: "message",
        T: lc,
        repeated: !0
      }, {
        no: 5,
        name: "explicit_context",
        kind: "message",
        T: Yi
      }]),
      fJ = ws.makeMessageType("aiserver.v1.TaskInstruction.CodeChunk", () => [{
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
      vJ = ws.makeMessageType("aiserver.v1.TaskUserMessage", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "attached_code_chunks",
        kind: "message",
        T: EJ,
        repeated: !0
      }]),
      EJ = ws.makeMessageType("aiserver.v1.TaskUserMessage.CodeChunk", () => [{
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
      yJ = ws.makeMessageType("aiserver.v1.PushAiThoughtRequest", () => [{
        no: 1,
        name: "thought",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "cmd_k_debug_info",
        kind: "message",
        T: gi
      }, {
        no: 3,
        name: "automated",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "metadata",
        kind: "message",
        T: SJ,
        opt: !0
      }]),
      SJ = ws.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata", () => [{
        no: 1,
        name: "accepted_hallucinated_function_event",
        kind: "message",
        T: RJ,
        oneof: "event"
      }], {
        localName: "PushAiThoughtRequest_Metadata"
      }),
      RJ = ws.makeMessageType("aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent", () => [{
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
      NJ = ws.makeMessageType("aiserver.v1.PushAiThoughtResponse", []),
      CJ = ws.makeMessageType("aiserver.v1.CheckDoableAsTaskRequest", () => [{
        no: 1,
        name: "model_output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: xi
      }]),
      IJ = ws.makeMessageType("aiserver.v1.CheckDoableAsTaskResponse", () => [{
        no: 1,
        name: "doable_as_task",
        kind: "scalar",
        T: 8
      }]),
      bJ = ws.makeMessageType("aiserver.v1.InterfaceAgentInitRequest", () => [{
        no: 1,
        name: "model_details",
        kind: "message",
        T: xi
      }, {
        no: 2,
        name: "debugging_only_live_mode",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "interface_agent_client_state",
        kind: "message",
        T: tV
      }]),
      wJ = ws.makeMessageType("aiserver.v1.InterfaceAgentInitResponse", () => [{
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
      AJ = ws.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }]),
      OJ = ws.makeMessageType("aiserver.v1.StreamInterfaceAgentStatusResponse", () => [{
        no: 1,
        name: "status",
        kind: "message",
        T: sV
      }]),
      MJ = ws.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusRequest", () => [{
        no: 1,
        name: "interface_agent_client_state",
        kind: "message",
        T: tV
      }]),
      PJ = ws.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponse", () => [{
        no: 1,
        name: "status",
        kind: "message",
        T: sV
      }]),
      DJ = ws.makeMessageType("aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: PJ,
        oneof: "response"
      }, {
        no: 2,
        name: "background_task_uuid",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }]),
      UJ = ws.makeMessageType("aiserver.v1.TaskInitRequest", () => [{
        no: 1,
        name: "instruction",
        kind: "message",
        T: hJ
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: xi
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
      FJ = ws.makeMessageType("aiserver.v1.TaskInitResponse", () => [{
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
      LJ = ws.makeMessageType("aiserver.v1.TaskStreamLogRequest", () => [{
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
      xJ = ws.makeMessageType("aiserver.v1.TaskLogOutput", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      GJ = ws.makeMessageType("aiserver.v1.TaskLogToolAction", () => [{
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
        T: D_
      }]),
      BJ = ws.makeMessageType("aiserver.v1.TaskLogThought", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      qJ = ws.makeMessageType("aiserver.v1.TaskLogToolResult", () => [{
        no: 1,
        name: "tool_result",
        kind: "message",
        T: U_
      }, {
        no: 2,
        name: "action_sequence_number",
        kind: "scalar",
        T: 5
      }]),
      VJ = ws.makeMessageType("aiserver.v1.TaskLogItem", () => [{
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
        T: xJ,
        oneof: "log_item"
      }, {
        no: 4,
        name: "tool_action",
        kind: "message",
        T: GJ,
        oneof: "log_item"
      }, {
        no: 5,
        name: "thought",
        kind: "message",
        T: BJ,
        oneof: "log_item"
      }, {
        no: 6,
        name: "user_message",
        kind: "message",
        T: vJ,
        oneof: "log_item"
      }, {
        no: 7,
        name: "instruction",
        kind: "message",
        T: hJ,
        oneof: "log_item"
      }, {
        no: 8,
        name: "tool_result",
        kind: "message",
        T: qJ,
        oneof: "log_item"
      }]),
      WJ = ws.makeMessageType("aiserver.v1.TaskInfoRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }]),
      HJ = ws.makeMessageType("aiserver.v1.TaskPauseRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }]),
      $J = ws.makeMessageType("aiserver.v1.TaskPauseResponse", []),
      KJ = ws.makeMessageType("aiserver.v1.TaskInfoResponse", () => [{
        no: 1,
        name: "human_readable_title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "task_status",
        kind: "enum",
        T: ws.getEnumType(lV)
      }, {
        no: 3,
        name: "last_log_sequence_number",
        kind: "scalar",
        T: 5
      }]),
      jJ = ws.makeMessageType("aiserver.v1.TaskStreamLogResponse", () => [{
        no: 1,
        name: "streamed_log_item",
        kind: "message",
        T: VJ,
        oneof: "response"
      }, {
        no: 2,
        name: "info_update",
        kind: "message",
        T: YJ,
        oneof: "response"
      }, {
        no: 3,
        name: "initial_task_info",
        kind: "message",
        T: KJ,
        oneof: "response"
      }]),
      YJ = ws.makeMessageType("aiserver.v1.TaskStreamLogResponse.InfoUpdate", () => [{
        no: 1,
        name: "human_readable_title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "task_status",
        kind: "enum",
        T: ws.getEnumType(lV),
        opt: !0
      }], {
        localName: "TaskStreamLogResponse_InfoUpdate"
      }),
      JJ = ws.makeMessageType("aiserver.v1.TaskProvideResultRequest", () => [{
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
        T: U_
      }]),
      zJ = ws.makeMessageType("aiserver.v1.TaskProvideResultResponse", []),
      XJ = ws.makeMessageType("aiserver.v1.TaskSendMessageRequest", () => [{
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "user_message",
        kind: "message",
        T: vJ
      }, {
        no: 3,
        name: "wants_attention_right_now",
        kind: "scalar",
        T: 8
      }]),
      QJ = ws.makeMessageType("aiserver.v1.TaskSendMessageResponse", []),
      ZJ = ws.makeMessageType("aiserver.v1.ReportFeedbackRequest", () => [{
        no: 1,
        name: "feedback",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "feedback_type",
        kind: "enum",
        T: ws.getEnumType(ez)
      }]),
      ez = ws.makeEnum("aiserver.v1.ReportFeedbackRequest.FeedbackType", [{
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
      az = ws.makeMessageType("aiserver.v1.ReportFeedbackResponse", []),
      nz = ws.makeMessageType("aiserver.v1.LogFile", () => [{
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
      tz = ws.makeMessageType("aiserver.v1.BugReportScreenshot", () => [{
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
      sz = ws.makeMessageType("aiserver.v1.BugContext", () => [{
        no: 1,
        name: "screenshots",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "current_file",
        kind: "message",
        T: Di
      }, {
        no: 3,
        name: "conversation",
        kind: "message",
        T: mD,
        repeated: !0
      }, {
        no: 4,
        name: "logs",
        kind: "message",
        T: nz,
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
        T: gi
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
        T: ws.getEnumType(tm),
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
        T: tz,
        repeated: !0
      }, {
        no: 18,
        name: "agent_host_module",
        kind: "message",
        T: oz
      }]),
      oz = ws.makeMessageType("aiserver.v1.BugReportAgentHostModule", () => [{
        no: 1,
        name: "current",
        kind: "message",
        T: rz
      }, {
        no: 2,
        name: "host_lost",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "history",
        kind: "message",
        T: rz,
        repeated: !0
      }]),
      rz = ws.makeMessageType("aiserver.v1.BugReportAgentHostModuleServe", () => [{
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
      iz = ws.makeMessageType("aiserver.v1.ReportBugRequest", () => [{
        no: 1,
        name: "bug",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bug_type",
        kind: "enum",
        T: ws.getEnumType(mz)
      }, {
        no: 3,
        name: "context",
        kind: "message",
        T: sz
      }, {
        no: 4,
        name: "contact_email",
        kind: "scalar",
        T: 9
      }]),
      mz = ws.makeEnum("aiserver.v1.ReportBugRequest.BugType", [{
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
      dz = ws.makeMessageType("aiserver.v1.ReportBugResponse", []),
      lz = ws.makeMessageType("aiserver.v1.FixMarkersRequest", () => [{
        no: 1,
        name: "markers",
        kind: "message",
        T: pz,
        repeated: !0
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: xi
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
      pz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker", () => [{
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
        T: cz,
        repeated: !0
      }, {
        no: 7,
        name: "context_ranges",
        kind: "message",
        T: uz,
        repeated: !0
      }, {
        no: 8,
        name: "ancestor_type_definitions",
        kind: "message",
        T: Tz,
        repeated: !0
      }, {
        no: 9,
        name: "inserted_symbol_types",
        kind: "message",
        T: _z,
        repeated: !0
      }, {
        no: 10,
        name: "quick_fixes",
        kind: "message",
        T: gz,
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
        T: hz,
        repeated: !0
      }, {
        no: 14,
        name: "function_signatures",
        kind: "message",
        T: vz,
        repeated: !0
      }, {
        no: 15,
        name: "snapshot",
        kind: "scalar",
        T: 5
      }], {
        localName: "FixMarkersRequest_Marker"
      }),
      cz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.RelatedInformation", () => [{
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
      uz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ContextRange", () => [{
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
      Tz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.AncestorTypeDefinition", () => [{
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
      _z = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.InsertedSymbolType", () => [{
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
      gz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix", () => [{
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
        T: kz,
        repeated: !0
      }], {
        localName: "FixMarkersRequest_Marker_QuickFix"
      }),
      kz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.QuickFix.Edit", () => [{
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
      hz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation", () => [{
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
        T: fz,
        repeated: !0
      }, {
        no: 6,
        name: "detail",
        kind: "scalar",
        T: 9
      }], {
        localName: "FixMarkersRequest_Marker_ClassInformation"
      }),
      fz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.ClassInformation.Constructor", () => [{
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
      vz = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature", () => [{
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
        T: Ez,
        repeated: !0
      }], {
        localName: "FixMarkersRequest_Marker_FunctionSignature"
      }),
      Ez = ws.makeMessageType("aiserver.v1.FixMarkersRequest.Marker.FunctionSignature.FunctionParameter", () => [{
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
      yz = ws.makeMessageType("aiserver.v1.FixMarkersResponse", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "changes",
        kind: "message",
        T: Sz,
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
      Sz = ws.makeMessageType("aiserver.v1.FixMarkersResponse.Change", () => [{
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
      Rz = ws.makeMessageType("aiserver.v1.StreamLintRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: Di
      }, {
        no: 2,
        name: "conversation",
        kind: "message",
        T: mD,
        repeated: !0
      }, {
        no: 3,
        name: "repositories",
        kind: "message",
        T: lc,
        repeated: !0
      }, {
        no: 4,
        name: "explicit_context",
        kind: "message",
        T: Yi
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
        T: Ri,
        repeated: !0
      }, {
        no: 9,
        name: "model_details",
        kind: "message",
        T: xi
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
      Nz = ws.makeMessageType("aiserver.v1.ReportGroundTruthCandidateRequest", () => [{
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
        T: ws.getEnumType(ni)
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
        T: Ei
      }, {
        no: 7,
        name: "lines_above_and_below",
        kind: "scalar",
        T: 5
      }]),
      Cz = ws.makeMessageType("aiserver.v1.ReportGroundTruthCandidateResponse", []),
      Iz = ws.makeMessageType("aiserver.v1.ReportCmdKFateRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fate",
        kind: "enum",
        T: ws.getEnumType(bz)
      }]),
      bz = ws.makeEnum("aiserver.v1.ReportCmdKFateRequest.Fate", [{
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
      wz = ws.makeMessageType("aiserver.v1.ReportCmdKFateResponse", []),
      Az = ws.makeMessageType("aiserver.v1.GetFilesForComposerRequest", () => [{
        no: 1,
        name: "conversation",
        kind: "message",
        T: mD,
        repeated: !0
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: Di,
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
        T: w$,
        oneof: "context_results"
      }, {
        no: 5,
        name: "code_search_results",
        kind: "message",
        T: A$,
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
        T: xi
      }]),
      Oz = ws.makeMessageType("aiserver.v1.GetFilesForComposerResponse", () => [{
        no: 1,
        name: "relative_workspace_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Mz = ws.makeMessageType("aiserver.v1.ComposerEnhancerClientMessage", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: Dz,
        oneof: "message"
      }, {
        no: 2,
        name: "tool_result",
        kind: "message",
        T: Lz,
        oneof: "message"
      }]),
      Pz = ws.makeMessageType("aiserver.v1.ComposerEnhancerServerMessage", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: Uz,
        oneof: "message"
      }, {
        no: 2,
        name: "tool_call",
        kind: "message",
        T: Fz,
        oneof: "message"
      }]),
      Dz = ws.makeMessageType("aiserver.v1.ComposerEnhancerRequest", () => [{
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
      Uz = ws.makeMessageType("aiserver.v1.ComposerEnhancerResponse", () => [{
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