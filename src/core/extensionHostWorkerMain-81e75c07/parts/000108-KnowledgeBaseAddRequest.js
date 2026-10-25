KnowledgeBaseAddRequest = proto3.makeMessageType("aiserver.v1.KnowledgeBaseAddRequest", () => [{
    no: 1,
    name: "knowledge",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "git_origin",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "composer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  KnowledgeBaseAddResponse = proto3.makeMessageType("aiserver.v1.KnowledgeBaseAddResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  KnowledgeBaseRemoveRequest = proto3.makeMessageType("aiserver.v1.KnowledgeBaseRemoveRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }]),
  KnowledgeBaseRemoveResponse = proto3.makeMessageType("aiserver.v1.KnowledgeBaseRemoveResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  KnowledgeBaseUpdateRequest = proto3.makeMessageType("aiserver.v1.KnowledgeBaseUpdateRequest", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "knowledge",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  KnowledgeBaseUpdateResponse = proto3.makeMessageType("aiserver.v1.KnowledgeBaseUpdateResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  KnowledgeBaseListRequest = proto3.makeMessageType("aiserver.v1.KnowledgeBaseListRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "git_origin",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  KnowledgeBaseListResponse = proto3.makeMessageType("aiserver.v1.KnowledgeBaseListResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "all_results",
    kind: "message",
    T: KnowledgeBaseListResponse_Item,
    repeated: !0
  }]),
  KnowledgeBaseListResponse_Item = proto3.makeMessageType("aiserver.v1.KnowledgeBaseListResponse.Item", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "knowledge",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "is_generated",
    kind: "scalar",
    T: 8
  }], {
    localName: "KnowledgeBaseListResponse_Item"
  }),
  FetchRelevantKnowledgeForConversationRequest = proto3.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "conversation",
    kind: "message",
    T: ConversationMessage,
    repeated: !0
  }, {
    no: 3,
    name: "git_origin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "tagged_filenames",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  FetchRelevantKnowledgeForConversationResponse = proto3.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationResponse", () => [{
    no: 1,
    name: "knowledge_items",
    kind: "message",
    T: ConversationMessage_KnowledgeItem,
    repeated: !0
  }]),
  InferBackgroundComposerScriptsRequest = proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: InferBackgroundComposerScriptsRequest_Command,
    repeated: !0
  }]),
  InferBackgroundComposerScriptsRequest_Command = proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest.Command", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "timestamp",
    kind: "scalar",
    T: 2
  }, {
    no: 3,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "InferBackgroundComposerScriptsRequest_Command"
  }),
  InferBackgroundComposerScriptsResponse = proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse", () => [{
    no: 1,
    name: "install_script",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_script",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "terminals",
    kind: "message",
    T: InferBackgroundComposerScriptsResponse_Terminal,
    repeated: !0
  }]),
  InferBackgroundComposerScriptsResponse_Terminal = proto3.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "command",
    kind: "scalar",
    T: 9
  }], {
    localName: "InferBackgroundComposerScriptsResponse_Terminal"
  }),
  GetBackgroundComposerFeedbackLinkRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkRequest", []),
  GetBackgroundComposerFeedbackLinkResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  ScoredAiCodeMetadata = proto3.makeMessageType("aiserver.v1.ScoredAiCodeMetadata", () => [{
    no: 1,
    name: "file_extension",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "change_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "file_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SttConfig = proto3.makeMessageType("aiserver.v1.SttConfig", () => [{
    no: 1,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "keyterms",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  SttAudioChunk = proto3.makeMessageType("aiserver.v1.SttAudioChunk", () => [{
    no: 1,
    name: "pcm16",
    kind: "scalar",
    T: 12
  }]),
  SttControl = proto3.makeMessageType("aiserver.v1.SttControl", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(SttControl_Type)
  }]),
  SttControl_Type = proto3.makeEnum("aiserver.v1.SttControl.Type", [{
    no: 0,
    name: "TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TYPE_STOP",
    localName: "STOP"
  }, {
    no: 2,
    name: "TYPE_CANCEL",
    localName: "CANCEL"
  }]),
  SttClientMessage = proto3.makeMessageType("aiserver.v1.SttClientMessage", () => [{
    no: 1,
    name: "config",
    kind: "message",
    T: SttConfig,
    oneof: "payload"
  }, {
    no: 2,
    name: "audio",
    kind: "message",
    T: SttAudioChunk,
    oneof: "payload"
  }, {
    no: 3,
    name: "control",
    kind: "message",
    T: SttControl,
    oneof: "payload"
  }]),
  SttServerMessage = proto3.makeMessageType("aiserver.v1.SttServerMessage", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_final",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(SttServerMessage_Kind)
  }]),
  SttServerMessage_Kind = proto3.makeEnum("aiserver.v1.SttServerMessage.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_PARTIAL",
    localName: "PARTIAL"
  }, {
    no: 2,
    name: "KIND_SEGMENT",
    localName: "SEGMENT"
  }, {
    no: 3,
    name: "KIND_FINAL",
    localName: "FINAL"
  }]),
  TranscribeAudioRequest = proto3.makeMessageType("aiserver.v1.TranscribeAudioRequest", () => [{
    no: 1,
    name: "audio",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TranscribeAudioResponse = proto3.makeMessageType("aiserver.v1.TranscribeAudioResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "transcription_time_ms",
    kind: "scalar",
    T: 3
  }]),
  TextToSpeechRequest = proto3.makeMessageType("aiserver.v1.TextToSpeechRequest", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "voice_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "speed",
    kind: "scalar",
    T: 2,
    opt: !0
  }, {
    no: 5,
    name: "with_timestamps",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  TextToSpeechResponse = proto3.makeMessageType("aiserver.v1.TextToSpeechResponse", () => [{
    no: 1,
    name: "audio",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "synthesis_time_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "char_start_ms",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 5,
    name: "char_end_ms",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  MintRealtimeVoiceSecretRequest = proto3.makeMessageType("aiserver.v1.MintRealtimeVoiceSecretRequest", () => [{
    no: 1,
    name: "language",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  MintRealtimeVoiceSecretResponse = proto3.makeMessageType("aiserver.v1.MintRealtimeVoiceSecretResponse", () => [{
    no: 1,
    name: "client_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "websocket_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "session_plan",
    kind: "message",
    T: RealtimeVoiceSessionPlan
  }, {
    no: 5,
    name: "voice_id",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "idle_seconds",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SetRealtimeVoiceRequest = proto3.makeMessageType("aiserver.v1.SetRealtimeVoiceRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "voice_id",
    kind: "scalar",
    T: 9
  }]),
  SetRealtimeVoiceResponse = proto3.makeMessageType("aiserver.v1.SetRealtimeVoiceResponse", []),
  GetRealtimeVoiceRequest = proto3.makeMessageType("aiserver.v1.GetRealtimeVoiceRequest", []),
  GetRealtimeVoiceResponse = proto3.makeMessageType("aiserver.v1.GetRealtimeVoiceResponse", () => [{
    no: 1,
    name: "voice_id",
    kind: "scalar",
    T: 9
  }]),
  RealtimeVoiceSessionPlan = proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan", () => [{
    no: 1,
    name: "instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tools_json",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "greeting_instructions",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "under_way_receipt",
    kind: "message",
    T: RealtimeVoiceSessionPlan_Receipt
  }, {
    no: 5,
    name: "queued_receipt",
    kind: "message",
    T: RealtimeVoiceSessionPlan_Receipt
  }, {
    no: 6,
    name: "stay_silent_refusals",
    kind: "message",
    T: RealtimeVoiceSessionPlan_StaySilentRefusals
  }, {
    no: 7,
    name: "reply_lines",
    kind: "message",
    T: RealtimeVoiceSessionPlan_ReplyLines
  }, {
    no: 9,
    name: "speeds",
    kind: "message",
    T: RealtimeVoiceSessionPlan_SpeedOption,
    repeated: !0
  }, {
    no: 10,
    name: "languages",
    kind: "message",
    T: RealtimeVoiceSessionPlan_Option,
    repeated: !0
  }, {
    no: 12,
    name: "default_speed",
    kind: "scalar",
    T: 1
  }, {
    no: 13,
    name: "default_language",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "voice_options",
    kind: "message",
    T: RealtimeVoiceSessionPlan_Option,
    repeated: !0
  }]),
  RealtimeVoiceSessionPlan_Receipt = proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.Receipt", () => [{
    no: 1,
    name: "output_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "instructions",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_Receipt"
  }),
  RealtimeVoiceSessionPlan_StaySilentRefusals = proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.StaySilentRefusals", () => [{
    no: 1,
    name: "they_just_spoke",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "receipt_owed",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_StaySilentRefusals"
  }),
  RealtimeVoiceSessionPlan_ReplyLines = proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.ReplyLines", () => [{
    no: 1,
    name: "unknown_tool_error_template",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "agent_unreachable_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pause_line",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "parked_refusal",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "stopped_line",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "error_line",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "no_reply_line",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "unreadable_line",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "news_owed",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "tool_failed_error",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "send_task_missing_request_error",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "send_task_request_too_long_error",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "earlier_updates_are_in_the_chat",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "typed_request_frame_template",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "ran_after_an_earlier_job_frame_template",
    kind: "scalar",
    T: 9
  }, {
    no: 16,
    name: "answers_request_frame_template",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_ReplyLines"
  }),
  RealtimeVoiceSessionPlan_Option = proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.Option", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_Option"
  }),
  RealtimeVoiceSessionPlan_SpeedOption = proto3.makeMessageType("aiserver.v1.RealtimeVoiceSessionPlan.SpeedOption", () => [{
    no: 1,
    name: "value",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }], {
    localName: "RealtimeVoiceSessionPlan_SpeedOption"
  }),
  StreamInlineLongCompletionRequest = proto3.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: CurrentFileInfo
  }, {
    no: 6,
    name: "repositories",
    kind: "message",
    T: RepositoryInfo,
    repeated: !0
  }, {
    no: 7,
    name: "context_blocks",
    kind: "message",
    T: StreamInlineLongCompletionRequest_ContextBlock,
    repeated: !0
  }, {
    no: 13,
    name: "explicit_context",
    kind: "message",
    T: ExplicitContext
  }, {
    no: 14,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 15,
    name: "linter_errors",
    kind: "message",
    T: LinterErrors
  }]),
  StreamInlineLongCompletionRequest_ContextBlock = proto3.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock", () => [{
    no: 1,
    name: "context_type",
    kind: "enum",
    T: proto3.getEnumType(StreamInlineLongCompletionRequest_ContextBlock_ContextType)
  }, {
    no: 2,
    name: "blocks",
    kind: "message",
    T: CodeBlock,
    repeated: !0
  }], {
    localName: "StreamInlineLongCompletionRequest_ContextBlock"
  }),
  StreamInlineLongCompletionRequest_ContextBlock_ContextType = proto3.makeEnum("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [{
    no: 0,
    name: "CONTEXT_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTEXT_TYPE_RECENT_LOCATIONS",
    localName: "RECENT_LOCATIONS"
  }]),
  StreamAiPreviewsIntent = proto3.makeMessageType("aiserver.v1.StreamAiPreviewsIntent", () => [{
    no: 1,
    name: "main_symbols_to_analyze_from_go_to_def",
    kind: "message",
    T: DocumentSymbolWithText,
    repeated: !0
  }, {
    no: 4,
    name: "main_symbol_hover_details",
    kind: "message",
    T: HoverDetails
  }, {
    no: 3,
    name: "related_symbols",
    kind: "message",
    T: DocumentSymbolWithText,
    repeated: !0
  }, {
    no: 6,
    name: "main_symbols_to_analyze_from_implementations",
    kind: "message",
    T: DocumentSymbolWithText,
    repeated: !0
  }]),
  StreamAiPreviewsRequest = proto3.makeMessageType("aiserver.v1.StreamAiPreviewsRequest", () => [{
    no: 1,
    name: "current_file",
    kind: "message",
    T: CurrentFileInfo
  }, {
    no: 2,
    name: "intent",
    kind: "message",
    T: StreamAiPreviewsIntent
  }, {
    no: 14,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 15,
    name: "is_detailed",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  StreamAiPreviewsResponse = proto3.makeMessageType("aiserver.v1.StreamAiPreviewsResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }])