att = W({
    "mcp_pb.js"() {
      "use strict";

      I(), yi(), bLe = S.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
        T: KU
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
      }]), tGi = S.makeMessageType("agent.v1.McpTools", () => [{
        no: 1,
        name: "mcp_tools",
        kind: "message",
        T: bLe,
        repeated: !0
      }]), _Nn = S.makeMessageType("agent.v1.McpInstructions", () => [{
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
      }]), bNn = S.makeMessageType("agent.v1.McpDescriptor", () => [{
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
        T: nGi,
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
      }]), nGi = S.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
        T: KU,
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
      }]), vGt = S.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
        T: bNn,
        repeated: !0
      }]), iGi = S.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "mcp_descriptors",
        kind: "message",
        T: bNn,
        repeated: !0
      }]);
    }
  }),
  KUu,
  ctt,
  YUu,
  yNn,
  XUu,
  ZUu,
  QUu,
  CQs,
  JUu,
  TQs,
  EQs,
  rGi,
  e8u,
  IQs,
  t8u,
  xQs,
  AQs,
  RQs,
  MQs,
  n8u,
  i8u,
  r8u,
  s8u,
  SNn,
  kNn,
  DQs,
  PQs,
  o8u,
  a8u,
  wNn,
  CNn,
  LQs,
  c8u,
  l8u,
  u8u,
  tTe = W({
    "mcp_exec_pb.js"() {
      "use strict";

      I(), yi(), j1e(), att(), KUu = S.makeEnum("agent.v1.McpRefreshPolicy", [{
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
      }]), ctt = S.makeMessageType("agent.v1.McpArgs", () => [{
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
          T: KU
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
        T: hHt,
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
        T: YUu,
        repeated: !0
      }, {
        no: 11,
        name: "arguments_repaired",
        kind: "scalar",
        T: 8
      }]), YUu = S.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
      }]), yNn = S.makeMessageType("agent.v1.McpResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rGi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: e8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: xQs,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: AQs,
        oneof: "result"
      }, {
        no: 5,
        name: "tool_not_found",
        kind: "message",
        T: ZUu,
        oneof: "result"
      }, {
        no: 6,
        name: "server_not_found",
        kind: "message",
        T: QUu,
        oneof: "result"
      }, {
        no: 7,
        name: "approved",
        kind: "message",
        T: XUu,
        oneof: "result"
      }]), XUu = S.makeMessageType("agent.v1.McpApproved", []), ZUu = S.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
        T: IQs,
        opt: !0
      }]), QUu = S.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
      }]), CQs = S.makeMessageType("agent.v1.McpTextContent", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: det,
        opt: !0
      }]), JUu = S.makeMessageType("agent.v1.McpImageContent", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]), TQs = S.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: CQs,
        oneof: "content"
      }, {
        no: 2,
        name: "image",
        kind: "message",
        T: JUu,
        oneof: "content"
      }]), EQs = S.makeMessageType("agent.v1.SystemReminder", () => [{
        no: 1,
        name: "body",
        kind: "scalar",
        T: 9
      }]), rGi = S.makeMessageType("agent.v1.McpSuccess", () => [{
        no: 1,
        name: "content",
        kind: "message",
        T: TQs,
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
        T: rd
      }, {
        no: 4,
        name: "system_reminders",
        kind: "message",
        T: EQs,
        repeated: !0
      }]), e8u = S.makeMessageType("agent.v1.McpError", () => [{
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
        T: IQs,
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
      }]), IQs = S.makeMessageType("agent.v1.McpRecovery", () => [{
        no: 1,
        name: "outcome",
        kind: "enum",
        T: S.getEnumType(t8u)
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
      }]), t8u = S.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
      }]), xQs = S.makeMessageType("agent.v1.McpRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), AQs = S.makeMessageType("agent.v1.McpPermissionDenied", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), RQs = S.makeMessageType("agent.v1.McpStateExecArgs", () => [{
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
        T: S.getEnumType(KUu),
        opt: !0
      }]), MQs = S.makeMessageType("agent.v1.McpStateExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: i8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: r8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: s8u,
        oneof: "result"
      }]), n8u = S.makeMessageType("agent.v1.McpStateServer", () => [{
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
        T: bLe,
        repeated: !0
      }, {
        no: 6,
        name: "instructions",
        kind: "message",
        T: _Nn,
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
      }]), i8u = S.makeMessageType("agent.v1.McpStateSuccess", () => [{
        no: 1,
        name: "servers",
        kind: "message",
        T: n8u,
        repeated: !0
      }]), r8u = S.makeMessageType("agent.v1.McpStateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), s8u = S.makeMessageType("agent.v1.McpStateRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), SNn = S.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), kNn = S.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: PQs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: o8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: a8u,
        oneof: "result"
      }]), DQs = S.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
      }), PQs = S.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
        no: 1,
        name: "resources",
        kind: "message",
        T: DQs,
        repeated: !0
      }]), o8u = S.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), a8u = S.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), wNn = S.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
        T: hHt,
        opt: !0
      }]), CNn = S.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: LQs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: c8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: l8u,
        oneof: "result"
      }, {
        no: 4,
        name: "not_found",
        kind: "message",
        T: u8u,
        oneof: "result"
      }]), LQs = S.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
        T: det,
        opt: !0
      }, {
        no: 10,
        name: "meta_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), c8u = S.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), l8u = S.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), u8u = S.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  NQs,
  sGi,
  xwt,
  oGi = W({
    "mcp_tool_pb.js"() {
      "use strict";

      I(), yi(), tTe(), NQs = S.makeMessageType("agent.v1.McpToolError", () => [{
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
        T: EQs,
        repeated: !0
      }]), sGi = S.makeMessageType("agent.v1.McpToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rGi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: NQs,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: xQs,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: AQs,
        oneof: "result"
      }]), xwt = S.makeMessageType("agent.v1.McpToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ctt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: sGi
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  OQs,
  FQs,
  BQs,
  d8u,
  h8u,
  p8u = W({
    "semsearch_tool_pb.js"() {
      "use strict";

      I(), yi(), QX(), OQs = S.makeMessageType("agent.v1.SemSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: FQs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: BQs
      }]), FQs = S.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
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
      }]), BQs = S.makeMessageType("agent.v1.SemSearchToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: d8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: h8u,
        oneof: "result"
      }]), d8u = S.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
        no: 1,
        name: "results",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "code_results",
        kind: "message",
        T: _F,
        repeated: !0
      }]), h8u = S.makeMessageType("agent.v1.SemSearchToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  _Gt,
  UQs,
  bGt,
  ltt,
  TNn,
  $Qs,
  m8u,
  aGi,
  Awt = W({
    "create_plan_tool_pb.js"() {
      "use strict";

      I(), yi(), T8e(), _Gt = S.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bGt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ltt
      }]), UQs = S.makeMessageType("agent.v1.Phase", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: mbe,
        repeated: !0
      }]), bGt = S.makeMessageType("agent.v1.CreatePlanArgs", () => [{
        no: 1,
        name: "plan",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: mbe,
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
        T: UQs,
        repeated: !0
      }]), ltt = S.makeMessageType("agent.v1.CreatePlanResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: TNn,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $Qs,
        oneof: "result"
      }, {
        no: 3,
        name: "plan_uri",
        kind: "scalar",
        T: 9
      }]), TNn = S.makeMessageType("agent.v1.CreatePlanSuccess", []), $Qs = S.makeMessageType("agent.v1.CreatePlanError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), m8u = S.makeMessageType("agent.v1.CreatePlanRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bGt
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), aGi = S.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
        no: 1,
        name: "result",
        kind: "message",
        T: ltt
      }]);
    }
  }),
  ENn,
  cGi,
  HQs,
  g8u,
  f8u,
  lGi,
  INn,
  v8u,
  Rwt,
  xNn,
  ANn,
  RNn = W({
    "web_search_tool_pb.js"() {
      "use strict";

      I(), yi(), ENn = S.makeMessageType("agent.v1.WebSearchArgs", () => [{
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), cGi = S.makeMessageType("agent.v1.WebSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: HQs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: g8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: f8u,
        oneof: "result"
      }]), HQs = S.makeMessageType("agent.v1.WebSearchSuccess", () => [{
        no: 1,
        name: "references",
        kind: "message",
        T: lGi,
        repeated: !0
      }]), g8u = S.makeMessageType("agent.v1.WebSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), f8u = S.makeMessageType("agent.v1.WebSearchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), lGi = S.makeMessageType("agent.v1.WebSearchReference", () => [{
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
      }]), INn = S.makeMessageType("agent.v1.WebSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ENn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: cGi
      }]), v8u = S.makeMessageType("agent.v1.WebSearchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ENn
      }]), Rwt = S.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: xNn,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: ANn,
        oneof: "result"
      }]), xNn = S.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
        localName: "WebSearchRequestResponse_Approved"
      }), ANn = S.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebSearchRequestResponse_Rejected"
      });
    }
  }),
  WQs,
  GQs,
  _8u = W({
    "mcp_resource_tool_pb.js"() {
      "use strict";

      I(), yi(), tTe(), WQs = S.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: SNn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: kNn
      }]), GQs = S.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wNn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: CNn
      }]);
    }
  }),
  jQs,
  yGt,
  VQs,
  qQs,
  zQs,
  Coe,
  MNn,
  KQs,
  b8u,
  DNn,
  SGt = W({
    "ask_question_tool_pb.js"() {
      "use strict";

      I(), yi(), jQs = S.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: yGt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Coe
      }]), yGt = S.makeMessageType("agent.v1.AskQuestionArgs", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "questions",
        kind: "message",
        T: VQs,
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
      }]), VQs = S.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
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
        T: qQs,
        repeated: !0
      }, {
        no: 4,
        name: "allow_multiple",
        kind: "scalar",
        T: 8
      }], {
        localName: "AskQuestionArgs_Question"
      }), qQs = S.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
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
      }), zQs = S.makeMessageType("agent.v1.AskQuestionAsync", () => [{
        no: 1,
        name: "interaction_id",
        kind: "scalar",
        T: 9
      }]), Coe = S.makeMessageType("agent.v1.AskQuestionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: MNn,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: b8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: DNn,
        oneof: "result"
      }, {
        no: 4,
        name: "async",
        kind: "message",
        T: zQs,
        oneof: "result"
      }]), MNn = S.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
        no: 1,
        name: "answers",
        kind: "message",
        T: KQs,
        repeated: !0
      }]), KQs = S.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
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
      }), b8u = S.makeMessageType("agent.v1.AskQuestionError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), DNn = S.makeMessageType("agent.v1.AskQuestionRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  YQs,
  XQs,
  y8u,
  S8u,
  k8u = W({
    "fetch_exec_pb.js"() {
      "use strict";

      I(), yi(), YQs = S.makeMessageType("agent.v1.FetchArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), XQs = S.makeMessageType("agent.v1.FetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: y8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: S8u,
        oneof: "result"
      }]), y8u = S.makeMessageType("agent.v1.FetchSuccess", () => [{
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
      }]), S8u = S.makeMessageType("agent.v1.FetchError", () => [{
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
    }
  }),
  w8u,
  WHv = W({
    "fetch_tool_pb.js"() {
      "use strict";

      I(), yi(), k8u(), w8u = S.makeMessageType("agent.v1.FetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: YQs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: XQs
      }]);
    }
  }),
  PNn,
  ZQs,
  C8u,
  T8u,
  E8u,
  QQs,
  JQs,
  nTe,
  LNn,
  utt,
  NNn = W({
    "switch_mode_tool_pb.js"() {
      "use strict";

      I(), yi(), PNn = S.makeMessageType("agent.v1.SwitchModeArgs", () => [{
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
      }]), ZQs = S.makeMessageType("agent.v1.SwitchModeResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: C8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: T8u,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: E8u,
        oneof: "result"
      }]), C8u = S.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
      }]), T8u = S.makeMessageType("agent.v1.SwitchModeError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), E8u = S.makeMessageType("agent.v1.SwitchModeRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), QQs = S.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: PNn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ZQs
      }]), JQs = S.makeMessageType("agent.v1.SwitchModeRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: PNn
      }]), nTe = S.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: LNn,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: utt,
        oneof: "result"
      }]), LNn = S.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
        localName: "SwitchModeRequestResponse_Approved"
      }), utt = S.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "SwitchModeRequestResponse_Rejected"
      });
    }
  }),
  eJs,
  I8u = W({
    "record_screen_tool_pb.js"() {
      "use strict";

      I(), yi(), ykt(), eJs = S.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: pet
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: pHt
      }]);
    }
  }),
  tJs,
  x8u = W({
    "write_shell_stdin_tool_pb.js"() {
      "use strict";

      I(), yi(), het(), tJs = S.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: zUe
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: bkt
      }]);
    }
  }),
  A8u,
  R8u,
  M8u,
  D8u,
  P8u,
  GHv = W({
    "reflect_tool_pb.js"() {
      "use strict";

      I(), yi(), A8u = S.makeMessageType("agent.v1.ReflectArgs", () => [{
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
      }]), R8u = S.makeMessageType("agent.v1.ReflectResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: M8u,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: D8u,
        oneof: "result"
      }]), M8u = S.makeMessageType("agent.v1.ReflectSuccess", []), D8u = S.makeMessageType("agent.v1.ReflectError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), P8u = S.makeMessageType("agent.v1.ReflectToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: A8u
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: R8u
      }]);
    }
  }),
  nJs,
  ONn,
  uGi,
  L8u