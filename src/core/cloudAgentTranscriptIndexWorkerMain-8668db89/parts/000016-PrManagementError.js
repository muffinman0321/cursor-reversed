PrManagementError = proto3.makeMessageType("agent.v1.PrManagementError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  PrManagementRejected = proto3.makeMessageType("agent.v1.PrManagementRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  PrManagementRegistered = proto3.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
  PrManagementNeedsConfirmation = proto3.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
  PrManagementToolCall = proto3.makeMessageType("agent.v1.PrManagementToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PrManagementArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PrManagementResult
  }]),
  McpAuthArgs = proto3.makeMessageType("agent.v1.McpAuthArgs", () => [{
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
  McpAuthResult = proto3.makeMessageType("agent.v1.McpAuthResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: McpAuthSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: McpAuthError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: McpAuthRejected,
    oneof: "result"
  }]),
  McpAuthSuccess = proto3.makeMessageType("agent.v1.McpAuthSuccess", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }]),
  McpAuthError = proto3.makeMessageType("agent.v1.McpAuthError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  McpAuthRejected = proto3.makeMessageType("agent.v1.McpAuthRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  McpAuthToolCall = proto3.makeMessageType("agent.v1.McpAuthToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: McpAuthArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: McpAuthResult
  }]),
  McpAuthRequestResponse = proto3.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: McpAuthRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: McpAuthRequestResponse_Rejected,
    oneof: "result"
  }]),
  McpAuthRequestResponse_Approved = proto3.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
    localName: "McpAuthRequestResponse_Approved"
  }),
  McpAuthRequestResponse_Rejected = proto3.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "McpAuthRequestResponse_Rejected"
  }),
  AwaitArgs = proto3.makeMessageType("agent.v1.AwaitArgs", () => [{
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
  AwaitTaskComplete = proto3.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
  AwaitTaskStillRunning = proto3.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
  AwaitError = proto3.makeMessageType("agent.v1.AwaitError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  AwaitSuccess = proto3.makeMessageType("agent.v1.AwaitSuccess", () => [{
    no: 1,
    name: "complete",
    kind: "message",
    T: AwaitTaskComplete,
    oneof: "await_result"
  }, {
    no: 2,
    name: "still_running",
    kind: "message",
    T: AwaitTaskStillRunning,
    oneof: "await_result"
  }]),
  AwaitResult = proto3.makeMessageType("agent.v1.AwaitResult", () => [{
    no: 1,
    name: "complete",
    kind: "message",
    T: AwaitTaskComplete,
    oneof: "result"
  }, {
    no: 2,
    name: "still_running",
    kind: "message",
    T: AwaitTaskStillRunning,
    oneof: "result"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: AwaitError,
    oneof: "result"
  }, {
    no: 4,
    name: "success",
    kind: "message",
    T: AwaitSuccess,
    oneof: "result"
  }]),
  AwaitToolCall = proto3.makeMessageType("agent.v1.AwaitToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: AwaitArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: AwaitResult
  }]),
  BlameByFilePathArgs = proto3.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
  BlameByFilePathSuccess = proto3.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  BlameByFilePathError = proto3.makeMessageType("agent.v1.BlameByFilePathError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  BlameByFilePathResult = proto3.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: BlameByFilePathSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: BlameByFilePathError,
    oneof: "result"
  }]),
  BlameByFilePathToolCall = proto3.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: BlameByFilePathArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: BlameByFilePathResult
  }]),
  GetMcpToolsArgs = proto3.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
  GetMcpToolsAgentResult = proto3.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: GetMcpToolsSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GetMcpToolsError,
    oneof: "result"
  }]),
  GetMcpToolsSuccess = proto3.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
  GetMcpToolsError = proto3.makeMessageType("agent.v1.GetMcpToolsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GetMcpToolsToolCall = proto3.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: GetMcpToolsArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: GetMcpToolsAgentResult
  }]),
  ReportBugArgs = proto3.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
  ReportBugSuccess = proto3.makeMessageType("agent.v1.ReportBugSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }]),
  ReportBugError = proto3.makeMessageType("agent.v1.ReportBugError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  ReportBugResult = proto3.makeMessageType("agent.v1.ReportBugResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReportBugSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReportBugError,
    oneof: "result"
  }]),
  ReportBugToolCall = proto3.makeMessageType("agent.v1.ReportBugToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReportBugArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReportBugResult
  }]),
  CommunicateUpdateArgs = proto3.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
  CommunicateUpdateSuccess = proto3.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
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
  CommunicateUpdateError = proto3.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  CommunicateUpdateResult = proto3.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: CommunicateUpdateSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: CommunicateUpdateError,
    oneof: "result"
  }]),
  CommunicateUpdateToolCall = proto3.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CommunicateUpdateArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: CommunicateUpdateResult
  }]),
  SendFinalSummaryArgs = proto3.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
    no: 1,
    name: "final_summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SendFinalSummarySuccess = proto3.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
    no: 1,
    name: "final_summary",
    kind: "scalar",
    T: 9
  }]),
  SendFinalSummaryError = proto3.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SendFinalSummaryResult = proto3.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SendFinalSummarySuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SendFinalSummaryError,
    oneof: "result"
  }]),
  SendFinalSummaryToolCall = proto3.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SendFinalSummaryArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SendFinalSummaryResult
  }]),
  ReplaceEnvMode = proto3.makeEnum("agent.v1.ReplaceEnvMode", [{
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
  RepoCheckoutRefOverride = proto3.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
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
  ReplaceEnvConfig = proto3.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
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
  ReplaceEnvArgs = proto3.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: ReplaceEnvConfig
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(ReplaceEnvMode)
  }, {
    no: 3,
    name: "checkout_ref_overrides",
    kind: "message",
    T: RepoCheckoutRefOverride,
    repeated: !0
  }]),
  ReplaceEnvSuccess = proto3.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
    no: 1,
    name: "setup_logs",
    kind: "scalar",
    T: 9
  }]),
  ReplaceEnvFailure = proto3.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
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
  ReplaceEnvResult = proto3.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReplaceEnvSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: ReplaceEnvFailure,
    oneof: "result"
  }]),
  ReplaceEnvToolCall = proto3.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReplaceEnvArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReplaceEnvResult
  }, {
    no: 3,
    name: "associated_pod_key",
    kind: "scalar",
    T: 9
  }]),
  EditPrLabelsArgs = proto3.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
  EditPrLabelsResult = proto3.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: EditPrLabelsSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: EditPrLabelsError,
    oneof: "result"
  }]),
  EditPrLabelsSuccess = proto3.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
  EditPrLabelsError = proto3.makeMessageType("agent.v1.EditPrLabelsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  EditPrLabelsToolCall = proto3.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: EditPrLabelsArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: EditPrLabelsResult
  }]),
  RecordCiInvestigationFinding = proto3.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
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
  RecordCiInvestigationOverall = proto3.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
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
  RecordCiInvestigationFindingsArgs = proto3.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
    no: 1,
    name: "findings",
    kind: "message",
    T: RecordCiInvestigationFinding,
    repeated: !0
  }, {
    no: 2,
    name: "overall",
    kind: "message",
    T: RecordCiInvestigationOverall,
    opt: !0
  }, {
    no: 3,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  RecordCiInvestigationFindingsSuccess = proto3.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  RecordCiInvestigationFindingsError = proto3.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  RecordCiInvestigationFindingsResult = proto3.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: RecordCiInvestigationFindingsSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: RecordCiInvestigationFindingsError,
    oneof: "result"
  }]),
  RecordCiInvestigationFindingsToolCall = proto3.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: RecordCiInvestigationFindingsArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: RecordCiInvestigationFindingsResult
  }]),
  SendMessageText = proto3.makeMessageType("agent.v1.SendMessageText", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  SendMessageAttachment = proto3.makeMessageType("agent.v1.SendMessageAttachment", () => [{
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
  SendMessageArgs = proto3.makeMessageType("agent.v1.SendMessageArgs", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: SendMessageText,
    oneof: "message"
  }, {
    no: 2,
    name: "attachment",
    kind: "message",
    T: SendMessageAttachment,
    oneof: "message"
  }, {
    no: 3,
    name: "reply_to",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SendMessageSuccess = proto3.makeMessageType("agent.v1.SendMessageSuccess", () => [{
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
  SendMessageError = proto3.makeMessageType("agent.v1.SendMessageError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SendMessageResult = proto3.makeMessageType("agent.v1.SendMessageResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SendMessageSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SendMessageError,
    oneof: "result"
  }]),
  SendMessageToolCall = proto3.makeMessageType("agent.v1.SendMessageToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SendMessageArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SendMessageResult
  }]),
  FetchCloudAgentDataArgs = proto3.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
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
  FetchCloudAgentDataResult = proto3.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: FetchCloudAgentDataSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: FetchCloudAgentDataError,
    oneof: "result"
  }]),
  FetchCloudAgentDataSuccess = proto3.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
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
  FetchCloudAgentDataError = proto3.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  FetchCloudAgentDataToolCall = proto3.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: FetchCloudAgentDataArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: FetchCloudAgentDataResult
  }]),
  SendToUserArgs = proto3.makeMessageType("agent.v1.SendToUserArgs", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  SendToUserSuccess = proto3.makeMessageType("agent.v1.SendToUserSuccess", []),
  SendToUserError = proto3.makeMessageType("agent.v1.SendToUserError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  SendToUserResult = proto3.makeMessageType("agent.v1.SendToUserResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SendToUserSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SendToUserError,
    oneof: "result"
  }]),
  SendToUserToolCall = proto3.makeMessageType("agent.v1.SendToUserToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SendToUserArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SendToUserResult
  }]),
  PiTruncation = proto3.makeMessageType("agent.v1.PiTruncation", () => [{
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
  PiReadToolCall = proto3.makeMessageType("agent.v1.PiReadToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PiReadToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PiReadToolResult
  }]),
  PiReadToolArgs = proto3.makeMessageType("agent.v1.PiReadToolArgs", () => [{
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
  PiReadToolResult = proto3.makeMessageType("agent.v1.PiReadToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PiReadToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PiReadToolError,
    oneof: "result"
  }]),
  PiReadToolSuccess = proto3.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: PiTruncation,
    opt: !0
  }]),
  PiReadToolError = proto3.makeMessageType("agent.v1.PiReadToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  PiBashToolCall = proto3.makeMessageType("agent.v1.PiBashToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PiBashToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PiBashToolResult
  }]),
  PiBashToolArgs = proto3.makeMessageType("agent.v1.PiBashToolArgs", () => [{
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
  PiBashToolResult = proto3.makeMessageType("agent.v1.PiBashToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PiBashToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PiBashToolError,
    oneof: "result"
  }]),
  PiBashToolSuccess = proto3.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: PiTruncation,
    opt: !0
  }, {
    no: 3,
    name: "full_output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PiBashToolError = proto3.makeMessageType("agent.v1.PiBashToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: PiTruncation,
    opt: !0
  }, {
    no: 3,
    name: "full_output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PiEditReplacement = proto3.makeMessageType("agent.v1.PiEditReplacement", () => [{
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
  PiEditToolCall = proto3.makeMessageType("agent.v1.PiEditToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PiEditToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PiEditToolResult
  }]),
  PiEditToolArgs = proto3.makeMessageType("agent.v1.PiEditToolArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edits",
    kind: "message",
    T: PiEditReplacement,
    repeated: !0
  }]),
  PiEditToolResult = proto3.makeMessageType("agent.v1.PiEditToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PiEditToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PiEditToolError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: PiEditToolRejected,
    oneof: "result"
  }]),
  PiEditToolSuccess = proto3.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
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
  PiEditToolError = proto3.makeMessageType("agent.v1.PiEditToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  PiEditToolRejected = proto3.makeMessageType("agent.v1.PiEditToolRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  PiWriteToolCall = proto3.makeMessageType("agent.v1.PiWriteToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PiWriteToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PiWriteToolResult
  }]),
  PiWriteToolArgs = proto3.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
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
  PiWriteToolResult = proto3.makeMessageType("agent.v1.PiWriteToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PiWriteToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PiWriteToolError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: PiWriteToolRejected,
    oneof: "result"
  }]),
  PiWriteToolSuccess = proto3.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }]),
  PiWriteToolError = proto3.makeMessageType("agent.v1.PiWriteToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  PiWriteToolRejected = proto3.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  PiGrepToolCall = proto3.makeMessageType("agent.v1.PiGrepToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PiGrepToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PiGrepToolResult
  }]),
  PiGrepToolArgs = proto3.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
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
  PiGrepToolResult = proto3.makeMessageType("agent.v1.PiGrepToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PiGrepToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PiGrepToolError,
    oneof: "result"
  }]),
  PiGrepToolSuccess = proto3.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: PiTruncation,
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
  PiGrepToolError = proto3.makeMessageType("agent.v1.PiGrepToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  PiFindToolCall = proto3.makeMessageType("agent.v1.PiFindToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PiFindToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PiFindToolResult
  }]),
  PiFindToolArgs = proto3.makeMessageType("agent.v1.PiFindToolArgs", () => [{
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
  PiFindToolResult = proto3.makeMessageType("agent.v1.PiFindToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PiFindToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PiFindToolError,
    oneof: "result"
  }]),
  PiFindToolSuccess = proto3.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: PiTruncation,
    opt: !0
  }, {
    no: 3,
    name: "result_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  PiFindToolError = proto3.makeMessageType("agent.v1.PiFindToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  PiLsToolCall = proto3.makeMessageType("agent.v1.PiLsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PiLsToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: PiLsToolResult
  }]),
  PiLsToolArgs = proto3.makeMessageType("agent.v1.PiLsToolArgs", () => [{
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
  PiLsToolResult = proto3.makeMessageType("agent.v1.PiLsToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PiLsToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: PiLsToolError,
    oneof: "result"
  }]),
  PiLsToolSuccess = proto3.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "truncation",
    kind: "message",
    T: PiTruncation,
    opt: !0
  }, {
    no: 3,
    name: "entry_limit_reached",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  PiLsToolError = proto3.makeMessageType("agent.v1.PiLsToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ConnectScmArgs = proto3.makeMessageType("agent.v1.ConnectScmArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "github",
    kind: "message",
    T: ConnectScmGithub,
    oneof: "target"
  }, {
    no: 3,
    name: "gitlab",
    kind: "message",
    T: ConnectScmGitlab,
    oneof: "target"
  }, {
    no: 4,
    name: "bitbucket",
    kind: "message",
    T: ConnectScmBitbucket,
    oneof: "target"
  }, {
    no: 5,
    name: "azure_devops",
    kind: "message",
    T: ConnectScmAzureDevops,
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
  ConnectScmGitlab = proto3.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
    no: 1,
    name: "instance_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConnectScmBitbucket = proto3.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
    no: 1,
    name: "instance_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConnectScmAzureDevops = proto3.makeMessageType("agent.v1.ConnectScmAzureDevops", []),
  ConnectScmGithub = proto3.makeMessageType("agent.v1.ConnectScmGithub", () => [{
    no: 1,
    name: "repository",
    kind: "message",
    T: ConnectScmGithubRepository
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }])