lne,
  dne,
  une,
  mne,
  pne,
  LXe = g({
    "read_tool_pb.js"() {
      "use strict";

      p(), U(), uD(), cne = c.makeMessageType("agent.v1.ReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: lne
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: dne
      }]), lne = c.makeMessageType("agent.v1.ReadToolArgs", () => [{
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
      }, {
        no: 5,
        name: "include_line_numbers",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), dne = c.makeMessageType("agent.v1.ReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: mne,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: pne,
        oneof: "result"
      }]), une = c.makeMessageType("agent.v1.ReadRange", () => [{
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "end_line",
        kind: "scalar",
        T: 13
      }]), mne = c.makeMessageType("agent.v1.ReadToolSuccess", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9,
        oneof: "output"
      }, {
        no: 6,
        name: "data",
        kind: "scalar",
        T: 12,
        oneof: "output"
      }, {
        no: 9,
        name: "data_blob_id",
        kind: "scalar",
        T: 12,
        oneof: "output"
      }, {
        no: 10,
        name: "content_blob_id",
        kind: "scalar",
        T: 12,
        oneof: "output"
      }, {
        no: 2,
        name: "is_empty",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "exceeded_limit",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "total_lines",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "file_size",
        kind: "scalar",
        T: 13
      }, {
        no: 7,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "read_range",
        kind: "message",
        T: une,
        opt: !0
      }, {
        no: 11,
        name: "include_line_numbers",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "related_cursor_rule_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 13,
        name: "related_cursor_rules",
        kind: "message",
        T: nf,
        repeated: !0
      }]), pne = c.makeMessageType("agent.v1.ReadToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  mD,
  Au,
  hne,
  gne,
  fne,
  _ne,
  vne,
  Tne,
  kne,
  Sne,
  yne,
  wne,
  Ene = g({
    "todo_tool_pb.js"() {
      "use strict";

      p(), U(), mD = c.makeEnum("agent.v1.TodoStatus", [{
        no: 0,
        name: "TODO_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TODO_STATUS_PENDING",
        localName: "PENDING"
      }, {
        no: 2,
        name: "TODO_STATUS_IN_PROGRESS",
        localName: "IN_PROGRESS"
      }, {
        no: 3,
        name: "TODO_STATUS_COMPLETED",
        localName: "COMPLETED"
      }, {
        no: 4,
        name: "TODO_STATUS_CANCELLED",
        localName: "CANCELLED"
      }]), Au = c.makeMessageType("agent.v1.TodoItem", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "enum",
        T: c.getEnumType(mD)
      }, {
        no: 4,
        name: "created_at",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "updated_at",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "dependencies",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), hne = c.makeMessageType("agent.v1.UpdateTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: gne
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: fne
      }]), gne = c.makeMessageType("agent.v1.UpdateTodosArgs", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: Au,
        repeated: !0
      }, {
        no: 2,
        name: "merge",
        kind: "scalar",
        T: 8
      }]), fne = c.makeMessageType("agent.v1.UpdateTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: _ne,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: vne,
        oneof: "result"
      }]), _ne = c.makeMessageType("agent.v1.UpdateTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: Au,
        repeated: !0
      }, {
        no: 2,
        name: "total_count",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "was_merge",
        kind: "scalar",
        T: 8
      }]), vne = c.makeMessageType("agent.v1.UpdateTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Tne = c.makeMessageType("agent.v1.ReadTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: kne
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Sne
      }]), kne = c.makeMessageType("agent.v1.ReadTodosArgs", () => [{
        no: 1,
        name: "status_filter",
        kind: "enum",
        T: c.getEnumType(mD),
        repeated: !0
      }, {
        no: 2,
        name: "id_filter",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Sne = c.makeMessageType("agent.v1.ReadTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: yne,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: wne,
        oneof: "result"
      }]), yne = c.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: Au,
        repeated: !0
      }, {
        no: 2,
        name: "total_count",
        kind: "scalar",
        T: 5
      }]), wne = c.makeMessageType("agent.v1.ReadTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  bne,
  Rne,
  Cne,
  Ine,
  Ane,
  Mne,
  Pne,
  Nne,
  Dne,
  One,
  UXe = g({
    "edit_tool_pb.js"() {
      "use strict";

      p(), U(), bne = c.makeMessageType("agent.v1.EditArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "stream_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Rne = c.makeMessageType("agent.v1.EditResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Cne,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: Ine,
        oneof: "result"
      }, {
        no: 3,
        name: "read_permission_denied",
        kind: "message",
        T: Ane,
        oneof: "result"
      }, {
        no: 4,
        name: "write_permission_denied",
        kind: "message",
        T: Mne,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: Pne,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: Nne,
        oneof: "result"
      }]), Cne = c.makeMessageType("agent.v1.EditSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "lines_added",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "lines_removed",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "diff_string",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "before_full_file_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "after_full_file_content",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "message",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Ine = c.makeMessageType("agent.v1.EditFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), Ane = c.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), Mne = c.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), Pne = c.makeMessageType("agent.v1.EditRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Nne = c.makeMessageType("agent.v1.EditError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "model_visible_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Dne = c.makeMessageType("agent.v1.EditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bne
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Rne
      }]), One = c.makeMessageType("agent.v1.EditToolCallDelta", () => [{
        no: 1,
        name: "stream_content_delta",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Lne,
  xXe = g({
    "ls_tool_pb.js"() {
      "use strict";

      p(), U(), Zg(), Lne = c.makeMessageType("agent.v1.LsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bJ
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: RJ
      }]);
    }
  }),
  Une,
  Cw = g({
    "diagnostics_exec_pb.js"() {
      "use strict";

      p(), U(), Io(), Une = c.makeEnum("agent.v1.DiagnosticSeverity", [{
        no: 0,
        name: "DIAGNOSTIC_SEVERITY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DIAGNOSTIC_SEVERITY_ERROR",
        localName: "ERROR"
      }, {
        no: 2,
        name: "DIAGNOSTIC_SEVERITY_WARNING",
        localName: "WARNING"
      }, {
        no: 3,
        name: "DIAGNOSTIC_SEVERITY_INFORMATION",
        localName: "INFORMATION"
      }, {
        no: 4,
        name: "DIAGNOSTIC_SEVERITY_HINT",
        localName: "HINT"
      }]);
    }
  }),
  xne,
  Fne,
  Wne,
  Bne,
  Gne,
  Vne,
  $ne,
  jne,
  FXe = g({
    "read_lints_tool_pb.js"() {
      "use strict";

      p(), U(), Cw(), Io(), xne = c.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Fne
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Wne
      }]), Fne = c.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Wne = c.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Bne,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: jne,
        oneof: "result"
      }]), Bne = c.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
        no: 1,
        name: "file_diagnostics",
        kind: "message",
        T: Gne,
        repeated: !0
      }, {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_diagnostics",
        kind: "scalar",
        T: 5
      }]), Gne = c.makeMessageType("agent.v1.FileDiagnostics", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: Vne,
        repeated: !0
      }, {
        no: 3,
        name: "diagnostics_count",
        kind: "scalar",
        T: 5
      }]), Vne = c.makeMessageType("agent.v1.DiagnosticItem", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: c.getEnumType(Une)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: $ne
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "code",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "is_stale",
        kind: "scalar",
        T: 8
      }]), $ne = c.makeMessageType("agent.v1.DiagnosticRange", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: $g
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: $g
      }]), jne = c.makeMessageType("agent.v1.ReadLintsToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Hne,
  qne,
  Kne,
  WXe = g({
    "mcp_tool_pb.js"() {
      "use strict";

      p(), U(), Hg(), Hne = c.makeMessageType("agent.v1.McpToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "read_tool_def_reminder",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "system_reminders",
        kind: "message",
        T: ZP,
        repeated: !0
      }]), qne = c.makeMessageType("agent.v1.McpToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: eN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Hne,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: nN,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: rN,
        oneof: "result"
      }]), Kne = c.makeMessageType("agent.v1.McpToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: nz
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: qne
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  zne,
  Yne,
  Jne,
  Xne,
  Qne,
  BXe = g({
    "semsearch_tool_pb.js"() {
      "use strict";

      p(), U(), nl(), zne = c.makeMessageType("agent.v1.SemSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Yne
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Jne
      }]), Yne = c.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "target_directories",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "explanation",
        kind: "scalar",
        T: 9
      }]), Jne = c.makeMessageType("agent.v1.SemSearchToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Xne,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Qne,
        oneof: "result"
      }]), Xne = c.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
        no: 1,
        name: "results",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "code_results",
        kind: "message",
        T: Ru,
        repeated: !0
      }]), Qne = c.makeMessageType("agent.v1.SemSearchToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Zne,
  ere,
  pD,
  hD,
  tre,
  nre,
  rre,
  sre,
  GXe = g({
    "create_plan_tool_pb.js"() {
      "use strict";

      p(), U(), Ene(), Zne = c.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: pD
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hD
      }]), ere = c.makeMessageType("agent.v1.Phase", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: Au,
        repeated: !0
      }]), pD = c.makeMessageType("agent.v1.CreatePlanArgs", () => [{
        no: 1,
        name: "plan",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: Au,
        repeated: !0
      }, {
        no: 3,
        name: "overview",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "is_project",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "phases",
        kind: "message",
        T: ere,
        repeated: !0
      }]), hD = c.makeMessageType("agent.v1.CreatePlanResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: tre,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: nre,
        oneof: "result"
      }, {
        no: 3,
        name: "plan_uri",
        kind: "scalar",
        T: 9
      }]), tre = c.makeMessageType("agent.v1.CreatePlanSuccess", []), nre = c.makeMessageType("agent.v1.CreatePlanError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), rre = c.makeMessageType("agent.v1.CreatePlanRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: pD
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), sre = c.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
        no: 1,
        name: "result",
        kind: "message",
        T: hD
      }]);
    }
  }),
  gD,
  ire,
  are,
  ore,
  cre,
  lre,
  dre,
  ure,
  mre,
  pre,
  hre,
  VXe = g({
    "web_search_tool_pb.js"() {
      "use strict";

      p(), U(), gD = c.makeMessageType("agent.v1.WebSearchArgs", () => [{
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), ire = c.makeMessageType("agent.v1.WebSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: are,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: ore,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: cre,
        oneof: "result"
      }]), are = c.makeMessageType("agent.v1.WebSearchSuccess", () => [{
        no: 1,
        name: "references",
        kind: "message",
        T: lre,
        repeated: !0
      }]), ore = c.makeMessageType("agent.v1.WebSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), cre = c.makeMessageType("agent.v1.WebSearchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), lre = c.makeMessageType("agent.v1.WebSearchReference", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "chunk",
        kind: "scalar",
        T: 9
      }]), dre = c.makeMessageType("agent.v1.WebSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: gD
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ire
      }]), ure = c.makeMessageType("agent.v1.WebSearchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: gD
      }]), mre = c.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: pre,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: hre,
        oneof: "result"
      }]), pre = c.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
        localName: "WebSearchRequestResponse_Approved"
      }), hre = c.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebSearchRequestResponse_Rejected"
      });
    }
  }),
  gre,
  fre,
  $Xe = g({
    "mcp_resource_tool_pb.js"() {
      "use strict";

      p(), U(), Hg(), gre = c.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: pz
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hz
      }]), fre = c.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Tz
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: kz
      }]);
    }
  }),
  _re,
  Iw,
  vre,
  Tre,
  kre,
  Mu,
  Sre,
  yre,
  wre,
  Ere,
  bre = g({
    "ask_question_tool_pb.js"() {
      "use strict";

      p(), U(), _re = c.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Iw
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Mu
      }]), Iw = c.makeMessageType("agent.v1.AskQuestionArgs", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "questions",
        kind: "message",
        T: vre,
        repeated: !0
      }, {
        no: 5,
        name: "run_async",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "async_original_tool_call_id",
        kind: "scalar",
        T: 9
      }]), vre = c.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "options",
        kind: "message",
        T: Tre,
        repeated: !0
      }, {
        no: 4,
        name: "allow_multiple",
        kind: "scalar",
        T: 8
      }], {
        localName: "AskQuestionArgs_Question"
      }), Tre = c.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
      }], {
        localName: "AskQuestionArgs_Option"
      }), kre = c.makeMessageType("agent.v1.AskQuestionAsync", () => [{
        no: 1,
        name: "interaction_id",
        kind: "scalar",
        T: 9
      }]), Mu = c.makeMessageType("agent.v1.AskQuestionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Sre,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: wre,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Ere,
        oneof: "result"
      }, {
        no: 4,
        name: "async",
        kind: "message",
        T: kre,
        oneof: "result"
      }]), Sre = c.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
        no: 1,
        name: "answers",
        kind: "message",
        T: yre,
        repeated: !0
      }]), yre = c.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
        no: 1,
        name: "question_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "selected_option_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "freeform_text",
        kind: "scalar",
        T: 9
      }], {
        localName: "AskQuestionSuccess_Answer"
      }), wre = c.makeMessageType("agent.v1.AskQuestionError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), Ere = c.makeMessageType("agent.v1.AskQuestionRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Rre,
  Cre,
  Ire,
  Are,
  Mre = g({
    "fetch_exec_pb.js"() {
      "use strict";

      p(), U(), Rre = c.makeMessageType("agent.v1.FetchArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Cre = c.makeMessageType("agent.v1.FetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Ire,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Are,
        oneof: "result"
      }]), Ire = c.makeMessageType("agent.v1.FetchSuccess", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status_code",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "content_type",
        kind: "scalar",
        T: 9
      }]), Are = c.makeMessageType("agent.v1.FetchError", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Pre,
  jXe = g({
    "fetch_tool_pb.js"() {
      "use strict";

      p(), U(), Mre(), Pre = c.makeMessageType("agent.v1.FetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Rre
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Cre
      }]);
    }
  }),
  fD,
  Nre,
  Dre,
  Ore,
  Lre,
  Ure,
  xre,
  Fre,
  Wre,
  Bre,
  HXe = g({
    "switch_mode_tool_pb.js"() {
      "use strict";

      p(), U(), fD = c.makeMessageType("agent.v1.SwitchModeArgs", () => [{
        no: 1,
        name: "target_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "explanation",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Nre = c.makeMessageType("agent.v1.SwitchModeResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Dre,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Ore,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Lre,
        oneof: "result"
      }]), Dre = c.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
      }]), Ore = c.makeMessageType("agent.v1.SwitchModeError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Lre = c.makeMessageType("agent.v1.SwitchModeRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Ure = c.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: fD
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Nre
      }]), xre = c.makeMessageType("agent.v1.SwitchModeRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: fD
      }]), Fre = c.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Wre,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: Bre,
        oneof: "result"
      }]), Wre = c.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
        localName: "SwitchModeRequestResponse_Approved"
      }), Bre = c.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "SwitchModeRequestResponse_Rejected"
      });
    }
  }),
  Gre,
  qXe = g({
    "record_screen_tool_pb.js"() {
      "use strict";

      p(), U(), kN(), Gre = c.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: vN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: TN
      }]);
    }
  }),
  Vre,
  KXe = g({
    "write_shell_stdin_tool_pb.js"() {
      "use strict";

      p(), U(), _N(), Vre = c.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Sw
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: fN
      }]);
    }
  }),
  $re,
  jre,
  Hre,
  qre,
  Kre,
  zXe = g({
    "reflect_tool_pb.js"() {
      "use strict";

      p(), U(), $re = c.makeMessageType("agent.v1.ReflectArgs", () => [{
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
      }]), jre = c.makeMessageType("agent.v1.ReflectResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Hre,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qre,
        oneof: "result"
      }]), Hre = c.makeMessageType("agent.v1.ReflectSuccess", []), qre = c.makeMessageType("agent.v1.ReflectError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Kre = c.makeMessageType("agent.v1.ReflectToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: $re
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: jre
      }]);
    }
  }),
  _D,
  vD,
  zre,
  Yre,
  YXe = g({
    "setup_vm_environment_tool_pb.js"() {
      "use strict";

      p(), U(), _D = c.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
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
      }]), vD = c.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: zre,
        oneof: "result"
      }]), zre = c.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []), Yre = c.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: _D
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: vD
      }]);
    }
  }),
  Jre,
  Xre,
  Qre,
  Zre,
  ese,
  JXe = g({
    "start_grind_execution_tool_pb.js"() {
      "use strict";

      p(), U(), Jre = c.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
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
      }]), Xre = c.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Qre,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Zre,
        oneof: "result"
      }]), Qre = c.makeMessageType("agent.v1.StartGrindExecutionSuccess", []), Zre = c.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), ese = c.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Jre
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Xre
      }]);
    }
  }),
  tse,
  nse,
  rse,
  sse,
  ise,
  XXe = g({
    "start_grind_planning_tool_pb.js"() {
      "use strict";

      p(), U(), tse = c.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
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
      }]), nse = c.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rse,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: sse,
        oneof: "result"
      }]), rse = c.makeMessageType("agent.v1.StartGrindPlanningSuccess", []), sse = c.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), ise = c.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: tse
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: nse
      }]);
    }
  }),
  TD,
  ase,
  ose,
  cse,
  lse,
  dse,
  use,
  mse,
  pse,
  hse