ReadRange = proto3.makeMessageType("agent.v1.ReadRange", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "end_line",
    kind: "scalar",
    T: 13
  }]),
  ReadToolSuccess = proto3.makeMessageType("agent.v1.ReadToolSuccess", () => [{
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
    T: ReadRange,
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
    T: CursorRule,
    repeated: !0
  }]),
  ReadToolError = proto3.makeMessageType("agent.v1.ReadToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  TodoStatus = proto3.makeEnum("agent.v1.TodoStatus", [{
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
  }]),
  TodoItem = proto3.makeMessageType("agent.v1.TodoItem", () => [{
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
    T: proto3.getEnumType(TodoStatus)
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
  }]),
  UpdateTodosToolCall = proto3.makeMessageType("agent.v1.UpdateTodosToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: UpdateTodosArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: UpdateTodosResult
  }]),
  UpdateTodosArgs = proto3.makeMessageType("agent.v1.UpdateTodosArgs", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }, {
    no: 2,
    name: "merge",
    kind: "scalar",
    T: 8
  }]),
  UpdateTodosResult = proto3.makeMessageType("agent.v1.UpdateTodosResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: UpdateTodosSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: UpdateTodosError,
    oneof: "result"
  }]),
  UpdateTodosSuccess = proto3.makeMessageType("agent.v1.UpdateTodosSuccess", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: TodoItem,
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
  }]),
  UpdateTodosError = proto3.makeMessageType("agent.v1.UpdateTodosError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ReadTodosToolCall = proto3.makeMessageType("agent.v1.ReadTodosToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReadTodosArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReadTodosResult
  }]),
  ReadTodosArgs = proto3.makeMessageType("agent.v1.ReadTodosArgs", () => [{
    no: 1,
    name: "status_filter",
    kind: "enum",
    T: proto3.getEnumType(TodoStatus),
    repeated: !0
  }, {
    no: 2,
    name: "id_filter",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ReadTodosResult = proto3.makeMessageType("agent.v1.ReadTodosResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReadTodosSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReadTodosError,
    oneof: "result"
  }]),
  ReadTodosSuccess = proto3.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
    no: 1,
    name: "todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }, {
    no: 2,
    name: "total_count",
    kind: "scalar",
    T: 5
  }]),
  ReadTodosError = proto3.makeMessageType("agent.v1.ReadTodosError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  EditArgs = proto3.makeMessageType("agent.v1.EditArgs", () => [{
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
  EditResult = proto3.makeMessageType("agent.v1.EditResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: EditSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "file_not_found",
    kind: "message",
    T: EditFileNotFound,
    oneof: "result"
  }, {
    no: 3,
    name: "read_permission_denied",
    kind: "message",
    T: EditReadPermissionDenied,
    oneof: "result"
  }, {
    no: 4,
    name: "write_permission_denied",
    kind: "message",
    T: EditWritePermissionDenied,
    oneof: "result"
  }, {
    no: 6,
    name: "rejected",
    kind: "message",
    T: EditRejected,
    oneof: "result"
  }, {
    no: 7,
    name: "error",
    kind: "message",
    T: EditError,
    oneof: "result"
  }]),
  EditSuccess = proto3.makeMessageType("agent.v1.EditSuccess", () => [{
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
  EditFileNotFound = proto3.makeMessageType("agent.v1.EditFileNotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  EditReadPermissionDenied = proto3.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  EditWritePermissionDenied = proto3.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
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
  EditRejected = proto3.makeMessageType("agent.v1.EditRejected", () => [{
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
  EditError = proto3.makeMessageType("agent.v1.EditError", () => [{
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
  EditToolCall = proto3.makeMessageType("agent.v1.EditToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: EditArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: EditResult
  }]),
  LsArgs = proto3.makeMessageType("agent.v1.LsArgs", () => [{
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
    T: SandboxPolicy,
    opt: !0
  }, {
    no: 5,
    name: "timeout_ms",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  LsResult = proto3.makeMessageType("agent.v1.LsResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: LsSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: LsError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: LsRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "timeout",
    kind: "message",
    T: LsTimeout,
    oneof: "result"
  }]),
  LsSuccess = proto3.makeMessageType("agent.v1.LsSuccess", () => [{
    no: 1,
    name: "directory_tree_root",
    kind: "message",
    T: LsDirectoryTreeNode
  }]),
  LsDirectoryTreeNode = proto3.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
    no: 1,
    name: "abs_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "children_dirs",
    kind: "message",
    T: LsDirectoryTreeNode,
    repeated: !0
  }, {
    no: 3,
    name: "children_files",
    kind: "message",
    T: LsDirectoryTreeNode_File,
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
  LsDirectoryTreeNode_File = proto3.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "terminal_metadata",
    kind: "message",
    T: TerminalMetadata,
    opt: !0
  }], {
    localName: "LsDirectoryTreeNode_File"
  }),
  LsError = proto3.makeMessageType("agent.v1.LsError", () => [{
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
  LsRejected = proto3.makeMessageType("agent.v1.LsRejected", () => [{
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
  LsTimeout = proto3.makeMessageType("agent.v1.LsTimeout", () => [{
    no: 1,
    name: "directory_tree_root",
    kind: "message",
    T: LsDirectoryTreeNode
  }]),
  TerminalMetadata = proto3.makeMessageType("agent.v1.TerminalMetadata", () => [{
    no: 1,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "last_commands",
    kind: "message",
    T: TerminalMetadata_Command,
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
    T: TerminalMetadata_Command,
    opt: !0
  }]),
  TerminalMetadata_Command = proto3.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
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
  LsToolCall = proto3.makeMessageType("agent.v1.LsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: LsArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: LsResult
  }]),
  DiagnosticSeverity = proto3.makeEnum("agent.v1.DiagnosticSeverity", [{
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
  ReadLintsToolCall = proto3.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReadLintsToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReadLintsToolResult
  }]),
  ReadLintsToolArgs = proto3.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ReadLintsToolResult = proto3.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReadLintsToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReadLintsToolError,
    oneof: "result"
  }]),
  ReadLintsToolSuccess = proto3.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
    no: 1,
    name: "file_diagnostics",
    kind: "message",
    T: FileDiagnostics,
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
  FileDiagnostics = proto3.makeMessageType("agent.v1.FileDiagnostics", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: DiagnosticItem,
    repeated: !0
  }, {
    no: 3,
    name: "diagnostics_count",
    kind: "scalar",
    T: 5
  }]),
  DiagnosticItem = proto3.makeMessageType("agent.v1.DiagnosticItem", () => [{
    no: 1,
    name: "severity",
    kind: "enum",
    T: proto3.getEnumType(DiagnosticSeverity)
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: DiagnosticRange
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
  DiagnosticRange = proto3.makeMessageType("agent.v1.DiagnosticRange", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: Position
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: Position
  }]),
  ReadLintsToolError = proto3.makeMessageType("agent.v1.ReadLintsToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  McpArgs = proto3.makeMessageType("agent.v1.McpArgs", () => [{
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
      T: Value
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
    T: SmartModeApproval,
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
    T: McpSymbolicPathArgument,
    repeated: !0
  }, {
    no: 11,
    name: "arguments_repaired",
    kind: "scalar",
    T: 8
  }]),
  McpSymbolicPathArgument = proto3.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
  McpTextContent = proto3.makeMessageType("agent.v1.McpTextContent", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_location",
    kind: "message",
    T: OutputLocation,
    opt: !0
  }]),
  McpImageContent = proto3.makeMessageType("agent.v1.McpImageContent", () => [{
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
  McpToolResultContentItem = proto3.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: McpTextContent,
    oneof: "content"
  }, {
    no: 2,
    name: "image",
    kind: "message",
    T: McpImageContent,
    oneof: "content"
  }]),
  SystemReminder = proto3.makeMessageType("agent.v1.SystemReminder", () => [{
    no: 1,
    name: "body",
    kind: "scalar",
    T: 9
  }]),
  McpSuccess = proto3.makeMessageType("agent.v1.McpSuccess", () => [{
    no: 1,
    name: "content",
    kind: "message",
    T: McpToolResultContentItem,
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
    T: Struct
  }, {
    no: 4,
    name: "system_reminders",
    kind: "message",
    T: SystemReminder,
    repeated: !0
  }]),
  McpRejected = proto3.makeMessageType("agent.v1.McpRejected", () => [{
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
  McpPermissionDenied = proto3.makeMessageType("agent.v1.McpPermissionDenied", () => [{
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
  ListMcpResourcesExecArgs = proto3.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListMcpResourcesExecResult = proto3.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ListMcpResourcesSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ListMcpResourcesError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: ListMcpResourcesRejected,
    oneof: "result"
  }]),
  ListMcpResourcesExecResult_McpResource = proto3.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
  ListMcpResourcesSuccess = proto3.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
    no: 1,
    name: "resources",
    kind: "message",
    T: ListMcpResourcesExecResult_McpResource,
    repeated: !0
  }]),
  ListMcpResourcesError = proto3.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  ListMcpResourcesRejected = proto3.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  ReadMcpResourceExecArgs = proto3.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
    T: SmartModeApproval,
    opt: !0
  }]),
  ReadMcpResourceExecResult = proto3.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReadMcpResourceSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReadMcpResourceError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: ReadMcpResourceRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "not_found",
    kind: "message",
    T: ReadMcpResourceNotFound,
    oneof: "result"
  }]),
  ReadMcpResourceSuccess = proto3.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
    T: OutputLocation,
    opt: !0
  }, {
    no: 10,
    name: "meta_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadMcpResourceError = proto3.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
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
  ReadMcpResourceRejected = proto3.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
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
  ReadMcpResourceNotFound = proto3.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }]),
  McpToolError = proto3.makeMessageType("agent.v1.McpToolError", () => [{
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
    T: SystemReminder,
    repeated: !0
  }]),
  McpToolResult = proto3.makeMessageType("agent.v1.McpToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: McpSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: McpToolError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: McpRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "permission_denied",
    kind: "message",
    T: McpPermissionDenied,
    oneof: "result"
  }]),
  McpToolCall = proto3.makeMessageType("agent.v1.McpToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: McpArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: McpToolResult
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CursorPosition = proto3.makeMessageType("aiserver.v1.CursorPosition", () => [{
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
  CursorRange = proto3.makeMessageType("aiserver.v1.CursorRange", () => [{
    no: 1,
    name: "start_position",
    kind: "message",
    T: CursorPosition
  }, {
    no: 2,
    name: "end_position",
    kind: "message",
    T: CursorPosition
  }]),
  DetailedLine = proto3.makeMessageType("aiserver.v1.DetailedLine", () => [{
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
  CodeBlock = proto3.makeMessageType("aiserver.v1.CodeBlock", () => [{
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
    T: CursorRange
  }, {
    no: 4,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "signatures",
    kind: "message",
    T: CodeBlock_Signatures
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
    T: DetailedLine,
    repeated: !0
  }, {
    no: 10,
    name: "file_git_context",
    kind: "message",
    T: FileGit
  }]),
  CodeBlock_Signatures = proto3.makeMessageType("aiserver.v1.CodeBlock.Signatures", () => [{
    no: 1,
    name: "ranges",
    kind: "message",
    T: CursorRange,
    repeated: !0
  }], {
    localName: "CodeBlock_Signatures"
  }),
  GitCommit = proto3.makeMessageType("aiserver.v1.GitCommit", () => [{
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
  FileGit = proto3.makeMessageType("aiserver.v1.FileGit", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: GitCommit,
    repeated: !0
  }]),
  CodeResult = proto3.makeMessageType("aiserver.v1.CodeResult", () => [{
    no: 1,
    name: "code_block",
    kind: "message",
    T: CodeBlock
  }, {
    no: 2,
    name: "score",
    kind: "scalar",
    T: 2
  }]),
  SemSearchToolCall = proto3.makeMessageType("agent.v1.SemSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: SemSearchToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: SemSearchToolResult
  }]),
  SemSearchToolArgs = proto3.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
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
  SemSearchToolResult = proto3.makeMessageType("agent.v1.SemSearchToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: SemSearchToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: SemSearchToolError,
    oneof: "result"
  }]),
  SemSearchToolSuccess = proto3.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
    no: 1,
    name: "results",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code_results",
    kind: "message",
    T: CodeResult,
    repeated: !0
  }]),
  SemSearchToolError = proto3.makeMessageType("agent.v1.SemSearchToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanToolCall = proto3.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: CreatePlanArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: CreatePlanResult
  }]),
  Phase = proto3.makeMessageType("agent.v1.Phase", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: TodoItem,
    repeated: !0
  }]),
  CreatePlanArgs = proto3.makeMessageType("agent.v1.CreatePlanArgs", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: TodoItem,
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
    T: Phase,
    repeated: !0
  }]),
  CreatePlanResult = proto3.makeMessageType("agent.v1.CreatePlanResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: CreatePlanSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: CreatePlanError,
    oneof: "result"
  }, {
    no: 3,
    name: "plan_uri",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanSuccess = proto3.makeMessageType("agent.v1.CreatePlanSuccess", []),
  CreatePlanError = proto3.makeMessageType("agent.v1.CreatePlanError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  CreatePlanRequestResponse = proto3.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: CreatePlanResult
  }]),
  WebSearchArgs = proto3.makeMessageType("agent.v1.WebSearchArgs", () => [{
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
  WebSearchResult = proto3.makeMessageType("agent.v1.WebSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: WebSearchSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: WebSearchError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: WebSearchRejected,
    oneof: "result"
  }]),
  WebSearchSuccess = proto3.makeMessageType("agent.v1.WebSearchSuccess", () => [{
    no: 1,
    name: "references",
    kind: "message",
    T: WebSearchReference,
    repeated: !0
  }]),
  WebSearchError = proto3.makeMessageType("agent.v1.WebSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  WebSearchRejected = proto3.makeMessageType("agent.v1.WebSearchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  WebSearchReference = proto3.makeMessageType("agent.v1.WebSearchReference", () => [{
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
  WebSearchToolCall = proto3.makeMessageType("agent.v1.WebSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WebSearchArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: WebSearchResult
  }]),
  WebSearchRequestResponse = proto3.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: WebSearchRequestResponse_Approved,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: WebSearchRequestResponse_Rejected,
    oneof: "result"
  }]),
  WebSearchRequestResponse_Approved = proto3.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
    localName: "WebSearchRequestResponse_Approved"
  }),
  WebSearchRequestResponse_Rejected = proto3.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "WebSearchRequestResponse_Rejected"
  }),
  ListMcpResourcesToolCall = proto3.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ListMcpResourcesExecArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ListMcpResourcesExecResult
  }]),
  ReadMcpResourceToolCall = proto3.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReadMcpResourceExecArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReadMcpResourceExecResult
  }]),
  ApplyAgentDiffToolCall = proto3.makeMessageType("agent.v1.ApplyAgentDiffToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ApplyAgentDiffArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ApplyAgentDiffResult
  }]),
  ApplyAgentDiffArgs = proto3.makeMessageType("agent.v1.ApplyAgentDiffArgs", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }]),
  ApplyAgentDiffResult = proto3.makeMessageType("agent.v1.ApplyAgentDiffResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ApplyAgentDiffSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ApplyAgentDiffError,
    oneof: "result"
  }]),
  ApplyAgentDiffSuccess = proto3.makeMessageType("agent.v1.ApplyAgentDiffSuccess", () => [{
    no: 1,
    name: "applied_changes",
    kind: "message",
    T: AppliedAgentChange,
    repeated: !0
  }]),
  AppliedAgentChange = proto3.makeMessageType("agent.v1.AppliedAgentChange", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "change_type",
    kind: "enum",
    T: proto3.getEnumType(AppliedAgentChange_ChangeType)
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
  AppliedAgentChange_ChangeType = proto3.makeEnum("agent.v1.AppliedAgentChange.ChangeType", [{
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
  ApplyAgentDiffError = proto3.makeMessageType("agent.v1.ApplyAgentDiffError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "applied_changes",
    kind: "message",
    T: AppliedAgentChange,
    repeated: !0
  }]),
  AskQuestionToolCall = proto3.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: AskQuestionArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: AskQuestionResult
  }]),
  AskQuestionArgs = proto3.makeMessageType("agent.v1.AskQuestionArgs", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "questions",
    kind: "message",
    T: AskQuestionArgs_Question,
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
  AskQuestionArgs_Question = proto3.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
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
    T: AskQuestionArgs_Option,
    repeated: !0
  }, {
    no: 4,
    name: "allow_multiple",
    kind: "scalar",
    T: 8
  }], {
    localName: "AskQuestionArgs_Question"
  }),
  AskQuestionArgs_Option = proto3.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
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
  AskQuestionAsync = proto3.makeMessageType("agent.v1.AskQuestionAsync", () => [{
    no: 1,
    name: "interaction_id",
    kind: "scalar",
    T: 9
  }]),
  AskQuestionResult = proto3.makeMessageType("agent.v1.AskQuestionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: AskQuestionSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: AskQuestionError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: AskQuestionRejected,
    oneof: "result"
  }, {
    no: 4,
    name: "async",
    kind: "message",
    T: AskQuestionAsync,
    oneof: "result"
  }]),
  AskQuestionSuccess = proto3.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
    no: 1,
    name: "answers",
    kind: "message",
    T: AskQuestionSuccess_Answer,
    repeated: !0
  }]),
  AskQuestionSuccess_Answer = proto3.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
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
  })