var Vya = t.makeEnum("aiserver.v1.CustomerEvalStaticMetricKey", [{
    no: 0,
    name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_TOOL_CALL_COUNT",
    localName: "TOOL_CALL_COUNT"
  }]),
  Wya = t.makeMessageType("aiserver.v1.CustomerEvalOwner", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5,
    oneof: "owner"
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    oneof: "owner"
  }]),
  Kya = t.makeMessageType("aiserver.v1.CustomerEvalAbsoluteTimeWindow", () => [{
    no: 1,
    name: "start_at",
    kind: "message",
    T: D
  }, {
    no: 2,
    name: "end_at",
    kind: "message",
    T: D
  }]),
  $ya = t.makeMessageType("aiserver.v1.CustomerEvalAutomationSelector", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  zya = t.makeMessageType("aiserver.v1.CustomerEvalCreatedByUsersSelector", () => [{
    no: 1,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  rse = t.makeMessageType("aiserver.v1.CustomerEvalSelector", () => [{
    no: 1,
    name: "automation",
    kind: "message",
    T: $ya,
    oneof: "source"
  }, {
    no: 4,
    name: "created_by_users",
    kind: "message",
    T: zya,
    oneof: "source"
  }, {
    no: 2,
    name: "time_window",
    kind: "message",
    T: Kya
  }, {
    no: 3,
    name: "environment_public_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  KL = t.makeMessageType("aiserver.v1.CustomerEvalSchedule", () => [{
    no: 1,
    name: "cron",
    kind: "scalar",
    T: 9
  }]),
  Yya = t.makeMessageType("aiserver.v1.CustomerEvalJudgedMetric", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "min",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "max",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "prompt",
    kind: "scalar",
    T: 9
  }]),
  jya = t.makeMessageType("aiserver.v1.CustomerEvalStaticMetric", () => [{
    no: 1,
    name: "key",
    kind: "enum",
    T: t.getEnumType(Vya)
  }]),
  sse = t.makeMessageType("aiserver.v1.CustomerEvalMetric", () => [{
    no: 1,
    name: "judged",
    kind: "message",
    T: Yya,
    oneof: "metric"
  }, {
    no: 2,
    name: "static",
    kind: "message",
    T: jya,
    oneof: "metric"
  }]),
  SC = t.makeMessageType("aiserver.v1.CustomerEvalDefinition", () => [{
    no: 1,
    name: "customer_eval_definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "revision",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "owner",
    kind: "message",
    T: Wya
  }, {
    no: 6,
    name: "target_spec",
    kind: "message",
    T: rse
  }, {
    no: 7,
    name: "ownership_scope",
    kind: "enum",
    T: t.getEnumType(dg)
  }, {
    no: 8,
    name: "environment_public_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "schedule",
    kind: "message",
    T: KL,
    opt: !0
  }, {
    no: 10,
    name: "metrics",
    kind: "message",
    T: sse,
    repeated: !0
  }]),
  Xya = t.makeMessageType("aiserver.v1.CustomerEvalCap", () => [{
    no: 1,
    name: "max_judged_spawns",
    kind: "scalar",
    T: 5
  }]),
  Jya = t.makeMessageType("aiserver.v1.CustomerEvalMetricAggregate", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "avg",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "failure_count",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Qya = t.makeMessageType("aiserver.v1.CustomerEvalRunSnapshot", () => [{
    no: 1,
    name: "metrics",
    kind: "message",
    T: Jya,
    repeated: !0
  }]),
  Zya = t.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "environment_public_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "metrics",
    kind: "message",
    T: sse,
    repeated: !0
  }, {
    no: 6,
    name: "schedule",
    kind: "message",
    T: KL,
    opt: !0
  }, {
    no: 7,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "target_spec",
    kind: "message",
    T: rse,
    opt: !0
  }]),
  eCa = t.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: SC
  }]),
  nCa = t.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleRequest", () => [{
    no: 1,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "schedule",
    kind: "message",
    T: KL,
    opt: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  aCa = t.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: SC
  }]),
  tCa = t.makeMessageType("aiserver.v1.TriggerCustomerEvalRunRequest", () => [{
    no: 1,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "cap",
    kind: "message",
    T: Xya,
    opt: !0
  }]),
  rCa = t.makeMessageType("aiserver.v1.TriggerCustomerEvalRunResponse", () => [{
    no: 1,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workflow_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "temporal_run_id",
    kind: "scalar",
    T: 9
  }]),
  sCa = t.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesRequest", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "latest_for_definition_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ose = t.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesResponse", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "snapshot",
    kind: "message",
    T: Qya
  }, {
    no: 5,
    name: "selected_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "started_at",
    kind: "message",
    T: D
  }, {
    no: 7,
    name: "completed_at",
    kind: "message",
    T: D,
    opt: !0
  }]),
  oCa = t.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionRequest", () => [{
    no: 1,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  iCa = t.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: SC
  }, {
    no: 2,
    name: "viewer_can_edit",
    kind: "scalar",
    T: 8
  }]),
  lCa = t.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  mCa = t.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsResponse", () => [{
    no: 1,
    name: "definitions",
    kind: "message",
    T: SC,
    repeated: !0
  }]),
  cCa = t.makeMessageType("aiserver.v1.ListCustomerEvalRunsRequest", () => [{
    no: 1,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  dCa = t.makeMessageType("aiserver.v1.ListCustomerEvalRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: ose,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  uCa = {
    typeName: "aiserver.v1.CustomerEvalsService",
    methods: {
      createCustomerEvalDefinition: {
        name: "CreateCustomerEvalDefinition",
        I: Zya,
        O: eCa,
        kind: c.Unary
      },
      updateCustomerEvalDefinitionSchedule: {
        name: "UpdateCustomerEvalDefinitionSchedule",
        I: nCa,
        O: aCa,
        kind: c.Unary
      },
      triggerCustomerEvalRun: {
        name: "TriggerCustomerEvalRun",
        I: tCa,
        O: rCa,
        kind: c.Unary
      },
      getCustomerEvalRunAggregates: {
        name: "GetCustomerEvalRunAggregates",
        I: sCa,
        O: ose,
        kind: c.Unary
      },
      getCustomerEvalDefinition: {
        name: "GetCustomerEvalDefinition",
        I: oCa,
        O: iCa,
        kind: c.Unary
      },
      listCustomerEvalDefinitions: {
        name: "ListCustomerEvalDefinitions",
        I: lCa,
        O: mCa,
        kind: c.Unary
      },
      listCustomerEvalRuns: {
        name: "ListCustomerEvalRuns",
        I: cCa,
        O: dCa,
        kind: c.Unary
      }
    }
  };
T(), T();
var pCa = t.makeMessageType("aiserver.v1.FileFilterRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: og,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: tn
  }]),
  _Ca = t.makeMessageType("aiserver.v1.FileFilterResponse", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_score",
    kind: "scalar",
    T: 2
  }]),
  TCa = t.makeMessageType("aiserver.v1.GitFilterRequest", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: fu,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: tn
  }]),
  gCa = t.makeMessageType("aiserver.v1.GitFilterResponse", () => [{
    no: 1,
    name: "relevant_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_score",
    kind: "scalar",
    T: 2
  }]),
  kCa = t.makeMessageType("aiserver.v1.BugAnalysisRequest", () => [{
    no: 1,
    name: "relevant_commits",
    kind: "message",
    T: fu,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description_and_file_attachments",
    kind: "message",
    T: tn
  }, {
    no: 3,
    name: "model_details",
    kind: "message",
    T: qe
  }]),
  vCa = t.makeMessageType("aiserver.v1.BugAnalysisResponse", () => [{
    no: 1,
    name: "reasoning",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bug_description",
    kind: "scalar",
    T: 9
  }]),
  hCa = {
    typeName: "aiserver.v1.DebuggerService",
    methods: {
      gitFilter: {
        name: "GitFilter",
        I: TCa,
        O: gCa,
        kind: c.ServerStreaming
      },
      fileFilter: {
        name: "FileFilter",
        I: pCa,
        O: _Ca,
        kind: c.ServerStreaming
      },
      bugAnalysis: {
        name: "BugAnalysis",
        I: kCa,
        O: vCa,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();
var $L = t.makeEnum("aiserver.v1.DeeplinkType", [{
    no: 0,
    name: "DEEPLINK_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DEEPLINK_TYPE_PROMPT",
    localName: "PROMPT"
  }, {
    no: 2,
    name: "DEEPLINK_TYPE_SLASH_COMMAND",
    localName: "SLASH_COMMAND"
  }]),
  fCa = t.makeMessageType("aiserver.v1.CreateDeeplinkRequest", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: t.getEnumType($L)
  }, {
    no: 2,
    name: "data",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "is_public",
    kind: "scalar",
    T: 8
  }]),
  ECa = t.makeMessageType("aiserver.v1.CreateDeeplinkResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  RCa = t.makeMessageType("aiserver.v1.GetDeeplinkDataRequest", () => [{
    no: 1,
    name: "deeplink_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "encryption_key",
    kind: "scalar",
    T: 9
  }]),
  SCa = t.makeMessageType("aiserver.v1.GetDeeplinkDataResponse", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: t.getEnumType($L)
  }, {
    no: 2,
    name: "data",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "created_by",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 3
  }]),
  yCa = t.makeMessageType("aiserver.v1.ListDeeplinksRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  CCa = t.makeMessageType("aiserver.v1.DeeplinkMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: t.getEnumType($L)
  }, {
    no: 3,
    name: "is_public",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "created_by",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at",
    kind: "scalar",
    T: 3
  }]),
  ICa = t.makeMessageType("aiserver.v1.ListDeeplinksResponse", () => [{
    no: 1,
    name: "deeplinks",
    kind: "message",
    T: CCa,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  ACa = {
    typeName: "aiserver.v1.DeeplinkService",
    methods: {
      createDeeplink: {
        name: "CreateDeeplink",
        I: fCa,
        O: ECa,
        kind: c.Unary
      },
      getDeeplinkData: {
        name: "GetDeeplinkData",
        I: RCa,
        O: SCa,
        kind: c.Unary
      },
      listDeeplinks: {
        name: "ListDeeplinks",
        I: yCa,
        O: ICa,
        kind: c.Unary
      }
    }
  };
T(), T();