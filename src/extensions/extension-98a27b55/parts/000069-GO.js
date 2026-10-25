GO = Uu.makeMessageType("aiserver.v1.BugLocation", () => [{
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
      qO = Uu.makeMessageType("aiserver.v1.BugReport", () => [{
        no: 1,
        name: "locations",
        kind: "message",
        T: GO,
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
      jO = Uu.makeMessageType("aiserver.v1.BugReports", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: qO,
        repeated: !0
      }]),
      $O = Uu.makeMessageType("aiserver.v1.StreamBugBotRequest", () => [{
        no: 1,
        name: "git_diff",
        kind: "message",
        T: k_
      }, {
        no: 13,
        name: "context_files",
        kind: "message",
        T: O_,
        repeated: !0
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Y_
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
        T: YO,
        opt: !0
      }, {
        no: 14,
        name: "deep_review",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      YO = Uu.makeMessageType("aiserver.v1.StreamBugBotRequest.Range", () => [{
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
      VO = Uu.makeMessageType("agent.v1.WriteArgs", () => [{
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
      JO = Uu.makeMessageType("agent.v1.WriteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: KO,
        oneof: "result"
      }, {
        no: 3,
        name: "permission_denied",
        kind: "message",
        T: WO,
        oneof: "result"
      }, {
        no: 4,
        name: "no_space",
        kind: "message",
        T: HO,
        oneof: "result"
      }, {
        no: 5,
        name: "error",
        kind: "message",
        T: zO,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: ZO,
        oneof: "result"
      }]),
      KO = Uu.makeMessageType("agent.v1.WriteSuccess", () => [{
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
      WO = Uu.makeMessageType("agent.v1.WritePermissionDenied", () => [{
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
      HO = Uu.makeMessageType("agent.v1.WriteNoSpace", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      zO = Uu.makeMessageType("agent.v1.WriteError", () => [{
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
      ZO = Uu.makeMessageType("agent.v1.WriteRejected", () => [{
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
      XO = Uu.makeMessageType("agent.v1.ReadArgs", () => [{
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
      QO = Uu.makeMessageType("agent.v1.ReadResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: eM,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: nM,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: aM,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: tM,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: sM,
        oneof: "result"
      }, {
        no: 6,
        name: "invalid_file",
        kind: "message",
        T: oM,
        oneof: "result"
      }]),
      eM = Uu.makeMessageType("agent.v1.ReadSuccess", () => [{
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
      nM = Uu.makeMessageType("agent.v1.ReadError", () => [{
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
      aM = Uu.makeMessageType("agent.v1.ReadRejected", () => [{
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
      tM = Uu.makeMessageType("agent.v1.ReadFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      sM = Uu.makeMessageType("agent.v1.ReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      oM = Uu.makeMessageType("agent.v1.ReadInvalidFile", () => [{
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
      rM = Uu.makeEnum("agent.v1.ForceBackgroundSubagentStatus", [{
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
      iM = Uu.makeMessageType("agent.v1.SubagentArgs", () => [{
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
        T: mM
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
        T: qb,
        oneof: "credentials"
      }, {
        no: 11,
        name: "azure_credentials",
        kind: "message",
        T: jb,
        oneof: "credentials"
      }, {
        no: 12,
        name: "bedrock_credentials",
        kind: "message",
        T: $b,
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
        T: Uu.getEnumType(Kf)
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
        T: Mb,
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
        T: Uu.getEnumType(Vf)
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
        T: Vb,
        repeated: !0
      }]),
      mM = Uu.makeMessageType("agent.v1.ClientContinuationConfig", () => [{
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
      lM = Uu.makeMessageType("agent.v1.SubagentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: gM,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: kM,
        oneof: "result"
      }]),
      cM = Uu.makeMessageType("agent.v1.SubagentAwaitArgs", () => [{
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
      dM = Uu.makeMessageType("agent.v1.SubagentAwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: uM,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: pM,
        oneof: "result"
      }, {
        no: 3,
        name: "not_found",
        kind: "message",
        T: TM,
        oneof: "result"
      }, {
        no: 4,
        name: "error",
        kind: "message",
        T: _M,
        oneof: "result"
      }]),
      uM = Uu.makeMessageType("agent.v1.SubagentAwaitComplete", () => [{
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
      pM = Uu.makeMessageType("agent.v1.SubagentAwaitStillRunning", () => [{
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
      TM = Uu.makeMessageType("agent.v1.SubagentAwaitNotFound", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }]),
      _M = Uu.makeMessageType("agent.v1.SubagentAwaitError", () => [{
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
      gM = Uu.makeMessageType("agent.v1.SubagentSuccess", () => [{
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
        T: Uu.getEnumType(Jf)
      }, {
        no: 5,
        name: "transcript_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      kM = Uu.makeMessageType("agent.v1.SubagentError", () => [{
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
      fM = Uu.makeMessageType("agent.v1.ForceBackgroundSubagentArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]),
      hM = Uu.makeMessageType("agent.v1.ForceBackgroundSubagentResult", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: Uu.getEnumType(rM)
      }]),
      vM = Uu.makeEnum("agent.v1.SmartModeClassifierDecision", [{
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
      yM = Uu.makeEnum("agent.v1.SmartModeClassifierRuleEffect", [{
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
      EM = Uu.makeEnum("agent.v1.SmartModeClassifierRuleSource", [{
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
      SM = Uu.makeMessageType("agent.v1.SmartModeClassifierConversationMessage", () => [{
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
      NM = Uu.makeMessageType("agent.v1.SmartModeClassifierArgs", () => [{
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
        T: IM
      }, {
        no: 4,
        name: "conversation_context",
        kind: "message",
        T: SM,
        repeated: !0
      }]),
      IM = Uu.makeMessageType("agent.v1.SmartModeRiskTarget", () => [{
        no: 1,
        name: "action",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "arguments",
        kind: "message",
        T: ET
      }]),
      RM = Uu.makeMessageType("agent.v1.SmartModeClassifierResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: wM,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: CM,
        oneof: "result"
      }]),
      wM = Uu.makeMessageType("agent.v1.SmartModeClassifierSuccess", () => [{
        no: 1,
        name: "decision",
        kind: "enum",
        T: Uu.getEnumType(vM)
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
        T: bM,
        repeated: !0
      }, {
        no: 5,
        name: "proposed_allow_rule_replaces",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      bM = Uu.makeMessageType("agent.v1.SmartModeClassifierAppliedRule", () => [{
        no: 1,
        name: "effect",
        kind: "enum",
        T: Uu.getEnumType(yM)
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "enum",
        T: Uu.getEnumType(EM)
      }]),
      CM = Uu.makeMessageType("agent.v1.SmartModeClassifierError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      OM = Uu.makeMessageType("agent.v1.CanvasDiagnosticsArgs", () => [{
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
      MM = Uu.makeMessageType("agent.v1.CanvasDiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: PM,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: AM,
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
      PM = Uu.makeMessageType("agent.v1.CanvasDiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: EI,
        repeated: !0
      }]),
      AM = Uu.makeMessageType("agent.v1.CanvasDiagnosticsError", () => [{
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
      DM = Uu.makeMessageType("agent.v1.ShellAllowlistPrecheckArgs", () => [{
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
        T: Lg
      }, {
        no: 4,
        name: "classifier_result",
        kind: "message",
        T: jg,
        opt: !0
      }, {
        no: 5,
        name: "tool_call_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      xM = Uu.makeMessageType("agent.v1.ShellAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]),
      UM = Uu.makeMessageType("agent.v1.McpAllowlistPrecheckArgs", () => [{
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
      FM = Uu.makeMessageType("agent.v1.McpAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]),
      LM = Uu.makeMessageType("agent.v1.WebFetchAllowlistPrecheckArgs", () => [{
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
      BM = Uu.makeMessageType("agent.v1.WebFetchAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]),
      GM = Uu.makeMessageType("agent.v1.PiReadExecArgs", () => [{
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
      qM = Uu.makeMessageType("agent.v1.PiReadExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: jM,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $M,
        oneof: "result"
      }]),
      jM = Uu.makeMessageType("agent.v1.PiReadExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ZR,
        opt: !0
      }]),
      $M = Uu.makeMessageType("agent.v1.PiReadExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      YM = Uu.makeMessageType("agent.v1.PiBashExecArgs", () => [{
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
      VM = Uu.makeMessageType("agent.v1.PiBashExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: JM,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: KM,
        oneof: "result"
      }]),
      JM = Uu.makeMessageType("agent.v1.PiBashExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ZR,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      KM = Uu.makeMessageType("agent.v1.PiBashExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ZR,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      WM = Uu.makeMessageType("agent.v1.PiEditExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: XR,
        repeated: !0
      }]),
      HM = Uu.makeMessageType("agent.v1.PiEditExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: zM,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: ZM,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: XM,
        oneof: "result"
      }]),
      zM = Uu.makeMessageType("agent.v1.PiEditExecSuccess", () => [{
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
      ZM = Uu.makeMessageType("agent.v1.PiEditExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      XM = Uu.makeMessageType("agent.v1.PiEditExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      QM = Uu.makeMessageType("agent.v1.PiWriteExecArgs", () => [{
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
      eP = Uu.makeMessageType("agent.v1.PiWriteExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nP,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: aP,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: tP,
        oneof: "result"
      }]),
      nP = Uu.makeMessageType("agent.v1.PiWriteExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]),
      aP = Uu.makeMessageType("agent.v1.PiWriteExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      tP = Uu.makeMessageType("agent.v1.PiWriteExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      sP = Uu.makeMessageType("agent.v1.PiGrepExecArgs", () => [{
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
      oP = Uu.makeMessageType("agent.v1.PiGrepExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rP,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: iP,
        oneof: "result"
      }]),
      rP = Uu.makeMessageType("agent.v1.PiGrepExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ZR,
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
      iP = Uu.makeMessageType("agent.v1.PiGrepExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      mP = Uu.makeMessageType("agent.v1.PiFindExecArgs", () => [{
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
      lP = Uu.makeMessageType("agent.v1.PiFindExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cP,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: dP,
        oneof: "result"
      }]),
      cP = Uu.makeMessageType("agent.v1.PiFindExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ZR,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      dP = Uu.makeMessageType("agent.v1.PiFindExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      uP = Uu.makeMessageType("agent.v1.PiLsExecArgs", () => [{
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
      pP = Uu.makeMessageType("agent.v1.PiLsExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: TP,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: _P,
        oneof: "result"
      }]),
      TP = Uu.makeMessageType("agent.v1.PiLsExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ZR,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      _P = Uu.makeMessageType("agent.v1.PiLsExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      gP = Uu.makeMessageType("agent.v1.AgentStoreConflictCursor", () => [{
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
      kP = Uu.makeMessageType("agent.v1.AgentStoreConflictArgs", () => [{
        no: 1,
        name: "cursor",
        kind: "message",
        T: gP,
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
      fP = Uu.makeMessageType("agent.v1.AgentStoreConflictEvent", () => [{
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
      hP = Uu.makeMessageType("agent.v1.AgentStoreConflictResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: vP,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: yP,
        oneof: "result"
      }]),
      vP = Uu.makeMessageType("agent.v1.AgentStoreConflictSuccess", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: fP,
        repeated: !0
      }, {
        no: 2,
        name: "next_cursor",
        kind: "message",
        T: gP
      }, {
        no: 3,
        name: "gap",
        kind: "scalar",
        T: 8
      }]),
      yP = Uu.makeMessageType("agent.v1.AgentStoreConflictError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }])