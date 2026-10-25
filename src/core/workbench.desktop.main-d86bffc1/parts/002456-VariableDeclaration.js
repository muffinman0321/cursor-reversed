var zgy = S.makeEnum("aiserver.v1.UploadStatus", [{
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
  Kgy = S.makeMessageType("aiserver.v1.RescrapeDocsRequest", () => [{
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
  Ygy = S.makeMessageType("aiserver.v1.RescrapeDocsRequestV2", () => [{
    no: 1,
    name: "new_doc_req",
    kind: "message",
    T: V7p
  }, {
    no: 2,
    name: "force_reupload",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  G7p = S.makeMessageType("aiserver.v1.RescrapeDocsResponse", () => [{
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
  Xgy = S.makeMessageType("aiserver.v1.UploadedStatusRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  Zgy = S.makeMessageType("aiserver.v1.UploadDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  j7p = S.makeMessageType("aiserver.v1.GetPagesRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  Qgy = S.makeMessageType("aiserver.v1.GetDocRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }]),
  Jgy = S.makeMessageType("aiserver.v1.ProtoDoc", () => [{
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
    T: Ibr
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
    T: efy,
    repeated: !0
  }, {
    no: 16,
    name: "publish_to_team",
    kind: "scalar",
    T: 8
  }]),
  efy = S.makeMessageType("aiserver.v1.ProtoDocPage", () => [{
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
  tfy = S.makeMessageType("aiserver.v1.Pages", () => [{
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
  nfy = S.makeMessageType("aiserver.v1.MarkAsPublicRequest", () => [{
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
  V7p = S.makeMessageType("aiserver.v1.NewDocumentationRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: qeo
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
  q7p = S.makeMessageType("aiserver.v1.UploadResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(ify)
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
  ify = S.makeEnum("aiserver.v1.UploadResponse.Status", [{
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
  Ibr = S.makeMessageType("aiserver.v1.UploadedStatus", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: S.getEnumType(rfy)
  }, {
    no: 2,
    name: "uploaded_pages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  rfy = S.makeEnum("aiserver.v1.UploadedStatus.Status", [{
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
  sfy = S.makeMessageType("aiserver.v1.UpsertDocsRequest", () => [{
    no: 1,
    name: "upload_status",
    kind: "enum",
    T: S.getEnumType(zgy),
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
  ofy = S.makeMessageType("aiserver.v1.UpsertDocsResponse", () => [{
    no: 1,
    name: "responses",
    kind: "message",
    T: q7p,
    repeated: !0
  }]);
yi();
var z7p = {
  typeName: "aiserver.v1.UploadService",
  methods: {
    uploadDocumentation: {
      name: "UploadDocumentation",
      I: V7p,
      O: q7p,
      kind: se.Unary
    },
    uploadDocumentationStatus: {
      name: "UploadDocumentationStatus",
      I: Zgy,
      O: Ibr,
      kind: se.Unary
    },
    markAsPublic: {
      name: "MarkAsPublic",
      I: nfy,
      O: Ibr,
      kind: se.Unary
    },
    uploadStatus: {
      name: "UploadStatus",
      I: Xgy,
      O: Ibr,
      kind: se.Unary
    },
    getPages: {
      name: "GetPages",
      I: j7p,
      O: tfy,
      kind: se.Unary
    },
    getDoc: {
      name: "GetDoc",
      I: Qgy,
      O: Jgy,
      kind: se.Unary
    },
    rescrapeDocs: {
      name: "RescrapeDocs",
      I: Kgy,
      O: G7p,
      kind: se.Unary
    },
    rescrapeDocsV2: {
      name: "RescrapeDocsV2",
      I: Ygy,
      O: G7p,
      kind: se.Unary
    },
    upsertAllDocs: {
      name: "UpsertAllDocs",
      I: sfy,
      O: ofy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var K7p = S.makeEnum("aiserver.v1.PlanType", [{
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
  Y7p = S.makeEnum("aiserver.v1.ScenarioType", [{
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
  afy = S.makeEnum("aiserver.v1.SyntheticUsageType", [{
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
  cfy = S.makeMessageType("aiserver.v1.GetAllSimulationsRequest", []),
  lfy = S.makeMessageType("aiserver.v1.GetAllSimulationsResponse", () => [{
    no: 1,
    name: "simulations",
    kind: "message",
    T: vfy,
    repeated: !0
  }]),
  ufy = S.makeMessageType("aiserver.v1.GetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  dfy = S.makeMessageType("aiserver.v1.GetSimulationResponse", () => [{
    no: 1,
    name: "simulation",
    kind: "message",
    T: X7p
  }]),
  hfy = S.makeMessageType("aiserver.v1.SetSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "config",
    kind: "message",
    T: ffy
  }]),
  pfy = S.makeMessageType("aiserver.v1.SetSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  mfy = S.makeMessageType("aiserver.v1.ClearSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  gfy = S.makeMessageType("aiserver.v1.ClearSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ffy = S.makeMessageType("aiserver.v1.ScenarioConfig", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: S.getEnumType(K7p)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: S.getEnumType(Y7p)
  }, {
    no: 3,
    name: "can_edit_limit",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  X7p = S.makeMessageType("aiserver.v1.SimulationData", () => [{
    no: 1,
    name: "plan",
    kind: "enum",
    T: S.getEnumType(K7p)
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: S.getEnumType(Y7p)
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
  vfy = S.makeMessageType("aiserver.v1.SimulationWithUser", () => [{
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
    T: X7p
  }]),
  _fy = S.makeMessageType("aiserver.v1.AddSyntheticUsageRequest", () => [{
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
    T: S.getEnumType(afy),
    opt: !0
  }, {
    no: 11,
    name: "counted_tier",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  bfy = S.makeMessageType("aiserver.v1.AddSyntheticUsageResponse", () => [{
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
  yfy = S.makeMessageType("aiserver.v1.SyntheticXaiBillingMeter", () => [{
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
  Sfy = S.makeMessageType("aiserver.v1.SyntheticXaiBillingEventInput", () => [{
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
    T: yfy,
    repeated: !0
  }, {
    no: 7,
    name: "event_time",
    kind: "message",
    T: Mr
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
  kfy = S.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsRequest", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: Sfy,
    repeated: !0
  }]),
  wfy = S.makeMessageType("aiserver.v1.SyntheticXaiBillingEventAcknowledgment", () => [{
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
    T: Mr
  }]),
  Cfy = S.makeMessageType("aiserver.v1.EmitSyntheticXaiBillingEventsResponse", () => [{
    no: 1,
    name: "acknowledgments",
    kind: "message",
    T: wfy,
    repeated: !0
  }]);
yi();
var Tfy = {
  typeName: "aiserver.v1.UsageSimulationService",
  methods: {
    getSimulation: {
      name: "GetSimulation",
      I: ufy,
      O: dfy,
      kind: se.Unary
    },
    setSimulation: {
      name: "SetSimulation",
      I: hfy,
      O: pfy,
      kind: se.Unary
    },
    clearSimulation: {
      name: "ClearSimulation",
      I: mfy,
      O: gfy,
      kind: se.Unary
    },
    getAllSimulations: {
      name: "GetAllSimulations",
      I: cfy,
      O: lfy,
      kind: se.Unary
    },
    addSyntheticUsage: {
      name: "AddSyntheticUsage",
      I: _fy,
      O: bfy,
      kind: se.Unary
    },
    emitSyntheticXaiBillingEvents: {
      name: "EmitSyntheticXaiBillingEvents",
      I: kfy,
      O: Cfy,
      kind: se.Unary
    }
  }
};
I(), I(), yi(), Iwt(), Su(), UGt(), QX(), uu();
var Efy = S.makeEnum("aiserver.v1.LogLevel", [{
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
  Ify = S.makeMessageType("aiserver.v1.TrackModelRequest", () => [{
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
  xfy = S.makeMessageType("aiserver.v1.TrackModelResponse", []),
  Afy = S.makeMessageType("aiserver.v1.CallDiagnosticsExecutorRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "diagnostics_args",
    kind: "message",
    T: vNn
  }]),
  Rfy = S.makeMessageType("aiserver.v1.CallDiagnosticsExecutorResponse", () => [{
    no: 1,
    name: "diagnostics_result",
    kind: "message",
    T: E8e
  }]),
  Mfy = S.makeMessageType("aiserver.v1.ExecRequest", () => [{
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
  Dfy = S.makeMessageType("aiserver.v1.ExecResponse", () => [{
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
  Pfy = S.makeMessageType("aiserver.v1.WarmCursorServerRequest", () => [{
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
  Lfy = S.makeMessageType("aiserver.v1.WarmCursorServerResponse", []),
  Nfy = S.makeMessageType("aiserver.v1.GetExplicitContextRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  Ofy = S.makeMessageType("aiserver.v1.GetExplicitContextResponse", () => [{
    no: 1,
    name: "explicit_context",
    kind: "message",
    T: sF
  }]),
  Ffy = S.makeMessageType("aiserver.v1.GetEnvironmentInfoRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }]),
  Bfy = S.makeMessageType("aiserver.v1.GetEnvironmentInfoResponse", () => [{
    no: 1,
    name: "environment_info",
    kind: "message",
    T: JTi
  }]),
  Ufy = S.makeMessageType("aiserver.v1.GetFileStatsRequest", () => [{
    no: 1,
    name: "absolute_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  $fy = S.makeMessageType("aiserver.v1.GetFileStatsResponse", () => [{
    no: 1,
    name: "file_stats",
    kind: "message",
    T: Hfy,
    repeated: !0
  }]),
  Hfy = S.makeMessageType("aiserver.v1.GetFileStatsResponse.Stat", () => [{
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
  Wfy = S.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request",
    kind: "message",
    T: tto
  }]),
  Gfy = S.makeMessageType("aiserver.v1.CompileRepoIncludeExcludePatternsResponse", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: KGi
  }]),
  jfy = S.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenRequest", () => [{
    no: 1,
    name: "access_token",
    kind: "scalar",
    T: 9
  }]),
  Vfy = S.makeMessageType("aiserver.v1.ProvideTemporaryAccessTokenResponse", []),
  qfy = S.makeMessageType("aiserver.v1.PingRequest", []),
  zfy = S.makeMessageType("aiserver.v1.PingResponse", []),
  Kfy = S.makeMessageType("aiserver.v1.ReadTextFileRequest", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }]),
  Yfy = S.makeMessageType("aiserver.v1.ReadTextFileResponse", () => [{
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
  Xfy = S.makeMessageType("aiserver.v1.WriteTextFileRequest", () => [{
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
  Zfy = S.makeMessageType("aiserver.v1.WriteTextFileResponse", () => [{
    no: 1,
    name: "new_linter_errors",
    kind: "message",
    T: xee,
    repeated: !0
  }]),
  Qfy = S.makeMessageType("aiserver.v1.SyncIndexRequest", () => [{
    no: 1,
    name: "root_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_info",
    kind: "message",
    T: S1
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
  Jfy = S.makeMessageType("aiserver.v1.SyncIndexResponse", []),
  evy = S.makeMessageType("aiserver.v1.UpgradeRequest", []),
  tvy = S.makeMessageType("aiserver.v1.UpgradeResponse", () => [{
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
  nvy = S.makeMessageType("aiserver.v1.CallClientSideV2ToolRequest", () => [{
    no: 1,
    name: "tool_call",
    kind: "message",
    T: ohe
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
  ivy = S.makeMessageType("aiserver.v1.CallClientSideV2ToolResponse", () => [{
    no: 1,
    name: "tool_result",
    kind: "message",
    T: PR
  }]),
  rvy = S.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenRequest", () => [{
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
  svy = S.makeMessageType("aiserver.v1.RefreshGitHubAccessTokenResponse", []),
  ovy = S.makeMessageType("aiserver.v1.GetWorkspaceChangesHashRequest", () => [{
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
  avy = S.makeMessageType("aiserver.v1.GetWorkspaceChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  cvy = S.makeMessageType("aiserver.v1.GetLinterErrorsRequest", () => [{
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
  lvy = S.makeMessageType("aiserver.v1.GetLinterErrorsResponse", () => [{
    no: 1,
    name: "linter_errors",
    kind: "message",
    T: mN,
    repeated: !0
  }]),
  uvy = S.makeMessageType("aiserver.v1.GetLogsRequest", () => [{
    no: 1,
    name: "max_num_logs",
    kind: "scalar",
    T: 13
  }]),
  dvy = S.makeMessageType("aiserver.v1.LogEntry", () => [{
    no: 1,
    name: "log_timestamp",
    kind: "message",
    T: Mr
  }, {
    no: 2,
    name: "log_level",
    kind: "enum",
    T: S.getEnumType(Efy)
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
  hvy = S.makeMessageType("aiserver.v1.GetLogsResponse", () => [{
    no: 1,
    name: "log_entries",
    kind: "message",
    T: dvy,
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
  pvy = S.makeMessageType("aiserver.v1.InstallExtensionsRequest", () => [{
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
  mvy = S.makeMessageType("aiserver.v1.InstallExtensionsResponse", () => [{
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
  gvy = S.makeMessageType("aiserver.v1.GetMcpToolsRequest", () => [{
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
  fvy = S.makeMessageType("aiserver.v1.GetMcpToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: fet,
    repeated: !0
  }]);
yi(), Su();
var vvy = {
    typeName: "aiserver.v1.VmDaemonService",
    methods: {
      syncIndex: {
        name: "SyncIndex",
        I: Qfy,
        O: Jfy,
        kind: se.Unary
      },
      compileRepoIncludeExcludePatterns: {
        name: "CompileRepoIncludeExcludePatterns",
        I: Wfy,
        O: Gfy,
        kind: se.Unary
      },
      upgrade: {
        name: "Upgrade",
        I: evy,
        O: tvy,
        kind: se.Unary
      },
      ping: {
        name: "Ping",
        I: qfy,
        O: zfy,
        kind: se.Unary
      },
      exec: {
        name: "Exec",
        I: Mfy,
        O: Dfy,
        kind: se.Unary
      },
      callClientSideV2Tool: {
        name: "CallClientSideV2Tool",
        I: nvy,
        O: ivy,
        kind: se.Unary
      },
      readTextFile: {
        name: "ReadTextFile",
        I: Kfy,
        O: Yfy,
        kind: se.Unary
      },
      writeTextFile: {
        name: "WriteTextFile",
        I: Xfy,
        O: Zfy,
        kind: se.Unary
      },
      getFileStats: {
        name: "GetFileStats",
        I: Ufy,
        O: $fy,
        kind: se.Unary
      },
      getExplicitContext: {
        name: "GetExplicitContext",
        I: Nfy,
        O: Ofy,
        kind: se.Unary
      },
      getEnvironmentInfo: {
        name: "GetEnvironmentInfo",
        I: Ffy,
        O: Bfy,
        kind: se.Unary
      },
      provideTemporaryAccessToken: {
        name: "ProvideTemporaryAccessToken",
        I: jfy,
        O: Vfy,
        kind: se.Unary
      },
      warmCursorServer: {
        name: "WarmCursorServer",
        I: Pfy,
        O: Lfy,
        kind: se.Unary
      },
      refreshGitHubAccessToken: {
        name: "RefreshGitHubAccessToken",
        I: rvy,
        O: svy,
        kind: se.Unary
      },
      getWorkspaceChangesHash: {
        name: "GetWorkspaceChangesHash",
        I: ovy,
        O: avy,
        kind: se.Unary
      },
      getDiff: {
        name: "GetDiff",
        I: rDe,
        O: Hue,
        kind: se.Unary
      },
      getLinterErrors: {
        name: "GetLinterErrors",
        I: cvy,
        O: lvy,
        kind: se.Unary
      },
      getLogs: {
        name: "GetLogs",
        I: uvy,
        O: hvy,
        kind: se.Unary
      },
      installExtensions: {
        name: "InstallExtensions",
        I: pvy,
        O: mvy,
        kind: se.Unary
      },
      getMcpTools: {
        name: "GetMcpTools",
        I: gvy,
        O: fvy,
        kind: se.Unary
      },
      trackModel: {
        name: "TrackModel",
        I: Ify,
        O: xfy,
        kind: se.Unary
      },
      callDiagnosticsExecutor: {
        name: "CallDiagnosticsExecutor",
        I: Afy,
        O: Rfy,
        kind: se.Unary
      }
    }
  },
  Z7p = {
    "aiserver.v1.AgentStoreService": fHb,
    "aiserver.v1.RepositoryService": zEo,
    "aiserver.v1.GitIndexService": tEh,
    "aiserver.v1.AiProjectService": BHb,
    "aiserver.v1.ShadowWorkspaceService": S9p,
    "aiserver.v1.AiBranchService": sWb,
    "aiserver.v1.BidiService": oWb,
    "aiserver.v1.BugbotService": aWb,
    "aiserver.v1.ChatService": h6p,
    "aiserver.v1.ReplayChatService": cWb,
    "aiserver.v1.FileSyncService": lWb,
    "aiserver.v1.CppService": iZi,
    "aiserver.v1.CmdKService": CJt,
    "aiserver.v1.FastApplyService": uWb,
    "aiserver.v1.LinterService": dWb,
    "aiserver.v1.MetricsService": C4b,
    "aiserver.v1.PerformanceEventService": k9p,
    "aiserver.v1.ProfilingService": w9p,
    "aiserver.v1.WebProfilingService": C9p,
    "aiserver.v1.TraceService": Y_r,
    "aiserver.v1.ToolCallEventService": T4b,
    "aiserver.v1.ChatRequestEventService": E4b,
    "aiserver.v1.AiService": tEe,
    "aiserver.v1.AnalyticsService": wVt,
    "aiserver.v1.AppPublishService": L6p,
    "aiserver.v1.AuthService": F6p,
    "aiserver.v1.AutomationsService": B6p,
    "aiserver.v1.AutopilotService": ojb,
    "aiserver.v1.FullSelfDrivingService": ajb,
    "aiserver.v1.MCPRegistryService": GIo,
    "aiserver.v1.DashboardService": GIt,
    "aiserver.v1.SCMService": TJo,
    "aiserver.v1.BackgroundComposerService": rGn,
    "aiserver.v1.BugbotAdminService": _jb,
    "aiserver.v1.CiMetricsService": Djb,
    "aiserver.v1.ClientLoggerService": Z6p,
    "aiserver.v1.CodebaseProtectionService": Bjb,
    "aiserver.v1.CodebaseSnapshotService": uVb,
    "aiserver.v1.ConversationsService": lUo,
    "aiserver.v1.CursorPredictionService": gVb,
    "aiserver.v1.CustomerEvalsService": J6p,
    "aiserver.v1.DebuggerService": kVb,
    "aiserver.v1.DeeplinkService": RVb,
    "aiserver.v1.EnterpriseAdminService": fqb,
    "aiserver.v1.EvalTrackingService": Xzb,
    "aiserver.v1.GitGraphService": TKb,
    "aiserver.v1.GkwService": $Kb,
    "aiserver.v1.SandBoxService": LYb,
    "aiserver.v1.GrokBotService": Hcy,
    "aiserver.v1.HallucinatedFunctionsService": lly,
    "aiserver.v1.HealthService": t7p,
    "aiserver.v1.InAppAdService": iea,
    "aiserver.v1.InferenceService": Ouy,
    "aiserver.v1.MarketplaceService": Uuy,
    "aiserver.v1.McpToolService": XAo,
    "aiserver.v1.NetworkService": juy,
    "aiserver.v1.OnboardingChecklistService": edy,
    "aiserver.v1.OnlineMetricsService": tdy,
    "aiserver.v1.PrivateInferenceService": bdy,
    "aiserver.v1.RecommendedActionsService": Ady,
    "aiserver.v1.RelayService": Vhy,
    "aiserver.v1.RemoteAgentHostPresenceService": R7p,
    "aiserver.v1.RequestReplayService": Opy,
    "aiserver.v1.ReviewService": Fpy,
    "aiserver.v1.SandLimitSimulationService": zpy,
    "aiserver.v1.SchedulerService": smy,
    "aiserver.v1.DistributorService": omy,
    "aiserver.v1.ServerConfigService": O7p,
    "aiserver.v1.SuperGrokPairReleaseService": mmy,
    "aiserver.v1.TeamCreditsService": Smy,
    "aiserver.v1.ChatRequestEventV2Service": Emy,
    "aiserver.v1.UnifiedDashboardService": Vgy,
    "aiserver.v1.XaiUnificationPartnerService": qgy,
    "aiserver.v1.UploadService": z7p,
    "aiserver.v1.UsageSimulationService": Tfy,
    "aiserver.v1.VmDaemonService": vvy
  };
I(), I(), D2e(), yi(), I(), yi(), EH(), D2e();