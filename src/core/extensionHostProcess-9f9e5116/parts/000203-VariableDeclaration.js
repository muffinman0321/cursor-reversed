var $Va = t.makeEnum("aiserver.v1.UploadStatus", [{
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
  zVa = t.makeMessageType("aiserver.v1.RescrapeDocsRequest", () => [{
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
  YVa = t.makeMessageType("aiserver.v1.RescrapeDocsRequestV2", () => [{
    no: 1,
    name: "new_doc_req",
    kind: "message",
    T: rme
  }, {
    no: 2,
    name: "force_reupload",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  tme = t.makeMessageType("aiserver.v1.RescrapeDocsResponse", () => [{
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
  jVa = t.makeMessageType("aiserver.v1.UploadedStatusRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  XVa = t.makeMessageType("aiserver.v1.UploadDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  JVa = t.makeMessageType("aiserver.v1.GetPagesRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  QVa = t.makeMessageType("aiserver.v1.GetDocRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  ZVa = t.makeMessageType("aiserver.v1.ProtoDoc", () => [{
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
    T: $C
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
    T: eWa,
    repeated: !0
  }, {
    no: 16,
    name: "publish_to_team",
    kind: "scalar",
    T: 8
  }]),
  eWa = t.makeMessageType("aiserver.v1.ProtoDocPage", () => [{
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
  nWa = t.makeMessageType("aiserver.v1.Pages", () => [{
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
  aWa = t.makeMessageType("aiserver.v1.MarkAsPublicRequest", () => [{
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
  rme = t.makeMessageType("aiserver.v1.NewDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: $J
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
  sme = t.makeMessageType("aiserver.v1.UploadResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(tWa)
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
  tWa = t.makeEnum("aiserver.v1.UploadResponse.Status", [{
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
  $C = t.makeMessageType("aiserver.v1.UploadedStatus", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: t.getEnumType(rWa)
  }, {
    no: 2,
    name: "uploaded_pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  rWa = t.makeEnum("aiserver.v1.UploadedStatus.Status", [{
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
  sWa = t.makeMessageType("aiserver.v1.UpsertDocsRequest", () => [{
    no: 1,
    name: "upload_status",
    kind: "enum",
    T: t.getEnumType($Va),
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
  oWa = t.makeMessageType("aiserver.v1.UpsertDocsResponse", () => [{
    no: 1,
    name: "responses",
    kind: "message",
    T: sme,
    repeated: !0
  }]),
  iWa = {
    typeName: "aiserver.v1.UploadService",
    methods: {
      uploadDocumentation: {
        name: "UploadDocumentation",
        I: rme,
        O: sme,
        kind: c.Unary
      },
      uploadDocumentationStatus: {
        name: "UploadDocumentationStatus",
        I: XVa,
        O: $C,
        kind: c.Unary
      },
      markAsPublic: {
        name: "MarkAsPublic",
        I: aWa,
        O: $C,
        kind: c.Unary
      },
      uploadStatus: {
        name: "UploadStatus",
        I: jVa,
        O: $C,
        kind: c.Unary
      },
      getPages: {
        name: "GetPages",
        I: JVa,
        O: nWa,
        kind: c.Unary
      },
      getDoc: {
        name: "GetDoc",
        I: QVa,
        O: ZVa,
        kind: c.Unary
      },
      rescrapeDocs: {
        name: "RescrapeDocs",
        I: zVa,
        O: tme,
        kind: c.Unary
      },
      rescrapeDocsV2: {
        name: "RescrapeDocsV2",
        I: YVa,
        O: tme,
        kind: c.Unary
      },
      upsertAllDocs: {
        name: "UpsertAllDocs",
        I: sWa,
        O: oWa,
        kind: c.Unary
      }
    }
  };
T(), T();
var ome = t.makeEnum("aiserver.v1.PlanType", [{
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
  ime = t.makeEnum("aiserver.v1.ScenarioType", [{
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
  lWa = t.makeEnum("aiserver.v1.SyntheticUsageType", [{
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
  mWa = t.makeMessageType("aiserver.v1.GetAllSimulationsRequest", []),
  cWa = t.makeMessageType("aiserver.v1.GetAllSimulationsResponse", () => [{
    no: 1,
    name: "simulations",
    kind: "message",
    T: vWa,
    repeated: !0
  }]),
  dWa = t.makeMessageType("aiserver.v1.GetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  uWa = t.makeMessageType("aiserver.v1.GetSimulationResponse", () => [{
    no: 1,
    name: "simulation",
    kind: "message",
    T: lme
  }]),
  pWa = t.makeMessageType("aiserver.v1.SetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "config",
    kind: "message",
    T: kWa
  }]),
  _Wa = t.makeMessageType("aiserver.v1.SetSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  TWa = t.makeMessageType("aiserver.v1.ClearSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  gWa = t.makeMessageType("aiserver.v1.ClearSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  kWa = t.makeMessageType("aiserver.v1.ScenarioConfig", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: t.getEnumType(ome)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: t.getEnumType(ime)
  }, {
    no: 3,
    name: "can_edit_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  lme = t.makeMessageType("aiserver.v1.SimulationData", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: t.getEnumType(ome)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: t.getEnumType(ime)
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
  vWa = t.makeMessageType("aiserver.v1.SimulationWithUser", () => [{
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
    T: lme
  }]),
  hWa = t.makeMessageType("aiserver.v1.AddSyntheticUsageRequest", () => [{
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
    T: t.getEnumType(lWa),
    opt: !0
  }, {
    no: 11,
    name: "counted_tier",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  fWa = t.makeMessageType("aiserver.v1.AddSyntheticUsageResponse", () => [{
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
  EWa = t.makeMessageType("aiserver.v1.SyntheticXaiBillingMeter", () => [{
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
  RWa = t.makeMessageType("aiserver.v1.SyntheticXaiBillingEventInput", () => [{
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
    T: EWa,
    repeated: !0
  }, {
    no: 7,
    name: "event_time",
    kind: "message",
    T: D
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
  SWa = t.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsRequest", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: RWa,
    repeated: !0
  }]),
  yWa = t.makeMessageType("aiserver.v1.SyntheticXaiBillingEventAcknowledgment", () => [{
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
    T: D
  }]),
  CWa = t.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsResponse", () => [{
    no: 1,
    name: "acknowledgments",
    kind: "message",
    T: yWa,
    repeated: !0
  }]),
  IWa = {
    typeName: "aiserver.v1.UsageSimulationService",
    methods: {
      getSimulation: {
        name: "GetSimulation",
        I: dWa,
        O: uWa,
        kind: c.Unary
      },
      setSimulation: {
        name: "SetSimulation",
        I: pWa,
        O: _Wa,
        kind: c.Unary
      },
      clearSimulation: {
        name: "ClearSimulation",
        I: TWa,
        O: gWa,
        kind: c.Unary
      },
      getAllSimulations: {
        name: "GetAllSimulations",
        I: mWa,
        O: cWa,
        kind: c.Unary
      },
      addSyntheticUsage: {
        name: "AddSyntheticUsage",
        I: hWa,
        O: fWa,
        kind: c.Unary
      },
      emitSyntheticXaiBillingEvents: {
        name: "EmitSyntheticXaiBillingEvents",
        I: SWa,
        O: CWa,
        kind: c.Unary
      }
    }
  };
T(), T();
var AWa = t.makeEnum("aiserver.v1.LogLevel", [{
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
  NWa = t.makeMessageType("aiserver.v1.TrackModelRequest", () => [{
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
  MWa = t.makeMessageType("aiserver.v1.TrackModelResponse", []),
  OWa = t.makeMessageType("aiserver.v1.CallDiagnosticsExecutorRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics_args",
    kind: "message",
    T: J9
  }]),
  PWa = t.makeMessageType("aiserver.v1.CallDiagnosticsExecutorResponse", () => [{
    no: 1,
    name: "diagnostics_result",
    kind: "message",
    T: Q9
  }]),
  bWa = t.makeMessageType("aiserver.v1.ExecRequest", () => [{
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
  DWa = t.makeMessageType("aiserver.v1.ExecResponse", () => [{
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
  UWa = t.makeMessageType("aiserver.v1.WarmCursorServerRequest", () => [{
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
  wWa = t.makeMessageType("aiserver.v1.WarmCursorServerResponse", []),
  LWa = t.makeMessageType("aiserver.v1.GetExplicitContextRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  GWa = t.makeMessageType("aiserver.v1.GetExplicitContextResponse", () => [{
    no: 1,
    name: "explicit_context",
    kind: "message",
    T: Pa
  }]),
  xWa = t.makeMessageType("aiserver.v1.GetEnvironmentInfoRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  BWa = t.makeMessageType("aiserver.v1.GetEnvironmentInfoResponse", () => [{
    no: 1,
    name: "environment_info",
    kind: "message",
    T: _b
  }]),
  FWa = t.makeMessageType("aiserver.v1.GetFileStatsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  qWa = t.makeMessageType("aiserver.v1.GetFileStatsResponse", () => [{
    no: 1,
    name: "file_stats",
    kind: "message",
    T: HWa,
    repeated: !0
  }]),
  HWa = t.makeMessageType("aiserver.v1.GetFileStatsResponse.Stat", () => [{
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
  VWa = t.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: gY
  }]),
  WWa = t.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsResponse", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: kY
  }]),
  KWa = t.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenRequest", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  $Wa = t.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenResponse", []),
  zWa = t.makeMessageType("aiserver.v1.PingRequest", []),
  YWa = t.makeMessageType("aiserver.v1.PingResponse", []),
  jWa = t.makeMessageType("aiserver.v1.ReadTextFileRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  XWa = t.makeMessageType("aiserver.v1.ReadTextFileResponse", () => [{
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
  JWa = t.makeMessageType("aiserver.v1.WriteTextFileRequest", () => [{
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
  QWa = t.makeMessageType("aiserver.v1.WriteTextFileResponse", () => [{
    no: 1,
    name: "new_linter_errors",
    kind: "message",
    T: Or,
    repeated: !0
  }]),
  ZWa = t.makeMessageType("aiserver.v1.SyncIndexRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_info",
    kind: "message",
    T: En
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
  eKa = t.makeMessageType("aiserver.v1.SyncIndexResponse", []),
  nKa = t.makeMessageType("aiserver.v1.UpgradeRequest", []),
  aKa = t.makeMessageType("aiserver.v1.UpgradeResponse", () => [{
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
  tKa = t.makeMessageType("aiserver.v1.CallClientSideV2ToolRequest", () => [{
    no: 1,
    name: "tool_call",
    kind: "message",
    T: XT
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
  rKa = t.makeMessageType("aiserver.v1.CallClientSideV2ToolResponse", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: cu
  }]),
  sKa = t.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenRequest", () => [{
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
  oKa = t.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenResponse", []),
  iKa = t.makeMessageType("aiserver.v1.GetWorkspaceChangesHashRequest", () => [{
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
  lKa = t.makeMessageType("aiserver.v1.GetWorkspaceChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  mKa = t.makeMessageType("aiserver.v1.GetLinterErrorsRequest", () => [{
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
  cKa = t.makeMessageType("aiserver.v1.GetLinterErrorsResponse", () => [{
    no: 1,
    name: "linter_errors",
    kind: "message",
    T: Wa,
    repeated: !0
  }]),
  dKa = t.makeMessageType("aiserver.v1.GetLogsRequest", () => [{
    no: 1,
    name: "max_num_logs",
    kind: "scalar",
    T: 13
  }]),
  uKa = t.makeMessageType("aiserver.v1.LogEntry", () => [{
    no: 1,
    name: "log_timestamp",
    kind: "message",
    T: D
  }, {
    no: 2,
    name: "log_level",
    kind: "enum",
    T: t.getEnumType(AWa)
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
  pKa = t.makeMessageType("aiserver.v1.GetLogsResponse", () => [{
    no: 1,
    name: "log_entries",
    kind: "message",
    T: uKa,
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
  _Ka = t.makeMessageType("aiserver.v1.InstallExtensionsRequest", () => [{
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
  TKa = t.makeMessageType("aiserver.v1.InstallExtensionsResponse", () => [{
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
  gKa = t.makeMessageType("aiserver.v1.GetMcpToolsRequest", () => [{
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
  kKa = t.makeMessageType("aiserver.v1.GetMcpToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: JT,
    repeated: !0
  }]),
  vKa = {
    typeName: "aiserver.v1.VmDaemonService",
    methods: {
      syncIndex: {
        name: "SyncIndex",
        I: ZWa,
        O: eKa,
        kind: c.Unary
      },
      compileRepoIncludeExcludePatterns: {
        name: "CompileRepoIncludeExcludePatterns",
        I: VWa,
        O: WWa,
        kind: c.Unary
      },
      upgrade: {
        name: "Upgrade",
        I: nKa,
        O: aKa,
        kind: c.Unary
      },
      ping: {
        name: "Ping",
        I: zWa,
        O: YWa,
        kind: c.Unary
      },
      exec: {
        name: "Exec",
        I: bWa,
        O: DWa,
        kind: c.Unary
      },
      callClientSideV2Tool: {
        name: "CallClientSideV2Tool",
        I: tKa,
        O: rKa,
        kind: c.Unary
      },
      readTextFile: {
        name: "ReadTextFile",
        I: jWa,
        O: XWa,
        kind: c.Unary
      },
      writeTextFile: {
        name: "WriteTextFile",
        I: JWa,
        O: QWa,
        kind: c.Unary
      },
      getFileStats: {
        name: "GetFileStats",
        I: FWa,
        O: qWa,
        kind: c.Unary
      },
      getExplicitContext: {
        name: "GetExplicitContext",
        I: LWa,
        O: GWa,
        kind: c.Unary
      },
      getEnvironmentInfo: {
        name: "GetEnvironmentInfo",
        I: xWa,
        O: BWa,
        kind: c.Unary
      },
      provideTemporaryAccessToken: {
        name: "ProvideTemporaryAccessToken",
        I: KWa,
        O: $Wa,
        kind: c.Unary
      },
      warmCursorServer: {
        name: "WarmCursorServer",
        I: UWa,
        O: wWa,
        kind: c.Unary
      },
      refreshGitHubAccessToken: {
        name: "RefreshGitHubAccessToken",
        I: sKa,
        O: oKa,
        kind: c.Unary
      },
      getWorkspaceChangesHash: {
        name: "GetWorkspaceChangesHash",
        I: iKa,
        O: lKa,
        kind: c.Unary
      },
      getDiff: {
        name: "GetDiff",
        I: zd,
        O: Yd,
        kind: c.Unary
      },
      getLinterErrors: {
        name: "GetLinterErrors",
        I: mKa,
        O: cKa,
        kind: c.Unary
      },
      getLogs: {
        name: "GetLogs",
        I: dKa,
        O: pKa,
        kind: c.Unary
      },
      installExtensions: {
        name: "InstallExtensions",
        I: _Ka,
        O: TKa,
        kind: c.Unary
      },
      getMcpTools: {
        name: "GetMcpTools",
        I: gKa,
        O: kKa,
        kind: c.Unary
      },
      trackModel: {
        name: "TrackModel",
        I: NWa,
        O: MWa,
        kind: c.Unary
      },
      callDiagnosticsExecutor: {
        name: "CallDiagnosticsExecutor",
        I: OWa,
        O: PWa,
        kind: c.Unary
      }
    }
  },
  mme = {
    "aiserver.v1.AgentStoreService": Qdn,
    "aiserver.v1.RepositoryService": Zdn,
    "aiserver.v1.GitIndexService": eun,
    "aiserver.v1.AiProjectService": Run,
    "aiserver.v1.ShadowWorkspaceService": vU,
    "aiserver.v1.AiBranchService": Vun,
    "aiserver.v1.BidiService": Wun,
    "aiserver.v1.BugbotService": Kun,
    "aiserver.v1.ChatService": sTn,
    "aiserver.v1.ReplayChatService": oTn,
    "aiserver.v1.FileSyncService": iTn,
    "aiserver.v1.CppService": lTn,
    "aiserver.v1.CmdKService": hgn,
    "aiserver.v1.FastApplyService": Cgn,
    "aiserver.v1.LinterService": xgn,
    "aiserver.v1.MetricsService": vkn,
    "aiserver.v1.PerformanceEventService": hkn,
    "aiserver.v1.ProfilingService": fkn,
    "aiserver.v1.WebProfilingService": Ekn,
    "aiserver.v1.TraceService": Rkn,
    "aiserver.v1.ToolCallEventService": Skn,
    "aiserver.v1.ChatRequestEventService": ykn,
    "aiserver.v1.AiService": DIn,
    "aiserver.v1.AnalyticsService": tAn,
    "aiserver.v1.AppPublishService": QAn,
    "aiserver.v1.AuthService": VNn,
    "aiserver.v1.AutomationsService": JPn,
    "aiserver.v1.AutopilotService": ybn,
    "aiserver.v1.FullSelfDrivingService": _Dn,
    "aiserver.v1.MCPRegistryService": EDn,
    "aiserver.v1.DashboardService": oma,
    "aiserver.v1.SCMService": Cca,
    "aiserver.v1.BackgroundComposerService": y1a,
    "aiserver.v1.BugbotAdminService": w1a,
    "aiserver.v1.CiMetricsService": j1a,
    "aiserver.v1.ClientLoggerService": eya,
    "aiserver.v1.CodebaseProtectionService": sya,
    "aiserver.v1.CodebaseSnapshotService": Pya,
    "aiserver.v1.ConversationsService": Gya,
    "aiserver.v1.CursorPredictionService": Hya,
    "aiserver.v1.CustomerEvalsService": uCa,
    "aiserver.v1.DebuggerService": hCa,
    "aiserver.v1.DeeplinkService": ACa,
    "aiserver.v1.EnterpriseAdminService": pIa,
    "aiserver.v1.EvalTrackingService": zAa,
    "aiserver.v1.GitGraphService": RNa,
    "aiserver.v1.GkwService": GNa,
    "aiserver.v1.SandBoxService": PMa,
    "aiserver.v1.GrokBotService": G3a,
    "aiserver.v1.HallucinatedFunctionsService": sBa,
    "aiserver.v1.HealthService": iBa,
    "aiserver.v1.InAppAdService": vBa,
    "aiserver.v1.InferenceService": LFa,
    "aiserver.v1.MarketplaceService": BFa,
    "aiserver.v1.McpToolService": B5a,
    "aiserver.v1.NetworkService": W5a,
    "aiserver.v1.OnboardingChecklistService": e4a,
    "aiserver.v1.OnlineMetricsService": l4a,
    "aiserver.v1.PrivateInferenceService": I4a,
    "aiserver.v1.RecommendedActionsService": L4a,
    "aiserver.v1.RelayService": Q8a,
    "aiserver.v1.RemoteAgentHostPresenceService": Gqa,
    "aiserver.v1.RequestReplayService": Wqa,
    "aiserver.v1.ReviewService": E6a,
    "aiserver.v1.SandLimitSimulationService": P6a,
    "aiserver.v1.SchedulerService": V6a,
    "aiserver.v1.DistributorService": W6a,
    "aiserver.v1.ServerConfigService": sHa,
    "aiserver.v1.SuperGrokPairReleaseService": pHa,
    "aiserver.v1.TeamCreditsService": fHa,
    "aiserver.v1.ChatRequestEventV2Service": CHa,
    "aiserver.v1.UnifiedDashboardService": WVa,
    "aiserver.v1.XaiUnificationPartnerService": KVa,
    "aiserver.v1.UploadService": iWa,
    "aiserver.v1.UsageSimulationService": IWa,
    "aiserver.v1.VmDaemonService": vKa
  };
T(), T(), T(), T();