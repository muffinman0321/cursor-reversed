zd = $e.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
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
    Zd = $e.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ec,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: ac,
      oneof: "result"
    }]),
    ec = $e.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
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
    ac = $e.makeMessageType("agent.v1.WriteShellStdinError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    nc = $e.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: zd
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Zd
    }]),
    oc = $e.makeMessageType("agent.v1.ReflectArgs", () => [{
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
    sc = $e.makeMessageType("agent.v1.ReflectResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: tc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: rc,
      oneof: "result"
    }]),
    tc = $e.makeMessageType("agent.v1.ReflectSuccess", []),
    rc = $e.makeMessageType("agent.v1.ReflectError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    ic = $e.makeMessageType("agent.v1.ReflectToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: oc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: sc
    }]),
    mc = $e.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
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
    lc = $e.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: dc,
      oneof: "result"
    }]),
    dc = $e.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []),
    cc = $e.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: mc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: lc
    }]),
    Tc = $e.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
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
    _c = $e.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: pc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: kc,
      oneof: "result"
    }]),
    pc = $e.makeMessageType("agent.v1.StartGrindExecutionSuccess", []),
    kc = $e.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    uc = $e.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Tc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: _c
    }]),
    gc = $e.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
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
    Ec = $e.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: vc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Nc,
      oneof: "result"
    }]),
    vc = $e.makeMessageType("agent.v1.StartGrindPlanningSuccess", []),
    Nc = $e.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    fc = $e.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: gc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Ec
    }]),
    yc = $e.makeMessageType("agent.v1.WebFetchArgs", () => [{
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
    Sc = $e.makeMessageType("agent.v1.WebFetchResult", () => [{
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
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Oc,
      oneof: "result"
    }]),
    Rc = $e.makeMessageType("agent.v1.WebFetchSuccess", () => [{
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
      T: vr,
      opt: !0
    }]),
    Ic = $e.makeMessageType("agent.v1.WebFetchError", () => [{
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
    Oc = $e.makeMessageType("agent.v1.WebFetchRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Ac = $e.makeMessageType("agent.v1.WebFetchToolCall", () => [{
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
    Cc = $e.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: yc
    }, {
      no: 2,
      name: "skip_approval",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "smart_mode_approval",
      kind: "message",
      T: Nr
    }]),
    hc = $e.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: Mc,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Pc,
      oneof: "result"
    }]),
    Mc = $e.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
      localName: "WebFetchRequestResponse_Approved"
    }),
    Pc = $e.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "WebFetchRequestResponse_Rejected"
    }),
    Dc = $e.makeEnum("agent.v1.BugfixVerdict", [{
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
    bc = $e.makeMessageType("agent.v1.BugfixResultItem", () => [{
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
      T: $e.getEnumType(Dc)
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
    Uc = $e.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "results",
      kind: "message",
      T: bc,
      repeated: !0
    }]),
    Lc = $e.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: bc,
      repeated: !0
    }]),
    Fc = $e.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    wc = $e.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Lc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Fc,
      oneof: "result"
    }]),
    Bc = $e.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Uc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: wc
    }]),
    Gc = $e.makeMessageType("agent.v1.AiAttributionArgs", () => [{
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
    xc = $e.makeMessageType("agent.v1.AiAttributionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Vc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: qc,
      oneof: "result"
    }]),
    Vc = $e.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
      no: 1,
      name: "attribution_text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_location",
      kind: "message",
      T: vr,
      opt: !0
    }]),
    qc = $e.makeMessageType("agent.v1.AiAttributionError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Yc = $e.makeMessageType("agent.v1.AiAttributionToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Gc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: xc
    }]),
    Jc = $e.makeEnum("agent.v1.MergePrMode", [{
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
    Kc = $e.makeEnum("agent.v1.MergePrMethod", [{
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
    Wc = $e.makeEnum("agent.v1.PullRequestStatus", [{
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
    jc = $e.makeMessageType("agent.v1.PrManagementArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "create_pr",
      kind: "message",
      T: Hc,
      oneof: "action"
    }, {
      no: 3,
      name: "update_pr",
      kind: "message",
      T: Xc,
      oneof: "action"
    }, {
      no: 4,
      name: "post_comment",
      kind: "message",
      T: $c,
      oneof: "action"
    }, {
      no: 5,
      name: "resolve_comment",
      kind: "message",
      T: Qc,
      oneof: "action"
    }, {
      no: 6,
      name: "get_ci_status",
      kind: "message",
      T: zc,
      oneof: "action"
    }, {
      no: 7,
      name: "set_pr_status",
      kind: "message",
      T: Zc,
      oneof: "action"
    }, {
      no: 8,
      name: "merge_pr",
      kind: "message",
      T: eT,
      oneof: "action"
    }]),
    Hc = $e.makeMessageType("agent.v1.CreatePrAction", () => [{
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
    Xc = $e.makeMessageType("agent.v1.UpdatePrAction", () => [{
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
    $c = $e.makeMessageType("agent.v1.PostCommentAction", () => [{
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
    Qc = $e.makeMessageType("agent.v1.ResolveCommentAction", () => [{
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
    zc = $e.makeMessageType("agent.v1.GetCiStatusAction", () => [{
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
    Zc = $e.makeMessageType("agent.v1.SetPrStatusAction", () => [{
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
      T: $e.getEnumType(Wc)
    }]),
    eT = $e.makeMessageType("agent.v1.MergePrAction", () => [{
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
      T: $e.getEnumType(Jc)
    }, {
      no: 5,
      name: "method",
      kind: "enum",
      T: $e.getEnumType(Kc)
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
    aT = $e.makeMessageType("agent.v1.PrManagementResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: nT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: oT,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: sT,
      oneof: "result"
    }, {
      no: 4,
      name: "registered",
      kind: "message",
      T: tT,
      oneof: "result"
    }, {
      no: 5,
      name: "needs_confirmation",
      kind: "message",
      T: rT,
      oneof: "result"
    }]),
    nT = $e.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
    oT = $e.makeMessageType("agent.v1.PrManagementError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    sT = $e.makeMessageType("agent.v1.PrManagementRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    tT = $e.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
    rT = $e.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
    iT = $e.makeMessageType("agent.v1.PrManagementToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: jc
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: aT
    }]),
    mT = $e.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: jc
    }]),
    lT = $e.makeMessageType("agent.v1.McpAuthArgs", () => [{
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
    dT = $e.makeMessageType("agent.v1.McpAuthResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: cT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: TT,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: _T,
      oneof: "result"
    }]),
    cT = $e.makeMessageType("agent.v1.McpAuthSuccess", () => [{
      no: 1,
      name: "server_identifier",
      kind: "scalar",
      T: 9
    }]),
    TT = $e.makeMessageType("agent.v1.McpAuthError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    _T = $e.makeMessageType("agent.v1.McpAuthRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    pT = $e.makeMessageType("agent.v1.McpAuthToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: lT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: dT
    }]),
    kT = $e.makeMessageType("agent.v1.McpAuthRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: lT
    }]),
    uT = $e.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: gT,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: ET,
      oneof: "result"
    }]),
    gT = $e.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
      localName: "McpAuthRequestResponse_Approved"
    }),
    ET = $e.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "McpAuthRequestResponse_Rejected"
    }),
    vT = $e.makeMessageType("agent.v1.AwaitArgs", () => [{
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
    NT = $e.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
    fT = $e.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
    yT = $e.makeMessageType("agent.v1.AwaitError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    ST = $e.makeMessageType("agent.v1.AwaitSuccess", () => [{
      no: 1,
      name: "complete",
      kind: "message",
      T: NT,
      oneof: "await_result"
    }, {
      no: 2,
      name: "still_running",
      kind: "message",
      T: fT,
      oneof: "await_result"
    }]),
    RT = $e.makeMessageType("agent.v1.AwaitResult", () => [{
      no: 1,
      name: "complete",
      kind: "message",
      T: NT,
      oneof: "result"
    }, {
      no: 2,
      name: "still_running",
      kind: "message",
      T: fT,
      oneof: "result"
    }, {
      no: 3,
      name: "error",
      kind: "message",
      T: yT,
      oneof: "result"
    }, {
      no: 4,
      name: "success",
      kind: "message",
      T: ST,
      oneof: "result"
    }]),
    IT = $e.makeMessageType("agent.v1.AwaitToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: vT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: RT
    }]),
    OT = $e.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
    AT = $e.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }]),
    CT = $e.makeMessageType("agent.v1.BlameByFilePathError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    hT = $e.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: AT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: CT,
      oneof: "result"
    }]),
    MT = $e.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: OT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: hT
    }]),
    PT = $e.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
    DT = $e.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: bT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: UT,
      oneof: "result"
    }]),
    bT = $e.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
    UT = $e.makeMessageType("agent.v1.GetMcpToolsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    LT = $e.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: PT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: DT
    }]),
    FT = $e.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
    wT = $e.makeMessageType("agent.v1.ReportBugSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }]),
    BT = $e.makeMessageType("agent.v1.ReportBugError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    GT = $e.makeMessageType("agent.v1.ReportBugResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: wT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: BT,
      oneof: "result"
    }]),
    xT = $e.makeMessageType("agent.v1.ReportBugToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: FT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: GT
    }]),
    VT = $e.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
    qT = $e.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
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
    YT = $e.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    JT = $e.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: qT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: YT,
      oneof: "result"
    }]),
    KT = $e.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: VT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: JT
    }]),
    WT = $e.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
      no: 1,
      name: "final_summary",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    jT = $e.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
      no: 1,
      name: "final_summary",
      kind: "scalar",
      T: 9
    }]),
    HT = $e.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    XT = $e.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: jT,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: HT,
      oneof: "result"
    }]),
    $T = $e.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: WT
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: XT
    }]),
    QT = $e.makeEnum("agent.v1.ReplaceEnvMode", [{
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
    zT = $e.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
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
    ZT = $e.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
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
    e_ = $e.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
      no: 1,
      name: "config",
      kind: "message",
      T: ZT
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(QT)
    }, {
      no: 3,
      name: "checkout_ref_overrides",
      kind: "message",
      T: zT,
      repeated: !0
    }]),
    a_ = $e.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
      no: 1,
      name: "setup_logs",
      kind: "scalar",
      T: 9
    }]),
    n_ = $e.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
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
    o_ = $e.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: a_,
      oneof: "result"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: n_,
      oneof: "result"
    }]),
    s_ = $e.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: e_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: o_
    }, {
      no: 3,
      name: "associated_pod_key",
      kind: "scalar",
      T: 9
    }]),
    t_ = $e.makeMessageType("agent.v1.ReplaceEnvToolCallDelta", () => [{
      no: 1,
      name: "associated_pod_key",
      kind: "scalar",
      T: 9
    }]),
    r_ = $e.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
    i_ = $e.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: m_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: l_,
      oneof: "result"
    }]),
    m_ = $e.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
    l_ = $e.makeMessageType("agent.v1.EditPrLabelsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    d_ = $e.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: r_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: i_
    }])