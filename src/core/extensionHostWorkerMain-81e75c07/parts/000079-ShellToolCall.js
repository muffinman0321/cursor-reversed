ShellToolCall = proto3.makeMessageType("agent.v1.ShellToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ShellArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ShellResult
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ShellToolCallStdoutDelta = proto3.makeMessageType("agent.v1.ShellToolCallStdoutDelta", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  ShellToolCallStderrDelta = proto3.makeMessageType("agent.v1.ShellToolCallStderrDelta", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  ShellToolCallDelta = proto3.makeMessageType("agent.v1.ShellToolCallDelta", () => [{
    no: 1,
    name: "stdout",
    kind: "message",
    T: ShellToolCallStdoutDelta,
    oneof: "delta"
  }, {
    no: 2,
    name: "stderr",
    kind: "message",
    T: ShellToolCallStderrDelta,
    oneof: "delta"
  }]),
  DeleteArgs = proto3.makeMessageType("agent.v1.DeleteArgs", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteResult = proto3.makeMessageType("agent.v1.DeleteResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: DeleteSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "file_not_found",
    kind: "message",
    T: DeleteFileNotFound,
    oneof: "result"
  }, {
    no: 3,
    name: "not_file",
    kind: "message",
    T: DeleteNotFile,
    oneof: "result"
  }, {
    no: 4,
    name: "permission_denied",
    kind: "message",
    T: DeletePermissionDenied,
    oneof: "result"
  }, {
    no: 5,
    name: "file_busy",
    kind: "message",
    T: DeleteFileBusy,
    oneof: "result"
  }, {
    no: 6,
    name: "rejected",
    kind: "message",
    T: DeleteRejected,
    oneof: "result"
  }, {
    no: 7,
    name: "error",
    kind: "message",
    T: DeleteError,
    oneof: "result"
  }]),
  DeleteSuccess = proto3.makeMessageType("agent.v1.DeleteSuccess", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deleted_file",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_size",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "prev_content",
    kind: "scalar",
    T: 9
  }]),
  DeleteFileNotFound = proto3.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  DeleteNotFile = proto3.makeMessageType("agent.v1.DeleteNotFile", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "actual_type",
    kind: "scalar",
    T: 9
  }]),
  DeletePermissionDenied = proto3.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "client_visible_error",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_readonly",
    kind: "scalar",
    T: 8
  }]),
  DeleteFileBusy = proto3.makeMessageType("agent.v1.DeleteFileBusy", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  DeleteRejected = proto3.makeMessageType("agent.v1.DeleteRejected", () => [{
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
  DeleteError = proto3.makeMessageType("agent.v1.DeleteError", () => [{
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
  DeleteToolCall = proto3.makeMessageType("agent.v1.DeleteToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: DeleteArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: DeleteResult
  }]),
  GlobToolArgs = proto3.makeMessageType("agent.v1.GlobToolArgs", () => [{
    no: 1,
    name: "target_directory",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "glob_pattern",
    kind: "scalar",
    T: 9
  }]),
  GlobToolResult = proto3.makeMessageType("agent.v1.GlobToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: GlobToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GlobToolError,
    oneof: "result"
  }]),
  GlobToolError = proto3.makeMessageType("agent.v1.GlobToolError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GlobToolSuccess = proto3.makeMessageType("agent.v1.GlobToolSuccess", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "total_files",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }]),
  GlobToolCall = proto3.makeMessageType("agent.v1.GlobToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: GlobToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: GlobToolResult
  }]),
  GrepArgs = proto3.makeMessageType("agent.v1.GrepArgs", () => [{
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
    name: "output_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "context_before",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "context_after",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "context",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "case_insensitive",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "head_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "multiline",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "sort",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "sort_ascending",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "sandbox_policy",
    kind: "message",
    T: SandboxPolicy,
    opt: !0
  }, {
    no: 16,
    name: "offset",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GrepResult = proto3.makeMessageType("agent.v1.GrepResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: GrepSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: GrepError,
    oneof: "result"
  }]),
  GrepError = proto3.makeMessageType("agent.v1.GrepError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GrepSuccess = proto3.makeMessageType("agent.v1.GrepSuccess", () => [{
    no: 1,
    name: "pattern",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "output_mode",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "workspace_results",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: GrepUnionResult
    }
  }, {
    no: 5,
    name: "active_editor_result",
    kind: "message",
    T: GrepUnionResult,
    opt: !0
  }]),
  GrepUnionResult = proto3.makeMessageType("agent.v1.GrepUnionResult", () => [{
    no: 1,
    name: "count",
    kind: "message",
    T: GrepCountResult,
    oneof: "result"
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: GrepFilesResult,
    oneof: "result"
  }, {
    no: 3,
    name: "content",
    kind: "message",
    T: GrepContentResult,
    oneof: "result"
  }]),
  GrepCountResult = proto3.makeMessageType("agent.v1.GrepCountResult", () => [{
    no: 1,
    name: "counts",
    kind: "message",
    T: GrepFileCount,
    repeated: !0
  }, {
    no: 2,
    name: "total_files",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_matches",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "head_limit_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "offset_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GrepFileCount = proto3.makeMessageType("agent.v1.GrepFileCount", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 5
  }]),
  GrepFilesResult = proto3.makeMessageType("agent.v1.GrepFilesResult", () => [{
    no: 1,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "total_files",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "head_limit_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "offset_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GrepContentResult = proto3.makeMessageType("agent.v1.GrepContentResult", () => [{
    no: 1,
    name: "matches",
    kind: "message",
    T: GrepFileMatch,
    repeated: !0
  }, {
    no: 2,
    name: "total_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_matched_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "client_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "ripgrep_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "head_limit_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "offset_applied",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GrepFileMatch = proto3.makeMessageType("agent.v1.GrepFileMatch", () => [{
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "matches",
    kind: "message",
    T: GrepContentMatch,
    repeated: !0
  }]),
  GrepContentMatch = proto3.makeMessageType("agent.v1.GrepContentMatch", () => [{
    no: 1,
    name: "line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_context_line",
    kind: "scalar",
    T: 8
  }]),
  GrepToolCall = proto3.makeMessageType("agent.v1.GrepToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: GrepArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: GrepResult
  }]),
  CursorRuleSource = proto3.makeEnum("agent.v1.CursorRuleSource", [{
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
  }]),
  CursorRuleTypeGlobal = proto3.makeMessageType("agent.v1.CursorRuleTypeGlobal", []),
  CursorRuleTypeFileGlobs = proto3.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
    no: 1,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CursorRuleTypeAgentFetched = proto3.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
    no: 1,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  CursorRuleTypeManuallyAttached = proto3.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []),
  CursorRuleType = proto3.makeMessageType("agent.v1.CursorRuleType", () => [{
    no: 1,
    name: "global",
    kind: "message",
    T: CursorRuleTypeGlobal,
    oneof: "type"
  }, {
    no: 2,
    name: "file_globbed",
    kind: "message",
    T: CursorRuleTypeFileGlobs,
    oneof: "type"
  }, {
    no: 3,
    name: "agent_fetched",
    kind: "message",
    T: CursorRuleTypeAgentFetched,
    oneof: "type"
  }, {
    no: 4,
    name: "manually_attached",
    kind: "message",
    T: CursorRuleTypeManuallyAttached,
    oneof: "type"
  }]),
  CursorRule2 = proto3.makeMessageType("agent.v1.CursorRule", () => [{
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
    T: CursorRuleType
  }, {
    no: 4,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(CursorRuleSource)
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
  }]),
  ReadToolCall = proto3.makeMessageType("agent.v1.ReadToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: ReadToolArgs
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ReadToolResult
  }]),
  ReadToolArgs = proto3.makeMessageType("agent.v1.ReadToolArgs", () => [{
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
  }]),
  ReadToolResult = proto3.makeMessageType("agent.v1.ReadToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: ReadToolSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ReadToolError,
    oneof: "result"
  }]),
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
    T: CursorRule2,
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
  TodoItem2 = proto3.makeMessageType("agent.v1.TodoItem", () => [{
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
    T: TodoItem2,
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
    T: TodoItem2,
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
    T: TodoItem2,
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
  EditResult2 = proto3.makeMessageType("agent.v1.EditResult", () => [{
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
    T: EditResult2
  }]),
  EditToolCallDelta = proto3.makeMessageType("agent.v1.EditToolCallDelta", () => [{
    no: 1,
    name: "stream_content_delta",
    kind: "scalar",
    T: 9
  }]),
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
    T: proto3.getEnumType(DiagnosticSeverity3)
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
    T: Position4
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: Position4
  }]),
  ReadLintsToolError = proto3.makeMessageType("agent.v1.ReadLintsToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  McpToolDefinition = proto3.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
    T: Value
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
  }]),
  McpTools = proto3.makeMessageType("agent.v1.McpTools", () => [{
    no: 1,
    name: "mcp_tools",
    kind: "message",
    T: McpToolDefinition,
    repeated: !0
  }]),
  McpInstructions = proto3.makeMessageType("agent.v1.McpInstructions", () => [{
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
  }]),
  McpDescriptor = proto3.makeMessageType("agent.v1.McpDescriptor", () => [{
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
    T: McpToolDescriptor,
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
  }]),
  McpToolDescriptor = proto3.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
    T: Value,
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
  }]),
  McpFileSystemOptions = proto3.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
    T: McpDescriptor,
    repeated: !0
  }]),
  McpMetaToolOptions = proto3.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mcp_descriptors",
    kind: "message",
    T: McpDescriptor,
    repeated: !0
  }]),
  McpRefreshPolicy = proto3.makeEnum("agent.v1.McpRefreshPolicy", [{
    no: 0,
    name: "MCP_REFRESH_POLICY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_REFRESH_POLICY_FORCE_IF_MISSING",
    localName: "FORCE_IF_MISSING"
  }, {
    no: 2,
    name: "MCP_REFRESH_POLICY_FORCE",
    localName: "FORCE"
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
  McpResult = proto3.makeMessageType("agent.v1.McpResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: McpSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: McpError,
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
  }, {
    no: 5,
    name: "tool_not_found",
    kind: "message",
    T: McpToolNotFound,
    oneof: "result"
  }, {
    no: 6,
    name: "server_not_found",
    kind: "message",
    T: McpServerNotFound,
    oneof: "result"
  }, {
    no: 7,
    name: "approved",
    kind: "message",
    T: McpApproved,
    oneof: "result"
  }]),
  McpApproved = proto3.makeMessageType("agent.v1.McpApproved", []),
  McpToolNotFound = proto3.makeMessageType("agent.v1.McpToolNotFound", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "available_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "recovery",
    kind: "message",
    T: McpRecovery,
    opt: !0
  }]),
  McpServerNotFound = proto3.makeMessageType("agent.v1.McpServerNotFound", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "available_servers",
    kind: "scalar",
    T: 9,
    repeated: !0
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
  McpError = proto3.makeMessageType("agent.v1.McpError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "needs_auth",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "recovery",
    kind: "message",
    T: McpRecovery,
    opt: !0
  }, {
    no: 4,
    name: "http_status",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "retry_after_ms",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 6,
    name: "not_dialed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  McpRecovery = proto3.makeMessageType("agent.v1.McpRecovery", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: proto3.getEnumType(McpRecovery_Outcome)
  }, {
    no: 2,
    name: "fresh_input_schema_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "available_tools",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  McpRecovery_Outcome = proto3.makeEnum("agent.v1.McpRecovery.Outcome", [{
    no: 0,
    name: "OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "OUTCOME_CHANGED",
    localName: "CHANGED"
  }, {
    no: 2,
    name: "OUTCOME_REMOVED",
    localName: "REMOVED"
  }, {
    no: 3,
    name: "OUTCOME_UNCHANGED",
    localName: "UNCHANGED"
  }, {
    no: 4,
    name: "OUTCOME_REFRESH_FAILED",
    localName: "REFRESH_FAILED"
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
  McpStateExecArgs = proto3.makeMessageType("agent.v1.McpStateExecArgs", () => [{
    no: 1,
    name: "server_identifiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "kick_only",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "refresh_policy",
    kind: "enum",
    T: proto3.getEnumType(McpRefreshPolicy),
    opt: !0
  }]),
  McpStateExecResult = proto3.makeMessageType("agent.v1.McpStateExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: McpStateSuccess,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: McpStateError,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: McpStateRejected,
    oneof: "result"
  }]),
  McpStateServer = proto3.makeMessageType("agent.v1.McpStateServer", () => [{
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
    name: "plugin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "tools",
    kind: "message",
    T: McpToolDefinition,
    repeated: !0
  }, {
    no: 6,
    name: "instructions",
    kind: "message",
    T: McpInstructions,
    repeated: !0
  }, {
    no: 7,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "pending_sign_in",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  McpStateSuccess = proto3.makeMessageType("agent.v1.McpStateSuccess", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: McpStateServer,
    repeated: !0
  }]),
  McpStateError = proto3.makeMessageType("agent.v1.McpStateError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }])