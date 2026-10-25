var uKs = x.makeEnum("aiserver.v1.CustomerEvalStaticMetricKey", [{
    no: 0,
    name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_TOOL_CALL_COUNT",
    localName: "TOOL_CALL_COUNT"
  }]),
  lRE = x.makeMessageType("aiserver.v1.CustomerEvalOwner", () => [{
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
  cRE = x.makeMessageType("aiserver.v1.CustomerEvalAbsoluteTimeWindow", () => [{
    no: 1,
    name: "start_at",
    kind: "message",
    T: Fs
  }, {
    no: 2,
    name: "end_at",
    kind: "message",
    T: Fs
  }]),
  Sbb = x.makeMessageType("aiserver.v1.CustomerEvalAutomationSelector", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  kbb = x.makeMessageType("aiserver.v1.CustomerEvalCreatedByUsersSelector", () => [{
    no: 1,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  dKs = x.makeMessageType("aiserver.v1.CustomerEvalSelector", () => [{
    no: 1,
    name: "automation",
    kind: "message",
    T: Sbb,
    oneof: "source"
  }, {
    no: 4,
    name: "created_by_users",
    kind: "message",
    T: kbb,
    oneof: "source"
  }, {
    no: 2,
    name: "time_window",
    kind: "message",
    T: cRE
  }, {
    no: 3,
    name: "environment_public_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Nzi = x.makeMessageType("aiserver.v1.CustomerEvalSchedule", () => [{
    no: 1,
    name: "cron",
    kind: "scalar",
    T: 9
  }]),
  wbb = x.makeMessageType("aiserver.v1.CustomerEvalJudgedMetric", () => [{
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
  Cbb = x.makeMessageType("aiserver.v1.CustomerEvalStaticMetric", () => [{
    no: 1,
    name: "key",
    kind: "enum",
    T: x.getEnumType(uKs)
  }]),
  hKs = x.makeMessageType("aiserver.v1.CustomerEvalMetric", () => [{
    no: 1,
    name: "judged",
    kind: "message",
    T: wbb,
    oneof: "metric"
  }, {
    no: 2,
    name: "static",
    kind: "message",
    T: Cbb,
    oneof: "metric"
  }]),
  pKs = x.makeMessageType("aiserver.v1.CustomerEvalDefinition", () => [{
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
    T: lRE
  }, {
    no: 6,
    name: "target_spec",
    kind: "message",
    T: dKs
  }, {
    no: 7,
    name: "ownership_scope",
    kind: "enum",
    T: x.getEnumType(gie)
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
    T: Nzi,
    opt: !0
  }, {
    no: 10,
    name: "metrics",
    kind: "message",
    T: hKs,
    repeated: !0
  }]),
  uRE = x.makeMessageType("aiserver.v1.CustomerEvalCap", () => [{
    no: 1,
    name: "max_judged_spawns",
    kind: "scalar",
    T: 5
  }]),
  dRE = x.makeMessageType("aiserver.v1.CustomerEvalMetricAggregate", () => [{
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
  hRE = x.makeMessageType("aiserver.v1.CustomerEvalRunSnapshot", () => [{
    no: 1,
    name: "metrics",
    kind: "message",
    T: dRE,
    repeated: !0
  }]),
  Tbb = x.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionRequest", () => [{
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
    T: hKs,
    repeated: !0
  }, {
    no: 6,
    name: "schedule",
    kind: "message",
    T: Nzi,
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
    T: dKs,
    opt: !0
  }]),
  pRE = x.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: pKs
  }]),
  Ebb = x.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleRequest", () => [{
    no: 1,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "schedule",
    kind: "message",
    T: Nzi,
    opt: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  mRE = x.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: pKs
  }]),
  Ibb = x.makeMessageType("aiserver.v1.TriggerCustomerEvalRunRequest", () => [{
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
    T: uRE,
    opt: !0
  }]),
  fRE = x.makeMessageType("aiserver.v1.TriggerCustomerEvalRunResponse", () => [{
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
  gRE = x.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesRequest", () => [{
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
  xbb = x.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesResponse", () => [{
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
    T: hRE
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
    T: Fs
  }, {
    no: 7,
    name: "completed_at",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  Abb = x.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionRequest", () => [{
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
  Rbb = x.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: pKs
  }, {
    no: 2,
    name: "viewer_can_edit",
    kind: "scalar",
    T: 8
  }]),
  Pbb = x.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  vRE = x.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsResponse", () => [{
    no: 1,
    name: "definitions",
    kind: "message",
    T: pKs,
    repeated: !0
  }]),
  Mbb = x.makeMessageType("aiserver.v1.ListCustomerEvalRunsRequest", () => [{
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
  _RE = x.makeMessageType("aiserver.v1.ListCustomerEvalRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: xbb,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]);
hr();
var Dbb = {
  typeName: "aiserver.v1.CustomerEvalsService",
  methods: {
    createCustomerEvalDefinition: {
      name: "CreateCustomerEvalDefinition",
      I: Tbb,
      O: pRE,
      kind: Se.Unary
    },
    updateCustomerEvalDefinitionSchedule: {
      name: "UpdateCustomerEvalDefinitionSchedule",
      I: Ebb,
      O: mRE,
      kind: Se.Unary
    },
    triggerCustomerEvalRun: {
      name: "TriggerCustomerEvalRun",
      I: Ibb,
      O: fRE,
      kind: Se.Unary
    },
    getCustomerEvalRunAggregates: {
      name: "GetCustomerEvalRunAggregates",
      I: gRE,
      O: xbb,
      kind: Se.Unary
    },
    getCustomerEvalDefinition: {
      name: "GetCustomerEvalDefinition",
      I: Abb,
      O: Rbb,
      kind: Se.Unary
    },
    listCustomerEvalDefinitions: {
      name: "ListCustomerEvalDefinitions",
      I: Pbb,
      O: vRE,
      kind: Se.Unary
    },
    listCustomerEvalRuns: {
      name: "ListCustomerEvalRuns",
      I: Mbb,
      O: _RE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr(), ju(), qu();
var bRE = x.makeMessageType("aiserver.v1.FileFilterRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: Yke,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: ky
  }]),
  yRE = x.makeMessageType("aiserver.v1.FileFilterResponse", () => [{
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
  SRE = x.makeMessageType("aiserver.v1.GitFilterRequest", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Y$e,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: ky
  }]),
  kRE = x.makeMessageType("aiserver.v1.GitFilterResponse", () => [{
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
  wRE = x.makeMessageType("aiserver.v1.BugAnalysisRequest", () => [{
    no: 1,
    name: "relevant_commits",
    kind: "message",
    T: Y$e,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description_and_file_attachments",
    kind: "message",
    T: ky
  }, {
    no: 3,
    name: "model_details",
    kind: "message",
    T: Ff
  }]),
  CRE = x.makeMessageType("aiserver.v1.BugAnalysisResponse", () => [{
    no: 1,
    name: "reasoning",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bug_description",
    kind: "scalar",
    T: 9
  }]);
hr();
var TRE = {
  typeName: "aiserver.v1.DebuggerService",
  methods: {
    gitFilter: {
      name: "GitFilter",
      I: SRE,
      O: kRE,
      kind: Se.ServerStreaming
    },
    fileFilter: {
      name: "FileFilter",
      I: bRE,
      O: yRE,
      kind: Se.ServerStreaming
    },
    bugAnalysis: {
      name: "BugAnalysis",
      I: wRE,
      O: CRE,
      kind: Se.ServerStreaming
    }
  }
};
E(), E(), hr();
var L8c = x.makeEnum("aiserver.v1.DeeplinkType", [{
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
  ERE = x.makeMessageType("aiserver.v1.CreateDeeplinkRequest", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: x.getEnumType(L8c)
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
  IRE = x.makeMessageType("aiserver.v1.CreateDeeplinkResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  xRE = x.makeMessageType("aiserver.v1.GetDeeplinkDataRequest", () => [{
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
  ARE = x.makeMessageType("aiserver.v1.GetDeeplinkDataResponse", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: x.getEnumType(L8c)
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
  RRE = x.makeMessageType("aiserver.v1.ListDeeplinksRequest", () => [{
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
  PRE = x.makeMessageType("aiserver.v1.DeeplinkMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: x.getEnumType(L8c)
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
  MRE = x.makeMessageType("aiserver.v1.ListDeeplinksResponse", () => [{
    no: 1,
    name: "deeplinks",
    kind: "message",
    T: PRE,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]);
hr();
var DRE = {
  typeName: "aiserver.v1.DeeplinkService",
  methods: {
    createDeeplink: {
      name: "CreateDeeplink",
      I: ERE,
      O: IRE,
      kind: Se.Unary
    },
    getDeeplinkData: {
      name: "GetDeeplinkData",
      I: xRE,
      O: ARE,
      kind: Se.Unary
    },
    listDeeplinks: {
      name: "ListDeeplinks",
      I: RRE,
      O: MRE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var mKs = x.makeEnum("aiserver.v1.BetaAccessStateKind", [{
    no: 0,
    name: "BETA_ACCESS_STATE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BETA_ACCESS_STATE_KIND_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "BETA_ACCESS_STATE_KIND_INTERESTED",
    localName: "INTERESTED"
  }, {
    no: 3,
    name: "BETA_ACCESS_STATE_KIND_SCHEDULED",
    localName: "SCHEDULED"
  }, {
    no: 4,
    name: "BETA_ACCESS_STATE_KIND_ACTIVE",
    localName: "ACTIVE"
  }, {
    no: 5,
    name: "BETA_ACCESS_STATE_KIND_ENDED",
    localName: "ENDED"
  }, {
    no: 6,
    name: "BETA_ACCESS_STATE_KIND_INVALID",
    localName: "INVALID"
  }]),
  O8c = x.makeEnum("aiserver.v1.BetaAccessContextKind", [{
    no: 0,
    name: "BETA_ACCESS_CONTEXT_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BETA_ACCESS_CONTEXT_KIND_INDIVIDUAL_USER",
    localName: "INDIVIDUAL_USER"
  }, {
    no: 2,
    name: "BETA_ACCESS_CONTEXT_KIND_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "BETA_ACCESS_CONTEXT_KIND_ORGANIZATION",
    localName: "ORGANIZATION"
  }]),
  NRE = x.makeMessageType("aiserver.v1.GetManualEnterpriseContractRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  LRE = x.makeMessageType("aiserver.v1.GetManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: nsn
  }]),
  ORE = x.makeMessageType("aiserver.v1.ListManualEnterpriseContractsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  FRE = x.makeMessageType("aiserver.v1.ListManualEnterpriseContractsResponse", () => [{
    no: 1,
    name: "contracts",
    kind: "message",
    T: nsn,
    repeated: !0
  }]),
  BRE = x.makeMessageType("aiserver.v1.CreateManualEnterpriseContractRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_date",
    kind: "message",
    T: Fs
  }, {
    no: 3,
    name: "end_date",
    kind: "message",
    T: Fs
  }, {
    no: 4,
    name: "committed_usage_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "committed_seats",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "platform_discount_percent",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "salesforce_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "salesforce_opportunity_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "salesforce_line_item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "cursor_token_fee_cents_per_million_tokens",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 11,
    name: "pooled_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 12,
    name: "on_demand_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 13,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "changed_by",
    kind: "message",
    T: _h,
    opt: !0
  }, {
    no: 15,
    name: "waive_auto_smart_cursor_token_fee",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 16,
    name: "first_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 17,
    name: "third_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  URE = x.makeMessageType("aiserver.v1.CreateManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: nsn
  }]),
  jRE = x.makeMessageType("aiserver.v1.CreateContractExpansionRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "contract_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "start_date",
    kind: "message",
    T: Fs
  }, {
    no: 4,
    name: "committed_usage_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "committed_seats",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "platform_discount_percent",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "salesforce_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "salesforce_opportunity_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "salesforce_line_item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "cursor_token_fee_cents_per_million_tokens",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 11,
    name: "pooled_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 12,
    name: "on_demand_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 13,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 14,
    name: "changed_by",
    kind: "message",
    T: _h,
    opt: !0
  }, {
    no: 15,
    name: "waive_auto_smart_cursor_token_fee",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 16,
    name: "first_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 17,
    name: "third_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  $RE = x.makeMessageType("aiserver.v1.CreateContractExpansionResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: nsn
  }]),
  HRE = x.makeMessageType("aiserver.v1.UpsertManualEnterpriseContractRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "start_date",
    kind: "message",
    T: Fs
  }, {
    no: 4,
    name: "end_date",
    kind: "message",
    T: Fs
  }, {
    no: 5,
    name: "committed_usage_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "committed_seats",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "platform_discount_percent",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "salesforce_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "salesforce_opportunity_id",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "salesforce_line_item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "cursor_token_fee_cents_per_million_tokens",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 12,
    name: "pooled_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 13,
    name: "on_demand_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 14,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 15,
    name: "changed_by",
    kind: "message",
    T: _h,
    opt: !0
  }, {
    no: 16,
    name: "waive_auto_smart_cursor_token_fee",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 17,
    name: "first_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 18,
    name: "third_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  WRE = x.makeMessageType("aiserver.v1.UpsertManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: nsn
  }]),
  GRE = x.makeMessageType("aiserver.v1.DeleteManualEnterpriseContractRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 4,
    name: "changed_by",
    kind: "message",
    T: _h,
    opt: !0
  }]),
  qRE = x.makeMessageType("aiserver.v1.DeleteManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: nsn
  }]),
  zRE = x.makeMessageType("aiserver.v1.ListEnterpriseContractsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  VRE = x.makeMessageType("aiserver.v1.ListEnterpriseContractsResponse", () => [{
    no: 1,
    name: "contracts",
    kind: "message",
    T: nsn,
    repeated: !0
  }]),
  KRE = x.makeMessageType("aiserver.v1.EnableTokenBasedPricingRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "target_membership_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  YRE = x.makeMessageType("aiserver.v1.EnableTokenBasedPricingResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  XRE = x.makeMessageType("aiserver.v1.GetEnterpriseStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  QRE = x.makeMessageType("aiserver.v1.GetEnterpriseStatusResponse", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_membership_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pricing_strategy",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "platform_discount",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "committed_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "scheduled_token_based_contract_starts_at",
    kind: "message",
    T: Fs
  }, {
    no: 8,
    name: "unified_billing_xai_team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "unified_billing_pricing_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ZRE = x.makeMessageType("aiserver.v1.StartTokenBasedTrialRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  JRE = x.makeMessageType("aiserver.v1.StartTokenBasedTrialResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  nsn = x.makeMessageType("aiserver.v1.EnterpriseContract", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "start_date",
    kind: "message",
    T: Fs
  }, {
    no: 4,
    name: "end_date",
    kind: "message",
    T: Fs
  }, {
    no: 5,
    name: "committed_usage_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "committed_seats",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "platform_discount_percent",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "created_at",
    kind: "message",
    T: Fs
  }, {
    no: 9,
    name: "updated_at",
    kind: "message",
    T: Fs
  }, {
    no: 10,
    name: "salesforce_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "salesforce_opportunity_id",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "salesforce_line_item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "cursor_token_fee_cents_per_million_tokens",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 14,
    name: "pooled_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 15,
    name: "on_demand_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 16,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 17,
    name: "waive_auto_smart_cursor_token_fee",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 18,
    name: "first_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 19,
    name: "third_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  Nbb = x.makeMessageType("aiserver.v1.BetaAccessRecord", () => [{
    no: 1,
    name: "cursor_maindb_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "entitlement_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "feature",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "state",
    kind: "enum",
    T: x.getEnumType(mKs)
  }, {
    no: 5,
    name: "value",
    kind: "message",
    T: Lj
  }, {
    no: 6,
    name: "starts_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 7,
    name: "ends_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 8,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "created_at",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  e2E = x.makeMessageType("aiserver.v1.BetaAccessMutation", () => [{
    no: 1,
    name: "cursor_maindb_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "entitlement_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "outcome",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "before_state",
    kind: "enum",
    T: x.getEnumType(mKs)
  }, {
    no: 5,
    name: "after_state",
    kind: "enum",
    T: x.getEnumType(mKs)
  }]),
  t2E = x.makeMessageType("aiserver.v1.GrantBetaAccessRequest", () => [{
    no: 1,
    name: "cursor_maindb_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 2,
    name: "feature",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "value",
    kind: "message",
    T: Lj
  }, {
    no: 4,
    name: "starts_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 5,
    name: "actor_type",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "actor_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "context_kind",
    kind: "enum",
    T: x.getEnumType(O8c)
  }, {
    no: 11,
    name: "context_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "context_organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 13,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  n2E = x.makeMessageType("aiserver.v1.AdmitWaitingBetaUsersRequest", () => [{
    no: 1,
    name: "cursor_maindb_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 2,
    name: "feature",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "starts_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "actor_type",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "actor_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "context_kind",
    kind: "enum",
    T: x.getEnumType(O8c)
  }, {
    no: 11,
    name: "context_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "context_organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 13,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  i2E = x.makeMessageType("aiserver.v1.RevokeBetaAccessRequest", () => [{
    no: 1,
    name: "cursor_maindb_user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 2,
    name: "feature",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "ends_at",
    kind: "message",
    T: Fs,
    opt: !0
  }, {
    no: 4,
    name: "actor_type",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "actor_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "context_kind",
    kind: "enum",
    T: x.getEnumType(O8c)
  }, {
    no: 10,
    name: "context_team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "context_organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 12,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  F8c = x.makeMessageType("aiserver.v1.BetaAccessMutationResponse", () => [{
    no: 1,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "changes",
    kind: "message",
    T: e2E,
    repeated: !0
  }]),
  r2E = x.makeMessageType("aiserver.v1.GetBetaAccessRequest", () => [{
    no: 1,
    name: "cursor_maindb_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "feature",
    kind: "scalar",
    T: 9
  }]),
  s2E = x.makeMessageType("aiserver.v1.GetBetaAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "message",
    T: Nbb
  }]),
  o2E = x.makeMessageType("aiserver.v1.ListBetaAccessRequest", () => [{
    no: 1,
    name: "feature",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: x.getEnumType(mKs),
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5
  }]),
  a2E = x.makeMessageType("aiserver.v1.ListBetaAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "message",
    T: Nbb,
    repeated: !0
  }]),
  l2E = x.makeMessageType("aiserver.v1.ListBetaAccessAdmissionsRequest", () => [{
    no: 1,
    name: "feature",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entitlement_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  c2E = x.makeMessageType("aiserver.v1.BetaAccessAdmission", () => [{
    no: 1,
    name: "entitlement_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor_maindb_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "actor_type",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "actor_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "actor_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "admitted_at",
    kind: "message",
    T: Fs
  }, {
    no: 10,
    name: "starts_at",
    kind: "message",
    T: Fs,
    opt: !0
  }]),
  u2E = x.makeMessageType("aiserver.v1.ListBetaAccessAdmissionsResponse", () => [{
    no: 1,
    name: "admissions",
    kind: "message",
    T: c2E,
    repeated: !0
  }]),
  d2E = x.makeMessageType("aiserver.v1.ListBetaFeaturesRequest", []),
  h2E = x.makeMessageType("aiserver.v1.BetaFeature", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "owner",
    kind: "scalar",
    T: 9
  }]),
  p2E = x.makeMessageType("aiserver.v1.ListBetaFeaturesResponse", () => [{
    no: 1,
    name: "features",
    kind: "message",
    T: h2E,
    repeated: !0
  }]),
  m2E = x.makeMessageType("aiserver.v1.ListManualEnterpriseContractArchiveRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 3,
    name: "contract_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  f2E = x.makeMessageType("aiserver.v1.ListManualEnterpriseContractArchiveResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: g2E,
    repeated: !0
  }]),
  g2E = x.makeMessageType("aiserver.v1.ManualEnterpriseContractArchiveEntry", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "manual_enterprise_contract_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "changed_by",
    kind: "message",
    T: _h,
    opt: !0
  }, {
    no: 5,
    name: "changed_at",
    kind: "message",
    T: Fs
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "organization_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 8,
    name: "start_date",
    kind: "message",
    T: Fs
  }, {
    no: 9,
    name: "end_date",
    kind: "message",
    T: Fs
  }, {
    no: 10,
    name: "committed_usage_dollars",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "committed_seats",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "platform_discount_percent",
    kind: "scalar",
    T: 1
  }, {
    no: 13,
    name: "cursor_token_fee_cents_per_million_tokens",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 14,
    name: "pooled_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 15,
    name: "on_demand_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 16,
    name: "salesforce_account_id",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "salesforce_opportunity_id",
    kind: "scalar",
    T: 9
  }, {
    no: 18,
    name: "salesforce_line_item_id",
    kind: "scalar",
    T: 9
  }, {
    no: 19,
    name: "contract_created_at",
    kind: "message",
    T: Fs
  }, {
    no: 20,
    name: "contract_updated_at",
    kind: "message",
    T: Fs
  }, {
    no: 21,
    name: "waive_auto_smart_cursor_token_fee",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 22,
    name: "first_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 23,
    name: "third_party_usage_revenue_discount_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  v2E = x.makeMessageType("aiserver.v1.GetTeamUsageForDateRangeRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_date",
    kind: "message",
    T: Fs
  }, {
    no: 3,
    name: "end_date",
    kind: "message",
    T: Fs
  }]),
  _2E = x.makeMessageType("aiserver.v1.GetTeamUsageForDateRangeResponse", () => [{
    no: 1,
    name: "total_cents",
    kind: "scalar",
    T: 3
  }]);
hr();