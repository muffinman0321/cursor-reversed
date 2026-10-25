const Dm = $e.makeMessageType("agent.v1.McpArgs", () => [{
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
        T: qn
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
      T: St,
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
      T: Lm,
      repeated: !0
    }, {
      no: 11,
      name: "arguments_repaired",
      kind: "scalar",
      T: 8
    }]),
    Lm = $e.makeMessageType("agent.v1.McpSymbolicPathArgument", () => [{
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
    Gm = $e.makeMessageType("agent.v1.McpResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Ym,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: jm,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Jm,
      oneof: "result"
    }, {
      no: 4,
      name: "permission_denied",
      kind: "message",
      T: zm,
      oneof: "result"
    }, {
      no: 5,
      name: "tool_not_found",
      kind: "message",
      T: Fm,
      oneof: "result"
    }, {
      no: 6,
      name: "server_not_found",
      kind: "message",
      T: Bm,
      oneof: "result"
    }, {
      no: 7,
      name: "approved",
      kind: "message",
      T: wm,
      oneof: "result"
    }]),
    wm = $e.makeMessageType("agent.v1.McpApproved", []),
    Fm = $e.makeMessageType("agent.v1.McpToolNotFound", () => [{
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
      T: Wm,
      opt: !0
    }]),
    Bm = $e.makeMessageType("agent.v1.McpServerNotFound", () => [{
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
    qm = $e.makeMessageType("agent.v1.McpTextContent", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "output_location",
      kind: "message",
      T: yt,
      opt: !0
    }]),
    xm = $e.makeMessageType("agent.v1.McpImageContent", () => [{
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
    Vm = $e.makeMessageType("agent.v1.McpToolResultContentItem", () => [{
      no: 1,
      name: "text",
      kind: "message",
      T: qm,
      oneof: "content"
    }, {
      no: 2,
      name: "image",
      kind: "message",
      T: xm,
      oneof: "content"
    }]),
    Km = $e.makeMessageType("agent.v1.SystemReminder", () => [{
      no: 1,
      name: "body",
      kind: "scalar",
      T: 9
    }]),
    Ym = $e.makeMessageType("agent.v1.McpSuccess", () => [{
      no: 1,
      name: "content",
      kind: "message",
      T: Vm,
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
      T: Fn
    }, {
      no: 4,
      name: "system_reminders",
      kind: "message",
      T: Km,
      repeated: !0
    }]),
    jm = $e.makeMessageType("agent.v1.McpError", () => [{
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
      T: Wm,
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
    Wm = $e.makeMessageType("agent.v1.McpRecovery", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: $e.getEnumType(Hm)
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
    Hm = $e.makeEnum("agent.v1.McpRecovery.Outcome", [{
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
    Jm = $e.makeMessageType("agent.v1.McpRejected", () => [{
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
    zm = $e.makeMessageType("agent.v1.McpPermissionDenied", () => [{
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
    Xm = $e.makeMessageType("agent.v1.ListMcpResourcesExecArgs", () => [{
      no: 1,
      name: "server",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $m = $e.makeMessageType("agent.v1.ListMcpResourcesExecResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Zm,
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
      T: al,
      oneof: "result"
    }]),
    Qm = $e.makeMessageType("agent.v1.ListMcpResourcesExecResult.McpResource", () => [{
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
    Zm = $e.makeMessageType("agent.v1.ListMcpResourcesSuccess", () => [{
      no: 1,
      name: "resources",
      kind: "message",
      T: Qm,
      repeated: !0
    }]),
    el = $e.makeMessageType("agent.v1.ListMcpResourcesError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    al = $e.makeMessageType("agent.v1.ListMcpResourcesRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    nl = $e.makeMessageType("agent.v1.ReadMcpResourceExecArgs", () => [{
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
      T: St,
      opt: !0
    }]),
    sl = $e.makeMessageType("agent.v1.ReadMcpResourceExecResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ol,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: rl,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: tl,
      oneof: "result"
    }, {
      no: 4,
      name: "not_found",
      kind: "message",
      T: il,
      oneof: "result"
    }]),
    ol = $e.makeMessageType("agent.v1.ReadMcpResourceSuccess", () => [{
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
      T: yt,
      opt: !0
    }, {
      no: 10,
      name: "meta_json",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    rl = $e.makeMessageType("agent.v1.ReadMcpResourceError", () => [{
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
    tl = $e.makeMessageType("agent.v1.ReadMcpResourceRejected", () => [{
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
    il = $e.makeMessageType("agent.v1.ReadMcpResourceNotFound", () => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9
    }]),
    ml = $e.makeMessageType("agent.v1.McpToolError", () => [{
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
      T: Km,
      repeated: !0
    }]),
    ll = $e.makeMessageType("agent.v1.McpToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Ym,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: ml,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Jm,
      oneof: "result"
    }, {
      no: 4,
      name: "permission_denied",
      kind: "message",
      T: zm,
      oneof: "result"
    }]),
    dl = $e.makeMessageType("agent.v1.McpToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Dm
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: ll
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }]);