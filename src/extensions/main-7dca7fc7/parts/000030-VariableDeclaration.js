const pi = $e.makeMessageType("agent.v1.GrepArgs", () => [{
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
      T: pr,
      opt: !0
    }, {
      no: 16,
      name: "offset",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    ki = $e.makeMessageType("agent.v1.GrepResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: gi,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: ui,
      oneof: "result"
    }]),
    ui = $e.makeMessageType("agent.v1.GrepError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    gi = $e.makeMessageType("agent.v1.GrepSuccess", () => [{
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
        T: Ei
      }
    }, {
      no: 5,
      name: "active_editor_result",
      kind: "message",
      T: Ei,
      opt: !0
    }]),
    Ei = $e.makeMessageType("agent.v1.GrepUnionResult", () => [{
      no: 1,
      name: "count",
      kind: "message",
      T: vi,
      oneof: "result"
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: fi,
      oneof: "result"
    }, {
      no: 3,
      name: "content",
      kind: "message",
      T: yi,
      oneof: "result"
    }]),
    vi = $e.makeMessageType("agent.v1.GrepCountResult", () => [{
      no: 1,
      name: "counts",
      kind: "message",
      T: Ni,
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
    Ni = $e.makeMessageType("agent.v1.GrepFileCount", () => [{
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
    fi = $e.makeMessageType("agent.v1.GrepFilesResult", () => [{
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
    yi = $e.makeMessageType("agent.v1.GrepContentResult", () => [{
      no: 1,
      name: "matches",
      kind: "message",
      T: Si,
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
    Si = $e.makeMessageType("agent.v1.GrepFileMatch", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "matches",
      kind: "message",
      T: Ri,
      repeated: !0
    }]),
    Ri = $e.makeMessageType("agent.v1.GrepContentMatch", () => [{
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
    Ii = $e.makeMessageType("agent.v1.GrepToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: pi
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ki
    }]),
    Oi = $e.makeEnum("agent.v1.CursorRuleSource", [{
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
    Ai = $e.makeMessageType("agent.v1.CursorRuleTypeGlobal", []),
    Ci = $e.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
      no: 1,
      name: "globs",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    hi = $e.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }]),
    Mi = $e.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []),
    Pi = $e.makeMessageType("agent.v1.CursorRuleType", () => [{
      no: 1,
      name: "global",
      kind: "message",
      T: Ai,
      oneof: "type"
    }, {
      no: 2,
      name: "file_globbed",
      kind: "message",
      T: Ci,
      oneof: "type"
    }, {
      no: 3,
      name: "agent_fetched",
      kind: "message",
      T: hi,
      oneof: "type"
    }, {
      no: 4,
      name: "manually_attached",
      kind: "message",
      T: Mi,
      oneof: "type"
    }]),
    Di = $e.makeMessageType("agent.v1.CursorRule", () => [{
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
      T: Pi
    }, {
      no: 4,
      name: "source",
      kind: "enum",
      T: $e.getEnumType(Oi)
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
    bi = $e.makeMessageType("agent.v1.ReadToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Ui
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Li
    }]),
    Ui = $e.makeMessageType("agent.v1.ReadToolArgs", () => [{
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
    Li = $e.makeMessageType("agent.v1.ReadToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: wi,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Bi,
      oneof: "result"
    }]),
    Fi = $e.makeMessageType("agent.v1.ReadRange", () => [{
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
    wi = $e.makeMessageType("agent.v1.ReadToolSuccess", () => [{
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
      T: Fi,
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
      T: Di,
      repeated: !0
    }]),
    Bi = $e.makeMessageType("agent.v1.ReadToolError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    Gi = $e.makeEnum("agent.v1.TodoStatus", [{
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
    xi = $e.makeMessageType("agent.v1.TodoItem", () => [{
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
      T: $e.getEnumType(Gi)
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
    Vi = $e.makeMessageType("agent.v1.UpdateTodosToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: qi
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Yi
    }]),
    qi = $e.makeMessageType("agent.v1.UpdateTodosArgs", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: xi,
      repeated: !0
    }, {
      no: 2,
      name: "merge",
      kind: "scalar",
      T: 8
    }]),
    Yi = $e.makeMessageType("agent.v1.UpdateTodosResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Ji,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ki,
      oneof: "result"
    }]),
    Ji = $e.makeMessageType("agent.v1.UpdateTodosSuccess", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: xi,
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
    Ki = $e.makeMessageType("agent.v1.UpdateTodosError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Wi = $e.makeMessageType("agent.v1.ReadTodosToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ji
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Hi
    }]),
    ji = $e.makeMessageType("agent.v1.ReadTodosArgs", () => [{
      no: 1,
      name: "status_filter",
      kind: "enum",
      T: $e.getEnumType(Gi),
      repeated: !0
    }, {
      no: 2,
      name: "id_filter",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Hi = $e.makeMessageType("agent.v1.ReadTodosResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Xi,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: $i,
      oneof: "result"
    }]),
    Xi = $e.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
      no: 1,
      name: "todos",
      kind: "message",
      T: xi,
      repeated: !0
    }, {
      no: 2,
      name: "total_count",
      kind: "scalar",
      T: 5
    }]),
    $i = $e.makeMessageType("agent.v1.ReadTodosError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Qi = $e.makeMessageType("agent.v1.EditArgs", () => [{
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
    zi = $e.makeMessageType("agent.v1.EditResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Zi,
      oneof: "result"
    }, {
      no: 2,
      name: "file_not_found",
      kind: "message",
      T: em,
      oneof: "result"
    }, {
      no: 3,
      name: "read_permission_denied",
      kind: "message",
      T: am,
      oneof: "result"
    }, {
      no: 4,
      name: "write_permission_denied",
      kind: "message",
      T: nm,
      oneof: "result"
    }, {
      no: 6,
      name: "rejected",
      kind: "message",
      T: om,
      oneof: "result"
    }, {
      no: 7,
      name: "error",
      kind: "message",
      T: sm,
      oneof: "result"
    }]),
    Zi = $e.makeMessageType("agent.v1.EditSuccess", () => [{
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
    em = $e.makeMessageType("agent.v1.EditFileNotFound", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]),
    am = $e.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]),
    nm = $e.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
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
    om = $e.makeMessageType("agent.v1.EditRejected", () => [{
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
    sm = $e.makeMessageType("agent.v1.EditError", () => [{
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
    tm = $e.makeMessageType("agent.v1.EditToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Qi
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: zi
    }]),
    rm = $e.makeMessageType("agent.v1.EditToolCallDelta", () => [{
      no: 1,
      name: "stream_content_delta",
      kind: "scalar",
      T: 9
    }]),
    im = $e.makeMessageType("agent.v1.LsArgs", () => [{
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
      T: pr,
      opt: !0
    }, {
      no: 5,
      name: "timeout_ms",
      kind: "scalar",
      T: 13,
      opt: !0
    }]),
    mm = $e.makeMessageType("agent.v1.LsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: lm,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Tm,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: _m,
      oneof: "result"
    }, {
      no: 4,
      name: "timeout",
      kind: "message",
      T: pm,
      oneof: "result"
    }]),
    lm = $e.makeMessageType("agent.v1.LsSuccess", () => [{
      no: 1,
      name: "directory_tree_root",
      kind: "message",
      T: dm
    }]),
    dm = $e.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
      no: 1,
      name: "abs_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "children_dirs",
      kind: "message",
      T: dm,
      repeated: !0
    }, {
      no: 3,
      name: "children_files",
      kind: "message",
      T: cm,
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
    cm = $e.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "terminal_metadata",
      kind: "message",
      T: km,
      opt: !0
    }], {
      localName: "LsDirectoryTreeNode_File"
    }),
    Tm = $e.makeMessageType("agent.v1.LsError", () => [{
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
    _m = $e.makeMessageType("agent.v1.LsRejected", () => [{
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
    pm = $e.makeMessageType("agent.v1.LsTimeout", () => [{
      no: 1,
      name: "directory_tree_root",
      kind: "message",
      T: dm
    }]),
    km = $e.makeMessageType("agent.v1.TerminalMetadata", () => [{
      no: 1,
      name: "cwd",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "last_commands",
      kind: "message",
      T: um,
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
      T: um,
      opt: !0
    }]),
    um = $e.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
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
    gm = $e.makeMessageType("agent.v1.LsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: im
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: mm
    }]);
  const Em = $e.makeEnum("agent.v1.DiagnosticSeverity", [{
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
    vm = $e.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Nm
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: fm
    }]),
    Nm = $e.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
      no: 1,
      name: "paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    fm = $e.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ym,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Om,
      oneof: "result"
    }]),
    ym = $e.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
      no: 1,
      name: "file_diagnostics",
      kind: "message",
      T: Sm,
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
    Sm = $e.makeMessageType("agent.v1.FileDiagnostics", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: Rm,
      repeated: !0
    }, {
      no: 3,
      name: "diagnostics_count",
      kind: "scalar",
      T: 5
    }]),
    Rm = $e.makeMessageType("agent.v1.DiagnosticItem", () => [{
      no: 1,
      name: "severity",
      kind: "enum",
      T: $e.getEnumType(Em)
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Im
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
    Im = $e.makeMessageType("agent.v1.DiagnosticRange", () => [{
      no: 1,
      name: "start",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "end",
      kind: "message",
      T: Er
    }]),
    Om = $e.makeMessageType("agent.v1.ReadLintsToolError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]);
  const Am = $e.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
      T: Gn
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
    Cm = $e.makeMessageType("agent.v1.McpInstructions", () => [{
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
    hm = $e.makeMessageType("agent.v1.McpDescriptor", () => [{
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
      T: Mm,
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
    Mm = $e.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
      T: Gn,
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
    Pm = $e.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
      T: hm,
      repeated: !0
    }]),
    Dm = $e.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "mcp_descriptors",
      kind: "message",
      T: hm,
      repeated: !0
    }]);
  const bm = $e.makeMessageType("agent.v1.McpArgs", () => [{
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
        T: Gn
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
      T: Nr,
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
      T: Um,
      repeated: !0
    }, {
      no: 11,
      name: "arguments_repaired",
      kind: "scalar",
      T: 8
    }]),
    Um = $e.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
    Lm = $e.makeMessageType("agent.v1.McpTextContent", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_location",
      kind: "message",
      T: vr,
      opt: !0
    }]),
    Fm = $e.makeMessageType("agent.v1.McpImageContent", () => [{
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
    wm = $e.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
      no: 1,
      name: "text",
      kind: "message",
      T: Lm,
      oneof: "content"
    }, {
      no: 2,
      name: "image",
      kind: "message",
      T: Fm,
      oneof: "content"
    }]),
    Bm = $e.makeMessageType("agent.v1.SystemReminder", () => [{
      no: 1,
      name: "body",
      kind: "scalar",
      T: 9
    }]),
    Gm = $e.makeMessageType("agent.v1.McpSuccess", () => [{
      no: 1,
      name: "content",
      kind: "message",
      T: wm,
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
      T: wn
    }, {
      no: 4,
      name: "system_reminders",
      kind: "message",
      T: Bm,
      repeated: !0
    }]),
    xm = $e.makeMessageType("agent.v1.McpRejected", () => [{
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
    Vm = $e.makeMessageType("agent.v1.McpPermissionDenied", () => [{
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
    qm = $e.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Ym = $e.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Km,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Wm,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: jm,
      oneof: "result"
    }]),
    Jm = $e.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
    Km = $e.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
      no: 1,
      name: "resources",
      kind: "message",
      T: Jm,
      repeated: !0
    }]),
    Wm = $e.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    jm = $e.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Hm = $e.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
      T: Nr,
      opt: !0
    }]),
    Xm = $e.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: $m,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Qm,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: zm,
      oneof: "result"
    }, {
      no: 4,
      name: "not_found",
      kind: "message",
      T: Zm,
      oneof: "result"
    }]),
    $m = $e.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
      T: vr,
      opt: !0
    }, {
      no: 10,
      name: "meta_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Qm = $e.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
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
    zm = $e.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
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
    Zm = $e.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9
    }]),
    el = $e.makeMessageType("agent.v1.McpToolError", () => [{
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
      T: Bm,
      repeated: !0
    }]),
    al = $e.makeMessageType("agent.v1.McpToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Gm,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: el,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: xm,
      oneof: "result"
    }, {
      no: 4,
      name: "permission_denied",
      kind: "message",
      T: Vm,
      oneof: "result"
    }]),
    nl = $e.makeMessageType("agent.v1.McpToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: bm
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: al
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);