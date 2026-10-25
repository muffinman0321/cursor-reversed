CustomerEvalAbsoluteTimeWindow = proto3.makeMessageType("aiserver.v1.CustomerEvalAbsoluteTimeWindow", () => [{
    no: 1,
    name: "start_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 2,
    name: "end_at",
    kind: "message",
    T: Timestamp
  }]),
  CustomerEvalAutomationSelector = proto3.makeMessageType("aiserver.v1.CustomerEvalAutomationSelector", () => [{
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
  }]),
  CustomerEvalCreatedByUsersSelector = proto3.makeMessageType("aiserver.v1.CustomerEvalCreatedByUsersSelector", () => [{
    no: 1,
    name: "user_ids",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  CustomerEvalSelector = proto3.makeMessageType("aiserver.v1.CustomerEvalSelector", () => [{
    no: 1,
    name: "automation",
    kind: "message",
    T: CustomerEvalAutomationSelector,
    oneof: "source"
  }, {
    no: 4,
    name: "created_by_users",
    kind: "message",
    T: CustomerEvalCreatedByUsersSelector,
    oneof: "source"
  }, {
    no: 2,
    name: "time_window",
    kind: "message",
    T: CustomerEvalAbsoluteTimeWindow
  }, {
    no: 3,
    name: "environment_public_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CustomerEvalSchedule = proto3.makeMessageType("aiserver.v1.CustomerEvalSchedule", () => [{
    no: 1,
    name: "cron",
    kind: "scalar",
    T: 9
  }]),
  CustomerEvalJudgedMetric = proto3.makeMessageType("aiserver.v1.CustomerEvalJudgedMetric", () => [{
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
  CustomerEvalStaticMetric = proto3.makeMessageType("aiserver.v1.CustomerEvalStaticMetric", () => [{
    no: 1,
    name: "key",
    kind: "enum",
    T: proto3.getEnumType(CustomerEvalStaticMetricKey)
  }]),
  CustomerEvalMetric = proto3.makeMessageType("aiserver.v1.CustomerEvalMetric", () => [{
    no: 1,
    name: "judged",
    kind: "message",
    T: CustomerEvalJudgedMetric,
    oneof: "metric"
  }, {
    no: 2,
    name: "static",
    kind: "message",
    T: CustomerEvalStaticMetric,
    oneof: "metric"
  }]),
  CustomerEvalDefinition = proto3.makeMessageType("aiserver.v1.CustomerEvalDefinition", () => [{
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
    T: CustomerEvalOwner
  }, {
    no: 6,
    name: "target_spec",
    kind: "message",
    T: CustomerEvalSelector
  }, {
    no: 7,
    name: "ownership_scope",
    kind: "enum",
    T: proto3.getEnumType(AutomationScope)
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
    T: CustomerEvalSchedule,
    opt: !0
  }, {
    no: 10,
    name: "metrics",
    kind: "message",
    T: CustomerEvalMetric,
    repeated: !0
  }]),
  CustomerEvalCap = proto3.makeMessageType("aiserver.v1.CustomerEvalCap", () => [{
    no: 1,
    name: "max_judged_spawns",
    kind: "scalar",
    T: 5
  }]),
  CustomerEvalMetricAggregate = proto3.makeMessageType("aiserver.v1.CustomerEvalMetricAggregate", () => [{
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
  CustomerEvalRunSnapshot = proto3.makeMessageType("aiserver.v1.CustomerEvalRunSnapshot", () => [{
    no: 1,
    name: "metrics",
    kind: "message",
    T: CustomerEvalMetricAggregate,
    repeated: !0
  }]),
  CreateCustomerEvalDefinitionRequest = proto3.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionRequest", () => [{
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
    T: CustomerEvalMetric,
    repeated: !0
  }, {
    no: 6,
    name: "schedule",
    kind: "message",
    T: CustomerEvalSchedule,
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
    T: CustomerEvalSelector,
    opt: !0
  }]),
  CreateCustomerEvalDefinitionResponse = proto3.makeMessageType("aiserver.v1.CreateCustomerEvalDefinitionResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: CustomerEvalDefinition
  }]),
  UpdateCustomerEvalDefinitionScheduleRequest = proto3.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleRequest", () => [{
    no: 1,
    name: "definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "schedule",
    kind: "message",
    T: CustomerEvalSchedule,
    opt: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpdateCustomerEvalDefinitionScheduleResponse = proto3.makeMessageType("aiserver.v1.UpdateCustomerEvalDefinitionScheduleResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: CustomerEvalDefinition
  }]),
  TriggerCustomerEvalRunRequest = proto3.makeMessageType("aiserver.v1.TriggerCustomerEvalRunRequest", () => [{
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
    T: CustomerEvalCap,
    opt: !0
  }]),
  TriggerCustomerEvalRunResponse = proto3.makeMessageType("aiserver.v1.TriggerCustomerEvalRunResponse", () => [{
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
  GetCustomerEvalRunAggregatesRequest = proto3.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesRequest", () => [{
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
  GetCustomerEvalRunAggregatesResponse = proto3.makeMessageType("aiserver.v1.GetCustomerEvalRunAggregatesResponse", () => [{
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
    T: CustomerEvalRunSnapshot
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
    T: Timestamp
  }, {
    no: 7,
    name: "completed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  GetCustomerEvalDefinitionRequest = proto3.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionRequest", () => [{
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
  GetCustomerEvalDefinitionResponse = proto3.makeMessageType("aiserver.v1.GetCustomerEvalDefinitionResponse", () => [{
    no: 1,
    name: "definition",
    kind: "message",
    T: CustomerEvalDefinition
  }, {
    no: 2,
    name: "viewer_can_edit",
    kind: "scalar",
    T: 8
  }]),
  ListCustomerEvalDefinitionsRequest = proto3.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ListCustomerEvalDefinitionsResponse = proto3.makeMessageType("aiserver.v1.ListCustomerEvalDefinitionsResponse", () => [{
    no: 1,
    name: "definitions",
    kind: "message",
    T: CustomerEvalDefinition,
    repeated: !0
  }]),
  ListCustomerEvalRunsRequest = proto3.makeMessageType("aiserver.v1.ListCustomerEvalRunsRequest", () => [{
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
  ListCustomerEvalRunsResponse = proto3.makeMessageType("aiserver.v1.ListCustomerEvalRunsResponse", () => [{
    no: 1,
    name: "runs",
    kind: "message",
    T: GetCustomerEvalRunAggregatesResponse,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CustomerEvalsService = {
    typeName: "aiserver.v1.CustomerEvalsService",
    methods: {
      createCustomerEvalDefinition: {
        name: "CreateCustomerEvalDefinition",
        I: CreateCustomerEvalDefinitionRequest,
        O: CreateCustomerEvalDefinitionResponse,
        kind: MethodKind.Unary
      },
      updateCustomerEvalDefinitionSchedule: {
        name: "UpdateCustomerEvalDefinitionSchedule",
        I: UpdateCustomerEvalDefinitionScheduleRequest,
        O: UpdateCustomerEvalDefinitionScheduleResponse,
        kind: MethodKind.Unary
      },
      triggerCustomerEvalRun: {
        name: "TriggerCustomerEvalRun",
        I: TriggerCustomerEvalRunRequest,
        O: TriggerCustomerEvalRunResponse,
        kind: MethodKind.Unary
      },
      getCustomerEvalRunAggregates: {
        name: "GetCustomerEvalRunAggregates",
        I: GetCustomerEvalRunAggregatesRequest,
        O: GetCustomerEvalRunAggregatesResponse,
        kind: MethodKind.Unary
      },
      getCustomerEvalDefinition: {
        name: "GetCustomerEvalDefinition",
        I: GetCustomerEvalDefinitionRequest,
        O: GetCustomerEvalDefinitionResponse,
        kind: MethodKind.Unary
      },
      listCustomerEvalDefinitions: {
        name: "ListCustomerEvalDefinitions",
        I: ListCustomerEvalDefinitionsRequest,
        O: ListCustomerEvalDefinitionsResponse,
        kind: MethodKind.Unary
      },
      listCustomerEvalRuns: {
        name: "ListCustomerEvalRuns",
        I: ListCustomerEvalRunsRequest,
        O: ListCustomerEvalRunsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  FileFilterRequest = proto3.makeMessageType("aiserver.v1.FileFilterRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: ConversationMessage_CodeChunk,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: ConversationMessage
  }]),
  FileFilterResponse = proto3.makeMessageType("aiserver.v1.FileFilterResponse", () => [{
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
  GitFilterRequest = proto3.makeMessageType("aiserver.v1.GitFilterRequest", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: Commit,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: ConversationMessage
  }]),
  GitFilterResponse = proto3.makeMessageType("aiserver.v1.GitFilterResponse", () => [{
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
  BugAnalysisRequest = proto3.makeMessageType("aiserver.v1.BugAnalysisRequest", () => [{
    no: 1,
    name: "relevant_commits",
    kind: "message",
    T: Commit,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description_and_file_attachments",
    kind: "message",
    T: ConversationMessage
  }, {
    no: 3,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }]),
  BugAnalysisResponse = proto3.makeMessageType("aiserver.v1.BugAnalysisResponse", () => [{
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
  DebuggerService = {
    typeName: "aiserver.v1.DebuggerService",
    methods: {
      gitFilter: {
        name: "GitFilter",
        I: GitFilterRequest,
        O: GitFilterResponse,
        kind: MethodKind.ServerStreaming
      },
      fileFilter: {
        name: "FileFilter",
        I: FileFilterRequest,
        O: FileFilterResponse,
        kind: MethodKind.ServerStreaming
      },
      bugAnalysis: {
        name: "BugAnalysis",
        I: BugAnalysisRequest,
        O: BugAnalysisResponse,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  DeeplinkType = proto3.makeEnum("aiserver.v1.DeeplinkType", [{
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
  CreateDeeplinkRequest = proto3.makeMessageType("aiserver.v1.CreateDeeplinkRequest", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(DeeplinkType)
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
  CreateDeeplinkResponse = proto3.makeMessageType("aiserver.v1.CreateDeeplinkResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  GetDeeplinkDataRequest = proto3.makeMessageType("aiserver.v1.GetDeeplinkDataRequest", () => [{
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
  GetDeeplinkDataResponse = proto3.makeMessageType("aiserver.v1.GetDeeplinkDataResponse", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(DeeplinkType)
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
  ListDeeplinksRequest = proto3.makeMessageType("aiserver.v1.ListDeeplinksRequest", () => [{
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
  DeeplinkMetadata = proto3.makeMessageType("aiserver.v1.DeeplinkMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(DeeplinkType)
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
  ListDeeplinksResponse = proto3.makeMessageType("aiserver.v1.ListDeeplinksResponse", () => [{
    no: 1,
    name: "deeplinks",
    kind: "message",
    T: DeeplinkMetadata,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  DeeplinkService = {
    typeName: "aiserver.v1.DeeplinkService",
    methods: {
      createDeeplink: {
        name: "CreateDeeplink",
        I: CreateDeeplinkRequest,
        O: CreateDeeplinkResponse,
        kind: MethodKind.Unary
      },
      getDeeplinkData: {
        name: "GetDeeplinkData",
        I: GetDeeplinkDataRequest,
        O: GetDeeplinkDataResponse,
        kind: MethodKind.Unary
      },
      listDeeplinks: {
        name: "ListDeeplinks",
        I: ListDeeplinksRequest,
        O: ListDeeplinksResponse,
        kind: MethodKind.Unary
      }
    }
  },
  BetaAccessStateKind = proto3.makeEnum("aiserver.v1.BetaAccessStateKind", [{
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
  BetaAccessContextKind = proto3.makeEnum("aiserver.v1.BetaAccessContextKind", [{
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
  GetManualEnterpriseContractRequest = proto3.makeMessageType("aiserver.v1.GetManualEnterpriseContractRequest", () => [{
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
  GetManualEnterpriseContractResponse = proto3.makeMessageType("aiserver.v1.GetManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: EnterpriseContract
  }]),
  ListManualEnterpriseContractsRequest = proto3.makeMessageType("aiserver.v1.ListManualEnterpriseContractsRequest", () => [{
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
  ListManualEnterpriseContractsResponse = proto3.makeMessageType("aiserver.v1.ListManualEnterpriseContractsResponse", () => [{
    no: 1,
    name: "contracts",
    kind: "message",
    T: EnterpriseContract,
    repeated: !0
  }]),
  CreateManualEnterpriseContractRequest = proto3.makeMessageType("aiserver.v1.CreateManualEnterpriseContractRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "start_date",
    kind: "message",
    T: Timestamp
  }, {
    no: 3,
    name: "end_date",
    kind: "message",
    T: Timestamp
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
    T: Struct,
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
  CreateManualEnterpriseContractResponse = proto3.makeMessageType("aiserver.v1.CreateManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: EnterpriseContract
  }]),
  CreateContractExpansionRequest = proto3.makeMessageType("aiserver.v1.CreateContractExpansionRequest", () => [{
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
    T: Timestamp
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
    T: Struct,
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
  CreateContractExpansionResponse = proto3.makeMessageType("aiserver.v1.CreateContractExpansionResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: EnterpriseContract
  }]),
  UpsertManualEnterpriseContractRequest = proto3.makeMessageType("aiserver.v1.UpsertManualEnterpriseContractRequest", () => [{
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
    T: Timestamp
  }, {
    no: 4,
    name: "end_date",
    kind: "message",
    T: Timestamp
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
    T: Struct,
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
  UpsertManualEnterpriseContractResponse = proto3.makeMessageType("aiserver.v1.UpsertManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: EnterpriseContract
  }]),
  DeleteManualEnterpriseContractRequest = proto3.makeMessageType("aiserver.v1.DeleteManualEnterpriseContractRequest", () => [{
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
    T: Struct,
    opt: !0
  }]),
  DeleteManualEnterpriseContractResponse = proto3.makeMessageType("aiserver.v1.DeleteManualEnterpriseContractResponse", () => [{
    no: 1,
    name: "contract",
    kind: "message",
    T: EnterpriseContract
  }]),
  ListEnterpriseContractsRequest = proto3.makeMessageType("aiserver.v1.ListEnterpriseContractsRequest", () => [{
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
  ListEnterpriseContractsResponse = proto3.makeMessageType("aiserver.v1.ListEnterpriseContractsResponse", () => [{
    no: 1,
    name: "contracts",
    kind: "message",
    T: EnterpriseContract,
    repeated: !0
  }]),
  EnableTokenBasedPricingRequest = proto3.makeMessageType("aiserver.v1.EnableTokenBasedPricingRequest", () => [{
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
  EnableTokenBasedPricingResponse = proto3.makeMessageType("aiserver.v1.EnableTokenBasedPricingResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetEnterpriseStatusRequest = proto3.makeMessageType("aiserver.v1.GetEnterpriseStatusRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetEnterpriseStatusResponse = proto3.makeMessageType("aiserver.v1.GetEnterpriseStatusResponse", () => [{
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
    T: Timestamp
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
  StartTokenBasedTrialRequest = proto3.makeMessageType("aiserver.v1.StartTokenBasedTrialRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  StartTokenBasedTrialResponse = proto3.makeMessageType("aiserver.v1.StartTokenBasedTrialResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  EnterpriseContract = proto3.makeMessageType("aiserver.v1.EnterpriseContract", () => [{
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
    T: Timestamp
  }, {
    no: 4,
    name: "end_date",
    kind: "message",
    T: Timestamp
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
    T: Timestamp
  }, {
    no: 9,
    name: "updated_at",
    kind: "message",
    T: Timestamp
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
  BetaAccessRecord = proto3.makeMessageType("aiserver.v1.BetaAccessRecord", () => [{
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
    T: proto3.getEnumType(BetaAccessStateKind)
  }, {
    no: 5,
    name: "value",
    kind: "message",
    T: Value
  }, {
    no: 6,
    name: "starts_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 7,
    name: "ends_at",
    kind: "message",
    T: Timestamp,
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
    T: Timestamp,
    opt: !0
  }]),
  BetaAccessMutation = proto3.makeMessageType("aiserver.v1.BetaAccessMutation", () => [{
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
    T: proto3.getEnumType(BetaAccessStateKind)
  }, {
    no: 5,
    name: "after_state",
    kind: "enum",
    T: proto3.getEnumType(BetaAccessStateKind)
  }]),
  GrantBetaAccessRequest = proto3.makeMessageType("aiserver.v1.GrantBetaAccessRequest", () => [{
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
    T: Value
  }, {
    no: 4,
    name: "starts_at",
    kind: "message",
    T: Timestamp,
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
    T: proto3.getEnumType(BetaAccessContextKind)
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
  AdmitWaitingBetaUsersRequest = proto3.makeMessageType("aiserver.v1.AdmitWaitingBetaUsersRequest", () => [{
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
    T: Timestamp,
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
    T: proto3.getEnumType(BetaAccessContextKind)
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
  RevokeBetaAccessRequest = proto3.makeMessageType("aiserver.v1.RevokeBetaAccessRequest", () => [{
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
    T: Timestamp,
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
    T: proto3.getEnumType(BetaAccessContextKind)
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
  BetaAccessMutationResponse = proto3.makeMessageType("aiserver.v1.BetaAccessMutationResponse", () => [{
    no: 1,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "changes",
    kind: "message",
    T: BetaAccessMutation,
    repeated: !0
  }]),
  GetBetaAccessRequest = proto3.makeMessageType("aiserver.v1.GetBetaAccessRequest", () => [{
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
  GetBetaAccessResponse = proto3.makeMessageType("aiserver.v1.GetBetaAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "message",
    T: BetaAccessRecord
  }]),
  ListBetaAccessRequest = proto3.makeMessageType("aiserver.v1.ListBetaAccessRequest", () => [{
    no: 1,
    name: "feature",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(BetaAccessStateKind),
    opt: !0
  }, {
    no: 3,
    name: "limit",
    kind: "scalar",
    T: 5
  }]),
  ListBetaAccessResponse = proto3.makeMessageType("aiserver.v1.ListBetaAccessResponse", () => [{
    no: 1,
    name: "access",
    kind: "message",
    T: BetaAccessRecord,
    repeated: !0
  }]),
  ListBetaAccessAdmissionsRequest = proto3.makeMessageType("aiserver.v1.ListBetaAccessAdmissionsRequest", () => [{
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
  BetaAccessAdmission = proto3.makeMessageType("aiserver.v1.BetaAccessAdmission", () => [{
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
    T: Timestamp
  }, {
    no: 10,
    name: "starts_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  ListBetaAccessAdmissionsResponse = proto3.makeMessageType("aiserver.v1.ListBetaAccessAdmissionsResponse", () => [{
    no: 1,
    name: "admissions",
    kind: "message",
    T: BetaAccessAdmission,
    repeated: !0
  }]),
  ListBetaFeaturesRequest = proto3.makeMessageType("aiserver.v1.ListBetaFeaturesRequest", [])