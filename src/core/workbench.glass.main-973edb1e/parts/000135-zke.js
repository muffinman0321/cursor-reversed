zke = L({
    "mcp_exec_pb.js"() {
      "use strict";

      E(), hr(), r6e(), ryt(), bMd = x.makeEnum("agent.v1.McpRefreshPolicy", [{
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
      }]), W$e = x.makeMessageType("agent.v1.McpArgs", () => [{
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
          T: Lj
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
        T: Zfn,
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
        T: yMd,
        repeated: !0
      }, {
        no: 11,
        name: "arguments_repaired",
        kind: "scalar",
        T: 8
      }]), yMd = x.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
      }]), psi = x.makeMessageType("agent.v1.McpResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: msi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: TMd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: JUo,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: ejo,
        oneof: "result"
      }, {
        no: 5,
        name: "tool_not_found",
        kind: "message",
        T: kMd,
        oneof: "result"
      }, {
        no: 6,
        name: "server_not_found",
        kind: "message",
        T: wMd,
        oneof: "result"
      }, {
        no: 7,
        name: "approved",
        kind: "message",
        T: SMd,
        oneof: "result"
      }]), SMd = x.makeMessageType("agent.v1.McpApproved", []), kMd = x.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
        T: ZUo,
        opt: !0
      }]), wMd = x.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
      }]), sTr = x.makeMessageType("agent.v1.McpTextContent", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: Hbt,
        opt: !0
      }]), CMd = x.makeMessageType("agent.v1.McpImageContent", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]), oTr = x.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
        no: 1,
        name: "text",
        kind: "message",
        T: sTr,
        oneof: "content"
      }, {
        no: 2,
        name: "image",
        kind: "message",
        T: CMd,
        oneof: "content"
      }]), QUo = x.makeMessageType("agent.v1.SystemReminder", () => [{
        no: 1,
        name: "body",
        kind: "scalar",
        T: 9
      }]), msi = x.makeMessageType("agent.v1.McpSuccess", () => [{
        no: 1,
        name: "content",
        kind: "message",
        T: oTr,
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
        T: _h
      }, {
        no: 4,
        name: "system_reminders",
        kind: "message",
        T: QUo,
        repeated: !0
      }]), TMd = x.makeMessageType("agent.v1.McpError", () => [{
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
        T: ZUo,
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
      }]), ZUo = x.makeMessageType("agent.v1.McpRecovery", () => [{
        no: 1,
        name: "outcome",
        kind: "enum",
        T: x.getEnumType(EMd)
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
      }]), EMd = x.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
      }]), JUo = x.makeMessageType("agent.v1.McpRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), ejo = x.makeMessageType("agent.v1.McpPermissionDenied", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), tjo = x.makeMessageType("agent.v1.McpStateExecArgs", () => [{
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
        T: x.getEnumType(bMd),
        opt: !0
      }]), njo = x.makeMessageType("agent.v1.McpStateExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: xMd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: AMd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: RMd,
        oneof: "result"
      }]), IMd = x.makeMessageType("agent.v1.McpStateServer", () => [{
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
        T: H$e,
        repeated: !0
      }, {
        no: 6,
        name: "instructions",
        kind: "message",
        T: dsi,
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
      }]), xMd = x.makeMessageType("agent.v1.McpStateSuccess", () => [{
        no: 1,
        name: "servers",
        kind: "message",
        T: IMd,
        repeated: !0
      }]), AMd = x.makeMessageType("agent.v1.McpStateError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), RMd = x.makeMessageType("agent.v1.McpStateRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), fsi = x.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), gsi = x.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: rjo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: PMd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: MMd,
        oneof: "result"
      }]), ijo = x.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
      }), rjo = x.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
        no: 1,
        name: "resources",
        kind: "message",
        T: ijo,
        repeated: !0
      }]), PMd = x.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), MMd = x.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), vsi = x.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
        T: Zfn,
        opt: !0
      }]), _si = x.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: sjo,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: DMd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: NMd,
        oneof: "result"
      }, {
        no: 4,
        name: "not_found",
        kind: "message",
        T: LMd,
        oneof: "result"
      }]), sjo = x.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
        T: Hbt,
        opt: !0
      }, {
        no: 10,
        name: "meta_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), DMd = x.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), NMd = x.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), LMd = x.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  aTr,
  Ogn,
  Btt,
  Fgn = L({
    "mcp_tool_pb.js"() {
      "use strict";

      E(), hr(), zke(), aTr = x.makeMessageType("agent.v1.McpToolError", () => [{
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
        T: QUo,
        repeated: !0
      }]), Ogn = x.makeMessageType("agent.v1.McpToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: msi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: aTr,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: JUo,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: ejo,
        oneof: "result"
      }]), Btt = x.makeMessageType("agent.v1.McpToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: W$e
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ogn
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  ojo,
  ajo,
  ljo,
  OMd,
  FMd,
  BMd = L({
    "semsearch_tool_pb.js"() {
      "use strict";

      E(), hr(), Vse(), ojo = x.makeMessageType("agent.v1.SemSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ajo
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ljo
      }]), ajo = x.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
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
      }]), ljo = x.makeMessageType("agent.v1.SemSearchToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: OMd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: FMd,
        oneof: "result"
      }]), OMd = x.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
        no: 1,
        name: "results",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "code_results",
        kind: "message",
        T: Z9,
        repeated: !0
      }]), FMd = x.makeMessageType("agent.v1.SemSearchToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  LBt,
  cjo,
  OBt,
  syt,
  bsi,
  ujo,
  UMd,
  lTr,
  oyt = L({
    "create_plan_tool_pb.js"() {
      "use strict";

      E(), hr(), Ntt(), LBt = x.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: OBt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: syt
      }]), cjo = x.makeMessageType("agent.v1.Phase", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: jAe,
        repeated: !0
      }]), OBt = x.makeMessageType("agent.v1.CreatePlanArgs", () => [{
        no: 1,
        name: "plan",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "todos",
        kind: "message",
        T: jAe,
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
        T: cjo,
        repeated: !0
      }]), syt = x.makeMessageType("agent.v1.CreatePlanResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: bsi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: ujo,
        oneof: "result"
      }, {
        no: 3,
        name: "plan_uri",
        kind: "scalar",
        T: 9
      }]), bsi = x.makeMessageType("agent.v1.CreatePlanSuccess", []), ujo = x.makeMessageType("agent.v1.CreatePlanError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), UMd = x.makeMessageType("agent.v1.CreatePlanRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: OBt
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), lTr = x.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
        no: 1,
        name: "result",
        kind: "message",
        T: syt
      }]);
    }
  }),
  Bgn,
  Ugn,
  cTr,
  djo,
  jMd,
  ysi,
  jgn,
  $Md,
  FBt,
  Ssi,
  ksi,
  $gn = L({
    "web_search_tool_pb.js"() {
      "use strict";

      E(), hr(), Bgn = x.makeMessageType("agent.v1.WebSearchArgs", () => [{
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), Ugn = x.makeMessageType("agent.v1.WebSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: cTr,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: djo,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: jMd,
        oneof: "result"
      }]), cTr = x.makeMessageType("agent.v1.WebSearchSuccess", () => [{
        no: 1,
        name: "references",
        kind: "message",
        T: ysi,
        repeated: !0
      }]), djo = x.makeMessageType("agent.v1.WebSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), jMd = x.makeMessageType("agent.v1.WebSearchRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), ysi = x.makeMessageType("agent.v1.WebSearchReference", () => [{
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
      }]), jgn = x.makeMessageType("agent.v1.WebSearchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Bgn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ugn
      }]), $Md = x.makeMessageType("agent.v1.WebSearchRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Bgn
      }]), FBt = x.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Ssi,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: ksi,
        oneof: "result"
      }]), Ssi = x.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
        localName: "WebSearchRequestResponse_Approved"
      }), ksi = x.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebSearchRequestResponse_Rejected"
      });
    }
  }),
  hjo,
  pjo,
  HMd = L({
    "mcp_resource_tool_pb.js"() {
      "use strict";

      E(), hr(), zke(), hjo = x.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: fsi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: gsi
      }]), pjo = x.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: vsi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: _si
      }]);
    }
  }),
  mjo,
  Hgn,
  fjo,
  gjo,
  vjo,
  kve,
  wsi,
  _jo,
  WMd,
  Csi,
  Wgn = L({
    "ask_question_tool_pb.js"() {
      "use strict";

      E(), hr(), mjo = x.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Hgn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: kve
      }]), Hgn = x.makeMessageType("agent.v1.AskQuestionArgs", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "questions",
        kind: "message",
        T: fjo,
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
      }]), fjo = x.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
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
        T: gjo,
        repeated: !0
      }, {
        no: 4,
        name: "allow_multiple",
        kind: "scalar",
        T: 8
      }], {
        localName: "AskQuestionArgs_Question"
      }), gjo = x.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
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
      }), vjo = x.makeMessageType("agent.v1.AskQuestionAsync", () => [{
        no: 1,
        name: "interaction_id",
        kind: "scalar",
        T: 9
      }]), kve = x.makeMessageType("agent.v1.AskQuestionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: wsi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: WMd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Csi,
        oneof: "result"
      }, {
        no: 4,
        name: "async",
        kind: "message",
        T: vjo,
        oneof: "result"
      }]), wsi = x.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
        no: 1,
        name: "answers",
        kind: "message",
        T: _jo,
        repeated: !0
      }]), _jo = x.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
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
      }), WMd = x.makeMessageType("agent.v1.AskQuestionError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), Csi = x.makeMessageType("agent.v1.AskQuestionRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  bjo,
  yjo,
  GMd,
  qMd,
  zMd = L({
    "fetch_exec_pb.js"() {
      "use strict";

      E(), hr(), bjo = x.makeMessageType("agent.v1.FetchArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), yjo = x.makeMessageType("agent.v1.FetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: GMd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qMd,
        oneof: "result"
      }]), GMd = x.makeMessageType("agent.v1.FetchSuccess", () => [{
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
      }]), qMd = x.makeMessageType("agent.v1.FetchError", () => [{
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
  VMd,
  Qo1 = L({
    "fetch_tool_pb.js"() {
      "use strict";

      E(), hr(), zMd(), VMd = x.makeMessageType("agent.v1.FetchToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: bjo
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: yjo
      }]);
    }
  }),
  Tsi,
  Sjo,
  KMd,
  YMd,
  XMd,
  kjo,
  wjo,
  l6e,
  Esi,
  ayt,
  Isi = L({
    "switch_mode_tool_pb.js"() {
      "use strict";

      E(), hr(), Tsi = x.makeMessageType("agent.v1.SwitchModeArgs", () => [{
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
      }]), Sjo = x.makeMessageType("agent.v1.SwitchModeResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: KMd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: YMd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: XMd,
        oneof: "result"
      }]), KMd = x.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
      }]), YMd = x.makeMessageType("agent.v1.SwitchModeError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), XMd = x.makeMessageType("agent.v1.SwitchModeRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), kjo = x.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Tsi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Sjo
      }]), wjo = x.makeMessageType("agent.v1.SwitchModeRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Tsi
      }]), l6e = x.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: Esi,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: ayt,
        oneof: "result"
      }]), Esi = x.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
        localName: "SwitchModeRequestResponse_Approved"
      }), ayt = x.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "SwitchModeRequestResponse_Rejected"
      });
    }
  }),
  Cjo,
  QMd = L({
    "record_screen_tool_pb.js"() {
      "use strict";

      E(), hr(), pBt(), Cjo = x.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Gbt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: egn
      }]);
    }
  }),
  Tjo,
  ZMd = L({
    "write_shell_stdin_tool_pb.js"() {
      "use strict";

      E(), hr(), Wbt(), Tjo = x.makeMessageType("agent.v1.WriteShellStdinToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ett
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hBt
      }]);
    }
  }),
  JMd,
  eDd,
  tDd,
  nDd,
  iDd,
  Zo1 = L({
    "reflect_tool_pb.js"() {
      "use strict";

      E(), hr(), JMd = x.makeMessageType("agent.v1.ReflectArgs", () => [{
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
      }]), eDd = x.makeMessageType("agent.v1.ReflectResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: tDd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: nDd,
        oneof: "result"
      }]), tDd = x.makeMessageType("agent.v1.ReflectSuccess", []), nDd = x.makeMessageType("agent.v1.ReflectError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), iDd = x.makeMessageType("agent.v1.ReflectToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: JMd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: eDd
      }]);
    }
  }),
  Ejo,
  xsi,
  uTr,
  rDd,
  Ijo = L({
    "setup_vm_environment_tool_pb.js"() {
      "use strict";

      E(), hr(), Ejo = x.makeMessageType("agent.v1.SetupVmEnvironmentArgs", () => [{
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
      }]), xsi = x.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: uTr,
        oneof: "result"
      }]), uTr = x.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []), rDd = x.makeMessageType("agent.v1.SetupVmEnvironmentToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Ejo
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: xsi
      }]);
    }
  }),
  sDd,
  oDd,
  aDd,
  lDd,
  cDd,
  Jo1 = L({
    "start_grind_execution_tool_pb.js"() {
      "use strict";

      E(), hr(), sDd = x.makeMessageType("agent.v1.StartGrindExecutionArgs", () => [{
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
      }]), oDd = x.makeMessageType("agent.v1.StartGrindExecutionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: aDd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: lDd,
        oneof: "result"
      }]), aDd = x.makeMessageType("agent.v1.StartGrindExecutionSuccess", []), lDd = x.makeMessageType("agent.v1.StartGrindExecutionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), cDd = x.makeMessageType("agent.v1.StartGrindExecutionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: sDd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: oDd
      }]);
    }
  }),
  uDd,
  dDd,
  hDd,
  pDd,
  mDd,
  ea1 = L({
    "start_grind_planning_tool_pb.js"() {
      "use strict";

      E(), hr(), uDd = x.makeMessageType("agent.v1.StartGrindPlanningArgs", () => [{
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
      }]), dDd = x.makeMessageType("agent.v1.StartGrindPlanningResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: hDd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: pDd,
        oneof: "result"
      }]), hDd = x.makeMessageType("agent.v1.StartGrindPlanningSuccess", []), pDd = x.makeMessageType("agent.v1.StartGrindPlanningError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), mDd = x.makeMessageType("agent.v1.StartGrindPlanningToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: uDd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: dDd
      }]);
    }
  }),
  Asi,
  Rsi,
  xjo,
  Ajo,
  fDd,
  dTr,
  gDd,
  lyt,
  Ggn,
  Psi