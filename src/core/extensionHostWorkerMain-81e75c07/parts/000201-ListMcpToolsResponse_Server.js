ListMcpToolsResponse_Server = proto3.makeMessageType("aiserver.v1.ListMcpToolsResponse.Server", () => [{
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
    T: McpToolDefinition,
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
    T: proto3.getEnumType(McpServedBy)
  }, {
    no: 7,
    name: "placement",
    kind: "enum",
    T: proto3.getEnumType(McpPlacement)
  }, {
    no: 8,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "placement_source",
    kind: "enum",
    T: proto3.getEnumType(McpPlacementSource)
  }, {
    no: 10,
    name: "placement_probe",
    kind: "enum",
    T: proto3.getEnumType(McpPlacementProbe)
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
    T: proto3.getEnumType(McpRowKind)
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
    T: proto3.getEnumType(McpLocalOverride)
  }], {
    localName: "ListMcpToolsResponse_Server"
  }),
  CallMcpToolRequest = proto3.makeMessageType("aiserver.v1.CallMcpToolRequest", () => [{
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
    T: Struct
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
    T: proto3.getEnumType(McpToolCaller)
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
  McpToolCallProgress = proto3.makeMessageType("aiserver.v1.McpToolCallProgress", () => [{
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
  McpElicitationRequest2 = proto3.makeMessageType("aiserver.v1.McpElicitationRequest", () => [{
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
  NotReachableFromBackend = proto3.makeMessageType("aiserver.v1.NotReachableFromBackend", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(NotReachableFromBackend_Reason)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  NotReachableFromBackend_Reason = proto3.makeEnum("aiserver.v1.NotReachableFromBackend.Reason", [{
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
  McpToolNeedsAuth = proto3.makeMessageType("aiserver.v1.McpToolNeedsAuth", () => [{
    no: 1,
    name: "served_by",
    kind: "enum",
    T: proto3.getEnumType(McpServedBy)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  McpToolNotRoutable = proto3.makeMessageType("aiserver.v1.McpToolNotRoutable", () => [{
    no: 1,
    name: "served_by",
    kind: "enum",
    T: proto3.getEnumType(McpServedBy)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  McpToolNotDialed = proto3.makeMessageType("aiserver.v1.McpToolNotDialed", () => [{
    no: 1,
    name: "placement",
    kind: "enum",
    T: proto3.getEnumType(McpPlacement)
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  CallMcpToolOutcome = proto3.makeMessageType("aiserver.v1.CallMcpToolOutcome", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: McpResult,
    oneof: "outcome"
  }, {
    no: 2,
    name: "not_reachable",
    kind: "message",
    T: NotReachableFromBackend,
    oneof: "outcome"
  }, {
    no: 3,
    name: "needs_auth",
    kind: "message",
    T: McpToolNeedsAuth,
    oneof: "outcome"
  }, {
    no: 4,
    name: "not_routable",
    kind: "message",
    T: McpToolNotRoutable,
    oneof: "outcome"
  }, {
    no: 5,
    name: "not_dialed",
    kind: "message",
    T: McpToolNotDialed,
    oneof: "outcome"
  }]),
  McpElicitationClosed = proto3.makeMessageType("aiserver.v1.McpElicitationClosed", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }]),
  CallMcpToolResponse = proto3.makeMessageType("aiserver.v1.CallMcpToolResponse", () => [{
    no: 1,
    name: "progress",
    kind: "message",
    T: McpToolCallProgress,
    oneof: "event"
  }, {
    no: 2,
    name: "elicitation_request",
    kind: "message",
    T: McpElicitationRequest2,
    oneof: "event"
  }, {
    no: 3,
    name: "outcome",
    kind: "message",
    T: CallMcpToolOutcome,
    oneof: "event"
  }, {
    no: 4,
    name: "elicitation_closed",
    kind: "message",
    T: McpElicitationClosed,
    oneof: "event"
  }]),
  McpElicitationResponse2 = proto3.makeMessageType("aiserver.v1.McpElicitationResponse", () => [{
    no: 1,
    name: "action",
    kind: "enum",
    T: proto3.getEnumType(McpElicitationResponse_Action2)
  }, {
    no: 2,
    name: "content",
    kind: "message",
    T: Struct
  }]),
  McpElicitationResponse_Action2 = proto3.makeEnum("aiserver.v1.McpElicitationResponse.Action", [{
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
  RespondToMcpElicitationRequest = proto3.makeMessageType("aiserver.v1.RespondToMcpElicitationRequest", () => [{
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
    T: McpElicitationResponse2
  }]),
  RespondToMcpElicitationResponse = proto3.makeMessageType("aiserver.v1.RespondToMcpElicitationResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(RespondToMcpElicitationResponse_Status)
  }]),
  RespondToMcpElicitationResponse_Status = proto3.makeEnum("aiserver.v1.RespondToMcpElicitationResponse.Status", [{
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
  MigrateMcpOAuthGrantRequest = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantRequest", () => [{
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
    T: McpOAuthStoredClientInfo
  }]),
  McpToolServiceNotImplemented = proto3.makeMessageType("aiserver.v1.McpToolServiceNotImplemented", () => [{
    no: 1,
    name: "method",
    kind: "scalar",
    T: 9
  }]),
  MigrateMcpOAuthGrantResponse = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse", () => [{
    no: 1,
    name: "migrated",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_Migrated,
    oneof: "outcome"
  }, {
    no: 2,
    name: "server_copy_kept",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_ServerCopyKept,
    oneof: "outcome"
  }, {
    no: 3,
    name: "invalid_grant",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_InvalidGrant,
    oneof: "outcome"
  }, {
    no: 4,
    name: "reuse_detected",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_ReuseDetected,
    oneof: "outcome"
  }, {
    no: 5,
    name: "provider_error",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_ProviderError,
    oneof: "outcome"
  }, {
    no: 6,
    name: "rejected_grok_row",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_RejectedGrokRow,
    oneof: "outcome"
  }, {
    no: 7,
    name: "not_implemented",
    kind: "message",
    T: McpToolServiceNotImplemented,
    oneof: "outcome"
  }, {
    no: 8,
    name: "persist_failed",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_PersistFailed,
    oneof: "outcome"
  }, {
    no: 9,
    name: "rejected_client_placed",
    kind: "message",
    T: MigrateMcpOAuthGrantResponse_RejectedClientPlaced,
    oneof: "outcome"
  }]),
  MigrateMcpOAuthGrantResponse_Migrated = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.Migrated", [], {
    localName: "MigrateMcpOAuthGrantResponse_Migrated"
  }),
  MigrateMcpOAuthGrantResponse_ServerCopyKept = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.ServerCopyKept", [], {
    localName: "MigrateMcpOAuthGrantResponse_ServerCopyKept"
  }),
  MigrateMcpOAuthGrantResponse_InvalidGrant = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.InvalidGrant", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_InvalidGrant"
  }),
  MigrateMcpOAuthGrantResponse_ReuseDetected = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.ReuseDetected", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_ReuseDetected"
  }),
  MigrateMcpOAuthGrantResponse_ProviderError = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.ProviderError", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_ProviderError"
  }),
  MigrateMcpOAuthGrantResponse_RejectedGrokRow = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.RejectedGrokRow", [], {
    localName: "MigrateMcpOAuthGrantResponse_RejectedGrokRow"
  }),
  MigrateMcpOAuthGrantResponse_PersistFailed = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.PersistFailed", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "MigrateMcpOAuthGrantResponse_PersistFailed"
  }),
  MigrateMcpOAuthGrantResponse_RejectedClientPlaced = proto3.makeMessageType("aiserver.v1.MigrateMcpOAuthGrantResponse.RejectedClientPlaced", [], {
    localName: "MigrateMcpOAuthGrantResponse_RejectedClientPlaced"
  }),
  SetMcpServerPlacementRequest = proto3.makeMessageType("aiserver.v1.SetMcpServerPlacementRequest", () => [{
    no: 1,
    name: "server_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "placement",
    kind: "enum",
    T: proto3.getEnumType(McpPlacement)
  }, {
    no: 3,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(McpPlacementRequestSource)
  }, {
    no: 4,
    name: "local_override",
    kind: "enum",
    T: proto3.getEnumType(McpLocalOverrideChange)
  }]),
  SetMcpServerPlacementResponse = proto3.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse", () => [{
    no: 1,
    name: "updated",
    kind: "message",
    T: SetMcpServerPlacementResponse_Updated,
    oneof: "outcome"
  }, {
    no: 2,
    name: "precondition_failed",
    kind: "message",
    T: SetMcpServerPlacementResponse_PreconditionFailed,
    oneof: "outcome"
  }, {
    no: 3,
    name: "rejected_declared_placement",
    kind: "message",
    T: SetMcpServerPlacementResponse_RejectedDeclaredPlacement,
    oneof: "outcome"
  }, {
    no: 4,
    name: "rejected_grok_row",
    kind: "message",
    T: SetMcpServerPlacementResponse_RejectedGrokRow,
    oneof: "outcome"
  }, {
    no: 5,
    name: "not_implemented",
    kind: "message",
    T: McpToolServiceNotImplemented,
    oneof: "outcome"
  }]),
  SetMcpServerPlacementResponse_Updated = proto3.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.Updated", () => [{
    no: 1,
    name: "placement",
    kind: "enum",
    T: proto3.getEnumType(McpPlacement)
  }], {
    localName: "SetMcpServerPlacementResponse_Updated"
  }),
  SetMcpServerPlacementResponse_PreconditionFailed = proto3.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.PreconditionFailed", () => [{
    no: 1,
    name: "detail",
    kind: "scalar",
    T: 9
  }], {
    localName: "SetMcpServerPlacementResponse_PreconditionFailed"
  }),
  SetMcpServerPlacementResponse_RejectedDeclaredPlacement = proto3.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.RejectedDeclaredPlacement", [], {
    localName: "SetMcpServerPlacementResponse_RejectedDeclaredPlacement"
  }),
  SetMcpServerPlacementResponse_RejectedGrokRow = proto3.makeMessageType("aiserver.v1.SetMcpServerPlacementResponse.RejectedGrokRow", [], {
    localName: "SetMcpServerPlacementResponse_RejectedGrokRow"
  }),
  AddMcpServerRequest = proto3.makeMessageType("aiserver.v1.AddMcpServerRequest", () => [{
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
    T: proto3.getEnumType(AddMcpServerSurface)
  }]),
  AddMcpServerRefused = proto3.makeMessageType("aiserver.v1.AddMcpServerRefused", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(AddMcpServerRefusalReason)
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
  AddMcpServerAdded = proto3.makeMessageType("aiserver.v1.AddMcpServerAdded", () => [{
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
  AddMcpServerResponse = proto3.makeMessageType("aiserver.v1.AddMcpServerResponse", () => [{
    no: 1,
    name: "added",
    kind: "message",
    T: AddMcpServerAdded,
    oneof: "result"
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: AddMcpServerRefused,
    oneof: "result"
  }]),
  UpdateMcpServerRequest = proto3.makeMessageType("aiserver.v1.UpdateMcpServerRequest", () => [{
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
    T: proto3.getEnumType(AddMcpServerSurface)
  }]),
  UpdateMcpServerUpdated = proto3.makeMessageType("aiserver.v1.UpdateMcpServerUpdated", () => [{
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
  UpdateMcpServerResponse = proto3.makeMessageType("aiserver.v1.UpdateMcpServerResponse", () => [{
    no: 1,
    name: "updated",
    kind: "message",
    T: UpdateMcpServerUpdated,
    oneof: "result"
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: AddMcpServerRefused,
    oneof: "result"
  }]),
  DeleteMcpServerRequest = proto3.makeMessageType("aiserver.v1.DeleteMcpServerRequest", () => [{
    no: 1,
    name: "server_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "surface",
    kind: "enum",
    T: proto3.getEnumType(AddMcpServerSurface)
  }]),
  DeleteMcpServerResponse = proto3.makeMessageType("aiserver.v1.DeleteMcpServerResponse", () => [{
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
  SetMcpServerEnabledRequest = proto3.makeMessageType("aiserver.v1.SetMcpServerEnabledRequest", () => [{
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
    T: proto3.getEnumType(AddMcpServerSurface)
  }]),
  SetMcpServerEnabledResponse = proto3.makeMessageType("aiserver.v1.SetMcpServerEnabledResponse", []),
  McpToolService = {
    typeName: "aiserver.v1.McpToolService",
    methods: {
      listMcpTools: {
        name: "ListMcpTools",
        I: ListMcpToolsRequest,
        O: ListMcpToolsResponse,
        kind: MethodKind.Unary
      },
      callMcpTool: {
        name: "CallMcpTool",
        I: CallMcpToolRequest,
        O: CallMcpToolResponse,
        kind: MethodKind.ServerStreaming
      },
      respondToMcpElicitation: {
        name: "RespondToMcpElicitation",
        I: RespondToMcpElicitationRequest,
        O: RespondToMcpElicitationResponse,
        kind: MethodKind.Unary
      },
      migrateMcpOAuthGrant: {
        name: "MigrateMcpOAuthGrant",
        I: MigrateMcpOAuthGrantRequest,
        O: MigrateMcpOAuthGrantResponse,
        kind: MethodKind.Unary
      },
      setMcpServerPlacement: {
        name: "SetMcpServerPlacement",
        I: SetMcpServerPlacementRequest,
        O: SetMcpServerPlacementResponse,
        kind: MethodKind.Unary
      },
      addMcpServer: {
        name: "AddMcpServer",
        I: AddMcpServerRequest,
        O: AddMcpServerResponse,
        kind: MethodKind.Unary
      },
      updateMcpServer: {
        name: "UpdateMcpServer",
        I: UpdateMcpServerRequest,
        O: UpdateMcpServerResponse,
        kind: MethodKind.Unary
      },
      deleteMcpServer: {
        name: "DeleteMcpServer",
        I: DeleteMcpServerRequest,
        O: DeleteMcpServerResponse,
        kind: MethodKind.Unary
      },
      setMcpServerEnabled: {
        name: "SetMcpServerEnabled",
        I: SetMcpServerEnabledRequest,
        O: SetMcpServerEnabledResponse,
        kind: MethodKind.Unary
      }
    }
  },
  GetPublicIpRequest = proto3.makeMessageType("aiserver.v1.GetPublicIpRequest", []),
  GetPublicIpResponse = proto3.makeMessageType("aiserver.v1.GetPublicIpResponse", () => [{
    no: 1,
    name: "ip",
    kind: "scalar",
    T: 9
  }]),
  IsConnectedRequest = proto3.makeMessageType("aiserver.v1.IsConnectedRequest", []),
  IsConnectedResponse = proto3.makeMessageType("aiserver.v1.IsConnectedResponse", []),
  NetworkService = {
    typeName: "aiserver.v1.NetworkService",
    methods: {
      getPublicIp: {
        name: "GetPublicIp",
        I: GetPublicIpRequest,
        O: GetPublicIpResponse,
        kind: MethodKind.Unary
      },
      isConnected: {
        name: "IsConnected",
        I: IsConnectedRequest,
        O: IsConnectedResponse,
        kind: MethodKind.Unary
      }
    }
  },
  OnboardingChecklistSurface = proto3.makeEnum("aiserver.v1.OnboardingChecklistSurface", [{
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
  OnboardingChecklistItemStatus = proto3.makeEnum("aiserver.v1.OnboardingChecklistItemStatus", [{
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
  OnboardingChecklistAudience = proto3.makeEnum("aiserver.v1.OnboardingChecklistAudience", [{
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
  OnboardingChecklistItem = proto3.makeMessageType("aiserver.v1.OnboardingChecklistItem", () => [{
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
    T: proto3.getEnumType(OnboardingChecklistSurface)
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(OnboardingChecklistItemStatus)
  }]),
  ListOnboardingChecklistItemsRequest = proto3.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: proto3.getEnumType(OnboardingChecklistSurface)
  }, {
    no: 2,
    name: "audience",
    kind: "enum",
    T: proto3.getEnumType(OnboardingChecklistAudience)
  }]),
  ListOnboardingChecklistItemsResponse = proto3.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsResponse", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: OnboardingChecklistItem,
    repeated: !0
  }]),
  CompleteOnboardingChecklistItemRequest = proto3.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  CompleteOnboardingChecklistItemResponse = proto3.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemResponse", []),
  DismissOnboardingChecklistItemRequest = proto3.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  DismissOnboardingChecklistItemResponse = proto3.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemResponse", []),
  OnboardingChecklistService = {
    typeName: "aiserver.v1.OnboardingChecklistService",
    methods: {
      listOnboardingChecklistItems: {
        name: "ListOnboardingChecklistItems",
        I: ListOnboardingChecklistItemsRequest,
        O: ListOnboardingChecklistItemsResponse,
        kind: MethodKind.Unary
      },
      completeOnboardingChecklistItem: {
        name: "CompleteOnboardingChecklistItem",
        I: CompleteOnboardingChecklistItemRequest,
        O: CompleteOnboardingChecklistItemResponse,
        kind: MethodKind.Unary
      },
      dismissOnboardingChecklistItem: {
        name: "DismissOnboardingChecklistItem",
        I: DismissOnboardingChecklistItemRequest,
        O: DismissOnboardingChecklistItemResponse,
        kind: MethodKind.Unary
      }
    }
  },
  ReportAgentSnapshotRequest = proto3.makeMessageType("aiserver.v1.ReportAgentSnapshotRequest", () => [{
    no: 1,
    name: "agent_request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "initial_file_snapshots",
    kind: "message",
    T: RequestTrackingFileSnapshot,
    repeated: !0
  }, {
    no: 3,
    name: "file_snapshots",
    kind: "message",
    T: RequestTrackingFileSnapshot,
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
  RequestTrackingFileSnapshot = proto3.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot", () => [{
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
    T: proto3.getEnumType(RequestTrackingFileSnapshot_Kind)
  }, {
    no: 5,
    name: "diff_timed_out",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "git_info",
    kind: "message",
    T: RequestTrackingFileGitInfo
  }, {
    no: 6,
    name: "diff_changes",
    kind: "message",
    T: RequestTrackingFileSnapshot_DiffChange,
    repeated: !0
  }, {
    no: 7,
    name: "original_file_contents",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RequestTrackingFileSnapshot_Kind = proto3.makeEnum("aiserver.v1.RequestTrackingFileSnapshot.Kind", [{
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
  RequestTrackingFileSnapshot_DiffChange = proto3.makeMessageType("aiserver.v1.RequestTrackingFileSnapshot.DiffChange", () => [{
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
  RequestTrackingFileGitInfo = proto3.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo", () => [{
    no: 1,
    name: "git_info",
    kind: "message",
    T: RequestTrackingFileGitInfo_GitInfo,
    oneof: "info"
  }, {
    no: 2,
    name: "no_repo_found",
    kind: "scalar",
    T: 8,
    oneof: "info"
  }]),
  RequestTrackingFileGitInfo_GitInfo = proto3.makeMessageType("aiserver.v1.RequestTrackingFileGitInfo.GitInfo", () => [{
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
  ReportAgentSnapshotResponse = proto3.makeMessageType("aiserver.v1.ReportAgentSnapshotResponse", []),
  OnlineMetricsConfig = proto3.makeMessageType("aiserver.v1.OnlineMetricsConfig", () => [{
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
  OnlineMetricsService = {
    typeName: "aiserver.v1.OnlineMetricsService",
    methods: {
      reportAgentSnapshot: {
        name: "ReportAgentSnapshot",
        I: ReportAgentSnapshotRequest,
        O: ReportAgentSnapshotResponse,
        kind: MethodKind.Unary
      }
    }
  },
  PrivateInferenceInvocationStatus = proto3.makeEnum("aiserver.v1.PrivateInferenceInvocationStatus", [{
    no: 0,
    name: "PRIVATE_INFERENCE_INVOCATION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVATE_INFERENCE_INVOCATION_STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "PRIVATE_INFERENCE_INVOCATION_STATUS_ABORTED",
    localName: "ABORTED"
  }, {
    no: 3,
    name: "PRIVATE_INFERENCE_INVOCATION_STATUS_ERRORED",
    localName: "ERRORED"
  }]),
  AdmitRunRequest = proto3.makeMessageType("aiserver.v1.AdmitRunRequest", () => [{
    no: 1,
    name: "model_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "client_turn_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "prompt_model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "prompt_model",
    kind: "message",
    T: InferenceRequestedModel,
    opt: !0
  }]),
  AdmitRunResponse = proto3.makeMessageType("aiserver.v1.AdmitRunResponse", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt_model_metadata",
    kind: "message",
    T: RunInferencePromptModelMetadata
  }]),
  ReportPrivateInferenceUsageRequest = proto3.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageRequest", () => [{
    no: 1,
    name: "invocations",
    kind: "message",
    T: PrivateInferenceInvocationUsage,
    repeated: !0
  }, {
    no: 2,
    name: "turns",
    kind: "message",
    T: PrivateInferenceTurnOutcome,
    repeated: !0
  }]),
  PrivateInferenceTurnOutcome = proto3.makeMessageType("aiserver.v1.PrivateInferenceTurnOutcome", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "finished_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 3,
    name: "invocation_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "model_output_delivered",
    kind: "scalar",
    T: 8
  }]),
  ReportPrivateInferenceUsageResponse = proto3.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageResponse", []),
  PrivateInferenceInvocationUsage = proto3.makeMessageType("aiserver.v1.PrivateInferenceInvocationUsage", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "observed_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(PrivateInferenceInvocationStatus)
  }, {
    no: 6,
    name: "inference_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "header_usage",
    kind: "message",
    T: PrivateInferenceHeaderUsage
  }, {
    no: 10,
    name: "openai_chat_completions",
    kind: "message",
    T: OpenAIChatCompletionsUsage,
    oneof: "usage"
  }, {
    no: 11,
    name: "openai_responses",
    kind: "message",
    T: OpenAIResponsesUsage,
    oneof: "usage"
  }, {
    no: 12,
    name: "anthropic_messages",
    kind: "message",
    T: AnthropicMessagesUsage,
    oneof: "usage"
  }, {
    no: 13,
    name: "bedrock_converse",
    kind: "message",
    T: BedrockConverseUsage,
    oneof: "usage"
  }]),
  PrivateInferenceHeaderUsage = proto3.makeMessageType("aiserver.v1.PrivateInferenceHeaderUsage", () => [{
    no: 1,
    name: "prompt_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "cached_prompt_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  OpenAIChatCompletionsUsage = proto3.makeMessageType("aiserver.v1.OpenAIChatCompletionsUsage", () => [{
    no: 1,
    name: "prompt_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "completion_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "prompt_tokens_details",
    kind: "message",
    T: OpenAIPromptTokensDetails
  }, {
    no: 4,
    name: "completion_tokens_details",
    kind: "message",
    T: OpenAICompletionTokensDetails
  }, {
    no: 5,
    name: "input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "output_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "cache_read_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "cache_creation_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  OpenAIPromptTokensDetails = proto3.makeMessageType("aiserver.v1.OpenAIPromptTokensDetails", () => [{
    no: 1,
    name: "cached_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "cache_write_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  OpenAICompletionTokensDetails = proto3.makeMessageType("aiserver.v1.OpenAICompletionTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  OpenAIResponsesUsage = proto3.makeMessageType("aiserver.v1.OpenAIResponsesUsage", () => [{
    no: 1,
    name: "input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "output_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "input_tokens_details",
    kind: "message",
    T: OpenAIInputTokensDetails
  }, {
    no: 4,
    name: "output_tokens_details",
    kind: "message",
    T: OpenAIOutputTokensDetails
  }]),
  OpenAIInputTokensDetails = proto3.makeMessageType("aiserver.v1.OpenAIInputTokensDetails", () => [{
    no: 1,
    name: "cached_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "cache_write_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  OpenAIOutputTokensDetails = proto3.makeMessageType("aiserver.v1.OpenAIOutputTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  AnthropicMessagesUsage = proto3.makeMessageType("aiserver.v1.AnthropicMessagesUsage", () => [{
    no: 1,
    name: "initial",
    kind: "message",
    T: AnthropicUsage
  }, {
    no: 2,
    name: "final",
    kind: "message",
    T: AnthropicUsage
  }]),
  AnthropicUsage = proto3.makeMessageType("aiserver.v1.AnthropicUsage", () => [{
    no: 1,
    name: "input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "output_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "cache_creation_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "cache_read_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "iterations",
    kind: "message",
    T: AnthropicUsageIteration,
    repeated: !0
  }, {
    no: 6,
    name: "cache_creation",
    kind: "message",
    T: AnthropicCacheCreationUsage
  }]),
  AnthropicUsageIteration = proto3.makeMessageType("aiserver.v1.AnthropicUsageIteration", () => [{
    no: 1,
    name: "type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "output_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "cache_creation_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "cache_read_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "cache_creation",
    kind: "message",
    T: AnthropicCacheCreationUsage
  }])