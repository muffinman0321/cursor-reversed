ca1 = L({
    "fetch_cloud_agent_data_tool_pb.js"() {
      "use strict";

      E(), hr(), D3d = x.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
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
      }]), N3d = x.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: L3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: O3d,
        oneof: "result"
      }]), L3d = x.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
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
      }]), O3d = x.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), F3d = x.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: D3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: N3d
      }]);
    }
  }),
  B3d,
  U3d,
  j3d,
  $3d,
  H3d,
  ua1 = L({
    "send_to_user_tool_pb.js"() {
      "use strict";

      E(), hr(), B3d = x.makeMessageType("agent.v1.SendToUserArgs", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), U3d = x.makeMessageType("agent.v1.SendToUserSuccess", []), j3d = x.makeMessageType("agent.v1.SendToUserError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), $3d = x.makeMessageType("agent.v1.SendToUserResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: U3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: j3d,
        oneof: "result"
      }]), H3d = x.makeMessageType("agent.v1.SendToUserToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: B3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: $3d
      }]);
    }
  }),
  Vke,
  G$e = L({
    "pi_common_pb.js"() {
      "use strict";

      E(), hr(), Vke = x.makeMessageType("agent.v1.PiTruncation", () => [{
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
      }]);
    }
  }),
  W3d,
  G3d,
  q3d,
  z3d,
  V3d,
  da1 = L({
    "pi_read_tool_pb.js"() {
      "use strict";

      E(), hr(), G$e(), W3d = x.makeMessageType("agent.v1.PiReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: G3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: q3d
      }]), G3d = x.makeMessageType("agent.v1.PiReadToolArgs", () => [{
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
      }]), q3d = x.makeMessageType("agent.v1.PiReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: z3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: V3d,
        oneof: "result"
      }]), z3d = x.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }]), V3d = x.makeMessageType("agent.v1.PiReadToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  K3d,
  Y3d,
  X3d,
  Q3d,
  Z3d,
  ha1 = L({
    "pi_bash_tool_pb.js"() {
      "use strict";

      E(), hr(), G$e(), K3d = x.makeMessageType("agent.v1.PiBashToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Y3d
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: X3d
      }]), Y3d = x.makeMessageType("agent.v1.PiBashToolArgs", () => [{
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
      }]), X3d = x.makeMessageType("agent.v1.PiBashToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Q3d,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Z3d,
        oneof: "result"
      }]), Q3d = x.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Z3d = x.makeMessageType("agent.v1.PiBashToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  Hjo,
  J3d,
  eNd,
  tNd,
  nNd,
  iNd,
  rNd,
  sNd = L({
    "pi_edit_tool_pb.js"() {
      "use strict";

      E(), hr(), Hjo = x.makeMessageType("agent.v1.PiEditReplacement", () => [{
        no: 1,
        name: "old_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_text",
        kind: "scalar",
        T: 9
      }]), J3d = x.makeMessageType("agent.v1.PiEditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: eNd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: tNd
      }]), eNd = x.makeMessageType("agent.v1.PiEditToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: Hjo,
        repeated: !0
      }]), tNd = x.makeMessageType("agent.v1.PiEditToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nNd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: iNd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: rNd,
        oneof: "result"
      }]), nNd = x.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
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
      }]), iNd = x.makeMessageType("agent.v1.PiEditToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), rNd = x.makeMessageType("agent.v1.PiEditToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  oNd,
  aNd,
  lNd,
  cNd,
  uNd,
  dNd,
  pa1 = L({
    "pi_write_tool_pb.js"() {
      "use strict";

      E(), hr(), oNd = x.makeMessageType("agent.v1.PiWriteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: aNd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: lNd
      }]), aNd = x.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), lNd = x.makeMessageType("agent.v1.PiWriteToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cNd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: uNd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: dNd,
        oneof: "result"
      }]), cNd = x.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), uNd = x.makeMessageType("agent.v1.PiWriteToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), dNd = x.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  hNd,
  pNd,
  mNd,
  fNd,
  gNd,
  ma1 = L({
    "pi_grep_tool_pb.js"() {
      "use strict";

      E(), hr(), G$e(), hNd = x.makeMessageType("agent.v1.PiGrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: pNd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: mNd
      }]), pNd = x.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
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
      }]), mNd = x.makeMessageType("agent.v1.PiGrepToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: fNd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: gNd,
        oneof: "result"
      }]), fNd = x.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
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
      }]), gNd = x.makeMessageType("agent.v1.PiGrepToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  vNd,
  _Nd,
  bNd,
  yNd,
  SNd,
  fa1 = L({
    "pi_find_tool_pb.js"() {
      "use strict";

      E(), hr(), G$e(), vNd = x.makeMessageType("agent.v1.PiFindToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: _Nd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: bNd
      }]), _Nd = x.makeMessageType("agent.v1.PiFindToolArgs", () => [{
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
      }]), bNd = x.makeMessageType("agent.v1.PiFindToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: yNd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: SNd,
        oneof: "result"
      }]), yNd = x.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), SNd = x.makeMessageType("agent.v1.PiFindToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  kNd,
  wNd,
  CNd,
  TNd,
  ENd,
  ga1 = L({
    "pi_ls_tool_pb.js"() {
      "use strict";

      E(), hr(), G$e(), kNd = x.makeMessageType("agent.v1.PiLsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wNd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: CNd
      }]), wNd = x.makeMessageType("agent.v1.PiLsToolArgs", () => [{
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
      }]), CNd = x.makeMessageType("agent.v1.PiLsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: TNd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: ENd,
        oneof: "result"
      }]), TNd = x.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: Vke,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), ENd = x.makeMessageType("agent.v1.PiLsToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Lsi,
  Wjo,
  Gjo,
  qjo,
  zjo,
  Vjo,
  Kjo,
  Yjo,
  Xjo,
  Qjo,
  Zjo,
  INd,
  q$e,
  Osi,
  Fsi,
  gTr,
  Bsi = L({
    "connect_scm_tool_pb.js"() {
      "use strict";

      E(), hr(), Lsi = x.makeMessageType("agent.v1.ConnectScmArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "github",
        kind: "message",
        T: zjo,
        oneof: "target"
      }, {
        no: 3,
        name: "gitlab",
        kind: "message",
        T: Wjo,
        oneof: "target"
      }, {
        no: 4,
        name: "bitbucket",
        kind: "message",
        T: Gjo,
        oneof: "target"
      }, {
        no: 5,
        name: "azure_devops",
        kind: "message",
        T: qjo,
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
      }]), Wjo = x.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Gjo = x.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), qjo = x.makeMessageType("agent.v1.ConnectScmAzureDevops", []), zjo = x.makeMessageType("agent.v1.ConnectScmGithub", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: Vjo
      }, {
        no: 2,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Vjo = x.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
      }]), Kjo = x.makeMessageType("agent.v1.ConnectScmResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Yjo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Xjo,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Qjo,
        oneof: "result"
      }, {
        no: 4,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Yjo = x.makeMessageType("agent.v1.ConnectScmSuccess", []), Xjo = x.makeMessageType("agent.v1.ConnectScmError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Qjo = x.makeMessageType("agent.v1.ConnectScmRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Zjo = x.makeMessageType("agent.v1.ConnectScmToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Lsi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Kjo
      }]), INd = x.makeMessageType("agent.v1.ConnectScmRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Lsi
      }]), q$e = x.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Osi,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: Fsi,
        oneof: "result"
      }, {
        no: 3,
        name: "failed",
        kind: "message",
        T: gTr,
        oneof: "result"
      }]), Osi = x.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
        no: 1,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Approved"
      }), Fsi = x.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "recorded_args",
        kind: "message",
        T: Lsi,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Rejected"
      }), gTr = x.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }], {
        localName: "ConnectScmRequestResponse_Failed"
      });
    }
  }),
  vTr,
  Usi,
  Vgn,
  Jjo,
  e$o,
  t$o,
  jsi = L({
    "conversation_search_exec_pb.js"() {
      "use strict";

      E(), hr(), vTr = x.makeEnum("agent.v1.ConversationSearchSource", [{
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
      }]), Usi = x.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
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
      }]), Vgn = x.makeMessageType("agent.v1.ConversationSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Jjo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: t$o,
        oneof: "result"
      }]), Jjo = x.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
        no: 1,
        name: "hits",
        kind: "message",
        T: e$o,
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
      }]), e$o = x.makeMessageType("agent.v1.ConversationSearchHit", () => [{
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
        T: x.getEnumType(vTr)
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
      }]), t$o = x.makeMessageType("agent.v1.ConversationSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  xNd,
  va1 = L({
    "search_conversations_tool_pb.js"() {
      "use strict";

      E(), hr(), jsi(), xNd = x.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Usi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Vgn
      }]);
    }
  }),
  c6e,
  ANd,
  RNd,
  n$o,
  PNd,
  MNd,
  DNd,
  NNd,
  LNd,
  ONd,
  FNd = L({
    "goal_tool_pb.js"() {
      "use strict";

      E(), hr(), c6e = x.makeEnum("agent.v1.GoalStatus", [{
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
      }]), ANd = x.makeMessageType("agent.v1.CreateGoalArgs", () => [{
        no: 1,
        name: "objective",
        kind: "scalar",
        T: 9
      }]), RNd = x.makeMessageType("agent.v1.CreateGoalSuccess", []), n$o = x.makeMessageType("agent.v1.GoalError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), PNd = x.makeMessageType("agent.v1.CreateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: RNd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: n$o,
        oneof: "result"
      }]), MNd = x.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ANd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: PNd
      }]), DNd = x.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(c6e)
      }]), NNd = x.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: x.getEnumType(c6e)
      }]), LNd = x.makeMessageType("agent.v1.UpdateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: NNd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: n$o,
        oneof: "result"
      }]), ONd = x.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: DNd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: LNd
      }]);
    }
  }),
  _Tr,
  BNd,
  UNd,
  jNd,
  $Nd,
  HNd,
  WNd,
  GNd,
  qNd,
  zNd,
  VNd,
  KNd,
  YNd,
  XNd,
  QNd,
  ZNd,
  JNd,
  eLd,
  tLd,
  nLd,
  iLd,
  rLd,
  sLd,
  oLd,
  aLd,
  lLd,
  cLd,
  uLd,
  dLd,
  i$o,
  r$o,
  bTr,
  hLd,
  pLd,
  mLd,
  s$o,
  fLd,
  gLd,
  vLd,
  _Ld,
  bLd,
  yLd,
  SLd,
  kLd,
  wLd,
  CLd,
  TLd,
  ELd,
  ILd,
  xLd,
  ALd,
  RLd,
  PLd,
  MLd,
  DLd,
  NLd,
  LLd,
  OLd,
  FLd,
  BLd,
  ULd,
  jLd,
  $Ld,
  HLd,
  WLd,
  GLd,
  qLd,
  zLd,
  VLd