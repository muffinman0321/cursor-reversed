var m4a = t.makeEnum("aiserver.v1.PrivateInferenceInvocationStatus", [{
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
  c4a = t.makeMessageType("aiserver.v1.AdmitRunRequest", () => [{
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
    T: ec,
    opt: !0
  }]),
  d4a = t.makeMessageType("aiserver.v1.AdmitRunResponse", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prompt_model_metadata",
    kind: "message",
    T: hle
  }]),
  u4a = t.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageRequest", () => [{
    no: 1,
    name: "invocations",
    kind: "message",
    T: T4a,
    repeated: !0
  }, {
    no: 2,
    name: "turns",
    kind: "message",
    T: p4a,
    repeated: !0
  }]),
  p4a = t.makeMessageType("aiserver.v1.PrivateInferenceTurnOutcome", () => [{
    no: 1,
    name: "usage_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "finished_at",
    kind: "message",
    T: D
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
  _4a = t.makeMessageType("aiserver.v1.ReportPrivateInferenceUsageResponse", []),
  T4a = t.makeMessageType("aiserver.v1.PrivateInferenceInvocationUsage", () => [{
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
    T: D
  }, {
    no: 5,
    name: "status",
    kind: "enum",
    T: t.getEnumType(m4a)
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
    T: g4a
  }, {
    no: 10,
    name: "openai_chat_completions",
    kind: "message",
    T: k4a,
    oneof: "usage"
  }, {
    no: 11,
    name: "openai_responses",
    kind: "message",
    T: f4a,
    oneof: "usage"
  }, {
    no: 12,
    name: "anthropic_messages",
    kind: "message",
    T: S4a,
    oneof: "usage"
  }, {
    no: 13,
    name: "bedrock_converse",
    kind: "message",
    T: C4a,
    oneof: "usage"
  }]),
  g4a = t.makeMessageType("aiserver.v1.PrivateInferenceHeaderUsage", () => [{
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
  k4a = t.makeMessageType("aiserver.v1.OpenAIChatCompletionsUsage", () => [{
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
    T: v4a
  }, {
    no: 4,
    name: "completion_tokens_details",
    kind: "message",
    T: h4a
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
  v4a = t.makeMessageType("aiserver.v1.OpenAIPromptTokensDetails", () => [{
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
  h4a = t.makeMessageType("aiserver.v1.OpenAICompletionTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  f4a = t.makeMessageType("aiserver.v1.OpenAIResponsesUsage", () => [{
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
    T: E4a
  }, {
    no: 4,
    name: "output_tokens_details",
    kind: "message",
    T: R4a
  }]),
  E4a = t.makeMessageType("aiserver.v1.OpenAIInputTokensDetails", () => [{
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
  R4a = t.makeMessageType("aiserver.v1.OpenAIOutputTokensDetails", () => [{
    no: 1,
    name: "reasoning_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  S4a = t.makeMessageType("aiserver.v1.AnthropicMessagesUsage", () => [{
    no: 1,
    name: "initial",
    kind: "message",
    T: yle
  }, {
    no: 2,
    name: "final",
    kind: "message",
    T: yle
  }]),
  yle = t.makeMessageType("aiserver.v1.AnthropicUsage", () => [{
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
    T: y4a,
    repeated: !0
  }, {
    no: 6,
    name: "cache_creation",
    kind: "message",
    T: Cle
  }]),
  y4a = t.makeMessageType("aiserver.v1.AnthropicUsageIteration", () => [{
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
    T: Cle
  }]),
  Cle = t.makeMessageType("aiserver.v1.AnthropicCacheCreationUsage", () => [{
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
  C4a = t.makeMessageType("aiserver.v1.BedrockConverseUsage", () => [{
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
  }]),
  I4a = {
    typeName: "aiserver.v1.PrivateInferenceService",
    methods: {
      admitRun: {
        name: "AdmitRun",
        I: c4a,
        O: d4a,
        kind: c.Unary
      },
      reportUsage: {
        name: "ReportUsage",
        I: u4a,
        O: _4a,
        kind: c.Unary
      }
    }
  };
T(), T();
var Ile = t.makeEnum("aiserver.v1.RecommendedActionSurface", [{
    no: 0,
    name: "RECOMMENDED_ACTION_SURFACE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RECOMMENDED_ACTION_SURFACE_GLASS_EMPTY_STATE_QUICKSTART",
    localName: "GLASS_EMPTY_STATE_QUICKSTART"
  }]),
  A4a = t.makeMessageType("aiserver.v1.InstallPluginAndPrefillPromptPayload", () => [{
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
  N4a = t.makeMessageType("aiserver.v1.PrefillPromptPayload", () => [{
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
  }]),
  M4a = t.makeMessageType("aiserver.v1.RecommendedAction", () => [{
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
    T: t.getEnumType(Ile)
  }, {
    no: 7,
    name: "install_plugin_and_prefill_prompt",
    kind: "message",
    T: A4a,
    oneof: "payload"
  }, {
    no: 8,
    name: "prefill_prompt",
    kind: "message",
    T: N4a,
    oneof: "payload"
  }]),
  S0 = t.makeMessageType("aiserver.v1.RecommendedActionOwnerScope", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  O4a = t.makeMessageType("aiserver.v1.ListRecommendedActionsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: t.getEnumType(Ile)
  }, {
    no: 2,
    name: "owner_scope",
    kind: "message",
    T: S0
  }]),
  P4a = t.makeMessageType("aiserver.v1.ListRecommendedActionsResponse", () => [{
    no: 1,
    name: "actions",
    kind: "message",
    T: M4a,
    repeated: !0
  }]),
  b4a = t.makeMessageType("aiserver.v1.DismissRecommendedActionRequest", () => [{
    no: 1,
    name: "action_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_scope",
    kind: "message",
    T: S0
  }]),
  D4a = t.makeMessageType("aiserver.v1.DismissRecommendedActionResponse", []),
  U4a = t.makeMessageType("aiserver.v1.CompleteRecommendedActionRequest", () => [{
    no: 1,
    name: "action_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner_scope",
    kind: "message",
    T: S0
  }]),
  w4a = t.makeMessageType("aiserver.v1.CompleteRecommendedActionResponse", []),
  L4a = {
    typeName: "aiserver.v1.RecommendedActionsService",
    methods: {
      listRecommendedActions: {
        name: "ListRecommendedActions",
        I: O4a,
        O: P4a,
        kind: c.Unary
      },
      dismissRecommendedAction: {
        name: "DismissRecommendedAction",
        I: b4a,
        O: D4a,
        kind: c.Unary
      },
      completeRecommendedAction: {
        name: "CompleteRecommendedAction",
        I: U4a,
        O: w4a,
        kind: c.Unary
      }
    }
  };
T(), T();