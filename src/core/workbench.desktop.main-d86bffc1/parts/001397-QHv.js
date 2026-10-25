QHv = W({
    "record_ci_investigation_findings_tool_pb.js"() {
      "use strict";

      I(), yi(), Z7u = S.makeMessageType("agent.v1.RecordCiInvestigationFinding", () => [{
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
      }]), Q7u = S.makeMessageType("agent.v1.RecordCiInvestigationOverall", () => [{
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
      }]), J7u = S.makeMessageType("agent.v1.RecordCiInvestigationFindingsArgs", () => [{
        no: 1,
        name: "findings",
        kind: "message",
        T: Z7u,
        repeated: !0
      }, {
        no: 2,
        name: "overall",
        kind: "message",
        T: Q7u,
        opt: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), e$u = S.makeMessageType("agent.v1.RecordCiInvestigationFindingsSuccess", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), t$u = S.makeMessageType("agent.v1.RecordCiInvestigationFindingsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), n$u = S.makeMessageType("agent.v1.RecordCiInvestigationFindingsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: e$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: t$u,
        oneof: "result"
      }]), i$u = S.makeMessageType("agent.v1.RecordCiInvestigationFindingsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: J7u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: n$u
      }]);
    }
  }),
  r$u,
  s$u,
  o$u,
  a$u,
  c$u,
  l$u,
  u$u,
  JHv = W({
    "send_message_tool_pb.js"() {
      "use strict";

      I(), yi(), r$u = S.makeMessageType("agent.v1.SendMessageText", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), s$u = S.makeMessageType("agent.v1.SendMessageAttachment", () => [{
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
      }]), o$u = S.makeMessageType("agent.v1.SendMessageArgs", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: r$u,
        oneof: "message"
      }, {
        no: 2,
        name: "attachment",
        kind: "message",
        T: s$u,
        oneof: "message"
      }, {
        no: 3,
        name: "reply_to",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), a$u = S.makeMessageType("agent.v1.SendMessageSuccess", () => [{
        no: 1,
        name: "timestamp",
        kind: "scalar",
        T: 4
      }, {
        no: 2,
        name: "message_id",
        kind: "scalar",
        T: 9
      }]), c$u = S.makeMessageType("agent.v1.SendMessageError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), l$u = S.makeMessageType("agent.v1.SendMessageResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: a$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: c$u,
        oneof: "result"
      }]), u$u = S.makeMessageType("agent.v1.SendMessageToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: o$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: l$u
      }]);
    }
  }),
  d$u,
  h$u,
  p$u,
  m$u,
  g$u,
  eWv = W({
    "fetch_cloud_agent_data_tool_pb.js"() {
      "use strict";

      I(), yi(), d$u = S.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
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
      }]), h$u = S.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: p$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: m$u,
        oneof: "result"
      }]), p$u = S.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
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
      }]), m$u = S.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), g$u = S.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: d$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: h$u
      }]);
    }
  }),
  f$u,
  v$u,
  _$u,
  b$u,
  y$u,
  tWv = W({
    "send_to_user_tool_pb.js"() {
      "use strict";

      I(), yi(), f$u = S.makeMessageType("agent.v1.SendToUserArgs", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]), v$u = S.makeMessageType("agent.v1.SendToUserSuccess", []), _$u = S.makeMessageType("agent.v1.SendToUserError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), b$u = S.makeMessageType("agent.v1.SendToUserResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: v$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: _$u,
        oneof: "result"
      }]), y$u = S.makeMessageType("agent.v1.SendToUserToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: f$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: b$u
      }]);
    }
  }),
  ghe,
  yLe = W({
    "pi_common_pb.js"() {
      "use strict";

      I(), yi(), ghe = S.makeMessageType("agent.v1.PiTruncation", () => [{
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
  S$u,
  k$u,
  w$u,
  C$u,
  T$u,
  nWv = W({
    "pi_read_tool_pb.js"() {
      "use strict";

      I(), yi(), yLe(), S$u = S.makeMessageType("agent.v1.PiReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: k$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: w$u
      }]), k$u = S.makeMessageType("agent.v1.PiReadToolArgs", () => [{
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
      }]), w$u = S.makeMessageType("agent.v1.PiReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: C$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: T$u,
        oneof: "result"
      }]), C$u = S.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }]), T$u = S.makeMessageType("agent.v1.PiReadToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  E$u,
  I$u,
  x$u,
  A$u,
  R$u,
  iWv = W({
    "pi_bash_tool_pb.js"() {
      "use strict";

      I(), yi(), yLe(), E$u = S.makeMessageType("agent.v1.PiBashToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: I$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: x$u
      }]), I$u = S.makeMessageType("agent.v1.PiBashToolArgs", () => [{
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
      }]), x$u = S.makeMessageType("agent.v1.PiBashToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: A$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: R$u,
        oneof: "result"
      }]), A$u = S.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), R$u = S.makeMessageType("agent.v1.PiBashToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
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
  _Js,
  M$u,
  D$u,
  P$u,
  L$u,
  N$u,
  O$u,
  F$u = W({
    "pi_edit_tool_pb.js"() {
      "use strict";

      I(), yi(), _Js = S.makeMessageType("agent.v1.PiEditReplacement", () => [{
        no: 1,
        name: "old_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_text",
        kind: "scalar",
        T: 9
      }]), M$u = S.makeMessageType("agent.v1.PiEditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: D$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: P$u
      }]), D$u = S.makeMessageType("agent.v1.PiEditToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: _Js,
        repeated: !0
      }]), P$u = S.makeMessageType("agent.v1.PiEditToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: L$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: N$u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: O$u,
        oneof: "result"
      }]), L$u = S.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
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
      }]), N$u = S.makeMessageType("agent.v1.PiEditToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), O$u = S.makeMessageType("agent.v1.PiEditToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  B$u,
  U$u,
  $$u,
  H$u,
  W$u,
  G$u,
  rWv = W({
    "pi_write_tool_pb.js"() {
      "use strict";

      I(), yi(), B$u = S.makeMessageType("agent.v1.PiWriteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: U$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: $$u
      }]), U$u = S.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), $$u = S.makeMessageType("agent.v1.PiWriteToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: H$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: W$u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: G$u,
        oneof: "result"
      }]), H$u = S.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]), W$u = S.makeMessageType("agent.v1.PiWriteToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), G$u = S.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  j$u,
  V$u,
  q$u,
  z$u,
  K$u,
  sWv = W({
    "pi_grep_tool_pb.js"() {
      "use strict";

      I(), yi(), yLe(), j$u = S.makeMessageType("agent.v1.PiGrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: V$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: q$u
      }]), V$u = S.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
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
      }]), q$u = S.makeMessageType("agent.v1.PiGrepToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: z$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: K$u,
        oneof: "result"
      }]), z$u = S.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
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
      }]), K$u = S.makeMessageType("agent.v1.PiGrepToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Y$u,
  X$u,
  Z$u,
  Q$u,
  J$u,
  oWv = W({
    "pi_find_tool_pb.js"() {
      "use strict";

      I(), yi(), yLe(), Y$u = S.makeMessageType("agent.v1.PiFindToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: X$u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Z$u
      }]), X$u = S.makeMessageType("agent.v1.PiFindToolArgs", () => [{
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
      }]), Z$u = S.makeMessageType("agent.v1.PiFindToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Q$u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: J$u,
        oneof: "result"
      }]), Q$u = S.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), J$u = S.makeMessageType("agent.v1.PiFindToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  eHu,
  tHu,
  nHu,
  iHu,
  rHu,
  aWv = W({
    "pi_ls_tool_pb.js"() {
      "use strict";

      I(), yi(), yLe(), eHu = S.makeMessageType("agent.v1.PiLsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: tHu
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: nHu
      }]), tHu = S.makeMessageType("agent.v1.PiLsToolArgs", () => [{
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
      }]), nHu = S.makeMessageType("agent.v1.PiLsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: iHu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: rHu,
        oneof: "result"
      }]), iHu = S.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: ghe,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), rHu = S.makeMessageType("agent.v1.PiLsToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  $Nn,
  bJs,
  yJs,
  SJs,
  kJs,
  wJs,
  CJs,
  TJs,
  EJs,
  IJs,
  xJs,
  sHu,
  SLe,
  HNn,
  WNn,
  vGi,
  GNn = W({
    "connect_scm_tool_pb.js"() {
      "use strict";

      I(), yi(), $Nn = S.makeMessageType("agent.v1.ConnectScmArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "github",
        kind: "message",
        T: kJs,
        oneof: "target"
      }, {
        no: 3,
        name: "gitlab",
        kind: "message",
        T: bJs,
        oneof: "target"
      }, {
        no: 4,
        name: "bitbucket",
        kind: "message",
        T: yJs,
        oneof: "target"
      }, {
        no: 5,
        name: "azure_devops",
        kind: "message",
        T: SJs,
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
      }]), bJs = S.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), yJs = S.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), SJs = S.makeMessageType("agent.v1.ConnectScmAzureDevops", []), kJs = S.makeMessageType("agent.v1.ConnectScmGithub", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: wJs
      }, {
        no: 2,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), wJs = S.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
      }]), CJs = S.makeMessageType("agent.v1.ConnectScmResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: TJs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: EJs,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: IJs,
        oneof: "result"
      }, {
        no: 4,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), TJs = S.makeMessageType("agent.v1.ConnectScmSuccess", []), EJs = S.makeMessageType("agent.v1.ConnectScmError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), IJs = S.makeMessageType("agent.v1.ConnectScmRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), xJs = S.makeMessageType("agent.v1.ConnectScmToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: $Nn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: CJs
      }]), sHu = S.makeMessageType("agent.v1.ConnectScmRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: $Nn
      }]), SLe = S.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: HNn,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: WNn,
        oneof: "result"
      }, {
        no: 3,
        name: "failed",
        kind: "message",
        T: vGi,
        oneof: "result"
      }]), HNn = S.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
        no: 1,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Approved"
      }), WNn = S.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "recorded_args",
        kind: "message",
        T: $Nn,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Rejected"
      }), vGi = S.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }], {
        localName: "ConnectScmRequestResponse_Failed"
      });
    }
  }),
  _Gi,
  jNn,
  TGt,
  AJs,
  RJs,
  MJs,
  VNn = W({
    "conversation_search_exec_pb.js"() {
      "use strict";

      I(), yi(), _Gi = S.makeEnum("agent.v1.ConversationSearchSource", [{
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
      }]), jNn = S.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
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
      }]), TGt = S.makeMessageType("agent.v1.ConversationSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: AJs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: MJs,
        oneof: "result"
      }]), AJs = S.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
        no: 1,
        name: "hits",
        kind: "message",
        T: RJs,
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
      }]), RJs = S.makeMessageType("agent.v1.ConversationSearchHit", () => [{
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
        T: S.getEnumType(_Gi)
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
      }]), MJs = S.makeMessageType("agent.v1.ConversationSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  oHu,
  cWv = W({
    "search_conversations_tool_pb.js"() {
      "use strict";

      I(), yi(), VNn(), oHu = S.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: jNn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: TGt
      }]);
    }
  }),
  iTe,
  aHu,
  cHu,
  DJs,
  lHu,
  uHu,
  dHu,
  hHu,
  pHu,
  mHu,
  gHu = W({
    "goal_tool_pb.js"() {
      "use strict";

      I(), yi(), iTe = S.makeEnum("agent.v1.GoalStatus", [{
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
      }]), aHu = S.makeMessageType("agent.v1.CreateGoalArgs", () => [{
        no: 1,
        name: "objective",
        kind: "scalar",
        T: 9
      }]), cHu = S.makeMessageType("agent.v1.CreateGoalSuccess", []), DJs = S.makeMessageType("agent.v1.GoalError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), lHu = S.makeMessageType("agent.v1.CreateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cHu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: DJs,
        oneof: "result"
      }]), uHu = S.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: aHu
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: lHu
      }]), dHu = S.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: S.getEnumType(iTe)
      }]), hHu = S.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: S.getEnumType(iTe)
      }]), pHu = S.makeMessageType("agent.v1.UpdateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: hHu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: DJs,
        oneof: "result"
      }]), mHu = S.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: dHu
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: pHu
      }]);
    }
  }),
  bGi,
  fHu,
  vHu,
  _Hu,
  bHu,
  yHu,
  SHu,
  kHu,
  wHu,
  CHu,
  THu,
  EHu,
  IHu,
  xHu,
  AHu,
  RHu,
  MHu,
  DHu,
  PHu,
  LHu,
  NHu,
  OHu,
  FHu,
  BHu,
  UHu,
  $Hu,
  HHu,
  WHu,
  GHu,
  PJs,
  LJs,
  yGi,
  jHu,
  VHu,
  qHu,
  NJs,
  zHu,
  KHu,
  YHu,
  XHu,
  ZHu,
  QHu,
  JHu,
  eWu,
  tWu,
  nWu,
  iWu,
  rWu,
  sWu,
  oWu,
  aWu,
  cWu,
  lWu,
  uWu,
  dWu,
  hWu,
  pWu,
  mWu,
  gWu,
  fWu,
  vWu,
  _Wu,
  bWu,
  yWu,
  SWu,
  kWu,
  wWu,
  CWu,
  TWu