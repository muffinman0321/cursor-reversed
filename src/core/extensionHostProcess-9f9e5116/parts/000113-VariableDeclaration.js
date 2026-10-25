var SZ = t.makeEnum("aiserver.v1.ClientOS", [{
    no: 0,
    name: "CLIENT_OS_UNSPECIFIED"
  }, {
    no: 1,
    name: "CLIENT_OS_WINDOWS"
  }, {
    no: 2,
    name: "CLIENT_OS_MACOS"
  }, {
    no: 3,
    name: "CLIENT_OS_LINUX"
  }, {
    no: 4,
    name: "CLIENT_OS_IOS"
  }, {
    no: 5,
    name: "CLIENT_OS_ANDROID"
  }]),
  UIn = t.makeEnum("aiserver.v1.ClientLogLevel", [{
    no: 0,
    name: "CLIENT_LOG_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLIENT_LOG_LEVEL_INFO",
    localName: "INFO"
  }, {
    no: 2,
    name: "CLIENT_LOG_LEVEL_DEBUG",
    localName: "DEBUG"
  }, {
    no: 3,
    name: "CLIENT_LOG_LEVEL_WARN",
    localName: "WARN"
  }, {
    no: 4,
    name: "CLIENT_LOG_LEVEL_ERROR",
    localName: "ERROR"
  }]),
  wIn = t.makeMessageType("aiserver.v1.BootstrapStatsigRequest", () => [{
    no: 1,
    name: "ignore_dev_status",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "operating_system",
    kind: "enum",
    T: t.getEnumType(SZ),
    opt: !0
  }, {
    no: 3,
    name: "device_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "os_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "form_factor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "stable_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "client_channel",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "bundle_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "mobile_app_store_country",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "native_build",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "ota_update_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "ota_runtime_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "ota_embedded_launch",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  LIn = t.makeMessageType("aiserver.v1.BootstrapStatsigResponse", () => [{
    no: 1,
    name: "config",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generated_at_ms",
    kind: "scalar",
    T: 4
  }]),
  GIn = t.makeMessageType("aiserver.v1.GetFirstWindowStatsigDecisionRequest", () => [{
    no: 1,
    name: "operating_system",
    kind: "enum",
    T: t.getEnumType(SZ),
    opt: !0
  }]),
  xIn = t.makeMessageType("aiserver.v1.GetFirstWindowStatsigDecisionResponse", () => [{
    no: 1,
    name: "variant",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  BIn = t.makeMessageType("aiserver.v1.EventData", () => [{
    no: 1,
    name: "string_value",
    kind: "scalar",
    T: 9,
    oneof: "data"
  }, {
    no: 2,
    name: "int_value",
    kind: "scalar",
    T: 3,
    oneof: "data"
  }, {
    no: 3,
    name: "bool_value",
    kind: "scalar",
    T: 8,
    oneof: "data"
  }, {
    no: 4,
    name: "double_value",
    kind: "scalar",
    T: 1,
    oneof: "data"
  }]),
  FIn = t.makeMessageType("aiserver.v1.AnalyticsEvent", () => [{
    no: 1,
    name: "event_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_data",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: BIn
    }
  }, {
    no: 3,
    name: "timestamp",
    kind: "scalar",
    T: 3
  }]),
  qIn = t.makeMessageType("aiserver.v1.TrackEventsRequest", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: FIn,
    repeated: !0
  }]),
  HIn = t.makeMessageType("aiserver.v1.TrackEventsResponse", []),
  VIn = t.makeMessageType("aiserver.v1.BatchEvent", () => [{
    no: 1,
    name: "event",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "properties",
    kind: "message",
    T: ge
  }, {
    no: 3,
    name: "timestamp",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "user_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "anonymous_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "message_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "context",
    kind: "message",
    T: WIn,
    opt: !0
  }]),
  WIn = t.makeMessageType("aiserver.v1.AnalyticsContext", () => [{
    no: 1,
    name: "client",
    kind: "message",
    T: KIn,
    opt: !0
  }]),
  KIn = t.makeMessageType("aiserver.v1.ClientInfo", () => [{
    no: 1,
    name: "os",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "arch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "os_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "layout",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  $In = t.makeMessageType("aiserver.v1.BatchRequest", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: VIn,
    repeated: !0
  }]),
  zIn = t.makeMessageType("aiserver.v1.BatchResponse", []),
  YIn = t.makeMessageType("aiserver.v1.ClientLogEntry", () => [{
    no: 1,
    name: "level",
    kind: "enum",
    T: t.getEnumType(UIn)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 4,
    name: "timestamp",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "error_stack",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "key",
    kind: "scalar",
    T: 9
  }]),
  jIn = t.makeMessageType("aiserver.v1.SubmitLogsRequest", () => [{
    no: 1,
    name: "logs",
    kind: "message",
    T: YIn,
    repeated: !0
  }]),
  XIn = t.makeMessageType("aiserver.v1.SubmitLogsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "logs_processed",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "logs_dropped",
    kind: "scalar",
    T: 13
  }]),
  JIn = t.makeMessageType("aiserver.v1.IngestConversationRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "transcript",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "transcript_json",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "last_updated_at",
    kind: "scalar",
    T: 3
  }]),
  QIn = t.makeMessageType("aiserver.v1.IngestConversationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "detailed_summary",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ZIn = t.makeMessageType("aiserver.v1.UploadIssueTraceRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "payload",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "payload_hash",
    kind: "scalar",
    T: 9
  }]),
  eAn = t.makeMessageType("aiserver.v1.UploadIssueTraceResponse", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size",
    kind: "scalar",
    T: 3
  }]),
  nAn = t.makeMessageType("aiserver.v1.DownloadIssueTracesRequest", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5
  }]),
  aAn = t.makeMessageType("aiserver.v1.DownloadIssueTracesResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "total_traces",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_bytes",
    kind: "scalar",
    T: 3
  }]),
  tAn = {
    typeName: "aiserver.v1.AnalyticsService",
    methods: {
      trackEvents: {
        name: "TrackEvents",
        I: qIn,
        O: HIn,
        kind: c.Unary
      },
      batch: {
        name: "Batch",
        I: $In,
        O: zIn,
        kind: c.Unary
      },
      bootstrapStatsig: {
        name: "BootstrapStatsig",
        I: wIn,
        O: LIn,
        kind: c.Unary
      },
      getFirstWindowStatsigDecision: {
        name: "GetFirstWindowStatsigDecision",
        I: GIn,
        O: xIn,
        kind: c.Unary
      },
      submitLogs: {
        name: "SubmitLogs",
        I: jIn,
        O: XIn,
        kind: c.Unary
      },
      ingestConversation: {
        name: "IngestConversation",
        I: JIn,
        O: QIn,
        kind: c.Unary
      },
      uploadIssueTrace: {
        name: "UploadIssueTrace",
        I: ZIn,
        O: eAn,
        kind: c.Unary
      },
      downloadIssueTraces: {
        name: "DownloadIssueTraces",
        I: nAn,
        O: aAn,
        kind: c.Unary
      }
    }
  };
T(), T();
var rAn = t.makeEnum("aiserver.v1.AppSecretState", [{
    no: 0,
    name: "APP_SECRET_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "APP_SECRET_STATE_REQUESTED",
    localName: "REQUESTED"
  }, {
    no: 2,
    name: "APP_SECRET_STATE_SET",
    localName: "SET"
  }]),
  sAn = t.makeEnum("aiserver.v1.PublishProposalKind", [{
    no: 0,
    name: "PUBLISH_PROPOSAL_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PUBLISH_PROPOSAL_KIND_CREATE",
    localName: "CREATE"
  }, {
    no: 2,
    name: "PUBLISH_PROPOSAL_KIND_UPDATE",
    localName: "UPDATE"
  }]),
  oAn = t.makeEnum("aiserver.v1.PublishProposalStatus", [{
    no: 0,
    name: "PUBLISH_PROPOSAL_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PUBLISH_PROPOSAL_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "PUBLISH_PROPOSAL_STATUS_PUBLISHED",
    localName: "PUBLISHED"
  }, {
    no: 3,
    name: "PUBLISH_PROPOSAL_STATUS_DISMISSED",
    localName: "DISMISSED"
  }, {
    no: 4,
    name: "PUBLISH_PROPOSAL_STATUS_CONFIRMING",
    localName: "CONFIRMING"
  }]),
  yZ = t.makeEnum("aiserver.v1.LivePreviewStatus", [{
    no: 0,
    name: "LIVE_PREVIEW_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LIVE_PREVIEW_STATUS_SERVING",
    localName: "SERVING"
  }, {
    no: 2,
    name: "LIVE_PREVIEW_STATUS_UNREACHABLE",
    localName: "UNREACHABLE"
  }]),
  iAn = t.makeEnum("aiserver.v1.PublishReviewState", [{
    no: 0,
    name: "PUBLISH_REVIEW_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PUBLISH_REVIEW_STATE_REVIEWING",
    localName: "REVIEWING"
  }, {
    no: 2,
    name: "PUBLISH_REVIEW_STATE_PASSED",
    localName: "PASSED"
  }, {
    no: 3,
    name: "PUBLISH_REVIEW_STATE_WARNINGS",
    localName: "WARNINGS"
  }, {
    no: 4,
    name: "PUBLISH_REVIEW_STATE_BLOCKED",
    localName: "BLOCKED"
  }, {
    no: 5,
    name: "PUBLISH_REVIEW_STATE_FAILED",
    localName: "FAILED"
  }]),
  lAn = t.makeEnum("aiserver.v1.AppPublishStatus", [{
    no: 0,
    name: "APP_PUBLISH_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "APP_PUBLISH_STATUS_QUEUED",
    localName: "QUEUED"
  }, {
    no: 2,
    name: "APP_PUBLISH_STATUS_BUILDING",
    localName: "BUILDING"
  }, {
    no: 3,
    name: "APP_PUBLISH_STATUS_READY",
    localName: "READY"
  }, {
    no: 4,
    name: "APP_PUBLISH_STATUS_ERROR",
    localName: "ERROR"
  }, {
    no: 5,
    name: "APP_PUBLISH_STATUS_CANCELED",
    localName: "CANCELED"
  }]),
  Nw = t.makeEnum("aiserver.v1.AppPublishStep", [{
    no: 0,
    name: "APP_PUBLISH_STEP_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "APP_PUBLISH_STEP_CREATING_REPO",
    localName: "CREATING_REPO"
  }, {
    no: 2,
    name: "APP_PUBLISH_STEP_PROVISIONING",
    localName: "PROVISIONING"
  }, {
    no: 3,
    name: "APP_PUBLISH_STEP_BUILDING",
    localName: "BUILDING"
  }, {
    no: 4,
    name: "APP_PUBLISH_STEP_ASSIGNING_URL",
    localName: "ASSIGNING_URL"
  }, {
    no: 5,
    name: "APP_PUBLISH_STEP_READY",
    localName: "READY"
  }, {
    no: 6,
    name: "APP_PUBLISH_STEP_FAILED",
    localName: "FAILED"
  }]),
  Bm = t.makeEnum("aiserver.v1.AppVisibility", [{
    no: 0,
    name: "APP_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "APP_VISIBILITY_PRIVATE",
    localName: "PRIVATE"
  }, {
    no: 2,
    name: "APP_VISIBILITY_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "APP_VISIBILITY_PUBLIC",
    localName: "PUBLIC"
  }]),
  CZ = t.makeEnum("aiserver.v1.PageVisibility", [{
    no: 0,
    name: "PAGE_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PAGE_VISIBILITY_PRIVATE",
    localName: "PRIVATE"
  }, {
    no: 2,
    name: "PAGE_VISIBILITY_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "PAGE_VISIBILITY_PUBLIC",
    localName: "PUBLIC"
  }]),
  IZ = t.makeEnum("aiserver.v1.PageKind", [{
    no: 0,
    name: "PAGE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PAGE_KIND_CANVAS",
    localName: "CANVAS"
  }]),
  mg = t.makeMessageType("aiserver.v1.AppSecretsScope", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "app_id",
    kind: "scalar",
    T: 9
  }]),
  mAn = t.makeMessageType("aiserver.v1.ResolveDraftAppRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }]),
  cAn = t.makeMessageType("aiserver.v1.ResolveDraftAppResponse", () => [{
    no: 1,
    name: "app_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "draft",
    kind: "scalar",
    T: 8
  }]),
  cg = t.makeMessageType("aiserver.v1.AppSecret", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "state",
    kind: "enum",
    T: t.getEnumType(rAn)
  }, {
    no: 4,
    name: "synced",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "created_by_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "updated_by_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "sync_error",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "revision",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "stored_revision",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "deployed_revision",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "deployed_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 14,
    name: "live",
    kind: "scalar",
    T: 8
  }]),
  Iy = t.makeMessageType("aiserver.v1.AppSecretRefusal", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "permanent",
    kind: "scalar",
    T: 8
  }]),
  dAn = t.makeMessageType("aiserver.v1.AppSecretValue", () => [{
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
  uAn = t.makeMessageType("aiserver.v1.SetAppSecretsRequest", () => [{
    no: 1,
    name: "scope",
    kind: "message",
    T: mg
  }, {
    no: 2,
    name: "secrets",
    kind: "message",
    T: dAn,
    repeated: !0
  }]),
  pAn = t.makeMessageType("aiserver.v1.SetAppSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: cg,
    repeated: !0
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: Iy,
    repeated: !0
  }, {
    no: 3,
    name: "apply_needed",
    kind: "scalar",
    T: 8
  }]),
  _An = t.makeMessageType("aiserver.v1.DeleteAppSecretsRequest", () => [{
    no: 1,
    name: "scope",
    kind: "message",
    T: mg
  }, {
    no: 2,
    name: "names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  TAn = t.makeMessageType("aiserver.v1.DeleteAppSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: cg,
    repeated: !0
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: Iy,
    repeated: !0
  }, {
    no: 3,
    name: "apply_needed",
    kind: "scalar",
    T: 8
  }]),
  gAn = t.makeMessageType("aiserver.v1.ListAppSecretsRequest", () => [{
    no: 1,
    name: "scope",
    kind: "message",
    T: mg
  }]),
  kAn = t.makeMessageType("aiserver.v1.ListAppSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: cg,
    repeated: !0
  }, {
    no: 2,
    name: "apply_needed",
    kind: "scalar",
    T: 8
  }]),
  vAn = t.makeMessageType("aiserver.v1.SyncAppSecretsRequest", () => [{
    no: 1,
    name: "scope",
    kind: "message",
    T: mg
  }]),
  hAn = t.makeMessageType("aiserver.v1.SyncAppSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: cg,
    repeated: !0
  }, {
    no: 2,
    name: "refused",
    kind: "message",
    T: Iy,
    repeated: !0
  }, {
    no: 3,
    name: "apply_needed",
    kind: "scalar",
    T: 8
  }]),
  fAn = t.makeMessageType("aiserver.v1.ApplyAppSecretsRequest", () => [{
    no: 1,
    name: "scope",
    kind: "message",
    T: mg
  }]),
  EAn = t.makeMessageType("aiserver.v1.ApplyAppSecretsResponse", () => [{
    no: 1,
    name: "outcome",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "refused",
    kind: "message",
    T: Iy,
    repeated: !0
  }]),
  RAn = t.makeMessageType("aiserver.v1.RequestAppSecretsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SAn = t.makeMessageType("aiserver.v1.RequestAppSecretsResponse", () => [{
    no: 1,
    name: "secrets",
    kind: "message",
    T: cg,
    repeated: !0
  }]),
  Ay = t.makeMessageType("aiserver.v1.PublishProposal", () => [{
    no: 1,
    name: "proposal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Bm)
  }, {
    no: 7,
    name: "preview_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "republish",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "status",
    kind: "enum",
    T: t.getEnumType(oAn)
  }, {
    no: 10,
    name: "created_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 11,
    name: "updated_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "publish_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "note",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(sAn)
  }, {
    no: 15,
    name: "target_url",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "change_summary",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "decided_via",
    kind: "scalar",
    T: 9
  }, {
    no: 18,
    name: "update_preferences",
    kind: "message",
    T: AZ
  }, {
    no: 19,
    name: "access",
    kind: "message",
    T: Ny
  }, {
    no: 20,
    name: "team_id",
    kind: "scalar",
    T: 3
  }, {
    no: 21,
    name: "team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 22,
    name: "declares_database",
    kind: "scalar",
    T: 8
  }, {
    no: 24,
    name: "live_preview_url",
    kind: "scalar",
    T: 9
  }, {
    no: 25,
    name: "live_preview_status",
    kind: "enum",
    T: t.getEnumType(yZ)
  }, {
    no: 26,
    name: "preview_image_artifact_path",
    kind: "scalar",
    T: 9
  }, {
    no: 23,
    name: "review",
    kind: "message",
    T: yAn
  }]),
  yAn = t.makeMessageType("aiserver.v1.PublishReview", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: t.getEnumType(iAn)
  }, {
    no: 2,
    name: "findings",
    kind: "message",
    T: CAn,
    repeated: !0
  }]),
  CAn = t.makeMessageType("aiserver.v1.PublishReviewFinding", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "category",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "blocking",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "line",
    kind: "scalar",
    T: 5
  }]),
  AZ = t.makeMessageType("aiserver.v1.AppUpdatePreferences", () => [{
    no: 1,
    name: "require_confirmation_for_updates",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "mute_redeploy_prompts",
    kind: "scalar",
    T: 8
  }]),
  IAn = t.makeMessageType("aiserver.v1.ProposePublishRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "suggested_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "note",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "change_summary",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "content_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "declares_database",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "live_preview_url",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "live_preview_status",
    kind: "enum",
    T: t.getEnumType(yZ)
  }, {
    no: 10,
    name: "preview_image_artifact_path",
    kind: "scalar",
    T: 9
  }]),
  AAn = t.makeMessageType("aiserver.v1.ProposeAgentPublishRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "suggested_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "note",
    kind: "scalar",
    T: 9
  }]),
  NZ = t.makeMessageType("aiserver.v1.ProposePublishResponse", () => [{
    no: 1,
    name: "proposal",
    kind: "message",
    T: Ay
  }, {
    no: 2,
    name: "decision",
    kind: "scalar",
    T: 9
  }]),
  NAn = t.makeMessageType("aiserver.v1.ListPublishProposalsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }]),
  MAn = t.makeMessageType("aiserver.v1.ListPublishProposalsResponse", () => [{
    no: 1,
    name: "proposals",
    kind: "message",
    T: Ay,
    repeated: !0
  }]),
  OAn = t.makeMessageType("aiserver.v1.ConfirmPublishProposalRequest", () => [{
    no: 1,
    name: "proposal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Bm)
  }, {
    no: 4,
    name: "via",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "require_confirmation_for_updates",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  PAn = t.makeMessageType("aiserver.v1.ConfirmPublishProposalResponse", () => [{
    no: 1,
    name: "proposal",
    kind: "message",
    T: Ay
  }, {
    no: 2,
    name: "publish",
    kind: "message",
    T: MZ
  }]),
  bAn = t.makeMessageType("aiserver.v1.DismissPublishProposalRequest", () => [{
    no: 1,
    name: "proposal_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "via",
    kind: "scalar",
    T: 9
  }]),
  DAn = t.makeMessageType("aiserver.v1.DismissPublishProposalResponse", () => [{
    no: 1,
    name: "proposal",
    kind: "message",
    T: Ay
  }]),
  Ny = t.makeMessageType("aiserver.v1.AppAccess", () => [{
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "password",
    kind: "scalar",
    T: 9
  }]),
  UAn = t.makeMessageType("aiserver.v1.AppPublishStepEvent", () => [{
    no: 1,
    name: "step",
    kind: "enum",
    T: t.getEnumType(Nw)
  }, {
    no: 2,
    name: "entered_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "skipped",
    kind: "scalar",
    T: 8
  }]),
  wAn = t.makeMessageType("aiserver.v1.PublishAppRequest", () => [{
    no: 1,
    name: "archive_tar_gz",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "dirty",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Bm)
  }, {
    no: 9,
    name: "redeploy",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "apex",
    kind: "scalar",
    T: 9
  }]),
  MZ = t.makeMessageType("aiserver.v1.PublishAppResponse", () => [{
    no: 1,
    name: "publish_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "step",
    kind: "enum",
    T: t.getEnumType(Nw)
  }, {
    no: 4,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "access",
    kind: "message",
    T: Ny
  }, {
    no: 6,
    name: "apex",
    kind: "scalar",
    T: 9
  }]),
  LAn = t.makeMessageType("aiserver.v1.GetPublishStatusRequest", () => [{
    no: 1,
    name: "publish_id",
    kind: "scalar",
    T: 9
  }]),
  GAn = t.makeMessageType("aiserver.v1.GetPublishStatusResponse", () => [{
    no: 1,
    name: "publish_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "step",
    kind: "enum",
    T: t.getEnumType(Nw)
  }, {
    no: 4,
    name: "steps",
    kind: "message",
    T: UAn,
    repeated: !0
  }, {
    no: 5,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "deployment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "error_message",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Bm)
  }, {
    no: 9,
    name: "access",
    kind: "message",
    T: Ny
  }, {
    no: 10,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "dirty",
    kind: "scalar",
    T: 8
  }, {
    no: 12,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "team_id",
    kind: "scalar",
    T: 3
  }, {
    no: 15,
    name: "team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "provisioning_detail",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "database",
    kind: "scalar",
    T: 9
  }, {
    no: 18,
    name: "unpublished",
    kind: "scalar",
    T: 8
  }, {
    no: 19,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }]),
  xAn = t.makeMessageType("aiserver.v1.ListAppsRequest", []),
  OZ = t.makeMessageType("aiserver.v1.AppDeployment", () => [{
    no: 1,
    name: "deployment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: t.getEnumType(lAn)
  }, {
    no: 4,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "dirty",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "error_message",
    kind: "scalar",
    T: 9
  }]),
  PZ = t.makeMessageType("aiserver.v1.App", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Bm)
  }, {
    no: 4,
    name: "access",
    kind: "message",
    T: Ny
  }, {
    no: 5,
    name: "project_dir",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "latest_deployment",
    kind: "message",
    T: OZ
  }, {
    no: 7,
    name: "deployments",
    kind: "message",
    T: OZ,
    repeated: !0
  }, {
    no: 8,
    name: "last_published_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "update_preferences",
    kind: "message",
    T: AZ
  }, {
    no: 11,
    name: "team_id",
    kind: "scalar",
    T: 3
  }, {
    no: 12,
    name: "team_name",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "unpublished_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }]),
  BAn = t.makeMessageType("aiserver.v1.ListAppsResponse", () => [{
    no: 1,
    name: "apps",
    kind: "message",
    T: PZ,
    repeated: !0
  }]),
  FAn = t.makeMessageType("aiserver.v1.UnpublishAppRequest", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "apex",
    kind: "scalar",
    T: 9
  }]),
  qAn = t.makeMessageType("aiserver.v1.UnpublishAppResponse", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }]),
  HAn = t.makeMessageType("aiserver.v1.UpdateAppRequest", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_slug",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Bm)
  }, {
    no: 4,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "require_confirmation_for_updates",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "mute_redeploy_prompts",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  VAn = t.makeMessageType("aiserver.v1.UpdateAppResponse", () => [{
    no: 1,
    name: "app",
    kind: "message",
    T: PZ
  }]),
  WAn = t.makeMessageType("aiserver.v1.CreateAppsGateTicketRequest", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "return_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "apex",
    kind: "scalar",
    T: 9
  }]),
  KAn = t.makeMessageType("aiserver.v1.CreateAppsGateTicketResponse", () => [{
    no: 1,
    name: "redirect_url",
    kind: "scalar",
    T: 9
  }]),
  $An = t.makeMessageType("aiserver.v1.ResolvePublishedAppRequest", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "apex",
    kind: "scalar",
    T: 9
  }]),
  zAn = t.makeMessageType("aiserver.v1.ResolvePublishedAppResponse", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "deployment_url",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "deployment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(Bm)
  }, {
    no: 8,
    name: "owner_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "owner_team_id",
    kind: "scalar",
    T: 3
  }]),
  YAn = t.makeMessageType("aiserver.v1.ResolvePublishedPageRequest", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "apex",
    kind: "scalar",
    T: 9
  }]),
  jAn = t.makeMessageType("aiserver.v1.ResolvePublishedPageResponse", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "canvas_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(CZ)
  }, {
    no: 7,
    name: "owner_user_id",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "owner_team_id",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(IZ)
  }, {
    no: 12,
    name: "share_row_id",
    kind: "scalar",
    T: 3
  }]),
  XAn = t.makeMessageType("aiserver.v1.GetPublishedPagePayloadRequest", () => [{
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "apex",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "store_id",
    kind: "scalar",
    T: 9
  }]),
  JAn = t.makeMessageType("aiserver.v1.GetPublishedPagePayloadResponse", () => [{
    no: 1,
    name: "render_bundle_gzip",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "data_json",
    kind: "scalar",
    T: 12,
    opt: !0
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "content_revision",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(CZ)
  }, {
    no: 6,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(IZ)
  }]),
  QAn = {
    typeName: "aiserver.v1.AppPublishService",
    methods: {
      publishApp: {
        name: "PublishApp",
        I: wAn,
        O: MZ,
        kind: c.Unary
      },
      getPublishStatus: {
        name: "GetPublishStatus",
        I: LAn,
        O: GAn,
        kind: c.Unary
      },
      listApps: {
        name: "ListApps",
        I: xAn,
        O: BAn,
        kind: c.Unary
      },
      unpublishApp: {
        name: "UnpublishApp",
        I: FAn,
        O: qAn,
        kind: c.Unary
      },
      updateApp: {
        name: "UpdateApp",
        I: HAn,
        O: VAn,
        kind: c.Unary
      },
      createAppsGateTicket: {
        name: "CreateAppsGateTicket",
        I: WAn,
        O: KAn,
        kind: c.Unary
      },
      resolvePublishedApp: {
        name: "ResolvePublishedApp",
        I: $An,
        O: zAn,
        kind: c.Unary
      },
      resolvePublishedPage: {
        name: "ResolvePublishedPage",
        I: YAn,
        O: jAn,
        kind: c.Unary
      },
      getPublishedPagePayload: {
        name: "GetPublishedPagePayload",
        I: XAn,
        O: JAn,
        kind: c.Unary
      },
      proposePublish: {
        name: "ProposePublish",
        I: IAn,
        O: NZ,
        kind: c.Unary
      },
      proposeAgentPublish: {
        name: "ProposeAgentPublish",
        I: AAn,
        O: NZ,
        kind: c.Unary
      },
      listPublishProposals: {
        name: "ListPublishProposals",
        I: NAn,
        O: MAn,
        kind: c.Unary
      },
      confirmPublishProposal: {
        name: "ConfirmPublishProposal",
        I: OAn,
        O: PAn,
        kind: c.Unary
      },
      dismissPublishProposal: {
        name: "DismissPublishProposal",
        I: bAn,
        O: DAn,
        kind: c.Unary
      },
      setAppSecrets: {
        name: "SetAppSecrets",
        I: uAn,
        O: pAn,
        kind: c.Unary
      },
      deleteAppSecrets: {
        name: "DeleteAppSecrets",
        I: _An,
        O: TAn,
        kind: c.Unary
      },
      listAppSecrets: {
        name: "ListAppSecrets",
        I: gAn,
        O: kAn,
        kind: c.Unary
      },
      syncAppSecrets: {
        name: "SyncAppSecrets",
        I: vAn,
        O: hAn,
        kind: c.Unary
      },
      applyAppSecrets: {
        name: "ApplyAppSecrets",
        I: fAn,
        O: EAn,
        kind: c.Unary
      },
      requestAppSecrets: {
        name: "RequestAppSecrets",
        I: RAn,
        O: SAn,
        kind: c.Unary
      },
      resolveDraftApp: {
        name: "ResolveDraftApp",
        I: mAn,
        O: cAn,
        kind: c.Unary
      }
    }
  };
T(), T();