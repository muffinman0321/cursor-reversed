GkwConnectorStatus = proto3.makeEnum("aiserver.v1.GkwConnectorStatus", [{
    no: 0,
    name: "GKW_CONNECTOR_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GKW_CONNECTOR_STATUS_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "GKW_CONNECTOR_STATUS_DISABLED",
    localName: "DISABLED"
  }]),
  GkwSyncKind = proto3.makeEnum("aiserver.v1.GkwSyncKind", [{
    no: 0,
    name: "GKW_SYNC_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GKW_SYNC_KIND_FULL",
    localName: "FULL"
  }, {
    no: 2,
    name: "GKW_SYNC_KIND_INCREMENTAL",
    localName: "INCREMENTAL"
  }]),
  GkwSyncState = proto3.makeEnum("aiserver.v1.GkwSyncState", [{
    no: 0,
    name: "GKW_SYNC_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GKW_SYNC_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "GKW_SYNC_STATE_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 3,
    name: "GKW_SYNC_STATE_FAILED",
    localName: "FAILED"
  }]),
  GkwConnectorRow = proto3.makeMessageType("aiserver.v1.GkwConnectorRow", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "connected",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "provider_account_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "first_indexed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 7,
    name: "indexed_through_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GkwConnectorStatus)
  }]),
  ListGkwConnectorsRequest = proto3.makeMessageType("aiserver.v1.ListGkwConnectorsRequest", []),
  ListGkwConnectorsResponse = proto3.makeMessageType("aiserver.v1.ListGkwConnectorsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: GkwConnectorRow,
    repeated: !0
  }]),
  GetGkwConnectorAuthUrlRequest = proto3.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  GetGkwConnectorAuthUrlResponse = proto3.makeMessageType("aiserver.v1.GetGkwConnectorAuthUrlResponse", () => [{
    no: 1,
    name: "auth_url",
    kind: "scalar",
    T: 9
  }]),
  ConnectGkwConnectorCallbackRequest = proto3.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackRequest", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }]),
  ConnectGkwConnectorCallbackResponse = proto3.makeMessageType("aiserver.v1.ConnectGkwConnectorCallbackResponse", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provider_account_email",
    kind: "scalar",
    T: 9
  }]),
  SetGkwConnectorStatusRequest = proto3.makeMessageType("aiserver.v1.SetGkwConnectorStatusRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GkwConnectorStatus)
  }]),
  SetGkwConnectorStatusResponse = proto3.makeMessageType("aiserver.v1.SetGkwConnectorStatusResponse", () => [{
    no: 1,
    name: "connector",
    kind: "message",
    T: GkwConnectorRow
  }]),
  DisconnectGkwConnectorRequest = proto3.makeMessageType("aiserver.v1.DisconnectGkwConnectorRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }]),
  DisconnectGkwConnectorResponse = proto3.makeMessageType("aiserver.v1.DisconnectGkwConnectorResponse", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "disconnected",
    kind: "scalar",
    T: 8
  }]),
  GetGkwConnectorStatsRequest = proto3.makeMessageType("aiserver.v1.GetGkwConnectorStatsRequest", []),
  GkwConnectorStats = proto3.makeMessageType("aiserver.v1.GkwConnectorStats", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "live_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "stored_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "skipped_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "deleted_documents",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "content_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "quota_capped_live",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "quota_capped_limit",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "quota_global_live",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "quota_global_limit",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "feed_count",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "first_indexed_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "indexed_through_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 15,
    name: "mime_counts",
    kind: "message",
    T: GkwConnectorMimeCount,
    repeated: !0
  }, {
    no: 16,
    name: "other_mime_live_count",
    kind: "scalar",
    T: 3
  }, {
    no: 17,
    name: "recent_runs",
    kind: "message",
    T: GkwConnectorSyncRunStat,
    repeated: !0
  }, {
    no: 18,
    name: "skip_counts",
    kind: "message",
    T: GkwConnectorSkipCount,
    repeated: !0
  }, {
    no: 19,
    name: "scrub",
    kind: "message",
    T: GkwConnectorScrubStats
  }, {
    no: 20,
    name: "mail",
    kind: "message",
    T: GkwConnectorMailStats
  }]),
  GkwConnectorMailStats = proto3.makeMessageType("aiserver.v1.GkwConnectorMailStats", () => [{
    no: 1,
    name: "mailboxes",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "provider_messages_total",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "provider_threads_total",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "live_threads",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "draft_messages",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "attachments",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "user_labeled_messages",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "label_counts",
    kind: "message",
    T: GkwConnectorMailLabelCount,
    repeated: !0
  }]),
  GkwConnectorMailLabelCount = proto3.makeMessageType("aiserver.v1.GkwConnectorMailLabelCount", () => [{
    no: 1,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "live_count",
    kind: "scalar",
    T: 3
  }]),
  GkwConnectorScrubStats = proto3.makeMessageType("aiserver.v1.GkwConnectorScrubStats", () => [{
    no: 1,
    name: "content_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "scrubbed_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "clean_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "pending_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "failed_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "blocked_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "pii_found_objects",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "reason_counts",
    kind: "message",
    T: GkwConnectorScrubReasonCount,
    repeated: !0
  }]),
  GkwConnectorScrubReasonCount = proto3.makeMessageType("aiserver.v1.GkwConnectorScrubReasonCount", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 3
  }]),
  GkwConnectorMimeCount = proto3.makeMessageType("aiserver.v1.GkwConnectorMimeCount", () => [{
    no: 1,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "live_count",
    kind: "scalar",
    T: 3
  }]),
  GkwConnectorSyncRunStat = proto3.makeMessageType("aiserver.v1.GkwConnectorSyncRunStat", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(GkwSyncKind)
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(GkwSyncState)
  }, {
    no: 3,
    name: "started_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "finished_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "docs_seen",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "docs_created",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "docs_updated",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "docs_deleted",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "docs_unchanged",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "content_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "pages",
    kind: "scalar",
    T: 3
  }]),
  GkwConnectorSkipCount = proto3.makeMessageType("aiserver.v1.GkwConnectorSkipCount", () => [{
    no: 1,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 3
  }]),
  GetGkwConnectorStatsResponse = proto3.makeMessageType("aiserver.v1.GetGkwConnectorStatsResponse", () => [{
    no: 1,
    name: "connectors",
    kind: "message",
    T: GkwConnectorStats,
    repeated: !0
  }]),
  GkwService = {
    typeName: "aiserver.v1.GkwService",
    methods: {
      listGkwConnectors: {
        name: "ListGkwConnectors",
        I: ListGkwConnectorsRequest,
        O: ListGkwConnectorsResponse,
        kind: MethodKind.Unary
      },
      listGkwConnectorsInternal: {
        name: "ListGkwConnectorsInternal",
        I: ListGkwConnectorsRequest,
        O: ListGkwConnectorsResponse,
        kind: MethodKind.Unary
      },
      getGkwConnectorAuthUrl: {
        name: "GetGkwConnectorAuthUrl",
        I: GetGkwConnectorAuthUrlRequest,
        O: GetGkwConnectorAuthUrlResponse,
        kind: MethodKind.Unary
      },
      getGkwConnectorAuthUrlInternal: {
        name: "GetGkwConnectorAuthUrlInternal",
        I: GetGkwConnectorAuthUrlRequest,
        O: GetGkwConnectorAuthUrlResponse,
        kind: MethodKind.Unary
      },
      connectGkwConnectorCallback: {
        name: "ConnectGkwConnectorCallback",
        I: ConnectGkwConnectorCallbackRequest,
        O: ConnectGkwConnectorCallbackResponse,
        kind: MethodKind.Unary
      },
      connectGkwConnectorCallbackInternal: {
        name: "ConnectGkwConnectorCallbackInternal",
        I: ConnectGkwConnectorCallbackRequest,
        O: ConnectGkwConnectorCallbackResponse,
        kind: MethodKind.Unary
      },
      setGkwConnectorStatus: {
        name: "SetGkwConnectorStatus",
        I: SetGkwConnectorStatusRequest,
        O: SetGkwConnectorStatusResponse,
        kind: MethodKind.Unary
      },
      setGkwConnectorStatusInternal: {
        name: "SetGkwConnectorStatusInternal",
        I: SetGkwConnectorStatusRequest,
        O: SetGkwConnectorStatusResponse,
        kind: MethodKind.Unary
      },
      disconnectGkwConnector: {
        name: "DisconnectGkwConnector",
        I: DisconnectGkwConnectorRequest,
        O: DisconnectGkwConnectorResponse,
        kind: MethodKind.Unary
      },
      getGkwConnectorStatsInternal: {
        name: "GetGkwConnectorStatsInternal",
        I: GetGkwConnectorStatsRequest,
        O: GetGkwConnectorStatsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  CredentialLifecycleState = proto3.makeEnum("aiserver.v1.CredentialLifecycleState", [{
    no: 0,
    name: "CREDENTIAL_LIFECYCLE_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREDENTIAL_LIFECYCLE_STATE_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 2,
    name: "CREDENTIAL_LIFECYCLE_STATE_EXPIRING",
    localName: "EXPIRING"
  }, {
    no: 3,
    name: "CREDENTIAL_LIFECYCLE_STATE_GRACE",
    localName: "GRACE"
  }, {
    no: 4,
    name: "CREDENTIAL_LIFECYCLE_STATE_EXPIRED",
    localName: "EXPIRED"
  }, {
    no: 5,
    name: "CREDENTIAL_LIFECYCLE_STATE_PROVIDER_REJECTED",
    localName: "PROVIDER_REJECTED"
  }]),
  CredentialExpirationMode = proto3.makeEnum("aiserver.v1.CredentialExpirationMode", [{
    no: 0,
    name: "CREDENTIAL_EXPIRATION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREDENTIAL_EXPIRATION_MODE_DISABLED",
    localName: "DISABLED"
  }, {
    no: 2,
    name: "CREDENTIAL_EXPIRATION_MODE_WARN",
    localName: "WARN"
  }, {
    no: 3,
    name: "CREDENTIAL_EXPIRATION_MODE_ENFORCE",
    localName: "ENFORCE"
  }]),
  CredentialTargetRuleKind = proto3.makeEnum("aiserver.v1.CredentialTargetRuleKind", [{
    no: 0,
    name: "CREDENTIAL_TARGET_RULE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CREDENTIAL_TARGET_RULE_KIND_EXACT_HOST_PORT",
    localName: "EXACT_HOST_PORT"
  }, {
    no: 2,
    name: "CREDENTIAL_TARGET_RULE_KIND_REGISTRABLE_DOMAIN",
    localName: "REGISTRABLE_DOMAIN"
  }]),
  OnePasswordConnectionKind = proto3.makeEnum("aiserver.v1.OnePasswordConnectionKind", [{
    no: 0,
    name: "ONE_PASSWORD_CONNECTION_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ONE_PASSWORD_CONNECTION_KIND_SERVICE_ACCOUNT",
    localName: "SERVICE_ACCOUNT"
  }, {
    no: 2,
    name: "ONE_PASSWORD_CONNECTION_KIND_OAUTH_BROKER",
    localName: "OAUTH_BROKER"
  }]),
  OnePasswordBrokerConnectionState = proto3.makeEnum("aiserver.v1.OnePasswordBrokerConnectionState", [{
    no: 0,
    name: "ONE_PASSWORD_BROKER_CONNECTION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ONE_PASSWORD_BROKER_CONNECTION_STATE_PAIRING",
    localName: "PAIRING"
  }, {
    no: 2,
    name: "ONE_PASSWORD_BROKER_CONNECTION_STATE_CONNECTED",
    localName: "CONNECTED"
  }, {
    no: 3,
    name: "ONE_PASSWORD_BROKER_CONNECTION_STATE_RECONNECT_REQUIRED",
    localName: "RECONNECT_REQUIRED"
  }]),
  OnePasswordSyncTrigger = proto3.makeEnum("aiserver.v1.OnePasswordSyncTrigger", [{
    no: 0,
    name: "ONE_PASSWORD_SYNC_TRIGGER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ONE_PASSWORD_SYNC_TRIGGER_MANUAL",
    localName: "MANUAL"
  }, {
    no: 2,
    name: "ONE_PASSWORD_SYNC_TRIGGER_APP_FOCUS",
    localName: "APP_FOCUS"
  }]),
  SandCredentialDecisionHarness = proto3.makeEnum("aiserver.v1.SandCredentialDecisionHarness", [{
    no: 0,
    name: "SAND_CREDENTIAL_DECISION_HARNESS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_CREDENTIAL_DECISION_HARNESS_BOX",
    localName: "BOX"
  }, {
    no: 2,
    name: "SAND_CREDENTIAL_DECISION_HARNESS_TEMPORAL",
    localName: "TEMPORAL"
  }]),
  SandSetupManifestScopeKind = proto3.makeEnum("aiserver.v1.SandSetupManifestScopeKind", [{
    no: 0,
    name: "SAND_SETUP_MANIFEST_SCOPE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_SETUP_MANIFEST_SCOPE_KIND_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "SAND_SETUP_MANIFEST_SCOPE_KIND_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "SAND_SETUP_MANIFEST_SCOPE_KIND_ORGANIZATION",
    localName: "ORGANIZATION"
  }]),
  BulkTeamMemberSandBoxAction = proto3.makeEnum("aiserver.v1.BulkTeamMemberSandBoxAction", [{
    no: 0,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ACTION_KILL",
    localName: "KILL"
  }, {
    no: 2,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ACTION_RECREATE",
    localName: "RECREATE"
  }, {
    no: 3,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ACTION_PERMANENT_DELETE",
    localName: "PERMANENT_DELETE"
  }]),
  BulkTeamMemberSandBoxItemState = proto3.makeEnum("aiserver.v1.BulkTeamMemberSandBoxItemState", [{
    no: 0,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ITEM_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ITEM_STATE_QUEUED",
    localName: "QUEUED"
  }, {
    no: 2,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ITEM_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 3,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ITEM_STATE_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 4,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ITEM_STATE_SKIPPED",
    localName: "SKIPPED"
  }, {
    no: 5,
    name: "BULK_TEAM_MEMBER_SAND_BOX_ITEM_STATE_FAILED",
    localName: "FAILED"
  }]),
  BulkTeamMemberSandBoxOperationState = proto3.makeEnum("aiserver.v1.BulkTeamMemberSandBoxOperationState", [{
    no: 0,
    name: "BULK_TEAM_MEMBER_SAND_BOX_OPERATION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BULK_TEAM_MEMBER_SAND_BOX_OPERATION_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "BULK_TEAM_MEMBER_SAND_BOX_OPERATION_STATE_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 3,
    name: "BULK_TEAM_MEMBER_SAND_BOX_OPERATION_STATE_PARTIALLY_SUCCEEDED",
    localName: "PARTIALLY_SUCCEEDED"
  }, {
    no: 4,
    name: "BULK_TEAM_MEMBER_SAND_BOX_OPERATION_STATE_FAILED",
    localName: "FAILED"
  }]),
  AdminRefreshSandBoxEgressTrigger = proto3.makeEnum("aiserver.v1.AdminRefreshSandBoxEgressTrigger", [{
    no: 0,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_TRIGGER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_TRIGGER_SINGLE",
    localName: "SINGLE"
  }, {
    no: 2,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_TRIGGER_BULK",
    localName: "BULK"
  }]),
  AdminRefreshSandBoxEgressStatus = proto3.makeEnum("aiserver.v1.AdminRefreshSandBoxEgressStatus", [{
    no: 0,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_STATUS_PUSHED",
    localName: "PUSHED"
  }, {
    no: 2,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_STATUS_NO_BOX",
    localName: "NO_BOX"
  }, {
    no: 3,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_STATUS_ERROR",
    localName: "ERROR"
  }]),
  AdminRefreshSandBoxEgressLabelOutcome = proto3.makeEnum("aiserver.v1.AdminRefreshSandBoxEgressLabelOutcome", [{
    no: 0,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_LABEL_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_LABEL_OUTCOME_REFRESHED",
    localName: "REFRESHED"
  }, {
    no: 2,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_LABEL_OUTCOME_SKIPPED",
    localName: "SKIPPED"
  }, {
    no: 3,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_LABEL_OUTCOME_UNSUPPORTED_HOST",
    localName: "UNSUPPORTED_HOST"
  }, {
    no: 4,
    name: "ADMIN_REFRESH_SAND_BOX_EGRESS_LABEL_OUTCOME_FAILED",
    localName: "FAILED"
  }]),
  SandBoxMigrationPhase = proto3.makeEnum("aiserver.v1.SandBoxMigrationPhase", [{
    no: 0,
    name: "SAND_BOX_MIGRATION_PHASE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_BOX_MIGRATION_PHASE_BACKING_UP",
    localName: "BACKING_UP"
  }, {
    no: 2,
    name: "SAND_BOX_MIGRATION_PHASE_CREATING",
    localName: "CREATING"
  }, {
    no: 3,
    name: "SAND_BOX_MIGRATION_PHASE_MOVING",
    localName: "MOVING"
  }, {
    no: 4,
    name: "SAND_BOX_MIGRATION_PHASE_CLEANING_UP",
    localName: "CLEANING_UP"
  }, {
    no: 5,
    name: "SAND_BOX_MIGRATION_PHASE_WIPING",
    localName: "WIPING"
  }, {
    no: 6,
    name: "SAND_BOX_MIGRATION_PHASE_DONE",
    localName: "DONE"
  }, {
    no: 7,
    name: "SAND_BOX_MIGRATION_PHASE_FAILED",
    localName: "FAILED"
  }]),
  SandBoxRunState = proto3.makeEnum("aiserver.v1.SandBoxRunState", [{
    no: 0,
    name: "SAND_BOX_RUN_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_BOX_RUN_STATE_ABSENT",
    localName: "ABSENT"
  }, {
    no: 2,
    name: "SAND_BOX_RUN_STATE_HIBERNATED",
    localName: "HIBERNATED"
  }, {
    no: 3,
    name: "SAND_BOX_RUN_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 4,
    name: "SAND_BOX_RUN_STATE_STARTING",
    localName: "STARTING"
  }]),
  SandBoxUpgradeScheduleState = proto3.makeEnum("aiserver.v1.SandBoxUpgradeScheduleState", [{
    no: 0,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_SCHEDULED",
    localName: "SCHEDULED"
  }, {
    no: 2,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_CLAIMED",
    localName: "CLAIMED"
  }, {
    no: 3,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_RUNNING",
    localName: "RUNNING"
  }, {
    no: 4,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_WAITING_FOR_IMAGE",
    localName: "WAITING_FOR_IMAGE"
  }, {
    no: 5,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 6,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_MISSED",
    localName: "MISSED"
  }, {
    no: 7,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_FAILED",
    localName: "FAILED"
  }, {
    no: 8,
    name: "SAND_BOX_UPGRADE_SCHEDULE_STATE_CANCELLED",
    localName: "CANCELLED"
  }]),
  SandBoxStoreMultipartOperationFailureCode = proto3.makeEnum("aiserver.v1.SandBoxStoreMultipartOperationFailureCode", [{
    no: 0,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_PRECONDITION_FAILED",
    localName: "PRECONDITION_FAILED"
  }, {
    no: 2,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_UPLOAD_NOT_FOUND",
    localName: "UPLOAD_NOT_FOUND"
  }, {
    no: 3,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_INVALID_PARTS",
    localName: "INVALID_PARTS"
  }, {
    no: 4,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_CHECKSUM_MISMATCH",
    localName: "CHECKSUM_MISMATCH"
  }, {
    no: 5,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_TRANSIENT",
    localName: "TRANSIENT"
  }, {
    no: 6,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_INTERNAL",
    localName: "INTERNAL"
  }, {
    no: 7,
    name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_RESTART_REQUIRED",
    localName: "RESTART_REQUIRED"
  }]),
  SandBoxStoreManifestCommitStatus = proto3.makeEnum("aiserver.v1.SandBoxStoreManifestCommitStatus", [{
    no: 0,
    name: "SAND_BOX_STORE_MANIFEST_COMMIT_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_BOX_STORE_MANIFEST_COMMIT_STATUS_COMMITTED",
    localName: "COMMITTED"
  }, {
    no: 2,
    name: "SAND_BOX_STORE_MANIFEST_COMMIT_STATUS_RETRY",
    localName: "RETRY"
  }, {
    no: 3,
    name: "SAND_BOX_STORE_MANIFEST_COMMIT_STATUS_FENCED",
    localName: "FENCED"
  }]),
  CredentialTargetRule = proto3.makeMessageType("aiserver.v1.CredentialTargetRule", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(CredentialTargetRuleKind)
  }, {
    no: 2,
    name: "scheme",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "host",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "port",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "registrable_domain",
    kind: "scalar",
    T: 9
  }]),
  OnePasswordCredentialItem = proto3.makeMessageType("aiserver.v1.OnePasswordCredentialItem", () => [{
    no: 1,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "sites",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "target_rules",
    kind: "message",
    T: CredentialTargetRule,
    repeated: !0
  }, {
    no: 6,
    name: "vault_name",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "catalog_revision",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "has_one_time_code",
    kind: "scalar",
    T: 8
  }]),
  OnePasswordConnection = proto3.makeMessageType("aiserver.v1.OnePasswordConnection", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "account_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "account_email",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "account_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "vault_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "vault_name",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "item_count",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "catalog_revision",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "last_successful_sync_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "last_sync_error_code",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "credential_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "issued_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 14,
    name: "renew_by_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 15,
    name: "reminder_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 16,
    name: "lifecycle_state",
    kind: "enum",
    T: proto3.getEnumType(CredentialLifecycleState)
  }, {
    no: 17,
    name: "expiration_mode",
    kind: "enum",
    T: proto3.getEnumType(CredentialExpirationMode)
  }, {
    no: 18,
    name: "provider_expiry_requested",
    kind: "scalar",
    T: 8
  }, {
    no: 20,
    name: "connection_kind",
    kind: "enum",
    T: proto3.getEnumType(OnePasswordConnectionKind)
  }, {
    no: 21,
    name: "broker_state",
    kind: "enum",
    T: proto3.getEnumType(OnePasswordBrokerConnectionState)
  }]),
  StartOnePasswordOAuthRequest = proto3.makeMessageType("aiserver.v1.StartOnePasswordOAuthRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "connect_link",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "locale",
    kind: "scalar",
    T: 9
  }]),
  StartOnePasswordOAuthResponse = proto3.makeMessageType("aiserver.v1.StartOnePasswordOAuthResponse", () => [{
    no: 1,
    name: "authorize_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "redirect_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "connect_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StoreOnePasswordIntegrationKeyRequest = proto3.makeMessageType("aiserver.v1.StoreOnePasswordIntegrationKeyRequest", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "integration_key",
    kind: "scalar",
    T: 9
  }]),
  StoreOnePasswordIntegrationKeyResponse = proto3.makeMessageType("aiserver.v1.StoreOnePasswordIntegrationKeyResponse", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  CompleteOnePasswordOAuthRequest = proto3.makeMessageType("aiserver.v1.CompleteOnePasswordOAuthRequest", () => [{
    no: 1,
    name: "state",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  OnePasswordState = proto3.makeMessageType("aiserver.v1.OnePasswordState", () => [{
    no: 1,
    name: "connections",
    kind: "message",
    T: OnePasswordConnection,
    repeated: !0
  }, {
    no: 2,
    name: "items",
    kind: "message",
    T: OnePasswordCredentialItem,
    repeated: !0
  }]),
  BeginOnePasswordConnectionRequest = proto3.makeMessageType("aiserver.v1.BeginOnePasswordConnectionRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "vault_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "service_account_token",
    kind: "scalar",
    T: 9
  }]),
  BeginOnePasswordConnectionResponse = proto3.makeMessageType("aiserver.v1.BeginOnePasswordConnectionResponse", () => [{
    no: 1,
    name: "mint_ticket",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expected_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "expiration_mode",
    kind: "enum",
    T: proto3.getEnumType(CredentialExpirationMode)
  }, {
    no: 5,
    name: "provider_expires_in_seconds",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "credential_expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "ticket_expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "policy_version",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "vault_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "vault_name",
    kind: "scalar",
    T: 9
  }]),
  CompleteOnePasswordConnectionRequest = proto3.makeMessageType("aiserver.v1.CompleteOnePasswordConnectionRequest", () => [{
    no: 1,
    name: "mint_ticket",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "service_account_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "account_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "account_email",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "account_url",
    kind: "scalar",
    T: 9
  }]),
  GetOnePasswordStateRequest = proto3.makeMessageType("aiserver.v1.GetOnePasswordStateRequest", []),
  SyncOnePasswordConnectionsRequest = proto3.makeMessageType("aiserver.v1.SyncOnePasswordConnectionsRequest", () => [{
    no: 1,
    name: "trigger",
    kind: "enum",
    T: proto3.getEnumType(OnePasswordSyncTrigger)
  }]),
  DeleteOnePasswordConnectionRequest = proto3.makeMessageType("aiserver.v1.DeleteOnePasswordConnectionRequest", () => [{
    no: 1,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }]),
  ApproveOnePasswordCredentialRequestRequest = proto3.makeMessageType("aiserver.v1.ApproveOnePasswordCredentialRequestRequest", () => [{
    no: 1,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "credential_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "connection_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "catalog_revision",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "target_site",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "harness",
    kind: "enum",
    T: proto3.getEnumType(SandCredentialDecisionHarness)
  }]),
  DenyOnePasswordCredentialRequestRequest = proto3.makeMessageType("aiserver.v1.DenyOnePasswordCredentialRequestRequest", () => [{
    no: 1,
    name: "entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "harness",
    kind: "enum",
    T: proto3.getEnumType(SandCredentialDecisionHarness)
  }]),
  OnePasswordCredentialDecisionResponse = proto3.makeMessageType("aiserver.v1.OnePasswordCredentialDecisionResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
  }]),
  NotifySandAgentTurnFinishedRequest = proto3.makeMessageType("aiserver.v1.NotifySandAgentTurnFinishedRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_preview",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "last_message_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "awaiting_user_response",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "member_agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "sender_agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "message_content_json",
    kind: "scalar",
    T: 9
  }]),
  NotifySandAgentTurnFinishedResponse = proto3.makeMessageType("aiserver.v1.NotifySandAgentTurnFinishedResponse", []),
  ListSandSetupManifestsRequest = proto3.makeMessageType("aiserver.v1.ListSandSetupManifestsRequest", () => [{
    no: 1,
    name: "include_team_secrets",
    kind: "scalar",
    T: 8
  }]),
  SandSetupManifestEntry = proto3.makeMessageType("aiserver.v1.SandSetupManifestEntry", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "setup",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "check",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SandAssignedSetupManifest = proto3.makeMessageType("aiserver.v1.SandAssignedSetupManifest", () => [{
    no: 1,
    name: "scope_kind",
    kind: "enum",
    T: proto3.getEnumType(SandSetupManifestScopeKind)
  }, {
    no: 2,
    name: "scope_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "manifest_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "revision",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "entries",
    kind: "message",
    T: SandSetupManifestEntry,
    repeated: !0
  }]),
  SandSetupSecret = proto3.makeMessageType("aiserver.v1.SandSetupSecret", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 9
  }]),
  SandSetupTeamSecrets = proto3.makeMessageType("aiserver.v1.SandSetupTeamSecrets", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "secrets",
    kind: "message",
    T: SandSetupSecret,
    repeated: !0
  }]),
  ListSandSetupManifestsResponse = proto3.makeMessageType("aiserver.v1.ListSandSetupManifestsResponse", () => [{
    no: 1,
    name: "schema_version",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "manifests",
    kind: "message",
    T: SandAssignedSetupManifest,
    repeated: !0
  }, {
    no: 3,
    name: "team_secrets",
    kind: "message",
    T: SandSetupTeamSecrets,
    repeated: !0
  }]),
  SandTeamSetupManifest = proto3.makeMessageType("aiserver.v1.SandTeamSetupManifest", () => [{
    no: 1,
    name: "manifest_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "revision",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "entries",
    kind: "message",
    T: SandSetupManifestEntry,
    repeated: !0
  }]),
  ListTeamSandSetupManifestsRequest = proto3.makeMessageType("aiserver.v1.ListTeamSandSetupManifestsRequest", []),
  ListTeamSandSetupManifestsResponse = proto3.makeMessageType("aiserver.v1.ListTeamSandSetupManifestsResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "can_manage",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "manifests",
    kind: "message",
    T: SandTeamSetupManifest,
    repeated: !0
  }]),
  SaveTeamSandSetupManifestRequest = proto3.makeMessageType("aiserver.v1.SaveTeamSandSetupManifestRequest", () => [{
    no: 1,
    name: "manifest_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expected_etag",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entries",
    kind: "message",
    T: SandSetupManifestEntry,
    repeated: !0
  }]),
  SaveTeamSandSetupManifestResponse = proto3.makeMessageType("aiserver.v1.SaveTeamSandSetupManifestResponse", () => [{
    no: 1,
    name: "manifest",
    kind: "message",
    T: SandTeamSetupManifest
  }]),
  DeleteTeamSandSetupManifestRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamSandSetupManifestRequest", () => [{
    no: 1,
    name: "manifest_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expected_etag",
    kind: "scalar",
    T: 9
  }]),
  DeleteTeamSandSetupManifestResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamSandSetupManifestResponse", []),
  ListTeamGroupSandSetupManifestsRequest = proto3.makeMessageType("aiserver.v1.ListTeamGroupSandSetupManifestsRequest", () => [{
    no: 1,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }]),
  ListTeamGroupSandSetupManifestsResponse = proto3.makeMessageType("aiserver.v1.ListTeamGroupSandSetupManifestsResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "can_manage",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "manifests",
    kind: "message",
    T: SandTeamSetupManifest,
    repeated: !0
  }])