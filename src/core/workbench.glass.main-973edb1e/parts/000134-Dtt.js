Dtt = L({
    "cursor_rules_pb.js"() {
      "use strict";

      E(), hr(), Mgn = x.makeEnum("agent.v1.CursorRuleSource", [{
        no: 0,
        name: "CURSOR_RULE_SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CURSOR_RULE_SOURCE_TEAM",
        localName: "TEAM"
      }, {
        no: 2,
        name: "CURSOR_RULE_SOURCE_USER",
        localName: "USER"
      }]), Dgn = x.makeMessageType("agent.v1.CursorRuleTypeGlobal", []), GUo = x.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
        no: 1,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), JPd = x.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }]), qUo = x.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []), tyt = x.makeMessageType("agent.v1.CursorRuleType", () => [{
        no: 1,
        name: "global",
        kind: "message",
        T: Dgn,
        oneof: "type"
      }, {
        no: 2,
        name: "file_globbed",
        kind: "message",
        T: GUo,
        oneof: "type"
      }, {
        no: 3,
        name: "agent_fetched",
        kind: "message",
        T: JPd,
        oneof: "type"
      }, {
        no: 4,
        name: "manually_attached",
        kind: "message",
        T: qUo,
        oneof: "type"
      }]), Kde = x.makeMessageType("agent.v1.CursorRule", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "type",
        kind: "message",
        T: tyt
      }, {
        no: 4,
        name: "source",
        kind: "enum",
        T: x.getEnumType(Mgn)
      }, {
        no: 5,
        name: "git_remote_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "parse_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 8,
        name: "disabled_environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 9,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "scoped_to",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "frontmatter",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "is_required",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 16,
        name: "warnings",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  UAe,
  Ngn,
  qke,
  eMd,
  lsi,
  PBt,
  nyt = L({
    "read_tool_pb.js"() {
      "use strict";

      E(), hr(), Dtt(), UAe = x.makeMessageType("agent.v1.ReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ngn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: qke
      }]), Ngn = x.makeMessageType("agent.v1.ReadToolArgs", () => [{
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
      }]), qke = x.makeMessageType("agent.v1.ReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: lsi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: PBt,
        oneof: "result"
      }]), eMd = x.makeMessageType("agent.v1.ReadRange", () => [{
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "end_line",
        kind: "scalar",
        T: 13
      }]), lsi = x.makeMessageType("agent.v1.ReadToolSuccess", () => [{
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
        T: eMd,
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
        T: Kde,
        repeated: !0
      }]), PBt = x.makeMessageType("agent.v1.ReadToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  sF,
  jAe,
  csi,
  YCr,
  XCr,
  QCr,
  tMd,
  nMd,
  iMd,
  rMd,
  sMd,
  oMd,
  Ntt = L({
    "todo_tool_pb.js"() {
      "use strict";

      E(), hr(), sF = x.makeEnum("agent.v1.TodoStatus", [{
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
      }]), jAe = x.makeMessageType("agent.v1.TodoItem", () => [{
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
        T: x.getEnumType(sF)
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
      }]), csi = x.makeMessageType("agent.v1.UpdateTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: YCr
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: XCr
      }]), YCr = x.makeMessageType("agent.v1.UpdateTodosArgs", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: jAe,
        repeated: !0
      }, {
        no: 2,
        name: "merge",
        kind: "scalar",
        T: 8
      }]), XCr = x.makeMessageType("agent.v1.UpdateTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: QCr,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: tMd,
        oneof: "result"
      }]), QCr = x.makeMessageType("agent.v1.UpdateTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: jAe,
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
      }]), tMd = x.makeMessageType("agent.v1.UpdateTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), nMd = x.makeMessageType("agent.v1.ReadTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: iMd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: rMd
      }]), iMd = x.makeMessageType("agent.v1.ReadTodosArgs", () => [{
        no: 1,
        name: "status_filter",
        kind: "enum",
        T: x.getEnumType(sF),
        repeated: !0
      }, {
        no: 2,
        name: "id_filter",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), rMd = x.makeMessageType("agent.v1.ReadTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: sMd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: oMd,
        oneof: "result"
      }]), sMd = x.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: jAe,
        repeated: !0
      }, {
        no: 2,
        name: "total_count",
        kind: "scalar",
        T: 5
      }]), oMd = x.makeMessageType("agent.v1.ReadTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Ltt,
  dZ,
  Ott,
  aMd,
  lMd,
  cMd,
  uMd,
  $$e,
  Lte,
  zUo,
  MBt = L({
    "edit_tool_pb.js"() {
      "use strict";

      E(), hr(), Ltt = x.makeMessageType("agent.v1.EditArgs", () => [{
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
      }]), dZ = x.makeMessageType("agent.v1.EditResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Ott,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: aMd,
        oneof: "result"
      }, {
        no: 3,
        name: "read_permission_denied",
        kind: "message",
        T: lMd,
        oneof: "result"
      }, {
        no: 4,
        name: "write_permission_denied",
        kind: "message",
        T: cMd,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: uMd,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: $$e,
        oneof: "result"
      }]), Ott = x.makeMessageType("agent.v1.EditSuccess", () => [{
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
      }]), aMd = x.makeMessageType("agent.v1.EditFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), lMd = x.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), cMd = x.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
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
      }]), uMd = x.makeMessageType("agent.v1.EditRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), $$e = x.makeMessageType("agent.v1.EditError", () => [{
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
      }]), Lte = x.makeMessageType("agent.v1.EditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ltt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: dZ
      }]), zUo = x.makeMessageType("agent.v1.EditToolCallDelta", () => [{
        no: 1,
        name: "stream_content_delta",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  DBt,
  ZCr = L({
    "ls_tool_pb.js"() {
      "use strict";

      E(), hr(), xtt(), DBt = x.makeMessageType("agent.v1.LsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: rgn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: fBt
      }]);
    }
  }),
  iyt,
  usi,
  Ftt,
  JCr,
  eTr,
  VUo,
  dMd,
  tTr,
  hMd,
  NBt = L({
    "diagnostics_exec_pb.js"() {
      "use strict";

      E(), hr(), r6e(), iyt = x.makeEnum("agent.v1.DiagnosticSeverity", [{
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
      }]), usi = x.makeMessageType("agent.v1.DiagnosticsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Ftt = x.makeMessageType("agent.v1.DiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: JCr,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: VUo,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: dMd,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: tTr,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: hMd,
        oneof: "result"
      }]), JCr = x.makeMessageType("agent.v1.DiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: eTr,
        repeated: !0
      }, {
        no: 3,
        name: "total_diagnostics",
        kind: "scalar",
        T: 5
      }]), eTr = x.makeMessageType("agent.v1.Diagnostic", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: x.getEnumType(iyt)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: i6e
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
      }]), VUo = x.makeMessageType("agent.v1.DiagnosticsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), dMd = x.makeMessageType("agent.v1.DiagnosticsRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), tTr = x.makeMessageType("agent.v1.DiagnosticsFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), hMd = x.makeMessageType("agent.v1.DiagnosticsPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  KUo,
  YUo,
  XUo,
  pMd,
  mMd,
  fMd,
  gMd,
  vMd,
  _Md = L({
    "read_lints_tool_pb.js"() {
      "use strict";

      E(), hr(), NBt(), r6e(), KUo = x.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: YUo
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: XUo
      }]), YUo = x.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), XUo = x.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: pMd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: vMd,
        oneof: "result"
      }]), pMd = x.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
        no: 1,
        name: "file_diagnostics",
        kind: "message",
        T: mMd,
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
      }]), mMd = x.makeMessageType("agent.v1.FileDiagnostics", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: fMd,
        repeated: !0
      }, {
        no: 3,
        name: "diagnostics_count",
        kind: "scalar",
        T: 5
      }]), fMd = x.makeMessageType("agent.v1.DiagnosticItem", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: x.getEnumType(iyt)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: gMd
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
      }]), gMd = x.makeMessageType("agent.v1.DiagnosticRange", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: kY
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: kY
      }]), vMd = x.makeMessageType("agent.v1.ReadLintsToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  H$e,
  nTr,
  dsi,
  hsi,
  iTr,
  Lgn,
  rTr,
  ryt = L({
    "mcp_pb.js"() {
      "use strict";

      E(), hr(), H$e = x.makeMessageType("agent.v1.McpToolDefinition", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "provider_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "tool_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "input_schema",
        kind: "message",
        T: Lj
      }, {
        no: 6,
        name: "input_schema_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "output_schema_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "annotations_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "meta_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), nTr = x.makeMessageType("agent.v1.McpTools", () => [{
        no: 1,
        name: "mcp_tools",
        kind: "message",
        T: H$e,
        repeated: !0
      }]), dsi = x.makeMessageType("agent.v1.McpInstructions", () => [{
        no: 1,
        name: "server_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "instructions",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }]), hsi = x.makeMessageType("agent.v1.McpDescriptor", () => [{
        no: 1,
        name: "server_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "server_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "folder_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "server_use_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "tools",
        kind: "message",
        T: iTr,
        repeated: !0
      }, {
        no: 7,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "plugin_db_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), iTr = x.makeMessageType("agent.v1.McpToolDescriptor", () => [{
        no: 1,
        name: "tool_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "definition_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "input_schema",
        kind: "message",
        T: Lj,
        opt: !0
      }, {
        no: 5,
        name: "input_schema_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "annotations_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Lgn = x.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "workspace_project_dir",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "mcp_descriptors",
        kind: "message",
        T: hsi,
        repeated: !0
      }]), rTr = x.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "mcp_descriptors",
        kind: "message",
        T: hsi,
        repeated: !0
      }]);
    }
  }),
  bMd,
  W$e,
  yMd,
  psi,
  SMd,
  kMd,
  wMd,
  sTr,
  CMd,
  oTr,
  QUo,
  msi,
  TMd,
  ZUo,
  EMd,
  JUo,
  ejo,
  tjo,
  njo,
  IMd,
  xMd,
  AMd,
  RMd,
  fsi,
  gsi,
  ijo,
  rjo,
  PMd,
  MMd,
  vsi,
  _si,
  sjo,
  DMd,
  NMd,
  LMd