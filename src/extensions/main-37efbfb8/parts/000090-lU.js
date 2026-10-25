lU = ws.makeMessageType("aiserver.v1.BugLocation", () => [{
        no: 1,
        name: "file",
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
        name: "code_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      pU = ws.makeMessageType("aiserver.v1.BugReport", () => [{
        no: 1,
        name: "locations",
        kind: "message",
        T: lU,
        repeated: !0
      }, {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }, {
        no: 5,
        name: "category",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "severity",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "rationale",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "triggered_by_rule_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "model_confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }]),
      cU = ws.makeMessageType("aiserver.v1.BugReports", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: pU,
        repeated: !0
      }]),
      uU = ws.makeMessageType("aiserver.v1.StreamBugBotRequest", () => [{
        no: 1,
        name: "git_diff",
        kind: "message",
        T: pi
      }, {
        no: 13,
        name: "context_files",
        kind: "message",
        T: Ri,
        repeated: !0
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: xi
      }, {
        no: 3,
        name: "user_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "bug_detection_guidelines",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "iterations",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 12,
        name: "unified_context_lines",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "in_background_subsidized",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "price_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "has_telemetry",
        kind: "scalar",
        T: 8
      }, {
        no: 10,
        name: "constrain_to_file",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "constrain_to_range",
        kind: "message",
        T: TU,
        opt: !0
      }, {
        no: 14,
        name: "deep_review",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      TU = ws.makeMessageType("aiserver.v1.StreamBugBotRequest.Range", () => [{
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
        localName: "StreamBugBotRequest_Range"
      }),
      _U = ws.makeMessageType("agent.v1.WriteArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "return_file_content_after_write",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "file_bytes",
        kind: "scalar",
        T: 12
      }, {
        no: 6,
        name: "encoding_hint",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      gU = ws.makeMessageType("agent.v1.WriteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: kU,
        oneof: "result"
      }, {
        no: 3,
        name: "permission_denied",
        kind: "message",
        T: hU,
        oneof: "result"
      }, {
        no: 4,
        name: "no_space",
        kind: "message",
        T: fU,
        oneof: "result"
      }, {
        no: 5,
        name: "error",
        kind: "message",
        T: vU,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: EU,
        oneof: "result"
      }]),
      kU = ws.makeMessageType("agent.v1.WriteSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lines_created",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "file_size",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "file_content_after_write",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      hU = ws.makeMessageType("agent.v1.WritePermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "operation",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]),
      fU = ws.makeMessageType("agent.v1.WriteNoSpace", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      vU = ws.makeMessageType("agent.v1.WriteError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      EU = ws.makeMessageType("agent.v1.WriteRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      yU = ws.makeMessageType("agent.v1.ReadArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "limit",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 6,
        name: "encoding_hint",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "digest_only",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      SU = ws.makeMessageType("agent.v1.ReadResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: RU,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: NU,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: CU,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: IU,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: bU,
        oneof: "result"
      }, {
        no: 6,
        name: "invalid_file",
        kind: "message",
        T: wU,
        oneof: "result"
      }]),
      RU = ws.makeMessageType("agent.v1.ReadSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9,
        oneof: "output"
      }, {
        no: 5,
        name: "data",
        kind: "scalar",
        T: 12,
        oneof: "output"
      }, {
        no: 3,
        name: "total_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "file_size",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "output_blob_id",
        kind: "scalar",
        T: 12,
        opt: !0
      }, {
        no: 8,
        name: "range_applied",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "sha256",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "size_bytes",
        kind: "scalar",
        T: 3,
        opt: !0
      }]),
      NU = ws.makeMessageType("agent.v1.ReadError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      CU = ws.makeMessageType("agent.v1.ReadRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      IU = ws.makeMessageType("agent.v1.ReadFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      bU = ws.makeMessageType("agent.v1.ReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      wU = ws.makeMessageType("agent.v1.ReadInvalidFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      AU = ws.makeEnum("agent.v1.ForceBackgroundSubagentStatus", [{
        no: 0,
        name: "FORCE_BACKGROUND_SUBAGENT_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "FORCE_BACKGROUND_SUBAGENT_STATUS_ACCEPTED",
        localName: "ACCEPTED"
      }, {
        no: 2,
        name: "FORCE_BACKGROUND_SUBAGENT_STATUS_NOT_FOUND",
        localName: "NOT_FOUND"
      }]),
      OU = ws.makeMessageType("agent.v1.SubagentArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "subagent_type",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "model_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "readonly",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "resume_agent_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "run_in_background",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 8,
        name: "continuation_config",
        kind: "message",
        T: MU
      }, {
        no: 9,
        name: "parent_conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "api_key_credentials",
        kind: "message",
        T: MA,
        oneof: "credentials"
      }, {
        no: 11,
        name: "azure_credentials",
        kind: "message",
        T: PA,
        oneof: "credentials"
      }, {
        no: 12,
        name: "bedrock_credentials",
        kind: "message",
        T: DA,
        oneof: "credentials"
      }, {
        no: 13,
        name: "interrupt",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 14,
        name: "mode",
        kind: "enum",
        T: ws.getEnumType(jc)
      }, {
        no: 15,
        name: "fork_agent_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "root_parent_conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 17,
        name: "selected_context",
        kind: "message",
        T: yA,
        opt: !0
      }, {
        no: 18,
        name: "direct_meta_parent_child_subagent",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 19,
        name: "environment",
        kind: "enum",
        T: ws.getEnumType(Hc)
      }, {
        no: 20,
        name: "cloud_base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 21,
        name: "model_parameters",
        kind: "message",
        T: FA,
        repeated: !0
      }]),
      MU = ws.makeMessageType("agent.v1.ClientContinuationConfig", () => [{
        no: 1,
        name: "idle_threshold",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "max_loops",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "nudge_message",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "escape_message_template",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "collect_background_children",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "children_completed_message_template",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "continuation_round_delay_ms",
        kind: "scalar",
        T: 5
      }]),
      PU = ws.makeMessageType("agent.v1.SubagentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: BU,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qU,
        oneof: "result"
      }]),
      DU = ws.makeMessageType("agent.v1.SubagentAwaitArgs", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timeout_ms",
        kind: "scalar",
        T: 13
      }]),
      UU = ws.makeMessageType("agent.v1.SubagentAwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: FU,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: LU,
        oneof: "result"
      }, {
        no: 3,
        name: "not_found",
        kind: "message",
        T: xU,
        oneof: "result"
      }, {
        no: 4,
        name: "error",
        kind: "message",
        T: GU,
        oneof: "result"
      }]),
      FU = ws.makeMessageType("agent.v1.SubagentAwaitComplete", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "transcript_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "tool_call_count",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "final_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      LU = ws.makeMessageType("agent.v1.SubagentAwaitStillRunning", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "transcript_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      xU = ws.makeMessageType("agent.v1.SubagentAwaitNotFound", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }]),
      GU = ws.makeMessageType("agent.v1.SubagentAwaitError", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      BU = ws.makeMessageType("agent.v1.SubagentSuccess", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "final_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "tool_call_count",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "background_reason",
        kind: "enum",
        T: ws.getEnumType($c)
      }, {
        no: 5,
        name: "transcript_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      qU = ws.makeMessageType("agent.v1.SubagentError", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      VU = ws.makeMessageType("agent.v1.ForceBackgroundSubagentArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]),
      WU = ws.makeMessageType("agent.v1.ForceBackgroundSubagentResult", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(AU)
      }]),
      HU = ws.makeEnum("agent.v1.SmartModeClassifierDecision", [{
        no: 0,
        name: "SMART_MODE_CLASSIFIER_DECISION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SMART_MODE_CLASSIFIER_DECISION_ALLOW",
        localName: "ALLOW"
      }, {
        no: 2,
        name: "SMART_MODE_CLASSIFIER_DECISION_BLOCK",
        localName: "BLOCK"
      }]),
      $U = ws.makeEnum("agent.v1.SmartModeClassifierRuleEffect", [{
        no: 0,
        name: "SMART_MODE_CLASSIFIER_RULE_EFFECT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SMART_MODE_CLASSIFIER_RULE_EFFECT_ALLOW",
        localName: "ALLOW"
      }, {
        no: 2,
        name: "SMART_MODE_CLASSIFIER_RULE_EFFECT_ASK_FIRST",
        localName: "ASK_FIRST"
      }]),
      KU = ws.makeEnum("agent.v1.SmartModeClassifierRuleSource", [{
        no: 0,
        name: "SMART_MODE_CLASSIFIER_RULE_SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SMART_MODE_CLASSIFIER_RULE_SOURCE_CUSTOM_RULE",
        localName: "CUSTOM_RULE"
      }, {
        no: 2,
        name: "SMART_MODE_CLASSIFIER_RULE_SOURCE_TEAM_RULE",
        localName: "TEAM_RULE"
      }]),
      jU = ws.makeMessageType("agent.v1.SmartModeClassifierConversationMessage", () => [{
        no: 1,
        name: "role",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "position",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      YU = ws.makeMessageType("agent.v1.SmartModeClassifierArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "parent_conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "target",
        kind: "message",
        T: JU
      }, {
        no: 4,
        name: "conversation_context",
        kind: "message",
        T: jU,
        repeated: !0
      }]),
      JU = ws.makeMessageType("agent.v1.SmartModeRiskTarget", () => [{
        no: 1,
        name: "action",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "arguments",
        kind: "message",
        T: gr
      }]),
      zU = ws.makeMessageType("agent.v1.SmartModeClassifierResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: XU,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: ZU,
        oneof: "result"
      }]),
      XU = ws.makeMessageType("agent.v1.SmartModeClassifierSuccess", () => [{
        no: 1,
        name: "decision",
        kind: "enum",
        T: ws.getEnumType(HU)
      }, {
        no: 2,
        name: "block_reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "proposed_allow_rule",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "applied_rules",
        kind: "message",
        T: QU,
        repeated: !0
      }, {
        no: 5,
        name: "proposed_allow_rule_replaces",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      QU = ws.makeMessageType("agent.v1.SmartModeClassifierAppliedRule", () => [{
        no: 1,
        name: "effect",
        kind: "enum",
        T: ws.getEnumType($U)
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(KU)
      }]),
      ZU = ws.makeMessageType("agent.v1.SmartModeClassifierError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      eF = ws.makeMessageType("agent.v1.CanvasDiagnosticsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]),
      aF = ws.makeMessageType("agent.v1.CanvasDiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: tF,
        oneof: "result"
      }, {
        no: 3,
        name: "canvas_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "save_state",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "save_detail",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      nF = ws.makeMessageType("agent.v1.CanvasDiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: fE,
        repeated: !0
      }]),
      tF = ws.makeMessageType("agent.v1.CanvasDiagnosticsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      sF = ws.makeMessageType("agent.v1.ShellAllowlistPrecheckArgs", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "parsing_result",
        kind: "message",
        T: Ym
      }, {
        no: 4,
        name: "classifier_result",
        kind: "message",
        T: Qm,
        opt: !0
      }, {
        no: 5,
        name: "tool_call_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      oF = ws.makeMessageType("agent.v1.ShellAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]),
      rF = ws.makeMessageType("agent.v1.McpAllowlistPrecheckArgs", () => [{
        no: 1,
        name: "provider_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "annotations_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      iF = ws.makeMessageType("agent.v1.McpAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]),
      mF = ws.makeMessageType("agent.v1.WebFetchAllowlistPrecheckArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      dF = ws.makeMessageType("agent.v1.WebFetchAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]),
      lF = ws.makeMessageType("agent.v1.PiReadExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      pF = ws.makeMessageType("agent.v1.PiReadExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: uF,
        oneof: "result"
      }]),
      cF = ws.makeMessageType("agent.v1.PiReadExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }]),
      uF = ws.makeMessageType("agent.v1.PiReadExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      TF = ws.makeMessageType("agent.v1.PiBashExecArgs", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timeout",
        kind: "scalar",
        T: 1,
        opt: !0
      }]),
      _F = ws.makeMessageType("agent.v1.PiBashExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: gF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: kF,
        oneof: "result"
      }]),
      gF = ws.makeMessageType("agent.v1.PiBashExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      kF = ws.makeMessageType("agent.v1.PiBashExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      hF = ws.makeMessageType("agent.v1.PiEditExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: QN,
        repeated: !0
      }]),
      fF = ws.makeMessageType("agent.v1.PiEditExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: vF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: EF,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: yF,
        oneof: "result"
      }]),
      vF = ws.makeMessageType("agent.v1.PiEditExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diff",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "patch",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "first_changed_line",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      EF = ws.makeMessageType("agent.v1.PiEditExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      yF = ws.makeMessageType("agent.v1.PiEditExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      SF = ws.makeMessageType("agent.v1.PiWriteExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]),
      RF = ws.makeMessageType("agent.v1.PiWriteExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: NF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: CF,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: IF,
        oneof: "result"
      }]),
      NF = ws.makeMessageType("agent.v1.PiWriteExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]),
      CF = ws.makeMessageType("agent.v1.PiWriteExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      IF = ws.makeMessageType("agent.v1.PiWriteExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      bF = ws.makeMessageType("agent.v1.PiGrepExecArgs", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "glob",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "ignore_case",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "literal",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "context",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      wF = ws.makeMessageType("agent.v1.PiGrepExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: AF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: OF,
        oneof: "result"
      }]),
      AF = ws.makeMessageType("agent.v1.PiGrepExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "match_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 4,
        name: "lines_truncated",
        kind: "scalar",
        T: 8
      }]),
      OF = ws.makeMessageType("agent.v1.PiGrepExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      MF = ws.makeMessageType("agent.v1.PiFindExecArgs", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      PF = ws.makeMessageType("agent.v1.PiFindExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: DF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: UF,
        oneof: "result"
      }]),
      DF = ws.makeMessageType("agent.v1.PiFindExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      UF = ws.makeMessageType("agent.v1.PiFindExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      FF = ws.makeMessageType("agent.v1.PiLsExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      LF = ws.makeMessageType("agent.v1.PiLsExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: xF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: GF,
        oneof: "result"
      }]),
      xF = ws.makeMessageType("agent.v1.PiLsExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      GF = ws.makeMessageType("agent.v1.PiLsExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      BF = ws.makeMessageType("agent.v1.AgentStoreConflictCursor", () => [{
        no: 1,
        name: "journal_epoch",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "seq",
        kind: "scalar",
        T: 4
      }, {
        no: 3,
        name: "last_event_id",
        kind: "scalar",
        T: 9
      }]),
      qF = ws.makeMessageType("agent.v1.AgentStoreConflictArgs", () => [{
        no: 1,
        name: "cursor",
        kind: "message",
        T: BF,
        opt: !0
      }, {
        no: 2,
        name: "advance",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "include_quota_notices",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      VF = ws.makeMessageType("agent.v1.AgentStoreConflictEvent", () => [{
        no: 1,
        name: "v",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "event_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "journal_epoch",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "seq",
        kind: "scalar",
        T: 4
      }, {
        no: 5,
        name: "ts_ms",
        kind: "scalar",
        T: 4
      }, {
        no: 6,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "store_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "original_rel_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "conflict_rel_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "original_abs_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "conflict_abs_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "preserved_bytes",
        kind: "scalar",
        T: 4,
        opt: !0
      }, {
        no: 13,
        name: "scope_kind",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "limit_bytes",
        kind: "scalar",
        T: 4,
        opt: !0
      }, {
        no: 15,
        name: "usage_bytes",
        kind: "scalar",
        T: 4,
        opt: !0
      }]),
      WF = ws.makeMessageType("agent.v1.AgentStoreConflictResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: HF,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $F,
        oneof: "result"
      }]),
      HF = ws.makeMessageType("agent.v1.AgentStoreConflictSuccess", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: VF,
        repeated: !0
      }, {
        no: 2,
        name: "next_cursor",
        kind: "message",
        T: BF
      }, {
        no: 3,
        name: "gap",
        kind: "scalar",
        T: 8
      }]),
      $F = ws.makeMessageType("agent.v1.AgentStoreConflictError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }])