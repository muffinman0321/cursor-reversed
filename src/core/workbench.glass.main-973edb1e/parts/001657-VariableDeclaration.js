var Dis,
  btf,
  ytf,
  Stf,
  Nis = L({
    "common.ts"() {
      "use strict";

      E(), uie(), Ote(), qu(), Dis = t => String(t).replace(/[\r\n]/g, ""), btf = "x-inference-authentication-jwt", ytf = ["userMessageAction", "resumeAction"], Stf = async (t, e, n, i) => {
        const r = e.action.case;
        if (IMk(ytf, r)) {
          const s = e.action.value,
            a = await n.get(gPe).execute(t, new Utt({
              notesSessionId: i
            }));
          if (a.result.case !== "success" || a.result.value.requestContext === void 0) throw new Error(`Failed to compute request context: ${JSON.stringify(a.result.value?.toJson())}`);
          s.requestContext = a.result.value.requestContext;
        }
      };
    }
  }),
  _xn,
  tEi,
  bxn,
  zel,
  ktf,
  $qe,
  wtf,
  mJ,
  Vel,
  Kel,
  Yel,
  Ctf,
  Xel,
  Ttf,
  Qel,
  Etf,
  Zel,
  Jel,
  etl,
  ttl,
  Itf,
  xtf,
  ntl,
  itl,
  rtl,
  stl,
  Atf,
  otl,
  atl,
  Rtf,
  ltl,
  Ptf,
  ctl,
  Mtf,
  Dtf,
  Ntf,
  utl,
  dtl,
  htl,
  Ltf,
  ptl,
  Otf,
  Ftf,
  mtl,
  Btf,
  Utf,
  jtf,
  $tf,
  ftl,
  gtl,
  Htf,
  Wtf,
  Gtf,
  qtf,
  ztf,
  vtl,
  Vtf,
  Ktf,
  XFe = L({
    "agent_service_pb.js"() {
      "use strict";

      E(), hr(), Su(), pZ(), ryt(), Zse(), PKm(), _xn = x.makeEnum("agent.v1.LocalPromptQualityInvocationStatus", [{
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
      }]), tEi = x.makeEnum("agent.v1.LocalAgentMailboxGapReason", [{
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
      }]), bxn = x.makeEnum("agent.v1.LocalAgentMailboxEndedReason", [{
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
      }]), zel = x.makeMessageType("agent.v1.ClientHeartbeat", []), ktf = x.makeMessageType("agent.v1.PrewarmRequest", () => [{
        no: 1,
        name: "model_details",
        kind: "message",
        T: Cve
      }, {
        no: 9,
        name: "requested_model",
        kind: "message",
        T: mD,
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
        T: mg
      }, {
        no: 4,
        name: "mcp_tools",
        kind: "message",
        T: nTr
      }, {
        no: 5,
        name: "mcp_file_system_options",
        kind: "message",
        T: Lgn,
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
        T: mD,
        repeated: !0
      }, {
        no: 15,
        name: "selected_subagent_model_details",
        kind: "message",
        T: Cve,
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
        T: nHo,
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
        T: KBt,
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
        T: noi,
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
      }]), $qe = x.makeMessageType("agent.v1.AgentClientMessage", () => [{
        no: 1,
        name: "run_request",
        kind: "message",
        T: iHo,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_client_message",
        kind: "message",
        T: m6e,
        oneof: "message"
      }, {
        no: 5,
        name: "exec_client_control_message",
        kind: "message",
        T: Eve,
        oneof: "message"
      }, {
        no: 3,
        name: "kv_client_message",
        kind: "message",
        T: ZIn,
        oneof: "message"
      }, {
        no: 4,
        name: "conversation_action",
        kind: "message",
        T: FI,
        oneof: "message"
      }, {
        no: 6,
        name: "interaction_response",
        kind: "message",
        T: iO,
        oneof: "message"
      }, {
        no: 7,
        name: "client_heartbeat",
        kind: "message",
        T: zel,
        oneof: "message"
      }, {
        no: 8,
        name: "prewarm_request",
        kind: "message",
        T: ktf,
        oneof: "message"
      }]), wtf = x.makeMessageType("agent.v1.TtftBreakdown", () => [{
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
      }]), mJ = x.makeMessageType("agent.v1.AgentServerMessage", () => [{
        no: 1,
        name: "interaction_update",
        kind: "message",
        T: Ik,
        oneof: "message"
      }, {
        no: 2,
        name: "exec_server_message",
        kind: "message",
        T: Qde,
        oneof: "message"
      }, {
        no: 5,
        name: "exec_server_control_message",
        kind: "message",
        T: hvn,
        oneof: "message"
      }, {
        no: 3,
        name: "conversation_checkpoint_update",
        kind: "message",
        T: mg,
        oneof: "message"
      }, {
        no: 4,
        name: "kv_server_message",
        kind: "message",
        T: RKm,
        oneof: "message"
      }, {
        no: 7,
        name: "interaction_query",
        kind: "message",
        T: QBt,
        oneof: "message"
      }, {
        no: 8,
        name: "ttft_breakdown",
        kind: "message",
        T: wtf
      }]), Vel = x.makeMessageType("agent.v1.NameAgentRequest", () => [{
        no: 1,
        name: "user_message",
        kind: "scalar",
        T: 9
      }]), Kel = x.makeMessageType("agent.v1.NameAgentResponse", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), Yel = x.makeMessageType("agent.v1.UpdateConversationMetadataRequest", () => [{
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
      }]), Ctf = x.makeMessageType("agent.v1.UpdateConversationMetadataResponse", []), Xel = x.makeMessageType("agent.v1.GetPromptContextUsageRequest", () => [{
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
      }]), Ttf = x.makeMessageType("agent.v1.GetPromptContextUsageResponse", () => [{
        no: 2,
        name: "unavailable_blob_count",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "tree",
        kind: "message",
        T: GTr
      }]), Qel = x.makeMessageType("agent.v1.CreateTranscriptOverviewRequest", () => [{
        no: 1,
        name: "formatted_conversation",
        kind: "scalar",
        T: 9
      }]), Etf = x.makeMessageType("agent.v1.CreateTranscriptOverviewResponse", () => [{
        no: 1,
        name: "overview",
        kind: "scalar",
        T: 9
      }]), Zel = x.makeMessageType("agent.v1.GetUsableModelsRequest", () => [{
        no: 1,
        name: "custom_model_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Jel = x.makeMessageType("agent.v1.GetUsableModelsResponse", () => [{
        no: 1,
        name: "models",
        kind: "message",
        T: Cve,
        repeated: !0
      }]), etl = x.makeMessageType("agent.v1.GetDefaultModelForCliRequest", []), ttl = x.makeMessageType("agent.v1.GetDefaultModelForCliResponse", () => [{
        no: 1,
        name: "model",
        kind: "message",
        T: Cve
      }]), Itf = x.makeMessageType("agent.v1.GetAllowedModelIntentsRequest", []), xtf = x.makeMessageType("agent.v1.GetAllowedModelIntentsResponse", () => [{
        no: 1,
        name: "model_intents",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), ntl = x.makeMessageType("agent.v1.IdeEditorsStateFile", () => [{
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
      }]), itl = x.makeMessageType("agent.v1.IdeEditorsStateLite", () => [{
        no: 1,
        name: "recently_viewed_files",
        kind: "message",
        T: ntl,
        repeated: !0
      }]), rtl = x.makeMessageType("agent.v1.BlobEntry", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
      }]), stl = x.makeMessageType("agent.v1.UploadConversationBlobsRequest", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "blobs",
        kind: "message",
        T: rtl,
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
      }]), Atf = x.makeMessageType("agent.v1.UploadConversationBlobsResponse", []), otl = x.makeMessageType("agent.v1.LocalPromptQualityInvocation", () => [{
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
        T: x.getEnumType(_xn)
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
      }]), atl = x.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityRequest", () => [{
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
        T: otl,
        repeated: !0
      }, {
        no: 6,
        name: "terminal_status",
        kind: "enum",
        T: x.getEnumType(_xn)
      }, {
        no: 7,
        name: "created_at",
        kind: "scalar",
        T: 9
      }]), Rtf = x.makeMessageType("agent.v1.UploadLocalAgentRunToPromptQualityResponse", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "primary_invocation_id",
        kind: "scalar",
        T: 9
      }]), ltl = x.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaRequest", () => [{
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
      }]), Ptf = x.makeMessageType("agent.v1.GetSignedUrlForAttachedMediaResponse", () => [{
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
      }]), ctl = x.makeMessageType("agent.v1.NotifyConversationCloneRequest", () => [{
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
      }]), Mtf = x.makeMessageType("agent.v1.NotifyConversationCloneResponse", []), Dtf = x.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerRequest", () => [{
        no: 1,
        name: "current_model",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "max_mode",
        kind: "scalar",
        T: 8
      }]), Ntf = x.makeMessageType("agent.v1.GetNewChatNudgeLegacyModelPickerResponse", () => [{
        no: 1,
        name: "nudge",
        kind: "message",
        T: Ltf,
        opt: !0
      }]), utl = x.makeMessageType("agent.v1.NudgeBumpVariant", () => [{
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
      }]), dtl = x.makeMessageType("agent.v1.NudgeAskVariant", () => [{
        no: 1,
        name: "popup_message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "accept_label",
        kind: "scalar",
        T: 9
      }]), htl = x.makeMessageType("agent.v1.NudgeSilentSwitchVariant", []), Ltf = x.makeMessageType("agent.v1.NewChatNudge", () => [{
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
        T: utl,
        oneof: "variant"
      }, {
        no: 5,
        name: "ask",
        kind: "message",
        T: dtl,
        oneof: "variant"
      }, {
        no: 6,
        name: "silent_switch",
        kind: "message",
        T: htl,
        oneof: "variant"
      }]), ptl = x.makeMessageType("agent.v1.ListLocalSubscriptionToolsRequest", []), Otf = x.makeMessageType("agent.v1.LocalSubscriptionToolDefinition", () => [{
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
      }]), Ftf = x.makeMessageType("agent.v1.ListLocalSubscriptionToolsResponse", () => [{
        no: 1,
        name: "tools",
        kind: "message",
        T: Otf,
        repeated: !0
      }]), mtl = x.makeMessageType("agent.v1.CallLocalSubscriptionToolRequest", () => [{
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
      }]), Btf = x.makeMessageType("agent.v1.CallLocalSubscriptionToolResponse", () => [{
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
      }]), Utf = x.makeMessageType("agent.v1.SubscriptionDeliveryEntry", () => [{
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
      }]), jtf = x.makeMessageType("agent.v1.SubscriptionRemovedEntry", () => [{
        no: 1,
        name: "subscription_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "inbox_rel_path",
        kind: "scalar",
        T: 9
      }]), $tf = x.makeMessageType("agent.v1.LocalAgentMailboxEntry", () => [{
        no: 1,
        name: "local_agent_mailbox_entry_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "subscription_delivery",
        kind: "message",
        T: Utf,
        oneof: "payload"
      }, {
        no: 3,
        name: "subscription_removed",
        kind: "message",
        T: jtf,
        oneof: "payload"
      }]), ftl = x.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest", () => [{
        no: 1,
        name: "conversations",
        kind: "message",
        T: gtl,
        repeated: !0
      }]), gtl = x.makeMessageType("agent.v1.StreamLocalAgentMailboxRequest.ConversationCursor", () => [{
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
      }), Htf = x.makeMessageType("agent.v1.LocalAgentMailboxDelivery", () => [{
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
        T: $tf
      }]), Wtf = x.makeMessageType("agent.v1.LocalAgentMailboxGap", () => [{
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
        T: x.getEnumType(tEi)
      }]), Gtf = x.makeMessageType("agent.v1.LocalAgentMailboxEnded", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "enum",
        T: x.getEnumType(bxn)
      }]), qtf = x.makeMessageType("agent.v1.StreamLocalAgentMailboxHeartbeat", []), ztf = x.makeMessageType("agent.v1.StreamLocalAgentMailboxResponse", () => [{
        no: 1,
        name: "delivery",
        kind: "message",
        T: Htf,
        oneof: "message"
      }, {
        no: 2,
        name: "heartbeat",
        kind: "message",
        T: qtf,
        oneof: "message"
      }, {
        no: 3,
        name: "gap",
        kind: "message",
        T: Wtf,
        oneof: "message"
      }, {
        no: 4,
        name: "ended",
        kind: "message",
        T: Gtf,
        oneof: "message"
      }]), vtl = x.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerRequest", () => [{
        no: 1,
        name: "current_model",
        kind: "message",
        T: mD
      }, {
        no: 2,
        name: "model_nudges_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), Vtf = x.makeMessageType("agent.v1.GetNewChatNudgeParameterizedModelPickerResponse", () => [{
        no: 1,
        name: "nudge",
        kind: "message",
        T: Ktf,
        opt: !0
      }]), Ktf = x.makeMessageType("agent.v1.NewChatNudgeV2", () => [{
        no: 1,
        name: "nudge_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "target_model",
        kind: "message",
        T: mD
      }, {
        no: 3,
        name: "experiment_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "bump",
        kind: "message",
        T: utl,
        oneof: "variant"
      }, {
        no: 5,
        name: "ask",
        kind: "message",
        T: dtl,
        oneof: "variant"
      }, {
        no: 6,
        name: "silent_switch",
        kind: "message",
        T: htl,
        oneof: "variant"
      }]);
    }
  }),
  xMk = L({
    "universal-fetch.js"() {
      "use strict";

      E();
    }
  }),
  _tl = L({
    "index.js"() {
      "use strict";

      E(), xTi(), xQm(), xMk(), EQm(), ATi(), ETi(), qXm(), TTi(), gTt(), ITi(), Hns(), Uns(), RTi(), PTi();
    }
  });
function AMk(t) {
  if (t.details?.additionalInfo[Lis] === void 0) return t;
  const e = t.clone();
  return e.details !== void 0 && (delete e.details.additionalInfo[Lis], e.details.equals(new O$e()) && (e.details = void 0)), e;
}
function Ytf(t) {
  const e = t?.details?.additionalInfo[Lis];
  if (e !== void 0) try {
    const n = Xtf.safeParse(JSON.parse(e));
    return n.success ? n.data : void 0;
  } catch {
    return;
  }
}
var Lis,
  Xtf,
  Qtf = L({
    "relayed-attempt-failure.ts"() {
      "use strict";

      E(), qu(), Ng(), Lis = "relayedAttemptFailure", Xtf = Ge.object({
        transport: Ge.boolean(),
        stallAborted: Ge.boolean(),
        errorName: Ge.string(),
        connectCode: Ge.number().optional(),
        connectCodeName: Ge.string().optional(),
        connectCause: Ge.object({
          code: Ge.union([Ge.string(), Ge.number()]).optional(),
          name: Ge.string().optional()
        }).optional(),
        transportFailureKind: Ge.string().optional(),
        loop: Ge.string().optional(),
        transportMode: Ge.string().optional()
      });
    }
  });
function btl(t, e = {}) {
  const {
    requestId: n
  } = e;
  if (t instanceof Tpe) return t;
  if (nEi(t)) return RMk(t, n);
  const i = _Tk(t);
  if (i !== void 0) return new mX(i.message, {
    cause: t instanceof Error ? t : void 0,
    requestId: n,
    displayInfo: {
      title: "Conversation data missing",
      detail: i.message,
      isRetryable: !1
    }
  });
  const r = LMk(t);
  if (r !== void 0) return new mX(r.message, {
    cause: t instanceof Error ? t : void 0,
    requestId: n,
    displayInfo: {
      title: "Context summarization failed",
      detail: r.message,
      isRetryable: !1
    }
  });
  if (OMk(t)) return new mX(Rtl, {
    cause: t instanceof Error ? t : void 0,
    requestId: n,
    displayInfo: {
      title: "Out of disk space",
      detail: Rtl,
      isRetryable: !1
    }
  });
  if (t instanceof Error) {
    if (t.name === "AbortError") return new IS(t.message, {
      cause: t,
      requestId: n
    });
    if (t.name === Atl) return new uL(t.message, {
      cause: t,
      requestId: n,
      isTransport: !0
    });
    if (yxn(t)) return new uL(t.message, {
      cause: t,
      requestId: n
    });
  }
  const s = t instanceof Error ? t.message : String(t);
  return new uL(s, {
    cause: t instanceof Error ? t : void 0,
    requestId: n
  });
}
function nEi(t) {
  if (t === null || typeof t != "object" || !("code" in t) || !("name" in t)) return !1;
  if (t.name === "ConnectError") return !0;
  const e = t;
  return typeof e.rawMessage == "string" && Array.isArray(e.details) && typeof e.findDetails == "function";
}
function RMk(t, e) {
  const n = Jtf(t),
    i = n.code,
    r = ytl(t),
    s = r === void 0 ? void 0 : AMk(r),
    o = {
      title: s?.details?.title,
      detail: s?.details?.detail,
      isRetryable: s?.details?.isRetryable,
      connectCode: i,
      errorCode: s?.error,
      inferenceRequestErrorType: enf(n, xtl) ?? enf(t, xtl),
      errorDetails: s
    },
    a = {
      cause: t,
      requestId: e,
      displayInfo: o,
      ...(Ytf(r)?.transport === !0 ? {
        isTransport: !0
      } : {})
    };
  if (i === tr.Canceled || i === tr.Aborted) return yxn(t) ? new uL(t.message, a) : new IS(t.message, a);
  if (s?.error !== void 0) {
    const c = s.error;
    if (Ttl.has(c)) return new IS(fat(t, s), a);
    const u = s.details?.analyticsMetadata?.actionRequired;
    if (u !== void 0 && u !== "") return new vPe(fat(t, s), u, a);
    if (lnf.has(c)) return new vPe(fat(t, s), "login", a);
    if (cnf.has(c)) return new vPe(fat(t, s), "upgrade", a);
    if (unf.has(c)) return new vPe(fat(t, s), "payment", a);
    if (dnf.has(c)) return new vPe(fat(t, s), "config", a);
    if (hnf.has(c) && s.details?.isRetryable !== !0) return new mX(fat(t, s), a);
    if (s.details?.isRetryable === !1) return new mX(fat(t, s), a);
  }
  if (i === tr.Unauthenticated) return new vPe(t.message, "login", {
    ...a,
    displayInfo: Ztf(o, "Sign in required", n)
  });
  const l = pnf.get(i);
  return l !== void 0 && s?.details?.isRetryable !== !0 && !yxn(t) ? new mX(fat(t, s), {
    ...a,
    displayInfo: Ztf(o, l, n)
  }) : new uL(t.message, a);
}
function Ztf(t, e, n) {
  return {
    ...t,
    title: t.title || e,
    detail: t.detail || NMk(n),
    isRetryable: t.isRetryable ?? !1
  };
}
function Jtf(t) {
  let e = t;
  for (let n = 0; n < 10 && e.code === tr.Unknown; n++) {
    const i = e.cause;
    if (!nEi(i)) break;
    e = i;
  }
  return e;
}
function ytl(t) {
  let e = t;
  for (let n = 0; n < 10 && nEi(e); n++) {
    try {
      const i = e.findDetails?.(Mb);
      if (i !== void 0 && i.length > 0) return i[0];
    } catch {}
    e = e.cause;
  }
}
function enf(t, e) {
  const n = t.metadata;
  if (!(n === null || typeof n != "object" || typeof n.get != "function")) return n.get(e) ?? void 0;
}
function Stl(t) {
  let e = t;
  for (let n = 0; n < 10 && typeof e == "object" && e !== null; n++) {
    if (nEi(e)) return e;
    e = "cause" in e ? e.cause : void 0;
  }
}
function tnf(t) {
  const e = Stl(t);
  return e === void 0 ? void 0 : Jtf(e);
}
function PMk(t) {
  return tnf(t)?.code;
}
function MMk(t) {
  const e = Stl(t);
  return e === void 0 ? void 0 : Ytf(ytl(e));
}
function DMk(t) {
  const e = Stl(t);
  return e === void 0 ? void 0 : ytl(e)?.error;
}
function NMk(t) {
  const e = t.rawMessage;
  return typeof e == "string" ? e : t.message.replace(/^\[[a-z_]+\] /, "");
}
function fat(t, e) {
  if (e?.details) {
    const {
      title: n,
      detail: i
    } = e.details;
    return n && i ? `${n} ${i}` : n || i || t.message;
  }
  return t.message;
}
function LMk(t) {
  const e = new Set();
  let n = t;
  for (; n instanceof Error && !e.has(n);) {
    if (n.name === fnf) return n;
    e.add(n), n = n.cause;
  }
}
function OMk(t) {
  const e = new Set();
  let n = t;
  for (; n instanceof Error && !e.has(n);) {
    const {
      code: i,
      errcode: r
    } = n;
    if (i === "ENOSPC" || i === "ERR_SQLITE_ERROR" && typeof r == "number" && (r & 255) === gnf) return !0;
    e.add(n), n = n.cause;
  }
  return !1;
}
function yxn(t) {
  const e = new Set();
  let n = t;
  for (; n instanceof Error && !e.has(n);) {
    e.add(n);
    const i = `${n.name}: ${n.message}`;
    if (Ois.some(s => i.includes(s)) || Itl.test(i)) return !0;
    const r = n.code;
    if (typeof r == "string" && (Ois.some(s => r.includes(s)) || Etl.has(r))) return !0;
    n = n.cause;
  }
  return !1;
}
function nnf(t) {
  return Ois.some(e => t.includes(e)) || Itl.test(t);
}
function FMk(t) {
  return t.isTransport === !0 ? !0 : t.cause instanceof Error ? yxn(t.cause) : nnf(t.message);
}
function BMk(t) {
  const e = t instanceof Tpe ? t : btl(t);
  return e instanceof uL && FMk(e);
}
function inf(t) {
  return t instanceof Tpe && t.cause instanceof Error ? yxn(t.cause) : t instanceof Error ? yxn(t) : typeof t == "string" && nnf(t);
}
function rnf(t) {
  return t !== void 0 && t > 0;
}
function ktl(t) {
  return t + 1;
}
function snf(t) {
  return Object.defineProperty(t, "code", {
    value: "connection_stalled",
    enumerable: !0,
    configurable: !0
  }), t;
}
function wtl(t) {
  const {
    cause: e,
    requestId: n,
    transportErrorRetries: i,
    connectCode: r
  } = t;
  return rnf(i) ? snf(new uL("Connection stalled repeatedly", {
    cause: e,
    requestId: n,
    displayInfo: {
      title: "Connection stalled",
      detail: `The connection stalled ${ktl(i)} times. Please check your network connection and try again.`,
      isRetryable: !0,
      connectCode: r
    }
  })) : snf(new uL("Connection stalled", {
    cause: e,
    requestId: n,
    displayInfo: {
      title: "Connection stalled",
      detail: "The connection stalled. Please try again.",
      isRetryable: !0,
      connectCode: r
    }
  }));
}
function UMk(t) {
  const {
    cause: e,
    requestId: n,
    transportErrorRetries: i,
    connectCode: r
  } = t;
  return rnf(i) ? new uL("Connection failed repeatedly", {
    cause: e,
    requestId: n,
    displayInfo: {
      title: "Connection failed",
      detail: `The connection failed ${ktl(i)} times. Please check your network connection and try again.`,
      isRetryable: !0,
      connectCode: r
    }
  }) : new uL("Connection failed", {
    cause: e,
    requestId: n,
    displayInfo: {
      title: "Connection failed",
      detail: "The connection was interrupted. Please check your network connection and try again.",
      isRetryable: !0,
      connectCode: r
    }
  });
}
function jMk(t) {
  const {
      classified: e,
      requestId: n,
      serverErrorRetries: i
    } = t,
    r = e.displayInfo;
  return new uL(e.message, {
    cause: e.cause,
    requestId: n,
    displayInfo: {
      ...r,
      title: r?.title || "Server error",
      detail: r?.detail || `The server failed ${ktl(i)} times. Please try again, or contact support if the issue persists.`,
      isRetryable: !0
    }
  });
}
function Ctl(t) {
  let e = t.cause;
  for (let n = 0; n < 10 && e !== void 0; n++) {
    if (e instanceof Error && e.name === "AbortError" || nEi(e) && (e.code === tr.Canceled || e.code === tr.Aborted)) return !0;
    e = e !== null && typeof e == "object" && "cause" in e ? e.cause : void 0;
  }
  return !1;
}
function $Mk(t) {
  const e = t.displayInfo?.errorCode;
  return e !== void 0 && Ttl.has(e);
}
function HMk(t) {
  const e = t.displayInfo?.inferenceRequestErrorType;
  return e === void 0 ? !1 : !mnf.some(n => n === e);
}