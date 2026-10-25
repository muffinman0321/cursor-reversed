var W6E = x.makeEnum("aiserver.v1.UploadStatus", [{
    no: 0,
    name: "UPLOAD_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UPLOAD_STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "UPLOAD_STATUS_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 3,
    name: "UPLOAD_STATUS_FAILED",
    localName: "FAILED"
  }, {
    no: 4,
    name: "UPLOAD_STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }]),
  G6E = x.makeMessageType("aiserver.v1.RescrapeDocsRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "force_reupload",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  q6E = x.makeMessageType("aiserver.v1.RescrapeDocsRequestV2", () => [{
    no: 1,
    name: "new_doc_req",
    kind: "message",
    T: Byb
  }, {
    no: 2,
    name: "force_reupload",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Oyb = x.makeMessageType("aiserver.v1.RescrapeDocsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "new_doc_identifier",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  z6E = x.makeMessageType("aiserver.v1.UploadedStatusRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  V6E = x.makeMessageType("aiserver.v1.UploadDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  Fyb = x.makeMessageType("aiserver.v1.GetPagesRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  K6E = x.makeMessageType("aiserver.v1.GetDocRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  Y6E = x.makeMessageType("aiserver.v1.ProtoDoc", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "doc_url_root",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "doc_url_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "is_different_prefix",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "last_uploaded_at",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "upload_status",
    kind: "message",
    T: kKs
  }, {
    no: 12,
    name: "show_to_all_users",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 14,
    name: "custom_instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "pages",
    kind: "message",
    T: X6E,
    repeated: !0
  }, {
    no: 16,
    name: "publish_to_team",
    kind: "scalar",
    T: 8
  }]),
  X6E = x.makeMessageType("aiserver.v1.ProtoDocPage", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  Q6E = x.makeMessageType("aiserver.v1.Pages", () => [{
    no: 1,
    name: "pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "page_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Z6E = x.makeMessageType("aiserver.v1.MarkAsPublicRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "password",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }]),
  Byb = x.makeMessageType("aiserver.v1.NewDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: MUo
  }, {
    no: 4,
    name: "ignore_prefixes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "ignore_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "custom_instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "publish_to_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "client_handles_uuid",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Uyb = x.makeMessageType("aiserver.v1.UploadResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: x.getEnumType(J6E)
  }, {
    no: 2,
    name: "progress",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "similar_doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "uploaded_pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "doc_uuid",
    kind: "scalar",
    T: 9
  }]),
  J6E = x.makeEnum("aiserver.v1.UploadResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }, {
    no: 3,
    name: "STATUS_ALREADY_EXISTS",
    localName: "ALREADY_EXISTS"
  }, {
    no: 4,
    name: "STATUS_SIMILAR_ALREADY_EXISTS",
    localName: "SIMILAR_ALREADY_EXISTS"
  }]),
  kKs = x.makeMessageType("aiserver.v1.UploadedStatus", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: x.getEnumType(e5E)
  }, {
    no: 2,
    name: "uploaded_pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  e5E = x.makeEnum("aiserver.v1.UploadedStatus.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 2,
    name: "STATUS_SUCCEEDED",
    localName: "SUCCEEDED"
  }, {
    no: 3,
    name: "STATUS_FAILED",
    localName: "FAILED"
  }, {
    no: 4,
    name: "STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }]),
  t5E = x.makeMessageType("aiserver.v1.UpsertDocsRequest", () => [{
    no: 1,
    name: "upload_status",
    kind: "enum",
    T: x.getEnumType(W6E),
    opt: !0
  }, {
    no: 2,
    name: "ignore_index_prefix",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "doc_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  n5E = x.makeMessageType("aiserver.v1.UpsertDocsResponse", () => [{
    no: 1,
    name: "responses",
    kind: "message",
    T: Uyb,
    repeated: !0
  }]);
hr();
var jyb = {
  typeName: "aiserver.v1.UploadService",
  methods: {
    uploadDocumentation: {
      name: "UploadDocumentation",
      I: Byb,
      O: Uyb,
      kind: Se.Unary
    },
    uploadDocumentationStatus: {
      name: "UploadDocumentationStatus",
      I: V6E,
      O: kKs,
      kind: Se.Unary
    },
    markAsPublic: {
      name: "MarkAsPublic",
      I: Z6E,
      O: kKs,
      kind: Se.Unary
    },
    uploadStatus: {
      name: "UploadStatus",
      I: z6E,
      O: kKs,
      kind: Se.Unary
    },
    getPages: {
      name: "GetPages",
      I: Fyb,
      O: Q6E,
      kind: Se.Unary
    },
    getDoc: {
      name: "GetDoc",
      I: K6E,
      O: Y6E,
      kind: Se.Unary
    },
    rescrapeDocs: {
      name: "RescrapeDocs",
      I: G6E,
      O: Oyb,
      kind: Se.Unary
    },
    rescrapeDocsV2: {
      name: "RescrapeDocsV2",
      I: q6E,
      O: Oyb,
      kind: Se.Unary
    },
    upsertAllDocs: {
      name: "UpsertAllDocs",
      I: t5E,
      O: n5E,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var $yb = x.makeEnum("aiserver.v1.PlanType", [{
    no: 0,
    name: "PLAN_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PLAN_TYPE_FREE",
    localName: "FREE"
  }, {
    no: 2,
    name: "PLAN_TYPE_FREE_TRIAL",
    localName: "FREE_TRIAL"
  }, {
    no: 3,
    name: "PLAN_TYPE_PRO",
    localName: "PRO"
  }, {
    no: 4,
    name: "PLAN_TYPE_PRO_STUDENT",
    localName: "PRO_STUDENT"
  }, {
    no: 5,
    name: "PLAN_TYPE_PRO_PLUS",
    localName: "PRO_PLUS"
  }, {
    no: 6,
    name: "PLAN_TYPE_ULTRA",
    localName: "ULTRA"
  }, {
    no: 7,
    name: "PLAN_TYPE_TEAM",
    localName: "TEAM"
  }, {
    no: 8,
    name: "PLAN_TYPE_ENTERPRISE",
    localName: "ENTERPRISE"
  }, {
    no: 9,
    name: "PLAN_TYPE_PREMIUM",
    localName: "PREMIUM"
  }, {
    no: 10,
    name: "PLAN_TYPE_PLUS",
    localName: "PLUS"
  }, {
    no: 11,
    name: "PLAN_TYPE_SUPER",
    localName: "SUPER"
  }, {
    no: 12,
    name: "PLAN_TYPE_UNIFIED_ULTRA",
    localName: "UNIFIED_ULTRA"
  }]),
  Hyb = x.makeEnum("aiserver.v1.ScenarioType", [{
    no: 0,
    name: "SCENARIO_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCENARIO_TYPE_PLAN_LIMIT",
    localName: "PLAN_LIMIT"
  }, {
    no: 2,
    name: "SCENARIO_TYPE_TIER_1_LIMIT",
    localName: "TIER_1_LIMIT"
  }, {
    no: 3,
    name: "SCENARIO_TYPE_TIER_2_LIMIT",
    localName: "TIER_2_LIMIT"
  }, {
    no: 4,
    name: "SCENARIO_TYPE_TIER_3_LIMIT",
    localName: "TIER_3_LIMIT"
  }, {
    no: 5,
    name: "SCENARIO_TYPE_ON_DEMAND_LIMIT",
    localName: "ON_DEMAND_LIMIT"
  }, {
    no: 6,
    name: "SCENARIO_TYPE_TEAM_ON_DEMAND_LIMIT",
    localName: "TEAM_ON_DEMAND_LIMIT"
  }, {
    no: 7,
    name: "SCENARIO_TYPE_MONTHLY_LIMIT",
    localName: "MONTHLY_LIMIT"
  }, {
    no: 8,
    name: "SCENARIO_TYPE_POOLED_LIMIT",
    localName: "POOLED_LIMIT"
  }, {
    no: 9,
    name: "SCENARIO_TYPE_WEEKLY_LIMIT",
    localName: "WEEKLY_LIMIT"
  }]),
  i5E = x.makeEnum("aiserver.v1.SyntheticUsageType", [{
    no: 0,
    name: "SYNTHETIC_USAGE_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SYNTHETIC_USAGE_TYPE_INCLUDED",
    localName: "INCLUDED"
  }, {
    no: 2,
    name: "SYNTHETIC_USAGE_TYPE_ON_DEMAND",
    localName: "ON_DEMAND"
  }]),
  r5E = x.makeMessageType("aiserver.v1.GetAllSimulationsRequest", []),
  s5E = x.makeMessageType("aiserver.v1.GetAllSimulationsResponse", () => [{
    no: 1,
    name: "simulations",
    kind: "message",
    T: p5E,
    repeated: !0
  }]),
  o5E = x.makeMessageType("aiserver.v1.GetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  a5E = x.makeMessageType("aiserver.v1.GetSimulationResponse", () => [{
    no: 1,
    name: "simulation",
    kind: "message",
    T: Wyb
  }]),
  l5E = x.makeMessageType("aiserver.v1.SetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "config",
    kind: "message",
    T: h5E
  }]),
  c5E = x.makeMessageType("aiserver.v1.SetSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  u5E = x.makeMessageType("aiserver.v1.ClearSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  d5E = x.makeMessageType("aiserver.v1.ClearSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  h5E = x.makeMessageType("aiserver.v1.ScenarioConfig", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: x.getEnumType($yb)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: x.getEnumType(Hyb)
  }, {
    no: 3,
    name: "can_edit_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Wyb = x.makeMessageType("aiserver.v1.SimulationData", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: x.getEnumType($yb)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: x.getEnumType(Hyb)
  }, {
    no: 3,
    name: "can_edit_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "is_from_anybot",
    kind: "scalar",
    T: 8
  }]),
  p5E = x.makeMessageType("aiserver.v1.SimulationWithUser", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "last_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "simulation",
    kind: "message",
    T: Wyb
  }]),
  m5E = x.makeMessageType("aiserver.v1.AddSyntheticUsageRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "input_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "output_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "cache_read_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "cache_write_tokens",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "revenue_milli_cents",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "usage_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "usage_type",
    kind: "enum",
    T: x.getEnumType(i5E),
    opt: !0
  }, {
    no: 11,
    name: "counted_tier",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  f5E = x.makeMessageType("aiserver.v1.AddSyntheticUsageResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  g5E = x.makeMessageType("aiserver.v1.SyntheticXaiBillingMeter", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "units",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "list_cost_ticks",
    kind: "scalar",
    T: 3
  }]),
  v5E = x.makeMessageType("aiserver.v1.SyntheticXaiBillingEventInput", () => [{
    no: 1,
    name: "xai_team_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "xai_user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "xai_api_key_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "product",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "model_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "meters",
    kind: "message",
    T: g5E,
    repeated: !0
  }, {
    no: 7,
    name: "event_time",
    kind: "message",
    T: Fs
  }, {
    no: 8,
    name: "transaction_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "usage_item_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "is_merged_team",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  _5E = x.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsRequest", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: v5E,
    repeated: !0
  }]),
  b5E = x.makeMessageType("aiserver.v1.SyntheticXaiBillingEventAcknowledgment", () => [{
    no: 1,
    name: "transaction_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "usage_item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_time",
    kind: "message",
    T: Fs
  }]),
  y5E = x.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsResponse", () => [{
    no: 1,
    name: "acknowledgments",
    kind: "message",
    T: b5E,
    repeated: !0
  }]);
hr();
var S5E = {
  typeName: "aiserver.v1.UsageSimulationService",
  methods: {
    getSimulation: {
      name: "GetSimulation",
      I: o5E,
      O: a5E,
      kind: Se.Unary
    },
    setSimulation: {
      name: "SetSimulation",
      I: l5E,
      O: c5E,
      kind: Se.Unary
    },
    clearSimulation: {
      name: "ClearSimulation",
      I: u5E,
      O: d5E,
      kind: Se.Unary
    },
    getAllSimulations: {
      name: "GetAllSimulations",
      I: r5E,
      O: s5E,
      kind: Se.Unary
    },
    addSyntheticUsage: {
      name: "AddSyntheticUsage",
      I: m5E,
      O: f5E,
      kind: Se.Unary
    },
    emitSyntheticXaiBillingEvents: {
      name: "EmitSyntheticXaiBillingEvents",
      I: _5E,
      O: y5E,
      kind: Se.Unary
    }
  }
};
E(), E(), hr(), NBt(), qu(), rvn(), Vse(), Lu();
var k5E = x.makeEnum("aiserver.v1.LogLevel", [{
    no: 0,
    name: "LOG_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOG_LEVEL_INFO",
    localName: "INFO"
  }, {
    no: 2,
    name: "LOG_LEVEL_DEBUG",
    localName: "DEBUG"
  }, {
    no: 3,
    name: "LOG_LEVEL_WARN",
    localName: "WARN"
  }, {
    no: 4,
    name: "LOG_LEVEL_ERROR",
    localName: "ERROR"
  }, {
    no: 5,
    name: "LOG_LEVEL_FATAL",
    localName: "FATAL"
  }]),
  w5E = x.makeMessageType("aiserver.v1.TrackModelRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  C5E = x.makeMessageType("aiserver.v1.TrackModelResponse", []),
  T5E = x.makeMessageType("aiserver.v1.CallDiagnosticsExecutorRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics_args",
    kind: "message",
    T: usi
  }]),
  E5E = x.makeMessageType("aiserver.v1.CallDiagnosticsExecutorResponse", () => [{
    no: 1,
    name: "diagnostics_result",
    kind: "message",
    T: Ftt
  }]),
  I5E = x.makeMessageType("aiserver.v1.ExecRequest", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "cwd",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  x5E = x.makeMessageType("aiserver.v1.ExecResponse", () => [{
    no: 1,
    name: "stdout",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stderr",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "exit_code",
    kind: "scalar",
    T: 5
  }]),
  A5E = x.makeMessageType("aiserver.v1.WarmCursorServerRequest", () => [{
    no: 1,
    name: "commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "port",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "connection_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  R5E = x.makeMessageType("aiserver.v1.WarmCursorServerResponse", []),
  P5E = x.makeMessageType("aiserver.v1.GetExplicitContextRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  M5E = x.makeMessageType("aiserver.v1.GetExplicitContextResponse", () => [{
    no: 1,
    name: "explicit_context",
    kind: "message",
    T: Q9
  }]),
  D5E = x.makeMessageType("aiserver.v1.GetEnvironmentInfoRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  N5E = x.makeMessageType("aiserver.v1.GetEnvironmentInfoResponse", () => [{
    no: 1,
    name: "environment_info",
    kind: "message",
    T: Ewr
  }]),
  L5E = x.makeMessageType("aiserver.v1.GetFileStatsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  O5E = x.makeMessageType("aiserver.v1.GetFileStatsResponse", () => [{
    no: 1,
    name: "file_stats",
    kind: "message",
    T: F5E,
    repeated: !0
  }]),
  F5E = x.makeMessageType("aiserver.v1.GetFileStatsResponse.Stat", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path_exists",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_file",
    kind: "scalar",
    T: 8
  }], {
    localName: "GetFileStatsResponse_Stat"
  }),
  B5E = x.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: kHo
  }]),
  U5E = x.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsResponse", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: XTr
  }]),
  j5E = x.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenRequest", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  $5E = x.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenResponse", []),
  H5E = x.makeMessageType("aiserver.v1.PingRequest", []),
  W5E = x.makeMessageType("aiserver.v1.PingResponse", []),
  G5E = x.makeMessageType("aiserver.v1.ReadTextFileRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  q5E = x.makeMessageType("aiserver.v1.ReadTextFileResponse", () => [{
    no: 1,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path_does_not_exist",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "was_truncated",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_not_a_file",
    kind: "scalar",
    T: 8
  }]),
  z5E = x.makeMessageType("aiserver.v1.WriteTextFileRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "get_new_linter_errors",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  V5E = x.makeMessageType("aiserver.v1.WriteTextFileResponse", () => [{
    no: 1,
    name: "new_linter_errors",
    kind: "message",
    T: qde,
    repeated: !0
  }]),
  K5E = x.makeMessageType("aiserver.v1.SyncIndexRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_info",
    kind: "message",
    T: Nx
  }, {
    no: 3,
    name: "path_encryption_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "indexing_progress_threshold",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 5,
    name: "async",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Y5E = x.makeMessageType("aiserver.v1.SyncIndexResponse", []),
  X5E = x.makeMessageType("aiserver.v1.UpgradeRequest", []),
  Q5E = x.makeMessageType("aiserver.v1.UpgradeResponse", () => [{
    no: 1,
    name: "version",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_port",
    kind: "scalar",
    T: 9
  }]),
  Z5E = x.makeMessageType("aiserver.v1.CallClientSideV2ToolRequest", () => [{
    no: 1,
    name: "tool_call",
    kind: "message",
    T: Gke
  }, {
    no: 2,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "composer_id",
    kind: "scalar",
    T: 9
  }]),
  J5E = x.makeMessageType("aiserver.v1.CallClientSideV2ToolResponse", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: O3
  }]),
  eFE = x.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenRequest", () => [{
    no: 1,
    name: "github_access_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hostname",
    kind: "scalar",
    T: 9
  }]),
  tFE = x.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenResponse", []),
  nFE = x.makeMessageType("aiserver.v1.GetWorkspaceChangesHashRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "base_ref",
    kind: "scalar",
    T: 9
  }]),
  iFE = x.makeMessageType("aiserver.v1.GetWorkspaceChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  rFE = x.makeMessageType("aiserver.v1.GetLinterErrorsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  sFE = x.makeMessageType("aiserver.v1.GetLinterErrorsResponse", () => [{
    no: 1,
    name: "linter_errors",
    kind: "message",
    T: rF,
    repeated: !0
  }]),
  oFE = x.makeMessageType("aiserver.v1.GetLogsRequest", () => [{
    no: 1,
    name: "max_num_logs",
    kind: "scalar",
    T: 13
  }]),
  aFE = x.makeMessageType("aiserver.v1.LogEntry", () => [{
    no: 1,
    name: "log_timestamp",
    kind: "message",
    T: Fs
  }, {
    no: 2,
    name: "log_level",
    kind: "enum",
    T: x.getEnumType(k5E)
  }, {
    no: 3,
    name: "log_data",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "context",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  lFE = x.makeMessageType("aiserver.v1.GetLogsResponse", () => [{
    no: 1,
    name: "log_entries",
    kind: "message",
    T: aFE,
    repeated: !0
  }, {
    no: 2,
    name: "has_more_logs",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "num_dropped_logs",
    kind: "scalar",
    T: 13
  }]),
  cFE = x.makeMessageType("aiserver.v1.InstallExtensionsRequest", () => [{
    no: 1,
    name: "extensions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "devcontainer_directory",
    kind: "scalar",
    T: 9
  }]),
  uFE = x.makeMessageType("aiserver.v1.InstallExtensionsResponse", () => [{
    no: 1,
    name: "installed",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "failed",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  dFE = x.makeMessageType("aiserver.v1.GetMcpToolsRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "browser_integration_preference",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  hFE = x.makeMessageType("aiserver.v1.GetMcpToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: Vbt,
    repeated: !0
  }]);
hr(), qu();
var pFE = {
    typeName: "aiserver.v1.VmDaemonService",
    methods: {
      syncIndex: {
        name: "SyncIndex",
        I: K5E,
        O: Y5E,
        kind: Se.Unary
      },
      compileRepoIncludeExcludePatterns: {
        name: "CompileRepoIncludeExcludePatterns",
        I: B5E,
        O: U5E,
        kind: Se.Unary
      },
      upgrade: {
        name: "Upgrade",
        I: X5E,
        O: Q5E,
        kind: Se.Unary
      },
      ping: {
        name: "Ping",
        I: H5E,
        O: W5E,
        kind: Se.Unary
      },
      exec: {
        name: "Exec",
        I: I5E,
        O: x5E,
        kind: Se.Unary
      },
      callClientSideV2Tool: {
        name: "CallClientSideV2Tool",
        I: Z5E,
        O: J5E,
        kind: Se.Unary
      },
      readTextFile: {
        name: "ReadTextFile",
        I: G5E,
        O: q5E,
        kind: Se.Unary
      },
      writeTextFile: {
        name: "WriteTextFile",
        I: z5E,
        O: V5E,
        kind: Se.Unary
      },
      getFileStats: {
        name: "GetFileStats",
        I: L5E,
        O: O5E,
        kind: Se.Unary
      },
      getExplicitContext: {
        name: "GetExplicitContext",
        I: P5E,
        O: M5E,
        kind: Se.Unary
      },
      getEnvironmentInfo: {
        name: "GetEnvironmentInfo",
        I: D5E,
        O: N5E,
        kind: Se.Unary
      },
      provideTemporaryAccessToken: {
        name: "ProvideTemporaryAccessToken",
        I: j5E,
        O: $5E,
        kind: Se.Unary
      },
      warmCursorServer: {
        name: "WarmCursorServer",
        I: A5E,
        O: R5E,
        kind: Se.Unary
      },
      refreshGitHubAccessToken: {
        name: "RefreshGitHubAccessToken",
        I: eFE,
        O: tFE,
        kind: Se.Unary
      },
      getWorkspaceChangesHash: {
        name: "GetWorkspaceChangesHash",
        I: nFE,
        O: iFE,
        kind: Se.Unary
      },
      getDiff: {
        name: "GetDiff",
        I: N$e,
        O: jke,
        kind: Se.Unary
      },
      getLinterErrors: {
        name: "GetLinterErrors",
        I: rFE,
        O: sFE,
        kind: Se.Unary
      },
      getLogs: {
        name: "GetLogs",
        I: oFE,
        O: lFE,
        kind: Se.Unary
      },
      installExtensions: {
        name: "InstallExtensions",
        I: cFE,
        O: uFE,
        kind: Se.Unary
      },
      getMcpTools: {
        name: "GetMcpTools",
        I: dFE,
        O: hFE,
        kind: Se.Unary
      },
      trackModel: {
        name: "TrackModel",
        I: w5E,
        O: C5E,
        kind: Se.Unary
      },
      callDiagnosticsExecutor: {
        name: "CallDiagnosticsExecutor",
        I: T5E,
        O: E5E,
        kind: Se.Unary
      }
    }
  },
  Gyb = {
    "aiserver.v1.AgentStoreService": X_b,
    "aiserver.v1.RepositoryService": gdl,
    "aiserver.v1.GitIndexService": G1f,
    "aiserver.v1.AiProjectService": cIE,
    "aiserver.v1.ShadowWorkspaceService": E_b,
    "aiserver.v1.AiBranchService": RIE,
    "aiserver.v1.BidiService": PIE,
    "aiserver.v1.BugbotService": z2l,
    "aiserver.v1.ChatService": tbb,
    "aiserver.v1.ReplayChatService": MIE,
    "aiserver.v1.FileSyncService": DIE,
    "aiserver.v1.CppService": frs,
    "aiserver.v1.CmdKService": SUn,
    "aiserver.v1.FastApplyService": NIE,
    "aiserver.v1.LinterService": LIE,
    "aiserver.v1.MetricsService": pCE,
    "aiserver.v1.PerformanceEventService": I_b,
    "aiserver.v1.ProfilingService": x_b,
    "aiserver.v1.WebProfilingService": A_b,
    "aiserver.v1.TraceService": sKs,
    "aiserver.v1.ToolCallEventService": mCE,
    "aiserver.v1.ChatRequestEventService": fCE,
    "aiserver.v1.AiService": C4e,
    "aiserver.v1.AnalyticsService": fxn,
    "aiserver.v1.AppPublishService": fPl,
    "aiserver.v1.AuthService": rbb,
    "aiserver.v1.AutomationsService": sbb,
    "aiserver.v1.AutopilotService": ZxE,
    "aiserver.v1.FullSelfDrivingService": JxE,
    "aiserver.v1.MCPRegistryService": chl,
    "aiserver.v1.DashboardService": Urn,
    "aiserver.v1.SCMService": j3i,
    "aiserver.v1.BackgroundComposerService": sQt,
    "aiserver.v1.BugbotAdminService": uAE,
    "aiserver.v1.CiMetricsService": CAE,
    "aiserver.v1.ClientLoggerService": _bb,
    "aiserver.v1.CodebaseProtectionService": RAE,
    "aiserver.v1.CodebaseSnapshotService": nRE,
    "aiserver.v1.ConversationsService": ybb,
    "aiserver.v1.CursorPredictionService": aRE,
    "aiserver.v1.CustomerEvalsService": Dbb,
    "aiserver.v1.DebuggerService": TRE,
    "aiserver.v1.DeeplinkService": DRE,
    "aiserver.v1.EnterpriseAdminService": b2E,
    "aiserver.v1.EvalTrackingService": JPE,
    "aiserver.v1.GitGraphService": xME,
    "aiserver.v1.GkwService": WME,
    "aiserver.v1.SandBoxService": GME,
    "aiserver.v1.GrokBotService": i3l,
    "aiserver.v1.HallucinatedFunctionsService": hDE,
    "aiserver.v1.HealthService": tyb,
    "aiserver.v1.InAppAdService": tNi,
    "aiserver.v1.InferenceService": P3E,
    "aiserver.v1.MarketplaceService": N3E,
    "aiserver.v1.McpToolService": yml,
    "aiserver.v1.NetworkService": U3E,
    "aiserver.v1.OnboardingChecklistService": gyb,
    "aiserver.v1.OnlineMetricsService": q3E,
    "aiserver.v1.PrivateInferenceService": cNE,
    "aiserver.v1.RecommendedActionsService": m3l,
    "aiserver.v1.RelayService": TLE,
    "aiserver.v1.RemoteAgentHostPresenceService": nNi,
    "aiserver.v1.RequestReplayService": MLE,
    "aiserver.v1.ReviewService": DLE,
    "aiserver.v1.SandLimitSimulationService": WLE,
    "aiserver.v1.SchedulerService": tOE,
    "aiserver.v1.DistributorService": nOE,
    "aiserver.v1.ServerConfigService": Ayb,
    "aiserver.v1.SuperGrokPairReleaseService": uOE,
    "aiserver.v1.TeamCreditsService": vOE,
    "aiserver.v1.ChatRequestEventV2Service": kOE,
    "aiserver.v1.UnifiedDashboardService": $6E,
    "aiserver.v1.XaiUnificationPartnerService": H6E,
    "aiserver.v1.UploadService": jyb,
    "aiserver.v1.UsageSimulationService": S5E,
    "aiserver.v1.VmDaemonService": pFE
  };
E(), E(), qle(), hr(), E(), hr(), j$(), qle();