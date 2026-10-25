const AddAsyncFollowupBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddAsyncFollowupBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "followup",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "rich_followup",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "synchronous",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "followup_message",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage
    }, {
      no: 6,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails,
      opt: true
    }, {
      no: 15,
      name: "requested_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_9__.RequestedModel,
      opt: true
    }, {
      no: 7,
      name: "followup_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      opt: true
    }, {
      no: 8,
      name: "continue_rebase",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 9,
      name: "plan_followup_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PlanFollowupType),
      opt: true
    }, {
      no: 10,
      name: "followup_conversation_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction,
      opt: true
    }, {
      no: 11,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "time_budget_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 13,
      name: "time_budget_seconds",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 14,
      name: "followup_system_reminder",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "mcp_config_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 17,
      name: "requested_additional_store_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 18,
      name: "run_env_vars",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }, {
      no: 19,
      name: "store_mounts",
      kind: "message",
      T: _agent_store_pb_js__WEBPACK_IMPORTED_MODULE_15__.AgentStoreMount,
      repeated: true
    }, {
      no: 20,
      name: "resubmit_from_message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 22,
      name: "coalescing_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 23,
      name: "pr_head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 24,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }, {
      no: 25,
      name: "pr_agent_view",
      kind: "message",
      T: PrAgentView
    }, {
      no: 26,
      name: "open_interaction_settlements",
      kind: "message",
      T: OpenInteractionSettlement,
      repeated: true
    }]);

    /**
     * Response after adding followup context to a background composer
     *
     * @generated from message aiserver.v1.AddAsyncFollowupBackgroundComposerResponse
     */
    const AddAsyncFollowupBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddAsyncFollowupBackgroundComposerResponse", () => [{
      no: 1,
      name: "run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.InjectBackgroundComposerContextRequest
     */
    const InjectBackgroundComposerContextRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InjectBackgroundComposerContextRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "inject_context_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.InjectContextAction
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 4,
      name: "followup_message",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage
    }, {
      no: 5,
      name: "promote_followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.InjectBackgroundComposerContextResponse
     */
    const InjectBackgroundComposerContextResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InjectBackgroundComposerContextResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(InjectBackgroundComposerContextResponse_Outcome)
    }, {
      no: 2,
      name: "queued_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "fallback_reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Admission outcome for the client outbox:
     * - QUEUED: admitted into the active run; delivery/fallback resolves via
     *   the workflow.
     * - QUEUED_FOR_NEXT_TURN: the run already ended (late race); the payload
     *   was converted to an ordinary next-turn follow-up.
     * - REJECTED: not admitted (unsupported payload, feature unavailable).
     *
     * @generated from enum aiserver.v1.InjectBackgroundComposerContextResponse.Outcome
     */
    const InjectBackgroundComposerContextResponse_Outcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.InjectBackgroundComposerContextResponse.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_QUEUED",
      localName: "QUEUED"
    }, {
      no: 2,
      name: "OUTCOME_QUEUED_FOR_NEXT_TURN",
      localName: "QUEUED_FOR_NEXT_TURN"
    }, {
      no: 3,
      name: "OUTCOME_REJECTED",
      localName: "REJECTED"
    }]);

    /**
     * @generated from message aiserver.v1.SubmitInteractionResponseBackgroundComposerRequest
     */
    const SubmitInteractionResponseBackgroundComposerRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubmitInteractionResponseBackgroundComposerRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "interaction_response",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.InteractionResponse
    }, {
      no: 3,
      name: "ask_question_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "interaction_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SubmitInteractionResponseBackgroundComposerResponse
     */
    const SubmitInteractionResponseBackgroundComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubmitInteractionResponseBackgroundComposerResponse", () => [{
      no: 1,
      name: "resolution_outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome)
    }]);

    /**
     * Outcome of the RPC-boundary resolution. UNSPECIFIED is returned by servers
     * predating this field and by requests without ask_question_tool_call_id.
     * Signal acceptance is not application. SIGNAL_ENQUEUED only means the
     * signal was sent with a resolved query id. The workflow's own dedupe and
     * matching still decide application.
     * Clients must treat delivery as proven only by the streamed completed tool
     * call (or an applied state checkpoint), never by this ack alone.
     *
     * @generated from enum aiserver.v1.SubmitInteractionResponseBackgroundComposerResponse.ResolutionOutcome
     */
    const SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.SubmitInteractionResponseBackgroundComposerResponse.ResolutionOutcome", [{
      no: 0,
      name: "RESOLUTION_OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RESOLUTION_OUTCOME_SIGNAL_ENQUEUED",
      localName: "SIGNAL_ENQUEUED"
    }, {
      no: 2,
      name: "RESOLUTION_OUTCOME_NOT_PAUSED",
      localName: "NOT_PAUSED"
    }, {
      no: 3,
      name: "RESOLUTION_OUTCOME_QUERY_ID_SIGNAL_ENQUEUED",
      localName: "QUERY_ID_SIGNAL_ENQUEUED"
    }, {
      no: 4,
      name: "RESOLUTION_OUTCOME_ANSWER_ENQUEUED",
      localName: "ANSWER_ENQUEUED"
    }]);

    /**
     * @generated from message aiserver.v1.ListPendingFollowupsRequest
     */
    const ListPendingFollowupsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPendingFollowupsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.PendingFollowup
     */
    const PendingFollowup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingFollowup", () => [{
      no: 1,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "rich_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 6,
      name: "cursor_commands",
      kind: "message",
      T: _agent_v1_selected_context_pb_js__WEBPACK_IMPORTED_MODULE_22__.SelectedCursorCommand,
      repeated: true
    }, {
      no: 7,
      name: "cursor_commands_explicitly_set",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "past_chats",
      kind: "message",
      T: _agent_v1_selected_context_pb_js__WEBPACK_IMPORTED_MODULE_22__.SelectedPastChat,
      repeated: true
    }, {
      no: 9,
      name: "past_chats_explicitly_set",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "conversation_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction,
      opt: true
    }, {
      no: 11,
      name: "blob_data",
      kind: "message",
      T: _internapi_v1_blob_pb_js__WEBPACK_IMPORTED_MODULE_21__.BlobData,
      repeated: true
    }, {
      no: 12,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListPendingFollowupsResponse
     */
    const ListPendingFollowupsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListPendingFollowupsResponse", () => [{
      no: 1,
      name: "pending_followups",
      kind: "message",
      T: PendingFollowup,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdatePendingFollowupRequest
     */
    const UpdatePendingFollowupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePendingFollowupRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "updated_message",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage
    }, {
      no: 4,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.UpdatePendingFollowupResponse
     */
    const UpdatePendingFollowupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdatePendingFollowupResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeletePendingFollowupRequest
     */
    const DeletePendingFollowupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePendingFollowupRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.DeletePendingFollowupResponse
     */
    const DeletePendingFollowupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeletePendingFollowupResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ReorderPendingFollowupRequest
     */
    const ReorderPendingFollowupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReorderPendingFollowupRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "target_followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "insert_after",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.ReorderPendingFollowupResponse
     */
    const ReorderPendingFollowupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReorderPendingFollowupResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SubmitPendingFollowupNowRequest
     */
    const SubmitPendingFollowupNowRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubmitPendingFollowupNowRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.SubmitPendingFollowupNowResponse
     */
    const SubmitPendingFollowupNowResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SubmitPendingFollowupNowResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.MarkFollowupEditingRequest
     */
    const MarkFollowupEditingRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkFollowupEditingRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "editing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.MarkFollowupEditingResponse
     */
    const MarkFollowupEditingResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MarkFollowupEditingResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Request to start streaming for a followup background composer
     *
     * @generated from message aiserver.v1.StartSlackStreamingForFollowupRequest
     */
    const StartSlackStreamingForFollowupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSlackStreamingForFollowupRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response after starting streaming for a followup background composer
     *
     * @generated from message aiserver.v1.StartSlackStreamingForFollowupResponse
     */
    const StartSlackStreamingForFollowupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartSlackStreamingForFollowupResponse", []);

    /**
     * @generated from message aiserver.v1.StartGithubStreamingForFollowupRequest
     */
    const StartGithubStreamingForFollowupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartGithubStreamingForFollowupRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartGithubStreamingForFollowupResponse
     */
    const StartGithubStreamingForFollowupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartGithubStreamingForFollowupResponse", []);

    /**
     * @generated from message aiserver.v1.StartLinearStreamingForFollowupRequest
     */
    const StartLinearStreamingForFollowupRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartLinearStreamingForFollowupRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartLinearStreamingForFollowupResponse
     */
    const StartLinearStreamingForFollowupResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartLinearStreamingForFollowupResponse", []);

    /**
     * Add GetBackgroundComposerInfo messages after existing requests/responses
     *
     * @generated from message aiserver.v1.GetBackgroundComposerInfoRequest
     */
    const GetBackgroundComposerInfoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerInfoRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "include_diff",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "do_not_throw_if_setup_not_finished",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }, {
      no: 5,
      name: "descendant_prs_as_refs",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerTimingsRequest
     */
    const GetBackgroundComposerTimingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerTimingsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentTimingEvent
     */
    const CloudAgentTimingEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentTimingEvent", () => [{
      no: 1,
      name: "timestamp_ms",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 2,
      name: "event",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentTimingEventType)
    }, {
      no: 3,
      name: "turn_number",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UsedEnvironmentBuildInfo
     */
    const UsedEnvironmentBuildInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UsedEnvironmentBuildInfo", () => [{
      no: 1,
      name: "boot_info",
      kind: "message",
      T: _anyrun_v1_common_pb_js__WEBPACK_IMPORTED_MODULE_23__.EnvironmentBuildBootInfo,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DetailedBackgroundComposer
     */
    const DetailedBackgroundComposer = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DetailedBackgroundComposer", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: BackgroundComposer
    }, {
      no: 2,
      name: "starting_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "prompt",
      kind: "message",
      T: HeadlessAgenticComposerPrompt
    }, {
      no: 5,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }, {
      no: 6,
      name: "diff_since_start",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.GitDiff
    }, {
      no: 7,
      name: "start_error",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ErrorDetails
    }, {
      no: 8,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails
    }, {
      no: 9,
      name: "unread",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 10,
      name: "summary",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "environment_ports",
      kind: "message",
      T: EnvironmentPort,
      repeated: true
    }, {
      no: 12,
      name: "auto_create_pr",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "open_as_cursor_github_app",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 14,
      name: "skip_reviewer_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "local_state_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 16,
      name: "permanent_error",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ErrorDetails,
      opt: true
    }, {
      no: 18,
      name: "video_annotations",
      kind: "message",
      T: VideoAnnotationEntry,
      repeated: true
    }, {
      no: 19,
      name: "auto_branch",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "prs",
      kind: "message",
      T: BackgroundComposerPr,
      repeated: true
    }, {
      no: 21,
      name: "vm_provisioned_skills",
      kind: "message",
      T: VmProvisionedSkill,
      repeated: true
    }, {
      no: 22,
      name: "original_conversation_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction,
      opt: true
    }, {
      no: 23,
      name: "repo_config",
      kind: "message",
      T: EnvironmentRepoConfig,
      opt: true
    }, {
      no: 24,
      name: "environment_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 25,
      name: "use_private_worker",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 26,
      name: "labels",
      kind: "message",
      T: PrivateWorkerLabel,
      repeated: true
    }, {
      no: 27,
      name: "used_environment_version",
      kind: "message",
      T: EnvironmentVersionSummary,
      opt: true
    }, {
      no: 28,
      name: "requested_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_9__.RequestedModel,
      opt: true
    }, {
      no: 29,
      name: "cloud_subagent_parent",
      kind: "message",
      T: CloudSubagentParentReference,
      opt: true
    }, {
      no: 30,
      name: "startup_warnings",
      kind: "message",
      T: CloudAgentStartupWarning,
      repeated: true
    }, {
      no: 31,
      name: "used_environment_build",
      kind: "message",
      T: UsedEnvironmentBuildInfo,
      opt: true
    }, {
      no: 34,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 36,
      name: "canvas_store_roots",
      kind: "message",
      T: CanvasStoreRoot,
      repeated: true
    }, {
      no: 37,
      name: "full_details_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One principal store mount's canvas root, as it appears inside the pod.
     *
     * @generated from message aiserver.v1.CanvasStoreRoot
     */
    const CanvasStoreRoot = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CanvasStoreRoot", () => [{
      no: 1,
      name: "canvases_root",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "store_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.VmProvisionedSkill
     */
    const VmProvisionedSkill = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VmProvisionedSkill", () => [{
      no: 1,
      name: "skill_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "environments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "disabled_environments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "custom_mode",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.CustomModeDescriptor,
      opt: true
    }, {
      no: 6,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A repo command discovered on the agent machine. The running agent resolves
     * the content at turn time.
     *
     * @generated from message aiserver.v1.VmProvisionedCommand
     */
    const VmProvisionedCommand = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VmProvisionedCommand", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.BackgroundComposerPr
     */
    const BackgroundComposerPr = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerPr", () => [{
      no: 1,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "scm_repo_node_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "pull_number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 5,
      name: "pr_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(PRStatus),
      opt: true
    }, {
      no: 6,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "scm_provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "worker_bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Timestamp with minutes and seconds components
     *
     * @generated from message aiserver.v1.VideoTimestamp
     */
    const VideoTimestamp = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VideoTimestamp", () => [{
      no: 1,
      name: "minutes",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "seconds",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * A labeled chapter within a video recording
     * Note: end_time is implicit - it's the next chapter's start_time (or end of video for last chapter)
     *
     * @generated from message aiserver.v1.VideoChapter
     */
    const VideoChapter = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VideoChapter", () => [{
      no: 1,
      name: "start_time",
      kind: "message",
      T: VideoTimestamp
    }, {
      no: 3,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "should_hide",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Video annotation with chapters and thumbnail timestamp
     *
     * @generated from message aiserver.v1.VideoAnnotation
     */
    const VideoAnnotation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VideoAnnotation", () => [{
      no: 1,
      name: "labeled_chapters",
      kind: "message",
      T: VideoChapter,
      repeated: true
    }, {
      no: 2,
      name: "thumbnail_timestamp",
      kind: "message",
      T: VideoTimestamp
    }, {
      no: 3,
      name: "trim_start_seconds",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 4,
      name: "trim_end_seconds",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }]);

    /**
     * Maps an artifact path to its video annotation
     *
     * @generated from message aiserver.v1.VideoAnnotationEntry
     */
    const VideoAnnotationEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VideoAnnotationEntry", () => [{
      no: 1,
      name: "artifact_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "annotation",
      kind: "message",
      T: VideoAnnotation
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerInfoResponse
     */
    const GetBackgroundComposerInfoResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerInfoResponse", () => [{
      no: 1,
      name: "composer",
      kind: "message",
      T: DetailedBackgroundComposer
    }]);

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerTimingsResponse
     */
    const GetBackgroundComposerTimingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerTimingsResponse", () => [{
      no: 1,
      name: "events",
      kind: "message",
      T: CloudAgentTimingEvent,
      repeated: true
    }]);

    /**
     * Request to get the repository info from a background composer
     *
     * @generated from message aiserver.v1.GetBackgroundComposerRepositoryInfoRequest
     */
    const GetBackgroundComposerRepositoryInfoRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerRepositoryInfoRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);