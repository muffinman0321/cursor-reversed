CreateTranscriptOverviewResponse = proto3.makeMessageType("agent.v1.CreateTranscriptOverviewResponse", () => [{
    no: 1,
    name: "overview",
    kind: "scalar",
    T: 9
  }]),
  GetUsableModelsRequest = proto3.makeMessageType("agent.v1.GetUsableModelsRequest", () => [{
    no: 1,
    name: "custom_model_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetUsableModelsResponse = proto3.makeMessageType("agent.v1.GetUsableModelsResponse", () => [{
    no: 1,
    name: "models",
    kind: "message",
    T: ModelDetails2,
    repeated: !0
  }]),
  GetDefaultModelForCliRequest = proto3.makeMessageType("agent.v1.GetDefaultModelForCliRequest", []),
  GetDefaultModelForCliResponse = proto3.makeMessageType("agent.v1.GetDefaultModelForCliResponse", () => [{
    no: 1,
    name: "model",
    kind: "message",
    T: ModelDetails2
  }]),
  GetAllowedModelIntentsRequest = proto3.makeMessageType("agent.v1.GetAllowedModelIntentsRequest", []),
  GetAllowedModelIntentsResponse = proto3.makeMessageType("agent.v1.GetAllowedModelIntentsResponse", () => [{
    no: 1,
    name: "model_intents",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  BlobEntry = proto3.makeMessageType("agent.v1.BlobEntry", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "value",
    kind: "scalar",
    T: 12
  }]),
  UploadConversationBlobsRequest = proto3.makeMessageType("agent.v1.UploadConversationBlobsRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "blobs",
    kind: "message",
    T: BlobEntry,
    repeated: !0
  }, {
    no: 3,
    name: "chunk_index",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "total_chunks",
    kind: "scalar",
    T: 5
  }]),
  UploadConversationBlobsResponse = proto3.makeMessageType("agent.v1.UploadConversationBlobsResponse", []),
  LocalPromptQualityInvocation = proto3.makeMessageType("agent.v1.LocalPromptQualityInvocation", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "attempt_request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "attempt",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "started_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "completed_at",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "provider_name",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(LocalPromptQualityInvocationStatus)
  }, {
    no: 9,
    name: "messages",
    kind: "scalar",
    T: 12,
    repeated: !0
  }, {
    no: 10,
    name: "response_messages",
    kind: "scalar",
    T: 12,
    repeated: !0
  }, {
    no: 11,
    name: "tools_json",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "prompt_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "completion_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 14,
    name: "total_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 15,
    name: "token_limit",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 16,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "prompt_tag",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "feature_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UploadLocalAgentRunToPromptQualityRequest = proto3.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityRequest", () => [{
    no: 1,
    name: "schema_version",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "generation_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "payload_digest",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "invocations",
    kind: "message",
    T: LocalPromptQualityInvocation,
    repeated: !0
  }, {
    no: 6,
    name: "terminal_status",
    kind: "enum",
    T: proto3.getEnumType(LocalPromptQualityInvocationStatus)
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  UploadLocalAgentRunToPromptQualityResponse = proto3.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityResponse", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "primary_invocation_id",
    kind: "scalar",
    T: 9
  }]),
  GetSignedUrlForAttachedMediaRequest = proto3.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaRequest", () => [{
    no: 3,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "mime_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "content_length_bytes",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  GetSignedUrlForAttachedMediaResponse = proto3.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaResponse", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "post_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "get_url",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "expires_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "refresh_after_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "post_fields",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 7,
    name: "put_url",
    kind: "scalar",
    T: 9
  }]),
  NotifyConversationCloneRequest = proto3.makeMessageType("agent.v1.NotifyConversationCloneRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source_request_id",
    kind: "scalar",
    T: 9
  }]),
  NotifyConversationCloneResponse = proto3.makeMessageType("agent.v1.NotifyConversationCloneResponse", []),
  GetNewChatNudgeLegacyModelPickerRequest = proto3.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerRequest", () => [{
    no: 1,
    name: "current_model",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_mode",
    kind: "scalar",
    T: 8
  }]),
  GetNewChatNudgeLegacyModelPickerResponse = proto3.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerResponse", () => [{
    no: 1,
    name: "nudge",
    kind: "message",
    T: NewChatNudge,
    opt: !0
  }]),
  NudgeBumpVariant = proto3.makeMessageType("agent.v1.NudgeBumpVariant", () => [{
    no: 1,
    name: "banner_message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "banner_description",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  NudgeAskVariant = proto3.makeMessageType("agent.v1.NudgeAskVariant", () => [{
    no: 1,
    name: "popup_message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "accept_label",
    kind: "scalar",
    T: 9
  }]),
  NudgeSilentSwitchVariant = proto3.makeMessageType("agent.v1.NudgeSilentSwitchVariant", []),
  NewChatNudge = proto3.makeMessageType("agent.v1.NewChatNudge", () => [{
    no: 1,
    name: "nudge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "experiment_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bump",
    kind: "message",
    T: NudgeBumpVariant,
    oneof: "variant"
  }, {
    no: 5,
    name: "ask",
    kind: "message",
    T: NudgeAskVariant,
    oneof: "variant"
  }, {
    no: 6,
    name: "silent_switch",
    kind: "message",
    T: NudgeSilentSwitchVariant,
    oneof: "variant"
  }]),
  ListLocalSubscriptionToolsRequest = proto3.makeMessageType("agent.v1.ListLocalSubscriptionToolsRequest", []),
  LocalSubscriptionToolDefinition = proto3.makeMessageType("agent.v1.LocalSubscriptionToolDefinition", () => [{
    no: 1,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "input_schema_json",
    kind: "scalar",
    T: 9
  }]),
  ListLocalSubscriptionToolsResponse = proto3.makeMessageType("agent.v1.ListLocalSubscriptionToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: LocalSubscriptionToolDefinition,
    repeated: !0
  }]),
  CallLocalSubscriptionToolRequest = proto3.makeMessageType("agent.v1.CallLocalSubscriptionToolRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tool_args_json",
    kind: "scalar",
    T: 9
  }]),
  CallLocalSubscriptionToolResponse = proto3.makeMessageType("agent.v1.CallLocalSubscriptionToolResponse", () => [{
    no: 1,
    name: "result_json",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "is_error",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "watch_expires_at_unix_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  SubscriptionDeliveryEntry = proto3.makeMessageType("agent.v1.SubscriptionDeliveryEntry", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "inbox_rel_path",
    kind: "scalar",
    T: 9
  }]),
  SubscriptionRemovedEntry = proto3.makeMessageType("agent.v1.SubscriptionRemovedEntry", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "inbox_rel_path",
    kind: "scalar",
    T: 9
  }]),
  LocalAgentMailboxEntry = proto3.makeMessageType("agent.v1.LocalAgentMailboxEntry", () => [{
    no: 1,
    name: "local_agent_mailbox_entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subscription_delivery",
    kind: "message",
    T: SubscriptionDeliveryEntry,
    oneof: "payload"
  }, {
    no: 3,
    name: "subscription_removed",
    kind: "message",
    T: SubscriptionRemovedEntry,
    oneof: "payload"
  }]),
  StreamLocalAgentMailboxRequest = proto3.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest", () => [{
    no: 1,
    name: "conversations",
    kind: "message",
    T: StreamLocalAgentMailboxRequest_ConversationCursor,
    repeated: !0
  }]),
  StreamLocalAgentMailboxRequest_ConversationCursor = proto3.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest.ConversationCursor", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "after_offset",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamLocalAgentMailboxRequest_ConversationCursor"
  }),
  LocalAgentMailboxDelivery = proto3.makeMessageType("agent.v1.LocalAgentMailboxDelivery", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "offset",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "entry",
    kind: "message",
    T: LocalAgentMailboxEntry
  }]),
  LocalAgentMailboxGap = proto3.makeMessageType("agent.v1.LocalAgentMailboxGap", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "after_offset",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "resume_offset",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(LocalAgentMailboxGapReason)
  }]),
  LocalAgentMailboxEnded = proto3.makeMessageType("agent.v1.LocalAgentMailboxEnded", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(LocalAgentMailboxEndedReason)
  }]),
  StreamLocalAgentMailboxHeartbeat = proto3.makeMessageType("agent.v1.StreamLocalAgentMailboxHeartbeat", []),
  StreamLocalAgentMailboxResponse = proto3.makeMessageType("agent.v1.StreamLocalAgentMailboxResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "message",
    T: LocalAgentMailboxDelivery,
    oneof: "message"
  }, {
    no: 2,
    name: "heartbeat",
    kind: "message",
    T: StreamLocalAgentMailboxHeartbeat,
    oneof: "message"
  }, {
    no: 3,
    name: "gap",
    kind: "message",
    T: LocalAgentMailboxGap,
    oneof: "message"
  }, {
    no: 4,
    name: "ended",
    kind: "message",
    T: LocalAgentMailboxEnded,
    oneof: "message"
  }]),
  GetNewChatNudgeParameterizedModelPickerRequest = proto3.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerRequest", () => [{
    no: 1,
    name: "current_model",
    kind: "message",
    T: RequestedModel
  }, {
    no: 2,
    name: "model_nudges_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetNewChatNudgeParameterizedModelPickerResponse = proto3.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerResponse", () => [{
    no: 1,
    name: "nudge",
    kind: "message",
    T: NewChatNudgeV2,
    opt: !0
  }]),
  NewChatNudgeV2 = proto3.makeMessageType("agent.v1.NewChatNudgeV2", () => [{
    no: 1,
    name: "nudge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_model",
    kind: "message",
    T: RequestedModel
  }, {
    no: 3,
    name: "experiment_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bump",
    kind: "message",
    T: NudgeBumpVariant,
    oneof: "variant"
  }, {
    no: 5,
    name: "ask",
    kind: "message",
    T: NudgeAskVariant,
    oneof: "variant"
  }, {
    no: 6,
    name: "silent_switch",
    kind: "message",
    T: NudgeSilentSwitchVariant,
    oneof: "variant"
  }]),
  BidiRequestId = proto3.makeMessageType("aiserver.v1.BidiRequestId", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }]),
  BidiAppendRequest = proto3.makeMessageType("aiserver.v1.BidiAppendRequest", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "message",
    T: BidiRequestId
  }, {
    no: 3,
    name: "append_seqno",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "data_binary",
    kind: "scalar",
    T: 12
  }]),
  BidiAppendResponse = proto3.makeMessageType("aiserver.v1.BidiAppendResponse", []),
  BidiPollRequest = proto3.makeMessageType("aiserver.v1.BidiPollRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "message",
    T: BidiRequestId
  }, {
    no: 2,
    name: "start_request",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  BidiPollResponse = proto3.makeMessageType("aiserver.v1.BidiPollResponse", () => [{
    no: 1,
    name: "seqno",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "data",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "eof",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  AgentService = {
    typeName: "agent.v1.AgentService",
    methods: {
      run: {
        name: "Run",
        I: AgentClientMessage,
        O: AgentServerMessage,
        kind: MethodKind.BiDiStreaming
      },
      runSSE: {
        name: "RunSSE",
        I: BidiRequestId,
        O: AgentServerMessage,
        kind: MethodKind.ServerStreaming
      },
      runPoll: {
        name: "RunPoll",
        I: BidiPollRequest,
        O: BidiPollResponse,
        kind: MethodKind.ServerStreaming
      },
      nameAgent: {
        name: "NameAgent",
        I: NameAgentRequest,
        O: NameAgentResponse,
        kind: MethodKind.Unary
      },
      updateConversationMetadata: {
        name: "UpdateConversationMetadata",
        I: UpdateConversationMetadataRequest,
        O: UpdateConversationMetadataResponse,
        kind: MethodKind.Unary
      },
      createTranscriptOverview: {
        name: "CreateTranscriptOverview",
        I: CreateTranscriptOverviewRequest,
        O: CreateTranscriptOverviewResponse,
        kind: MethodKind.Unary
      },
      getUsableModels: {
        name: "GetUsableModels",
        I: GetUsableModelsRequest,
        O: GetUsableModelsResponse,
        kind: MethodKind.Unary
      },
      getDefaultModelForCli: {
        name: "GetDefaultModelForCli",
        I: GetDefaultModelForCliRequest,
        O: GetDefaultModelForCliResponse,
        kind: MethodKind.Unary
      },
      getAllowedModelIntents: {
        name: "GetAllowedModelIntents",
        I: GetAllowedModelIntentsRequest,
        O: GetAllowedModelIntentsResponse,
        kind: MethodKind.Unary
      },
      uploadConversationBlobs: {
        name: "UploadConversationBlobs",
        I: UploadConversationBlobsRequest,
        O: UploadConversationBlobsResponse,
        kind: MethodKind.Unary
      },
      uploadLocalAgentRunToPromptQuality: {
        name: "UploadLocalAgentRunToPromptQuality",
        I: UploadLocalAgentRunToPromptQualityRequest,
        O: UploadLocalAgentRunToPromptQualityResponse,
        kind: MethodKind.Unary
      },
      getSignedUrlForAttachedMedia: {
        name: "GetSignedUrlForAttachedMedia",
        I: GetSignedUrlForAttachedMediaRequest,
        O: GetSignedUrlForAttachedMediaResponse,
        kind: MethodKind.Unary
      },
      notifyConversationClone: {
        name: "NotifyConversationClone",
        I: NotifyConversationCloneRequest,
        O: NotifyConversationCloneResponse,
        kind: MethodKind.Unary
      },
      getNewChatNudgeLegacyModelPicker: {
        name: "GetNewChatNudgeLegacyModelPicker",
        I: GetNewChatNudgeLegacyModelPickerRequest,
        O: GetNewChatNudgeLegacyModelPickerResponse,
        kind: MethodKind.Unary
      },
      getNewChatNudgeParameterizedModelPicker: {
        name: "GetNewChatNudgeParameterizedModelPicker",
        I: GetNewChatNudgeParameterizedModelPickerRequest,
        O: GetNewChatNudgeParameterizedModelPickerResponse,
        kind: MethodKind.Unary
      },
      getPromptContextUsage: {
        name: "GetPromptContextUsage",
        I: GetPromptContextUsageRequest,
        O: GetPromptContextUsageResponse,
        kind: MethodKind.Unary
      },
      listLocalSubscriptionTools: {
        name: "ListLocalSubscriptionTools",
        I: ListLocalSubscriptionToolsRequest,
        O: ListLocalSubscriptionToolsResponse,
        kind: MethodKind.Unary
      },
      callLocalSubscriptionTool: {
        name: "CallLocalSubscriptionTool",
        I: CallLocalSubscriptionToolRequest,
        O: CallLocalSubscriptionToolResponse,
        kind: MethodKind.Unary
      },
      streamLocalAgentMailbox: {
        name: "StreamLocalAgentMailbox",
        I: StreamLocalAgentMailboxRequest,
        O: StreamLocalAgentMailboxResponse,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  EntryType = proto3.makeEnum("agent.v1.EntryType", [{
    no: 0,
    name: "ENTRY_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ENTRY_TYPE_FILE",
    localName: "FILE"
  }, {
    no: 2,
    name: "ENTRY_TYPE_DIRECTORY",
    localName: "DIRECTORY"
  }, {
    no: 3,
    name: "ENTRY_TYPE_SYMLINK",
    localName: "SYMLINK"
  }]),
  BatchGetDiffErrorKind = proto3.makeEnum("agent.v1.BatchGetDiffErrorKind", [{
    no: 0,
    name: "BATCH_GET_DIFF_ERROR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "BATCH_GET_DIFF_ERROR_KIND_FETCH_FAILED",
    localName: "FETCH_FAILED"
  }, {
    no: 2,
    name: "BATCH_GET_DIFF_ERROR_KIND_DIFF_FAILED",
    localName: "DIFF_FAILED"
  }, {
    no: 3,
    name: "BATCH_GET_DIFF_ERROR_KIND_UNAUTHENTICATED",
    localName: "UNAUTHENTICATED"
  }, {
    no: 4,
    name: "BATCH_GET_DIFF_ERROR_KIND_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 5,
    name: "BATCH_GET_DIFF_ERROR_KIND_INTERNAL",
    localName: "INTERNAL"
  }]),
  ArtifactUploadStatus = proto3.makeEnum("agent.v1.ArtifactUploadStatus", [{
    no: 0,
    name: "ARTIFACT_UPLOAD_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_UPLOAD_STATUS_NOT_STARTED",
    localName: "NOT_STARTED"
  }, {
    no: 2,
    name: "ARTIFACT_UPLOAD_STATUS_IN_PROGRESS",
    localName: "IN_PROGRESS"
  }, {
    no: 3,
    name: "ARTIFACT_UPLOAD_STATUS_COMPLETED",
    localName: "COMPLETED"
  }, {
    no: 4,
    name: "ARTIFACT_UPLOAD_STATUS_FAILED",
    localName: "FAILED"
  }]),
  ArtifactPathErrorKind = proto3.makeEnum("agent.v1.ArtifactPathErrorKind", [{
    no: 0,
    name: "ARTIFACT_PATH_ERROR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_PATH_ERROR_KIND_MISSING",
    localName: "MISSING"
  }, {
    no: 2,
    name: "ARTIFACT_PATH_ERROR_KIND_PERMISSION",
    localName: "PERMISSION"
  }, {
    no: 3,
    name: "ARTIFACT_PATH_ERROR_KIND_NOT_A_FILE",
    localName: "NOT_A_FILE"
  }, {
    no: 4,
    name: "ARTIFACT_PATH_ERROR_KIND_INVALID_PATH",
    localName: "INVALID_PATH"
  }, {
    no: 5,
    name: "ARTIFACT_PATH_ERROR_KIND_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  ArtifactRootKind = proto3.makeEnum("agent.v1.ArtifactRootKind", [{
    no: 0,
    name: "ARTIFACT_ROOT_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_ROOT_KIND_LOCAL",
    localName: "LOCAL"
  }, {
    no: 2,
    name: "ARTIFACT_ROOT_KIND_AGENT_STORE_BACKED",
    localName: "AGENT_STORE_BACKED"
  }]),
  ArtifactUploadDispatchStatus = proto3.makeEnum("agent.v1.ArtifactUploadDispatchStatus", [{
    no: 0,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_ACCEPTED",
    localName: "ACCEPTED"
  }, {
    no: 2,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_REJECTED",
    localName: "REJECTED"
  }, {
    no: 3,
    name: "ARTIFACT_UPLOAD_DISPATCH_STATUS_SKIPPED_ALREADY_IN_PROGRESS",
    localName: "SKIPPED_ALREADY_IN_PROGRESS"
  }]),
  PersistArtifactToAgentStoreStatus = proto3.makeEnum("agent.v1.PersistArtifactToAgentStoreStatus", [{
    no: 0,
    name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_PERSISTED",
    localName: "PERSISTED"
  }, {
    no: 2,
    name: "PERSIST_ARTIFACT_TO_AGENT_STORE_STATUS_REJECTED",
    localName: "REJECTED"
  }]),
  ArtifactRestoreStatus = proto3.makeEnum("agent.v1.ArtifactRestoreStatus", [{
    no: 0,
    name: "ARTIFACT_RESTORE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "ARTIFACT_RESTORE_STATUS_RESTORED",
    localName: "RESTORED"
  }, {
    no: 2,
    name: "ARTIFACT_RESTORE_STATUS_SKIPPED_ALREADY_EXISTS",
    localName: "SKIPPED_ALREADY_EXISTS"
  }, {
    no: 3,
    name: "ARTIFACT_RESTORE_STATUS_REJECTED",
    localName: "REJECTED"
  }]),
  DesktopLeaseActorKind = proto3.makeEnum("agent.v1.DesktopLeaseActorKind", [{
    no: 0,
    name: "DESKTOP_LEASE_ACTOR_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DESKTOP_LEASE_ACTOR_KIND_HUMAN",
    localName: "HUMAN"
  }, {
    no: 2,
    name: "DESKTOP_LEASE_ACTOR_KIND_AGENT",
    localName: "AGENT"
  }]),
  DesktopLeaseStatus = proto3.makeEnum("agent.v1.DesktopLeaseStatus", [{
    no: 0,
    name: "DESKTOP_LEASE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DESKTOP_LEASE_STATUS_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "DESKTOP_LEASE_STATUS_BUSY",
    localName: "BUSY"
  }, {
    no: 3,
    name: "DESKTOP_LEASE_STATUS_INVALID_REQUEST",
    localName: "INVALID_REQUEST"
  }]),
  ResourceScope = proto3.makeEnum("agent.v1.ResourceScope", [{
    no: 0,
    name: "RESOURCE_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RESOURCE_SCOPE_POD_VM",
    localName: "POD_VM"
  }, {
    no: 2,
    name: "RESOURCE_SCOPE_CONTAINER",
    localName: "CONTAINER"
  }, {
    no: 3,
    name: "RESOURCE_SCOPE_HOST",
    localName: "HOST"
  }]),
  ResourcePressure = proto3.makeEnum("agent.v1.ResourcePressure", [{
    no: 0,
    name: "RESOURCE_PRESSURE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RESOURCE_PRESSURE_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "RESOURCE_PRESSURE_HIGH",
    localName: "HIGH"
  }]),
  PingRequest = proto3.makeMessageType("agent.v1.PingRequest", []),
  PingResponse = proto3.makeMessageType("agent.v1.PingResponse", []),
  GetCapabilitiesRequest = proto3.makeMessageType("agent.v1.GetCapabilitiesRequest", []),
  GetCapabilitiesResponse = proto3.makeMessageType("agent.v1.GetCapabilitiesResponse", () => [{
    no: 1,
    name: "computer_use_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "install_plugin_artifact_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 3,
    name: "computer_use_key_stroke_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "computer_use_native_x11_driver_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "batch_refresh_github_access_tokens_supported",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ReloadAgentSkillsRequest = proto3.makeMessageType("agent.v1.ReloadAgentSkillsRequest", []),
  ReloadAgentSkillsResponse = proto3.makeMessageType("agent.v1.ReloadAgentSkillsResponse", []),
  ReloadPluginsRequest = proto3.makeMessageType("agent.v1.ReloadPluginsRequest", () => [{
    no: 1,
    name: "reload_targets",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ReloadPluginsResponse = proto3.makeMessageType("agent.v1.ReloadPluginsResponse", []),
  ExecRequest = proto3.makeMessageType("agent.v1.ExecRequest", () => [{
    no: 1,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cwd",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "args",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "environment",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  ExecResponse = proto3.makeMessageType("agent.v1.ExecResponse", () => [{
    no: 1,
    name: "stdout_event",
    kind: "message",
    T: StdoutEvent,
    oneof: "event"
  }, {
    no: 2,
    name: "stderr_event",
    kind: "message",
    T: StderrEvent,
    oneof: "event"
  }, {
    no: 3,
    name: "exit_event",
    kind: "message",
    T: ExitEvent,
    oneof: "event"
  }]),
  StdoutEvent = proto3.makeMessageType("agent.v1.StdoutEvent", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }]),
  StderrEvent = proto3.makeMessageType("agent.v1.StderrEvent", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }]),
  ExitEvent = proto3.makeMessageType("agent.v1.ExitEvent", () => [{
    no: 1,
    name: "exit_code",
    kind: "scalar",
    T: 5
  }]),
  ListDirectoryRequest = proto3.makeMessageType("agent.v1.ListDirectoryRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "include_hidden",
    kind: "scalar",
    T: 8
  }]),
  ListDirectoryResponse = proto3.makeMessageType("agent.v1.ListDirectoryResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: DirectoryEntry,
    repeated: !0
  }]),
  DirectoryEntry = proto3.makeMessageType("agent.v1.DirectoryEntry", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "type",
    kind: "enum",
    T: proto3.getEnumType(EntryType)
  }, {
    no: 4,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 5,
    name: "modified_at_unix_ms",
    kind: "scalar",
    T: 3
  }]),
  ReadTextFileRequest = proto3.makeMessageType("agent.v1.ReadTextFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  ReadTextFileResponse = proto3.makeMessageType("agent.v1.ReadTextFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  WriteTextFileRequest = proto3.makeMessageType("agent.v1.WriteTextFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  WriteTextFileResponse = proto3.makeMessageType("agent.v1.WriteTextFileResponse", []),
  ReadBinaryFileRequest = proto3.makeMessageType("agent.v1.ReadBinaryFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }]),
  ReadBinaryFileResponse = proto3.makeMessageType("agent.v1.ReadBinaryFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 12
  }]),
  ExportFileRequest = proto3.makeMessageType("agent.v1.ExportFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "workspace_root_path",
    kind: "scalar",
    T: 9
  }]),
  ExportFileMetadata = proto3.makeMessageType("agent.v1.ExportFileMetadata", () => [{
    no: 1,
    name: "total_bytes",
    kind: "scalar",
    T: 4
  }]),
  ExportFileResponse = proto3.makeMessageType("agent.v1.ExportFileResponse", () => [{
    no: 1,
    name: "content_chunk",
    kind: "scalar",
    T: 12,
    oneof: "payload"
  }, {
    no: 2,
    name: "metadata",
    kind: "message",
    T: ExportFileMetadata,
    oneof: "payload"
  }]),
  WriteBinaryFileRequest = proto3.makeMessageType("agent.v1.WriteBinaryFileRequest", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 12
  }]),
  WriteBinaryFileResponse = proto3.makeMessageType("agent.v1.WriteBinaryFileResponse", []),
  GetWorkspaceChangesHashRequest = proto3.makeMessageType("agent.v1.GetWorkspaceChangesHashRequest", () => [{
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
  GetWorkspaceChangesHashResponse = proto3.makeMessageType("agent.v1.GetWorkspaceChangesHashResponse", () => [{
    no: 1,
    name: "hash",
    kind: "scalar",
    T: 9
  }]),
  BatchGetDiffRequest = proto3.makeMessageType("agent.v1.BatchGetDiffRequest", () => [{
    no: 1,
    name: "items",
    kind: "message",
    T: BatchGetDiffItem,
    repeated: !0
  }]),
  BatchGetDiffItem = proto3.makeMessageType("agent.v1.BatchGetDiffItem", () => [{
    no: 1,
    name: "diff_request",
    kind: "message",
    T: GetDiffRequest
  }, {
    no: 2,
    name: "fetch_branches",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "known_base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "known_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "known_workspace_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "use_cat_file_batch",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  BatchGetDiffResponse = proto3.makeMessageType("agent.v1.BatchGetDiffResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: BatchGetDiffResult,
    repeated: !0
  }]),
  BatchGetDiffResult = proto3.makeMessageType("agent.v1.BatchGetDiffResult", () => [{
    no: 1,
    name: "item_index",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "fetched_branches",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "failed_branches",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: GetDiffResponse,
    oneof: "result"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: BatchGetDiffError,
    oneof: "result"
  }, {
    no: 6,
    name: "unchanged",
    kind: "message",
    T: BatchGetDiffUnchanged,
    oneof: "result"
  }, {
    no: 7,
    name: "resolved_base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "resolved_head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "resolved_workspace_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  BatchGetDiffUnchanged = proto3.makeMessageType("agent.v1.BatchGetDiffUnchanged", []),
  BatchGetDiffError = proto3.makeMessageType("agent.v1.BatchGetDiffError", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(BatchGetDiffErrorKind)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  RefreshGithubAccessTokenRequest = proto3.makeMessageType("agent.v1.RefreshGithubAccessTokenRequest", () => [{
    no: 1,
    name: "github_access_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "hostname",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "clone_username",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "exact_repo_path",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "rewrite_from_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RefreshGithubAccessTokenResponse = proto3.makeMessageType("agent.v1.RefreshGithubAccessTokenResponse", () => [{
    no: 1,
    name: "exact_repo_path_applied",
    kind: "scalar",
    T: 8
  }]),
  BatchRefreshGithubAccessTokensRequest = proto3.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensRequest", () => [{
    no: 1,
    name: "requests",
    kind: "message",
    T: RefreshGithubAccessTokenRequest,
    repeated: !0
  }]),
  BatchRefreshGithubAccessTokensResponse = proto3.makeMessageType("agent.v1.BatchRefreshGithubAccessTokensResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: BatchRefreshGithubAccessTokenResult,
    repeated: !0
  }]),
  BatchRefreshGithubAccessTokenResult = proto3.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenResult", () => [{
    no: 1,
    name: "response",
    kind: "message",
    T: RefreshGithubAccessTokenResponse,
    oneof: "result"
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: BatchRefreshGithubAccessTokenError,
    oneof: "result"
  }]),
  BatchRefreshGithubAccessTokenError = proto3.makeMessageType("agent.v1.BatchRefreshGithubAccessTokenError", []),
  WarmRemoteAccessServerRequest = proto3.makeMessageType("agent.v1.WarmRemoteAccessServerRequest", () => [{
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
  }]),
  WarmRemoteAccessServerResponse = proto3.makeMessageType("agent.v1.WarmRemoteAccessServerResponse", []),
  ListArtifactsRequest = proto3.makeMessageType("agent.v1.ListArtifactsRequest", () => [{
    no: 1,
    name: "extra_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "skip_root_walk_when_store_backed",
    kind: "scalar",
    T: 8
  }]),
  ArtifactUploadMetadata = proto3.makeMessageType("agent.v1.ArtifactUploadMetadata", () => [{
    no: 1,
    name: "absolute_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 3,
    name: "updated_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(ArtifactUploadStatus)
  }, {
    no: 5,
    name: "bytes_uploaded",
    kind: "scalar",
    T: 4
  }, {
    no: 6,
    name: "last_error",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "upload_attempts",
    kind: "scalar",
    T: 13
  }, {
    no: 8,
    name: "last_started_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "last_finished_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "artifact_relative_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ArtifactPathError = proto3.makeMessageType("agent.v1.ArtifactPathError", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(ArtifactPathErrorKind)
  }, {
    no: 2,
    name: "code",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  ListArtifactsResponse = proto3.makeMessageType("agent.v1.ListArtifactsResponse", () => [{
    no: 1,
    name: "artifacts",
    kind: "message",
    T: ArtifactUploadMetadata,
    repeated: !0
  }, {
    no: 2,
    name: "path_errors",
    kind: "map",
    K: 9,
    V: {
      kind: "message",
      T: ArtifactPathError
    }
  }, {
    no: 3,
    name: "root_kind",
    kind: "enum",
    T: proto3.getEnumType(ArtifactRootKind)
  }, {
    no: 4,
    name: "root_walk_skipped",
    kind: "scalar",
    T: 8
  }]),
  UploadArtifactsRequest = proto3.makeMessageType("agent.v1.UploadArtifactsRequest", () => [{
    no: 1,
    name: "uploads",
    kind: "message",
    T: ArtifactUploadInstruction,
    repeated: !0
  }, {
    no: 2,
    name: "wait_for_completion",
    kind: "scalar",
    T: 8
  }])