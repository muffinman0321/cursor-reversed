US = ws.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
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
      FS = ws.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: LS,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: xS,
        oneof: "result"
      }]),
      LS = ws.makeMessageType("agent.v1.StartGrindPlanningSuccess", []),
      xS = ws.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      GS = ws.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: US
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: FS
      }]),
      BS = ws.makeMessageType("agent.v1.WebFetchArgs", () => [{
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
      qS = ws.makeMessageType("agent.v1.WebFetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: VS,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: WS,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: HS,
        oneof: "result"
      }]),
      VS = ws.makeMessageType("agent.v1.WebFetchSuccess", () => [{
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
        T: qm,
        opt: !0
      }]),
      WS = ws.makeMessageType("agent.v1.WebFetchError", () => [{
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
      HS = ws.makeMessageType("agent.v1.WebFetchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      $S = ws.makeMessageType("agent.v1.WebFetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: BS
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: qS
      }]),
      KS = ws.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: BS
      }, {
        no: 2,
        name: "skip_approval",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "smart_mode_approval",
        kind: "message",
        T: Vm
      }]),
      jS = ws.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: YS,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: JS,
        oneof: "result"
      }]),
      YS = ws.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
        localName: "WebFetchRequestResponse_Approved"
      }),
      JS = ws.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebFetchRequestResponse_Rejected"
      }),
      zS = ws.makeEnum("agent.v1.MergePrMode", [{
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
      XS = ws.makeEnum("agent.v1.MergePrMethod", [{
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
      QS = ws.makeEnum("agent.v1.PullRequestStatus", [{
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
      ZS = ws.makeMessageType("agent.v1.PrManagementArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "create_pr",
        kind: "message",
        T: eR,
        oneof: "action"
      }, {
        no: 3,
        name: "update_pr",
        kind: "message",
        T: aR,
        oneof: "action"
      }, {
        no: 4,
        name: "post_comment",
        kind: "message",
        T: nR,
        oneof: "action"
      }, {
        no: 5,
        name: "resolve_comment",
        kind: "message",
        T: tR,
        oneof: "action"
      }, {
        no: 6,
        name: "get_ci_status",
        kind: "message",
        T: sR,
        oneof: "action"
      }, {
        no: 7,
        name: "set_pr_status",
        kind: "message",
        T: oR,
        oneof: "action"
      }, {
        no: 8,
        name: "merge_pr",
        kind: "message",
        T: rR,
        oneof: "action"
      }]),
      eR = ws.makeMessageType("agent.v1.CreatePrAction", () => [{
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
      aR = ws.makeMessageType("agent.v1.UpdatePrAction", () => [{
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
      nR = ws.makeMessageType("agent.v1.PostCommentAction", () => [{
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
      tR = ws.makeMessageType("agent.v1.ResolveCommentAction", () => [{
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
      sR = ws.makeMessageType("agent.v1.GetCiStatusAction", () => [{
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
      oR = ws.makeMessageType("agent.v1.SetPrStatusAction", () => [{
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
        T: ws.getEnumType(QS)
      }]),
      rR = ws.makeMessageType("agent.v1.MergePrAction", () => [{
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
        T: ws.getEnumType(zS)
      }, {
        no: 5,
        name: "method",
        kind: "enum",
        T: ws.getEnumType(XS)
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
      iR = ws.makeMessageType("agent.v1.PrManagementResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: mR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: dR,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: lR,
        oneof: "result"
      }, {
        no: 4,
        name: "registered",
        kind: "message",
        T: pR,
        oneof: "result"
      }, {
        no: 5,
        name: "needs_confirmation",
        kind: "message",
        T: cR,
        oneof: "result"
      }]),
      mR = ws.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
      dR = ws.makeMessageType("agent.v1.PrManagementError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      lR = ws.makeMessageType("agent.v1.PrManagementRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      pR = ws.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
      cR = ws.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
      uR = ws.makeMessageType("agent.v1.PrManagementToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ZS
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: iR
      }]),
      TR = ws.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ZS
      }]),
      _R = ws.makeMessageType("agent.v1.McpAuthArgs", () => [{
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
      gR = ws.makeMessageType("agent.v1.McpAuthResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: kR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: hR,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: fR,
        oneof: "result"
      }]),
      kR = ws.makeMessageType("agent.v1.McpAuthSuccess", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }]),
      hR = ws.makeMessageType("agent.v1.McpAuthError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      fR = ws.makeMessageType("agent.v1.McpAuthRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      vR = ws.makeMessageType("agent.v1.McpAuthToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: _R
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: gR
      }]),
      ER = ws.makeMessageType("agent.v1.McpAuthRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: _R
      }]),
      yR = ws.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: SR,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: RR,
        oneof: "result"
      }]),
      SR = ws.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
        localName: "McpAuthRequestResponse_Approved"
      }),
      RR = ws.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "McpAuthRequestResponse_Rejected"
      }),
      NR = ws.makeMessageType("agent.v1.AwaitArgs", () => [{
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
      CR = ws.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
      IR = ws.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
      bR = ws.makeMessageType("agent.v1.AwaitError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      wR = ws.makeMessageType("agent.v1.AwaitSuccess", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: CR,
        oneof: "await_result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: IR,
        oneof: "await_result"
      }]),
      AR = ws.makeMessageType("agent.v1.AwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: CR,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: IR,
        oneof: "result"
      }, {
        no: 3,
        name: "error",
        kind: "message",
        T: bR,
        oneof: "result"
      }, {
        no: 4,
        name: "success",
        kind: "message",
        T: wR,
        oneof: "result"
      }]),
      OR = ws.makeMessageType("agent.v1.AwaitToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: NR
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: AR
      }]),
      MR = ws.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
      PR = ws.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]),
      DR = ws.makeMessageType("agent.v1.BlameByFilePathError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]),
      UR = ws.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: PR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: DR,
        oneof: "result"
      }]),
      FR = ws.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: MR
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: UR
      }]),
      LR = ws.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
      xR = ws.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: GR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: BR,
        oneof: "result"
      }]),
      GR = ws.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
      BR = ws.makeMessageType("agent.v1.GetMcpToolsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      qR = ws.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: LR
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: xR
      }]),
      VR = ws.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
      WR = ws.makeMessageType("agent.v1.ReportBugSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]),
      HR = ws.makeMessageType("agent.v1.ReportBugError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]),
      $R = ws.makeMessageType("agent.v1.ReportBugResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: WR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: HR,
        oneof: "result"
      }]),
      KR = ws.makeMessageType("agent.v1.ReportBugToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: VR
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: $R
      }]),
      jR = ws.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
      YR = ws.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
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
      JR = ws.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      zR = ws.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: YR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: JR,
        oneof: "result"
      }]),
      XR = ws.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: jR
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: zR
      }]),
      QR = ws.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      ZR = ws.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9
      }]),
      eN = ws.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      aN = ws.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ZR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: eN,
        oneof: "result"
      }]),
      nN = ws.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: QR
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: aN
      }]),
      tN = ws.makeEnum("agent.v1.ReplaceEnvMode", [{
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
      sN = ws.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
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
      oN = ws.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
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
      rN = ws.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
        no: 1,
        name: "config",
        kind: "message",
        T: oN
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: ws.getEnumType(tN)
      }, {
        no: 3,
        name: "checkout_ref_overrides",
        kind: "message",
        T: sN,
        repeated: !0
      }]),
      iN = ws.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
        no: 1,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]),
      mN = ws.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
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
      dN = ws.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: iN,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: mN,
        oneof: "result"
      }]),
      lN = ws.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: rN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: dN
      }, {
        no: 3,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]),
      pN = ws.makeMessageType("agent.v1.ReplaceEnvToolCallDelta", () => [{
        no: 1,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]),
      cN = ws.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
      uN = ws.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: TN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: _N,
        oneof: "result"
      }]),
      TN = ws.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
      _N = ws.makeMessageType("agent.v1.EditPrLabelsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      gN = ws.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: cN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: uN
      }]),
      kN = ws.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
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
      hN = ws.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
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
      fN = ws.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
        no: 1,
        name: "findings",
        kind: "message",
        T: kN,
        repeated: !0
      }, {
        no: 2,
        name: "overall",
        kind: "message",
        T: hN,
        opt: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]),
      vN = ws.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      EN = ws.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      yN = ws.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: vN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: EN,
        oneof: "result"
      }]),
      SN = ws.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: fN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: yN
      }]),
      RN = ws.makeMessageType("agent.v1.SendMessageText", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]),
      NN = ws.makeMessageType("agent.v1.SendMessageAttachment", () => [{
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
      CN = ws.makeMessageType("agent.v1.SendMessageArgs", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: RN,
        oneof: "message"
      }, {
        no: 2,
        name: "attachment",
        kind: "message",
        T: NN,
        oneof: "message"
      }, {
        no: 3,
        name: "reply_to",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      IN = ws.makeMessageType("agent.v1.SendMessageSuccess", () => [{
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
      bN = ws.makeMessageType("agent.v1.SendMessageError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      wN = ws.makeMessageType("agent.v1.SendMessageResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: IN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: bN,
        oneof: "result"
      }]),
      AN = ws.makeMessageType("agent.v1.SendMessageToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: CN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: wN
      }])