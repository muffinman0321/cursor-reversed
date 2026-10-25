tc = $e.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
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
    ic = $e.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: mc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: lc,
      oneof: "result"
    }]),
    mc = $e.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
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
    lc = $e.makeMessageType("agent.v1.WriteShellStdinError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    dc = $e.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: tc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ic
    }]),
    cc = $e.makeMessageType("agent.v1.ReflectArgs", () => [{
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
    Tc = $e.makeMessageType("agent.v1.ReflectResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: pc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: _c,
      oneof: "result"
    }]),
    pc = $e.makeMessageType("agent.v1.ReflectSuccess", []),
    _c = $e.makeMessageType("agent.v1.ReflectError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    kc = $e.makeMessageType("agent.v1.ReflectToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: cc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Tc
    }]),
    uc = $e.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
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
    gc = $e.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Ec,
      oneof: "result"
    }]),
    Ec = $e.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []),
    vc = $e.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: uc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: gc
    }]),
    yc = $e.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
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
    Sc = $e.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Rc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ic,
      oneof: "result"
    }]),
    Rc = $e.makeMessageType("agent.v1.StartGrindExecutionSuccess", []),
    Ic = $e.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Nc = $e.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: yc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Sc
    }]),
    fc = $e.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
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
    Oc = $e.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: hc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ac,
      oneof: "result"
    }]),
    hc = $e.makeMessageType("agent.v1.StartGrindPlanningSuccess", []),
    Ac = $e.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Mc = $e.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: fc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Oc
    }]),
    Cc = $e.makeMessageType("agent.v1.WebFetchArgs", () => [{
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
    bc = $e.makeMessageType("agent.v1.WebFetchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Uc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Pc,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Dc,
      oneof: "result"
    }]),
    Uc = $e.makeMessageType("agent.v1.WebFetchSuccess", () => [{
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
      T: yt,
      opt: !0
    }]),
    Pc = $e.makeMessageType("agent.v1.WebFetchError", () => [{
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
    Dc = $e.makeMessageType("agent.v1.WebFetchRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Lc = $e.makeMessageType("agent.v1.WebFetchToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Cc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: bc
    }]),
    Gc = $e.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Cc
    }, {
      no: 2,
      name: "skip_approval",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "smart_mode_approval",
      kind: "message",
      T: St
    }]),
    wc = $e.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: Fc,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Bc,
      oneof: "result"
    }]),
    Fc = $e.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
      localName: "WebFetchRequestResponse_Approved"
    }),
    Bc = $e.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "WebFetchRequestResponse_Rejected"
    }),
    qc = $e.makeEnum("agent.v1.BugfixVerdict", [{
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
    xc = $e.makeMessageType("agent.v1.BugfixResultItem", () => [{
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
      T: $e.getEnumType(qc)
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
    Vc = $e.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "results",
      kind: "message",
      T: xc,
      repeated: !0
    }]),
    Kc = $e.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: xc,
      repeated: !0
    }]),
    Yc = $e.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    jc = $e.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Kc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Yc,
      oneof: "result"
    }]),
    Wc = $e.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Vc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: jc
    }]),
    Hc = $e.makeMessageType("agent.v1.AiAttributionArgs", () => [{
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
    Jc = $e.makeMessageType("agent.v1.AiAttributionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: zc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Xc,
      oneof: "result"
    }]),
    zc = $e.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
      no: 1,
      name: "attribution_text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_location",
      kind: "message",
      T: yt,
      opt: !0
    }]),
    Xc = $e.makeMessageType("agent.v1.AiAttributionError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    $c = $e.makeMessageType("agent.v1.AiAttributionToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Hc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Jc
    }]),
    Qc = $e.makeEnum("agent.v1.MergePrMode", [{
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
    Zc = $e.makeEnum("agent.v1.MergePrMethod", [{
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
    eT = $e.makeEnum("agent.v1.PullRequestStatus", [{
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
    aT = $e.makeMessageType("agent.v1.PrManagementArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "create_pr",
      kind: "message",
      T: nT,
      oneof: "action"
    }, {
      no: 3,
      name: "update_pr",
      kind: "message",
      T: sT,
      oneof: "action"
    }, {
      no: 4,
      name: "post_comment",
      kind: "message",
      T: oT,
      oneof: "action"
    }, {
      no: 5,
      name: "resolve_comment",
      kind: "message",
      T: rT,
      oneof: "action"
    }, {
      no: 6,
      name: "get_ci_status",
      kind: "message",
      T: tT,
      oneof: "action"
    }, {
      no: 7,
      name: "set_pr_status",
      kind: "message",
      T: iT,
      oneof: "action"
    }, {
      no: 8,
      name: "merge_pr",
      kind: "message",
      T: mT,
      oneof: "action"
    }]),
    nT = $e.makeMessageType("agent.v1.CreatePrAction", () => [{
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
    sT = $e.makeMessageType("agent.v1.UpdatePrAction", () => [{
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
    oT = $e.makeMessageType("agent.v1.PostCommentAction", () => [{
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
    rT = $e.makeMessageType("agent.v1.ResolveCommentAction", () => [{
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
    tT = $e.makeMessageType("agent.v1.GetCiStatusAction", () => [{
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
    iT = $e.makeMessageType("agent.v1.SetPrStatusAction", () => [{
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
      T: $e.getEnumType(eT)
    }]),
    mT = $e.makeMessageType("agent.v1.MergePrAction", () => [{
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
      T: $e.getEnumType(Qc)
    }, {
      no: 5,
      name: "method",
      kind: "enum",
      T: $e.getEnumType(Zc)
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
    lT = $e.makeMessageType("agent.v1.PrManagementResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: dT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: cT,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: TT,
      oneof: "result"
    }, {
      no: 4,
      name: "registered",
      kind: "message",
      T: pT,
      oneof: "result"
    }, {
      no: 5,
      name: "needs_confirmation",
      kind: "message",
      T: _T,
      oneof: "result"
    }]),
    dT = $e.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
    cT = $e.makeMessageType("agent.v1.PrManagementError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    TT = $e.makeMessageType("agent.v1.PrManagementRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    pT = $e.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
    _T = $e.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
    kT = $e.makeMessageType("agent.v1.PrManagementToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: aT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: lT
    }]),
    uT = $e.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: aT
    }]),
    gT = $e.makeMessageType("agent.v1.McpAuthArgs", () => [{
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
    ET = $e.makeMessageType("agent.v1.McpAuthResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: vT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: yT,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: ST,
      oneof: "result"
    }]),
    vT = $e.makeMessageType("agent.v1.McpAuthSuccess", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }]),
    yT = $e.makeMessageType("agent.v1.McpAuthError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    ST = $e.makeMessageType("agent.v1.McpAuthRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    RT = $e.makeMessageType("agent.v1.McpAuthToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: gT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ET
    }]),
    IT = $e.makeMessageType("agent.v1.McpAuthRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: gT
    }]),
    NT = $e.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: fT,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: OT,
      oneof: "result"
    }]),
    fT = $e.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
      localName: "McpAuthRequestResponse_Approved"
    }),
    OT = $e.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "McpAuthRequestResponse_Rejected"
    }),
    hT = $e.makeMessageType("agent.v1.AwaitArgs", () => [{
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
    AT = $e.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
    MT = $e.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
    CT = $e.makeMessageType("agent.v1.AwaitError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    bT = $e.makeMessageType("agent.v1.AwaitSuccess", () => [{
      no: 1,
      name: "complete",
      kind: "message",
      T: AT,
      oneof: "await_result"
    }, {
      no: 2,
      name: "still_running",
      kind: "message",
      T: MT,
      oneof: "await_result"
    }]),
    UT = $e.makeMessageType("agent.v1.AwaitResult", () => [{
      no: 1,
      name: "complete",
      kind: "message",
      T: AT,
      oneof: "result"
    }, {
      no: 2,
      name: "still_running",
      kind: "message",
      T: MT,
      oneof: "result"
    }, {
      no: 3,
      name: "error",
      kind: "message",
      T: CT,
      oneof: "result"
    }, {
      no: 4,
      name: "success",
      kind: "message",
      T: bT,
      oneof: "result"
    }]),
    PT = $e.makeMessageType("agent.v1.AwaitToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: hT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: UT
    }]),
    DT = $e.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
    LT = $e.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }]),
    GT = $e.makeMessageType("agent.v1.BlameByFilePathError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    wT = $e.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: LT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: GT,
      oneof: "result"
    }]),
    FT = $e.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: DT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: wT
    }]),
    BT = $e.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
    qT = $e.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: xT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: VT,
      oneof: "result"
    }]),
    xT = $e.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
    VT = $e.makeMessageType("agent.v1.GetMcpToolsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    KT = $e.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: BT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: qT
    }]),
    YT = $e.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
    jT = $e.makeMessageType("agent.v1.ReportBugSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }]),
    WT = $e.makeMessageType("agent.v1.ReportBugError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    HT = $e.makeMessageType("agent.v1.ReportBugResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: jT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: WT,
      oneof: "result"
    }]),
    JT = $e.makeMessageType("agent.v1.ReportBugToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: YT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: HT
    }]),
    zT = $e.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
    XT = $e.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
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
    $T = $e.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    QT = $e.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: XT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: $T,
      oneof: "result"
    }]),
    ZT = $e.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: zT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: QT
    }]),
    ep = $e.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
      no: 1,
      name: "final_summary",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ap = $e.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
      no: 1,
      name: "final_summary",
      kind: "scalar",
      T: 9
    }]),
    np = $e.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    sp = $e.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ap,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: np,
      oneof: "result"
    }]),
    op = $e.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ep
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: sp
    }]),
    rp = $e.makeEnum("agent.v1.ReplaceEnvMode", [{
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
    tp = $e.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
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
    ip = $e.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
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
    mp = $e.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: ip
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(rp)
    }, {
      no: 3,
      name: "checkout_ref_overrides",
      kind: "message",
      T: tp,
      repeated: !0
    }]),
    lp = $e.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
      no: 1,
      name: "setup_logs",
      kind: "scalar",
      T: 9
    }]),
    dp = $e.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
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
    cp = $e.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: lp,
      oneof: "result"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: dp,
      oneof: "result"
    }]),
    Tp = $e.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: mp
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: cp
    }, {
      no: 3,
      name: "associated_pod_key",
      kind: "scalar",
      T: 9
    }]),
    pp = $e.makeMessageType("agent.v1.ReplaceEnvToolCallDelta", () => [{
      no: 1,
      name: "associated_pod_key",
      kind: "scalar",
      T: 9
    }]),
    _p = $e.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
    kp = $e.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: up,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: gp,
      oneof: "result"
    }]),
    up = $e.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
    gp = $e.makeMessageType("agent.v1.EditPrLabelsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Ep = $e.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: _p
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: kp
    }])