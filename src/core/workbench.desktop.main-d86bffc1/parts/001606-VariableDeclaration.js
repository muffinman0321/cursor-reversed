var CXi,
  ych,
  Sch,
  kch,
  TXi = W({
    "common.ts"() {
      "use strict";

      I(), _Z(), Mq(), Su(), CXi = e => String(e).replace(/[\r\n]/g, ""), ych = "x-inference-authentication-jwt", Sch = ["userMessageAction", "resumeAction"], kch = async (e, t, n, i) => {
        const r = t.action.case;
        if (Ui_(Sch, r)) {
          const s = t.action.value,
            a = await n.get(Ibe).execute(e, new I8e({
              notesSessionId: i
            }));
          if (a.result.case !== "success" || a.result.value.requestContext === void 0) throw new Error(`Failed to compute request context: ${JSON.stringify(a.result.value?.toJson())}`);
          s.requestContext = a.result.value.requestContext;
        }
      };
    }
  }),
  IVt,
  wch,
  Cch,
  dbo,
  Tch,
  ZLe,
  Ech,
  BG,
  hbo,
  pbo,
  mbo,
  Ich,
  gbo,
  xch,
  fbo,
  Ach,
  vbo,
  _bo,
  bbo,
  ybo,
  Rch,
  Mch,
  Sbo,
  kbo,
  wbo,
  Cbo,
  Dch,
  Tbo,
  Ebo,
  Pch,
  Ibo,
  Lch,
  xbo,
  Nch,
  Och,
  Fch,
  Abo,
  Rbo,
  Mbo,
  Bch,
  Uch,
  $ch,
  Hch,
  Wch,
  Gch,
  jch,
  Vch,
  qch,
  zch,
  Kch,
  Ych,
  Xch,
  Zch,
  Qch,
  Jch,
  Dbo,
  elh,
  tlh,
  _7e = W({
    "agent_service_pb.js"() {
      "use strict";

      I(), yi(), Md(), Dq(), att(), uZ(), eQd(), IVt = S.makeEnum("agent.v1.LocalPromptQualityInvocationStatus", [{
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
      }]), wch = S.makeEnum("agent.v1.LocalAgentMailboxGapReason", [{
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
      }]), Cch = S.makeEnum("agent.v1.LocalAgentMailboxEndedReason", [{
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
      }]), dbo = S.makeMessageType("agent.v1.ClientHeartbeat", []), Tch = S.makeMessageType("agent.v1.PrewarmRequest", () => [{
        no: 1,
        name: "model_details",
        kind: "message",
        T: vhe
      }, {
        no: 9,
        name: "requested_model",
        kind: "message",
        T: LM,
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
        T: ig
      }, {
        no: 4,
        name: "mcp_tools",
        kind: "message",
        T: tGi
      }, {
        no: 5,
        name: "mcp_file_system_options",
        kind: "message",
        T: vGt,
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
        T: LM,
        repeated: !0
      }, {
        no: 15,
        name: "selected_subagent_model_details",
        kind: "message",
        T: vhe,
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
        T: Peo,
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
        T: FGt,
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
        T: a2n,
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
      }]), ZLe = S.makeMessageType("agent.v1.AgentClientMessage", () => [{
        no: 1,
        name: "run_request",
        kind: "message",
        T: Leo,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_client_message",
        kind: "message",
        T: cTe,
        oneof: "message"
      }, {
        no: 5,
        name: "exec_client_control_message",
        kind: "message",
        T: Ioe,
        oneof: "message"
      }, {
        no: 3,
        name: "kv_client_message",
        kind: "message",
        T: Xjt,
        oneof: "message"
      }, {
        no: 4,
        name: "conversation_action",
        kind: "message",
        T: T1,
        oneof: "message"
      }, {
        no: 6,
        name: "interaction_response",
        kind: "message",
        T: qD,
        oneof: "message"
      }, {
        no: 7,
        name: "client_heartbeat",
        kind: "message",
        T: dbo,
        oneof: "message"
      }, {
        no: 8,
        name: "prewarm_request",
        kind: "message",
        T: Tch,
        oneof: "message"
      }]), Ech = S.makeMessageType("agent.v1.TtftBreakdown", () => [{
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
      }]), BG = S.makeMessageType("agent.v1.AgentServerMessage", () => [{
        no: 1,
        name: "interaction_update",
        kind: "message",
        T: dy,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_server_message",
        kind: "message",
        T: wte,
        oneof: "message"
      }, {
        no: 5,
        name: "exec_server_control_message",
        kind: "message",
        T: ZGt,
        oneof: "message"
      }, {
        no: 3,
        name: "conversation_checkpoint_update",
        kind: "message",
        T: ig,
        oneof: "message"
      }, {
        no: 4,
        name: "kv_server_message",
        kind: "message",
        T: JZd,
        oneof: "message"
      }, {
        no: 7,
        name: "interaction_query",
        kind: "message",
        T: Hwt,
        oneof: "message"
      }, {
        no: 8,
        name: "ttft_breakdown",
        kind: "message",
        T: Ech
      }]), hbo = S.makeMessageType("agent.v1.NameAgentRequest", () => [{
        no: 1,
        name: "user_message",
        kind: "scalar",
        T: 9
      }]), pbo = S.makeMessageType("agent.v1.NameAgentResponse", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), mbo = S.makeMessageType("agent.v1.UpdateConversationMetadataRequest", () => [{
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
      }]), Ich = S.makeMessageType("agent.v1.UpdateConversationMetadataResponse", []), gbo = S.makeMessageType("agent.v1.GetPromptContextUsageRequest", () => [{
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
      }]), xch = S.makeMessageType("agent.v1.GetPromptContextUsageResponse", () => [{
        no: 2,
        name: "unavailable_blob_count",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "tree",
        kind: "message",
        T: HGi
      }]), fbo = S.makeMessageType("agent.v1.CreateTranscriptOverviewRequest", () => [{
        no: 1,
        name: "formatted_conversation",
        kind: "scalar",
        T: 9
      }]), Ach = S.makeMessageType("agent.v1.CreateTranscriptOverviewResponse", () => [{
        no: 1,
        name: "overview",
        kind: "scalar",
        T: 9
      }]), vbo = S.makeMessageType("agent.v1.GetUsableModelsRequest", () => [{
        no: 1,
        name: "custom_model_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), _bo = S.makeMessageType("agent.v1.GetUsableModelsResponse", () => [{
        no: 1,
        name: "models",
        kind: "message",
        T: vhe,
        repeated: !0
      }]), bbo = S.makeMessageType("agent.v1.GetDefaultModelForCliRequest", []), ybo = S.makeMessageType("agent.v1.GetDefaultModelForCliResponse", () => [{
        no: 1,
        name: "model",
        kind: "message",
        T: vhe
      }]), Rch = S.makeMessageType("agent.v1.GetAllowedModelIntentsRequest", []), Mch = S.makeMessageType("agent.v1.GetAllowedModelIntentsResponse", () => [{
        no: 1,
        name: "model_intents",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Sbo = S.makeMessageType("agent.v1.IdeEditorsStateFile", () => [{
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_currently_focused",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 4,
        name: "current_line_number",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "current_line_text",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "line_count",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), kbo = S.makeMessageType("agent.v1.IdeEditorsStateLite", () => [{
        no: 1,
        name: "recently_viewed_files",
        kind: "message",
        T: Sbo,
        repeated: !0
      }]), wbo = S.makeMessageType("agent.v1.BlobEntry", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
      }]), Cbo = S.makeMessageType("agent.v1.UploadConversationBlobsRequest", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "blobs",
        kind: "message",
        T: wbo,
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
      }]), Dch = S.makeMessageType("agent.v1.UploadConversationBlobsResponse", []), Tbo = S.makeMessageType("agent.v1.LocalPromptQualityInvocation", () => [{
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
        T: S.getEnumType(IVt)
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
      }]), Ebo = S.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityRequest", () => [{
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
        T: Tbo,
        repeated: !0
      }, {
        no: 6,
        name: "terminal_status",
        kind: "enum",
        T: S.getEnumType(IVt)
      }, {
        no: 7,
        name: "created_at",
        kind: "scalar",
        T: 9
      }]), Pch = S.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityResponse", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "primary_invocation_id",
        kind: "scalar",
        T: 9
      }]), Ibo = S.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaRequest", () => [{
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
      }]), Lch = S.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaResponse", () => [{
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
      }]), xbo = S.makeMessageType("agent.v1.NotifyConversationCloneRequest", () => [{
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
      }]), Nch = S.makeMessageType("agent.v1.NotifyConversationCloneResponse", []), Och = S.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerRequest", () => [{
        no: 1,
        name: "current_model",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "max_mode",
        kind: "scalar",
        T: 8
      }]), Fch = S.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerResponse", () => [{
        no: 1,
        name: "nudge",
        kind: "message",
        T: Bch,
        opt: !0
      }]), Abo = S.makeMessageType("agent.v1.NudgeBumpVariant", () => [{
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
      }]), Rbo = S.makeMessageType("agent.v1.NudgeAskVariant", () => [{
        no: 1,
        name: "popup_message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "accept_label",
        kind: "scalar",
        T: 9
      }]), Mbo = S.makeMessageType("agent.v1.NudgeSilentSwitchVariant", []), Bch = S.makeMessageType("agent.v1.NewChatNudge", () => [{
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
        T: Abo,
        oneof: "variant"
      }, {
        no: 5,
        name: "ask",
        kind: "message",
        T: Rbo,
        oneof: "variant"
      }, {
        no: 6,
        name: "silent_switch",
        kind: "message",
        T: Mbo,
        oneof: "variant"
      }]), Uch = S.makeMessageType("agent.v1.ListLocalSubscriptionToolsRequest", []), $ch = S.makeMessageType("agent.v1.LocalSubscriptionToolDefinition", () => [{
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
      }]), Hch = S.makeMessageType("agent.v1.ListLocalSubscriptionToolsResponse", () => [{
        no: 1,
        name: "tools",
        kind: "message",
        T: $ch,
        repeated: !0
      }]), Wch = S.makeMessageType("agent.v1.CallLocalSubscriptionToolRequest", () => [{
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
      }]), Gch = S.makeMessageType("agent.v1.CallLocalSubscriptionToolResponse", () => [{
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
      }]), jch = S.makeMessageType("agent.v1.SubscriptionDeliveryEntry", () => [{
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
      }]), Vch = S.makeMessageType("agent.v1.SubscriptionRemovedEntry", () => [{
        no: 1,
        name: "subscription_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "inbox_rel_path",
        kind: "scalar",
        T: 9
      }]), qch = S.makeMessageType("agent.v1.LocalAgentMailboxEntry", () => [{
        no: 1,
        name: "local_agent_mailbox_entry_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "subscription_delivery",
        kind: "message",
        T: jch,
        oneof: "payload"
      }, {
        no: 3,
        name: "subscription_removed",
        kind: "message",
        T: Vch,
        oneof: "payload"
      }]), zch = S.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest", () => [{
        no: 1,
        name: "conversations",
        kind: "message",
        T: Kch,
        repeated: !0
      }]), Kch = S.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest.ConversationCursor", () => [{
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
      }), Ych = S.makeMessageType("agent.v1.LocalAgentMailboxDelivery", () => [{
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
        T: qch
      }]), Xch = S.makeMessageType("agent.v1.LocalAgentMailboxGap", () => [{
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
        T: S.getEnumType(wch)
      }]), Zch = S.makeMessageType("agent.v1.LocalAgentMailboxEnded", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "enum",
        T: S.getEnumType(Cch)
      }]), Qch = S.makeMessageType("agent.v1.StreamLocalAgentMailboxHeartbeat", []), Jch = S.makeMessageType("agent.v1.StreamLocalAgentMailboxResponse", () => [{
        no: 1,
        name: "delivery",
        kind: "message",
        T: Ych,
        oneof: "message"
      }, {
        no: 2,
        name: "heartbeat",
        kind: "message",
        T: Qch,
        oneof: "message"
      }, {
        no: 3,
        name: "gap",
        kind: "message",
        T: Xch,
        oneof: "message"
      }, {
        no: 4,
        name: "ended",
        kind: "message",
        T: Zch,
        oneof: "message"
      }]), Dbo = S.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerRequest", () => [{
        no: 1,
        name: "current_model",
        kind: "message",
        T: LM
      }, {
        no: 2,
        name: "model_nudges_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), elh = S.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerResponse", () => [{
        no: 1,
        name: "nudge",
        kind: "message",
        T: tlh,
        opt: !0
      }]), tlh = S.makeMessageType("agent.v1.NewChatNudgeV2", () => [{
        no: 1,
        name: "nudge_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "target_model",
        kind: "message",
        T: LM
      }, {
        no: 3,
        name: "experiment_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "bump",
        kind: "message",
        T: Abo,
        oneof: "variant"
      }, {
        no: 5,
        name: "ask",
        kind: "message",
        T: Rbo,
        oneof: "variant"
      }, {
        no: 6,
        name: "silent_switch",
        kind: "message",
        T: Mbo,
        oneof: "variant"
      }]);
    }
  }),
  $i_ = W({
    "universal-fetch.js"() {
      "use strict";

      I();
    }
  }),
  Hi_ = W({
    "index.js"() {
      I(), XFn(), zeh(), $i_(), Veh(), ZFn(), zFn(), ueh(), qFn(), int(), YFn(), nYi(), JKi(), QFn(), JFn();
    }
  });
function Wi_(e) {
  if (e.details?.additionalInfo[EXi] === void 0) return e;
  const t = e.clone();
  return t.details !== void 0 && (delete t.details.additionalInfo[EXi], t.details.equals(new KXe()) && (t.details = void 0)), t;
}
function nlh(e) {
  const t = e?.details?.additionalInfo[EXi];
  if (t !== void 0) try {
    const n = ilh.safeParse(JSON.parse(t));
    return n.success ? n.data : void 0;
  } catch {
    return;
  }
}
var EXi,
  ilh,
  rlh = W({
    "relayed-attempt-failure.ts"() {
      "use strict";

      I(), Su(), PM(), EXi = "relayedAttemptFailure", ilh = Pe.object({
        transport: Pe.boolean(),
        stallAborted: Pe.boolean(),
        errorName: Pe.string(),
        connectCode: Pe.number().optional(),
        connectCodeName: Pe.string().optional(),
        connectCause: Pe.object({
          code: Pe.union([Pe.string(), Pe.number()]).optional(),
          name: Pe.string().optional()
        }).optional(),
        transportFailureKind: Pe.string().optional(),
        loop: Pe.string().optional(),
        transportMode: Pe.string().optional()
      });
    }
  });
function Pbo(e, t = {}) {
  const {
    requestId: n
  } = t;
  if (e instanceof Foe) return e;
  if (L3n(e)) return Gi_(e, n);
  const i = vKv(e);
  if (i !== void 0) return new nH(i.message, {
    cause: e instanceof Error ? e : void 0,
    requestId: n,
    displayInfo: {
      title: "Conversation data missing",
      detail: i.message,
      isRetryable: !1
    }
  });
  const r = Ki_(e);
  if (r !== void 0) return new nH(r.message, {
    cause: e instanceof Error ? e : void 0,
    requestId: n,
    displayInfo: {
      title: "Context summarization failed",
      detail: r.message,
      isRetryable: !1
    }
  });
  if (Yi_(e)) return new nH(jbo, {
    cause: e instanceof Error ? e : void 0,
    requestId: n,
    displayInfo: {
      title: "Out of disk space",
      detail: jbo,
      isRetryable: !1
    }
  });
  if (e instanceof Error) {
    if (e.name === "AbortError") return new vb(e.message, {
      cause: e,
      requestId: n
    });
    if (e.name === Gbo) return new HM(e.message, {
      cause: e,
      requestId: n,
      isTransport: !0
    });
    if (xVt(e)) return new HM(e.message, {
      cause: e,
      requestId: n
    });
  }
  const s = e instanceof Error ? e.message : String(e);
  return new HM(s, {
    cause: e instanceof Error ? e : void 0,
    requestId: n
  });
}
function L3n(e) {
  if (e === null || typeof e != "object" || !("code" in e) || !("name" in e)) return !1;
  if (e.name === "ConnectError") return !0;
  const t = e;
  return typeof t.rawMessage == "string" && Array.isArray(t.details) && typeof t.findDetails == "function";
}
function Gi_(e, t) {
  const n = olh(e),
    i = n.code,
    r = Lbo(e),
    s = r === void 0 ? void 0 : Wi_(r),
    o = {
      title: s?.details?.title,
      detail: s?.details?.detail,
      isRetryable: s?.details?.isRetryable,
      connectCode: i,
      errorCode: s?.error,
      inferenceRequestErrorType: alh(n, Wbo) ?? alh(e, Wbo),
      errorDetails: s
    },
    a = {
      cause: e,
      requestId: t,
      displayInfo: o,
      ...(nlh(r)?.transport === !0 ? {
        isTransport: !0
      } : {})
    };
  if (i === ps.Canceled || i === ps.Aborted) return xVt(e) ? new HM(e.message, a) : new vb(e.message, a);
  if (s?.error !== void 0) {
    const l = s.error;
    if (Ubo.has(l)) return new vb(b7e(e, s), a);
    const u = s.details?.analyticsMetadata?.actionRequired;
    if (u !== void 0 && u !== "") return new xbe(b7e(e, s), u, a);
    if (glh.has(l)) return new xbe(b7e(e, s), "login", a);
    if (flh.has(l)) return new xbe(b7e(e, s), "upgrade", a);
    if (vlh.has(l)) return new xbe(b7e(e, s), "payment", a);
    if (_lh.has(l)) return new xbe(b7e(e, s), "config", a);
    if (blh.has(l) && s.details?.isRetryable !== !0) return new nH(b7e(e, s), a);
    if (s.details?.isRetryable === !1) return new nH(b7e(e, s), a);
  }
  if (i === ps.Unauthenticated) return new xbe(e.message, "login", {
    ...a,
    displayInfo: slh(o, "Sign in required", n)
  });
  const c = ylh.get(i);
  return c !== void 0 && s?.details?.isRetryable !== !0 && !xVt(e) ? new nH(b7e(e, s), {
    ...a,
    displayInfo: slh(o, c, n)
  }) : new HM(e.message, a);
}
function slh(e, t, n) {
  return {
    ...e,
    title: e.title || t,
    detail: e.detail || zi_(n),
    isRetryable: e.isRetryable ?? !1
  };
}
function olh(e) {
  let t = e;
  for (let n = 0; n < 10 && t.code === ps.Unknown; n++) {
    const i = t.cause;
    if (!L3n(i)) break;
    t = i;
  }
  return t;
}
function Lbo(e) {
  let t = e;
  for (let n = 0; n < 10 && L3n(t); n++) {
    try {
      const i = t.findDetails?.(Mb);
      if (i !== void 0 && i.length > 0) return i[0];
    } catch {}
    t = t.cause;
  }
}
function alh(e, t) {
  const n = e.metadata;
  if (!(n === null || typeof n != "object" || typeof n.get != "function")) return n.get(t) ?? void 0;
}
function Nbo(e) {
  let t = e;
  for (let n = 0; n < 10 && typeof t == "object" && t !== null; n++) {
    if (L3n(t)) return t;
    t = "cause" in t ? t.cause : void 0;
  }
}
function clh(e) {
  const t = Nbo(e);
  return t === void 0 ? void 0 : olh(t);
}
function ji_(e) {
  return clh(e)?.code;
}
function Vi_(e) {
  const t = Nbo(e);
  return t === void 0 ? void 0 : nlh(Lbo(t));
}
function qi_(e) {
  const t = Nbo(e);
  return t === void 0 ? void 0 : Lbo(t)?.error;
}
function zi_(e) {
  const t = e.rawMessage;
  return typeof t == "string" ? t : e.message.replace(/^\[[a-z_]+\] /, "");
}
function b7e(e, t) {
  if (t?.details) {
    const {
      title: n,
      detail: i
    } = t.details;
    return n && i ? `${n} ${i}` : n || i || e.message;
  }
  return e.message;
}
function Ki_(e) {
  const t = new Set();
  let n = e;
  for (; n instanceof Error && !t.has(n);) {
    if (n.name === klh) return n;
    t.add(n), n = n.cause;
  }
}
function Yi_(e) {
  const t = new Set();
  let n = e;
  for (; n instanceof Error && !t.has(n);) {
    const {
      code: i,
      errcode: r
    } = n;
    if (i === "ENOSPC" || i === "ERR_SQLITE_ERROR" && typeof r == "number" && (r & 255) === wlh) return !0;
    t.add(n), n = n.cause;
  }
  return !1;
}
function xVt(e) {
  const t = new Set();
  let n = e;
  for (; n instanceof Error && !t.has(n);) {
    t.add(n);
    const i = `${n.name}: ${n.message}`;
    if (IXi.some(s => i.includes(s)) || Hbo.test(i)) return !0;
    const r = n.code;
    if (typeof r == "string" && (IXi.some(s => r.includes(s)) || $bo.has(r))) return !0;
    n = n.cause;
  }
  return !1;
}
function llh(e) {
  return IXi.some(t => e.includes(t)) || Hbo.test(e);
}
function Xi_(e) {
  return e.isTransport === !0 ? !0 : e.cause instanceof Error ? xVt(e.cause) : llh(e.message);
}
function Zi_(e) {
  const t = e instanceof Foe ? e : Pbo(e);
  return t instanceof HM && Xi_(t);
}
function ulh(e) {
  return e instanceof Foe && e.cause instanceof Error ? xVt(e.cause) : e instanceof Error ? xVt(e) : typeof e == "string" && llh(e);
}
function dlh(e) {
  return e !== void 0 && e > 0;
}
function Obo(e) {
  return e + 1;
}
function hlh(e) {
  return Object.defineProperty(e, "code", {
    value: "connection_stalled",
    enumerable: !0,
    configurable: !0
  }), e;
}
function Fbo(e) {
  const {
    cause: t,
    requestId: n,
    transportErrorRetries: i,
    connectCode: r
  } = e;
  return dlh(i) ? hlh(new HM("Connection stalled repeatedly", {
    cause: t,
    requestId: n,
    displayInfo: {
      title: "Connection stalled",
      detail: `The connection stalled ${Obo(i)} times. Please check your network connection and try again.`,
      isRetryable: !0,
      connectCode: r
    }
  })) : hlh(new HM("Connection stalled", {
    cause: t,
    requestId: n,
    displayInfo: {
      title: "Connection stalled",
      detail: "The connection stalled. Please try again.",
      isRetryable: !0,
      connectCode: r
    }
  }));
}
function Qi_(e) {
  const {
    cause: t,
    requestId: n,
    transportErrorRetries: i,
    connectCode: r
  } = e;
  return dlh(i) ? new HM("Connection failed repeatedly", {
    cause: t,
    requestId: n,
    displayInfo: {
      title: "Connection failed",
      detail: `The connection failed ${Obo(i)} times. Please check your network connection and try again.`,
      isRetryable: !0,
      connectCode: r
    }
  }) : new HM("Connection failed", {
    cause: t,
    requestId: n,
    displayInfo: {
      title: "Connection failed",
      detail: "The connection was interrupted. Please check your network connection and try again.",
      isRetryable: !0,
      connectCode: r
    }
  });
}
function Ji_(e) {
  const {
      classified: t,
      requestId: n,
      serverErrorRetries: i
    } = e,
    r = t.displayInfo;
  return new HM(t.message, {
    cause: t.cause,
    requestId: n,
    displayInfo: {
      ...r,
      title: r?.title || "Server error",
      detail: r?.detail || `The server failed ${Obo(i)} times. Please try again, or contact support if the issue persists.`,
      isRetryable: !0
    }
  });
}
function Bbo(e) {
  let t = e.cause;
  for (let n = 0; n < 10 && t !== void 0; n++) {
    if (t instanceof Error && t.name === "AbortError" || L3n(t) && (t.code === ps.Canceled || t.code === ps.Aborted)) return !0;
    t = t !== null && typeof t == "object" && "cause" in t ? t.cause : void 0;
  }
  return !1;
}
function er_(e) {
  const t = e.displayInfo?.errorCode;
  return t !== void 0 && Ubo.has(t);
}
function tr_(e) {
  const t = e.displayInfo?.inferenceRequestErrorType;
  return t === void 0 ? !1 : !Slh.some(n => n === t);
}