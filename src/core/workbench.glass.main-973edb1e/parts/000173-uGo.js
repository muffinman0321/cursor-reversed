uGo,
  L5d,
  O5d,
  F5d,
  B5d,
  U5d,
  j5d,
  dGo = L({
    "write_exec_pb.js"() {
      "use strict";

      E(), hr(), uGo = x.makeMessageType("agent.v1.WriteArgs", () => [{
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
      }]), L5d = x.makeMessageType("agent.v1.WriteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: O5d,
        oneof: "result"
      }, {
        no: 3,
        name: "permission_denied",
        kind: "message",
        T: F5d,
        oneof: "result"
      }, {
        no: 4,
        name: "no_space",
        kind: "message",
        T: B5d,
        oneof: "result"
      }, {
        no: 5,
        name: "error",
        kind: "message",
        T: U5d,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: j5d,
        oneof: "result"
      }]), O5d = x.makeMessageType("agent.v1.WriteSuccess", () => [{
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
      }]), F5d = x.makeMessageType("agent.v1.WritePermissionDenied", () => [{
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
      }]), B5d = x.makeMessageType("agent.v1.WriteNoSpace", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), U5d = x.makeMessageType("agent.v1.WriteError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), j5d = x.makeMessageType("agent.v1.WriteRejected", () => [{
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
  poi,
  fyt,
  uvn,
  $5d,
  H5d,
  W5d,
  hGo,
  G5d,
  moi = L({
    "read_exec_pb.js"() {
      "use strict";

      E(), hr(), poi = x.makeMessageType("agent.v1.ReadArgs", () => [{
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
      }]), fyt = x.makeMessageType("agent.v1.ReadResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: uvn,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $5d,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: H5d,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: W5d,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: hGo,
        oneof: "result"
      }, {
        no: 6,
        name: "invalid_file",
        kind: "message",
        T: G5d,
        oneof: "result"
      }]), uvn = x.makeMessageType("agent.v1.ReadSuccess", () => [{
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
      }]), $5d = x.makeMessageType("agent.v1.ReadError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), H5d = x.makeMessageType("agent.v1.ReadRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), W5d = x.makeMessageType("agent.v1.ReadFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), hGo = x.makeMessageType("agent.v1.ReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), G5d = x.makeMessageType("agent.v1.ReadInvalidFile", () => [{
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
  t7t,
  gyt,
  q5d,
  vyt,
  pGo,
  _yt,
  mGo,
  fGo,
  gGo,
  foi,
  gEr,
  dvn,
  vEr,
  _Er,
  byt = L({
    "subagent_exec_pb.js"() {
      "use strict";

      E(), hr(), pZ(), Dte(), fW(), t7t = x.makeEnum("agent.v1.ForceBackgroundSubagentStatus", [{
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
      }]), gyt = x.makeMessageType("agent.v1.SubagentArgs", () => [{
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
        T: q5d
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
        T: $tt,
        oneof: "credentials"
      }, {
        no: 11,
        name: "azure_credentials",
        kind: "message",
        T: Htt,
        oneof: "credentials"
      }, {
        no: 12,
        name: "bedrock_credentials",
        kind: "message",
        T: Wtt,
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
        T: x.getEnumType(dri)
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
        T: Xse,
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
        T: x.getEnumType(bve)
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
        T: F3,
        repeated: !0
      }]), q5d = x.makeMessageType("agent.v1.ClientContinuationConfig", () => [{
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
      }]), vyt = x.makeMessageType("agent.v1.SubagentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: gEr,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: dvn,
        oneof: "result"
      }]), pGo = x.makeMessageType("agent.v1.SubagentAwaitArgs", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timeout_ms",
        kind: "scalar",
        T: 13
      }]), _yt = x.makeMessageType("agent.v1.SubagentAwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: mGo,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: fGo,
        oneof: "result"
      }, {
        no: 3,
        name: "not_found",
        kind: "message",
        T: gGo,
        oneof: "result"
      }, {
        no: 4,
        name: "error",
        kind: "message",
        T: foi,
        oneof: "result"
      }]), mGo = x.makeMessageType("agent.v1.SubagentAwaitComplete", () => [{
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
      }]), fGo = x.makeMessageType("agent.v1.SubagentAwaitStillRunning", () => [{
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
      }]), gGo = x.makeMessageType("agent.v1.SubagentAwaitNotFound", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }]), foi = x.makeMessageType("agent.v1.SubagentAwaitError", () => [{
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
      }]), gEr = x.makeMessageType("agent.v1.SubagentSuccess", () => [{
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
        T: x.getEnumType(FAe)
      }, {
        no: 5,
        name: "transcript_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), dvn = x.makeMessageType("agent.v1.SubagentError", () => [{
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
      }]), vEr = x.makeMessageType("agent.v1.ForceBackgroundSubagentArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), _Er = x.makeMessageType("agent.v1.ForceBackgroundSubagentResult", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(t7t)
      }]);
    }
  }),
  z5d,
  V5d,
  K5d,
  Y5d,
  bEr,
  X5d,
  yEr,
  Q5d,
  Z5d,
  J5d,
  SEr = L({
    "smart_mode_classifier_exec_pb.js"() {
      "use strict";

      E(), hr(), z5d = x.makeEnum("agent.v1.SmartModeClassifierDecision", [{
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
      }]), V5d = x.makeEnum("agent.v1.SmartModeClassifierRuleEffect", [{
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
      }]), K5d = x.makeEnum("agent.v1.SmartModeClassifierRuleSource", [{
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
      }]), Y5d = x.makeMessageType("agent.v1.SmartModeClassifierConversationMessage", () => [{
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
      }]), bEr = x.makeMessageType("agent.v1.SmartModeClassifierArgs", () => [{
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
        T: X5d
      }, {
        no: 4,
        name: "conversation_context",
        kind: "message",
        T: Y5d,
        repeated: !0
      }]), X5d = x.makeMessageType("agent.v1.SmartModeRiskTarget", () => [{
        no: 1,
        name: "action",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "arguments",
        kind: "message",
        T: _h
      }]), yEr = x.makeMessageType("agent.v1.SmartModeClassifierResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Q5d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: J5d,
        oneof: "result"
      }]), Q5d = x.makeMessageType("agent.v1.SmartModeClassifierSuccess", () => [{
        no: 1,
        name: "decision",
        kind: "enum",
        T: x.getEnumType(z5d)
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
        T: Z5d,
        repeated: !0
      }, {
        no: 5,
        name: "proposed_allow_rule_replaces",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Z5d = x.makeMessageType("agent.v1.SmartModeClassifierAppliedRule", () => [{
        no: 1,
        name: "effect",
        kind: "enum",
        T: x.getEnumType(V5d)
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "enum",
        T: x.getEnumType(K5d)
      }]), J5d = x.makeMessageType("agent.v1.SmartModeClassifierError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  vGo,
  _Go,
  eFd,
  tFd,
  nFd = L({
    "canvas_diagnostics_exec_pb.js"() {
      "use strict";

      E(), hr(), NBt(), vGo = x.makeMessageType("agent.v1.CanvasDiagnosticsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), _Go = x.makeMessageType("agent.v1.CanvasDiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: eFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: tFd,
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
      }]), eFd = x.makeMessageType("agent.v1.CanvasDiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: eTr,
        repeated: !0
      }]), tFd = x.makeMessageType("agent.v1.CanvasDiagnosticsError", () => [{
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
  iFd,
  rFd,
  sFd = L({
    "shell_allowlist_precheck_exec_pb.js"() {
      "use strict";

      E(), hr(), Mte(), iFd = x.makeMessageType("agent.v1.ShellAllowlistPrecheckArgs", () => [{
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
        T: uBt
      }, {
        no: 4,
        name: "classifier_result",
        kind: "message",
        T: sri,
        opt: !0
      }, {
        no: 5,
        name: "tool_call_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), rFd = x.makeMessageType("agent.v1.ShellAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  bGo,
  yGo,
  SGo = L({
    "mcp_allowlist_precheck_exec_pb.js"() {
      "use strict";

      E(), hr(), bGo = x.makeMessageType("agent.v1.McpAllowlistPrecheckArgs", () => [{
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
      }]), yGo = x.makeMessageType("agent.v1.McpAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  oFd,
  aFd,
  lFd = L({
    "web_fetch_allowlist_precheck_exec_pb.js"() {
      "use strict";

      E(), hr(), oFd = x.makeMessageType("agent.v1.WebFetchAllowlistPrecheckArgs", () => [{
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
      }]), aFd = x.makeMessageType("agent.v1.WebFetchAllowlistPrecheckResult", () => [{
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  cFd,
  uFd,
  dFd,
  hFd,
  Ta1 = L({
    "pi_read_exec_pb.js"() {
      "use strict";

      E(), hr(), G$e(), cFd = x.makeMessageType("agent.v1.PiReadExecArgs", () => [{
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
      }]), uFd = x.makeMessageType("agent.v1.PiReadExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: dFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: hFd,
        oneof: "result"
      }]), dFd = x.makeMessageType("agent.v1.PiReadExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }]), hFd = x.makeMessageType("agent.v1.PiReadExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  pFd,
  mFd,
  fFd,
  gFd,
  Ea1 = L({
    "pi_bash_exec_pb.js"() {
      "use strict";

      E(), hr(), G$e(), pFd = x.makeMessageType("agent.v1.PiBashExecArgs", () => [{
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
      }]), mFd = x.makeMessageType("agent.v1.PiBashExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: fFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: gFd,
        oneof: "result"
      }]), fFd = x.makeMessageType("agent.v1.PiBashExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), gFd = x.makeMessageType("agent.v1.PiBashExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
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
  vFd,
  _Fd,
  bFd,
  yFd,
  SFd,
  Ia1 = L({
    "pi_edit_exec_pb.js"() {
      "use strict";

      E(), hr(), sNd(), vFd = x.makeMessageType("agent.v1.PiEditExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: Hjo,
        repeated: !0
      }]), _Fd = x.makeMessageType("agent.v1.PiEditExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: bFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: yFd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: SFd,
        oneof: "result"
      }]), bFd = x.makeMessageType("agent.v1.PiEditExecSuccess", () => [{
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
      }]), yFd = x.makeMessageType("agent.v1.PiEditExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), SFd = x.makeMessageType("agent.v1.PiEditExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  kFd,
  wFd,
  CFd,
  TFd,
  EFd,
  xa1 = L({
    "pi_write_exec_pb.js"() {
      "use strict";

      E(), hr(), kFd = x.makeMessageType("agent.v1.PiWriteExecArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), wFd = x.makeMessageType("agent.v1.PiWriteExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: CFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: TFd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: EFd,
        oneof: "result"
      }]), CFd = x.makeMessageType("agent.v1.PiWriteExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), TFd = x.makeMessageType("agent.v1.PiWriteExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), EFd = x.makeMessageType("agent.v1.PiWriteExecRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  IFd,
  xFd,
  AFd,
  RFd,
  Aa1 = L({
    "pi_grep_exec_pb.js"() {
      "use strict";

      E(), hr(), G$e(), IFd = x.makeMessageType("agent.v1.PiGrepExecArgs", () => [{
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
      }]), xFd = x.makeMessageType("agent.v1.PiGrepExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: AFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: RFd,
        oneof: "result"
      }]), AFd = x.makeMessageType("agent.v1.PiGrepExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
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
      }]), RFd = x.makeMessageType("agent.v1.PiGrepExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  PFd,
  MFd,
  DFd,
  NFd,
  Ra1 = L({
    "pi_find_exec_pb.js"() {
      "use strict";

      E(), hr(), G$e(), PFd = x.makeMessageType("agent.v1.PiFindExecArgs", () => [{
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
      }]), MFd = x.makeMessageType("agent.v1.PiFindExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: DFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: NFd,
        oneof: "result"
      }]), DFd = x.makeMessageType("agent.v1.PiFindExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), NFd = x.makeMessageType("agent.v1.PiFindExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  LFd,
  OFd,
  FFd,
  BFd,
  Pa1 = L({
    "pi_ls_exec_pb.js"() {
      "use strict";

      E(), hr(), G$e(), LFd = x.makeMessageType("agent.v1.PiLsExecArgs", () => [{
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
      }]), OFd = x.makeMessageType("agent.v1.PiLsExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: FFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: BFd,
        oneof: "result"
      }]), FFd = x.makeMessageType("agent.v1.PiLsExecSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), BFd = x.makeMessageType("agent.v1.PiLsExecError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  kGo,
  UFd,
  jFd,
  $Fd,
  HFd,
  WFd,
  Ma1 = L({
    "agent_store_conflict_exec_pb.js"() {
      "use strict";

      E(), hr(), kGo = x.makeMessageType("agent.v1.AgentStoreConflictCursor", () => [{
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
      }]), UFd = x.makeMessageType("agent.v1.AgentStoreConflictArgs", () => [{
        no: 1,
        name: "cursor",
        kind: "message",
        T: kGo,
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
      }]), jFd = x.makeMessageType("agent.v1.AgentStoreConflictEvent", () => [{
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
      }]), $Fd = x.makeMessageType("agent.v1.AgentStoreConflictResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: HFd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: WFd,
        oneof: "result"
      }]), HFd = x.makeMessageType("agent.v1.AgentStoreConflictSuccess", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: jFd,
        repeated: !0
      }, {
        no: 2,
        name: "next_cursor",
        kind: "message",
        T: kGo
      }, {
        no: 3,
        name: "gap",
        kind: "scalar",
        T: 8
      }]), WFd = x.makeMessageType("agent.v1.AgentStoreConflictError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  GFd,
  qFd,
  zFd,
  VFd,
  KFd,
  YFd,
  XFd,
  QFd,
  ZFd,
  JFd,
  e4d,
  t4d,
  n4d,
  i4d,
  r4d,
  s4d,
  o4d,
  a4d,
  l4d,
  c4d,
  u4d