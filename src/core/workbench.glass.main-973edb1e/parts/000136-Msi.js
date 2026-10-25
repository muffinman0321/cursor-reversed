Msi = L({
    "web_fetch_tool_pb.js"() {
      "use strict";

      E(), hr(), r6e(), Asi = x.makeMessageType("agent.v1.WebFetchArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Rsi = x.makeMessageType("agent.v1.WebFetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: xjo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Ajo,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: fDd,
        oneof: "result"
      }]), xjo = x.makeMessageType("agent.v1.WebFetchSuccess", () => [{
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
        T: Hbt,
        opt: !0
      }]), Ajo = x.makeMessageType("agent.v1.WebFetchError", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), fDd = x.makeMessageType("agent.v1.WebFetchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), dTr = x.makeMessageType("agent.v1.WebFetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Asi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Rsi
      }]), gDd = x.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Asi
      }, {
        no: 2,
        name: "skip_approval",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "smart_mode_approval",
        kind: "message",
        T: Zfn
      }]), lyt = x.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Ggn,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: Psi,
        oneof: "result"
      }]), Ggn = x.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
        localName: "WebFetchRequestResponse_Approved"
      }), Psi = x.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebFetchRequestResponse_Rejected"
      });
    }
  }),
  vDd,
  _Dd,
  bDd,
  Rjo,
  yDd,
  SDd,
  kDd,
  wDd,
  CDd,
  TDd,
  EDd,
  Dsi,
  IDd,
  hTr,
  xDd,
  ADd,
  RDd,
  PDd,
  MDd,
  Pjo = L({
    "pr_management_tool_pb.js"() {
      "use strict";

      E(), hr(), vDd = x.makeEnum("agent.v1.MergePrMode", [{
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
      }]), _Dd = x.makeEnum("agent.v1.MergePrMethod", [{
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
      }]), bDd = x.makeEnum("agent.v1.PullRequestStatus", [{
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
      }]), Rjo = x.makeMessageType("agent.v1.PrManagementArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "create_pr",
        kind: "message",
        T: yDd,
        oneof: "action"
      }, {
        no: 3,
        name: "update_pr",
        kind: "message",
        T: SDd,
        oneof: "action"
      }, {
        no: 4,
        name: "post_comment",
        kind: "message",
        T: kDd,
        oneof: "action"
      }, {
        no: 5,
        name: "resolve_comment",
        kind: "message",
        T: wDd,
        oneof: "action"
      }, {
        no: 6,
        name: "get_ci_status",
        kind: "message",
        T: CDd,
        oneof: "action"
      }, {
        no: 7,
        name: "set_pr_status",
        kind: "message",
        T: TDd,
        oneof: "action"
      }, {
        no: 8,
        name: "merge_pr",
        kind: "message",
        T: EDd,
        oneof: "action"
      }]), yDd = x.makeMessageType("agent.v1.CreatePrAction", () => [{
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
      }]), SDd = x.makeMessageType("agent.v1.UpdatePrAction", () => [{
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
      }]), kDd = x.makeMessageType("agent.v1.PostCommentAction", () => [{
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
      }]), wDd = x.makeMessageType("agent.v1.ResolveCommentAction", () => [{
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
      }]), CDd = x.makeMessageType("agent.v1.GetCiStatusAction", () => [{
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
      }]), TDd = x.makeMessageType("agent.v1.SetPrStatusAction", () => [{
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
        T: x.getEnumType(bDd)
      }]), EDd = x.makeMessageType("agent.v1.MergePrAction", () => [{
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
        T: x.getEnumType(vDd)
      }, {
        no: 5,
        name: "method",
        kind: "enum",
        T: x.getEnumType(_Dd)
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
      }]), Dsi = x.makeMessageType("agent.v1.PrManagementResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: IDd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: hTr,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: xDd,
        oneof: "result"
      }, {
        no: 4,
        name: "registered",
        kind: "message",
        T: ADd,
        oneof: "result"
      }, {
        no: 5,
        name: "needs_confirmation",
        kind: "message",
        T: RDd,
        oneof: "result"
      }]), IDd = x.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
      }]), hTr = x.makeMessageType("agent.v1.PrManagementError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), xDd = x.makeMessageType("agent.v1.PrManagementRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), ADd = x.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
      }]), RDd = x.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
      }]), PDd = x.makeMessageType("agent.v1.PrManagementToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Rjo
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Dsi
      }]), MDd = x.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Rjo
      }]);
    }
  }),
  pTr,
  Mjo,
  Djo,
  Njo,
  Ljo,
  Ojo,
  DDd,
  CY,
  BBt,
  wve,
  qgn = L({
    "mcp_auth_tool_pb.js"() {
      "use strict";

      E(), hr(), pTr = x.makeMessageType("agent.v1.McpAuthArgs", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Mjo = x.makeMessageType("agent.v1.McpAuthResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Djo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Njo,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Ljo,
        oneof: "result"
      }]), Djo = x.makeMessageType("agent.v1.McpAuthSuccess", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }]), Njo = x.makeMessageType("agent.v1.McpAuthError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Ljo = x.makeMessageType("agent.v1.McpAuthRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Ojo = x.makeMessageType("agent.v1.McpAuthToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: pTr
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Mjo
      }]), DDd = x.makeMessageType("agent.v1.McpAuthRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: pTr
      }]), CY = x.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: BBt,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: wve,
        oneof: "result"
      }]), BBt = x.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
        localName: "McpAuthRequestResponse_Approved"
      }), wve = x.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "McpAuthRequestResponse_Rejected"
      });
    }
  }),
  NDd,
  Fjo,
  Bjo,
  LDd,
  ODd,
  FDd,
  BDd,
  ta1 = L({
    "await_tool_pb.js"() {
      "use strict";

      E(), hr(), NDd = x.makeMessageType("agent.v1.AwaitArgs", () => [{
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
      }]), Fjo = x.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
      }]), Bjo = x.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
      }]), LDd = x.makeMessageType("agent.v1.AwaitError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), ODd = x.makeMessageType("agent.v1.AwaitSuccess", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: Fjo,
        oneof: "await_result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: Bjo,
        oneof: "await_result"
      }]), FDd = x.makeMessageType("agent.v1.AwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: Fjo,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: Bjo,
        oneof: "result"
      }, {
        no: 3,
        name: "error",
        kind: "message",
        T: LDd,
        oneof: "result"
      }, {
        no: 4,
        name: "success",
        kind: "message",
        T: ODd,
        oneof: "result"
      }]), BDd = x.makeMessageType("agent.v1.AwaitToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: NDd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: FDd
      }]);
    }
  }),
  UDd,
  jDd,
  $Dd,
  HDd,
  WDd,
  na1 = L({
    "blame_by_file_path_tool_pb.js"() {
      "use strict";

      E(), hr(), UDd = x.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
      }]), jDd = x.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), $Dd = x.makeMessageType("agent.v1.BlameByFilePathError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), HDd = x.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: jDd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $Dd,
        oneof: "result"
      }]), WDd = x.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: UDd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: HDd
      }]);
    }
  }),
  Ujo,
  GDd,
  qDd,
  zDd,
  jjo,
  VDd = L({
    "get_mcp_tools_tool_pb.js"() {
      "use strict";

      E(), hr(), Ujo = x.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
      }]), GDd = x.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: qDd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: zDd,
        oneof: "result"
      }]), qDd = x.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
      }]), zDd = x.makeMessageType("agent.v1.GetMcpToolsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), jjo = x.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ujo
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: GDd
      }]);
    }
  }),
  KDd,
  YDd,
  XDd,
  QDd,
  ZDd,
  ia1 = L({
    "report_bug_tool_pb.js"() {
      "use strict";

      E(), hr(), KDd = x.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
      }]), YDd = x.makeMessageType("agent.v1.ReportBugSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), XDd = x.makeMessageType("agent.v1.ReportBugError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), QDd = x.makeMessageType("agent.v1.ReportBugResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: YDd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: XDd,
        oneof: "result"
      }]), ZDd = x.makeMessageType("agent.v1.ReportBugToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: KDd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: QDd
      }]);
    }
  }),
  JDd,
  e3d,
  t3d,
  n3d,
  i3d,
  ra1 = L({
    "communicate_update_tool_pb.js"() {
      "use strict";

      E(), hr(), JDd = x.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
      }]), e3d = x.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
        no: 1,
        name: "current_step",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "message_index",
        kind: "scalar",
        T: 13
      }]), t3d = x.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), n3d = x.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: e3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: t3d,
        oneof: "result"
      }]), i3d = x.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: JDd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: n3d
      }]);
    }
  }),
  r3d,
  s3d,
  o3d,
  a3d,
  l3d,
  sa1 = L({
    "send_final_summary_tool_pb.js"() {
      "use strict";

      E(), hr(), r3d = x.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), s3d = x.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9
      }]), o3d = x.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), a3d = x.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: s3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: o3d,
        oneof: "result"
      }]), l3d = x.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: r3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: a3d
      }]);
    }
  }),
  zgn,
  c3d,
  u3d,
  $jo,
  d3d,
  mTr,
  Nsi,
  h3d,
  p3d,
  fTr = L({
    "replace_env_tool_pb.js"() {
      "use strict";

      E(), hr(), zgn = x.makeEnum("agent.v1.ReplaceEnvMode", [{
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
      }]), c3d = x.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
      }]), u3d = x.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
        no: 1,
        name: "install_script",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "dockerfile_contents",
        kind: "scalar",
        T: 9
      }]), $jo = x.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
        no: 1,
        name: "config",
        kind: "message",
        T: u3d
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(zgn)
      }, {
        no: 3,
        name: "checkout_ref_overrides",
        kind: "message",
        T: c3d,
        repeated: !0
      }]), d3d = x.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
        no: 1,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]), mTr = x.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]), Nsi = x.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: d3d,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: mTr,
        oneof: "result"
      }]), h3d = x.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: $jo
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Nsi
      }, {
        no: 3,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]), p3d = x.makeMessageType("agent.v1.ReplaceEnvToolCallDelta", () => [{
        no: 1,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  m3d,
  f3d,
  g3d,
  v3d,
  _3d,
  oa1 = L({
    "edit_pr_labels_tool_pb.js"() {
      "use strict";

      E(), hr(), m3d = x.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
      }]), f3d = x.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: g3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: v3d,
        oneof: "result"
      }]), g3d = x.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
      }]), v3d = x.makeMessageType("agent.v1.EditPrLabelsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), _3d = x.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: m3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: f3d
      }]);
    }
  }),
  b3d,
  y3d,
  S3d,
  k3d,
  w3d,
  C3d,
  T3d,
  aa1 = L({
    "record_ci_investigation_findings_tool_pb.js"() {
      "use strict";

      E(), hr(), b3d = x.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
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
      }]), y3d = x.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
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
      }]), S3d = x.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
        no: 1,
        name: "findings",
        kind: "message",
        T: b3d,
        repeated: !0
      }, {
        no: 2,
        name: "overall",
        kind: "message",
        T: y3d,
        opt: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), k3d = x.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), w3d = x.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), C3d = x.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: k3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: w3d,
        oneof: "result"
      }]), T3d = x.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: S3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: C3d
      }]);
    }
  }),
  E3d,
  I3d,
  x3d,
  A3d,
  R3d,
  P3d,
  M3d,
  la1 = L({
    "send_message_tool_pb.js"() {
      "use strict";

      E(), hr(), E3d = x.makeMessageType("agent.v1.SendMessageText", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), I3d = x.makeMessageType("agent.v1.SendMessageAttachment", () => [{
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
      }]), x3d = x.makeMessageType("agent.v1.SendMessageArgs", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: E3d,
        oneof: "message"
      }, {
        no: 2,
        name: "attachment",
        kind: "message",
        T: I3d,
        oneof: "message"
      }, {
        no: 3,
        name: "reply_to",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), A3d = x.makeMessageType("agent.v1.SendMessageSuccess", () => [{
        no: 1,
        name: "timestamp",
        kind: "scalar",
        T: 4
      }, {
        no: 2,
        name: "message_id",
        kind: "scalar",
        T: 9
      }]), R3d = x.makeMessageType("agent.v1.SendMessageError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), P3d = x.makeMessageType("agent.v1.SendMessageResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: A3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: R3d,
        oneof: "result"
      }]), M3d = x.makeMessageType("agent.v1.SendMessageToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: x3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: P3d
      }]);
    }
  }),
  D3d,
  N3d,
  L3d,
  O3d,
  F3d