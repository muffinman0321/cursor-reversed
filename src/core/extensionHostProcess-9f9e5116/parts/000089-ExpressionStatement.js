T(), T(), T();
var ern = t.makeMessageType("agent.v1.WriteArgs", () => [{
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
  nrn = t.makeMessageType("agent.v1.WriteResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: arn,
    oneof: "result"
  }, {
    no: 3,
    name: "permission_denied",
    kind: "message",
    T: trn,
    oneof: "result"
  }, {
    no: 4,
    name: "no_space",
    kind: "message",
    T: rrn,
    oneof: "result"
  }, {
    no: 5,
    name: "error",
    kind: "message",
    T: srn,
    oneof: "result"
  }, {
    no: 6,
    name: "rejected",
    kind: "message",
    T: orn,
    oneof: "result"
  }]),
  arn = t.makeMessageType("agent.v1.WriteSuccess", () => [{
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
  trn = t.makeMessageType("agent.v1.WritePermissionDenied", () => [{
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
  rrn = t.makeMessageType("agent.v1.WriteNoSpace", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  srn = t.makeMessageType("agent.v1.WriteError", () => [{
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
  orn = t.makeMessageType("agent.v1.WriteRejected", () => [{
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
T();
var Zj = t.makeMessageType("agent.v1.ReadArgs", () => [{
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
  eX = t.makeMessageType("agent.v1.ReadResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: irn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: lrn,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: mrn,
    oneof: "result"
  }, {
    no: 4,
    name: "file_not_found",
    kind: "message",
    T: crn,
    oneof: "result"
  }, {
    no: 5,
    name: "permission_denied",
    kind: "message",
    T: drn,
    oneof: "result"
  }, {
    no: 6,
    name: "invalid_file",
    kind: "message",
    T: urn,
    oneof: "result"
  }]),
  irn = t.makeMessageType("agent.v1.ReadSuccess", () => [{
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
  lrn = t.makeMessageType("agent.v1.ReadError", () => [{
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
  mrn = t.makeMessageType("agent.v1.ReadRejected", () => [{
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
  crn = t.makeMessageType("agent.v1.ReadFileNotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  drn = t.makeMessageType("agent.v1.ReadPermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  urn = t.makeMessageType("agent.v1.ReadInvalidFile", () => [{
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
T();
var prn = t.makeEnum("agent.v1.ForceBackgroundSubagentStatus", [{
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
  ZU = t.makeMessageType("agent.v1.SubagentArgs", () => [{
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
    T: _rn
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
    T: Tu,
    oneof: "credentials"
  }, {
    no: 11,
    name: "azure_credentials",
    kind: "message",
    T: gu,
    oneof: "credentials"
  }, {
    no: 12,
    name: "bedrock_credentials",
    kind: "message",
    T: ku,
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
    T: t.getEnumType(sU)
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
    T: fj,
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
    T: t.getEnumType(ey)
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
    T: Ka,
    repeated: !0
  }]),
  _rn = t.makeMessageType("agent.v1.ClientContinuationConfig", () => [{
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
  Trn = t.makeMessageType("agent.v1.SubagentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Rrn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Srn,
    oneof: "result"
  }]),
  grn = t.makeMessageType("agent.v1.SubagentAwaitArgs", () => [{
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
  krn = t.makeMessageType("agent.v1.SubagentAwaitResult", () => [{
    no: 1,
    name: "complete",
    kind: "message",
    T: vrn,
    oneof: "result"
  }, {
    no: 2,
    name: "still_running",
    kind: "message",
    T: hrn,
    oneof: "result"
  }, {
    no: 3,
    name: "not_found",
    kind: "message",
    T: frn,
    oneof: "result"
  }, {
    no: 4,
    name: "error",
    kind: "message",
    T: Ern,
    oneof: "result"
  }]),
  vrn = t.makeMessageType("agent.v1.SubagentAwaitComplete", () => [{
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
  hrn = t.makeMessageType("agent.v1.SubagentAwaitStillRunning", () => [{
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
  frn = t.makeMessageType("agent.v1.SubagentAwaitNotFound", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Ern = t.makeMessageType("agent.v1.SubagentAwaitError", () => [{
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
  Rrn = t.makeMessageType("agent.v1.SubagentSuccess", () => [{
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
    T: t.getEnumType(rU)
  }, {
    no: 5,
    name: "transcript_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Srn = t.makeMessageType("agent.v1.SubagentError", () => [{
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
  yrn = t.makeMessageType("agent.v1.ForceBackgroundSubagentArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  Crn = t.makeMessageType("agent.v1.ForceBackgroundSubagentResult", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(prn)
  }]);
T();
var Irn = t.makeEnum("agent.v1.SmartModeClassifierDecision", [{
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
  Arn = t.makeEnum("agent.v1.SmartModeClassifierRuleEffect", [{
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
  Nrn = t.makeEnum("agent.v1.SmartModeClassifierRuleSource", [{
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
  Mrn = t.makeMessageType("agent.v1.SmartModeClassifierConversationMessage", () => [{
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
  ew = t.makeMessageType("agent.v1.SmartModeClassifierArgs", () => [{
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
    T: Orn
  }, {
    no: 4,
    name: "conversation_context",
    kind: "message",
    T: Mrn,
    repeated: !0
  }]),
  Orn = t.makeMessageType("agent.v1.SmartModeRiskTarget", () => [{
    no: 1,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "arguments",
    kind: "message",
    T: ge
  }]),
  nw = t.makeMessageType("agent.v1.SmartModeClassifierResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Prn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Drn,
    oneof: "result"
  }]),
  Prn = t.makeMessageType("agent.v1.SmartModeClassifierSuccess", () => [{
    no: 1,
    name: "decision",
    kind: "enum",
    T: t.getEnumType(Irn)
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
    T: brn,
    repeated: !0
  }, {
    no: 5,
    name: "proposed_allow_rule_replaces",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  brn = t.makeMessageType("agent.v1.SmartModeClassifierAppliedRule", () => [{
    no: 1,
    name: "effect",
    kind: "enum",
    T: t.getEnumType(Arn)
  }, {
    no: 2,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: t.getEnumType(Nrn)
  }]),
  Drn = t.makeMessageType("agent.v1.SmartModeClassifierError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var nX = t.makeMessageType("agent.v1.CanvasDiagnosticsArgs", () => [{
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
  aX = t.makeMessageType("agent.v1.CanvasDiagnosticsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Urn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: wrn,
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
  Urn = t.makeMessageType("agent.v1.CanvasDiagnosticsSuccess", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: D$,
    repeated: !0
  }]),
  wrn = t.makeMessageType("agent.v1.CanvasDiagnosticsError", () => [{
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
T();
var Lrn = t.makeMessageType("agent.v1.ShellAllowlistPrecheckArgs", () => [{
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
    T: Z9
  }, {
    no: 4,
    name: "classifier_result",
    kind: "message",
    T: J1,
    opt: !0
  }, {
    no: 5,
    name: "tool_call_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Grn = t.makeMessageType("agent.v1.ShellAllowlistPrecheckResult", () => [{
    no: 1,
    name: "allowlisted",
    kind: "scalar",
    T: 8
  }]);
T();
var tX = t.makeMessageType("agent.v1.McpAllowlistPrecheckArgs", () => [{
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
  rX = t.makeMessageType("agent.v1.McpAllowlistPrecheckResult", () => [{
    no: 1,
    name: "allowlisted",
    kind: "scalar",
    T: 8
  }]);
T();
var xrn = t.makeMessageType("agent.v1.WebFetchAllowlistPrecheckArgs", () => [{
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
  Brn = t.makeMessageType("agent.v1.WebFetchAllowlistPrecheckResult", () => [{
    no: 1,
    name: "allowlisted",
    kind: "scalar",
    T: 8
  }]);
T();
var Frn = t.makeMessageType("agent.v1.PiReadExecArgs", () => [{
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
  qrn = t.makeMessageType("agent.v1.PiReadExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Hrn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Vrn,
    oneof: "result"
  }]),
  Hrn = t.makeMessageType("agent.v1.PiReadExecSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
    opt: !0
  }]),
  Vrn = t.makeMessageType("agent.v1.PiReadExecError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var Wrn = t.makeMessageType("agent.v1.PiBashExecArgs", () => [{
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
  Krn = t.makeMessageType("agent.v1.PiBashExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: $rn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: zrn,
    oneof: "result"
  }]),
  $rn = t.makeMessageType("agent.v1.PiBashExecSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
    opt: !0
  }, {
    no: 3,
    name: "full_output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zrn = t.makeMessageType("agent.v1.PiBashExecError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
    opt: !0
  }, {
    no: 3,
    name: "full_output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]);
T();
var Yrn = t.makeMessageType("agent.v1.PiEditExecArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edits",
    kind: "message",
    T: rj,
    repeated: !0
  }]),
  jrn = t.makeMessageType("agent.v1.PiEditExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Xrn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Jrn,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: Qrn,
    oneof: "result"
  }]),
  Xrn = t.makeMessageType("agent.v1.PiEditExecSuccess", () => [{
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
  Jrn = t.makeMessageType("agent.v1.PiEditExecError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Qrn = t.makeMessageType("agent.v1.PiEditExecRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]);
T();
var Zrn = t.makeMessageType("agent.v1.PiWriteExecArgs", () => [{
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
  esn = t.makeMessageType("agent.v1.PiWriteExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: nsn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: asn,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: tsn,
    oneof: "result"
  }]),
  nsn = t.makeMessageType("agent.v1.PiWriteExecSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }]),
  asn = t.makeMessageType("agent.v1.PiWriteExecError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  tsn = t.makeMessageType("agent.v1.PiWriteExecRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]);
T();
var rsn = t.makeMessageType("agent.v1.PiGrepExecArgs", () => [{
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
  ssn = t.makeMessageType("agent.v1.PiGrepExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: osn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: isn,
    oneof: "result"
  }]),
  osn = t.makeMessageType("agent.v1.PiGrepExecSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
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
  isn = t.makeMessageType("agent.v1.PiGrepExecError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var lsn = t.makeMessageType("agent.v1.PiFindExecArgs", () => [{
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
  msn = t.makeMessageType("agent.v1.PiFindExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: csn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: dsn,
    oneof: "result"
  }]),
  csn = t.makeMessageType("agent.v1.PiFindExecSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
    opt: !0
  }, {
    no: 3,
    name: "result_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  dsn = t.makeMessageType("agent.v1.PiFindExecError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var usn = t.makeMessageType("agent.v1.PiLsExecArgs", () => [{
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
  psn = t.makeMessageType("agent.v1.PiLsExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: _sn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Tsn,
    oneof: "result"
  }]),
  _sn = t.makeMessageType("agent.v1.PiLsExecSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: br,
    opt: !0
  }, {
    no: 3,
    name: "entry_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  Tsn = t.makeMessageType("agent.v1.PiLsExecError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var sX = t.makeMessageType("agent.v1.AgentStoreConflictCursor", () => [{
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
  gsn = t.makeMessageType("agent.v1.AgentStoreConflictArgs", () => [{
    no: 1,
    name: "cursor",
    kind: "message",
    T: sX,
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
  ksn = t.makeMessageType("agent.v1.AgentStoreConflictEvent", () => [{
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
  vsn = t.makeMessageType("agent.v1.AgentStoreConflictResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: hsn,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: fsn,
    oneof: "result"
  }]),
  hsn = t.makeMessageType("agent.v1.AgentStoreConflictSuccess", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: ksn,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "message",
    T: sX
  }, {
    no: 3,
    name: "gap",
    kind: "scalar",
    T: 8
  }]),
  fsn = t.makeMessageType("agent.v1.AgentStoreConflictError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();