var cKe = t.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: dKe
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: uKe
  }]),
  dKe = t.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
    no: 1,
    name: "paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  uKe = t.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: pKe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: kKe,
    oneof: "result"
  }]),
  pKe = t.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
    no: 1,
    name: "file_diagnostics",
    kind: "message",
    T: _Ke,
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
  _Ke = t.makeMessageType("agent.v1.FileDiagnostics", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics",
    kind: "message",
    T: TKe,
    repeated: !0
  }, {
    no: 3,
    name: "diagnostics_count",
    kind: "scalar",
    T: 5
  }]),
  TKe = t.makeMessageType("agent.v1.DiagnosticItem", () => [{
    no: 1,
    name: "severity",
    kind: "enum",
    T: t.getEnumType(b$)
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: gKe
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
  gKe = t.makeMessageType("agent.v1.DiagnosticRange", () => [{
    no: 1,
    name: "start",
    kind: "message",
    T: X1
  }, {
    no: 2,
    name: "end",
    kind: "message",
    T: X1
  }]),
  kKe = t.makeMessageType("agent.v1.ReadLintsToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]);
T(), T(), T();
var wm = t.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
    T: Zt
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
  bY = t.makeMessageType("agent.v1.McpTools", () => [{
    no: 1,
    name: "mcp_tools",
    kind: "message",
    T: wm,
    repeated: !0
  }]),
  DY = t.makeMessageType("agent.v1.McpInstructions", () => [{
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
  UY = t.makeMessageType("agent.v1.McpDescriptor", () => [{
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
    T: vKe,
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
  vKe = t.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
    T: Zt,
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
  CU = t.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
    T: UY,
    repeated: !0
  }]),
  hKe = t.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mcp_descriptors",
    kind: "message",
    T: UY,
    repeated: !0
  }]),
  fKe = t.makeEnum("agent.v1.McpRefreshPolicy", [{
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
  IU = t.makeMessageType("agent.v1.McpArgs", () => [{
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
      T: Zt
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
    T: WT,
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
    T: EKe,
    repeated: !0
  }, {
    no: 11,
    name: "arguments_repaired",
    kind: "scalar",
    T: 8
  }]),
  EKe = t.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
  ry = t.makeMessageType("agent.v1.McpResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: LY,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: NKe,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: xY,
    oneof: "result"
  }, {
    no: 4,
    name: "permission_denied",
    kind: "message",
    T: BY,
    oneof: "result"
  }, {
    no: 5,
    name: "tool_not_found",
    kind: "message",
    T: SKe,
    oneof: "result"
  }, {
    no: 6,
    name: "server_not_found",
    kind: "message",
    T: yKe,
    oneof: "result"
  }, {
    no: 7,
    name: "approved",
    kind: "message",
    T: RKe,
    oneof: "result"
  }]),
  RKe = t.makeMessageType("agent.v1.McpApproved", []),
  SKe = t.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
    T: GY,
    opt: !0
  }]),
  yKe = t.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
  CKe = t.makeMessageType("agent.v1.McpTextContent", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "output_location",
    kind: "message",
    T: Dm,
    opt: !0
  }]),
  IKe = t.makeMessageType("agent.v1.McpImageContent", () => [{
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
  AKe = t.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
    no: 1,
    name: "text",
    kind: "message",
    T: CKe,
    oneof: "content"
  }, {
    no: 2,
    name: "image",
    kind: "message",
    T: IKe,
    oneof: "content"
  }]),
  wY = t.makeMessageType("agent.v1.SystemReminder", () => [{
    no: 1,
    name: "body",
    kind: "scalar",
    T: 9
  }]),
  LY = t.makeMessageType("agent.v1.McpSuccess", () => [{
    no: 1,
    name: "content",
    kind: "message",
    T: AKe,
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
    T: ge
  }, {
    no: 4,
    name: "system_reminders",
    kind: "message",
    T: wY,
    repeated: !0
  }]),
  NKe = t.makeMessageType("agent.v1.McpError", () => [{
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
    T: GY,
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
  GY = t.makeMessageType("agent.v1.McpRecovery", () => [{
    no: 1,
    name: "outcome",
    kind: "enum",
    T: t.getEnumType(MKe)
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
  MKe = t.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
  xY = t.makeMessageType("agent.v1.McpRejected", () => [{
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
  BY = t.makeMessageType("agent.v1.McpPermissionDenied", () => [{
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
  FY = t.makeMessageType("agent.v1.McpStateExecArgs", () => [{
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
    T: t.getEnumType(fKe),
    opt: !0
  }]),
  qY = t.makeMessageType("agent.v1.McpStateExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: PKe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: bKe,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: DKe,
    oneof: "result"
  }]),
  OKe = t.makeMessageType("agent.v1.McpStateServer", () => [{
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
    T: wm,
    repeated: !0
  }, {
    no: 6,
    name: "instructions",
    kind: "message",
    T: DY,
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
  PKe = t.makeMessageType("agent.v1.McpStateSuccess", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: OKe,
    repeated: !0
  }]),
  bKe = t.makeMessageType("agent.v1.McpStateError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  DKe = t.makeMessageType("agent.v1.McpStateRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  AU = t.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
    no: 1,
    name: "server",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  NU = t.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: wKe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: LKe,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: GKe,
    oneof: "result"
  }]),
  UKe = t.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
  wKe = t.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
    no: 1,
    name: "resources",
    kind: "message",
    T: UKe,
    repeated: !0
  }]),
  LKe = t.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  GKe = t.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  MU = t.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
    T: WT,
    opt: !0
  }]),
  OU = t.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: xKe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: BKe,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: FKe,
    oneof: "result"
  }, {
    no: 4,
    name: "not_found",
    kind: "message",
    T: qKe,
    oneof: "result"
  }]),
  xKe = t.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
    T: Dm,
    opt: !0
  }, {
    no: 10,
    name: "meta_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BKe = t.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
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
  FKe = t.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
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
  qKe = t.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
    no: 1,
    name: "uri",
    kind: "scalar",
    T: 9
  }]),
  HKe = t.makeMessageType("agent.v1.McpToolError", () => [{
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
    T: wY,
    repeated: !0
  }]),
  VKe = t.makeMessageType("agent.v1.McpToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: LY,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: HKe,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: xY,
    oneof: "result"
  }, {
    no: 4,
    name: "permission_denied",
    kind: "message",
    T: BY,
    oneof: "result"
  }]),
  WKe = t.makeMessageType("agent.v1.McpToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: IU
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: VKe
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]);
T();
var KKe = t.makeMessageType("agent.v1.SemSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: $Ke
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: zKe
  }]),
  $Ke = t.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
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
  zKe = t.makeMessageType("agent.v1.SemSearchToolResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: YKe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: jKe,
    oneof: "result"
  }]),
  YKe = t.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
    no: 1,
    name: "results",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code_results",
    kind: "message",
    T: La,
    repeated: !0
  }]),
  jKe = t.makeMessageType("agent.v1.SemSearchToolError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]);
T();
var XKe = t.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: HY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: VY
  }]),
  JKe = t.makeMessageType("agent.v1.Phase", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: pu,
    repeated: !0
  }]),
  HY = t.makeMessageType("agent.v1.CreatePlanArgs", () => [{
    no: 1,
    name: "plan",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "todos",
    kind: "message",
    T: pu,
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
    T: JKe,
    repeated: !0
  }]),
  VY = t.makeMessageType("agent.v1.CreatePlanResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: QKe,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: ZKe,
    oneof: "result"
  }, {
    no: 3,
    name: "plan_uri",
    kind: "scalar",
    T: 9
  }]),
  QKe = t.makeMessageType("agent.v1.CreatePlanSuccess", []),
  ZKe = t.makeMessageType("agent.v1.CreatePlanError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  e$e = t.makeMessageType("agent.v1.CreatePlanRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: HY
  }, {
    no: 2,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }]),
  n$e = t.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: VY
  }]);
T();
var WY = t.makeMessageType("agent.v1.WebSearchArgs", () => [{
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
  a$e = t.makeMessageType("agent.v1.WebSearchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: t$e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: r$e,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: s$e,
    oneof: "result"
  }]),
  t$e = t.makeMessageType("agent.v1.WebSearchSuccess", () => [{
    no: 1,
    name: "references",
    kind: "message",
    T: o$e,
    repeated: !0
  }]),
  r$e = t.makeMessageType("agent.v1.WebSearchError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  s$e = t.makeMessageType("agent.v1.WebSearchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  o$e = t.makeMessageType("agent.v1.WebSearchReference", () => [{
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
  i$e = t.makeMessageType("agent.v1.WebSearchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: a$e
  }]),
  l$e = t.makeMessageType("agent.v1.WebSearchRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: WY
  }]),
  m$e = t.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: c$e,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: d$e,
    oneof: "result"
  }]),
  c$e = t.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
    localName: "WebSearchRequestResponse_Approved"
  }),
  d$e = t.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "WebSearchRequestResponse_Rejected"
  });
T();
var u$e = t.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: AU
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: NU
  }]),
  p$e = t.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: MU
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: OU
  }]);
T();
var _$e = t.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: PU
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: ZT
  }]),
  PU = t.makeMessageType("agent.v1.AskQuestionArgs", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "questions",
    kind: "message",
    T: T$e,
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
  T$e = t.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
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
    T: g$e,
    repeated: !0
  }, {
    no: 4,
    name: "allow_multiple",
    kind: "scalar",
    T: 8
  }], {
    localName: "AskQuestionArgs_Question"
  }),
  g$e = t.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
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
  k$e = t.makeMessageType("agent.v1.AskQuestionAsync", () => [{
    no: 1,
    name: "interaction_id",
    kind: "scalar",
    T: 9
  }]),
  ZT = t.makeMessageType("agent.v1.AskQuestionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: v$e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: f$e,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: E$e,
    oneof: "result"
  }, {
    no: 4,
    name: "async",
    kind: "message",
    T: k$e,
    oneof: "result"
  }]),
  v$e = t.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
    no: 1,
    name: "answers",
    kind: "message",
    T: h$e,
    repeated: !0
  }]),
  h$e = t.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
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
  f$e = t.makeMessageType("agent.v1.AskQuestionError", () => [{
    no: 1,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  E$e = t.makeMessageType("agent.v1.AskQuestionRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]);
T(), T();
var KY = t.makeMessageType("agent.v1.FetchArgs", () => [{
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
  $Y = t.makeMessageType("agent.v1.FetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: R$e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: S$e,
    oneof: "result"
  }]),
  R$e = t.makeMessageType("agent.v1.FetchSuccess", () => [{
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
  S$e = t.makeMessageType("agent.v1.FetchError", () => [{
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
  y$e = t.makeMessageType("agent.v1.FetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: KY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: $Y
  }]);
T();
var zY = t.makeMessageType("agent.v1.SwitchModeArgs", () => [{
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
  C$e = t.makeMessageType("agent.v1.SwitchModeResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: I$e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: A$e,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: N$e,
    oneof: "result"
  }]),
  I$e = t.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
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
  A$e = t.makeMessageType("agent.v1.SwitchModeError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  N$e = t.makeMessageType("agent.v1.SwitchModeRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  M$e = t.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: zY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: C$e
  }]),
  O$e = t.makeMessageType("agent.v1.SwitchModeRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: zY
  }]),
  P$e = t.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: b$e,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: D$e,
    oneof: "result"
  }]),
  b$e = t.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
    localName: "SwitchModeRequestResponse_Approved"
  }),
  D$e = t.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "SwitchModeRequestResponse_Rejected"
  });
T();
var U$e = t.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
  no: 1,
  name: "args",
  kind: "message",
  T: Z1
}, {
  no: 2,
  name: "result",
  kind: "message",
  T: tU
}]);
T();
var w$e = t.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
  no: 1,
  name: "args",
  kind: "message",
  T: zT
}, {
  no: 2,
  name: "result",
  kind: "message",
  T: aU
}]);
T();
var L$e = t.makeMessageType("agent.v1.ReflectArgs", () => [{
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
  G$e = t.makeMessageType("agent.v1.ReflectResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: x$e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: B$e,
    oneof: "result"
  }]),
  x$e = t.makeMessageType("agent.v1.ReflectSuccess", []),
  B$e = t.makeMessageType("agent.v1.ReflectError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  F$e = t.makeMessageType("agent.v1.ReflectToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: L$e
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: G$e
  }]);
T();
var YY = t.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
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
  jY = t.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: q$e,
    oneof: "result"
  }]),
  q$e = t.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []),
  H$e = t.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: YY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: jY
  }]);
T();
var V$e = t.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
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
  W$e = t.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: K$e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: $$e,
    oneof: "result"
  }]),
  K$e = t.makeMessageType("agent.v1.StartGrindExecutionSuccess", []),
  $$e = t.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  z$e = t.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: V$e
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: W$e
  }]);
T();
var Y$e = t.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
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
  j$e = t.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: X$e,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: J$e,
    oneof: "result"
  }]),
  X$e = t.makeMessageType("agent.v1.StartGrindPlanningSuccess", []),
  J$e = t.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
    no: 1,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  Q$e = t.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: Y$e
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: j$e
  }]);
T();
var XY = t.makeMessageType("agent.v1.WebFetchArgs", () => [{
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
  Z$e = t.makeMessageType("agent.v1.WebFetchResult", () => [{
    no: 1,
    name: "success",
    kind: "message",
    T: eze,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: nze,
    oneof: "result"
  }, {
    no: 3,
    name: "rejected",
    kind: "message",
    T: aze,
    oneof: "result"
  }]),
  eze = t.makeMessageType("agent.v1.WebFetchSuccess", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "markdown",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "output_location",
    kind: "message",
    T: Dm,
    opt: !0
  }]),
  nze = t.makeMessageType("agent.v1.WebFetchError", () => [{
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
  aze = t.makeMessageType("agent.v1.WebFetchRejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  tze = t.makeMessageType("agent.v1.WebFetchToolCall", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: XY
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: Z$e
  }]),
  rze = t.makeMessageType("agent.v1.WebFetchRequestQuery", () => [{
    no: 1,
    name: "args",
    kind: "message",
    T: XY
  }, {
    no: 2,
    name: "skip_approval",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "smart_mode_approval",
    kind: "message",
    T: WT
  }]),
  sze = t.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
    no: 1,
    name: "approved",
    kind: "message",
    T: oze,
    oneof: "result"
  }, {
    no: 2,
    name: "rejected",
    kind: "message",
    T: ize,
    oneof: "result"
  }]),
  oze = t.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
    localName: "WebFetchRequestResponse_Approved"
  }),
  ize = t.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }], {
    localName: "WebFetchRequestResponse_Rejected"
  });
T();