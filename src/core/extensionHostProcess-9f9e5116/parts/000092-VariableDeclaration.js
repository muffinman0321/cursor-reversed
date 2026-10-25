var pX = t.makeMessageType("agent.v1.Error", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Cin = t.makeMessageType("agent.v1.GetBlobArgs", () => [{
    no: 1,
    name: "blob_id",
    kind: "scalar",
    T: 12
  }]),
  Iin = t.makeMessageType("agent.v1.GetBlobResult", () => [{
    no: 1,
    name: "blob_data",
    kind: "scalar",
    T: 12,
    opt: !0
  }, {
    no: 2,
    name: "error",
    kind: "message",
    T: pX,
    opt: !0
  }]),
  Ain = t.makeMessageType("agent.v1.SetBlobArgs", () => [{
    no: 1,
    name: "blob_id",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "blob_data",
    kind: "scalar",
    T: 12
  }]),
  Nin = t.makeMessageType("agent.v1.SetBlobResult", () => [{
    no: 1,
    name: "error",
    kind: "message",
    T: pX,
    opt: !0
  }]),
  Min = t.makeMessageType("agent.v1.KvServerMessage", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "get_blob_args",
    kind: "message",
    T: Cin,
    oneof: "message"
  }, {
    no: 3,
    name: "set_blob_args",
    kind: "message",
    T: Ain,
    oneof: "message"
  }, {
    no: 4,
    name: "span_context",
    kind: "message",
    T: oX,
    opt: !0
  }]),
  Oin = t.makeMessageType("agent.v1.KvClientMessage", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "get_blob_result",
    kind: "message",
    T: Iin,
    oneof: "message"
  }, {
    no: 3,
    name: "set_blob_result",
    kind: "message",
    T: Nin,
    oneof: "message"
  }]),
  _X = t.makeEnum("agent.v1.LocalPromptQualityInvocationStatus", [{
    no: 0,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 2,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_ERRORED",
    localName: "ERRORED"
  }, {
    no: 3,
    name: "LOCAL_PROMPT_QUALITY_INVOCATION_STATUS_ABORTED",
    localName: "ABORTED"
  }]),
  Pin = t.makeEnum("agent.v1.LocalAgentMailboxGapReason", [{
    no: 0,
    name: "LOCAL_AGENT_MAILBOX_GAP_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_AGENT_MAILBOX_GAP_REASON_TRIMMED",
    localName: "TRIMMED"
  }, {
    no: 2,
    name: "LOCAL_AGENT_MAILBOX_GAP_REASON_LOST",
    localName: "LOST"
  }]),
  bin = t.makeEnum("agent.v1.LocalAgentMailboxEndedReason", [{
    no: 0,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_NO_ACTIVE_SUBSCRIPTIONS",
    localName: "NO_ACTIVE_SUBSCRIPTIONS"
  }, {
    no: 2,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_STORE_DELETED",
    localName: "STORE_DELETED"
  }, {
    no: 3,
    name: "LOCAL_AGENT_MAILBOX_ENDED_REASON_MIGRATED_TO_CLOUD",
    localName: "MIGRATED_TO_CLOUD"
  }]),
  Din = t.makeMessageType("agent.v1.ClientHeartbeat", []),
  Uin = t.makeMessageType("agent.v1.PrewarmRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: el
  }, {
    no: 9,
    name: "requested_model",
    kind: "message",
    T: Xa,
    opt: !0
  }, {
    no: 2,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "conversation_state",
    kind: "message",
    T: sr
  }, {
    no: 4,
    name: "mcp_tools",
    kind: "message",
    T: bY
  }, {
    no: 5,
    name: "mcp_file_system_options",
    kind: "message",
    T: CU,
    opt: !0
  }, {
    no: 6,
    name: "best_of_n_group_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "try_use_best_of_n_promotion",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "custom_system_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "subagent_type_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "exclude_workspace_context",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 13,
    name: "harness",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "selected_subagent_models",
    kind: "message",
    T: Xa,
    repeated: !0
  }, {
    no: 15,
    name: "selected_subagent_model_details",
    kind: "message",
    T: el,
    repeated: !0
  }, {
    no: 16,
    name: "conversation_group_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "pre_fetched_blobs",
    kind: "message",
    T: Gj,
    repeated: !0
  }, {
    no: 18,
    name: "client_supports_inline_images",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 19,
    name: "subagent_model_overrides",
    kind: "message",
    T: zU,
    repeated: !0
  }, {
    no: 20,
    name: "can_create_cloud_subagents",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 21,
    name: "suppress_subagent_progress_update_tool",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 22,
    name: "client_supports_send_to_user",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 23,
    name: "computer_use_coordinate_mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 24,
    name: "agent_session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 26,
    name: "client_supports_routed_model_update",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 27,
    name: "client_llm_gateway_credential",
    kind: "message",
    T: $U,
    opt: !0
  }, {
    no: 28,
    name: "client_supports_preview_card",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 29,
    name: "started_as_new_project",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 30,
    name: "first_project_onboarding",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  win = t.makeMessageType("agent.v1.AgentClientMessage", () => [{
    no: 1,
    name: "run_request",
    kind: "message",
    T: Ven,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_client_message",
    kind: "message",
    T: dy,
    oneof: "message"
  }, {
    no: 5,
    name: "exec_client_control_message",
    kind: "message",
    T: my,
    oneof: "message"
  }, {
    no: 3,
    name: "kv_client_message",
    kind: "message",
    T: Oin,
    oneof: "message"
  }, {
    no: 4,
    name: "conversation_action",
    kind: "message",
    T: Lm,
    oneof: "message"
  }, {
    no: 6,
    name: "interaction_response",
    kind: "message",
    T: tg,
    oneof: "message"
  }, {
    no: 7,
    name: "client_heartbeat",
    kind: "message",
    T: Din,
    oneof: "message"
  }, {
    no: 8,
    name: "prewarm_request",
    kind: "message",
    T: Uin,
    oneof: "message"
  }]),
  Lin = t.makeMessageType("agent.v1.TtftBreakdown", () => [{
    no: 1,
    name: "server_first_token_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 2,
    name: "pre_stream_setup_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "wait_for_first_event_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "provider_ttft_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 5,
    name: "slow_pool_wait_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "client_prep_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 7,
    name: "client_clock",
    kind: "scalar",
    T: 8
  }]),
  TX = t.makeMessageType("agent.v1.AgentServerMessage", () => [{
    no: 1,
    name: "interaction_update",
    kind: "message",
    T: oy,
    oneof: "message"
  }, {
    no: 2,
    name: "exec_server_message",
    kind: "message",
    T: cy,
    oneof: "message"
  }, {
    no: 5,
    name: "exec_server_control_message",
    kind: "message",
    T: aw,
    oneof: "message"
  }, {
    no: 3,
    name: "conversation_checkpoint_update",
    kind: "message",
    T: sr,
    oneof: "message"
  }, {
    no: 4,
    name: "kv_server_message",
    kind: "message",
    T: Min,
    oneof: "message"
  }, {
    no: 7,
    name: "interaction_query",
    kind: "message",
    T: iy,
    oneof: "message"
  }, {
    no: 8,
    name: "ttft_breakdown",
    kind: "message",
    T: Lin
  }]),
  gX = t.makeMessageType("agent.v1.NameAgentRequest", () => [{
    no: 1,
    name: "user_message",
    kind: "scalar",
    T: 9
  }]),
  kX = t.makeMessageType("agent.v1.NameAgentResponse", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }]),
  Gin = t.makeMessageType("agent.v1.UpdateConversationMetadataRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "only_set_name_if_empty",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "workspace_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  xin = t.makeMessageType("agent.v1.UpdateConversationMetadataResponse", []),
  Bin = t.makeMessageType("agent.v1.GetPromptContextUsageRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "root_prompt_messages_json",
    kind: "scalar",
    T: 12,
    repeated: !0
  }, {
    no: 5,
    name: "self_contained",
    kind: "scalar",
    T: 8
  }]),
  Fin = t.makeMessageType("agent.v1.GetPromptContextUsageResponse", () => [{
    no: 2,
    name: "unavailable_blob_count",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "tree",
    kind: "message",
    T: wj
  }]),
  qin = t.makeMessageType("agent.v1.CreateTranscriptOverviewRequest", () => [{
    no: 1,
    name: "formatted_conversation",
    kind: "scalar",
    T: 9
  }]),
  Hin = t.makeMessageType("agent.v1.CreateTranscriptOverviewResponse", () => [{
    no: 1,
    name: "overview",
    kind: "scalar",
    T: 9
  }]),
  vX = t.makeMessageType("agent.v1.GetUsableModelsRequest", () => [{
    no: 1,
    name: "custom_model_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  hX = t.makeMessageType("agent.v1.GetUsableModelsResponse", () => [{
    no: 1,
    name: "models",
    kind: "message",
    T: el,
    repeated: !0
  }]),
  fX = t.makeMessageType("agent.v1.GetDefaultModelForCliRequest", []),
  EX = t.makeMessageType("agent.v1.GetDefaultModelForCliResponse", () => [{
    no: 1,
    name: "model",
    kind: "message",
    T: el
  }]),
  Vin = t.makeMessageType("agent.v1.GetAllowedModelIntentsRequest", []),
  Win = t.makeMessageType("agent.v1.GetAllowedModelIntentsResponse", () => [{
    no: 1,
    name: "model_intents",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  Kin = t.makeMessageType("agent.v1.BlobEntry", () => [{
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
  $in = t.makeMessageType("agent.v1.UploadConversationBlobsRequest", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "blobs",
    kind: "message",
    T: Kin,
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
  zin = t.makeMessageType("agent.v1.UploadConversationBlobsResponse", []),
  Yin = t.makeMessageType("agent.v1.LocalPromptQualityInvocation", () => [{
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
    T: t.getEnumType(_X)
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
  jin = t.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityRequest", () => [{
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
    T: Yin,
    repeated: !0
  }, {
    no: 6,
    name: "terminal_status",
    kind: "enum",
    T: t.getEnumType(_X)
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  Xin = t.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityResponse", () => [{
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
  Jin = t.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaRequest", () => [{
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
  Qin = t.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaResponse", () => [{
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
  Zin = t.makeMessageType("agent.v1.NotifyConversationCloneRequest", () => [{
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
  eln = t.makeMessageType("agent.v1.NotifyConversationCloneResponse", []),
  nln = t.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerRequest", () => [{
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
  aln = t.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerResponse", () => [{
    no: 1,
    name: "nudge",
    kind: "message",
    T: tln,
    opt: !0
  }]),
  RX = t.makeMessageType("agent.v1.NudgeBumpVariant", () => [{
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
  SX = t.makeMessageType("agent.v1.NudgeAskVariant", () => [{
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
  yX = t.makeMessageType("agent.v1.NudgeSilentSwitchVariant", []),
  tln = t.makeMessageType("agent.v1.NewChatNudge", () => [{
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
    T: RX,
    oneof: "variant"
  }, {
    no: 5,
    name: "ask",
    kind: "message",
    T: SX,
    oneof: "variant"
  }, {
    no: 6,
    name: "silent_switch",
    kind: "message",
    T: yX,
    oneof: "variant"
  }]),
  rln = t.makeMessageType("agent.v1.ListLocalSubscriptionToolsRequest", []),
  sln = t.makeMessageType("agent.v1.LocalSubscriptionToolDefinition", () => [{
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
  oln = t.makeMessageType("agent.v1.ListLocalSubscriptionToolsResponse", () => [{
    no: 1,
    name: "tools",
    kind: "message",
    T: sln,
    repeated: !0
  }]),
  iln = t.makeMessageType("agent.v1.CallLocalSubscriptionToolRequest", () => [{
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
  lln = t.makeMessageType("agent.v1.CallLocalSubscriptionToolResponse", () => [{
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
  mln = t.makeMessageType("agent.v1.SubscriptionDeliveryEntry", () => [{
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
  cln = t.makeMessageType("agent.v1.SubscriptionRemovedEntry", () => [{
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
  dln = t.makeMessageType("agent.v1.LocalAgentMailboxEntry", () => [{
    no: 1,
    name: "local_agent_mailbox_entry_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subscription_delivery",
    kind: "message",
    T: mln,
    oneof: "payload"
  }, {
    no: 3,
    name: "subscription_removed",
    kind: "message",
    T: cln,
    oneof: "payload"
  }]),
  uln = t.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest", () => [{
    no: 1,
    name: "conversations",
    kind: "message",
    T: pln,
    repeated: !0
  }]),
  pln = t.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest.ConversationCursor", () => [{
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
  _ln = t.makeMessageType("agent.v1.LocalAgentMailboxDelivery", () => [{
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
    T: dln
  }]),
  Tln = t.makeMessageType("agent.v1.LocalAgentMailboxGap", () => [{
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
    T: t.getEnumType(Pin)
  }]),
  gln = t.makeMessageType("agent.v1.LocalAgentMailboxEnded", () => [{
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(bin)
  }]),
  kln = t.makeMessageType("agent.v1.StreamLocalAgentMailboxHeartbeat", []),
  vln = t.makeMessageType("agent.v1.StreamLocalAgentMailboxResponse", () => [{
    no: 1,
    name: "delivery",
    kind: "message",
    T: _ln,
    oneof: "message"
  }, {
    no: 2,
    name: "heartbeat",
    kind: "message",
    T: kln,
    oneof: "message"
  }, {
    no: 3,
    name: "gap",
    kind: "message",
    T: Tln,
    oneof: "message"
  }, {
    no: 4,
    name: "ended",
    kind: "message",
    T: gln,
    oneof: "message"
  }]),
  hln = t.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerRequest", () => [{
    no: 1,
    name: "current_model",
    kind: "message",
    T: Xa
  }, {
    no: 2,
    name: "model_nudges_enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  fln = t.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerResponse", () => [{
    no: 1,
    name: "nudge",
    kind: "message",
    T: Eln,
    opt: !0
  }]),
  Eln = t.makeMessageType("agent.v1.NewChatNudgeV2", () => [{
    no: 1,
    name: "nudge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_model",
    kind: "message",
    T: Xa
  }, {
    no: 3,
    name: "experiment_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "bump",
    kind: "message",
    T: RX,
    oneof: "variant"
  }, {
    no: 5,
    name: "ask",
    kind: "message",
    T: SX,
    oneof: "variant"
  }, {
    no: 6,
    name: "silent_switch",
    kind: "message",
    T: yX,
    oneof: "variant"
  }]);
T();
var ks = t.makeMessageType("aiserver.v1.BidiRequestId", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }]),
  Rln = t.makeMessageType("aiserver.v1.BidiAppendRequest", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "request_id",
    kind: "message",
    T: ks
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
  Sln = t.makeMessageType("aiserver.v1.BidiAppendResponse", []),
  Ho = t.makeMessageType("aiserver.v1.BidiPollRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "message",
    T: ks
  }, {
    no: 2,
    name: "start_request",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  Vo = t.makeMessageType("aiserver.v1.BidiPollResponse", () => [{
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
  yln = {
    typeName: "agent.v1.AgentService",
    methods: {
      run: {
        name: "Run",
        I: win,
        O: TX,
        kind: c.BiDiStreaming
      },
      runSSE: {
        name: "RunSSE",
        I: ks,
        O: TX,
        kind: c.ServerStreaming
      },
      runPoll: {
        name: "RunPoll",
        I: Ho,
        O: Vo,
        kind: c.ServerStreaming
      },
      nameAgent: {
        name: "NameAgent",
        I: gX,
        O: kX,
        kind: c.Unary
      },
      updateConversationMetadata: {
        name: "UpdateConversationMetadata",
        I: Gin,
        O: xin,
        kind: c.Unary
      },
      createTranscriptOverview: {
        name: "CreateTranscriptOverview",
        I: qin,
        O: Hin,
        kind: c.Unary
      },
      getUsableModels: {
        name: "GetUsableModels",
        I: vX,
        O: hX,
        kind: c.Unary
      },
      getDefaultModelForCli: {
        name: "GetDefaultModelForCli",
        I: fX,
        O: EX,
        kind: c.Unary
      },
      getAllowedModelIntents: {
        name: "GetAllowedModelIntents",
        I: Vin,
        O: Win,
        kind: c.Unary
      },
      uploadConversationBlobs: {
        name: "UploadConversationBlobs",
        I: $in,
        O: zin,
        kind: c.Unary
      },
      uploadLocalAgentRunToPromptQuality: {
        name: "UploadLocalAgentRunToPromptQuality",
        I: jin,
        O: Xin,
        kind: c.Unary
      },
      getSignedUrlForAttachedMedia: {
        name: "GetSignedUrlForAttachedMedia",
        I: Jin,
        O: Qin,
        kind: c.Unary
      },
      notifyConversationClone: {
        name: "NotifyConversationClone",
        I: Zin,
        O: eln,
        kind: c.Unary
      },
      getNewChatNudgeLegacyModelPicker: {
        name: "GetNewChatNudgeLegacyModelPicker",
        I: nln,
        O: aln,
        kind: c.Unary
      },
      getNewChatNudgeParameterizedModelPicker: {
        name: "GetNewChatNudgeParameterizedModelPicker",
        I: hln,
        O: fln,
        kind: c.Unary
      },
      getPromptContextUsage: {
        name: "GetPromptContextUsage",
        I: Bin,
        O: Fin,
        kind: c.Unary
      },
      listLocalSubscriptionTools: {
        name: "ListLocalSubscriptionTools",
        I: rln,
        O: oln,
        kind: c.Unary
      },
      callLocalSubscriptionTool: {
        name: "CallLocalSubscriptionTool",
        I: iln,
        O: lln,
        kind: c.Unary
      },
      streamLocalAgentMailbox: {
        name: "StreamLocalAgentMailbox",
        I: uln,
        O: vln,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();