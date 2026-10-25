ME = ws.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
        T: hr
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
      PE = ws.makeMessageType("agent.v1.McpInstructions", () => [{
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
      DE = ws.makeMessageType("agent.v1.McpDescriptor", () => [{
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
        T: UE,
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
      UE = ws.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
        T: hr,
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
      FE = ws.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
        T: DE,
        repeated: !0
      }]),
      LE = ws.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "mcp_descriptors",
        kind: "message",
        T: DE,
        repeated: !0
      }]),
      xE = ws.makeEnum("agent.v1.McpRefreshPolicy", [{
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
      GE = ws.makeMessageType("agent.v1.McpArgs", () => [{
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
          T: hr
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
        T: Vm,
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
        T: BE,
        repeated: !0
      }, {
        no: 11,
        name: "arguments_repaired",
        kind: "scalar",
        T: 8
      }]),
      BE = ws.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
      qE = ws.makeMessageType("agent.v1.McpResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: JE,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: zE,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: ZE,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: ey,
        oneof: "result"
      }, {
        no: 5,
        name: "tool_not_found",
        kind: "message",
        T: WE,
        oneof: "result"
      }, {
        no: 6,
        name: "server_not_found",
        kind: "message",
        T: HE,
        oneof: "result"
      }, {
        no: 7,
        name: "approved",
        kind: "message",
        T: VE,
        oneof: "result"
      }]),
      VE = ws.makeMessageType("agent.v1.McpApproved", []),
      WE = ws.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
        T: XE,
        opt: !0
      }]),
      HE = ws.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
      $E = ws.makeMessageType("agent.v1.McpTextContent", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: qm,
        opt: !0
      }]),
      KE = ws.makeMessageType("agent.v1.McpImageContent", () => [{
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
      jE = ws.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: $E,
        oneof: "content"
      }, {
        no: 2,
        name: "image",
        kind: "message",
        T: KE,
        oneof: "content"
      }]),
      YE = ws.makeMessageType("agent.v1.SystemReminder", () => [{
        no: 1,
        name: "body",
        kind: "scalar",
        T: 9
      }]),
      JE = ws.makeMessageType("agent.v1.McpSuccess", () => [{
        no: 1,
        name: "content",
        kind: "message",
        T: jE,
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
        T: gr
      }, {
        no: 4,
        name: "system_reminders",
        kind: "message",
        T: YE,
        repeated: !0
      }]),
      zE = ws.makeMessageType("agent.v1.McpError", () => [{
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
        T: XE,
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
      XE = ws.makeMessageType("agent.v1.McpRecovery", () => [{
        no: 1,
        name: "outcome",
        kind: "enum",
        T: ws.getEnumType(QE)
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
      QE = ws.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
      ZE = ws.makeMessageType("agent.v1.McpRejected", () => [{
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
      ey = ws.makeMessageType("agent.v1.McpPermissionDenied", () => [{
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
      ay = ws.makeMessageType("agent.v1.McpStateExecArgs", () => [{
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
        T: ws.getEnumType(xE),
        opt: !0
      }]),
      ny = ws.makeMessageType("agent.v1.McpStateExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: sy,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: oy,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: ry,
        oneof: "result"
      }]),
      ty = ws.makeMessageType("agent.v1.McpStateServer", () => [{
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
        T: ME,
        repeated: !0
      }, {
        no: 6,
        name: "instructions",
        kind: "message",
        T: PE,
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
      sy = ws.makeMessageType("agent.v1.McpStateSuccess", () => [{
        no: 1,
        name: "servers",
        kind: "message",
        T: ty,
        repeated: !0
      }]),
      oy = ws.makeMessageType("agent.v1.McpStateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      ry = ws.makeMessageType("agent.v1.McpStateRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      iy = ws.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      my = ws.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ly,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: py,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: cy,
        oneof: "result"
      }]),
      dy = ws.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
      ly = ws.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
        no: 1,
        name: "resources",
        kind: "message",
        T: dy,
        repeated: !0
      }]),
      py = ws.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      cy = ws.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      uy = ws.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
        T: Vm,
        opt: !0
      }]),
      Ty = ws.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: _y,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: gy,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: ky,
        oneof: "result"
      }, {
        no: 4,
        name: "not_found",
        kind: "message",
        T: hy,
        oneof: "result"
      }]),
      _y = ws.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
        T: qm,
        opt: !0
      }, {
        no: 10,
        name: "meta_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      gy = ws.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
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
      ky = ws.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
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
      hy = ws.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }]),
      fy = ws.makeMessageType("agent.v1.McpToolError", () => [{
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
        T: YE,
        repeated: !0
      }]),
      vy = ws.makeMessageType("agent.v1.McpToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: JE,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: fy,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: ZE,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: ey,
        oneof: "result"
      }]),
      Ey = ws.makeMessageType("agent.v1.McpToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: GE
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: vy
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      yy = ws.makeMessageType("agent.v1.SemSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Sy
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ry
      }]),
      Sy = ws.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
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
      Ry = ws.makeMessageType("agent.v1.SemSearchToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Ny,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Cy,
        oneof: "result"
      }]),
      Ny = ws.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
        no: 1,
        name: "results",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "code_results",
        kind: "message",
        T: nc,
        repeated: !0
      }]),
      Cy = ws.makeMessageType("agent.v1.SemSearchToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]),
      Iy = ws.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wy
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ay
      }]),
      by = ws.makeMessageType("agent.v1.Phase", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: jv,
        repeated: !0
      }]),
      wy = ws.makeMessageType("agent.v1.CreatePlanArgs", () => [{
        no: 1,
        name: "plan",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: jv,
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
        T: by,
        repeated: !0
      }]),
      Ay = ws.makeMessageType("agent.v1.CreatePlanResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Oy,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: My,
        oneof: "result"
      }, {
        no: 3,
        name: "plan_uri",
        kind: "scalar",
        T: 9
      }]),
      Oy = ws.makeMessageType("agent.v1.CreatePlanSuccess", []),
      My = ws.makeMessageType("agent.v1.CreatePlanError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Py = ws.makeMessageType("agent.v1.CreatePlanRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wy
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]),
      Dy = ws.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
        no: 1,
        name: "result",
        kind: "message",
        T: Ay
      }]),
      Uy = ws.makeMessageType("agent.v1.WebSearchArgs", () => [{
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
      Fy = ws.makeMessageType("agent.v1.WebSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Ly,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: xy,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Gy,
        oneof: "result"
      }]),
      Ly = ws.makeMessageType("agent.v1.WebSearchSuccess", () => [{
        no: 1,
        name: "references",
        kind: "message",
        T: By,
        repeated: !0
      }]),
      xy = ws.makeMessageType("agent.v1.WebSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Gy = ws.makeMessageType("agent.v1.WebSearchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      By = ws.makeMessageType("agent.v1.WebSearchReference", () => [{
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
      qy = ws.makeMessageType("agent.v1.WebSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Uy
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Fy
      }]),
      Vy = ws.makeMessageType("agent.v1.WebSearchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Uy
      }]),
      Wy = ws.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Hy,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: $y,
        oneof: "result"
      }]),
      Hy = ws.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
        localName: "WebSearchRequestResponse_Approved"
      }),
      $y = ws.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebSearchRequestResponse_Rejected"
      }),
      Ky = ws.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: iy
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: my
      }]),
      jy = ws.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: uy
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ty
      }]),
      Yy = ws.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Jy
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Zy
      }]),
      Jy = ws.makeMessageType("agent.v1.AskQuestionArgs", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "questions",
        kind: "message",
        T: zy,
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
      zy = ws.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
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
        T: Xy,
        repeated: !0
      }, {
        no: 4,
        name: "allow_multiple",
        kind: "scalar",
        T: 8
      }], {
        localName: "AskQuestionArgs_Question"
      }),
      Xy = ws.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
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
      Qy = ws.makeMessageType("agent.v1.AskQuestionAsync", () => [{
        no: 1,
        name: "interaction_id",
        kind: "scalar",
        T: 9
      }]),
      Zy = ws.makeMessageType("agent.v1.AskQuestionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: eS,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: nS,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: tS,
        oneof: "result"
      }, {
        no: 4,
        name: "async",
        kind: "message",
        T: Qy,
        oneof: "result"
      }]),
      eS = ws.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
        no: 1,
        name: "answers",
        kind: "message",
        T: aS,
        repeated: !0
      }]),
      aS = ws.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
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
      nS = ws.makeMessageType("agent.v1.AskQuestionError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]),
      tS = ws.makeMessageType("agent.v1.AskQuestionRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      sS = ws.makeMessageType("agent.v1.FetchArgs", () => [{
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
      oS = ws.makeMessageType("agent.v1.FetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rS,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: iS,
        oneof: "result"
      }]),
      rS = ws.makeMessageType("agent.v1.FetchSuccess", () => [{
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
      iS = ws.makeMessageType("agent.v1.FetchError", () => [{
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
      mS = ws.makeMessageType("agent.v1.FetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: sS
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: oS
      }]),
      dS = ws.makeMessageType("agent.v1.SwitchModeArgs", () => [{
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
      lS = ws.makeMessageType("agent.v1.SwitchModeResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: pS,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: cS,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: uS,
        oneof: "result"
      }]),
      pS = ws.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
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
      cS = ws.makeMessageType("agent.v1.SwitchModeError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      uS = ws.makeMessageType("agent.v1.SwitchModeRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      TS = ws.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: dS
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: lS
      }]),
      _S = ws.makeMessageType("agent.v1.SwitchModeRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: dS
      }]),
      gS = ws.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: kS,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: hS,
        oneof: "result"
      }]),
      kS = ws.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
        localName: "SwitchModeRequestResponse_Approved"
      }),
      hS = ws.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "SwitchModeRequestResponse_Rejected"
      }),
      fS = ws.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Dd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ud
      }]),
      vS = ws.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: wd
      }]),
      ES = ws.makeMessageType("agent.v1.ReflectArgs", () => [{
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
      }]),
      yS = ws.makeMessageType("agent.v1.ReflectResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: SS,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: RS,
        oneof: "result"
      }]),
      SS = ws.makeMessageType("agent.v1.ReflectSuccess", []),
      RS = ws.makeMessageType("agent.v1.ReflectError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      NS = ws.makeMessageType("agent.v1.ReflectToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ES
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: yS
      }]),
      CS = ws.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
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
      }]),
      IS = ws.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: bS,
        oneof: "result"
      }]),
      bS = ws.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []),
      wS = ws.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: CS
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: IS
      }]),
      AS = ws.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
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
      }]),
      OS = ws.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: MS,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: PS,
        oneof: "result"
      }]),
      MS = ws.makeMessageType("agent.v1.StartGrindExecutionSuccess", []),
      PS = ws.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      DS = ws.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: AS
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: OS
      }])