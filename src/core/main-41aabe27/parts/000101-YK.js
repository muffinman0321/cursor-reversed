YK = g({
    "transport.js"() {
      "use strict";

      p(), U(), gXe(), Zc(), _Xe(), jK(), FP(), FK(), kXe(), Ut(), Kt(), iw(), Xc(), mw(), wXe(), hw(), LP();
    }
  }),
  EXe = g({
    "universal-handler-client.js"() {
      "use strict";

      p(), Ut(), Kt(), Xc(), OP();
    }
  }),
  bXe = g({
    "router-transport.js"() {
      "use strict";

      p(), YK(), EXe(), HK();
    }
  }),
  RXe = g({
    "index.js"() {
      "use strict";

      p(), Kt(), Ut(), iw(), BJe(), qJe(), HK(), ku(), pXe(), LP(), PP(), ku(), bXe();
    }
  }),
  _w = g({
    "connect.js"() {
      "use strict";

      p(), RXe(), YK();
    }
  }),
  KP,
  JK,
  zP,
  XK,
  QK,
  ZK,
  Vg = g({
    "mcp_pb.js"() {
      "use strict";

      p(), U(), KP = c.makeMessageType("agent.v1.McpToolDefinition", () => [{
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
        T: Ro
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
      }]), JK = c.makeMessageType("agent.v1.McpInstructions", () => [{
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
      }]), zP = c.makeMessageType("agent.v1.McpDescriptor", () => [{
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
        T: XK,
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
      }]), XK = c.makeMessageType("agent.v1.McpToolDescriptor", () => [{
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
        T: Ro,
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
      }]), QK = c.makeMessageType("agent.v1.McpFileSystemOptions", () => [{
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
        T: zP,
        repeated: !0
      }]), ZK = c.makeMessageType("agent.v1.McpMetaToolOptions", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "mcp_descriptors",
        kind: "message",
        T: zP,
        repeated: !0
      }]);
    }
  }),
  ez,
  tz = g({
    "privacy_mode_pb.js"() {
      "use strict";

      p(), U(), ez = c.makeEnum("aiserver.v1.PrivacyMode", [{
        no: 0,
        name: "PRIVACY_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PRIVACY_MODE_NO_STORAGE",
        localName: "NO_STORAGE"
      }, {
        no: 2,
        name: "PRIVACY_MODE_NO_TRAINING",
        localName: "NO_TRAINING"
      }, {
        no: 3,
        name: "PRIVACY_MODE_USAGE_DATA_TRAINING_ALLOWED",
        localName: "USAGE_DATA_TRAINING_ALLOWED"
      }, {
        no: 4,
        name: "PRIVACY_MODE_USAGE_CODEBASE_TRAINING_ALLOWED",
        localName: "USAGE_CODEBASE_TRAINING_ALLOWED"
      }]);
    }
  }),
  YP,
  JP = g({
    "mcp_pb.js"() {
      "use strict";

      p(), U(), YP = c.makeMessageType("aiserver.v1.McpOAuthStoredClientInfo", () => [{
        no: 1,
        name: "client_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "client_secret",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "redirect_uris",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  XP = g({
    "smart_mode_classifier_exec_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  QP,
  $g,
  Co,
  jg,
  Io = g({
    "utils_pb.js"() {
      "use strict";

      p(), U(), QP = c.makeMessageType("agent.v1.Range", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: $g
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: $g
      }]), $g = c.makeMessageType("agent.v1.Position", () => [{
        no: 1,
        name: "line",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "column",
        kind: "scalar",
        T: 13
      }]), Co = c.makeMessageType("agent.v1.OutputLocation", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "line_count",
        kind: "scalar",
        T: 3
      }]), jg = c.makeMessageType("agent.v1.SmartModeApproval", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  nz,
  rz,
  sz,
  iz,
  az,
  oz,
  cz,
  lz,
  dz,
  ZP,
  eN,
  uz,
  tN,
  mz,
  nN,
  rN,
  pz,
  hz,
  gz,
  fz,
  _z,
  vz,
  Tz,
  kz,
  Sz,
  yz,
  wz,
  Ez,
  Hg = g({
    "mcp_exec_pb.js"() {
      "use strict";

      p(), U(), Io(), Vg(), nz = c.makeMessageType("agent.v1.McpArgs", () => [{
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
          T: Ro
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
        T: jg,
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
        T: rz,
        repeated: !0
      }, {
        no: 11,
        name: "arguments_repaired",
        kind: "scalar",
        T: 8
      }]), rz = c.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
      }]), sz = c.makeMessageType("agent.v1.McpResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: eN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: uz,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: nN,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: rN,
        oneof: "result"
      }, {
        no: 5,
        name: "tool_not_found",
        kind: "message",
        T: az,
        oneof: "result"
      }, {
        no: 6,
        name: "server_not_found",
        kind: "message",
        T: oz,
        oneof: "result"
      }, {
        no: 7,
        name: "approved",
        kind: "message",
        T: iz,
        oneof: "result"
      }]), iz = c.makeMessageType("agent.v1.McpApproved", []), az = c.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
        T: tN,
        opt: !0
      }]), oz = c.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
      }]), cz = c.makeMessageType("agent.v1.McpTextContent", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: Co,
        opt: !0
      }]), lz = c.makeMessageType("agent.v1.McpImageContent", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]), dz = c.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: cz,
        oneof: "content"
      }, {
        no: 2,
        name: "image",
        kind: "message",
        T: lz,
        oneof: "content"
      }]), ZP = c.makeMessageType("agent.v1.SystemReminder", () => [{
        no: 1,
        name: "body",
        kind: "scalar",
        T: 9
      }]), eN = c.makeMessageType("agent.v1.McpSuccess", () => [{
        no: 1,
        name: "content",
        kind: "message",
        T: dz,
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
        T: Aa
      }, {
        no: 4,
        name: "system_reminders",
        kind: "message",
        T: ZP,
        repeated: !0
      }]), uz = c.makeMessageType("agent.v1.McpError", () => [{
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
        T: tN,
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
      }]), tN = c.makeMessageType("agent.v1.McpRecovery", () => [{
        no: 1,
        name: "outcome",
        kind: "enum",
        T: c.getEnumType(mz)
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
      }]), mz = c.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
      }]), nN = c.makeMessageType("agent.v1.McpRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), rN = c.makeMessageType("agent.v1.McpPermissionDenied", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), pz = c.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), hz = c.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: fz,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: _z,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: vz,
        oneof: "result"
      }]), gz = c.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
      }), fz = c.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
        no: 1,
        name: "resources",
        kind: "message",
        T: gz,
        repeated: !0
      }]), _z = c.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), vz = c.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Tz = c.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
        T: jg,
        opt: !0
      }]), kz = c.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Sz,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: yz,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: wz,
        oneof: "result"
      }, {
        no: 4,
        name: "not_found",
        kind: "message",
        T: Ez,
        oneof: "result"
      }]), Sz = c.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
        T: Co,
        opt: !0
      }, {
        no: 10,
        name: "meta_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), yz = c.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), wz = c.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), Ez = c.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  bz = g({
    "usage_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Rz,
  sN,
  Su,
  Zi,
  Cz,
  qg,
  Iz,
  el,
  Kg,
  Az,
  iN,
  Mz,
  Pz,
  vw,
  aN,
  Nz,
  Dz,
  Oz,
  Lz,
  yu,
  oN,
  Uz,
  xz,
  Ao,
  cN,
  Fz,
  zg,
  wu,
  Wz,
  Bz,
  Gz,
  Vz,
  $z,
  jz,
  Hz,
  lN,
  qz,
  Kz,
  zz,
  Yz,
  Jz,
  Xz,
  tl,
  Qz,
  Tw,
  dN,
  Zz,
  eY,
  tY,
  nY,
  rY,
  sY