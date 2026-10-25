yi(), szt();
var Ouy = {
  typeName: "aiserver.v1.InferenceService",
  methods: {
    stream: {
      name: "Stream",
      I: o7p,
      O: u7p,
      kind: se.ServerStreaming
    },
    recordAgentFollowupClassification: {
      name: "RecordAgentFollowupClassification",
      I: Jly,
      O: JP,
      kind: se.Unary
    },
    recordAgentPostTurnLabeling: {
      name: "RecordAgentPostTurnLabeling",
      I: euy,
      O: JP,
      kind: se.Unary
    },
    runInference: {
      name: "RunInference",
      I: nuy,
      O: m7p,
      kind: se.BiDiStreaming
    },
    runInferenceSSE: {
      name: "RunInferenceSSE",
      I: Qbe,
      O: m7p,
      kind: se.ServerStreaming
    },
    runInferencePoll: {
      name: "RunInferencePoll",
      I: CNe,
      O: TNe,
      kind: se.ServerStreaming
    }
  }
};
I(), I(), yi();
var Fuy = S.makeMessageType("aiserver.v1.CreateMarketplaceExtensionPublisherRequest", () => [{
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
  Buy = S.makeMessageType("aiserver.v1.CreateMarketplaceExtensionPublisherResponse", () => [{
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
yi();
var Uuy = {
  typeName: "aiserver.v1.MarketplaceService",
  methods: {
    createMarketplaceExtensionPublisher: {
      name: "CreateMarketplaceExtensionPublisher",
      I: Fuy,
      O: Buy,
      kind: se.Unary
    }
  }
};
oDh(), I(), I(), yi();
var $uy = S.makeMessageType("aiserver.v1.GetPublicIpRequest", []),
  Huy = S.makeMessageType("aiserver.v1.GetPublicIpResponse", () => [{
    no: 1,
    name: "ip",
    kind: "scalar",
    T: 9
  }]),
  Wuy = S.makeMessageType("aiserver.v1.IsConnectedRequest", []),
  Guy = S.makeMessageType("aiserver.v1.IsConnectedResponse", []);
yi();
var juy = {
  typeName: "aiserver.v1.NetworkService",
  methods: {
    getPublicIp: {
      name: "GetPublicIp",
      I: $uy,
      O: Huy,
      kind: se.Unary
    },
    isConnected: {
      name: "IsConnected",
      I: Wuy,
      O: Guy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var f7p = S.makeEnum("aiserver.v1.OnboardingChecklistSurface", [{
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
  Vuy = S.makeEnum("aiserver.v1.OnboardingChecklistItemStatus", [{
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
  quy = S.makeEnum("aiserver.v1.OnboardingChecklistAudience", [{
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
  zuy = S.makeMessageType("aiserver.v1.OnboardingChecklistItem", () => [{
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
    T: S.getEnumType(f7p)
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: S.getEnumType(Vuy)
  }]),
  Kuy = S.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: S.getEnumType(f7p)
  }, {
    no: 2,
    name: "audience",
    kind: "enum",
    T: S.getEnumType(quy)
  }]),
  Yuy = S.makeMessageType("aiserver.v1.ListOnboardingChecklistItemsResponse", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: zuy,
    repeated: !0
  }]),
  Xuy = S.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  Zuy = S.makeMessageType("aiserver.v1.CompleteOnboardingChecklistItemResponse", []),
  Quy = S.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemRequest", () => [{
    no: 1,
    name: "item_id",
    kind: "scalar",
    T: 9
  }]),
  Juy = S.makeMessageType("aiserver.v1.DismissOnboardingChecklistItemResponse", []);
yi();
var edy = {
  typeName: "aiserver.v1.OnboardingChecklistService",
  methods: {
    listOnboardingChecklistItems: {
      name: "ListOnboardingChecklistItems",
      I: Kuy,
      O: Yuy,
      kind: se.Unary
    },
    completeOnboardingChecklistItem: {
      name: "CompleteOnboardingChecklistItem",
      I: Xuy,
      O: Zuy,
      kind: se.Unary
    },
    dismissOnboardingChecklistItem: {
      name: "DismissOnboardingChecklistItem",
      I: Quy,
      O: Juy,
      kind: se.Unary
    }
  }
};
I(), Uih(), yi();
var tdy = {
  typeName: "aiserver.v1.OnlineMetricsService",
  methods: {
    reportAgentSnapshot: {
      name: "ReportAgentSnapshot",
      I: Dih,
      O: Fih,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var ndy = S.makeEnum("aiserver.v1.PrivateInferenceInvocationStatus", [{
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
  idy = S.makeMessageType("aiserver.v1.AdmitRunRequest", () => [{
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
    T: Cxt,
    opt: !0
  }]),
  rdy = S.makeMessageType("aiserver.v1.AdmitRunResponse", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt_model_metadata",
    kind: "message",
    T: g7p
  }]),
  sdy = S.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageRequest", () => [{
    no: 1,
    name: "invocations",
    kind: "message",
    T: cdy,
    repeated: !0
  }, {
    no: 2,
    name: "turns",
    kind: "message",
    T: ody,
    repeated: !0
  }]),
  ody = S.makeMessageType("aiserver.v1.PrivateInferenceTurnOutcome", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "finished_at",
    kind: "message",
    T: Mr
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
  ady = S.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageResponse", []),
  cdy = S.makeMessageType("aiserver.v1.PrivateInferenceInvocationUsage", () => [{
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
    T: Mr
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: S.getEnumType(ndy)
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
    T: ldy
  }, {
    no: 10,
    name: "openai_chat_completions",
    kind: "message",
    T: udy,
    oneof: "usage"
  }, {
    no: 11,
    name: "openai_responses",
    kind: "message",
    T: pdy,
    oneof: "usage"
  }, {
    no: 12,
    name: "anthropic_messages",
    kind: "message",
    T: fdy,
    oneof: "usage"
  }, {
    no: 13,
    name: "bedrock_converse",
    kind: "message",
    T: _dy,
    oneof: "usage"
  }]),
  ldy = S.makeMessageType("aiserver.v1.PrivateInferenceHeaderUsage", () => [{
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
  udy = S.makeMessageType("aiserver.v1.OpenAIChatCompletionsUsage", () => [{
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
    T: ddy
  }, {
    no: 4,
    name: "completion_tokens_details",
    kind: "message",
    T: hdy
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
  ddy = S.makeMessageType("aiserver.v1.OpenAIPromptTokensDetails", () => [{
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
  hdy = S.makeMessageType("aiserver.v1.OpenAICompletionTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  pdy = S.makeMessageType("aiserver.v1.OpenAIResponsesUsage", () => [{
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
    T: mdy
  }, {
    no: 4,
    name: "output_tokens_details",
    kind: "message",
    T: gdy
  }]),
  mdy = S.makeMessageType("aiserver.v1.OpenAIInputTokensDetails", () => [{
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
  gdy = S.makeMessageType("aiserver.v1.OpenAIOutputTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  fdy = S.makeMessageType("aiserver.v1.AnthropicMessagesUsage", () => [{
    no: 1,
    name: "initial",
    kind: "message",
    T: v7p
  }, {
    no: 2,
    name: "final",
    kind: "message",
    T: v7p
  }]),
  v7p = S.makeMessageType("aiserver.v1.AnthropicUsage", () => [{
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
    T: vdy,
    repeated: !0
  }, {
    no: 6,
    name: "cache_creation",
    kind: "message",
    T: _7p
  }]),
  vdy = S.makeMessageType("aiserver.v1.AnthropicUsageIteration", () => [{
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
    T: _7p
  }]),
  _7p = S.makeMessageType("aiserver.v1.AnthropicCacheCreationUsage", () => [{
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
  _dy = S.makeMessageType("aiserver.v1.BedrockConverseUsage", () => [{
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
yi();
var bdy = {
  typeName: "aiserver.v1.PrivateInferenceService",
  methods: {
    admitRun: {
      name: "AdmitRun",
      I: idy,
      O: rdy,
      kind: se.Unary
    },
    reportUsage: {
      name: "ReportUsage",
      I: sdy,
      O: ady,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var b7p = S.makeEnum("aiserver.v1.RecommendedActionSurface", [{
    no: 0,
    name: "RECOMMENDED_ACTION_SURFACE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RECOMMENDED_ACTION_SURFACE_GLASS_EMPTY_STATE_QUICKSTART",
    localName: "GLASS_EMPTY_STATE_QUICKSTART"
  }]),
  ydy = S.makeMessageType("aiserver.v1.InstallPluginAndPrefillPromptPayload", () => [{
    no: 1,
    name: "plugin_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "plugin_id",
    kind: "scalar",
    T: 3
  }]),
  Sdy = S.makeMessageType("aiserver.v1.PrefillPromptPayload", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }]),
  kdy = S.makeMessageType("aiserver.v1.RecommendedAction", () => [{
    no: 1,
    name: "action_id",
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
    name: "icon_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "icon_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "surface",
    kind: "enum",
    T: S.getEnumType(b7p)
  }, {
    no: 7,
    name: "install_plugin_and_prefill_prompt",
    kind: "message",
    T: ydy,
    oneof: "payload"
  }, {
    no: 8,
    name: "prefill_prompt",
    kind: "message",
    T: Sdy,
    oneof: "payload"
  }]),
  sea = S.makeMessageType("aiserver.v1.RecommendedActionOwnerScope", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  wdy = S.makeMessageType("aiserver.v1.ListRecommendedActionsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: S.getEnumType(b7p)
  }, {
    no: 2,
    name: "owner_scope",
    kind: "message",
    T: sea
  }]),
  Cdy = S.makeMessageType("aiserver.v1.ListRecommendedActionsResponse", () => [{
    no: 1,
    name: "actions",
    kind: "message",
    T: kdy,
    repeated: !0
  }]),
  Tdy = S.makeMessageType("aiserver.v1.DismissRecommendedActionRequest", () => [{
    no: 1,
    name: "action_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_scope",
    kind: "message",
    T: sea
  }]),
  Edy = S.makeMessageType("aiserver.v1.DismissRecommendedActionResponse", []),
  Idy = S.makeMessageType("aiserver.v1.CompleteRecommendedActionRequest", () => [{
    no: 1,
    name: "action_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_scope",
    kind: "message",
    T: sea
  }]),
  xdy = S.makeMessageType("aiserver.v1.CompleteRecommendedActionResponse", []);
yi();
var Ady = {
  typeName: "aiserver.v1.RecommendedActionsService",
  methods: {
    listRecommendedActions: {
      name: "ListRecommendedActions",
      I: wdy,
      O: Cdy,
      kind: se.Unary
    },
    dismissRecommendedAction: {
      name: "DismissRecommendedAction",
      I: Tdy,
      O: Edy,
      kind: se.Unary
    },
    completeRecommendedAction: {
      name: "CompleteRecommendedAction",
      I: Idy,
      O: xdy,
      kind: se.Unary
    }
  }
};
I(), I(), yi();