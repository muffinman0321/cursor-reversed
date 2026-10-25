const VN = Uu.makeMessageType("agent.v1.DeleteArgs", () => [{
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
      JN = Uu.makeMessageType("agent.v1.DeleteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: KN,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: WN,
        oneof: "result"
      }, {
        no: 3,
        name: "not_file",
        kind: "message",
        T: HN,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: zN,
        oneof: "result"
      }, {
        no: 5,
        name: "file_busy",
        kind: "message",
        T: ZN,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: XN,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: QN,
        oneof: "result"
      }]),
      KN = Uu.makeMessageType("agent.v1.DeleteSuccess", () => [{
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
      WN = Uu.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      HN = Uu.makeMessageType("agent.v1.DeleteNotFile", () => [{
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
      zN = Uu.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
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
      ZN = Uu.makeMessageType("agent.v1.DeleteFileBusy", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      XN = Uu.makeMessageType("agent.v1.DeleteRejected", () => [{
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
      QN = Uu.makeMessageType("agent.v1.DeleteError", () => [{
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
    const eI = Uu.makeMessageType("agent.v1.GrepArgs", () => [{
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
        T: Rg,
        opt: !0
      }, {
        no: 16,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      nI = Uu.makeMessageType("agent.v1.GrepResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: tI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: aI,
        oneof: "result"
      }]),
      aI = Uu.makeMessageType("agent.v1.GrepError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      tI = Uu.makeMessageType("agent.v1.GrepSuccess", () => [{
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
          T: sI
        }
      }, {
        no: 5,
        name: "active_editor_result",
        kind: "message",
        T: sI,
        opt: !0
      }]),
      sI = Uu.makeMessageType("agent.v1.GrepUnionResult", () => [{
        no: 1,
        name: "count",
        kind: "message",
        T: oI,
        oneof: "result"
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: iI,
        oneof: "result"
      }, {
        no: 3,
        name: "content",
        kind: "message",
        T: mI,
        oneof: "result"
      }]),
      oI = Uu.makeMessageType("agent.v1.GrepCountResult", () => [{
        no: 1,
        name: "counts",
        kind: "message",
        T: rI,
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
      rI = Uu.makeMessageType("agent.v1.GrepFileCount", () => [{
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
      iI = Uu.makeMessageType("agent.v1.GrepFilesResult", () => [{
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
      mI = Uu.makeMessageType("agent.v1.GrepContentResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: lI,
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
      lI = Uu.makeMessageType("agent.v1.GrepFileMatch", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "matches",
        kind: "message",
        T: cI,
        repeated: !0
      }]),
      cI = Uu.makeMessageType("agent.v1.GrepContentMatch", () => [{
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
    const dI = Uu.makeEnum("agent.v1.CursorRuleSource", [{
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
      uI = Uu.makeMessageType("agent.v1.CursorRuleTypeGlobal", []),
      pI = Uu.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
        no: 1,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      TI = Uu.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }]),
      _I = Uu.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []),
      gI = Uu.makeMessageType("agent.v1.CursorRuleType", () => [{
        no: 1,
        name: "global",
        kind: "message",
        T: uI,
        oneof: "type"
      }, {
        no: 2,
        name: "file_globbed",
        kind: "message",
        T: pI,
        oneof: "type"
      }, {
        no: 3,
        name: "agent_fetched",
        kind: "message",
        T: TI,
        oneof: "type"
      }, {
        no: 4,
        name: "manually_attached",
        kind: "message",
        T: _I,
        oneof: "type"
      }]),
      kI = Uu.makeMessageType("agent.v1.CursorRule", () => [{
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
        T: gI
      }, {
        no: 4,
        name: "source",
        kind: "enum",
        T: Uu.getEnumType(dI)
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
    const fI = Uu.makeEnum("agent.v1.DiagnosticSeverity", [{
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
      hI = Uu.makeMessageType("agent.v1.DiagnosticsArgs", () => [{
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
      vI = Uu.makeMessageType("agent.v1.DiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: yI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: SI,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: NI,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: II,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: RI,
        oneof: "result"
      }]),
      yI = Uu.makeMessageType("agent.v1.DiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: EI,
        repeated: !0
      }, {
        no: 3,
        name: "total_diagnostics",
        kind: "scalar",
        T: 5
      }]),
      EI = Uu.makeMessageType("agent.v1.Diagnostic", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: Uu.getEnumType(fI)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: Cg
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
      SI = Uu.makeMessageType("agent.v1.DiagnosticsError", () => [{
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
      NI = Uu.makeMessageType("agent.v1.DiagnosticsRejected", () => [{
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
      II = Uu.makeMessageType("agent.v1.DiagnosticsFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]),
      RI = Uu.makeMessageType("agent.v1.DiagnosticsPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]);
    const wI = Uu.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
        T: NT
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
      bI = Uu.makeMessageType("agent.v1.McpInstructions", () => [{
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
      CI = Uu.makeMessageType("agent.v1.McpDescriptor", () => [{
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
        T: OI,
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
      OI = Uu.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
        T: NT,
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
      MI = Uu.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
        T: CI,
        repeated: !0
      }]),
      PI = Uu.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "mcp_descriptors",
        kind: "message",
        T: CI,
        repeated: !0
      }]),
      AI = Uu.makeEnum("agent.v1.McpRefreshPolicy", [{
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
      DI = Uu.makeMessageType("agent.v1.McpArgs", () => [{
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
          T: NT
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
        T: Pg,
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
        T: xI,
        repeated: !0
      }, {
        no: 11,
        name: "arguments_repaired",
        kind: "scalar",
        T: 8
      }]),
      xI = Uu.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
      UI = Uu.makeMessageType("agent.v1.McpResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: YI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: VI,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: WI,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: HI,
        oneof: "result"
      }, {
        no: 5,
        name: "tool_not_found",
        kind: "message",
        T: LI,
        oneof: "result"
      }, {
        no: 6,
        name: "server_not_found",
        kind: "message",
        T: BI,
        oneof: "result"
      }, {
        no: 7,
        name: "approved",
        kind: "message",
        T: FI,
        oneof: "result"
      }]),
      FI = Uu.makeMessageType("agent.v1.McpApproved", []),
      LI = Uu.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
        T: JI,
        opt: !0
      }]),
      BI = Uu.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
      GI = Uu.makeMessageType("agent.v1.McpTextContent", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: Mg,
        opt: !0
      }]),
      qI = Uu.makeMessageType("agent.v1.McpImageContent", () => [{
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
      jI = Uu.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: GI,
        oneof: "content"
      }, {
        no: 2,
        name: "image",
        kind: "message",
        T: qI,
        oneof: "content"
      }]),
      $I = Uu.makeMessageType("agent.v1.SystemReminder", () => [{
        no: 1,
        name: "body",
        kind: "scalar",
        T: 9
      }]),
      YI = Uu.makeMessageType("agent.v1.McpSuccess", () => [{
        no: 1,
        name: "content",
        kind: "message",
        T: jI,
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
        T: ET
      }, {
        no: 4,
        name: "system_reminders",
        kind: "message",
        T: $I,
        repeated: !0
      }]),
      VI = Uu.makeMessageType("agent.v1.McpError", () => [{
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
        T: JI,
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
      JI = Uu.makeMessageType("agent.v1.McpRecovery", () => [{
        no: 1,
        name: "outcome",
        kind: "enum",
        T: Uu.getEnumType(KI)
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
      KI = Uu.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
      WI = Uu.makeMessageType("agent.v1.McpRejected", () => [{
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
      HI = Uu.makeMessageType("agent.v1.McpPermissionDenied", () => [{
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
      zI = Uu.makeMessageType("agent.v1.McpStateExecArgs", () => [{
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
        T: Uu.getEnumType(AI),
        opt: !0
      }]),
      ZI = Uu.makeMessageType("agent.v1.McpStateExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: QI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: eR,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: nR,
        oneof: "result"
      }]),
      XI = Uu.makeMessageType("agent.v1.McpStateServer", () => [{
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
        T: wI,
        repeated: !0
      }, {
        no: 6,
        name: "instructions",
        kind: "message",
        T: bI,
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
      QI = Uu.makeMessageType("agent.v1.McpStateSuccess", () => [{
        no: 1,
        name: "servers",
        kind: "message",
        T: XI,
        repeated: !0
      }]),
      eR = Uu.makeMessageType("agent.v1.McpStateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      nR = Uu.makeMessageType("agent.v1.McpStateRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      aR = Uu.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      tR = Uu.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: oR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: rR,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: iR,
        oneof: "result"
      }]),
      sR = Uu.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
      oR = Uu.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
        no: 1,
        name: "resources",
        kind: "message",
        T: sR,
        repeated: !0
      }]),
      rR = Uu.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      iR = Uu.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      mR = Uu.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
        T: Pg,
        opt: !0
      }]),
      lR = Uu.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: dR,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: uR,
        oneof: "result"
      }, {
        no: 4,
        name: "not_found",
        kind: "message",
        T: pR,
        oneof: "result"
      }]),
      cR = Uu.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
        T: Mg,
        opt: !0
      }, {
        no: 10,
        name: "meta_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      dR = Uu.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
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
      uR = Uu.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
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
      pR = Uu.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }]);
    const TR = Uu.makeMessageType("agent.v1.CreatePlanResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: _R,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: gR,
        oneof: "result"
      }, {
        no: 3,
        name: "plan_uri",
        kind: "scalar",
        T: 9
      }]),
      _R = Uu.makeMessageType("agent.v1.CreatePlanSuccess", []),
      gR = Uu.makeMessageType("agent.v1.CreatePlanError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      kR = Uu.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
        no: 1,
        name: "result",
        kind: "message",
        T: TR
      }]);
    const fR = Uu.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: hR,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: vR,
        oneof: "result"
      }]),
      hR = Uu.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
        localName: "WebSearchRequestResponse_Approved"
      }),
      vR = Uu.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebSearchRequestResponse_Rejected"
      });