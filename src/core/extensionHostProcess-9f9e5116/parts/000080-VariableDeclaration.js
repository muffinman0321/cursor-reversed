var lze = t.makeEnum("agent.v1.MergePrMode", [{
    no: 0,
    name: "MERGE_PR_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_PR_MODE_MERGE",
    localName: "MERGE"
  }, {
    no: 2,
    name: "MERGE_PR_MODE_AUTO",
    localName: "AUTO"
  }, {
    no: 3,
    name: "MERGE_PR_MODE_DISABLE_AUTO",
    localName: "DISABLE_AUTO"
  }]),
  mze = t.makeEnum("agent.v1.MergePrMethod", [{
    no: 0,
    name: "MERGE_PR_METHOD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MERGE_PR_METHOD_MERGE",
    localName: "MERGE"
  }, {
    no: 2,
    name: "MERGE_PR_METHOD_SQUASH",
    localName: "SQUASH"
  }]),
  cze = t.makeEnum("agent.v1.PullRequestStatus", [{
    no: 0,
    name: "PULL_REQUEST_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PULL_REQUEST_STATUS_OPEN",
    localName: "OPEN"
  }, {
    no: 2,
    name: "PULL_REQUEST_STATUS_CLOSED",
    localName: "CLOSED"
  }]),
  JY = t.makeMessageType("agent.v1.PrManagementArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "create_pr",
    kind: "message",
    T: dze,
    oneof: "action"
  }, {
    no: 3,
    name: "update_pr",
    kind: "message",
    T: uze,
    oneof: "action"
  }, {
    no: 4,
    name: "post_comment",
    kind: "message",
    T: pze,
    oneof: "action"
  }, {
    no: 5,
    name: "resolve_comment",
    kind: "message",
    T: _ze,
    oneof: "action"
  }, {
    no: 6,
    name: "get_ci_status",
    kind: "message",
    T: Tze,
    oneof: "action"
  }, {
    no: 7,
    name: "set_pr_status",
    kind: "message",
    T: gze,
    oneof: "action"
  }, {
    no: 8,
    name: "merge_pr",
    kind: "message",
    T: kze,
    oneof: "action"
  }]),
  dze = t.makeMessageType("agent.v1.CreatePrAction", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "add_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "skip_branch_prefix_check",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "stack_on_pr_number",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  uze = t.makeMessageType("agent.v1.UpdatePrAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "add_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "remove_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "stack_on_pr_number",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 10,
    name: "clear_stack",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  pze = t.makeMessageType("agent.v1.PostCommentAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "in_reply_to",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 6,
    name: "path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "side",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "reply_to_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  _ze = t.makeMessageType("agent.v1.ResolveCommentAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "comment_id",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "comment_reference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Tze = t.makeMessageType("agent.v1.GetCiStatusAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  gze = t.makeMessageType("agent.v1.SetPrStatusAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: t.getEnumType(cze)
  }]),
  kze = t.makeMessageType("agent.v1.MergePrAction", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(lze)
  }, {
    no: 5,
    name: "method",
    kind: "enum",
    T: t.getEnumType(mze)
  }, {
    no: 6,
    name: "expected_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "expected_member_head_shas",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "downstack",
    kind: "scalar",
    T: 8
  }]),
  QY = t.makeMessageType("agent.v1.PrManagementResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: vze,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: hze,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: fze,
    oneof: "result"
  }, {
    no: 4,
    name: "registered",
    kind: "message",
    T: Eze,
    oneof: "result"
  }, {
    no: 5,
    name: "needs_confirmation",
    kind: "message",
    T: Rze,
    oneof: "result"
  }]),
  vze = t.makeMessageType("agent.v1.PrManagementSuccess", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  hze = t.makeMessageType("agent.v1.PrManagementError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  fze = t.makeMessageType("agent.v1.PrManagementRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  Eze = t.makeMessageType("agent.v1.PrManagementRegistered", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "body",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "draft",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }]),
  Rze = t.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "discovered_pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "discovered_pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "discovered_pr_title",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }]),
  Sze = t.makeMessageType("agent.v1.PrManagementToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: JY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: QY
  }]),
  yze = t.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: JY
  }]);
T();
var ZY = t.makeMessageType("agent.v1.McpAuthArgs", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  Cze = t.makeMessageType("agent.v1.McpAuthResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Ize,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Aze,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: Nze,
    oneof: "result"
  }]),
  Ize = t.makeMessageType("agent.v1.McpAuthSuccess", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }]),
  Aze = t.makeMessageType("agent.v1.McpAuthError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Nze = t.makeMessageType("agent.v1.McpAuthRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  Mze = t.makeMessageType("agent.v1.McpAuthToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ZY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Cze
  }]),
  Oze = t.makeMessageType("agent.v1.McpAuthRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ZY
  }]),
  Pze = t.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: bze,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: Dze,
    oneof: "result"
  }]),
  bze = t.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
    localName: "McpAuthRequestResponse_Approved"
  }),
  Dze = t.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "McpAuthRequestResponse_Rejected"
  });
T();
var Uze = t.makeMessageType("agent.v1.AwaitArgs", () => [{
    no: 1,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "block_until_ms",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 3,
    name: "regex",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ej = t.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
    no: 1,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "runtime_ms",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "output_file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "output_length",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "regex_requested",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "regex_match",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "exit_code",
    kind: "scalar",
    T: 17,
    opt: !0
  }, {
    no: 8,
    name: "wake_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  nj = t.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
    no: 1,
    name: "task_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "runtime_ms",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "output_file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "output_length",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "regex_requested",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "regex_match",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "wake_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wze = t.makeMessageType("agent.v1.AwaitError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Lze = t.makeMessageType("agent.v1.AwaitSuccess", () => [{
    no: 1,
    name: "complete",
    kind: "message",
    T: ej,
    oneof: "await_result"
  }, {
    no: 2,
    name: "still_running",
    kind: "message",
    T: nj,
    oneof: "await_result"
  }]),
  Gze = t.makeMessageType("agent.v1.AwaitResult", () => [{
    no: 1,
    name: "complete",
    kind: "message",
    T: ej,
    oneof: "result"
  }, {
    no: 2,
    name: "still_running",
    kind: "message",
    T: nj,
    oneof: "result"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: wze,
    oneof: "result"
  }, {
    no: 4,
    name: "success",
    kind: "message",
    T: Lze,
    oneof: "result"
  }]),
  xze = t.makeMessageType("agent.v1.AwaitToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Uze
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Gze
  }]);
T();
var Bze = t.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Fze = t.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  qze = t.makeMessageType("agent.v1.BlameByFilePathError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  Hze = t.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Fze,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: qze,
    oneof: "result"
  }]),
  Vze = t.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Bze
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Hze
  }]);
T();
var Wze = t.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "pattern",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  Kze = t.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: $ze,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: zze,
    oneof: "result"
  }]),
  $ze = t.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  zze = t.makeMessageType("agent.v1.GetMcpToolsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Yze = t.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Wze
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Kze
  }]);
T();
var jze = t.makeMessageType("agent.v1.ReportBugArgs", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "rationale",
    kind: "scalar",
    T: 9
  }]),
  Xze = t.makeMessageType("agent.v1.ReportBugSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }]),
  Jze = t.makeMessageType("agent.v1.ReportBugError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  Qze = t.makeMessageType("agent.v1.ReportBugResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Xze,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Jze,
    oneof: "result"
  }]),
  Zze = t.makeMessageType("agent.v1.ReportBugToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: jze
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Qze
  }]);
T();
var eYe = t.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
    no: 1,
    name: "current_step",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "final_summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "completed_subtitle",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  nYe = t.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
    no: 1,
    name: "current_step",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_index",
    kind: "scalar",
    T: 13
  }]),
  aYe = t.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  tYe = t.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: nYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: aYe,
    oneof: "result"
  }]),
  rYe = t.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: eYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: tYe
  }]);
T();
var sYe = t.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
    no: 1,
    name: "final_summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  oYe = t.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
    no: 1,
    name: "final_summary",
    kind: "scalar",
    T: 9
  }]),
  iYe = t.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  lYe = t.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: oYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: iYe,
    oneof: "result"
  }]),
  mYe = t.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: sYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: lYe
  }]);
T();
var cYe = t.makeEnum("agent.v1.ReplaceEnvMode", [{
    no: 0,
    name: "REPLACE_ENV_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REPLACE_ENV_MODE_CUSTOM",
    localName: "CUSTOM"
  }, {
    no: 2,
    name: "REPLACE_ENV_MODE_CLEAN_SLATE",
    localName: "CLEAN_SLATE"
  }, {
    no: 3,
    name: "REPLACE_ENV_MODE_DEFAULT",
    localName: "DEFAULT"
  }]),
  dYe = t.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
  }]),
  uYe = t.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
    no: 1,
    name: "install_script",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "dockerfile_contents",
    kind: "scalar",
    T: 9
  }]),
  aj = t.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: uYe
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: t.getEnumType(cYe)
  }, {
    no: 3,
    name: "checkout_ref_overrides",
    kind: "message",
    T: dYe,
    repeated: !0
  }]),
  pYe = t.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
    no: 1,
    name: "setup_logs",
    kind: "scalar",
    T: 9
  }]),
  _Ye = t.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "setup_logs",
    kind: "scalar",
    T: 9
  }]),
  tj = t.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: pYe,
    oneof: "result"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: _Ye,
    oneof: "result"
  }]),
  TYe = t.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: aj
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: tj
  }, {
    no: 3,
    name: "associated_pod_key",
    kind: "scalar",
    T: 9
  }]),
  gYe = t.makeMessageType("agent.v1.ReplaceEnvToolCallDelta", () => [{
    no: 1,
    name: "associated_pod_key",
    kind: "scalar",
    T: 9
  }]);
T();
var kYe = t.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "add_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "remove_labels",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  vYe = t.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: hYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: fYe,
    oneof: "result"
  }]),
  hYe = t.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
    no: 1,
    name: "pr_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pr_number",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  fYe = t.makeMessageType("agent.v1.EditPrLabelsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  EYe = t.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: kYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: vYe
  }]);
T();
var RYe = t.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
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
  SYe = t.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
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
  yYe = t.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
    no: 1,
    name: "findings",
    kind: "message",
    T: RYe,
    repeated: !0
  }, {
    no: 2,
    name: "overall",
    kind: "message",
    T: SYe,
    opt: !0
  }, {
    no: 3,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  CYe = t.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  IYe = t.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  AYe = t.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: CYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: IYe,
    oneof: "result"
  }]),
  NYe = t.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: yYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: AYe
  }]);
T();
var MYe = t.makeMessageType("agent.v1.SendMessageText", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  OYe = t.makeMessageType("agent.v1.SendMessageAttachment", () => [{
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
  PYe = t.makeMessageType("agent.v1.SendMessageArgs", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: MYe,
    oneof: "message"
  }, {
    no: 2,
    name: "attachment",
    kind: "message",
    T: OYe,
    oneof: "message"
  }, {
    no: 3,
    name: "reply_to",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  bYe = t.makeMessageType("agent.v1.SendMessageSuccess", () => [{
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
  DYe = t.makeMessageType("agent.v1.SendMessageError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  UYe = t.makeMessageType("agent.v1.SendMessageResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: bYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: DYe,
    oneof: "result"
  }]),
  wYe = t.makeMessageType("agent.v1.SendMessageToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: UYe
  }]);
T();
var LYe = t.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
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
  GYe = t.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: xYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: BYe,
    oneof: "result"
  }]),
  xYe = t.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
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
  BYe = t.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  FYe = t.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: LYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: GYe
  }]);
T();
var qYe = t.makeMessageType("agent.v1.SendToUserArgs", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  HYe = t.makeMessageType("agent.v1.SendToUserSuccess", []),
  VYe = t.makeMessageType("agent.v1.SendToUserError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  WYe = t.makeMessageType("agent.v1.SendToUserResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: HYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: VYe,
    oneof: "result"
  }]),
  KYe = t.makeMessageType("agent.v1.SendToUserToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: qYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WYe
  }]);
T(), T();
var br = t.makeMessageType("agent.v1.PiTruncation", () => [{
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
  $Ye = t.makeMessageType("agent.v1.PiReadToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: zYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: YYe
  }]),
  zYe = t.makeMessageType("agent.v1.PiReadToolArgs", () => [{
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
  YYe = t.makeMessageType("agent.v1.PiReadToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: jYe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: XYe,
    oneof: "result"
  }]),
  jYe = t.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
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
  XYe = t.makeMessageType("agent.v1.PiReadToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();
var JYe = t.makeMessageType("agent.v1.PiBashToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: QYe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ZYe
  }]),
  QYe = t.makeMessageType("agent.v1.PiBashToolArgs", () => [{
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
  ZYe = t.makeMessageType("agent.v1.PiBashToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: eje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: nje,
    oneof: "result"
  }]),
  eje = t.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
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
  nje = t.makeMessageType("agent.v1.PiBashToolError", () => [{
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
var rj = t.makeMessageType("agent.v1.PiEditReplacement", () => [{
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
  aje = t.makeMessageType("agent.v1.PiEditToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: tje
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: rje
  }]),
  tje = t.makeMessageType("agent.v1.PiEditToolArgs", () => [{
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
  rje = t.makeMessageType("agent.v1.PiEditToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: sje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: oje,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: ije,
    oneof: "result"
  }]),
  sje = t.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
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
  oje = t.makeMessageType("agent.v1.PiEditToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ije = t.makeMessageType("agent.v1.PiEditToolRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]);
T();
var lje = t.makeMessageType("agent.v1.PiWriteToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: mje
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: cje
  }]),
  mje = t.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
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
  cje = t.makeMessageType("agent.v1.PiWriteToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: dje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: uje,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: pje,
    oneof: "result"
  }]),
  dje = t.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }]),
  uje = t.makeMessageType("agent.v1.PiWriteToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  pje = t.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]);
T();
var _je = t.makeMessageType("agent.v1.PiGrepToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Tje
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: gje
  }]),
  Tje = t.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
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
  gje = t.makeMessageType("agent.v1.PiGrepToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: kje,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: vje,
    oneof: "result"
  }]),
  kje = t.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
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
  vje = t.makeMessageType("agent.v1.PiGrepToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]);
T();