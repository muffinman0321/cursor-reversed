const Ev = ws.makeMessageType("agent.v1.GrepArgs", () => [{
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
        T: Fm,
        opt: !0
      }, {
        no: 16,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      yv = ws.makeMessageType("agent.v1.GrepResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Rv,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Sv,
        oneof: "result"
      }]),
      Sv = ws.makeMessageType("agent.v1.GrepError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Rv = ws.makeMessageType("agent.v1.GrepSuccess", () => [{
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
          T: Nv
        }
      }, {
        no: 5,
        name: "active_editor_result",
        kind: "message",
        T: Nv,
        opt: !0
      }]),
      Nv = ws.makeMessageType("agent.v1.GrepUnionResult", () => [{
        no: 1,
        name: "count",
        kind: "message",
        T: Cv,
        oneof: "result"
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: bv,
        oneof: "result"
      }, {
        no: 3,
        name: "content",
        kind: "message",
        T: wv,
        oneof: "result"
      }]),
      Cv = ws.makeMessageType("agent.v1.GrepCountResult", () => [{
        no: 1,
        name: "counts",
        kind: "message",
        T: Iv,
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
      Iv = ws.makeMessageType("agent.v1.GrepFileCount", () => [{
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
      bv = ws.makeMessageType("agent.v1.GrepFilesResult", () => [{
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
      wv = ws.makeMessageType("agent.v1.GrepContentResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: Av,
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
      Av = ws.makeMessageType("agent.v1.GrepFileMatch", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "matches",
        kind: "message",
        T: Ov,
        repeated: !0
      }]),
      Ov = ws.makeMessageType("agent.v1.GrepContentMatch", () => [{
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
      Mv = ws.makeMessageType("agent.v1.GrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ev
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: yv
      }]),
      Pv = ws.makeEnum("agent.v1.CursorRuleSource", [{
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
      Dv = ws.makeMessageType("agent.v1.CursorRuleTypeGlobal", []),
      Uv = ws.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
        no: 1,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      Fv = ws.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }]),
      Lv = ws.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []),
      xv = ws.makeMessageType("agent.v1.CursorRuleType", () => [{
        no: 1,
        name: "global",
        kind: "message",
        T: Dv,
        oneof: "type"
      }, {
        no: 2,
        name: "file_globbed",
        kind: "message",
        T: Uv,
        oneof: "type"
      }, {
        no: 3,
        name: "agent_fetched",
        kind: "message",
        T: Fv,
        oneof: "type"
      }, {
        no: 4,
        name: "manually_attached",
        kind: "message",
        T: Lv,
        oneof: "type"
      }]),
      Gv = ws.makeMessageType("agent.v1.CursorRule", () => [{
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
        T: xv
      }, {
        no: 4,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(Pv)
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
      Bv = ws.makeMessageType("agent.v1.ReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: qv
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Vv
      }]),
      qv = ws.makeMessageType("agent.v1.ReadToolArgs", () => [{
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
      Vv = ws.makeMessageType("agent.v1.ReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Hv,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $v,
        oneof: "result"
      }]),
      Wv = ws.makeMessageType("agent.v1.ReadRange", () => [{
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
      Hv = ws.makeMessageType("agent.v1.ReadToolSuccess", () => [{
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
        T: Wv,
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
        T: Gv,
        repeated: !0
      }]),
      $v = ws.makeMessageType("agent.v1.ReadToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]),
      Kv = ws.makeEnum("agent.v1.TodoStatus", [{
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
      jv = ws.makeMessageType("agent.v1.TodoItem", () => [{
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
        T: ws.getEnumType(Kv)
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
      Yv = ws.makeMessageType("agent.v1.UpdateTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Jv
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: zv
      }]),
      Jv = ws.makeMessageType("agent.v1.UpdateTodosArgs", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: jv,
        repeated: !0
      }, {
        no: 2,
        name: "merge",
        kind: "scalar",
        T: 8
      }]),
      zv = ws.makeMessageType("agent.v1.UpdateTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Xv,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Qv,
        oneof: "result"
      }]),
      Xv = ws.makeMessageType("agent.v1.UpdateTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: jv,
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
      Qv = ws.makeMessageType("agent.v1.UpdateTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Zv = ws.makeMessageType("agent.v1.ReadTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: eE
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: aE
      }]),
      eE = ws.makeMessageType("agent.v1.ReadTodosArgs", () => [{
        no: 1,
        name: "status_filter",
        kind: "enum",
        T: ws.getEnumType(Kv),
        repeated: !0
      }, {
        no: 2,
        name: "id_filter",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      aE = ws.makeMessageType("agent.v1.ReadTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nE,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: tE,
        oneof: "result"
      }]),
      nE = ws.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: jv,
        repeated: !0
      }, {
        no: 2,
        name: "total_count",
        kind: "scalar",
        T: 5
      }]),
      tE = ws.makeMessageType("agent.v1.ReadTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      sE = ws.makeMessageType("agent.v1.EditArgs", () => [{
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
      oE = ws.makeMessageType("agent.v1.EditResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rE,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: iE,
        oneof: "result"
      }, {
        no: 3,
        name: "read_permission_denied",
        kind: "message",
        T: mE,
        oneof: "result"
      }, {
        no: 4,
        name: "write_permission_denied",
        kind: "message",
        T: dE,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: lE,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: pE,
        oneof: "result"
      }]),
      rE = ws.makeMessageType("agent.v1.EditSuccess", () => [{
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
      iE = ws.makeMessageType("agent.v1.EditFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      mE = ws.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      dE = ws.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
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
      lE = ws.makeMessageType("agent.v1.EditRejected", () => [{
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
      pE = ws.makeMessageType("agent.v1.EditError", () => [{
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
      cE = ws.makeMessageType("agent.v1.EditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: sE
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: oE
      }]),
      uE = ws.makeMessageType("agent.v1.EditToolCallDelta", () => [{
        no: 1,
        name: "stream_content_delta",
        kind: "scalar",
        T: 9
      }]),
      TE = ws.makeMessageType("agent.v1.LsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mu
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: du
      }]),
      _E = ws.makeEnum("agent.v1.DiagnosticSeverity", [{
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
      gE = ws.makeMessageType("agent.v1.DiagnosticsArgs", () => [{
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
      kE = ws.makeMessageType("agent.v1.DiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: hE,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: vE,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: EE,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: yE,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: SE,
        oneof: "result"
      }]),
      hE = ws.makeMessageType("agent.v1.DiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: fE,
        repeated: !0
      }, {
        no: 3,
        name: "total_diagnostics",
        kind: "scalar",
        T: 5
      }]),
      fE = ws.makeMessageType("agent.v1.Diagnostic", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: ws.getEnumType(_E)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: Gm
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
      vE = ws.makeMessageType("agent.v1.DiagnosticsError", () => [{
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
      EE = ws.makeMessageType("agent.v1.DiagnosticsRejected", () => [{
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
      yE = ws.makeMessageType("agent.v1.DiagnosticsFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      SE = ws.makeMessageType("agent.v1.DiagnosticsPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      RE = ws.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: NE
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: CE
      }]),
      NE = ws.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      CE = ws.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: IE,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: OE,
        oneof: "result"
      }]),
      IE = ws.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
        no: 1,
        name: "file_diagnostics",
        kind: "message",
        T: bE,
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
      bE = ws.makeMessageType("agent.v1.FileDiagnostics", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: wE,
        repeated: !0
      }, {
        no: 3,
        name: "diagnostics_count",
        kind: "scalar",
        T: 5
      }]),
      wE = ws.makeMessageType("agent.v1.DiagnosticItem", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: ws.getEnumType(_E)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: AE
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
      AE = ws.makeMessageType("agent.v1.DiagnosticRange", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: Bm
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: Bm
      }]),
      OE = ws.makeMessageType("agent.v1.ReadLintsToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);