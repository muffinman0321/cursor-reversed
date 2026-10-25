ff = i.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: tn,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  Tf = i.makeMessageType("agent.v1.ReadTodosError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  _f = i.makeMessageType("agent.v1.EditArgs", () => [{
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
  }]),
  kf = i.makeMessageType("agent.v1.EditResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: vf,
    oneof: "result"
  }, {
    no: 2,
    name: "file_not_found",
    kind: "message",
    T: Ef,
    oneof: "result"
  }, {
    no: 3,
    name: "read_permission_denied",
    kind: "message",
    T: yf,
    oneof: "result"
  }, {
    no: 4,
    name: "write_permission_denied",
    kind: "message",
    T: Sf,
    oneof: "result"
  }, {
    no: 6,
    name: "rejected",
    kind: "message",
    T: Rf,
    oneof: "result"
  }, {
    no: 7,
    name: "error",
    kind: "message",
    T: Af,
    oneof: "result"
  }]),
  vf = i.makeMessageType("agent.v1.EditSuccess", () => [{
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
  }]),
  Ef = i.makeMessageType("agent.v1.EditFileNotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  yf = i.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  Sf = i.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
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
  }]),
  Rf = i.makeMessageType("agent.v1.EditRejected", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  Af = i.makeMessageType("agent.v1.EditError", () => [{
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
  }]),
  wf = i.makeMessageType("agent.v1.EditToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: _f
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: kf
  }]),
  bf = i.makeMessageType("agent.v1.LsArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ignore",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sandbox_policy",
    kind: "message",
    T: Js,
    opt: !0
  }, {
    no: 5,
    name: "timeout_ms",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  If = i.makeMessageType("agent.v1.LsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Nf,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Of,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: Mf,
    oneof: "result"
  }, {
    no: 4,
    name: "timeout",
    kind: "message",
    T: Lf,
    oneof: "result"
  }]),
  Nf = i.makeMessageType("agent.v1.LsSuccess", () => [{
    no: 1,
    name: "directory_tree_root",
    kind: "message",
    T: bi
  }]),
  bi = i.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
    no: 1,
    name: "abs_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "children_dirs",
    kind: "message",
    T: bi,
    repeated: !0
  }, {
    no: 3,
    name: "children_files",
    kind: "message",
    T: Df,
    repeated: !0
  }, {
    no: 4,
    name: "children_were_processed",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "full_subtree_extension_counts",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 5
    }
  }, {
    no: 6,
    name: "num_files",
    kind: "scalar",
    T: 5
  }]),
  Df = i.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "terminal_metadata",
    kind: "message",
    T: Uf,
    opt: !0
  }], {
    localName: "LsDirectoryTreeNode_File"
  }),
  Of = i.makeMessageType("agent.v1.LsError", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Mf = i.makeMessageType("agent.v1.LsRejected", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  Lf = i.makeMessageType("agent.v1.LsTimeout", () => [{
    no: 1,
    name: "directory_tree_root",
    kind: "message",
    T: bi
  }]),
  Uf = i.makeMessageType("agent.v1.TerminalMetadata", () => [{
    no: 1,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "last_commands",
    kind: "message",
    T: Rc,
    repeated: !0
  }, {
    no: 3,
    name: "last_modified_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "current_command",
    kind: "message",
    T: Rc,
    opt: !0
  }]),
  Rc = i.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "exit_code",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "timestamp_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "duration_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }], {
    localName: "TerminalMetadata_Command"
  }),
  xf = i.makeMessageType("agent.v1.LsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: bf
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: If
  }]),
  Pf = i.makeEnum("agent.v1.DiagnosticSeverity", [{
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
  }]),
  Cf = i.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Ff
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Bf
  }]),
  Ff = i.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Bf = i.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Gf,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Jf,
    oneof: "result"
  }]),
  Gf = i.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
    no: 1,
    name: "file_diagnostics",
    kind: "message",
    T: qf,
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
  }]),
  qf = i.makeMessageType("agent.v1.FileDiagnostics", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: Wf,
    repeated: !0
  }, {
    no: 3,
    name: "diagnostics_count",
    kind: "scalar",
    T: 5
  }]),
  Wf = i.makeMessageType("agent.v1.DiagnosticItem", () => [{
    no: 1,
    name: "severity",
    kind: "enum",
    T: i.getEnumType(Pf)
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: $f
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
  }]),
  $f = i.makeMessageType("agent.v1.DiagnosticRange", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: Ec
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: Ec
  }]),
  Jf = i.makeMessageType("agent.v1.ReadLintsToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  Vf = i.makeMessageType("agent.v1.McpArgs", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: Vt
    }
  }, {
    no: 3,
    name: "tool_call_id",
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
    no: 6,
    name: "smart_mode_approval",
    kind: "message",
    T: wi,
    opt: !0
  }, {
    no: 7,
    name: "smart_mode_approval_only",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "skip_approval",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "symbolic_path_arguments",
    kind: "message",
    T: Hf,
    repeated: !0
  }, {
    no: 11,
    name: "arguments_repaired",
    kind: "scalar",
    T: 8
  }]),
  Hf = i.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }]),
  Yf = i.makeMessageType("agent.v1.McpTextContent", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_location",
    kind: "message",
    T: pt,
    opt: !0
  }]),
  Kf = i.makeMessageType("agent.v1.McpImageContent", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }]),
  zf = i.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: Yf,
    oneof: "content"
  }, {
    no: 2,
    name: "image",
    kind: "message",
    T: Kf,
    oneof: "content"
  }]),
  Ac = i.makeMessageType("agent.v1.SystemReminder", () => [{
    no: 1,
    name: "body",
    kind: "scalar",
    T: 9
  }]),
  Xf = i.makeMessageType("agent.v1.McpSuccess", () => [{
    no: 1,
    name: "content",
    kind: "message",
    T: zf,
    repeated: !0
  }, {
    no: 2,
    name: "is_error",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "structured_content",
    kind: "message",
    T: Ti
  }, {
    no: 4,
    name: "system_reminders",
    kind: "message",
    T: Ac,
    repeated: !0
  }]),
  jf = i.makeMessageType("agent.v1.McpRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_readonly",
    kind: "scalar",
    T: 8
  }]),
  Qf = i.makeMessageType("agent.v1.McpPermissionDenied", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_readonly",
    kind: "scalar",
    T: 8
  }]),
  Zf = i.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  e0 = i.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: n0,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: a0,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: s0,
    oneof: "result"
  }]),
  t0 = i.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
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
    name: "mime_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "annotations",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }], {
    localName: "ListMcpResourcesExecResult_McpResource"
  }),
  n0 = i.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
    no: 1,
    name: "resources",
    kind: "message",
    T: t0,
    repeated: !0
  }]),
  a0 = i.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  s0 = i.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  r0 = i.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "download_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "smart_mode_approval",
    kind: "message",
    T: wi,
    opt: !0
  }]),
  i0 = i.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: o0,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: l0,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: c0,
    oneof: "result"
  }, {
    no: 4,
    name: "not_found",
    kind: "message",
    T: u0,
    oneof: "result"
  }]),
  o0 = i.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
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
    name: "mime_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "text",
    kind: "scalar",
    T: 9,
    oneof: "content"
  }, {
    no: 6,
    name: "blob",
    kind: "scalar",
    T: 12,
    oneof: "content"
  }, {
    no: 7,
    name: "annotations",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "download_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "output_location",
    kind: "message",
    T: pt,
    opt: !0
  }, {
    no: 10,
    name: "meta_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  l0 = i.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  c0 = i.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  u0 = i.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }]),
  d0 = i.makeMessageType("agent.v1.McpToolError", () => [{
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
    T: Ac,
    repeated: !0
  }]),
  m0 = i.makeMessageType("agent.v1.McpToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Xf,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: d0,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: jf,
    oneof: "result"
  }, {
    no: 4,
    name: "permission_denied",
    kind: "message",
    T: Qf,
    oneof: "result"
  }]),
  g0 = i.makeMessageType("agent.v1.McpToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Vf
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: m0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wc = i.makeMessageType("aiserver.v1.CursorPosition", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "column",
    kind: "scalar",
    T: 5
  }]),
  bc = i.makeMessageType("aiserver.v1.CursorRange", () => [{
    no: 1,
    name: "start_position",
    kind: "message",
    T: wc
  }, {
    no: 2,
    name: "end_position",
    kind: "message",
    T: wc
  }]),
  h0 = i.makeMessageType("aiserver.v1.DetailedLine", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "line_number",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "is_signature",
    kind: "scalar",
    T: 8
  }]),
  p0 = i.makeMessageType("aiserver.v1.CodeBlock", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "file_contents_length",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "range",
    kind: "message",
    T: bc
  }, {
    no: 4,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "signatures",
    kind: "message",
    T: f0
  }, {
    no: 6,
    name: "override_contents",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "original_contents",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "detailed_lines",
    kind: "message",
    T: h0,
    repeated: !0
  }, {
    no: 10,
    name: "file_git_context",
    kind: "message",
    T: _0
  }]),
  f0 = i.makeMessageType("aiserver.v1.CodeBlock.Signatures", () => [{
    no: 1,
    name: "ranges",
    kind: "message",
    T: bc,
    repeated: !0
  }], {
    localName: "CodeBlock_Signatures"
  }),
  T0 = i.makeMessageType("aiserver.v1.GitCommit", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "author",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "date",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  _0 = i.makeMessageType("aiserver.v1.FileGit", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: T0,
    repeated: !0
  }]),
  k0 = i.makeMessageType("aiserver.v1.CodeResult", () => [{
    no: 1,
    name: "code_block",
    kind: "message",
    T: p0
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  v0 = i.makeMessageType("agent.v1.SemSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: E0
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: y0
  }]),
  E0 = i.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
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
  }]),
  y0 = i.makeMessageType("agent.v1.SemSearchToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: S0,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: R0,
    oneof: "result"
  }]),
  S0 = i.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
    no: 1,
    name: "results",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code_results",
    kind: "message",
    T: k0,
    repeated: !0
  }]),
  R0 = i.makeMessageType("agent.v1.SemSearchToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  A0 = i.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: b0
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: I0
  }]),
  w0 = i.makeMessageType("agent.v1.Phase", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: tn,
    repeated: !0
  }]),
  b0 = i.makeMessageType("agent.v1.CreatePlanArgs", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: tn,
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
    T: w0,
    repeated: !0
  }]),
  I0 = i.makeMessageType("agent.v1.CreatePlanResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: N0,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: D0,
    oneof: "result"
  }, {
    no: 3,
    name: "plan_uri",
    kind: "scalar",
    T: 9
  }]),
  N0 = i.makeMessageType("agent.v1.CreatePlanSuccess", []),
  D0 = i.makeMessageType("agent.v1.CreatePlanError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  O0 = i.makeMessageType("agent.v1.WebSearchArgs", () => [{
    no: 1,
    name: "search_term",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  M0 = i.makeMessageType("agent.v1.WebSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: L0,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: U0,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: x0,
    oneof: "result"
  }]),
  L0 = i.makeMessageType("agent.v1.WebSearchSuccess", () => [{
    no: 1,
    name: "references",
    kind: "message",
    T: P0,
    repeated: !0
  }]),
  U0 = i.makeMessageType("agent.v1.WebSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  x0 = i.makeMessageType("agent.v1.WebSearchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  P0 = i.makeMessageType("agent.v1.WebSearchReference", () => [{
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
  }]),
  C0 = i.makeMessageType("agent.v1.WebSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: O0
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: M0
  }]),
  F0 = i.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Zf
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: e0
  }]),
  B0 = i.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: r0
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: i0
  }]),
  G0 = i.makeMessageType("agent.v1.ApplyAgentDiffToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: q0
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: W0
  }]),
  q0 = i.makeMessageType("agent.v1.ApplyAgentDiffArgs", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  W0 = i.makeMessageType("agent.v1.ApplyAgentDiffResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: $0,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: V0,
    oneof: "result"
  }]),
  $0 = i.makeMessageType("agent.v1.ApplyAgentDiffSuccess", () => [{
    no: 1,
    name: "applied_changes",
    kind: "message",
    T: Ic,
    repeated: !0
  }]),
  Ic = i.makeMessageType("agent.v1.AppliedAgentChange", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "change_type",
    kind: "enum",
    T: i.getEnumType(J0)
  }, {
    no: 3,
    name: "before_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "after_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "message_for_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  J0 = i.makeEnum("agent.v1.AppliedAgentChange.ChangeType", [{
    no: 0,
    name: "CHANGE_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CHANGE_TYPE_CREATED",
    localName: "CREATED"
  }, {
    no: 2,
    name: "CHANGE_TYPE_MODIFIED",
    localName: "MODIFIED"
  }, {
    no: 3,
    name: "CHANGE_TYPE_DELETED",
    localName: "DELETED"
  }]),
  V0 = i.makeMessageType("agent.v1.ApplyAgentDiffError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "applied_changes",
    kind: "message",
    T: Ic,
    repeated: !0
  }]),
  H0 = i.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Y0
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: j0
  }]),
  Y0 = i.makeMessageType("agent.v1.AskQuestionArgs", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "questions",
    kind: "message",
    T: K0,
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
  }]),
  K0 = i.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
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
    T: z0,
    repeated: !0
  }, {
    no: 4,
    name: "allow_multiple",
    kind: "scalar",
    T: 8
  }], {
    localName: "AskQuestionArgs_Question"
  }),
  z0 = i.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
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
  }),
  X0 = i.makeMessageType("agent.v1.AskQuestionAsync", () => [{
    no: 1,
    name: "interaction_id",
    kind: "scalar",
    T: 9
  }]),
  j0 = i.makeMessageType("agent.v1.AskQuestionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: Q0,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: eT,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: tT,
    oneof: "result"
  }, {
    no: 4,
    name: "async",
    kind: "message",
    T: X0,
    oneof: "result"
  }]),
  Q0 = i.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
    no: 1,
    name: "answers",
    kind: "message",
    T: Z0,
    repeated: !0
  }]),
  Z0 = i.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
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
  }),
  eT = i.makeMessageType("agent.v1.AskQuestionError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  tT = i.makeMessageType("agent.v1.AskQuestionRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  nT = i.makeMessageType("agent.v1.FetchArgs", () => [{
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
  aT = i.makeMessageType("agent.v1.FetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: sT,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: rT,
    oneof: "result"
  }]),
  sT = i.makeMessageType("agent.v1.FetchSuccess", () => [{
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
  }]),
  rT = i.makeMessageType("agent.v1.FetchError", () => [{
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
  iT = i.makeMessageType("agent.v1.FetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: nT
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: aT
  }]),
  oT = i.makeMessageType("agent.v1.SwitchModeArgs", () => [{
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
  }]),
  lT = i.makeMessageType("agent.v1.SwitchModeResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: cT,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: uT,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: dT,
    oneof: "result"
  }]),
  cT = i.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
    no: 1,
    name: "from_mode_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "to_mode_id",
    kind: "scalar",
    T: 9
  }]),
  uT = i.makeMessageType("agent.v1.SwitchModeError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  dT = i.makeMessageType("agent.v1.SwitchModeRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  mT = i.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: oT
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: lT
  }]),
  gT = i.makeMessageType("agent.v1.GenerateImageArgs", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "reference_image_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "aspect_ratio",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hT = i.makeMessageType("agent.v1.GenerateImageResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: pT,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: fT,
    oneof: "result"
  }]),
  pT = i.makeMessageType("agent.v1.GenerateImageSuccess", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "image_data",
    kind: "scalar",
    T: 9
  }]),
  fT = i.makeMessageType("agent.v1.GenerateImageError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  TT = i.makeMessageType("agent.v1.GenerateImageToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: gT
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: hT
  }]),
  _T = i.makeEnum("agent.v1.RecordingMode", [{
    no: 0,
    name: "RECORDING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RECORDING_MODE_START_RECORDING",
    localName: "START_RECORDING"
  }, {
    no: 2,
    name: "RECORDING_MODE_SAVE_RECORDING",
    localName: "SAVE_RECORDING"
  }, {
    no: 3,
    name: "RECORDING_MODE_DISCARD_RECORDING",
    localName: "DISCARD_RECORDING"
  }]),
  kT = i.makeEnum("agent.v1.RequestedFilePathRejectedReason", [{
    no: 0,
    name: "REQUESTED_FILE_PATH_REJECTED_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REQUESTED_FILE_PATH_REJECTED_REASON_SLASHES_NOT_ALLOWED",
    localName: "SLASHES_NOT_ALLOWED"
  }]),
  vT = i.makeMessageType("agent.v1.RecordScreenArgs", () => [{
    no: 1,
    name: "mode",
    kind: "enum",
    T: i.getEnumType(_T)
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "save_as_filename",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ET = i.makeMessageType("agent.v1.RecordScreenResult", () => [{
    no: 1,
    name: "start_success",
    kind: "message",
    T: yT,
    oneof: "result"
  }, {
    no: 2,
    name: "save_success",
    kind: "message",
    T: ST,
    oneof: "result"
  }, {
    no: 3,
    name: "discard_success",
    kind: "message",
    T: RT,
    oneof: "result"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: AT,
    oneof: "result"
  }]),
  yT = i.makeMessageType("agent.v1.RecordScreenStartSuccess", () => [{
    no: 1,
    name: "was_prior_recording_cancelled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "was_save_as_filename_ignored",
    kind: "scalar",
    T: 8
  }]),
  ST = i.makeMessageType("agent.v1.RecordScreenSaveSuccess", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "recording_duration_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "requested_file_path_rejected_reason",
    kind: "enum",
    T: i.getEnumType(kT),
    opt: !0
  }]),
  RT = i.makeMessageType("agent.v1.RecordScreenDiscardSuccess", []),
  AT = i.makeMessageType("agent.v1.RecordScreenFailure", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  wT = i.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: vT
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ET
  }]),
  Vs = i.makeEnum("agent.v1.MouseButton", [{
    no: 0,
    name: "MOUSE_BUTTON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MOUSE_BUTTON_LEFT",
    localName: "LEFT"
  }, {
    no: 2,
    name: "MOUSE_BUTTON_RIGHT",
    localName: "RIGHT"
  }, {
    no: 3,
    name: "MOUSE_BUTTON_MIDDLE",
    localName: "MIDDLE"
  }, {
    no: 4,
    name: "MOUSE_BUTTON_BACK",
    localName: "BACK"
  }, {
    no: 5,
    name: "MOUSE_BUTTON_FORWARD",
    localName: "FORWARD"
  }]),
  bT = i.makeEnum("agent.v1.ScrollDirection", [{
    no: 0,
    name: "SCROLL_DIRECTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCROLL_DIRECTION_UP",
    localName: "UP"
  }, {
    no: 2,
    name: "SCROLL_DIRECTION_DOWN",
    localName: "DOWN"
  }, {
    no: 3,
    name: "SCROLL_DIRECTION_LEFT",
    localName: "LEFT"
  }, {
    no: 4,
    name: "SCROLL_DIRECTION_RIGHT",
    localName: "RIGHT"
  }]),
  IT = i.makeEnum("agent.v1.KeyStroke", [{
    no: 0,
    name: "KEY_STROKE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KEY_STROKE_TAP",
    localName: "TAP"
  }, {
    no: 2,
    name: "KEY_STROKE_DOWN",
    localName: "DOWN"
  }, {
    no: 3,
    name: "KEY_STROKE_UP",
    localName: "UP"
  }]),
  Nc = i.makeEnum("agent.v1.ComputerUseDriver", [{
    no: 0,
    name: "COMPUTER_USE_DRIVER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "COMPUTER_USE_DRIVER_XDOTOOL",
    localName: "XDOTOOL"
  }, {
    no: 2,
    name: "COMPUTER_USE_DRIVER_NATIVE_X11",
    localName: "NATIVE_X11"
  }]),
  nn = i.makeMessageType("agent.v1.Coordinate", () => [{
    no: 1,
    name: "x",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "y",
    kind: "scalar",
    T: 5
  }]),
  NT = i.makeMessageType("agent.v1.ComputerUseArgs", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "actions",
    kind: "message",
    T: OT,
    repeated: !0
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "bind_unmapped_characters",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "desktop_lease_actor_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "screenshot_settle_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "native_x11_driver",
    kind: "message",
    T: DT,
    opt: !0
  }]),
  DT = i.makeMessageType("agent.v1.NativeX11Driver", () => [{
    no: 1,
    name: "typing_delay_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "allow_fallback",
    kind: "scalar",
    T: 8,
    opt: !0
  }])