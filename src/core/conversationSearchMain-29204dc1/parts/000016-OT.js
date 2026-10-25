OT = i.makeMessageType("agent.v1.ComputerUseAction", () => [{
    no: 1,
    name: "mouse_move",
    kind: "message",
    T: MT,
    oneof: "action"
  }, {
    no: 2,
    name: "click",
    kind: "message",
    T: LT,
    oneof: "action"
  }, {
    no: 3,
    name: "mouse_down",
    kind: "message",
    T: UT,
    oneof: "action"
  }, {
    no: 4,
    name: "mouse_up",
    kind: "message",
    T: xT,
    oneof: "action"
  }, {
    no: 5,
    name: "drag",
    kind: "message",
    T: PT,
    oneof: "action"
  }, {
    no: 6,
    name: "scroll",
    kind: "message",
    T: CT,
    oneof: "action"
  }, {
    no: 7,
    name: "type",
    kind: "message",
    T: FT,
    oneof: "action"
  }, {
    no: 8,
    name: "key",
    kind: "message",
    T: BT,
    oneof: "action"
  }, {
    no: 9,
    name: "wait",
    kind: "message",
    T: GT,
    oneof: "action"
  }, {
    no: 10,
    name: "screenshot",
    kind: "message",
    T: qT,
    oneof: "action"
  }, {
    no: 11,
    name: "cursor_position",
    kind: "message",
    T: WT,
    oneof: "action"
  }]),
  MT = i.makeMessageType("agent.v1.MouseMoveAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: nn
  }]),
  LT = i.makeMessageType("agent.v1.ClickAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: nn,
    opt: !0
  }, {
    no: 2,
    name: "button",
    kind: "enum",
    T: i.getEnumType(Vs)
  }, {
    no: 3,
    name: "count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "modifier_keys",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UT = i.makeMessageType("agent.v1.MouseDownAction", () => [{
    no: 1,
    name: "button",
    kind: "enum",
    T: i.getEnumType(Vs)
  }]),
  xT = i.makeMessageType("agent.v1.MouseUpAction", () => [{
    no: 1,
    name: "button",
    kind: "enum",
    T: i.getEnumType(Vs)
  }]),
  PT = i.makeMessageType("agent.v1.DragAction", () => [{
    no: 1,
    name: "path",
    kind: "message",
    T: nn,
    repeated: !0
  }, {
    no: 2,
    name: "button",
    kind: "enum",
    T: i.getEnumType(Vs)
  }, {
    no: 3,
    name: "modifier_keys",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CT = i.makeMessageType("agent.v1.ScrollAction", () => [{
    no: 1,
    name: "coordinate",
    kind: "message",
    T: nn,
    opt: !0
  }, {
    no: 2,
    name: "direction",
    kind: "enum",
    T: i.getEnumType(bT)
  }, {
    no: 3,
    name: "amount",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "modifier_keys",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  FT = i.makeMessageType("agent.v1.TypeAction", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  BT = i.makeMessageType("agent.v1.KeyAction", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hold_duration_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "stroke",
    kind: "enum",
    T: i.getEnumType(IT)
  }]),
  GT = i.makeMessageType("agent.v1.WaitAction", () => [{
    no: 1,
    name: "duration_ms",
    kind: "scalar",
    T: 5
  }]),
  qT = i.makeMessageType("agent.v1.ScreenshotAction", []),
  WT = i.makeMessageType("agent.v1.CursorPositionAction", []),
  $T = i.makeMessageType("agent.v1.ComputerUseResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: JT,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: VT,
    oneof: "result"
  }]),
  JT = i.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
    no: 1,
    name: "action_count",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "duration_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "screenshot",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "log",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "screenshot_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "cursor_position",
    kind: "message",
    T: nn,
    opt: !0
  }, {
    no: 7,
    name: "settle_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "driver",
    kind: "enum",
    T: i.getEnumType(Nc),
    opt: !0
  }]),
  VT = i.makeMessageType("agent.v1.ComputerUseError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "action_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "duration_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "log",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "screenshot",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "screenshot_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "driver",
    kind: "enum",
    T: i.getEnumType(Nc),
    opt: !0
  }]),
  HT = i.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: NT
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: $T
  }]),
  YT = i.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
    no: 1,
    name: "shell_id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "chars",
    kind: "scalar",
    T: 9
  }]),
  KT = i.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: zT,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: XT,
    oneof: "result"
  }]),
  zT = i.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
    no: 1,
    name: "shell_id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "terminal_file_length_before_input_written",
    kind: "scalar",
    T: 13
  }]),
  XT = i.makeMessageType("agent.v1.WriteShellStdinError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  jT = i.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: YT
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: KT
  }]),
  QT = i.makeMessageType("agent.v1.ReflectArgs", () => [{
    no: 1,
    name: "unexpected_action_outcomes",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relevant_instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "scenario_analysis",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "critical_synthesis",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "next_steps",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  ZT = i.makeMessageType("agent.v1.ReflectResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: e2,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: t2,
    oneof: "result"
  }]),
  e2 = i.makeMessageType("agent.v1.ReflectSuccess", []),
  t2 = i.makeMessageType("agent.v1.ReflectError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  n2 = i.makeMessageType("agent.v1.ReflectToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: QT
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ZT
  }]),
  a2 = i.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
    no: 2,
    name: "install_command",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_command",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dockerfile_contents",
    kind: "scalar",
    T: 9
  }]),
  s2 = i.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: r2,
    oneof: "result"
  }]),
  r2 = i.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []),
  i2 = i.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: a2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: s2
  }]),
  o2 = i.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
    no: 1,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  l2 = i.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: c2,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: u2,
    oneof: "result"
  }]),
  c2 = i.makeMessageType("agent.v1.StartGrindExecutionSuccess", []),
  u2 = i.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  d2 = i.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: o2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: l2
  }]),
  m2 = i.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
    no: 1,
    name: "explanation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  g2 = i.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: h2,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: p2,
    oneof: "result"
  }]),
  h2 = i.makeMessageType("agent.v1.StartGrindPlanningSuccess", []),
  p2 = i.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  f2 = i.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: m2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: g2
  }]),
  T2 = i.makeMessageType("agent.v1.WebFetchArgs", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  _2 = i.makeMessageType("agent.v1.WebFetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: k2,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: v2,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: E2,
    oneof: "result"
  }]),
  k2 = i.makeMessageType("agent.v1.WebFetchSuccess", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "markdown",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "output_location",
    kind: "message",
    T: pt,
    opt: !0
  }]),
  v2 = i.makeMessageType("agent.v1.WebFetchError", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  E2 = i.makeMessageType("agent.v1.WebFetchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  y2 = i.makeMessageType("agent.v1.WebFetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: T2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: _2
  }]),
  S2 = i.makeEnum("agent.v1.BugfixVerdict", [{
    no: 0,
    name: "BUGFIX_VERDICT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BUGFIX_VERDICT_FIXED",
    localName: "FIXED"
  }, {
    no: 2,
    name: "BUGFIX_VERDICT_FALSE_POSITIVE",
    localName: "FALSE_POSITIVE"
  }, {
    no: 3,
    name: "BUGFIX_VERDICT_COULD_NOT_FIX",
    localName: "COULD_NOT_FIX"
  }, {
    no: 4,
    name: "BUGFIX_VERDICT_RESOLVED_BY_OTHER_FIX",
    localName: "RESOLVED_BY_OTHER_FIX"
  }]),
  Dc = i.makeMessageType("agent.v1.BugfixResultItem", () => [{
    no: 1,
    name: "bug_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bug_title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "verdict",
    kind: "enum",
    T: i.getEnumType(S2)
  }, {
    no: 4,
    name: "explanation",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "severity",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  R2 = i.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
    no: 1,
    name: "summary",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "results",
    kind: "message",
    T: Dc,
    repeated: !0
  }]),
  A2 = i.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Dc,
    repeated: !0
  }]),
  w2 = i.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  b2 = i.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: A2,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: w2,
    oneof: "result"
  }]),
  I2 = i.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: R2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: b2
  }]),
  N2 = i.makeMessageType("agent.v1.AiAttributionArgs", () => [{
    no: 5,
    name: "file_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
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
  }, {
    no: 6,
    name: "commit_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "output_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "max_commits",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "include_line_ranges",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  D2 = i.makeMessageType("agent.v1.AiAttributionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: O2,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: M2,
    oneof: "result"
  }]),
  O2 = i.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
    no: 1,
    name: "attribution_text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_location",
    kind: "message",
    T: pt,
    opt: !0
  }]),
  M2 = i.makeMessageType("agent.v1.AiAttributionError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  L2 = i.makeMessageType("agent.v1.AiAttributionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: N2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: D2
  }]),
  U2 = i.makeEnum("agent.v1.MergePrMode", [{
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
  x2 = i.makeEnum("agent.v1.MergePrMethod", [{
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
  P2 = i.makeEnum("agent.v1.PullRequestStatus", [{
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
  C2 = i.makeMessageType("agent.v1.PrManagementArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "create_pr",
    kind: "message",
    T: F2,
    oneof: "action"
  }, {
    no: 3,
    name: "update_pr",
    kind: "message",
    T: B2,
    oneof: "action"
  }, {
    no: 4,
    name: "post_comment",
    kind: "message",
    T: G2,
    oneof: "action"
  }, {
    no: 5,
    name: "resolve_comment",
    kind: "message",
    T: q2,
    oneof: "action"
  }, {
    no: 6,
    name: "get_ci_status",
    kind: "message",
    T: W2,
    oneof: "action"
  }, {
    no: 7,
    name: "set_pr_status",
    kind: "message",
    T: $2,
    oneof: "action"
  }, {
    no: 8,
    name: "merge_pr",
    kind: "message",
    T: J2,
    oneof: "action"
  }]),
  F2 = i.makeMessageType("agent.v1.CreatePrAction", () => [{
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
  B2 = i.makeMessageType("agent.v1.UpdatePrAction", () => [{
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
  G2 = i.makeMessageType("agent.v1.PostCommentAction", () => [{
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
  q2 = i.makeMessageType("agent.v1.ResolveCommentAction", () => [{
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
  W2 = i.makeMessageType("agent.v1.GetCiStatusAction", () => [{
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
  $2 = i.makeMessageType("agent.v1.SetPrStatusAction", () => [{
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
    T: i.getEnumType(P2)
  }]),
  J2 = i.makeMessageType("agent.v1.MergePrAction", () => [{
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
    T: i.getEnumType(U2)
  }, {
    no: 5,
    name: "method",
    kind: "enum",
    T: i.getEnumType(x2)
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
  V2 = i.makeMessageType("agent.v1.PrManagementResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: H2,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Y2,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: K2,
    oneof: "result"
  }, {
    no: 4,
    name: "registered",
    kind: "message",
    T: z2,
    oneof: "result"
  }, {
    no: 5,
    name: "needs_confirmation",
    kind: "message",
    T: X2,
    oneof: "result"
  }]),
  H2 = i.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
  Y2 = i.makeMessageType("agent.v1.PrManagementError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  K2 = i.makeMessageType("agent.v1.PrManagementRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  z2 = i.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
  X2 = i.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
  j2 = i.makeMessageType("agent.v1.PrManagementToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: C2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: V2
  }]),
  Q2 = i.makeMessageType("agent.v1.McpAuthArgs", () => [{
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
  Z2 = i.makeMessageType("agent.v1.McpAuthResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: e9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: t9,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: n9,
    oneof: "result"
  }]),
  e9 = i.makeMessageType("agent.v1.McpAuthSuccess", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }]),
  t9 = i.makeMessageType("agent.v1.McpAuthError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  n9 = i.makeMessageType("agent.v1.McpAuthRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  a9 = i.makeMessageType("agent.v1.McpAuthToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Q2
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Z2
  }]),
  s9 = i.makeMessageType("agent.v1.AwaitArgs", () => [{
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
  Oc = i.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
  Mc = i.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
  r9 = i.makeMessageType("agent.v1.AwaitError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  i9 = i.makeMessageType("agent.v1.AwaitSuccess", () => [{
    no: 1,
    name: "complete",
    kind: "message",
    T: Oc,
    oneof: "await_result"
  }, {
    no: 2,
    name: "still_running",
    kind: "message",
    T: Mc,
    oneof: "await_result"
  }]),
  o9 = i.makeMessageType("agent.v1.AwaitResult", () => [{
    no: 1,
    name: "complete",
    kind: "message",
    T: Oc,
    oneof: "result"
  }, {
    no: 2,
    name: "still_running",
    kind: "message",
    T: Mc,
    oneof: "result"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: r9,
    oneof: "result"
  }, {
    no: 4,
    name: "success",
    kind: "message",
    T: i9,
    oneof: "result"
  }]),
  l9 = i.makeMessageType("agent.v1.AwaitToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: s9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: o9
  }]),
  c9 = i.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
  u9 = i.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  d9 = i.makeMessageType("agent.v1.BlameByFilePathError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  m9 = i.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: u9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: d9,
    oneof: "result"
  }]),
  g9 = i.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: c9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: m9
  }]),
  h9 = i.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
  p9 = i.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: f9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: T9,
    oneof: "result"
  }]),
  f9 = i.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
  T9 = i.makeMessageType("agent.v1.GetMcpToolsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  _9 = i.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: h9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: p9
  }]),
  k9 = i.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
  v9 = i.makeMessageType("agent.v1.ReportBugSuccess", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9
  }]),
  E9 = i.makeMessageType("agent.v1.ReportBugError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  y9 = i.makeMessageType("agent.v1.ReportBugResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: v9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: E9,
    oneof: "result"
  }]),
  S9 = i.makeMessageType("agent.v1.ReportBugToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: k9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: y9
  }]),
  R9 = i.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
  A9 = i.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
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
  w9 = i.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  b9 = i.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: A9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: w9,
    oneof: "result"
  }]),
  I9 = i.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: R9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: b9
  }]),
  N9 = i.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
    no: 1,
    name: "final_summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  D9 = i.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
    no: 1,
    name: "final_summary",
    kind: "scalar",
    T: 9
  }]),
  O9 = i.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  M9 = i.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: D9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: O9,
    oneof: "result"
  }]),
  L9 = i.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: N9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: M9
  }]),
  U9 = i.makeEnum("agent.v1.ReplaceEnvMode", [{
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
  x9 = i.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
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
  P9 = i.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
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
  C9 = i.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: P9
  }, {
    no: 2,
    name: "mode",
    kind: "enum",
    T: i.getEnumType(U9)
  }, {
    no: 3,
    name: "checkout_ref_overrides",
    kind: "message",
    T: x9,
    repeated: !0
  }]),
  F9 = i.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
    no: 1,
    name: "setup_logs",
    kind: "scalar",
    T: 9
  }]),
  B9 = i.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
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
  G9 = i.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: F9,
    oneof: "result"
  }, {
    no: 2,
    name: "failure",
    kind: "message",
    T: B9,
    oneof: "result"
  }]),
  q9 = i.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: C9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: G9
  }, {
    no: 3,
    name: "associated_pod_key",
    kind: "scalar",
    T: 9
  }]),
  W9 = i.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
  $9 = i.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: J9,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: V9,
    oneof: "result"
  }]),
  J9 = i.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
  V9 = i.makeMessageType("agent.v1.EditPrLabelsError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  H9 = i.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: W9
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: $9
  }])