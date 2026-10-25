T(), T();
var GFa = t.makeMessageType("aiserver.v1.CreateMarketplaceExtensionPublisherRequest", () => [{
    no: 1,
    name: "openvsx_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "publisher_domain",
    kind: "scalar",
    T: 9
  }]),
  xFa = t.makeMessageType("aiserver.v1.CreateMarketplaceExtensionPublisherResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "publisher_id",
    kind: "scalar",
    T: 9
  }]),
  BFa = {
    typeName: "aiserver.v1.MarketplaceService",
    methods: {
      createMarketplaceExtensionPublisher: {
        name: "CreateMarketplaceExtensionPublisher",
        I: GFa,
        O: xFa,
        kind: c.Unary
      }
    }
  };
T(), T();
var FFa = t.makeEnum("aiserver.v1.McpToolCaller", [{
    no: 0,
    name: "MCP_TOOL_CALLER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_TOOL_CALLER_IDE",
    localName: "IDE"
  }, {
    no: 2,
    name: "MCP_TOOL_CALLER_GLASS",
    localName: "GLASS"
  }, {
    no: 3,
    name: "MCP_TOOL_CALLER_AGENT_HOST_LOCAL_LOOP",
    localName: "AGENT_HOST_LOCAL_LOOP"
  }]),
  qC = t.makeEnum("aiserver.v1.McpPlacement", [{
    no: 0,
    name: "MCP_PLACEMENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_PLACEMENT_SERVER",
    localName: "SERVER"
  }, {
    no: 2,
    name: "MCP_PLACEMENT_CLIENT",
    localName: "CLIENT"
  }, {
    no: 3,
    name: "MCP_PLACEMENT_UNDECIDED",
    localName: "UNDECIDED"
  }]),
  qFa = t.makeEnum("aiserver.v1.McpPlacementSource", [{
    no: 0,
    name: "MCP_PLACEMENT_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_PLACEMENT_SOURCE_EXPLICIT",
    localName: "EXPLICIT"
  }, {
    no: 2,
    name: "MCP_PLACEMENT_SOURCE_TEAM_DEFAULT",
    localName: "TEAM_DEFAULT"
  }, {
    no: 3,
    name: "MCP_PLACEMENT_SOURCE_PROBE",
    localName: "PROBE"
  }, {
    no: 4,
    name: "MCP_PLACEMENT_SOURCE_MANUAL",
    localName: "MANUAL"
  }, {
    no: 5,
    name: "MCP_PLACEMENT_SOURCE_LOGIN",
    localName: "LOGIN"
  }, {
    no: 6,
    name: "MCP_PLACEMENT_SOURCE_CLIENT_PROBE",
    localName: "CLIENT_PROBE"
  }, {
    no: 7,
    name: "MCP_PLACEMENT_SOURCE_NONE",
    localName: "NONE"
  }, {
    no: 8,
    name: "MCP_PLACEMENT_SOURCE_LOCAL_OVERRIDE",
    localName: "LOCAL_OVERRIDE"
  }]),
  HFa = t.makeEnum("aiserver.v1.McpLocalOverride", [{
    no: 0,
    name: "MCP_LOCAL_OVERRIDE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_LOCAL_OVERRIDE_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "MCP_LOCAL_OVERRIDE_OWNER",
    localName: "OWNER"
  }, {
    no: 3,
    name: "MCP_LOCAL_OVERRIDE_TEAM_ADMIN",
    localName: "TEAM_ADMIN"
  }]),
  VFa = t.makeEnum("aiserver.v1.McpPlacementProbe", [{
    no: 0,
    name: "MCP_PLACEMENT_PROBE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_PLACEMENT_PROBE_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "MCP_PLACEMENT_PROBE_SERVER_CAPABLE",
    localName: "SERVER_CAPABLE"
  }, {
    no: 3,
    name: "MCP_PLACEMENT_PROBE_UNREACHABLE",
    localName: "UNREACHABLE"
  }, {
    no: 4,
    name: "MCP_PLACEMENT_PROBE_INCONCLUSIVE",
    localName: "INCONCLUSIVE"
  }]),
  WFa = t.makeEnum("aiserver.v1.McpPlacementRequestSource", [{
    no: 0,
    name: "MCP_PLACEMENT_REQUEST_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_PLACEMENT_REQUEST_SOURCE_MANUAL",
    localName: "MANUAL"
  }, {
    no: 2,
    name: "MCP_PLACEMENT_REQUEST_SOURCE_CLIENT_PROBE",
    localName: "CLIENT_PROBE"
  }]),
  KFa = t.makeEnum("aiserver.v1.McpRowKind", [{
    no: 0,
    name: "MCP_ROW_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_ROW_KIND_PLUGIN",
    localName: "PLUGIN"
  }, {
    no: 2,
    name: "MCP_ROW_KIND_CUSTOM",
    localName: "CUSTOM"
  }, {
    no: 3,
    name: "MCP_ROW_KIND_TEAM",
    localName: "TEAM"
  }]),
  $Fa = t.makeEnum("aiserver.v1.McpLocalOverrideChange", [{
    no: 0,
    name: "MCP_LOCAL_OVERRIDE_CHANGE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "MCP_LOCAL_OVERRIDE_CHANGE_SET",
    localName: "SET"
  }, {
    no: 2,
    name: "MCP_LOCAL_OVERRIDE_CHANGE_CLEAR",
    localName: "CLEAR"
  }]),
  HC = t.makeEnum("aiserver.v1.AddMcpServerSurface", [{
    no: 0,
    name: "ADD_MCP_SERVER_SURFACE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADD_MCP_SERVER_SURFACE_CUSTOMIZE",
    localName: "CUSTOMIZE"
  }, {
    no: 2,
    name: "ADD_MCP_SERVER_SURFACE_CUSTOMIZE_MOVE_LOCAL",
    localName: "CUSTOMIZE_MOVE_LOCAL"
  }, {
    no: 3,
    name: "ADD_MCP_SERVER_SURFACE_AUTOMATIONS",
    localName: "AUTOMATIONS"
  }]),
  zFa = t.makeEnum("aiserver.v1.AddMcpServerRefusalReason", [{
    no: 0,
    name: "ADD_MCP_SERVER_REFUSAL_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADD_MCP_SERVER_REFUSAL_REASON_NAME_TAKEN",
    localName: "NAME_TAKEN"
  }, {
    no: 2,
    name: "ADD_MCP_SERVER_REFUSAL_REASON_URL_TAKEN",
    localName: "URL_TAKEN"
  }, {
    no: 3,
    name: "ADD_MCP_SERVER_REFUSAL_REASON_URL_PROVIDED",
    localName: "URL_PROVIDED"
  }, {
    no: 4,
    name: "ADD_MCP_SERVER_REFUSAL_REASON_TEAM_POLICY",
    localName: "TEAM_POLICY"
  }, {
    no: 5,
    name: "ADD_MCP_SERVER_REFUSAL_REASON_TEAM_CLIENT_PLACEMENT",
    localName: "TEAM_CLIENT_PLACEMENT"
  }, {
    no: 6,
    name: "ADD_MCP_SERVER_REFUSAL_REASON_LIMIT_REACHED",
    localName: "LIMIT_REACHED"
  }]),
  YFa = t.makeMessageType("aiserver.v1.ListMcpToolsRequest", () => [{
    no: 1,
    name: "server_identifiers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  jFa = t.makeMessageType("aiserver.v1.ListMcpToolsResponse", () => [{
    no: 1,
    name: "servers",
    kind: "message",
    T: XFa,
    repeated: !0
  }]),
  XFa = t.makeMessageType("aiserver.v1.ListMcpToolsResponse.Server", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tools",
    kind: "message",
    T: wm,
    repeated: !0
  }, {
    no: 4,
    name: "account_label",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "row_server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "served_by",
    kind: "enum",
    T: t.getEnumType(sl)
  }, {
    no: 7,
    name: "placement",
    kind: "enum",
    T: t.getEnumType(qC)
  }, {
    no: 8,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "placement_source",
    kind: "enum",
    T: t.getEnumType(qFa)
  }, {
    no: 10,
    name: "placement_probe",
    kind: "enum",
    T: t.getEnumType(VFa)
  }, {
    no: 11,
    name: "placement_probe_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "overridden_declared_placement",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "row_kind",
    kind: "enum",
    T: t.getEnumType(KFa)
  }, {
    no: 14,
    name: "viewer_can_decide",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "plugin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "plugin_db_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "marketplace_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 20,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 21,
    name: "grok_connector_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 22,
    name: "local_override",
    kind: "enum",
    T: t.getEnumType(HFa)
  }], {
    localName: "ListMcpToolsResponse_Server"
  }),
  JFa = t.makeMessageType("aiserver.v1.CallMcpToolRequest", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "args",
    kind: "message",
    T: ge
  }, {
    no: 4,
    name: "account_key",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "caller",
    kind: "enum",
    T: t.getEnumType(FFa)
  }, {
    no: 8,
    name: "device_tag",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "client_approved",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "mcp_config_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  QFa = t.makeMessageType("aiserver.v1.McpToolCallProgress", () => [{
    no: 1,
    name: "progress",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "total",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ZFa = t.makeMessageType("aiserver.v1.McpElicitationRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "requested_schema_json",
    kind: "scalar",
    T: 9
  }]),
  e5a = t.makeMessageType("aiserver.v1.NotReachableFromBackend", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(n5a)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  n5a = t.makeEnum("aiserver.v1.NotReachableFromBackend.Reason", [{
    no: 0,
    name: "REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REASON_DNS",
    localName: "DNS"
  }, {
    no: 2,
    name: "REASON_CONNECTION_REFUSED",
    localName: "CONNECTION_REFUSED"
  }, {
    no: 3,
    name: "REASON_TLS",
    localName: "TLS"
  }, {
    no: 4,
    name: "REASON_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 5,
    name: "REASON_HTTP_5XX",
    localName: "HTTP_5XX"
  }, {
    no: 6,
    name: "REASON_OTHER",
    localName: "OTHER"
  }]),
  a5a = t.makeMessageType("aiserver.v1.McpToolNeedsAuth", () => [{
    no: 1,
    name: "served_by",
    kind: "enum",
    T: t.getEnumType(sl)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  t5a = t.makeMessageType("aiserver.v1.McpToolNotRoutable", () => [{
    no: 1,
    name: "served_by",
    kind: "enum",
    T: t.getEnumType(sl)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  r5a = t.makeMessageType("aiserver.v1.McpToolNotDialed", () => [{
    no: 1,
    name: "placement",
    kind: "enum",
    T: t.getEnumType(qC)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  s5a = t.makeMessageType("aiserver.v1.CallMcpToolOutcome", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: ry,
    oneof: "outcome"
  }, {
    no: 2,
    name: "not_reachable",
    kind: "message",
    T: e5a,
    oneof: "outcome"
  }, {
    no: 3,
    name: "needs_auth",
    kind: "message",
    T: a5a,
    oneof: "outcome"
  }, {
    no: 4,
    name: "not_routable",
    kind: "message",
    T: t5a,
    oneof: "outcome"
  }, {
    no: 5,
    name: "not_dialed",
    kind: "message",
    T: r5a,
    oneof: "outcome"
  }]),
  o5a = t.makeMessageType("aiserver.v1.McpElicitationClosed", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }]),
  i5a = t.makeMessageType("aiserver.v1.CallMcpToolResponse", () => [{
    no: 1,
    name: "progress",
    kind: "message",
    T: QFa,
    oneof: "event"
  }, {
    no: 2,
    name: "elicitation_request",
    kind: "message",
    T: ZFa,
    oneof: "event"
  }, {
    no: 3,
    name: "outcome",
    kind: "message",
    T: s5a,
    oneof: "event"
  }, {
    no: 4,
    name: "elicitation_closed",
    kind: "message",
    T: o5a,
    oneof: "event"
  }]),
  l5a = t.makeMessageType("aiserver.v1.McpElicitationResponse", () => [{
    no: 1,
    name: "action",
    kind: "enum",
    T: t.getEnumType(m5a)
  }, {
    no: 2,
    name: "content",
    kind: "message",
    T: ge
  }]),
  m5a = t.makeEnum("aiserver.v1.McpElicitationResponse.Action", [{
    no: 0,
    name: "ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ACTION_ACCEPT",
    localName: "ACCEPT"
  }, {
    no: 2,
    name: "ACTION_DECLINE",
    localName: "DECLINE"
  }, {
    no: 3,
    name: "ACTION_CANCEL",
    localName: "CANCEL"
  }]),
  c5a = t.makeMessageType("aiserver.v1.RespondToMcpElicitationRequest", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "response",
    kind: "message",
    T: l5a
  }]),
  d5a = t.makeMessageType("aiserver.v1.RespondToMcpElicitationResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(u5a)
  }]),
  u5a = t.makeEnum("aiserver.v1.RespondToMcpElicitationResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_ACCEPTED",
    localName: "ACCEPTED"
  }, {
    no: 2,
    name: "STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 3,
    name: "STATUS_ALREADY_RESOLVED",
    localName: "ALREADY_RESOLVED"
  }, {
    no: 4,
    name: "STATUS_NOT_IMPLEMENTED",
    localName: "NOT_IMPLEMENTED"
  }]),
  p5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantRequest", () => [{
    no: 1,
    name: "server_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "refresh_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "client_information",
    kind: "message",
    T: gDn
  }]),
  fle = t.makeMessageType("aiserver.v1.McpToolServiceNotImplemented", () => [{
    no: 1,
    name: "method",
    kind: "scalar",
    T: 9
  }]),
  _5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse", () => [{
    no: 1,
    name: "migrated",
    kind: "message",
    T: T5a,
    oneof: "outcome"
  }, {
    no: 2,
    name: "server_copy_kept",
    kind: "message",
    T: g5a,
    oneof: "outcome"
  }, {
    no: 3,
    name: "invalid_grant",
    kind: "message",
    T: k5a,
    oneof: "outcome"
  }, {
    no: 4,
    name: "reuse_detected",
    kind: "message",
    T: v5a,
    oneof: "outcome"
  }, {
    no: 5,
    name: "provider_error",
    kind: "message",
    T: h5a,
    oneof: "outcome"
  }, {
    no: 6,
    name: "rejected_grok_row",
    kind: "message",
    T: f5a,
    oneof: "outcome"
  }, {
    no: 7,
    name: "not_implemented",
    kind: "message",
    T: fle,
    oneof: "outcome"
  }, {
    no: 8,
    name: "persist_failed",
    kind: "message",
    T: E5a,
    oneof: "outcome"
  }, {
    no: 9,
    name: "rejected_client_placed",
    kind: "message",
    T: R5a,
    oneof: "outcome"
  }]),
  T5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.Migrated", [], {
    localName: "MigrateMcpOAuthGrantResponse_Migrated"
  }),
  g5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.ServerCopyKept", [], {
    localName: "MigrateMcpOAuthGrantResponse_ServerCopyKept"
  }),
  k5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.InvalidGrant", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_InvalidGrant"
  }),
  v5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.ReuseDetected", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_ReuseDetected"
  }),
  h5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.ProviderError", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_ProviderError"
  }),
  f5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.RejectedGrokRow", [], {
    localName: "MigrateMcpOAuthGrantResponse_RejectedGrokRow"
  }),
  E5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.PersistFailed", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_PersistFailed"
  }),
  R5a = t.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.RejectedClientPlaced", [], {
    localName: "MigrateMcpOAuthGrantResponse_RejectedClientPlaced"
  }),
  S5a = t.makeMessageType("aiserver.v1.SetMcpServerPlacementRequest", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "placement",
    kind: "enum",
    T: t.getEnumType(qC)
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: t.getEnumType(WFa)
  }, {
    no: 4,
    name: "local_override",
    kind: "enum",
    T: t.getEnumType($Fa)
  }]),
  y5a = t.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse", () => [{
    no: 1,
    name: "updated",
    kind: "message",
    T: C5a,
    oneof: "outcome"
  }, {
    no: 2,
    name: "precondition_failed",
    kind: "message",
    T: I5a,
    oneof: "outcome"
  }, {
    no: 3,
    name: "rejected_declared_placement",
    kind: "message",
    T: A5a,
    oneof: "outcome"
  }, {
    no: 4,
    name: "rejected_grok_row",
    kind: "message",
    T: N5a,
    oneof: "outcome"
  }, {
    no: 5,
    name: "not_implemented",
    kind: "message",
    T: fle,
    oneof: "outcome"
  }]),
  C5a = t.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.Updated", () => [{
    no: 1,
    name: "placement",
    kind: "enum",
    T: t.getEnumType(qC)
  }], {
    localName: "SetMcpServerPlacementResponse_Updated"
  }),
  I5a = t.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.PreconditionFailed", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "SetMcpServerPlacementResponse_PreconditionFailed"
  }),
  A5a = t.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.RejectedDeclaredPlacement", [], {
    localName: "SetMcpServerPlacementResponse_RejectedDeclaredPlacement"
  }),
  N5a = t.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.RejectedGrokRow", [], {
    localName: "SetMcpServerPlacementResponse_RejectedGrokRow"
  }),
  M5a = t.makeMessageType("aiserver.v1.AddMcpServerRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "server_config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(HC)
  }]),
  Ele = t.makeMessageType("aiserver.v1.AddMcpServerRefused", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(zFa)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "existing_server_name",
    kind: "scalar",
    T: 9
  }]),
  O5a = t.makeMessageType("aiserver.v1.AddMcpServerAdded", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  P5a = t.makeMessageType("aiserver.v1.AddMcpServerResponse", () => [{
    no: 1,
    name: "added",
    kind: "message",
    T: O5a,
    oneof: "result"
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: Ele,
    oneof: "result"
  }]),
  b5a = t.makeMessageType("aiserver.v1.UpdateMcpServerRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "server_config_json",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(HC)
  }]),
  D5a = t.makeMessageType("aiserver.v1.UpdateMcpServerUpdated", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "signed_out",
    kind: "scalar",
    T: 8
  }]),
  U5a = t.makeMessageType("aiserver.v1.UpdateMcpServerResponse", () => [{
    no: 1,
    name: "updated",
    kind: "message",
    T: D5a,
    oneof: "result"
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: Ele,
    oneof: "result"
  }]),
  w5a = t.makeMessageType("aiserver.v1.DeleteMcpServerRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(HC)
  }]),
  L5a = t.makeMessageType("aiserver.v1.DeleteMcpServerResponse", () => [{
    no: 1,
    name: "signed_out",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "sign_in_kept_for",
    kind: "scalar",
    T: 9
  }]),
  G5a = t.makeMessageType("aiserver.v1.SetMcpServerEnabledRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(HC)
  }]),
  x5a = t.makeMessageType("aiserver.v1.SetMcpServerEnabledResponse", []),
  B5a = {
    typeName: "aiserver.v1.McpToolService",
    methods: {
      listMcpTools: {
        name: "ListMcpTools",
        I: YFa,
        O: jFa,
        kind: c.Unary
      },
      callMcpTool: {
        name: "CallMcpTool",
        I: JFa,
        O: i5a,
        kind: c.ServerStreaming
      },
      respondToMcpElicitation: {
        name: "RespondToMcpElicitation",
        I: c5a,
        O: d5a,
        kind: c.Unary
      },
      migrateMcpOAuthGrant: {
        name: "MigrateMcpOAuthGrant",
        I: p5a,
        O: _5a,
        kind: c.Unary
      },
      setMcpServerPlacement: {
        name: "SetMcpServerPlacement",
        I: S5a,
        O: y5a,
        kind: c.Unary
      },
      addMcpServer: {
        name: "AddMcpServer",
        I: M5a,
        O: P5a,
        kind: c.Unary
      },
      updateMcpServer: {
        name: "UpdateMcpServer",
        I: b5a,
        O: U5a,
        kind: c.Unary
      },
      deleteMcpServer: {
        name: "DeleteMcpServer",
        I: w5a,
        O: L5a,
        kind: c.Unary
      },
      setMcpServerEnabled: {
        name: "SetMcpServerEnabled",
        I: G5a,
        O: x5a,
        kind: c.Unary
      }
    }
  };
T(), T();
var F5a = t.makeMessageType("aiserver.v1.GetPublicIpRequest", []),
  q5a = t.makeMessageType("aiserver.v1.GetPublicIpResponse", () => [{
    no: 1,
    name: "ip",
    kind: "scalar",
    T: 9
  }]),
  H5a = t.makeMessageType("aiserver.v1.IsConnectedRequest", []),
  V5a = t.makeMessageType("aiserver.v1.IsConnectedResponse", []),
  W5a = {
    typeName: "aiserver.v1.NetworkService",
    methods: {
      getPublicIp: {
        name: "GetPublicIp",
        I: F5a,
        O: q5a,
        kind: c.Unary
      },
      isConnected: {
        name: "IsConnected",
        I: H5a,
        O: V5a,
        kind: c.Unary
      }
    }
  };
T(), T();
var Rle = t.makeEnum("aiserver.v1.OnboardingChecklistSurface", [{
    no: 0,
    name: "ONBOARDING_CHECKLIST_SURFACE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ONBOARDING_CHECKLIST_SURFACE_WEB",
    localName: "WEB"
  }, {
    no: 2,
    name: "ONBOARDING_CHECKLIST_SURFACE_GLASS",
    localName: "GLASS"
  }, {
    no: 3,
    name: "ONBOARDING_CHECKLIST_SURFACE_IDE",
    localName: "IDE"
  }, {
    no: 4,
    name: "ONBOARDING_CHECKLIST_SURFACE_CLI",
    localName: "CLI"
  }, {
    no: 5,
    name: "ONBOARDING_CHECKLIST_SURFACE_MOBILE",
    localName: "MOBILE"
  }]),
  K5a = t.makeEnum("aiserver.v1.OnboardingChecklistItemStatus", [{
    no: 0,
    name: "ONBOARDING_CHECKLIST_ITEM_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ONBOARDING_CHECKLIST_ITEM_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "ONBOARDING_CHECKLIST_ITEM_STATUS_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 3,
    name: "ONBOARDING_CHECKLIST_ITEM_STATUS_DISMISSED",
    localName: "DISMISSED"
  }]),
  $5a = t.makeEnum("aiserver.v1.OnboardingChecklistAudience", [{
    no: 0,
    name: "ONBOARDING_CHECKLIST_AUDIENCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ONBOARDING_CHECKLIST_AUDIENCE_EVERYONE",
    localName: "EVERYONE"
  }, {
    no: 2,
    name: "ONBOARDING_CHECKLIST_AUDIENCE_TEAM_ADMIN",
    localName: "TEAM_ADMIN"
  }]),
  z5a = t.makeMessageType("aiserver.v1.OnboardingChecklistItem", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "subtitle",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Rle)
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: t.getEnumType(K5a)
  }]),
  Y5a = t.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Rle)
  }, {
    no: 2,
    name: "audience",
    kind: "enum",
    T: t.getEnumType($5a)
  }]),
  j5a = t.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsResponse", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: z5a,
    repeated: !0
  }]),
  X5a = t.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  J5a = t.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemResponse", []),
  Q5a = t.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  Z5a = t.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemResponse", []),
  e4a = {
    typeName: "aiserver.v1.OnboardingChecklistService",
    methods: {
      listOnboardingChecklistItems: {
        name: "ListOnboardingChecklistItems",
        I: Y5a,
        O: j5a,
        kind: c.Unary
      },
      completeOnboardingChecklistItem: {
        name: "CompleteOnboardingChecklistItem",
        I: X5a,
        O: J5a,
        kind: c.Unary
      },
      dismissOnboardingChecklistItem: {
        name: "DismissOnboardingChecklistItem",
        I: Q5a,
        O: Z5a,
        kind: c.Unary
      }
    }
  };
T(), T();
var n4a = t.makeMessageType("aiserver.v1.ReportAgentSnapshotRequest", () => [{
    no: 1,
    name: "agent_request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "initial_file_snapshots",
    kind: "message",
    T: Sle,
    repeated: !0
  }, {
    no: 3,
    name: "file_snapshots",
    kind: "message",
    T: Sle,
    repeated: !0
  }, {
    no: 4,
    name: "too_big_files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 11,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "snapshot_date_unix_milliseconds",
    kind: "scalar",
    T: 1
  }]),
  Sle = t.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot", () => [{
    no: 1,
    name: "fs_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_size_bytes",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "num_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(a4a)
  }, {
    no: 5,
    name: "diff_timed_out",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "git_info",
    kind: "message",
    T: r4a
  }, {
    no: 6,
    name: "diff_changes",
    kind: "message",
    T: t4a,
    repeated: !0
  }, {
    no: 7,
    name: "original_file_contents",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  a4a = t.makeEnum("aiserver.v1.RequestTrackingFileSnapshot.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_ADDED",
    localName: "ADDED"
  }, {
    no: 2,
    name: "KIND_DELETED",
    localName: "DELETED"
  }, {
    no: 3,
    name: "KIND_MODIFIED",
    localName: "MODIFIED"
  }]),
  t4a = t.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot.DiffChange", () => [{
    no: 1,
    name: "original_start_line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "original_end_line_number_exclusive_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "modified_start_line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "modified_end_line_number_exclusive_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "tokenized_added_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 5,
    name: "added_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "RequestTrackingFileSnapshot_DiffChange"
  }),
  r4a = t.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo", () => [{
    no: 1,
    name: "git_info",
    kind: "message",
    T: s4a,
    oneof: "info"
  }, {
    no: 2,
    name: "no_repo_found",
    kind: "scalar",
    T: 8,
    oneof: "info"
  }]),
  s4a = t.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo.GitInfo", () => [{
    no: 1,
    name: "git_root",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "branch",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }], {
    localName: "RequestTrackingFileGitInfo_GitInfo"
  }),
  o4a = t.makeMessageType("aiserver.v1.ReportAgentSnapshotResponse", []),
  i4a = t.makeMessageType("aiserver.v1.OnlineMetricsConfig", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "max_requests_tracked",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "max_requests_tracked_mb",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "max_request_retention_seconds",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "send_original_file_contents_for_initial_snapshot",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "send_full_added_lines_in_diff_changes",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "num_commits_tracked",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "time_intervals_tracked_minutes",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 9,
    name: "too_big_file_size_bytes",
    kind: "scalar",
    T: 5
  }]),
  l4a = {
    typeName: "aiserver.v1.OnlineMetricsService",
    methods: {
      reportAgentSnapshot: {
        name: "ReportAgentSnapshot",
        I: n4a,
        O: o4a,
        kind: c.Unary
      }
    }
  };
T(), T();