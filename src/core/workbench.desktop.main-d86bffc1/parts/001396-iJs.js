iJs = W({
    "setup_vm_environment_tool_pb.js"() {
      "use strict";

      I(), yi(), nJs = S.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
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
      }]), ONn = S.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: uGi,
        oneof: "result"
      }]), uGi = S.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []), L8u = S.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: nJs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ONn
      }]);
    }
  }),
  N8u,
  O8u,
  F8u,
  B8u,
  U8u,
  jHv = W({
    "start_grind_execution_tool_pb.js"() {
      "use strict";

      I(), yi(), N8u = S.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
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
      }]), O8u = S.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: F8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: B8u,
        oneof: "result"
      }]), F8u = S.makeMessageType("agent.v1.StartGrindExecutionSuccess", []), B8u = S.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), U8u = S.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: N8u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: O8u
      }]);
    }
  }),
  $8u,
  H8u,
  W8u,
  G8u,
  j8u,
  VHv = W({
    "start_grind_planning_tool_pb.js"() {
      "use strict";

      I(), yi(), $8u = S.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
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
      }]), H8u = S.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: W8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: G8u,
        oneof: "result"
      }]), W8u = S.makeMessageType("agent.v1.StartGrindPlanningSuccess", []), G8u = S.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), j8u = S.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: $8u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: H8u
      }]);
    }
  }),
  dGi,
  rJs,
  V8u,
  q8u,
  z8u,
  sJs,
  K8u,
  dtt,
  kGt,
  FNn,
  hGi = W({
    "web_fetch_tool_pb.js"() {
      "use strict";

      I(), yi(), j1e(), dGi = S.makeMessageType("agent.v1.WebFetchArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), rJs = S.makeMessageType("agent.v1.WebFetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: V8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: q8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: z8u,
        oneof: "result"
      }]), V8u = S.makeMessageType("agent.v1.WebFetchSuccess", () => [{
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
        T: det,
        opt: !0
      }]), q8u = S.makeMessageType("agent.v1.WebFetchError", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), z8u = S.makeMessageType("agent.v1.WebFetchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), sJs = S.makeMessageType("agent.v1.WebFetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: dGi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: rJs
      }]), K8u = S.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: dGi
      }, {
        no: 2,
        name: "skip_approval",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "smart_mode_approval",
        kind: "message",
        T: hHt
      }]), dtt = S.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: kGt,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: FNn,
        oneof: "result"
      }]), kGt = S.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
        localName: "WebFetchRequestResponse_Approved"
      }), FNn = S.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebFetchRequestResponse_Rejected"
      });
    }
  }),
  Y8u,
  X8u,
  Z8u,
  oJs,
  Q8u,
  J8u,
  e7u,
  t7u,
  n7u,
  i7u,
  r7u,
  BNn,
  s7u,
  pGi,
  o7u,
  a7u,
  c7u,
  l7u,
  u7u,
  aJs = W({
    "pr_management_tool_pb.js"() {
      "use strict";

      I(), yi(), Y8u = S.makeEnum("agent.v1.MergePrMode", [{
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
      }]), X8u = S.makeEnum("agent.v1.MergePrMethod", [{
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
      }]), Z8u = S.makeEnum("agent.v1.PullRequestStatus", [{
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
      }]), oJs = S.makeMessageType("agent.v1.PrManagementArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "create_pr",
        kind: "message",
        T: Q8u,
        oneof: "action"
      }, {
        no: 3,
        name: "update_pr",
        kind: "message",
        T: J8u,
        oneof: "action"
      }, {
        no: 4,
        name: "post_comment",
        kind: "message",
        T: e7u,
        oneof: "action"
      }, {
        no: 5,
        name: "resolve_comment",
        kind: "message",
        T: t7u,
        oneof: "action"
      }, {
        no: 6,
        name: "get_ci_status",
        kind: "message",
        T: n7u,
        oneof: "action"
      }, {
        no: 7,
        name: "set_pr_status",
        kind: "message",
        T: i7u,
        oneof: "action"
      }, {
        no: 8,
        name: "merge_pr",
        kind: "message",
        T: r7u,
        oneof: "action"
      }]), Q8u = S.makeMessageType("agent.v1.CreatePrAction", () => [{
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
      }]), J8u = S.makeMessageType("agent.v1.UpdatePrAction", () => [{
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
      }]), e7u = S.makeMessageType("agent.v1.PostCommentAction", () => [{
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
      }]), t7u = S.makeMessageType("agent.v1.ResolveCommentAction", () => [{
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
      }]), n7u = S.makeMessageType("agent.v1.GetCiStatusAction", () => [{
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
      }]), i7u = S.makeMessageType("agent.v1.SetPrStatusAction", () => [{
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
        T: S.getEnumType(Z8u)
      }]), r7u = S.makeMessageType("agent.v1.MergePrAction", () => [{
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
        T: S.getEnumType(Y8u)
      }, {
        no: 5,
        name: "method",
        kind: "enum",
        T: S.getEnumType(X8u)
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
      }]), BNn = S.makeMessageType("agent.v1.PrManagementResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: s7u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: pGi,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: o7u,
        oneof: "result"
      }, {
        no: 4,
        name: "registered",
        kind: "message",
        T: a7u,
        oneof: "result"
      }, {
        no: 5,
        name: "needs_confirmation",
        kind: "message",
        T: c7u,
        oneof: "result"
      }]), s7u = S.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
      }]), pGi = S.makeMessageType("agent.v1.PrManagementError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), o7u = S.makeMessageType("agent.v1.PrManagementRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), a7u = S.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
      }]), c7u = S.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
      }]), l7u = S.makeMessageType("agent.v1.PrManagementToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: oJs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: BNn
      }]), u7u = S.makeMessageType("agent.v1.PrManagementRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: oJs
      }]);
    }
  }),
  mGi,
  cJs,
  lJs,
  uJs,
  dJs,
  hJs,
  d7u,
  Z$,
  Mwt,
  Toe,
  wGt = W({
    "mcp_auth_tool_pb.js"() {
      "use strict";

      I(), yi(), mGi = S.makeMessageType("agent.v1.McpAuthArgs", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), cJs = S.makeMessageType("agent.v1.McpAuthResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: lJs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: uJs,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: dJs,
        oneof: "result"
      }]), lJs = S.makeMessageType("agent.v1.McpAuthSuccess", () => [{
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }]), uJs = S.makeMessageType("agent.v1.McpAuthError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), dJs = S.makeMessageType("agent.v1.McpAuthRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), hJs = S.makeMessageType("agent.v1.McpAuthToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mGi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: cJs
      }]), d7u = S.makeMessageType("agent.v1.McpAuthRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mGi
      }]), Z$ = S.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Mwt,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: Toe,
        oneof: "result"
      }]), Mwt = S.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
        localName: "McpAuthRequestResponse_Approved"
      }), Toe = S.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "McpAuthRequestResponse_Rejected"
      });
    }
  }),
  h7u,
  pJs,
  mJs,
  p7u,
  m7u,
  g7u,
  f7u,
  qHv = W({
    "await_tool_pb.js"() {
      "use strict";

      I(), yi(), h7u = S.makeMessageType("agent.v1.AwaitArgs", () => [{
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
      }]), pJs = S.makeMessageType("agent.v1.AwaitTaskComplete", () => [{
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
      }]), mJs = S.makeMessageType("agent.v1.AwaitTaskStillRunning", () => [{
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
      }]), p7u = S.makeMessageType("agent.v1.AwaitError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), m7u = S.makeMessageType("agent.v1.AwaitSuccess", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: pJs,
        oneof: "await_result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: mJs,
        oneof: "await_result"
      }]), g7u = S.makeMessageType("agent.v1.AwaitResult", () => [{
        no: 1,
        name: "complete",
        kind: "message",
        T: pJs,
        oneof: "result"
      }, {
        no: 2,
        name: "still_running",
        kind: "message",
        T: mJs,
        oneof: "result"
      }, {
        no: 3,
        name: "error",
        kind: "message",
        T: p7u,
        oneof: "result"
      }, {
        no: 4,
        name: "success",
        kind: "message",
        T: m7u,
        oneof: "result"
      }]), f7u = S.makeMessageType("agent.v1.AwaitToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: h7u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: g7u
      }]);
    }
  }),
  v7u,
  _7u,
  b7u,
  y7u,
  S7u,
  zHv = W({
    "blame_by_file_path_tool_pb.js"() {
      "use strict";

      I(), yi(), v7u = S.makeMessageType("agent.v1.BlameByFilePathArgs", () => [{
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
      }]), _7u = S.makeMessageType("agent.v1.BlameByFilePathSuccess", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), b7u = S.makeMessageType("agent.v1.BlameByFilePathError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), y7u = S.makeMessageType("agent.v1.BlameByFilePathResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: _7u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: b7u,
        oneof: "result"
      }]), S7u = S.makeMessageType("agent.v1.BlameByFilePathToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: v7u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: y7u
      }]);
    }
  }),
  gJs,
  k7u,
  w7u,
  C7u,
  fJs,
  T7u = W({
    "get_mcp_tools_tool_pb.js"() {
      "use strict";

      I(), yi(), gJs = S.makeMessageType("agent.v1.GetMcpToolsArgs", () => [{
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
      }]), k7u = S.makeMessageType("agent.v1.GetMcpToolsAgentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: w7u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: C7u,
        oneof: "result"
      }]), w7u = S.makeMessageType("agent.v1.GetMcpToolsSuccess", () => [{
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
      }]), C7u = S.makeMessageType("agent.v1.GetMcpToolsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), fJs = S.makeMessageType("agent.v1.GetMcpToolsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: gJs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: k7u
      }]);
    }
  }),
  E7u,
  I7u,
  x7u,
  A7u,
  R7u,
  KHv = W({
    "report_bug_tool_pb.js"() {
      "use strict";

      I(), yi(), E7u = S.makeMessageType("agent.v1.ReportBugArgs", () => [{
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
      }]), I7u = S.makeMessageType("agent.v1.ReportBugSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), x7u = S.makeMessageType("agent.v1.ReportBugError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), A7u = S.makeMessageType("agent.v1.ReportBugResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: I7u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: x7u,
        oneof: "result"
      }]), R7u = S.makeMessageType("agent.v1.ReportBugToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: E7u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: A7u
      }]);
    }
  }),
  M7u,
  D7u,
  P7u,
  L7u,
  N7u,
  YHv = W({
    "communicate_update_tool_pb.js"() {
      "use strict";

      I(), yi(), M7u = S.makeMessageType("agent.v1.CommunicateUpdateArgs", () => [{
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
      }]), D7u = S.makeMessageType("agent.v1.CommunicateUpdateSuccess", () => [{
        no: 1,
        name: "current_step",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "message_index",
        kind: "scalar",
        T: 13
      }]), P7u = S.makeMessageType("agent.v1.CommunicateUpdateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), L7u = S.makeMessageType("agent.v1.CommunicateUpdateResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: D7u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: P7u,
        oneof: "result"
      }]), N7u = S.makeMessageType("agent.v1.CommunicateUpdateToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: M7u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: L7u
      }]);
    }
  }),
  O7u,
  F7u,
  B7u,
  U7u,
  $7u,
  XHv = W({
    "send_final_summary_tool_pb.js"() {
      "use strict";

      I(), yi(), O7u = S.makeMessageType("agent.v1.SendFinalSummaryArgs", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), F7u = S.makeMessageType("agent.v1.SendFinalSummarySuccess", () => [{
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9
      }]), B7u = S.makeMessageType("agent.v1.SendFinalSummaryError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), U7u = S.makeMessageType("agent.v1.SendFinalSummaryResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: F7u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: B7u,
        oneof: "result"
      }]), $7u = S.makeMessageType("agent.v1.SendFinalSummaryToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: O7u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: U7u
      }]);
    }
  }),
  CGt,
  H7u,
  W7u,
  vJs,
  G7u,
  gGi,
  UNn,
  j7u,
  V7u,
  fGi = W({
    "replace_env_tool_pb.js"() {
      "use strict";

      I(), yi(), CGt = S.makeEnum("agent.v1.ReplaceEnvMode", [{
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
      }]), H7u = S.makeMessageType("agent.v1.RepoCheckoutRefOverride", () => [{
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
      }]), W7u = S.makeMessageType("agent.v1.ReplaceEnvConfig", () => [{
        no: 1,
        name: "install_script",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "dockerfile_contents",
        kind: "scalar",
        T: 9
      }]), vJs = S.makeMessageType("agent.v1.ReplaceEnvArgs", () => [{
        no: 1,
        name: "config",
        kind: "message",
        T: W7u
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: S.getEnumType(CGt)
      }, {
        no: 3,
        name: "checkout_ref_overrides",
        kind: "message",
        T: H7u,
        repeated: !0
      }]), G7u = S.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
        no: 1,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]), gGi = S.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]), UNn = S.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: G7u,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: gGi,
        oneof: "result"
      }]), j7u = S.makeMessageType("agent.v1.ReplaceEnvToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: vJs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: UNn
      }, {
        no: 3,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]), V7u = S.makeMessageType("agent.v1.ReplaceEnvToolCallDelta", () => [{
        no: 1,
        name: "associated_pod_key",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  q7u,
  z7u,
  K7u,
  Y7u,
  X7u,
  ZHv = W({
    "edit_pr_labels_tool_pb.js"() {
      "use strict";

      I(), yi(), q7u = S.makeMessageType("agent.v1.EditPrLabelsArgs", () => [{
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
      }]), z7u = S.makeMessageType("agent.v1.EditPrLabelsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: K7u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Y7u,
        oneof: "result"
      }]), K7u = S.makeMessageType("agent.v1.EditPrLabelsSuccess", () => [{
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
      }]), Y7u = S.makeMessageType("agent.v1.EditPrLabelsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), X7u = S.makeMessageType("agent.v1.EditPrLabelsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: q7u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: z7u
      }]);
    }
  }),
  Z7u,
  Q7u,
  J7u,
  e$u,
  t$u,
  n$u,
  i$u