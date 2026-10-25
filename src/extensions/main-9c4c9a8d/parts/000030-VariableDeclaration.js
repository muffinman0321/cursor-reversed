const ReadOnlySharedPodLifecycleEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReadOnlySharedPodLifecycleEvent", () => [{
      no: 1,
      name: "phase",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReadOnlySharedPodLifecycleEvent_Phase)
    }]);

    /**
     * @generated from enum aiserver.v1.ReadOnlySharedPodLifecycleEvent.Phase
     */
    const ReadOnlySharedPodLifecycleEvent_Phase = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReadOnlySharedPodLifecycleEvent.Phase", [{
      no: 0,
      name: "PHASE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 2,
      name: "PHASE_AWAITING_FULL_POD",
      localName: "AWAITING_FULL_POD"
    }, {
      no: 3,
      name: "PHASE_INACTIVE",
      localName: "INACTIVE"
    }]);

    /**
     * @generated from message aiserver.v1.WorkerLifecycleEvent
     */
    const WorkerLifecycleEvent = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.WorkerLifecycleEvent", () => [{
      no: 1,
      name: "worker_index",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 2,
      name: "creating",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "event"
    }, {
      no: 3,
      name: "pinned_worker_offline",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "event"
    }, {
      no: 4,
      name: "pinned_worker_reconnected",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Empty,
      oneof: "event"
    }]);

    /**
     * @generated from message aiserver.v1.PreFetchedBlob
     */
    const PreFetchedBlob = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreFetchedBlob", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * @generated from message aiserver.v1.StreamConversationResponse
     */
    const StreamConversationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse", () => [{
      no: 3,
      name: "initial_state",
      kind: "message",
      T: StreamConversationResponse_InitialState,
      oneof: "message"
    }, {
      no: 4,
      name: "interaction_update_with_offset",
      kind: "message",
      T: StreamConversationResponse_InteractionUpdateWithOffset,
      oneof: "message"
    }, {
      no: 5,
      name: "cloud_agent_state_with_id_and_offset",
      kind: "message",
      T: StreamConversationResponse_CloudAgentStateWithIdAndOffset,
      oneof: "message"
    }, {
      no: 6,
      name: "workflow_status_with_offset",
      kind: "message",
      T: StreamConversationResponse_WorkflowStatusWithOffset,
      oneof: "message"
    }, {
      no: 7,
      name: "prefetched_blobs",
      kind: "message",
      T: StreamConversationResponse_PrefetchedBlobs,
      oneof: "message"
    }, {
      no: 8,
      name: "stream_signal",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StreamConversationResponse_StreamSignal),
      oneof: "message"
    }, {
      no: 9,
      name: "transient_error_with_offset",
      kind: "message",
      T: StreamConversationResponse_TransientErrorWithOffset,
      oneof: "message"
    }, {
      no: 10,
      name: "dev_banner_message",
      kind: "message",
      T: StreamConversationResponse_DevBannerMessage,
      oneof: "message"
    }, {
      no: 11,
      name: "worker_lifecycle_event_with_offset",
      kind: "message",
      T: StreamConversationResponse_WorkerLifecycleEventWithOffset,
      oneof: "message"
    }, {
      no: 12,
      name: "interaction_query_with_offset",
      kind: "message",
      T: StreamConversationResponse_InteractionQueryWithOffset,
      oneof: "message"
    }, {
      no: 13,
      name: "read_only_shared_pod_lifecycle_event_with_offset",
      kind: "message",
      T: StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset,
      oneof: "message"
    }, {
      no: 14,
      name: "stream_heartbeat",
      kind: "message",
      T: StreamConversationResponse_StreamHeartbeat,
      oneof: "message"
    }, {
      no: 15,
      name: "interaction_settled_with_offset",
      kind: "message",
      T: StreamConversationResponse_InteractionSettledWithOffset,
      oneof: "message"
    }]);

    /**
     * @generated from enum aiserver.v1.StreamConversationResponse.StreamSignal
     */
    const StreamConversationResponse_StreamSignal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StreamConversationResponse.StreamSignal", [{
      no: 0,
      name: "STREAM_SIGNAL_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STREAM_SIGNAL_END_OF_INITIAL_STATE_PREFETCH",
      localName: "END_OF_INITIAL_STATE_PREFETCH"
    }, {
      no: 2,
      name: "STREAM_SIGNAL_CAUGHT_UP",
      localName: "CAUGHT_UP"
    }]);

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.PrefetchedBlobs
     */
    const StreamConversationResponse_PrefetchedBlobs = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.PrefetchedBlobs", () => [{
      no: 1,
      name: "pre_fetched_blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }], {
      localName: "StreamConversationResponse_PrefetchedBlobs"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.InitialState
     */
    const StreamConversationResponse_InitialState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.InitialState", () => [{
      no: 1,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 2,
      name: "cloud_agent_state",
      kind: "message",
      T: CloudAgentState
    }, {
      no: 4,
      name: "pre_fetched_blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }, {
      no: 5,
      name: "workflow_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentWorkflowStatus)
    }, {
      no: 6,
      name: "user_display_infos",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.UserDisplayInfo,
      repeated: true
    }], {
      localName: "StreamConversationResponse_InitialState"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.CloudAgentStateWithIdAndOffset
     */
    const StreamConversationResponse_CloudAgentStateWithIdAndOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.CloudAgentStateWithIdAndOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 3,
      name: "cloud_agent_state",
      kind: "message",
      T: CloudAgentState
    }, {
      no: 4,
      name: "pre_fetched_blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }, {
      no: 5,
      name: "user_display_infos",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.UserDisplayInfo,
      repeated: true
    }], {
      localName: "StreamConversationResponse_CloudAgentStateWithIdAndOffset"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.InteractionUpdateWithOffset
     */
    const StreamConversationResponse_InteractionUpdateWithOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.InteractionUpdateWithOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "interaction_update",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.InteractionUpdate
    }, {
      no: 3,
      name: "user_display_infos",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.UserDisplayInfo,
      repeated: true
    }], {
      localName: "StreamConversationResponse_InteractionUpdateWithOffset"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.InteractionQueryWithOffset
     */
    const StreamConversationResponse_InteractionQueryWithOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.InteractionQueryWithOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "interaction_query",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.InteractionQuery
    }], {
      localName: "StreamConversationResponse_InteractionQueryWithOffset"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.WorkflowStatusWithOffset
     */
    const StreamConversationResponse_WorkflowStatusWithOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.WorkflowStatusWithOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workflow_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentWorkflowStatus)
    }], {
      localName: "StreamConversationResponse_WorkflowStatusWithOffset"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.TransientErrorWithOffset
     */
    const StreamConversationResponse_TransientErrorWithOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.TransientErrorWithOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "transient_error",
      kind: "message",
      T: TransientError
    }], {
      localName: "StreamConversationResponse_TransientErrorWithOffset"
    });

    /**
     * Ephemeral dev banner message shown in client UI during streaming only.
     * Not persisted. Unknown to older clients (silently ignored via protobuf semantics).
     *
     * @generated from message aiserver.v1.StreamConversationResponse.DevBannerMessage
     */
    const StreamConversationResponse_DevBannerMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.DevBannerMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "StreamConversationResponse_DevBannerMessage"
    });

    /**
     * Proof the connection is alive while the conversation has nothing to say.
     *
     * Nothing is published to the conversation stream to keep it warm, so a
     * client cannot distinguish an agent that is thinking from a socket that
     * died — a distinction that matters most on mobile, where a connection that
     * is dead but still looks open is routine. Any inactivity deadline without
     * this is a guess: too short tears down healthy streams, too long leaves the
     * UI frozen.
     *
     * Deliberately carries no offset key. It is generated per attached client at
     * attach time and never written to the conversation stream, so it cannot
     * advance a resume cursor, cannot be replayed, and costs no stream storage.
     * Empty by design — its arrival is the entire signal.
     *
     * Sent on LIVE attaches, or when the client sets include_stream_heartbeats.
     * Unknown to older clients, which ignore it via protobuf semantics, same as
     * DevBannerMessage.
     *
     * @generated from message aiserver.v1.StreamConversationResponse.StreamHeartbeat
     */
    const StreamConversationResponse_StreamHeartbeat = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.StreamHeartbeat", [], {
      localName: "StreamConversationResponse_StreamHeartbeat"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.WorkerLifecycleEventWithOffset
     */
    const StreamConversationResponse_WorkerLifecycleEventWithOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.WorkerLifecycleEventWithOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "worker_lifecycle_event",
      kind: "message",
      T: WorkerLifecycleEvent
    }], {
      localName: "StreamConversationResponse_WorkerLifecycleEventWithOffset"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.ReadOnlySharedPodLifecycleEventWithOffset
     */
    const StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.ReadOnlySharedPodLifecycleEventWithOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "read_only_shared_pod_lifecycle_event",
      kind: "message",
      T: ReadOnlySharedPodLifecycleEvent
    }], {
      localName: "StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset"
    });

    /**
     * @generated from message aiserver.v1.StreamConversationResponse.InteractionSettledWithOffset
     */
    const StreamConversationResponse_InteractionSettledWithOffset = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamConversationResponse.InteractionSettledWithOffset", () => [{
      no: 1,
      name: "offset_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "interaction_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(OpenInteractionState)
    }, {
      no: 4,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "answer",
      kind: "message",
      T: _agent_v1_ask_question_tool_pb_js__WEBPACK_IMPORTED_MODULE_18__.AskQuestionResult,
      opt: true
    }], {
      localName: "StreamConversationResponse_InteractionSettledWithOffset"
    });

    /**
     * @generated from message aiserver.v1.GetLatestAgentConversationStateRequest
     */
    const GetLatestAgentConversationStateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLatestAgentConversationStateRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LatestAgentConversationState
     */
    const LatestAgentConversationState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LatestAgentConversationState", () => [{
      no: 1,
      name: "conversation_state",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_10__.ConversationStateStructure
    }, {
      no: 2,
      name: "num_prior_interaction_updates",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "conversation_rewind_epoch",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetLatestAgentConversationStateResponse
     */
    const GetLatestAgentConversationStateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetLatestAgentConversationStateResponse", () => [{
      no: 1,
      name: "latest_conversation_state",
      kind: "message",
      T: LatestAgentConversationState
    }, {
      no: 2,
      name: "pre_fetched_blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBlobForAgentKVRequest
     */
    const GetBlobForAgentKVRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBlobForAgentKVRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }, {
      no: 3,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.GetBlobForAgentKVResponse
     */
    const GetBlobForAgentKVResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBlobForAgentKVResponse", () => [{
      no: 1,
      name: "blob_data",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */
    }]);

    /**
     * Walks the named turns newest first, each turn's steps newest first while
     * the budget lasts, as the StreamConversation window prefetch walks the
     * newest turns. A turn whose steps all fit spends them and one more for its
     * prompt; the turn the budget runs out in spends the rest. A turn that is not
     * an agent turn (a shell turn) spends one.
     *
     * @generated from message aiserver.v1.GetConversationPageRequest
     */
    const GetConversationPageRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetConversationPageRequest", () => [{
      no: 1,
      name: "bc_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "turn_ids",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      repeated: true
    }, {
      no: 3,
      name: "held_steps_of_first",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 4,
      name: "window_steps",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 5,
      name: "preview_truncated_steps",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "omit_edit_full_file_contents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "filter_heavy_step_data",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "expected_scope",
      kind: "message",
      T: _cloud_agent_scope_pb_js__WEBPACK_IMPORTED_MODULE_7__.CloudAgentRequestScope
    }]);

    /**
     * @generated from message aiserver.v1.GetConversationPageResponse
     */
    const GetConversationPageResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetConversationPageResponse", () => [{
      no: 1,
      name: "blobs",
      kind: "message",
      T: PreFetchedBlob,
      repeated: true
    }, {
      no: 2,
      name: "steps",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "reached_first_turn",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerResponse
     */
    const HeadlessAgenticComposerResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_19__.ClientSideToolV2Call,
      opt: true
    }, {
      no: 3,
      name: "final_tool_result",
      kind: "message",
      T: HeadlessAgenticComposerResponse_FinalToolResult,
      opt: true
    }, {
      no: 6,
      name: "streamed_back_tool_call",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_19__.StreamedBackToolCall,
      opt: true
    }, {
      no: 4,
      name: "user_message",
      kind: "message",
      T: HeadlessAgenticComposerResponse_UserMessage
    }, {
      no: 5,
      name: "is_message_done",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "error",
      kind: "message",
      T: HeadlessAgenticComposerResponse_Error,
      opt: true
    }, {
      no: 8,
      name: "human_message",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage
    }, {
      no: 9,
      name: "thinking",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage_Thinking,
      opt: true
    }, {
      no: 10,
      name: "thinking_duration_ms",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 12,
      name: "thinking_style",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage_ThinkingStyle),
      opt: true
    }, {
      no: 11,
      name: "status",
      kind: "message",
      T: HeadlessAgenticComposerResponse_Status,
      opt: true
    }]);

    /**
     * for now, user messages are just text
     *
     * @generated from message aiserver.v1.HeadlessAgenticComposerResponse.UserMessage
     */
    const HeadlessAgenticComposerResponse_UserMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerResponse.UserMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "rich_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "HeadlessAgenticComposerResponse_UserMessage"
    });

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerResponse.FinalToolResult
     */
    const HeadlessAgenticComposerResponse_FinalToolResult = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerResponse.FinalToolResult", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: _tools_pb_js__WEBPACK_IMPORTED_MODULE_19__.ClientSideToolV2Result
    }], {
      localName: "HeadlessAgenticComposerResponse_FinalToolResult"
    });

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerResponse.Error
     */
    const HeadlessAgenticComposerResponse_Error = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerResponse.Error", () => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "error_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ErrorDetails
    }], {
      localName: "HeadlessAgenticComposerResponse_Error"
    });

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerResponse.Status
     */
    const HeadlessAgenticComposerResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerResponse.Status", () => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(HeadlessAgenticComposerResponse_Status_StatusType)
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "is_complete",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "HeadlessAgenticComposerResponse_Status"
    });

    /**
     * @generated from enum aiserver.v1.HeadlessAgenticComposerResponse.Status.StatusType
     */
    const HeadlessAgenticComposerResponse_Status_StatusType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.HeadlessAgenticComposerResponse.Status.StatusType", [{
      no: 0,
      name: "STATUS_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_TYPE_INDEX_SYNC",
      localName: "INDEX_SYNC"
    }, {
      no: 2,
      name: "STATUS_TYPE_GENERIC",
      localName: "GENERIC"
    }]);

    /**
     * we include the path encryption key!
     *
     * @generated from message aiserver.v1.HeadlessAgenticComposerRepositoryInfo
     */
    const HeadlessAgenticComposerRepositoryInfo = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerRepositoryInfo", () => [{
      no: 1,
      name: "repository_info",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_20__.RepositoryInfo
    }, {
      no: 2,
      name: "path_encryption_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "repository_info_should_query_staging",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "repository_info_should_query_prod",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "repo_query_auth_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "should_sync_index",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "query_only_repo_access",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_20__.QueryOnlyRepoAccess
    }]);

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerPrompt
     */
    const HeadlessAgenticComposerPrompt = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerPrompt", () => [{
      no: 5,
      name: "base_conversation_message",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage
    }, {
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "rich_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_selections",
      kind: "message",
      T: HeadlessAgenticComposerPrompt_FileSelection,
      repeated: true
    }, {
      no: 3,
      name: "file_attachments",
      kind: "message",
      T: HeadlessAgenticComposerPrompt_FileAttachment,
      repeated: true
    }, {
      no: 4,
      name: "images",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ImageProto,
      repeated: true
    }, {
      no: 7,
      name: "conversation_history",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_11__.ConversationMessage,
      repeated: true
    }, {
      no: 8,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 9,
      name: "use_web",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "external_links",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ComposerExternalLink,
      repeated: true
    }, {
      no: 11,
      name: "blob_data_per_message",
      kind: "message",
      T: _internapi_v1_blob_pb_js__WEBPACK_IMPORTED_MODULE_21__.BlobDataPerMessage,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerPrompt.FileSelection
     */
    const HeadlessAgenticComposerPrompt_FileSelection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerPrompt.FileSelection", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "HeadlessAgenticComposerPrompt_FileSelection"
    });

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerPrompt.FileAttachment
     */
    const HeadlessAgenticComposerPrompt_FileAttachment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerPrompt.FileAttachment", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "HeadlessAgenticComposerPrompt_FileAttachment"
    });

    /**
     * @generated from message aiserver.v1.HeadlessAgenticComposerConfig
     */
    const HeadlessAgenticComposerConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HeadlessAgenticComposerConfig", () => [{
      no: 2,
      name: "chat_model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "chat_model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails
    }, {
      no: 4,
      name: "auto_commit",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "is_background",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "auto_create_pr",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "background_agent_source",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerSource),
      opt: true
    }, {
      no: 9,
      name: "open_as_cursor_github_app",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "skip_reviewer_request",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "enable_cloud_testing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "enable_setup_vm_environment_tool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 13,
      name: "additional_model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_1__.ModelDetails,
      repeated: true
    }, {
      no: 14,
      name: "should_synthesize",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "show_onboarding_setup_note_for_manual_testing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 16,
      name: "requested_model",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_9__.RequestedModel,
      opt: true
    }, {
      no: 17,
      name: "cloud_subagent_parent",
      kind: "message",
      T: CloudSubagentParentReference,
      opt: true
    }, {
      no: 18,
      name: "enable_computer_use",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 19,
      name: "is_slack_v2",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 25,
      name: "is_slack_v1_5",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 20,
      name: "named_agent_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "named_agent_session_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 22,
      name: "named_agent_session_kind",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 23,
      name: "initiating_client_version",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 24,
      name: "initiating_client_commit",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 26,
      name: "use_experimental_model_opt_out",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 27,
      name: "disable_computer_use_reflect",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 28,
      name: "disable_pr_management_tool",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 29,
      name: "supports_managed_review_agents",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 30,
      name: "grok_bot_handoff_lineage",
      kind: "message",
      T: GrokBotHandoffLineage,
      opt: true
    }, {
      no: 31,
      name: "slack_code_channels_admitted",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Request to get the status of a background composer
     *
     * @generated from message aiserver.v1.GetBackgroundComposerStatusRequest
     */
    const GetBackgroundComposerStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerStatusRequest", () => [{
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
     * Response with the status of a background composer
     *
     * @generated from message aiserver.v1.GetBackgroundComposerStatusResponse
     */
    const GetBackgroundComposerStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBackgroundComposerStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(BackgroundComposerStatus)
    }, {
      no: 2,
      name: "is_unread",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);