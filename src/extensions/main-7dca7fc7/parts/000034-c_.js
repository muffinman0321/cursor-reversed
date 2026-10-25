c_ = $e.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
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
    T_ = $e.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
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
    __ = $e.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
      no: 1,
      name: "findings",
      kind: "message",
      T: c_,
      repeated: !0
    }, {
      no: 2,
      name: "overall",
      kind: "message",
      T: T_,
      opt: !0
    }, {
      no: 3,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    p_ = $e.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    k_ = $e.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    u_ = $e.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: p_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: k_,
      oneof: "result"
    }]),
    g_ = $e.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: __
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: u_
    }]),
    E_ = $e.makeMessageType("agent.v1.SendMessageText", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }]),
    v_ = $e.makeMessageType("agent.v1.SendMessageAttachment", () => [{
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
    N_ = $e.makeMessageType("agent.v1.SendMessageArgs", () => [{
      no: 1,
      name: "text",
      kind: "message",
      T: E_,
      oneof: "message"
    }, {
      no: 2,
      name: "attachment",
      kind: "message",
      T: v_,
      oneof: "message"
    }, {
      no: 3,
      name: "reply_to",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    f_ = $e.makeMessageType("agent.v1.SendMessageSuccess", () => [{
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
    y_ = $e.makeMessageType("agent.v1.SendMessageError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    S_ = $e.makeMessageType("agent.v1.SendMessageResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: f_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: y_,
      oneof: "result"
    }]),
    R_ = $e.makeMessageType("agent.v1.SendMessageToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: N_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: S_
    }]),
    I_ = $e.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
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
    O_ = $e.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: A_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: C_,
      oneof: "result"
    }]),
    A_ = $e.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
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
    C_ = $e.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    h_ = $e.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: I_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: O_
    }]),
    M_ = $e.makeMessageType("agent.v1.SendToUserArgs", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }]),
    P_ = $e.makeMessageType("agent.v1.SendToUserSuccess", []),
    D_ = $e.makeMessageType("agent.v1.SendToUserError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    b_ = $e.makeMessageType("agent.v1.SendToUserResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: P_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: D_,
      oneof: "result"
    }]),
    U_ = $e.makeMessageType("agent.v1.SendToUserToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: M_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: b_
    }]),
    L_ = $e.makeMessageType("agent.v1.PiTruncation", () => [{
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
    F_ = $e.makeMessageType("agent.v1.PiReadToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: w_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: B_
    }]),
    w_ = $e.makeMessageType("agent.v1.PiReadToolArgs", () => [{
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
    B_ = $e.makeMessageType("agent.v1.PiReadToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: G_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: x_,
      oneof: "result"
    }]),
    G_ = $e.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "truncation",
      kind: "message",
      T: L_,
      opt: !0
    }]),
    x_ = $e.makeMessageType("agent.v1.PiReadToolError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    V_ = $e.makeMessageType("agent.v1.PiBashToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: q_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Y_
    }]),
    q_ = $e.makeMessageType("agent.v1.PiBashToolArgs", () => [{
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
    Y_ = $e.makeMessageType("agent.v1.PiBashToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: J_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: K_,
      oneof: "result"
    }]),
    J_ = $e.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "truncation",
      kind: "message",
      T: L_,
      opt: !0
    }, {
      no: 3,
      name: "full_output_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    K_ = $e.makeMessageType("agent.v1.PiBashToolError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "truncation",
      kind: "message",
      T: L_,
      opt: !0
    }, {
      no: 3,
      name: "full_output_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    W_ = $e.makeMessageType("agent.v1.PiEditReplacement", () => [{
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
    j_ = $e.makeMessageType("agent.v1.PiEditToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: H_
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: X_
    }]),
    H_ = $e.makeMessageType("agent.v1.PiEditToolArgs", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "edits",
      kind: "message",
      T: W_,
      repeated: !0
    }]),
    X_ = $e.makeMessageType("agent.v1.PiEditToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: $_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Q_,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: z_,
      oneof: "result"
    }]),
    $_ = $e.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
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
    Q_ = $e.makeMessageType("agent.v1.PiEditToolError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    z_ = $e.makeMessageType("agent.v1.PiEditToolRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Z_ = $e.makeMessageType("agent.v1.PiWriteToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ep
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ap
    }]),
    ep = $e.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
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
    ap = $e.makeMessageType("agent.v1.PiWriteToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: np,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: op,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: sp,
      oneof: "result"
    }]),
    np = $e.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }]),
    op = $e.makeMessageType("agent.v1.PiWriteToolError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    sp = $e.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    tp = $e.makeMessageType("agent.v1.PiGrepToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: rp
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ip
    }]),
    rp = $e.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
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
    ip = $e.makeMessageType("agent.v1.PiGrepToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: mp,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: lp,
      oneof: "result"
    }]),
    mp = $e.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "truncation",
      kind: "message",
      T: L_,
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
    lp = $e.makeMessageType("agent.v1.PiGrepToolError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    dp = $e.makeMessageType("agent.v1.PiFindToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: cp
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Tp
    }]),
    cp = $e.makeMessageType("agent.v1.PiFindToolArgs", () => [{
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
    Tp = $e.makeMessageType("agent.v1.PiFindToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: _p,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: pp,
      oneof: "result"
    }]),
    _p = $e.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "truncation",
      kind: "message",
      T: L_,
      opt: !0
    }, {
      no: 3,
      name: "result_limit_reached",
      kind: "scalar",
      T: 13,
      opt: !0
    }]),
    pp = $e.makeMessageType("agent.v1.PiFindToolError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    kp = $e.makeMessageType("agent.v1.PiLsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: up
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: gp
    }]),
    up = $e.makeMessageType("agent.v1.PiLsToolArgs", () => [{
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
    gp = $e.makeMessageType("agent.v1.PiLsToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Ep,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: vp,
      oneof: "result"
    }]),
    Ep = $e.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
      no: 1,
      name: "output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "truncation",
      kind: "message",
      T: L_,
      opt: !0
    }, {
      no: 3,
      name: "entry_limit_reached",
      kind: "scalar",
      T: 13,
      opt: !0
    }]),
    vp = $e.makeMessageType("agent.v1.PiLsToolError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Np = $e.makeMessageType("agent.v1.ConnectScmArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "github",
      kind: "message",
      T: Rp,
      oneof: "target"
    }, {
      no: 3,
      name: "gitlab",
      kind: "message",
      T: fp,
      oneof: "target"
    }, {
      no: 4,
      name: "bitbucket",
      kind: "message",
      T: yp,
      oneof: "target"
    }, {
      no: 5,
      name: "azure_devops",
      kind: "message",
      T: Sp,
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
    fp = $e.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
      no: 1,
      name: "instance_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    yp = $e.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
      no: 1,
      name: "instance_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Sp = $e.makeMessageType("agent.v1.ConnectScmAzureDevops", []),
    Rp = $e.makeMessageType("agent.v1.ConnectScmGithub", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: Ip
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ip = $e.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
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
    Op = $e.makeMessageType("agent.v1.ConnectScmResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Ap,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Cp,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: hp,
      oneof: "result"
    }, {
      no: 4,
      name: "scm_target",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ap = $e.makeMessageType("agent.v1.ConnectScmSuccess", []),
    Cp = $e.makeMessageType("agent.v1.ConnectScmError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    hp = $e.makeMessageType("agent.v1.ConnectScmRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Mp = $e.makeMessageType("agent.v1.ConnectScmToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Np
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Op
    }]),
    Pp = $e.makeMessageType("agent.v1.ConnectScmRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Np
    }]),
    Dp = $e.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: bp,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Up,
      oneof: "result"
    }, {
      no: 3,
      name: "failed",
      kind: "message",
      T: Lp,
      oneof: "result"
    }]),
    bp = $e.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
      no: 1,
      name: "scm_target",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "ConnectScmRequestResponse_Approved"
    }),
    Up = $e.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "recorded_args",
      kind: "message",
      T: Np,
      opt: !0
    }], {
      localName: "ConnectScmRequestResponse_Rejected"
    }),
    Lp = $e.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }], {
      localName: "ConnectScmRequestResponse_Failed"
    }),
    Fp = $e.makeEnum("agent.v1.ConversationSearchSource", [{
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
    wp = $e.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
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
    Bp = $e.makeMessageType("agent.v1.ConversationSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Gp,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Vp,
      oneof: "result"
    }]),
    Gp = $e.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
      no: 1,
      name: "hits",
      kind: "message",
      T: xp,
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
    xp = $e.makeMessageType("agent.v1.ConversationSearchHit", () => [{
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
      T: $e.getEnumType(Fp)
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
    Vp = $e.makeMessageType("agent.v1.ConversationSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    qp = $e.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: wp
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Bp
    }]),
    Yp = $e.makeEnum("agent.v1.GoalStatus", [{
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
    Jp = $e.makeMessageType("agent.v1.CreateGoalArgs", () => [{
      no: 1,
      name: "objective",
      kind: "scalar",
      T: 9
    }]),
    Kp = $e.makeMessageType("agent.v1.CreateGoalSuccess", []),
    Wp = $e.makeMessageType("agent.v1.GoalError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    jp = $e.makeMessageType("agent.v1.CreateGoalResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Kp,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Wp,
      oneof: "result"
    }]),
    Hp = $e.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Jp
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: jp
    }]),
    Xp = $e.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(Yp)
    }]),
    $p = $e.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(Yp)
    }]),
    Qp = $e.makeMessageType("agent.v1.UpdateGoalResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: $p,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Wp,
      oneof: "result"
    }]),
    zp = $e.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Xp
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Qp
    }])