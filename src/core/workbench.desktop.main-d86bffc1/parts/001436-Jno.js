Jno = W({
    "write_exec_pb.js"() {
      "use strict";

      I(), yi(), Qno = S.makeMessageType("agent.v1.WriteArgs", () => [{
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
      }]), _qu = S.makeMessageType("agent.v1.WriteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: bqu,
        oneof: "result"
      }, {
        no: 3,
        name: "permission_denied",
        kind: "message",
        T: yqu,
        oneof: "result"
      }, {
        no: 4,
        name: "no_space",
        kind: "message",
        T: Squ,
        oneof: "result"
      }, {
        no: 5,
        name: "error",
        kind: "message",
        T: kqu,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: wqu,
        oneof: "result"
      }]), bqu = S.makeMessageType("agent.v1.WriteSuccess", () => [{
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
      }]), yqu = S.makeMessageType("agent.v1.WritePermissionDenied", () => [{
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
      }]), Squ = S.makeMessageType("agent.v1.WriteNoSpace", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), kqu = S.makeMessageType("agent.v1.WriteError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), wqu = S.makeMessageType("agent.v1.WriteRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  y2n,
  vtt,
  YGt,
  Cqu,
  Tqu,
  Equ,
  eio,
  Iqu,
  S2n = W({
    "read_exec_pb.js"() {
      "use strict";

      I(), yi(), y2n = S.makeMessageType("agent.v1.ReadArgs", () => [{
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
      }]), vtt = S.makeMessageType("agent.v1.ReadResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: YGt,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Cqu,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Tqu,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: Equ,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: eio,
        oneof: "result"
      }, {
        no: 6,
        name: "invalid_file",
        kind: "message",
        T: Iqu,
        oneof: "result"
      }]), YGt = S.makeMessageType("agent.v1.ReadSuccess", () => [{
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
      }]), Cqu = S.makeMessageType("agent.v1.ReadError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Tqu = S.makeMessageType("agent.v1.ReadRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Equ = S.makeMessageType("agent.v1.ReadFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), eio = S.makeMessageType("agent.v1.ReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), Iqu = S.makeMessageType("agent.v1.ReadInvalidFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Vwt,
  _tt,
  xqu,
  btt,
  tio,
  ytt,
  nio,
  iio,
  rio,
  k2n,
  bji,
  XGt,
  yji,
  Sji,
  Stt = W({
    "subagent_exec_pb.js"() {
      "use strict";

      I(), yi(), Dq(), Eq(), PG(), Vwt = S.makeEnum("agent.v1.ForceBackgroundSubagentStatus", [{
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
      }]), _tt = S.makeMessageType("agent.v1.SubagentArgs", () => [{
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
        T: xqu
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
        T: A8e,
        oneof: "credentials"
      }, {
        no: 11,
        name: "azure_credentials",
        kind: "message",
        T: R8e,
        oneof: "credentials"
      }, {
        no: 12,
        name: "bedrock_credentials",
        kind: "message",
        T: M8e,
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
        T: S.getEnumType(gDn)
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
        T: Ste,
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
        T: S.getEnumType(coe)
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
        T: NM,
        repeated: !0
      }]), xqu = S.makeMessageType("agent.v1.ClientContinuationConfig", () => [{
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
      }]), btt = S.makeMessageType("agent.v1.SubagentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: bji,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: XGt,
        oneof: "result"
      }]), tio = S.makeMessageType("agent.v1.SubagentAwaitArgs", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timeout_ms",
        kind: "scalar",
        T: 13
      }]), ytt = S.makeMessageType("agent.v1.SubagentAwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: nio,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: iio,
        oneof: "result"
      }, {
        no: 3,
        name: "not_found",
        kind: "message",
        T: rio,
        oneof: "result"
      }, {
        no: 4,
        name: "error",
        kind: "message",
        T: k2n,
        oneof: "result"
      }]), nio = S.makeMessageType("agent.v1.SubagentAwaitComplete", () => [{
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
      }]), iio = S.makeMessageType("agent.v1.SubagentAwaitStillRunning", () => [{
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
      }]), rio = S.makeMessageType("agent.v1.SubagentAwaitNotFound", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }]), k2n = S.makeMessageType("agent.v1.SubagentAwaitError", () => [{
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
      }]), bji = S.makeMessageType("agent.v1.SubagentSuccess", () => [{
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
        T: S.getEnumType(ebe)
      }, {
        no: 5,
        name: "transcript_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), XGt = S.makeMessageType("agent.v1.SubagentError", () => [{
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
      }]), yji = S.makeMessageType("agent.v1.ForceBackgroundSubagentArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Sji = S.makeMessageType("agent.v1.ForceBackgroundSubagentResult", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: S.getEnumType(Vwt)
      }]);
    }
  }),
  Aqu,
  Rqu,
  Mqu,
  Dqu,
  kji,
  Pqu,
  wji,
  Lqu,
  Nqu,
  Oqu,
  Cji = W({
    "smart_mode_classifier_exec_pb.js"() {
      "use strict";

      I(), yi(), Aqu = S.makeEnum("agent.v1.SmartModeClassifierDecision", [{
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
      }]), Rqu = S.makeEnum("agent.v1.SmartModeClassifierRuleEffect", [{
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
      }]), Mqu = S.makeEnum("agent.v1.SmartModeClassifierRuleSource", [{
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
      }]), Dqu = S.makeMessageType("agent.v1.SmartModeClassifierConversationMessage", () => [{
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
      }]), kji = S.makeMessageType("agent.v1.SmartModeClassifierArgs", () => [{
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
        T: Pqu
      }, {
        no: 4,
        name: "conversation_context",
        kind: "message",
        T: Dqu,
        repeated: !0
      }]), Pqu = S.makeMessageType("agent.v1.SmartModeRiskTarget", () => [{
        no: 1,
        name: "action",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "arguments",
        kind: "message",
        T: rd
      }]), wji = S.makeMessageType("agent.v1.SmartModeClassifierResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Lqu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Oqu,
        oneof: "result"
      }]), Lqu = S.makeMessageType("agent.v1.SmartModeClassifierSuccess", () => [{
        no: 1,
        name: "decision",
        kind: "enum",
        T: S.getEnumType(Aqu)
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
        T: Nqu,
        repeated: !0
      }, {
        no: 5,
        name: "proposed_allow_rule_replaces",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Nqu = S.makeMessageType("agent.v1.SmartModeClassifierAppliedRule", () => [{
        no: 1,
        name: "effect",
        kind: "enum",
        T: S.getEnumType(Rqu)
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "enum",
        T: S.getEnumType(Mqu)
      }]), Oqu = S.makeMessageType("agent.v1.SmartModeClassifierError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  sio,
  oio,
  Fqu,
  Bqu,
  Uqu = W({
    "canvas_diagnostics_exec_pb.js"() {
      "use strict";

      I(), yi(), Iwt(), sio = S.makeMessageType("agent.v1.CanvasDiagnosticsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), oio = S.makeMessageType("agent.v1.CanvasDiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Fqu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Bqu,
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
      }]), Fqu = S.makeMessageType("agent.v1.CanvasDiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: JWi,
        repeated: !0
      }]), Bqu = S.makeMessageType("agent.v1.CanvasDiagnosticsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  $qu,
  Hqu,
  Wqu = W({
    "shell_allowlist_precheck_exec_pb.js"() {
      "use strict";

      I(), yi(), lte(), $qu = S.makeMessageType("agent.v1.ShellAllowlistPrecheckArgs", () => [{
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
        T: fkt
      }, {
        no: 4,
        name: "classifier_result",
        kind: "message",
        T: cDn,
        opt: !0
      }, {
        no: 5,
        name: "tool_call_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Hqu = S.makeMessageType("agent.v1.ShellAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  aio,
  cio,
  lio = W({
    "mcp_allowlist_precheck_exec_pb.js"() {
      "use strict";

      I(), yi(), aio = S.makeMessageType("agent.v1.McpAllowlistPrecheckArgs", () => [{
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
      }]), cio = S.makeMessageType("agent.v1.McpAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  Gqu,
  jqu,
  Vqu = W({
    "web_fetch_allowlist_precheck_exec_pb.js"() {
      "use strict";

      I(), yi(), Gqu = S.makeMessageType("agent.v1.WebFetchAllowlistPrecheckArgs", () => [{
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
      }]), jqu = S.makeMessageType("agent.v1.WebFetchAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  qqu,
  zqu,
  Kqu,
  Yqu,
  yWv = W({
    "pi_read_exec_pb.js"() {
      "use strict";

      I(), yi(), yLe(), qqu = S.makeMessageType("agent.v1.PiReadExecArgs", () => [{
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
      }]), zqu = S.makeMessageType("agent.v1.PiReadExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Kqu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Yqu,
        oneof: "result"
      }]), Kqu = S.makeMessageType("agent.v1.PiReadExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }]), Yqu = S.makeMessageType("agent.v1.PiReadExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Xqu,
  Zqu,
  Qqu,
  Jqu,
  SWv = W({
    "pi_bash_exec_pb.js"() {
      "use strict";

      I(), yi(), yLe(), Xqu = S.makeMessageType("agent.v1.PiBashExecArgs", () => [{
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
      }]), Zqu = S.makeMessageType("agent.v1.PiBashExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Qqu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Jqu,
        oneof: "result"
      }]), Qqu = S.makeMessageType("agent.v1.PiBashExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Jqu = S.makeMessageType("agent.v1.PiBashExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  ezu,
  tzu,
  nzu,
  izu,
  rzu,
  kWv = W({
    "pi_edit_exec_pb.js"() {
      "use strict";

      I(), yi(), F$u(), ezu = S.makeMessageType("agent.v1.PiEditExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: _Js,
        repeated: !0
      }]), tzu = S.makeMessageType("agent.v1.PiEditExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nzu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: izu,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: rzu,
        oneof: "result"
      }]), nzu = S.makeMessageType("agent.v1.PiEditExecSuccess", () => [{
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
      }]), izu = S.makeMessageType("agent.v1.PiEditExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), rzu = S.makeMessageType("agent.v1.PiEditExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  szu,
  ozu,
  azu,
  czu,
  lzu,
  wWv = W({
    "pi_write_exec_pb.js"() {
      "use strict";

      I(), yi(), szu = S.makeMessageType("agent.v1.PiWriteExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), ozu = S.makeMessageType("agent.v1.PiWriteExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: azu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: czu,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: lzu,
        oneof: "result"
      }]), azu = S.makeMessageType("agent.v1.PiWriteExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), czu = S.makeMessageType("agent.v1.PiWriteExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), lzu = S.makeMessageType("agent.v1.PiWriteExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  uzu,
  dzu,
  hzu,
  pzu,
  CWv = W({
    "pi_grep_exec_pb.js"() {
      "use strict";

      I(), yi(), yLe(), uzu = S.makeMessageType("agent.v1.PiGrepExecArgs", () => [{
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
      }]), dzu = S.makeMessageType("agent.v1.PiGrepExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: hzu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: pzu,
        oneof: "result"
      }]), hzu = S.makeMessageType("agent.v1.PiGrepExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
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
      }]), pzu = S.makeMessageType("agent.v1.PiGrepExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  mzu,
  gzu,
  fzu,
  vzu,
  TWv = W({
    "pi_find_exec_pb.js"() {
      "use strict";

      I(), yi(), yLe(), mzu = S.makeMessageType("agent.v1.PiFindExecArgs", () => [{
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
      }]), gzu = S.makeMessageType("agent.v1.PiFindExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: fzu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: vzu,
        oneof: "result"
      }]), fzu = S.makeMessageType("agent.v1.PiFindExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), vzu = S.makeMessageType("agent.v1.PiFindExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  _zu,
  bzu,
  yzu,
  Szu,
  EWv = W({
    "pi_ls_exec_pb.js"() {
      "use strict";

      I(), yi(), yLe(), _zu = S.makeMessageType("agent.v1.PiLsExecArgs", () => [{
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
      }]), bzu = S.makeMessageType("agent.v1.PiLsExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: yzu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Szu,
        oneof: "result"
      }]), yzu = S.makeMessageType("agent.v1.PiLsExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), Szu = S.makeMessageType("agent.v1.PiLsExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  uio,
  kzu,
  wzu,
  Czu,
  Tzu,
  Ezu,
  IWv = W({
    "agent_store_conflict_exec_pb.js"() {
      "use strict";

      I(), yi(), uio = S.makeMessageType("agent.v1.AgentStoreConflictCursor", () => [{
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
      }]), kzu = S.makeMessageType("agent.v1.AgentStoreConflictArgs", () => [{
        no: 1,
        name: "cursor",
        kind: "message",
        T: uio,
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
      }]), wzu = S.makeMessageType("agent.v1.AgentStoreConflictEvent", () => [{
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
      }]), Czu = S.makeMessageType("agent.v1.AgentStoreConflictResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Tzu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Ezu,
        oneof: "result"
      }]), Tzu = S.makeMessageType("agent.v1.AgentStoreConflictSuccess", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: wzu,
        repeated: !0
      }, {
        no: 2,
        name: "next_cursor",
        kind: "message",
        T: uio
      }, {
        no: 3,
        name: "gap",
        kind: "scalar",
        T: 8
      }]), Ezu = S.makeMessageType("agent.v1.AgentStoreConflictError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Izu,
  xzu,
  Azu,
  Rzu,
  Mzu,
  Dzu,
  Pzu,
  Lzu,
  Nzu,
  Ozu,
  Fzu,
  Bzu,
  Uzu,
  $zu,
  Hzu,
  Wzu,
  Gzu,
  jzu,
  Vzu,
  qzu,
  zzu