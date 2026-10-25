const Gu = Da.makeMessageType("agent.v1.DeleteArgs", () => [{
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
    qu = Da.makeMessageType("agent.v1.DeleteResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Yu,
      oneof: "result"
    }, {
      no: 2,
      name: "file_not_found",
      kind: "message",
      T: Vu,
      oneof: "result"
    }, {
      no: 3,
      name: "not_file",
      kind: "message",
      T: Ju,
      oneof: "result"
    }, {
      no: 4,
      name: "permission_denied",
      kind: "message",
      T: Ku,
      oneof: "result"
    }, {
      no: 5,
      name: "file_busy",
      kind: "message",
      T: ju,
      oneof: "result"
    }, {
      no: 6,
      name: "rejected",
      kind: "message",
      T: Hu,
      oneof: "result"
    }, {
      no: 7,
      name: "error",
      kind: "message",
      T: Wu,
      oneof: "result"
    }]),
    Yu = Da.makeMessageType("agent.v1.DeleteSuccess", () => [{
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
    Vu = Da.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]),
    Ju = Da.makeMessageType("agent.v1.DeleteNotFile", () => [{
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
    Ku = Da.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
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
    ju = Da.makeMessageType("agent.v1.DeleteFileBusy", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]),
    Hu = Da.makeMessageType("agent.v1.DeleteRejected", () => [{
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
    Wu = Da.makeMessageType("agent.v1.DeleteError", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9
    }]);
  const Xu = Da.makeMessageType("agent.v1.GrepArgs", () => [{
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
      T: yr,
      opt: !0
    }, {
      no: 16,
      name: "offset",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    $u = Da.makeMessageType("agent.v1.GrepResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Qu,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: zu,
      oneof: "result"
    }]),
    zu = Da.makeMessageType("agent.v1.GrepError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Qu = Da.makeMessageType("agent.v1.GrepSuccess", () => [{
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
        T: Zu
      }
    }, {
      no: 5,
      name: "active_editor_result",
      kind: "message",
      T: Zu,
      opt: !0
    }]),
    Zu = Da.makeMessageType("agent.v1.GrepUnionResult", () => [{
      no: 1,
      name: "count",
      kind: "message",
      T: e_,
      oneof: "result"
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: a_,
      oneof: "result"
    }, {
      no: 3,
      name: "content",
      kind: "message",
      T: s_,
      oneof: "result"
    }]),
    e_ = Da.makeMessageType("agent.v1.GrepCountResult", () => [{
      no: 1,
      name: "counts",
      kind: "message",
      T: n_,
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
    n_ = Da.makeMessageType("agent.v1.GrepFileCount", () => [{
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
    a_ = Da.makeMessageType("agent.v1.GrepFilesResult", () => [{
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
    s_ = Da.makeMessageType("agent.v1.GrepContentResult", () => [{
      no: 1,
      name: "matches",
      kind: "message",
      T: o_,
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
    o_ = Da.makeMessageType("agent.v1.GrepFileMatch", () => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "matches",
      kind: "message",
      T: t_,
      repeated: !0
    }]),
    t_ = Da.makeMessageType("agent.v1.GrepContentMatch", () => [{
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
    }]);
  const r_ = Da.makeEnum("agent.v1.CursorRuleSource", [{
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
    i_ = Da.makeMessageType("agent.v1.CursorRuleTypeGlobal", []),
    m_ = Da.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
      no: 1,
      name: "globs",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    l_ = Da.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }]),
    d_ = Da.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []),
    c_ = Da.makeMessageType("agent.v1.CursorRuleType", () => [{
      no: 1,
      name: "global",
      kind: "message",
      T: i_,
      oneof: "type"
    }, {
      no: 2,
      name: "file_globbed",
      kind: "message",
      T: m_,
      oneof: "type"
    }, {
      no: 3,
      name: "agent_fetched",
      kind: "message",
      T: l_,
      oneof: "type"
    }, {
      no: 4,
      name: "manually_attached",
      kind: "message",
      T: d_,
      oneof: "type"
    }]),
    T_ = Da.makeMessageType("agent.v1.CursorRule", () => [{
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
      T: c_
    }, {
      no: 4,
      name: "source",
      kind: "enum",
      T: Da.getEnumType(r_)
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
  const p_ = Da.makeEnum("agent.v1.DiagnosticSeverity", [{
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
    u_ = Da.makeMessageType("agent.v1.DiagnosticsArgs", () => [{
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
    __ = Da.makeMessageType("agent.v1.DiagnosticsResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: k_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: f_,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: E_,
      oneof: "result"
    }, {
      no: 4,
      name: "file_not_found",
      kind: "message",
      T: v_,
      oneof: "result"
    }, {
      no: 5,
      name: "permission_denied",
      kind: "message",
      T: h_,
      oneof: "result"
    }]),
    k_ = Da.makeMessageType("agent.v1.DiagnosticsSuccess", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diagnostics",
      kind: "message",
      T: g_,
      repeated: !0
    }, {
      no: 3,
      name: "total_diagnostics",
      kind: "scalar",
      T: 5
    }]),
    g_ = Da.makeMessageType("agent.v1.Diagnostic", () => [{
      no: 1,
      name: "severity",
      kind: "enum",
      T: Da.getEnumType(p_)
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Ir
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
    f_ = Da.makeMessageType("agent.v1.DiagnosticsError", () => [{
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
    E_ = Da.makeMessageType("agent.v1.DiagnosticsRejected", () => [{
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
    v_ = Da.makeMessageType("agent.v1.DiagnosticsFileNotFound", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]),
    h_ = Da.makeMessageType("agent.v1.DiagnosticsPermissionDenied", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }]);
  const y_ = Da.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
      T: vo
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
    N_ = Da.makeMessageType("agent.v1.McpInstructions", () => [{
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
    S_ = Da.makeMessageType("agent.v1.McpDescriptor", () => [{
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
      T: I_,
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
    I_ = Da.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
      T: vo,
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
    R_ = Da.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
      T: S_,
      repeated: !0
    }]),
    C_ = Da.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "mcp_descriptors",
      kind: "message",
      T: S_,
      repeated: !0
    }]),
    O_ = Da.makeEnum("agent.v1.McpRefreshPolicy", [{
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
    M_ = Da.makeMessageType("agent.v1.McpArgs", () => [{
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
        T: vo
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
      T: Or,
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
      T: b_,
      repeated: !0
    }, {
      no: 11,
      name: "arguments_repaired",
      kind: "scalar",
      T: 8
    }]),
    b_ = Da.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
    D_ = Da.makeMessageType("agent.v1.McpResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: B_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: G_,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: V_,
      oneof: "result"
    }, {
      no: 4,
      name: "permission_denied",
      kind: "message",
      T: J_,
      oneof: "result"
    }, {
      no: 5,
      name: "tool_not_found",
      kind: "message",
      T: A_,
      oneof: "result"
    }, {
      no: 6,
      name: "server_not_found",
      kind: "message",
      T: w_,
      oneof: "result"
    }, {
      no: 7,
      name: "approved",
      kind: "message",
      T: P_,
      oneof: "result"
    }]),
    P_ = Da.makeMessageType("agent.v1.McpApproved", []),
    A_ = Da.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
      T: q_,
      opt: !0
    }]),
    w_ = Da.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
    F_ = Da.makeMessageType("agent.v1.McpTextContent", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_location",
      kind: "message",
      T: Cr,
      opt: !0
    }]),
    L_ = Da.makeMessageType("agent.v1.McpImageContent", () => [{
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
    U_ = Da.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
      no: 1,
      name: "text",
      kind: "message",
      T: F_,
      oneof: "content"
    }, {
      no: 2,
      name: "image",
      kind: "message",
      T: L_,
      oneof: "content"
    }]),
    x_ = Da.makeMessageType("agent.v1.SystemReminder", () => [{
      no: 1,
      name: "body",
      kind: "scalar",
      T: 9
    }]),
    B_ = Da.makeMessageType("agent.v1.McpSuccess", () => [{
      no: 1,
      name: "content",
      kind: "message",
      T: U_,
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
      T: fo
    }, {
      no: 4,
      name: "system_reminders",
      kind: "message",
      T: x_,
      repeated: !0
    }]),
    G_ = Da.makeMessageType("agent.v1.McpError", () => [{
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
      T: q_,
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
    q_ = Da.makeMessageType("agent.v1.McpRecovery", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: Da.getEnumType(Y_)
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
    Y_ = Da.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
    V_ = Da.makeMessageType("agent.v1.McpRejected", () => [{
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
    J_ = Da.makeMessageType("agent.v1.McpPermissionDenied", () => [{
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
    K_ = Da.makeMessageType("agent.v1.McpStateExecArgs", () => [{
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
      T: Da.getEnumType(O_),
      opt: !0
    }]),
    j_ = Da.makeMessageType("agent.v1.McpStateExecResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: W_,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: X_,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: $_,
      oneof: "result"
    }]),
    H_ = Da.makeMessageType("agent.v1.McpStateServer", () => [{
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
      T: y_,
      repeated: !0
    }, {
      no: 6,
      name: "instructions",
      kind: "message",
      T: N_,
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
    W_ = Da.makeMessageType("agent.v1.McpStateSuccess", () => [{
      no: 1,
      name: "servers",
      kind: "message",
      T: H_,
      repeated: !0
    }]),
    X_ = Da.makeMessageType("agent.v1.McpStateError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    $_ = Da.makeMessageType("agent.v1.McpStateRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    z_ = Da.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Q_ = Da.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ek,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: nk,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: ak,
      oneof: "result"
    }]),
    Z_ = Da.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
    ek = Da.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
      no: 1,
      name: "resources",
      kind: "message",
      T: Z_,
      repeated: !0
    }]),
    nk = Da.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    ak = Da.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    sk = Da.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
      T: Or,
      opt: !0
    }]),
    ok = Da.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: tk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: rk,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: ik,
      oneof: "result"
    }, {
      no: 4,
      name: "not_found",
      kind: "message",
      T: mk,
      oneof: "result"
    }]),
    tk = Da.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
      T: Cr,
      opt: !0
    }, {
      no: 10,
      name: "meta_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    rk = Da.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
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
    ik = Da.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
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
    mk = Da.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9
    }]);
  const lk = Da.makeMessageType("agent.v1.CreatePlanResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: dk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: ck,
      oneof: "result"
    }, {
      no: 3,
      name: "plan_uri",
      kind: "scalar",
      T: 9
    }]),
    dk = Da.makeMessageType("agent.v1.CreatePlanSuccess", []),
    ck = Da.makeMessageType("agent.v1.CreatePlanError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Tk = Da.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: lk
    }]);
  const pk = Da.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: uk,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: _k,
      oneof: "result"
    }]),
    uk = Da.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
      localName: "WebSearchRequestResponse_Approved"
    }),
    _k = Da.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "WebSearchRequestResponse_Rejected"
    });
  const kk = Da.makeMessageType("agent.v1.AskQuestionAsync", () => [{
      no: 1,
      name: "interaction_id",
      kind: "scalar",
      T: 9
    }]),
    gk = Da.makeMessageType("agent.v1.AskQuestionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: fk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: vk,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: hk,
      oneof: "result"
    }, {
      no: 4,
      name: "async",
      kind: "message",
      T: kk,
      oneof: "result"
    }]),
    fk = Da.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
      no: 1,
      name: "answers",
      kind: "message",
      T: Ek,
      repeated: !0
    }]),
    Ek = Da.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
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
    vk = Da.makeMessageType("agent.v1.AskQuestionError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    hk = Da.makeMessageType("agent.v1.AskQuestionRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    yk = Da.makeMessageType("agent.v1.FetchArgs", () => [{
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
    Nk = Da.makeMessageType("agent.v1.FetchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Sk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Ik,
      oneof: "result"
    }]),
    Sk = Da.makeMessageType("agent.v1.FetchSuccess", () => [{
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
    Ik = Da.makeMessageType("agent.v1.FetchError", () => [{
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
  const Rk = Da.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: Ck,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Ok,
      oneof: "result"
    }]),
    Ck = Da.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
      localName: "SwitchModeRequestResponse_Approved"
    }),
    Ok = Da.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "SwitchModeRequestResponse_Rejected"
    });
  const Mk = Da.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: bk,
      oneof: "result"
    }]),
    bk = Da.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []);
  const Dk = Da.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: Pk,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Ak,
      oneof: "result"
    }]),
    Pk = Da.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
      localName: "WebFetchRequestResponse_Approved"
    }),
    Ak = Da.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "WebFetchRequestResponse_Rejected"
    });