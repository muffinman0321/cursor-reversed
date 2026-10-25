const PendingContextInjection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingContextInjection", () => [{
      no: 1,
      name: "injection_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expected_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 5,
      name: "conversation_action_ref",
      kind: "message",
      T: ConversationActionReference
    }, {
      no: 6,
      name: "delivery_batch_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "context_injection_order",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 8,
      name: "delivery_deadline_started_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }]);

    /**
     * A completed makePR request with its response or error.
     *
     * @generated from message aiserver.v1.CompletedMakePRRequest
     */
    const CompletedMakePRRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompletedMakePRRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "completed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "response",
      kind: "message",
      T: MakePRBackgroundComposerResponse,
      opt: true
    }, {
      no: 4,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "error_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A completed openPR request with its response or error.
     *
     * @generated from message aiserver.v1.CompletedOpenPRRequest
     */
    const CompletedOpenPRRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompletedOpenPRRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "completed_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "response",
      kind: "message",
      T: OpenPRBackgroundComposerResponse,
      opt: true
    }, {
      no: 4,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "error_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StopHookContinuation
     */
    const StopHookContinuation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StopHookContinuation", () => [{
      no: 1,
      name: "base_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "loop_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * A followup queued for processing, stored in CloudAgentState.
     *
     * @generated from message aiserver.v1.QueuedFollowup
     */
    const QueuedFollowup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.QueuedFollowup", () => [{
      no: 1,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 4,
      name: "is_simulated",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "synchronous",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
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
      name: "conversation_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction,
      opt: true
    }, {
      no: 9,
      name: "blob_data",
      kind: "message",
      T: _internapi_v1_blob_pb_js__WEBPACK_IMPORTED_MODULE_21__.BlobData,
      repeated: true
    }, {
      no: 10,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails,
      opt: true
    }, {
      no: 11,
      name: "editing_started_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 12,
      name: "run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "requested_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_9__.RequestedModel,
      opt: true
    }, {
      no: 14,
      name: "turn_start_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 15,
      name: "not_before_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 16,
      name: "conversation_action_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 17,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "stop_hook_continuation",
      kind: "message",
      T: StopHookContinuation,
      opt: true
    }, {
      no: 19,
      name: "resubmit_from_message_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 21,
      name: "coalescing_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 22,
      name: "merged_followup_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 23,
      name: "merged_action_refs",
      kind: "message",
      T: ConversationActionReference,
      repeated: true
    }, {
      no: 24,
      name: "coalesce_not_before_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 25,
      name: "has_run_scoped_env_vars",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 26,
      name: "use_merged_admit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 27,
      name: "context_injection_order",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 28,
      name: "open_question_policy",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OpenQuestionPolicy)
    }, {
      no: 29,
      name: "sender_owner",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A low-priority "run prompt when idle" followup. Adds sharing a
     * grouping_identifier are merged at insert time into one entry whose
     * conversation_action carries the combined prompt text.
     *
     * @generated from message aiserver.v1.PendingIdleFollowup
     */
    const PendingIdleFollowup = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PendingIdleFollowup", () => [{
      no: 1,
      name: "grouping_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "followup_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource)
    }, {
      no: 4,
      name: "conversation_action",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationAction
    }, {
      no: 5,
      name: "merged_followup_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * A paused ask-question tool call waiting for a submitted interaction response.
     *
     * @generated from message aiserver.v1.PausedInteractionStep
     */
    const PausedInteractionStep = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PausedInteractionStep", () => [{
      no: 1,
      name: "step_context_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "agent_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 3,
      name: "is_time_limit_expired",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "use_step_separation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "tool_call_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "query_id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 7,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "current_step_in_turn",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 9,
      name: "request_context_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 11,
      name: "superseded_query_ids",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }, {
      no: 12,
      name: "consecutive_shell_spawn_failure_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "interaction_query_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 15,
      name: "coordinator_initial_action",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      oneof: "coordinator_turn_origin"
    }, {
      no: 16,
      name: "coordinator_send_to_agent_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "coordinator_turn_origin"
    }, {
      no: 17,
      name: "coordinator_create_agent_tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      oneof: "coordinator_turn_origin"
    }, {
      no: 19,
      name: "request_context_pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 20,
      name: "request_context_conversation_rewind_epoch",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }, {
      no: 21,
      name: "request_context_provenance",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CarriedRequestContextSource),
      opt: true
    }, {
      no: 22,
      name: "pinned_dynamic_tool_profile",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * A submitted interaction response queued for a paused ask-question step.
     *
     * @generated from message aiserver.v1.QueuedInteractionResponse
     */
    const QueuedInteractionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.QueuedInteractionResponse", () => [{
      no: 1,
      name: "query_id",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "interaction_response",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.InteractionResponse
    }, {
      no: 3,
      name: "submitted_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 4,
      name: "superseded_by_followup",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.InteractionSettled
     */
    const InteractionSettled = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.InteractionSettled", () => [{
      no: 1,
      name: "interaction_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OpenInteractionState)
    }, {
      no: 3,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "answer",
      kind: "message",
      T: _agent_v1_ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_18__.AskQuestionResult,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.OpenInteraction
     */
    const OpenInteraction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OpenInteraction", () => [{
      no: 1,
      name: "interaction_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "kind",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OpenInteractionKind)
    }, {
      no: 3,
      name: "mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OpenInteractionMode)
    }, {
      no: 4,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OpenInteractionState)
    }, {
      no: 5,
      name: "query_ids",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      repeated: true
    }, {
      no: 6,
      name: "asked_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "settled_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 8,
      name: "server_identifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "scm_target",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.OpenInteractionSettlement
     */
    const OpenInteractionSettlement = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.OpenInteractionSettlement", () => [{
      no: 1,
      name: "interaction_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "answered",
      kind: "message",
      T: _agent_v1_ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_18__.AskQuestionResult,
      opt: true
    }, {
      no: 3,
      name: "skipped_question_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * A "make PR" request queued for processing.
     *
     * @generated from message aiserver.v1.QueuedMakePRRequest
     */
    const QueuedMakePRRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.QueuedMakePRRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "request_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * An "open PR" request queued for processing.
     *
     * @generated from message aiserver.v1.QueuedOpenPRRequest
     */
    const QueuedOpenPRRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.QueuedOpenPRRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "created_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "request_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * Error details containing both an error message and an error code for cloud agent state.
     * Only stored for permanent (non-retried) errors.
     *
     * @generated from message aiserver.v1.CloudAgentErrorDetails
     */
    const CloudAgentErrorDetails = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentErrorDetails", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "error_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "dev_only_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "error_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ErrorDetails,
      opt: true
    }]);

    /**
     * Non-fatal warning about a degraded startup condition (e.g., snapshot unavailable,
     * Docker build fallback). Stored in CloudAgentState so warnings persist across turns
     * and are visible throughout the conversation lifetime.
     *
     * @generated from message aiserver.v1.CloudAgentStartupWarning
     */
    const CloudAgentStartupWarning = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentStartupWarning", () => [{
      no: 1,
      name: "warning_type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentStartupWarningType)
    }, {
      no: 2,
      name: "user_facing_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Wrapper message for storing repeated VideoAnnotationEntry as a blob
     *
     * @generated from message aiserver.v1.VideoAnnotationsWrapper
     */
    const VideoAnnotationsWrapper = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.VideoAnnotationsWrapper", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: VideoAnnotationEntry,
      repeated: true
    }]);

    /**
     * Request to get accumulated VM usage for a background composer
     *
     * @generated from message aiserver.v1.GetBackgroundComposerVmUsageRequest
     */
    const GetBackgroundComposerVmUsageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerVmUsageRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Response with accumulated VM usage in milliseconds
     *
     * @generated from message aiserver.v1.GetBackgroundComposerVmUsageResponse
     */
    const GetBackgroundComposerVmUsageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerVmUsageResponse", () => [{
      no: 1,
      name: "total_duration_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * A commit from a background composer's git history (stored in CloudAgentState)
     *
     * @generated from message aiserver.v1.BackgroundComposerCommit
     */
    const BackgroundComposerCommit = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.BackgroundComposerCommit", () => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "author_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "author_email",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "timestamp",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudAgentDebugDetailsRequest
     */
    const GetCloudAgentDebugDetailsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudAgentDebugDetailsRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "agent_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }, {
      no: 3,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentVmHistory
     */
    const CloudAgentVmHistory = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentVmHistory", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: CloudAgentVmHistoryEntry,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentVmHistoryEntry
     */
    const CloudAgentVmHistoryEntry = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentVmHistoryEntry", () => [{
      no: 1,
      name: "worker_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "is_current_worker",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "environment_version_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 4,
      name: "replaced_at_unix_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      opt: true
    }, {
      no: 5,
      name: "anyrun",
      kind: "message",
      T: CloudAgentAnyrunVmInfo,
      oneof: "info"
    }, {
      no: 6,
      name: "anyrun_pending_docker_build",
      kind: "message",
      T: CloudAgentAnyrunPendingDockerBuildVmInfo,
      oneof: "info"
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentAnyrunVmInfo
     */
    const CloudAgentAnyrunVmInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentAnyrunVmInfo", () => [{
      no: 1,
      name: "tenant_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pod_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "anyrun_cluster",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "docker_build_events_redis_stream_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "setup_events_redis_stream_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "prewarm_workflow_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "environment_build_boot_info",
      kind: "message",
      T: _anyrun_v1_common_pb_js__WEBPACK_IMPORTED_MODULE_23__.EnvironmentBuildBootInfo,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CloudAgentAnyrunPendingDockerBuildVmInfo
     */
    const CloudAgentAnyrunPendingDockerBuildVmInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentAnyrunPendingDockerBuildVmInfo", () => [{
      no: 1,
      name: "anyrun_cluster",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "docker_build_events_redis_stream_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetCloudAgentDebugDetailsResponse
     */
    const GetCloudAgentDebugDetailsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCloudAgentDebugDetailsResponse", () => [{
      no: 1,
      name: "cloud_agent_state_blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "cloud_agent_state",
      kind: "message",
      T: CloudAgentState
    }, {
      no: 3,
      name: "stream_messages",
      kind: "message",
      T: StreamConversationResponse,
      repeated: true
    }, {
      no: 4,
      name: "pre_fetched_blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }, {
      no: 5,
      name: "vm_history",
      kind: "message",
      T: CloudAgentVmHistory
    }]);

    /**
     * Bulk-provision team service accounts as cloud agent synthetics identities.
     * Each provisioned identity is a team service account with an agent-scoped
     * team API key; the key is KMS-encrypted and registered in the ToolsDB
     * synthetics identity registry so the synthetics/load-test harness can use it.
     *
     * @generated from message aiserver.v1.ProvisionSyntheticsServiceAccountsRequest
     */
    const ProvisionSyntheticsServiceAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProvisionSyntheticsServiceAccountsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "name_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "pool_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "provision_origin_repos",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "origin_namespace",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ProvisionedSyntheticsIdentity
     */
    const ProvisionedSyntheticsIdentity = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProvisionedSyntheticsIdentity", () => [{
      no: 1,
      name: "identity_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "service_account_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "masked_api_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "repo_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ProvisionSyntheticsServiceAccountsResponse
     */
    const ProvisionSyntheticsServiceAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ProvisionSyntheticsServiceAccountsResponse", () => [{
      no: 1,
      name: "identities",
      kind: "message",
      T: ProvisionedSyntheticsIdentity,
      repeated: true
    }, {
      no: 2,
      name: "pool_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A custom (ad-hoc) scenario definition supplied when starting a load test,
     * used instead of a predefined named scenario. Mirrors the fields of the
     * internapi CloudAgentSyntheticsScenario message.
     *
     * @generated from message aiserver.v1.CloudAgentSyntheticsScenarioInput
     */
    const CloudAgentSyntheticsScenarioInput = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CloudAgentSyntheticsScenarioInput", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "repo_ref",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "canary",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "max_duration_sec",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * Start a bounded cloud agent load test by launching the loadTestWorkflow on
     * the synthetics task queue. Exactly one of scenario_name (a predefined
     * scenario) or custom_scenario must be provided.
     *
     * @generated from message aiserver.v1.StartCloudAgentLoadTestRequest
     */
    const StartCloudAgentLoadTestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCloudAgentLoadTestRequest", () => [{
      no: 1,
      name: "scenario_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "custom_scenario",
      kind: "message",
      T: CloudAgentSyntheticsScenarioInput
    }, {
      no: 3,
      name: "pool_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 5,
      name: "per_identity_create_per_min",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "ramp_up_sec",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 7,
      name: "created_by",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StartCloudAgentLoadTestResponse
     */
    const StartCloudAgentLoadTestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartCloudAgentLoadTestResponse", () => [{
      no: 1,
      name: "temporal_workflow_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "temporal_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "load_test_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.EnsureModelRoutingLoadTestStartedRequest
     */
    const EnsureModelRoutingLoadTestStartedRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnsureModelRoutingLoadTestStartedRequest", () => [{
      no: 1,
      name: "run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.EnsureModelRoutingLoadTestStartedResponse
     */
    const EnsureModelRoutingLoadTestStartedResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.EnsureModelRoutingLoadTestStartedResponse", () => [{
      no: 1,
      name: "temporal_run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CancelModelRoutingLoadTestRequest
     */
    const CancelModelRoutingLoadTestRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelModelRoutingLoadTestRequest", () => [{
      no: 1,
      name: "run_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CancelModelRoutingLoadTestResponse
     */
    const CancelModelRoutingLoadTestResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CancelModelRoutingLoadTestResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ModelRoutingLoadTestCancelOutcome)
    }]);

    /**
     * @generated from message aiserver.v1.MintCustomerPrivatelinkProxyTokenRequest
     */
    const MintCustomerPrivatelinkProxyTokenRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MintCustomerPrivatelinkProxyTokenRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "allowed_hosts",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.MintCustomerPrivatelinkProxyTokenResponse
     */
    const MintCustomerPrivatelinkProxyTokenResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.MintCustomerPrivatelinkProxyTokenResponse", () => [{
      no: 1,
      name: "proxy_username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "allowed_hosts",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ListCustomerPrivatelinkAllowedHostsRequest
     */
    const ListCustomerPrivatelinkAllowedHostsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCustomerPrivatelinkAllowedHostsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListCustomerPrivatelinkAllowedHostsResponse
     */
    const ListCustomerPrivatelinkAllowedHostsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListCustomerPrivatelinkAllowedHostsResponse", () => [{
      no: 1,
      name: "destinations",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AdminListTeamNamedAgentsRequest
     */
    const AdminListTeamNamedAgentsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminListTeamNamedAgentsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.AdminNamedAgentSession
     */
    const AdminNamedAgentSession = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AdminNamedAgentSession", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "session_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "session_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);