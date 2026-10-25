Y9 = i.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
    no: 1,
    name: "check_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "details_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "tldr",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "root_cause",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "failing_signal",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "suggested_next_step",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "diff_relation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "diff_relation_evidence",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "flake_assessment",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "flake_evidence",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "rerun_available",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "rerun_evidence",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "recommended_action",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "recommended_action_evidence",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "confidence",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  K9 = i.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "themes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "recommended_action",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "recommended_action_evidence",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "check_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  z9 = i.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
    no: 1,
    name: "findings",
    kind: "message",
    T: Y9,
    repeated: !0
  }, {
    no: 2,
    name: "overall",
    kind: "message",
    T: K9,
    opt: !0
  }, {
    no: 3,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  X9 = i.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  j9 = i.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Q9 = i.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: X9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: j9,
    oneof: "result"
  }]),
  Z9 = i.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: z9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Q9
  }]),
  e4 = i.makeMessageType("agent.v1.SendMessageText", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  t4 = i.makeMessageType("agent.v1.SendMessageAttachment", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "alt",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  n4 = i.makeMessageType("agent.v1.SendMessageArgs", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: e4,
    oneof: "message"
  }, {
    no: 2,
    name: "attachment",
    kind: "message",
    T: t4,
    oneof: "message"
  }, {
    no: 3,
    name: "reply_to",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  a4 = i.makeMessageType("agent.v1.SendMessageSuccess", () => [{
    no: 1,
    name: "timestamp",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "message_id",
    kind: "scalar",
    T: 9
  }]),
  s4 = i.makeMessageType("agent.v1.SendMessageError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  r4 = i.makeMessageType("agent.v1.SendMessageResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: a4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: s4,
    oneof: "result"
  }]),
  i4 = i.makeMessageType("agent.v1.SendMessageToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: n4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: r4
  }]),
  o4 = i.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
    no: 4,
    name: "bc_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "sources",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "statuses",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "include_team_wide",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "include_archived",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "include_transcript",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "active_since",
    kind: "scalar",
    T: 9
  }]),
  l4 = i.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: c4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: u4,
    oneof: "result"
  }]),
  c4 = i.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "written_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "unavailable_bc_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  u4 = i.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  d4 = i.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: o4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: l4
  }]),
  m4 = i.makeMessageType("agent.v1.SendToUserArgs", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  g4 = i.makeMessageType("agent.v1.SendToUserSuccess", []),
  h4 = i.makeMessageType("agent.v1.SendToUserError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  p4 = i.makeMessageType("agent.v1.SendToUserResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: g4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: h4,
    oneof: "result"
  }]),
  f4 = i.makeMessageType("agent.v1.SendToUserToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: m4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: p4
  }]),
  ft = i.makeMessageType("agent.v1.PiTruncation", () => [{
    no: 1,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "truncated_by",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "total_lines",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "output_lines",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "output_bytes",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "max_lines",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 7,
    name: "max_bytes",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 8,
    name: "first_line_exceeds_limit",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "last_line_partial",
    kind: "scalar",
    T: 8
  }]),
  T4 = i.makeMessageType("agent.v1.PiReadToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: _4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: k4
  }]),
  _4 = i.makeMessageType("agent.v1.PiReadToolArgs", () => [{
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
  k4 = i.makeMessageType("agent.v1.PiReadToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: v4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: E4,
    oneof: "result"
  }]),
  v4 = i.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: ft,
    opt: !0
  }]),
  E4 = i.makeMessageType("agent.v1.PiReadToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  y4 = i.makeMessageType("agent.v1.PiBashToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: S4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: R4
  }]),
  S4 = i.makeMessageType("agent.v1.PiBashToolArgs", () => [{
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
  R4 = i.makeMessageType("agent.v1.PiBashToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: A4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: w4,
    oneof: "result"
  }]),
  A4 = i.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: ft,
    opt: !0
  }, {
    no: 3,
    name: "full_output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  w4 = i.makeMessageType("agent.v1.PiBashToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: ft,
    opt: !0
  }, {
    no: 3,
    name: "full_output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  b4 = i.makeMessageType("agent.v1.PiEditReplacement", () => [{
    no: 1,
    name: "old_text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_text",
    kind: "scalar",
    T: 9
  }]),
  I4 = i.makeMessageType("agent.v1.PiEditToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: N4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: D4
  }]),
  N4 = i.makeMessageType("agent.v1.PiEditToolArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edits",
    kind: "message",
    T: b4,
    repeated: !0
  }]),
  D4 = i.makeMessageType("agent.v1.PiEditToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: O4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: M4,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: L4,
    oneof: "result"
  }]),
  O4 = i.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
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
  M4 = i.makeMessageType("agent.v1.PiEditToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  L4 = i.makeMessageType("agent.v1.PiEditToolRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  U4 = i.makeMessageType("agent.v1.PiWriteToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: x4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: P4
  }]),
  x4 = i.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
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
  P4 = i.makeMessageType("agent.v1.PiWriteToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: C4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: F4,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: B4,
    oneof: "result"
  }]),
  C4 = i.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }]),
  F4 = i.makeMessageType("agent.v1.PiWriteToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  B4 = i.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  G4 = i.makeMessageType("agent.v1.PiGrepToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: q4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: W4
  }]),
  q4 = i.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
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
  W4 = i.makeMessageType("agent.v1.PiGrepToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: $4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: J4,
    oneof: "result"
  }]),
  $4 = i.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: ft,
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
  J4 = i.makeMessageType("agent.v1.PiGrepToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  V4 = i.makeMessageType("agent.v1.PiFindToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: H4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Y4
  }]),
  H4 = i.makeMessageType("agent.v1.PiFindToolArgs", () => [{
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
  Y4 = i.makeMessageType("agent.v1.PiFindToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: K4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: z4,
    oneof: "result"
  }]),
  K4 = i.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: ft,
    opt: !0
  }, {
    no: 3,
    name: "result_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  z4 = i.makeMessageType("agent.v1.PiFindToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  X4 = i.makeMessageType("agent.v1.PiLsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: j4
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Q4
  }]),
  j4 = i.makeMessageType("agent.v1.PiLsToolArgs", () => [{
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
  Q4 = i.makeMessageType("agent.v1.PiLsToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Z4,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: e_,
    oneof: "result"
  }]),
  Z4 = i.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: ft,
    opt: !0
  }, {
    no: 3,
    name: "entry_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  e_ = i.makeMessageType("agent.v1.PiLsToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  t_ = i.makeMessageType("agent.v1.ConnectScmArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "github",
    kind: "message",
    T: r_,
    oneof: "target"
  }, {
    no: 3,
    name: "gitlab",
    kind: "message",
    T: n_,
    oneof: "target"
  }, {
    no: 4,
    name: "bitbucket",
    kind: "message",
    T: a_,
    oneof: "target"
  }, {
    no: 5,
    name: "azure_devops",
    kind: "message",
    T: s_,
    oneof: "target"
  }, {
    no: 6,
    name: "reconnect",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "instance_host",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  n_ = i.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
    no: 1,
    name: "instance_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  a_ = i.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
    no: 1,
    name: "instance_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  s_ = i.makeMessageType("agent.v1.ConnectScmAzureDevops", []),
  r_ = i.makeMessageType("agent.v1.ConnectScmGithub", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: i_
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  i_ = i.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
    no: 1,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
  }]),
  o_ = i.makeMessageType("agent.v1.ConnectScmResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: l_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: c_,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: u_,
    oneof: "result"
  }, {
    no: 4,
    name: "scm_target",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  l_ = i.makeMessageType("agent.v1.ConnectScmSuccess", []),
  c_ = i.makeMessageType("agent.v1.ConnectScmError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  u_ = i.makeMessageType("agent.v1.ConnectScmRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  d_ = i.makeMessageType("agent.v1.ConnectScmToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: t_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: o_
  }]),
  m_ = i.makeEnum("agent.v1.ConversationSearchSource", [{
    no: 0,
    name: "CONVERSATION_SEARCH_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONVERSATION_SEARCH_SOURCE_LOCAL",
    localName: "LOCAL"
  }, {
    no: 2,
    name: "CONVERSATION_SEARCH_SOURCE_CLOUD_CACHE",
    localName: "CLOUD_CACHE"
  }]),
  g_ = i.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  h_ = i.makeMessageType("agent.v1.ConversationSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: p_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: T_,
    oneof: "result"
  }]),
  p_ = i.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
    no: 1,
    name: "hits",
    kind: "message",
    T: f_,
    repeated: !0
  }, {
    no: 2,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "partial",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "rebuilding",
    kind: "scalar",
    T: 8
  }]),
  f_ = i.makeMessageType("agent.v1.ConversationSearchHit", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: i.getEnumType(m_)
  }, {
    no: 4,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "snippet",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  T_ = i.makeMessageType("agent.v1.ConversationSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  __ = i.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: g_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: h_
  }]),
  Lc = i.makeEnum("agent.v1.GoalStatus", [{
    no: 0,
    name: "GOAL_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GOAL_STATUS_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "GOAL_STATUS_PAUSED",
    localName: "PAUSED"
  }, {
    no: 3,
    name: "GOAL_STATUS_COMPLETE",
    localName: "COMPLETE"
  }, {
    no: 4,
    name: "GOAL_STATUS_CLEARED",
    localName: "CLEARED"
  }]),
  k_ = i.makeMessageType("agent.v1.CreateGoalArgs", () => [{
    no: 1,
    name: "objective",
    kind: "scalar",
    T: 9
  }]),
  v_ = i.makeMessageType("agent.v1.CreateGoalSuccess", []),
  Uc = i.makeMessageType("agent.v1.GoalError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  E_ = i.makeMessageType("agent.v1.CreateGoalResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: v_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Uc,
    oneof: "result"
  }]),
  y_ = i.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: k_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: E_
  }]),
  S_ = i.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: i.getEnumType(Lc)
  }]),
  R_ = i.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: i.getEnumType(Lc)
  }]),
  A_ = i.makeMessageType("agent.v1.UpdateGoalResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: R_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Uc,
    oneof: "result"
  }]),
  w_ = i.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: S_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: A_
  }]),
  b_ = i.makeEnum("agent.v1.CreateAgentPlacementApprovalState", [{
    no: 0,
    name: "CREATE_AGENT_PLACEMENT_APPROVAL_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREATE_AGENT_PLACEMENT_APPROVAL_STATE_REQUIRED",
    localName: "REQUIRED"
  }, {
    no: 2,
    name: "CREATE_AGENT_PLACEMENT_APPROVAL_STATE_DENIED",
    localName: "DENIED"
  }]),
  I_ = i.makeMessageType("agent.v1.GetAgentStatusArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  N_ = i.makeMessageType("agent.v1.GetAgentStatusWorker", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "lifecycle",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "turn_in_flight",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "last_terminal_turn_status",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "last_activity_at_ms",
    kind: "scalar",
    T: 4
  }]),
  D_ = i.makeMessageType("agent.v1.GetAgentStatusSuccess", () => [{
    no: 1,
    name: "workers",
    kind: "message",
    T: N_,
    repeated: !0
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  O_ = i.makeMessageType("agent.v1.GetAgentStatusError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  M_ = i.makeMessageType("agent.v1.GetAgentStatusResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: D_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: O_,
    oneof: "result"
  }]),
  L_ = i.makeMessageType("agent.v1.GetAgentStatusToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: I_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: M_
  }]),
  U_ = i.makeMessageType("agent.v1.SendToAgentArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "delivery",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "tracked_task_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  x_ = i.makeMessageType("agent.v1.SendToAgentSuccess", () => [{
    no: 1,
    name: "worker_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "delivered_as",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "recipient",
    kind: "message",
    T: P_,
    opt: !0
  }]),
  P_ = i.makeMessageType("agent.v1.SendToAgentRecipient", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: i.getEnumType(C_)
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }]),
  C_ = i.makeEnum("agent.v1.SendToAgentRecipient.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_MAIN_BOT",
    localName: "MAIN_BOT"
  }]),
  F_ = i.makeMessageType("agent.v1.SendToAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  B_ = i.makeMessageType("agent.v1.SendToAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: x_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: F_,
    oneof: "result"
  }]),
  G_ = i.makeMessageType("agent.v1.SendToAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: U_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: B_
  }]),
  q_ = i.makeMessageType("agent.v1.ReadAgentTranscriptArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "mode",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "max_turns",
    kind: "scalar",
    T: 13
  }]),
  W_ = i.makeMessageType("agent.v1.ReadAgentTranscriptSuccess", () => [{
    no: 1,
    name: "transcript",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  $_ = i.makeMessageType("agent.v1.ReadAgentTranscriptError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  J_ = i.makeMessageType("agent.v1.ReadAgentTranscriptResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: W_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: $_,
    oneof: "result"
  }]),
  V_ = i.makeMessageType("agent.v1.ReadAgentTranscriptToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: q_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: J_
  }]),
  H_ = i.makeMessageType("agent.v1.CreateAgentArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "machine_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "worker_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "pool",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "labels",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 10,
    name: "environment_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "environment_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "tracked_task_keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Y_ = i.makeMessageType("agent.v1.CreateAgentSuccess", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  K_ = i.makeMessageType("agent.v1.CreateAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "placement_approval_state",
    kind: "enum",
    T: i.getEnumType(b_),
    opt: !0
  }]),
  z_ = i.makeMessageType("agent.v1.CreateAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Y_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: K_,
    oneof: "result"
  }]),
  X_ = i.makeMessageType("agent.v1.CreateAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: H_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: z_
  }]),
  j_ = i.makeMessageType("agent.v1.StopAgentArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  Q_ = i.makeMessageType("agent.v1.StopAgentSuccess", () => [{
    no: 1,
    name: "worker_bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Z_ = i.makeMessageType("agent.v1.StopAgentError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  e5 = i.makeMessageType("agent.v1.StopAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Q_,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Z_,
    oneof: "result"
  }]),
  t5 = i.makeMessageType("agent.v1.StopAgentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: j_
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: e5
  }]),
  xc = i.makeMessageType("agent.v1.TrackedTaskDocumentInput", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Pc = i.makeMessageType("agent.v1.TrackedTaskUrlInput", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Ii = i.makeMessageType("agent.v1.TrackedTaskLinkInput", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 3,
    name: "document",
    kind: "message",
    T: xc,
    oneof: "target"
  }, {
    no: 4,
    name: "url",
    kind: "message",
    T: Pc,
    oneof: "target"
  }]),
  n5 = i.makeMessageType("agent.v1.TrackedTaskPrLinkView", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "opened_by_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "counts_for_completion",
    kind: "scalar",
    T: 8
  }]),
  a5 = i.makeMessageType("agent.v1.TrackedTaskLinkView", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "pr",
    kind: "message",
    T: n5,
    oneof: "target"
  }, {
    no: 3,
    name: "document",
    kind: "message",
    T: xc,
    oneof: "target"
  }, {
    no: 4,
    name: "url",
    kind: "message",
    T: Pc,
    oneof: "target"
  }]),
  s5 = i.makeMessageType("agent.v1.TrackedTaskView", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "status_label",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "parent_key",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "links",
    kind: "message",
    T: a5,
    repeated: !0
  }, {
    no: 8,
    name: "updated_at_ms",
    kind: "scalar",
    T: 4
  }, {
    no: 9,
    name: "owner_session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "version",
    kind: "scalar",
    T: 4
  }]),
  Cc = i.makeMessageType("agent.v1.TrackedTaskStatusView", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "task_count",
    kind: "scalar",
    T: 13
  }]),
  r5 = i.makeMessageType("agent.v1.TrackedTaskMemberView", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_you",
    kind: "scalar",
    T: 8
  }]),
  i5 = i.makeMessageType("agent.v1.ListTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "keys",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "status_categories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "owner",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "linked_agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  o5 = i.makeMessageType("agent.v1.ListTrackedTasksSuccess", () => [{
    no: 1,
    name: "tasks",
    kind: "message",
    T: s5,
    repeated: !0
  }, {
    no: 2,
    name: "statuses",
    kind: "message",
    T: Cc,
    repeated: !0
  }, {
    no: 3,
    name: "members",
    kind: "message",
    T: r5,
    repeated: !0
  }, {
    no: 4,
    name: "older_closed_count",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "matching_count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  l5 = i.makeMessageType("agent.v1.ListTrackedTasksError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  c5 = i.makeMessageType("agent.v1.ListTrackedTasksResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: o5,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: l5,
    oneof: "result"
  }]),
  u5 = i.makeMessageType("agent.v1.ListTrackedTasksToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: i5
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: c5
  }]),
  d5 = i.makeMessageType("agent.v1.NewTrackedTask", () => [{
    no: 1,
    name: "client_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "owner",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "parent",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "links",
    kind: "message",
    T: Ii,
    repeated: !0
  }]),
  m5 = i.makeMessageType("agent.v1.CreateTrackedTasksArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tasks",
    kind: "message",
    T: d5,
    repeated: !0
  }]),
  g5 = i.makeMessageType("agent.v1.TrackedTaskCreated", () => [{
    no: 1,
    name: "client_ref",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "version",
    kind: "scalar",
    T: 4
  }])