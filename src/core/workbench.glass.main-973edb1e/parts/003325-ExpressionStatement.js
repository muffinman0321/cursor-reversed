hr(), lRn();
var P3E = {
  typeName: "aiserver.v1.InferenceService",
  methods: {
    stream: {
      name: "Stream",
      I: ryb,
      O: lyb,
      kind: Se.ServerStreaming
    },
    recordAgentFollowupClassification: {
      name: "RecordAgentFollowupClassification",
      I: KDE,
      O: P6,
      kind: Se.Unary
    },
    recordAgentPostTurnLabeling: {
      name: "RecordAgentPostTurnLabeling",
      I: YDE,
      O: P6,
      kind: Se.Unary
    },
    runInference: {
      name: "RunInference",
      I: QDE,
      O: hyb,
      kind: Se.BiDiStreaming
    },
    runInferenceSSE: {
      name: "RunInferenceSSE",
      I: $Pe,
      O: hyb,
      kind: Se.ServerStreaming
    },
    runInferencePoll: {
      name: "RunInferencePoll",
      I: kze,
      O: wze,
      kind: Se.ServerStreaming
    }
  }
};
E(), E(), hr();
var M3E = x.makeMessageType("aiserver.v1.CreateMarketplaceExtensionPublisherRequest", () => [{
    no: 1,
    name: "openvsx_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "publisher_domain",
    kind: "scalar",
    T: 9
  }]),
  D3E = x.makeMessageType("aiserver.v1.CreateMarketplaceExtensionPublisherResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "publisher_id",
    kind: "scalar",
    T: 9
  }]);
hr();
var N3E = {
  typeName: "aiserver.v1.MarketplaceService",
  methods: {
    createMarketplaceExtensionPublisher: {
      name: "CreateMarketplaceExtensionPublisher",
      I: M3E,
      O: D3E,
      kind: Se.Unary
    }
  }
};
sEf(), E(), E(), hr();
var L3E = x.makeMessageType("aiserver.v1.GetPublicIpRequest", []),
  O3E = x.makeMessageType("aiserver.v1.GetPublicIpResponse", () => [{
    no: 1,
    name: "ip",
    kind: "scalar",
    T: 9
  }]),
  F3E = x.makeMessageType("aiserver.v1.IsConnectedRequest", []),
  B3E = x.makeMessageType("aiserver.v1.IsConnectedResponse", []);
hr();
var U3E = {
  typeName: "aiserver.v1.NetworkService",
  methods: {
    getPublicIp: {
      name: "GetPublicIp",
      I: L3E,
      O: O3E,
      kind: Se.Unary
    },
    isConnected: {
      name: "IsConnected",
      I: F3E,
      O: B3E,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var _Ks = x.makeEnum("aiserver.v1.OnboardingChecklistSurface", [{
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
  Dpt = x.makeEnum("aiserver.v1.OnboardingChecklistItemStatus", [{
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
  j3E = x.makeEnum("aiserver.v1.OnboardingChecklistAudience", [{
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
  G8c = x.makeMessageType("aiserver.v1.OnboardingChecklistItem", () => [{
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
    T: x.getEnumType(_Ks)
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: x.getEnumType(Dpt)
  }]),
  myb = x.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: x.getEnumType(_Ks)
  }, {
    no: 2,
    name: "audience",
    kind: "enum",
    T: x.getEnumType(j3E)
  }]),
  $3E = x.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsResponse", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: G8c,
    repeated: !0
  }]),
  H3E = x.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  W3E = x.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemResponse", []),
  fyb = x.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  G3E = x.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemResponse", []);
hr();
var gyb = {
  typeName: "aiserver.v1.OnboardingChecklistService",
  methods: {
    listOnboardingChecklistItems: {
      name: "ListOnboardingChecklistItems",
      I: myb,
      O: $3E,
      kind: Se.Unary
    },
    completeOnboardingChecklistItem: {
      name: "CompleteOnboardingChecklistItem",
      I: H3E,
      O: W3E,
      kind: Se.Unary
    },
    dismissOnboardingChecklistItem: {
      name: "DismissOnboardingChecklistItem",
      I: fyb,
      O: G3E,
      kind: Se.Unary
    }
  }
};
E(), bKd(), hr();
var q3E = {
  typeName: "aiserver.v1.OnlineMetricsService",
  methods: {
    reportAgentSnapshot: {
      name: "ReportAgentSnapshot",
      I: hKd,
      O: vKd,
      kind: Se.Unary
    }
  }
};
E(), E(), hr();
var z3E = x.makeEnum("aiserver.v1.PrivateInferenceInvocationStatus", [{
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
  V3E = x.makeMessageType("aiserver.v1.AdmitRunRequest", () => [{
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
    T: isn,
    opt: !0
  }]),
  K3E = x.makeMessageType("aiserver.v1.AdmitRunResponse", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt_model_metadata",
    kind: "message",
    T: pyb
  }]),
  Y3E = x.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageRequest", () => [{
    no: 1,
    name: "invocations",
    kind: "message",
    T: Z3E,
    repeated: !0
  }, {
    no: 2,
    name: "turns",
    kind: "message",
    T: X3E,
    repeated: !0
  }]),
  X3E = x.makeMessageType("aiserver.v1.PrivateInferenceTurnOutcome", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "finished_at",
    kind: "message",
    T: Fs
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
  Q3E = x.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageResponse", []),
  Z3E = x.makeMessageType("aiserver.v1.PrivateInferenceInvocationUsage", () => [{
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
    T: Fs
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: x.getEnumType(z3E)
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
    T: J3E
  }, {
    no: 10,
    name: "openai_chat_completions",
    kind: "message",
    T: eNE,
    oneof: "usage"
  }, {
    no: 11,
    name: "openai_responses",
    kind: "message",
    T: iNE,
    oneof: "usage"
  }, {
    no: 12,
    name: "anthropic_messages",
    kind: "message",
    T: oNE,
    oneof: "usage"
  }, {
    no: 13,
    name: "bedrock_converse",
    kind: "message",
    T: lNE,
    oneof: "usage"
  }]),
  J3E = x.makeMessageType("aiserver.v1.PrivateInferenceHeaderUsage", () => [{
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
  eNE = x.makeMessageType("aiserver.v1.OpenAIChatCompletionsUsage", () => [{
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
    T: tNE
  }, {
    no: 4,
    name: "completion_tokens_details",
    kind: "message",
    T: nNE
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
  tNE = x.makeMessageType("aiserver.v1.OpenAIPromptTokensDetails", () => [{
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
  nNE = x.makeMessageType("aiserver.v1.OpenAICompletionTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  iNE = x.makeMessageType("aiserver.v1.OpenAIResponsesUsage", () => [{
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
    T: rNE
  }, {
    no: 4,
    name: "output_tokens_details",
    kind: "message",
    T: sNE
  }]),
  rNE = x.makeMessageType("aiserver.v1.OpenAIInputTokensDetails", () => [{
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
  sNE = x.makeMessageType("aiserver.v1.OpenAIOutputTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  oNE = x.makeMessageType("aiserver.v1.AnthropicMessagesUsage", () => [{
    no: 1,
    name: "initial",
    kind: "message",
    T: vyb
  }, {
    no: 2,
    name: "final",
    kind: "message",
    T: vyb
  }]),
  vyb = x.makeMessageType("aiserver.v1.AnthropicUsage", () => [{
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
    T: aNE,
    repeated: !0
  }, {
    no: 6,
    name: "cache_creation",
    kind: "message",
    T: _yb
  }]),
  aNE = x.makeMessageType("aiserver.v1.AnthropicUsageIteration", () => [{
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
    T: _yb
  }]),
  _yb = x.makeMessageType("aiserver.v1.AnthropicCacheCreationUsage", () => [{
    no: 1,
    name: "ephemeral_5m_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "ephemeral_1h_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  lNE = x.makeMessageType("aiserver.v1.BedrockConverseUsage", () => [{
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
    name: "cache_read_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "cache_write_input_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]);
hr();
var cNE = {
  typeName: "aiserver.v1.PrivateInferenceService",
  methods: {
    admitRun: {
      name: "AdmitRun",
      I: V3E,
      O: K3E,
      kind: Se.Unary
    },
    reportUsage: {
      name: "ReportUsage",
      I: Y3E,
      O: Q3E,
      kind: Se.Unary
    }
  }
};
j0g(), E(), E(), hr();