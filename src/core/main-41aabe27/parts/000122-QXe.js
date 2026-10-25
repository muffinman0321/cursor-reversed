QXe = g({
    "web_fetch_tool_pb.js"() {
      "use strict";

      p(), U(), Io(), TD = c.makeMessageType("agent.v1.WebFetchArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), ase = c.makeMessageType("agent.v1.WebFetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ose,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: cse,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: lse,
        oneof: "result"
      }]), ose = c.makeMessageType("agent.v1.WebFetchSuccess", () => [{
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
        T: Co,
        opt: !0
      }]), cse = c.makeMessageType("agent.v1.WebFetchError", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), lse = c.makeMessageType("agent.v1.WebFetchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), dse = c.makeMessageType("agent.v1.WebFetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: TD
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ase
      }]), use = c.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: TD
      }, {
        no: 2,
        name: "skip_approval",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "smart_mode_approval",
        kind: "message",
        T: jg
      }]), mse = c.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: pse,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: hse,
        oneof: "result"
      }]), pse = c.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
        localName: "WebFetchRequestResponse_Approved"
      }), hse = c.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebFetchRequestResponse_Rejected"
      });
    }
  }),
  gse,
  fse,
  _se,
  kD,
  vse,
  Tse,
  kse,
  Sse,
  yse,
  wse,
  Ese,
  SD,
  bse,
  Rse,
  Cse,
  Ise,
  Ase,
  Mse,
  Pse,
  ZXe = g({
    "pr_management_tool_pb.js"() {
      "use strict";

      p(), U(), gse = c.makeEnum("agent.v1.MergePrMode", [{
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
      }]), fse = c.makeEnum("agent.v1.MergePrMethod", [{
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
      }]), _se = c.makeEnum("agent.v1.PullRequestStatus", [{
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
      }]), kD = c.makeMessageType("agent.v1.PrManagementArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "create_pr",
        kind: "message",
        T: vse,
        oneof: "action"
      }, {
        no: 3,
        name: "update_pr",
        kind: "message",
        T: Tse,
        oneof: "action"
      }, {
        no: 4,
        name: "post_comment",
        kind: "message",
        T: kse,
        oneof: "action"
      }, {
        no: 5,
        name: "resolve_comment",
        kind: "message",
        T: Sse,
        oneof: "action"
      }, {
        no: 6,
        name: "get_ci_status",
        kind: "message",
        T: yse,
        oneof: "action"
      }, {
        no: 7,
        name: "set_pr_status",
        kind: "message",
        T: wse,
        oneof: "action"
      }, {
        no: 8,
        name: "merge_pr",
        kind: "message",
        T: Ese,
        oneof: "action"
      }]), vse = c.makeMessageType("agent.v1.CreatePrAction", () => [{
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
      }]), Tse = c.makeMessageType("agent.v1.UpdatePrAction", () => [{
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
      }]), kse = c.makeMessageType("agent.v1.PostCommentAction", () => [{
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
      }]), Sse = c.makeMessageType("agent.v1.ResolveCommentAction", () => [{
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
      }]), yse = c.makeMessageType("agent.v1.GetCiStatusAction", () => [{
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
      }]), wse = c.makeMessageType("agent.v1.SetPrStatusAction", () => [{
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
        T: c.getEnumType(_se)
      }]), Ese = c.makeMessageType("agent.v1.MergePrAction", () => [{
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
        T: c.getEnumType(gse)
      }, {
        no: 5,
        name: "method",
        kind: "enum",
        T: c.getEnumType(fse)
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
      }]), SD = c.makeMessageType("agent.v1.PrManagementResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: bse,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Rse,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Cse,
        oneof: "result"
      }, {
        no: 4,
        name: "registered",
        kind: "message",
        T: Ise,
        oneof: "result"
      }, {
        no: 5,
        name: "needs_confirmation",
        kind: "message",
        T: Ase,
        oneof: "result"
      }]), bse = c.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
      }]), Rse = c.makeMessageType("agent.v1.PrManagementError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Cse = c.makeMessageType("agent.v1.PrManagementRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Ise = c.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
      }]), Ase = c.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
      }]), Mse = c.makeMessageType("agent.v1.PrManagementToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: kD
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: SD
      }]), Pse = c.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: kD
      }]);
    }
  }),
  yD,
  Nse,
  Dse,
  Ose,
  Lse,
  Use,
  xse,
  Fse,
  Wse,
  Bse,
  eQe = g({
    "mcp_auth_tool_pb.js"() {
      "use strict";

      p(), U(), yD = c.makeMessageType("agent.v1.McpAuthArgs", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Nse = c.makeMessageType("agent.v1.McpAuthResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Dse,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Ose,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Lse,
        oneof: "result"
      }]), Dse = c.makeMessageType("agent.v1.McpAuthSuccess", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }]), Ose = c.makeMessageType("agent.v1.McpAuthError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Lse = c.makeMessageType("agent.v1.McpAuthRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Use = c.makeMessageType("agent.v1.McpAuthToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: yD
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Nse
      }]), xse = c.makeMessageType("agent.v1.McpAuthRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: yD
      }]), Fse = c.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Wse,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: Bse,
        oneof: "result"
      }]), Wse = c.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
        localName: "McpAuthRequestResponse_Approved"
      }), Bse = c.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "McpAuthRequestResponse_Rejected"
      });
    }
  }),
  Gse,
  wD,
  ED,
  Vse,
  $se,
  jse,
  Hse,
  tQe = g({
    "await_tool_pb.js"() {
      "use strict";

      p(), U(), Gse = c.makeMessageType("agent.v1.AwaitArgs", () => [{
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
      }]), wD = c.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
      }]), ED = c.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
      }]), Vse = c.makeMessageType("agent.v1.AwaitError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), $se = c.makeMessageType("agent.v1.AwaitSuccess", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: wD,
        oneof: "await_result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: ED,
        oneof: "await_result"
      }]), jse = c.makeMessageType("agent.v1.AwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: wD,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: ED,
        oneof: "result"
      }, {
        no: 3,
        name: "error",
        kind: "message",
        T: Vse,
        oneof: "result"
      }, {
        no: 4,
        name: "success",
        kind: "message",
        T: $se,
        oneof: "result"
      }]), Hse = c.makeMessageType("agent.v1.AwaitToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Gse
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: jse
      }]);
    }
  }),
  qse,
  Kse,
  zse,
  Yse,
  Jse,
  nQe = g({
    "blame_by_file_path_tool_pb.js"() {
      "use strict";

      p(), U(), qse = c.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
      }]), Kse = c.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), zse = c.makeMessageType("agent.v1.BlameByFilePathError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), Yse = c.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Kse,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: zse,
        oneof: "result"
      }]), Jse = c.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: qse
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Yse
      }]);
    }
  }),
  Xse,
  Qse,
  Zse,
  eie,
  tie,
  rQe = g({
    "get_mcp_tools_tool_pb.js"() {
      "use strict";

      p(), U(), Xse = c.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
      }]), Qse = c.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Zse,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: eie,
        oneof: "result"
      }]), Zse = c.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
      }]), eie = c.makeMessageType("agent.v1.GetMcpToolsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), tie = c.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Xse
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Qse
      }]);
    }
  }),
  nie,
  rie,
  sie,
  iie,
  aie,
  sQe = g({
    "report_bug_tool_pb.js"() {
      "use strict";

      p(), U(), nie = c.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
      }]), rie = c.makeMessageType("agent.v1.ReportBugSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), sie = c.makeMessageType("agent.v1.ReportBugError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), iie = c.makeMessageType("agent.v1.ReportBugResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: sie,
        oneof: "result"
      }]), aie = c.makeMessageType("agent.v1.ReportBugToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: nie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: iie
      }]);
    }
  }),
  oie,
  cie,
  lie,
  die,
  uie,
  iQe = g({
    "communicate_update_tool_pb.js"() {
      "use strict";

      p(), U(), oie = c.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
      }]), cie = c.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
        no: 1,
        name: "current_step",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "message_index",
        kind: "scalar",
        T: 13
      }]), lie = c.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), die = c.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: lie,
        oneof: "result"
      }]), uie = c.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: oie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: die
      }]);
    }
  }),
  mie,
  pie,
  hie,
  gie,
  fie,
  aQe = g({
    "send_final_summary_tool_pb.js"() {
      "use strict";

      p(), U(), mie = c.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), pie = c.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9
      }]), hie = c.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), gie = c.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: pie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: hie,
        oneof: "result"
      }]), fie = c.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: gie
      }]);
    }
  }),
  _ie,
  vie,
  Tie,
  bD,
  kie,
  Sie,
  RD,
  yie,
  wie,
  oQe = g({
    "replace_env_tool_pb.js"() {
      "use strict";

      p(), U(), _ie = c.makeEnum("agent.v1.ReplaceEnvMode", [{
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
      }]), vie = c.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
      }]), Tie = c.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
        no: 1,
        name: "install_script",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "dockerfile_contents",
        kind: "scalar",
        T: 9
      }]), bD = c.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
        no: 1,
        name: "config",
        kind: "message",
        T: Tie
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: c.getEnumType(_ie)
      }, {
        no: 3,
        name: "checkout_ref_overrides",
        kind: "message",
        T: vie,
        repeated: !0
      }]), kie = c.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
        no: 1,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]), Sie = c.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]), RD = c.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: kie,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: Sie,
        oneof: "result"
      }]), yie = c.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bD
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: RD
      }, {
        no: 3,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]), wie = c.makeMessageType("agent.v1.ReplaceEnvToolCallDelta", () => [{
        no: 1,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Eie,
  bie,
  Rie,
  Cie,
  Iie,
  cQe = g({
    "edit_pr_labels_tool_pb.js"() {
      "use strict";

      p(), U(), Eie = c.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
      }]), bie = c.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Rie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Cie,
        oneof: "result"
      }]), Rie = c.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
      }]), Cie = c.makeMessageType("agent.v1.EditPrLabelsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Iie = c.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Eie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: bie
      }]);
    }
  }),
  Aie,
  Mie,
  Pie,
  Nie,
  Die,
  Oie,
  Lie,
  lQe = g({
    "record_ci_investigation_findings_tool_pb.js"() {
      "use strict";

      p(), U(), Aie = c.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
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
      }]), Mie = c.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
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
      }]), Pie = c.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
        no: 1,
        name: "findings",
        kind: "message",
        T: Aie,
        repeated: !0
      }, {
        no: 2,
        name: "overall",
        kind: "message",
        T: Mie,
        opt: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Nie = c.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), Die = c.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Oie = c.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Nie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Die,
        oneof: "result"
      }]), Lie = c.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Pie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Oie
      }]);
    }
  }),
  Uie,
  xie,
  Fie,
  Wie,
  Bie,
  Gie,
  Vie,
  dQe = g({
    "send_message_tool_pb.js"() {
      "use strict";

      p(), U(), Uie = c.makeMessageType("agent.v1.SendMessageText", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), xie = c.makeMessageType("agent.v1.SendMessageAttachment", () => [{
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
      }]), Fie = c.makeMessageType("agent.v1.SendMessageArgs", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: Uie,
        oneof: "message"
      }, {
        no: 2,
        name: "attachment",
        kind: "message",
        T: xie,
        oneof: "message"
      }, {
        no: 3,
        name: "reply_to",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Wie = c.makeMessageType("agent.v1.SendMessageSuccess", () => [{
        no: 1,
        name: "timestamp",
        kind: "scalar",
        T: 4
      }, {
        no: 2,
        name: "message_id",
        kind: "scalar",
        T: 9
      }]), Bie = c.makeMessageType("agent.v1.SendMessageError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Gie = c.makeMessageType("agent.v1.SendMessageResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Wie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Bie,
        oneof: "result"
      }]), Vie = c.makeMessageType("agent.v1.SendMessageToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Fie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Gie
      }]);
    }
  }),
  $ie,
  jie,
  Hie,
  qie,
  Kie