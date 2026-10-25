uQe = g({
    "fetch_cloud_agent_data_tool_pb.js"() {
      "use strict";

      p(), U(), $ie = c.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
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
      }]), jie = c.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Hie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qie,
        oneof: "result"
      }]), Hie = c.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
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
      }]), qie = c.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Kie = c.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: $ie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: jie
      }]);
    }
  }),
  zie,
  Yie,
  Jie,
  Xie,
  Qie,
  mQe = g({
    "send_to_user_tool_pb.js"() {
      "use strict";

      p(), U(), zie = c.makeMessageType("agent.v1.SendToUserArgs", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), Yie = c.makeMessageType("agent.v1.SendToUserSuccess", []), Jie = c.makeMessageType("agent.v1.SendToUserError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Xie = c.makeMessageType("agent.v1.SendToUserResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Yie,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Jie,
        oneof: "result"
      }]), Qie = c.makeMessageType("agent.v1.SendToUserToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: zie
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Xie
      }]);
    }
  }),
  sl,
  ea = g({
    "pi_common_pb.js"() {
      "use strict";

      p(), U(), sl = c.makeMessageType("agent.v1.PiTruncation", () => [{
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
  Zie,
  eae,
  tae,
  nae,
  rae,
  pQe = g({
    "pi_read_tool_pb.js"() {
      "use strict";

      p(), U(), ea(), Zie = c.makeMessageType("agent.v1.PiReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: eae
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: tae
      }]), eae = c.makeMessageType("agent.v1.PiReadToolArgs", () => [{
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
      }]), tae = c.makeMessageType("agent.v1.PiReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: rae,
        oneof: "result"
      }]), nae = c.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: sl,
        opt: !0
      }]), rae = c.makeMessageType("agent.v1.PiReadToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  sae,
  iae,
  aae,
  oae,
  cae,
  hQe = g({
    "pi_bash_tool_pb.js"() {
      "use strict";

      p(), U(), ea(), sae = c.makeMessageType("agent.v1.PiBashToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: iae
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: aae
      }]), iae = c.makeMessageType("agent.v1.PiBashToolArgs", () => [{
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
      }]), aae = c.makeMessageType("agent.v1.PiBashToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: oae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: cae,
        oneof: "result"
      }]), oae = c.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: sl,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), cae = c.makeMessageType("agent.v1.PiBashToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: sl,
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
  lae,
  dae,
  uae,
  mae,
  pae,
  hae,
  gae,
  fae = g({
    "pi_edit_tool_pb.js"() {
      "use strict";

      p(), U(), lae = c.makeMessageType("agent.v1.PiEditReplacement", () => [{
        no: 1,
        name: "old_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_text",
        kind: "scalar",
        T: 9
      }]), dae = c.makeMessageType("agent.v1.PiEditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: uae
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: mae
      }]), uae = c.makeMessageType("agent.v1.PiEditToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: lae,
        repeated: !0
      }]), mae = c.makeMessageType("agent.v1.PiEditToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: pae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: hae,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: gae,
        oneof: "result"
      }]), pae = c.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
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
      }]), hae = c.makeMessageType("agent.v1.PiEditToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), gae = c.makeMessageType("agent.v1.PiEditToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  _ae,
  vae,
  Tae,
  kae,
  Sae,
  yae,
  gQe = g({
    "pi_write_tool_pb.js"() {
      "use strict";

      p(), U(), _ae = c.makeMessageType("agent.v1.PiWriteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: vae
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Tae
      }]), vae = c.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), Tae = c.makeMessageType("agent.v1.PiWriteToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: kae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Sae,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: yae,
        oneof: "result"
      }]), kae = c.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), Sae = c.makeMessageType("agent.v1.PiWriteToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), yae = c.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  wae,
  Eae,
  bae,
  Rae,
  Cae,
  fQe = g({
    "pi_grep_tool_pb.js"() {
      "use strict";

      p(), U(), ea(), wae = c.makeMessageType("agent.v1.PiGrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Eae
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: bae
      }]), Eae = c.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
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
      }]), bae = c.makeMessageType("agent.v1.PiGrepToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Rae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Cae,
        oneof: "result"
      }]), Rae = c.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: sl,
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
      }]), Cae = c.makeMessageType("agent.v1.PiGrepToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Iae,
  Aae,
  Mae,
  Pae,
  Nae,
  _Qe = g({
    "pi_find_tool_pb.js"() {
      "use strict";

      p(), U(), ea(), Iae = c.makeMessageType("agent.v1.PiFindToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Aae
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Mae
      }]), Aae = c.makeMessageType("agent.v1.PiFindToolArgs", () => [{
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
      }]), Mae = c.makeMessageType("agent.v1.PiFindToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Pae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Nae,
        oneof: "result"
      }]), Pae = c.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: sl,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), Nae = c.makeMessageType("agent.v1.PiFindToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Dae,
  Oae,
  Lae,
  Uae,
  xae,
  vQe = g({
    "pi_ls_tool_pb.js"() {
      "use strict";

      p(), U(), ea(), Dae = c.makeMessageType("agent.v1.PiLsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Oae
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Lae
      }]), Oae = c.makeMessageType("agent.v1.PiLsToolArgs", () => [{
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
      }]), Lae = c.makeMessageType("agent.v1.PiLsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Uae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: xae,
        oneof: "result"
      }]), Uae = c.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: sl,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), xae = c.makeMessageType("agent.v1.PiLsToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Aw,
  Fae,
  Wae,
  Bae,
  Gae,
  Vae,
  $ae,
  jae,
  Hae,
  qae,
  Kae,
  zae,
  Yae,
  Jae,
  Xae,
  Qae,
  TQe = g({
    "connect_scm_tool_pb.js"() {
      "use strict";

      p(), U(), Aw = c.makeMessageType("agent.v1.ConnectScmArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "github",
        kind: "message",
        T: Gae,
        oneof: "target"
      }, {
        no: 3,
        name: "gitlab",
        kind: "message",
        T: Fae,
        oneof: "target"
      }, {
        no: 4,
        name: "bitbucket",
        kind: "message",
        T: Wae,
        oneof: "target"
      }, {
        no: 5,
        name: "azure_devops",
        kind: "message",
        T: Bae,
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
      }]), Fae = c.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Wae = c.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Bae = c.makeMessageType("agent.v1.ConnectScmAzureDevops", []), Gae = c.makeMessageType("agent.v1.ConnectScmGithub", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: Vae
      }, {
        no: 2,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Vae = c.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
      }]), $ae = c.makeMessageType("agent.v1.ConnectScmResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: jae,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Hae,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: qae,
        oneof: "result"
      }, {
        no: 4,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), jae = c.makeMessageType("agent.v1.ConnectScmSuccess", []), Hae = c.makeMessageType("agent.v1.ConnectScmError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), qae = c.makeMessageType("agent.v1.ConnectScmRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Kae = c.makeMessageType("agent.v1.ConnectScmToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Aw
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: $ae
      }]), zae = c.makeMessageType("agent.v1.ConnectScmRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Aw
      }]), Yae = c.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Jae,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: Xae,
        oneof: "result"
      }, {
        no: 3,
        name: "failed",
        kind: "message",
        T: Qae,
        oneof: "result"
      }]), Jae = c.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
        no: 1,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Approved"
      }), Xae = c.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "recorded_args",
        kind: "message",
        T: Aw,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Rejected"
      }), Qae = c.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }], {
        localName: "ConnectScmRequestResponse_Failed"
      });
    }
  }),
  Zae,
  eoe,
  toe,
  noe,
  roe,
  soe,
  ioe = g({
    "conversation_search_exec_pb.js"() {
      "use strict";

      p(), U(), Zae = c.makeEnum("agent.v1.ConversationSearchSource", [{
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
      }]), eoe = c.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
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
      }]), toe = c.makeMessageType("agent.v1.ConversationSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: noe,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: soe,
        oneof: "result"
      }]), noe = c.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
        no: 1,
        name: "hits",
        kind: "message",
        T: roe,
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
      }]), roe = c.makeMessageType("agent.v1.ConversationSearchHit", () => [{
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
        T: c.getEnumType(Zae)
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
      }]), soe = c.makeMessageType("agent.v1.ConversationSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  aoe,
  kQe = g({
    "search_conversations_tool_pb.js"() {
      "use strict";

      p(), U(), ioe(), aoe = c.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: eoe
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: toe
      }]);
    }
  }),
  Mw,
  ooe,
  coe,
  CD,
  loe,
  doe,
  uoe,
  moe,
  poe,
  hoe,
  SQe = g({
    "goal_tool_pb.js"() {
      "use strict";

      p(), U(), Mw = c.makeEnum("agent.v1.GoalStatus", [{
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
      }]), ooe = c.makeMessageType("agent.v1.CreateGoalArgs", () => [{
        no: 1,
        name: "objective",
        kind: "scalar",
        T: 9
      }]), coe = c.makeMessageType("agent.v1.CreateGoalSuccess", []), CD = c.makeMessageType("agent.v1.GoalError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), loe = c.makeMessageType("agent.v1.CreateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: coe,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: CD,
        oneof: "result"
      }]), doe = c.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ooe
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: loe
      }]), uoe = c.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: c.getEnumType(Mw)
      }]), moe = c.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: c.getEnumType(Mw)
      }]), poe = c.makeMessageType("agent.v1.UpdateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: moe,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: CD,
        oneof: "result"
      }]), hoe = c.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: uoe
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: poe
      }]);
    }
  }),
  goe,
  foe,
  _oe,
  voe,
  Toe,
  koe,
  Soe,
  yoe,
  woe,
  Eoe,
  boe,
  Roe,
  Coe,
  Ioe,
  Aoe,
  Moe,
  Poe,
  Noe,
  Doe,
  Ooe,
  Loe,
  Uoe,
  xoe,
  Foe,
  Woe,
  Boe,
  Goe,
  Voe,
  $oe,
  ID,
  AD,
  Pw,
  joe,
  Hoe,
  qoe,
  MD,
  Koe,
  zoe,
  Yoe,
  Joe,
  Xoe,
  Qoe,
  Zoe,
  ece,
  tce,
  nce,
  rce,
  sce,
  ice,
  ace,
  oce,
  cce,
  lce,
  dce,
  uce,
  mce,
  pce,
  hce,
  gce,
  fce,
  _ce,
  vce,
  Tce,
  kce,
  Sce,
  yce,
  wce,
  Ece,
  bce