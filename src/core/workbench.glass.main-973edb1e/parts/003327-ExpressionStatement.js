hr();
var TLE = {
  typeName: "aiserver.v1.RelayService",
  methods: {
    listPipelineDefinitions: {
      name: "ListPipelineDefinitions",
      I: vNE,
      O: _NE,
      kind: Se.Unary
    },
    getPipelineDefinition: {
      name: "GetPipelineDefinition",
      I: bNE,
      O: yNE,
      kind: Se.Unary
    },
    ensurePipelineDefinition: {
      name: "EnsurePipelineDefinition",
      I: SNE,
      O: kNE,
      kind: Se.Unary
    },
    createPipelineRun: {
      name: "CreatePipelineRun",
      I: wNE,
      O: CNE,
      kind: Se.Unary
    },
    getPipelineRun: {
      name: "GetPipelineRun",
      I: TNE,
      O: ENE,
      kind: Se.Unary
    },
    listPipelineRuns: {
      name: "ListPipelineRuns",
      I: INE,
      O: xNE,
      kind: Se.Unary
    },
    requestPipelineRunCancel: {
      name: "RequestPipelineRunCancel",
      I: ANE,
      O: RNE,
      kind: Se.Unary
    },
    createSchedule: {
      name: "CreateSchedule",
      I: PNE,
      O: MNE,
      kind: Se.Unary
    },
    getSchedule: {
      name: "GetSchedule",
      I: DNE,
      O: NNE,
      kind: Se.Unary
    },
    listSchedules: {
      name: "ListSchedules",
      I: LNE,
      O: ONE,
      kind: Se.Unary
    },
    updateSchedule: {
      name: "UpdateSchedule",
      I: FNE,
      O: BNE,
      kind: Se.Unary
    },
    deleteSchedule: {
      name: "DeleteSchedule",
      I: UNE,
      O: jNE,
      kind: Se.Unary
    },
    createBackfill: {
      name: "CreateBackfill",
      I: $NE,
      O: HNE,
      kind: Se.Unary
    },
    getBackfill: {
      name: "GetBackfill",
      I: WNE,
      O: GNE,
      kind: Se.Unary
    },
    listBackfills: {
      name: "ListBackfills",
      I: qNE,
      O: zNE,
      kind: Se.Unary
    },
    requestBackfillCancel: {
      name: "RequestBackfillCancel",
      I: VNE,
      O: KNE,
      kind: Se.Unary
    },
    retryBackfill: {
      name: "RetryBackfill",
      I: YNE,
      O: XNE,
      kind: Se.Unary
    },
    retryPipelineRun: {
      name: "RetryPipelineRun",
      I: QNE,
      O: ZNE,
      kind: Se.Unary
    },
    emitEvents: {
      name: "EmitEvents",
      I: eLE,
      O: nLE,
      kind: Se.Unary
    },
    listEvents: {
      name: "ListEvents",
      I: iLE,
      O: rLE,
      kind: Se.Unary
    },
    voidEvent: {
      name: "VoidEvent",
      I: sLE,
      O: oLE,
      kind: Se.Unary
    },
    createSubscription: {
      name: "CreateSubscription",
      I: aLE,
      O: lLE,
      kind: Se.Unary
    },
    getSubscription: {
      name: "GetSubscription",
      I: cLE,
      O: uLE,
      kind: Se.Unary
    },
    listSubscriptions: {
      name: "ListSubscriptions",
      I: dLE,
      O: hLE,
      kind: Se.Unary
    },
    updateSubscription: {
      name: "UpdateSubscription",
      I: pLE,
      O: mLE,
      kind: Se.Unary
    },
    listEventDeliveries: {
      name: "ListEventDeliveries",
      I: fLE,
      O: gLE,
      kind: Se.Unary
    },
    resolveEventDelivery: {
      name: "ResolveEventDelivery",
      I: vLE,
      O: _LE,
      kind: Se.Unary
    },
    getTemplateBindings: {
      name: "GetTemplateBindings",
      I: bLE,
      O: yLE,
      kind: Se.Unary
    },
    previewInputTemplate: {
      name: "PreviewInputTemplate",
      I: SLE,
      O: CLE,
      kind: Se.Unary
    }
  }
};
Iwg(), E(), E(), hr();
var ELE = x.makeMessageType("aiserver.v1.RequestReplayHealthRequest", []),
  ILE = x.makeMessageType("aiserver.v1.RequestReplayHealthResponse", () => [{
    no: 1,
    name: "healthy",
    kind: "scalar",
    T: 8
  }]),
  xLE = x.makeMessageType("aiserver.v1.RecordRequestRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "json_payload",
    kind: "scalar",
    T: 9
  }]),
  ALE = x.makeMessageType("aiserver.v1.RecordRequestResponse", []),
  RLE = x.makeMessageType("aiserver.v1.ReplayRequestRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }]),
  PLE = x.makeMessageType("aiserver.v1.ReplayRequestResponse", () => [{
    no: 1,
    name: "json_payload",
    kind: "scalar",
    T: 9
  }]);
hr();
var MLE = {
  typeName: "aiserver.v1.RequestReplayService",
  methods: {
    health: {
      name: "Health",
      I: ELE,
      O: ILE,
      kind: Se.Unary
    },
    recordRequest: {
      name: "RecordRequest",
      I: xLE,
      O: ALE,
      kind: Se.Unary
    },
    replayRequest: {
      name: "ReplayRequest",
      I: RLE,
      O: PLE,
      kind: Se.Unary
    }
  }
};
E(), sKd(), hr();
var DLE = {
  typeName: "aiserver.v1.ReviewService",
  methods: {
    streamReview: {
      name: "StreamReview",
      I: Bzo,
      O: jzo,
      kind: Se.ServerStreaming
    },
    streamReviewChat: {
      name: "StreamReviewChat",
      I: FVd,
      O: BVd,
      kind: Se.ServerStreaming
    },
    streamSlowReview: {
      name: "StreamSlowReview",
      I: Bzo,
      O: jzo,
      kind: Se.ServerStreaming
    },
    streamCodeTour: {
      name: "StreamCodeTour",
      I: UVd,
      O: qVd,
      kind: Se.ServerStreaming
    },
    bugConfig: {
      name: "BugConfig",
      I: AVd,
      O: Fzo,
      kind: Se.Unary
    },
    streamBugBotLinter: {
      name: "StreamBugBotLinter",
      I: DVd,
      O: NVd,
      kind: Se.ServerStreaming
    },
    streamBugFinding: {
      name: "StreamBugFinding",
      I: tKd,
      O: JVd,
      kind: Se.ServerStreaming
    }
  }
};
E(), E(), hr();
var Cyb = x.makeEnum("aiserver.v1.SandLimitScenario", [{
    no: 0,
    name: "SAND_LIMIT_SCENARIO_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_LIMIT_SCENARIO_INCLUDED_LIMIT",
    localName: "INCLUDED_LIMIT"
  }, {
    no: 2,
    name: "SAND_LIMIT_SCENARIO_ON_DEMAND_LIMIT",
    localName: "ON_DEMAND_LIMIT"
  }]),
  Tyb = x.makeMessageType("aiserver.v1.SandLimitSimulationData", () => [{
    no: 1,
    name: "scenario",
    kind: "enum",
    T: x.getEnumType(Cyb)
  }, {
    no: 2,
    name: "set_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  NLE = x.makeMessageType("aiserver.v1.SandLimitSimulationWithUser", () => [{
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
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "simulation",
    kind: "message",
    T: Tyb
  }]),
  LLE = x.makeMessageType("aiserver.v1.GetSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  OLE = x.makeMessageType("aiserver.v1.GetSandLimitSimulationResponse", () => [{
    no: 1,
    name: "simulation",
    kind: "message",
    T: Tyb
  }]),
  FLE = x.makeMessageType("aiserver.v1.SetSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: x.getEnumType(Cyb)
  }]),
  BLE = x.makeMessageType("aiserver.v1.SetSandLimitSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ULE = x.makeMessageType("aiserver.v1.ClearSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  jLE = x.makeMessageType("aiserver.v1.ClearSandLimitSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  $LE = x.makeMessageType("aiserver.v1.ListSandLimitSimulationsRequest", []),
  HLE = x.makeMessageType("aiserver.v1.ListSandLimitSimulationsResponse", () => [{
    no: 1,
    name: "simulations",
    kind: "message",
    T: NLE,
    repeated: !0
  }]);
hr();
var WLE = {
  typeName: "aiserver.v1.SandLimitSimulationService",
  methods: {
    getSandLimitSimulation: {
      name: "GetSandLimitSimulation",
      I: LLE,
      O: OLE,
      kind: Se.Unary
    },
    setSandLimitSimulation: {
      name: "SetSandLimitSimulation",
      I: FLE,
      O: BLE,
      kind: Se.Unary
    },
    clearSandLimitSimulation: {
      name: "ClearSandLimitSimulation",
      I: ULE,
      O: jLE,
      kind: Se.Unary
    },
    listSandLimitSimulations: {
      name: "ListSandLimitSimulations",
      I: $LE,
      O: HLE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var SKs = x.makeEnum("aiserver.v1.SchedulerAdmissionMode", [{
    no: 0,
    name: "SCHEDULER_ADMISSION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCHEDULER_ADMISSION_MODE_REGULAR",
    localName: "REGULAR"
  }, {
    no: 2,
    name: "SCHEDULER_ADMISSION_MODE_BYPASS_QUEUE",
    localName: "BYPASS_QUEUE"
  }]),
  Eyb = x.makeEnum("aiserver.v1.RateLimitReason", [{
    no: 0,
    name: "RATE_LIMIT_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RATE_LIMIT_REASON_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 2,
    name: "RATE_LIMIT_REASON_NO_BUDGET",
    localName: "NO_BUDGET"
  }, {
    no: 3,
    name: "RATE_LIMIT_REASON_WORKLOAD_BLOCKED",
    localName: "WORKLOAD_BLOCKED"
  }, {
    no: 4,
    name: "RATE_LIMIT_REASON_QUEUE_FULL",
    localName: "QUEUE_FULL"
  }, {
    no: 5,
    name: "RATE_LIMIT_REASON_CONNECTION_ERROR",
    localName: "CONNECTION_ERROR"
  }, {
    no: 6,
    name: "RATE_LIMIT_REASON_DEPLOYMENT_DISABLED",
    localName: "DEPLOYMENT_DISABLED"
  }]),
  Iyb = x.makeEnum("aiserver.v1.ProviderErrorType", [{
    no: 0,
    name: "PROVIDER_ERROR_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROVIDER_ERROR_TYPE_RATE_LIMIT",
    localName: "RATE_LIMIT"
  }, {
    no: 2,
    name: "PROVIDER_ERROR_TYPE_SERVER",
    localName: "SERVER"
  }, {
    no: 3,
    name: "PROVIDER_ERROR_TYPE_TIMEOUT",
    localName: "TIMEOUT"
  }]),
  GLE = x.makeMessageType("aiserver.v1.SchedulerStreamRequest", () => [{
    no: 1,
    name: "scheduler_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "demands",
    kind: "message",
    T: QLE,
    repeated: !0
  }, {
    no: 3,
    name: "usage_reports",
    kind: "message",
    T: eOE,
    repeated: !0
  }]),
  qLE = x.makeMessageType("aiserver.v1.SchedulerStreamResponse", () => [{
    no: 1,
    name: "grants",
    kind: "message",
    T: JLE,
    repeated: !0
  }]),
  zLE = x.makeMessageType("aiserver.v1.AcquireRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "timeout_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "conversation_group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "client_protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "estimated_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "within_job_priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "workload_job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "within_workload_priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "admission_mode",
    kind: "enum",
    T: x.getEnumType(SKs)
  }]),
  VLE = x.makeMessageType("aiserver.v1.AcquireResponse", () => [{
    no: 1,
    name: "granted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: x.getEnumType(Eyb)
  }, {
    no: 4,
    name: "route_result",
    kind: "message",
    T: xyb
  }, {
    no: 5,
    name: "no_deployment_config",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "admission_mode",
    kind: "enum",
    T: x.getEnumType(SKs)
  }]),
  xyb = x.makeMessageType("aiserver.v1.RouteResult", () => [{
    no: 1,
    name: "deployment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment_info",
    kind: "message",
    T: KLE
  }, {
    no: 3,
    name: "full_model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }]),
  KLE = x.makeMessageType("aiserver.v1.DeploymentInfo", () => [{
    no: 1,
    name: "endpoint",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "api_key_env_var",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "api_model_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "auth_header",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "auth_prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "safe_tokenization",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "raw_slop_wire_format",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "slop_chat_template",
    kind: "scalar",
    T: 8
  }, {
    no: 10,
    name: "scheduler_provider",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "scheduler_model",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "scheduler_deployment",
    kind: "scalar",
    T: 9
  }]),
  YLE = x.makeMessageType("aiserver.v1.ReportUsageRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "total_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "duration_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "provider_error_type",
    kind: "enum",
    T: x.getEnumType(Iyb)
  }, {
    no: 12,
    name: "conversation_group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "cached_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 14,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 15,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "admission_mode",
    kind: "enum",
    T: x.getEnumType(SKs)
  }]),
  XLE = x.makeMessageType("aiserver.v1.ReportUsageResponse", []),
  QLE = x.makeMessageType("aiserver.v1.DeploymentDemand", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workloads",
    kind: "message",
    T: ZLE,
    repeated: !0
  }, {
    no: 4,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }]),
  ZLE = x.makeMessageType("aiserver.v1.WorkloadDemand", () => [{
    no: 1,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "requests",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "client_protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "estimated_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "estimated_input_token_requests",
    kind: "scalar",
    T: 3
  }]),
  JLE = x.makeMessageType("aiserver.v1.WorkloadGrant", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "requests",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 8,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 13,
    name: "route_result",
    kind: "message",
    T: xyb
  }, {
    no: 14,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "client_protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 17,
    name: "deny_reason",
    kind: "enum",
    T: x.getEnumType(Eyb)
  }]),
  eOE = x.makeMessageType("aiserver.v1.UsageReport", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "output_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 7,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "provider_error_type",
    kind: "enum",
    T: x.getEnumType(Iyb)
  }, {
    no: 9,
    name: "cached_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "admission_mode",
    kind: "enum",
    T: x.getEnumType(SKs)
  }]);
hr();
var tOE = {
    typeName: "aiserver.v1.SchedulerService",
    methods: {
      acquire: {
        name: "Acquire",
        I: zLE,
        O: VLE,
        kind: Se.Unary
      },
      reportUsage: {
        name: "ReportUsage",
        I: YLE,
        O: XLE,
        kind: Se.Unary
      }
    }
  },
  nOE = {
    typeName: "aiserver.v1.DistributorService",
    methods: {
      schedulerStream: {
        name: "SchedulerStream",
        I: GLE,
        O: qLE,
        kind: Se.BiDiStreaming
      }
    }
  };
E(), Qke(), hr();
var Ayb = {
  typeName: "aiserver.v1.ServerConfigService",
  methods: {
    getServerConfig: {
      name: "GetServerConfig",
      I: PKd,
      O: s7t,
      kind: Se.Unary
    },
    resolveNewRepoFlowBackendProbe: {
      name: "ResolveNewRepoFlowBackendProbe",
      I: XKd,
      O: QKd,
      kind: Se.Unary
    },
    getNewRepoFlowConfig: {
      name: "GetNewRepoFlowConfig",
      I: ZKd,
      O: JKd,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var iOE = x.makeMessageType("aiserver.v1.PreflightPairReleaseRequest", () => [{
    no: 1,
    name: "query",
    kind: "scalar",
    T: 9
  }]),
  rOE = x.makeMessageType("aiserver.v1.PreflightPairReleaseResponse", () => [{
    no: 1,
    name: "preflight",
    kind: "message",
    T: lOE,
    oneof: "outcome"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Ryb,
    oneof: "outcome"
  }]),
  sOE = x.makeMessageType("aiserver.v1.ApplyPairReleaseRequest", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "operator_email",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }]),
  oOE = x.makeMessageType("aiserver.v1.ApplyPairReleaseResponse", () => [{
    no: 1,
    name: "result",
    kind: "message",
    T: cOE,
    oneof: "outcome"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: Ryb,
    oneof: "outcome"
  }]),
  Ryb = x.makeMessageType("aiserver.v1.SuperGrokPairReleaseError", () => [{
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Pyb = x.makeMessageType("aiserver.v1.SuperGrokRelinkHistory", () => [{
    no: 1,
    name: "xai_subject",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "identity_join_count",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "live_identity_join_exists",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "anytool_release_count",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "grok_account_link_total_rows",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "grok_account_link_granted_rows",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "grok_account_link_revoked_rows",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "high_activity",
    kind: "scalar",
    T: 8
  }]),
  aOE = x.makeMessageType("aiserver.v1.SuperGrokPairReleaseGrokAccountLink", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "grok_sub",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "grant_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "granted_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "revoked_at",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  lOE = x.makeMessageType("aiserver.v1.SuperGrokPairReleasePreflight", () => [{
    no: 1,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "xai_subject",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "account_deleted",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "live_user_row_exists",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "identitydb_pair_xai_subject",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "grok_account_link",
    kind: "message",
    T: aOE
  }, {
    no: 7,
    name: "relink_history",
    kind: "message",
    T: Pyb
  }, {
    no: 8,
    name: "can_release",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "refuse_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "refuse_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  cOE = x.makeMessageType("aiserver.v1.SuperGrokPairReleaseResult", () => [{
    no: 1,
    name: "dry_run",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "cursor_user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "xai_subject",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "identity_join_outcome",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "grok_account_link_outcome",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "relink_history",
    kind: "message",
    T: Pyb
  }, {
    no: 7,
    name: "operator_email",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "reason",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "audit_recorded",
    kind: "scalar",
    T: 8
  }]);
hr();
var uOE = {
  typeName: "aiserver.v1.SuperGrokPairReleaseService",
  methods: {
    preflightPairRelease: {
      name: "PreflightPairRelease",
      I: iOE,
      O: rOE,
      kind: Se.Unary
    },
    applyPairRelease: {
      name: "ApplyPairRelease",
      I: sOE,
      O: oOE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var dOE = x.makeMessageType("aiserver.v1.GetTeamCreditsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  hOE = x.makeMessageType("aiserver.v1.GetTeamCreditsResponse", () => [{
    no: 1,
    name: "credit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "is_override",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "is_expired",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "config_credit_dollars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "used_dollars",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  pOE = x.makeMessageType("aiserver.v1.SetTeamCreditsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "credit_dollars",
    kind: "scalar",
    T: 5
  }]),
  mOE = x.makeMessageType("aiserver.v1.SetTeamCreditsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  fOE = x.makeMessageType("aiserver.v1.ClearTeamCreditsRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  gOE = x.makeMessageType("aiserver.v1.ClearTeamCreditsResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]);
hr();
var vOE = {
  typeName: "aiserver.v1.TeamCreditsService",
  methods: {
    getTeamCredits: {
      name: "GetTeamCredits",
      I: dOE,
      O: hOE,
      kind: Se.Unary
    },
    setTeamCredits: {
      name: "SetTeamCredits",
      I: pOE,
      O: mOE,
      kind: Se.Unary
    },
    clearTeamCredits: {
      name: "ClearTeamCredits",
      I: fOE,
      O: gOE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var _OE = x.makeEnum("aiserver.v1.ChatRequestEventType", [{
    no: 0,
    name: "CHAT_REQUEST_EVENT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CHAT_REQUEST_EVENT_TYPE_REQUEST_START",
    localName: "REQUEST_START"
  }, {
    no: 2,
    name: "CHAT_REQUEST_EVENT_TYPE_MODEL_PROVIDER_REQUEST_START",
    localName: "MODEL_PROVIDER_REQUEST_START"
  }, {
    no: 3,
    name: "CHAT_REQUEST_EVENT_TYPE_START_STREAMING",
    localName: "START_STREAMING"
  }, {
    no: 4,
    name: "CHAT_REQUEST_EVENT_TYPE_END_STREAMING",
    localName: "END_STREAMING"
  }, {
    no: 5,
    name: "CHAT_REQUEST_EVENT_TYPE_TOOL_CALL_START",
    localName: "TOOL_CALL_START"
  }, {
    no: 6,
    name: "CHAT_REQUEST_EVENT_TYPE_TOOL_CALL_END",
    localName: "TOOL_CALL_END"
  }, {
    no: 8,
    name: "CHAT_REQUEST_EVENT_TYPE_TOOL_CALL_STREAM_FINISHED",
    localName: "TOOL_CALL_STREAM_FINISHED"
  }, {
    no: 7,
    name: "CHAT_REQUEST_EVENT_TYPE_REQUEST_END",
    localName: "REQUEST_END"
  }, {
    no: 9,
    name: "CHAT_REQUEST_EVENT_TYPE_PARALLEL_TOOL_CALL_START",
    localName: "PARALLEL_TOOL_CALL_START"
  }, {
    no: 10,
    name: "CHAT_REQUEST_EVENT_TYPE_PARALLEL_TOOL_CALL_END",
    localName: "PARALLEL_TOOL_CALL_END"
  }, {
    no: 11,
    name: "CHAT_REQUEST_EVENT_TYPE_STREAM_STATE_CHANGE",
    localName: "STREAM_STATE_CHANGE"
  }]),
  bOE = x.makeMessageType("aiserver.v1.SubmitChatRequestEventsV2Request", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "events",
    kind: "message",
    T: SOE,
    repeated: !0
  }, {
    no: 3,
    name: "client_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "client_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "platform_tags",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 6,
    name: "window_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  yOE = x.makeMessageType("aiserver.v1.SubmitChatRequestEventsV2Response", () => [{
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
    name: "events_processed",
    kind: "scalar",
    T: 5
  }]),
  SOE = x.makeMessageType("aiserver.v1.ChatRequestTelemetryEventV2", () => [{
    no: 1,
    name: "server_timestamp",
    kind: "message",
    T: Fs
  }, {
    no: 2,
    name: "chat_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_type",
    kind: "enum",
    T: x.getEnumType(_OE)
  }, {
    no: 4,
    name: "is_first_model_response",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "is_last_response",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "tool_call_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "tool_call_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "output_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "elapsed_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 10,
    name: "sequence_number",
    kind: "scalar",
    T: 5,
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
  }, {
    no: 12,
    name: "actual_model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "dsv3_deployment_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "requested_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "output_chars",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "is_new_agent_loop",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 18,
    name: "input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 19,
    name: "cached_read_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 20,
    name: "parallel_tool_call_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "region",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 22,
    name: "user_location",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 23,
    name: "is_dev",
    kind: "scalar",
    T: 8,
    opt: !0
  }]);
hr();
var kOE = {
  typeName: "aiserver.v1.ChatRequestEventV2Service",
  methods: {
    submitChatRequestEventsV2: {
      name: "SubmitChatRequestEventsV2",
      I: bOE,
      O: yOE,
      kind: Se.Unary
    }
  }
};
E(), E(), hr(), Mu(), aI();