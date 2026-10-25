StreamCmdKResponse_EditStream = proto3.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStream", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "edit_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCmdKResponse_EditStream"
  }),
  StreamCmdKResponse_EditEnd = proto3.makeMessageType("aiserver.v1.StreamCmdKResponse.EditEnd", () => [{
    no: 1,
    name: "end_line_number_exclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "edit_id",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "file_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCmdKResponse_EditEnd"
  }),
  StreamCmdKResponse_Chat = proto3.makeMessageType("aiserver.v1.StreamCmdKResponse.Chat", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCmdKResponse_Chat"
  }),
  StreamCmdKResponse_StatusUpdate = proto3.makeMessageType("aiserver.v1.StreamCmdKResponse.StatusUpdate", () => [{
    no: 1,
    name: "messages",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "StreamCmdKResponse_StatusUpdate"
  }),
  GetRelevantChunksRequest = proto3.makeMessageType("aiserver.v1.GetRelevantChunksRequest", () => [{
    no: 1,
    name: "code_blocks",
    kind: "message",
    T: CodeBlock,
    repeated: !0
  }, {
    no: 2,
    name: "cmd_k_options",
    kind: "message",
    T: CmdKOptions
  }, {
    no: 3,
    name: "context_items",
    kind: "message",
    T: PotentiallyCachedContextItem,
    repeated: !0
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "legacy_context",
    kind: "message",
    T: CmdKLegacyContext
  }]),
  StreamGetRelevantChunksResponseContextWrapped = proto3.makeMessageType("aiserver.v1.StreamGetRelevantChunksResponseContextWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: GetRelevantChunksResponse,
    oneof: "response"
  }]),
  GetRelevantChunksResponse = proto3.makeMessageType("aiserver.v1.GetRelevantChunksResponse", () => [{
    no: 1,
    name: "code_blocks",
    kind: "message",
    T: GetRelevantChunksResponse_CodeBlocks,
    oneof: "response"
  }, {
    no: 2,
    name: "chain_of_thought_stream",
    kind: "message",
    T: GetRelevantChunksResponse_ChainOfThoughtStream,
    oneof: "response"
  }]),
  GetRelevantChunksResponse_ChainOfThoughtStream = proto3.makeMessageType("aiserver.v1.GetRelevantChunksResponse.ChainOfThoughtStream", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "GetRelevantChunksResponse_ChainOfThoughtStream"
  }),
  GetRelevantChunksResponse_CodeBlocks = proto3.makeMessageType("aiserver.v1.GetRelevantChunksResponse.CodeBlocks", () => [{
    no: 1,
    name: "code_blocks",
    kind: "message",
    T: CodeBlock,
    repeated: !0
  }], {
    localName: "GetRelevantChunksResponse_CodeBlocks"
  }),
  CmdKService = {
    typeName: "aiserver.v1.CmdKService",
    methods: {
      streamCmdK: {
        name: "StreamCmdK",
        I: StreamCmdKRequest,
        O: StreamCmdKResponseContextWrapped,
        kind: MethodKind.ServerStreaming
      },
      streamHypermode: {
        name: "StreamHypermode",
        I: StreamHypermodeRequest,
        O: StreamCmdKResponseContextWrapped,
        kind: MethodKind.ServerStreaming
      },
      rerankCmdKContext: {
        name: "RerankCmdKContext",
        I: RerankCmdKContextRequest,
        O: RerankCmdKContextResponse,
        kind: MethodKind.Unary
      },
      streamTerminalCmdK: {
        name: "StreamTerminalCmdK",
        I: StreamTerminalCmdKRequest,
        O: StreamTerminalCmdKResponseContextWrapped,
        kind: MethodKind.ServerStreaming
      },
      rerankTerminalCmdKContext: {
        name: "RerankTerminalCmdKContext",
        I: RerankTerminalCmdKContextRequest,
        O: RerankTerminalCmdKContextResponse,
        kind: MethodKind.Unary
      },
      getRelevantChunks: {
        name: "GetRelevantChunks",
        I: GetRelevantChunksRequest,
        O: StreamGetRelevantChunksResponseContextWrapped,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  EditFate = proto3.makeEnum("aiserver.v1.EditFate", [{
    no: 0,
    name: "EDIT_FATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "EDIT_FATE_ACCEPTED",
    localName: "ACCEPTED"
  }, {
    no: 2,
    name: "EDIT_FATE_REJECTED",
    localName: "REJECTED"
  }, {
    no: 3,
    name: "EDIT_FATE_PARTIALLY_ACCEPTED",
    localName: "PARTIALLY_ACCEPTED"
  }]),
  FastApplySource = proto3.makeEnum("aiserver.v1.FastApplySource", [{
    no: 0,
    name: "FAST_APPLY_SOURCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "FAST_APPLY_SOURCE_COMPOSER",
    localName: "COMPOSER"
  }, {
    no: 2,
    name: "FAST_APPLY_SOURCE_CLICKED_APPLY",
    localName: "CLICKED_APPLY"
  }, {
    no: 3,
    name: "FAST_APPLY_SOURCE_CACHED_APPLY",
    localName: "CACHED_APPLY"
  }, {
    no: 4,
    name: "FAST_APPLY_SOURCE_COMPOSER_AGENT",
    localName: "COMPOSER_AGENT"
  }]),
  ReportEditFateRequest = proto3.makeMessageType("aiserver.v1.ReportEditFateRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "fate",
    kind: "enum",
    T: proto3.getEnumType(EditFate),
    opt: !0
  }, {
    no: 3,
    name: "num_accepted_partial_diffs",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "num_rejected_partial_diffs",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  ReportEditFateResponse = proto3.makeMessageType("aiserver.v1.ReportEditFateResponse", []),
  WarmApplyRequest = proto3.makeMessageType("aiserver.v1.WarmApplyRequest", () => [{
    no: 2,
    name: "current_file",
    kind: "message",
    T: CurrentFileInfo
  }, {
    no: 3,
    name: "conversation",
    kind: "message",
    T: ConversationMessage,
    repeated: !0
  }, {
    no: 4,
    name: "explicit_context",
    kind: "message",
    T: ExplicitContext
  }, {
    no: 5,
    name: "source",
    kind: "enum",
    T: proto3.getEnumType(FastApplySource)
  }, {
    no: 6,
    name: "willing_to_pay_extra_for_speed",
    kind: "scalar",
    T: 8
  }]),
  WarmApplyResponse = proto3.makeMessageType("aiserver.v1.WarmApplyResponse", []),
  FastApplyService = {
    typeName: "aiserver.v1.FastApplyService",
    methods: {
      reportEditFate: {
        name: "ReportEditFate",
        I: ReportEditFateRequest,
        O: ReportEditFateResponse,
        kind: MethodKind.Unary
      },
      warmApply: {
        name: "WarmApply",
        I: WarmApplyRequest,
        O: WarmApplyResponse,
        kind: MethodKind.Unary
      }
    }
  },
  LintDiscriminator = proto3.makeEnum("aiserver.v1.LintDiscriminator", [{
    no: 0,
    name: "LINT_DISCRIMINATOR_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LINT_DISCRIMINATOR_SPECIFIC_RULES",
    localName: "SPECIFIC_RULES"
  }, {
    no: 2,
    name: "LINT_DISCRIMINATOR_COMPILE_ERRORS",
    localName: "COMPILE_ERRORS"
  }, {
    no: 3,
    name: "LINT_DISCRIMINATOR_CHANGE_BEHAVIOR",
    localName: "CHANGE_BEHAVIOR"
  }, {
    no: 5,
    name: "LINT_DISCRIMINATOR_RELEVANCE",
    localName: "RELEVANCE"
  }, {
    no: 6,
    name: "LINT_DISCRIMINATOR_USER_AWARENESS",
    localName: "USER_AWARENESS"
  }, {
    no: 7,
    name: "LINT_DISCRIMINATOR_CORRECTNESS",
    localName: "CORRECTNESS"
  }, {
    no: 8,
    name: "LINT_DISCRIMINATOR_CHUNKING",
    localName: "CHUNKING"
  }, {
    no: 9,
    name: "LINT_DISCRIMINATOR_TYPO",
    localName: "TYPO"
  }, {
    no: 10,
    name: "LINT_DISCRIMINATOR_CONFIDENCE",
    localName: "CONFIDENCE"
  }, {
    no: 11,
    name: "LINT_DISCRIMINATOR_DISMISSED_BUGS",
    localName: "DISMISSED_BUGS"
  }]),
  LintGenerator = proto3.makeEnum("aiserver.v1.LintGenerator", [{
    no: 0,
    name: "LINT_GENERATOR_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LINT_GENERATOR_NAIVE",
    localName: "NAIVE"
  }, {
    no: 2,
    name: "LINT_GENERATOR_COMMENT_PIPELINE",
    localName: "COMMENT_PIPELINE"
  }, {
    no: 3,
    name: "LINT_GENERATOR_SIMPLE_BUG",
    localName: "SIMPLE_BUG"
  }, {
    no: 4,
    name: "LINT_GENERATOR_SIMPLE_LINT_RULES",
    localName: "SIMPLE_LINT_RULES"
  }]),
  LintExplanationRequest = proto3.makeMessageType("aiserver.v1.LintExplanationRequest", () => [{
    no: 1,
    name: "relative_file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: LintChunk
  }, {
    no: 3,
    name: "line_selection",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "token_start_index",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "token_end_index",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "likely_alternate_token",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "line_chunk_index_zero_based",
    kind: "scalar",
    T: 5
  }]),
  LintExplanationResponse = proto3.makeMessageType("aiserver.v1.LintExplanationResponse", () => [{
    no: 1,
    name: "explanation",
    kind: "scalar",
    T: 9
  }]),
  LintExplanationResponse2 = proto3.makeMessageType("aiserver.v1.LintExplanationResponse2", () => [{
    no: 1,
    name: "orig_line",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "new_line",
    kind: "scalar",
    T: 9
  }]),
  LintChunk = proto3.makeMessageType("aiserver.v1.LintChunk", () => [{
    no: 2,
    name: "chunk_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "num_remaining_lines",
    kind: "scalar",
    T: 5
  }]),
  LintChunkRequest = proto3.makeMessageType("aiserver.v1.LintChunkRequest", () => [{
    no: 1,
    name: "relative_file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: LintChunk
  }, {
    no: 3,
    name: "use_speculative_linter",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  LintChunkResponse = proto3.makeMessageType("aiserver.v1.LintChunkResponse", () => [{
    no: 1,
    name: "chunk_tokens",
    kind: "message",
    T: TokenIndex,
    repeated: !0
  }]),
  LintFimChunkRequest = proto3.makeMessageType("aiserver.v1.LintFimChunkRequest", () => [{
    no: 1,
    name: "relative_file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "prefix",
    kind: "message",
    T: LintChunk
  }, {
    no: 3,
    name: "suffix",
    kind: "message",
    T: LintChunk
  }, {
    no: 4,
    name: "middle",
    kind: "message",
    T: LintChunk
  }]),
  LintFimChunkResponse = proto3.makeMessageType("aiserver.v1.LintFimChunkResponse", () => [{
    no: 1,
    name: "middle_chunk_tokens",
    kind: "message",
    T: TokenIndex,
    repeated: !0
  }]),
  LintFileRequest = proto3.makeMessageType("aiserver.v1.LintFileRequest", () => [{
    no: 1,
    name: "relative_file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9
  }]),
  TokensWithLogprobs = proto3.makeMessageType("aiserver.v1.TokensWithLogprobs", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "log_probability",
    kind: "scalar",
    T: 2
  }]),
  TokenIndex = proto3.makeMessageType("aiserver.v1.TokenIndex", () => [{
    no: 1,
    name: "tokens_with_logprobs",
    kind: "message",
    T: TokensWithLogprobs,
    repeated: !0
  }, {
    no: 2,
    name: "actual_token",
    kind: "scalar",
    T: 9
  }]),
  LintFileResponse = proto3.makeMessageType("aiserver.v1.LintFileResponse", () => [{
    no: 1,
    name: "tokens",
    kind: "message",
    T: TokenIndex,
    repeated: !0
  }]),
  LintDiscriminatorResult = proto3.makeMessageType("aiserver.v1.LintDiscriminatorResult", () => [{
    no: 1,
    name: "discriminator",
    kind: "enum",
    T: proto3.getEnumType(LintDiscriminator)
  }, {
    no: 2,
    name: "allow",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "reasoning",
    kind: "scalar",
    T: 9
  }]),
  AiLintBug = proto3.makeMessageType("aiserver.v1.AiLintBug", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "replace_range",
    kind: "message",
    T: SimpleRange
  }, {
    no: 4,
    name: "replace_text",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "replace_initial_text",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "reevaluate_range",
    kind: "message",
    T: SimpleRange
  }, {
    no: 7,
    name: "reevaluate_initial_text",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "generator",
    kind: "enum",
    T: proto3.getEnumType(LintGenerator)
  }, {
    no: 10,
    name: "discriminator_results",
    kind: "message",
    T: LintDiscriminatorResult,
    repeated: !0
  }, {
    no: 11,
    name: "logprobs_payload",
    kind: "message",
    T: LogprobsLintPayload
  }]),
  LogprobsLintPayload = proto3.makeMessageType("aiserver.v1.LogprobsLintPayload", () => [{
    no: 1,
    name: "chunk",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "problematic_line",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "start_col",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "end_col",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "most_likely_replace",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "line_chunk_index_zero_based",
    kind: "scalar",
    T: 5
  }]),
  AiLintRule = proto3.makeMessageType("aiserver.v1.AiLintRule", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  LinterService = {
    typeName: "aiserver.v1.LinterService",
    methods: {
      lintFile: {
        name: "LintFile",
        I: LintFileRequest,
        O: LintFileResponse,
        kind: MethodKind.Unary
      },
      lintChunk: {
        name: "LintChunk",
        I: LintChunkRequest,
        O: LintChunkResponse,
        kind: MethodKind.Unary
      },
      lintFimChunk: {
        name: "LintFimChunk",
        I: LintFimChunkRequest,
        O: LintFimChunkResponse,
        kind: MethodKind.Unary
      },
      lintExplanation: {
        name: "LintExplanation",
        I: LintExplanationRequest,
        O: LintExplanationResponse,
        kind: MethodKind.ServerStreaming
      },
      lintExplanation2: {
        name: "LintExplanation2",
        I: LintExplanationRequest,
        O: LintExplanationResponse2,
        kind: MethodKind.Unary
      }
    }
  },
  PerformanceEventType = proto3.makeEnum("aiserver.v1.PerformanceEventType", [{
    no: 0,
    name: "PERFORMANCE_EVENT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PERFORMANCE_EVENT_TYPE_CLICK",
    localName: "CLICK"
  }, {
    no: 2,
    name: "PERFORMANCE_EVENT_TYPE_POINTER",
    localName: "POINTER"
  }, {
    no: 3,
    name: "PERFORMANCE_EVENT_TYPE_TOUCH",
    localName: "TOUCH"
  }, {
    no: 4,
    name: "PERFORMANCE_EVENT_TYPE_KEYDOWN",
    localName: "KEYDOWN"
  }, {
    no: 5,
    name: "PERFORMANCE_EVENT_TYPE_KEYUP",
    localName: "KEYUP"
  }, {
    no: 6,
    name: "PERFORMANCE_EVENT_TYPE_SCROLL",
    localName: "SCROLL"
  }, {
    no: 7,
    name: "PERFORMANCE_EVENT_TYPE_LONG_ANIMATION_FRAME",
    localName: "LONG_ANIMATION_FRAME"
  }, {
    no: 8,
    name: "PERFORMANCE_EVENT_TYPE_MOUSEDOWN",
    localName: "MOUSEDOWN"
  }, {
    no: 9,
    name: "PERFORMANCE_EVENT_TYPE_MOUSEUP",
    localName: "MOUSEUP"
  }]),
  ProfileKind = proto3.makeEnum("aiserver.v1.ProfileKind", [{
    no: 0,
    name: "PROFILE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROFILE_KIND_WALL",
    localName: "WALL"
  }, {
    no: 2,
    name: "PROFILE_KIND_ALLOCATION",
    localName: "ALLOCATION"
  }, {
    no: 3,
    name: "PROFILE_KIND_CPU",
    localName: "CPU"
  }]),
  InteractionType = proto3.makeEnum("aiserver.v1.InteractionType", [{
    no: 0,
    name: "INTERACTION_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INTERACTION_TYPE_CLICK",
    localName: "CLICK"
  }, {
    no: 2,
    name: "INTERACTION_TYPE_KEYPRESS",
    localName: "KEYPRESS"
  }]),
  SpanKind = proto3.makeEnum("aiserver.v1.SpanKind", [{
    no: 0,
    name: "SPAN_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SPAN_KIND_INTERNAL",
    localName: "INTERNAL"
  }, {
    no: 2,
    name: "SPAN_KIND_SERVER",
    localName: "SERVER"
  }, {
    no: 3,
    name: "SPAN_KIND_CLIENT",
    localName: "CLIENT"
  }, {
    no: 4,
    name: "SPAN_KIND_PRODUCER",
    localName: "PRODUCER"
  }, {
    no: 5,
    name: "SPAN_KIND_CONSUMER",
    localName: "CONSUMER"
  }]),
  ReportInlineActionRequest = proto3.makeMessageType("aiserver.v1.ReportInlineActionRequest", () => [{
    no: 1,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "generation_uuid",
    kind: "scalar",
    T: 9
  }]),
  ReportInlineActionResponse = proto3.makeMessageType("aiserver.v1.ReportInlineActionResponse", []),
  ReportMetricsRequest = proto3.makeMessageType("aiserver.v1.ReportMetricsRequest", () => [{
    no: 1,
    name: "metrics",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: ReportMetricsRequest_Metric
    }
  }, {
    no: 2,
    name: "metrics_list",
    kind: "message",
    T: ReportMetricsRequest_NamedMetric,
    repeated: !0
  }]),
  ReportMetricsRequest_Metric = proto3.makeMessageType("aiserver.v1.ReportMetricsRequest.Metric", () => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 2,
    name: "tags",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }], {
    localName: "ReportMetricsRequest_Metric"
  }),
  ReportMetricsRequest_NamedMetric = proto3.makeMessageType("aiserver.v1.ReportMetricsRequest.NamedMetric", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 3,
    name: "tags",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }], {
    localName: "ReportMetricsRequest_NamedMetric"
  }),
  ReportMetricsResponse = proto3.makeMessageType("aiserver.v1.ReportMetricsResponse", []),
  ScriptTiming = proto3.makeMessageType("aiserver.v1.ScriptTiming", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_time",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "duration",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "execution_start",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "forced_style_and_layout_duration",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "pause_duration",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "source_url",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "source_function_name",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "source_char_position",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "invoker",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "invoker_type",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "window_attribution",
    kind: "scalar",
    T: 9
  }]),
  PerformanceEvent = proto3.makeMessageType("aiserver.v1.PerformanceEvent", () => [{
    no: 1,
    name: "event_type",
    kind: "enum",
    T: proto3.getEnumType(PerformanceEventType)
  }, {
    no: 2,
    name: "timestamp",
    kind: "message",
    T: Timestamp
  }, {
    no: 3,
    name: "performance_timestamp",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "duration",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 5,
    name: "target_element",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "target_class",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "target_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 26,
    name: "target_aria_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "client_x",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "client_y",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "code",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "ctrl_key",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "alt_key",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "shift_key",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 15,
    name: "meta_key",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 16,
    name: "scroll_x",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 17,
    name: "scroll_y",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 18,
    name: "scroll_delta_x",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 19,
    name: "scroll_delta_y",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 21,
    name: "render_start",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 22,
    name: "style_and_layout_start",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 23,
    name: "first_ui_event_timestamp",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 24,
    name: "blocking_duration",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 25,
    name: "scripts",
    kind: "message",
    T: ScriptTiming,
    repeated: !0
  }, {
    no: 20,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  SystemMetadata = proto3.makeMessageType("aiserver.v1.SystemMetadata", () => [{
    no: 1,
    name: "timestamp",
    kind: "message",
    T: Timestamp
  }, {
    no: 2,
    name: "memory_used_mb",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 3,
    name: "memory_total_mb",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 4,
    name: "cpu_usage_percent",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 5,
    name: "active_tabs_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "open_editors_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "window_focused",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "window_size",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "additional_metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  SubmitPerformanceEventsRequest = proto3.makeMessageType("aiserver.v1.SubmitPerformanceEventsRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "events",
    kind: "message",
    T: PerformanceEvent,
    repeated: !0
  }, {
    no: 3,
    name: "system_metadata",
    kind: "message",
    T: SystemMetadata,
    opt: !0
  }, {
    no: 4,
    name: "client_version",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "client_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "platform_tags",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 7,
    name: "window_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "metrics",
    kind: "message",
    T: PerformanceMetric,
    repeated: !0
  }]),
  SubmitPerformanceEventsResponse = proto3.makeMessageType("aiserver.v1.SubmitPerformanceEventsResponse", () => [{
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
  CapturedProfile = proto3.makeMessageType("aiserver.v1.CapturedProfile", () => [{
    no: 1,
    name: "timestamp",
    kind: "message",
    T: Timestamp
  }, {
    no: 2,
    name: "duration",
    kind: "message",
    T: Duration
  }, {
    no: 3,
    name: "profile_data",
    kind: "scalar",
    T: 12
  }, {
    no: 4,
    name: "profile_config_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "profile_kind",
    kind: "enum",
    T: proto3.getEnumType(ProfileKind)
  }, {
    no: 6,
    name: "tags",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  Interaction = proto3.makeMessageType("aiserver.v1.Interaction", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(InteractionType)
  }, {
    no: 3,
    name: "performance_start_timestamp",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "performance_end_timestamp",
    kind: "scalar",
    T: 1
  }]),
  CapturedWebProfile = proto3.makeMessageType("aiserver.v1.CapturedWebProfile", () => [{
    no: 1,
    name: "timestamp",
    kind: "message",
    T: Timestamp
  }, {
    no: 3,
    name: "trace_data",
    kind: "scalar",
    T: 12
  }, {
    no: 4,
    name: "tags",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  SubmitProfileRequest = proto3.makeMessageType("aiserver.v1.SubmitProfileRequest", () => [{
    no: 1,
    name: "profiles",
    kind: "message",
    T: CapturedProfile,
    repeated: !0
  }]),
  SubmitProfileResponse = proto3.makeMessageType("aiserver.v1.SubmitProfileResponse", () => [{
    no: 1,
    name: "profile_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SubmitInteractionWindowRequest = proto3.makeMessageType("aiserver.v1.SubmitInteractionWindowRequest", () => [{
    no: 1,
    name: "time_origin",
    kind: "message",
    T: Timestamp
  }, {
    no: 2,
    name: "web_profile",
    kind: "message",
    T: CapturedWebProfile
  }, {
    no: 3,
    name: "interactions",
    kind: "message",
    T: Interaction,
    repeated: !0
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  SubmitInteractionWindowResponse = proto3.makeMessageType("aiserver.v1.SubmitInteractionWindowResponse", () => [{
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
  }]),
  PerformanceMetric = proto3.makeMessageType("aiserver.v1.PerformanceMetric", () => [{
    no: 1,
    name: "timestamp",
    kind: "message",
    T: Timestamp
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "value",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "unit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  TraceSpan = proto3.makeMessageType("aiserver.v1.TraceSpan", () => [{
    no: 1,
    name: "trace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "span_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "parent_span_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "start_time",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "end_time",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "attributes",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 8,
    name: "error",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "trace_state",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "flags",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 11,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(SpanKind),
    opt: !0
  }, {
    no: 12,
    name: "status",
    kind: "message",
    T: Status2,
    opt: !0
  }, {
    no: 13,
    name: "links",
    kind: "message",
    T: TraceLink,
    repeated: !0
  }]),
  Status2 = proto3.makeMessageType("aiserver.v1.Status", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "code",
    kind: "enum",
    T: proto3.getEnumType(Status_StatusCode)
  }]),
  Status_StatusCode = proto3.makeEnum("aiserver.v1.Status.StatusCode", [{
    no: 0,
    name: "STATUS_CODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_CODE_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "STATUS_CODE_ERROR",
    localName: "ERROR"
  }]),
  TraceLink = proto3.makeMessageType("aiserver.v1.TraceLink", () => [{
    no: 1,
    name: "trace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "span_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "trace_state",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "attributes",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 5,
    name: "flags",
    kind: "scalar",
    T: 13,
    opt: !0
  }]),
  SubmitSpansRequest = proto3.makeMessageType("aiserver.v1.SubmitSpansRequest", () => [{
    no: 1,
    name: "spans",
    kind: "message",
    T: TraceSpan,
    repeated: !0
  }, {
    no: 2,
    name: "client_version",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "client_commit",
    kind: "scalar",
    T: 9
  }]),
  SubmitSpansResponse = proto3.makeMessageType("aiserver.v1.SubmitSpansResponse", () => [{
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
  }]),
  SubmitToolCallEventsRequest = proto3.makeMessageType("aiserver.v1.SubmitToolCallEventsRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "events",
    kind: "message",
    T: ToolCallTelemetryEvent,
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
  SubmitToolCallEventsResponse = proto3.makeMessageType("aiserver.v1.SubmitToolCallEventsResponse", () => [{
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
  ToolCallTelemetryEvent = proto3.makeMessageType("aiserver.v1.ToolCallTelemetryEvent", () => [{
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chat_request_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "model_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "start_time",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "end_time",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "duration",
    kind: "message",
    T: Duration
  }, {
    no: 8,
    name: "is_parallel",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "parallel_batch_size",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "metadata",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 13,
    name: "approval_wait_duration",
    kind: "message",
    T: Duration,
    opt: !0
  }, {
    no: 14,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }]),
  SubmitChatRequestEventsRequest = proto3.makeMessageType("aiserver.v1.SubmitChatRequestEventsRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "events",
    kind: "message",
    T: ChatRequestTelemetryEvent,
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
  SubmitChatRequestEventsResponse = proto3.makeMessageType("aiserver.v1.SubmitChatRequestEventsResponse", () => [{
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
  ChatRequestTelemetryEvent = proto3.makeMessageType("aiserver.v1.ChatRequestTelemetryEvent", () => [{
    no: 1,
    name: "chat_request_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "requested_model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "actual_model",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "start_time",
    kind: "message",
    T: Timestamp
  }, {
    no: 5,
    name: "end_time",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "duration",
    kind: "message",
    T: Duration
  }, {
    no: 7,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "transport",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "completion_status",
    kind: "scalar",
    T: 9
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
    name: "total_ttft_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 13,
    name: "total_generate_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 14,
    name: "total_stream_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 15,
    name: "total_request_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 16,
    name: "model_call_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "total_tool_call_latency",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 18,
    name: "tool_call_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  MetricsService = {
    typeName: "aiserver.v1.MetricsService",
    methods: {
      reportIncrement: {
        name: "ReportIncrement",
        I: ReportMetricsRequest,
        O: ReportMetricsResponse,
        kind: MethodKind.Unary
      },
      reportDecrement: {
        name: "ReportDecrement",
        I: ReportMetricsRequest,
        O: ReportMetricsResponse,
        kind: MethodKind.Unary
      },
      reportDistribution: {
        name: "ReportDistribution",
        I: ReportMetricsRequest,
        O: ReportMetricsResponse,
        kind: MethodKind.Unary
      },
      reportGauge: {
        name: "ReportGauge",
        I: ReportMetricsRequest,
        O: ReportMetricsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  PerformanceEventService = {
    typeName: "aiserver.v1.PerformanceEventService",
    methods: {
      submitPerformanceEvents: {
        name: "SubmitPerformanceEvents",
        I: SubmitPerformanceEventsRequest,
        O: SubmitPerformanceEventsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  ProfilingService = {
    typeName: "aiserver.v1.ProfilingService",
    methods: {
      submitProfile: {
        name: "SubmitProfile",
        I: SubmitProfileRequest,
        O: SubmitProfileResponse,
        kind: MethodKind.Unary
      }
    }
  },
  WebProfilingService = {
    typeName: "aiserver.v1.WebProfilingService",
    methods: {
      submitInteractionWindow: {
        name: "SubmitInteractionWindow",
        I: SubmitInteractionWindowRequest,
        O: SubmitInteractionWindowResponse,
        kind: MethodKind.Unary
      }
    }
  },
  TraceService = {
    typeName: "aiserver.v1.TraceService",
    methods: {
      submitSpans: {
        name: "SubmitSpans",
        I: SubmitSpansRequest,
        O: SubmitSpansResponse,
        kind: MethodKind.Unary
      }
    }
  },
  ToolCallEventService = {
    typeName: "aiserver.v1.ToolCallEventService",
    methods: {
      submitToolCallEvents: {
        name: "SubmitToolCallEvents",
        I: SubmitToolCallEventsRequest,
        O: SubmitToolCallEventsResponse,
        kind: MethodKind.Unary
      }
    }
  }